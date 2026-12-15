# The phone filter bar: a framed filter button and larger tap areas (T77)

Status: in review
Repository: gamma-theme · Branch: `fix/phone-filter-bar` from current `dev`
Verified against: `dev` at `6c0197d` (2026-12-15)
Specs: `specs/design-language.md`: Actions and controls; `specs/storefront-pages.md`: G26, requirement 3
Integrate: automatically, once the checks and review pass (Chris, 2026-12-15)

## Goal
Below 750 px, « Filtrer » / "Filter" is the only way into the filters, and it is plain text that reacts to taps on 68 × 24 px (62 × 24 px in English) inside a 44 px bar. The two grid-size icons beside it are 28 × 29 px each. The visual design language gives filter controls 52 px with a Control border and icon buttons 44 px; G26 kept the plain opener. It fails if the button looks unlike the filter controls in the drawer, or if the drawer, the grid toggle or the desktop bar change behaviour.

## Requirements
1. **Filter button.** Below 750 px the button that opens the filter drawer looks like a filter control in the drawer and on the desktop bar: `--gamma-buy-control-height` tall, 1 px Control border, the card radius, the surface background, bold 17 px Inter in Coal, the same hover, and the theme's focus ring. Its icon stays, and so does the count when filters are active. Its left edge sits on the page margin. Its whole box is the tap target.
2. **Bar.** The bar grows with the button, so the products start 8 px lower; the gap between the bar and the grid stays as it is.
3. **Grid-size buttons.** Below 750 px each has a tap area of at least 44 × 44 px, and the two areas don't overlap. The icon tiles keep their size, colours and checked state, and the right one keeps its place; the left one may move by the few pixels this needs.
4. **Everywhere the bar shows.** Collections of every template and the search page, in light, dark and forced colours.
5. **Records.** G26's requirement 3 says what phones show. `DESIGN.md` and `.impeccable/design.json` describe the built result. The comment above the filter rules in `assets/gamma-branding.css` is true again.

## Acceptance criteria
- [x] A1 (R1, R2): at 320 and 390 px in French and English on a collection and the search page, the button's computed height, border, radius, background, font, weight and colour equal those of a filter control in the drawer; `elementFromPoint` returns the button at its four corners inset 2 px; the gap below the bar equals `dev`'s. With filters active the count shows and nothing wraps or overflows at 320 px.
- [x] A2 (R3): each grid-size button's tap area is at least 44 × 44 px at 320 and 390 px, measured with `elementFromPoint`; the icon tiles' size and checked style equal `dev`'s; a tap at the edge of each area changes the grid.
- [x] A3 (R1): a tap, Enter and Space open the filter drawer; Escape closes it with focus back on the button; the focus ring is whole.
- [x] A4 (R4): captures in light, dark and forced colours; no sideways scrolling at 320 px and at 200% zoom. At 768 and 1440 px the collection page is unchanged from `dev`.
- [x] A5 (R5): the spec, `DESIGN.md`, the sidecar and the comment read back against the rendered values.
- [x] A6: `npm run check:all` passes with no new warning.

## Out of scope
- The desktop bar's grid-size buttons, the drawer's content, labels, the filters' order.

## Decisions
- D1 (Q79): framed at 52 px, not 44 px and not a larger tap area on plain text. Superseded: G26's plain phone opener, which followed revision G's mock-up.
- D2 (Q79): the grid-size buttons keep their look; only the tap area grows.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance. Rendered checks on Gamma-Dev previews, never port 9292. No Admin change; no Primary operation beyond the push of `dev` that integration needs.

## Checks
- `npm run check:all`.
- `rendered-check` for A1–A4.

## Steps
1. Style the button, the bar and the tap areas; check A1–A4.
2. Update the spec, `DESIGN.md`, the sidecar and, if it lists Horizon selectors the change now relies on, README's "Updating Horizon"; check A5 and A6.

## Progress
Done, measured on Gamma-Dev on the tree of the branch's last commit, against `dev` at `e45bc42`.
- A1: button 110.8 × 52 px in French, 104.2 × 52 px in English, 138.8 and 132.2 px with a count of 2, at x = 16; its height, border, radius, background, font, weight, colour and line height equal a drawer filter's on the collection and the search page at 320 and 390 px; the four corners hit; the gap under the bar is 8 px, as on `dev`, with the bar at 52 px instead of 44; no wrap or overflow.
- A2: the tap areas are 44 × 45 and 45 × 45 hit pixels, side by side; the tiles stay 28 × 29 px with the same colours; taps 1 px inside each edge switch the grid.
- The icons share the 8 px between them, and each area takes the rest of its width on its outer side, so neither icon moves and the right area ends 1 px from the screen's edge.
- A3: tap, Enter and Space open the drawer, Escape closes it with focus on the button; the ring is 2 px at 3 px, whole.
- A4: light, dark and forced colours at 390 px, the five other collection templates, and 200% zoom (195, 320 and 384 px wide) without sideways scrolling. Below 300 px the button drops its icon and takes 8 px of padding: from 195 to 320 px, with and without a filter count, the bar stays on one row with the right icon in place, the whole button keeps its taps, and both tap areas are 44 px, except the left one at 195 px in French with a count (39 px). At 768 and 1440 px the collection page is unchanged in both languages; the only pixels that differ are the store hours in the status row, which follow the clock.
- A5: read back. README's "Updating Horizon" names the new selectors.
- A6: `npm run check:all` passes: 0 errors, 52 warnings, 63 tests.
- With filtering turned off in the block, the bar holds only the sort list and the grid-size icons and keeps its 44 px (by its rule, not rendered: no template does this).
- Evidence: `build/phone-filter-bar/` in the folder under References.

## Review
Independent, read-only, with the findings checked in the browser.
- Fixed: at 200% zoom on a 390 px phone the grid-size icons wrapped, left the right margin and took taps from the button's edge.
- Not changed: the bar's fixed height includes the block's padding, as Horizon's does, so very uneven top and bottom padding set in the editor would push the button out of the bar. Every template uses even padding.
- At 160 px, half the narrowest supported width, the icons shrink beside a filter count; the button still keeps its taps.

## References
- `assets/gamma-branding.css` (filters and sort block); `blocks/filters.liquid` (`.facets-toggle`, `.facets-toggle__button`); `snippets/grid-density-controls.liquid`.
- Mock-ups and measurements: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-15-6c0197d-design-language-mismatches/` (`fig-filter.jpg`, `mock.mjs`, `values-filter.json`; the chosen one is `framed52`).
