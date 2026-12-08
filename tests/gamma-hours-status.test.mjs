import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import '../assets/gamma-hours-status.js';

/** @type {{ hoursStatus: Function, nextChange: Function, hoursText: Function }} */
const { hoursStatus, nextChange, hoursText } = /** @type {any} */ (globalThis).gammaHoursStatus;

const HOUR = 3600;

/**
 * Unix seconds for a date and time in a fixed UTC offset.
 * @param {string} date - YYYY-MM-DD
 * @param {string} time - HH:MM
 * @param {number} offset - Hours from UTC, such as -5
 */
function at(date, time, offset) {
  return Date.parse(`${date}T${time}:00Z`) / 1000 - offset * HOUR;
}

/**
 * One day as the page carries it. Midnight and noon take their own offsets so DST days can be built.
 * @param {string} date
 * @param {string | null} opens - HH:MM, or null for a closed day
 * @param {string | null} closes
 * @param {number} [offset] - The offset at noon and at the day's times
 * @param {number} [midnightOffset] - The offset at midnight, when DST changes that night
 */
function day(date, opens, closes, offset = -5, midnightOffset = offset) {
  const start = at(date, '00:00', midnightOffset);
  const noon = at(date, '12:00', offset);
  if (!opens || !closes) return { start, noon, closed: true };
  return { start, noon, opens: at(date, opens, offset), closes: at(date, closes, offset) };
}

/** A regular week from Monday 2027-01-04: weekdays 7 to 17, Saturday 8 to 13, Sunday closed. */
function regularWeek(first = '2027-01-04', count = 9) {
  const days = [];
  for (let index = 0; index < count; index++) {
    const date = new Date(Date.parse(`${first}T12:00:00Z`) + index * 86400000).toISOString().slice(0, 10);
    const weekday = new Date(`${date}T12:00:00Z`).getUTCDay();
    if (weekday === 0) days.push(day(date, null, null));
    else if (weekday === 6) days.push(day(date, '08:00', '13:00'));
    else days.push(day(date, '07:00', '17:00'));
  }
  return days;
}

/**
 * @param {Array<{ start: number }>} days
 * @param {number} [length] - Hours in the last day
 */
function data(days, length = 24) {
  const last = days.at(-1);
  return { days, end: (last?.start ?? 0) + length * HOUR };
}

describe('hoursStatus', () => {
  const week = data(regularWeek());

  it('is open from the opening minute', () => {
    assert.deepEqual(hoursStatus(week, at('2027-01-04', '06:59', -5)), { state: 'opens', day: 0 });
    assert.deepEqual(hoursStatus(week, at('2027-01-04', '07:00', -5)), { state: 'open', day: 0 });
  });

  it('says closing soon from exactly an hour before closing', () => {
    assert.deepEqual(hoursStatus(week, at('2027-01-04', '15:59', -5)), { state: 'open', day: 0 });
    assert.deepEqual(hoursStatus(week, at('2027-01-04', '16:00', -5)), { state: 'closing', day: 0 });
    assert.deepEqual(hoursStatus(week, at('2027-01-04', '16:59', -5)), { state: 'closing', day: 0 });
  });

  it('gives the next opening from the closing minute', () => {
    assert.deepEqual(hoursStatus(week, at('2027-01-04', '17:00', -5)), { state: 'tomorrow', day: 1 });
    assert.deepEqual(hoursStatus(week, at('2027-01-04', '23:59', -5)), { state: 'tomorrow', day: 1 });
  });

  it('names the day when the next opening is after tomorrow', () => {
    assert.deepEqual(hoursStatus(week, at('2027-01-09', '13:00', -5)), { state: 'later', day: 7 });
    assert.deepEqual(hoursStatus(week, at('2027-01-09', '14:00', -5)), { state: 'later', day: 7 });
  });

  it('says closed today on a closed day until noon, then the next opening', () => {
    assert.deepEqual(hoursStatus(week, at('2027-01-10', '11:00', -5)), { state: 'closed', day: 6 });
    assert.deepEqual(hoursStatus(week, at('2027-01-10', '11:59', -5)), { state: 'closed', day: 6 });
    assert.deepEqual(hoursStatus(week, at('2027-01-10', '12:00', -5)), { state: 'tomorrow', day: 7 });
    assert.deepEqual(hoursStatus(week, at('2027-01-10', '13:00', -5)), { state: 'tomorrow', day: 7 });
  });

  it('uses the times of a holiday day', () => {
    const days = regularWeek('2026-12-21');
    days[3] = day('2026-12-24', '08:00', '16:00');
    const holiday = data(days);
    assert.deepEqual(hoursStatus(holiday, at('2026-12-24', '15:30', -5)), { state: 'closing', day: 3 });
    assert.deepEqual(hoursStatus(holiday, at('2026-12-24', '16:00', -5)), { state: 'tomorrow', day: 4 });
  });

  it('stays closed today all day when nothing opens in the next seven days', () => {
    const closed = data(regularWeek().map((entry) => ({ start: entry.start, noon: entry.noon, closed: true })));
    assert.deepEqual(hoursStatus(closed, at('2027-01-04', '13:00', -5)), { state: 'closed', day: 0 });
  });

  it('makes no claim when the time is outside the days carried', () => {
    assert.equal(hoursStatus(week, at('2027-01-03', '23:59', -5)), null);
    assert.equal(hoursStatus(week, week.end), null);
  });

  it('makes no claim when the next opening lies past the days carried', () => {
    const short = data(regularWeek('2027-01-09', 2));
    assert.equal(hoursStatus(short, at('2027-01-10', '13:00', -5)), null);
  });

  it('makes no claim on a day without usable hours', () => {
    const days = regularWeek();
    days[1] = { start: days[1].start, noon: days[1].noon };
    assert.equal(hoursStatus(data(days), at('2027-01-05', '10:00', -5)), null);
    assert.equal(hoursStatus(data(days), at('2027-01-04', '18:00', -5)), null);
  });

  it('follows the instants across the 2027 DST changes', () => {
    // Spring forward on Sunday 14 March: midnight is EST, noon EDT.
    const spring = data([
      day('2027-03-13', '08:00', '13:00'),
      day('2027-03-14', null, null, -4, -5),
      day('2027-03-15', '07:00', '17:00', -4),
    ]);
    assert.deepEqual(hoursStatus(spring, at('2027-03-13', '23:30', -5)), { state: 'later', day: 2 });
    assert.deepEqual(hoursStatus(spring, at('2027-03-14', '00:30', -5)), { state: 'closed', day: 1 });
    assert.deepEqual(hoursStatus(spring, at('2027-03-14', '12:00', -4)), { state: 'tomorrow', day: 2 });
    assert.deepEqual(hoursStatus(spring, at('2027-03-15', '07:00', -4)), { state: 'open', day: 2 });

    // Fall back on Sunday 7 November: midnight is EDT, noon EST.
    const fall = data([
      day('2027-11-06', '08:00', '13:00', -4),
      day('2027-11-07', null, null, -5, -4),
      day('2027-11-08', '07:00', '17:00'),
    ]);
    assert.deepEqual(hoursStatus(fall, at('2027-11-06', '23:30', -4)), { state: 'later', day: 2 });
    assert.deepEqual(hoursStatus(fall, at('2027-11-07', '11:59', -5)), { state: 'closed', day: 1 });
    assert.deepEqual(hoursStatus(fall, at('2027-11-08', '06:59', -5)), { state: 'opens', day: 2 });
  });
});

describe('nextChange', () => {
  const week = data(regularWeek());

  it('returns the next boundary after the time', () => {
    assert.equal(nextChange(week, at('2027-01-04', '06:00', -5)), at('2027-01-04', '07:00', -5));
    assert.equal(nextChange(week, at('2027-01-04', '07:00', -5)), at('2027-01-04', '16:00', -5));
    assert.equal(nextChange(week, at('2027-01-04', '16:00', -5)), at('2027-01-04', '17:00', -5));
    assert.equal(nextChange(week, at('2027-01-04', '17:00', -5)), at('2027-01-05', '00:00', -5));
    assert.equal(nextChange(week, at('2027-01-10', '09:00', -5)), at('2027-01-10', '12:00', -5));
  });

  it('returns the end of the data last, then nothing', () => {
    assert.equal(nextChange(week, week.end - 60), week.end);
    assert.equal(nextChange(week, week.end), null);
  });
});

describe('hoursText', () => {
  const texts = {
    open: ['Open until {time}', 'Until {time}'],
    closing: ['Closing soon, at {time}', 'Closes {time}'],
    opens: ['Opens at {time}', 'Opens {time}'],
    tomorrow: ['Opens tomorrow at {time}', 'Tomorrow {time}'],
    later: ['Opens {day} at {time}', '{day} {time}'],
    closed: ['Closed today', 'Closed'],
    unknown: ['Store hours', 'Store hours'],
  };
  const days = [
    { opensText: '7 AM', closesText: '5 PM', weekday: 'Saturday', weekdayShort: 'Sat.' },
    { weekday: 'Sunday', weekdayShort: 'Sun.' },
    { opensText: '7:30 AM', closesText: '5 PM', weekday: 'Monday', weekdayShort: 'Mon.' },
  ];

  it('writes the closing time while open', () => {
    assert.deepEqual(hoursText({ state: 'open', day: 0 }, days, texts), ['Open until 5 PM', 'Until 5 PM']);
    assert.deepEqual(hoursText({ state: 'closing', day: 0 }, days, texts), ['Closing soon, at 5 PM', 'Closes 5 PM']);
  });

  it('writes the opening time and day otherwise', () => {
    assert.deepEqual(hoursText({ state: 'opens', day: 0 }, days, texts), ['Opens at 7 AM', 'Opens 7 AM']);
    assert.deepEqual(hoursText({ state: 'later', day: 2 }, days, texts), ['Opens Monday at 7:30 AM', 'Mon. 7:30 AM']);
  });

  it('writes the fixed texts', () => {
    assert.deepEqual(hoursText({ state: 'closed', day: 1 }, days, texts), ['Closed today', 'Closed']);
    assert.deepEqual(hoursText(null, days, texts), ['Store hours', 'Store hours']);
  });
});
