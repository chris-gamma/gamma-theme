/**
 * The store's opening status from the instants the page carries, so the browser only compares the
 * current time with them and no time-zone logic runs here. The status row inlines this file before
 * it paints, to correct a cached page, and its module uses it to keep the status current; being a
 * plain script, it shares its functions on `globalThis.gammaHoursStatus`.
 *
 * Days are the render date and the days after it, in Unix seconds: `start` (midnight), `noon`, and
 * `opens` and `closes` on an open day or `closed` on a closed one; a day with neither has no usable
 * hours. `end` is the start of the day after the last. Each day also carries its times as written
 * (`opensText`, `closesText`), its weekday's names, the `key` of its row in the hours table and
 * `table` when the table shows that day's hours, so its row can be marked as today.
 */
(() => {
  /**
   * @typedef {{ start: number, noon: number, opens?: number, closes?: number, closed?: boolean, opensText?: string, closesText?: string, weekday?: string, weekdayShort?: string, key?: string, table?: boolean }} HoursDay
   * @typedef {{ days: HoursDay[], end: number }} HoursData
   * @typedef {{ state: 'open' | 'closing' | 'opens' | 'tomorrow' | 'later' | 'closed', day: number }} HoursStatus
   */

  const SOON = 3600;
  const WEEK = 7;

  /**
   * The index of the day holding a moment, or -1.
   * @param {HoursData} data
   * @param {number} now - Unix seconds
   */
  function dayIndex({ days, end }, now) {
    return days.findIndex((day, i) => day.start <= now && now < (days[i + 1]?.start ?? end));
  }

  /**
   * The status at a moment: open until closing, closing soon in its last hour, opening later today,
   * or after closing (and on a closed day from noon) the next opening within a week, else closed
   * today. Null when the moment, or the next opening, lies outside what the page carries.
   * @param {HoursData} data
   * @param {number} now - Unix seconds
   * @returns {HoursStatus | null}
   */
  function hoursStatus({ days, end }, now) {
    const index = dayIndex({ days, end }, now);
    const today = days[index];
    if (!today) return null;

    if (today.opens !== undefined && today.closes !== undefined) {
      if (now < today.opens) return { state: 'opens', day: index };
      if (now < today.closes - SOON) return { state: 'open', day: index };
      if (now < today.closes) return { state: 'closing', day: index };
    } else if (!today.closed) {
      return null;
    } else if (now < today.noon) {
      return { state: 'closed', day: index };
    }

    for (let next = index + 1; next <= index + WEEK; next++) {
      const day = days[next];
      if (!day || (day.opens === undefined && !day.closed)) return null;
      if (day.opens !== undefined) return { state: next === index + 1 ? 'tomorrow' : 'later', day: next };
    }
    return { state: 'closed', day: index };
  }

  /**
   * The next moment the status can change: a day's start, opening, last hour and closing, or noon
   * on a closed day, and the end of the data.
   * @param {HoursData} data
   * @param {number} now - Unix seconds
   * @returns {number | null}
   */
  function nextChange({ days, end }, now) {
    let next = Infinity;
    for (const day of days) {
      const moments = day.closed ? [day.start, day.noon] : [day.start, day.opens, day.closes];
      if (day.closes !== undefined) moments.push(day.closes - SOON);
      for (const moment of moments) {
        if (moment !== undefined && moment > now && moment < next) next = moment;
      }
    }
    if (end > now && end < next) next = end;
    return next === Infinity ? null : next;
  }

  /**
   * The status's long and short text from the page's templates, where `{time}` is the closing time
   * while open and the opening time otherwise, and `{day}` the opening day's name.
   * @param {HoursStatus | null} status
   * @param {HoursDay[]} days
   * @param {Record<string, string[]>} texts - Long and short templates by state, and `unknown`
   * @returns {string[]}
   */
  function hoursText(status, days, texts) {
    const templates = texts[status?.state ?? 'unknown'] ?? texts.unknown ?? [];
    const day = status ? days[status.day] : undefined;
    const time = (status?.state === 'open' || status?.state === 'closing' ? day?.closesText : day?.opensText) ?? '';
    return templates.map((template, index) =>
      template.replace('{time}', time).replace('{day}', (index === 0 ? day?.weekday : day?.weekdayShort) ?? '')
    );
  }

  /**
   * Writes the status into the row's hours button, from the data the row carries, and marks
   * today's row in its table when the table's entry applies today.
   * @param {Element} row - The status row
   * @param {number} now - Unix seconds
   * @returns {{ changed: boolean, next: number | null } | null} Whether the text changed, and when it next may
   */
  function showHours(row, now) {
    const source = row.querySelector('.gamma-status-row__hours-data');
    const toggle = row.querySelector('.gamma-status-row__hours-toggle');
    if (!source || !toggle) return null;

    /** @type {HoursData & { texts: Record<string, string[]>, label: string }} */
    const data = JSON.parse(source.textContent ?? '');
    const status = hoursStatus(data, now);
    const [long = '', short = ''] = hoursText(status, data.days, data.texts);
    const label = status ? data.label.replace('{status}', long) : long;

    let changed = false;
    /** @type {Array<[string, string]>} */
    const texts = [
      ['.gamma-status-row__long', long],
      ['.gamma-status-row__short', short],
      ['.gamma-status-row__hours-label', label],
    ];
    for (const [selector, text] of texts) {
      const element = toggle.querySelector(selector);
      if (element && element.textContent !== text) {
        element.textContent = text;
        changed = true;
      }
    }
    toggle.setAttribute('title', long);

    const today = data.days[dayIndex(data, now)];
    const marked = today?.table ? today.key ?? '' : '';
    for (const day of row.querySelectorAll('.gamma-status-row__hours-panel [data-day]')) {
      day.classList.toggle('gamma-hours__row--today', day.getAttribute('data-day') === marked);
    }

    return { changed, next: nextChange(data, now) };
  }

  /** @type {any} */ (globalThis).gammaHoursStatus = { hoursStatus, nextChange, hoursText, showHours };
})();
