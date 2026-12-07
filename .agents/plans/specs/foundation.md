# Phase 1 — Foundation and data

The Horizon foundation the theme builds on and the content, data and merchant configuration every feature relies on.

## G01 — Horizon foundation and development compatibility

**Priority:** P0. **Status:** Established. **Dependencies:** Current modified `dev` branch. **Rows:** none; Horizon updates run on `chore/horizon-<version>` branches.

Gamma's features stay compatible with the purchasing, editing and accessibility capabilities Horizon already supplies. Merchants can change layouts and settings without custom behaviour breaking, and Horizon updates stay practical to evaluate and integrate.

### Requirements

1. Customers keep Horizon's native rendering, product and cart interactions, account controls, localization and disclosures as Gamma features are added; merchants keep the matching editor controls and alternative layouts. Native behaviour used outside the preferred configuration (cart drawer, Quick Add, alternate editor layouts) keeps working, and no configuration choice hides a regression in it.
2. Each custom change is bounded and identifiable against the vendor baseline. The buildless architecture, the existing `package.json` commands, the dependency pins and the project configuration are the source of truth; the local checks, lockfile, development exclusions and English/French locale selection are maintained.
3. Merchant settings, licences, upstream authorship and vendor documents survive development and Horizon updates. An update follows the `horizon-update` skill: a tagged vendor commit, `README-horizon.md`, `LICENSE-horizon.md` and `release-notes-horizon.md` identical to the release, only the four English and French locale files, and French for every new key in the Q18 terms.
4. A suspected native defect is reproduced against the receiving baseline and reported; an upstream fix or workaround needs explicit authorization. Known upstream diagnostics stay visible: the seven Horizon warnings listed in `README.md`.
5. Development improvements come in only when implemented code justifies them and repository guidance allows them.
6. Gamma changes in `assets/variant-picker.js`, `blocks/buy-buttons.liquid`, `snippets/quick-add.liquid` and `config/settings_schema.json` are checked at every update, and Horizon's Quick Add fallback section (`sections/section-rendering-quick-add.liquid`) must keep the section and block IDs that Gamma's selection recovery and availability notice match on. Gamma's product template has every part Quick Add needs, so the fallback isn't used.

### Acceptance criteria

- [x] Horizon 4.3.0 and the existing development setup form the starting foundation.
- [ ] Each implemented feature passes applicable existing checks and full-diff review.
- [ ] No feature unnecessarily replaces native purchase, localization or editor behavior.
- [ ] Authorized upstream updates preserve Gamma requirements and vendor notices.

### Verification

Horizon 4.4.0 (`chore/horizon-4.4.0`, merged in `5d50e45`, recorded in `7c8a706`, 2026-11-05): vendor commit `b2b74b0` tagged `vendor/horizon-v4.4.0`; vendor documents identical to the release; four locale files kept; `npm run check:all` reports the seven known warnings (rechecked after the SCS integration on 2026-11-12). Features implemented since were verified on 4.4.0; rendered regression of the update as a whole belongs to G24.

Horizon 4.5.0 (`chore/horizon-4.5.0`, merged in `60ce1fa`, 2026-11-22), the first run of the `horizon-update` skill: vendor commit `51b31c9` (Theme Store 4.5.0) tagged `vendor/horizon-v4.5.0`; one conflict, in `locales/fr.schema.json`; new French strings use the Q18 terms, with “magasin” for the premises in Horizon's new in-store strings (Chris, 2026-11-22); the seven known warnings; every Gamma change in the four files both sides edited survives. Rendered before and after on Gamma-Dev in French and English at 320–1440 px (15 pages, Quick Add, a variant-limited campaign card, swatches, a filter, the search dialog, cart notices, a variant change, store hours): no regression. From Horizon: after a variant change the pickup line keeps the server's hidden state, so a variant with no pickup location no longer shows “Pickup currently not available”. Open: the theme editor, Firefox, 200% zoom, opening the contact map and arrow keys in the search dialog; and 4.5.0's Buy buttons setting `show_physical_stores` (on by default, not set in `templates/product.json`), which lists physical stores whose stock needs no transfer as “In stock at …” without regard to G08's status (no Gamma-Dev location showed it).

Prototype: Horizon 3.4.0 with project settings, definition exporters and long development guidance (`package.json`, `.theme-check.yml`, `.shopifyignore`, `shopify.theme.toml`, `scripts/shopify/`), and partial upstream backports with uncalled helper snippets; current native implementations and project conventions replace that support structure, and its environment labels didn't reliably identify theme roles.

## G02 — Content, data and merchant configuration

**Priority:** P0. **Status:** Planned. **Dependencies:** G01. **Rows:** none; its acceptance is recorded as each feature's data contract is verified and reconciled in G24, and a gap found there becomes a branch for the owning feature.

Staff maintain reusable business and product information in Shopify's normal content tools, with clear ownership of each value, and shared advice and policies don't need a separate copy for every variant or placement. Dependent features get reliable definitions, references and translations before they present that information.

### Requirements

1. Product and variant details, policies, battery systems, menus, media, authored pages, hours, campaigns and app settings each have an identified approved source in Shopify's content tools; a merchant updates that source without editing Liquid or keeping unrelated copies.
2. Shared advice and policies are owned at product or business level; option-specific information stays expressible where it differs, by option, language or placement.
3. Before dependent behaviour is enabled, its required fields, reference targets, publication and storefront access, translations and template assignments are recorded and checked against the store. A cached definition (such as `.shopify/metafields.json`) or a populated CSV column isn't evidence of store readiness.
4. Absent data is distinguished from empty or deliberately cleared content, and each consumer has a documented fallback, covering draft, deleted or inaccessible references, wrong types, missing translations, unavailable files and incomplete exports.
5. Exact identifiers and typed relationships are preserved. An additive definition change is reviewed before data is populated; existing ownership and types don't change incidentally. A new data structure is chosen only after checking native references, translatability and storefront access.
6. Product information interface, namespace `custom` on products and variants: five rich-text families (`included_in_the_set`, `gamma_s_advice`, `spare_parts_accessories`, `manuals_documentation`, `frequently_asked_questions`), `technical_specifications` as `list.single_line_text_field` (the facts customers filter on are G39's typed fields instead), and typed `warranty_policy` and `return_exchange_policy` metaobject references. Product-owned relationships: `battery_system` and the optional `item_set_link` product reference.
7. Catalog identifiers and offsets (`por_key`, `inventory_offset`) are supporting data. Catalog import, PoR synchronization and quantity automation are optional projects, not theme services.
8. Public campaign, offer, hours and policy content stays manageable in Shopify's content tools. Campaign content uses G18's merchant-owned definitions, administered through the G22 app; campaign eligibility uses collections with app-maintained back-links, not a product membership projection.
9. Private identifiers, supplier costs and operational records stay out of public output.

### Acceptance criteria

- [ ] Every dependent feature has a verified data/setup contract or a named unresolved prerequisite.
- [ ] Required definitions, references, access and bilingual content have been checked before feature acceptance.
- [ ] Any approved new fields have definitions, population instructions and demonstrated consumers.
- [ ] Empty, invalid and unavailable data produces the specified safe presentation.

### Verification

No branch of its own. G07's schema check (2026-11-04) found all eight `custom` metafields with the required types on `PRODUCT` and `PRODUCTVARIANT` on Gamma-Dev and Primary, and compatible `warranty_policy` and `return_exchange_policy` definitions on both (required fields, public storefront access, merchant editing, publishable and translatable, references restricted to their own definition); nothing needed creating or changing. Open: content, translations, active policy entries and the other contracts.

Prototype: definitions under `docs/metaobjects/`, the eight information families in `templates/product.json` and product fallback to variant fields on `origin/dev`; `por_key`, `inventory_offset` and `item_set_link` sat in supporting data unused, and its export scripts give field and reference evidence, not current values or publication readiness.
