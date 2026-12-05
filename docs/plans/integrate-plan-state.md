# Integrate skill and the plan's current state

Status: ready
Repository: gamma-theme · Branch: `chore/integrate-plan-state` from current `dev` (`ae06408`, with `docs/plan-agent-setup` merged)

## Goal
The `integrate` skill's development plan step still asks for the "State on …" paragraph, which `docs/plan-agent-setup` replaced. An agent following it should record an integration the way the development plan's "From row to branch" section now describes: the merge in the row, a short verification note on the feature, and a "Current state" paragraph kept current in place.

## Requirements
1. **Row.** Step 5 says the row's state records the integration into `dev` with the merge commit, as the integrated rows already do.
2. **Verification note.** Step 5 says each feature the row serves gets a short verification note, or has its existing one updated: the revision checked, the checks run with their results, and any accepted limitation. The revision is the one the skill's checks ran on.
3. **Current state.** Step 5 says the "Current state" paragraph under "Branch sequence" is updated in place when the merge changes what it says (what the themes carry, which store tasks have run, which checks are open), replacing what's out of date rather than adding a dated entry.
4. **Unchanged rules.** The plan update stays one "Update development plan" commit on `dev`; another branch is still recorded only when it changes a feature's status or a decision; commits are still cited by short hashes in backticks. Nothing else in the skill changes.

## Acceptance criteria
- [ ] A1 (R1–R3): step 5 names the row's merge record, the feature's verification note with its three parts, and the in-place "Current state" update.
- [ ] A2 (R3): no text in `.agents/skills/` refers to a "State on …" paragraph or asks for dated history in the plan.
- [ ] A3 (R4): the diff changes only step 5 of `.agents/skills/integrate/SKILL.md` and this plan, and the commit, recording and citation rules are still there.
- [ ] A4: `npm run check:all` passes and `git diff --check dev...HEAD` is clean.

## Out of scope
- `docs/development-plan.md`, AGENTS.md and the other skills.
- Recording past integrations again in the new form.

## Decisions
- D1: The skill points to the plan's sections by name and says what goes in each, without restating the plan's wording, so a later change to the plan's layout needs only a small edit here.
- D2: The verification note's revision is the one step 3 (or a rerun after step 4) checked, because that's the evidence the merge relies on.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance. Agent configuration only: no store operation, no theme file and no other repository. `.claude/skills/integrate` is a link to `.agents/skills/integrate` and needs no change.

## Checks
- `npm ci --ignore-scripts` on the Node version in `.nvmrc` if `node_modules` is missing, then `npm run check:all` passes with only README's known Horizon warnings.
- `git diff --check dev...HEAD` is clean, and `git diff --stat dev...HEAD` lists only the skill and this plan.
- A search of `.agents/skills/` for "State on" finds nothing.
- No rendered checks: nothing renders.

## Steps
1. Commit this plan on the branch.
2. Rewrite step 5 of the skill (A1–A3).
3. Run the checks and read the diff (A4).

## Progress
- Done: steps 1–3. Step 5 of the skill lists the row, the verification note and the "Current state" paragraph.
- Checks: `npm run check:all` passes; `git diff --check dev...HEAD` is clean; the diff touches only the skill and this plan; "State on" no longer appears in `.agents/skills/`.
- Remaining: none.

## References
- `docs/development-plan.md`: "From row to branch", the T rows under "Branch sequence" and its "Current state" paragraph.
- [plan-agent-setup.done.md](plan-agent-setup.done.md), whose review noted the skill's stale reference.
