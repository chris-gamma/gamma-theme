# Header and status row: no shift on a cold load (T49)

Status: in review
Repository: gamma-theme · Branch: `fix/header-font-swap` from `dev`; it lands before the home page (T37), whose LCP check needs the font preload.
Verified against: `dev` at `ea7c16b`, the branch at `86cabb1` (2026-12-07)
Specs: `specs/header-footer.md`: G30 (requirement 10 and the "CLS 0 from the header" criterion), G33 (requirement 10 and the row's layout-shift criterion)

## Goal
On a cold load the status row and the header move after first paint, against G30's and G33's criteria; the review of 2026-12-04 measured 0.035 at 750 px in English. The body font's preload (`86cabb1`) removed the font-swap shifts. This branch also removes the shifts that remain, from the row's script settling its step and from the header just after first paint, so nothing in either moves. It fails, even with no shift measured, if it hides the row or header until a script runs, holds back first paint beyond R2's limits, or changes how either looks once loaded.

## Requirements
1. **Nothing moves (G30 requirement 10, G33 requirement 10).** On a cold load, nothing in the status row or header moves after first paint: not when a font loads, not when the row's script settles its step, and not the phone search icon as the rest of the header arrives. The menu and logo moving when first paint comes before the header is parsed are accepted (D8). This holds in the pointer layout and in the touch (drawer) layout, and Inter 400 is in use at first contentful paint.
2. **Page cost (D3).** The preload's measured phone cost is accepted. The rest of the branch adds nothing measurable to the home page's FCP or LCP: on the phone profile against the preload alone (`86cabb1`), on the desktop profile against `dev`.
3. **Same result, shown from the start.** Once loaded, the row (its step and cut) and the header look exactly as on `dev`, and the row keeps G33's behaviour (re-fitting when its width changes or fonts load; the cut announcement's disclosure). Their content shows from first paint, not hidden until a script runs, and without scripts both render as on `dev` (G33 requirement 11). Where the fix relies on a feature some browser engines lack, those engines behave as on `dev`.
4. **Horizon changes (D2).** Any change to or override of Horizon's behaviour is the least invasive that works, CSS or server-rendered initial state ahead of patching Horizon's JavaScript; it starts with a `Gamma:` comment inside a Horizon file, and README's "Updating Horizon" says what it is and what to check.

## Acceptance criteria
- [ ] A1 (R1): cold loads with the cache off, unthrottled and on the sweep's Fast 4G network profile (150 ms, 1.6 Mbps down, 750 kbps up): `/` and `/en` at 320, 390, 750, 768, 1024, 1280, 1440 and 1920 px with a pointer, and with touch at 320, 390, 768 and 1024 px; `/collections/chainsaws` and `/en/collections/chainsaws` at 390 px with touch and 1024 px with a pointer. In two complete runs, no layout-shift entry has a source in the status row or the phone search icon, header shifts are only the menu and logo shift D8 accepts (its largest per-load score reported, no larger than `dev`'s at the same width), and Inter 400 is loaded at first contentful paint in every load. Shifts elsewhere on the page stay out of scope, but one whose source no `dev` load shows is a failure. Shown by: the sweep's JSON for `dev` and both runs.
- [ ] A2 (R2): home page lab metrics with `lab-perf-cpu.mjs`, 10 runs at 4× and at 6× CPU. Under D9, the load-checked `86cabb1` and `dev` runs of 2026-12-07 (15:46–16:26) are reused; the branch is measured, then `86cabb1` once more as the drift check, and the reuse holds only if that check's medians fall within the earlier runs' spread plus 100 ms; otherwise `dev`, `86cabb1` and the branch are measured back to back, `86cabb1` at the start and again at the end. Phone (390 px): the branch's median FCP and LCP are at most the allowance above `86cabb1`'s. Desktop (1440 px): at most the allowance above `dev`'s. The allowance is 100 ms, or the gap between `86cabb1`'s two medians if that's larger. The report restates the accepted cost from these numbers. Shown by: the lab JSON and a summary like `lab-summary.txt`.
- [ ] A3: `npm run check:all` passes; the row's unit tests pass, and any exported function of `assets/gamma-status-row.js` that's added or changed has a test that fails without the change.
- [ ] A4 (R1): both A1 runs exercise each cause. The sweep records, per load, the row's container-query step and the step it settles on, and whether the header was completely parsed at first paint. They include loads where the two steps differ: today's French content does at 390 and 768 px, and a long announcement (about 120 characters, set only for the check and removed afterwards) at 390, 768 and 1024 px in both languages. They include loads where first paint comes before the header is parsed, at least one per language at a phone width with touch and one at 750–1024 px. Where a case doesn't occur on its own, the check makes it occur. No shift is attributed to the row or the phone search icon in these loads either.
- [ ] A5 (R3): after load (fonts ready plus a second), every A1 and A4 case matches `dev`'s within 1 px: the row's step and cut, the header's height, the menu's lines, and the boxes of the logo, menu, search field or icon, and actions. Resizing a loaded page from 1440 to 390 and back to 1440 px gives the same row steps as fresh loads at those widths. With the long announcement cut at 390 px, it opens and closes by click, Enter and Escape as on `dev`.
- [ ] A6 (R3): with scripts disabled, the row and header at 390 and 1280 px in both languages match `dev`'s screenshots. In WebKit (Playwright) at 390 px with touch and at 1280 px, in both languages, they settle as on `dev`, with no console error.
- [ ] A7 (R4): each change inside a Horizon file starts with `Gamma:`; README's "Updating Horizon" names every Horizon file, selector or behaviour the fix changes or overrides and what to check after an update; G30's and G33's records in `specs/header-footer.md` describe the preload, the accepted cost and the fix, and any statement the fix makes untrue (G30's "Horizon's JavaScript isn't edited", G33's "No Horizon file is edited") is corrected. Shown by: read-back.

## Out of scope
- Shifts the sweep attributes to the page below the header (up to about 0.21 at 390 px on the home page, unattributed; T37's performance check), unless this branch adds one (A1).
- Shifts after interaction or scrolling: menu panels, the sticky header, the phone menu, the open announcement.
- The header with the menu-rows setting off (Horizon's overflow list in the header), which the store doesn't use.
- Adding font faces or changing the fonts or their weights.

## Decisions
- D1: the body font's regular face is preloaded, guarded for system fonts, as a marked addition to the stylesheet snippet Gamma already edits, and that file's entry in README's "Updating Horizon" says so (done in `86cabb1`).
  - The bold face isn't preloaded: preloading it hid the header shifts only by delaying first paint past them, and blocking it changed nothing.
  - `font-display: optional` was tested and rejected: the row's script then settles on a different step with the fallback font, and the row and header still move.
- D2 (Chris, 2026-12-07): the script-caused row and header shifts are fixed in this branch too. This authorizes working around Horizon's overflow-list behaviour for the header menu, as AGENTS.md allows for authorized upstream workarounds: a `Gamma:`-marked change and a README "Updating Horizon" entry, the least invasive fix (CSS or server-rendered initial state) preferred over patching Horizon's JavaScript. Chris extended it on 2026-12-07 to the Horizon header code step 1 identifies (such as the phone grid's placement of the search icon by `:has(shopify-account)` in `sections/header.liquid`), on the same terms.
- D3 (Chris, 2026-12-07): the preload's cost to the home page's phone LCP is accepted: about 250–330 ms in the lab (medians of 10 runs, `dev` at `ea7c16b` against `86cabb1`: 4214 → 4458 ms at 4× CPU, 4194 → 4522 ms at 6×; FCP 3770 → 4034 and 3758 → 4068 ms), with none on desktop (2046 → 2076 ms at 4×, 3064 → 3052 ms at 6×). The comparison with `927b82d` is dropped: `dev` was already 240–280 ms above it on the phone. A2 guards against anything further.
- D4: the row's fix stays in Gamma's own files (G33 requirement 9) and keeps G33's compaction: the same steps after load as on `dev` for the same content.
- D5: shifts are measured in Chromium only (the Layout Instability API). A fix that works only in some engines is acceptable when the others behave as on `dev`; the report names any shift they keep.
- D6: the sweep adds touch loads, because real phones and tablets get the drawer layout from `sections/header.liquid`'s inline script (the earlier sweep had no touch, so its phone widths had the pointer layout), and a collection page, because the header and row are on every page.
- D7: if no fix meets A1 within A2's limits, stop and report the measurements to Chris before changing anything else.
- D8 (Chris, 2026-12-07): holding first paint until the header is parsed (`932ae5e`) is dropped: it stopped every header shift but delayed desktop FCP by 1.2–1.8 s. The row fix and the preload stay, and the phone search icon's placement is decided on the server so it doesn't depend on `shopify-account` being parsed. The menu and logo shift from a half-parsed header stays (up to 0.0134 at 1024 px unthrottled, 0.0027 on Fast 4G, on `dev` too). The row fix's phone LCP at 6× (+112 ms against `86cabb1`'s first median, +74 against its second) is within run-to-run noise and accepted if the final branch measures the same.

- D9 (Chris, 2026-12-07): A2 reuses the load-checked `86cabb1` and `dev` lab runs of 2026-12-07 (15:46–16:26) instead of measuring them again: the final branch is measured at 4× and 6×, then `86cabb1` once at each rate as a drift check. The reuse holds only if the check's medians fall within the earlier runs' spread plus 100 ms; otherwise A2 falls back to the full back-to-back comparison. Load is sampled around every sweep and lab pass, and a pass run under contention is rerun.

- D10 (Chris, 2026-12-07): to finish the stacked batch, the second full A1 run, the `dev` baseline sweep (and with it A5's and A6's comparisons with `dev`) and the A2 lab of the final branch are deferred to the batch's final review and to the home page revamp's performance check. A2's evidence here is the row fix alone (`c77ed53`, D8); the icon placement is server-rendered markup and CSS. A short targeted check of the branch covers the phone search icon and the row instead.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance.
- Rendered and performance checks run on Gamma-Dev's development theme through the `rendered-check` and `performance-check` skills, on port 9293 after the identity check. No Admin or Primary operation is needed.
- The long announcement for A4 is never committed and is removed afterwards; if it was set on the development theme, the report says so (Chris's own preview may be on port 9292).

## Checks
- `npm run check:all` passes (Theme Check with no errors and only the known Horizon warnings in README.md, types, unit tests, whitespace).
- Evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/<date>-<short-commit>-header-font-swap/`, starting from the scripts in `2026-12-06-86cabb1-header-font-swap/`.
- Sweep (A1, A4, A5): `a1-sweep.mjs`, extended with the touch loads, the collection page, the row's two steps, whether the header was parsed at first paint, and the settled layout. Run it on `dev` once and on the branch twice.
- Causes (step 1): `diag.mjs`, and `diag-block.mjs` with `BLOCK=<URL pattern>`.
- Lab (A2): `lab-perf-cpu.mjs` with `CPU=4` and `CPU=6`, 10 runs of `/`.
- Scripts disabled and WebKit (A6): loads with script execution off in Chromium; Playwright WebKit.

## Steps
1. Confirm each remaining shift's cause before changing anything: block `overflow-list.js`, record what's parsed at first paint, and confirm or rule out the first-paint explanation for the menu and the phone search icon. Record the causes in Progress, then extend the sweep and run it on `dev` for the baseline. This is the riskiest step, so it comes first.
2. Make the row's correction land before first paint or move nothing (R1, R3, D4). Run A1's and A4's row cases and A5's row part, plus A3's unit tests.
3. Fix the header shifts (D2, D8): revert the paint hold and place the phone search icon from the server. Run A1 twice in full, then A4, A5 and A6.
4. Measure A2. If A1 can't be met within its limits, stop (D7).
5. Finish: README and G30's and G33's records (A7), then `npm run check:all` (A3).

## Progress
Implemented and in review; D10 defers part of the verification. Evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-7dd284d-header-font-swap/` (`quick-*.json` and `.log` for the targeted check; `diag-parse-*.json` for step 1; `rev-932ae5e/` for the dropped paint hold; `contended/` for sweeps run under load from other sessions, not used).
- Commits: the preload (`86cabb1`); the row's step settled in the first frame by an inline script after the row (`c77ed53`); the paint hold (`932ae5e`) reverted under D8 (`32cfeec`); the phone search icon placed from the server (`63fb445`): `data-gamma-account` on `#header-component` when customer accounts are on, and a `gamma-branding.css` rule putting `.search-action` in `leftB` under 750 px and in the drawer layout. README and G30/G33 records updated with this plan.
- Step 1 causes: first paint comes before the header is parsed (two or three of six menu items, no `shopify-account`); the menu re-wraps and the logo drops (accepted, D8), and the phone search icon jumped 286 → 60 px through Horizon's `:not(:has(shopify-account))` rule (fixed). `overflow-list.js` isn't involved. The row moved when the module settled a step after first paint (fixed). Today's French content gives no step difference at 390 or 768 px, so the row cases come from the long announcement.
- A1, A4 (partly met): targeted check of `63fb445` at 19:14–19:17, load 0.9–2.0. Touch 390 px, `/` and `/en`, unthrottled and Fast 4G, and two forced-split loads (the header not parsed at first paint): no shift of the phone search icon in any load. The long announcement at 390 and 768 px in both languages: steps 5→6, 3→6, 5→6, 4→6, all cut, no row shift; header shifts only the accepted menu and logo shift (0.0013 French, 0.0226 English at 768 px, no `dev` figure to compare). One forced-split load (`/en`, touch 390) had two row shifts of 0.0001 and 0.0002 from the fonts arriving after first paint (cells move 4 px, then the language cell narrows as Inter 600 arrives), and the account button widening `header-actions` (0.0005) in both split loads. Inter 400 counted as loaded at first paint in every load, but the last frame before first paint saw it loaded in only one of ten, so that measure is weaker than it reads. An earlier full run on `63fb445` (17:54–18:10, load up to 3.7) gave 0 of 68 loads with a row or phone-icon shift. The second full run and the `dev` sweep are deferred (D10).
- A2 (deferred, D10): the row fix alone (`c77ed53`) against the load-checked runs: phone FCP/LCP 4086/4450 at 4×, 4148/4644 at 6× (86cabb1 4058/4440 and 4084/4532); desktop 846/2442 and 1122/3626 (dev 786/2346 and 1114/3532). The accepted preload cost: phone LCP 4226 → 4440 (4×) and 4312 → 4532 (6×). Not measured on the final branch.
- A5 (partly met): on the branch, resizing 1440 → 390 → 1440 gives the fresh-load steps, and the cut announcement opens and closes by click, Enter and Escape (both from `932ae5e`, whose row and header markup match the final branch apart from the icon flag). The comparison with `dev` is deferred.
- A6 (partly met): branch no-script captures and WebKit (pointer only; the tool has no touch) were taken on `932ae5e`, with no theme console error; the comparison with `dev` is deferred.
- A3 (met) on the final tree: `npm run check:all` passed, 53 Theme Check warnings as on `dev`, no errors, 31 tests; `assets/gamma-status-row.js` is unchanged, so no new test.
- A7 (met by read-back): `sections/header.liquid`'s one change starts with `Gamma:`; README's "Updating Horizon" names `data-gamma-account`, the `gamma-branding.css` override, Horizon's `.header__columns:not(:has(shopify-account)) .search-action` rule and its grid areas, and what to check; G30 requirement 10 describes the preload, the icon fix, the accepted menu and logo shift and the costs, and G33 requirement 10 the inline fit. G30's "Horizon's JavaScript isn't edited" and G33's "No Horizon file is edited" (the row) stay true.
- The development theme was left holding the branch's theme files with the announcement restored; the preview is stopped.

## Review
No review yet.

## References
- Review evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/` (`findings.md` #17; `cls/cls-font.json`; the scripts `cls750.mjs` and `cls-font.mjs`).
- Horizon declares the body font with `font_display: 'swap'` and no preload (`snippets/theme-styles-variables.liquid:46`). The theme loads Inter 400 and 700 and Oswald 500 (`config/settings_data.json:15-18`).
- Shopify's guidance: `font_url | preload_tag: as: 'font', type: 'font/woff2'`, guarded with `font.system?`, before `content_for_header`; the filter adds `crossorigin` for fonts.
- Measured on `4e6c37f`: an unthrottled cold load of `/en` gave 0.035 at 750 px (the menu re-wrapping and row cells moving 4–5 px) and 0.0078 at 430 px.
- The row: G33's container queries in `sections/gamma-status-row.liquid` set the usual step per width from widths measured once; content that differs (today's hours, the announcement) makes the script correct it after first paint. The review of 2026-12-04 recorded the script keeping the container-query step at every width.
- Why the header shifts may not involve the overflow list:
  - With the menu-rows setting on (G30 requirement 3), `blocks/_header-menu.liquid` renders a plain list, so the header holds no `<overflow-list>`. `overflow-list.js` still loads on every page as a module from `snippets/scripts.liquid`, and modules run only once the document is parsed.
  - In `diag-r-blockbold.log` (`/en`, 320 px) the search icon moved at 932 ms, before `overflow-list.js` arrived at 949 ms.
  - The phone search icon's move is exactly Horizon's grid change in `sections/header.liquid`: `.search-action` sits in `rightA` while the header has no `shopify-account` (`:not(:has(shopify-account))`) and in `leftB` once it has. The account element comes in `snippets/header-actions.liquid`, after the menu's markup. Measured: 216 → 60 px at 320 and 286 → 60 px at 390.
  - At 1024 px the menu goes from one row 236 px wide to two rows 684 px wide while the logo drops 12 px, as the header grows from 76 to 100 px. That's what a first paint with only the first menu items parsed would give; each item carries its panel's markup.
