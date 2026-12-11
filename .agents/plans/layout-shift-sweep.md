# Layout shift sweep (T76)

Status: in review
Repository: gamma-theme · Branch: `chore/layout-shift-sweep` from current `dev`.
Verified against: `dev` at `67762a9` (2026-12-11)
Specs: none

## Goal
Cold-load layout shift has been measured three times with scripts written for the occasion and kept only in evidence folders: the status row build, the header font fix and the final review (`/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-08-ad861c3-final-review/t70/sweep.mjs`, the most complete, grown from `2026-12-08-status-row-build/a1-sweep.mjs`). The performance-check skill measures CLS per page in its lab script but can't say which elements moved, at which widths, or how much each contributed. This branch keeps one maintained sweep in the skill so the next change that can move the layout is checked the same way, without a new script.

## Requirements
1. **Script.** `.agents/skills/performance-check/scripts/cls-sweep.mjs`, plain Node on the rendered-check skill's `cdp.mjs`, like `lab-perf.mjs`.
2. **Inputs as arguments.** Origin (default the preview, `http://127.0.0.1:9293`), output folder, paths (French and English), widths (default 320, 390, 768, 1440), touch on or off per width (touch by default below 990 px, Horizon's desktop breakpoint), network throttle (none or the lab script's slow phone network) and runs per path and width. Nothing hard-coded for one store, theme, port or evidence folder.
3. **Cold loads.** Each load starts with no cache and no stored state except the preview's own password handling, and page loads stay at least 1.5 s apart (the storefront rate limit).
4. **Shift sources.** For each load: total CLS, each layout-shift entry with its time and value, and its sources as a selector path and the element's before and after rectangles. Optional selectors name elements to report on even when they didn't move.
5. **Summary.** A JSON file with every load and a short text summary: per path and width, the median CLS and the largest recurring sources, with loads that failed or timed out listed apart.
6. **Guidance.** The skill says when to run the sweep (changes that can move content during load: fonts, the header and status row, heroes, images without fixed dimensions, late-injected blocks), how to compare a baseline with the branch (the rendered-check skill's `PREVIEW_PATH` baseline), and that it doesn't replace the lab script's CLS on the slow profile.

## Acceptance criteria
- [x] A1 (R1, R2): run against the preview of current `dev` with defaults on `/` and `/en`: one JSON and one summary file in the named folder; the script contains no store domain, theme ID, fixed port other than the default or evidence path. Shown by: the files and a grep.
- [x] A2 (R3): loads are cold (cache disabled, fresh profile or cleared storage per load) and spaced 1.5 s or more. Shown by: the load timestamps in the JSON and a read of the code.
- [x] A3 (R4): with a deliberate shift (a 200 ms delayed spacer injected through a page script option, or a known shifting page), the source selector and rectangles of that element appear in the output. Shown by: that run's output.
- [x] A4 (R4): an optional selector that doesn't move is reported with a zero contribution. Shown by: the output.
- [x] A5 (R5): a path that returns 404 or times out is listed as failed, and the summary still covers the others. Shown by: that run's output.
- [x] A6 (R6): the skill's text reads as R6 says, in the skill's voice. Shown by: read-back.
- [x] A7: `npm run check:all` passes.

## Out of scope
- Changing `lab-perf.mjs` or the rendered-check capture scripts.
- Colour contrast by state and a no-JavaScript pass, which are also kept only in evidence folders; they get their own plans if they recur.
- New dependencies.

## Decisions
- D1: the script lives in performance-check, beside `lab-perf.mjs`, because it measures load behaviour, and reuses rendered-check's CDP helper as `lab-perf.mjs` does.
- D2: arguments over environment variables, matching `lab-perf.mjs`'s style of positional output file and paths, with options for the rest.

## Open decisions
None.

## Progress
Branch `chore/layout-shift-sweep` from `dev` at `682a97f`. Evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-11-682a97f-layout-shift-sweep/`, run against the branch's preview of Gamma-Dev's development theme on port 9293 (the branch changes no theme files, so it serves `dev`'s theme).

Runs below are in `final/`, made with the script as committed after the review's fixes.

- A1: `final/a1/` holds `cls-sweep.json` and `cls-sweep.txt` from the defaults on `/` and `/en` (24 loads, all HTTP 200 with the storefront's titles; median CLS 0 at every width). The script names no store domain, theme ID or evidence path; its only port is the default origin's 9293.
- A2: each load opens a new tab with the cache disabled, after clearing the browser cache, cookies and the origin's storage; the script waits 1.5 s from the previous load's start, and `startedAt` shows starts at least 3.4 s apart.
- A3: `final/a3-a5/` with `--script shift.js` (a 120 px spacer put at the top of `main` 200 ms after DOMContentLoaded): the hero, doors and promotions sections are named as sources in both runs, with the hero's rectangle at 1440 px moving from y 117 to 237; median CLS 0.1178 at 390 px and 0.0725 at 1440 px.
- A4: in the same run, `--watch header-component` reports 0 in every load, and a selector that matches nothing reports 0 and says it wasn't on the page.
- A5: the same run's 404 path is listed as four failed loads (HTTP 404) under the summary of `/en`; `final/a5-timeout/` (`--timeout 2000 --net slow`) lists both loads as failed with no load event.
- A6: the skill's Layout shift sweep section and its description, read back.
- A7: `npm run check:all` passes (Theme Check 52 warnings, no errors, as on `dev`; 59 tests).
- Shared paths: `final/siblings/` (`shift-menu.js` puts a 200 px item at the start of the menu) moves three menu items that share one selector path in a single 0.0025 shift; the summary gives that path 0.0025 per load, the load's CLS.

Calls the plan left open: CLS is reported as Chrome's largest session window, with the plain sum of shifts beside it in the JSON; a shift's value counts toward every source it names, since Chrome doesn't split it; touch or pointer per width is a `t` or `p` suffix on `--widths`; the summary also names the largest source that moved in only one load.

## Review
Independent review of `b320985` against the plan (read-only; it couldn't run the script or checks). Findings and dispositions:
1. The A1 and A3–A5 outputs came from the script before its last summary change. Fixed: every run was made again into `final/` with the final script.
2. A shift that moved several siblings sharing a selector path counted once per sibling, so a path could exceed the load's CLS. Fixed: each path counts once per shift; shown by `final/siblings/`.
3. A failure clearing the browser or opening a tab escaped the per-load handling and lost the whole sweep. Fixed: those steps are inside the load's error handling, and the JSON is written after every load. Set aside: a DevTools call that never answers still hangs the run, since `cdp.mjs` has no call timeout and changing it is outside this plan.
4. A7 was left unchecked. Fixed.
