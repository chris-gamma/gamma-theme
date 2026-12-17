# Campaign pages on the revamp (T41)

Status: ready
Repository: gamma-theme · Branch: `feature/revamp-campaigns-templates` from current `dev`
Verified against: `dev` at `673a513` (2026-12-17)
Specs: `specs/promotions.md` (G19, requirement 24 "Revamp"), `specs/design-language.md` (Building the revamp)
Integrate: automatically, once the checks and review pass

## Goal
Customers reading a campaign see it built from the same plate, rules and type roles as the rest of the revamped storefront: the hero reads as one promotion object with its cards, price lists scan like a spec sheet, and the index's featured campaign has real weight instead of a white gap. It fails if any campaign artwork is cropped, a second red primary appears in view, or any campaign state, gate or wording changes.

## Requirements
- R1 Hero plate: the campaign hero is a promotion plate (Paper, 1 px Frame, 3 px Coal top edge, 2 px radius). From 990 px text and artwork sit in equal halves with 40 px padding and a 48 px gap, vertically centred; below that the artwork comes first. On phones the artwork runs to the plate's edges at its top (square corners inside the frame) with the text 16 px in from the edges. The eyebrow takes the brand-line role (14 px bold Ink), the dates stay directly under the title, the lede keeps its 66ch measure, and the actions sit 24 px below the text. A hero without artwork is the same plate with text only. Q83.
- R2 Artwork whole: hero and feature-card artwork keep their 3:2 ratio and are never cropped to fill (design language, Imagery); the Brand badge stays over the artwork's top-left at its current insets.
- R3 Ruled price lists: lists inside an offer's text render as rows: a 1 px Coal rule above the list, each item a row with 10 px vertical padding on a 1 px Frame rule, no bullets, tabular figures, within the 64ch text measure. Ordered lists keep their numbers. Lists elsewhere (fine print, terms, groups) are unchanged. Q83.
- R4 Feature row: on the index (and wherever the feature card renders: the home promotions band) a featured campaign spans the whole grid row from 750 px: artwork whole on the left half, body vertically centred on the right with the title in the section role and the summary in the lede role; below 750 px it stacks like any card. Q83.
- R5 Unchanged elsewhere: the callout, group label rail, card grid, product and promotion cards, notices, state views, fine print, gates, dates and every string stay as they are, apart from the spacing R1 sets.

## Acceptance criteria
- [ ] A1 Hero plate (R1, R2): on the live STIHL AS holiday campaign and a campaign without artwork, French and English at 320, 390, 750, 768, 1024, 1280, 1440 and 1920 px, the hero matches the approved mock (`mock/sheets2/hero2-*`, option a) with no overflow or clipped text; computed styles show the plate's border, top edge and radius, the 40/48 px spacing from 990 px and the eyebrow at 14 px bold Ink. Shown by: rendered-check captures and an `info` read.
- [ ] A2 Art whole (R2): the hero and feature artwork's rendered box ratio is 1.5 (±0.01) and `object-fit` isn't `cover` at every width. Shown by: `info` read.
- [ ] A3 Price list rows (R3): the holiday price list renders as ruled rows with tabular figures in both languages; a campaign whose fine print or terms contain a list shows it unchanged. Shown by: captures and a computed-style read.
- [ ] A4 Feature row (R4): on the index at 768, 1024 and 1440 px the scheduled fixture (the featured card) spans the row with no blank area under its art; at 390 px it stacks; the home promotions band shows the same treatment. Shown by: captures of the index and the home page.
- [ ] A5 States and gates (R5): ended, scheduled and paused campaigns, the empty index and the callout on `/collections/t33-fixture-tools-a` render as on `dev` apart from the hero, and the page text and labels match `dev` (`compare.mjs` with `"text": true`). Shown by: before/after captures.
- [ ] A6 One red primary (R1): the red "Voir les offres" stays the only red primary in view at each width; keyboard Tab reaches the back link, the hero's actions and the offer overview in order with visible focus. Shown by: a keyboard pass.
- [ ] A7 Revamp checks: the eight widths in both languages, 200% zoom at 1440 and 768, dark appearance on (G42) with no light remnant in the hero plate, and layout shift no worse than `dev`. Shown by: rendered-check and the performance-check layout shift sweep.

## Out of scope
- Campaign wording (Q16 stays open), data, eligibility, gates and the editor preview.
- The promotion card's own frame (Q82), product cards, the callout's look, the blog, article, 404, password and gift card templates (T81, T82).

## Decisions
- D1 Hero, lists, feature card: as Q83 and the approved mock-ups.
- D2 Rejected options: the Concrete band with a buy-box plate (B) and the open hero without a panel, because the plate ties the hero to its cards; bullets kept as they are; the ordinary-size feature card.
- D3 Where the code goes: the hero and list rules in `sections/gamma-promotion.liquid`'s stylesheet, the feature row in `snippets/gamma-promotion-card.liquid` and the grids that place it (`sections/gamma-promotion-index.liquid`, `sections/gamma-promotion-home.liquid`). No Horizon file changes.
- D4 Dark appearance: the plate uses the existing tokens, so it follows Q76 without new values.

## Open decisions
None.

## Boundaries
AGENTS.md (Store access, Branches and commits, Theme rules, pre-launch allowance). Rendered checks on Gamma-Dev only; no store data changes. Don't edit Horizon files.

## Checks
- `npm run check:all` passes (Theme Check no errors and no new warnings against `dev`).
- Rendered-check captures before (on `dev`) and after, both languages, the revamp checks' eight widths; `compare.mjs` reviewed.
- Keyboard and focus pass on the campaign page; reduced motion unchanged.
- Performance-check layout shift sweep on the campaign page and index.

## Steps
1. Capture the baseline on `dev` for the routes in A1, A4 and A5 (A5, A7).
2. Build the hero plate and keep the art whole (A1, A2, A6).
3. Rule the offer lists (A3).
4. Make the feature card a full row on the index and the home band (A2, A4).
5. Run the checks and the after captures, compare, and record results here (A5, A7).

## Progress
Not started.

## Review
Not reviewed.

## References
- Design review: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-17-673a513-campaigns-templates/` (`PLAN.md` sections 3, 4 and 8; mock CSS in `mock/gen2.py`, a reference, not an authority; approved option a in `mock/sheets2/hero2-*`, `offer2-*`, `index2-*`).
- Gamma-Dev routes: `/pages/promotions`, `/pages/promotions/stihl-holiday-as-sets` (live, with artwork), `/pages/promotions/g19v-stihl-battery-bonus` (ended), `/pages/promotions/s2-fixture-scheduled-preview` (scheduled, featured), `/collections/t33-fixture-tools-a` (callout).
