# Phase 5 — Business content and location

The home, footer and information pages, the store hours and the maps.

## G15 — Home, footer and information pages

**Priority:** P2. **Status:** Implemented. **Dependencies:** G02, G03, G04, G07, G09, G10, G13. **Rows:** T15 (the leaf-blower chart); the rest built on `feature/business-pages` before the branch table.

Customers understand the business, reach the right department and see the service and policies behind a purchase. Staff keep those details, policies and documents consistent in both languages without changing theme code.

### Requirements

1. Template and section-group text is English, the primary language, with French as theme-content translations (decision 2026-11-06). Shopify keeps those per theme, so each new theme registers them: read its `translatableResources`, confirm each source is unchanged and call `translationsRegister` with the source's SHA-256 as the digest. `url` settings are translatable, so language-specific external links can differ per language. Content is approved by its owners (Q08, open).
2. Home: G13's hero and search field, then the featured products under an `h2`, then `gamma_intro`, the introduction in a group 66% of the page wide on larger screens and full width on phones.
3. Footer: a group with the logo, newsletter heading and native sign-up, Facebook and Instagram, and native payment icons (named by the block's hidden label); `gamma_visit` with the business name, address and `tel:`/`mailto:` links in the same tab, plus G16's hours and G17's map; and `gamma_menus_shop` / `gamma_menus_info` with the footer menus and G03's overrides. Menu headings stay blank so Horizon shows the translatable menu titles and names each `nav` (decision 2026-11-06). Powered-by is off; `footer-policy-list` stays native for G05's consent-reopening link.
4. Contact page: the title, `gamma_business` (`gamma_business_row` > `gamma_business_details` > `gamma_business_contact`, with G16's hours in the details and G17's map beside them), the page body, then the native form ("Send" / « Envoyer », French labels « Courriel »), with Shopify's delivery and spam protection. The form's phone pattern is removed, a fix for Horizon 4.4.0.
5. Department cards stay in the contact page body (decision 2026-11-06): `.display-card-table` and `.display-card` lay out as a wrapping grid of Paper cards with a 1 px Frame border (T54), from `assets/gamma-page-content.css`, which G31 loads on every page.
6. The Policy block shows the selected `warranty_policy` or `return_exchange_policy` entry (warranty first if both are set), headed by its name or an override, as a section or as a collapsible row in Horizon's accordion markup. A missing, draft or unselected entry renders nothing but editor guidance; the setting stores the entry handle. Consecutive collapsible Policy blocks form one list with dividers, each row labelled by its translatable entry name and no empty heading left behind. Product pages share the policy rendering with G07, so both state the same terms. Warranty information, including the approved new and used distinctions, comes from these entries, and the `warranty` page lists them (built from them since G31).
7. Newsletter, payment and social content reflect configured services; credit documents use their existing destination, and a new credit-data process is out of scope.
8. **Leaf-blower chart** (T15; deferred and optional for launch, decision 2026-11-06). The page `using-gas-leaf-blowers-in-montreal`, « Règlements sur les souffleurs à feuilles à Montréal et environs » / "Leaf-blower bylaws in and around Montréal", uses `page.leaf-blower-chart` with a short intro as its body. It renders a `blower_bylaw_chart` entry: an as-of date and three ordered lists of `blower_bylaw` entries (19 Montréal boroughs, 14 other island cities, 11 off-island municipalities; L'Île-Dorval is left out). The lists give group and order, so there's no `group` or `intro` field; entries are English with French translations. Layout: the « À savoir » / "Good to know" fine print (as-of date in bold, the recheck advice, not legal advice, the power-tools line), links to the groups, then from 990 px one table per group (Municipality, Gas, Allowed season, four hour columns, Rule with an asterisk on power-tool rows, Bylaw linked in a new tab with the fine muted, and notes) and below 990 px a disclosure per municipality with its gas status under the name. Hours and fines format per language (« 7 h à 19 h », "7 a.m.–7 p.m.", « 1 000 $ »). All 44 rows link their bylaw; the research is rechecked before each spring and fall. It's authored content, not a comparison tool.
9. Upstream behaviour recorded and left unchanged: Horizon's menu block names its `nav` only when the heading is blank; footer utilities don't wrap at 200% text; the contact form's email error reference, fixed input IDs and placeholder-only visible labels; sign-up messages aren't scoped to one block.
10. **Revamp.** The home page becomes B's split hero with the doors (G36) and ad bands (G37) under it (G29). The footer becomes the spec plate at page scale: Concrete between a 3 px Coal top line and a Coal closing strip, the store's contact, map and hours first, no logo and no empty band (G30, Q42). English text on French pages is translation content under [Store data and content for the revamp](design-language.md#store-data-and-content-for-the-revamp).
11. Headings, landmarks, telephone and email links, no-JS output and zoom stay usable.
12. Edge cases to cover: missing documents, empty page content, unavailable images, long department details, invalid form input and unpublished resources.

### Acceptance criteria

- [ ] Home, footer and information pages contain approved bilingual content and working destinations.
- [ ] Warranty and document links show the approved policy/language/version without unsupported promises.
- [ ] Native contact/newsletter validation and confirmation behavior works; real customer messages are not used for testing.
- [ ] Department, comparison, password and generic page content has correct assignments and responsive presentation.
- [ ] Merchants can edit, reorder and save the intended content through supported editor tools.
- [ ] Home, footer, contact departments and policy/comparison pages follow the specified hierarchy and remain readable with complete bilingual content at mobile widths and zoom.

### Verification

`feature/business-pages`: checks passed with the seven known Horizon warnings. Against `shopify theme dev`, `/` and `/en` in Chromium and Firefox at 320–1440 px, 200% text, text spacing and forced colours showed no overflow and localized links; G13 and G14 unchanged; footer accordions, tab order, focus, hCaptcha on first interaction and the three phone formats (without submitting) passed. 1,024 product-information rows, 14 of them policies, rendered identically before and after the shared snippet; axe reported only the approved Gamma Red buttons and heading levels inside policy text; script tags unchanged and CLS at most 0.01. Open: a rendered check of the French theme text; theme-editor add/remove/reorder/save and policy selection; the consent-reopening link (the privacy banner isn't served through the proxy); valid contact and newsletter submissions (need approval); Safari/WebKit, NVDA and VoiceOver and real devices.

T15 (`feature/leaf-blower-chart`, `6914ccd`, merged 2026-11-27 as `4cc8292`; evidence in the design-review folder `2026-11-27-97735ce-leaf-blower-chart`): checks passed; French and English at 320–1440 px, open rows and 200% zoom without overflow or clipping; keyboard, forced colours and Lighthouse accessibility 100 desktop and 97 mobile, failing only the footer's 17 px phone link. Content is loaded on Gamma-Dev and Primary. Open: L'Île-Bizard–Sainte-Geneviève's hours (the ordinance isn't online), the Dollard-des-Ormeaux and Longueuil minutes, and Westmount's promulgation notice.

Prototype: the old home, header and footer groups, contact, `page.warranty-info`, password and leaf-blower templates, with fixed policy handles and department cards from `assets/custom.css`; the compositions and card treatment are kept, fixed handles became typed policy references, and English text in template settings, which needed merchant translation, is now registered theme-content translation.

## G16 — Regular and holiday hours

**Priority:** P2. **Status:** Implemented. **Dependencies:** G02, G03, G15. **Rows:** none; built on `feature/store-hours` before the branch table.

Customers plan a visit from the schedule that actually applies, holidays included, and every placement shows the same one. Staff prepare dated exceptions ahead of time and use an override when needed.

### Requirements

1. One selection serves every placement (contact page, footer, status row): a usable enabled override, then the applicable dated exception, then the regular-hours entry; without a usable one, customers see the localized contact message. The override applies regardless of dates and stops when cleared, set to Force off or Draft (Q04).
2. Theme settings > Store hours holds the Regular hours and Override pickers (`metaobject_type: "store_hours"`); Regular hours defaults to the `regular-hours` entry, which exists on Primary and Gamma-Dev.
3. A usable entry is published, has Force off not `true` and has all seven days. Booleans are true only when `.value == true`; true, false, absent and null are distinguished.
4. An exception's window runs from `display_start` (inclusive) to `display_end` (exclusive), or seven days without an end; an end without a start, a reversed window or an empty day is ignored with an editor note. Instants are compared absolutely and authored in the store's time zone, so selection is language-independent and DST-safe (Q04). A window selects a timetable; it doesn't say whether the store is open this minute.
5. Overlapping exceptions: the shortest window wins, then the later start, then `system.handle` A–Z. There is no priority field and no Sunday highlight (Sunday isn't highlighted) (Q04).
6. A dated exception must show its enabled notice: without one the contact message replaces an undated holiday timetable, and a notice without a digit raises an editor warning to state the affected dates.
7. Enumeration is complete or it fails safe: if the unpaginated loop returns 50 entries, exceptions can't all be checked and customers see the contact message (an override still applies), with an editor warning from 45. Draft entries are excluded from the loop and `values_count`, so expired exceptions are archived by setting them to Draft.
8. Selection uses render-time `'now'`; a loaded page keeps its schedule and cached pages update when Shopify renders them again (Q04).
9. The content interface is the `store_hours` metaobject: `name`, `monday` through `sunday`, `show_holiday_hours_notice`, `holiday_hours_notice`, `highlight_monday` through `highlight_saturday`, `force_off`, `display_start` and `display_end`. Gamma-Dev's definition matches Primary's (19 fields, public storefront read, publishable and translatable); the shop time zone is America/New_York.
10. The table shows the notice above a captioned seven-row table (`th scope="row"`); highlighted days are bold Gamma Red with an inline bar and visually hidden "(changed hours)" / « (horaire modifié) » text, not colour alone. Day and hours stack below a 16rem container; long translated values and closure text stay legible. Full and compact layouts: compact in the footer's `gamma_visit`, full in the contact page's `gamma_business_details`, beside G17's map slots. No JavaScript.
11. **Revamp.** Today's value from the selected entry appears in the status row on every page (G33), and the table is restyled in both placements (G38). Every entry writes a closed day exactly « Fermé » / "Closed", which the status row reads as closed (G33), and English open days as "7 AM to 5 PM" (Q35).

### Acceptance criteria

- [ ] Regular, manual and automatic modes follow the approved precedence and date rules.
- [ ] Seven day values, notices and supported highlights render correctly in both languages and placements.
- [ ] Boolean/null, overlap, exact-boundary, invalid-data and incomplete-enumeration cases have deterministic fallbacks.
- [ ] Timezone/DST authoring, compact layout, accessibility and editor controls pass actual Shopify checks.
- [ ] Any approved schema extension is defined, populated and verified before the renderer relies on it.
- [ ] Contact/footer placements, full/compact tables, highlighted days and notice placement stay legible with long translated day values and closure text.
- [ ] The status row and both hours tables show the same selected entry.

### Verification

`feature/store-hours`, against `shopify theme dev -e dev` with temporary Gamma-Dev entries (since deleted): 27 fixed-instant cases passed (overlap and tie order, exact start and end seconds, the seven-day default, reversed and end-only windows, Force off true and false, drafts, notice off, blank and undated, both 2027 DST changes and the St-Jean/Canada Day boundary); 51 published entries fell back to the contact message, 49 published with 32 drafts evaluated normally; a real entry starting three minutes ahead switched footer and contact page together on reload. Both languages and placements rendered identically, the fallback in both, with no overflow at 320–1440 px and 200% zoom. Open: theme-editor settings, block add/remove/reorder and design-mode notes; screen readers; Firefox and Safari; Admin date-time authoring around DST; Primary's configuration and bilingual holiday content, including dated notices for upcoming holidays.

Prototype: `blocks/hours-table.liquid` read `store_hours` through `force_hours`/`default_hours` pickers with automatic exceptions and `regular-hours`, defaulting missing ends to seven days; precedence and authored schedules kept, while typed access, overlap order and date semantics were redesigned (the first match won, boolean checks were ambiguous and it read an absent `highlight_sunday`).

## G17 — Maps, directions and activation

**Priority:** P2. **Status:** Implemented. **Dependencies:** G02, G05, G15. **Rows:** none for the block, built on `feature/maps` before the branch table; T42 (per-range previews, below the cut line).

Customers find the store and start directions in their preferred service, with the address, a static map and directions useful at once, even when the interactive map can't load. The interactive map loads only under the visitor's control, so the page avoids needless remote requests.

### Requirements

1. Map choice (Q03, decision 2026-11-08): turning maps on or off applies to every map and persists on the device (`localStorage` `gamma-map:choice`), and other tabs follow. Without a choice, maps load automatically, once near the viewport, when Shopify reports preferences permission, and turn off when it's withdrawn. Turning maps on needs no Shopify permission; turning them off overrides it. This is the only consent logic: G05's native privacy stays authoritative.
2. The `gamma-map` block's settings: the uMap map ID, address, show address, show directions, desktop and mobile images, desktop and mobile aspect ratios (image, 1:1, 4:3, 16:9), Horizon's width options and a maximum width of 120–480 px, with no Gamma-specific defaults. The maximum stops at 480 px because uMap folds its tile credits under its ? control only up to that width.
3. Static output works without JavaScript and makes no third-party request: the art-directed image (lazy outside the first two template sections), a linked `© OpenStreetMap` credit in its corner with no setting to remove it, an optional address line, and Google (`https://www.google.com/maps/dir/?api=1&destination=`) and Apple (`https://maps.apple.com/?daddr=`) directions built from the address (Q03). The credit hides while the interactive map shows.
4. With a map ID and scripting, the whole image is a button marked by a white chip, icon and “Show interactive map” (icon only below 15rem); without an image a text button replaces it. The credit link is a sibling of that button. The active map has a 2rem white close button in its top-right corner to turn maps off; a failure shows its message and Try again below the map, and the image or text button also retries. Status and Try again don't shift the page; an invalid ID hides the controls and the theme editor says why.
5. The iframe sits in a `<template>` without `src`, titled with the address, `referrerpolicy="no-referrer"`, `sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"` and `allow="fullscreen"` only. Its URL is built once on the fixed origin `https://umap.openstreetmap.fr` from a validated ID (`slug_number`) and language (`en`/`fr`), with only zoom and full screen: every optional control, Print included, is set off explicitly, since uMap 3.8 shows “More controls” otherwise, and `moreControl` isn't sent.
6. Each attempt has a 20-second limit (Q03), fails at once when offline, is cancelled with its listeners and timer by turning off, retry or removal, and ignores late events. Automatic loading waits while focus is in the map box and never moves focus unless the focused control disappears; Try again takes focus only after an attempt the visitor started. The status region announces the visitor's own actions and every failure. One page-level controller holds the observer and the permission, `pageshow` and `storage` listeners for all maps.
7. Placements: on the contact page `gamma_business_map`, a 55% column after `gamma_business_details` in `gamma_business_row`, with a 4:3 map up to 480 px; in the footer a square `gamma_map` up to 180 px after `gamma_hours` in `gamma_visit`. Both use the store's uMap map and address, with the address line hidden beside the adjacent text.
8. Static images are previews without uMap's buttons, uploaded to Primary and Gamma-Dev before launch acceptance (Q03, S10); today's `carte-statique-*` screenshots are provisional. `scripts/generate-map-previews.mjs` (see the README) reads the Map blocks of the theme named after the repository and branch, read-only, and saves a 3× lossless PNG of each map at its block's largest box size in `docs/map_previews/`; the block draws it at that size, centred, so narrower boxes crop it as they crop the live map.
9. Accepted limitations: OSM's standard tiles have no high-density version, so previews and the live map show enlarged zoom-14 tiles on 2× and 3× screens; uMap's ? control expands on hover only; without a static image, a map that loads automatically moves the content below it; where the footer column is under 180 px (about 129 px at 1024 px) the map takes the column's width; at 160 px (320 px at 200%) the footer's existing groups are 16 px wider than the viewport with or without maps.
10. **Revamp.** The map sits in a framed 2 px tile on the contact page and in the footer, and Itinéraire is also in the store-links menu (G34). The brief's per-range preview test is T42, below the cut line; today's previews are on Gamma-Dev and reach Primary as a content step.
11. An iframe load event proves a document loaded, not that every remote tile or marker succeeded.

### Acceptance criteria

- [ ] Static maps/contact/directions work in both languages, at narrow widths and without JavaScript.
- [ ] No external map request precedes the approved activation condition.
- [ ] Activation, session/multiple-instance behavior, retry, disable and privacy withdrawal follow the agreed policy.
- [ ] Frame title, URL encoding/validation, focus/status and editor lifecycle are correct.
- [ ] Merchant map/dimension/image controls remain usable and do not introduce overflow.

### Verification

`feature/maps`, against `shopify theme dev -e dev`: checks passed with the seven known Horizon warnings. Chromium passed no-JS output without third-party requests; no map request before a click, an on choice or permission; activation by click, tap, Enter and Space, with the credit link not loading the map; the focus rules; automatic loading, withdrawal, a later grant, remembered choices, turning off from either map and another tab following; the 20 s timeout, Try again, offline and cancellation; removal and reinsertion; an invalid ID; attribute escaping; the loaded map in `/` and `/en` without Print or More controls and with credits under ? at 370 and 343 px; both directions services; sizes of 370×277 (contact), 180×180 (footer) and full width up to 480 px on phones with no overflow at 320–1440 px; axe with no violations; forced colours; CLS at most 0.0005. Previews matched the live embed within 1 CSS px at 480–129 px. Firefox passed opt-out, failure, cancellation, cross-tab, activation, turning off and persistence. Open: theme-editor add/remove/reorder/save and settings changes (needs an admin session); Firefox navigation and Safari/WebKit; back/forward-cache restoration; NVDA/VoiceOver; touch devices and real iOS/Android directions, including an iOS release before 18.4; uploading and selecting the generated previews.

Prototype: `blocks/map-block.liquid` combined static images, dimensions, map ID, Google/Apple directions and a session cookie for all maps; that foundation and the remembered workflow are kept, while double-escaped URLs, untitled frames, fixed widths, unbounded loading and a noscript iframe that bypassed activation were not.
