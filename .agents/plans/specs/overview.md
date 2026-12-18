# Gamma theme development plan

The project overview, the requirements every feature shares, how a feature is specified and verified, and the feature index. The features are specified by phase in the files beside this one:

- [Phase 1 — Foundation and data](foundation.md) (G01, G02)
- [Phase 2 — Shared storefront presentation](shared-presentation.md) (G03–G06, G32)
- [Phase 3 — Products and purchasing](products.md) (G07–G12, G39)
- [Phase 4 — Search and rental discovery](search-rental.md) (G13, G14)
- [Phase 5 — Business content and location](business-content.md) (G15–G17)
- [Phase 6 — Promotions and integrations](promotions.md) (G18–G23)
- Phase 7 — Storefront design language: [Design language](design-language.md) (the visual design language, the revamp, G25 and G42), [Header and footer](header-footer.md) (G30, G33–G35, G38) and [Storefront pages](storefront-pages.md) (G26–G29, G31, G36, G37, G40, G41)
- [Phase 8 — Integrated acceptance](acceptance.md) (G24)
- [Releases and the live theme](releases.md)

The order of work and its status are in the [roadmap](../roadmap.md), and the open questions and decisions in the [decisions log](../decisions.md).

## Project overview

Gamma is a bilingual Shopify storefront for Location Gamma, combining equipment sales with clear access to rental services. The theme will provide dependable product information, practical purchasing guidance, useful store information and coordinated promotional campaigns. Merchants should be able to manage content and presentation through Shopify's normal editing tools.

Development starts from the current modified Horizon fork on `dev`. The foundation is Horizon 4.5.0 at `51b31c9d34e9805cfd82bc86965138224d28394d`, identified by `vendor/horizon-v4.5.0`. The working tree, project configuration and merchant settings on the receiving development branch must be inspected before each change. [README.md](../../../README.md) covers the development environment; [AGENTS.md](../../../AGENTS.md) defines repository conventions.

### Objectives

- Provide complete French and English shopping, discovery and store-information journeys.
- Keep product selection, pricing, inventory, pickup, cart and checkout consistent with Shopify.
- Make content and appearance manageable in the theme editor without routine source edits.
- Support accurate availability information and promotional claims across related surfaces.
- Retain Horizon's native capabilities, accessibility and performance while keeping custom changes maintainable through future updates.

All required features in this plan contribute to the finished storefront. Priorities determine development order; they do not remove lower-priority requirements. Optional extensions are identified explicitly. Integration-dependent work remains planned until its business requirement is confirmed or a decision records why it is not applicable.

## Architecture and project-wide requirements

### Horizon and Online Store 2.0

- Keep the theme buildless. Use `layout/` and JSON templates for composition, `sections/` and `blocks/` for editor components, `snippets/` for shared rendering, and `assets/` for CSS and JavaScript.
- Prefer native settings and components when they meet the requirement. Keep custom components focused on Gamma behavior and avoid unnecessary changes to upstream files.
- Report confirmed upstream Horizon issues. Fixes or workarounds for them require explicit authorization; a feature requirement does not itself authorize that additional work.
- Preserve section/block ownership, schema IDs, merchant settings, presets, editor selection and dynamic section insertion/removal. Use dynamic blocks where merchants need ordering and composition control; retain appropriate native static blocks.
- Follow current Horizon custom-element, event, rendering and CSS conventions. Check the actual receiving version before relying on a component contract.
- Preserve vendor attribution and the project license. During authorized Horizon updates, retain unmodified vendor documents as `README-horizon.md`, `LICENSE-horizon.md` and `release-notes-horizon.md`, following repository guidance.
- Keep the existing local development tools and locked dependencies. Add narrowly scoped development improvements only when implemented features demonstrate their need. This plan does not require a bundler, hooks or CI infrastructure. Theme behaviour is developed against each feature's acceptance criteria and verified by rendering; exported JavaScript functions that don't render have unit tests in `tests/`, run by Node's built-in test runner and written before the change they cover.

### Shopify authority and shared state

Shopify supplies authoritative variants, numeric amounts, availability, quantity rules, cart state, discounts, pickup locations and resource URLs. Theme enhancements display this information and support interaction; they must not independently determine checkout prices or purchase eligibility.

Product-dependent content must remain correct after native option changes, combined-product selection, Quick Add rendering and asynchronous section updates. Scope updates to the owning product and section/dialog. Reject stale responses, handle aborted or failed work, and remove listeners and timers when components disconnect. Preserve useful initial server-rendered content and meaningful native navigation without JavaScript.

At the planning baseline, `assets/product-price.js` and `assets/product-inventory.js` demonstrate the `StandardEvents.productSelect` promise contract; `assets/header-actions.js` demonstrates native cart-count announcements. These are current integration examples, not frozen APIs. Confirm their behavior during implementation and after an upstream update.

### Content and localization

- Maintain `en.default.json`, `fr.json`, `en.default.schema.json` and `fr.schema.json`. Regional locale files need a demonstrated requirement.
- Use natural Quebec French for French customer-facing content. Preserve Shopify's exact published language codes; language-family normalization is appropriate for choices such as French imagery or menu counterparts.
- Keep Shopify's localization forms and locale-aware resource URLs. Preserve supported resource, query and cart context when switching languages.
- Translate merchant content, menu labels, options, filters, metaobjects, image descriptions and linked documents as well as theme strings. Matching locale keys do not establish content completeness.
- Preserve typed metafields, references, IDs/handles and source ownership. Review definitions, publication/access and actual values before introducing schema changes. New fields require an explicit purpose, definition, population plan and consumer.
- Keep public content separate from private operational state. Credentials, supplier costs, customer information and internal inventory identifiers do not belong in storefront markup or public content objects.

### Accessibility, responsiveness and performance

Each feature must support keyboard use, visible focus, semantic structure, accessible names and appropriate announcements. Validate contrast and readable states, including long French labels. Primary Gamma Red is an approved brand exception to contrast-ratio targets except for fine print smaller than 10 CSS pixels; keep normal contrast requirements below that threshold and record shortfalls accurately. Dark Gamma Red is permitted for button hover/pressed states or fine print where needed; avoid replacing the primary brand colour elsewhere solely for contrast. Use native theme colour settings for primary buttons and retain Horizon's automatic interaction colours. Use responsive layouts, support zoom and reduced motion, and avoid conveying information through color alone.

Feature appearance requirements define the intended placement, content hierarchy and visual treatment. Use native editor controls for supported layout choices and let merchants reorder configurable blocks. Exact dimensions, spacing and breakpoints remain design choices where no value is established; validate them with real content in both languages rather than treating an illustrative size as a fixed requirement.

Check representative widths of 320, 390, 768 and 1440 pixels, 200% text/zoom scenarios and reflow where relevant. These are verification cases, not a prescribed breakpoint system. Include touch interactions and available Safari, Chromium and Firefox coverage for affected behavior.

Measure affected pages against the native theme using comparable data and conditions. Keep initial content useful, load enhancements only where needed, and bound third-party requests. Agree measurable performance budgets from representative fixtures before accepting expensive scans or integrations; do not invent a catalog-size limit or performance guarantee without evidence.

### External services and operating boundaries

Use supported Shopify app integrations and native services where appropriate. External failures must leave unaffected shopping functions usable. Validate external destinations, avoid unnecessary data transmission and respect the approved privacy behavior.

Store operations, pushes, integration into `dev` and releases follow `AGENTS.md`: "Store access" and "Branches and commits", with its pre-launch allowance until the soft launch. Before any store operation, verify the store identity, theme ID and actual role; names such as `dev` are not identity or safety evidence.

The SCS campaign administration app (G22) is, with the WordPress rental catalogue, one of Gamma's two self-operated services. Its host is chosen and run as its own repository's plans and `AGENTS.md` say (`gamma-campaign-manager`, D-A106), apart from WordPress, and it must never be a runtime dependency of the storefront, cart or checkout: published campaigns, notices, prices and discounts are Shopify data. Approvals for deploying and configuring it are in that `AGENTS.md`; its store installation and scopes are store operations like any other.

## Implementation approach

The specs hold the features with their requirements and acceptance criteria, and the [decisions log](../decisions.md) the open questions and the decisions; the order of work and its status are in the [roadmap](../roadmap.md). How a branch is planned, committed and integrated is in `AGENTS.md`, "Branches and commits".

### From row to branch

Rows and their status are in the [roadmap](../roadmap.md). A row's plan is at `.agents/plans/<branch name without its type prefix>.md`, such as [header-menu-two-lines.done.md](../header-menu-two-lines.done.md) for `fix/header-menu-two-lines`, and is renamed to `.done.md` there once the branch is integrated. The plan takes its requirements and acceptance criteria from the features its row serves, and settles the open questions the row depends on before it's ready. After integration the roadmap row records the merge, the feature gets a short verification note in the shape below, and the plan stays in `.agents/plans/`.

Each feature reads as its current specification, in this order: its heading; one status line (priority, status, dependencies and its rows); a purpose of two or three sentences; `### Requirements`, one numbered list of settled rules for behaviour, appearance, data and edge cases, each citing the question or decision it came from, with short bold lead-ins where a feature has distinct increments; `### Acceptance criteria`; `### Verification`, one short paragraph per integrated branch (the branch or merge, the revision checked, what passed in summary, what's still open and any accepted limitation); and, where the feature had a prototype, a closing "Prototype:" line. Implementation records and test logs don't belong in the specs: the code, Git and the design-review evidence folders keep them. `ee691c5` is the last revision with every feature's full text, including the records and logs this shape left out.

### Prototype reference

Each feature's "Prototype:" line describes historical implementations in `/home/chris/shopify/gamma-shopify-theme-old`. Paths in those lines are relative to that repository unless another source is named. The principal source is `sales-campaign-system` at `6bf3a3815ff6a7a5bbd2e5b3d2a93a9c0abe11f6`; where stated, `origin/dev` at `fee1b1401f9854351639ff58a7f51fdbc14462a6` supplies additional behavior. They are a reference, not an authority: a sound approach can be reused where it still suits, a different one isn't an improvement in itself, and incidental defects and obsolete upstream components aren't carried over.

### Verification and implementation references

Useful starting points are Shopify's [theme architecture](https://shopify.dev/docs/storefronts/themes/architecture), [JSON templates](https://shopify.dev/docs/storefronts/themes/architecture/templates/json-templates), [theme blocks](https://shopify.dev/docs/storefronts/themes/architecture/blocks/theme-blocks), [Section Rendering API](https://shopify.dev/docs/api/ajax/section-rendering), [localization](https://shopify.dev/docs/storefronts/themes/markets/multiple-currencies-languages) and [performance guidance](https://shopify.dev/docs/storefronts/themes/best-practices/performance). Consult the relevant detailed documentation when the feature is developed.

## Roadmap and feature index

Priorities are P0 for shared prerequisites, P1 for purchasing/browsing/discovery, P2 for complete business-information and promotional workflows and P3 for the visual design language across the storefront (G25–G31, the revamp's G33–G38, G40, G41 and G42), all of which are integrated before the soft launch (Q17; the revamp's schedule is in the [roadmap](../roadmap.md#rules-of-order)). G24 is a required final gate. G01's foundation is established; its compatibility requirements continue throughout development. An **Implemented** status records local code; feature acceptance remains pending until its criteria are verified.

| Phase | ID | Feature | Priority | Dependencies | Status |
| --- | --- | --- | --- | --- | --- |
| 1. Foundation and data | [G01](foundation.md#g01--horizon-foundation-and-development-compatibility) | Horizon foundation and development compatibility | P0 | Current `dev` | Established |
| 1. Foundation and data | [G02](foundation.md#g02--content-data-and-merchant-configuration) | Content, data and merchant configuration | P0 | G01 | Planned |
| 2. Shared storefront presentation | [G03](shared-presentation.md#g03--french-and-english-navigation) | French and English navigation | P1 | G01; G02 for content | Implemented |
| 2. Shared storefront presentation | [G04](shared-presentation.md#g04--gamma-branding) | Gamma branding | P1 | G02, G03 | Implemented |
| 2. Shared storefront presentation | [G05](shared-presentation.md#g05--native-privacy-presentation) | Native privacy presentation | P1 | G03, G04 | Implemented |
| 2. Shared storefront presentation | [G06](shared-presentation.md#g06--bilingual-cad-presentation) | Bilingual CAD presentation | P1 | G02, G03 | Implemented |
| 2. Shared storefront presentation | [G32](shared-presentation.md#g32--quebec-french-storefront-and-checkout-wording) | Quebec French storefront and checkout wording | P1 | G03; the approved French terms of G08, G11 and G13–G19; Q18 | Implemented |
| 3. Products and purchasing | [G07](products.md#g07--product-information-and-scoped-updates) | Product information and scoped updates | P1 | G02, G03 | Implemented |
| 3. Products and purchasing | [G08](products.md#g08--availability-and-fulfillment-information) | Availability and fulfillment information | P1 | G02, G03, G07 | Implemented |
| 3. Products and purchasing | [G09](products.md#g09--battery-systems-and-recommendations) | Battery systems and recommendations | P1 | G02, G03, G07 | Implemented |
| 3. Products and purchasing | [G10](products.md#g10--localized-media-and-product-video) | Localized media and product video | P1 | G03; G02 for content | Implemented |
| 3. Products and purchasing | [G11](products.md#g11--cart-experience) | Cart experience | P1 | G04, G06, G08 | Implemented |
| 3. Products and purchasing | [G12](products.md#g12--collection-layouts-and-filters) | Collection layouts and filters | P1 | G03, G04, G06, G08, G09, G10 | Implemented |
| 3. Products and purchasing | [G39](products.md#g39--typed-specifications-and-filters) | Typed specifications and filters | P1 | G02, G07, G09, G12 | Implemented (T56) |
| 4. Search and rental discovery | [G13](search-rental.md#g13--home-search-entry) | Home search entry | P1 | G03, G06 | Implemented |
| 4. Search and rental discovery | [G14](search-rental.md#g14--rental-search-integration) | Rental search integration | P1 | G02, G05, G13 | Implemented |
| 5. Business content and location | [G15](business-content.md#g15--home-footer-and-information-pages) | Home, footer and information pages | P2 | G02, G03, G04, G07, G09, G10, G13 | Implemented |
| 5. Business content and location | [G16](business-content.md#g16--regular-and-holiday-hours) | Regular and holiday hours | P2 | G02, G03, G15 | Implemented |
| 5. Business content and location | [G17](business-content.md#g17--maps-directions-and-activation) | Maps, directions and activation | P2 | G02, G05, G15 | Implemented |
| 6. Promotions and integrations | [G18](promotions.md#g18--campaign-data-model-lifecycle-and-theme-contract) | Campaign data model, lifecycle and theme contract | P2 | G02, G03, G06, G10, G12, G14 | Implemented |
| 6. Promotions and integrations | [G19](promotions.md#g19--campaign-pages-and-index) | Campaign pages and index | P2 | G10, G12, G14, G18 | Implemented |
| 6. Promotions and integrations | [G20](promotions.md#g20--product-and-cart-promotional-notices) | Product and cart promotional notices | P2 | G07, G08, G09, G11, G18, G19 (including visual refinement stages 1 and 4) | Implemented |
| 6. Promotions and integrations | [G21](promotions.md#g21--financial-promotions-and-dealer-gift-operations) | Financial promotions and dealer-gift operations | P2 | G11, G18, G20, G22 | Planned |
| 6. Promotions and integrations | [G22](promotions.md#g22--campaign-administration-app) | Campaign administration app | P2 | G02, G18; the app's server checks (S3) | In progress in the app repository |
| 6. Promotions and integrations | [G23](promotions.md#g23--utm-and-referral-integration) | UTM and referral integration | P2 | G02, G05, G11 | Not applicable (Q10) |
| 7. Storefront design language | [G25](design-language.md#g25--design-language-foundation) | Design language foundation | P3 | G04, G08, G19 | Implemented; revamp foundation integrated (T34) |
| 7. Storefront design language | [G26](storefront-pages.md#g26--collections-search-and-the-collection-list) | Collections, search and the collection list | P3 | G12, G14, G25 | Implemented; revamp integrated (T36) |
| 7. Storefront design language | [G27](storefront-pages.md#g27--product-page) | Product page | P3 | G07, G08, G09, G10, G20, G25 | Implemented; revamp integrated (T38) |
| 7. Storefront design language | [G28](storefront-pages.md#g28--cart) | Cart | P3 | G11, G20, G25 | Implemented; revamp integrated (T39) |
| 7. Storefront design language | [G29](storefront-pages.md#g29--home-page) | Home page | P3 | G13, G15, G19, G25, G36, G37 | Implemented; revamp integrated (T37) |
| 7. Storefront design language | [G30](header-footer.md#g30--header-mega-menu-and-footer) | Header, mega menu and footer | P3 | G03, G04, G05, G13, G15, G16, G17, G25, G33–G35, G38 | Implemented; header revamp integrated (T35), its fixes T43, T44, T47–T49 and T57; footer revamp integrated (T40) |
| 7. Storefront design language | [G31](storefront-pages.md#g31--business-information-pages) | Business-information pages | P3 | G15, G16, G17, G25, G38 | Implemented; revamp integrated (T54) |
| 7. Storefront design language | [G33](header-footer.md#g33--store-status-row) | Store status row | P3 | G03, G16, G25 | Implemented (T35) |
| 7. Storefront design language | [G34](header-footer.md#g34--store-links-menu) | Store-links menu | P3 | G03 | Implemented (T35) |
| 7. Storefront design language | [G35](header-footer.md#g35--phone-menu) | Phone menu | P3 | G03, G25, G34 | Implemented (T35) |
| 7. Storefront design language | [G36](storefront-pages.md#g36--home-doors) | Home doors | P3 | G15, G25 | Implemented (T52) |
| 7. Storefront design language | [G37](storefront-pages.md#g37--ad-band) | Ad band | P3 | G19, G25 | Implemented (T53) |
| 7. Storefront design language | [G38](header-footer.md#g38--hours-table) | Hours table | P3 | G16, G25 | Implemented (T40) |
| 7. Storefront design language | [G40](storefront-pages.md#g40--brands-page) | Brands page | P3 | G12, G25, G31, G36, G39, G41 | Implemented (T68) |
| 7. Storefront design language | [G41](storefront-pages.md#g41--partner-brands-band) | Partner brands band | P3 | G25 | Implemented (T67) |
| 7. Storefront design language | [G42](design-language.md#g42--dark-appearance) | Dark appearance | P3 | G25, G33, G35 | Integrated, on (T73, T74) |
| 8. Integrated acceptance | [G24](acceptance.md#g24--complete-storefront-verification) | Complete storefront verification | Required gate | All required features | Planned |

Phases group related work; they need not be rigidly sequential. Once language and data contracts are settled, branding and money presentation can proceed independently. Product details, media and home search can also proceed independently when their dependencies are ready. Hours and map development can run alongside campaigns after shared content/privacy requirements are established. Coordinate changes to shared product templates, cards, cart snippets and locale files before local integration.

Use coherent feature branches following the repository workflow, typically one feature or independently useful increment at a time. Implementation research, local work, merchant setup and rendered acceptance can progress separately. A blocked external prerequisite should not stop unrelated development.

The Sales Campaign System (G18–G22) is one system developed in two repositories: theme features G18–G20 in this repository and the G22 campaign administration app in `gamma-campaign-manager`, with G21's operating procedures spanning both and Shopify Admin. The app's planning lives in that repository: its `.agents/plans/` holds the roadmap (branches, store and server tasks), the decisions log, a plan per branch and the specifications in `specs/` (scope, proofs and risks in `overview.md`), with the authoritative definition specification (`specs/data-contract.md`, machine-readable in `app/contract/g18.ts`). It is checked out beside this repository (`/home/chris/shopify/gamma-campaign-manager`), and this plan names its files instead of linking them. G18's data contract came first and the SCS proofs ran in S1 (2026-11-10); the app's server checks and operations proofs (S3, S4) are scheduled in its plan. Theme and app work proceed together toward the February 2027 soft launch. If the app cannot be ready, the theme and data contract launch unchanged and staff operate campaigns in Shopify Admin as an emergency contingency, not the plan; those emergency manual procedures were last written at `0c94b04` in the app repository (`docs/operations.md`) and haven't been kept there since 2026-11-30 (Q86). The storefront side of the selected architecture is described in [the SCS proposal](../../../docs/scs-redesign-proposal-with-app.md); the companion [no-app proposal](../../../docs/scs-redesign-proposal-no-app.md) is retained as a comparison and as background for those emergency procedures. The order of the remaining theme work is set out in the [roadmap](../roadmap.md).

The visual design language was delivered first on the campaign pages (G19), then as G25 and G26–G31, one surface at a time. The revamp approved on 2026-12-01 rebuilds it foundation first: G25 changes every shared token, control, notice, badge and card at once, and then one branch per surface recomposes its own layout (T34–T42 in the [roadmap](../roadmap.md)). G20 and G22 follow the same language. These features change presentation and add the approved store-information features; none alters eligibility, pricing, lifecycle or checkout behaviour.

The order of work, its status and the store and server tasks are in the [roadmap](../roadmap.md).

## Completion and verification

### Feature completion

A feature is complete when its functional requirements, applicable appearance/placement requirements and acceptance criteria are satisfied, its required content/setup is ready, affected native regressions have been checked, and blocking decisions are resolved. Code presence, a successful static check or a mock alone is insufficient for platform-dependent acceptance. Verification reduces risk; it does not guarantee a bug-free implementation.

Installation and the local checks are in `AGENTS.md`, "Checks". Beyond them, use focused automated checks for meaningful complex contracts such as money units, lifecycle, membership, status precedence, cancellation and response identity; this plan does not prescribe a large testing framework or additional infrastructure.

Actual Shopify data and access, editor persistence, native section updates, localized routing, form and payment behaviour and third-party integration boundaries need rendering in Shopify, with test resources; real customer messages and orders are not verification fixtures.

### Progress tracking

Maintain the feature-index status and the acceptance checkboxes in each specification; row status is in the [roadmap](../roadmap.md). Use **Planned**, **In progress**, **Implemented**, **Blocked** or **Complete**; **Established** identifies the initial G01 foundation. **Implemented** means the local implementation exists but required external/rendered acceptance remains open. Record a blocked criterion and its prerequisite rather than treating unrelated work as blocked.

Keep feature IDs stable. Verification notes follow [From row to branch](#from-row-to-branch). Detailed investigation evidence and large reports belong outside the theme repository; the specs need only enough information to maintain the requirements and current acceptance state.

Record material changes to required behavior, data contracts or architecture in the [decisions log](../decisions.md#material-requirement-and-architecture-decisions). Update the affected specification and dependency/index entries together. Routine implementation choices that do not change requirements do not need a decision record.

## Optional extensions

The following require separate scope and acceptance decisions: directional product-to-kit links beyond G09's core battery/recommendation feature; catalog import/normalization tooling; PoR status or resale-quantity synchronization; additional analytics; campaign spreadsheet import; an immersive photographic campaign hero as an optional hero style, only once Gamma has its own campaign photography; a large benefit figure per offer, deferred because it needs a new optional offer field and so changes the data contract; a rental rate table and the presentation of a future Shopify rental catalogue; the G22 WordPress catalogue picker; and broader reward/volume programs. Automatic gift insertion and app-managed gift fulfilment are out of scope (G20, G21, G22).

These extensions must not become hidden prerequisites for required storefront behavior. Their absence does not justify omitting required rental discovery, product information, location content, promotional browsing or a truthful supported discount workflow. Any future extension must respect the same native authority, localization, accessibility, privacy and operational requirements.
