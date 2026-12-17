# Storefront pages

The revamp of the collection, search, product, cart, home and business-information pages, with the home doors, the ad band, the brands page and the partner brands band.

## G26 — Collections, search and the collection list

**Priority:** P3. **Status:** Implemented for the original rendering (T8); revamp built on `feature/revamp-collections-search` (T36) and integrated into `dev` on 2026-12-05 by the merge `e4f11db`. **Dependencies:** G12, G14, G25 (the revamped card). **Rows:** T8, T36.

Most shopping happens on collection and search pages. Their headers, filters and grids carry the new system around the new card, and search shows the same equipment the same way.

### Requirements

1. The look follows [Visual design language](design-language.md#visual-design-language) and E's collection area in revision G (`mock/g/after/collection-*.png`), in B's shape. The search dialog and page weren't mocked: a short mock-up for Chris precedes their build.
2. Collection header (`blocks/gamma-collection-header.liquid`): the title as the page's `h1` in the page-title role with `all_products_count` beside it (Inter 17 px Ink, tabular) over the 1 px Frame rule, and the description as a lede of 18 px within 66ch. The filter bar's live count keeps its announcement.
3. Filters and sort: labelled 52 px controls (Inter 17 px bold, Paper, 1 px Control border, 2 px radius) on the desktop bar and in the phone filter drawer; on phones the button that opens the drawer is framed the same way, with its icon and the count of active filters, in a bar 52 px tall beside Horizon's grid-density toggle, whose two icons have 44 px tap areas (Q79); facet panels at 2 px; the result count in Ink. Horizon's dimming of the other filter summaries stays (Q46).
4. Grid: through Horizon's product-grid custom properties, cards fill columns of at least 280 px from 750 px (four at 1440 px), 20 px apart, and two columns 12 px apart on phones from the page margin; the 280 px minimum applies to the medium card size only (Q46). Pagination items are 52 px squares, wrapping onto centred rows on phones. Pagination, the zoomed-out grid, filters (G12), browser history and G14 stay native.
5. The collection list frames its collection cards without the plate's top edge (Q46): 1 px Frame from the palette, 2 px radius, Paper, a Control hover with a fine pointer, square contained images, four columns of at least 280 px from 750 px, and titles in the group role (line height 1.15) at every width. Collection cards whose border is "none", and "Collection list" sections on other pages, keep Horizon's look and their own Columns setting. `sections/main-collection-list.liquid` skips hidden eligibility collections before Horizon's limit (marked edit).
6. Search dialog and page: product results use the card's 1:1 contained tile and type roles, at the dialog's smaller type (Q46: titles 15 px Coal, prices 20 px and 18 px on phones, the placeholder 16 and 12 px), as plates from 750 px and 72 px-thumbnail rows below; rental results take the same plate with G14's rental badge; a result reached by Tab looks like the arrow-key selection, and hover styles apply only with a fine pointer; the rental link stays a secondary button; empty and failed states are compact notices; the search page heading is its `h1`. G14's behaviour, toggle and request rules are unchanged. Search changes stay in the files already marked (`snippets/resource-card.liquid`, `sections/predictive-search.liquid`, `blocks/_search-input.liquid`, `snippets/gamma-rental-search.liquid`, `assets/gamma-rental-search.js`, `sections/search-header.liquid`); no new Horizon file is touched.
7. When nothing matches, the search page shows a curated collection, « Produits populaires » / "Popular products", named in Theme settings as Horizon's empty-state collection, which the dialog's opening list also uses. Primary needs it created with the same handle and Chris's products; until then Horizon falls back to today's list (Q47).
8. Also approved as built (Q46): T34's drawer close-button fix carried on this branch, curly quotes in five Horizon English strings, and the Clear button's `flex-shrink: 0`.
9. The campaign callout keeps the compact notice. Campaign card images take the grid's sizes and load lazily (marked in `snippets/card-gallery.liquid`).
10. Edge cases: missing images, long French titles, active filters, later pages and infinite scroll, the brand, type and power-source templates, an empty collection, filtered to nothing, no search results, the rental service unavailable, and two columns at 320 px.

### Acceptance criteria

- [x] Collection headers, filters, sort, count, grid gaps and pagination render as specified on the six collection templates in both languages; four columns at 1440 px and two at 390 px.
- [x] The collection list, search dialog and search page use the revamped tiles and roles; rental results and their states keep G14's behaviour.
- [x] Filters, sorting, pagination, infinite scroll, Quick Add, swatches and localized media work as before.
- [ ] The revamp checks pass on two collections with filters applied, the collection list, the search page with and without results and four dialog states.

### Verification

`feature/design-collections` (T8), merged as `e45a9d8`: the original rendering; its image ring and `adapt` ratio are superseded by G25's card. Fixtures kept on Gamma-Dev: `t8-fixture-swatches`, `t8-fixture-localized-media`, `t8-fixture-sale-backorder`, the `t8-fixture-cards` and `t8-fixture-hidden` collections, and the `shopify--color-pattern` entries `t8-fixture-rouge`, `-noir` and `-jaune`.

`feature/revamp-collections-search` (T36), checked on `f7749fc` and integrated as `e4f11db`, whose tree is the branch's final `b121ba5` (`npm run check:all` passed again there, seven known Horizon warnings, 31 tests). Passed: the rendered sweep in both languages at eight widths, 200% zoom at 1440, 1280, 768 and 390 px, the interaction list and edge cases, the keyboard pass with Escape returning focus, reduced motion, forced colours and increased contrast for this branch's surfaces, contrast (rental badge and pagination 18.9:1, the list's frame 1.36:1 at rest as a decorative edge and 5.1:1 on hover), Liquid medians against `927b82d`, `npm run check:all` (seven known Horizon warnings, 31 tests) and Impeccable's polish, harden and detector with nothing to fix. Recorded: at 195 CSS px the list's French titles break mid-word; Horizon's dialog, result and card-arrow animations ignore reduced motion; Horizon's primary buttons lose their shape in forced colours. Blocked: the 4× and 6× traces, because fresh headless loads of any Gamma-Dev page, this branch's theme and the published `dev` theme alike, intermittently stall about 90 s before first paint in this environment; accepted. The theme editor check passed (Chris). The drawer close-button fix reaches the cart and pickup drawers; the chat drawer has no theme close button, since Inbox draws its own. Details in [revamp-collections-search.done.md](../revamp-collections-search.done.md).

`fix/phone-filter-bar` (T77), merged by `5919e3c`: on collections and search at 320 and 390 px in French and English, the phone filter button matches a drawer filter (52 px, framed), opens the drawer by tap, Enter and Space, and gets focus back on Escape; the grid-size icons keep their look and place with 44 px tap areas; light, dark and forced colours, and one row down to 195 px wide (200% zoom on a phone), where a filter count trims one area to 39 px. At 768 and 1440 px the page is unchanged.

`fix/listing-page-titles` (T78), merged by `dca29df`: the search page's and the collection list's titles compute as a collection's at 320, 390, 768 and 1440 px in both languages (44/46.2 px at 1440, 36/37.8 below); every other page title is unchanged. `npm run check:all` passed on both merged trees.

`feature/revamp-blog-article-404` (T81), merged by `39ec361` (Q80, Q84): the blog, article and not-found titles take the page-title role; blog posts are ruled rows (title, Ink date, excerpt clamped to three lines, then the read-more link, which a marked change to Horizon's blog card moves out of the excerpt), the article and its comments sit left-aligned at the page margin in the reading role, and the not-found page stays centred with a lower opening section. Rendered on Gamma-Dev before and after in both languages at eight widths, 200% zoom and dark appearance, with a keyboard pass and layout shift no worse than `dev`; a post image and the comment form's errors through a check-only override in a preview copy. `npm run check:all` passed on the merged tree (52 known warnings, 63 tests).

## G27 — Product page

**Priority:** P3. **Status:** Implemented; revamp integrated (T38). **Dependencies:** G07, G08, G09, G10, G20, G25. **Rows:** T9, T25, T26, T28, T38, T72.

The product page is where a purchase is decided. It reads as the equipment's data plate: brand, title, price and the key specifications first, then the choices and the purchase, with the full details and Gamma's advice below at reading width.

### Requirements

1. The look is B's product area in revision G (`mock/g/after/product-*.png`, `product-set-*.png`). The page sits on Concrete (the product-information and recommendation sections' background setting); the buy box, gallery tiles, description, Gamma's advice, the information rows and recommendation cards are Paper.
2. The buy box is a plate (28 px padding, 20 by 16 px on phones) taking the plate's 3 px top edge as its frame, in this order: the brand line (the vendor, Horizon's `text` block with a dynamic source), the title (page-title role, 32–40 px), the price in the figure role at 40 px with its tax line (replacing Q21's 24/20 px), the battery-system row (G09), promotion notices (G20), key specifications (F2), the option picker, the availability notice (G08), quantity and Add to cart, the dynamic checkout button (secondary, also in Quick Add on phones), and pickup in its own Concrete panel.
3. The availability notice keeps its space while a variant loads, then eases to its new height, so the purchase controls move at most once per variant change (Q25, T28).
4. **Key specifications (F2).** A `gamma-key-specs` theme block in the product details group shows the first four rows of the selected variant's `custom.technical_specifications` (the product's when the variant has none), in the merchant's order, reading it through the same parsing as `snippets/gamma-product-information-content.liquid` (shared, not copied). Caption "Caractéristiques principales" / "Key specifications"; labels in the label role, values in the figure role, a second value for the same label as Ink 14 px after the first. "Toutes les caractéristiques" / "All specifications" opens the full table below and moves focus to it; without scripts it's an in-page link. The link script belongs to the block, with unit tests for its non-rendering logic. It follows variant changes and renders nothing when the list is empty.
5. Gallery: the first image full width, then thumbnails five across 8 px apart, each in a Paper tile with a 1 px Frame, images contained, through the gallery's own layout settings. Horizon's carousel is used between 750 and 989 px and on phones, in a Paper tile; the marked edit in `snippets/product-media-gallery-content.liquid` for the tablet carousel stays.
6. **Full-width details (F11).** Under the buy box and gallery: the description card (title 28 px, reading text) and, beside it from 990 px at 7:5 and below it on narrower screens, Gamma's advice as a plate of its own, always open at every width (a presentation without a disclosure), with the remaining information rows (G07) in one Paper card under it. They move into Horizon's dynamic `@theme` blocks after the product-information grid (`snippets/product-information-content.liquid`) as section blocks, so no second section is needed. Rows keep G07's families, order, variant updates and initial states (the first row draws no rule against its card's frame); the specification table is closed by default. "Open by default" stays a block setting, which `accordion-custom` re-applies when the viewport changes.
7. `assets/product-information-accordion.js` finds its owner through the `product-component` of its own section rather than the enclosing one, with a unit test for the owner lookup, and keeps rejecting cards and other products.
8. Recommendations: section headings on the thin rule, Paper cards on Concrete.
9. Quick Add's dialog shows the same buy box styling and loads the availability and promotion notice scripts. It loses the description and information rows in the desktop dialog and the key specifications on phones, where Horizon keeps only the title, price, picker and form (Q49). The sticky add-to-cart bar uses the figure role for its price and the primary button.
10. No Horizon file is newly edited; the buy box, gallery and sticky bar selectors go in `README.md`.
11. Edge cases: no battery system, no promotions, no availability notice, two promotion notices with a backorder notice, no specifications, fewer than four or duplicated labels, long French titles, labels and values, sold-out and special-order variants, a single image, video and 3D media, Quick Add, combined listings, and the sticky bar over the footer.

### Acceptance criteria

- [x] The buy box order and spacing hold for every combination of battery row, promotion notices, key specifications and availability notice; the purchase controls move at most once per variant change (Q25, T28).
- [x] Key specifications follow variant changes on the page and in Quick Add, and the link opens and focuses the full table; without scripts it jumps to the table.
- [x] The description, Gamma's advice and information rows sit full width below the buy box; rows update on variant change and keep their open state.
- [x] Price, media, availability, pickup and promotion updates behave as before on the page and in Quick Add.
- [x] The revamp checks pass on seven products (the fixtures and the review's products), in both languages.

### Verification

T9, T25, T26 and T28, merged into `dev` (T9 as `286a4d8`, T26 as `ebcef59`, T28 as `0a5ccff`): the original rendering, which the revamp replaces. Fixtures kept on Gamma-Dev: `t9-fixture-two-available` and the complementary-products metafield on `stihl-gta-40-battery-pruning-saw-set`. Accepted limitation: Gamma-Dev can't make combined listings (its plan refuses them), so they can't be checked there.

`feature/revamp-product-page` (T38), integrated as `bcdeae1`, whose tree is the branch's final `3ebe79c` (`npm run check:all` passed there: no Theme Check errors, 52 known Horizon warnings, 59 tests). Passed on Gamma-Dev in both languages from 320 to 1920 px: the state matrix (no overflow; clipped text identical to `dev`), the information tables identical to `dev` on every route, key specifications and their link with real input on the page and from desktop Quick Add, variant updates and the failure state of the information rows, the keyboard pass, 200% zoom, reduced motion, forced colours, contrast, Liquid medians no slower than `dev` and Impeccable's detector, polish and harden. Accepted limitations: phone LCP is 350–540 ms later than `927b82d`, a gap already on `dev` (the branch is within noise of `dev`); the theme editor check was waived; a YouTube video rendered a Liquid error from `snippets/video.liquid`, already on `dev`, since fixed by T72 (`4800ced`); dragging the scrollbar before `load` may not cancel the arrival reveal in Firefox. Fixtures kept on Gamma-Dev: `t38-fixture-variant-specs` (variant specifications, video and 3D media, in T33's companion collections). Plan: [revamp-product-page.done.md](../revamp-product-page.done.md).

## G28 — Cart

**Priority:** P3. **Status:** Implemented; revamp integrated (T39). **Dependencies:** G11, G20, G25. **Rows:** T10, T29, T39.

The cart confirms what the customer is buying and what it earns. In the drawer, the total and Payer stay in view however long the cart is.

### Requirements

1. The drawer is E's in revision G (`mock/g/after/cart-*.png`), in Coal and square corners with E's first-line spacing: 34rem wide; a 72 px header with the title in the group role at 30 px, the count in a 30 px Coal square with Paper text, and a framed 44 px close button with a 20 px cross.
2. Lines: 20 px vertical padding on 1 px Frame rules; a 96 px image tile (contained, Paper, 1 px Frame); the title Inter 17 px bold; options and unit price Ink 15 px; the price in the figure role at 22 px; the availability line at 15 px, label only ("Sur commande"); a 52 px quantity stepper; remove as a 44 px bin icon button named "Retirer" / "Remove". Line notices stay in fixed order under their line: availability, then gift. Line images keep their ratio on the cart page.
3. One scroller in the drawer: the lines, then the note, the discount field and the ship-together notice in one framed group, then a summary pinned to the foot holding the total (label Inter 18 px bold, value in the figure role at 30 px), the tax line and Payer as the one primary button (56 px, Inter 19 px bold). With a cart-level discount, the subtotal and discount lines sit above the total. The pinned Paper summary replaces the original Concrete summary band.
4. Cart page: the same line and summary treatment, the summary as a plate beside the lines from 990 px and below them on narrower screens. The page wasn't mocked in revision G: a short mock-up precedes its build. The empty cart keeps its compact notice of menu links (Theme settings > Cart: `gamma_empty_cart_menu`, `_en`, `_fr`).
5. The discount button is secondary. Native cart sections, section re-rendering, quantity rules, discount display, the note field and accelerated checkout stay; no new cart state.
6. `snippets/cart-summary.liquid` (`.cart-actions` at `:44-218`, the notice at `:255`), rendered by both drawer and page, takes a marked `part` parameter rendering either the actions and notice or the totals and checkout (everything when absent, so the cart page is unchanged), and `snippets/cart-drawer.liquid` renders the two parts in the scroller and the pinned summary. These two marked edits, and the docking threshold in the existing marked drawer edits (M38), are justified because CSS can't reorder them without breaking reading order; everything else is scoped CSS and the existing marks in `snippets/cart-products.liquid` and `snippets/cart-summary.liquid`.
7. Edge cases: mixed in-stock and backordered lines, several notices on one line, discounts and compare-at prices, long French product and option names, more than 50 lines, the note open, the empty cart with and without its menu, the drawer at 320 px and docked at 1440 px.

### Acceptance criteria

- [x] In the drawer the total and Payer stay visible while the lines, note and discount scroll, at every width and at 200% zoom.
- [x] Line notices keep their order under their line; remove is a named 44 px button; the stepper is 52 px.
- [x] Quantity changes, removal, discounts, notes, Quick Add into the cart and the checkout handoff behave as before.
- [x] The revamp checks pass on the nine-line test cart, a one-line cart and the empty cart, page and drawer.

### Verification

`feature/design-cart` (T10, `6c40706`) and `feature/design-controls` (T29, `152ed8a`): the original rendering, which the revamp replaces in place.

`feature/revamp-cart` (T39), integrated as `8030111`, whose tree `e911b73` passed `npm run check:all` (no Theme Check errors, 52 known Horizon warnings, 59 tests); its theme files are those reviewed at `783e17d`. Passed on Gamma-Dev in both languages from 320 to 1920 px and at 200% zoom, on the nine-line, one-line, 51-line and empty carts: the drawer's summary pinned whenever it fits below the header and reachable when it doesn't, including after a resize, zoom or discount with the drawer open (Chromium, Firefox and WebKit); no horizontal scroll at 320 px; quantity, removal, note, discount (valid and invalid), Quick Add into the cart and the section re-render with unique IDs; the checkout handoff without submission; keyboard order; forced colours; cart render time no slower than `927b82d` (31 against 33 ms on nine lines); Impeccable's detector, polish and harden with nothing to change. Drawers dock beside the page from 1294 px, so the page beside the 34rem drawer stays at least 750 px wide (M38). Accepted limitations: the theme editor check is Chris's and still open; the cart page's phone LCP and blocking time are later than `927b82d`, a gap already on `dev` (the branch matches `dev`); the empty cart's render time can't be read with the lab script; when the summary is taller than the drawer allows (400% zoom), the keyboard scrolls it with Page Up or the arrows; Horizon's note and discount toggles keep their "+" when open, and its drawer slides under reduced motion. Kept on Gamma-Dev: the order discount code `REVAMPCART10` (until 2027-03-01). Plan: [revamp-cart.done.md](../revamp-cart.done.md).

## G29 — Home page

**Priority:** P3. **Status:** Implemented for the original rendering (T11); revamp built on `feature/revamp-home` (T37) and integrated into `dev` on 2026-12-07 by the merge `156154f`; the hero's ad (T66) by `bf0b89b`. **Dependencies:** G13, G15, G19, G25, G36, G37. **Rows:** T11, T37, T66.

Within one screen the home page says that Location Gamma sells, rents and repairs equipment, offers search, and leads to each of the three; then it shows what's current.

### Requirements

1. The look is B's home with revision G's notes (`mock/g/after/home-*.png`): section headings on the thin rule, one card system and one gap.
2. Default order: the hero, the doors (G36), current promotions, products, the editorial panels and the partner brands band (G41); sections stay merchant-ordered. Ad bands (G37) go where Chris places them in the theme editor once their content exists; Primary gets none until its product, copy and photograph exist (Q38).
3. **Hero (B).** A new Gamma section (Q48) replacing the `hero` section on the home template and keeping the heading and search blocks' IDs: the heading (the page's `h1`, display role, within 15ch) and the `gamma-search-entry` block (G13: 56 px, 2 px Coal border, Inter 17 px, its instruction in Ink 13 px) on Paper at the left, the photograph at the right, at least 520 px tall; on phones the photograph fills the hero behind the text, muted by the section's background at 85% (Chris, 2026-12-07). Its image is the LCP element, not lazy-loaded or faded, with `fetchpriority`. A missing image leaves Concrete under the heading. (Horizon's `media-with-content` stacks media first on phones and lacks the height, ratio and `fetchpriority`.) The 60% hero overlay goes with the old hero.
4. The header is solid on the home page: `enable_transparent_header_home` stays off (`sections/header-group.json`), and the header's `gamma_home_heading` setting (marked in `sections/header.liquid`) stays off on the home page so the hero's heading is the `h1`.
5. Promotions (`sections/gamma-promotion-home.liquid`): the Concrete band with the section heading ("Promotions en cours", its count and "Tout voir"), then G25's framed promotion cards in the product grid's columns, 20 px apart; on phones the carousel shows two cards from the page margin, 12 px apart. A single campaign takes the feature card; the section disappears when none is live. It keeps its campaign-level reads, lifecycle, index ordering, expiry guard (`assets/gamma-hide-at.js`) and enumeration limits.
6. Products: the section heading with count and "Tout voir", then cards.
7. Editorial panels (`blocks/gamma-editorial-panel.liquid` in Horizon's `section`): two framed panels (1 px Frame, 2 px) 20 px apart on Paper, each with 16:9 media, heading, lede and one secondary button (the rental button uses the rental site settings); panel labels only where they inform.
8. Home text stays merchant content translated in Admin (G15).
9. Edge cases: no live campaign, one campaign, campaigns without artwork, long French headings, a missing hero image, the hero moved or removed, a slow or unavailable rental service, and the theme editor's reordering.
10. **Hero ad (T66).** The hero's "Show an ad" setting (off by default) adds one ad (G37) as a static block with every ad band setting except the desktop height. From 750 px it fills the right column at the hero's height (at least 520 px, 600 px below 990 px) and the photograph shows muted behind the text unless "Photo behind the text (desktop)" is off; below 750 px it follows the text and the photograph stays the phone background. Fetch priority: the photograph when it shows on desktop (the ad's art eager and low), otherwise the ad's desktop art, with the phone photograph eager without high priority (Chris, 2026-12-08).

### Acceptance criteria

- [ ] The hero, doors, promotions, products and panels render in the approved order and roles in both languages, with no ad band in the template until its content exists (Q38); the header shows its search icon, not a second field, on the home page.
- [ ] The promotions section shows only live campaigns in the index's order, hides expired ones on loaded pages and disappears when none is live.
- [ ] The hero's image is the page's LCP element and isn't lazy-loaded or faded; LCP on the home page isn't slower than at `927b82d`.
- [ ] The revamp checks pass on the French and English home pages.

### Verification

`feature/design-home` (T11, `6ec0787`): the original rendering, whose promotions section, editorial panels and section heading block the revamp keeps.

`feature/revamp-home` (T37), merged by `156154f`, rendered on `6ae4aac` and `7a99c5f` in French and English: hero, doors, promotions, products and panels in that order at 320 to 1920 px, the header's search icon and no ad band; from 750 px text and photograph side by side at least 520 px tall, on phones the photograph muted behind the text (heading at least 13.35:1); the hero photograph is the LCP element at 320, 390, 768 and 1440 px, eager with `fetchpriority="high"` and no fade; the home page preloads the `h1` font's face as well as the body font's (Chris, 2026-12-07), and cold-load CLS from the hero is 0 at 1440 and 768 px; at 200% zoom on a 390 px window the heading keeps its words whole. Expired campaigns drop out of a loaded page and the section hides when none is live. `npm run check:all` passed on `49b3a77` with the 53 known warnings and 31 tests. Open: LCP and the Liquid render median against `927b82d`, and Impeccable, in the batch's final review. [revamp-home.done.md](../revamp-home.done.md).

`feature/hero-ad-band` (T66), merged by `bf0b89b`, rendered on `6b75013`, `491f6de` and `c02db8b` in French and English: the hero's ad shows every ad band setting group, fills the right column from 750 px and follows the text on phones; the photograph is muted behind the text or hidden by the setting; one `h1`; without an ad the hero is unchanged. LCP and fetch priority as requirement 10 says at 390, 768 and 1440 px, CLS 0 at 390 and 1440 px; at 768 px 32 quiet cold loads per state showed no hero shift. Open: the STIHL badge in the hero, and the performance check in the batch's final review.

`fix/hero-phone-image-size`, merged by `eadca79`: the hero photo is fetched at half the viewport's width on phones, where it sits washed behind the text; the home page's phone LCP went from 8.2 s back to 4.5 s against 4.0 s at `927b82d` (lab, 4× CPU). The batch's final review on `ad861c3`: Liquid render medians 24–43 ms above `927b82d` on the home pages (the status row 16–25 ms, the split hero 16–19 ms, the mega menu 6–8 ms, the doors 6 ms); home CLS 0. With T70's fallback fonts (`5751f3b`) the hero heading may wrap differently until Oswald arrives when a line nearly fills its box (up to 0.0326 at 320 px in French), and its blocks move when first paint comes before the hero is parsed (touch, unthrottled: up to 0.0238). Impeccable: the heading's descenders touch the next line's capitals at line height 1, and the hero ad's red button in the phone hero is against M13; both are Chris's decisions.

## G31 — Business-information pages

**Priority:** P3. **Status:** Implemented for the original rendering (T13); revamp built on `feature/revamp-business-pages` (T54) and integrated into `dev` on 2026-12-07 by the merge `3a98671`. **Dependencies:** G15, G16, G17, G25, G38. **Rows:** T13, T54.

About, contact, service, warranty, FAQ, policy and rental-terms pages build trust and answer practical questions. They read like the rest of the revamped storefront.

### Requirements

1. Revision G didn't mock these pages: a short mock-up of the contact page and one long-text page precedes the build.
2. Page titles in the page-title role; prose in the reading role (17 px at 1.65 within 64ch); body headings by level in the section and group roles, with `h4`–`h6` in bold body text; fine print as before.
3. Contact page: the details and hours (G38) as a plate, departments as framed cards, the map (G17) in a framed tile, and the form with one primary button.
4. Tables follow the specification table: labels in the label role, values in body text, 1 px Frame rules, no shading; T13's phone layout stays.
5. One disclosure style (`snippets/gamma-disclosure-row.liquid`) for FAQ, warranty and policy rows and the product information rows: group-role titles at 20 px on Frame rules, 44 px or taller.
6. The leaf-blower comparison page keeps its authored content in the new roles.
7. Page bodies stay merchant content; styles apply to the rich-text output and existing blocks through `assets/gamma-page-content.css` (loaded on every page and policy) and `assets/gamma-branding.css`, changing the original panel and disclosure rules in place. No Horizon file is edited.
8. Edge cases: long tables on phones, pages without a lede, documents in one language, a holiday-hours notice, maps off, an empty FAQ topic.

### Acceptance criteria

- [ ] About, contact, service, warranty, policy, rental-terms and FAQ pages share the title, prose, heading, table, disclosure and plate treatments.
- [ ] Hours, map, directions and the contact form behave as before.
- [ ] The revamp checks pass on those pages.

### Verification

`feature/design-business-pages` (T13, `dea3530`): the original rendering, with 32 approved FAQ entries on Gamma-Dev and Primary.

`feature/revamp-business-pages` (T54), merged by `3a98671`, rendered on `e6eb9b8` in French and English at 320 to 1920 px and 200% zoom: the contact page's details and hours in a Paper plate with the Coal top edge, framed department cards and map, 2 px radii throughout; the business pages share the page title, the 17 px reading prose within 672 px, the heading roles (`h4`–`h6` bold at the reading size), tables with 13 px Ink column labels on Frame rules and the phone layout, and Oswald 20 px disclosure rows at least 46 px tall; no overflow. Open: a contact form submission, a one-language document and an empty FAQ topic, and the render medians and Impeccable in the batch's final review. [revamp-business-pages.done.md](../revamp-business-pages.done.md).

## G36 — Home doors

**Priority:** P3. **Status:** Built on `feature/home-doors` (T52) and integrated into `dev` on 2026-12-07 by the merge `c5061ce`. **Dependencies:** G15, G25. Gate 2 feature F5. **Rows:** T52 ([home-doors.done.md](../home-doors.done.md)).

The home page shows at its front door the three things Gamma does, buy, rent and repair, as photographs a customer can follow.

### Requirements

1. Under the hero, one to three doors, by default Acheter, Louer and Faire réparer. Each is one link holding its 3:2 image, title, one line and an arrow, named by its title; merchants set every image, title, line and link in the theme editor.
2. A door to another site (the rental catalogue) opens in a new tab and says so in hidden text. The Louer door's default destination is the rental site address for the current language from Theme settings.
3. A door without an image shows the empty state: a Concrete 3:2 tile with the Gamma monogram at 8% Coal and no words. On Primary at the soft launch, doors without shots 2 and 4 show it, and Louer uses an existing rental photo (Q38).
4. Prefer Horizon's `section` and its blocks: if a `group` can be one link containing its image and text with the frame from settings, use it; otherwise add a `gamma-door` theme block inside Horizon's `section`, which keeps the three-column layout and gap in section settings.
5. Look: three columns 20 px apart within the page margins, 40 px below the hero; each a Paper card with a 1 px Frame and 2 px radius, the image filling its tile from its Admin focal point, the body 16 by 18 px with the title in the group role at 26 px, the line in Ink 15 px and a 22 px arrow at the right. With a fine pointer, hover darkens the frame to Control, underlines the title (2 px) and moves the arrow 4 px over 160 ms; focus is a 2 px Coal outline 2 px out. On phones the doors stack 12 px apart as rows with a 120 px image (at least 96 px tall), a 12 by 14 px body and a 22 px title.
6. Images use `image_tag` with widths and `sizes` for a third of the page and 120 px on phones, lazy-loaded below the hero.
7. Holds for missing images, long French lines, one or two doors, an external link, 200% zoom and the theme editor.

### Acceptance criteria

- [ ] Images, titles, lines and links change from the theme editor with no code change; empty images show the monogram state.
- [ ] Each door is a single link with a name that includes its title (and the new-tab note where it applies).
- [ ] The revamp checks pass on the home page with zero, one and three images.

### Verification

`feature/home-doors` (T52), merged by `c5061ce`, rendered on `6ae4aac` and `7a99c5f` in French and English: each door is one link named by its title and line (with the new-tab note for the rental site, which opens in the current language), with no heading; the product card's 3 px Coal top line and frame, turning Gamma Red with the title underlined, the arrow moving 4 px and the image zooming on hover, still under reduced motion; three columns 20 px apart at 1440 px, rows with a 120 px image at 390 px, and the image above the text at 200% zoom on a 390 px window; the phone image sized for its cover crop (720w at density 2); one to four doors and zero to three images without overflow; the monogram tile without an image. `npm run check:all` passed on `7a99c5f` with the 53 known warnings and 31 tests. Open: the Liquid render median against `927b82d`, and Impeccable, in the batch's final review.

`feature/brands-page` (T68): the Buy door links to the brands page (G40), `/pages/marques` on `/` and `/en/pages/marques` on `/en`, which Gamma-Dev redirects to `/en/pages/brands` because its base language is English; its title and line are unchanged.

## G37 — Ad band

**Priority:** P3. **Status:** Built on `feature/ad-band` (T53) and integrated into `dev` on 2026-12-07 by the merge `5521594`; the home hero hosts its ad since T66 (`bf0b89b`). **Dependencies:** G25; G19 for Brand badges. **Rows:** T53 ([ad-band.done.md](../ad-band.done.md)), T66.

Chris can place any number of distinct ads on any page, each set on its art like a printed plate, within the design language. Each band is independent of every other.

### Requirements

1. A `gamma-ad-band` section usable on every template and in every section group except the header group, any number of times. Each instance takes its styles from its own settings through custom properties on its element, never from another instance or a page-specific selector. Chris places bands in the theme editor; Primary gets none until an ad's product, copy and photograph exist (Q38, Q51).
2. Its only blocks, in any order: an ad heading (`_gamma-ad-heading`, private to the ad), Horizon's `text` block and Horizon's `button` block (label, link, primary or secondary style).
3. The ad heading block: the heading, its role (display, or the page, section or group heading roles), the display size step (S, M or L), the semantic level (`h2` by default), a Brand reference (the `brand` metaobject) with a toggle for its badge, and a category line with its toggle. When the badge or category shows, the heading's accessible name includes them.
4. **Art:** a desktop image and a phone image (falling back to the desktop image), each cropped around a focal point set on the ad (horizontal and vertical position, 0–100%, for desktop and for phones), defaulting to the image's Admin focal point; or colour only, with no art.
5. **Stage:** height or ratio for desktop (small `clamp(320px, 26vw, 420px)`, medium `clamp(420px, 34vw, 520px)` as mocked, large `clamp(520px, 42vw, 640px)` (Q51), 16:9 or 21:9) and for phones (4:5, 1:1 or 3:4; default 4:5); the background colour behind the art (default Concrete); the content inset for desktop (16–80 px, default 40) and phones (12–40 px, default 20).
6. **Copy:** position on a 3 × 3 grid for desktop and for phones (default bottom left); text alignment (follow the position, start, centre or end); text width (16–40 rem, default 34); text colour.
7. **Backing:** a colour with opacity for desktop and another for phones, each off when empty, using Shopify's `color` setting with `alpha: true` (as Horizon's overlay colour does), so there's no separate opacity setting; padding for each (default 28 px desktop, 20 px phones).
8. **Frame:** the plate frame with its 3 px Coal top line, on by default.
9. **Foot strip:** on or off; two facts (label and text, translatable) and a third cell with a label (default "Conseils" / "Advice") and the store's phone from `shop.phone`; empty facts aren't rendered.
10. **Spacing:** padding above and below (Horizon's spacing settings).
11. Look: within the page margins, the stage filled with the art and the copy set on it as if printed: the kicker (Brand badge and category, Inter 15 px semibold), the heading (display role by default, model codes at the chosen step), text 17 px within 36ch, and a button with an 18 px arrow. The foot strip is Coal with cells like the status row: labels Paper 74% at 13 px, values Paper 15 px semibold, 14 by 40 px cells with Paper 24% rules; below 990 px the cells stack as rows with the value at the end. The mock's address parameter `?gm_ad=<position>,<light|dark>,<s|m|l>,<phone position>,<backing>,<phone backing>` shows the settings (backing such as `coal@80`).
12. A new section, because Horizon's `hero` and `media-with-content` have one alignment for every width, no phone position, an overlay over the whole stage rather than a backing behind the copy, and no frame or foot strip, and Horizon's `section` has no phone image or position. It reuses Horizon's `text` and `button` blocks and renders `snippets/gamma-ad-plate.liquid`. A private ad block (`_gamma-ad`) renders the same snippet with the same settings and blocks, except the desktop height and the padding, so another section such as the home hero (T66) can show an ad; when its host asks, the plate fills the host's height from 750 px (fill-height mode), keeping the phone format below it. The ad band section never uses that mode. No script.
13. The art is a `<picture>` with the phone source below 750 px, `image_tag` widths and `sizes` for the page width, `object-position` from the focal point, and eager loading only when the section is among the first two on the page.
14. Text contrast is measured on the actual art at each width; where it's below 4.5:1 without backing, backing is required and recorded as a content rule.
15. Holds for busy or light art without backing, colour only, no blocks, a heading only, two instances on one page with different settings, the band in the footer group, long French copy at 320 px, 200% zoom and the theme editor.

### Acceptance criteria

- [ ] Two instances on one page, and one in a section group, render independently with different settings in both languages.
- [ ] Every setting above changes the rendering as specified at desktop and phone widths; positions and backings apply separately per device.
- [ ] With backing on, text against the backing measures at least 4.5:1; the heading's accessible name includes the brand and category when shown.
- [ ] The revamp checks pass with the art present, colour only, and the foot strip on and off.

### Verification

`feature/ad-band` (T53), merged by `5521594`, rendered on `de1cfb6` and `4843399` in French and English at 320, 390, 768 and 1440 px with test instances never committed: every setting group changes the rendering (heights, phone ratios, insets, positions and backings per device, text widths, frame, display sizes); the art keeps its custom focal point; text on the backing at least 4.95:1; the heading's name includes the brand and category; the foot strip's facts, « Conseils » and the `tel:` link; two instances and one in the footer group render independently; long French headings stay inside the copy box and the phone number on one line at 320 px. The section's eager art only among the first sections. `npm run check:all` passed with two `UnusedDocParam` warnings on the plate snippet, accepted by Chris until T66 passes those parameters. Open: the fill-height mode (T66), the empty-phone foot strip, the render medians against `927b82d` and Impeccable.

`fix/ad-plate-narrow-screens` (T69), merged by `1d1beba`, rendered on `ee5a342`: at 200% zoom on a 390 px window the foot strip's phone number stays whole inside the plate, and in forced colours the display heading's backplate stays off the category line. [ad-plate-narrow-screens.done.md](../ad-plate-narrow-screens.done.md).

`feature/hero-ad-band` (T66), merged by `bf0b89b`: the home hero renders one ad from the same block and plate as the section, with the fill-height mode and an optional fetch priority; the ad band section's output is unchanged, and its block's colours are scoped by section and block ID.

## G40 — Brands page

**Priority:** P3. **Status:** Built on `feature/brands-page` (T68) and integrated into `dev` on 2026-12-12 by the merge `3e15288`. **Dependencies:** G12, G25, G31, G36, G39 (the brand filter), G41. **Rows:** T68 ([brands-page.done.md](../brands-page.done.md)).

The home page's Buy door leads to a page showing what Gamma sells: each brand it sells online, with links into that brand's products, then the partner brands band.

### Requirements

1. A page, « Nos marques » / "Our brands", on a `page.brands` template: the page's title and body on the page margin (a page header block in Horizon's `section`), a brand directory section and a partner brands band (G41). The Buy door (G36) links to it in place of the Tools & equipment collection.
2. The directory lists the Brand entries chosen in its settings, in Chris's order. A brand shows only when its entry is active and its `collection` points to a published collection with products (Q68); otherwise it's skipped.
3. Each brand shows its name as a heading, its logo (`logo`), its brand collection's image and description, and links (Q67): the brand collection with its product count; each category collection from the directory's category list that holds the brand's products, filtered to the brand with Search & Discovery's brand filter; and its battery systems' collections. The brand's vendor is its brand collection's single vendor; a collection with several vendors gives no category links.
4. A filtered link shows only the brand's products in that category, with a removable brand filter. On Primary, S11's brand filter and the page's data (store data item 14) precede the release that carries the page.
5. The look is T67's approved direction (Q75): one brand per row, the logo as the brand's heading, and the page's title and body on the page margin; logos keep their manufacturers' colours as in G41 (M44).
6. Holds for brands without a logo, photograph, description, categories or battery systems, a Draft or empty brand, vendors with spaces, long French names at 320 px, 200% zoom and the theme editor. The page's Liquid render median is no higher than the Tools & equipment collection's.

### Acceptance criteria

- [ ] Only brands with products online show, in the chosen order, each with its photograph, line and logo or their fallbacks.
- [ ] Every link on the page lands on a non-empty list of that brand's products, filtered where it says so, in both languages.
- [ ] The Buy door links to the page, and the revamp checks pass on it.

### Verification

`feature/brands-page` (T68), merged by `3e15288` (tree `514411b`; `npm run check:all` passed on it, with an independent review, a re-review of its fixes and a separate hands-on pass), rendered on `8bc715b` and its fixes on `be0abc6` on Gamma-Dev in French and English: the directory shows the six selling brands in the chosen order, skipping a Draft Brand, one without a collection and one whose collection is empty, and renders nothing when none is left; every one of the 88 links per language lands on a non-empty list of that brand's products, the category links with a removable brand pill, OX Tools' vendor with a space included, and a multi-vendor collection gives no category links; the logo heading is named by the brand and the photograph and logo are hidden from assistive technology; the monogram tile, the name heading and the missing line hold; no overflow from 320 to 1920 px or at 200% zoom; the Buy door leads to the page in both languages. The page's Liquid render median is 141 and 128 ms against the Tools & equipment collection's 243 and 210 ms; CLS 0; phone LCP is the first brand's photograph, about 3 s later than the collection's text once the photograph is sized to its box. Open: the theme editor check, and on Primary the brand filter, the page and its data before the release that carries it. [brands-page.done.md](../brands-page.done.md).

## G41 — Partner brands band

**Priority:** P3. **Status:** Built on `feature/partner-brands-band` (T67) and integrated into `dev` on 2026-12-11 by the merge `ca2a924`. **Dependencies:** G25. **Rows:** T67 ([partner-brands-band.done.md](../partner-brands-band.done.md)).

A band of the manufacturers Gamma works with, including brands it rents or services but doesn't sell online, such as Kubota and Rhino.

### Requirements

1. A `gamma-partner-brands` section usable on every template and in every section group except the header group, any number of times, each instance with its own heading and its own ordered choice of Brand entries (up to 50).
2. Each brand shows its `logo` uncropped in a box of fixed height, or its name where there's no logo. A brand with a `website` links to it in a new tab and says so in hidden text (Q69); one without isn't a link.
3. With no heading, the list is still named for assistive technology; with no brand to show, the band renders nothing. Nothing in it moves on its own.
4. The look is T67's approved spec strip (Q75): a Concrete band with the heading and an optional line in a rail beside equal ruled cells of logos, which keep their manufacturers' colours (M44). The home page shows one band after the editorial panels, last before the footer.
5. Holds for missing logos and websites, Draft entries, many brands, long French headings at 320 px, 200% zoom and the theme editor; CLS from the band is 0.

### Acceptance criteria

- [x] Two bands on a page and one in a section group render independently in both languages.
- [x] Linked logos open the manufacturer's site in a new tab and are named with the brand and the new-tab note; unlinked ones take no focus.
- [x] The revamp checks pass on the home page with the band.

### Verification

`feature/partner-brands-band` (T67), merged by `ca2a924` (tree `5d241bb`), rendered on Gamma-Dev's development theme in French and English: two bands on a page and one in the footer group rendering independently; logos linking to each language's manufacturer site in a new tab, named with the brand and the new-tab note, with text-only brands left out of the Tab order; an unnamed band's list named "Partner brands"; Draft, deleted and empty choices rendering nothing; five, four and two columns from 320 to 1920 px and at 200% zoom without overflow; rules and focus visible in forced colours. The band's Liquid render is about 4 ms, with no difference in the home page's render median, phone LCP or bytes, and its CLS is 0 in every load of the layout shift sweep. Impeccable found nothing in the band. `npm run check:all` passed on that tree with the 52 known warnings and 59 tests. Open: the theme editor check, and Primary's Brand data and logos (S10). Accepted: each cell draws its own frame instead of rules on the grid's edges, so short rows close cleanly.
