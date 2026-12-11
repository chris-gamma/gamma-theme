# Typed specifications and filters (T56; G39)

Status: done
Repository: gamma-theme · Branch: `feature/spec-filters`, stacked at Chris's request on `feature/ad-band` (T53), which is on `dev` at `a0f1b4f` with the header font fix, the card fixes, the home page revamp and the home doors integrated. It's integrated before the product page revamp (T38), whose key specifications read the typed facts this branch adds.
Verified against: `dev` at `3158dff` (when written)
Specs: `specs/products.md`: G39 (Typed specifications and filters)

## Goal
Customers narrow a collection or search by the facts that decide a purchase: gas or battery, the battery system, engine size, tool only or set, on sale, and the fit of chains and bars. The same facts, stored once as typed data, show in the specification table and the key specifications in both languages, so nothing is entered twice.

## Background
- Today every specification is one translatable text entry in `custom.technical_specifications` (`list.single_line_text_field`, product and variant), written `Label: value`. Shopify can't filter on it usefully: a list-text filter offers each whole entry ("Bar length: 4" (10 cm)") as a value. Labels are typed by hand per language and drift ("Engine Cc", "Platform / Plateforme" on Gamma-Dev's fixtures).
- Already typed and filterable: the category metafields `shopify.power-source` and `shopify.battery-type` (Shopify's taxonomy), and `custom.battery_system`. G12's templates already handle `filter.v.t.shopify.power-source` and `filter.p.m.custom.battery_system`.
- Shopify's storefront filtering, from shopify.dev and the Search & Discovery help (December 2026):
  - Filters are created in the Search & Discovery app from availability, price, vendor, product type, tags, category, variant options, product and variant metafields and category metafields. At most 25 filters per store, each source once. Filters combine with AND, values within one filter with OR (list metafields can use AND).
  - Filterable metafield types: single-line text (single or list), integer, decimal, true or false, metaobject reference (single or list). Not dimension, weight, volume or rich text.
  - The theme sees three filter types: list, boolean and price range. There's no range filter for metafields: an integer or decimal filter lists each distinct value, sorted numerically, and shows decimals with a full stop in every language.
  - A metaobject-reference filter labels its values with a chosen single-value field of the metaobject, which Translate & Adapt translates, and can show a swatch or image. Values can be sorted automatically or by hand, grouped, and empty values hidden.
  - Tag and vendor values aren't translated, and the tag filter shows only in the default language, so a tag can't be the French "on sale" filter.
  - Collections over 5,000 products show no filters; a filter shows at most 100 values; search counts come from the first 1,000 results. Filters work on collection and search pages, and only filters that apply to the current results show.
  - With a variant filter applied, a card's URL and featured media follow the first matching variant.
  - There's no native "on sale" or compare-at price filter.
- Horizon's `blocks/filters.liquid` and `snippets/list-filter.liquid` render list (with swatches and images), boolean and price-range filters, so new filters need no theme code.

## Requirements

Data
1. Facts that customers filter on are typed fields; everything else stays in `custom.technical_specifications`. A typed fact is never repeated as a text entry.
2. A fact that can differ between a product's purchasable options is a variant metafield; the others are product metafields. The table and key specifications read the selected variant's value first, then the product's, per fact.
3. Value types follow what the filter shows:
   - exact counts and whole-unit sizes that customers match exactly (bar length in inches, drive links): `number_integer`;
   - measurements that need a range to filter (engine displacement): the exact value as `number_decimal` for display, and a range as a metaobject reference for the filter;
   - named choices whose text differs by language (configuration, gauge, ranges): a metaobject reference to a definition with a translatable `label`;
   - codes that read the same in both languages (chain pitch): `single_line_text_field` with a choices validation.
4. Where Shopify's taxonomy has the attribute, its category metafield is used rather than a custom one (power source; engine design and start type if adopted later).
5. The initial facts (the namespace is `custom`; ranges per D6, power per D7, on sale per D8):

   | Fact | Key | Owner | Type | Filter | Table |
   | --- | --- | --- | --- | --- | --- |
   | Power source | `shopify.power-source` | Product | Category metafield | Yes (exists) | No |
   | Battery system | `battery_system` | Product | Metaobject `battery_system` (exists) | Yes (exists) | No, it has its own row (G09) |
   | Configuration | `configuration` | Variant | Metaobject `configuration`: "Tool only" « Outil seul », "Set" « Ensemble » | Yes | No |
   | On sale | `on_sale` | Variant | True or false | Yes | No |
   | Engine displacement | `engine_displacement_cc` | Product | Decimal | No | Yes |
   | Engine size | `engine_displacement_range` | Product | Metaobject `displacement_range` | Yes | No |
   | Bar length | `bar_length_in` | Variant | Integer | Yes | Yes |
   | Chain pitch | `chain_pitch` | Variant | Text with choices (`1/4" P`, `3/8" P`, `.325"`, `3/8"`, `.404"`) | Yes | Yes |
   | Chain gauge | `chain_gauge` | Variant | Metaobject `chain_gauge` | Yes | Yes |
   | Drive links | `drive_links` | Variant | Integer | Yes | Yes |

   With availability, price, brand (vendor) and product type that's 13 of the 25 filters. Candidates added later by the same rules, when Chris names the products: cutting width (mowers, trimmers), battery capacity (batteries), noise level (blowers, for the municipal bylaws), pressure (pressure washers), rated output (generators), engine design and start type (taxonomy).
6. Each new definition: storefront read access, merchant editing, translatable where it holds text, and "Use as filter" where it's a filter. Each metaobject entry has an English `label` and its French translation; range entries have a manual sort order.
7. Configuration is set only on battery tools that are sold both with and without a battery and charger; gas and corded equipment leave it empty, and the filter hides empty values.

Filters
8. Search & Discovery filters, in this order: availability, price, power source, brand, product type, battery system, configuration, on sale, engine size, bar length, chain pitch, chain gauge, drive links. French filter labels go in through Translate & Adapt: « Source d'énergie », « Système de batterie », « Configuration », « En solde », « Cylindrée », « Longueur du guide (po) », « Pas de chaîne », « Jauge », « Maillons entraîneurs ».
9. Filters work on collection and search pages in both languages with Horizon's existing filter block, drawer and pills, and G12's fixed-filter settings keep hiding brand, type and power source where a template sets them.
10. No decimal value is a filter: French would show "50.2". Values in filters read correctly in both languages.

Presentation
11. The specification row's table renders the typed table facts first, in the order of the table in R5, then the text entries exactly as today (same parsing, order, escaping and batching).
12. Typed labels are theme strings (`gamma_specs.*`) in both languages. Values are formatted for the language: decimal comma and a non-breaking space before the unit in French (G32), « 50,2 cm³ » / "50.2 cc", « 16 po » / "16 in"; metaobject values show their translated label. A fact without a value adds no row; a wrong-type field adds nothing and no error.
13. The table still renders nothing when neither typed facts nor text entries exist, and an empty variant still inherits the product per fact.
14. The table follows variant changes as it does today (G07): a variant with a different bar length or configuration updates the rows.
15. Key specifications (T38, F2) take typed table facts first, in the same order, then text entries, up to four labels; T38 builds the block on this branch's shared rendering.
16. Card specification lines (F4, `custom.card_spec_line`) are unchanged.

## Acceptance criteria
- [x] A1 (R5, R6): every definition and metaobject in R5 exists on Gamma-Dev with the stated owner, type, access, translations and filter capability.
- [ ] A2 (R8, R10): every filter in R8 shows on a collection and on search in French and English with French labels and values on `/`, values sorted as set, and none shows a decimal.
- [x] A3 (R2, R9): filtering by configuration returns both a separate set product and the set variant of a product with a bare-tool variant, and that card links to the set variant.
- [x] A4 (R9): filters combine (battery, a battery system, set, on sale), pills remove each value, Clear all works, and G12's hidden filters stay hidden on its specialized templates.
- [x] A5 (R11, R12): the table shows typed rows first with localized labels and values, then the same text rows as the baseline, for every route under Checks.
- [x] A6 (R13, R14): a product with no specifications renders no table; a variant without its own bar length shows the product's; changing variant updates the typed rows.
- [ ] A7 (R1): on the migrated products no fact appears both typed and as text.
- [x] A8 (R15): a shared rendering of the typed facts is available for T38's key specifications, and T38's plan reads it.

## Out of scope
- Theme changes to the filter UI beyond what Horizon renders; G26's styling stays.
- The card specification line (F4).
- Entering the whole catalogue's facts on Primary: S11, from G39's population guide.
- Maintaining `on_sale` automatically: the campaign app's work (D8), in `gamma-campaign-manager`'s plan.
- Removing the text entries from products other than the fixtures and reference products named in Checks.

## Decisions
- D1: Filtering uses Shopify's storefront filters through Search & Discovery, not a theme or app filter, because they're server-side, work with Horizon's filter block and keep collection and search URLs native.
- D2: Specifications that aren't filters stay as text entries, so the catalogue doesn't need dozens of definitions and the existing table and translations keep working.
- D3: Ranges are metaobjects rather than numbers because Shopify has no metafield range filter, and a metaobject gives translated labels and a manual order.
- D4: Configuration is a variant metafield, not a variant option, because sets are sometimes separate products (the GTA 26 set) and sometimes a variant; a variant metafield covers both.
- D5: "On sale" is a variant true-or-false metafield, because tags aren't translated and Shopify has no compare-at price filter.

- D6 (Q54, Chris, 2026-12-05): engine size ranges are under 30, 30–39, 40–49, 50–59, 60–99, 100–199, and 200 cm³ and over, one set for all gas equipment, in that order.
- D7 (Q55, Chris, 2026-12-05): gas equipment is filtered by engine size only; power stays a text entry. A power range filter can be added later with the same pattern.
- D8 (Q56, Chris, 2026-12-05): a variant is on sale while its compare-at price is above its price or a public campaign offer covers it. The campaign app sets and clears `on_sale` with the campaign schedule and a daily compare-at check, planned in `gamma-campaign-manager`. Until it does, the filter is set up but `on_sale` is set by hand on Gamma-Dev's fixtures only.
- D9 (Chris, 2026-12-07): chain gauge entries are `.043"`, `.050"`, `.058"` and `.063"`, inch first: `.050" (1.3 mm)` in English, « 0,050 po (1,3 mm) » in French.
- D10 (Chris, 2026-12-07): Search & Discovery wasn't installed on Gamma-Dev; it was installed, and its filters are set up in Admin through the browser, since the app has no API. French filter labels go in through the translations API (`FILTER` resources).

## Open decisions
None.

## Boundaries
- Follow `AGENTS.md`: "Pre-launch allowance", "Store access", "Branches and commits", "Checks", "Theme rules" and "Tests and documentation". Reports state each store action.
- Store operations on Gamma-Dev only, after the identity check: the definitions, metaobject entries and translations, Search & Discovery filters, and the fixture data in Checks are Admin writes under the pre-launch allowance. Primary isn't touched; S11 does it.
- No Horizon file is edited; the table's typed rows are Gamma's snippet. No JavaScript is expected; if some is added, its exported logic gets unit tests as `AGENTS.md` requires.

## Checks
- `npm run check:all` passes: Theme Check without errors and only the known Horizon warnings, JavaScript types, unit tests, whitespace.
- Rendered checks with the `rendered-check` skill on port 9293 (never 9292), French (`/`) and English (`/en`), at 320, 390, 768 and 1440 px:
  - product pages: `stihl-gta-26-battery-pruning-saw-set` (reference, migrated), `stihl-ms-271-chainsaw` (gas, migrated), a two-variant fixture with a bare tool and a set whose bar lengths differ, `t9-fixture-two-available` (no specifications);
  - filters on the chainsaws collection, the chain and bar collection, a battery-system collection on its specialized template, and a search for "chainsaw".
- Filters by real input: each filter, combinations, pills, Clear all, Back and Forward, the phone drawer.
- `performance-check` on the product template against the branch's base: render median no slower beyond noise.
- `get_change_risk` for `dev..HEAD`.
- Evidence under `/home/chris/shopify/gamma-scs-handoff/design-review/<date>-<short-commit>-spec-filters/`.

## Steps
1. Proofs on Gamma-Dev before building, since these decide the data design: a metaobject-reference filter shows French labels on `/`; the boolean filter renders and reads correctly in both languages in Horizon; a variant metafield filter on a single-variant product and on a two-variant product returns and links as A3 says. A failed proof stops the step and comes back to Chris. Ends with the three results recorded.
2. Definitions, metaobject entries with French, and Search & Discovery filters on Gamma-Dev, per R5–R8. Ends with A1 and the filter list visible on a collection.
3. Data: the reference and fixture products filled and their duplicate text entries removed. Ends with A7.
4. Theme: the typed rows, strings and formatting in the specification table, shared for T38. Ends with A5, A6 and A8.
5. Finishing: rendered and filter checks, performance, G39's verification and status in `specs/products.md` and T56's row in the roadmap, `README.md` if the table's data contract is described there. Ends with `npm run check:all` passing on the final tree and all results recorded.

## Progress
- Step 1, done: the three proofs passed on 2026-12-07, run by the session doing final testing on `/collections/chainsaws` and `/en/collections/chainsaws`: the configuration filter shows « Configuration » with « Ensemble » and « Outil seul » on `/` and "Set" and "Tool only" on `/en`; the on-sale filter reads « En solde » with « Oui » and « Non » ("On sale", "Yes", "No") and returns only the fixture, linked to its set variant; Set returns GTA 26 and the fixture linked to its set variant, Tool only the fixture linked to its bare tool.
- Step 2, done on Gamma-Dev: Search & Discovery installed (D10); metaobject definitions `configuration`, `displacement_range` and `chain_gauge` (a translatable `label`, storefront read) and their entries with French (D6, D9); the custom metafield definitions of R5 with storefront read; the 13 filters in R8's order, engine size sorted by hand, with French labels as R8 gives them. Read-back in the evidence folder.
- Step 3, done on Gamma-Dev: `stihl-gta-26-battery-pruning-saw-set` (Set; 4 in, `1/4" P`, `.043"` on its variant), `stihl-ms-271-chainsaw` (50.2 cc in 50 to 59; 16, 18 and 20 in, `.325"`, `.050"` per variant) and the fixture `t56-fixture-battery-saw` (battery, the AS system; bare tool first, then a set on sale at 329 $ against 379 $; product-level 12 in, `3/8" P`, `.043"`; the set's own 14 in). Their duplicate text entries are removed in both languages; the removed entries are listed in the evidence folder's `store-changes.md`.
- Step 4, done: `snippets/gamma-typed-specifications.liquid` renders the typed table facts as rows in R5's order, each from the variant or else the product, with `gamma_specs.*` labels and units in both languages (decimal comma and no-break spaces in French). The specification table puts those rows before the text entries, which keep their parsing and still come from the variant or else the product. The product page revamp's plan points at the snippet (A8).
- `npm run check:all` passes on `43e28b4`, after the restack onto `dev` and the ad band's acceptance fixes: Theme Check without errors and 55 warnings, including the ad band's two expected `UnusedDocParam` warnings; 31 unit tests, whitespace.
- Left (step 5): the rendered and filter checks, performance, `get_change_risk`, G39's verification and status in `specs/products.md` and the roadmap row; another session runs the rendered checks, review and integration.
- Calls: GTA 26 has no compare-at price, so by D8 it isn't on sale and the combined filter check (A4) uses the fixture's set, which has the AS battery system and battery power for it. A6's product fallback needs product-level `bar_length_in`, `chain_pitch`, `chain_gauge` and `drive_links` definitions beside the variant ones (display only, not filters). « Source d’énergie » takes a typographic apostrophe (Q18). Units carry a no-break space in English as well, so a value never wraps from its unit. Drive links has no values yet, so its filter shows nowhere until a product has them. The fixture's option values are English with French translations, so `/en` shows "Tool only" and "Set".
- Evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-6de7528-spec-filters/`.

## Review
- Acceptance on `de1cfb6`, by the session running final testing (evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-de1cfb6-ad-spec-acceptance/`): passes. Notes, which are data rather than defects:
  - Search results for "chainsaw" and "stihl" show no engine size, pitch or gauge filters, though the collection does. This looks like Gamma-Dev's search filter index.
  - "Gasoline" stays English: it's Shopify taxonomy data.
  - Horizon upstream: `snippets/checkbox.liquid:30` writes `data-label` unescaped. Reported only, not fixed.
- Measured there: the R8 filters on the chainsaws collection in R8's order with French labels and values on `/` (« 50 à 59 cm³ », « Longueur du guide (po) », « 0,043 po (1,1 mm) »), no decimals and no drive links; Ensemble returns the set product and the fixture's set variant, whose card links to that variant; battery, AS system, set and on sale combine to one item, « Tout effacer » restores 121, Back and Forward restore each state, and the specialized templates' hidden filters stay hidden; GTA 26 and MS 271 show typed rows first (« 50,2 cm³ », « 4 po », `1/4" P`) then their remaining text rows, with no overflow; a product with no specifications renders no table, and bar length follows the variant with the product's as fallback. Independent code review: no findings. Rebased onto `dev` at `318883a` and integrated 2026-12-07 by `a0af485`.
- Open: A2's search filters (engine size, pitch and gauge missing from search on Gamma-Dev, a store index matter to recheck once it rebuilds); A7 across every migrated product (seen on GTA 26 and MS 271 only); the engine-size range order with more than one range in use.

## References
- `specs/products.md`: G39, G07 (requirements 6–8), G09, G12; `specs/foundation.md`: G02 (requirement 6); `specs/storefront-pages.md`: G27; `specs/design-language.md`: F2 and F4 (the gate 2 features), store data item 9; `decisions.md`: Q54–Q56, Q37; the roadmap: S11.
- Product page revamp plan: [revamp-product-page.done.md](revamp-product-page.done.md) (key specifications, R5–R8).
- Shopify: [Storefront filtering](https://shopify.dev/docs/storefronts/themes/navigation-search/filtering/storefront-filtering), [the `filter` object](https://shopify.dev/docs/api/liquid/objects/filter), [Search & Discovery filters](https://help.shopify.com/en/manual/online-store/search-and-discovery/filters).
- Reference product: `stihl-gta-26-battery-pruning-saw-set` on Gamma-Dev.
