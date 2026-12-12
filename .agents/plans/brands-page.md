# Brands page behind the Buy door (T68; G40)

Status: ready (design approved in T67's review; built after T67)
Repository: gamma-theme · Branch: `feature/brands-page` from current `dev`, after the partner brands band (T67) is integrated; the home doors (T52) and the typed specifications and filters (T56) are integrated before it.
Verified against: `dev` at `bf44305`, with the home doors (T52) and the spec filters (T56) integrated; Gamma-Dev's brands, collections, battery systems and vendors read on 2026-12-07, and Primary's read-only the same day
Specs: `specs/storefront-pages.md`: G40 (Brands page), G36 (the Buy door's destination); `specs/design-language.md`: store data items 6 and 14

## Goal
The home page's « Acheter » / "Buy" door leads to a page showing what Gamma sells: each brand it sells online, with its photograph, logo and a line about it, and links into that brand's products (all of them, the tool categories it has and its battery systems), followed by the partner brands band. A customer who knows the brand, or the brand and the kind of tool, reaches the right list in one click. It fails if any link leads to an empty list or one that isn't filtered to the brand, if a brand Gamma doesn't sell online appears with nowhere to go, or if the page is slower to serve than the Tools & equipment collection the door leads to today.

## Requirements
1. **Page.** A page template `page.brands` with, in this order: the page's title (`h1`, page title role) and body (lede role), set on the page margin as collection titles are, not in the business pages' centred column (D9); the brand directory; then a partner brands band (G41). The page's band lists the partners that aren't in the directory (on Gamma-Dev, those T67 created), under the heading « Marques partenaires » / "Partner brands" with the line T67 sets. On Gamma-Dev, a page titled « Nos marques » / "Our brands", with the handle `marques`, the English handle `brands`, a one- or two-sentence body in both languages, and this template.
2. **Brand directory section.** A `gamma-brand-directory` section, "Brand directory" / « Répertoire des marques » in the editor, with: the brands (a `metaobject_list` of `brand` entries, up to 50, in the order Chris sets); the categories (a `collection_list` of leaf category collections the brands may link into, in the order they're listed); Horizon's padding above and below. It renders nothing when no brand shows.
3. **Which brands show (Q68).** A selected brand shows when its entry is active and its `collection` reference points to a published collection with at least one product. Any other brand is skipped: it has nowhere to send the customer, and brands Gamma doesn't sell online belong in the partner band.
4. **Each brand (Q68, D10).** An `h2` whose content is the Brand's `logo` in its manufacturer's colours (as in T67, D6), 44 px tall (32 px on phones) and never wider than 200 px, with the brand's name as its text alternative; a brand without a logo shows its name as the heading's text in the group role. A photograph, the brand collection's image, decorative; a line, the brand collection's description as plain text. Without an image, the Concrete tile with the store's monogram at 8% Coal (the design language's empty state); without a description, no line.
5. **Links (Q67).** Each brand shows, in this order:
   - its brand collection, with that collection's product count, as a bold onward link with the 18 px arrow: « Voir les 151 produits STIHL » / "See all 151 STIHL products", and for one product « Voir le produit STIHL » / "See the STIHL product";
   - its categories: each collection in the section's category list, in the list's order, that holds at least one product from the brand's vendor, linked as that collection filtered to the brand with Search & Discovery's brand filter (`filter.p.vendor`), labelled with the collection's title in the page's language. The brand's vendor is the vendor of its brand collection's products (S9 item 3 builds each brand collection on "vendor equals the brand"); when that collection holds more than one vendor, the brand shows no category links. Vendor values are URL-encoded, so a vendor with a space works.
   - its battery systems: each active `battery_system` entry whose `brand` is this brand and whose `collection` has products, linked to that collection and labelled with the entry's name, in alphabetical order of name.
   Category and battery-system links show no counts (nothing cheap gives one brand's count in a category). A brand with no categories or no battery systems shows no list for them, and no heading or label for an empty list.
6. **Filtered links land right.** Following a category link shows only that brand's products in that category, with the brand filter applied as a removable filter pill. Gamma-Dev has the brand filter from T56. On Primary, S11's brand filter and item 14's data, the page with its handles included, precede the release that carries this branch, since the door's link would otherwise lead nowhere; until then this branch isn't released.
7. **The Buy door (G36).** In the home template, the « Acheter » / "Buy" door links to the page instead of the Tools & equipment collection; its title and line don't change.
8. **Look (D10).** Rows: one brand per row, rows separated by 1 px Frame rules with 40 px above and below (28 px on phones). From 990 px the photograph sits at the left (3:2, `object-fit: cover`, about a third of the width, at least 280 px) and the content at the right, 40 px apart; below 990 px the photograph (2:1) stacks above the content, 20 px apart. The content: the heading, the line (16 px Ink, within 60ch), the onward link, then the lists. Each list has its label in the label role (13 px bold Ink): « Par catégorie » / "By category" and « Systèmes de batterie » / "Battery systems". From 750 px the categories run in two columns (three from 1280 px, four when there's no battery-system list) and the battery systems in one column beside them; links in them are running-text links (underlined, 1 px at 0.22em). Below 750 px each list is one column of 44 px rows on Frame rules without underlines. Manufacturer colours appear only in Brand badges and in the logos. Hover and focus match the other links; reduced motion and forced colours hold. Reference captures: `page-rows-*` and `page-rows-c-colour-*` in T67's review evidence.
9. **Images.** Brand photographs render with `image_tag`, widths and `sizes` for their box. The first two brands' photographs load eagerly and the rest lazily; boxes reserve their space so nothing shifts as they load.
10. **Strings.** Schema labels in both schema locales, reusing existing keys where the meaning is the same; storefront strings (the brand link, the labels of the category and battery-system lists, if the direction shows them) in `locales/en.default.json` and `locales/fr.json`, with the wording in R1, R5 and R8, French with Q18's typography.
11. **Store data (item 14, Gamma-Dev).** The Brand definition gains `collection` (a collection reference, "Collection", described as the brand's collection that the brands page links to). STIHL, ECHO, Shindaiwa, EGO and Hilti point at their brand collections; their logos are T67's stand-ins, with Shindaiwa's left empty for the fallback. The brand collections get an image (existing shop photographs where one fits, otherwise none, to exercise the fallback) and a one- or two-sentence description in both languages, marked as Gamma-Dev test copy. A fixture product with the vendor "OX Tools" (a vendor with a space, whose Brand entry exists) in one of the listed categories, an `ox-tools` brand collection built like item 3's, and the `ox-tools` entry pointing at it, all kept as fixtures. The page of R1. The directory lists the selling brands in Chris's order (STIHL, ECHO, Shindaiwa, EGO and Hilti unless he says otherwise, then the OX Tools fixture), and its categories are the collections at the third level of the Tools & equipment and Parts & accessories menus (the links inside groups), in menu order, without the By brand and By battery system groups; Chris can change both lists in the theme editor. Primary's data is S10's.
12. **Performance.** The page's Liquid render median is no higher than that of `/collections/tools-equipment` on the same build, beyond the run-to-run range, and CLS is 0.

## Acceptance criteria
- [ ] A1 (R1): `/pages/marques` and `/en/pages/brands` render the title, body, directory and band in the approved order, with one `h1`, the band showing the partners R1 names. Shown by: rendered checks.
- [ ] A2 (R2, R3): on Gamma-Dev, STIHL, ECHO and Shindaiwa show and EGO and Hilti, whose collections are empty, don't; a Draft Brand and one with no collection are skipped; with no brand left, the section outputs no markup. Shown by: the state matrix.
- [ ] A3 (R4): each brand has an `h2` with its name, the logo is hidden from assistive technology, and the photograph and line come from its brand collection; a brand without a logo, image or description shows the fallbacks in R4. Shown by: rendered checks and the accessibility tree.
- [ ] A4 (R5, R6): for STIHL and ECHO in both languages, every category link appears only where the category holds that brand's products, opens the category filtered to the brand with a removable brand pill and no other brand's products, and is labelled in the page's language; the battery-system links match the `battery_system` entries (STIHL's AK, AP and AS systems, with AI skipped because its collection is empty, and ECHO's eFORCE 56V). Shown by: following every link on the page with real clicks and reading the result's vendors.
- [ ] A5 (R5): the fixture brand with a space in its vendor gets working category links; a Brand pointed at a collection with several vendors shows no category links; a brand with no battery systems shows no battery-system list or label. Shown by: the state matrix.
- [ ] A6 (R7): the home page's Buy door links to the page in both languages. Shown by: the rendered href on `/` and `/en` and a click.
- [ ] A7 (R8, R9): the page matches the approved direction at 320, 390, 750, 768, 1024, 1280, 1440 and 1920 px in both languages, with no overflow or clipped text at 200% zoom; first-screen images are eager and the rest lazy. Shown by: rendered checks compared with the review's mock-ups.
- [ ] A8 (R10, R11): schema label keys and storefront strings exist with the approved text in both languages' locale files; the Brand definition, references, collection content, fixture and page read back as R11 says. Shown by: GraphQL read-backs, the locale files and `npm run check:all`; the editor's labels are part of the theme editor check.
- [ ] A9 (R12): the page's Liquid render median against `/collections/tools-equipment`, and CLS, as R12 says. Shown by: the `performance-check` skill, 4× and 6× CPU traces.

## Out of scope
- The partner brands band itself (T67).
- Brand-and-type collections, product-type filter links and counts per category.
- Pointing the mega menu's « Par marque » / "By brand" heading at the page: a menu change for S9 and S10, suggested separately.
- Primary's data, the page on Primary and Primary's Search & Discovery filters (S10, S11).
- Photographs and logo artwork; Gamma-Dev uses stand-ins.
- The campaign app and its Brand handling.

## Decisions
- D1 (Q67): each brand links to its brand collection, its tool categories through the brand filter, and its battery systems.
- D2 (Q68): brand content lives on the Brand entry (`logo`, the new `collection`) and on its collection (image, description, product count), so one place per brand serves this page, the collection page's header and later uses.
- D3: brands and categories are chosen in the section's settings, which keeps the order Chris's and needs no store-specific handle in code; the categories setting holds leaf collections, so a brand isn't linked to both a group and its children.
- D4: brands without products online are skipped rather than shown without links, so the page has no dead ends; the partner band shows the others.
- D5: the brand's vendor comes from its brand collection rather than a new vendor field or the Brand's name, because the collection's rule already ties them and the name is translatable.
- D6: the page is a JSON template with Gamma sections; no Horizon file is edited.
- D7: this branch changes the Buy door's link in the home template, since the doors (T52) are integrated before it.
- D8 (T67's review): no category overview of its own; the categories show under each brand.
- D9 (Q75; Chris, 2026-12-11): the title and body sit on the page margin, as collection titles do, because Horizon's `main-page` centres them in the business pages' column while the directory spans the page. `main-page` has no width setting, so the template doesn't use it; the page's title and body come from the page itself.
- D10 (Q75; Chris, 2026-12-11): rows rather than cards, and the logo is the brand's heading (its name as the alt text) rather than a decorative logo beside the visible name, which showed the name twice.

## Open decisions
None.

## Boundaries
- Follow `AGENTS.md`: "Pre-launch allowance", "Store access", "Branches and commits", "Checks", "Theme rules" and "Tests and documentation". Reports state each store action.
- Store operations are on Gamma-Dev only, after the identity check: R11's data, the fixture and temporary state-matrix changes (each restored and read back), reported. Primary isn't touched by this plan.
- Adding `collection` to the Brand definition changes the campaign app's record of the store's schema, so its setup screen asks for the definitions to be adopted again. Don't touch the app; say so in the report.
- Search & Discovery's filters are T56's on Gamma-Dev and S11's on Primary; this branch doesn't change them.
- No real contact or newsletter submissions. Chris's own `shopify theme dev` on port 9292 is never stopped; use a port no other session is using.
- No Horizon file is edited. If the page relies on Horizon selectors or properties, `README.md`'s "Updating Horizon" section lists them.
- Gamma-owned JavaScript: none planned; if any is added, it follows the unit-test rule.
- Impeccable: check `telemetry status` first. Detect, audit, critique, polish, harden and adapt are allowed on the brands page and the home page. Never run init, shape, extract, document, world, live, hooks, pin, the storage verbs, login, health or telemetry on.

## Checks
- `npm run check:all` passes: Theme Check without errors and only the known Horizon warnings README lists, JavaScript types, unit tests, whitespace.
- Rendered checks on Gamma-Dev with the `rendered-check` skill: `/pages/marques`, `/en/pages/brands`, `/` and `/en`, at the widths in A7, in French and English: no overflow or clipped text, 200% zoom at 1280 and 390 px, keyboard and focus, reduced motion and forced colours, contrast pairs measured.
- Every link on the page followed in both languages (A4), spaced about 1.5 s apart, with the result's vendors and filter pill recorded.
- The state matrix in A2, A3 and A5, each state set up on Gamma-Dev, captured and restored.
- Theme editor check (the template's sections; adding, removing and reordering brands and categories; each setting saves and reloads) needs Chris and is reported as not run until he has done it.
- The `performance-check` skill: the page against `/collections/tools-equipment` on the same build (Liquid render medians; 4× and 6× CPU traces for LCP, CLS, INP, long tasks).
- Impeccable's polish, harden and detector on saved snapshots of the page in both languages at 390 and 1440 px; findings fixed or recorded with a reason, the plan's decisions and the approved direction taking precedence.
- `get_change_risk` for `dev..HEAD`.
- Evidence under `/home/chris/shopify/gamma-scs-handoff/design-review/<date>-<short-commit>-brands-page/`; each check reported as passed, failed, blocked or not run with the commit.

## Steps
1. Confirm T52, T56 and T67 are integrated and `dev` is at the expected commit; check the Gamma-Dev identity, that the brand filter is on and that `battery_system` entries are readable on the storefront; start a preview and capture the baseline: the home doors, and `/collections/tools-equipment`'s render profile. Ends with the baseline recorded. Serves A6, A9.
2. Store data on Gamma-Dev (R11). Ends with every item read back. Serves A8.
3. The directory section, its strings and the page template, with the page created on Gamma-Dev. Ends with the page rendered in both languages and every link followed. Serves A1–A5.
4. The Buy door's link. Ends with the door checked in both languages. Serves A6.
5. Finishing: the state matrix, rendered checks, performance, Impeccable, any `README.md` Horizon-dependency note, and G40's verification, G36's destination, store data item 6 and this plan's row in the same branch; hand Chris the theme editor check. Ends with `npm run check:all` passing on the final tree and every result recorded. Serves A7, A9.

## Progress
Design approved in T67's review on 2026-12-11 (D8–D10, Q75). Evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-12-d91a18e-brands-page/`.

- [x] Step 1: T52, T56 and T67 integrated; `dev` at `d91a18e`. Gamma-Dev identity confirmed; the brand filter (`filter.p.vendor`) shows a removable pill on `/collections/chainsaws`; `battery_system` has storefront access. Baseline: the Buy door links `/collections/tools-equipment` and `/en/collections/tools-equipment` (`before/`); `/collections/tools-equipment` Liquid render median 493.6 ms over 5 runs (`prof/base`).
- [x] Step 2: store data on Gamma-Dev, read back (`store-readback-step2.json`). The Brand definition has `collection` ("Collection"); STIHL, ECHO, Shindaiwa, EGO, Hilti and OX Tools point at their brand collections; the five brand collections have an English description with its French translation, marked by the collection metafield `gamma_dev.test_content`; STIHL's has the `stihl-hs82-action.jpg` photograph and the others none (the fallback); `ox-tools` created (vendor equals "OX Tools", `brand-collection` template, on the Online Store).
- [x] Step 3: the section, its strings, the `gamma-page-header` block and the template are built; the page « Nos marques » / "Our brands" exists on Gamma-Dev (`brands`, French handle `marques`, template `brands`) and renders in both languages. Every directory link was followed with a real click at 1440 px in both languages, 88 per language (`links/follow.mjs`, `links/all.json`), and the landing products' vendors read through the Admin API (`links/vendors.txt`): every link lands on a non-empty list; each category link shows only the brand's products with its removable brand pill; each brand link shows only the brand's products. The STIHL AS System collection also holds one fictional Boreal fixture product (store data; the link goes to the system's collection as R5 says).
- [x] Step 4: the Buy door links `shopify://pages/brands`; on `/` it renders `/pages/marques` and on `/en` `/en/pages/brands`, and a click at 1440 and 390 px lands on the page (`links/door.log`). Its title and line are unchanged.
- [ ] Step 5.

Drift and calls:
- Gamma-Dev changed after 2026-12-07: EGO (21 products), Hilti (102) and OX Tools (59) products were imported on 2026-12-11, so EGO and Hilti now show (R3 holds; A2's "EGO and Hilti don't show" no longer matches the data) and the empty-collection skip is shown in the state matrix instead. OX Tools has real products in listed categories, so no fixture product was created.
- T67's D9 replaced the stand-in logos with the manufacturers' files, Shindaiwa's included; Shindaiwa keeps its logo and the no-logo fallback is shown in the state matrix.
- The store's primary language is English, so the page's default title and handle are "Our brands" and `brands`, with « Nos marques » and `marques` as the French translation; the routes are the plan's.
- Shopify's `collection_list` setting holds at most 50 collections, and the third level of the two menus has 57. The template lists the 44 that have products, in menu order; the 13 empty ones (cleaning supplies, tarps, miscellaneous jobsite, reciprocating and oscillating blades, flooring screws, hardwood staples, brad nails, welding rods, masks, harnesses, coats, painting coveralls) are left out. If Chris wants all of them, the list needs trimming or a second setting.
- The title and body come from a small `gamma-page-header` block (the page's title in the page title role, its content in the lede role) inside Horizon's `section` at page width, as the collection header block is; Horizon's `text` block has no role classes.
- The logo heading holds the brand's name as visually hidden text and the logo with empty `alt`, so the heading's name is the brand's (R4) and the logo is hidden from assistive technology (A3).
- Battery systems are matched to brands by handle; the category check reads each category's `all_vendors` once for all brands.
- The template's band text is English on the development theme, which carries no theme-content translations; the French comes from the published theme's translations.

## Review
No review yet.

## References
- `specs/storefront-pages.md`: G26 (collections and filters), G31, G36, G40, G41; `specs/products.md`: G12 (the brand templates hide the brand filter; category collections use the default template, which shows it), G39 (filters); `specs/design-language.md`: store data items 1, 3, 4, 6 and 14; `decisions.md`: Q67, Q68, Q70, Q75, M44.
- T67's design review: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-11-4c0b203-partner-brands-band/` (`PLAN.md`; mock-ups `mock/full/page-rows-*`, `page-rows-c-colour-*`). The mock's phone lists show two columns; R8's one column is the approved build.
- Gamma-Dev on 2026-12-07: brand collections `stihl` (151 products), `echo` (32), `shindaiwa` (6), `ego` (0) and `hilti` (0), automated on vendor and using the `brand-collection` template, none with an image; category collections automated on taxonomy categories (`tools-equipment` 186, `chainsaws` 156, and so on); `battery_system` entries reference a `brand` and a `collection` (STIHL's AS, AK, AP and AI systems, ECHO's eFORCE 56V); vendors STIHL, ECHO, Shindaiwa and fictional fixture vendors. Primary: only STIHL products so far, no brand collections, nine Brand entries without logos.
- The Buy door in `templates/index.json`: the door titled "Buy" linking `shopify://collections/tools-equipment`.
- Shopify: the `metaobject_list` setting holds up to 50 entries of a definition with storefront access; `collection.all_vendors` lists a collection's vendors, including products filtered out of the view.
