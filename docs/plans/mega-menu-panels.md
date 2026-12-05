# Mega menu panels: pointer path and panel height (T44)

Status: ready
Repository: gamma-theme · Branch: `fix/mega-menu-panels` from current `dev`. It starts after the header search fix (T43) and collections and search (T36) are integrated, as the development plan's order sets.

## Goal
The review of the integrated header revamp (T35) on 2026-12-04 found two defects in the mega menu's panels against G30's acceptance criteria:
- A straight pointer path from a first-line menu item down to its panel closes the panel.
- Scrolling panels end below the window.

This branch fixes both, so the panels behave as approved before the home page (T37) is built under them.

## Requirements
1. **Pointer path (G30).** With the two-line menu, moving the pointer straight down from any first-line item that has a panel reaches that panel. It doesn't open or close on another item on the way, whatever lies on the second line beneath it.
   - While that panel is open, the strip under its item belongs to it. A second-line item partly beneath opens, after the usual hover-intent delay, once the pointer is on a part of it outside that strip, or after the first panel has closed.
   - With no panel open, every second-line item opens on hover as before.
   - Hover intent, click, Enter, Escape and focus return behave as before.
2. **Panel height (G30).** A panel that scrolls fits inside the window at the top of the page: its bottom edge and padding are visible, and every link reached by Tab is fully visible with its focus ring. After the status row has scrolled away, a panel may be shorter than the window allows.

## Acceptance criteria
- [ ] A1 (R1): a straight path is traced in 16 ms steps from every first-line item that has a panel down to 40 px below the header.
  - It runs at 768, 990, 1024, 1100 and 1180 px in both languages, and at 1280 px in French, where the menu has two lines.
  - Today those items are « Outils et équipement » / "Tools & equipment" and « Pièces et accessoires » / "Parts & accessories".
  - Each path ends with that item's panel open and no other item entered.
  - One-line straight paths still pass at 1280 px in English and at 1366 and 1440 px in both languages.
- [ ] A2 (R1): at 1024 px in both languages and at 1280 px in French:
  - with the Tools panel open, a second-line item partly under its item opens once the pointer reaches its uncovered part;
  - with no panel open, every second-line item opens on hover.
- [ ] A3 (R1): hover, click, Enter, Escape and focus return on the panels are unchanged at 1024 and 1440 px in both languages.
- [ ] A4 (R2): at the top of the page at 1024×768, 1366×768 and 1440×900, in French and English:
  - the Tools and Parts panels' bottom edges are inside the window when scrolled to their end;
  - Tab from the open item's submenu button reaches every link (50 in Tools and 45 in Parts today), each fully inside the window with its ring;
  - the measured panel heights are recorded in G30.
- [ ] A5: `npm run check:all` passes.

## Out of scope
- Diagonal pointer paths, which close the panel because Horizon's safety box is only as wide as the link; reported upstream.
- The menu's line count (T47), its rental links (T48) and the font swap (T49).

## Decisions
- D1: Both fixes are scoped Gamma CSS, with no script change. The evidence points to stacking order and a height calculation in Gamma's own rules; confirm the cause before fixing.
- D2: A second-line item partly under an open item's path waits until the pointer leaves that path. The path exists to reach the panel, and the item stays reachable by its uncovered part, by click and by keyboard.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance.
- Rendered checks run on Gamma-Dev's development theme through the `rendered-check` skill, on port 9293 after the identity check. No Admin or Primary operation is needed.
- Impeccable: check `telemetry status` first. Detect, audit, critique, polish, harden and adapt are allowed on the header. Never run init, shape, extract, document, world, live, hooks, pin, the storage verbs, login, health or telemetry on.

## Checks
- `npm run check:all` passes (Theme Check with no errors and only the known Horizon warnings in README.md, types, unit tests, whitespace).
- Pointer paths and keyboard: the evidence folder's `probe.mjs` (its `pointerPath` step) and `mega5.mjs`, on `/collections/chainsaws` and `/en/collections/chainsaws` at the widths in A1–A4.
- Revamp checks 3 and 8 for the header. Impeccable's polish on the open panels in both languages at 1024 and 1440 px.

## Steps
1. Pointer path. Make the active item's path reach its panel over the second line; run A1–A3.
2. Panel cap. Size the scrolling panel against the status row and header together; run A4 and record the heights in G30.
3. Finish. Run `npm run check:all` and the polish pass, then update G30's record in the development plan (A5).

## Progress
- Step 1 done: the open item's safety box sits above the second line and stays while its panel is open. A1 passed on all 37 paths (two-line paths at 768–1280 px failed before); A2 passed in every case. Call: the strip also keeps its panel when the pointer stops in it, as R1 asks, so a click there follows the open item's link rather than the item beneath; if that's wrong, the box can show only while the pointer moves, as Horizon does.
- Remaining: step 2 (panel cap), step 3 (A3, A4, checks, polish, G30's record).

## References
- Review evidence is in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/`:
  - `findings.md` #14 and #15;
  - `mega2/mega2.json`, `mega2/panel-*.png`, `mega2/kbd-panel.json`, `probes2.log` and `probes3.log`;
  - the scripts `probe.mjs` and `mega5.mjs`.
- Pointer path cause: the safety box is the active link's `::after` (`blocks/_header-menu.liquid:365-376`, sized by `assets/header-menu.js:225-233`); the second line's list items paint above it.
- Panel cap: `assets/gamma-branding.css:1700-1702` subtracts `--header-height`, which leaves out the status row. Horizon keeps `--header-group-height` equal to the row plus the header (`assets/utilities.js:836-856`, `:892`).
- Measured on `4e6c37f`:
  - panels ended 39–40 px past the window at 1024×900, 1280×900, 1366×768 and 1440×900;
  - focused links at the panel's foot sat 1–4 px below the window.
