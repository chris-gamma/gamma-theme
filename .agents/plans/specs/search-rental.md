# Phase 4 — Search and rental discovery

The home search field and the rental results beside the store's own.

## G13 — Home search entry

**Priority:** P1. **Status:** Implemented. **Dependencies:** G03, G06. **Rows:** none for the home field, built on `feature/home-search` before the branch table; the header variant came with T35, and T43 fixes its touch layout.

Customers who know what they want start searching straight from the home page. The field is another way into the header's search dialog, so they never type twice or learn a second set of result interactions.

### Requirements

1. The `gamma-search-entry` theme block is a valid GET form to Shopify's search route with a real label, `options[prefix]=last` and a 44 px submit button. Its localized instruction precedes the input in reading order (and is its `aria-describedby`) and shows below the field in the theme's small text size. Without JavaScript, or without a usable dialog, it submits to the localized search page.
2. The first committed input of a query (typing, paste, replacement or finished IME composition) opens the header's native dialog (`#search-modal`) once Horizon's dialog and predictive search are ready. The exact text, caret and selection move into the dialog's input as one input event, so Horizon's search, results, keyboard navigation, focus return and `SearchUpdateEvent` run unchanged; the home field is then cleared. The block never runs a second request or result controller.
3. A query begun before the dialog is ready stays an ordinary form query until the field is cleared. Focus and script loading never open the dialog; Enter or the button with a typed query goes to the search page, and an empty submit opens the dialog. If the dialog fails to open, the field stays a form and an empty submit goes to the search page.
4. The field sits in the home hero below its heading: wide, rounded, with an integrated icon, a centred custom desktop width and a mobile width that fits its container. Field and instruction share one background colour and opacity setting (black at 60% by default) with white text and border, and merchants set the block's padding; the button and focus ring are styled inside the block, so the dialog is unchanged. Touch targets, narrow layouts and zoom stay readable. `templates/index.json` follows the published hero: both STIHL images, the slogan, then the field at 60% desktop width at the bottom of the image.
5. `#loadEmptyState()` in `assets/predictive-search.js` carries a Gamma change: it loads the empty state at once and skips it when a query is present, because Horizon 4.4.0's debounced reset cleared a returning visitor's typed query about 100 ms after initialization. Remove it once Horizon stops clearing the query.
6. Native issues recorded and left unchanged: the Clear button's 100 ms debounce can drop characters typed right after it; a failed predictive request leaves the previous results and count without an error; superseded requests aren't aborted at the network level; the combobox doesn't expose the highlighted result to screen readers (no `aria-activedescendant`, static `aria-expanded`, non-option listbox children) and Tab moves the highlight; the dialog has unused `on:click`/`on:keydown` handlers. A confirmed upstream defect is reported, and fixed only with authorization.
7. **Revamp.** The hero field becomes B's: 56 px, 2 px Coal border and 2 px radius, Inter 17 px, its instruction in Ink below (G29). The block gains a header variant (G30): typing there opens the header's search dialog with the query, as here, and the form submits to the search page without scripts. On the home page the header keeps its icon.
8. Edge cases to cover: a fresh first open, recently viewed state, and editor disconnect and reconnect.

### Acceptance criteria

- [ ] Home typing, paste and committed composition reach the shared dialog without losing or duplicating text.
- [ ] No-JS and missing-dialog forms navigate to correct localized search results.
- [ ] Clear, close, reopening and rapid requests cannot apply stale content or clear a newer query.
- [ ] Native focus, keyboard, search events and editor placement remain functional.
- [ ] The hero search field remains recognizable and readable over the configured image, including French text, mobile width and keyboard focus.
- [ ] The header variant hands its query to the search dialog and submits without scripts, with the same suggestions and keyboard behaviour as the home field.

### Verification

`feature/home-search` (from `ab697e2`): checks passed with the seven known Horizon warnings. Scratch harnesses on Horizon's real dialog and predictive-search modules passed in Chromium and Firefox (hand-off, paste, IME, selection, plain-form mode before load, submit races, empty submit, missing or failing dialog, reconnect, two blocks, no-JS, the header and home paths of U1). Against `shopify theme dev` on Gamma-Dev, French `/` and English `/en` localized and submitted to `/search` and `/en/search` with and without JavaScript; hand-off, results, arrow keys, Escape and focus return, a returning visitor typing at once, IME, touch emulation, 320–1440 px, 200% text, text spacing and forced colours passed in Chromium. Contrast over the hero at the default 60%: input text 8.4:1, placeholder 6.1:1, instruction 9:1, icon 9.2:1, field boundary 3.44:1 and focus ring 4.59:1 or better; at 50% the boundary fell to 2.96:1 against mid-tone pixels. Firefox scrolls horizontally at 320–375 px because of the footer copyright line and mobile-menu backdrop, with or without the block. Open: theme-editor add/remove/reorder/save; WebKit/Safari; real iOS/Android devices and keyboards; NVDA and VoiceOver; the French slogan (still English template text, to come through Translate & Adapt or G15); contrast with other hero images, a lower opacity, other colours or no border; and, not attributed to G13, keystrokes after closing the dialog with its close button (Chromium drops them, Firefox sends them to the closed input), to confirm with real input devices.

The header variant was integrated with T35 (`0f9a408`, 2026-12-03). T43 (`fix/header-search-overlap`) was integrated on 2026-12-05 (`403b8be`).

Prototype: `blocks/search-box.liquid` under the hero heading had the rounded field, icon, width, transparency and spacing and opened `search-modal`; the shared-dialog entry is kept, while its unconditional interception (no fallback without the modal) and the duplicate controller in a snapshot-only `assets/search-box.js` are not.

## G14 — Rental search integration

**Priority:** P1. **Status:** Implemented. **Dependencies:** G02, G05, G13. **Rows:** none for the search, built on `feature/rental-search` before the branch table; T48 opens the menu's rental links in a new tab (Q52).

Customers find equipment before deciding whether to rent or buy. The rental catalogue lives outside Shopify, so a separate, clearly labelled rental group in the search dialog and a link from the search page lead to the rental service, never to a Shopify purchase or booking.

### Requirements

1. Theme settings > Search holds `gamma_rental_search` (off in the schema) and `gamma_rental_site_fr` / `gamma_rental_site_en`; the theme's settings turn it on with `https://www.locationgamma.com/fr/` and `https://www.locationgamma.com/` (Q09). An address counts only as an https folder without query, fragment or credentials; otherwise that language gets no markup, script or request. No rental host is in code: the move to `locations.locationgamma.com` is a change of the two settings once that host serves the same WordPress structure (`wp-json/wp/v2/products` under each language folder, `?post_type=gamma_product&s=` search pages) and is verified (Q09).
2. Customer-initiated queries go out without a consent gate (decision 2026-11-05), without credentials or referrer, with redirects rejected.
3. The rental group follows the dialog input itself (input, finished composition, Escape, Clear, close), so it neither waits for nor depends on native results: 3–100 characters, 300 ms debounce, one request at a time, a 3 s timeout, a 256 KB limit enforced while streaming, four results through `_embed`, and a 20-entry, 5-minute in-memory cache. Requests pause after two failures (60 s), a 429 (Retry-After, 30–600 s) or a 401/403 (10 min); cancelled requests don't count. Changing, shortening, clearing or closing never shows stale results.
4. Titles are decoded once as inert text; links and images must be https on the configured origin, and links under the language folder. Images use the medium size, else the next uncropped size up to full, never WordPress's square thumbnail; they load as ordinary requests with `referrerpolicy="no-referrer"` because the image server sends no CORS header (browsers may send cookies they hold for the rental site; none are set for anonymous visitors), and a page stops requesting images after two fail with none loaded.
5. The group renders above `#predictive-search-results`, from `sections/predictive-search.liquid` and `snippets/predictive-search-empty-state.liquid`, with a fixed ID and morph's `data-skip-node-update`/`data-skip-subtree-update`, so native updates keep it intact.
6. Cards reuse the native result-card markup without price or purchase controls, on the sale card's plate (G26): full titles, each photo contained in the 1:1 tile, and in the price's place an outlined « Location ↗ » / "Rental ↗" badge. Each card's accessible name is « {title}, détails de location (s’ouvre dans un nouvel onglet) » / "{title}, rental details (opens in a new tab)". Rental pages and the rental search open in a new tab. The `h3` heading row holds a switch labelled by the heading and, on the right, the short « Tout voir » / "See all" link, named « Tout voir en location » / "See all rental results"; the failure state's link keeps its long label. Horizon's arrow keys reach the switch, link and cards without adding to native result counts or search events.
7. With the switch off, the catalogue isn't searched: a searchable query shows only the heading row, tighter, with a “See rental results” link to the rental search; turning it on searches the current query. The choice lasts for the tab (`sessionStorage`); Enter and Space on the focused switch are claimed before Horizon's document-level key handling.
8. Zero matches hide the group; while rental results show, native search's no-results block is hidden; a failure shows a short message with a rental search link.
9. The search page shows `gamma-rental-search-link` after the search header: a server-rendered link to the rental search for the terms (decoded from `search.terms` before `url_encode`), or to the rental site without terms.
10. A narrow Gamma change in `assets/predictive-search.js` makes Enter follow the highlighted item before Horizon's single-result shortcut (Horizon 4.4.0 opened the only native result even with a suggestion or rental card highlighted). Remove it once Horizon gives the highlighted item precedence.
11. Edge cases to cover: invalid JSON and missing images.

### Acceptance criteria

- [ ] Approved bilingual queries produce correctly labeled, usable rental results and full-search destinations.
- [ ] Native sales search remains usable during every external failure or delay case.
- [ ] Shortening, changing, clearing and closing queries cannot display stale rental results.
- [ ] Request/cache limits, safe text/URLs, keyboard behavior and narrow layouts pass focused and rendered checks.
- [ ] Actual endpoint/CORS checks confirm the configured service contract before activation.
- [ ] Rental and sale results are visually distinguishable, while image, text and status layouts remain coherent on narrow screens and with long French titles.

### Verification

`feature/rental-search` (from `4c43f1e`): checks passed with the seven known Horizon warnings. A harness passed 53 adapter checks in Chromium and Firefox. From the `shopify theme dev` origin on Gamma-Dev both browsers confirmed the live contract: CORS GETs without preflight, `X-WP-Total` readable, no cookie or referrer sent, four results of about 35 KB, anonymous CORS images blocked. Rendered checks in both browsers on `/` and `/en` passed the result combinations, native failures with rentals working, rental errors, timeouts and unsafe responses with native search unaffected, rapid and out-of-order requests, morphs, keyboard and Enter, G13's hand-off, IME, disabled and invalid settings, 320–1440 px, 200% zoom, forced colours, reduced motion and touch, with no axe violations and native timing and `SearchUpdateEvent` totals matching the disabled baseline; follow-ups covered the top placement, image boxes, the no-results block, the heading row, new tabs, the switch and its persistence. Open: Safari/WebKit, real iOS/Android devices, NVDA and VoiceOver, theme-editor setting changes and section add/remove/save, and enabling the integration on Primary.

Prototype: `assets/predictive-search-legacy.js` queried `wp-json/wp/v2/products` and the search header added a rental link; its abort tokens and text output are kept, while native-success coupling, unbounded media fetches, indefinite caching, debug logging and unvalidated destinations were redesigned.
