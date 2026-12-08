# Mega menu panels fit the window (T64)

Status: in review
Repository: gamma-theme · Branch: `feature/mega-menu-fit` from current `dev`, after the live hours (T63), the sticky status row (T60) and the Rentals menu store task (S12), whose content the panels must fit. Its design review comes first, in its own session.
Verified against: `dev` at `df48a46` (2026-12-08)
Specs: `specs/header-footer.md`: G30 requirements 12–14 and their criteria

## Goal
A customer opening Tools, Parts or Rentals sees the whole panel without scrolling inside it on an ordinary laptop (Chris's feedback C07; an Impeccable redesign is approved). Today the Tools panel needs 855 px at 1805×901 and 993 px at 1204×901 against 784 px available, and below 1180 px the rental note's strip is pinned to the panel's foot, covering links while it scrolls. It fails if text or targets shrink below comfortable sizes, a group splits, or the pointer, keyboard and hover behaviour of T44, T48 and T57 regresses.

## Requirements
1. **Fit (D1).** In a window at least 680 px tall and 1280 px wide, every panel (Tools, Parts, and Rentals with S12's content) shows all its links without scrolling inside, in both languages, with the header on one line and the status row stuck (T60). From 1024 to 1279 px wide, Tools fits a 680 px tall window, and Parts and Rentals fit from 800 px tall. Below that, a taller panel scrolls inside and ends inside the window as T44 requires, with nothing covering a link.
2. **Comfortable sizes.** Links stay at least 16 px Inter in rows at least 36 px tall (M36), headings in the group role; no label is hyphenated or cut; 200% zoom works with scrolling.
3. **No « Tout voir » rows (Q65).** The bold « Tout voir » / "See all" row at the end of each group goes. Group headings stay links to the group's page and gain an arrow cue (the rental headings keep the new-tab icon from T48); their accessible name is the group's name, with the new-tab text where it applies.
4. **The rental note only in Rentals (Q65).** « Louer chez Gamma » shows in the Rentals panel only: Theme settings' note collection is cleared in `config/settings_data.json` (no code change for this part). The note never covers a link at any width.
5. **Layout (D5).** Four equal columns where the panel is narrower than 1180 px and five from 1180 px (windows from about 1260 px), whole groups. Groups are assigned heaviest first to the lightest column and the columns are then ordered by their first group's place in the menu, so each column keeps menu order (G30 requirement 13 changes to this rule, its cost measured). The frame is tighter: no Horizon block padding around the panel, 16 px above the groups and 20 px below, 24 px between groups, 20 px column padding. Rental categories without subcategories are 36 px link rows rather than heading rows, consecutive ones stacked without a gap. Links get 4 px of block padding so a wrapped label clears the next row. The note is a static Concrete row across the panel's foot at every width: title, sentence, then its three links in a row.
6. **Behaviour unchanged.** Hover intent and timers, the straight pointer path into a panel (T44), the menu bar (T57), the second-line hover wait and new-tab links (T48), Enter, Escape, focus return and keyboard reach of every link stay as on `dev`. The phone menu (G35) is unchanged.
7. **Cost.** The mega menu's Liquid cost per page rises by at most 1 ms against `dev`.

## Acceptance criteria
- [ ] A1 (R1): each panel's content height against the space under the header, at the top of the page and scrolled, in French and English: no inner scrolling at 1280×680, 1366×680, 1440×680, 1280×800 and 1920×1080 (all panels), at 1024×680 (Tools) and at 1024×800 (Parts and Rentals). At 1024×680 and 1024×600 a taller panel scrolls inside and ends inside the window, with no link covered. Shown by: rendered-check measurements recorded in Progress.
- [ ] A2 (R2): link text 16 px and rows at least 36 px in every panel; no hyphenated or cut label in either language; at 200% zoom on a 1280×800 window every link is reachable. Shown by: computed styles and captures.
- [ ] A3 (R3): no « Tout voir » / "See all" rows in any panel; each heading links to its group's page with the arrow cue, and its accessible name is the group's name (with the new-tab text for rental groups). Shown by: the accessibility tree and captures.
- [ ] A4 (R4): Tools shows no note; Rentals shows it at 1024, 1180, 1280 and 1440 px without covering any link, at the top and scrolled. Shown by: captures and an element-overlap check.
- [ ] A5 (R5): every panel matches the approved direction (four columns below a 1180 px panel, five from it), groups whole and in menu order within their column. Shown by: captures beside the mock-up and the recorded column contents per panel and language.
- [ ] A6 (R6): `menu-test.mjs megamenu`, the T44 pointer paths, the T57 bar checks, Tab through every link of each panel at 1024×680 and 1440×900 in both languages, Enter, Escape and focus return all match `dev`. Shown by: the recorded runs.
- [ ] A7 (R7): `performance-check` on the home page and a collection page: the mega menu snippet adds at most 1 ms. Shown by: the profile.
- [ ] A8: `npm run check:all` passes.

## Out of scope
- The menus' content, apart from what S12 changes in Rentals and clearing the note's collection setting.
- The phone menu (G35) and the header row (G30 requirements 2–8).

## Decisions
- D1: The guaranteed fit is a 680 px tall window from 1280 px wide; from 1024 to 1279 px, Tools fits at 680 px and Parts and Rentals from 800 px; below that a panel scrolls inside with nothing covering a link (Chris 2026-12-08, revising Q65's 1024 px). The design review measured that no layout gets French Rentals into a 680 px window at 1024 px: even five columns, split groups and 32 px rows need 567 px against 540.
- D2: The « Tout voir » rows go and headings carry the link (Q65), the largest single saving (seven rows, 252 px, in Tools).
- D3: The note shows in Rentals only (Q65), freeing Tools' fourth column.
- D4: Rows stay 36 px; the fit comes from layout, not smaller targets (M36, WCAG 2.2's target size).
- D5: Direction B of the design review (Chris 2026-12-08): four columns, five from a 1180 px panel, with the shared changes in R5. Measured as a mock-up, every panel fits in both languages at every window from 1280×680, French Rentals tightest at 559 of 564 px; at 1024 px Tools needs 488 of 540 px, Parts 619 and Rentals 654 in French. Chosen over four columns at every width (fits only from 1366×768) and flowing columns (fits best but splits groups). Evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-08-df48a46-mega-menu-fit/` (its `PLAN.md`, `tables.md` and captures).

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance.
- Rendered and performance checks on Gamma-Dev's development theme. No Admin change; no Primary operation.

## Checks
- `npm run check:all` passes.
- `rendered-check` for A1–A6 in French and English, with its `scripts/menu-test.mjs`, the 2026-12-04 review folder's `probe.mjs` (`pointerPath`) and the underline fix's `path.mjs` and `focus.mjs` (as [menu-rental-new-tab.done.md](menu-rental-new-tab.done.md) used them).
- `performance-check` for A7.

## Steps
1. Design review and Chris's approval: done (D5).
2. Remove the « Tout voir » rows and give headings their cue; clear the note's collection (A3, A4).
3. Build the approved layout and measure the fit (A1, A2, A5).
4. Finish: the behaviour runs (A6), `performance-check` (A7), `npm run check:all` (A8), then update G30 requirements 12–14 and their criteria in `specs/header-footer.md`.

## Progress
- Step 1: done. The design review chose direction B (D5) and restated the fit (D1).
- Steps 2–4: done on `feature/mega-menu-fit`, worktree `.claude/worktrees/mega-menu-fit`, from `dev` at `b59327a`; rendered and profiled on `e436955` (the commits after it change only README.md and the plan). Evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-08-b59327a-mega-menu-fit-build/` (`final/` holds this tree's runs and `summary.md`; `a6-before/` is `dev`). Served as `git archive` copies on Gamma-Dev's batch-check (191435309292, `dev`, port 9295) and batch-check-2 (191436423404, the branch, port 9296).
- A1 met. Panel height against the space under the header, at the top and scrolled (within 1 px), French and English, at 1024×600/680/800, 1180×680/800, 1260×680/800, 1280×680/800, 1366×680, 1440×680/900 and 1920×1080. Fits wherever R1 requires it; the tightest is French Rentals at 1024×800 (654 of 660 px); at 1280×680 French Rentals needs 523 of 564 and Tools 445. French Parts and Rentals at 1024×680 (619 and 654 of 540) and 1180×680 (571 and 644 of 564), English Parts and Rentals at 1024×680 and English Rentals at 1180×680 scroll inside and end inside the window, as does every panel at 1024×600; the note covers no link anywhere (156 records).
- A2 met. Links 16 px, rows at least 36 px, `hyphens: manual` in every panel and window; no label cut (two English rental rows at 1366 px report a 4–5 px overflow: the new-tab icon's transparent box, not the text). At 200% zoom on 1280×800 the desktop menu gives way to the phone menu, which carries every panel link's address in both languages; the only one it lacks is the note's rental catalogue link, as on `dev`.
- A3 met. No « Tout voir » / "See all" row in any record; each heading links to its group's page with an arrow after its last word (rental headings keep the new-tab icon and text), its name the group's name. `gamma_mega.see_all` is removed from both locales.
- A4 met. The note collection is cleared in `config/settings_data.json`. Tools and Parts show no note; Rentals shows it as a static row (36 px from 1260 px, 45 px at 1280 px, 67–68 px in four columns) at every measured width, top and scrolled, covering nothing.
- A5 met. Four columns below a 1180 px panel and five from it (the five-column arrangement first shows at a 1260 px window). Columns at a 1024 px window (four) and a 1280 px window (five), checked against menu order:
  - Tools FR: Scies et outils de coupe, Autres équipements | Pelouse et jardin, Par système de batterie | Nettoyage et entretien, Par marque | Outils et équipement de chantier. Five: Scies et outils de coupe | Pelouse et jardin, Nettoyage et entretien | Outils et équipement de chantier | Autres équipements, Par marque | Par système de batterie. English the same.
  - Parts FR: Accessoires pour…, Accessoires pour barbecue | Coupe et perçage, Carburants, lubrifiants et produits chimiques | Fixation et ancrage | Sécurité et vêtements de travail. Five: Accessoires pour… | Coupe et perçage, Accessoires pour barbecue | Fixation et ancrage | Sécurité et vêtements de travail | Carburants, lubrifiants et produits chimiques. English the same.
  - Rentals: 28 entries in each language; per-column contents in `final/summary.md`. Each column starts with a group with subcategories (Béton, Compaction, Excavation, Fixation, Nacelles et plateformes in French at 1280 px).
- A6 met. Against `dev`: the T44 pointer paths pass 37 of 37 on both; `menu-test.mjs megamenu` has the same shape; Tab from each disclosure button through every panel link at 1024×680 and 1440×900 in both languages visits all visible links (Tools 40, Parts 40, Rentals 51: `dev`'s counts less the « Tout voir » rows and Tools' note) with every ring inside the window; Enter opens, Escape and focus return as on `dev` (`focus.mjs` identical). The T57 glide checks (`path.mjs` at 768–1440 px) settle as on `dev`; only the 30 ms and mid-glide samples differ, in both directions between runs. The phone menu's code is untouched.
- A7 met at the limit. Twenty interleaved pairs (`dev`, then the branch, per run) of `shopify theme profile` on `/` and `/collections/chainsaws`: the snippet's median is 6.27 ms on `dev` and 7.21 ms on the branch (+0.94 ms; median of the paired differences +1.01 ms, spread −2.5 to +5.5 ms). Unchanged Liquid moved by up to ±2 ms between such runs, so the result can't be read closer than that. The first build cost about +4 ms (it scanned groups per column and copied markup into column strings); the shipped version renders each group once, assigns both arrangements in one pass on short index lists and places the markup by index.
- A8 met: `npm run check:all` passes on the final tree.
- Calls: the four- and five-column arrangements are both rendered and a container query on the panel shows one (Liquid can't know the panel's width); the duplicate is `display: none`, so out of the tab order and accessibility tree. Categories without subcategories get the same 4 px padding as link rows (the mock-up used 6 px; only a wrapped label differs). Horizon's block padding is removed on Gamma's text panels only, by setting its two padding variables on `.menu-list__submenu-inner` (README lists them).
- On Gamma-Dev three Tools group headings (« Par marque », « Autres équipements », « Par système de batterie ») link to the Tools collection itself. Without « Tout voir » they send customers to the general Tools page: menu data to check on Primary, not this branch.

## Review
- Two independent read-only reviews. On `42fc25e`: a childless category whose label wraps split into two flex items (« Accessoires pour | barbecue → »), also seen in the captures; fixed in `f661194` by wrapping every heading label in one span. On `e436955`: nothing in the code; the design-language spec still gave the note's title 22 px and rules to the note and childless categories, and README didn't list Horizon's two padding variables; both fixed. Its nits (weights above 9000 or menus over 899 groups would break the sort keys) are unreachable with real menus.

## References
- Chris's feedback C07 with screenshots S07 and S08: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-ea7c16b-feedback/gamma-theme-commentary-20261206.md`. At 1204 px the strip covers « Par système de batterie » while the panel scrolls; it is the note's sticky foot strip below 1180 px (`snippets/gamma-mega-menu.liquid`, the `width < 1180px` container query), not a grid fault.
- Measured on 2026-12-07 at a 901 px tall window: Tools 855 px of content at 1805 px (columns 589, 553 and 739 px; the note 240 px) and 993 px at 1204 px; Rentals 741 and 881 px (before S12).
- The panel's code: `snippets/gamma-mega-menu.liquid`; Theme setting `gamma_rental_note_collection` (`config/settings_data.json`, currently `tools-equipment`).
- Earlier panel work: [mega-menu-panels.done.md](mega-menu-panels.done.md) (T44), [menu-underline-hover.done.md](menu-underline-hover.done.md) (T57), [menu-rental-new-tab.done.md](menu-rental-new-tab.done.md) (T48).
