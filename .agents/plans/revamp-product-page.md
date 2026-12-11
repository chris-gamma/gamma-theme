# Product page revamp (T38; G27)

Status: ready
Repository: gamma-theme · Branch: `feature/revamp-product-page` from current `dev`. It starts after the ad band (T53, `feature/ad-band`) and typed specifications and filters (T56, `feature/spec-filters`) are integrated, as the [roadmap](roadmap.md) sets.
Verified against: `dev` at `3158dff` (when written)
Specs: `specs/storefront-pages.md`: G27 (Product page)

## Goal
The product page reads as the equipment's data plate. A customer sees brand, title, price and the key specifications first, then the choices and the purchase, with the gallery beside them and the full description, Gamma's advice and the information rows below at reading width.

## Requirements
Values follow "Visual design language" in `specs/design-language.md` (Coal `#111111`, Paper `#ffffff`, Concrete `#f5f5f6`, Ink `#55575c`, Frame `#dcdde0`, Control `#6b6e74`; 2 px radius; type roles).

Page and plate
1. The product page and both recommendation sections sit on Concrete. The buy box is a plate: Paper, 1 px Frame, 2 px radius, 3 px Coal top edge, 28 px padding on every side (20 px block and 16 px inline below 750 px).
2. Buy box order: brand line, title, price with its tax line, battery-system row, promotion notices, key specifications, divider (the existing divider block as a 1 px Frame rule), variant picker, buy buttons (availability notice, quantity and Add to cart, dynamic checkout as secondary), pickup panel. The purchase controls move at most once per variant change.
3. The brand line is the product's vendor in the label role (14 px bold Ink). The title is the page-title role for the product, `clamp(2rem, 3vw, 2.5rem)`, and takes `text-wrap: balance`, as the plan's type rules require for headings. The price is the figure role at 40 px. Both replace Q21's sizes.
4. Pickup sits in its own Concrete panel inside the plate.

Key specifications (F2)
5. The block renders the first four distinct labels from T56's typed table facts (each the selected variant's value, or the product's), in T56's order, then from the selected variant's technical specifications, or the product's when the variant has none, in the merchant's order. Later entries with the same label show after the first value in Ink 14 px. Entries without a label neither count nor show. Nothing renders when no row qualifies.
6. Layout: a caption "Key specifications" / « Caractéristiques principales » (group role at 18 px, as the type-role table sets; a heading naming the block); labels in the label role, values in the figure role at 18 px; then a link "All specifications" / « Toutes les caractéristiques » to the full table. The link opens the technical-specifications row, scrolls it into view and moves focus to its summary; without scripts it jumps to the row. The block follows variant changes like the rest of the page.
7. Strings: `gamma_key_specs.caption`, `gamma_key_specs.all` and the schema name as above, in both languages.
8. The table's output elsewhere is unchanged: the information row renders the same rows as on `dev` after T56, the typed rows from T56's shared rendering and the text rows from the same parsing (type check, blank entries skipped, `Label: value` split on the first colon, entries without a label kept whole, batches of 50).

Gallery
9. Gallery settings: grid, two columns, large first image, 8 px gap, images contained, no radius. From 990 px the grid is five columns with the first image across all of them, each tile Paper with a 1 px Frame. Between 750 and 989 px and on phones the existing carousel, in a Paper tile.

Full-width details (F11)
10. The description, Gamma's advice and the information rows sit full width below the buy box and gallery, as revision G's mock lays them out (`mock/g.css:1110-1175`, `mock/b.css:1296-1312`).
    - From 990 px there are two columns at 7:5 with a 20 px gap. The description card is on the left. Gamma's advice is on the right, with the information rows card under it. Below 990 px it's one column in that order, 20 px apart. A product without a description shows the right column's cards at full width.
    - The description card: Paper, 1 px Frame, 2 px radius, 3 px Coal top edge (D9), 24 px block by 28 px inline padding. Its heading "Description" is in the section role at 28 px, then the description in the reading role.
    - Gamma's advice is its own plate: Paper, 1 px Frame, 2 px radius, 3 px Coal top edge, the same 24 by 28 px padding. It's always open at every width, with its heading in the group role at 24 px.
    - The remaining information rows are in one Paper card (1 px Frame, 2 px radius, 6 px block by 28 px inline padding, since each row has its own height). G07's families, order, initial states and variant updates are unchanged. The specification row is closed by default, and the first row draws no rule against the card's frame.
    - Below 750 px all three cards take 20 by 16 px padding.
11. A new row setting "Presentation" / « Présentation » with "Disclosure" / « Section repliable » (default) and "Always open" / « Toujours ouvert ». "Always open" renders the heading and content with no disclosure while the accordion still behaves as a row for variant updates. "Description" is the same in both languages.
12. Information rows keep updating on variant change, outside the product component, while still ignoring events from product cards and other products' sections. When a variant selection fails, the customer still sees one failure message and one recovery link, the accordion's, as today. The variant picker looks for the accordion before showing its own (`assets/variant-picker.js:504`), and must still find it once it's outside the product component.

Recommendations, sticky bar, Quick Add
13. Both recommendation headings become section headings on the thin rule ("Optional accessories" / « Accessoires optionnels », "You may also like" / « Vous aimerez aussi »), with count and link hidden on product pages; cards unchanged.
14. The sticky add-to-cart bar shows its price in the figure role and its button as the primary button.
15. In Quick Add the buy box follows variant changes and the key specifications show in the desktop dialog. The description and information rows don't show there, and on phones Horizon keeps only title, price, picker and form, so the key specifications don't show (Q49, accepted).

States and performance
16. States handled: no battery system, no promotions, no availability notice, two promotion notices with a backorder notice, no specifications, no description, fewer than four or repeated labels, specifications that differ by variant, long French titles, labels and values, sold-out and special-order variants, a single image, video and 3D media, Quick Add on desktop and phone, the sticky bar over the footer, reduced motion, forced colours. Keyboard order runs through the buy box and the link to the full table. Checks names a product for each state.
17. The product template's Liquid render median is no slower than `927b82d` beyond noise; LCP and CLS on the product page are no worse than at `927b82d`.
18. The English title of `stihl-gta-26-battery-pruning-saw-set` doesn't overflow at 390 px (on `dev` at `4e6c37f` it breaks 323 px over 85 px with `wrap`).

## Acceptance criteria
- [ ] A1 (R1, R4): the page and recommendation sections are Concrete; the buy box is a Paper plate with the 3 px Coal top edge, 28 px padding (20 by 16 px on phones); pickup is a Concrete panel inside it.
- [ ] A2 (R2): the buy box order and spacing hold for every combination of battery row, promotion notices, key specifications and availability notice; purchase controls move at most once per variant change.
- [ ] A3 (R3, R18): brand line, title and price use the stated roles; the title is balanced; the English title of `stihl-gta-26-battery-pruning-saw-set` has no horizontal overflow at 390 px.
- [ ] A4 (R5, R6): key specifications show the first four distinct labels, typed facts before text entries, with extra same-label values after the first, the caption and the link; they render nothing when empty; they follow variant changes on the page and in the desktop Quick Add dialog.
- [ ] A5 (R6): the link opens and focuses the full table; without scripts it jumps to it.
- [ ] A6 (R7): the strings exist in both languages and key references validate.
- [ ] A7 (R8): the information table renders the same rows as step 1's baseline (`dev` before this branch) for every route listed under Checks.
- [ ] A8 (R9): the gallery is five columns from 990 px with a full-width first image, the carousel between 750 and 989 px and on phones, tiles Paper with a 1 px Frame, images contained.
- [ ] A9 (R10, R11): the description, Gamma's advice and the information rows sit full width below the buy box in the stated structure; Gamma's advice stays open at every width; the specification row is closed by default.
- [ ] A10 (R12): rows update on variant change and keep their open state; a product card's event on the same page doesn't update them; unit tests cover the owner lookup cases. A failed variant selection (the section request blocked in DevTools) shows the accordion's failure text and recovery link once, and the picker's own text stays hidden.
- [ ] A11 (R13): the two recommendation headings are section headings in both languages with no count or link.
- [ ] A12 (R14): the sticky bar's price and button use the stated roles, including over the footer.
- [ ] A13 (R15): price, media, availability, pickup and promotion updates behave as before on the page and in Quick Add; Quick Add shows the key specifications on desktop and not the description or rows, and nothing breaks on phones.
- [ ] A14 (R16): every state listed renders without overflow, clipped text or Liquid error.
- [ ] A15 (R17): render median, LCP and CLS are no worse than `927b82d`.
- [ ] A16 (all): revamp checks 1–10 are reported on the routes listed under Checks, in both languages.

## Out of scope
- Cards, notices and Quick Add's own styling beyond what R15 states; the cart and footer.
- Changing the specification metafields' content or definitions, other than correcting labels on Gamma-Dev as store data item 9 lists; T56 owns the typed facts.
- Combined listings (Gamma-Dev's plan refuses them).
- Fixing upstream Horizon behaviour found on the way: it is reported, not worked around.

## Decisions
- D1: Key specifications are a new Gamma block, and the specification parsing is shared by it and the information row rather than copied, so the table's output stays unchanged (G27).
- D2: The description, Gamma's advice and the information rows become section blocks of the product-information section, which Horizon renders after its grid and outside the product component, so no second section is needed (G27, F11).
- D3: The accordion script finds its owner as the enclosing product component, or the product component of its own section, or none; it still rejects cards and other products. Its owner lookup is exported and unit-tested, as G27's technical requirements say. `assets/product-information-accordion.js` is Gamma's own script despite its name (added in `37bd895`, "Add product info accordions and variant recovery"; Horizon has no such file), so changing and testing it is within "Horizon's JavaScript isn't edited" and AGENTS.md's test rule, which G27 extends to it.
- D4: "Always open" for Gamma's advice is a new row presentation rather than a different block, so the accordion still sees it as a row.
- D5: The key specifications' script is part of the block, exports its non-rendering logic (replacing content from the section HTML for a block and section; finding the `details` for a hash) and has unit tests, as the rules for Gamma JavaScript require.
- D6: No Horizon file is newly edited; the marked edit in the gallery snippet stays. `assets/variant-picker.js` already carries Gamma's marked variant recovery (added in `37bd895`, marked in `c24eca2`), which README's "Updating Horizon" describes. Only its lookup for the accordion changes; the changed lines start with a `Gamma:` comment, and README's description is updated if it no longer fits. The plate's top edge, pickup panel, five-column gallery and sticky bar are scoped CSS.
- D7: Translations for the recommendation headings and corrected specification labels are entered on Gamma-Dev (store data item 9).
- D8 (Q49, Chris, 2026-12-04): Quick Add loses the description and information rows in the desktop dialog, and the key specifications on phones. Quick Add is for adding, and the full page is one tap away.
- D9 (Chris, 2026-12-10): the description card takes the plate's 3 px Coal top edge like Gamma's advice; the mock gave it only the frame.

## Open decisions
None.

## Boundaries
- Follow `AGENTS.md`: "Pre-launch allowance", "Store access", "Branches and commits", "Checks", "Theme rules" and "Tests and documentation". Reports state each store action.
- Store operations are on Gamma-Dev only, after the identity check. Translate & Adapt entries and theme content on Gamma-Dev (store data item 9: recommendation headings, specification labels) are allowed under the pre-launch allowance and reported. Primary is not touched by this plan.
- No real order, checkout or newsletter submissions; Add to cart tests on Gamma-Dev are fine. Chris's own `shopify theme dev` on port 9292 is never stopped.
- Impeccable: check `telemetry status` first. Detect, audit, critique, polish, harden and adapt are allowed on the product page. Never run init, shape, extract, document, world, live, hooks, pin, the storage verbs, login, health or telemetry on.
- Unit tests are limited to the exported functions of the key specifications script and the accordion's owner lookup.
  - `tests/setup.mjs` resolves only `@theme/*` to stubs, and both scripts import `@shopify/events` (a CDN entry in the import map). The tested functions must therefore load in Node with the existing setup.
  - A `@theme/*` stub may be added, as AGENTS.md allows. Extending `tests/setup.mjs` to another specifier needs Chris's approval.
  - No test dependency or DOM library is added.
- Gamma-Dev fixtures this plan creates (Admin writes under the pre-launch allowance, reported): a product with variant-level specifications, and video and 3D media on a fixture product (step 1).
- `README.md`'s "Updating Horizon" section lists the Horizon selectors and properties this branch relies on: the details group's block container, the gallery grid and its items, the pickup panel, the sticky bar's price and button, the `additional_blocks` position and the product component's grid-content marker.

## Checks
- `npm run check:all` passes: Theme Check without errors and only the known Horizon warnings README lists, JavaScript types, unit tests (including the two new modules), whitespace.
- Rendered checks on Gamma-Dev with the `rendered-check` skill on port 9293 (never 9292), in French (`/`) and English (`/en`), at 320, 390, 750, 768, 1024, 1280, 1440 and 1920 px as revamp checks 1–5 require, on: `t9-fixture-two-available`, `s5-proof-pickup`, `s5-proof-special`, `t8-fixture-sale-backorder`, `stihl-gta-26-battery-pruning-saw-set`, `stihl-gta-40-battery-pruning-saw-set` and step 1's media fixture.
- States (R16), on Gamma-Dev as surveyed on 2026-12-04: no specifications `t9-fixture-two-available`; fewer than four labels `gamma-dev-filter-l54`; repeated labels `stihl-ms-271-chainsaw`; a single image `as-2-battery`; a sold-out variant beside available ones `gamma-dev-b18-drill`; a compare-at price `gamma-dev-b18-recip`; special order `s5-proof-special`; pickup `s5-proof-pickup`; backorder `t8-fixture-sale-backorder`; a long title `stihl-gta-26-battery-pruning-saw-set`. Gamma-Dev had no video or 3D media and no variant-level specifications, so step 1 creates them: a two-variant product whose variants carry different `custom.technical_specifications` (one with fewer than four labels and an entry without a label), and an external video and a small 3D model on a fixture product. Any other state without a product (two promotion notices with a backorder notice, no battery system) is set up there too, or found and named in the report.
- Real input for variant changes (price, media, availability, pickup, promotions, key specifications, rows), the key-specifications link by mouse and keyboard, Quick Add on desktop and phone, and the sticky bar.
- Revamp check 6 (theme editor: new settings and blocks save and reload; sections add, remove and reorder) needs Chris and is reported as not run until he has done it.
- Revamp check 7: the `performance-check` skill against `927b82d` for the product template (Liquid render medians; 4× and 6× CPU traces for LCP, CLS, INP, long tasks).
- Revamp check 9: Impeccable's polish, harden and detector on saved snapshots of the product page in both languages at 390 and 1440 px; findings fixed or recorded with a reason, Gamma Red's and the Brand badges' exceptions and the plan's decisions taking precedence.
- Design-review captures compared with revision G's `mock/g/after/product-*.png` and `product-set-*.png`; `get_change_risk` for `dev..HEAD`.
- Evidence under `/home/chris/shopify/gamma-scs-handoff/design-review/<date>-<short-commit>-revamp-product-page/`; each check reported as passed, failed, blocked or not run with the commit.

## Steps
1. Confirm the dependencies are integrated; check the Gamma-Dev identity; create the fixtures Checks lists as missing and report them; start `shopify theme dev -e dev` on 9293; capture the routes in both languages as the baseline, including the long English title at 390 px and each route's information table. Ends with the fixtures in place and the baseline captured. Serves A3, A7, A14, A16.
2. Plate and buy box: Concrete grounds, the plate with its top edge and padding, the brand line, type roles and balanced title, the pickup panel. Ends with every buy box state in R16 rendering in order in both languages. Serves A1–A3.
3. Key specifications: the shared parsing with unchanged table output, the block, its script and unit tests, the strings. Ends with variant changes and the link checked on the page and in the desktop Quick Add dialog, and `npm test` passing. Serves A4–A7, A13.
4. Gallery: settings and the five-column grid from 990 px, the carousel below. Ends with a single image, video and 3D media checked at all widths. Serves A8.
5. Full-width details: the blocks moved to the section, the presentation setting, the accordion owner lookup and its tests, the variant picker's accordion lookup, the card and plate styling. Ends with rows updating and keeping state on variant change, a failed selection showing one message, and the specification row closed by default. Serves A9, A10.
6. Recommendations, sticky bar and Quick Add: headings with their French on Gamma-Dev, the sticky bar roles, Quick Add on desktop and phone. Ends with those checked, including the bar over the footer. Serves A11–A13.
7. Finishing: the state matrix, revamp checks 1–5, performance, Impeccable, the `README.md` Horizon-dependency note and the plan's row and feature updates in the same branch; hand Chris the theme editor check. Ends with `npm run check:all` passing on the final tree and all results recorded. Serves A14–A16.

## Progress
Steps 1–6 done; step 7 next. Branch from `dev` at `2496928`, where `npm run check:all` passed (48 tests; 52 known Theme Check warnings).
- Fixtures on Gamma-Dev (product 15701105246444, `t38-fixture-variant-specs`, published): variants A 50 (seven entries, a repeated "Weight" label and one entry without a label; available) and B 45 (three entries; tracked with no stock, so backordered), product-level specifications, two images, an external video and a 3D model (a small GLB cube, staged upload). It's in `t33-fixture-tools-a` and `-b`, so it shows the companion campaign's two gift notices: variant B is the "two promotion notices with a backorder notice" state. Removing it from those collections restores T33's fixtures.
- No-battery-system state: every fixture without a Brand battery system shows it (`t9-fixture-two-available`).
- Baseline from `dev` (theme files identical to `870697d`): 136 captures with each route's information table in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-10-870697d-revamp-product-page/before/` (`jobs.json` beside it). The baseline already flags `CLIPPED` on most routes (1 at 750 px and up, 6–7 at 320 and 390 px).
- Step 2: Concrete is the sections' native background setting; the plate's Paper, frame, radius and 28 px padding are the details group's settings, its top edge and phone padding scoped CSS. The brand line is a text block (vendor, custom 14 px, Ink, bold). Title and price sizes apply in Quick Add too, since it copies both blocks. Still to check: every R16 buy box state in both languages.
- Step 3: the rows come from `snippets/gamma-specification-rows.liquid`, extracted unchanged from the information content snippet; the key specifications block parses its labelled rows. The information tables match the baseline on all 26 route and language captures (`tables-step3/`). Checked with real input on `t38-fixture-variant-specs`: the block follows the variant (four rows for A with the repeated "Weight" appended, two for B), and the link opens the row and focuses its summary by mouse and keyboard, below the sticky row and header. Call: the block eases to its new height with the availability notice's timing, since that notice animates and a jump plus its ease measured as two moves; with both easing, the buttons make one move. The caption's rule is the spec's 1 px Coal list-heading rule, not the mock's 2 px. In Quick Add on desktop, Horizon hides everything in the details but an allow-list with `!important`, so the block shows again with `!important` one class above that rule, and `snippets/quick-add-modal.liquid`'s existing Gamma edit loads its module beside the notices' (Quick Add doesn't run scripts in the HTML it morphs in); checked: the block shows in the dialog and follows a variant change there. Still to check: the link without scripts, and from Quick Add.
- Step 4: gallery settings in the template (8 px gap, large first image, contained, no radius); from 990 px five columns with the first tile across them, framed Paper tiles; below, the carousel in one framed Paper tile. Measured on the fixture: 5 columns at 1024 and 1440 px, the carousel at 390 and 768 px, image, external video and 3D tiles. Still to check in step 7: every width on the matrix, and the zoom dialog.
- Step 5: a Gamma block below the grid (`blocks/gamma-product-details.liquid`) renders the description card and holds two accordion blocks, Gamma's advice ("Always open") and the other rows; their frames, Paper and padding are the accordions' settings, the advice's top edge and phone padding scoped CSS. Paper inside the Concrete section is `--gamma-color-tile` (`--gamma-color-paper` follows the section's background). The accordion's owner is `informationOwner()` (exported, tested); both scripts use the event name as a literal and a JSDoc type import, so they load in Node. Measured on GTA 26: 7:5 columns, the advice plate at 24 by 28 px with its 3 px edge, the rows card at 6 by 28 px, 20 by 16 px at 390 px, the specification row closed, no accordion inside the product component. Rows update and keep their open state on variant change. Call: with two accordions, only the first one showing reports loading, restores and failures (the others keep their rows), so a failed selection shows one message; checked with the variant request (`option_values=`) failing in the page: one "previous selection restored" message, the picker's own hidden. Tables still match the baseline on all 26 captures (`tables-step5/`, compared by heading since Gamma's advice now comes first).
- Step 6: both recommendation headings are Gamma's section heading block (count and link off), and the content wrapper's own rule is gone, so each heading has one rule; French entered on Gamma-Dev's development theme (190789222636) with `translationsRegister`: « Accessoires optionnels », « Vous aimerez aussi »; the published themes still carry the old text blocks' keys, so the release that carries this branch enters them again. The sticky bar's price is Oswald 500, 22 px (18 px on phones) with the compare-at price in Ink body type; its button was already Horizon's primary (Gamma Red, 52 px). Checked with wheel input at 1440 and 390 px: the bar sticks past the buy buttons, and Horizon hides it 200 px before the footer, except on a page too short to scroll past it, where it stays over the footer (`t8-fixture-sale-backorder`, captured). Quick Add on a phone by touch (390 px, `t33-fixture-tools-a`, the fixture): title, price, picker and form, no key specifications, description or rows; the variant change updates price and the backorder notice; no script errors or overflow. Desktop Quick Add rechecked: key specifications follow the variant (four rows for A, two for B). Evidence in `step6/`. D9: the description card's top edge, checked at 1440 and 390 px (`description-edge/`).
- Preview note: `sed -i` in this checkout leaves temp files the running preview tries to upload, which turns every page into its upload-error page until it restarts.

## Review
No review yet.

## References
- `specs/design-language.md`: "Visual design language", "Building the revamp", "Completing the revamp" (T38), store data item 9; `specs/storefront-pages.md`: G27; `decisions.md`: Q49.
- Typed specifications and filters: [spec-filters.done.md](spec-filters.done.md) (T56). Its typed table facts render as rows from `snippets/gamma-typed-specifications.liquid` (product and variant), which the information row's table already uses; the key specifications read the same facts.
- Revision G captures: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-01-39dda4d-theme-revamp-directions/mock/g/after/product-{fr,en}-{390,1440}.png` and `product-set-*.png`.
- Findings on `4e6c37f` (evidence, not instructions), in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/facts-t38-t39.md`:
  - The details group's phone padding rule is in `blocks/_product-details.liquid`; the plate's top edge would sit on `.product-information .product-details > .group-block`, a class above Horizon's rule; the price and title rules today are the `.product-details` ones in `assets/gamma-branding.css`; pickup is `.product__pickup-availabilities`.
  - The specification parsing is `snippets/gamma-product-information-content.liquid:7-43`; the variant-to-product fallback is `blocks/_product-information-row.liquid:10-14`; that row's family is `technical_specifications`.
  - `assets/product-information-accordion.js:21` finds its owner with `this.closest('product-component')`, null outside it; `#select` is at `:63-65`; row replacement from section HTML is at `:55-95`. It imports `@shopify/events` at `:3`.
  - Horizon renders section blocks after its grid, outside the product component (`snippets/product-information-content.liquid:121-123`).
  - The tablet carousel is `assets/gamma-branding.css:676-692` (T9); the marked edit is in `snippets/product-media-gallery-content.liquid`.
  - Quick Add on phones removes `product-details` (`assets/quick-add.js`), and the dialog takes only the product component.
  - The sticky bar's price is `.sticky-add-to-cart__price` (`sections/product-information.liquid:135-143`); section heading rules are in `blocks/gamma-section-heading.liquid:10-19`.
  - The existing stubs are `tests/stubs/component.mjs` and `dialog.mjs`; a module importing `@theme/morph` needs `morph.mjs` too. `@shopify/events` has no mapping (see Boundaries).
  - The variant picker's accordion lookup is `assets/variant-picker.js:514-515` (`#showSelectionFailure`).
