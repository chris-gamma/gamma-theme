# Phase 2 — Shared storefront presentation

The navigation, branding, privacy, money and French wording shared by every page.

## G03 — French and English navigation

**Priority:** P1. **Status:** Implemented. **Dependencies:** G01; G02 for menus, destinations and translations. **Rows:** none; built in `2eb212e` and `60be37a` before the branch table.

Customers reach the French or English destination for their language, including services and documents outside Shopify. Translate & Adapt can translate a custom menu link's text but not its destination: Shopify's [translatable resource specification](https://shopify.dev/docs/api/admin-graphql/latest/enums/TranslatableResourceType#valid-values-LINK) exposes only a link's `title`, so language-specific menus fill that gap while native links keep Shopify's localized routing.

### Requirements

1. In the header, mobile drawer, navigation bar and footer, both the label and the destination suit the selected language wherever an approved counterpart exists.
2. Native product, collection and page links use Shopify's localized routing and translated handles and are never rewritten. One translated menu serves both languages when its links are native or genuinely shared; a language-specific menu is used when external URLs or the structure differ, since translating labels alone isn't enough.
3. Each menu placement has optional English and French menu overrides (`menu_en`, `menu_fr`) maintained in the editor. One shared selection takes the override for the storefront language's family (so `fr` and `fr-CA` behave alike) when it exists and has links, and otherwise the configured menu. The fallback keeps navigation usable but doesn't satisfy acceptance for a missing required French destination.
4. Counterpart URLs are the approved ones, never derived by replacing words, domains or path prefixes.
5. Nested links, ordering, active and current states, disclosure controls and supported language-switch context are preserved, with usable spacing for longer French labels. Editor menu selection and native account and country controls are unchanged, and language and country controls stay recognizably distinct.
6. Native links and forms work without JavaScript; any enhancement keeps focus and accessible names. Theme and editor translations are complete, with interpolation and plural forms intact.
7. Edge cases to cover: missing or empty counterparts, unrelated configured menus, external links, long French labels and nested mobile navigation.
8. **Revamp.** The main menu holds six equipment items (Promotions, Outils et équipement, Pièces et accessoires, Location, Équipement d'occasion, Service) with grouped panels, and the store links move to their own menu (G34), shown in the status row and the phone menu; the menus' content is under [Store data and content for the revamp](design-language.md#store-data-and-content-for-the-revamp). The language selector leaves the header for the status row (G33) and the phone menu (G35), still as Shopify's localization form. The same counterpart selection applies to the store-links menu.

### Acceptance criteria

- [ ] Both languages expose approved menus, nesting and working destinations on desktop and mobile.
- [ ] An external link with different approved French/English URLs reaches the correct destination in each language; a translated label pointing to the wrong-language destination fails acceptance.
- [ ] Native product, collection and page links retain Shopify's localized routing and translated handles where configured.
- [ ] Missing or unsuitable counterparts fall back to the configured menu.
- [ ] Language changes preserve supported resource/query/cart context.
- [ ] Keyboard, no-JS and editor-selection checks pass without affecting native account/country controls.
- [ ] The six-item main menu and the store-links menu resolve their French and English labels and destinations in the header, mega menu, status row and phone menu.

### Verification

`2eb212e` and `60be37a` (before the branch table): shared bilingual menu selection, merchant overrides with fallback and the shell menu configuration are in place. Open: approved destinations, live localized routing, and desktop, mobile and editor acceptance.

Prototype: `blocks/_header-menu.liquid` selected `main-menu-fr` and `blocks/menu.liquid` mapped terminal `-en`/`_en` handles to French counterparts, handling `fr-CA` differently and letting a global header override disregard another configured menu; the counterpart and fallback idea is kept, as one shared selection with explicit overrides.

## G04 — Gamma branding

**Priority:** P1. **Status:** Implemented. **Dependencies:** G02, G03. **Rows:** T19 (prototype carry-overs), T21 (logo offset); the earlier work in `5da60b7`, `173b51d` and `2f8844b`, before the branch table.

The storefront is recognizably Location Gamma across browsing, purchasing and business-information pages: approved logos, typography and colours form one identity that stays legible in normal, inverse and sticky layouts. Brand styling never gets in the way of using the store.

### Requirements

1. Approved primary and inverse logos, favicon, Inter and Oswald and the Gamma palette are applied through Horizon's palette, font and image settings before any CSS, in consistent heading, body, accent, button and link roles; each background gets the artwork that keeps the business identifiable, and missing artwork falls back coherently. Older colour-scheme IDs aren't current interfaces. Artwork availability and usage rights come through G02.
2. Logo sizing, menu emphasis, spacing, corners and product-title wrapping form one style, settled by rendered review rather than copied pixel values or positional patches; necessary styling is scoped to its component and keeps native fluid sizing.
3. Text and controls meet the contrast targets in default, hover, focus and disabled states. Primary buttons and sale badges use primary Gamma Red through the native colour settings.
4. Merchants manage appearance through normal theme settings and presets; inverse and sticky states stay coherent. Edge cases to cover: logo and tagline readability, transparent and inverse backgrounds, French accents, long labels, narrow headers and zoom.
5. **Logo offset (T21).** Theme settings > Logo and favicon has `gamma_logo_offset` (−5 to 5% of the logo's width, step 0.1, default 0; Gamma sets 2.5), which puts the first M of GAMMA on the page centre and the home hero's seam: the artwork's M sits 2.518% of its width left of centre. `snippets/gamma-tokens.liquid` writes it only when it isn't 0 and a logo image is set, as a `translate` of the header logo link, so the focus ring and hit area move with the artwork. It applies only where Horizon centres the logo (the header's centre column, the drawer layout and phones), never to a logo placed on the left; with the logo on the left from 750 px (G30), that means phones.
6. **Prototype carry-overs (T19; Q20, Q21).** Six appearance choices from the prototype theme, each a theme or template setting. The revamp supersedes a, b, c and e as stated in each item; d stays inside the card's 1:1 tile, and f stays. With the header solid and the footer without a logo, no revamp surface uses the inverse artwork.
7. **a. Announcement bar.** A `signal` palette role (`#F6C700`) in `color_palette`'s default and current values is the announcement section's `background_color` in `sections/header-group.json`; Horizon's `snippets/contrast-override.liquid` then gives the page text colour (black, 13.09:1). Gamma Red is never used on the yellow (2.65:1). The block is in the label role (Inter Bold 12 px, `case: uppercase`) with Horizon's loose letter spacing (0.03em, accepted for the role's 0.08em, with no CSS on the bar), 12 px padding and Horizon's `speed` of 5. One short line with a link and no conditions (G21); the block's link covers the line and is named by its text, inline links stay underlined, and the focus ring reaches 3:1 on the yellow. One block at a time: `assets/announcement-bar.js` has no pause control, doesn't suspend on keyboard focus and ignores reduced motion (upstream, WCAG 2.2.2), so a second block waits for a separately authorized pause. With no announcement the section is disabled, not left as an empty band. Edge cases to cover: a long French line wrapping at 320 px and at 200% zoom, and the divider beneath the bar. Revamp: the bar becomes the Coal status row (G33), with Signal Yellow kept for a highlighted announcement.
8. **b. Transparent home header.** `enable_transparent_header_home`, `home_inverse_logo` and Paper `text_color_transparent_home`, on the `index` template only; with the sticky header it's `not-sticky` (transparent at the top, the normal Paper header once stuck and while a menu is hovered or open). The hero's overlay is 60% `#121212` (from 40%) in `templates/index.json`. Legibility is measured against the pixels behind each element by G13's method (text 4.5:1, icons and focus ring 3:1); a shortfall is fixed in the hero's image or overlay, not header CSS. The drawer, menus and search dialog open on their own surfaces in normal colours, and other templates keep the normal header. G13's search field and the hero heading stay clear of the header at 320 px and at 200% zoom. Composition rule: while the setting is on, the home template starts with the hero or a section whose media has an overlay of at least 60% `#121212` (Paper text over a Paper section is 1.00:1); turn it off before removing or moving the hero. Revamp: the transparent header is off and the overlay goes with the split hero (G29).
9. **c. Product-page price.** The header price block in `templates/product.json` takes `type_preset: h4` (24 px), with one scoped rule in `assets/gamma-branding.css` setting it at 20 px below 750 px and the tax, unit-price and instalment lines in body type (Inter 14 px, line height 1.6), because Horizon's `snippets/typography-style.liquid` emits a block's font and size only for the `custom` preset and scales only presets of 48 px and up. Quick Add copies the block (`assets/quick-add.js`); card prices are out of scope. The current price leads, the compare-at price is secondary, G06 formatting is unchanged, and a variant change doesn't shift the purchase controls. Revamp: the figure role at 40 px (G27), replacing Q21.
10. **d. Card hover zoom.** `card_hover_effect: subtle-zoom`: Horizon's `snippets/card-hover-effect-styles.liquid` scales product and collection card image tiles by 1.5% and predictive-search result cards whole (rental results included), only under a fine pointer without reduced motion; keyboard focus keeps its ring. Variant-limited campaign cards (G19) zoom with the native card; campaign index and rental cards don't move. Artwork is never cropped and G10's hover image keeps swapping.
11. **e. Input boundary.** Full Gamma Red (the palette's `brand` role, 4.25:1 on Paper) through `palette_input_border`; the prototype's 60% tint (2.59:1) is never used. Red dividers appear only where a component has a colour setting (G07's accordion, G15's policy rows), and the 12% Coal section hairlines stay. Secondary buttons keep Horizon's native hover, pressed and focus colours, with no scoped hover rule and no `brand_accessible` (Q20). An invalid field is identified by its message, icon and `aria-invalid` where Horizon provides them, never by border colour, the focus ring stays distinct from the boundary, and the boundary stays off while any listed field (contact, newsletter, password, cart note, discount, search) signals an error by colour alone. Variant option borders are out of scope. Revamp: fields take the Control grey `#6b6e74` (5.1:1), and secondary buttons keep a Gamma Red border (Q26).
12. **f. Password-page logo.** The logo block's `pixel_height` is 120 in `templates/password.json`, fitting a 320 px viewport inside the gutters and at 200% zoom; a custom mobile width only if it didn't.

### Acceptance criteria

- [ ] Approved artwork, fonts and palette roles render correctly in applicable header/footer states.
- [ ] No overlap, clipping or arbitrary positioning is needed at representative widths and zoom.
- [ ] Text, controls and focus states meet the agreed accessibility requirements.
- [ ] Merchant settings/presets and native font delivery continue to work.
- [ ] The announcement bar renders on `#F6C700` with text at 4.5:1 or better, in the label role's face, size, weight and case with the block's loose letter spacing (0.03em), in both languages; one announcement shows with no rotation; once the real announcement and its link are set, that link is reachable by keyboard, named by the announcement text and shows a focus ring at 3:1 or better against the yellow (measured on that link), and a screen reader confirms its name.
- [x] On the home page in both languages at the four widths, every transparent-header element meets the measured thresholds over both hero images; the header becomes the normal Paper header when stuck without moving hero content; the announcement bar, drawer, menus and search dialog are unaffected; other templates keep the normal header.
- [x] With the hero removed or reordered in the theme editor, the header stays legible and nothing is hidden beneath it, or the limitation is recorded as a composition rule for the home template.
- [x] The product-page price renders in the role approved under Q21 on the page and in Quick Add; compare-at, unit-price, volume-pricing and tax lines keep their order and G06 format; no line overflows at 320 px or at 200% zoom, and a variant change doesn't shift the purchase controls.
- [x] With a fine pointer, native product and collection cards zoom on hover on collection, search, recommendation, home and campaign surfaces, including cards that show a qualifying variant; with reduced motion or touch nothing moves; no artwork is cropped and G10's hover image still swaps.
- [x] Input boundaries measure 3:1 or better against their background in the form approved under Q20; each listed field's invalid state is identifiable without colour; secondary buttons keep Horizon's native hover, pressed and focus colours.
- [x] The password-page logo renders at 120 px on desktop and fits the viewport at 320 px and at 200% zoom in both languages.
- [ ] Every carry-over setting survives a theme-editor save and reload; the before-and-after review is recorded for each item; `npm run check:all` reports no new findings.

### Verification

`5da60b7`, `173b51d`, `2f8844b` (before the branch table): artwork references, native font and palette settings, header and footer configuration and scoped title wrapping. Open: artwork availability, rendered accessibility and editor acceptance.

T19 (`feature/branding-carryover`, stacked on T7's branch, integrated 2026-11-13 in `3da95c1`): rendered on Gamma-Dev before (`c513b50`) and after (`a8a6ed8`), corrections rendered again, in French and English at 320–1440 px and 200% zoom on eight page types; no Liquid errors or new overflow; Theme Check shows the seven known warnings. a: one slide, no rotation, long French lines wrap; a link added in the browser took focus with a ring at 13.09:1. b: at 60% every element measures 4.88:1 or better, what a white pixel under the overlay gives, so it holds for any image (at 40% 49 failed); the hero heading stays 24 px or more below the header at 320 and 390 px but touches it at 200% zoom of 320 px. c: steady block height through a variant change; no fixture has a unit price or volume pricing. e: no field changes colour when invalid; the setting also reaches quantity selectors and price-filter fields. Accepted: the 0.03em letter spacing; the transparent header and 60% overlay; on phones the top edge of the logo link's focus ring falls on the announcement bar at 1.6:1 (the other edges 4.88:1 or better); Horizon pulls the hero up by the bar's height, so its top 37 px sit behind the bar; the zoomed card tile loses 1.9 px on three edges to Horizon's card clipping (upstream). Upstream, reported and not changed: the password page's newsletter focus outline is white on Paper, and the header's language selector has no focus indicator. Open: the real announcement and link (the bar still shows the untranslated placeholder "Welcome to our store") with its ring measured and a screen reader run; the theme editor (settings surviving save and reload, the new palette role in the colour picker); screen readers, non-Chromium browsers, touch devices and form submissions. Evidence: `gamma-scs-handoff/design-review/2026-11-12-a8a6ed8-branding-carryover/` and `2026-11-12-5f8689f-design-stack-corrections/`.

T21 (`feature/logo-seam-alignment`, integrated 2026-11-13 in `230bfbd`): on home (transparent header) and contact pages in French and English at 320–1920 px, top and stuck, the M is within 0.04 px of the seam or page centre, except at 768 px in French (−4.27 px): between 750 and about 800 px in French and 777 px in English Horizon gives the header's right column more than its share, recorded and not corrected. At 0 nothing is written; with the logo on the left nothing applies from 750 px. Open: the setting's English and French label and help text are drafts awaiting approval. Evidence: `gamma-scs-handoff/design-review/2026-11-12-6135ab6-logo-seam/`.

Prototype: `config/settings_data.json` set Gamma logos at 60 px, fonts, colours and component preferences, and `assets/custom.css`, `sections/header.liquid` and `_header-menu.liquid` added spacing, a 5.55 px centring offset, wrapping and menu emphasis; at `6bf3a38` its announcement, transparent header, price block, hover zoom, scheme borders and password logo gave the carry-overs, while colour-scheme IDs, the 60% input tint, low-contrast pairings, positional patches and the price block's ineffective font values weren't carried over. The brand guidelines' Signal Yellow for alerts and low stock is approved only for the announcement bar.

## G05 — Native privacy presentation

**Priority:** P1. **Status:** Implemented. **Dependencies:** G03, G04. **Rows:** none; built in `d74e409` before the branch table.

Customers control permitted data processing through Shopify's native privacy choices, presented in Gamma's style without losing any choice. Maps and attribution act on the permission actually recorded, so the storefront never gives conflicting signals about what a customer allowed.

### Requirements

1. Shopify is the consent authority. Banner copy, translations, regions, colours and placement are managed in Customer privacy settings and supported translation tools; theme styling establishes neither permission nor policy approval.
2. Accept, decline, preferences and close are clearly labelled, usably prominent and distinguishable in French and English; styling never hides or buries decline or preferences. Native placement, regional behaviour, persistence, preference review and withdrawal are kept.
3. `assets/gamma-privacy.css` scopes Gamma typography, control shape, wrapping and visible focus to Shopify's `#shopify-pc__banner` and `#shopify-pc__prefs__dialog` roots; Shopify keeps colours, placement, markup and handlers. If the hooks stop matching, native presentation still works; recheck them after platform changes.
4. Reopening uses the `#shopifyReshowConsentBanner` link Shopify injects into the policy list; no custom control or JavaScript.
5. Consumers use the [Customer Privacy API](https://shopify.dev/docs/api/customer-privacy) directly: reuse an available API or load `consent-tracking-api` version `0.2` through `Shopify.loadFeatures`, then read `preferencesProcessingAllowed()`, `analyticsProcessingAllowed()`, `marketingAllowed()` and `saleOfDataAllowed()` after readiness and again on `visitorConsentCollected` (subscribing alone gives no initial state). A missing method or API or a failed load is unavailable permission, never a grant. No consumer reads or changes Shopify's consent cookies, infers permission from the banner's visibility or adds another consent store.
6. Each integration's permission mapping, persistence, withdrawal cleanup and request verification belong to it: G17's maps follow Q03; Shopify classifies attribution as marketing, and G23 verifies the selected app's permission and revocation behaviour. These don't gate G05. A customer who declines an optional integration keeps shopping normally; more analytics needs its own confirmed requirement.
7. Edge cases to cover: first visit, a previously recorded choice, denied permission, withdrawal, unavailable API or hooks, long French labels and zoom; an external integration's processing is verified through its actual requests.

### Acceptance criteria

- [ ] All native choices are visible and keyboard-operable in both languages.
- [ ] Preference reopening, persistence and withdrawal work through native navigation.
- [ ] Layout, contrast and focus remain usable on narrow screens and at zoom.
- [ ] Dependent integrations respect the approved permission and revocation behavior.

### Verification

`d74e409` (before the branch table): the scoped typography, control shape, wrapping and focus styling is loaded. Open: live choices, persistence, reopening, withdrawal, and responsive and keyboard acceptance.

Prototype: `assets/custom.css` styled Shopify's privacy controls but hid the banner's decline button, and an earlier layout (`f80ccf12:layout/theme.liquid`) loaded Clarity after privacy permission; the branded native presentation is kept, not hidden choices or an assumed analytics requirement.

## G06 — Bilingual CAD presentation

**Priority:** P1. **Status:** Implemented. **Dependencies:** G02, G03. **Rows:** none; built on `feature/money-formatting` before the branch table.

English- and French-speaking customers read CAD prices in familiar notation without misreading decimal or thousands separators. Language changes the presentation, never the amount owed, and initial Liquid output and later updates agree.

### Requirements

1. Covered surfaces: selected, range and compare-at prices, cards and search, unit, tier and per-item prices, cart lines, discounts and totals, and a gift card's remaining balance.
2. CAD shows two decimal places with U+00A0 spacing: English `$1,234.56`, French `1 234,56 $` when the currency code is hidden. Code visibility stays the merchant's setting; the currency comes from the authoritative price, cart or gift-card context, not an assumed CAD label or the country selector; other currencies use native formatting.
3. One shared Liquid and JavaScript display layer covers only demonstrated gaps in native output under the merchant's money format, and keeps each renderer's units and escaping. After a language change, option selection or cart update the customer sees the same authoritative amount in their notation.
4. Native price labels, measurement units, quantity and tier selection, asynchronous updates and the hierarchy between current, compare-at, discount, unit and tier prices and totals are preserved. The symbol or code stays attached to its amount; long ranges wrap without clipping or overlapping controls.
5. Filter inputs, bounds, parsing and requests stay unchanged and internally consistent; visible summaries are localized separately.
6. A gift card shows what remains to spend, including after partial use.
7. Machine values and native structured data stay numeric and invariant. The Open Graph amount keeps Horizon's inherited display format, by explicit scope decision.
8. No display helper calculates checkout discounts or totals. A suspected native metadata or facet defect is reproduced and reported under G01's authorization rule.
9. Edge cases to cover: zero, one cent, whole amounts, thousands, large values, absent inputs, code visibility, partial gift-card balance, empty filter bounds and rapid section updates.

### Acceptance criteria

- [ ] Representative CAD amounts are correct in both languages across every listed surface.
- [ ] Visible prices agree with Shopify responses after product, quantity, filter and cart updates.
- [ ] Filter boundaries remain exact, including empty bounds and clearing, with no 100-fold conversion error.
- [ ] Gift cards show the remaining balance; machine metadata and structured amounts remain valid.
- [ ] Applicable non-CAD behavior and native tier/unit-price functions remain intact.

### Verification

`feature/money-formatting` (based on `5add767`): local renderer checks covered formatter parity, consumers, price-break JSON, native fallback routing and unchanged filter inputs, and a Chromium harness covered English and French summaries, wrapping, keyboard focus and 320/375/768/1440 px; `npm run check:all` passed with the six Horizon warnings known then. Open: store-backed product, cart, editor and gift-card acceptance, and other browsers. Accepted: the Open Graph display-format amount.

Prototype: `snippets/qc-money.liquid` used native French money output and an English string transformation for price, cart, filter, quantity, volume, buy-button and gift-card callers; the shared display concern is kept, while its string assumptions, raw gift-card balance, display text in `meta-tags.liquid` and a facet fallback mixing cents with major units aren't.

## G32 — Quebec French storefront and checkout wording

**Priority:** P1. **Status:** Implemented; the checkout overrides aren't yet seen in a French checkout. **Dependencies:** G03; the approved French terms of G08, G11 and G13–G19; Q18. **Rows:** T17, then T32 for the checkout keys; T50 for the remaining backorder wording; T83 for dates.

Customers reading French meet the vocabulary Quebec retailers use (rabais, livraison, retrait, courriel) from the storefront through checkout. Horizon's French is written for international French, and both the prototype's 101 revised strings and its checkout overrides were lost when the theme was rebuilt on Horizon 4.x and `gamma-theme/dev` became Primary's published theme.

### Requirements

1. One approved glossary (Q18) applies to every Horizon string in `locales/fr.json`, including the strings Horizon added or changed between 3.4.0 and 4.4.0 (30 added and 7 changed, among them the fourteen `…_with_fees…` cart lines, `actions.log_in`, `actions.log_out` and `gift_cards.issued.how_to_use_gift_card`), to Gamma's own French and to `locales/fr.schema.json`:

| Horizon's French | Gamma's Quebec French | Notes |
| --- | --- | --- |
| réduction, code de réduction | réduction, code de réduction | OQLF review (GDT « réduction »); Gamma's own text uses it too |
| Promotion (sale badge), prix promotionnel | Rabais, prix en rabais | “Promotion” stays the word for SCS campaigns; “Prix avant rabais” for the compare-at price |
| expédition, frais d’expédition | livraison, frais de livraison | The charge and the method; Gamma's approved notices keep “expédier” and “délai d’expédition” for the act of shipping |
| retrait | retrait (« Retrait possible ») | OQLF review; the GDT gives « retrait en magasin » and « ramassage en magasin » as equals. The term for G08's pickup increment |
| e-mail | courriel | |
| blog, article de blog | blogue, article de blogue | |
| se connecter, se déconnecter | se connecter, se déconnecter | OQLF review (GDT « ouverture de session ») |
| s’inscrire (account) | créer un compte | “S’inscrire” stays for the newsletter button |
| soumettre | envoyer | |
| boutique (the premises) | magasin | “Boutique” stays for the online store; also Horizon 4.5.0's in-store strings |
| informations | renseignements (store), détails (product) | |
| frais de douane | droits de douane | |
| conditions générales | modalités | |
| tarification basée sur la quantité | tarification dégressive | |
| afficher (view actions) | voir | |

2. Further OQLF terms (each checked on the Vitrine linguistique): “État du stock”, “Prix courant”, balayer (a QR code), “Zoom arrière”, “au moment du paiement” throughout, pastille for the editor's badges, Kit “Trousse” and Set “Ensemble”; “Web” keeps its capital.
3. Spacing (Q18): a no-break space before a colon, `%` and `$`, inside guillemets, between a number and its unit and as the thousands separator; no space before `?`, `!` and `;`; the single “…” character.
4. Exclusions: `blocks.sold_out`, `content.product_badge_sold_out` and `products.product.sold_out` keep “Épuisé”, since the prototype's “Rupture de stock” would collide with the backorder wording. No sentence approved under Q02 changes without Chris's approval. Where 4.4.0 changed a string the prototype had revised, 4.4.0's text is the starting point (`actions.remove` is “Retirer”, so “Tout supprimer” isn't re-applied); the prototype's code promo, ramassage and ouvrir une session, and revisions that lengthen tight labels, aren't re-applied.
5. A conflict in Gamma's own French is listed for Chris, not edited. G11's cart notices say “frais de livraison supplémentaires”. Left for the campaign wording review (Q12, Q16): “Soumettez votre réclamation”, the “Conditions de l’offre” labels and “prix promotionnels” on campaign pages.
6. Horizon's English is unchanged and has no US-only spelling in storefront text. Gamma's English is Canadian (“to” and “until” in date ranges, not “through”) and, like its French, brief. Merchant content, menus, metaobjects and notifications are translated in Admin (G02), not in the theme.
7. Edits change values only: key names, `{{ interpolation }}` names, HTML tags and attributes and plural categories stay exactly as they are.
8. Longer French labels (“Retrait possible à …”, “Se connecter”, “À partir de …”, “Tarification dégressive offerte”) fit their controls in the header, cart totals, pickup line and buttons at 320 px and 200% zoom, with no layout change.
9. `locales/fr.json` is a vendor file with Gamma edits: at each Horizon update the incoming file is compared with the previous vendor copy, the glossary applied to new and changed keys, and Gamma's text kept where Horizon's source didn't change (`AGENTS.md` and the `horizon-update` skill).
10. **Checkout overrides.** Shopify's checkout and system strings live under the reserved `shopify` and `customer_accounts` keys; a key in a theme locale file overrides the default for that theme only, and removing it restores the default. Approved French overrides are versioned as `shopify.*` keys in `locales/fr.json`, only where the approved text differs from Shopify's default (Q18, S6); English gets none unless S6 finds one on Primary. Theme Check's `MatchingTranslations` skips `shopify.` and `customer_accounts.` paths, so French-only keys raise no finding.
11. Of the eight keys from `c8a6f67`, `local_pickup.stock_details.in_stock` (“En stock”) and the three `split_delivery.delivery_updated_toast` lines equal Shopify's default and get no override. The others restore the prototype's “transféré à l’expédition” and “élément supprimé” (with plurals, typographic apostrophe) against Shopify's “déplacé vers l’expédition” and “retiré”, and `split_delivery.items_moved_to_shipping_toast` reads “transférés à l’expédition” (Chris, 2026-11-27).
12. On the checkout's normal path (contact, delivery and pickup, payment, order summary, review, policy links, field errors, thank-you and order status pages), overrides replace Shopify's “collecte”, “e-mail”, “expédition” (method and charge), “boutique” (premises) and “code promo” with retrait, courriel, livraison, magasin and réduction: 156 keys approved by Chris, the list kept outside this repository. Rare states, unused features and customer accounts keep Shopify's French. Shopify can rename a key without warning, so the set is read again against Shopify's keys before the Primary cutover and in G24.
13. Still undecided by Shopify's documentation: which surfaces besides checkout read the keys (customer accounts are a separate category, and only some edits apply to Shop Pay).
14. Text the theme can't override (notifications, shipping and pickup texts, policies and other Admin surfaces) follows the glossary through S8, the last store task before launch.
15. Edge cases to cover: plurals at 0, 1, 2 and 1,000 or more; strings with links; error-only strings (discount code, quantity maximum, forms); screen-reader-only labels; gift-card and password pages; Quick Add and the cart drawer; a term in both theme and checkout; an override key Shopify renames.
16. **Revamp wording (Q40).** « Sur commande » is the French backorder wording everywhere, replacing « En rupture » on cards (`gamma_availability.backorder.badge`) and « En rupture de stock » on cart lines and as the product notice's lead-in (`gamma_availability.backorder.label`); the notice's sentence is « Cet article n'est pas en stock, mais vous pouvez le commander. » (`gamma_availability.backorder.message`), and the pickup lines are « Sur commande : pas encore prêt pour le retrait à <b>{{ location }}</b> » and « Sur commande : retrait selon la disponibilité chez le fournisseur » (`gamma_availability.pickup.backorder_html`, `pickup.backorder_row`). English stays "Backorder"; Horizon's `inventory_out_of_stock` is unchanged. The remaining nine backorder strings follow Q44 (T50). New status-row, store-link, menu, door and ad strings follow the glossary and spacing (« Appelez-nous », « Itinéraire », « Ouvert aujourd'hui 7 h à 17 h », « (nouvel onglet) »).
17. **Dates.** Dates the theme prints follow the page's language through Shopify's named formats (`date: format: 'date'`); a written-out pattern such as `'%B %e, %Y'` prints English names on French pages, so patterns are only for values the code compares. `snippets/gamma-date.liquid` prints a date, and writes the 1st as « 1er » in French, which no Shopify format does (T83).

### Acceptance criteria

- [x] Chris has approved the glossary and every changed string (Q18, Q16) from a list of keys with their previous and new text, kept outside this repository.
- [ ] Every Horizon string in `locales/fr.json` conforms to the glossary, including keys added or changed since 3.4.0; the three sold-out keys still read “Épuisé” and no Q02 sentence changed without approval.
- [ ] A comparison of the changed keys shows the same interpolation names, HTML and plural categories before and after; `en.default.json` changes only in Gamma's own keys and `fr.schema.json` is unchanged; `npm run check:all` reports only the known Horizon warnings.
- [ ] Rendered French pages (home, collection, product, Quick Add, cart drawer and page, search, contact, newsletter, password, gift card and the header account link) show the approved terms with no clipped or overflowing label at 320, 390, 768 and 1440 px and at 200% zoom; the English routes under `/en` are unchanged.
- [ ] Shopify's default French is recorded beside each of the eight keys from `c8a6f67`, the retained keys are in `locales/fr.json`, and a French Gamma-Dev checkout shows the approved pickup stock line and split-delivery messages.
- [ ] The approved normal-path overrides are in `locales/fr.json`, and a French Gamma-Dev checkout shows them on the contact, delivery, pickup, payment and thank-you screens.
- [ ] After publication on Primary, the French checkout shows the same approved wording (G24 and the cutover).
- [ ] S8 records each Admin surface outside the theme as following the glossary, changed, or left as Shopify's text with the reason.
- [ ] `AGENTS.md` carries the glossary step for Horizon updates.
- [ ] « Sur commande » is the only French backorder wording on cards, cart lines, the product notice and the pickup lines, and the revamp's new strings follow the glossary.

### Verification

`fix/french-oqlf-wording` (2026-11-22): `locales/fr.json` and `locales/fr.schema.json` brought in line with the OQLF, each change checked on the Vitrine linguistique (the list with sources is kept outside this repository); Gamma-Dev's French merchant translations (collections, menus, pages, metaobjects, delivery methods) corrected to the same terms in Admin.

T17 (`feature/quebec-french-wording`, integrated 2026-11-23 in `7466d43`): 78 keys approved by Chris from a list with old and new text: 64 Horizon keys (livraison in the 33 shipping lines, Rabais, envoyer, renseignements sur le magasin, détails du produit, modalités, tarification dégressive, voir, and 14 prototype revisions that still apply, such as “À partir de {{ price }}”) and 14 of Gamma's keys shortened in English and French (the three cart notices, now 87–320 characters, keeping Q02's substance and saying the whole order ships together and separate shipping costs extra; the gift, unavailable-promotion and redemption lines; the hours fallback; “Until … inclusive” and “to … inclusive”, matching the French “inclusivement”). Six Horizon strings with a no-break space before `?`, `!` or `;` and sixteen Gamma strings with a breaking space before a colon were corrected. A script confirmed the same keys, order, interpolation names, HTML and plural categories. Open: the rendered French pages check.

T32 (`feature/french-checkout-overrides`, integrated 2026-11-27 in `dceb263`): Shopify's default French for the eight keys was read through the Admin API (`translatableResources` of type `ONLINE_STORE_THEME_LOCALE_CONTENT`, `translations(locale: "fr")`) on Gamma-Dev's published theme, matching Translate & Adapt; S6 (2026-11-10) had found no `shopify.*` or `customer_accounts.*` key on Primary's published theme. Gamma-Dev's published theme then carried all 161 overrides. Open: no French checkout has rendered them; in the 0.1.0 preview on Primary the verification page and password form stopped the headless browser and only the English checkout was reached. The Gamma-Dev and Primary checkout checks, the key re-read before cutover and S8 remain.

T83 (`fix/localized-dates`, integrated 2026-12-18 in `960738b`), checks on `2ff2f7c`: `npm run check:all` passes (Theme Check 52 warnings, as on `dev`; 63 tests). On Gamma-Dev in French and English, the gift card's expiry and blog post and comment dates read in the page's language with « 1er » on the 1st, and promotion and leaf-blower chart dates are unchanged. Open: the expiry on a real gift card page, which can't be opened on Gamma-Dev.


Prototype: `locales/fr.json` at `c8a6f67` (`origin/dev`) against Horizon 3.4.0 at `df79657` revised 101 strings and added the eight checkout keys, on the theme then published on Primary (since unpublished, S6); at this plan's base 5 survive (`blocks.email_signup.label` and `.placeholder`, `blocks.contact_form.email`, `actions.continue_shopping`, `content.pagination.nav_label`), `accessibility.open_hotspot` is gone and 95 differ. The vocabulary is kept; its sold-out wording, the breaking space before a colon in `content.price_filter_html` and “Tout supprimer” aren't.
