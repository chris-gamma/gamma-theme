# Development plan on the new agent setup

Status: done
Repository: gamma-theme · Branch: `docs/plan-agent-setup` from current `dev` (`07a730d` when this was planned, with the revamp completion's plans in place) · Worktree: `/home/chris/shopify/gamma-theme/.claude/worktrees/dev-plan-update-6e6562` (now on `claude/dev-plan-update-6e6562` at `main`, `77e7d1f`; switch to the new branch there)

The first of three plans for the development plan, each on its own branch and integrated before the next starts: this one, then [plan-slim-features.done.md](plan-slim-features.done.md), then [plan-slim-decisions.done.md](plan-slim-decisions.done.md).

## Goal
`docs/development-plan.md` should be the project-level plan the rewritten AGENTS.md expects: features, acceptance criteria, branch order and status, and decisions, with each branch planned in `docs/plans/` and every operational permission left to AGENTS.md. Today it restates permission rules that the pre-launch allowance overrides, calls its store tasks "sessions", carries a long dated history log and still has decisions that make `dev` a published theme.

## Requirements
1. **From row to branch.** A short section says what the plan holds and how a row becomes a branch, citing AGENTS.md's "Branches and commits" for the plan workflow rather than restating it: each row gets a plan at `docs/plans/<branch name without its type prefix>.md`, which settles the open questions the row depends on before it's ready; after integration the row records the merge, the feature gets a short verification note (revision, checks, accepted limitations), and the plan file stays in `docs/plans/`. This replaces "Implementation approach" steps 1–9 and the process text in "Progress tracking". The prototype paragraph (a reference, not an authority) and the Shopify documentation links stay; tool lists that AGENTS.md already covers go. "Completing the revamp" keeps its branch order and its links to the row plans, and leaves explaining row plans to this section.
2. **Permissions by reference.** Store operations, pushes, integration and releases are governed by one reference to AGENTS.md (Store access, Branches and commits, and its pre-launch allowance until the soft launch). Every per-item gate that contradicts it is removed or reworded: "separately authorized sessions", S8's "with approval for each change", S10's and the map previews' "Chris's go-ahead", the store-data section's pre-approval paragraph, "Pushes to `dev` and `main` keep needing Chris's approval", "integrated when Chris asks" in "Completing the revamp", "Store operations … remain separately authorized", and "require an authorized Shopify-rendered environment" (which becomes "needs rendering in Shopify"). These stay: Chris's approvals of wording, designs, the store name and similar content; authorization for upstream Horizon fixes; Chris's approval for real contact, newsletter, order or payment submissions; Chris's sign-in for theme editor checks; Chris's approval for the campaign app's server and VPS, which the allowance doesn't cover.
3. **Launch guards as a row.** The list of guards to restore at the soft launch moves out of "External services and operating boundaries" into a new theme-track row, `chore/launch-guards` with the next free T number, due at the soft launch: remove AGENTS.md's pre-launch allowance and restore the guards it set aside, listed as they are today.
4. **Store tasks, not sessions.** "Prerequisite sessions (no branch)" becomes "Store and server tasks (no branch)", its "Session" column becomes "Task", and prose that calls S1–S10 or the cutover a "session" says "task". IDs and content don't change. The plan names no working sessions anywhere.
5. **Current state, not history.** The dated narrative paragraphs under "Branch sequence" (the Stage 1–3 integration story and "State on 2026-11-27 …") become one short current-state paragraph: integration status lives in the table; what the published and development themes on each store carry; which store tasks have run; which checks are still open. A fact in them that's still needed (verification results, open checks, open questions, release facts, theme IDs) moves to the feature or section it belongs to, unless it's already there; pure history (push dates, `origin/dev` positions, fast-forwards, which commit recorded what) goes. The same applies to the Releases status paragraph and "Since <date> …" phrasing elsewhere.
6. **No stale theme facts.** The decision rows of 2026-11-10 and 2026-11-21, which make `dev` Primary's published theme, are marked superseded by the 2026-11-30 row, as the G22 MariaDB row already is. No sentence presents `dev` as a published theme, or a push to `dev` as changing one, as a current fact.
7. **Releases.** "Releases and the live theme" keeps its design, workflows and pilot results, opens with the current state, and points to README's "Releases" and the `release` skill for the procedure.
8. **Checks by reference.** "Feature completion" points to AGENTS.md's "Checks" for installation and `npm run check:all`, and keeps only what's specific to this plan: focused tests for complex contracts, and what needs rendering in Shopify.
9. **Nothing else changes.** Feature requirements, acceptance criteria, statuses, the decisions and questions tables apart from R6's marks, the substance of every decision, and all IDs stay as they are. Headings keep their anchors, or every link to a renamed heading is updated.

## Acceptance criteria
- [ ] A1 (R1): one short section describes the route from a row to its plan, branch and integration record, citing AGENTS.md; "Implementation approach" no longer has the numbered 1–9 process or the tool list.
- [ ] A2 (R2): a scan for `authoriz`, `approv`, `go-ahead` and `pre-approv` finds only the AGENTS.md reference, the approvals R2 keeps, and settled questions and decisions; the report lists every hit.
- [ ] A3 (R3): the `chore/launch-guards` row exists with the full guard list, and "External services and operating boundaries" no longer carries it.
- [ ] A4 (R4): "session" appears only for browser, customer, admin or Shopify CLI sign-in sessions and the French term « ouverture de session ».
- [ ] A5 (R5): "Branch sequence" has no paragraph narrating pushes or integrations by date; the report lists each fact moved out of a removed paragraph and where it now is.
- [ ] A6 (R6): both decision rows are marked superseded; a scan for "published theme" finds only correct current statements.
- [ ] A7 (R9): the sets of G, T, S, Q and A IDs before and after are equal, except for the new T row, and every `](#…)` link resolves to a heading.
- [ ] A8: `npm run check:all` passes, `git diff --check dev...HEAD` is clean, and the diff changes only `docs/development-plan.md` and this plan.

## Out of scope
- Rewriting the features into a new shape: [plan-slim-features.done.md](plan-slim-features.done.md).
- Splitting the questions table and trimming the decision log: [plan-slim-decisions.done.md](plan-slim-decisions.done.md).
- AGENTS.md, README.md, the skills and the Claude Code settings.
- The SCS proposals in `docs/`, which are background.
- Other repositories' plans, such as `gamma-campaign-manager`'s `docs/plan.md`.
- Settling open questions (Q01, Q08, Q12, Q13, Q18, Q22, Q23, Q34 and the revamp completion's new ones).

## Decisions
- D1: Three plans, because bringing the plan's rules in line, reshaping the features and deduplicating the tables are separate changes (AGENTS.md, "Branches and commits"); this one goes first because the other two build on its route section.
- D2: Operational permissions are referenced, not restated, because AGENTS.md's allowance ends at the soft launch and the plan shouldn't need editing then.
- D3: S1–S10 keep their IDs, because AGENTS.md, the skills and the app repository refer to them; "sessions" become "store and server tasks" because the new rules keep sessions out of plans and the allowance makes "separately authorized sessions" meaningless.
- D4: Decision dates and per-feature verification notes with their revision stay, because AGENTS.md allows them in this plan; only narrative history goes.
- D5: A row's plan file is named after its branch without the type prefix, as `docs/plans/header-search-overlap.md` already is, and stays after integration; status lives in the development plan's tables, and no "Plan" column is added.
- D6: The launch guards become a `chore/` branch row, because they're ordered work due at the soft launch.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance. Documentation only: no store operation and no other repository. Don't touch other sessions' worktrees.

## Checks
- `npm ci --ignore-scripts` on the Node version in `.nvmrc` (this worktree has no `node_modules`), then `npm run check:all` passes: Theme Check with no errors and only README's known Horizon warnings, types, unit tests and whitespace.
- `git diff --check dev...HEAD` is clean.
- Throwaway scripts outside the repository, removed afterwards: the ID inventory and anchor check (A7) and the phrase scans (A2, A4, A6), against the branch's base revision.
- One read of the whole diff for meaning: no requirement, criterion, status or decision changed in substance.
- No rendered checks: nothing renders differently.

## Steps
1. Start the branch from current `dev`; take the ID inventory and phrase scans of the base.
2. The route from row to branch, the boundaries without the guard list, feature completion and progress tracking (R1, R2, R8).
3. "Branch sequence": the store-task rename, the current-state paragraph with its facts moved, and the launch-guards row (R3–R5).
4. The feature sections and "Store data and content for the revamp": permission and session wording (R2, R4).
5. Releases and the superseded decision rows (R5–R7).
6. Run the checks and scans, and read the diff (A7, A8).

## Progress
- Done: steps 1–6. "Implementation approach" opens with "From row to branch"; the boundaries section refers to `AGENTS.md`; the store tasks are renamed; the dated narrative under "Branch sequence" is a current-state paragraph, with the integration records moved into the T rows and the verification facts into G19, G30, G32 and the release sections; the guard list is row T55. The features and the revamp's store data no longer carry per-item permission gates or call work sessions. Releases opens with its current state and points to README and the `release` skill; the decisions of 2026-11-10 and 2026-11-21 on `dev` are marked superseded.
- Checks: `npm run check:all` passes with README's seven Horizon warnings and 31 tests, with `.theme-check.yml` keeping Theme Check out of `node_modules`. `git diff --check dev...HEAD` is clean. The ID sets match apart from T55, and every `](#…)` link resolves.
- Review: an independent review against this plan found four small gaps, now fixed: T34's and T35's check results, the first release's check failure, the current state's claim about Primary checks, and a stale cutover sentence. It also noted that the `integrate` skill still points to the removed "State on …" paragraph, which is outside this plan.
- Remaining: none.

## References
- AGENTS.md on `dev` (`f0cfded`), especially "Pre-launch allowance", "Store access", "Branches and commits" and "Checks".
- The plan template: `~/.claude/skills/plan-work/plan-template.md`.
- The row plans already in `docs/plans/`, such as `header-search-overlap.md`, and the plan's "Completing the revamp", which links them.
- `chore/agent-guidance` (merged as `6d4c713`), which added the guard list to "External services and operating boundaries".
