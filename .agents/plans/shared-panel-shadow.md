# Quick Add and the hours panel on the shared panel shadow (T79)

Status: in review
Repository: gamma-theme · Branch: `fix/shared-panel-shadow` from current `dev`
Verified against: `dev` at `6c0197d` (2026-12-15)
Specs: `specs/design-language.md`: Shape and surfaces; G42, the dark appearance (shadows)
Integrate: automatically, once the checks and review pass (Chris, 2026-12-15)

## Goal
Panels that open over the page share one shadow, `--gamma-panel-shadow`: `0 10px 28px rgb(17 17 17 / 14%)`, and black at 42% in dark. Two have their own: the Quick Add dialog (`0 5px 30px rgb(0 0 0 / 15%)`, Horizon's) and the store hours panel in the status row (`0 8px 24px rgb(0 0 0 / 0.18)`), both unchanged in dark, where they barely show. It fails if another dialog or the panels' size, place or behaviour change.

## Requirements
1. The Quick Add dialog and the status row's hours panel cast `--gamma-panel-shadow`, with its dark value in the dark appearance. The status row's other panels that share the hours panel's style follow it.
2. The change doesn't edit a Horizon file when a Gamma rule can do it.
3. `DESIGN.md`'s shadow vocabulary and `.impeccable/design.json` list the shared shadow only.

## Acceptance criteria
- [x] A1 (R1): in light and dark, the computed shadow of both panels equals that of the sort menu or the search dialog, in French and English at 390 and 1440 px, wherever the panel shows; captures show it isn't clipped.
- [x] A2 (R1): the size and position of both panels equal `dev`'s; Quick Add and the hours panel open and close by click and keyboard.
- [x] A3 (R3): the documents read back against the rendered values.
- [x] A4: `npm run check:all` passes with no new warning.

## Out of scope
- The mega menu, drawers and the cart's pinned summary (their rule changes in T80).

## Decisions
- D1 (Q81): both panels take the shared shadow.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance. Rendered checks on Gamma-Dev previews, never port 9292. No Admin change; no Primary operation beyond the push of `dev` that integration needs.

## Checks
- `npm run check:all`.
- `rendered-check` for A1 and A2.

## Steps
1. Apply the token to both; check A1 and A2.
2. Update the documents; check A3 and A4.

## Progress
Done, measured on Gamma-Dev on the tree of the branch's commit, against `dev` at `e45bc42`.
- A1: both panels compute `0 10px 28px rgb(17 17 17 / 14%)` in light and `0 10px 28px rgb(0 0 0 / 42%)` in dark, as the sort menu does, in French and English at 390 and 1440 px. So does the hours panel shown without scripts (light).
- The status row clipped an open panel 32 px below it, and the shared shadow reaches 38 px, so the clip is now 38 px there. The row's other panels cast no shadow and look the same.
- On phones Quick Add sits at the bottom of the screen, so most of its shadow falls below the edge.
- A2: both panels have `dev`'s size and position in all eight cases; both open and close by click, Enter and Escape, with focus back on their button.
- A3: read back.
- A4: `npm run check:all` passes: 0 errors, 52 warnings, 63 tests.
- Evidence: `build/shared-panel-shadow/` in the folder of the mock-up under References.

## Review
Independent, read-only: no findings. The hours panel without scripts was measured in light only.

## References
- `snippets/quick-add-modal-styles.liquid:45`; `sections/gamma-status-row.liquid:835`; `assets/gamma-branding.css:44`; `snippets/gamma-dark-tokens.liquid:168`.
- Mock-up: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-15-6c0197d-design-language-mismatches/fig-dialogs.jpg`.
