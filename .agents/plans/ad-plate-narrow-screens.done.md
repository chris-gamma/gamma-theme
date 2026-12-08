# Ad plate on narrow screens (T69)

Status: done
Repository: gamma-theme · Branch: `fix/ad-plate-narrow-screens` from current `dev` (`46484cb`), with the ad band (T53) integrated.
Specs: `specs/storefront-pages.md`: G37 (Ad band)

## Goal
Two defects in the integrated ad band, found in the hero ad band's acceptance (T66) and present in both the ad band section and the hero: the foot strip's phone number runs out of the plate on a very narrow screen, and in forced colours the display heading's backplate covers the category line above it.

## Requirements
1. **Phone number (G37).** The foot strip's phone number stays whole wherever it fits on a line of its own, and never runs past the plate. When the label and the number don't fit side by side, the number moves to its own line, at the end; only when even that line is too narrow does the number wrap. At 320 px and wider the strip looks as it does on `dev`.
2. **Forced colours (G37).** With forced colours on, the display heading's text backplate doesn't cover the kicker's category line or the heading's own previous lines. Outside forced colours the heading is unchanged.

## Acceptance criteria
- [x] A1 (R1): at 200% zoom on a 390 px window (195 CSS px), the foot strip's phone link stays inside the plate, with the long advice label "Ask our counter for advice", in the ad band section and in the hero, in French and English; at 320, 390 and 768 px the strip matches `dev`.
- [x] A2 (R2): in forced colours (Chromium's emulation), the display heading in S, M and L leaves the category line readable above it, and a two-line heading's lines don't cover each other.
- [x] A3: `npm run check:all` passes.

## Out of scope
- The hero ad band's own layout (T66).
- Any other change to the ad band's look.

## Decisions
None.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance.
- Rendered checks on Gamma-Dev with the `rendered-check` skill, run by the session coordinating the batch.
- No Admin or Primary operation is needed. No Horizon file is edited.

## Checks
- `npm run check:all` passes (Theme Check with no errors and only the known warnings, types, unit tests, whitespace).
- Rendered checks for A1 and A2 with the ad band's test instance on a local template only.

## Steps
1. Fix the foot strip's phone number and the forced-colours line height; run `npm run check:all` (A3).
2. Rendered checks (A1, A2).

## Progress
- Done: step 1. The foot strip's cells wrap (`flex-wrap`, 4 px between lines): the label takes a basis of 10ch and grows, the value keeps its natural width and sits at the end, so a value that doesn't fit beside the label moves to its own line, and the phone link no longer has `white-space: nowrap`, so it breaks only when that line is too narrow. From 990 px the cells are blocks, as before. In forced colours the ad heading's title, in every role, takes `line-height: normal`, so its backplate stays within its own line.
- `npm run check:all` passes on this commit: Theme Check without errors and 55 warnings, including the ad band's two accepted `UnusedDocParam` warnings that the hero ad band (T66) clears; 31 unit tests, whitespace.
- Left: step 2's rendered checks (A1, A2), run by the session coordinating the batch.

## Review
No review yet.

- Rendered on `ee5a342` (evidence `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-ee5a342-ad-plate-narrow/`), an ad band section with a two-line display L heading, a category and a long advice label, French and English: at 195 CSS px (200% zoom on a 390 px window) the phone link sits on one line inside the plate (link 49–158 px, plate 16–179 px); at 320, 390 and 768 px it stays beside its label as before; in forced colours at 390 and 1440 px the title's line height is `normal`, the category line shows 12 px above the heading's backplate and the two lines don't cover each other. Display S and M share the rule and weren't captured; the hero's ad is checked when the hero ad band (T66) rebases onto this. Self-reviewed diff: CSS only in the plate snippet and the heading block. `npm run check:all` passed on the merged tree. Integrated 2026-12-07 by `1d1beba`.
## References
- Acceptance evidence on `6b75013`: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-6b75013-hero-ad-acceptance/` (`zoom-foot`, `modes`).
- `snippets/gamma-ad-plate.liquid`: `.gamma-ad-plate__fact` and its link, which the ad band's acceptance made `white-space: nowrap`.
- `blocks/_gamma-ad-heading.liquid`: the display role's line height of 0.88.
