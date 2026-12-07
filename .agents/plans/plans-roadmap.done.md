# Plans in .agents/plans, ordered by a roadmap (T58)

Status: done
Repository: gamma-theme · Branch: `chore/plans-roadmap` from current `dev`, before the header font fix (T49) (D15). The first of two plans: [plan-specs-split.done.md](plan-specs-split.done.md) (T59) starts from `dev` once this branch is integrated.
Verified against: `dev` at `54c5d18`
Specs: `docs/development-plan.md`: "Implementation approach" ("From row to branch"), "Branch sequence", the order in "Completing the revamp" and "Progress tracking". No feature's requirements change.

## Goal
Chris's planning workflow keeps per-branch plans in `.agents/plans/`, written from one template, with `roadmap.md` beside them as the single order of work. This repository still keeps its 23 plans in `docs/plans/`, and its order is split between the development plan's branch table and the numbered list in "Completing the revamp". After this branch every plan is in `.agents/plans/`, one roadmap table orders all the work, the plans still to be implemented carry the template's new lines, and AGENTS.md and the `integrate` skill send planning, implementation, review and integration to the same files. It fails, even if every file moves, if a row's ID, scope, dependencies, launch placement or status is lost or changed, if a plan's requirements change, if a moved file loses its Git history, or if a live link or instruction still points at the old place.

## Requirements
1. **One place for plans.** Every file in `docs/plans/` (23 on `54c5d18`) moves to `.agents/plans/` with its name unchanged, and `docs/plans/` no longer exists. Each moved file's history follows the move (`git log --follow`).
2. **Done plans unchanged (D12).** The ten `.done.md` plans move byte for byte. Their mentions of `docs/plans/` and the development plan stay as the record of their time.
3. **Plans still to be implemented get the template's lines (D12).** Each of the 13 other plans gains:
   - under its Repository line, a line reading "Verified against: `dev` at `<commit>` (when written)", with `07a730d` for ad-band, backorder-wording, design-system-doc, header-font-swap, home-doors, product-card-presets, quick-add-collapsed-label, revamp-business-pages, revamp-cart, revamp-footer and revamp-home, and `3158dff` for revamp-product-page and spec-filters;
   - under that, a Specs line naming the development plan's features its roadmap row names, by ID and heading, in the form "Specs: `docs/development-plan.md`: G25 (Design language foundation)": ad-band G37; backorder-wording G25, G32; header-font-swap G30, G33; home-doors G36; product-card-presets G25; quick-add-collapsed-label G25; revamp-business-pages G31; revamp-cart G28; revamp-footer G30, G38; revamp-home G29; revamp-product-page G27; spec-filters G39; design-system-doc reads "Specs: none";
   - a `## Review` section between Progress and References reading "No review yet."

   Pointers to the order or to other plans name the roadmap and relative plan links instead: "as the development plan's order sets" (revamp-home, revamp-cart, revamp-product-page), "the development plan's T46 row" (design-system-doc), `docs/plans/spec-filters.md` (revamp-product-page) and `docs/plans/revamp-product-page.md` (spec-filters). Status, goals, requirements, criteria, decisions, steps and every other line stay as they are.
4. **The roadmap.** `.agents/plans/roadmap.md` follows the roadmap template in plan-work's folder:
   - **Intro.** What the project is and where it stands, in two or three sentences, linking the development plan for features, acceptance criteria and decisions.
   - **Order of work.** One table of every T row (T1–T3 as one row, through T57) plus T58 and T59, with columns `#` (the T ID), Work area (a link to the row's plan where one exists, otherwise its branch name), Scope, Depends on, Launch and Status. Scope and Depends on keep the branch table's text. The branch table's Launch text splits between Launch (placement and dates) and Status. Status opens with the template's word (planned, draft, ready, in review, done or not needed), followed by the cell's own status text unchanged: the integration with its date and merge commit, a reason a row isn't needed, open checks or a row's later fixes. A row with a plan takes that plan's Status word. A Q that "Completing the revamp" gives an item and its row's Scope lacks is added to that Scope.
   - **This migration's rows.** T58: [plans-roadmap.md](plans-roadmap.done.md); Scope "Plans moved to `.agents/plans/` and ordered by this roadmap; the template's new lines in the plans still to be implemented; AGENTS.md and the `integrate` skill"; Depends on "Current `dev`"; Launch "Before T49"; Status "ready", set to "in review" when this branch's work is finished. T59: [plan-specs-split.done.md](plan-specs-split.done.md); Scope "The development plan split into specs by phase and a decisions log"; Depends on "T58"; Launch "Before T49, after T58"; Status "ready".
   - **Row order.** Integrated rows by the integration date their Launch text states, and by T number within a day; then T58 and T59; then the remaining rows in "Completing the revamp"'s order (T49, T45, T50, T51, T37, T52, T53, T56, T38, T39, T40, T54, T46); then T41, T16, T55, T42 and T31; then T14, not needed.
   - **Store and server tasks.** S1–S11 keep their own table under the order of work, with their columns and text unchanged and a Status column added: done for S1, S2, S5, S6 and S7; partly done for S9; planned in the app repository for S3 and S4; planned for S8, S10 and S11. The app track paragraph (A1–A9 and the Primary cutover) follows it.
   - **Rules of order.** The branch sequence's introduction, the revamp schedule, cut line and coherence, the notes on G02, the combined T1–T3 branch and the T17–T19 numbering, and "Completing the revamp"'s paragraph on the header and card fixes landing before T37 and rebasing onto `dev`. Their text is kept, except sentences that describe the old place or the old rules, which say instead that rows are in order of work, that a branch with a plan gets a row with the next T number, and that a branch without a plan still needs none.
   - **Current state.** The branch sequence's "Current state" paragraph.
5. **The development plan after the move.** "Branch sequence", and "Completing the revamp"'s order list and its paragraph on the fixes, are replaced by a one-line pointer to the roadmap. "From row to branch" says where plans live (`.agents/plans/<branch name without its type prefix>.md`, renamed to `.done.md` there once integrated) and that rows and their status are in the roadmap, and keeps its paragraph on the shape of a feature. "Progress tracking" names the roadmap for row status. Every link to `#branch-sequence`, `#from-row-to-branch`, `#completing-the-revamp` or `plans/…`, in the development plan and in `docs/scs-redesign-proposal-with-app.md` ("branch sequence", line 412), resolves to the roadmap or the moved plan. Everything else in the development plan stays, including "Completing the revamp"'s opening lines (with the plans' new place) and its list of Horizon behaviour, the feature index and the paragraphs around it, the features and the decision tables.
6. **Instructions.** AGENTS.md says:
   - in "Project", that the roadmap in `.agents/plans/roadmap.md` holds the order and status of work and the development plan holds features, acceptance criteria and decisions, and that a plan for one work area goes in `.agents/plans/<work-area>.md`;
   - in "Branches and commits", that plans live in `.agents/plans/`; that a new branch gets its row in the roadmap first and a branch in the roadmap keeps its name there (in place of "the plan's tables"); that branches are integrated in the roadmap's order; and that an integration is recorded by marking the roadmap row done with its merge commit, adding the feature's verification note and renaming the plan to `.done.md`, in the "Update development plan" commit (D14);
   - in "Tests and documentation", that `.agents/plans/` is exempt from the plain-voice rule as `docs/plans/` was.

   The `integrate` skill's step 5 records the same things in the same places, with the "Current state" paragraph in the roadmap, and step 2's ID check leaves out `.agents/plans/` while still checking the skills. Nothing else in AGENTS.md or the skill changes.
7. **No stale pointers.** Afterwards, no file in the repository names `docs/plans` except the done plans and the two migration plans.

## Acceptance criteria
- [ ] A1 (R1): `git ls-files docs/plans` prints nothing and `.agents/plans/` holds every name from the base's `docs/plans/`. Shown by a loop running `git log --follow --oneline` on each moved file, which reaches commits from before the move.
- [ ] A2 (R2): each done plan's blob on the branch equals its blob on the base (`git rev-parse <base>:docs/plans/<file>` against `HEAD:.agents/plans/<file>`).
- [ ] A3 (R3): each other plan's diff against its base copy shows only the three additions and the listed pointer edits, and its Status line is unchanged.
- [ ] A4 (R4): every T and S ID in the base's branch sequence appears exactly once as a roadmap row, and T58 and T59 read as R4 sets them; each row's Scope and Depends on match the base apart from added Qs, and every word of its base Launch cell is in its Launch or Status; every Q in "Completing the revamp"'s list is in its row; each S row has the Status R4 gives it. Shown by a script comparing base and branch, listing any difference.
- [ ] A5 (R4): rows follow R4's order, checked by the script against the base's dates and the "Completing the revamp" list; every row with a plan links it and shows the plan's Status.
- [ ] A6 (R4, R5): every sentence removed from the development plan is in the roadmap unchanged, or in a report list of rewritten sentences with old and new text, limited to the old place and the old rules.
- [ ] A7 (R5, R7): every relative link and `#anchor` in AGENTS.md, README.md, PRODUCT.md, `.agents/` and `docs/` resolves to an existing file and heading; `git grep -n 'docs/plans'` matches only the files R7 allows.
- [ ] A8 (R6): AGENTS.md's and the `integrate` skill's diffs make only R6's changes, shown by reading them. Step 2's two checks, run against this branch, print nothing, while the same checks without the new exclusion list lines from the roadmap and the plans.
- [ ] A9: every G, T, S, Q, A, F and P- ID referenced in `docs/` at the base is still referenced in `docs/` or `.agents/plans/`.
- [ ] A10: `npm run check:all` passes, `git diff --check dev...HEAD` is clean and every commit on the branch shows `G`.
- [ ] A11: an independent read-only review against this plan finds no lost or changed row text, ID, plan requirement, link or history; its findings are fixed or recorded in Review.

## Out of scope
- Splitting the development plan into specs and a decisions log: [plan-specs-split.done.md](plan-specs-split.done.md) (T59).
- Plan statuses, requirements and criteria, and re-checking any plan against current `dev`.
- README.md, PRODUCT.md and the `design-review`, `horizon-update` and `performance-check` skills, which name the development plan, still in place after this branch.
- The SCS proposals beyond the one link, and `docs/map_previews/` (D13).
- Other repositories, `/home/chris/shopify/gamma-scs-handoff/roadmap.md` (which this roadmap replaces) and agent memory: suggestions in the report (D10).
- CHANGELOG.md, which records storefront changes.

## Decisions
- D1: Two branches, this one and T59, because where plans live and how the work is ordered is one change and how the requirements are organized is another; the development plan stays whole and correct between them.
- D2: The moves are committed with no content change, so Git's rename detection holds for every file (A1).
- D3: "Verified against" names the commit each plan was written at, marked "when written", because this branch doesn't re-check them; implement-plan checks the drift from there.
- D4: The roadmap's `#` column keeps the T IDs, and the table's order replaces the old rule that numbers give the order.
- D5: Launch and Status are separate columns, so status uses the template's words while each row's placement and dates stay.
- D6: Store and server tasks keep their own table, since they're ordered by what they're needed before; the app track stays a paragraph pointing at the app repository's plan.
- D7: A branch with a plan gets a roadmap row with the next T number, as plan-work requires; this migration is T58 and T59. Their rows go in with this branch's roadmap; the development plan's branch table isn't edited for them beforehand.
- D8: Integrated rows are ordered by their stated dates, not by Git: ten of the commits the rows cite (T4–T8, T19–T23) are branch tips reached through other merges, so first-parent order can't place them. The rows not in "Completing the revamp" follow the schedule and cut line: T41 by 2027-01-22 if time allows, T16 from 2027-01-25, T55 at the soft launch, T42 after it, and T31, undated after T30. Each row's Launch text still says when, so the position decides nothing new.
- D9: The `integrate` ID check leaves out `.agents/plans/` because plans carry IDs by design; skills must still have none.
- D10: This repository only (Chris). The campaign app, shipping and other repositories keep their layouts until each gets its own plan.
- D11: The development plan is split fully, by phase, into twelve specs and a decisions log in T59 (Chris); this branch takes only the order out of it.
- D12: Light touch on existing plans (Chris): done plans move byte for byte; the 13 others get only the three template additions and fixed pointers, with statuses unchanged.
- D13: The SCS proposals and `docs/map_previews/` stay in `docs/` (the map script writes there). Only their links change; the proposals' "Evidence base" lines stay as history.
- D14: The plan-only commit stays "Update development plan", as AGENTS.md says, with "development plan" naming the roadmap, specs, decisions log and plans together.
- D15: T58 and T59 come now, before the header font fix (T49), while no plan is being implemented; moving plans during an implementation would break its paths. This branch is integrated once reviewed, and T59 then starts from current `dev`.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance. Documentation and agent instructions only: no theme file, store operation, preview or rendered check. Don't touch other repositories, other worktrees or files outside the repository. Throwaway scripts for the inventories live outside the repository and are deleted afterwards. `repowise generate` needs Chris's approval and isn't needed.
- Integration and pushes follow AGENTS.md and the `integrate` skill. This branch is integrated after its review, before T59 starts.
- If a branch with a plan is in progress when this starts, stop and ask. If a plan or a row reaches `dev` while this branch is open, carry it into the moved plans and the roadmap before integration.

## Checks
- `npm ci --ignore-scripts` on the Node version in `.nvmrc` where `node_modules` is missing, then `npm run check:all` passes.
- `git diff --check dev...HEAD` is clean; `git log --format='%G? %h %s' dev..HEAD` shows `G` on every line.
- Throwaway scripts comparing the base (`git show <base>:<path>`) with the branch, rerunnable on any revision: history follow (A1), blob identity (A2), plan diffs (A3), row inventory and text (A4), order (A5), removed sentences (A6), links and anchors (A7), IDs (A9).
- `git grep -n 'docs/plans'` (A7) and the `integrate` step 2 checks (A8).
- The independent review (A11).
- No rendered checks: nothing renders differently.

## Steps
1. Start the branch from `dev`; record the base in Progress and take the base's inventories.
2. Move the plans (A1, A2).
3. Write the roadmap from the branch sequence and the revamp order, replace them in the development plan with pointers, and fix every link to them (A4–A7).
4. Add the template's lines to the 13 plans and fix their pointers (A3).
5. Update AGENTS.md and the `integrate` skill (A8).
6. Run every check and inventory on the final tree, get the independent review, record the results in Progress and Review, and set this plan's Status and its roadmap row to in review (A9–A11).

## Progress
All steps done on `chore/plans-roadmap` from `dev` at `54c5d18` (no plan branch in progress at the start; `npm run check:all` passed there). Remaining: review by Chris and integration.

Results on the final tree:
- A1–A5, A7, A9: a throwaway script comparing `54c5d18` with the branch reported no differences. Every moved plan's `git log --follow` reaches commits from the base or earlier; the ten done plans keep their blobs; the 13 others differ only by R3's additions and pointers, statuses unchanged; 57 roadmap rows in R4's order, each base Launch word in Launch or Status, S statuses as R4 gives them; 110 relative links in 39 files resolve; `git grep docs/plans` names only `plan-agent-setup.done.md`, `plan-slim-features.done.md` and this plan; none of the 267 IDs in `docs/` at the base is lost.
- A10, on `995b4a6`: `npm run check:all` passed (Theme Check 0 errors, 53 warnings as on the base; 31 tests pass); `git diff --check dev...HEAD` clean; every commit shows `G`.
- A8: step 2's second check prints nothing, and lists the roadmap and plans without the new exclusion. The first check prints one line: the SCS proposal's line 412, which R5 rewrites and which already carried S1, T1–T6 and T16. R6 leaves that check unchanged, so A8 can't hold as written there.

Calls made without the plan:
- Work area cells link the plan with the branch name as link text, so rows keep their branch names.
- Launch shows "—" where the base cell held only status (T14, T24); those cells' first word is lowercased after the status word.
- Links whose content stayed in the development plan keep their target (`#from-row-to-branch`, and `#completing-the-revamp` for the Horizon behaviour list); links to moved content point at the roadmap; anchors in moved text point back into the development plan.
- The development plan's "Implementation approach" opening sentence, which named "the branch order and status", now names the roadmap for them.
- The `integrate` skill drops "or in its own commit when the branch isn't a row", since every branch with a plan now has a row; AGENTS.md drops the `feature/` note "add it to the plan's tables first" for the general row sentence.
- The 19 "Completing the revamp" list items are carried as rows (ID, plan link, Qs in Scope); their short titles are not, since each row's Scope holds the full description.

Rewritten sentences (A6), old → new:
- Development plan, "Implementation approach": "…the branch order and status, the open questions and the decisions." → "…the open questions and the decisions; the order of work and its status are in the roadmap."
- "From row to branch": "Each row under Branch sequence gets a plan at `docs/plans/<…>.md`, such as … for `fix/header-menu-two-lines`." → "Rows and their status are in the roadmap. A row's plan is at `.agents/plans/<…>.md`, such as … for `fix/header-menu-two-lines`, and is renamed to `.done.md` there once the branch is integrated."; "After integration the row records the merge, …, and the plan file stays in `docs/plans/`." → "After integration the roadmap row records the merge, …, and the plan stays in `.agents/plans/`."
- Feature index: "the revamp's schedule is under Branch sequence" → "is in the roadmap"; "The branch sequence for the remaining theme work is set out under Branch sequence." → "The order of the remaining theme work is set out in the roadmap."; "(T34–T42 under Branch sequence)" → "(T34–T42 in the roadmap)".
- "Branch sequence" → "The order of work, its status and the store and server tasks are in the roadmap."
- "Completing the revamp": "under `docs/plans/`" → "under `.agents/plans/`"; "**Order.** One branch at a time, in this order:", the list and the fixes paragraph → "The order of these branches is in the roadmap." (the roadmap's order of work says "the rest one branch at a time, in the order they'll be made").
- G25 and G30 status lines: "under Completing the revamp" → "in the roadmap".
- "Progress tracking": "…in each specification." → "…in each specification; row status is in the roadmap."
- Roadmap, from the branch sequence: "divided into the branches below" → "above"; "Branches keep the names below" → "the names in the order of work"; "Feature work added later gets a row named the same way, and integrated branches are kept; fixes, refactors, maintenance and documentation outside these rows need no row." → "A branch with a plan gets a row with the next T number, named the same way, and integrated branches are kept; a branch without a plan still needs no row."; "is listed first as store and server tasks" → "is listed after the order of work as store and server tasks"; "Within each track, numbers give the order;" → "Within each track, rows are in order of work;"; "in the order that Completing the revamp sets" → "in the order of work above"; the labels "Store and server tasks (no branch)", "Theme track (this repository)" and "Current state" became headings or the order of work's intro.
- SCS proposal line 412: "in the development plan's branch sequence" → "in the roadmap".
- "Completing the revamp"'s order list: items "T<n>, <title>" → rows of the order of work, without their titles; each row's Scope holds the description. Titles: T43 "the header search field only with the inline menu"; T36 "collections and search"; T44 "the mega menu panels' pointer path and height"; T47 "the menu on two lines from 750 px"; T48 "menu links to the rental site in a new tab"; T49 "no header shift when the body font loads"; T57 "one menu bar that follows the pointer"; T45 "Quick Add with no label showing when collapsed"; T50 "the remaining backorder wording"; T51 "the card plate in new product list and recommendations sections"; T37 "home"; T52 "the home doors"; T53 "the ad band"; T56 "typed specifications and filters"; T38 "product page"; T39 "cart"; T40 "footer and hours table"; T54 "contact and business pages"; T46 "the design system document".
- Link targets only: the development plan's links to plans now go to `../.agents/plans/`.

## Review
Reviewed at `995b4a6` (an earlier read-only review covered `0ac583e`):
- F1: step 2's first check prints the SCS proposal's line 412 (A8): accepted by Chris; the line already carried those IDs and only its link changed.
- F2: the `integrate` skill's step 5 drops the "isn't a row" case and the word "there": kept as a recorded call (see Progress), since every branch with a plan now has a row.
- F3: References lines in seven open plans still cite "Completing the revamp" by name: out of scope (R3 keeps every other line); the section still exists and points at the roadmap.
- F4: A10 had no result on the final tree: fixed, results recorded in Progress.
- F5: the order list's short titles were neither in the roadmap nor in the rewritten-sentences list (A6): fixed, listed there.

## References
- Plan and roadmap templates and the workflow: `/home/chris/.agents/skills/plan-work/` (SKILL.md, plan-template.md, roadmap-template.md), `/home/chris/.agents/skills/implement-plan/SKILL.md`, `/home/chris/.claude/skills/deliver-work/SKILL.md`; `/home/chris/.claude/CLAUDE.md`, "Planning and handoffs".
- Earlier reshaping of the development plan: `docs/plans/plan-agent-setup.done.md`, `plan-slim-features.done.md`, `plan-slim-decisions.done.md`, `integrate-plan-state.done.md`.
- An earlier roadmap drawn from the development plan at `4ca9147`, outside the repository: `/home/chris/shopify/gamma-scs-handoff/roadmap.md`. A reference for row wording, not an authority; it predates T56 and T57.
- Files that name the old paths or the branch tables on `54c5d18`: AGENTS.md lines 7, 39, 40 ("the plan's tables"), 42, 45 and 74; `.agents/skills/integrate/SKILL.md` lines 3, 29–31 and 76–94; `docs/development-plan.md` lines 121–127, 191–280, 1263–1289 and 1833–1839; `docs/scs-redesign-proposal-with-app.md` line 412; the plans named in R3.
