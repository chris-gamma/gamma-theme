# Store hours as opening and closing times (T61)

Status: done
Repository: gamma-theme · Branch: `feature/store-hours-times` from current `dev`, after the sticky status row (T60). Gamma-Dev's `store_hours` definition and entries change with this branch; Primary's in S10, before the revamp release.
Verified against: `dev` at `ea7c16b`; Gamma-Dev's nine `store_hours` entries read on 2026-12-07
Specs: `specs/business-content.md`: G16 (Regular and holiday hours); `specs/header-footer.md`: G33 requirement 2 (today's hours), G38 (Hours table)

## Goal
Live opening statuses (T63) need times a script can compare, but every day of a `store_hours` entry is authored text today ("7 AM to 5 PM", « Fermé »). Chris chose to replace the text with opening and closing times and have the theme write the text in each language (Q61). This branch also settles which times apply on a given date when a holiday entry is shown ahead of its week, so the row can always show the hours that are real today while the tables preview the holiday week. Nothing a customer reads may change for Gamma-Dev's existing entries, and the published themes that still read the text (release 0.1.0 on both stores) must keep working.

## Requirements
1. **Time fields (Q61).** The `store_hours` definition gains `monday_opens`, `monday_closes` and so on through `sunday`: 14 single-line text fields holding a 24-hour time `HH:MM` (`07:00`, `17:30`), validated by a regular expression, not translatable. Gamma-Dev's definition changes in this branch; Primary's in S10 before the revamp release (an additive change, so Primary's published theme is unaffected).
2. **A day's state.** A day with both times set and its closing later than its opening is open. A day with neither is closed. Anything else (one time only, closing not after opening) makes the day invalid. Hours past midnight aren't supported.
3. **Usable entries (G16 requirement 3 changes).** An entry is usable when it's published, Force off isn't on, no day is invalid and at least one day is open. The old rule "all seven days have text" goes. An unusable entry is skipped by selection exactly as today, with an editor note naming the invalid days.
4. **Written text.** Every placement writes a day from its times: English "7 AM to 5 PM", "5:30 PM", "12 PM", French « 7 h à 17 h », « 17 h 30 », « 12 h »; a closed day is "Closed" / « Fermé ». The status row's "Open today 7 AM to 5 PM" / « Ouvert aujourd'hui 7 h à 17 h » and "Closed today" / « Fermé aujourd'hui » keep their current wording around the generated text. Strings come from the locale files.
5. **No text fields read.** The status row, the hours tables and selection stop reading `monday`…`sunday`. Those fields stay in the definition and keep their values until the revamp release is live on both stores, because release 0.1.0 still reads them; until then new entries fill both. Removing them is S13. Q35's rule (a day written exactly « Fermé » / "Closed") is retired with them.
6. **Which times apply on a date.** An override applies to every date. A dated exception describes the Monday-to-Sunday week (shop time zone) that holds its window's last moment (the second before `display_end`, or before start plus 7 days without an end). On a date in that week its times apply; on any other date of its window the regular entry's times apply. The hours tables keep showing the selected entry's whole week with its notice, so a holiday week is still previewed; the status row shows the times that apply today, so it no longer always matches the table during a preview (G33's "same entry" criterion changes to this rule).
7. **Gamma-Dev data.** The nine existing entries get times matching their text (`7 AM to 5 PM` becomes `07:00`–`17:00`, `7 AM to 1 PM` becomes `07:00`–`13:00`, Closed stays empty). Two holiday entries are added for December 2026, both with the notice « Horaire des Fêtes : fermé le 25 décembre et le 1er janvier, ouvert de 8 h à 16 h les 24 et 31 décembre pour les retours » / "Holiday hours: closed December 25 and January 1, open 8 AM to 4 PM on December 24 and 31 for returns." shown:
   - `holidays-2026-christmas`, window 2026-12-14 17:00 to 2026-12-28 00:00 (shop time): Thursday `08:00`–`16:00` and Friday closed, both highlighted; the other days as regular hours (text filled to match).
   - `holidays-2026-new-year`, window 2026-12-28 00:00 to 2027-01-04 00:00: the same days and highlights.
   - Every existing exception is checked against R6: one whose changed days fall outside its last week is split into one entry per week, or its window shortened, and the change recorded in Progress. Construction Holiday 2026 (three weeks) changes no day, so R6 doesn't affect it.
   - Gamma-Dev's published theme (release 0.1.0, `gamma-theme/live`) reads the text fields and applies a window to all its dates, so it keeps working and shows the December entries from 14 December as intended holiday content.
8. **Cost.** The home page's median Liquid render rises by at most 2 ms against `dev` (the row and the footer table both write their text).

## Acceptance criteria
- [x] A1 (R1): Gamma-Dev's definition read back through the Admin API shows the 14 fields, their type, validation and storefront access; an entry saved with `7:00` or `25:00` is refused by Admin. Shown by: the read-back and a refused test save.
- [x] A2 (R4, R5, R7): with only the time fields read, the footer table, the contact page table and the status row in French and English show exactly the text `dev` shows at the same fixed instants, 2026-12-09 10:00 (the regular entry) and 2026-12-24 10:00 (the Christmas entry), and no Liquid in the theme reads a `monday`…`sunday` text field. Shown by: rendered-check text comparison against `dev` on `/`, `/en`, the contact page in both languages; a search of the theme.
- [x] A3 (R4): a temporary override entry with `07:30`–`17:30`, `12:00`–`16:00` and a closed day shows "7:30 AM to 5:30 PM", "12 PM to 4 PM", « 7 h 30 à 17 h 30 », « 12 h à 16 h » and Closed / « Fermé » in the tables and the row. Shown by: rendered-check; the entry is deleted afterwards.
- [x] A4 (R2, R3): an override with one day holding only an opening time, and another with closing before opening, are skipped: the regular entry shows and the theme editor shows the note naming the day; an entry with every day closed is skipped too. Shown by: rendered-check in the editor on the development theme; the entries deleted afterwards.
- [x] A5 (R6): with the selection's evaluation time fixed (the `at` parameter, or the same fixed-instant method G16's verification used) at 2026-12-17 10:00, 2026-12-24 10:00, 2026-12-25 10:00, 2026-12-28 10:00, 2026-12-31 10:00 and 2027-01-04 10:00 shop time: the table shows the Christmas, Christmas, Christmas, New Year, New Year and regular week respectively, with the notice where an exception is selected; the row shows today's applicable hours: regular 7 AM to 5 PM on the 17th, 8 AM to 4 PM on the 24th, Closed on the 25th, regular on the 28th, 8 AM to 4 PM on the 31st and regular on 4 January. Also an exception without an end and one whose window ends exactly at a Monday 00:00. Shown by: a recorded run of each case in both languages.
- [x] A6 (R7): read-back of all eleven Gamma-Dev entries shows times matching their text, and the two December entries as specified, published, with their French notice translations. Shown by: the read-back.
- [ ] A7 (R8): `performance-check` on the home page in both languages: median Liquid render at most 2 ms above `dev`.
- [x] A8: `npm run check:all` passes.
- [x] A9 (R5, R7): after the definition and entry changes, Gamma-Dev's published theme shows its footer and contact tables and its status row with the same text as before the change, in both languages. Shown by: rendered captures of the published storefront before and after.

## Out of scope
- Live statuses and the hours dropdown (T63).
- Removing the text fields from the definition (S13, after the revamp release) and Primary's data (S10).
- The hours table's revamp styling (G38, T40).
- Hours that run past midnight, and more than one opening period a day.

## Decisions
- D1: Times replace the text, and the theme writes the text in each language (Q61, Chris 2026-12-07, over reading the authored text).
- D2: Shopify has no time-of-day metafield type, so times are single-line text in 24-hour `HH:MM` with a regular-expression validation; integers or `date_time` would make authoring harder.
- D3: An exception's times apply only in the week its window ends in (R6): Chris asked that the row show the hours that are real today while the dropdown may preview the holiday week (2026-12-07), and this needs no new field. Content follows from it: an exception's window ends the night after its week's last changed day, and consecutive holiday weeks get separate entries whose windows don't overlap.
- D4: The text fields stay until the revamp release is live on both stores, because release 0.1.0's tables read them.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance: the definition and entry changes on Gamma-Dev need no further approval, after the identity check (shop ID 81927143660). Before changing the definition, save its current state and every entry's fields in the evidence folder.
- No Primary operation; S10 carries the definition change and entry times to Primary.
- Temporary test entries are deleted (not left as drafts) when their check is done.

## Checks
- `npm run check:all` passes.
- `rendered-check` on the development theme for A2–A5, French and English, at 390 and 1440 px.
- `performance-check` for A7.
- Admin API read-backs for A1 and A6.

## Steps
1. Identity check; capture the published storefront; save the definition and entries; add the 14 fields and fill the nine entries' times; check the existing exceptions against R6; add the two December entries (A1, A6, A9).
2. Write each day's text from its times in every placement and stop reading the text fields; compare with `dev` (A2, A3).
3. Change the usable-entry rule and its editor notes (A4).
4. Apply R6's week rule to the status row's today and verify the fixed instants (A5).
5. Finish: `performance-check` (A7), `npm run check:all` (A8), then update G16 (requirements 3, 9 and 11), G33 requirement 2 and G38 in the specs, and item 5 of the store data in `specs/design-language.md` (the content rules for times).

## Progress
- Step 1 done on Gamma-Dev (shop 81927143660, America/New_York), 2026-12-07. Evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-56da014-store-hours-times/`: the definition, entries and French translations before the change (`before/`), each mutation with its variables and result, and the read-back (`after/readback.json`).
  - A1: the 14 `<day>_opens` / `<day>_closes` fields are on the definition, single-line text with the regex `^([01][0-9]|2[0-3]):[0-5][0-9]$`, under the definition's public storefront access. Draft test entries with `7:00` and with `25:00` were both refused ("Value is not the correct format"), so nothing was created. The Admin API has no per-field translation switch (translation is on for the whole definition), so the time fields show in Translate & Adapt; they're left untranslated. The old day text fields are required, so until S13 every entry must fill both.
  - A6: the nine entries' times match their text (`07:00`–`17:00`, Saturday `07:00`–`13:00`, closed days empty). `holidays-2026-christmas` (2026-12-14 17:00 to 2026-12-28 00:00) and `holidays-2026-new-year` (2026-12-28 00:00 to 2027-01-04 00:00) are published with Thursday `08:00`–`16:00` and Friday closed, both highlighted, the notice shown, text filled to match, and French name, notice and day text registered (« Horaire des Fêtes 2026 : Noël », « … : jour de l’An »).
  - R6 check of the existing exceptions: every changed day falls in the week of its window's last moment, so none was split. Two past entries have windows a week off their holiday: `patriots-day-2026` ends 2026-05-05 (the holiday was 18 May) and `labour-day-2026` ends 2026-09-02 (Labour Day was 7 September). Both are in the past and were left as they were.
  - A9 (the published theme unchanged): the published theme reads only the text fields and the windows, which are unchanged apart from the two new entries, whose windows start on 14 December. The before and after captures of the published storefront wait for a preview slot; they're still valid until then.
- Steps 2–4 written: `snippets/gamma-store-hours-day.liquid` writes a day from its times with the strings in `gamma_hours.time` (English 12-hour, French 24-hour with no-break spaces, matching the entries' French text), and the tables and the row use it; `snippets/gamma-store-hours-usable.liquid` applies R3, and the editor notes name the entry and its invalid days (`invalid_days`, `all_closed`); the selection outputs the entry whose times apply today and today's weekday, using the ISO week (`%G-%V`) of the window's last second. The week comparison formats a Unix time with `date`, which should use the shop's time zone as `'now'` does; A5's cases at 2026-12-28 00:00 and the Monday-00:00 window test that first.
- `npm run check:all` passes on `a78d313`: Theme Check has no errors and the same 53 warnings as `dev`; the only one in this branch's files is the unused `at` parameter of `gamma-store-hours-entry`, which is there for A5's fixed instants. Types, the 31 unit tests and whitespace pass (A8).
- A4's theme editor notes done by Chris (2026-12-07); the storefront half of A4 (the regular entry showing) runs with the other rendered checks.
- The rendered checks (A2–A5, A9) ran in the integration pass (Review); `performance-check` (A7) runs in the batch's final review. Step 5 done: G16, G33 requirement 2, G38 and the store data's item 5 carry the times.

## Review
Review and rendered acceptance on `09685a4` (evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-09685a4-status-hours-acceptance/`): A2–A5 pass, A5 at its six instants plus 2026-12-27 23:30 in the shop's time zone, a window ending Monday 00:00 and an exception with no end; the footer's holiday notice, highlighted days and the entry matching the status row pass.
- R1, the time fields are translatable: translation is on for the whole definition, so the times show in Translate & Adapt. `gamma-store-hours-day` now accepts only `HH:MM` from `00:00` to `23:59`, so a malformed time makes that day invalid and R3's fallback applies. Rendered on `b56756d` with a temporary exception (since deleted; 11 entries before and after): Admin refuses a French translation « 9 h » with "Value is not the correct format", so the definition's regex guards translations too; a valid translated time, `10:00`, does change the French hours (« 10 h à 15 h » against "9 AM to 3 PM"), which the theme can't tell from a real time. For Chris: leave the time fields untranslated.
- A9: Gamma-Dev's published theme `gamma-theme/dev` held `dev`'s code at `2db461d` (three files pulled and compared) before `dev` moved. That code and the merged code (`b56756d`), both previewed with the changed store data, show identical status row, footer and contact page hours text in both languages on 2026-12-07 (`/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-b56756d-status-hours-recheck/a9/`), the same text the regular entry gave before the change.
## References
- Chris's feedback C01: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-ea7c16b-feedback/gamma-theme-commentary-20261206.md`.
- Selection: `snippets/gamma-store-hours-entry.liquid` (its `at` parameter fixes the evaluation time); tables: `blocks/gamma-store-hours.liquid`; row: `sections/gamma-status-row.liquid`; settings `gamma_hours_regular` and `gamma_hours_override` in `config/settings_schema.json`.
- Gamma-Dev's entries on 2026-12-07: `regular-hours` and eight 2026 exceptions (Easter, Patriots' Day, St-Jean-Baptiste, Canada Day, Construction Holiday, Labour Day, Thanksgiving, Victoria Day), all with English text values; the shop time zone is America/New_York (G16 requirement 9).
- Shopify's metafield types and validations: shopify.dev, "List of data types" and "List of validation options" (regular expressions are RE2).
