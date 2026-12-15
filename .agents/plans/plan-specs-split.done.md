# The development plan split into specs and a decisions log (T59)

Status: done
Repository: gamma-theme · Branch: `docs/plan-specs-split` from current `dev`, once `chore/plans-roadmap` ([plans-roadmap.done.md](plans-roadmap.done.md), T58) is integrated.
Verified against: `dev` at `54c5d18`, with T58's changes as its plan sets them out. Section sizes below are from `54c5d18`.
Specs: all of `docs/development-plan.md`, as T58 leaves it.

## Goal
After T58, `docs/development-plan.md` still holds the project-wide requirements, the 39 features' specifications and the decision log in one file of about 380 KB, which every plan cites by section and every agent has to search. Chris's layout keeps lasting requirements in `.agents/plans/specs/<area>.md` and settled decisions in `.agents/plans/decisions.md`, beside the roadmap and plans. This branch moves the content there with its text unchanged, so a plan's Specs line names one short file and an integration folds its verification note into it. It fails if any requirement, criterion or its checked state, verification note, decision, question, ID or link is lost or reworded, or if an instruction still sends a reader to `docs/development-plan.md`.

## Requirements
1. **Files (D1).** The content moves into these files under `.agents/plans/`, each section whole and in its present order, and `docs/development-plan.md` no longer exists:
   - `specs/overview.md`: the project overview and objectives; "Architecture and project-wide requirements" without "Visual design language"; what T58 leaves of "Implementation approach" (the shape of a feature, the prototype reference, the verification references); the feature index and the paragraphs around it, each feature linked to its file; "Completion and verification"; "Optional extensions" (about 22 KB).
   - `specs/foundation.md`: Phase 1, G01 and G02 (9 KB).
   - `specs/shared-presentation.md`: Phase 2, G03–G06 and G32 (38 KB).
   - `specs/products.md`: Phase 3, G07–G12 and G39 (38 KB).
   - `specs/search-rental.md`: Phase 4, G13 and G14 (13 KB).
   - `specs/business-content.md`: Phase 5, G15–G17 (21 KB).
   - `specs/promotions.md`: Phase 6, G18–G23 (53 KB).
   - `specs/design-language.md`: "Visual design language", Phase 7's introduction and gate 2 mapping, "Building the revamp" with the revamp checks, what T58 leaves of "Completing the revamp" (its opening lines and the Horizon behaviour reported and not changed), G25, and "Store data and content for the revamp" (about 46 KB).
   - `specs/header-footer.md`: G30, G33, G34, G35 and G38 (43 KB).
   - `specs/storefront-pages.md`: G26–G29, G31, G36 and G37 (30 KB).
   - `specs/acceptance.md`: Phase 8, G24 and the connected-journey matrix (9 KB).
   - `specs/releases.md`: "Releases and the live theme" (15 KB).
   - `decisions.md`: "Open decisions and prerequisites": its introduction, open questions, settled questions, and material requirement and architecture decisions (42 KB).
2. **Text unchanged.** Every line of the base file is in exactly one new file, unchanged, except:
   - headings: each file's title is `#`, its top sections `##` and their subsections one level below each. `overview.md` keeps the base's title; a file holding one whole section of the base (the phase files, `releases.md`, `decisions.md`) takes that section's heading as its title; `design-language.md`, `header-footer.md` and `storefront-pages.md` take short titles of their own. Every other heading keeps its text, so its anchor stays the same;
   - links, rewritten to the new file and the same anchor;
   - sentences that name the development plan as a place ("This plan holds…", "the decision table below", "this plan needs only…"), reworded to name the spec, the roadmap or the decisions log.

   Feature status lines, criteria and their checked state, and verification notes are unchanged.
3. **Each file explains itself.** Each file opens with its title and one sentence on what it holds. `specs/overview.md` links each other spec file, the roadmap and the decisions log, and the roadmap's intro links the overview and the decisions log instead of the development plan.
4. **The decisions log.** Open questions come first, then settled questions, then material decisions, each table with its columns and rows. Material decisions gain an ID column before Date, numbered M01 onward in table order (M01–M38 on `54c5d18`), with their dates kept, so the features' "decision of <date>" citations still resolve. The log's opening says that a new question takes the next Q number and a new material decision the next M number, and that each records who settled it. Existing rows get no attribution they don't already state.
5. **Links.** Every link into the development plan, from inside it, the roadmap, the plans or the SCS proposals, points at the new file and the same anchor.
6. **Pointers.** Everything that sends a reader to the development plan by path, or tells an agent to read or record something there, names the new file:
   - AGENTS.md: "Project" says `.agents/plans/` holds the roadmap, the specs, the decisions log and one plan per branch, and to follow the decisions log's approved decisions; "Tests and documentation" exempts `.agents/plans/` alone.
   - README.md line 73: the roadmap, specs and decisions log in `.agents/plans/`, linking the roadmap.
   - PRODUCT.md line 53: `specs/design-language.md`, "Visual design language".
   - The skills: `design-review` lines 9, 58 and 126 (the feature's spec, the visual design language, decisions recorded in the spec and the decisions log); `horizon-update` lines 62 and 98 (the glossary in `specs/shared-presentation.md`, G32; the update recorded in the specs); `performance-check` line 10 (targets in the specs, open questions in the decisions log); `integrate` step 2, whose first check drops `':!docs/development-plan.md'` (it already leaves out `.agents`), and step 5, whose verification note and feature status go in the feature's spec file.
   - The plans still to be implemented: their Specs lines name the spec file and feature (for example "Specs: `specs/design-language.md`: G25 (Design language foundation)"), and their steps and notes that name the development plan ("update G25's record in the development plan", the development plan's "Visual design language") name the spec file.

   Done plans and the SCS proposals' prose stay as they are (D9, D10). Mentions of "the development plan" as the name of the whole set, such as AGENTS.md's "the plan's glossary" and the `integrate` skill's description, stay (D11).
7. **Nothing else changes.** No requirement, ID, status or decision changes.

## Acceptance criteria
- [ ] A1 (R1): the 13 files exist with the sections R1 lists, and `docs/development-plan.md` doesn't. `git log --follow -- .agents/plans/specs/overview.md` reaches the development plan's history.
- [ ] A2 (R2): a line-by-line accounting maps every line of the base file to exactly one line in the new files, identical or differing only by heading level or a rewritten link; every other difference is in the report's list of reworded sentences, with old and new text, and each is of R2's third kind.
- [ ] A3 (R2): per feature, the number of acceptance criteria and of checked ones, and the status line, match the base.
- [ ] A4 (R4): each decisions table's rows match the base in number and text, with the M IDs added in table order and the dates unchanged; the log's opening states R4's numbering rule.
- [ ] A5 (R5, R6): every relative link and `#anchor` in AGENTS.md, README.md, PRODUCT.md, `.agents/` and `docs/` resolves; `git grep -n 'development-plan'` matches only done plans, the two migration plans and the SCS proposals' "Evidence base" lines, each listed in the report.
- [ ] A6 (R3, R6): reading each changed instruction, a reader is sent to the right file: the overview links the other eleven spec files, the roadmap and the decisions log, and each Specs line in the plans still to be implemented names the file holding its features.
- [ ] A7 (R7): every G, T, S, Q, A, F and P- ID referenced at the base is still referenced.
- [ ] A8: `npm run check:all` passes, `git diff --check dev...HEAD` is clean and every commit on the branch shows `G`.
- [ ] A9: an independent read-only review against this plan, commit by commit given the diff's size, finds no lost requirement, criterion state, note, decision, ID or link and no changed meaning; its findings are fixed or recorded in Review.

## Out of scope
- Moving the plans and the order of work: [plans-roadmap.done.md](plans-roadmap.done.md) (T58).
- Rewording, slimming or re-verifying any feature, settling questions, or changing statuses.
- Per-feature spec files (D1).
- The SCS proposals' prose and `docs/map_previews/` (D10).
- Other repositories that cite the development plan: `gamma-campaign-manager/docs/plan.md` (historical), `gamma-pim/docs/decisions.md` and `docs/ui/design-system.md`, `gamma-agentic-commerce/PLAN.md` (its C1 and C2 rows): suggestions in the report (D8).
- CHANGELOG.md.

## Decisions
- D1: A full split by phase (Chris), with Phase 7 in three files because it is about 100 KB alone, 120 KB with "Visual design language", and its features fall into the shared foundation, the header and footer, and the pages. One file per feature was the finer alternative; the phase grouping and its introductions win.
- D2: The development plan is renamed to `specs/overview.md` in a commit with no content change, and the other files are carved out of it, so its history follows into the overview (A1).
- D3: Heading text stays the same so anchors survive; only levels change under the new file titles.
- D4: "Visual design language" goes with the design-language spec, because the revamp features and the `design-review` skill read it with them.
- D5: "Store data and content for the revamp" stays a spec, in `specs/design-language.md`, because it says what S9 and S10 set, not when.
- D6: Material decisions take M IDs, because the log numbers each decision and several share a date; no other ID family uses M.
- D7: `docs/` type, since the change is the plan's documents; the agent files only follow them.
- D8: This repository only (Chris).
- D9: Done plans stay unchanged (Chris); the plans still to be implemented change only in their Specs lines and the pointers R6 lists.
- D10: The SCS proposals and `docs/map_previews/` stay in `docs/`; only links change, and the proposals' prose, including their "Evidence base" lines, stays.
- D11: "Development plan" stays the name of the whole set, and the plan-only commit stays "Update development plan", as AGENTS.md says.
- D12: This branch starts from current `dev` once T58 is integrated, before the header font fix (T49).

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance. Documentation and agent instructions only: no theme file, store operation, preview or rendered check. Don't touch other repositories, other worktrees or files outside the repository. Throwaway scripts for the accounting live outside the repository and are deleted afterwards. Integration and pushes follow AGENTS.md and the `integrate` skill. If T58 isn't integrated when this starts, stop and ask. If a plan change reaches `dev` while this branch is open, carry it into the new files before integration.

## Checks
- `npm ci --ignore-scripts` where `node_modules` is missing, then `npm run check:all` passes.
- `git diff --check dev...HEAD` is clean; `git log --format='%G? %h %s' dev..HEAD` shows `G` on every line.
- Throwaway scripts comparing `git show <base>:docs/development-plan.md` with the branch, rerunnable on any revision: line accounting (A2), criteria counts (A3), decisions rows (A4), links and anchors (A5), IDs (A7).
- `git grep -n 'development-plan'` (A5).
- The independent review (A9).
- No rendered checks: nothing renders differently.

## Steps
1. Start the branch from `dev` with T58 integrated; record the base in Progress and take the base's inventories.
2. Rename the development plan to `specs/overview.md` (A1).
3. Carve out `decisions.md` with the M IDs and its numbering rule (A4).
4. Carve out the phase files, then the three design-language files, each with its title and opening sentence, rewriting links as each section moves (A2, A3).
5. Update the pointers in the instructions and the plans still to be implemented (A5, A6).
6. Run every check and inventory on the final tree, get the independent review, record the results in Progress and Review, and set this plan's Status and its roadmap row to in review (A7–A9).

## Progress
Steps 1–5 done on `docs/plan-specs-split` from `dev` at `7224d77`, with T58 integrated (`cfa673a`); `npm run check:all` passed there, and no plan change reached `dev` while the branch was open. Step 6 is done but for the independent review (A9). Remaining: that review and integration.

Results on the final tree, from throwaway scripts comparing `git show 7224d77:docs/development-plan.md` with the branch (deleted afterwards):
- A1: the 13 files exist and `docs/development-plan.md` doesn't. The rename commit has no content change, and `git log --follow` on the overview reaches `b6bdaed`, the theme's first commit (173 commits).
- A2: of the base's 1,404 non-blank lines, 1,356 map one to one to a new line that is identical or differs only by heading level or a rewritten link. The other 48: the 39 feature-index rows (each ID now links its spec, R1), the material decisions' separator row (the ID column, R4), and the 8 lines holding the reworded sentences below. The 74 new lines without a base line are those same changed lines, the three new titles, the 13 opening sentences and the overview's list of specs.
- A3: 39 features, 220 criteria, 16 checked, and every status line, as on the base.
- A4: open questions 8 of 8 and settled questions 51 of 51 in base order, identical but for Q26 below; material decisions 38 of 38 with M01–M38 in table order and dates unchanged, 36 identical once links are normalised, M01 and M29 below. The log opens with the numbering rule.
- A5: all 167 relative links in AGENTS.md, README.md, PRODUCT.md, `.agents/` and `docs/` resolve, anchors included. `git grep -n 'development-plan'` matches only the done plans `integrate-plan-state`, `plan-agent-setup`, `plan-slim-decisions`, `plan-slim-features` and `plans-roadmap`, this plan, and line 7 ("Evidence base") of each SCS proposal.
- A6: the overview links the eleven other spec files, the roadmap and the decisions log; the roadmap's intro links the specs and the decisions log; each Specs line in the plans still to come names the file holding its features (`design-system-doc.done.md` has none).
- A7: the 203 IDs referenced in the repository's Markdown at the base are all still referenced, and the 186 in the development plan are all in the new files.
- A8: `npm run check:all` passed (Theme Check no errors, 53 warnings as on `dev`; types; 31 tests; whitespace); `git diff --check dev...HEAD` is clean; every commit shows `G`.

Reworded sentences (R2's third kind), old → new:
- `design-language.md`, "Visual design language": "Where they and this plan differ, this plan records the decision." → "Where they and the specs differ, the specs and the decisions log record the decision."
- `overview.md`, "Implementation approach": "This plan holds the features with their requirements and acceptance criteria, the open questions and the decisions;" → "The specs hold the features with their requirements and acceptance criteria, and the decisions log the open questions and the decisions;"
- `overview.md`, the shape of a feature: "Implementation records and test logs don't belong here:" → "… don't belong in the specs:"
- `overview.md`, "Progress tracking": "this plan needs only enough information to maintain the requirements and current acceptance state." → "the specs need only enough information …"; "Record material changes … in the decision table below." → "… in the decisions log." (linked to its material decisions)
- `decisions.md`, Q26: "This departs from the colour roles above (" → "This departs from the colour roles in the visual design language (" (linked)
- `decisions.md`, M01: "with feature scope and status tracked here" → "… tracked in the specs and the roadmap"
- `decisions.md`, M29: "replace G22's specification and the app track here," → "… the app track in the roadmap,"

Calls made without the plan:
- Every feature is a `##` section with `###` subsections in its spec file, so `design-language.md` keeps "Phase 7 — Storefront design language" as a `##` section holding only its introduction and gate 2 mapping, beside "Building the revamp", "Completing the revamp", G25 and the store data. If a nested Phase 7 is preferred, only heading levels change; anchors stay.
- The overview's description of a feature's shape names `### Requirements`, `### Acceptance criteria` and `### Verification`, to match the new levels.
- The feature index links each ID to the feature's heading in its spec; the overview's opening lists the spec files by phase with their feature IDs.
- The `horizon-update` skill names `specs/shared-presentation.md` without G32: skills name features without plan IDs, and the `integrate` skill's step 2 flags IDs added under `.agents` outside the plans.
- AGENTS.md's "Tests and documentation" keeps "and the agent files" beside `.agents/plans/`; only the old path went.
- The `integrate` skill's step 5 puts the verification note in the feature's spec file, with its status there and in the overview's feature index, as "Progress tracking" asks.
- The References lines of the plans still to come group their citations by file (`specs/…`, `decisions.md`, the roadmap) instead of "Development plan:". `spec-filters.md` step 5's "T56's row in the development plan" names the roadmap, where T58 moved rows.
- `design-system-doc.done.md` has no Specs line, but its goal and requirement 3 named the development plan's "Visual design language" as PRODUCT.md's authority; both now name `specs/design-language.md`, as PRODUCT.md does.

## Review
Independent read-only review of `86c8888`:
- F1: the SCS proposal's line 3 linked "the visual design language" to the overview: fixed, it links `specs/design-language.md#visual-design-language`.
- F2: AGENTS.md's plan workflow still added the verification note "to the development plan": fixed, it says "to its spec", as the `integrate` skill does.
- F3: M01 and M29 were reworded to name "the development plan" (R2 allows only a spec, the roadmap or the decisions log): fixed, they name the specs and the roadmap.
- F4: the `integrate` skill's first ID check prints `PRODUCT.md` line 3 ("approved") and the SCS proposal's line 3 ("G18", "Gamma-Dev"): both words were already on those lines on `dev` and only the links changed, the same case Chris accepted for T58; no change.

## References
- Plan-work's description of specs and the decisions log: `/home/chris/.agents/skills/plan-work/SKILL.md`; implement-plan's step 7 on folding verification notes into specs: `/home/chris/.agents/skills/implement-plan/SKILL.md`.
- The development plan's headings and sizes on `54c5d18`: `grep -n '^#' docs/development-plan.md`. The anchors linked inside it: `#visual-design-language`, `#store-data-and-content-for-the-revamp`, `#completing-the-revamp`, `#building-the-revamp`, `#branch-sequence`, `#releases-and-the-live-theme`, `#from-row-to-branch`, `#pilot-and-launch-setup`, `#connected-journey-matrix`.
- The earlier slimming of the development plan and its lossless checks: `plan-slim-features.done.md`, `plan-slim-decisions.done.md`.
