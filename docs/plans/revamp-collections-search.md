# Collections and search: finishing the revamp (T36)

Status: draft
Repository: gamma-theme · Branch: `feature/revamp-collections-search` from `dev` at `327b27e` (13 signed commits to `2c8466b`, never pushed; checked out in the worktree `.claude/worktrees/revamp-collections-search`). It continues after the header search fix (T43) is integrated, rebased onto `dev` first.

## Goal
Collection, search and collection-list pages should carry the revamp around the new card (G26), as the rest of the storefront does. The branch has code for every G26 requirement. An independent review and a rendered check on 2026-12-04 found four defects, a handful of smaller corrections and some deviations from G26, which Chris approved the same day (Q46). This plan finishes the branch, runs its checks and records it.

## Requirements
1. **Search dialog hover (G26).** On a fine pointer, a product result's second image stays inside its tile on hover, at every width.
2. **Filter drawer and vertical filters (G26).** No divider rule shows above or on any framed filter or sort control, in the phone drawer or in the vertical filters.
3. **Pagination on phones (G26).** On a paginated collection, every page link fits at 320 and 390 px with no sideways scrolling, keeping the 52 px squares; the list wraps and centres when it must.
4. **Collection cards (G26).** The collection list page's cards keep their frame, Paper fill, Control hover and contained image. Collection cards whose border setting is "none", and "Collection list" sections placed on other pages, keep Horizon's look, and those sections follow their own Columns setting.
5. **Collection list titles (G26).** Titles in the group role at its line height of 1.15, also when they wrap.
6. **Keyboard parity in the dialog.** A result reached by Tab gets the same Coal ring and red frame as one reached with the arrow keys, with no second outline.
7. **Hover only where it exists.** The dialog's hover styles apply only to devices that hover with a fine pointer, as the product card's do.
8. **Small radii.** Horizon's extra-small radius (grid-density toggle, image filters, slideshow controls) follows the theme's 2 px card radius, like the small, medium and large ones; the home carousel's controls are checked after the change.
9. **Rental results say they open a new tab.** Each rental result's accessible name ends with "(opens in a new tab)" / « (s’ouvre dans un nouvel onglet) »: "{{ title }}, rental details (opens in a new tab)" / « {{ title }}, détails de location (s’ouvre dans un nouvel onglet) », matching the promotion links' wording.
10. **Drawer close buttons.** The close-button fix this branch carries from T34 reaches the cart drawer (including the empty cart's button), the pickup drawer and the chat drawer; each looks and works as G25's icon buttons do.
11. **Search with no results (Q47).** Below the compact notice and the rental search link, the page lists a curated collection titled « Produits populaires » / "Popular products", with no code change. It's named in Theme settings as Horizon's empty-state collection. The search dialog's opening list reads the same setting, so it shows that collection's first four products under the same title.
12. **Code hygiene.** Remove the rules that never apply. The collection list template takes the Frame colour from the palette setting, not a hex. Comments follow AGENTS.md's voice. README's "Updating Horizon" lists the Horizon selectors and template values this branch relies on.

## Acceptance criteria
- [ ] A1 (R1): hover captures of a product result at 1440 and 640 px show the hover image within the tile's bounds (on `2c8466b`: 143 × 143 px over a 119 px tile at 1440 px, the whole row at 640 px).
- [ ] A2 (R2): no rule above or on a framed control in the filter drawer at 390 px or the vertical filters at 1024 px, French and English (on `2c8466b`: a 1 px rule at Coal 10 % on each control's top edge in the drawer).
- [ ] A3 (R3): with a collection template switched to pagination in the local preview only (never committed), page 4 of a long collection at 320 and 390 px shows every item with no sideways scrolling.
- [ ] A4 (R4): the collection list page unchanged from `2c8466b`; a "Collection list" section added on a page follows its Columns setting and shows unframed cards when its border is "none" (theme editor, Chris, or a local template edit not committed).
- [ ] A5 (R5): collection list titles compute line height 1.15 at 390 and 1440 px, French and English.
- [ ] A6 (R6, R7): in the dialog at 1440 px, Tab and arrow-key selection look the same; with touch emulation at 1024 px no hover style sticks after a tap.
- [ ] A7 (R8): the grid-density toggle measures a 2 px radius on a collection at 390 and 1440 px; the home carousel's controls look right at 390 px.
- [ ] A8 (R9): the accessibility tree names a rental result with the new-tab text in both languages.
- [ ] A9 (R10): the cart drawer (with items and empty), pickup drawer and chat drawer at 390 and 1440 px show framed 44 px close buttons that close the drawer and return focus.
- [ ] A10 (R11): at 390 and 1440 px in French and English:
  - the search page with no results shows the notice, the rental search link, then « Produits populaires » / "Popular products" with its products, with no sideways scrolling;
  - the dialog's opening list shows the collection's first four products under its title.
- [ ] A11: G26's acceptance criteria in the development plan, and revamp checks 1–5, 7, 8 and 9 on the pages in Checks.
- [ ] A12 (R12): `npm run check:all` passes; README lists the branch's Horizon dependencies.

## Out of scope
- Horizon's search dialog behaviour that G13 documents as native (the Clear button's debounce, failed requests leaving old results, the combobox semantics); the `h4` that Horizon's product grid uses for the fallback list's title after the page's `h1`.
- Changes to filters' data or the collections themselves (Admin).

## Decisions
- D1: Chris approved on 2026-12-04 the dialog's tiles from 750 px with rows on phones, the rental results on the sale card's plate with an outlined « Location ↗ » / "Rental ↗" badge, and the short « Tout voir » / "See all" link on the switch's line, named « Tout voir en location » / "See all rental results".
- D2: The fixes are Gamma CSS and the branch's own files. R4 follows Horizon's own pattern for a border set to "none" and scopes the column minimum to the main collection list; no new Horizon file edit.
- D3: G14's text in the development plan is updated for the 1:1 contained tile, the badge and the new link label.
- D4 (Q46, Chris, 2026-12-04): these deviations from G26 stand as built and are recorded in G26:
  - the dialog's smaller type (titles 15 px Coal, prices 20 px and 18 px on phones, the placeholder 16 and 12 px);
  - the collection list's frame without the plate's top edge, with a Control hover, square contained images and titles in the group role at every width;
  - the 280 px minimum for the medium card size only;
  - Horizon's 75 % dimming of the other filter summaries;
  - T34's drawer close-button fix carried here (R10);
  - curly quotes in five Horizon English strings;
  - the Clear button's `flex-shrink: 0`, which works around a Horizon defect present in the baseline.
- D5 (Q47, Chris, 2026-12-04): the curated collection in R11, as content. Naming it changes `config/settings_data.json`, committed with this branch. The setting stores the collection's handle, so each store shows its own collection with that handle. Without one, Horizon falls back to today's « Produits » list.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance. The session starts in the main checkout (`gamma-theme`, on `dev`) and does all of the branch's work in `.claude/worktrees/revamp-collections-search`, where the branch is checked out: edits, commits, the rebase, checks and `shopify theme dev` run from there, and the main checkout stays on `dev`, untouched. Rendered checks on Gamma-Dev's development theme through `rendered-check` on port 9293 after the identity check; serving this worktree uploads its files to that theme, so say which tree it holds when you stop. On Gamma-Dev, create Q47's collection: handle `produits-populaires`, French title « Produits populaires », English title "Popular products" in Translate & Adapt, and eight available products. That's an Admin write allowed under the allowance and reported. On Primary the collection is created with the same handle and the products Chris chooses, as a content step of the release that carries this branch. Impeccable: check `telemetry status` first. Detect, audit, critique, polish, harden and adapt are allowed on these pages. Never run init, shape, extract, document, world, live, hooks, pin, the storage verbs, login, health or telemetry on. A paginated template for A3 or an added section for A4 stays local and is never committed.

## Checks
- `npm run check:all` passes (Theme Check with no errors and only the known Horizon warnings in README.md, types, unit tests, whitespace).
- Rendered on Gamma-Dev from this branch, French (`/`) and English (`/en`), at 320, 390, 750, 768, 1024, 1280, 1440 and 1920 px: the six collection templates (general `/collections/chainsaws`, a brand, a type, a power source, brand and type, brand and power source), the collection list (`/collections`), the search page with results (`/search?q=GTA`) and without (a query confirmed empty in each language: Gamma-Dev's `s5-proof-special` and `s5-proof-pickup` fixtures match nonsense such as « zzqxwv »; "kxqzvbnmwpl" returns nothing in French), and the dialog's opening list and four states (both, sale only, rental only, rental failure with the request stubbed).
- Interaction: filters, sorting, infinite scroll (the card subgrid after a page is appended), back navigation with active filters, Quick Add, swatches (`t8-fixture-swatches`), localized media (`t8-fixture-localized-media`); G14's change, shorten, clear and close cases.
- Edge cases: a collection with a missing image in the list, long French titles, an empty collection, one filtered to nothing, two columns at 320 px, the campaign callout.
- `performance-check` against `927b82d` on a collection and the search page; Impeccable's polish, harden and detector on the finished pages; theme editor check (Chris).

## Steps
1. Rebase onto current `dev` (never pushed); `npm run check:all`.
2. R1–R5 and R10's check; A1–A5, A9.
3. R6–R9 and R12; A6–A8, A12.
4. R11: the collection on Gamma-Dev and the setting; A10.
5. The full checks (A11), the finishing passes, and the development plan: G26's status, "Verification" and acceptance, G14's text, Q46's deviations recorded in G26, the T36 row.

## Progress
Steps 1–4 done: rebased onto `dev` at `6d25681`; R1–R12 fixed; the Gamma-Dev collection and the setting in place. A1–A10 and A12 pass (evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-05-e52b924-collections-search/`).

Step 5 in progress. Done: G14's and G26's requirement text; revamp check 1 (204 captures, both languages, all eight widths, no overflow; the clipping the log flags is the integrated card's image placeholder titles and Horizon's known cases), 200% zoom at 1440 and 768 px, the four dialog states and G14's change, shorten, clear and close cases, the interaction list (filters, sort, infinite scroll with rows aligned after the append, back navigation, Quick Add, swatches, localized media) and the edge cases; check 7's Liquid medians against `927b82d` (collection 234 against 203 ms, the difference in `dev`'s header since the baseline, the collection section 135 against 127 ms; search 188 against 200 ms); check 8.
Remaining: revamp checks 2 (200% at 1280 and 390 px), 3 (keyboard-only pass), 4 (reduced motion, forced colours), 5 (contrast of the new pairs: rental badge, pagination, collection list frame), 7's CPU-throttled traces on a collection, 9 (Impeccable polish, harden and detector on saved snapshots: run against the live preview, the detector times out); G26's verification and status, the T36 row, and 6 (theme editor, Chris).

Notes:
- Gamma-Dev's primary language is English, so its `produits-populaires` collection is titled "Popular products" with « Produits populaires » as the French translation; on Primary the base title is the French one.
- Every English nonsense query on Gamma-Dev matches `s5-proof-special`; the quoted query `"qqjjxxvvbb"` returns nothing and is the English empty case.
- Horizon keeps focus in the dialog's field and turns Tab into arrow-key selection, so a result link only takes keyboard focus when moved there by script; A6 checked both paths.
- The chat drawer has no theme close button (Inbox draws its own inside `shopify-chat`), so R10 reaches the cart and pickup drawers only. The pickup drawer was checked on a variant with pickup stock.
- A2's vertical filters, A3's pagination and A4's added section were checked with local template edits on the preview, reverted afterwards.

## References
- Review evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/` (`t36-review.md` W1–W13; `t36/` captures, `w2-before.json` and the probe jobs `t36/jobs-t36*.json`; `t36/detect/`; `findings.md` #37b and #42–#49).
- W1: Horizon's dialog cards position the hover image against the card (`snippets/predictive-search-products-list.liquid:60,76,104`, `snippets/resource-card.liquid:231,279-284`); the branch pads the card, so the media box needs to be the positioning context (`assets/gamma-branding.css:361` on the branch).
- W2: the branch's `content: none` (`assets/gamma-branding.css:1412-1414`) ties Horizon's rule in `blocks/filters.liquid:1059-1066` and loses; `:1080-1083` outranks it from 750 px.
- W3: nine 52 px items need 468 px against 358 px at 390 px.
- W4: Horizon always adds `border-style` to collection cards (`snippets/collection-card.liquid:45`); the frame rules (`assets/gamma-branding.css:281-306`) and the 280 px auto-fill (`:296-300`); Horizon's pattern for "none" is in `snippets/accordion-styles.liquid:25`.
- Dead rules `:1420-1422` and `:1428-1430`; Tab parity at `:399`; dialog hover rules `:423-425`, `:458-460`; the hex at `templates/list-collections.json:94`; comments at `:1080-1081` and `:338`; the extra-small radius token in `snippets/theme-styles-variables.liquid:448` beside the mapped ones (`assets/gamma-branding.css:54-56`); the rental label key `gamma_rental.card_label`, matching `gamma_promotion.new_tab`; drawer close-button rules `:1311-1328`.
- Development plan: G26, G14, G13, G25.
