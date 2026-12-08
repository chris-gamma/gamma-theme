# Live opening status and hours dropdown (T63)

Status: in review
Repository: gamma-theme · Branch: `feature/status-row-live-hours`, from `dev` at `4e59b06` (T62 integrated); it needs T61's times and T62's controls.
Verified against: `dev` at `ea7c16b` (2026-12-07)
Specs: `specs/header-footer.md`: G33 (Store status row), G38 (Hours table)

## Goal
The row tells a visitor what's true right now ("Open until 5 PM", "Opens tomorrow at 7 AM") in both languages, and the status is a button that opens the week's hours (Chris's feedback C01). It must be light: no polling, no layout shift, a correct status even from a cached page. This replaces the decision of 2026-12-01 that the row shows Liquid's render of today with no correction (G33 requirement 2, M35). It fails if a visitor anywhere sees the wrong state for the store's own time zone, or the dropdown marks a row as today whose hours don't apply today.

## Requirements
1. **States and wording (Q62).** The hours control shows one of these, from the times that apply on each date (T61's week rule), at the current moment in the shop's time zone:

   | State | English | French | Short (EN / FR) |
   | --- | --- | --- | --- |
   | Open, more than an hour before closing | Open until 5 PM | Ouvert jusqu'à 17 h | Until 5 PM / Jusqu'à 17 h |
   | The last hour before closing | Closing soon, at 5 PM | Ferme bientôt, à 17 h | Closes 5 PM / Ferme à 17 h |
   | Before opening on an open day | Opens at 7 AM | Ouvre à 7 h | Opens 7 AM / Ouvre à 7 h |
   | After closing, next opening tomorrow | Opens tomorrow at 7 AM | Ouvre demain à 7 h | Tomorrow 7 AM / Demain 7 h |
   | After closing, next opening later | Opens Monday at 7 AM | Ouvre lundi à 7 h | Mon. 7 AM / Lun. 7 h |
   | A closed day, before noon | Closed today | Fermé aujourd'hui | Closed / Fermé |

   Boundaries: opening and noon are inclusive; "closing soon" runs from exactly 60 minutes before closing up to closing; at the closing minute the after-closing state applies.

   On a closed day from 12:00 the next opening shows ("Opens tomorrow at 7 AM", "Opens Monday at 7 AM"). Times are written as T61 writes them (5:30 PM, 17 h 30). The next opening is looked for over the next seven days; with none, "Closed today" stays all day. When the short forms apply is part of T62's collapse.
2. **Correct from any cache.** The page carries the applicable opening and closing instants for its render date and the eight days after it (absolute times computed by Liquid in the shop's time zone, under T61's week rule) with their written text, so the browser only compares the current time with them and no time-zone logic runs in the browser. If the current moment is past what the page carries, the control makes no claim and reads "Store hours" / « Heures d'ouverture ».
3. **Refresh without polling.** The status updates at the next boundary (opening, an hour before closing, closing, noon on a closed day, midnight) with one timer, and is re-checked when the page becomes visible again or is restored from the back-forward cache. No interval timer.
4. **No movement.** The server renders the state for its render time; a cached page whose state has changed is corrected before first paint, as T49's settle does for the row's step. Layout shift attributed to the row stays 0, and a state change while the page is open re-fits the row (T62).
5. **Hours button and dropdown.** The hours control is a button (in T62's control style) that opens a dropdown holding the hours table of the entry G16 selects: its holiday notice, highlighted days and the week shown as the footer's table shows it (G38's content), with today's row marked by weight and a visually hidden "(today)" / « (aujourd'hui) », not colour alone. It shows the selected entry's week, so a holiday week can be previewed while the status shows today's real hours; during such a preview (T61's rule says the entry's times don't apply today) no row is marked as today, and the notice states the dates. Without a usable entry the cell stays G33's « Voir nos heures » / "See our hours" link to the section's store information page, with no button or dropdown.
6. **Dropdown behaviour.** `aria-expanded` and `aria-controls` on the button; it closes by Escape (focus returns to the button), a second activation, a click or tap elsewhere and tabbing out. Only one of the dropdown and the open announcement is open at a time. It works with the row stuck (T60) and under 750 px, where it spans the bar's width, and stays inside the window (scrolling inside if needed) at 1366×768 and 390×664. Without scripts the hours still open as a native disclosure.
7. **Names.** The button's accessible name is the full status followed by "store hours" / « heures d'ouverture »; state changes aren't announced.
8. **The look** of the button's states and of the dropdown follows the direction approved in T62's design review.
9. **Tested.** The state choice (given the days' instants and the current time) is an exported function with unit tests.

## Acceptance criteria
- [ ] A1 (R1, R9): unit tests cover each state and its boundaries: exactly at opening, 61 and 60 minutes before closing (open, then closing soon), at closing (after closing), 11:59 and 12:00 on a closed day, Saturday after 1 PM (Monday next), a holiday Thursday with 8 AM to 4 PM, a week with every day closed, the days around both 2027 DST changes, and data that has run out. Shown by: `npm test`.
- [ ] A2 (R1, R2): with the browser clock set (Playwright's clock) to Monday 06:30, Monday 15:59, Monday 16:00, Monday 17:00, Saturday 14:00, Sunday 11:00 and Sunday 13:00 shop time, and to Thursday 2026-12-17 10:00, 2026-12-24 15:30 and 2026-12-25 13:00 with Gamma-Dev's December entries, the control shows the matching state in French and English, and a page rendered on Sunday and shown on Monday with the clock moved shows Monday's state. Shown by: rendered-check text captures.
- [ ] A3 (R2): with the browser's own time zone set to America/Vancouver and to Europe/Paris, the states in A2 are unchanged. Shown by: the same run with the time-zone emulation.
- [ ] A4 (R3): with the clock advanced across 16:00 and 17:00 without reloading, the state changes at each boundary; a trace shows one timer and no interval. Shown by: the run and a DevTools trace.
- [ ] A5 (R4): cold loads at the eight widths in both languages, with the clock set so the cached state is stale, attribute no layout shift to the row. Shown by: the T49 cold-load scripts with the clock set.
- [ ] A6 (R5, R6, R7): at 1440, 1024, 768 and 390 px in both languages, the button opens the dropdown with the table, notice and highlights matching the footer's, today's row marked; Escape returns focus to the button; a second activation, a click elsewhere and tabbing out close it; opening the announcement closes it and the reverse; it stays inside the window at 1366×768 and 390×664, stuck and at the top; without scripts it still opens. The accessibility tree gives the button its full name. With the clock at 2026-12-17 10:00 the dropdown shows the Christmas week with its notice and no row marked as today; at 2026-12-24 Thursday is marked. With no usable entry the cell is the « Voir nos heures » link. At 320 px in both languages the row still fits on one line with the longest status, "Closing soon, at 5 PM" / « Ferme bientôt, à 17 h » (or its short form, per T62's collapse). Shown by: rendered-check with real input, and a screen reader pass where available.
- [ ] A7 (R8): the button and dropdown match the approved direction. Shown by: captures beside the design review's mock-up.
- [ ] A8: `npm run check:all` passes; `performance-check` shows the home page's median Liquid render at most 2 ms above `dev`.

## Out of scope
- The hours data and its week rule (T61), the row's controls and collapse (T62), sticking (T60).
- Hours past midnight and split openings.
- Announcing state changes to screen readers while the page is open.

## Decisions
- D1: The status is computed in the browser from the times the page carries, replacing the 2026-12-01 decision of no overnight correction (Q62, Chris 2026-12-07).
- D2: Wording as drafted and approved (Q62); a closed day says "Closed today" until noon and then the next opening (Q62, Chris chose the noon switch).
- D3: Liquid supplies absolute instants for the coming days, so the browser needs no time-zone database and a visitor's own time zone can't skew the result (R2).
- D4: The dropdown shows the selected entry's week, as the footer does, while the status follows today's real hours (Chris, 2026-12-07: the dropdown may preview the holiday week).
- D5: Today's row is marked by weight and hidden text, not colour, so it doesn't rely on colour alone (G16's highlighted days stay as they are).
- D6: The dropdown renders the hours table from `blocks/gamma-store-hours.liquid`'s markup rather than a copy, so the footer revamp's restyle of the table (G38, T40) reaches the dropdown too; T40 checks the dropdown with the footer and contact page.
- D7: The look (M39, Chris 2026-12-07, from the status row design review): the hours cell is a button in T62's ruled-cell look, the status then a 10 px chevron. The dropdown is a Paper panel under the row, aligned to the button's start and 340 px wide (the bar's full width under 750 px), with a 1 px Coal frame and a soft shadow, holding the hours table with the holiday notice above it and today's row in bold. Under 750 px the clock icon goes and the short statuses are the hours' last collapse form; at 320 px the short form, the phone number and the language must fit on one line (checked with A6).
- D8: Today's row shows « (aujourd'hui) » / "(today)" after the day in small regular type, as well as in bold, in place of the hidden text, so it stands out from the bold changed days of a holiday week. The same text, so the row is named once. Amends D5 and D7 (Chris, 2026-12-08).
- D9: The row's Liquid cost of about +10 ms on the home page (A8's performance part, against its 2 ms budget) is accepted, as the header's was (Chris, 2026-12-08).

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance.
- Rendered checks on Gamma-Dev's development theme through `rendered-check`, after the identity check; Gamma-Dev's December entries come from T61. No Admin change beyond temporary test entries, deleted afterwards. No Primary operation.

## Checks
- `npm run check:all` passes, including the new unit tests.
- `rendered-check` with Playwright's clock and time-zone emulation for A2–A6, French and English.
- Cold loads with the T49 scripts (A5); `performance-check` (A8).

## Steps
1. Write the state function's unit tests from R1, then the function (A1).
2. Carry the coming days' instants and text in the page, show the state, correct it before first paint, and schedule the next boundary (A2–A5).
3. Make the hours control a button with its dropdown and behaviour (A6, A7).
4. Finish: `npm run check:all` and `performance-check` (A8), then rewrite G33 requirement 2 and add the dropdown to G33 in `specs/header-footer.md`.

## Progress
- Built on `dev` at `4e59b06` (2026-12-08). Evidence, scripts and captures: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-08-status-row-build/` (`clock.mjs`, `hours-disclosure.mjs`, `noscript-hours.mjs`, `a1-sweep.mjs` set `stale`; captures in `hours/`), rendered on the unpublished Gamma-Dev theme 191435309292 from a copy of the working tree, with the render time pinned and a long test announcement set in that copy only; `dev` served the same way on 191436423404.
- How it works: Liquid writes the render date and the eight following days as instants (each day's offset taken at its own noon, so DST days are right) with their written times into a JSON script, from one `gamma-store-hours-day` render per entry and weekday (its new `times` mode); `assets/gamma-hours-status.js` holds the state choice and is inlined before the row's settle script, which corrects the status before it measures; the module re-runs it on one timeout to the next change and on `visibilitychange` and `pageshow`. The hours table moved into `snippets/gamma-store-hours-table.liquid`, rendered by the footer's block and the dropdown, so G38's restyle reaches both (D6).
- A1: 16 unit tests in `tests/gamma-hours-status.test.mjs`, written first and failing, now passing (48 in all).
- A2 and A3: `clock.mjs` fakes `Date.now` for the row's code only (a page-wide fake clock, like Playwright's, sent theme dev's storefront to its password page), with the render time pinned in the served copy for the December cases. Monday 06:30, 15:59, 16:00 and 17:00, Saturday 14:00, Sunday 11:00 and 13:00, 2026-12-17 10:00 (open until 17 h, Christmas notice, no row marked), 2026-12-24 15:30 (« Ferme bientôt, à 16 h » / "Closing soon, at 4 PM", Thursday marked), 2026-12-25 13:00 (« Ouvre demain à 7 h », Friday marked), a render on Sunday shown on Monday 10:00 (open until 17 h, Monday marked) and a moment past the data (« Heures d'ouverture » / "Store hours"): each in French and English, in New York, Vancouver and Paris browser time zones; the row fits at 320 px every time.
- A4: with the clock at 15:59 and 16:59 the text changes at 16:00 and 17:00 without a reload; the run counts the row's `setTimeout` calls and no `setInterval`. Each load sets two timeouts (connect, then the load's `pageshow`), the first cleared, so one is pending at a time. Counted by wrapping the timer functions rather than a DevTools trace.
- A5: cold loads at the eight widths in both languages with the clock at 16:30 (the page, rendered at about 13:40, says « Ouvert jusqu'à 17 h »): the corrected « Ferme bientôt, à 17 h » / "Closing soon, at 5 PM" is already in the last frame before first paint every time. With the long test announcement the row shows shifts of 0.0001 to 0.0007 on the cut announcement at 1440 and 1920 px; `dev` shows the same with that announcement and the real clock (`hours/dev-sweep.json`), so they come from T62's cut, not this branch.
- A6: `hours-disclosure.mjs` with real input at 1440, 1024, 768 and 390 px in both languages, 54/54 per language: the accessible name is the status then « heures d'ouverture » / "store hours"; `aria-controls` names the panel; the table, highlights and notice match the footer's; today's row is bold with the hidden « (aujourd'hui) »; 340 px from the button's start, or across the bar under 750 px, above the header; a click inside keeps it open; Escape closes it and returns focus; a second activation, a click elsewhere and tabbing out close it; Enter and Space open it; it and the cut announcement close each other; inside the window at 1366×768 at the top and stuck and at 390×664. Without scripts (`noscript-hours.mjs`) the hours open and close as a native disclosure at 1440 and 390 px in both languages, above the header, with the row fitting. Not run: a screen reader pass.
- A7: the dropdown follows M39 beside the review's `dropdown-a` mock-up; the table takes the footer's type and alignment (D6) rather than the mock-up's smaller sample, and shows the footer's « Heures d'ouverture » caption with the notice under it.
- A8: `npm run check:all` passes: Theme Check no errors and no warning beyond `dev`'s (one of `dev`'s, the unused `at` of `gamma-store-hours-entry`, is gone), types clean, 48 tests.
- A8, performance: met by D9's exception. `performance-check` profiles, 7 runs per page against `dev` served the same way (`hours/prof/`): the row's median inclusive Liquid time is 11.6 → 23.4 ms on the home page and 11.9 → 20.9 ms on `/en` with the render on 2026-12-08, and 21.7 ms on the home page with the render pinned to 2027-01-12, an ordinary week (+10 ms). Page totals are within run-to-run noise (home 202.7 → 242.6 ms, `/en` 234.0 → 233.4 ms). The first build cost +25 ms; two caches brought it here without changing the output (the page's hours data, status and today mark byte-identical at seven render times from 2026-12-08 to 2026-12-31 in both languages): the entry selection is reused for days that share the dated windows holding them (and, inside a window, the week), so an ordinary week renders no extra selection and a holiday season one or two; and each entry's weekday is rendered once, state and both times together. What remains is the dropdown's table (2.7 ms), seven day renders (+1.7 ms) and the section's own date and translation work for nine days (about +5 ms). Meeting 2 ms would mean carrying fewer days or dropping the server-rendered table.
- D8 (2026-12-08): today's label is visible in 13 px regular type after the bold day (`today-label.mjs`, captures `hours/today-*.png`). In French and English at 1440 px (340 px dropdown) and 390 px (across the bar), with the row's clock on an ordinary Tuesday and on 2026-12-24 (render pinned, Thursday marked among the bold changed days): one line, the row as tall as the others (39.8 px), the label shown on today's row only, and the row header named once, « Jeudi (aujourd'hui) (horaire modifié) » / "Thursday (today) (changed hours)". `hours-disclosure.mjs` again 51/51 in each language (without the test announcement, so the check against the announcement didn't run; nothing it covers changed). The footer and contact tables render the block, which doesn't mark today, so they're unchanged.
- Fixed along the way: without scripts the hours summary sat in a 16 px strip at the top of its cell, since the `noscript` wrapper didn't stretch; it now fills the cell.

## Review
- Round 1 (independent reviewer, reading only, on the tree committed as `cead621`): no correctness defect. It traced the entry caching against `gamma-store-hours-entry`'s window rules, the browser state choice against its Liquid mirror at each R1 boundary, the disclosure and no-script paths, the locale keys and the footer table, and found them consistent. Its other points:
  - A8's performance part had no evidence when it read the plan; the profiles are now in Progress, and Chris accepted the cost: D9.
  - A4 asks for a DevTools trace; the evidence is a count of the row's timer calls. Recorded as a difference in method, not run again.
  - On a highlighted holiday day, today's row has the same weight as the other changed days, so only its hidden « (aujourd'hui) » sets it apart (as D5 and D7 specify). Chris chose a visible cue: D8.
  - A stale mention of a `part` parameter in Progress: already corrected (the snippet's new mode is `times`).

## References
- Chris's feedback C01 with screenshots S02 and S03: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-ea7c16b-feedback/gamma-theme-commentary-20261206.md`.
- The hours table to reuse: `blocks/gamma-store-hours.liquid` (compact layout in the footer); selection: `snippets/gamma-store-hours-entry.liquid`.
- The row's script and its disclosure pattern: `assets/gamma-status-row.js`.
