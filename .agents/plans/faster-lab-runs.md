# Faster lab runs (T65)

Status: in review
Repository: gamma-theme · Branch: `chore/faster-lab-runs` from current `dev`, after the header font fix (T49) is integrated.
Verified against: `dev` at `b1aa254` (2026-12-07)
Specs: none

## Goal
The performance-check skill's lab script (`.agents/skills/performance-check/scripts/lab-perf.mjs`) spends most of each cold load on fixed waits and a fresh browser with a fresh password unlock. A three-build comparison at two CPU rates took about an hour on the header font fix (T49), and contention from other sessions forced reruns. This branch makes a pass take half the time or less, with the same measurements. It fails if the faster script measures something different from the current one, or if a load stops being cold.

## Requirements
1. **Same measurements.** The same profiles (phone 390 px with touch and the slow network, desktop 1440 px), the same metrics (FCP, LCP and its element, CLS, TBT, bytes by type), and every load cold: cache off and no state carried between loads except the storefront password cookie.
2. **No fixed waits.** A load ends when the page has finished: the load event has fired, and LCP and the network have been quiet for a short settle period. The current waits (12 s phone, 5 s desktop) become upper limits. A load that hits its limit is flagged in the output.
3. **One browser per pass.** The browser and the password unlock are reused across the loads of a pass.
4. **CPU rate per pass.** The phone profile's CPU slowdown can be set for a pass (4× by default, 6× when asked), as the evidence-folder copy used on the header font fix did.
5. **Machine load recorded.** Each load records the 1-minute load average. A load taken above a threshold (by default, half the logical cores) is flagged, and the summary says how many loads were flagged.
6. **Guidance.** The skill says when an earlier baseline may be reused instead of remeasured: same script and settings, same day, machine load recorded, and the baseline build measured once more at the end as a drift check that lands within its earlier spread plus the allowance. It also says when a comparison may stop at 5 runs: the two builds' ranges don't overlap and the median gap is more than twice the allowance. Otherwise 10 runs.

## Acceptance criteria
- [ ] A1 (R1): one build (current `dev`) measured back to back with the current script and the new one, 10 runs each, phone at 4× and desktop, on `/`. The new script's FCP and LCP medians are within 100 ms of the current script's, or within the current script's run-to-run range if that is wider; bytes by type are within 5%. Shown by: both JSON files and a summary.
- [ ] A2 (R2, R3): the same 10-run pass takes at most half the current script's wall-clock time. Shown by: start and end times in the summary.
- [ ] A3 (R2): with the upper limit set very low for one run, every load is flagged as having hit its limit, and the summary says so. Shown by: that run's output.
- [ ] A4 (R4): a pass at 6× records 6× in its output, and its phone FCP is later than the 4× pass's. Shown by: both outputs.
- [ ] A5 (R5): with the threshold set below the current load average for one run, every load is flagged, and the summary counts them. Shown by: that run's output.
- [ ] A6 (R6): the skill's guidance on baseline reuse and early stopping reads as R6 says, in the skill's plain voice. Shown by: read-back.
- [ ] A7: `npm run check:all` passes.

## Out of scope
- The shift-sweep scripts kept in design-review evidence folders, the rendered-check scripts, and the other performance-check scripts (`cart-timing.mjs`, `image-bytes.mjs`).
- Running builds in parallel or on more than one theme.
- Lighthouse, or any new dependency.

## Decisions
- D1: the script stays plain Node with the rendered-check skill's CDP helper (AGENTS.md: buildless, no new dependencies).
- D2: early stopping is guidance for whoever runs the comparison, not automatic, so a run's length stays predictable and its output stays comparable.

## Open decisions
- O1 (Chris): the page prefetches the checkout's scripts, styles and fonts after the load event, and the old script's `js` and `css` bytes counted however much of that arrived before its fixed wait ended. A script that ends a load when the page is quiet can't match those figures, so prefetched requests are counted apart as `prefetch`, and A1's byte comparison was made against the old script with only that split added. Earlier lab files' `js` and `css` include part of the prefetch and aren't comparable with the new ones. Recommended: accept the split as R1's "same measurements" and A1's comparison.

## Boundaries
AGENTS.md applies, including its pre-launch allowance.
- Lab runs use Gamma-Dev's development theme through the `performance-check` skill, on port 9293 after the identity check. No Admin, store data or Primary operation is needed.
- Run lab passes on a quiet machine. Check the load before each pass, and hold other sessions' heavy work while it runs.

## Checks
- `npm run check:all` passes.
- A1–A5 lab runs on Gamma-Dev, with evidence in a design-review folder as AGENTS.md says.
- Read-back of the skill's guidance (A6).

## Steps
1. Measure the current script on `dev` (the baseline half of A1 and A2).
2. Change the script (R1–R5) and run A1–A5.
3. Update the skill's guidance (A6), then run `npm run check:all` (A7).

## Progress
Implemented and in review. Evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-10-855dc9b-faster-lab-runs/` (`times.log` for each pass's start, end and load; a JSON file and log per pass; `summarize.mjs`; `lab-perf-old.mjs`, `lab-perf-old-split.mjs`, `lab-perf-new.mjs` and `lab-perf-new-3.mjs`, the copies run). All on `dev` at `855dc9b`, theme 190789222636; the 1-minute load stayed under 2.6, below the default limit of 4.
- The new script reuses the open connections between loads, as the old one did after its unlock. Shop's sign-in frame keeps its document request open, so frame documents don't count toward "quiet". The page prefetches the checkout's scripts, styles and fonts after the load event, and on the phone profile they arrive for more than 14 s; the old script's `js` and `css` bytes held however much of that arrived before its fixed wait ended (desktop `css` 77–132 KB on one build). Prefetched requests are now counted as `prefetch`, apart from the page's own bytes.
- A1 (met if O1 is accepted; the byte comparison is against the old script with only that split added, `old-2`): FCP and LCP medians, old → final script (`new-3`), phone 3502 → 3508 and 3742 → 3732 ms, desktop 536 → 532 and 672 → 680 ms; the earlier build of the script (`new-2`, which differed only in its summary line) gave 3558, 3826, 562 and 688. Page bytes by type equal (`other` 48 → 47 KB); page total 1293 phone, 989 → 988 desktop. Without the split (`old-1`), `js` and `css` aren't comparable: 947 and 1336 KB of `js` against the page's 437.
- A2 (met): 574 s (`old-2`; 578 s `old-1`) → 180 s with the final script (`new-3`; 183 s `new-2`) for 10 runs of `/` on both profiles, no load hitting its limit.
- A3 (met): `LIMIT=300`, 20 of 20 loads flagged, and the summary says so.
- A4 (met): `CPU=6`, 5 runs, `cpu: 6` on every phone load; phone FCP 3604 against 3558 ms at 4×, LCP 4060 against 3826, TBT 2004 against 1100.
- A5 (met): `LOAD_MAX=0.01`, 4 of 4 loads flagged busy, counted in the summary.
- A6 (met): the review's read-back found the skill's guidance matches R6.
- `new-1`, the first build, hit its limit on every load (316 s): Shop's sign-in frame keeps its document request open. Frame documents no longer count toward quiet.
- A7 (met): `npm run check:all` passed on the final tree (Theme Check 52 warnings, no errors; 48 tests).
- `CPU` sets the phone's rate only, as R4 says; the copy used on the header font fix slowed desktop too, so its desktop figures at 6× aren't comparable with this script's.
- The preview was stopped; the development theme holds `dev`'s files.

## Review
Reviewed at `1db262e` (reading only).
- F1: open as O1. A1's bytes pass only with the `prefetch` split, which the plan didn't name.
- F2: fixed. The A1 and A2 passes ran a build of the script before its summary line changed; `new-3` reran them with the final script.
- F3: fixed. A load with no load event within 30 s ended the pass with nothing saved; it's now recorded with its error, left out of the medians and counted in the summary. Checked by reading; no hung load was forced.
- F4: noted. Loads share open connections and the cookies the unlock left, as the old script's loads did after its unlock, and a closed tab's prefetches may still be downloading as the next load starts. None of it showed on `/`: the first load isn't an outlier and the medians match. Another page could differ.
- F5: fixed. Progress gave the load as 0.1–1.1; it reached 2.53.

## References
- The header font fix's lab evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-7dd284d-header-font-swap/` (`lab-perf-cpu.mjs`, the copy with a settable CPU rate; `run-a2.sh`, `lab-times.log` and `load.log` for the per-pass timing and load sampling).
- Per load today: about 4 s to launch a browser and unlock the password, 2 s of navigation, a fixed 12 s (phone) or 5 s (desktop) wait, then a 2 s cooldown.
