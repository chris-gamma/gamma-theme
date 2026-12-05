# Header menu: two lines from 750 px (T47)

Status: draft
Repository: gamma-theme · Branch: `fix/header-menu-two-lines` from current `dev`. It starts after the mega menu panels fix (T44, `fix/mega-menu-panels`) is integrated.

## Goal
G30 says the six menu items never take three lines from 750 px. The header revamp's (T35) sweep found French on three lines at 750 and 760 px. On 2026-12-04 Chris kept the criterion and asked that the shift points stay Horizon's (Q53). This branch brings French back to two lines there without adding a breakpoint.

## Requirements
1. **Two lines from 750 px (G30, Q53).** From 750 px the six menu items never take three lines, in either language, with the cart closed or docked.
   - No new breakpoint is added. The fix changes the narrow-header step (headers 750 to 1099 px wide) as a whole, so the menu still changes at Horizon's 750 px and G30's 1100 px.
   - Links stay at least 14 px.
   - The two-line header stays 101 px with its 1 px rule (G30's 100 px plus the rule).
   - Wider headers are unchanged.

## Acceptance criteria
- [ ] A1 (R1): a 10 px sweep from 750 to 1920 px runs in French and English, with the cart closed and docked.
  - The menu never takes three lines, and elsewhere it meets G30's line criteria.
  - Links measure at least 14 px, and the two-line header 101 px with its rule.
- [ ] A2 (R1): the mega menu panels' pointer-path and keyboard checks still pass at 768 and 1024 px in both languages.
- [ ] A3: `npm run check:all` passes.

## Out of scope
- Menu content: the labels and the number of items stay as they are (G30's content guidance).
- The panels (T44), rental links (T48) and the font swap (T49).

## Decisions
- D1 (Q53, Chris, 2026-12-04): T35's choices stand as built and are recorded in G30 and G33–G35. G30 keeps its criterion of two lines from 750 px, and the shift points stay Horizon's.

## Open decisions
None.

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
Not started.

## References
- The header revamp's sweep: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-02-b8d5cc3-revamp-header/evidence/header-sweep.mjs`. G30's verification note for T35 records French on one line from 1360 px, two lines from 770 to 1350 px and three lines at 750 and 760 px only; English one line from 1270 px.
- Narrow headers: G30's step for headers 750 to 1099 px wide sets 15 px links, a 4 px gap between items and 16 px on each side of the menu, with 5 px link padding (G30, "Requirements").
- Review evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/` (`probe.mjs`, `mega5.mjs`).
