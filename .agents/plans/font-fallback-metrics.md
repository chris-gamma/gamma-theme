# Metric-matched fallback fonts instead of preloads (T70)

Status: ready
Repository: gamma-theme · Branch: `fix/font-fallback-metrics` from current `dev`
Verified against: `dev` at `eadca79` (2026-12-08)
Specs: `specs/header-footer.md`: G30 requirement 10 and G33 requirement 10, with their layout-shift criteria

## Goal
The header font-swap fix (T49) preloads the body font's regular face on every page, and the h1 font's face on the home page, so text doesn't move when the fonts arrive. In the batch's final review the Inter preload held first paint back by about 690 ms on the chainsaws collection and the cart (phone profile, 4× CPU, against the same branch with the preload blocked; lab evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-08-ad861c3-final-review/fcp/`). That is far more than the ~264 ms D3 of T49 accepted for the home page. The lab shares bandwidth regardless of priority, so it probably overstates the real cost, but this hasn't been measured. Chris chose metric-matched fallback faces instead (M41): text paints at once in a local font sized to the web font's metrics, so the swap moves nothing measurable. It fails if anything in the status row, header or hero moves more than with the preloads, or if pages look different once the fonts have loaded.

## Requirements
1. **No preloads.** The body font's preload and the home page's h1 font preload in `snippets/stylesheets.liquid` go.
2. **Matched fallbacks.** Each font family the store's settings use above the fold (Inter at 400 and 700, Oswald at 500) is followed in its CSS stack by fallback faces built on local fonts, with `size-adjust`, `ascent-override`, `descent-override` and `line-gap-override`. These are set so the fallback's average character width and line box match the web font's. They cover the platforms' usual local fonts: Arial (Windows, macOS, iOS) and Roboto (Android) for Inter; Arial Narrow and Roboto Condensed, or the nearest that exists, for Oswald. Liberation Sans and Liberation Sans Narrow are also covered, so Linux and the lab use a matched fallback too. A platform without a match falls through to the next face and then to Horizon's stack, as today.
3. **Reusable.** The override values are per font family, kept in Gamma's own snippet, and derived from the font files' metrics. A family with no entry gets no fallback face and behaves as Horizon does. Nothing names the store.
4. **Same once loaded.** After the fonts load, every page looks exactly as on `dev`. `font-display: swap` and the faces Shopify serves stay as they are.
5. **Horizon changes.** Any edit inside a Horizon file (likely the font stacks in `snippets/theme-styles-variables.liquid`) starts with a `Gamma:` comment. README's "Updating Horizon" names it and what to check, and replaces the preload's entry.

## Acceptance criteria
- [ ] A1 (R1): phone profile, 4× CPU, 10 interleaved runs against `eadca79`. FCP medians on `/collections/chainsaws` and the cart with one item are at least 500 ms lower. On `/` and the product `mse-141-c-q`, FCP and LCP are no higher. On the desktop profile, FCP and LCP are no higher on all four pages. Shown by: `lab-perf-final.mjs` (final review's `perf/`), with its summaries.
- [ ] A2 (R2, R4): T49's sweep, with A1's and A4's cases and two complete runs, plus F1's case. F1 is an announcement that needs one more step but no cut, cold on Fast 4G at 390 and 768 px.
  - There is no layout-shift entry with a source in the status row, the phone search icon or the home hero's heading.
  - Header shifts are only those D8 of T49 accepts, each no larger than at `eadca79` in the same case.
  - Each case's total is within 0.005 of `eadca79`'s.
  - The sweep records which local face rendered before the web font arrived, to show the matched fallback was in use.
  - Shown by: the sweep's per-load records, run against `eadca79` and the branch.
- [ ] A3 (R4): after fonts are ready plus a second, every A2 case matches `eadca79` within 1 px: the row's step and cut, the header's height and menu lines, the boxes of the logo, menu, search and actions, and the hero heading's lines. Shown by: the sweep's after-load records.
- [ ] A4 (R2): first-paint captures, with the web fonts blocked, at 390 and 1440 px in French and English, of the home page and a collection page. The fallback text is legible, nothing overlaps or is cut that isn't cut once loaded, and the status row's step equals its loaded step. Measured with each fallback face: the width of the menu's longest French label and of the hero heading differ from the web font's by at most 2%. Shown by: captures and the recorded widths.
- [ ] A5 (R3, R5): the values live in a Gamma snippet with a short comment on how they were derived, and any Horizon edit is marked. README's "Updating Horizon" and G30 requirement 10 and G33 requirement 10 in `specs/header-footer.md` describe the fallbacks instead of the preload. T49's D3 is noted as superseded by M41. Shown by: read-back.
- [ ] A6: `npm run check:all` passes.

## Out of scope
- Changing the fonts, their weights, `font-display`, or how Shopify serves the faces.
- Faces not used above the fold (italics, other weights).
- Shifts below the header and hero, and after interaction or scrolling (as T49).

## Decisions
- D1: the fallbacks replace both preloads, including the home page's h1 preload (M41).
- D2: values are derived from the font files and the local fonts' published metrics, with a throwaway script outside the repository. No dependency or build step is added.
- D3: shifts are measured in Chromium on Linux, with the Liberation faces standing in for Arial. Windows, macOS, iOS and Android rely on the same metric method and can't be measured here. The report names them as unmeasured.
- D4: if A2 or A3 isn't met, stop and report the measurements to Chris before changing anything else.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance.
- Rendered and lab checks on Gamma-Dev's test themes 191435309292 and 191436423404 (ports 9295 and 9296), never port 9292 or Chris's development theme. No Admin change; no Primary operation.

## Checks
- `npm run check:all`.
- `rendered-check` with T49's sweep scripts in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-7dd284d-header-font-swap/` (`a1-sweep.mjs`) and `2026-12-06-86cabb1-header-font-swap/diag.mjs`.
- `performance-check`'s lab runs for A1 with `lab-perf-final.mjs` from the final review's `perf/` folder.

## Steps
1. Derive the overrides and confirm which local fonts the lab's Chromium has.
2. Add the fallback faces and stacks, and remove the preloads.
3. Measure: A4's captures and widths, then A2 and A3, then A1.
4. Update README and the spec (A5), run `npm run check:all` (A6).

## Progress
Not started.
