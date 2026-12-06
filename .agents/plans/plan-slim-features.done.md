# Slimming the development plan's features

Status: done
Repository: gamma-theme · Branch: `docs/plan-slim-features` from `dev` once `docs/plan-agent-setup` ([plan-agent-setup.done.md](plan-agent-setup.done.md)) is integrated

The second of three plans for the development plan; [plan-slim-decisions.done.md](plan-slim-decisions.done.md) follows it.

## Goal
`docs/development-plan.md` is 523 KB, most of it implementation records, test logs and planning-era hedges inside the 38 feature sections, with the settled rules buried in them. Each feature should read as its current specification: what it does, how it's accepted and where its verification stands. The full text stays in Git history.

## Requirements
1. **Shape.** Every feature takes this shape, in this order: its heading; one status line (priority, status, dependencies, its rows); a purpose of two or three sentences; `#### Requirements`, one numbered list of settled rules covering behaviour, appearance, data and edge cases, citing the Q or decision a rule came from; `#### Acceptance criteria`; `#### Verification`, one short note per integrated branch; and a closing "Prototype:" line. A feature with distinct increments (G08's pickup, G19's stages, G04's prototype carry-overs) may group its requirements under short bold lead-ins within the one list.
2. **The rule in the plan.** The plan's section on how a row becomes a branch also gives this shape, says that implementation records and test logs don't belong (the code, Git and the design-review evidence folders keep them) and that integration records follow the shape, and names this branch's base as the last revision with every feature's full text.
3. **Settled rules, not hedges.** Where a requirement says to agree, decide, research or verify something that has since been settled (in the questions table, the decision log or an implementation record), it states the settled rule. What's still undecided stays, with its open Q.
4. **Nothing needed is lost.** Every requirement, settled rule, data contract (metaobject and metafield fields, settings and names merchants use), acceptance criterion and its checked state, open item, accepted limitation and recorded upstream issue survives in meaning. So do the measurements a rule depends on: the Brand badge contrast ratios and any contrast shortfall (AGENTS.md requires both), and the performance figures behind Q22. A Horizon dependency or `Gamma:` edit that a removed record names, and that README's "Updating Horizon" doesn't list, stays as a one-line requirement.
5. **Verification notes.** One short paragraph per integrated branch: the branch or merge, the revision checked, what passed in summary, what's still open, and any accepted limitation. Store handles and theme IDs only where an open check or a requirement needs them.
6. **What goes.** Implementation records (file-by-file descriptions, internal structure, build order), test logs, measurements no rule depends on, review narratives, and the old fixed subsections (Purpose, Expected behaviour, Appearance and placement, Technical requirements, Edge cases, "Built so far", "Local implementation").
7. **Criteria keep their count and state.** Wording may be tightened to point at the requirements; a merged or split criterion is listed in the report.
8. **Project-level design sections.** "Visual design language", "Completing the revamp" (with its list of Horizon behaviour reported and not changed), Phase 7's introduction, "Building the revamp", "Store data and content for the revamp" and G24's connected-journey matrix lose history, review narrative and repetition of AGENTS.md, and keep every rule, value, branch order, link, menu entry and content step.
9. **Nothing else changes.** The decisions and questions tables, the branch table, statuses, every ID and the substance of every decision stay as they are. Headings keep their anchors, or every link to a renamed heading is updated.
10. **Row plans keep pointing at the right place.** A plan in `docs/plans/` that names a feature's old subsection names the new one instead; on `07a730d`, `header-search-overlap.md`, `header-menu-two-lines.md` and `revamp-collections-search.md` name "Built so far". Nothing else in those plans changes.

## Acceptance criteria
- [ ] A1 (R1, R2, R6, R8): every feature has the shape; none of the old subsection headings, "Built so far" or "Local implementation" remain; the plan states the shape and names the full-text revision.
- [ ] A2 (R4, R9): every ID (G, T, S, Q, A, F, P-…, stage numbers) referenced at the base revision is still referenced, unless the report says why.
- [ ] A3 (R7): per feature, the number of acceptance criteria and how many are checked are unchanged, except for merges or splits listed in the report.
- [ ] A4 (R4, R5): every open or pending item at the base revision (scan for "open", "pending", "not run", "not yet", "still", "awaiting", "unrendered") appears in a verification note, an unchecked criterion or an open question; the report lists each and where it went.
- [ ] A5 (R3, R4, R8): an independent read-only review of the branch against this plan finds no lost requirement, settled rule, data contract, criterion state, open item, accepted limitation or required measurement, and no changed meaning; its findings are fixed before integration.
- [ ] A6 (R1): the report gives each feature's size before and after, and the file's; a feature still above 6 KB states why.
- [ ] A7 (R10): no plan in `docs/plans/` names "Built so far", "Local implementation" or another removed subsection.
- [ ] A8: `npm run check:all` passes, `git diff --check dev...HEAD` is clean, every `](#…)` link resolves to a heading, and the diff changes only `docs/development-plan.md`, this plan and R10's pointers.

## Out of scope
- The decisions and questions tables: [plan-slim-decisions.done.md](plan-slim-decisions.done.md).
- What [plan-agent-setup.done.md](plan-agent-setup.done.md) changed: permissions, store tasks, the branch sequence, Releases.
- Settling open questions, changing statuses or re-verifying anything: this rewrites the record, it doesn't extend it.
- README.md, AGENTS.md, the skills, the SCS proposals and other repositories. A gap found in README's Horizon dependencies goes in the report as a suggestion.
- Archiving removed text anywhere but Git history.

## Decisions
- D1: The merged shape (R1), chosen over keeping the old subsections trimmed, because the fixed scaffolding is most of what makes features long and hard to scan.
- D2: Removed text lives only in Git history, with the plan naming the full-text revision, because a second copy wouldn't be kept current.
- D3: The revamp's features are slimmed now, with the rest. "Completing the revamp" orders about fifteen revamp branches through January, and those integrated into `dev` while this branch is open have their plan changes carried into the slimmed text before integration.
- D4: One branch for all the features, since reshaping them is one change; it takes several implementing passes, with Progress kept current between them.
- D5: The review goes commit by commit, because the whole diff will be several hundred kilobytes.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance. Documentation only: no store operation and no other repository. Don't touch other sessions' worktrees.

## Checks
- `npm ci --ignore-scripts` on the Node version in `.nvmrc` where `node_modules` is missing, then `npm run check:all` passes.
- `git diff --check dev...HEAD` is clean.
- Throwaway scripts outside the repository, removed afterwards, comparing the base revision (`git show <base>:docs/development-plan.md`) with the branch so any pass can recompute them: the ID inventory (A2), criteria counts per feature (A3), the open-item scan (A4), sizes (A6) and the anchor check (A7).
- The independent review of A5.
- No rendered checks: nothing renders differently.

## Steps
Sizes are on `dev` at `07a730d`.
1. Start the branch from `dev`; note the base revision in Progress and take the inventories of the base.
2. State the shape and the full-text revision in the plan (R2).
3. G01–G06 and G32, with G04's prototype carry-overs (65 KB).
4. G07–G12, with G08's pickup section (51 KB).
5. G13–G17 (52 KB).
6. G18 and G19 (72 KB).
7. G20–G23 (36 KB).
8. G25–G38 with Phase 7's introduction, "Building the revamp" and "Completing the revamp" (about 94 KB).
9. G24 with its connected-journey matrix, "Visual design language" and "Store data and content for the revamp" (R8).
10. The row plans' pointers (R10).
11. Carry in any plan changes that reached `dev` meanwhile, run every check and inventory on the final tree, and write the report (A2–A4, A6 lists).

## Progress
Base: `dev` at `ee691c5` (the full-text revision the plan names); `dev` hadn't moved by the final checks, so nothing needed carrying in.
- Done: all steps. Every feature has the shape, the project-level sections are trimmed, the row plans point at the new subsections, and the independent review's findings are fixed.
- Notes: features still above 6 KB carry data contracts, approved design values or required measurements (G04, G08, G18–G20, G25, G30 and G32 most). No acceptance criterion was merged or split. G24–G38 never had a prototype, so the shape's "Prototype:" line applies only where a feature had one.
- Remaining: integration, with any plan changes that reach `dev` first carried into the reshaped text (D3).

## References
- The shape applied to G16 (8.6 KB today, about 3 KB after): the status line; "Customers plan a visit from the schedule that actually applies, holidays included, and every placement shows the same one."; requirements for the override → dated exception → regular entry precedence with the contact message as fallback, what makes an entry usable, the exception window and overlap order, the 50-entry limit, the table's notice, highlights and layouts, and Q35's closed-day wording, all taken from today's "Local implementation" paragraph; the seven criteria unchanged; one verification note for `feature/store-hours` (27 fixed-instant cases, the 50-entry fallback, both languages and placements at 320–1440 px; open: theme editor, screen readers, Firefox and Safari, DST authoring in Admin, Primary's content); "Prototype: `blocks/hours-table.liquid`, precedence kept, typed access, overlaps and dates redesigned."
- The plan's own rule that detailed evidence belongs outside the repository ("Progress tracking").
- AGENTS.md on `dev`: the Brand badge and Gamma Red contrast records it requires.
