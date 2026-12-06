# Menu links to the rental site open a new tab (T48)

Status: in review
Repository: gamma-theme · Branch: `feature/menu-rental-new-tab` from current `dev`. The two-line menu (T47) and the menu underline fix (T57) are integrated.
Verified against: `dev` at `3158dff`

## Goal
Everywhere else on the storefront the rental site opens in a new tab and says so. In the menus, 41 of the 43 links to it open in the same tab with no cue (review of 2026-12-04). This branch makes every menu link to the rental site open a new tab, say so to screen readers, and show the external-link icon where Chris chose (Q52). It fails even if the links work when the desktop menu loses one of G30's line counts, when the icon reads as part of the next item, when a phone-menu toggle announces a new tab it doesn't open, or when any other menu link changes.

## Requirements
1. **Which links (G30, G14).** A menu link is a rental link when its address contains either language's rental site address from Theme settings > Search (`gamma_rental_site_fr`, `gamma_rental_site_en`), with or without the address's trailing slash. It's the match the mega menu already uses to find the rental panel, checked against both languages' addresses. A blank address matches nothing, and no address is written in code. Covered: the desktop menu's top-level items, Gamma's text panels (`snippets/gamma-mega-menu.liquid`), and the phone menu in the layout the store uses and G35 styles (three levels, the drawer's accordion off).
2. **New tab and its name.** Every rental link opens in a new tab with `rel="noopener"`. Its accessible name is its label followed by the existing `gamma_store.new_tab` text, "(new tab)" / « (nouvel onglet) », as the rental note's link does today. A rental group's « Tout voir » link keeps its current name, « Tout voir » and the group's title, with the new-tab text after it.
3. **Visible cue (Q52).** The external-link icon the note's link uses (`icon-external.svg`), decorative and placed after the label, shows on:
   - a top-level rental item in the desktop menu, which today is « Location »;
   - each rental group heading in the panel, where a childless rental heading shows it in place of its arrow;
   - in the phone menu, a top-level rental item, which today is the « Location » toggle; the title link of its submenu; and the rental group headings.

   The note's link keeps its icon as it is. Links inside the groups carry only the hidden text, and « Tout voir » keeps its arrow. The icon is at least 10 px, in the label's colour, stays on the line of the label's last word, and sits closer to its own label than to the next item.
4. **Phone-menu toggle.** The « Location » toggle still opens its submenu. It carries the icon only: no new-tab text and no target, since it doesn't leave the page.
5. **G30's line counts hold (Q59).** With the icon on « Location »:
   - the six items never take three lines from a 750 px window in either language, with hidden or visible scrollbars and the cart closed or docked, so French stays on two lines down to a 740 px header;
   - French is on one line at 1440 px;
   - English is on one line at 1280 px, with visible scrollbars too.

   Where the icon would cost one of these, the menu's spacing is tightened in that step until they hold. The step is the narrow one (headers under 1100 px) or the wide one. Only three things may change: the space between items, the items' inline padding and the menu's sides. Every item is spaced alike. Neighbouring items stay at least 12 px apart, measured from the end of one item's label, or its icon, to the start of the next label. The link sizes (16 px, and 14 px in the narrow step), the 1100 px step, Horizon's 750 and 990 px shift points, the 500 px line cap, the field's 200 px minimum and the header's 77 and 101 px heights don't change.
6. **Nothing else changes.** Other menu links, the panels' columns and balancing, the rental note's panel match, the underline bar (T57), the pointer path into panels (T44), hover, click and keyboard behaviour, and the phone menu's opening, submenus, back, close, Escape and focus all behave as on `dev`.
7. **Cost.** The two rental addresses are worked out once per page, as the note's settings are. The header group's median Liquid render isn't slower than on `dev` beyond run-to-run noise.
8. **Records.** Each change inside a Horizon file starts with a `Gamma:` comment. README's "Updating Horizon" paragraph lists the new edits and says the phone menu is covered only with three levels and the accordion off. G30's requirements carry the new spacing figures, and its verification record carries this branch's measurements.

## Acceptance criteria
- [ ] A1 (R1, R2): from the page HTML of `/collections/chainsaws` and `/en/collections/chainsaws`, every rental link has `target="_blank"`, `rel="noopener"` and the new-tab text at the end of its accessible name (from the accessibility tree). The links are counted per surface (desktop top level, panels, phone menu) before and after, and recorded; the review counted 43 on `4e6c37f`, 2 of them opening a new tab. Every other menu link's `href`, attributes and accessible name match `dev`.
- [ ] A2 (R1): with either address blank, or both, no link off the rental site gets a target, hidden text or icon. With both blank, the menus' markup matches `dev` with the same settings. Test this with a temporary, uncommitted change to `config/settings_data.json` during the preview, restored afterwards.
- [ ] A3 (R3): the icons show as R3 lists in both languages. Check the desktop top level and panels at 768, 1024 and 1440 px, and the phone menu at 320 and 390 px with touch. Every rental heading's icon sits on the line of its last word at 1024, 1280 and 1440 px and at 320 px. The top-level icon's gap to « Location » is smaller than the space to the next label. The icon stays visible in forced colours. Captures are kept.
- [ ] A4 (R4, R6): in the phone menu at 320 and 390 px with touch, in both languages, tapping « Location » opens its submenu with no new tab, and the toggle's accessible name is the label alone. Back, close, Escape and focus containment behave as on `dev`.
- [ ] A5 (R5): the eight sweeps from the two-line fix run in 10 px steps from 750 to 1920 px: French and English, cart closed and docked, scrollbars hidden and visible. None shows three lines or "Plus". French is on one line at 1440 px. English is on one line at 1280 px with visible scrollbars. Lines differ by less than the widest item, and the header is 77 px with one line and 101 px with two. The narrow-header probe keeps French on two lines down to a 740 px header. Each language's change points are recorded in G30.
- [ ] A6 (R5): the space between neighbouring items, measured as R5 says, is at least 12 px at 750, 1090, 1100 and 1280 px in both languages, and the same between every pair. Links are 16 px, or 14 px in the narrow step. The diff adds no media or container query to the header.
- [ ] A7 (R6): the following match `dev` at 768, 1024, 1280 and 1440 px in both languages: the T44 pointer paths, `mega5.mjs`, `menu-test.mjs megamenu`, the T57 bar checks (`path.mjs`, `focus.mjs`) and Tab through every panel link with its ring inside the window. Clicking or pressing Enter on « Location » opens the rental site in a new tab and leaves the store page as it was.
- [ ] A8 (R7): `performance-check` on a collection page shows no slower header-group render than `dev` beyond run-to-run noise.
- [ ] A9 (R8): every new edit in `blocks/_header-menu.liquid` and `snippets/header-drawer.liquid` is marked, README lists them, and G30 is updated.
- [ ] A10: `npm run check:all` passes on the final tree.

## Out of scope
- Links to the rental site outside the menus (status row, store links, rental search, campaign rental cards), which already open a new tab and say so.
- The rental note's content, its link and which panels show it.
- Horizon's image panels (`snippets/mega-menu-list.liquid`, used only when the menu style isn't text), the mobile navigation bar (off, `sections/header-group.json:50`), and the phone menu's accordion and two-level layouts.
- The Horizon behaviour listed under "Completing the revamp" in the development plan, such as the phone menu's focus return and its button's hit area.
- The rental site, store menus and settings, and the body font swap (T49).

## Decisions
- D1 (Q52, Chris, 2026-12-04): every menu link to the rental site opens a new tab with hidden new-tab text, and « Location », the rental group headings and the note's link carry the external-link icon.
- D2 (Q59, Chris, 2026-12-06): the icon on « Location » shows at every width. Where it would cost one of G30's line counts, the menu's spacing is tightened until they hold, English's 1280 px point included. Showing it only where it fits, and leaving it off the top item, were the alternatives.
- D3: both languages' addresses count, because the cue is about leaving the store, not about language: a French page's link to the English rental site is cued too. The note's panel match stays on the current language.
- D4: in the phone menu, with the accordion off, « Location » is a toggle, while its submenu's title and the group headings are links. So the toggle gets the icon only, and the title and headings follow R2 and R3 like their desktop counterparts.
- D5: the phone menu is covered only in the layout the store uses and G35 styles. The other layouts would add edits to a Horizon file that no check here can exercise without changing the header's settings. README records the limit.
- D6: the icon follows the label, as external-link icons usually do and as the childless heading's arrow already does. A childless rental heading shows the icon instead of its arrow, so no link carries two icons. How the 2 px bar spans the label and icon is the implementer's call, as long as there's one bar per item.
- D7: if no spacing that keeps items at least 12 px apart meets R5 with a 10 px icon, stop and report the measurements to Chris before changing anything else in the header.
- D8 (Chris, 2026-12-06): the wider « Location » must not open its panel on a pointer that only leaves the header across it. This is fixed on this branch, in `assets/header-menu.js`. The performance cost measured for A8 is accepted.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance.
- Rendered and performance checks run on Gamma-Dev's development theme through the `rendered-check` and `performance-check` skills, on port 9293 after the identity check. No Admin or Primary operation is needed. A2's settings change stays local and uncommitted, and is restored before the next check.
- Clicking a rental link during a check opens the rental site; submit nothing there.
- Impeccable: check `telemetry status` first. Detect, audit, critique, polish, harden and adapt are allowed on the header. Never run init, shape, extract, document, world, live, hooks, pin, the storage verbs, login, health or telemetry on.

## Checks
- `npm run check:all` passes (Theme Check with no errors and only the known Horizon warnings in README.md, types, unit tests, whitespace).
- Evidence goes in `/home/chris/shopify/gamma-scs-handoff/design-review/<date>-<short-commit>-menu-rental-new-tab/`.
- Links counted and diffed from the page HTML of `/collections/chainsaws` and `/en/collections/chainsaws`; accessible names from the accessibility tree.
- Line counts: `sweep.mjs`, `sweep-scrollbars.mjs`, `narrow-header-probe.mjs` and `spacing-probe.mjs` from the two-line fix's evidence folder.
- Pointer and keyboard: `probe.mjs` (`pointerPath`) and `mega5.mjs` from the 2026-12-04 review folder; `path.mjs` and `focus.mjs` from the underline fix's folder; `menu-test.mjs megamenu` from the rendered-check skill.
- Phone menu at 320 and 390 px with touch, in both languages.
- `performance-check` for the header group on a collection page, branch against `dev`.
- Revamp checks 3, 4 and 8 for the header.

## Steps
1. On `dev`, record the baseline. Count the rental links per surface in both languages, save the menus' link markup for A1's and A2's diffs, and capture the header at 768, 1024, 1280 and 1440 px and the phone menu at 390 px. Run the eight sweeps once to confirm the change points G30 records.
2. Give the top-level « Location » its new tab, hidden text and icon. Then run the sweeps and probes and tighten the spacing (R5, D7) until A5 and A6 pass, and run A7. This is the riskiest step, so it comes first.
3. Apply R2 and R3 in the panels: rental headings, links and « Tout voir ». Run A1 to A3 for the desktop menu, then repeat A7.
4. Apply R2 to R4 in the phone menu. Run A1, A3 and A4 for it.
5. Finish: A8, the revamp checks, README and G30 (A9), then `npm run check:all` (A10).

## Progress
Steps 1 to 5 are done; the branch is ready for review. Evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-06-3aa13dc-menu-rental-new-tab/`.
- A1 met: 1 top-level, 42 panel and 35 phone-menu rental links per language, all with `target="_blank"`, `rel="noopener"` and the new-tab text (2 of 43 on `dev`); every other link's `href`, attributes and name match `dev`, and the phone toggle's name is the label alone.
- A2 met: French blank leaves every rental link marked through the English address, which both share; English blank marks only links under `/fr/`; both blank marks none, and the menus' markup matches `dev` but for whitespace. The map link in the store links keeps its own new tab, as on `dev`.
- A3 met: 11 px icon on the top item, 3.5 to 4 px after its label; 13.8 px on panel headings; 11 px in the phone menu (toggle, submenu title, six headings), each on its last word's line, in the label's colour and in the system link colour with forced colours.
- A4 met: at 320 and 390 px with touch in both languages, the toggle opens its submenu with no new tab; Back, the close button, Escape and focus containment match `dev`.
- A5 met: the eight sweeps give `dev`'s change points (French one line from 1360 px, 1370 px with visible scrollbars; English from 1270 and 1280 px; docked 1860/1870 and 1770/1780 px); French stays on two lines down to a 735 px header. The single six-line sample at 750 px docked appears on `dev` too: it is the first sample after the 1920 to 750 px jump, and settled samples there show two lines.
- A6 met: labels 14 px apart in the narrow step and 18 px in the wide one, equal for every pair; links 14 and 16 px; no media or container query added.
- A7 met with D8's wait: T44 pointer paths, `mega5.mjs` and `menu-test.mjs megamenu` match `dev` but for item positions and the new-tab text in names; `path.mjs` matches but for gliding from « Service » to « Location », which now opens after the wait. `focus.mjs` ends as on `dev` with 550 and 1000 ms rests on « Location »; with 400 ms its jump to y=600 sometimes lands before the panel's 360 ms reveal reaches it, so the panel closes. A continuous move down passes through the revealed top of the panel. The straight drop from « Promotions » at 768 and 1024 px crosses « Location », 14 px wider and 7 px further left than on `dev`; with the wait, 50 such drops at 768 to 1180 px in both languages open nothing at about 1000 and 270 px/s; at 160 px/s the panel opens for about 100 ms and closes, where `dev` opens it and leaves it open. Resting on « Location » opens it, and moving from « Outils et équipement »'s open panel to « Location » swaps the panels at once, as on `dev`. Click and Enter on « Location » open the rental site in a new tab and leave the store page as it was.
- A8 met, accepted by Chris (D8): across two before and after pairs the mega menu snippet costs about 1.3 ms more (median 2.9 to 4.2–4.7 ms) and the phone menu 1.3 ms more (3.5 to 4.8–5.0 ms). The header section's median moved −6.3 and +5.6 ms in the first pair and +1.2 and +5.9 ms in the second, within a run-to-run spread of 10 to 40 ms.
- A9 met; A10 met: `npm run check:all` passes with 31 tests and 53 warnings, `dev`'s 52 plus the phone menu's Liquid complexity (126 against 120), which README records.

Calls made:
- The wide step's gap went from 8 to 6 px (labels 18 px apart): the smallest change that keeps English on one line at 1280 px with visible scrollbars (it holds down to 1277 px). The narrow step needed no change. Cost if wrong: one CSS value.
- The icon's SVG has no `viewBox`, so it is cropped to its drawing in an 11 px box and scaled (1.25 on panel headings) rather than resized. The last word and the icon sit in a no-wrap span instead of using a word joiner, which leaked into accessible names.
- A blank address becomes nil once in `blocks/_header-menu.liquid`, so each link needs one test; the phone menu takes its markup from strings set by that test, which keeps its complexity at 126 rather than 143.
- The wait applies only to an item below the menu's first line with a panel, when no panel is open, and reuses Horizon's `HOVER_COMMIT_DELAY_MS` (150 ms). Moving between items with a panel open or just left (within that delay), keyboard and touch stay immediate. Cost if wrong: one constant, or the narrower condition.

## References
- Review evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/` (`findings.md` #24; `critique-header/assessment-a.md`, "« Location » and the rental panel leave the store silently"). Its suggestion to keep rental links in the same tab was not adopted (Q52).
- The rental-panel match is `snippets/gamma-mega-menu.liquid:70-90`. The note's link is at `:172-178`, with `target`, `rel`, `icon-external.svg` and `gamma_store.new_tab`. The heading, item and « Tout voir » links are at `:113-126`, `:131-139` and `:143-149`.
- The desktop top-level link is `blocks/_header-menu.liquid:120-127`. `:59` is the mobile navigation bar, which is off.
- The phone menu's three-level path is in `snippets/header-drawer.liquid:265-588`:
  - the « Location » toggle at `:279-288`;
  - the submenu title link at `:306-314`;
  - childless group links at `:358-376`;
  - group heading links with the accordion off at `:457-468`;
  - their child links at `:490-508`;
  - a top-level item without a submenu at `:576-585`.
- Menu spacing: `assets/gamma-branding.css:1903-1928` (`--gamma-menu-side`, `--gamma-menu-gap`, `--gamma-menu-pad`) and the narrow step at `:2044-2060`.
- The room G30's record leaves:
  - English is on one line from 1270 px with hidden scrollbars and from 1280 px with visible ones (10 px wider), so 0 to 19 px spare at 1280 px;
  - French stays on two lines down to a 734 px header, against the 740 px a 750 px window leaves with visible scrollbars.
- The two-line fix's plan and evidence: [header-menu-two-lines.done.md](header-menu-two-lines.done.md), `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-05-4ca9147-header-menu-two-lines/`.
- The underline fix's evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-05-34c2cf0-menu-underline/`.
