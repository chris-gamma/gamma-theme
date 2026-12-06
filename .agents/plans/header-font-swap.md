# Header: no shift when the body font loads (T49)

Status: draft
Repository: gamma-theme · Branch: `fix/header-font-swap` from current `dev`. It starts after the menu rental links (T48, `feature/menu-rental-new-tab`) are integrated, and lands before the home page (T37), whose LCP check needs it.
Verified against: `dev` at `07a730d` (when written)
Specs: `specs/header-footer.md`: G30 (Header, mega menu and footer), G33 (Store status row)

## Goal
On a cold load the status row and the header move when the body font arrives, against G30's and G33's criteria. The review of 2026-12-04 measured 0.035 at 750 px in English. This branch preloads the body font so nothing in the row or header moves.

## Requirements
1. **Font swap (G30, G33).** On a cold load, nothing in the status row or header moves when the body font loads: no layout shift is attributed to either, and Inter 400 is in use at first contentful paint. The page's other shifts are out of scope.
2. **Page cost.** The home page's LCP at 390 and 1440 px is no worse than at `927b82d`, with the font now loading early alongside the hero image.

## Acceptance criteria
- [ ] A1 (R1): cold loads run with the cache off, unthrottled and under Lighthouse's Fast 4G profile, at 320, 390, 750, 768, 1024, 1280, 1440 and 1920 px in French and English. No layout shift is attributed to the status row or header, and Inter 400 is loaded at first contentful paint.
- [ ] A2 (R2): home page LCP at 390 and 1440 px is no worse than at `927b82d` (performance-check, 4× and 6× CPU).
- [ ] A3: `npm run check:all` passes; the status row's unit tests still pass.

## Out of scope
- The home page's own layout shift under throttling (about 0.08, not from the header; T37's performance check).
- Adding font faces or changing the fonts or their weights.

## Decisions
- D1: The fix preloads the body font's regular face, guarded for system fonts. It goes in as a marked addition to the stylesheet snippet Gamma already edits, and that file's entry in README's "Updating Horizon" says so.
  - The bold face is preloaded too only if A1 still attributes a shift to bold text; nothing beyond those two faces.
  - `font-display: optional` was tested and rejected: the row's script then settles on a different step with the fallback font, and the row and header still move.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance.
- Rendered and performance checks run on Gamma-Dev's development theme through the `rendered-check` and `performance-check` skills, on port 9293 after the identity check. No Admin or Primary operation is needed.

## Checks
- `npm run check:all` passes (Theme Check with no errors and only the known Horizon warnings in README.md, types, unit tests, whitespace).
- Cold loads: the evidence folder's `cls750.mjs` (unthrottled) and `cls-font.mjs` in its base mode (Fast 4G), at the eight widths in both languages, on `/` and `/en`.
- `performance-check` against `927b82d` for the home page.

## Steps
1. Add the preload; run A1, then A2. Add the bold face only if A1 requires it.
2. Finish. Run `npm run check:all`, then update G30's and G33's records in `specs/header-footer.md` (A3).

## Progress
Not started.

## Review
No review yet.

## References
- Review evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/` (`findings.md` #17; `cls/cls-font.json`; the scripts `cls750.mjs` and `cls-font.mjs`).
- Horizon declares the body font with `font_display: 'swap'` and no preload (`snippets/theme-styles-variables.liquid:46`). The theme loads Inter 400 and 700 and Oswald 500 (`config/settings_data.json:15-18`).
- Shopify's guidance: `font_url | preload_tag: as: 'font', type: 'font/woff2'`, guarded with `font.system?`, before `content_for_header`; the filter adds `crossorigin` for fonts.
- Tested on `4e6c37f` by injecting the same preload: Inter 400 loaded at first contentful paint, with no row or header shift at 430, 750 and 1024 px.
- Measured on `4e6c37f`: an unthrottled cold load of `/en` gave 0.035 at 750 px (the menu re-wrapping and row cells moving 4–5 px) and 0.0078 at 430 px.
