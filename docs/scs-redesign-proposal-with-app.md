# Sales Campaign System — selected architecture (custom app)

Location Gamma · revised 2026-11-28 · the app's planning has moved to the app repository, `gamma-campaign-manager`: its roadmap, plans and specifications in `.agents/plans/` are now the source for everything the app does (architecture, data store, scheduling, financial orchestration, admin screens, hosting and operations), and for the full definition specification (`.agents/plans/specs/data-contract.md` and `app/contract/g18.ts`). This document keeps the system summary and the storefront side: requirements and manufacturer evidence, the theme contract the G18 snippets implement, gift qualification and wording, lifecycle presentation, theme integration, and the theme's proofs and risks. On Gamma-Dev, `brand`, the four SCS definitions and test campaigns exist (set up in Admin on 2026-11-09). Storefront presentation follows the visual design language defined in the [development plan](../.agents/plans/specs/design-language.md#visual-design-language); section 12 summarises what it means for the SCS.

This document describes the selected architecture for the Sales Campaign System (SCS): a purpose-built custom Shopify app, self-hosted on the VPS that already serves the WordPress rental catalogue, administering campaign content and Shopify-native financial promotions for a Liquid storefront that never depends on the app at runtime. It incorporates the decisions approved on 2026-11-08 (section 2) and supersedes this document's earlier recommendations, which assumed managed hosting, PostgreSQL, automatic free-gift cart insertion and a phased no-app launch. The companion [no-app proposal](scs-redesign-proposal-no-app.md) remains as a read-only comparison and emergency fallback reference; it is not the selected design.

**Evidence base.** Repository and Git history (`AGENTS.md`, `README.md`, `docs/development-plan.md`, the current theme's cart, availability, product, collection and localization code), the prototype theme and `sales-campaign-manager` app, the `location-gamma-audit` reports, the supplied STIHL and ECHO dealer documents, read-only Admin GraphQL queries against `location-gamma.myshopify.com`, public HTTP and REST requests to the rental site, Shopify Dev MCP and help.shopify.com, Prisma documentation, Quebec Office de la protection du consommateur (OPC) guidance and Canadian manufacturer sources. Nothing was changed in the repository, Shopify, WordPress, the VPS or Git.

**The app repository.** It is checked out beside this one (`/home/chris/shopify/gamma-campaign-manager`) and this document names its files instead of linking them. Where the two disagree about the app, the app's plan wins; a change to the data contract is a coordinated release recorded in both repositories.

**Labels.** **Verified**: confirmed against a cited source, the store or a public response. **Inference**: reasoned from verified facts. **Recommendation**: a design choice. **Unverified**: needs the named proof of concept (POC), server check or business/legal confirmation.

---

## 1. Summary

- **Campaign content lives in Shopify.** Four merchant-owned metaobject definitions (`promotion`, `promotion_offer`, `promotion_group`, `rental_item`) hold every published campaign, in French and English. The theme renders campaign pages, product-page notices and cart-line notices from them with Liquid only.
- **The app is the administration tool.** An embedded app (Shopify React Router template, Polaris web components, App Bridge, Admin GraphQL API) lets staff create, translate, preview, validate, schedule, publish, pause, end, archive and duplicate campaigns. Staff rarely touch the underlying records.
- **Financial promotions are native Shopify resources the app manages.** Promotional prices (price and compare-at), automatic percentage or fixed-amount discounts, discount codes and native kit or bundle prices. The app creates them from one configuration, reads them back, detects conflicts and drift, schedules price changes and restores prices safely. Shopify alone decides what the customer pays.
- **Free gifts are dealer-fulfilled promotional benefits, not checkout discounts.** The customer buys the qualifying equipment normally; Location Gamma supplies the gift. The storefront explains the gift on the campaign page, the product page and under each qualifying cart line, including that a backordered gift may delay the order. Nothing is added to the cart, and the app never touches orders.
- **Staff identify gift-entitled orders with native Shopify order tools**, guided by a read-only gift reference in the app and, optionally, a separate Shopify Flow workflow.
- **The app runs on the existing VPS** as one Node.js service behind the existing nginx, with its own SQLite database (decided 2026-11-28, replacing the earlier MariaDB plan). The storefront, cart and checkout keep working if the app or the VPS is down.

---

## 2. Approved decisions and scope

| Decision | Consequence in this design |
| --- | --- |
| **A. Build the app** for Location Gamma only (not App Store) | Custom app; part of the launch implementation. A manual Shopify Admin fallback exists only for emergencies or a genuine launch blocker |
| **B. Self-host on the existing VPS** | One systemd service and nginx server block, with a local SQLite database (2026-11-28; MariaDB was preferred until then), subject to the host requirements in the app repository's `.agents/plans/specs/architecture.md` (Hosting) |
| **C. Dealer-fulfilled free gifts** | No cart insertion, no Buy X Get Y (BXGY) for gifts, no reward lines, no client reconciliation, no artificial pricing |
| **D. Gift backorder notices** | Line-specific notices in both languages; no promised dates, separate shipping or immediate availability |
| **E. Strict app scope** | Table below; enforced also by the app's access scopes (no order, customer or fulfillment scopes) |

The app's scope, what it manages and what it never does, is in the app repository's `.agents/plans/specs/overview.md` (Scope). In short, it administers campaign content, translations, scheduling and Shopify-native prices and discounts, and never touches carts, orders, fulfilment, customers, inventory or checkout. A dealer-fulfilled gift is a first-class promotional offer in the SCS; its fulfilment is a merchant operation outside the app (section 9).

Shopify plan: **Grow**; Plus is not an option.

---

## 3. Requirements and manufacturer evidence

### Requirements

- Manufacturer (STIHL, ECHO, Shindaiwa), store, rental and product-free informational campaigns, each with any number of offers, groups, gifts, terms, artwork and per-offer dates, in French (at `/`) and English (at `/en`).
- Lifecycle: draft, validation, scheduling, live, pause and resume, natural or early end, archive and deep-duplicated reuse, with no correctness limit tied to small campaign counts.
- Shopify is authoritative for prices, compare-at prices, discounts, cart and checkout. Financial claims appear only after the app has verified the Shopify resources behind them and disappear before those resources are removed.
- Gift claims state exactly what the storefront can establish: qualified, conditionally qualifying, or subject to staff confirmation.
- Manufacturer minimum advertised price (MAP) policies and Quebec advertising rules are respected; no confidential dealer data appears in campaign content.
- Rental campaigns may show grouped cards linking to the existing WordPress catalogue; no catalogue migration, booking, rate calculation, inventory synchronization, or Rental Expert / Point of Rental integration.
- The app tolerates a year or more between development updates within Shopify's 12-month API support window, with a documented maintenance schedule.

### Canadian campaign evidence (2024–2026; 2021–2023 not verifiable — no archive access)

| ID | Campaign | Offers and conditions that shape the design | Source |
| --- | --- | --- | --- |
| S1 | **STIHL Canada Fall Promotions 2026** (→ Nov 20, 2026) | 7 offers: free 4 Ah battery **and** Wood-Pro kit with AK chainsaw sets; free 4 Ah battery with AK blower sets; AP chainsaw and blower special kit prices ("cannot be combined" with the extra-battery offer); free extra AP battery requiring **an AP tool plus an AP battery** ("free battery model varies", exclusions); free Wood-Pro kit with 6 gas saws; "Save on power tools" (8 was/now prices, no end date stated). "While supplies last at participating dealers." | [stihl.ca](https://www.stihl.ca/en/news/promotions/promotions) |
| S2 | STIHL Direct Fall 2026 | shop.stihl.ca only; free battery "won't show in your cart" but ships | [shop.stihl.ca](https://shop.stihl.ca/pages/spring-promotions) |
| S3 | STIHL Holiday AS 2025 (Nov 24 – Dec 19) | Free AS 2 with 9 AS sets; manufacturer redemption form by Dec 31 | stihl.ca excerpt |
| S4 | STIHL Fall 2025 (Aug 1 – Nov 21) | Free 4 Ah with AK sets, shop.stihl.ca redemptions only | [stihlpromos.ca](https://www.stihlpromos.ca/4ah-battery/english.php) |
| S6 | **STIHL Autumn 2024** (Aug 1 – Nov 22) | **Free GTA 26 with any two AS sets on the same receipt**; free AK 30 with sets; separate in-store and online redemption; redeem by Nov 30 | [stihl.ca/en/autumn](https://stihl.ca/en/autumn) |
| S7 | STIHL Autumn Professionals 2024 | Free AR battery with BGA 300 or RMA 765 V **plus** an AR battery; free AP 300 S with an AP tool **plus** an AP 300 S | [stihl.ca](https://www.stihl.ca/en/autumn-professionals) |
| E1 | **ECHO Fall National Sales Event 2026** (Sep 1 – Nov 30) | PB-9510 "on sale for $999.95"; PAS snow thrower $469.95; **free 56V battery tiered by kit** (16 kits 2.5 Ah, 24 kits 5.0 Ah, 2 kits 8.0 Ah; two kits listed in both 5.0 and 8.0); free harness ($49.95 value) with *any* ECHO brushcutter | [echo.ca NSE](https://www.echo.ca/promotions/national-sales-event), [free battery](https://www.echo.ca/promotions/free-battery) |
| E2–E3 | ECHO Spring NSE 2025 / 2026 (Mar 1 – Jul 31) | Free 2.5 Ah with PAS kits, "save up to 20%" PAS bundles (2025, Quebec dealer); promotional prices and free-battery "MAPP exceptions" (2026 workbook) | [Garage Harry Stanley](https://www.garageharrystanley.com/blogs/news/2025-echo-spring-national-sales-event); internal workbook |
| E4 | ECHO One Day Sale | Dealer-chosen date; 15% off select in-stock serialized units; not combinable | [echo.ca](https://www.echo.ca/promotions/one-day-sale) |
| E5 | **Shindaiwa Fleet Week** | Regional week; 15% off **MSRP** on all Shindaiwa units; not combinable; excludes spreaders, sprayers, accessories and parts | [shindaiwa.ca](https://www.shindaiwa.ca/promotions/shindaiwa-fleet-week); 2025 ECHO policy |

### Manufacturer policies (internal; never customer-facing)

- **STIHL 2026 Dealer Support Manual.** MAP "is determined by MSRP or in season promotional prices." The policy deals "solely with advertised price points", not selling prices, and covers dealer websites; it excludes in-store price markings and used or discontinued models. Non-price advertising, price matching, and free delivery, service or financing are compliant unless a dollar value implies a sub-MAP price. A bundle can't be advertised below the sum of its parts. Free goods are allowed if "the cost or value of the free good cannot be subtracted" from the MAP price. Dealer-created ads need pre-approval in the co-op context.
- **ECHO 2025 Policies and Procedures.** A violation occurs if "the advertised price is more than $1.00 below current MAP pricing"; the full ECHO policy is on the dealer portal and wasn't available. One Day Sale and Fleet Week can't be combined with other offers; Fleet Week is "15% off MSRP, NOT Promo Prices." Ads "must not contain false or misleading statements or claims not made by ECHO."
- Reimbursement rates, booking requirements, claim registration, dealer costs and MAP price lists are dealer-only and never stored in campaign content.

### Quebec advertising rules relevant to gifts (verified OPC guidance; legal confirmation recommended)

- The OPC summarizes Consumer Protection Act s. 231: a merchant may not advertise goods it doesn't have in sufficient quantity to meet demand unless the ad states that availability is limited **and gives the quantity**; "limited quantities" or "while supplies last" is not precise enough ([OPC](https://www.opc.gouv.qc.ca/en/consumer/topic/price-discount/promotion/out-of-stock/), [OPC reference](https://cdn.opc.gouv.qc.ca/media/documents/zone_enseignants/pratiques_interdites_corrige-ANG.pdf)). OPC guidance found doesn't address gifts with purchase specifically.
- **Inference and recommendation:** treat an advertised gift as a promise to every qualifying order in the window, fulfilled even when backordered (the backorder notice then states a delay, not a limitation). Reproduce a manufacturer's limited-quantity condition only when the quantity can be stated; never rely on "while supplies last" alone. Commercial advertising must be available in French (Charter of the French language), so the app blocks publication of customer-facing campaign text without French. A legal review of the gift wording and these rules is a launch prerequisite (section 21).

### Requirements the campaigns impose

Ordered multi-offer pages; tiered rewards by model group; multiple gifts from one purchase; quantity conditions ("two sets"); companion conditions ("tool plus battery"); rewards that vary by purchase; was/now prices; kit prices; category-wide eligibility; per-offer dates; manufacturer redemption with deadlines; channel restrictions (shop.stihl.ca-only offers aren't Gamma's to advertise); non-combinability; resolution of source ambiguities before a reward is advertised.

---

## 4. Platform capabilities and Grow limits

The capabilities the app relies on (Admin API discounts and the automatic-discount budget, scheduled price changes, price lists, bundles, embedded-app authentication and tokens, metafields on discounts, webhooks, the API support window, Prisma and SQLite) are in the app repository's `.agents/plans/specs/architecture.md` (Platform facts). These are the ones that shape the storefront:

| Capability | Classification | Evidence and consequence |
| --- | --- | --- |
| Shopify Functions in a custom app (custom discounts, cart transform) | **Plus-only → unavailable** | "Only stores on a Shopify Plus plan can use custom apps that contain Shopify Function APIs" ([docs](https://shopify.dev/docs/apps/build/functions)); store is Grow, `shopifyPlus: false` |
| Native BXGY | Available; **not used for gifts** | Never adds the reward to the cart ([help](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y)); retained only as a possible future financial type if a separate requirement justifies it |
| Same-line stacking of product discounts | **Plus-only** | [Combinations](https://help.shopify.com/en/manual/discounts/discount-combinations); one product discount applies per line on Grow |
| Automatic discounts on storefront pages | **Unavailable in Liquid** | They appear only on cart objects (`discount_allocations`); product pages can't show them unless the theme states them from campaign data |
| Order editing (add item, manual line discount) | **Verified available in Admin** to staff; restrictions | Unfulfilled items only; no edits once an order has fulfilled items; not for local delivery or Shop Pay Installments orders ([considerations](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/considerations)); used in the staff gift procedure, not by the app |
| Shopify Flow on Grow | **Verified available**; "Order created" trigger, order tagging | [Flow](https://help.shopify.com/en/manual/shopify-flow); a condition on line-item product collections is community-reported, **requires POC** (P-FLOW, in the app's plan) |
| Cart and Section Rendering | **Verified available** | Native cart sections re-render on every change; Liquid notices inside them stay synchronized with no custom controller |
| Merchant-owned versus app-owned metaobjects | **Verified** | App-owned definitions are deleted on uninstall ([docs](https://shopify.dev/docs/apps/build/metaobjects/manage-metaobject-definitions)); this design uses merchant-owned definitions |
| Translations | **Verified available**; image, URL and link translation **verified** (P-TR, 2026-11-10) | `file_reference`, `url`, `link` are translatable types ([types](https://shopify.dev/docs/apps/build/metafields/list-of-data-types)); choice fields are offered for translation, so they are never translated |
| Liquid limits | **Verified** | 50 iterations per loop; 250 per paginated page; 1,000 entries per metaobject type per render; 20 handle lookups ([limits](https://shopify.dev/docs/apps/build/metaobjects/metaobject-limits)); `product.collections` excludes collections not on the Online Store and isn't paginatable |

**Remaining true Grow limits.** No custom-app Functions (so no custom discount logic, cart transforms or checkout validation); one product discount per cart line; 25 active automatic discounts; native BXGY can't insert rewards; automatic discounts are invisible to product-page Liquid; no native scheduled price changes; checkout UI extensions in checkout steps are Plus-only. None of these block the selected design.

---

## 5. Architecture and responsibilities

```text
                 Staff (Shopify Admin)
                         │
      Gamma Promotions app (embedded, on the VPS)
      ┌──────────────────┴───────────────────┐
  Admin GraphQL API                      SQLite database
  (metaobjects, translations, files,     (sessions, working copies,
   collections, discounts, prices)        plans, journal, price
      │                                   snapshots, findings, audit)
  Shopify (system of record) ──────► Theme (Liquid; no app calls)
      │                                 campaign pages, product notices,
  Checkout enforces money               cart-line gift notices
      │
  Orders ──► staff gift procedure (Shopify Admin, optional Flow)

  WordPress rental pages: link destinations only
```

Who writes and reads each piece of data, and the app's components, are in the app repository's `.agents/plans/specs/architecture.md` (Overview). For the theme: campaign content, eligibility collections and their `promotion.promotions` back-links, `enforcement_verified_at`, translations and rental cards are Shopify data written by the app (or by staff in the emergency fallback). The theme reads them and never calls the app.

**Failure isolation (verified design property).** Published campaigns, notices, prices and discounts are Shopify data; the storefront and checkout keep working if the app, its database or the whole VPS is down. Only editing, scheduled price changes and drift detection pause, and they catch up on restart.

---

## 6. Data model and theme contract

Pinned for G18 on 2026-11-08 (`feature/scs-data-contract`) and implemented by the theme's G18 snippets. Since 2026-11-28 the definition specification lives in the app repository: `.agents/plans/specs/data-contract.md` and its machine-readable form, `app/contract/g18.ts`, give every key, type, bound, default, stored choice and enforcement rule of the four SCS definitions, the shared `brand` definition, the collection metafields and the app-owned metafields. This section keeps the rules the theme applies to them. **Provisional** marks behaviour that a Gamma-Dev proof (section 19) can still change; such a change is a coordinated theme and app release.

### Principles

- **Ownership.** All four definitions are merchant-owned (types without the `$app:` prefix) so content survives an app uninstall. The app's setup creates them at runtime or adopts compatible existing ones.
- **Shared Brand.** Sponsors are entries of the merchant-owned `brand` definition (Shared Brand, below), which the SCS shares with other store features and doesn't own. `promotion.sponsor` references one; neither the theme nor G22 keeps its own list of brands, names or colours.
- **Capabilities.** All four are translatable with `access.storefront: PUBLIC_READ`. `promotion`, `promotion_offer` and `rental_item` are publishable (new entries start as Draft). `promotion_group` isn't publishable: a group is embedded in its offer and is visible wherever a visible offer references it. Only `promotion` is renderable (meta title `title`, meta description `summary`) and has the Online Store capability.
- **Public read isn't privacy.** Fields of an Active public-read entry can be read through the Storefront API as well as Liquid, whatever the theme renders; a scheduled or paused page controls HTML only. Embargoed campaigns and offers stay Draft until release. No dealer-only data belongs in these definitions; the app keeps its operational state in its own database.
- **Eligibility always lives on groups.** Every offer that targets products has at least one group; the app hides the group level in the editor when there's only one.
- **Stored choices are fixed `snake_case` values,** never translated. The theme maps them to its own locale strings. A translated choice no longer matches, so the theme fails closed. Gamma-Dev showed that Shopify offers choice fields for translation like any text field, so the app never writes them and staff leave them untranslated in Translate & Adapt.
- **Translated copy never decides eligibility.** Labels (`requires_label`, `reward_label`) are display copy; booleans and references decide which conditions exist.
- **French** is entered as Shopify translations of the same fields, images, URLs and links included (P-TR passed on 2026-11-10).
- Field order follows the theme's reading order; app-only fields come last and are never rendered.
- Shopify can't make a field conditionally required, so every conditional rule is both an app validation before publication and a Liquid safeguard in the G18 snippets, which suppress the claim and report a diagnostic code.

### Definitions

The app repository's `.agents/plans/specs/data-contract.md` specifies `promotion`, `promotion_offer`, `promotion_group` and `rental_item`, the shared `brand` definition, the collection metafields `promotion.promotions` (max 5, the lookup's back-link) and `seo.hidden` (on app-built eligibility collections, which stay published to the Online Store), and the app-owned `$app:scs` metafields. Limits the theme depends on: 12 offers per campaign, 8 groups per offer, 12 group references across a campaign's offers (app-validated; the lookups suppress a campaign above it), 50 variants per group, 3 rewards and 24 rental items per group.

**Why reward product references are optional.** A referenced variant gives an image, a link, an automatically translated product title and an exact SKU for staff. But a gift can be a promotion-only item (Wood-Pro kit packs, harnesses) that isn't sold online, or a sold-out battery. The theme therefore always displays `reward_label`, adds the image and link only when the referenced product is published, and **never** makes the gift notice depend on the reward's purchasability or stock. Gift supply is expressed only through `gift_supply`.

### Shared Brand

Staff manage Brand entries in Shopify Admin → Content. The SCS shares the definition with other store features, and neither the theme nor the app creates, changes or deletes it. Its fields are in the app's data contract; the theme uses `name`, `badge_color` and `use_theme_brand_color` (Theme contract, below).

**Existing relationships (Gamma-Dev, 2026-11-09).** `battery_system.brand` (optional single Brand reference), `warranty_policy.brands` and `return_exchange_policy.brands` (optional Brand lists) were added to existing definitions and backfilled for four STIHL battery systems, six STIHL warranty policies and one STIHL return policy. The theme doesn't read these references yet; existing battery-system, warranty and return content is unchanged.

**Ownership boundary.** Shopify Admin owns every definition, Brand entry, colour, translation and reference, and their migration between stores. The theme owns only presentation: it reads a Brand through a reference and contains no Brand IDs, handles, names or colours. The app reads Brand entries as its only source of sponsors and never keeps a separate brand registry.

### Theme contract (stable interface)

The theme reads the contract's fields by key, and never `app_config`, `map_reviewed_at`, `catalogue_ref`, a Brand's `logo` or ownership metafields. Sponsor badges on the index cards, the campaign hero and collection callouts come from `snippets/gamma-brand-badge.liquid`, which reads the referenced Brand's `name`, `use_theme_brand_color` and `badge_color` (in that precedence: theme brand colour, then `badge_color`, then a neutral outline), sets black or white text by whichever contrasts more (at least 4.5:1 for any fill) and renders nothing for a missing, Draft or wrong-type reference. App-written fields mean the same whether written by the app or, in the emergency fallback, by staff. New optional fields can be added without theme changes; renaming or removing a field is a coordinated theme and app release. The app never edits theme files.

The G18 snippets apply the contract once for every surface. They output fixed codes, IDs, list positions and Unix seconds only (no translated text), take an optional `at` evaluation time in Unix seconds (as `gamma-store-hours-entry` does) and are not rendered on any customer-facing entry point until G19/G20 call them. Each snippet's LiquidDoc header is authoritative for its exact output and diagnostic codes.

| Snippet | Input | Output |
| --- | --- | --- |
| `gamma-promotion-state` | `promotion`, `at` | `state\|start\|end\|notes` |
| `gamma-promotion-offer` | `offer`, the campaign's state output, `at` | `state\|claim\|start\|end\|hide_at\|notes` |
| `gamma-promotion-lookup` | `product`, the selected `variant`, `at` | `status\|notes\|records` (16 colon-separated fields per record) |
| `gamma-promotion-group` | Private helper of the lookup | One group's scope result |

**Campaign state,** first match: `unavailable` (blank or wrong type: Draft, archived and deleted look the same) → `invalid` (an unreadable non-blank date, or end ≤ start) → `ended` (at ≥ end) → `paused` → `scheduled` (at < start) → `live`. Start inclusive, end exclusive, absolute instants (DST-safe); a blank boundary is unbounded, which is distinct from an unreadable one. The app owns retention and archival: an ended entry stays `ended` until the app sets it to Draft. G19 displays the end minus one second as the last valid day, omits offers on ended pages and keeps embargoed content out of scheduled pages.

**Offer state and claim.** The effective window is the intersection of the campaign's and the offer's windows; an explicit offer date outside the campaign is clamped and reported, and G22 validates containment. A non-live campaign makes the offer `inactive`; an unreadable or empty window makes it `invalid`. The claim class comes from the supported pair (section 7) and is `none` unless the offer is `live` and its conditional data is present:

| Class | Pairs | Extra gate | `hide_at` |
| --- | --- | --- | --- |
| `financial` | `promotional_price`/`kit_price` + `price_shown`; `percent_or_amount_off` + `automatic` or `discount_code` (code required) | `enforcement_verified_at` at or before the evaluation time and, when the effective window has a start, at or after it; a finite effective end | Effective end − 1,800 s (`CLAIM_MARGIN_SECONDS`, a contract constant since 2026-11-28, after P-D). Without a finite end the claim is held |
| `gift` | `free_gift` + `supplied_by_gamma` | Known `gift_availability` and `gift_supply`; a positive `gift_quantity_limit` when `limited`; per-group gift data (lookup, G19) | Effective end |
| `instructions` | `free_gift` + `manufacturer_fulfils` or `in_store`; `percent_or_amount_off` + `in_store`; `manufacturer_rebate` + `manufacturer_fulfils`; `rental_rate` + `in_store` or `contact_us` | — | Effective end |
| `information` | `information` + `no_action` | — | Effective end |

G22 clears `enforcement_verified_at` before changing any enforcement input (targets, value, dates, codes, prices) and writes it again only after a successful read-back. A manufacturer's redemption deadline (`claim_deadline`, `how_to`, `action`) is separate from the purchase window: it never extends eligibility.

**Post-sale redemption (adopted 2026-11-09).** After the purchase window ends, a campaign page may show only the redemption instructions (`how_to`) and a valid HTTPS claim link (`action`) for eligible past purchases, and only for a published `manufacturer_fulfils` offer whose purchase window (the campaign window intersected with the offer's) is readable, nonempty, finite and over, and whose `claim_deadline` is still in the future. The purchase window is validated independently of the live-offer gate. The view says "for eligible purchases made between {start} and {end}", or "made on or before {end}" when the window has no start, with dates only and {end} the last valid day; it shows no prices, product cards, gifts or purchase calls to action, disappears at the deadline (also on loaded pages) and leaves the ended page noindex. G22 archives a campaign after the later of normal retention and its last applicable claim deadline.

**Lookup.** `product.collections` (Online Store collections only) → each collection's `promotion.promotions` → each distinct live campaign once → its offers with a claim → every group whose `collection` contains the product. A group matches only through the back-link on its own collection; the lookup keeps which collection supplied each back-link. An offer is evaluated under every live campaign that references it, and within each campaign all of its relevant groups are checked before it's emitted: an invalid group (missing or contradictory scope or gift data), a second eligible group (even with the same reward) or a missing back-link suppresses the offer under that campaign only, so a failure under one campaign never hides a valid match under another. If an offer matches under several campaigns, only its first record in sort order is kept. Separate offers can all match. A product that is only in a companion collection doesn't match. Each record carries the qualifying and companion collection IDs, minimum and companion quantities and the staff flag as independent conditions, so several can apply at once; G20 counts a cart line that is in both sets toward the qualifying set only, and G22 rejects that overlap. Records are ordered by campaign priority (1 first; blank 50), earlier effective end (open-ended last), the offer's authored position in its campaign, then promotion ID and offer ID as a stable tie-break. G20 applies the product notice limit after resolution.

Records give positions from the same render plus the expected IDs, so callers can resolve entries without `metaobjects.TYPE[handle]` lookups (20 per render) or a second traversal, and must confirm each ID. Gamma-Dev (2026-11-09) showed that Draft and deleted entries are omitted from reference lists: `size` and `count` exclude them and later entries move up, with no blank placeholders. Positions are therefore positions among visible entries in the same render, which is what the lookup records and what a caller iterating the same list sees.

**Lookup budget.** The schema ceilings allow 50 collections × 5 back-links = 250 campaign references, × 12 = 3,000 offers and × 8 = 24,000 groups per product before deduplication, while Shopify loads at most 1,000 unique entries of each metaobject type per page render and, as P-B showed, silently returns an empty list for the one that crosses that limit. Each lookup counts the references in every list it loads, including the list that triggers suppression and an offer's groups again under each campaign that references it. Before loading a list it reserves that list's ceiling (5, 12 or 8) and stops if the reservation would pass the budget: 30 campaign references, 8 distinct campaigns, 50 offer references and 200 group references. A list stored above its ceiling, a budget reached, or 50 product collections (possibly truncated; warnings from 45) suppresses the whole result with a diagnostic. While the Shopify-enforced ceilings hold, one call therefore loads at most 30 `promotion`, 50 `promotion_offer` and 200 `promotion_group` references, plus the variant lists of relevant groups. Each offer reference yields at most one record, so the lookup's final sort never receives more than 50 records, within Shopify's 50-iteration `for` limit; a result above 50 is suppressed (`records_over_limit`), never truncated. **Provisional:** a list stored above its ceiling (only possible if a `list.max` validation is missing) is detected after its length is read; whether reading the length loads its entries, and when Shopify loads list entries at all, can't be verified locally. Gamma-Dev test: on a disposable definition without `list.max`, give one collection more references than the ceiling and render a scratch probe that only reads the list's length; then repeat with lists whose combined unique entries exceed 1,000 without iterating them. No Liquid error means reading the length doesn't load entries; an error means oversized lists count in full, and the setup must keep every `list.max` validation in place (G22 checks it). **G20** shares one lookup across the cart's lines (decided after P-B): it evaluates each campaign once per render, loads at most 8 campaigns, and makes no claim for a line linked to a campaign past that limit. A campaign has at most 12 group references across its offers, a rule that spans entries and so is app-validated, with the lookups suppressing a campaign above it. P-B showed that a list crossing the per-type limit comes back empty without a Liquid error, so a list whose size is positive but which iterates nothing suppresses the claims that depend on it. **G19**'s index must read campaign-level fields only (up to 250 per paginated page) and never resolve every campaign's offers and groups.

### Routes and links

- **Campaign pages** link to `promotion.system.url`, never to a hard-coded `promotions` path, so moving the URL handle at cutover needs no theme change. Gamma-Dev showed that `system.url` already carries `/en` on English routes, so no prefix fallback is used. A detail route whose entry is Draft, deleted or missing returns the parent page (the index) with status 200 and no entry content; Liquid can't change that status.
- **The index** is the Shopify page with handle `promotions`, assigned the `page.promotions` template (G19); links use that page's URL. `/pages/promotions` is the canonical index in each language; the Gamma-Dev proof handle `promotions-g18` is retired through the migration recorded under G18 in the development plan.
- **Rental links (G19).** Use `rental_item.url` only when it is HTTPS without credentials, query or fragment surprises and starts with the current language's configured rental site address (`gamma_rental_site_fr` or `gamma_rental_site_en`). When the French address extends the English one on the same host (`https://www.locationgamma.com/fr/`), an English route rejects URLs under the French address. `snippets/gamma-rental-url.liquid` already validates these addresses but outputs nothing when rental search (`gamma_rental_search`) is off; rental cards must not depend on that search toggle, so G19 applies the same address checks without it.
- Translated artwork, URLs and links follow P-TR (Principles).

---

## 7. Promotion types and how real offers are expressed

### Classes

| Class | Shopify enforcement | Customer sees | Verification |
| --- | --- | --- | --- |
| **F1 Promotional price / kit price** | Variant price and compare-at set by app jobs (or a price list if POC P-PL passes); kits as products or fixed bundles | Native was/now prices on cards and product pages | App read-back of prices after each job |
| **F2 Automatic discount** | Automatic percentage or fixed amount on collections, products or variants, native schedule | "Applied automatically at checkout" | App read-back + staff checkout-summary check |
| **F3 Discount code** | Code discount, one code per language, native schedule | "Use code … at checkout" | Same as F2 |
| **G Dealer gift** | None (fulfilled by Gamma after the order) | Gift notices on campaign, product and cart | Content, eligibility and operational validation |
| **M Manufacturer fulfils** | None | Claim instructions and deadline (rebates, manufacturer-shipped gifts) | Content validation |
| **R In store / contact** | None | In-store or contact instructions (rental, Fleet Week in store) | Content validation |
| **I Information** | None | Text only | Content validation |

Valid benefit/redemption pairs: Free gift → Supplied by Gamma, Manufacturer fulfils or In store; Promotional and kit price → Price shown; Percentage or amount off → Automatic, Discount code or In store; Rebate → Manufacturer fulfils; Rental → In store or Contact us; Information → No action. Financing has no approved pair yet: it is reserved and rejected until one is agreed. Section 6 lists the stored values and the claim class of each pair (F1–F3 are `financial`, G is `gift`, M and R are `instructions`, I is `information`). BXGY is not a class; it can be added later as F4 only for a separately approved financial requirement.

### Real offers

| Offer | Representation | Class |
| --- | --- | --- |
| S1(1) AK chainsaw set → 4 Ah battery **and** Wood-Pro kit | Group: collection = 3 sets; `reward_label` "4 Ah battery (AK 30 S) and Wood-Pro kit"; `rewards` both | G (multiple gifts, one entitlement) |
| S1(2) AK blower set → 4 Ah battery | Group: 2 sets; reward AK 30 S | G |
| S1(3–4) AP kit special prices | Price plan on kit products; terms "cannot be combined with the extra-battery offer" | F1 |
| S1(5) AP tool **+** AP battery → extra AP battery, model varies, exclusions | Group: collection = eligible AP tools (exclusions applied by the app-built collection); `requires_companion` true, `requires_collection` = AP batteries, `requires_label` "an AP battery"; `reward_label` "an additional AP battery (model depends on your purchase)", `reward_varies` true; no reward reference | G (companion condition; reward not fixed) |
| S1(6) Gas saw → Wood-Pro kit | Group: 6 saws; reward Wood-Pro kit | G |
| S1(7) Save on power tools | Price plan, 8 products. The source states no end date: a financial claim needs an approved finite window before it can appear (open-ended financial claims are held) | F1 |
| S6 Two AS sets on one receipt → GTA 26 | Group: AS sets, `min_quantity` 2; reward GTA 26 | G if Gamma supplies; M if STIHL redeems |
| S3 Holiday AS 2 battery by redemption form | Offer with `action` = form, deadline in `how_to` | M |
| S2/S4 shop.stihl.ca-only offers | Not advertised by Gamma | — |
| E1 PB-9510, snow thrower | Price plans | F1 |
| E1 tiered free battery | Three groups (2.5 / 5.0 / 8.0 Ah), each with its kits (variant narrowing where kits are variants of one product) and battery; the two ambiguous kits sit in a fourth group with `reward_label` "a 56V battery (5.0 or 8.0 Ah — we'll confirm the size)", `reward_varies` and the group's `staff_confirmed_terms`, until ECHO resolves them; no kit may sit in two groups of the offer | G |
| E1 harness with any ECHO brushcutter | Group: existing ECHO brushcutter collection; reward harness. No conflict with the battery tiers, because gifts aren't discounts | G |
| E4 One Day Sale / E5 Fleet Week | In store (R), or online as an automatic 15% discount on an app-built Shindaiwa collection with exclusions (F2) after MAP confirmation; Shindaiwa price plans are suspended that week because the rule is 15% off **MSRP**. The data fits either way; the online F2 form also needs the G21/G22 proof that the discount is computed from MSRP rather than a promotional price | R or F2 |
| Rebates, guarantees | M or I | M, I |
| Cleaning and sanding rental | Group headings with rental items; In store | R |

Because gifts no longer need to fit BXGY, every researched manufacturer gift offer can be presented online truthfully; only shop.stihl.ca-only offers are excluded.

---

## 8. Dealer-fulfilled gifts: qualification and presentation

### What the storefront can establish

| Condition | Liquid evaluation | Wording |
| --- | --- | --- |
| Product or variant in the qualifying set | Reliable (collection membership + variant list) | "Complimentary with this purchase" |
| Quantity of qualifying units (`min_quantity`) | Reliable in the cart (sum of line quantities in the set) | Qualified when met; otherwise conditional |
| Companion item (`requires_companion`, `requires_collection`) | Reliable in the cart when the companion collection is published to the Online Store; an unusable companion collection suppresses the claim | Qualified when present in sufficient quantity; otherwise conditional |
| Campaign and offer dates, paused, published | Reliable at render time; cached pages guarded (section 11) | — |
| Exclusions | Reliable when the app builds them into the qualifying collection | — |
| Reward fixed or variable | Known from data (`reward_varies`) | Variable rewards say the model is confirmed by Gamma |
| Customer type, registration, in-store-only, regional conditions | **Not verifiable** | "May qualify … subject to the offer conditions; we'll confirm" (group `staff_confirmed_terms`) |
| Gift stock | Not used | Always the backorder clause; `gift_supply` = Currently backordered makes it explicit |

**Entitlements in the cart.** For each group: `entitlements = floor(qualifying units ÷ min_quantity)`, limited by `floor(companion units ÷ requires_quantity)` when a companion set exists, then gifts = `entitlements × reward_quantity`, capped by `reward_limit`. A cart line never states that a gift is earned unless the whole cart satisfies the group's conditions. A line in both the qualifying and the companion set counts toward the qualifying set only (G22 rejects such overlaps at setup). `reward_limit` caps gifts per order; the offer's `gift_quantity_limit` is the advertised number of qualifying orders and isn't counted in the cart.

### Placement

- **Campaign page.** Within each gift offer: a "How you receive your gift" notice that names the gift once, with its image when a gift product is referenced; a facts list for the backorder statement, any limited quantity and staff-confirmed conditions; the qualifying equipment as cards in labelled groups; then manufacturer terms and exclusions as visible fine print. Never "added at checkout".
- **Product page** (block after the battery row, before the options): for the selected variant, "Complimentary with this purchase: {gift}" when the product alone qualifies; for quantity or companion conditions, the conditional wording; a link to the offer's conditions. It is a compact notice in the shared shell, with no sponsor badge, and stays quieter than the G08 availability notice. Re-renders through Horizon's native variant updates (G07).
- **Cart.** A compact notice inside each qualifying line's details, rendered immediately after the existing G08 availability line (`gamma-availability-line` in `snippets/cart-products.liquid`), as the notice shell's inline line with a gift icon. Because it is Liquid inside the native cart sections, it re-renders with every quantity change, removal, variant change, Quick Add and drawer or page update, and works without JavaScript. Multi-line conditions show the full notice under the first qualifying line of the group and "Counts toward the gift offer above" under the other participating lines, so nothing is duplicated.

### Customer wording (recommended; subject to legal review and the manufacturer's actual terms)

Pickup is enabled in the store (G08), so the wording says "your order may be delayed" rather than "shipment".

| Situation | English | Quebec French |
| --- | --- | --- |
| Cart line, qualified | Complimentary with this purchase: {gift} ×{n}. Gift supplied by Location Gamma. If the gift is backordered, your order may be delayed. We'll contact you with more information if that happens. | Offert avec cet achat : {gift} ×{n}. Cadeau fourni par Location Gamma. Si le cadeau est en rupture de stock, votre commande pourrait être retardée. Le cas échéant, nous communiquerons avec vous pour vous donner plus de détails. |
| Gift currently backordered (`gift_supply`) | Complimentary with this purchase: {gift}. This gift is currently backordered, so your order may be delayed. We'll contact you with more information. | Offert avec cet achat : {gift}. Ce cadeau est présentement en rupture de stock; votre commande pourrait donc être retardée. Nous communiquerons avec vous pour vous donner plus de détails. |
| Conditional, not yet met | Part of the {offer} promotion: buy this item with {companion} to receive {gift}. See the offer conditions. | Fait partie de la promotion {offer} : achetez cet article avec {companion} pour recevoir le cadeau suivant : {gift}. Voir les conditions de l'offre. |
| Quantity condition not yet met | Part of the {offer} promotion: buy {n} eligible items to receive {gift}. See the offer conditions. | Fait partie de la promotion {offer} : achetez {n} articles admissibles pour recevoir le cadeau suivant : {gift}. Voir les conditions de l'offre. |
| Staff-confirmed conditions | This purchase may qualify for a gift: {gift}, subject to the offer conditions. We'll confirm after you order. | Cet achat pourrait vous donner droit à un cadeau : {gift}, sous réserve des conditions de l'offre. Nous vous le confirmerons après votre commande. |
| Limited quantity | Limited to the first {quantity} qualifying orders. | Offre limitée aux {quantity} premières commandes admissibles. |
| Campaign panel "How you receive your gift" | No need to add the gift to your cart. Buy the qualifying equipment as usual and Location Gamma supplies the gift with your order. If the gift is backordered, your order may be delayed; we'll contact you if that happens. | Inutile d'ajouter le cadeau à votre panier. Achetez l'équipement admissible comme d'habitude : Location Gamma fournit le cadeau avec votre commande. Si le cadeau est en rupture de stock, votre commande pourrait être retardée; nous communiquerons alors avec vous. |

The "Offert avec cet achat : {gift}" and "Cadeau" constructions avoid gender agreement with the gift's name. The wording promises no date, no separate shipment and no immediate availability, and it never implies the gift appears at checkout.

### Consistency with G08 and G11

G11 already tells customers that a cart with delayed items ships together once everything arrives and that they can ask, in the order note, for in-stock items to be sent separately. The gift notice says only that the order "may be delayed" and that Gamma will contact the customer, which is consistent with that policy. The gift notice is line-specific and does not add a second cart-wide summary message. No JavaScript, cart state owner or line property is added; order notes, discounts, totals, Quick Add, drawer, page and accelerated checkout are untouched.

---

## 9. Staff gift workflow (outside the app)

The app has no order scopes, and cart notices, line properties and cart attributes can't prove entitlement; the order's actual line items, quantities and timestamp can. Staff therefore identify, record and fulfil gifts on orders with native Shopify tools: the app's read-only gift reference, the optional Flow `gift-review` tag (adopted if P-FLOW passes), order tags and timeline notes, order editing within its limits, and saved order views. The procedure was last written at `0c94b04` in the app repository (`docs/operations.md`) and hasn't been kept there since 2026-11-30 (Q86 in the [decisions log](../.agents/plans/decisions.md)). The storefront's part is the wording in section 8; G21 in the development plan holds the acceptance criteria.

---

## 10. Shopify-native financial promotions

The app configures, creates, verifies, schedules and reconciles the financial resources. Its rules are in the app repository's `.agents/plans/specs/domain-rules.md` (Financial classes, Price plans, MAP rules, Boundary touches) and `.agents/plans/specs/architecture.md` (Scheduler, Reconcile). The storefront relies on these:

- **Verification gate.** The app clears `enforcement_verified_at` before it changes any enforcement input (targets, value, dates, codes, prices) and writes it again only after a successful read-back at or after the offer's effective start, so the theme never shows a claim verified against old inputs.
- **Order.** The benefit exists before it's claimed, and the claim is hidden before the benefit is removed. Activation: enforcement, read-back, then the claim. Pause or early end: the claim is hidden, the app waits the claim margin, then removes enforcement and restores prices.
- **Boundary touches.** Time boundaries don't refresh cached pages, so the app writes a trivial change at each campaign and offer start, end and `hide_at`, and at each `claim_deadline`; P-D showed a metaobject write refreshes every cached page within about 30 seconds.
- **Drift.** A manual Admin change that breaks an offer's intent clears `enforcement_verified_at` when reconcile detects it (within about 10 minutes), so the claim disappears until staff restore the app's configuration or accept the change.

Per-order discount caps aren't used: basic discounts have no per-order cap in Admin API 2026-10 (codes keep a total-use limit and once per customer), so a manufacturer's per-order limit is stated in the offer's terms (2026-11-28). MAP compliance is a named reviewer's attestation recorded by the app; MAP prices aren't stored.

---

## 11. Lifecycle and cached pages

| State | Shopify | Public |
| --- | --- | --- |
| Draft | Draft (preview uses Active + `paused`, rendered in full only in design mode, because P-PRE failed; that design-mode rendering is still to be built in G19, the app plan's Q-A05) | Nothing |
| Scheduled | Active, before `starts_at`; an embargoed campaign stays Draft until its start, and offers stay Draft until their effective start | Unavailable notice; no embargoed content |
| Live | Active, within dates | Offers whose gates pass |
| Paused | `paused` or offer Draft | Unavailable notice / offer hidden. HTML only: an Active entry stays readable through the Storefront API |
| Ended | Past `ends_at` | Ended notice during retention, no offers; post-sale redemption instructions until each eligible offer's `claim_deadline` (section 6). The app archives after the later of retention (default 30 days) and the last applicable claim deadline; the theme shows `ended` until then |
| Invalid | Active with unreadable, equal or reversed dates | Treated as unavailable |
| Archived | Draft; app collections unpublished; discounts left expired | Nothing |

- **Dates:** inclusive start, exclusive end, absolute instants, authored in the store time zone (America/New_York); the displayed end is `ends_at` minus one second ("through November 20").
- **Claim margin:** financial claims hide 1,800 seconds before the offer's effective end (`CLAIM_MARGIN_SECONDS`, a contract constant since 2026-11-28, changed only by a coordinated release); a financial offer without a finite effective end is held; gift notices end at the effective end. The G18 offer snippet reports the instant as `hide_at`.
- **Cached pages:** time-limited elements carry `data-gamma-hide-at` with that instant; a small script hides them then. G19 and G20 each implement this for their own surfaces. Shopify's next render is authoritative.
- **App scheduling and recovery:** the app's scheduler, persisted plans, reconcile and Health are in the app repository's `.agents/plans/specs/architecture.md`. While the app is down, the storefront keeps rendering from Shopify data, and the app catches up when it returns.
- **Enumeration:** the index loops `metaobjects.promotion.values` within `paginate … by 250` and reads campaign-level fields only (section 6, Lookup budget); archival keeps published counts far lower; Health warns at 200.

---

## 12. Theme integration, lookup and performance

### Components (native Gamma theme code; the app never edits the theme)

- Templates `metaobject/promotion` and `page.promotions`; sections for hero and state, offers, and index.
- A product-page block for financial and gift notices; a collection callout block.
- A cart gift-notice snippet rendered from `snippets/cart-products.liquid` after the G08 line notice (a reported Gamma change inside an already-modified Horizon snippet).
- G18's contract snippets (`gamma-promotion-state`, `gamma-promotion-offer`, `gamma-promotion-lookup` and its private `gamma-promotion-group` helper; section 6), then G19/G20 snippets for redemption panels, gift wording, cards, rental cards and design-mode checks, and each surface's expiry guard.
- A small filter in Horizon's `main-collection-list` so hidden eligibility collections don't appear on `/collections`.

### Presentation (visual design language)

Campaign pages, product notices and cart notices follow the storefront's approved "Spec sheet" design language, which is defined project-wide in the development plan and piloted on the campaign pages (G19's visual refinement). For the SCS it means:

- **Sponsor badges** sit over the campaign artwork on index cards and in the hero, top-left and fully inside it (12 px inset on cards, 16 px in the hero, 12 px on phones), once per card or hero, with a 2 px Paper keyline and a soft shadow. They move to the text area only when there is no artwork. A Brand without a colour shows on an opaque Paper plate with Coal text over artwork and keeps its outline inline. Brand data and its colour rules don't change.
- **Offers** open with an overview that links to each offer (from two offers), then one section per offer: a label chip, the title, a summary and a facts list beside the redemption or gift notice. The hero's red "Voir les offres" / "See the offers" button appears from 750 px up; on phones it is hidden and the overview follows the hero directly.
- **Qualifying products** use the theme's standard product card on the collection grid. From 1200 px a label rail accompanies only groups of five or more cards; smaller groups, and every group below 1200 px, stack their heading, count, note and "see all" link above a grid identical to collection pages. A group reused by a later offer renders its cards again in full. Variant-limited cards look the same, show the eligible variant's image and price, link to that variant and have no Quick Add. No card shows a discount that Shopify's own price doesn't show; in-store and code offers say that displayed prices are current prices.
- **Rental equipment** uses the rental-search card (4:5 white image box, name, a link to the rental-catalogue page), without prices. Rental groups follow the same heading and rail rules and are separated by a hairline rule, without panels. A small shared snippet renders it; rental search keeps its own JavaScript and shares only class names and media rules.
- **Notices** (gift, redemption, claim, lifecycle, product page, cart line and collection callout) use one shell with an inline line variant (`snippets/gamma-notice.liquid`, with the tokens and type roles in `snippets/gamma-tokens.liquid`; the campaign offer panels use it since G19's Stage 1).
- **Terms** stay fully visible as fine print.

None of this changes the theme contract in section 6, the lookup, lifecycle, verification or claim rules. The stages and acceptance criteria are in the development plan (G19, G20), and the presentation choices were approved on 2026-11-09 (its Q15 and Q16).

### Lookup

`product.collections` (≤ 50) → each collection's `promotion.promotions` (≤ 5) → for each unique live promotion, compare its groups' collection IDs, then apply variant narrowing. The cost is independent of how many campaigns exist, and a per-call work budget keeps it bounded (section 6). Membership is Shopify's own and identical to the discount target. The only maintained link (collection → promotion) is written by the app when a campaign changes; a missing link fails closed (no claim).

A product or variant metafield projection was rejected: it would need to follow membership changes made anywhere in Admin, and a missed update would leave a claim on a product that no longer qualifies.

**Cart:** one lookup is shared across the lines of a cart render. A first pass gathers the distinct campaigns linked from every line's collections, in line order, and evaluates each campaign, offer and group once; a second pass matches each line against those results, records the group unit counts and renders notices. Bounds: 50 cart lines (flag beyond), 50 collections per product, 5 promotions per collection, 8 campaigns per render, 12 offers per campaign, 8 groups per offer and 12 group references per campaign, and 50 variants (section 6). A repeated per-line lookup was rejected after P-B: on a 10-line cart it added about 26%.

### Performance budget (targets measured in POC P-B with Theme Inspector, not assumed)

The product-page lookup adds at most 10% to the median server render time of the same page; the cart notices add at most 10% to the cart section render with 10 lines; campaign pages render at most 60 cards. P-B (2026-11-10) met the product target for a typical product; a cart at the 8-campaign, 12-group limit is expected to exceed 10% and needs its own limit, measured in G20. No storefront path calls the app or the VPS.

### Compatibility

G07 variant updates; G08 notice styling and order of messages; G09 block position; G10 artwork language rules; G11 cart rendering, notes and ship-together notice; G12 collections as eligibility sources; G14 rental URL validation. Store-specific content stays in Shopify, never in theme JSON.

---

## 13. Admin experience

The app's screens, journeys and content guidance are in the app repository's `.agents/plans/specs/admin-experience.md`. The guidance that shapes storefront content: artwork in 16:9 or 3:2 for each language, with a named top-left keep-clear zone for the sponsor badge; offer labels short enough for a chip and titles led by the benefit; a preview of the index card and hero in both languages; and publication blocked when a rental item lacks a valid rental-catalogue address in either language or the campaign's Brand isn't Active. A Brand's colour appears in the app only as a reference swatch. Preview uses Plan B (Active + `paused`, the full page rendered only in theme design mode); the theme's design-mode rendering is a G19 change still to be agreed and built (the app plan's Q-A05).

---

## 14. Rental and informational campaigns

Product-free campaigns are promotions with no groups or with rental groups. Weekend and holiday rates are *Rental discount or rate* offers with instructions; the business examples (weekend Saturday to Monday 9:00 AM as one day; holiday 1.5 or 2 days) need confirmation before publication. Nothing calculates rates.

The optional **catalogue picker** (WordPress search, English–French pairing by staff, image import; P-RENT) is planned in the app repository's `.agents/plans/catalogue-picker.md`. Rendering never calls WordPress. The rental boundary is one app module and one theme snippet.

Rental cards on campaign pages follow the rental-search card and never show rental prices or rates; campaigns state promotional terms, not quoted rates. Because the theme links only to addresses under the current language's rental site, every rental item needs an English and a French address, or its card is omitted in the language that lacks one.

---

## 15. Hosting

The app runs on the existing VPS (54.39.243.199, which serves the WordPress rental site through nginx) as one systemd service behind its own nginx server block, with SQLite in the service's state directory, hourly verified snapshots copied off the server, and a heartbeat to Shopify Flow that alerts staff when the app stops. The host requirements, installation, deploys, backups, monitoring, security and recovery are in the app repository's `.agents/plans/specs/operations.md` and `.agents/plans/specs/architecture.md`. Nothing on the storefront depends on the VPS.

---

## 16. Repositories and framework

- **App repository:** `gamma-campaign-manager` (named on 2026-11-27, in place of `gamma-promotions-app`), separate from the buildless theme repository: Shopify's React Router app template, `@shopify/shopify-app-react-router`, Polaris web components, App Bridge, Prisma 7 with SQLite and Vitest. `sales-campaign-manager` is reference material only.
- **Theme repository:** the existing workflow. The theme's Liquid interface is section 6 here; the definition specification is in the app repository.

---

## 17. End-to-end validation with real campaigns

- **STIHL Fall 2026.** Staff duplicate last fall's campaign; update dates (`ends_at` Nov 21 00:00), qualifying sets and saws, French copy and artwork. Offers (1), (2), (5) and (6) become gift offers (5 with a companion condition and a variable reward); (3), (4) and (7) become price plans. Publish creates eligibility collections with back-links and price jobs. Customers see gift notices on product pages and under qualifying cart lines; an AP tool alone shows the conditional wording until an AP battery is in the cart. After checkout, staff find the order in "Gifts to review", verify, tag and add the gift to the order.
- **ECHO Fall NSE 2026.** Three tier groups plus the ambiguous-kit group; a harness group on the existing brushcutter collection (a DSRM kit correctly shows both the battery and harness gifts); PB-9510 and snow thrower price plans.
- **Fleet Week.** In store by default; online only as an automatic 15% discount after MAP confirmation, with Shindaiwa price plans suspended that week.
- **Rental cleaning and sanding; weekend rate; informational campaign.** Content-only publication; no Shopify commerce resources.

---

## 18. Roadmap (high-level workstreams)

The theme branches that implement these workstreams and their order are in the [roadmap](../.agents/plans/roadmap.md): the SCS proofs ran as session S1, and the theme workstreams are T1–T6, with T16 for end-to-end validation. The app's branches, tasks and acceptance criteria are in the app repository's roadmap (`.agents/plans/roadmap.md`) and the plans beside it.

| Workstream | Scope | Depends on | Acceptance | Size | Launch |
| --- | --- | --- | --- | --- | --- |
| P Proofs of concept | The theme's proofs (section 19); the app's proofs and server checks are in its plan | Authorization | Recorded outcomes | M | Essential, first |
| Theme: data contract (G18) | Section 6 contract; lifecycle, offer-claim and lookup snippets with no customer-facing output | P-B, P-D, P-TR, P-PRE before the interface is frozen | Fixture desk check locally; Gamma-Dev proofs | S | Essential, first |
| Theme: campaign pages | State presentation, templates, hero, offers, groups, gift panels, redemption panels, rental cards, index, callout, collection-list filter, campaign-page expiry guard | G18; definitions on gamma-dev | Fixtures S1, E1, rental, informational in both languages | L | Essential |
| Theme: campaign visual refinement | Stage 0 fixtures on Gamma-Dev, then five stages following the approved design language: foundations and the six rendering defects; cards and grids; artwork and badges; offer anatomy and navigation; states and callout | Campaign pages; Stage 0 on Gamma-Dev (French rental addresses, collection back-links, a three-offer campaign with 16:9 artwork containing text, a button and a source link, an ended campaign with an open claim deadline, a scheduled and a paused campaign, a French title for the GTA 40 set) | Development plan G19 stage checks in both languages at 320, 390, 768 and 1440 px | M | Essential |
| Theme: product and cart notices | Product block and notice limit, cart-line gift notices and gift counting, aggregate lookup budget, native refresh, expiry guard (using G18's lookup) | G18; campaign pages and refinement stages 1 and 4 (notice shell, wording); P-B | Scenarios A–I, M | M | Essential |
| App | Foundation, hosting, editor, publishing, financial orchestration, reconcile and Health, gift operations and the optional catalogue picker | The app's plan | The app's plan, including the journeys and scenarios J and K | L | Essential (catalogue picker desirable) |
| Operations | Gift procedure, saved views, optional Flow, legal wording review, MAP reviewer, staff training, emergency manual procedure (where both procedures are kept is Q86) | — | Walkthrough on gamma-dev orders | S | Essential |

Extending the visual design language to the rest of the storefront (G25–G31 in the development plan) is outside these SCS workstreams.

**Removed from the earlier design:** the cart-rewards theme workstream (automatic insertion and removal, `_gamma_offer` line properties, reward-line rendering, buy-now suppression, checkout-button disabling), BXGY orchestration and conflict rules for gifts, Storefront cart probes, the free-item POCs, the `auto_add` field and all gift-related jobs. Bundles remain only as an optional kit-price structure.

**Emergency fallback.** If the app can't be ready for the soft launch, the theme and data model launch unchanged: staff create metaobjects, collections, back-links and discounts in Admin and set `enforcement_verified_at` after the checkout-summary check (the procedures were last written at `0c94b04` in the app repository (`docs/operations.md`) and haven't been kept there since 2026-11-30 (Q86), with the companion no-app proposal as background). Gift notices and the staff gift workflow are identical. This is a contingency, not the plan.

---

## 19. Verification and proofs of concept

### Scenarios (both documents)

| ID | Scenario | Pass condition |
| --- | --- | --- |
| A | STIHL qualifying set with dealer-supplied battery | Product, campaign and cart notices name the battery; nothing is added to the cart; staff identify and record the order |
| B | ECHO tiers | Each kit shows its tier's battery; ambiguous kits show "may qualify"; no kit shows two batteries |
| C | Multiple gifts from one purchase | One notice listing both gifts |
| D | Tool + battery; two AS sets | Conditional wording until the cart satisfies the condition; gift count follows the formula |
| E | Gift supply delayed | `gift_supply` wording; staff backorder steps |
| F | Qualifying plus ordinary products | Notice only under qualifying lines; G11 notices unchanged |
| G | Multiple offers | Each notice once, in order; financial combination note where relevant |
| H | Incomplete cart | Never "complimentary with this purchase" |
| I | Expiry, pause, variant change, quantity change | Notices appear and disappear correctly, with and without JavaScript |
| J | Automatic percentage and fixed discounts | Actual Shopify allocations in cart and checkout summary match the claim |
| K | Scheduled price change and rollback | Prices applied and restored; conflicting manual edit reported, not overwritten |
| L | App or VPS down | Storefront, notices, cart and checkout unaffected |
| M | English and French | All notices and pages correct at `/` and `/en`; long French labels wrap |
| N | Rental and product-free | Pages render with no products or discounts |

### Levels

- **Possible now (no authorization):** static review of the design and the theme's `npm run check:all`. The app's checks are in its plan.
- **Future, authorized:** `shopify theme dev` on gamma-dev-2318.myshopify.com (French `/`, English `/en`) for rendered pages, cart page and drawer, Quick Add, accelerated checkout handoff, no-JS, theme editor, variant updates, accessibility (axe, keyboard, screen readers, 320 px at 200% zoom) and performance; dev-store test checkouts for J and K. The app's Admin, order and VPS verification is in its plan.

### Proofs of concept that can change the design

| POC | Question | If it fails |
| --- | --- | --- |
| P-B Rendering | Lookup and cart notices within budget; block re-renders on variant change; nested `/pages/promotions` routes and whether `system.url` carries `/en`; whether blank and Draft list references keep their positions (G18 record positions); hidden (`seo.hidden`) Online Store collections still in `product.collections`; whether an unpublished companion collection still resolves; variant-list `count` on a populated list and on a list emptied by deleting its variants; whether reading a list's length loads its entries, with a control that iterates the same references; the 50/51 offer-reference budget boundary (section 6, Lookup budget); separately, whether 16-offer and 12-group ceilings stay within budget for a full campaign, an overlapping campaign and a 10-line cart | Tighten bounds and budgets; restructure placement; add the single locale-prefix fallback; resolve by traversal instead of positions; drop `seo.hidden`; keep the 12-offer and 8-group ceilings |
| P-D Caching | Delay before cached HTML reflects a boundary or a Draft/paused change | Sets the claim margin (provisional 1,800 s) and the app's wait after pausing; decides whether open-ended financial claims can appear |
| P-TR Translations | `file_reference`, `url`, `link` translations via API and Translate & Adapt; whether choice fields are offered for translation | Explicit French fields; the app never translates choices |
| P-PRE Preview | Theme editor previews Draft metaobjects; the public response (status and body) for a Draft entry's URL | Plan B preview (public-safe content only, since Active entries are publicly readable) |

These four ran on Gamma-Dev on 2026-11-10 (session S1), with the results recorded under G18 and G19 in the development plan: P-B and P-TR passed, P-D led to the boundary touches and the expiry guard, and P-PRE failed, so preview uses Plan B. The app's proofs (price lists, Flow, rental images, the server checklist and its own platform proofs) are in the app repository's `.agents/plans/specs/overview.md` (Proofs).

---

## 20. Migration and compatibility

| Item | Action |
| --- | --- |
| `sales_campaigns` / `promo_offers` (one expired, unverified entry each on Primary; Gamma-Dev held two campaigns and three offers on 2026-11-08, and neither definition existed there on 2026-11-09) | Not migrated. On Gamma-Dev the app's setup verifies and adopts the four SCS definitions created there in Admin on 2026-11-09; on Primary the cutover frees the `promotions` URL handle and setup creates them, after confirming the published theme. Old definitions are deleted once the new theme is live. The cutover steps are in the app repository's `.agents/plans/specs/operations.md` (Primary cutover) |
| Sponsor choices (`location_gamma` … `other_manufacturer`) | Replaced by the `brand` reference before any `promotion` entry exists, so nothing is migrated. Each sponsor needs an Active Brand entry on the store; `other_manufacturer` has no equivalent and becomes the actual manufacturer's Brand. The index section's per-sponsor colour settings and the theme's sponsor names were removed |
| `sales-campaign-manager` | Retired; confirm it isn't installed with write access on Primary; ideas only |
| `promotions` page | Reassigned to `page.promotions` |
| `promotions-g18` proof handle and page (Gamma-Dev) | Retired. The `promotion` definition's URL handle moves to `promotions` with Shopify's automatic redirects, the `promotions-g18` page is deleted and redirected to `/pages/promotions`, and links are re-checked in both languages (development plan, G18). The theme needs no change |
| Theme | New files plus reported Gamma changes in Horizon areas: the cart-line gift notice call in `cart-products.liquid` and the collection-list filter |
| Completed features | G07, G08, G09, G10, G11, G12, G14, G16 reused without changing their scope |

---

## 21. Risks, decisions and recommendation

### Ranked risks

| # | Risk | Treatment |
| --- | --- | --- |
| 1 | App not ready for February 2027 | The app's foundation and server checks first; emergency manual fallback on the same data |
| 2 | Staff miss or misjudge a gift-entitled order | Gift reference, saved views, optional Flow tag, published versions |
| 3 | Gift wording or limited-quantity claims breach Quebec rules | Guaranteed-gift default, stated quantities only, legal review |
| 4 | Manufacturer policy uncertainty (online eligibility, pre-approval, cart pricing) | Business confirmation before publishing |

The app's own risks (hosting, a price boundary during an outage, manual Admin edits, dependency and API horizons) are ranked in the app repository's `.agents/plans/specs/overview.md` (Risks).

**Can the system falsely advertise?** Financial claims appear only after Shopify read-back and disappear when reconciliation finds broken intent; residual windows are manual edits before the next reconcile (at most 10 minutes) and cache staleness within the claim margin. Gift notices state qualification only when the cart proves it; they promise a gift Gamma has committed to supply, with a truthful delay statement. Checkout shows the true total before payment.

### Decisions needed (with recommended defaults)

1. **Gift return terms:** if a qualifying item is returned, the gift must be returned unused or its value deducted (recommended; legal review).
2. **Limited-quantity gifts:** don't advertise unless a quantity can be stated (recommended).
3. **Online participation:** confirm with STIHL and ECHO that Gamma's online sales qualify for each program before publishing.
4. **MAP:** approve the rules, name a reviewer, ask about cart-only pricing and pre-approval of Gamma pages.
5. **App subdomain** and **who administers the VPS**: in the app's plan, with its server checklist.
6. **Defaults:** claim margin 30 minutes (a contract constant since 2026-11-28), retention 30 days, two notices per product page, no second approver (Q14, 2026-11-27).
7. **Flow:** adopt the optional `gift-review` workflow if P-FLOW passes (adopted on that condition, Q14, 2026-11-27).
8. **Wrong-claim policy:** honour the advertised benefit (recommended).

### Recommendation

Build the SCS as described: a self-hosted custom app administering Shopify-native content and financial promotions, a Liquid storefront independent of the app, dealer-fulfilled gifts presented as line-specific notices, and gift fulfilment handled by a native staff procedure. Start with the server checklist and the proofs of concept, because they're the only items that could change the hosting or data-model decisions.

---

**Sources** (beyond those linked above): [Shopify app deployment](https://shopify.dev/docs/apps/launch/deployment) · [shopifyApp session storage](https://shopify.dev/docs/api/shopify-app-react-router/v4/entrypoints/shopifyapp) · [Cart API and private properties](https://shopify.dev/docs/api/ajax/reference/cart) · [Section Rendering API](https://shopify.dev/docs/api/ajax/section-rendering) · [editing orders](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders) · [Flow conditions](https://help.shopify.com/en/manual/shopify-flow/reference/conditions) · [OPC out-of-stock guidance](https://www.opc.gouv.qc.ca/en/consumer/topic/price-discount/promotion/out-of-stock/) · [ECHO promotions](https://www.echo.ca/promotions) · internal: 2026 STIHL Dealer Support Manual, 2025 ECHO Policies and Procedures, 2026 Spring ECHO/Shindaiwa MAPP workbook (headers and notes only).
