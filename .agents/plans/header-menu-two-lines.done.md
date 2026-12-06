# Header menu: two lines from 750 px (T47)

Status: done
Repository: gamma-theme · Branch: `fix/header-menu-two-lines` from current `dev`. It starts after the mega menu panels fix (T44, `fix/mega-menu-panels`) is integrated.

## Goal
G30 says the six menu items never take three lines from 750 px. The header revamp's (T35) sweep found French on three lines at 750 and 760 px. On 2026-12-04 Chris kept the criterion and asked that the shift points stay Horizon's (Q53). This branch brings French back to two lines there without adding a breakpoint.

## Requirements
1. **Two lines from 750 px (G30, Q53).** From 750 px the six menu items never take three lines, in either language, with the cart closed or docked.
   - No new breakpoint is added to the header. The fix changes the narrow-header step (headers 750 to 1099 px wide) as a whole, so the menu still changes at Horizon's 750 px and G30's 1100 px.
   - Links stay at least 14 px.
   - The two-line header stays 101 px with its 1 px rule (G30's 100 px plus the rule).
   - Wider headers are unchanged.
2. **Docked cart.** With a drawer docked, Horizon squeezes the page from a 990 px window and the cart drawer takes 480 px, so windows from 990 to 1229 px leave a 510 to 749 px header that still shows the desktop menu: three to six lines, up to 261 px tall. The menu doesn't take three lines in any header the docked cart leaves.

## Acceptance criteria
- [x] A1 (R1): a 10 px sweep from 750 to 1920 px runs in French and English, with the cart closed and docked.
  - The menu never takes three lines, and elsewhere it meets G30's line criteria.
  - Links measure at least 14 px, and the two-line header 101 px with its rule.
- [x] A2 (R1): the mega menu panels' pointer-path and keyboard checks still pass at 768 and 1024 px in both languages.
- [x] A3: `npm run check:all` passes.
- [x] A4 (R2): the docked sweep from 990 to 1230 px in both languages shows no header with three or more menu lines, and the drawer still opens, closes with Escape and returns focus at 990, 1024, 1229, 1230 and 1440 px.

## Out of scope
- Menu content: the labels and the number of items stay as they are (G30's content guidance).
- The panels (T44), rental links (T48) and the font swap (T49).

## Decisions
- D1 (Q53, Chris, 2026-12-04): T35's choices stand as built and are recorded in G30 and G33–G35. G30 keeps its criterion of two lines from 750 px, and the shift points stay Horizon's.
- D2 (Chris, 2026-12-05): drawers overlay the page instead of squeezing it below a 1230 px window, so the docked cart (480 px) never leaves a header under 750 px. Marked edits move Horizon's 990 px in `MODAL_BREAKPOINT` (`assets/theme-drawer.js`) and the restore and squeeze queries (`snippets/theme-drawer.liquid`) to 1230 px; every drawer follows them, and an open drawer no longer survives a navigation from 990 to 1229 px. The filters drawer's "See results" button, which Horizon hides from 990 px, shows below 1230 px with it. This is a drawer threshold, not a header breakpoint: the header's shift points stay Horizon's (D1). The page's 990 px scroll container stays Horizon's. The phone menu for narrow headers was the alternative.
- D3 (Chris, 2026-12-05): in the narrow step, lines are capped at 500 px with padding and stay centred in the menu's column, so English never fits on one line there.
- D4 (Chris, 2026-12-05): a drawer that overlays the page dims it as the search modal does (the same backdrop tint and `brightness(0.75)` fade-in, fading out on close); the squeezed sidebar has no backdrop and stays undimmed.

## Boundaries
AGENTS.md applies, including its pre-launch allowance.
- Rendered checks run on Gamma-Dev's development theme through the `rendered-check` skill, on port 9293 after the identity check. No Admin or Primary operation is needed.
- Impeccable: check `telemetry status` first. Detect, audit, critique, polish, harden and adapt are allowed on the header. Never run init, shape, extract, document, world, live, hooks, pin, the storage verbs, login, health or telemetry on.

## Checks
- `npm run check:all` passes (Theme Check with no errors and only the known Horizon warnings in README.md, types, unit tests, whitespace).
- The 10 px sweep from 750 to 1920 px, cart closed and docked, in both languages, on `/collections/chainsaws` and `/en/collections/chainsaws`. `header-sweep.mjs` in the header revamp's evidence folder ran this sweep for T35.
- The evidence folder's `probe.mjs` (`pointerPath`) and `mega5.mjs` at 768 and 1024 px for A2.
- Revamp checks 3 and 8 for the header at 750, 768 and 1024 px.

## Steps
1. Measure the narrow step at 750 and 760 px in French.
2. Tighten the step as a whole; run A1 and A2.
3. Finish. Run `npm run check:all`, then update G30's record in the development plan with the sweep's result (A3).

## Progress
- Done: R1. The narrow step uses 14 px links and caps lines at 500 px with padding, so the menu's column keeps its width and the lines stay centred (Chris chose cap, keep centred). 15 px with tighter spacing left French 3 px to spare at 750 px, and 14 px alone put English on one line at 970 and 980 px. A1 with the cart closed, A2, revamp checks 3 and 8 and A3 passed; results are in G30's record. Evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-05-4ca9147-header-menu-two-lines/` (`sweep.mjs`, `summarise.js`, `menu-probe.mjs`, `kbd-a4.mjs`, `focus.mjs`).
- Done: R2 (D2). The docked sweep (A1) in both languages has no three-line header: the cart overlays a full-width header to 1220 px and squeezes from 1230 px. A4's drawer checks (`drawer-a4.mjs`, `drawer-a4.jsonl`) passed at all five widths in both languages; the first run's first tab read before the drawer module loaded, and the rerun passed. `npm run check:all` passed again. Results are in G30's record; README lists the marked drawer edits for Horizon updates.
- Done: review fixes. All sweeps had hidden scrollbars; with visible ones (10 px) the header was 740 px at a 750 px window, closed, and at 1230 px, docked, and French took three lines. The narrow step now has no lower bound and 12 px sides, which keep French on two lines down to a 734 px header (`narrow-header-probe.mjs`, `spacing-probe.mjs`). All eight sweeps (`sweep-*`, and `sb-*` from `sweep-scrollbars.mjs`) show no three-line header. D4's dimming is checked by `backdrop-probe.mjs` (captures in `backdrop/`).
- The preview's session expires after about an hour (401 on every request); a check that finds no menu at all needs a restart, not a fix.
- Done: the plan review found the filters drawer overlaying from 990 to 1229 px without its "See results" button; it now shows there, closes the drawer and stays hidden from 1230 px, in both languages (`filters-see-results.mjs`).
- Integrated into `dev` by `904c35a`. Not run: the scrollbar case in a real Windows browser, the chat drawer, and the design-review finishing steps (polish, harden, detector).
- The sweep's first row after docking at 1920 px can read before the squeeze lifts; recheck a stray row with a longer wait (`sweep-slow.mjs`).
- `npm run check:all` reports two warnings Horizon v4.5.0 doesn't (unused `@param`s in `snippets/gamma-money.liquid` and `snippets/gamma-store-hours-entry.liquid`); they are on `dev` too and outside this branch.

## References
- The header revamp's sweep: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-02-b8d5cc3-revamp-header/evidence/header-sweep.mjs`. G30's verification note for T35 records French on one line from 1360 px, two lines from 770 to 1350 px and three lines at 750 and 760 px only; English one line from 1270 px.
- Narrow headers: G30's step for headers 750 to 1099 px wide sets 15 px links, a 4 px gap between items and 16 px on each side of the menu, with 5 px link padding (G30, "Requirements").
- Review evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/` (`probe.mjs`, `mega5.mjs`).
