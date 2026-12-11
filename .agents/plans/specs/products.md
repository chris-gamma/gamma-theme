# Phase 3 — Products and purchasing

Product information and typed specifications, availability, batteries, media, the cart, and collection layouts and filters.

## G07 — Product information and scoped updates

**Priority:** P1. **Status:** Implemented. **Dependencies:** G02, G03. **Rows:** none; built on `feature/product-information` before the branch table.

Customers see what a purchase includes, whether its specifications suit the job, how to use and maintain it and which policies apply, for the option they actually selected. Merchants maintain common information once on the product and supply variant differences only where a bare tool and a kit differ.

### Requirements

1. Eight independently configurable rows from G02's typed fields: included items, technical specifications, Gamma's advice, parts and accessories, manuals and documentation, FAQ, warranty, and returns and exchanges. Included items are the contents of the selected purchase, kept distinct from optional accessories; nothing implies compatibility or included equipment the approved content doesn't establish (Q08).
2. Usable selected-variant content first, then the product's; empty or cleared variant content inherits the product's. There is no hide override.
3. A row with no useful content leaves no heading or separator, while meaningful rich text, image- or file-only output and document links count as content and whitespace-only markup doesn't. Wrong-type, draft and deleted references are covered without errors.
4. The rows sit in a disclosure group below the product description. Merchants set order, headings, icons and initial state; the starting composition opens included items and technical specifications. Titles, icons and content keep their native colours open and closed; headings are escaped once in summaries and captions.
5. Dividers default to 12% Coal hairlines, with a divider colour setting still overriding them; row titles are 20 px Oswald (G27, decision of 2026-11-21, replacing the earlier Gamma Red default).
6. Specification table: a semantic table with a visually hidden caption matching its heading, no visible column headings, `th scope="row"` labels, fixed 40/60 columns, start/top alignment, both columns kept on phones, natural wrapping without clipping, fixed heights or horizontal scrolling, and inline padding reduced to the extra-small token below 400 px of table width. Labels are 14 px semibold sentence case on no shading and values regular body text, with 12% Coal rules, a rule above the first row and no outer frame or vertical gridlines (G27, 2026-11-21). Styles stay scoped to the component.
7. Specification entries keep their order, units and punctuation; each splits at the first colon and keeps the whole remainder (ratios, URLs); both cells are escaped; an entry without a usable pair spans both columns and a whitespace-only one is dropped. Lists render in batches within Liquid's per-loop limit so no entry is lost. An effectively empty variant list inherits the product's.
8. An option or combined-product change updates the rows without a reload, through `StandardEvents.productSelect`'s promise and response with a stable update target even when empty, and adds no request of its own. The rows agree with price and purchase controls, hide while the selection loads, and keep surviving disclosure state and focus; if focused content disappears, focus moves only within that interaction context.
9. Updates are matched by product, block and owning section or dialog: independent products and Quick Add never update one another, and A→B→A changes and aborted responses never show stale content. Pickers validate a response before applying it and update the URL only after success, keeping unrelated history state. Card swatches keep their native request path.
10. A failed selection restores the last confirmed variant, picker and information, announces the recovery and cancels Add to cart actions queued against the failed choice (a restored response carries `selectionRestored`); buying the restored variant takes a fresh action. Superseded requests and stale failures can't undo a newer selection; sold-out variants and rendered nonexistent combinations stay native states; without a restorable state, a full-page recovery link shows.

### Acceptance criteria

- [x] Required product and variant definitions and policy dependencies are compatible on both stores; no creation was necessary.
- [ ] All eight families show the correct variant or product content and translated headings.
- [ ] Empty rows disappear without losing useful content, values or document links.
- [ ] Native option and product updates can't display stale or another product's information.
- [ ] Disclosure and focus behaviour, no-JS initial content and editor add, reorder, remove and save work.
- [ ] The group, initial-open settings, specification table and rich-text rows render legibly below the description in both languages and at narrow widths.
- [ ] Price, picker, media, purchase controls and native Quick Add remain functional.
- [ ] Failed selection restores the last confirmed variant and cancels its queued Add actions; stale failures and superseded requests can't undo a newer selection.

### Verification

`feature/product-information` (based on `dc0bfe2`): Chromium and Firefox checks of the actual modules with simulated responses passed for both languages' layouts, disclosure state, races, isolation, dropdown and combined-product selection, failed-selection recovery, queued-cart cancellation and reconnection; both stores' definitions needed no writes. The heading and divider follow-up rendered real English and French Liquid in the development preview at 320–1440 px (colours, keyboard, reduced motion, table alignment, merchant overrides, no-JS output). Open: approved content and translations (French merchant information is still English), real catalog, media and purchase journeys, a product with a variant picker in the rendered preview, and theme-editor acceptance; WebKit couldn't launch and the follow-up's Firefox run was blocked by the browser tooling, and preview errors (privacy, Shop Pay, header section rendering, recommendations) limited whole-page acceptance.

Prototype: eight Liquid renderers embedded in `templates/product.json`'s `accordion-dynamic` rows below the description, included items and specifications open. The families, typed references and relevance rules are kept; text stripping, colon slicing and the missing variant refresh were redesigned.

## G08 — Availability and fulfillment information

**Priority:** P1. **Status:** Implemented; the pickup increment (T18) integrated into `dev` on 2026-11-23 (`6f2f7da`), ready-time estimates (T75) on 2026-12-11 (`10bcdf7`). **Dependencies:** G02, G03, G07; S5 and Q19 for the pickup increment; S14 for lead times on Primary. **Rows:** T7, T18, T25, T28, T75; the core built on `feature/availability` before the branch table.

Customers can tell an item they can order from one that's in stock: a purchasable item may be backordered or need special procurement. Approved explanations appear before purchase while Shopify stays authoritative for order eligibility and per-location pickup availability.

### Requirements

1. One shared resolver serves the product page (selected variant), cards and cart lines (each line's variant, counting all cart units of it). Precedence: unavailable → quantity-limited → tracked stock covering the required quantity → exact product tag `special order` → continue-selling backorder or partial backorder → untracked or service-managed (no claim). Only `inventory_management == 'shopify'` is stock evidence, so untracked inventory never implies a backorder and a tagged item with enough tracked stock shows no delay. A tag never makes an unavailable item purchasable or turns aggregate stock into a pickup-location promise. Cards resolve the product as a whole: `in_stock` needs complete variant data and every purchasable variant tracked with stock covering its minimum quantity; otherwise the delay rules of requirement 6 apply. Estimates refine `special_order` only, and the tokens keep their names (T75).
2. **Lead times (T75, Q74, M43).** A special-order variant shows its usual ready time, in business days and never as a date, when a lead time applies. The product's `custom.lead_time_min` and `custom.lead_time_max` (integers 1 to 60) win as a pair when usable: the minimum set and the maximum blank or at least the minimum. Otherwise the usable pair on the Active Brand entry whose handle is the vendor's handle (`lead_time_min`, `lead_time_max`) applies; otherwise there's no estimate. The Brand is found by looping over the first 50 entries, never by handle lookup, since Shopify allows 20 unique metaobject handles per render; more than 50 Brand entries needs this revisited. Wording: "Ready in 2 to 4 business days" / « Prêt en 2 à 4 jours ouvrables », one number when the maximum is blank or equals the minimum, with the singular for 1; on the product page with "Usual time before it ships or is ready for pickup." / « Délai habituel avant l’expédition ou le retrait. ». A tracked variant with stock covering the quantity shows "In stock" / « En stock », and on the product page "Usually ships in 1 business day." / « Habituellement expédié en 1 jour ouvrable. », the number from the theme setting `gamma_in_stock_days` (1 to 10, default 1); its pickup time stays Shopify's. Nothing an estimate shows mentions delivery. Otherwise wording follows Q02: shipping for backorders and special orders without a lead time depends on supplier availability with no lead time; native Shopify quantity messages suffice; no pickup promise; mixed-order wording is G11's. French backorders read « Sur commande » everywhere, with « Cet article n'est pas en stock, mais vous pouvez le commander. » as the notice's sentence; English stays "Backorder" (Q40, replacing Q02's « En rupture de stock »; the remaining strings follow Q44). Messages are brief and the English Canadian (decision of 2026-11-22).
3. The product notice sits after the option picker and before the purchase controls, in desktop and mobile Quick Add too: for a backorder, a partial backorder or a special order without a lead time, a softly highlighted notice in the shared notice shell (T7, 2 px shape) with a status-specific icon, the condition named in text. In-stock and estimated variants show an information line in its place, in the card status line's look: a Coal icon (Horizon's checkmark, or Gamma's clock for an estimate), the label in bold and its sentence, with no panel (Q74). Unavailable states add nothing and keep native indicators.
4. The notice clears while a selection loads and updates only from responses matching section, block, product and variant; mixed options never inherit one option's claim. Quick Add loads the notice scripts so a dialog follows variant changes (T25).
5. The notice, or the information line, keeps its space while the next variant loads, then eases to its new height over 200 ms ease-out (at once with reduced motion), so purchase controls move once (Q25, T28). Pointer clicks below the notice in that product are ignored from the start of the move until 150 ms after it ends, or for 300 ms with reduced motion; keyboard clicks always go through; a provider-framed checkout button isn't covered (Q27). A change of status is announced once in the existing live region.
6. Cards make a product-wide delay claim only from complete variant data (at most 250 variants) and show a neutral "Varies" label otherwise, beside native Sale and sold-out; a Badges theme setting turns them off. In the revamp the label leaves the image for a status line of icon and words under the price (F3, G25). The status line shows the checkmark and "In stock" under requirement 1's rule, and the clock and the short estimate ("2 to 4 days" / « 2 à 4 jours », its accessible text the full label) for a special order with a lead time; mixed in-stock and delayed variants stay "Varies" and untracked ones an empty line. The image badge, when on, shows the short estimate in place of "Special order" and nothing for in stock (T75).
7. Cart lines show line-specific text visibly tied to their line: an estimated line the clock and the estimate label, an in-stock line nothing; any whole-order notice is G11's.
8. Native per-location pickup is on in the product template and stays after the purchase buttons in its own Concrete panel (G27).
9. **Pickup increment (T18).** S5 showed that Liquid reports `available`, and `available_without_transfer`, for continue-selling stock at zero or below, so the native "Pickup available … Usually ready in …" line contradicted the notice. The pickup status comes from the same resolver call as the notice, for the selected variant at its minimum quantity (the product page doesn't re-resolve on quantity changes; the cart line does). Each location contributes only its native `pick_up_enabled`, `available` and `pick_up_time`; `inventory_quantity` never says which location holds stock.
10. Pickup states: `in_stock`, `quantity_limited`, `untracked` or `service_managed` with `available` → native; any token without `available` → native "Pickup currently not available"; `backorder` or `partial_backorder` with `available` → backorder icon and wording, no ready time; `special_order` with `available` and a lead time → Horizon's "Pickup available at" line, then "Usually ready in 2 to 4 business days" / « Habituellement prêt en 2 à 4 jours ouvrables » with the clock in place of the native ready time, the dialog rows showing the second line (T75); `special_order` with `available` and no lead time → special-order icon and wording, no ready time; `unavailable` → nothing, natively. No in-store stock claim for a backordered or special-order variant; Horizon's "Also sold in store" line stays.
11. The summary uses the first pickup-enabled location reporting `available`, as Horizon does; the dialog gives each pickup-enabled location its own row; a location with pickup off is omitted and a variant with no pickup location hides the component. With several locations, `in_stock` reflects total stock, so a location holding none can still show the native line (accepted; Gamma has one pickup location, Q19).
12. `icon-gamma-backorder.svg`, `icon-gamma-special-order.svg` or, for an estimate, `icon-gamma-clock.svg` in the notice's accent colour replaces the green check; the summary keeps its two lines, type sizes and "View store information" button; no panel is added.
13. Pickup wording (Q19; Chris reviews all wording, Q16), using G32's « retrait », under `gamma_availability.pickup` in both locale files with a no-break space before each French colon; Horizon's `content.pickup_*` keep their role. No pickup date or promise to contact the customer, and no lead time beyond requirement 2's estimate, whose pickup strings are `gamma_availability.estimate.pickup` and `pickup_range` and take Shopify's own French adverb « Habituellement ». The backorder French is Q40's; Q19 approved « En rupture de stock » as its lead-in.

    | Key | English | French |
    | --- | --- | --- |
    | `backorder_html` | Backordered: not yet ready for pickup at <b>{{ location }}</b> | Sur commande : pas encore prêt pour le retrait à <b>{{ location }}</b> |
    | `special_order_html` | Special order: not yet ready for pickup at <b>{{ location }}</b> | En commande spéciale : pas encore prêt pour le retrait à <b>{{ location }}</b> |
    | `timing` | Pickup timing depends on supplier availability. | Le moment du retrait dépend de la disponibilité chez le fournisseur. |
    | `backorder_row` | Backordered: pickup timing depends on supplier availability | Sur commande : retrait selon la disponibilité chez le fournisseur |
    | `special_order_row` | Special order: pickup timing depends on supplier availability | En commande spéciale : retrait selon la disponibilité chez le fournisseur |

14. `blocks/buy-buttons.liquid` carries Gamma edits: the notice before the purchase controls, and one `gamma-` pickup snippet rendered from the `local-pickup` summary and dialog row. They keep `local-pickup`'s `data-variant-id`, `data-section-id`, `data-block-id` (Horizon 4.5.0) and `ref` and the sibling `theme-drawer.pickup-drawer`, so `assets/local-pickup.js` is unchanged and the wording is server-rendered per selection, including its in-store state when `show_physical_stores` is on.
15. Native behaviour reported, not changed: the previous variant's pickup line stays until the response arrives while the notice clears at once, and a failed request hides the component.
16. Edge cases to cover: zero, negative and positive stock under both inventory policies; a minimum quantity above the stock; and long location names in French at 320 px and at 200% zoom.

### Acceptance criteria

- [ ] The approved status table is satisfied on the product page, cards and actual cart lines.
- [ ] Mixed or incomplete variant data never produces an unsupported product-wide claim.
- [ ] Product, card and cart updates clear obsolete messages and stay isolated by owner.
- [ ] Multiple pickup locations and native quantity and purchase validation remain correct.
- [ ] Approved wording is accessible in both languages and adds no invented stock or delivery promise.
- [ ] Notices appear at the purchase decision point, card labels stay compact and each cart message is visibly tied to its line.
- [ ] Cards show availability as a status line of icon and words matching the product page's status for the same variant, in both languages.
- [x] Pickup: S5's record shows `available`, `pick_up_enabled` and `pick_up_time` for each fixture, and the state table was confirmed against it before implementation.
- [ ] Pickup: for each state, the summary and every dialog row show the specified icon and wording in English and French; a backordered or special-order variant shows no green check or ready time; other states render natively.
- [ ] Pickup: after a variant change on the page, in desktop and mobile Quick Add and across a combined listing, the summary, dialog and notice describe the same variant once settled; rapid changes leave no earlier wording; a failed request hides the component.
- [ ] Pickup: two locations with different availability show their own row states (not applicable while Gamma has one pickup location; Q19), a location with pickup off is absent, and nothing renders with the block's pickup setting off.
- [ ] Pickup: status is identifiable without colour, icons are hidden from assistive technology with the status in text, the dialog keeps its focus behaviour, and lines reflow without clipping at 320, 390, 768 and 1440 px and 200% zoom.
- [ ] Pickup: the wording is Q19's approved version; `npm run check:all` reports no new findings and the English and French keys match.

### Verification

`feature/availability` (based on `2f8844b`): isolated Chromium and Firefox checks with simulated responses passed for updates, races, aborts, restoration, failures, mismatches, isolation and owner moves. Open: rendered Liquid with fixtures and pickup locations, responsive and screen-reader checks, the theme editor and card-grid performance. The approved Q02 wording was pending then and has since been settled (Q02, Q40).

T18, merge `6f2f7da` (2026-11-23): rendered on Gamma-Dev in both languages at 320–1440 px and 200% zoom, with variant changes, rapid changes and the dialog's focus and Escape on the product page. Open: Quick Add and combined listings, a service-managed variant, a second pickup location (not applicable, Q19), and whether checkout offers pickup for a backordered variant, checked in G24's checkout journey with the S5 fixtures `s5-proof-pickup` and `s5-proof-special` on Gamma-Dev.

T25 (`d888647`) and T28 (`0a5ccff`), 2026-11-22: Quick Add notices and the eased notice with Q27's tap guard, checked with real input on `t9-fixture-two-available` at 1440 and 390 px.

`feature/availability-estimates` (T75), integrated as `10bcdf7`, whose tree is the branch's final `808af5d` (`npm run check:all` passed there: no Theme Check errors, 52 known Horizon warnings, 59 tests). Passed on Gamma-Dev in both languages: every lead-time case of requirement 2 on the product page, cards and cart lines, in-stock and estimate lines with real input at 390 and 1440 px and in desktop and mobile Quick Add (easing, reduced motion, tap guard, one announcement), the estimate's pickup summary and dialog by keyboard, the accessibility tree, forced colours and 320 px to 200% zoom, no Liquid error on a search listing all 22 vendors, and Liquid medians within 10% of `a263015` (largest the French STIHL collection, +7.8%); an independent review and acceptance pass found no defects. Not shown: a variant-limited campaign card (none on Gamma-Dev) and the new setting in the theme editor. Fixtures kept on Gamma-Dev: the `t75-fixture-*` products, and lead times on STIHL (2–4), ECHO (3–7), OX Tools (5–8) and `g19-proof-draft`. Primary's fields and values are S14. Plan: [availability-estimates.done.md](../availability-estimates.done.md).

Prototype: `snippets/inventory-status.liquid` fed a pale highlighted notice between picker and purchase controls, card badges and cart output, and `buy-buttons.liquid` swapped pickup icons and text by aggregate stock and the tag. The placement, icons and absence of a ready time are kept; the truth table, which labelled untracked items backordered and ignored policy and quantity rules, and the wording, which promised pickup and a follow-up, were redesigned.

## G09 — Battery systems and recommendations

**Priority:** P1. **Status:** Implemented. **Dependencies:** G02, G03, G07. **Rows:** none; built on `feature/battery-systems` before the branch table.

Customers recognize the battery platform a tool belongs to and can follow it to the range and to relevant accessories, which matters when buying around a battery they already own. The system identity stays distinct from what's included in the purchase and implies no compatibility beyond the merchant's approved relationships.

### Requirements

1. The `product-battery-system` block renders only an active `battery_system` metaobject from the product's typed `custom.battery_system` reference, using `name`, `icon_fr`, `icon_en`, `system_type` and `collection`. Missing, draft or wrong-type objects render nothing.
2. It sits in the product header group below the price and before the option picker and purchase controls; merchants can move it within the product composition.
3. The icon is the language family's, with the other language's as fallback, beside the type text. The two approved `system_type` choices map to English and French theme strings ("Interchangeable battery", "Integrated battery"); other values display as returned. Products aren't implied to use a removable battery when the data says otherwise. Wording is subject to Q08.
4. Without a usable image, the system name shows beside the type. Artwork keeps its aspect ratio under an icon-height setting (16–64 px, default 30), wide logos are clamped to the column, and long labels wrap beside the icon without overlap.
5. Icon and text together link to the referenced collection only when it's published and nonempty, with visually hidden "View the range" link text; otherwise the row is informative and unlinked.
6. No JavaScript: a combined-product change updates the row through the native `<main>` morph, a variant change leaves it alone, and native Quick Add doesn't show it.
7. A native complementary-products section ("Optional accessories") precedes the related-products section after the main information, both separately headed; Horizon hides an empty or failed complementary result. The related section's catalog fallback is unchanged upstream behaviour.
8. The directional product-to-kit link from `custom.item_set_link` is an unimplemented optional extension: it would need its own approved scope, self-reference and unavailable-destination handling, and would imply no reciprocity, bundle or shared stock (a sold-out destination isn't automatically invalid).
9. Edge cases to cover: missing alt text.

### Acceptance criteria

- [ ] Battery content, icons and native collection destinations are correct in both languages.
- [ ] Missing content has appropriate text, unlinked or empty behaviour.
- [ ] Native complementary and related recommendations work without misleading empty headings.
- [ ] Product ownership, Quick Add isolation, accessible links and responsive presentation pass.
- [ ] The battery icon shows beside its translated type below the price; configured height, proportional scaling, text fallback and narrow-screen wrapping work without displacing purchase controls.
- [ ] Any optional set link has separate approved scope and implies no inventory relationship.

### Verification

`feature/battery-systems` (based on `4b0856e`): English and French keys matched, and a static Chromium layout harness confirmed wrapping, wide-logo clamping and no overflow at 288, 343, 768 and 1440 px content widths. Open: store definitions and content, French headings and metaobject translations, Search & Discovery's complementary setup, rendered Liquid, combined listings, Quick Add, the theme editor and screen readers; wording waits on Q08.

Prototype: `blocks/product-system-badges.liquid` showed the localized icon beside `system_type` under a collection link, 30 px high, placed after the price, with recommendations after the main information. The placement, icon height and link are kept; the image and text fallback and responsive constraints were redesigned, and `item_set_link` had no consumer.

## G10 — Localized media and product video

**Priority:** P1. **Status:** Implemented. **Dependencies:** G03; G02 for approved catalog media. **Rows:** T72; built on `feature/localized-media` before the branch table.

Customers see illustrations whose embedded text is in their language, alongside shared neutral photography, and product videos they can control and see whole. Text inside an image doesn't change with the theme's language, so artwork needs its own selection rule.

### Requirements

1. Each media item is classified by its preview filename: query and fragment removed, decoded, lowercased, one extension removed. Only a terminal `-en`/`_en`/`-fr`/`_fr` marker of the other language family excludes it; incidental SKU text isn't a marker, regional language codes normalize to `en`/`fr`, and other languages are unfiltered.
2. A product with no neutral or matching-language media shows all its media (decision of 2026-11-05). A translated caption or alt text doesn't make opposite-language artwork eligible.
3. One eligibility decision, made before anything else, drives featured media, ratios, slide counts, thumbnails, zoom and model selection, cards and swatches, transitions, predictive-search cards, sticky and fly-to-cart images and cart thumbnails, in native media order. An excluded variant image follows the native no-image path. The picker drops variant-image swatches marked for the other language.
4. The Horizon files that render `snippets/gamma-media-exclusions.liquid` (galleries, cards, swatches and the cart) and the video edits in `assets/slideshow.js` and `snippets/video.liquid` are checked at each Horizon update.
5. Product videos use native controls, including pause and seeking, with the player API kept for pausing; gallery videos and posters are contained so the whole demonstration stays visible; video slides don't open zoom on click and carousel dragging ignores the video controls. Embeds use `youtube-nocookie.com` and Vimeo `dnt=1` for both URL-based and external product video; a privacy-enhanced host isn't proof of consent behaviour.
6. The native gallery layout, desktop grid or slideshow choice, image sizing and editor controls stay merchant-configurable; cards keep native image areas, hover and swatches.
7. Not handled: regional filename aliases (a future decision) and Shopify's duplicate-name UUID suffix aren't recognized; product videos still start muted after the click; the quick-order list, hotspots, the `_image` product fallback, collection thumbnails built from product images, the featured-product section's ratio and Open Graph and structured-data images aren't filtered.
8. Suspected upstream issues, reported and not changed: the gallery never passes `first_3d_model`/`selected_product` to `product-media`, so XR model data isn't emitted; single-media and dots thresholds ignore hidden variant media; URL-based video iframes can't be paused programmatically.
9. Edge cases to cover: hidden variant images, missing preview filenames, and video looping, model payloads, mobile taps, keyboard and zoom.

### Acceptance criteria

- [ ] Every media surface uses the same approved eligibility and fallback rules.
- [ ] Featured media, controls, counts, thumbnails and zoom and model targets agree after selection changes.
- [ ] Full product-video controls, contain/crop behaviour and applicable provider settings work.
- [ ] Single, empty and high-count cases, both languages, no-JS initial output and editor settings pass.
- [ ] Native card transitions, playback, image loading and XR capabilities remain functional.

### Verification

`feature/localized-media` (based on `a64d0fb`): scratch Chromium and Firefox checks with the actual slideshow and deferred-media modules confirmed the drag exemption, containment and pausing. `fix/youtube-video-tag` (T72), integrated as `4800ced`, whose tree is the branch's final `1e49047` (`npm run check:all` passed there: no Theme Check errors, 52 known Horizon warnings, 59 tests): external YouTube product video had rendered only a Liquid error since the host change, because the swapped URL was a plain string that `external_video_tag` refuses; Shopify now builds the tag and the host is swapped in its markup. Passed on Gamma-Dev's YouTube fixture (`t38-fixture-variant-specs`) in both languages at 390 and 1440 px: no Liquid error, one `youtube-nocookie.com` player with Shopify's parameters after a real poster click, the rest of the page unchanged, and the player paused when the 3D model starts. Gallery media isn't paused on a slide change, by design. Not covered: Vimeo and uploaded product video (none on Gamma-Dev; their code is unchanged) and pausing on the zoom dialog's close. Open: high-count lists, real catalog filenames, provider behaviour, mobile seeking, the theme editor and performance.

Prototype: `card-gallery.liquid` and `product-media-gallery-content.liquid` filtered preview filenames separately, `product-media.liquid` enabled controls, `custom.css` contained video and `video.liquid` changed the YouTube host for URL-based video only. The intent is kept; inconsistent underscore handling, featured insertion and pre-filter counts were redesigned across the whole media pipeline.

## G11 — Cart experience

**Priority:** P1. **Status:** Implemented. **Dependencies:** G04, G06, G08. **Rows:** T75; built on `feature/cart` before the branch table.

Customers review the actual items, quantities, costs and fulfillment expectations before checkout, and can leave instructions for staff in the order note. Line-specific availability makes delays clear in mixed orders, without the notes or notices changing the store's fulfillment rules or promising that a request will be accepted.

### Requirements

1. The native cart drawer is the default, with the cart page still reachable from the drawer and `/cart`; desktop and mobile Quick Add are on (decision of 2026-11-05). The order note shows open by default, Shop Pay payment options (installments) are hidden in the cart, and accelerated checkout buttons stay where eligible.
2. Each line shows G08's availability text and Shopify's native `line_item.error_message` beside its details, visibly tied to that line.
3. Above the checkout actions, a cart with any line resolving to backorder, partial backorder or special order, with or without an estimate, shows a delay notice: shipping time for items we order from our suppliers depends on their availability. When another line resolves to tracked stock covering its variant's cart units, a ship-together notice replaces it: the order ships together once everything has arrived, and customers who want in-stock items sent separately can say so in the order note, at additional shipping charge (« frais de livraison supplémentaires », Q18); without notes enabled it asks them to contact the store. Untracked and service-managed lines count as neither. A theme setting turns the notice off (Q02; decision of 2026-11-05, without the prototype's pickup claim).
4. The notices are brief, in Canadian English, keeping Q02's substance (decision of 2026-11-22), name "items we order from our suppliers" / « articles que nous commandons chez nos fournisseurs » (Q74, T75), and keep « expédier » and « délai d'expédition » in French (Q18).
5. Everything is Liquid inside the native cart sections, so native re-rendering, queueing, note persistence, live-region announcements, back/forward restoration, error recovery and checkout handoff stay Horizon's; there's no second cart state and no client-calculated total. Discounts, selling plans, quantity rules and line identity stay native, and amounts follow G06.
6. Add to cart, Quick Add and discount requests send the current page as `sections_url`, so re-rendered cart sections stay in the shopper's language rather than the default French.
7. Layout is the native item list and summary, keeping item prices, adjustments, subtotal and checkout controls distinct; phones stack natively with note, errors and actions readable. In the revamp the drawer keeps the total and Payer pinned while lines, note, discount field and the ship-together or delay notice scroll above them (G28).
8. Suspected upstream issues, reported and not changed: a failed note save is silent, a line removal that fails on the network leaves the row hidden, and a quantity change that fails on the network shows no visible error.
9. No cart update duplicates an announcement or loses the note.
10. Edge cases to cover: rapid quantity changes and disabled accelerated checkout; the drawer and Quick Add are checked even when the configured main journey uses the cart page.

### Acceptance criteria

- [ ] Approved cart, note, installment, accelerated-button and mobile Quick Add settings work.
- [ ] Correct line-specific fulfillment messages update with native cart changes.
- [ ] Discounts, quantities, notes, totals and line identity stay authoritative and consistent.
- [ ] Empty, error and back-navigation, keyboard and screen-reader cases pass in both languages.
- [ ] Native drawer, Quick Add and accelerated-checkout eligibility remain compatible.
- [ ] In the drawer the ship-together or delay notice, the note and the discount field scroll with the lines while the total and Payer stay visible.

### Verification

`feature/cart` (based on `7c8a706`), in the development preview in Chromium, English and French, at 1440 and 375 px with real backorder, special-order and in-stock products: notices on the product page, cards, drawer and cart page; the delay and ship-together notices and the switch on removal; the note keeping typed text through adds, quantity changes, removal and Back and reaching the checkout post; native cart-count announcements; language kept after Quick Add and discount requests; the invalid-discount error; drawer accelerated checkout; mobile Quick Add; no horizontal scrolling. Open: checkout itself, `error_message` population, real discounts, selling plans, quantity rules, network failures, screen readers, other browsers, editor settings and the sticky desktop summary. The preview proxy intermittently redirected requests to the password page.

`feature/availability-estimates` (T75), integrated as `10bcdf7` (tree of `808af5d`, `npm run check:all` passed): the reworded delay and ship-together notices, with and without the order note, and none with the setting off or only in-stock lines, in the drawer and on `/cart` in both languages on Gamma-Dev.

Prototype: `config/settings_data.json` chose the cart page, open notes, hidden installments, accelerated buttons and no mobile Quick Add, and cart snippets added a ship-together notice. The open note and accelerated buttons are kept; the drawer, Quick Add and the notice wording were decided again, and native announcements replace the `header-actions.js` backport.

## G12 — Collection layouts and filters

**Priority:** P1. **Status:** Implemented. **Dependencies:** G03, G04, G06, G08, G09, G10. **Rows:** none; built on `feature/collections` before the branch table.

Customers narrow a collection with choices that can change the result. A collection already limited to one brand, product type or power source doesn't ask them to choose it again, while keeping the filters, descriptions and product controls that still matter.

### Requirements

1. Six collection contexts: the default `collection.json` and `collection.brand-collection`, `type-collection`, `power-source-collection`, `brand-type-collection` and `brand-pwrsrc-collection`, which copy it and differ only in their Filters block settings. The names and parameters match Primary's published templates, so existing assignments keep working (decision of 2026-11-05).
2. Three Filters block settings (hide brand/vendor, product type, power source) remove `filter.p.vendor`, `filter.p.product_type` and `filter.v.t.shopify.power-source` by `param_name`, so translated labels and markup don't matter; brand views hide vendor, type views product type, power-source views power source, and combined views the pair. `filter.p.m.custom.battery_system` and other filters stay.
3. A fixed filter is removed only while it has no active value: a URL-applied value stays visible, removable and preserved by later submissions, so nothing is stranded. One filter list feeds the counts, the horizontal bar, the overflow and mobile drawer and the removal pills, so they stay consistent; removed controls close up their space.
4. Back and Forward re-render the facets section when filter or sort state differs from what's rendered (`assets/gamma-facets-history.js`; page-only changes are left alone), because Horizon 4.4.0 pushes history entries but only restores scroll. The workaround is removed when Horizon fixes it (decision of 2026-11-05).
5. Native headings, descriptions, cards, sorting, density, pagination and infinite scroll, facet counts and responses stay as they are; G06 amounts, G08 badges, G10 media, swatches and Quick Add render inside the same section request for filtering, sorting and later pages.
6. In the revamp, grid columns are at least 280 px wide (four at 1440 px) with 20 px gaps, 12 px on phones, and filter and sort are labelled 52 px controls (G26); the templates, filters and counts keep this behaviour.

### Acceptance criteria

- [ ] All six collection contexts expose the intended controls and approved content.
- [ ] Direct filtered URLs, removal, sorting and later-page navigation remain usable.
- [ ] Desktop and drawer behaviour, counts and state stay consistent after asynchronous updates.
- [ ] Native product cards, language URLs, keyboard and responsive behaviour pass.

### Verification

`feature/collections` (based on `8eac4da`): an unpublished Gamma-Dev theme accepted the settings and templates, and the development preview rendered all six templates through `?view=` in both languages. Gamma-Dev exposes only availability and price filters, so the omission rule was exercised by temporarily pointing a setting at `filter.v.availability` (reverted): inactive omission, URL-applied visibility, pills, counts, Clear all, sorting, unchecking and Back/Forward passed at 1440 and 375 px, as did infinite scroll across three pages, filtering after scrolling, price bounds in both languages, empty and zero-result states, the search page, 320–1440 px reflow and keyboard focus for panels and the drawer; specialized and default templates responded comparably. Under `?view=`, Horizon drops the parameter after the first filter change; assigned templates are unaffected. A read-only Primary check found no collection assigned to an alternate template yet, and product-type values that differ between English and French. Open: real vendor, product-type and power-source filters on a store that enables them, editor persistence and collection assignment, screen readers, swatch and hover-image cards (no Gamma-Dev fixtures), other browsers and French collection content.

Prototype: `templates/collection.json` and five specialized templates hid vendor, product-type or power-source facets with `custom_css`. The template names, assignments and filter differences are kept; hiding moved to settings keyed on filter parameters.

## G39 — Typed specifications and filters

**Priority:** P1. **Status:** Built on `feature/spec-filters` (T56) and integrated into `dev` on 2026-12-07 by the merge `a0af485`. **Dependencies:** G02, G07, G09, G12. **Rows:** T56, T71, S11; plan [spec-filters.done.md](../spec-filters.done.md).

Customers narrow a collection or search by the facts that decide a purchase: gas or battery, the battery system, engine size, tool only or set, on sale, and the fit of chains and bars. Those facts are stored once as typed fields, so the same values drive the filters, the specification table and the key specifications in both languages.

### Requirements

1. Facts customers filter on are typed product or variant fields; every other specification stays a text entry in `custom.technical_specifications`, and a typed fact is never repeated there. A fact that can differ between a product's options is a variant field, read before the product's.
2. Filters are Shopify's storefront filters, set up in Search & Discovery and rendered by Horizon's filter block (25 per store at most). Shopify has no metafield range filter and shows decimals with a full stop, so ranges and language-dependent values are metaobject references with translated labels, and no decimal is a filter (Q54).
3. The initial filters: availability, price, power source (`shopify.power-source`), brand, product type, battery system, configuration (tool only or set, variant), on sale (variant, Q56), engine size (range), bar length, chain pitch, chain gauge and drive links. Power isn't a filter (Q55).
4. The specification table shows the typed facts first, with theme labels and values formatted for the language (« 50,2 cm³ » / "50.2 cc"), then the text entries as G07 sets; T38's key specifications read the typed facts first.
5. **Population guide.** By product type, fill only the facts that apply, and leave the rest empty:
   - every product: power source (category metafield) and brand; battery equipment also its battery system;
   - battery tools sold with and without battery and charger: configuration on each variant (a separate set product gets "Set");
   - gas equipment: engine displacement (exact cm³) and its engine size range;
   - chainsaws and pole saws: bar length on each variant, and the chain's pitch, gauge and drive links;
   - guide bars and saw chains: bar length, pitch, gauge and drive links on each variant;
   - then remove the text entries those fields now hold. On sale is set by the campaign app, not by hand (Q56).

### Acceptance criteria

- [ ] The definitions, entries, translations and filters exist on Gamma-Dev (T56) and Primary (S11).
- [ ] Every filter works on collections and search in French and English, alone and combined, and a configuration filter finds both separate set products and set variants.
- [ ] The table and key specifications show typed facts in both languages without repeating a text entry.

### Verification

`feature/spec-filters` (T56), merged by `a0af485`, rendered on `de1cfb6` in French and English at 320, 390, 768 and 1440 px: the collection filters in R8's order with French labels and values, configuration filtering to set products and set variants, combined filters, clearing and history, the specialized templates' hidden filters, and typed rows first in the specification table (« 50,2 cm³ », « 4 po ») following the variant with the product's as fallback. Open: search shows no engine size, pitch or gauge filter on Gamma-Dev (its search filter index). [spec-filters.done.md](../spec-filters.done.md). Gamma-Dev on 2026-12-05: `custom.battery_system` and the category metafields `shopify.power-source` and `shopify.battery-type` exist; specifications are text only, and the reference product `stihl-gta-26-battery-pruning-saw-set` has its bar length, gauge and pitch as text entries.

`fix/filter-more-button` (T71), merged by `e481e0a`: the desktop filter bar's « Plus » / "More" button is framed like the filter buttons (the same border, Tile background, bold 17 px Inter and 52 px height, the whole box clickable, the same hover and focus ring) at 990, 1280 and 1440 px in French and English; click, Enter and Space open the drawer and Escape returns focus to it; it is absent when every filter fits. At 990 px the bar shows one filter fewer than before (availability and price), since the framed button is wider.
