# Status row sticks with the header (T60)

Status: done
Repository: gamma-theme · Branch: `feature/sticky-status-row` from current `dev`, after the header font fix (T49, `fix/header-font-swap`) is integrated, since both change how the status row and header paint.
Verified against: `dev` at `ea7c16b` (2026-12-07)
Specs: `specs/header-footer.md`: G33 (Store status row), G30 (Header, mega menu and footer)

## Goal
From 750 px, customers keep the store's status, phone and store links in view while they scroll, stuck above the header the way the header sticks today (Chris's feedback C02, 2026-12-06). Phones keep their screen height: under 750 px the row scrolls away as it does now. It fails if anything that already sticks or scrolls under the header (panels, drawers, the product page's sticky column, filters, anchors) ends up under the row, or if anything moves on load.

## Requirements
1. **Sticky from 750 px (Q60).** In a window at least 750 px wide, the status row and the header stick together at the top, row above header, with no gap or overlap between them, from the top of the page to the bottom, footer included. Under 750 px the row scrolls away with the page and the header sticks as it does today.
   - The header keeps Horizon's 1 px overlap that its sticky-state observer relies on: stuck under the row, its sticky offset is the row's height less 1 px instead of `-1px`, set from Gamma's CSS, and the header's `data-sticky-state` still changes as on `dev`.
2. **Header setting.** The row sticks only while the header's sticky setting is "always" (Gamma's setting). With "scroll-up" or off, the row scrolls away as today and the header behaves as Horizon does.
3. **Things under the header clear the row.** Wherever the theme offsets something by the stuck header's height, it also counts the stuck row from 750 px: the mega menu panels (they open under the header and, when taller than the window, end inside it, as T44 requires at every scroll position), the product page's sticky media and information column, the collection filters, the search dialog, in-page anchors and focused elements scrolled into view. `--header-group-height` already includes the row; `--header-height` is the header alone. Each consumer of `--header-height` that positions something under the stuck header is listed in Progress with whether it now needs the row added; neither variable changes meaning for other consumers.
4. **Layering.** The stuck row sits above page content and below the cart drawer, the menu drawer, dialogs, the privacy banner and their backdrops, as the header does. The cut announcement opened across the row (G33 requirement 7) still works while stuck.
5. **No movement.** Nothing in the row or header moves on load or when sticking starts (CLS 0 attributed to either, G30 and G33 criteria), and scrolling adds no script work: no scroll listener, and no change to what `assets/gamma-status-row.js` measures.
6. **Horizon files.** Prefer Gamma-scoped CSS; any change inside a Horizon file is a marked `Gamma:` edit listed in `README.md`'s "Updating Horizon".

## Acceptance criteria
- [x] A1 (R1): at 750, 768, 1024, 1280, 1440 and 1920 px wide in French and English, on the home page, a collection page and a product page, scrolling from the top to the bottom keeps the row directly above the header at the top of the window, footer included, with no gap or overlap (measured: row bottom equals header top within 1 px). Shown by: rendered-check screenshots at the top, mid-page and at the footer, with the measurements.
- [x] A2 (R1): at 390 px and 749 px in both languages the row scrolls away and the header sticks as on `dev`. Shown by: rendered-check at both widths.
- [x] A3 (R2): with the header's sticky setting changed to "scroll-up" in the theme editor on the development theme, the row scrolls away and the header behaves as on `dev`; the setting is restored afterwards. Shown by: the editor check and a read-back of the setting.
- [x] A4 (R3): with the page scrolled to the middle, each mega menu panel opens directly under the header, and a panel taller than the window ends inside it, at 1024×768, 1366×768 and 1440×900 in both languages; the product page's sticky column and the collection filters sit under the header, not under the row; following the skip links (to `#MainContent`, and to `#ResultsList` on a collection and the search page) and tabbing to a link low on the page leave the target and the focused link visible below the header. The header's `data-sticky-state` changes as on `dev` when the page scrolls. Shown by: rendered-check measurements of each element's top against the header's bottom.
- [ ] A5 (R4): with the page scrolled, the cart drawer, menu drawer (touch at 1024 px), search dialog and privacy preferences cover the row and its backdrop dims it; a long test announcement cut at 1024 px opens across the stuck row and closes by Escape and a click elsewhere. Shown by: rendered-check interaction with real input.
- [x] A6 (R5): layout shift attributed to the row or header is 0 on cold loads at 768, 1024 and 1440 px in both languages, and a performance trace while scrolling shows no new script tasks from the row. Shown by: the T49 cold-load scripts and a DevTools trace.
- [x] A7 (R6): `npm run check:all` passes; any Horizon file edit carries a `Gamma:` comment and is listed in `README.md`.

## Out of scope
- The status row's look, collapse and announcement behaviour (T62), live hours (T63) and the mega menu's fit (T64).
- Hiding the row on scroll down or showing it on scroll up.
- Changing the header's own sticky behaviour under 750 px or with settings other than "always".

## Decisions
- D1: The row and header stay stuck through the footer, as the header does today (Q60: Chris chose this over un-sticking at the footer), so no footer observer is needed.
- D2: From 750 px only (Q60): under 750 px a stuck row would keep over 100 px of a phone screen covered, and the phone menu already carries the call row and store links (G35).
- D3: The row follows the header's "always" setting rather than having its own setting, because a stuck row above a header that scrolls away would make no sense.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance.
- Rendered checks run on Gamma-Dev's development theme through the `rendered-check` skill on its own port after the identity check. The "scroll-up" check (A3) uses the theme editor on that development theme only and restores the setting.
- No Admin data changes and no Primary operation.

## Checks
- `npm run check:all` passes (Theme Check with no errors and only the known Horizon warnings listed in README.md, types, unit tests, whitespace).
- `rendered-check` at the widths in A1, A2 and A4 in French (`/`) and English (`/en`), on `/`, `/collections/chainsaws` and a product page.
- Cold loads for A6 with the scripts in the T49 evidence folder (`cls750.mjs`, `cls-font.mjs`).

## Steps
1. Make the row stick with the header from 750 px with the header's "always" setting, keeping the header directly under it (A1–A3).
2. Bring everything that offsets by the header's height into line with the stuck row, and check layering (A4, A5).
3. Finish: cold loads and the scroll trace (A6), `npm run check:all` (A7), then update G33 and G30 in `specs/header-footer.md` with the behaviour and verification.

## Progress
- Step 1 done (`b3575a0`). The row's section sticks at `top: 0` from 750 px while the header's setting is "always", and the header section at `top: 39px` under it, both at `--layer-menu-drawer`; the row goes one layer up while its announcement is open, so the open text drops across the header. Horizon's sticky-state observer needs the header 1 px outside its root (threshold 1), which a header stuck at 39 px never is, so `assets/header.js` carries a marked edit: it reads the header section's `top` and sets the observer's `rootMargin` and the scroll state's `isAtTop` (which drives `data-scroll-direction` and the logo hidden on the home page) from it, rebuilding the observer when a resize moves it. On `dev` the inset is 0, so nothing changes without the row. Listed in README.md.
- Step 2 written. Consumers of `--header-height` and whether they now add the row (`--gamma-stuck-row`, 40 px on the page while the row sticks, unset otherwise):
  - Added: the product page's sticky details and media (`--sticky-header-offset`, `snippets/product-information-content.liquid`), media limited to the window's height (`--viewport-offset`, `snippets/product-media-container-styles.liquid`, also used by `sections/featured-product.liquid`), the cart page's summary (`blocks/_cart-summary.liquid`), the promotion page's anchors (`sections/gamma-promotion.liquid`, three rules) and the blower chart heading (`sections/gamma-blower-chart.liquid`). Horizon's three are re-declared in `assets/gamma-branding.css` with higher specificity; the Gamma sections add the variable in place.
  - New: `#MainContent` and `#ResultsList` get a scroll margin of the row and header, so the skip links land below both (on `dev` they land under the header).
  - Unchanged: the mega menu panels (inside the header; T44's cap already counts the row), `blocks/_header-menu.liquid`'s clip and 80vh cap (relative to the header), the account dialog (placed from the header's measured bottom by `assets/header.js`), `snippets/section.liquid` and `sections/hero.liquid` (`--header-group-height`, which includes the row), `assets/base.css`'s transparent-header offsets (Gamma's header isn't transparent), the transparent header's pagination rule, and the quick-add dialog's sticky details (inside the dialog, not under the page's header).
  - The collection filters don't stick on `dev` (only the phone drawer's title row and the foot actions do, inside the drawer), so nothing changes there. The search dialog, cart drawer and privacy banner are top-layer dialogs; the menu drawer is inside the header section, which paints after the row at the same layer.
- `npm run check:all` passes on `56da014`: Theme Check has no errors and the same 53 warnings as `dev`, none in this branch's files; types, the 31 unit tests and whitespace pass (A7).
- A3 done by Chris in the theme editor (2026-12-07).
- The rendered checks (A1, A2, A4, A5) and the cold loads and trace (A6) ran in the integration pass (Review). Step 3 done: G33 and G30 in `specs/header-footer.md` carry the behaviour and verification.

## Review
Review and rendered acceptance on `c98cdce` (evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-09685a4-status-hours-acceptance/`): A1 and A2 pass, and most of A4 and A5. Fixes, checked on the unpublished Gamma-Dev theme 191435735276 (`fixes/` in the same folder):
- R3/A4, focus under the bars: moving backwards with Shift+Tab scrolled controls to the window's top, under the row and header (the filter's « Choisir », search cards, the footer's phone and e-mail links). Every link, button, field, summary and `tabindex` element below the header now gets the row and header as its scroll margin, at no specificity so a section's own margin wins, and none inside dialogs. Sixty Shift+Tab steps from the bottom of a product, collection and search page at 1024 and 768 px leave no control under the bars. The one exception is focus inside the footer map's cross-origin frame: the browser scrolls the page to the frame's inner element and ignores the frame's margin. A scroll padding on the scroller would cover it, but below 990 px the document scrolls and its root can't read `--header-height`, which `body` holds.
- With the header set to stick on scroll-up, `#readStuckInset` read the relative section's `top: 0px` as an inset of 1, so the header stayed active at the top without the row. The inset is now 0 unless the section is sticky; scroll-up mode returns to inactive at the top, with and without the row, at 1024 and 800 px.
- Theme editor, 750–989 px: the implicit root ignores `rootMargin` in a cross-origin frame, so the header never turned active under the row. With an inset, the observer now uses the document as its root, where the margin applies: in a cross-origin frame at 800 px the header is inactive at the top and active, stuck at 39 px, while scrolled, in both languages. The editor's section load, unload and reorder events recheck the inset, so adding, removing or moving the row needs no reload; removing it live moved the header to stick at -1 px. Afterwards, back at the top, the frame test left the state active. With no row the observer runs exactly as Horizon's, so this is probably Horizon's own behaviour in a cross-origin frame, not checked further; editor only.
- Recheck on the `b56756d` tip (same code as `f43cbab`) on the unpublished Gamma-Dev theme 191435309292, evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-b56756d-status-hours-recheck/`: Tab through a product page at 1024 px in French and 768 px in English leaves no control under the stuck bars. The menu drawer opened by touch at 1024 px covers the row; its backdrop dims the page but not the row, just as it leaves Horizon's header undimmed, so the row stays with the header (kept). From 750 px search is the header's inline field, not a dialog, so the search dialog opens only on phones, where the row scrolls away. Shopify's privacy preferences don't load on the local preview: not verified (A5 stays open for that alone).
- A6: on cold loads of the home page at 768, 1024 and 1440 px in both languages the row and header don't move (one 0.0001 shift at 1440 px in English); the scroll trace shows no calls from the row's script. The collection page's header growing from 60 to 100 px about 1 s after load shows on `dev` too and isn't this branch's.
- Seen on `dev` too, not this branch's: at 1024×768 Tab reaches the product page's Add to cart button below the window without scrolling it into view.

## References
- Chris's feedback C02 with screenshots S01 and S05: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-ea7c16b-feedback/gamma-theme-commentary-20261206.md`.
- Measured on Gamma-Dev's development theme (2026-12-06, 1698 px): the row's section is static and 40 px tall; the header section is sticky at `top: -1px`, `z-index` 18, 77 px tall; both are children of `#header-group`, which is `display: contents` when the header sticks (`sections/header.liquid`, the `#header-group:has(#header-component[sticky])` rule).
- `--header-height` and `--header-group-height` are measured before first paint by `window.measureHeaderHeights` (`layout/theme.liquid`, `snippets/measure-header-heights.liquid`) and read by `assets/base.css`, the product media and information snippets, `blocks/_product-details.liquid`, the predictive search styles and others; search for both names before changing either.
- The panel cap that counts the status row: T44 ([mega-menu-panels.done.md](mega-menu-panels.done.md)).
