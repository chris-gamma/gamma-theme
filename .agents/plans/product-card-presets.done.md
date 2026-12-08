# Product card presets: the plate in new sections (T51)

Status: done
Repository: gamma-theme · Branch: `fix/product-card-presets`, stacked on the backorder wording fix (T50, `fix/backorder-wording`) at Chris's request, and rebased onto `dev` with it.
Verified against: `dev` at `07a730d` (when written)
Specs: `specs/design-language.md`: G25 (Design language foundation)

## Goal
Product list and product recommendations sections added in the theme editor give their cards no plate and no status line, unlike the same sections already placed in the templates. This branch makes a newly added section show the revamped card (G25), before the home page (T37) is built from these sections.

## Requirements
1. **Presets (G25, Q45).** A product list or a product recommendations section added in the theme editor shows the same card as the templates' instances.
   - All four presets carry the templates' card settings: Paper background, solid 1 px Frame border, 2 px radius and 12 px padding, with the status block after the price.
   - The four presets are the product list's grid, carousel and editorial presets, and the recommendations preset.
   - The editorial preset gets the same card, because every product card in the revamp is the plate.

## Acceptance criteria
- [ ] A1 (R1): each of the four presets' card blocks lists those settings and the status block after the price, matching the templates' instances, read from the section files.
- [ ] A2 (R1): on a page in the theme editor, a product list added from each of its three presets and a recommendations section show framed cards with the status line, in both languages (Chris).
- [ ] A3: `npm run check:all` passes.

## Out of scope
- Sections already placed in templates, which have the plate today.
- The Quick Add button (T45) and the backorder wording (T50).

## Decisions
- D1 (Q45, Chris, 2026-12-04): marked edits in the Horizon presets, listed in README's "Updating Horizon": two files, four card blocks. Edits inside a schema are marked with a `/* Gamma: … */` comment, as `blocks/_product-card.liquid:30` does.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance.
- A2 is Chris's theme editor check; it's reported as not run until he has done it.
- No Admin or Primary operation is needed.

## Checks
- `npm run check:all` passes (Theme Check with no errors and only the known Horizon warnings in README.md, types, unit tests, whitespace).
- A1 compares each preset's card block with the instances in `templates/*.json`.
- Theme editor check (Chris) for A2.

## Steps
1. Edit the four presets and README's entry; run A1.
2. Finish. Run `npm run check:all`, then update G25's record in `specs/design-language.md`, with A2 listed for Chris (A3).

## Progress
- Step 1: the four presets' card blocks take the templates' settings (Paper `#ffffff`, solid 1 px `#dcdde0` border, 2 px radius, 12 px padding, gap 4) and the status block after the price, each marked with a `/* Gamma: … */` comment; README's product card entry names them. Theme Check reports nothing in either section. The templates' cards also carry the specification line's text block and swatches, which R1 doesn't list, so the presets don't add them.
- Step 2: G25's verification note goes in with the integration, as AGENTS.md says. A2 is Chris's theme editor check, not run.

## Review
- Code review (fresh reviewer, `6de7528`): no findings; the four presets' card blocks match the templates' settings and put the status block after the price (A1). A2: theme editor check done by Chris (2026-12-07). A3: `npm run check:all` passed on the merged tree `c3895a1`.

## References
- Review evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/` (`findings.md` #4).
- `sections/product-list.liquid` has three presets: `products_grid` (`:351`, card block `:440`), `products_carousel` (`:521`, `:610`) and `products_editorial` (`:691`, `:781`).
- `sections/product-recommendations.liquid` has one (`:456`, card block `:487`).
- Each preset's card block has no border, radius 0, padding 0 and no status block.
