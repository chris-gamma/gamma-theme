# Dark mode toggle (T74; G42, G33, G35)

Status: done
Repository: gamma-theme · Branch: `feature/dark-mode-toggle` from current `dev`, after the dark mode palette (T73, `feature/dark-mode-palette`) is integrated.
Verified against: `dev` at `9022d78` (2026-12-10), with the palette's interface as T73's plan sets it (the root attribute and the dark appearance checkbox)
Specs: `specs/design-language.md`: G42 (Dark appearance) requirements 1, 4 and 5; `specs/header-footer.md`: G33 (Store status row) requirements 1, 6, 8 and 10–12, G35 (Phone menu) requirements 2–4

## Goal
Visitors choose how the storefront looks, following their device (the default), always light or always dark, with one icon button in the status row, or in the phone menu on phones, and the choice stays on their device across pages and both languages. It fails if a page ever shows the appearance the visitor didn't choose before settling on the right one, if the status row loses its one-line fit or anything in it moves, or if the button can't be understood without seeing its icon.

## Requirements
1. **The toggle (Q71).** From 750 px the status row has one more control, the toggle, between the announcement's space and the language control, so G33 requirement 1's order ends with the announcement, the toggle, then the language control; with no announcement it sits directly before the language control. It's the row's one icon-only control (Q71, an exception to Q64 and G33 requirement 6's rule): a full-height cell like the row's other controls (M39: the hover tint and bar, pressed, the inset focus ring, the 150 ms colour fade, the rule between cells), at least 44 px wide with a 16 px icon, and the same width whatever its choice.
2. **Three choices.** The choice is System, Light or Dark, System by default. Each press moves to the next: from System to the appearance the page isn't showing, then to the other one, then back to System, so the first press always changes what the visitor sees. The icon shows the current choice: a sun for Light, a moon for Dark, a half-filled circle for System, in the row's icon style and hidden from assistive technology.
3. **Name.** The toggle's accessible name and native tooltip (`title`) give the current choice: « Mode d'affichage : système », « Mode d'affichage : clair », « Mode d'affichage : sombre » / "Appearance: system", "Appearance: light", "Appearance: dark", with a no-break space before the French colon (Q18). After a press the new choice is announced once, politely.
4. **Applies at once.** A press changes the appearance immediately without a reload: colours switch at once with no transition (the controls' fades don't run for the switch), nothing moves, and focus stays on the toggle.
5. **Remembered.** Light and Dark are stored on the device (local storage) and apply to every page in both languages; choosing System removes the stored value. Each page applies the stored choice before first paint, by setting T73's root attribute from a small inline script in the head of every layout that renders storefront pages (the theme, password and gift card layouts, though only the theme layout has the toggle), so a page never shows the other appearance first, including pages served from the browser's cache. A page restored with Back, and another open page, take up a change when they're shown again (the toggle's module re-reads the choice then). If storage is unavailable or throws, the choice lasts for the current page and nothing else breaks; a stored value other than Light or Dark counts as System. Nothing is sent to Shopify and no cookie is set.
6. **Phones (Q72).** Under 750 px the toggle isn't in the row. The phone menu shows the menu choice beside its language select: a group labelled « Mode d'affichage » / "Appearance" with the three options « Système », « Clair », « Sombre » / "System", "Light", "Dark" as a native radio group (one tab stop, arrow keys between options, the group named by its label) of 44 px options, the current one checked, styled like the language select (G35 requirement 4: 1 px Control border, 2 px radius). Choosing applies at once and leaves the menu open. From 750 px the menu choice is hidden, as the store group is (G35 requirement 2), since the row has the toggle there, touch tablets included. The toggle and the menu choice read and write the same choice and show it whenever they're shown.
7. **Without scripts.** Neither the toggle nor the menu choice is shown, and the page follows the device (T73).
8. **Dark appearance off.** With T73's dark appearance checkbox off, neither control renders, the head script applies nothing, and a stored choice is ignored but kept.
9. **The row still fits (G33 requirements 6 and 10).** The toggle never gives way, and the collapse order is unchanged. From 750 to 1920 px in both languages, with no, a short, a long and a highlighted announcement, the row stays one 40 px line with nothing clipped, taking at most one collapse step more than `dev` at any width, and only where the toggle's width requires it. The container-query step ranges are measured again so that, as G33 requirement 10 defines it (three store links, no announcement, both languages), the script's measured step equals the container query's, the first-frame fit still sets the step before first paint, and the step choice's unit tests still pass. Layout shift attributed to the row stays 0 at the eight test widths (320, 390, 750, 768, 1024, 1280, 1440 and 1920 px).
10. **Code.** The next-choice rule and the reading of a stored value are exported and unit-tested in `tests/`, each test written to fail first. Horizon files are edited only where a Gamma file can't do the job (the head script's placement, and the phone menu, through the marked render it already has), each with a `Gamma:` comment and listed in README.md's "Updating Horizon".
11. **Turned on.** The branch turns T73's dark appearance checkbox on in `config/settings_data.json`.
12. **Theme editor.** The toggle works in the editor's preview, and a section reload (`shopify:section:load`) keeps the current choice and icon.

## Acceptance criteria
- [x] A1 (R1, R9): at 750, 768, 1024, 1280, 1440 and 1920 px in French and English, with no, a short, a long and a highlighted test announcement, the toggle sits between the announcement and the language control, is at least 44 px wide and the same width in all three choices, and the row is one 40 px line with nothing clipped; the step at each width, recorded beside `dev`'s, is at most one higher, and with three store links and no announcement the measured step equals the container query's. Shown by: `rendered-check` measurements.
- [x] A2 (R2, R4): with a light device emulated, presses give Dark, Light, then System (light); with a dark device, Light, Dark, then System (dark); by click, Enter and Space; focus stays on the toggle, no transition runs and nothing shifts during the switch. Shown by: `rendered-check` interaction with real input, computed styles and a layout-shift observer.
- [x] A3 (R3): the accessibility tree names the toggle with its current choice in both languages, its `title` matches, and each press is announced once. Shown by: accessibility-tree reads and the live region's text after each press; a screen reader pass when one is available.
- [x] A4 (R5): choosing Dark on a light device, then opening a collection, switching language, reloading and going Back shows dark from the first painted frame each time; Light on a dark device likewise; choosing System removes the stored value; an unknown stored value gives System; with storage throwing, the toggle still switches the page and the console stays clean; a change in one tab shows in another when it's brought forward. Shown by: `rendered-check` with first-frame captures (a performance trace's filmstrip), storage read-backs and two pages in one browser context.
- [x] A5 (R6): at 320, 390 and 749 px in both languages with touch, the phone menu shows the menu choice beside the language select with the current choice selected; choosing applies at once and the menu stays open; every option is at least 44 px; the group is one tab stop with arrow keys between options and is announced with its label; at 768 and 1024 px with touch the menu doesn't show it and the row has the toggle. Shown by: `rendered-check` with touch emulation.
- [x] A6 (R7, R8): with scripts disabled neither control shows and the page follows the emulated device; with the checkbox off in the working tree, neither renders and a stored Dark is ignored. Shown by: `rendered-check` captures.
- [x] A7 (R9, R10): layout shift attributed to the row is 0 on cold loads at 320, 390, 750, 768, 1024, 1280, 1440 and 1920 px in both languages, with and without a stored choice; `npm test` passes with the new tests, which failed before their code, and the step choice's tests. Shown by: the T49 cold-load scripts and the test output.
- [ ] A8 (R10–R12): `npm run check:all` passes; Horizon edits are marked and listed in README.md; `config/settings_data.json` has the dark appearance checkbox on; the toggle works in the theme editor and survives a section reload. Shown by: the check output, a read-back and Chris's editor check, reported not run until he has done it.
- [x] A9: revamp checks 2–5 hold for both controls in both appearances: 200% zoom, keyboard order with a visible focus ring, reduced motion, forced colours (the icon stays visible), and the icon's contrast at least 3:1 on the row's ground at rest, hover and pressed. Shown by: `rendered-check` captures and measurements.

## Out of scope
- The dark palette, its settings and the media rules (T73).
- A choice per page or per language, or one shared across devices or with the customer account.
- Any change to the status row's collapse order, the announcement or the other cells.
- Shopify's own surfaces (G42 requirement 5).

## Decisions
- D1: Three choices in one icon-only button, the row's one exception to Q64 (Q71, Chris 2026-12-10).
- D2: A press from System goes first to the appearance the page isn't showing, because a first press that changes nothing visible reads as broken; System is reached last.
- D3: The icon shows the current choice, matching the name and tooltip, which state it.
- D4: Under 750 px the choice lives in the phone menu (Q72, Chris 2026-12-10): at 320 px the row is already at its tightest steps and a 44 px cell doesn't fit.
- D5: Local storage on the device, with no consent prompt and no cookie: the visitor makes the choice themself and nothing leaves the browser, as with the maps choice (Q03).
- D6: An inline head script before first paint is the only way a stored choice can avoid showing the device's appearance first; it reads storage and sets one attribute, nothing else, and the toggle's module handles Back, other tabs and presses. The inline script can't import the module, so it repeats only the stored-value check, with a comment to keep the two in sync (as Horizon's view-transition check does), and the tested function is the module's.
- D7: The menu choice leaves the menu open, so the visitor sees the result and can change it again.
- D8: The wording in R3 and R6 is the default; Chris reviews all new French and English wording (Q16).
- D9: The branch turns the dark appearance checkbox on, after T73 landed it off (T73 D6), so the toggle and the palette reach customers together.

## Open decisions
None.

## Boundaries
- AGENTS.md applies, including its pre-launch allowance: "Store access", "Branches and commits", "Checks", "Theme rules" and "Tests and documentation". Reports state each store action.
- Rendered checks run on Gamma-Dev's development theme through the `rendered-check` skill on its own port, after the identity check. Chris's own `shopify theme dev` on port 9292 is never stopped. Test announcements and the checkbox turned off exist only in the working tree during checks and are never committed.
- No Admin data changes; nothing on Primary.
- Evidence goes under `/home/chris/shopify/gamma-scs-handoff/design-review/<date>-<short-commit>-dark-mode-toggle/`.

## Checks
- `npm run check:all` passes: Theme Check with no errors and only the known Horizon warnings in README.md, types, unit tests (the new ones and the step choice's) and whitespace.
- `rendered-check` in French (`/`) and English (`/en`) at the widths in A1 and A5, with light and dark devices emulated, on the home page, a collection and a product page, with interaction by real input (A2–A6, A9).
- Cold loads with the scripts in the T49 evidence folder (A7).
- Theme editor check by Chris (A8).

## Steps
1. The choice: the next-choice rule and the stored value with their tests, storage, and the head script that applies the choice before first paint (A4, A7).
2. The toggle in the status row, its name and announcement, and the re-measured step ranges (A1–A3, A7).
3. The menu choice in the phone menu (A5).
4. Finish: no-script and checkbox-off checks, the checkbox turned on, revamp checks, `npm run check:all`, the editor check, and G42, G33 and G35 updated with the behaviour and verification (A6, A8, A9).

## Progress
Evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-14-d2c8233-dark-mode-toggle/` (`NOTES.md`; paths below are relative to it). Checks run on Gamma-Dev through a preview on port 9294 with its own unpublished theme, against a `dev` (`d2c8233`) preview on 9295, with the checkbox on in the working tree until step 4.
- [x] Step 1: `assets/gamma-appearance.js` exports `nextChoice` and `readChoice`, tested in `tests/gamma-appearance.test.mjs` (failed before the module existed). The head script is `snippets/gamma-appearance.liquid` (placement `head`), rendered by `snippets/gamma-tokens.liquid` with the dark tokens, so it reaches the theme and password layouts and `templates/gift_card.liquid` (there is no gift card layout) through `snippets/stylesheets.liquid` with no Horizon edit.
- [x] Step 2: the toggle cell in `sections/gamma-status-row.liquid`. A2 and A3 passed (`a2a3.log`). A1 passed (`a1/`): one 40 px line, nothing clipped, toggle 44 px between the announcement and the language control, at most one step above `dev` (short and long announcements at 750–768 px, a long one at 1280 px).
- [x] Step 3: the menu choice through the drawer's existing marked render. A5 passed (`a5.log`).
- [x] Step 4: the dark appearance checkbox on in `config/settings_data.json`; G42, G33 and G35 updated.
- A4 passed (`a4/`): with Dark on a light device (and Light on a dark one) the root attribute is set before first paint on a collection, after the row's language switch, a reload and Back, and on cold loads, whose trace filmstrips show the chosen ground from the first frame; System removed the value (A2's run); a stored `blue` gives System; with storage throwing the toggle still switches and no Gamma script errors (the one load error is Horizon's `recently-viewed-products.js`, the same on `dev`); a hidden tab takes up another tab's change when shown. The preview serves `no-store` pages, so Back never comes from the back/forward cache there: the module's `pageshow` re-read ran only from a synthetic event.
- A6 passed (`a6/`): without scripts neither control shows, a stored choice is ignored and the page follows the device, with the row laid out as on `dev`; with the checkbox off in the working tree neither control nor the head script renders, the page is light on a dark device and the stored value is kept.
- A7 passed (`a7/`): T49's cold-load script at the eight widths in both languages, 28 loads each with no stored choice and with Dark stored: no shift attributed to the row, and the step at first paint equals the settled one in all 56; header-only shifts up to 0.0302 against 0.0286 on `dev`. The unit tests pass in `npm run check:all`.
- A8: `npm run check:all` passes on the final tree (Theme Check 52 warnings and no errors, as on `dev`; types; 63 tests); the drawer's marked render is listed in README.md; the checkbox is on. Not run: the theme editor and a section reload (Chris).
- A9 passed (`a9/`): Tab goes from the store links to the toggle, then the language control, with the 2 px inset ring; the menu group's ring is 2 px Coal; icon contrast 18.9, 15.1 and 12.8:1 in light and 16.5, 14.0 and 12.2:1 in dark at rest, hover and pressed; option text 18.9 and 14.0:1, the frame 5.1 and 5.2:1; reduced motion runs no transition; forced colours keep the icon (21:1) and mark the checked option with the system's selection colour; at 200% zoom the row fits one line with the toggle (1920 px window) and the menu's options are 44 px and unclipped (1440 px window).
- Not run: Chris's wording review of the new French and English strings (D8) and his editor check (A8); a screen reader pass (none available).

Calls on details the plan left open:
- Step ranges: with the toggle, every step-0 threshold moves 46 px (`a1/threshold-*.log`); Gamma-Dev's hours are 7 h to 17 h and the widest French status, « Ouvre mercredi à 7 h », now fits from 1009 px. Step 1 now lasts to 1020 px when the toggle is in the row with scripts on (1000 px otherwise, as before). At the A1 widths the measured step equals the container query's in both languages; between 1000 and 1019 px a short status is corrected before first paint, as on `dev` today. If Primary's hours close at 17 h 30, French rows at 1018–1030 px are corrected the same way.
- The switch turns transitions off on every element until the new colours have painted (two frames), rather than listing the faded properties.
- The live region announces the same text as the new name (« Mode d’affichage : sombre »). The French strings use the typographic apostrophe, as the rest of `fr.json` does.
- The menu choice sits between the store group and the language select, through the existing marked render; the radios carry Horizon's `data-skip-node-update`, because opening the drawer re-renders the header and morph otherwise cleared the checked option. Both elements also re-apply the choice in `updatedCallback`.
- The module's script tag sits above the row: inside it, the row's `> *` rule laid it out as a 1 px cell.

## Review
Independent review of `d2c8233..0aea4eb` and a separate hands-on pass on its own preview (`independent/`): A2, A3, A4, A5 and A9's keyboard order passed again with real input in both languages; no defects. Findings:
- Fixed: when storage refuses a write but still reads (a full quota, some private modes), showing the page again (another tab, Back) read the old stored value and reverted the choice, against R5. A refused choice now holds for the page (`fix1/NOTES.md`: with writes throwing, Dark survives `visibilitychange` and `pageshow`; with normal storage another tab's change is still taken up). `npm run check:all` passes after the fix.
- Accepted, as on `dev`: with the toggle, step 0 fits from 1009 px at Gamma-Dev's hours while the container query holds step 1 to 1020 px, so a load at 1010–1019 px starts one step tighter and the first-frame fit corrects it before first paint (`a1/threshold-*.log`; `dev` does the same between about 965 and 999 px). A7 found no row shift.
- Accepted, plan-mandated (R6): the menu choice hides by the viewport and the toggle shows by the row's container, so a window of about 750–765 px with classic scrollbars shows neither, as the store group already does.
- Fixed: the README note on the drawer's complexity was its own commit; it's now part of the drawer's commit (Chris, 2026-12-14). The fold changed no file, so the checks stand, but the hashes after `16a4cb2` changed: `0aea4eb` is now `6a869ad`, and the tip is `f3bce3e`.
- Not settled by reading: whether a screen reader reads both the live region and the button's new name (no screen reader available).

## References
- T73's plan for the root attribute and the setting: [dark-mode-palette.done.md](dark-mode-palette.done.md).
- The status row's collapse, first-frame fit and controls: `sections/gamma-status-row.liquid`, `assets/gamma-status-row.js` and its tests in `tests/gamma-status-row.test.mjs`; G33 requirements 6–11.
- The phone menu's language select and store group: `snippets/header-drawer.liquid`; G35.
