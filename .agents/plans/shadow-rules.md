# The shadow rules match the built theme (T80)

Status: ready
Repository: gamma-theme · Branch: `docs/shadow-rules` from `dev` with T79 integrated
Verified against: `dev` at `6c0197d` (2026-12-15)
Specs: `specs/design-language.md`: Shape and surfaces
Integrate: automatically, once the checks and review pass (Chris, 2026-12-15)

## Goal
The visual design language gives the mega menu and the cart's pinned summary shadows of their own and says drawers cast the panel shadow. The theme does none of this, and Chris keeps the theme as built: the open mega menu casts the shared panel shadow (on `.header__underlay-open::after`), the cart's summary has a line and a fade, and drawers have a line at their edge.

## Requirements
1. The Shape and surfaces rule says: dialogs, popovers and menus that open over the page cast one shared shadow, with its light and dark values, the mega menu included; drawers cast none, with a 1 px Coal line at their edge and the page dimmed behind them when they overlay it; the cart drawer's pinned summary has a 1 px Frame line and the lines fade out above it.
2. No other spec, `DESIGN.md` or `.impeccable/design.json` contradicts it; `DESIGN.md` names the mega menu among the panels with the shared shadow.

## Acceptance criteria
- [ ] A1: the rule's values equal the computed ones in light and dark, for the cart, filter and phone menu drawers, the mega menu and the cart summary.
- [ ] A2: a search for "shadow" in `.agents/plans/specs/`, `DESIGN.md` and the sidecar finds no contradiction.
- [ ] A3: no theme file in the diff; `npm run check:all` passes.

## Out of scope
- Any theme change.

## Decisions
- D1 (Q81): the theme stays and the rule follows it, for the mega menu, the cart's pinned summary and drawers.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance. Rendered checks on Gamma-Dev previews, never port 9292. No Admin change; no Primary operation beyond the push of `dev` that integration needs.

## Checks
- `npm run check:all`.
- Computed shadows read on a Gamma-Dev preview for A1; the filter drawer and the phone menu weren't measured before this plan.

## Steps
1. Measure A1, correct the rule and the documents, then A2 and A3.

## Progress
Not started.

## Review
Not started.

## References
- Measurements: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-15-6c0197d-design-language-mismatches/values-shadow.json` and `underlay.mjs`; mock-ups `fig-mega.jpg`, `fig-cart.jpg`, `fig-drawer.jpg`.
