# Mega menu panels fit the window (T64)

Status: draft (waits for its design review)
Repository: gamma-theme · Branch: `feature/mega-menu-fit` from current `dev`, after the live hours (T63), the sticky status row (T60) and the Rentals menu store task (S12), whose content the panels must fit. Its design review comes first, in its own session.
Verified against: `dev` at `ea7c16b` (2026-12-07)
Specs: `specs/header-footer.md`: G30 requirements 12–14 and their criteria

## Goal
A customer opening Tools, Parts or Rentals sees the whole panel without scrolling inside it on an ordinary laptop (Chris's feedback C07; an Impeccable redesign is approved). Today the Tools panel needs 855 px at 1805×901 and 993 px at 1204×901 against 784 px available, and below 1180 px the rental note's strip is pinned to the panel's foot, covering links while it scrolls. It fails if text or targets shrink below comfortable sizes, a group splits, or the pointer, keyboard and hover behaviour of T44, T48 and T57 regresses.

## Requirements
1. **Fit (Q65).** In a window at least 680 px tall and 1024 px wide, every panel (Tools, Parts, and Rentals with S12's content) shows all its links without scrolling inside, in both languages, with the header on one or two lines and the status row stuck (T60). Below that, a panel taller than the window scrolls inside and ends inside the window as T44 requires.
2. **Comfortable sizes.** Links stay at least 16 px Inter in rows at least 36 px tall (M36), headings in the group role; no label is hyphenated or cut; 200% zoom works with scrolling.
3. **No « Tout voir » rows (Q65).** The bold « Tout voir » / "See all" row at the end of each group goes. Group headings stay links to the group's page and gain an arrow cue (the rental headings keep the new-tab icon from T48); their accessible name is the group's name, with the new-tab text where it applies.
4. **The rental note only in Rentals (Q65).** « Louer chez Gamma » shows in the Rentals panel only: Theme settings' note collection is cleared in `config/settings_data.json` (no code change for this part). The note never covers a link at any width.
5. **Layout.** Column count, widths, gaps, group placement and the note's placement follow the direction approved in this branch's design review (Open decisions). Groups stay whole; the order within a column follows the menu; the balancing rule (G30 requirement 13) may change if the direction needs it, with its cost measured.
6. **Behaviour unchanged.** Hover intent and timers, the straight pointer path into a panel (T44), the menu bar (T57), the second-line hover wait and new-tab links (T48), Enter, Escape, focus return and keyboard reach of every link stay as on `dev`. The phone menu (G35) is unchanged.
7. **Cost.** The mega menu's Liquid cost per page rises by at most 1 ms against `dev`.

## Acceptance criteria
- [ ] A1 (R1): each panel's content height against the space under the header, at the top of the page and scrolled, at 1024×680, 1280×680, 1366×680, 1440×680, 1280×800 and 1920×1080 in French and English, with the header on its one- and two-line forms where they occur: no inner scrolling at any of them. At 1024×600 a taller panel scrolls inside and ends inside the window. Shown by: rendered-check measurements recorded in Progress.
- [ ] A2 (R2): link text 16 px and rows at least 36 px in every panel; no hyphenated or cut label in either language; at 200% zoom on a 1280×800 window every link is reachable. Shown by: computed styles and captures.
- [ ] A3 (R3): no « Tout voir » / "See all" rows in any panel; each heading links to its group's page with the arrow cue, and its accessible name is the group's name (with the new-tab text for rental groups). Shown by: the accessibility tree and captures.
- [ ] A4 (R4): Tools shows no note; Rentals shows it at 1024, 1180, 1280 and 1440 px without covering any link, at the top and scrolled. Shown by: captures and an element-overlap check.
- [ ] A5 (R5): every panel matches the approved direction, groups whole and in menu order within their column. Shown by: captures beside the mock-up and the recorded column contents per panel and language.
- [ ] A6 (R6): `menu-test.mjs megamenu`, the T44 pointer paths, the T57 bar checks, Tab through every link of each panel at 1024×680 and 1440×900 in both languages, Enter, Escape and focus return all match `dev`. Shown by: the recorded runs.
- [ ] A7 (R7): `performance-check` on the home page and a collection page: the mega menu snippet adds at most 1 ms. Shown by: the profile.
- [ ] A8: `npm run check:all` passes.

## Out of scope
- The menus' content, apart from what S12 changes in Rentals and clearing the note's collection setting.
- The phone menu (G35) and the header row (G30 requirements 2–8).

## Decisions
- D1: The guaranteed fit is a 680 px tall window from 1024 px wide (Q65, Chris 2026-12-07), which covers 1366×768 laptops; below it panels scroll inside as now.
- D2: The « Tout voir » rows go and headings carry the link (Q65), the largest single saving (seven rows, 252 px, in Tools).
- D3: The note shows in Rentals only (Q65), freeing Tools' fourth column.
- D4: Rows stay 36 px; the fit comes from layout, not smaller targets (M36, WCAG 2.2's target size).

## Open decisions
- **The design direction (design review, its own session).** Run the `design-review` skill with Impeccable on the mega menu before implementation, after S12 has entered the real Rentals content: measure today's panels at the sizes in A1; mock two or three layouts in the live preview on Gamma-Dev (for example more columns on wide windows, a slimmer note, group placement that evens the columns); measure each in both languages; and get Chris's choice. Recommendation: the review's first candidate keeps three columns below 1280 px and adds a fourth from 1280 px, with the note as Rentals' last column or a slim strip that never overlaps. When Chris approves, record the direction here and in the decisions log, move this item to Decisions and set Status to ready.

## Boundaries
AGENTS.md applies, including its pre-launch allowance.
- The design review mocks in the live preview without changing the theme; evidence goes under `/home/chris/shopify/gamma-scs-handoff/design-review/`.
- Rendered and performance checks on Gamma-Dev's development theme. No Admin change; no Primary operation.

## Checks
- `npm run check:all` passes.
- `rendered-check` for A1–A6 in French and English, with its `scripts/menu-test.mjs`, the 2026-12-04 review folder's `probe.mjs` (`pointerPath`) and the underline fix's `path.mjs` and `focus.mjs` (as [menu-rental-new-tab.done.md](menu-rental-new-tab.done.md) used them).
- `performance-check` for A7.

## Steps
1. Design review and Chris's approval (Open decisions); then set Status to ready.
2. Remove the « Tout voir » rows and give headings their cue; clear the note's collection (A3, A4).
3. Build the approved layout and measure the fit (A1, A2, A5).
4. Finish: the behaviour runs (A6), `performance-check` (A7), `npm run check:all` (A8), then update G30 requirements 12–14 and their criteria in `specs/header-footer.md`.

## Progress
Not started.

## Review
No review yet.

## References
- Chris's feedback C07 with screenshots S07 and S08: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-ea7c16b-feedback/gamma-theme-commentary-20261206.md`. At 1204 px the strip covers « Par système de batterie » while the panel scrolls; it is the note's sticky foot strip below 1180 px (`snippets/gamma-mega-menu.liquid`, the `width < 1180px` container query), not a grid fault.
- Measured on 2026-12-07 at a 901 px tall window: Tools 855 px of content at 1805 px (columns 589, 553 and 739 px; the note 240 px) and 993 px at 1204 px; Rentals 741 and 881 px (before S12).
- The panel's code: `snippets/gamma-mega-menu.liquid`; Theme setting `gamma_rental_note_collection` (`config/settings_data.json`, currently `tools-equipment`).
- Earlier panel work: [mega-menu-panels.done.md](mega-menu-panels.done.md) (T44), [menu-underline-hover.done.md](menu-underline-hover.done.md) (T57), [menu-rental-new-tab.done.md](menu-rental-new-tab.done.md) (T48).
