# Search and collection list titles in the page-title size (T78)

Status: in review
Repository: gamma-theme · Branch: `fix/listing-page-titles` from current `dev`
Verified against: `dev` at `6c0197d` (2026-12-15)
Specs: `specs/design-language.md`: type roles, Page title; `specs/storefront-pages.md`: G26
Integrate: automatically, once the checks and review pass (Chris, 2026-12-15)

## Goal
The titles of the search page and of the page that lists all collections are 48/48 px at 1440 px, 36.9/36.9 at 768 and 36/36 at 390, from Horizon's `h2` preset. The page-title role, which collection pages, the contact page and the business pages use, is 44/46.2, 36/37.8 and 36/37.8. It fails if a title elsewhere changes size.

## Requirements
1. The `h1` of the search page and of the collection list page take the page-title role: `--gamma-type-page-size` at line height 1.05.
2. The Page title row of the visual design language names the collection list beside search. `DESIGN.md` (its Page title role) and `.impeccable/design.json` describe the built result.
3. The roadmap row of the campaign and remaining templates branch (T41) says its blog, article and 404 titles take the page-title role too.

## Acceptance criteria
- [x] A1 (R1): computed font size and line height of both titles equal a collection page's at 320, 390, 768 and 1440 px, in French and English, for search with results, with none and without a query.
- [x] A2 (R1): the titles of the home page, a collection, a product, the contact page, the blog, the 404 page and a "Collection list" section's heading elsewhere compute as on `dev`.
- [x] A3 (R2, R3): the documents read back against the rendered values.
- [x] A4: `npm run check:all` passes with no new warning.

## Out of scope
- The blog, article and 404 titles (T41); the cart's title.

## Decisions
- D1 (Q80): the theme follows the rule; the collection list is included now, the blog, article and 404 pages in their planned redesign (T41).

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance. Rendered checks on Gamma-Dev previews, never port 9292. No Admin change; no Primary operation beyond the push of `dev` that integration needs.

## Checks
- `npm run check:all`.
- `rendered-check` for A1 and A2.

## Steps
1. Apply the role to both titles; check A1 and A2.
2. Update the documents; check A3 and A4.

## Progress
Done, measured on Gamma-Dev on the tree of the branch's commit, against `dev` at `e45bc42`.
- A1: both titles compute 36/37.8 px at 320, 390 and 768 px and 44/46.2 px at 1440 px, as a collection page's title does, in French and English, for search with results, with none and without a query.
- A2: every heading measured on the home page, a collection, a product, the contact page, the blog, an article, the 404 page and the cart has `dev`'s size and line height at 390 and 1440 px. So do an `h1` and an `h2` in the `h2` preset inside a "Collection list" section on a temporary collection template, which isn't committed.
- A3: read back. README's "Updating Horizon" names the two templates.
- A4: `npm run check:all` passes: 0 errors, 52 warnings, 63 tests.
- The rule is in `assets/gamma-branding.css`, because `assets/gamma-page-content.css` loads on pages and policies only.
- Evidence: `build/listing-page-titles/` beside the measurements under References.

## Review
Independent, read-only: no findings.

## References
- `assets/gamma-page-content.css:183` (the `page*` templates' override); `templates/search.json:19`; `templates/list-collections.json:60`; `assets/gamma-branding.css:10`, `:130`.
- Measurements: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-15-6c0197d-design-language-mismatches/values-title.json`; mock-up `fig-title.jpg`.
