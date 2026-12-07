# Status row redesign: buttons, announcement and collapse (T62)

Status: draft (waits for its design review)
Repository: gamma-theme · Branch: `feature/status-row-redesign` from current `dev`, after the store hours times (T61). Its design review comes first, in its own session.
Verified against: `dev` at `ea7c16b` (2026-12-07)
Specs: `specs/header-footer.md`: G33 (Store status row), G34 requirements 4 and 5 (the store links in the row)

## Goal
Chris's feedback of 2026-12-06 and 2026-12-07 (C03–C06) asks for a total revision of the status row's buttons: they react to hover and press, the language button matches the others, the announcement is centred, yellow, animated and shows its full text, and the row collapses gradually by priority without icon-only buttons, keeping room for a brief announcement. The row must stay light: fewer collapse states and CSS rules than today's seven states (steps 0 to 6) and their rules, measured only when its width changes. It fails if information is lost earlier than needed, a target falls below 44 px, an icon is clipped, or anything moves on load.

## Requirements
1. **Reactive controls (C03).** Every control in the row (phone, store links, language, the announcement's toggle and link, and from T63 the hours button) has hover, pressed and keyboard-focus states that are visible on Coal and on Signal Yellow, in the look the design review approves. Colour changes fade like the other controls (Q26), focus rings excepted.
2. **Language button (C04).** The language control is styled like the other store controls (as approved), still Shopify's localization form with one button naming the other language, `lang` on the button.
3. **Announcement (C05, Q63).**
   - Centred in the free space between the store links and the language control.
   - The highlight checkbox stays and defaults to on; `sections/header-group.json` turns it on. A highlighted announcement is the Signal Yellow cell with bold Coal text (G33 requirement 8).
   - The full text is the native tooltip (`title`) of the announcement's text and of its toggle.
   - Opening and closing a cut announcement animates, swift but smooth (at most 200 ms), and is instant with reduced motion.
   - Language: the announcement stays one translatable setting; its editor help says to write it in the store's primary language and translate it in Translate & Adapt, and to use a dated hours entry's holiday notice for holiday hours.
4. **Collapse by priority (C06, Q64).** When content doesn't fit, items give way in this order, first to last: the store links, the language name (to « FR » / "EN"), the announcement (to its labelled button), the phone, the hours. Each gives way only as far as needed; the store links' collapsed form (one labelled button with a small list, or leaving the row) is the design review's choice. The phone's smallest form is its number without « Appelez-nous » / "Call us" (the number is its label); the hours' smallest form is the short text (T61's "7 AM to 5 PM" or « Fermé » now, T63's short forms later).
5. **No icon-only buttons.** At every width every control shows a text label; an icon may sit beside a label but never replaces it. Hidden words stay in the accessibility tree.
6. **Phones (Q64).** Under 750 px the row is one 44 px line with the hours status, the phone and the language, and an announcement becomes a short labelled button that opens across the bar. It fits at 320 px in both languages with today's hours text; the design review also measures T63's longest status ("Closing soon, at 5 PM" / « Ferme bientôt, à 17 h » and their short forms) so the collapse leaves room for it, and T63 checks it once built.
7. **Animated changes.** A change of collapse state while the window is resized animates smoothly (at most 200 ms) and is instant with reduced motion; nothing animates at first paint, and T49's pre-paint settle still holds.
8. **Icons whole.** No icon is clipped at any width, step or zoom.
9. **Low complexity.** Fewer collapse states than today's seven (steps 0 to 6) and fewer CSS rules targeting the row than on `dev` (both counted on `dev` before any change and recorded); the script still measures only when the row's width changes, after fonts load and on `shopify:section:load`; the state choice stays exported and unit-tested.
10. **The look** follows the design direction Chris approves in this branch's design review (Open decisions), within G33's frame: Coal, 40 px from 750 px and 44 px below, Inter, the page margins.
11. G33's other requirements hold: precedence of the holiday notice, the cut announcement's disclosure behaviour (Q36: hover doesn't open it), the link button, no Horizon file edited, the no-script fallback.

## Acceptance criteria
- [ ] A1 (R1, R2): each control's rest, hover, pressed and focus states match the approved direction on Coal and on Signal Yellow, in both languages at 1440 and 390 px. Shown by: rendered-check captures with real pointer and keyboard input.
- [ ] A2 (R3): with a short and a long announcement, highlighted and not, internal and external link, in both languages from 750 to 1920 px: the announcement is centred in its free space (its centre within 1 px of the space's centre when whole); its `title` holds the full text; the checkbox's default is on in the schema and in `sections/header-group.json`; opening and closing animate within 200 ms, and with reduced motion change at once. Shown by: rendered-check measurements and a recorded transition.
- [ ] A3 (R4, R5): a 10 px sweep from 320 to 1920 px in both languages with no, a short and a long announcement records each item's form at each width; items give way in the required order and only as needed; no control is ever icon-only. Shown by: the sweep's table.
- [ ] A4 (R6): at 320, 360, 390 and 430 px in both languages the row is one 44 px line holding the hours status, phone and language, and an announcement as its labelled button, which opens across the bar and closes by Escape, a second activation and a click elsewhere. Shown by: rendered-check.
- [ ] A5 (R7): resizing across each change point animates the change, a reduced-motion run doesn't, and cold loads at the eight widths in both languages attribute no layout shift to the row. Shown by: a recorded resize and the T49 cold-load scripts.
- [ ] A6 (R8): no icon's box is clipped at any width of the sweep, at 200% zoom and with forced colours. Shown by: a script comparing each icon's box with its clipping ancestors, plus captures.
- [ ] A7 (R9): the number of collapse states and of CSS rules targeting the row on the branch, against `dev`, both lower; the step-choice unit tests pass. Shown by: the counts in Progress; `npm test`.
- [ ] A8 (R3): the announcement setting's editor help text reads as R3 says in both editor languages. Shown by: the theme editor on the development theme.
- [ ] A9 (R11): G33's existing criteria still pass: the cut announcement's keyboard and pointer behaviour, the accessibility tree giving every compacted cell its full text, the no-script fallback, the holiday notice's precedence. Shown by: rendered-check and a screen reader pass where available.
- [ ] A10: `npm run check:all` passes, and the revamp checks pass on the home page, a product page and the contact page.

## Out of scope
- Live statuses and the hours button and dropdown (T63), and the hours data (T61).
- Sticking the row (T60).
- The store-links menu's content (G34) and the phone menu (G35).

## Decisions
- D1: Announcement: checkbox kept with default on; centred in the free space; native `title` tooltip; one translatable setting with holiday hours in dated entries (Q63, Chris 2026-12-07).
- D2: Priority, no icon-only controls and one row on phones (Q64, Chris 2026-12-07). The store links' collapsed form is left to the design review (Q64).
- D3: Collapse stays driven by `assets/gamma-status-row.js` measuring rendered widths, with container queries giving the usual state per width range so a typical load changes nothing (G33 requirement 10), because merchant and translated text can't be measured in CSS.

## Open decisions
- **The design direction (design review, its own session).** Run the `design-review` skill with Impeccable on the status row before implementation: research comparable utility bars (store hours, phone, store links, language and an announcement) and how they collapse, including on phones; mock two or three directions in the live preview on Gamma-Dev covering every control's states, the language button, the announcement cell (centred, yellow, its open and closed states and motion), the collapse forms in R4 including the store links' collapsed form, the phone row in R6, and the hours button with its dropdown for T63; measure them in both languages at 320, 390, 768, 1024, 1440 and 1920 px; and get Chris's choice. Recommendation: let the review propose, with the store links folding into one labelled « Le magasin » / "The store" button as the starting point. When Chris approves, record the direction here and in the decisions log, move this item to Decisions and set Status to ready.

## Boundaries
AGENTS.md applies, including its pre-launch allowance.
- The design review mocks in the live preview without changing the theme; evidence goes under `/home/chris/shopify/gamma-scs-handoff/design-review/`.
- Rendered checks on Gamma-Dev's development theme through `rendered-check`; test announcements are set on the development theme only and cleared afterwards.

## Checks
- `npm run check:all` passes, including the status row's unit tests.
- `rendered-check` sweeps and interactions for A1–A6 and A9 in French and English.
- Cold loads with the T49 scripts for A5.

## Steps
1. Design review and Chris's approval (Open decisions); then set Status to ready.
2. Count the collapse states and the CSS rules targeting the row on `dev` and record them; then rework the collapse states and the script's choice for the new priority, with unit tests first for the changed choice (A3, A7).
3. Restyle the controls, the language button and the announcement, with the tooltip and the default (A1, A2, A6, A8).
4. Phones (A4), then the animated changes (A5).
5. Finish: G33's existing criteria (A9), `npm run check:all` and the revamp checks (A10), then rewrite G33 requirements 6–8 and 10 and G34 requirements 4 and 5 in `specs/header-footer.md`.

## Progress
Not started.

## Review
No review yet.

## References
- Chris's feedback C03–C06 with screenshots S01, S02, S04, S06 and S07: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-ea7c16b-feedback/gamma-theme-commentary-20261206.md`. At 1669 px with a long French announcement the row was at step 5 with Directions icon-only.
- Today's row: `sections/gamma-status-row.liquid` (markup, styles, schema), `assets/gamma-status-row.js` (`chooseStep`, the disclosure), `tests/gamma-status-row.test.mjs`, `snippets/gamma-store-links.liquid`.
- Signal Yellow is `--gamma-color-signal` (`#f6c700`).
