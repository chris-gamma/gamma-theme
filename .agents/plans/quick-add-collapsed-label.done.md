# Quick Add: no label showing when collapsed (T45)

Status: done
Repository: gamma-theme · Branch: `fix/quick-add-collapsed-label`, stacked on the header font fix (T49, `fix/header-font-swap` at `63fb445`) at Chris's request, and rebased onto `dev` once that fix is integrated.
Verified against: `dev` at `07a730d` (when written)
Specs: `specs/design-language.md`: G25 (Design language foundation)

## Goal
The review of the integrated foundation revamp (T34, G25) on 2026-12-04 found that the product card's collapsed Quick Add button shows a 1 px sliver of its label at its inside right edge. This branch makes the collapsed button show only its icon, before the home page (T37) is built on the card.

## Requirements
1. **Quick Add collapsed (G25).** Collapsed, Quick Add shows only its icon inside its border, with no part of its label, at any device pixel ratio. Expanded on hover or focus, its added state and its disabled state look as they do today.

## Acceptance criteria
- [ ] A1 (R1): 8× edge captures of a card's collapsed Quick Add show only the icon and the border:
  - at 390 px with touch, in French and English, at device pixel ratios 1, 2 and 3;
  - at 1440 px with the card hovered but not the button.
- [ ] A2 (R1): hover and focus still open the label, and the added and disabled states are unchanged (captures at 1440 px in both languages).
- [ ] A3: `npm run check:all` passes.

## Out of scope
- The sale badge on a price-range product whose first variant has a compare-at price (Horizon's card gallery; reported upstream).
- The backorder wording (T50) and the section presets (T51).

## Decisions
- D1: The collapsed width is corrected in Gamma's own rule, with no Horizon change. Chromium draws the 1.5 px border 1 px wide, so the current width leaves 1 px of label showing.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance.
- Rendered checks run on Gamma-Dev's development theme through the `rendered-check` skill, on port 9293 after the identity check. No Admin or Primary operation is needed.
- Impeccable: check `telemetry status` first. Detect, audit, critique, polish, harden and adapt are allowed on the card. Never run init, shape, extract, document, world, live, hooks, pin, the storage verbs, login, health or telemetry on.

## Checks
- `npm run check:all` passes (Theme Check with no errors and only the known Horizon warnings in README.md, types, unit tests, whitespace).
- The evidence folder's `qa-edge.mjs` for A1; captures at 1440 px for A2.
- Revamp checks 1 and 5 for the card.

## Steps
1. Correct the collapsed width; run A1 and A2.
2. Finish. Run `npm run check:all`, then update G25's record in `specs/design-language.md` (A3).

## Progress
- Step 1: the collapsed icon width subtracts 2 px instead of 3 in `assets/gamma-branding.css`. A1 and A2 not run yet: the rendered checks wait for the header font fix's session to free Gamma-Dev's development theme.
- Step 2: G25's requirement 8 already names this; its verification note goes in with the integration, as AGENTS.md says.

## Review
- Code review (fresh reviewer, `6de7528`): no findings. Rendered acceptance on `6ae4aac` (the home doors' tip, which carries this fix), Gamma-Dev unpublished theme `gamma-theme/batch-check`: A1 passed (8× edge captures at 390 px with touch in both languages at densities 1, 2 and 3, and at 1440 px with the card hovered: icon and border only; the button 44 px with a 1 px border drawn); A2 passed (hover opens the label to 112.7 px in French and 86.8 px in English, Tab focus opens it with the Coal ring, the added state shows after Enter, the disabled state simulated at 0.6 opacity). A3: `npm run check:all` passed on the merged tree `f31aca5`. Evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-e909bbf-batch-acceptance/quick-add/`.

## References
- Review evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/` (`findings.md` #1; `verify/qa-edge-*.png`, `verify/probe-*.json`; `audit-t34-product-card.md`; the script `qa-edge.mjs`).
- `assets/gamma-branding.css:1028` subtracts 3 px for a 1.5 px border. Horizon's own rule (`snippets/quick-add-styles.liquid:56-57`) subtracts 4 px for its 2 px border, which renders exactly. Subtracting 2 px covers a border drawn at 1, 1.33 or 1.5 px.
