# Campaign pages on the revamp (T41)

Status: done
Repository: gamma-theme · Branch: `feature/revamp-campaigns-templates` from current `dev`
Verified against: `dev` at `673a513` (2026-12-17)
Specs: `specs/promotions.md` (G19, requirement 24 "Revamp"), `specs/design-language.md` (Building the revamp)
Integrate: automatically, once the checks and review pass

## Goal
Customers reading a campaign see it built from the same plate, rules and type roles as the rest of the revamped storefront: the hero reads as one promotion object with its cards, price lists scan like a spec sheet, and the index's featured campaign has real weight instead of a white gap. It fails if any campaign artwork is cropped, a second red primary appears in view, or any campaign state, gate or wording changes.

## Requirements
- R1 Hero plate: the campaign hero is a promotion plate (Paper, 1 px Frame, 3 px Coal top edge, 2 px radius). From 990 px text and artwork sit in equal halves with 40 px padding and a 48 px gap, vertically centred; below that the artwork comes first. On phones the artwork runs to the plate's edges at its top (square corners inside the frame) with the text 16 px in from the edges. The eyebrow takes the brand-line role (14 px bold Ink), the dates stay directly under the title, the lede keeps its 66ch measure, and the actions sit 24 px below the text. A hero without artwork is the same plate with text only. Q83.
- R2 Artwork whole: hero artwork keeps its own shape, between 4:3 and 16:9 (`specs/promotions.md` requirement 21), and feature-card artwork its 3:2 tile; neither is cropped to fill (design language, Imagery); the Brand badge stays over the artwork's top-left at its current insets.
- R3 Ruled price lists: lists inside an offer's text render as rows: a 1 px Coal rule above the list, each item a row with 10 px vertical padding on a 1 px Frame rule, no bullets, tabular figures, within the 64ch text measure. Ordered lists keep their numbers. Lists elsewhere (fine print, terms, groups) are unchanged. Q83.
- R4 Feature row: on the index (and wherever the feature card renders: the home promotions band) a featured campaign spans the whole grid row from 750 px: artwork whole on the left half, body vertically centred on the right with the title in the section role and the summary in the lede role; below 750 px it stacks like any card. Q83.
- R5 Unchanged elsewhere: the callout, group label rail, card grid, product and promotion cards, notices, state views, fine print, gates, dates and every string stay as they are, apart from the spacing R1 sets.

## Acceptance criteria
- [x] A1 Hero plate (R1, R2): on the live STIHL AS holiday campaign and a campaign without artwork, French and English at 320, 390, 750, 768, 1024, 1280, 1440 and 1920 px, the hero matches the approved mock (`mock/sheets2/hero2-*`, option a) with no overflow or clipped text; computed styles show the plate's border, top edge and radius, the 40/48 px spacing from 990 px and the eyebrow at 14 px bold Ink. Shown by: rendered-check captures and an `info` read.
- [x] A2 Art whole (R2): at every width the hero artwork's rendered box has the artwork's own ratio (between 4:3 and 16:9) and the feature artwork's is 1.5 (±0.01), and `object-fit` isn't `cover`. Shown by: `info` read.
- [x] A3 Price list rows (R3): the holiday price list renders as ruled rows with tabular figures in both languages; a campaign whose fine print or terms contain a list shows it unchanged. Shown by: captures and a computed-style read.
- [x] A4 Feature row (R4): on the index at 768, 1024 and 1440 px the scheduled fixture (the featured card) spans the row with no blank area under its art; at 390 px it stacks; the home promotions band shows the same treatment. Shown by: captures of the index and the home page.
- [x] A5 States and gates (R5): ended, scheduled and paused campaigns, the empty index and the callout on `/collections/t33-fixture-tools-a` render as on `dev` apart from the hero, and the page text and labels match `dev` (`compare.mjs` with `"text": true`). Shown by: before/after captures.
- [x] A6 One red primary (R1): the red "Voir les offres" stays the only red primary in view at each width; keyboard Tab reaches the back link, the hero's actions and the offer overview in order with visible focus. Shown by: a keyboard pass.
- [x] A7 Revamp checks: the eight widths in both languages, 200% zoom at 1440 and 768, dark appearance on (G42) with no light remnant in the hero plate, and layout shift no worse than `dev`. Shown by: rendered-check and the performance-check layout shift sweep.

## Out of scope
- Campaign wording (Q16 stays open), data, eligibility, gates and the editor preview.
- The promotion card's own frame (Q82), product cards, the callout's look, the blog, article, 404, password and gift card templates (T81, T82).

## Decisions
- D1 Hero, lists, feature card: as Q83 and the approved mock-ups.
- D2 Rejected options: the Concrete band with a buy-box plate (B) and the open hero without a panel, because the plate ties the hero to its cards; bullets kept as they are; the ordinary-size feature card.
- D3 Where the code goes: the hero and list rules in `sections/gamma-promotion.liquid`'s stylesheet, the feature row in `snippets/gamma-promotion-card.liquid` and the grids that place it (`sections/gamma-promotion-index.liquid`, `sections/gamma-promotion-home.liquid`). No Horizon file changes.
- D4 Dark appearance: the plate uses the existing tokens, so it follows Q76 without new values.
- D5 Hero ratio: the hero tile follows the artwork's own shape, as the approved mock shows (Chris, 2026-12-17).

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
Done: hero plate, ruled offer lists and full-row feature card on the index and home band; reviewed, fixed and integrated as `91efbcb`.

Evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-17-de31f6d-campaign-pages-build/` (baseline from a `git archive` of `de31f6d`; before and after each on a fresh unpublished preview theme, so theme-content translations match).
- A1, A2: `after/` and `summary-info.txt`. Plate 1 px Frame, 3 px Coal top edge, 2 px radius, Paper; 40 px padding and 48 px gap from 990 px; eyebrow 14 px 700 Ink; actions 24 px below the text; art first and edge to edge below 750 px. Hero art 1.778 (the artwork's shape), feature art 1.5, `contain`. No new overflow; clipped-text flags identical to the baseline (42 in both).
- A3: offer details list as rows (1 px Coal top rule, 10 px rows on Frame rules, `tabular-nums`, 644 px = 64ch), both languages. No campaign's terms contain a list on Gamma-Dev; the offer panels' ordered how-to lists render the same before and after (`lists2-*`, clock override below).
- A4: feature row 1360/1360 at 1440, 944/944 at 1024, 688/688 at 768, nothing under the art but the card's 14 px foot padding and border; stacks at 390. The home band's feature needs exactly one live campaign with artwork, which no Gamma-Dev state or clock gives (the undated `g19-proof-*` campaigns are always live): verified by code (same card rule, `grid-column: 1 / -1`).
- A5: `compare.log`. Ended, paused and callout captures match `dev` apart from the footer map's loading; page text and labels match `dev` everywhere except the map's loading line. Scheduled state and index under the clock override (`clock/sched`): only the feature card differs. Empty index unreachable (undated campaigns stay live even under a 2028 clock, `clock/future`): its markup is unchanged.
- A6: `keyboard-*.json`: back link, then the hero's actions, then the offer, with a visible outline, identical to `dev` in both languages at 1440, 1024, 768 and 390; at most one red primary in view (none on phones). The live campaign has one offer, so no overview.
- A7: zoom 200% and dark captures in `after/` (dark plate Paper `#1b1d20`, Frame `#363940`, top edge `#e9eaeb`); layout shift medians 0 to 0.0002 on both builds (`cls-before`, `cls-after`).
- Clock override (check-only, never committed): in the preview copies only, `'now' | date: '%s'` in the promotion sections and snippets replaced by a fixed epoch, before and after alike: `1797076800` (2026-12-12 12:00 UTC) for `clock/sched`, `1830297600` (2028-01-01) for `clock/future`, `1795694400` (2026-11-20 12:00 UTC) for `lists2-*`.
- Hero image `sizes` now says 50vw from 990 px, since the art takes half the plate. The feature card's artwork says 50vw from 750 px: the card takes a `featured` parameter (home band), and the index, which picks its feature after rendering, swaps the attribute. Checked in a throwaway preview copy with every card forced featured: 655 px drawn, the 900 px file loaded; ordinary cards keep 25vw.

## Review
- Chris accepted the home band's feature card (A4) and the empty index (A5) as verified by code, since Gamma-Dev's data can't reach them (2026-12-17).
- Independent review of `c73c1ed`: one valid finding, fixed. The feature card's image `sizes` still described a quarter-width card, so at 1440 px its half-row artwork would load a 450 px file and look soft.
- Not acted on: a possible gap around the feature art at 768 px with long copy. Measured with a long French title and a full three-line summary: the body is 224 px against 213 px of art, about 5 px each side, which follows the approved centred body.
- No findings on the hero plate at each breakpoint, the ruled lists' reach (offer details only; ordered lists keep their numbers), dark tokens or the unchanged surfaces. The reviewer agreed the home band feature and the empty index are supported by the code.
- The fix self-reviewed (13 lines) and checked in the preview copy as in Progress. Detector run on the holiday campaign at 390 and 1280 px: only approved exceptions (Brand badge white on STIHL orange 2.8:1, Gamma Red 4.3:1) and the theme's font choice.

## References
- Design review: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-17-673a513-campaigns-templates/` (`PLAN.md` sections 3, 4 and 8; mock CSS in `mock/gen2.py`, a reference, not an authority; approved option a in `mock/sheets2/hero2-*`, `offer2-*`, `index2-*`).
- Gamma-Dev routes: `/pages/promotions`, `/pages/promotions/stihl-holiday-as-sets` (live, with artwork), `/pages/promotions/g19v-stihl-battery-bonus` (ended), `/pages/promotions/s2-fixture-scheduled-preview` (scheduled, featured), `/collections/t33-fixture-tools-a` (callout).
