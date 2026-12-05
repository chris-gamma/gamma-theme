# Trimming the development plan's decisions and questions

Status: ready
Repository: gamma-theme · Branch: `docs/plan-slim-decisions` from `dev` once `docs/plan-slim-features` ([plan-slim-features.md](plan-slim-features.md)) is integrated

The last of three plans for the development plan, after [plan-agent-setup.md](plan-agent-setup.md) and [plan-slim-features.md](plan-slim-features.md).

## Goal
The questions table and the decision log (about 58 KB together) repeat each other and the features: a settled question's long resolution is often restated as a dated decision and again as a feature requirement, and superseded decisions sit beside the ones that replaced them. Each decision should be stated once, briefly, with its reason, and the open questions should be visible at a glance.

## Requirements
1. The questions table splits into "Open questions" (open or partly decided, each naming the row or store task it blocks) and "Settled questions". IDs don't change.
2. A settled question's resolution becomes its answer in one or two sentences; the feature it governs holds the detail.
3. Each decision row becomes one or two sentences with its reason, and keeps its date.
4. A decision row that only restates a settled question is removed, since the question's row holds the answer.
5. A superseded decision row is removed, and the row that replaced it names what it replaced in a few words; this includes the 2026-11-10 and 2026-11-21 rows that made `dev` Primary's published theme.
6. Nothing else changes: open questions keep their substance, every decision's substance survives in a decision row, a settled question or the feature it governs, and links and references to Q IDs elsewhere in the plan still hold.

## Acceptance criteria
- [ ] A1 (R1): both tables exist, every Q ID appears exactly once across them, and each open question names what it blocks.
- [ ] A2 (R2, R3): every settled answer and every decision row is at most two sentences, and every decision row has a date and a reason.
- [ ] A3 (R4, R5): no decision row restates a settled question or survives its replacement; the report lists each removed row and where its rule now lives.
- [ ] A4 (R6): an independent read-only review of the branch against this plan finds no decision lost or changed in meaning.
- [ ] A5: `npm run check:all` passes, `git diff --check dev...HEAD` is clean, every `](#…)` link resolves, and the diff changes only `docs/development-plan.md` and this plan.

## Out of scope
- Settling open questions.
- The features, the branch table and the other sections, which the earlier two plans covered.

## Decisions
- D1: Trim and deduplicate, not only shorten (Chris).
- D2: This comes after the features are reshaped, so a decision row is removed only once the feature it governs states its rule.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance. Documentation only: no store operation and no other repository.

## Checks
- `npm run check:all` passes, after `npm ci --ignore-scripts` on the Node version in `.nvmrc` where `node_modules` is missing.
- `git diff --check dev...HEAD` is clean.
- A throwaway script outside the repository, removed afterwards: the Q ID count across the two tables (A1) and the anchor check (A5).
- The independent review of A4.

## Steps
1. Split the questions table and shorten the settled answers (R1, R2).
2. Trim the decision log, removing the rows that restate a settled question or were superseded (R3–R5).
3. Run the checks and write the report (A3's list).

## Progress
Not started; waits for `docs/plan-slim-features`.

## References
- The plan template: `~/.claude/skills/plan-work/plan-template.md`.
