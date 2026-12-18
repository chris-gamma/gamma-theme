---
name: integrate
description: Merge a finished branch into dev the way this repository does it - checks, signed commits, plain commit messages, a no-ff merge commit, the development plan update, removing the branch's worktree, then the push. Use when Chris asks to integrate, merge or land a branch, or when a reviewed branch's plan says to integrate automatically.
---

# Integrate a branch into `dev`

For a branch Chris names, or one whose plan says "automatically" (or has no Integrate line while AGENTS.md
has its pre-launch allowance) and whose checks and review have passed. Such a plan also needs every
acceptance criterion met or excepted by Chris: one that needs his own review stays open until he has done it.
AGENTS.md ("Branches and commits") holds the rules; this is the sequence. Stop and report at the first step
that fails.

## 1. Ready to merge

```sh
git fetch origin
git status --short                      # clean
git switch <branch>
git merge-base --is-ancestor dev HEAD   # the branch contains current dev
```

- If `dev` has moved on and the branch was never pushed, rebase it onto `dev`
  (`git rebase dev`, then re-run its checks). If it was pushed, ask Chris how to bring it up to date.
- Stop any `shopify theme dev` you started before switching branches; a running preview uploads whatever
  the checkout holds.

## 2. Commits and text

```sh
git log --format='%G? %h %s' dev..<branch>    # every line starts with G
git diff dev...<branch> -- . ':!AGENTS.md' ':!CLAUDE.md' ':!.github' ':!.agents' ':!.claude' \
  | grep -nE '^\+.*\b([GTQ][0-9]{1,2}|S[1-6])\b|^\+.*\b(approved|Gamma-Dev|fixture)\b'   # no output
git diff dev...<branch> -- .agents ':!.agents/plans' | grep -nE '^\+.*\b([GTQ][0-9]{1,2}|S[1-6])\b'   # no output
```

- Subjects are short and plain, with no body, plan ID, "Record …" or jargon. Fix problems on the branch
  (reword or amend unpushed commits) before merging.
- A commit that isn't `G` was made without the repository's signing settings; re-sign it with
  `git commit --amend --no-edit` (or `git rebase --exec 'git commit --amend --no-edit' dev`) while the
  branch is unpushed.
- Finish all rewording, amending and re-signing here, before any evidence is recorded. Rewriting commits
  after the checks leaves their evidence describing commits that no longer exist.

## 3. Checks and review on the candidate tree

- Name the candidate first: `git rev-parse HEAD HEAD^{tree}`. Because step 1 shows the branch contains
  current `dev`, the `--no-ff` merge produces this same tree. Record the tree id with every result below,
  and with the inputs that could change one (`package-lock.json`, the Node and Shopify CLI versions, the
  Theme Check config). Evidence for a different tree, or for the same tree with different inputs, isn't
  evidence for this merge.
- `npm run check:all` passes, with only the known Horizon warnings (`README.md` shows how to find them).
- Storefront changes have rendered evidence (the `rendered-check` skill), and shared, user-facing or
  hard-to-reverse changes have had an independent review. Report anything not run.
- A visual change also carries the results of the `design-review` skill's finishing steps
  (`finish.md` with its detector run and `harden.md`, or the second critique for a shared component), with approved
  exceptions named, or says they weren't run. Accessibility claims rest on the Chrome DevTools checks in
  `rendered-check`, not only on Theme Check.
- For an independent review of the diff, the `review-change` skill and `repowise:change-review` fit; a
  reviewer's findings are verified before they're acted on.
- `repowise risk dev..<branch>` (or `get_change_risk`) names the riskiest files and what usually changes with
  them; check those were covered. Skip it where `.repowise/` doesn't exist.

## 4. Merge

```sh
git switch dev
git merge --no-ff <branch> --no-edit     # "Merge branch '<branch>' into dev"
git log --format='%G? %h %s' -1          # G
```

Never fast-forward, squash or rebase `dev` itself.

Then compare the trees: `git rev-parse HEAD^{tree}` against the tree recorded in step 3. If they match and
the inputs are unchanged, reuse the evidence and say so; don't rerun the checks. If the merge changed the
effective tree (`dev` moved after step 1, a conflict was resolved) or an input changed, run step 3 again on
the merge result and report the new results, including the review.

## 5. Development plan

If the branch is a row in `.agents/plans/roadmap.md`, record it ("From row to branch" in
`.agents/plans/specs/overview.md`) and commit on `dev` as "Update development plan":

- The roadmap row's Status becomes done, with the integration into `dev` and the merge commit, as the
  integrated rows show.
- Each feature the row serves gets a short verification note in its spec file under
  `.agents/plans/specs/`, with its status there and in the overview's feature index, or has its note
  updated: the revision the checks ran on (step 3's, or step 4's rerun), the checks run with their
  results, and any accepted limitation.
- The roadmap's "Current state" paragraph is updated in place where the merge changes it: what the
  themes carry, which store tasks have run, which checks are still open. Replace what's out of date;
  don't add dated entries.

Another branch is recorded only when it changes a feature's status or a decision. Cite commits by
their short hashes in backticks.

If the branch has a plan in `.agents/plans/`, mark it done in the same commit: set its Status to `done`,
rename it with `git mv .agents/plans/<work-area>.md .agents/plans/<work-area>.done.md`, and update every
link to it, the roadmap row's included (`git grep -l '<work-area>.md'`).

## 6. Worktree

If the branch is checked out in a worktree, remove it once the merge and the plan commit are on `dev`,
unless it's still needed:

```sh
git worktree list                                  # the branch's worktree
git -C <worktree> status --short                   # no output
git worktree remove <worktree>
```

Keep it, and say why, when it holds uncommitted or untracked work, it's locked, a preview runs from it
(`.agents/skills/rendered-check/scripts/preview.sh status` in the worktree), another session is working in
it, or a branch still to come builds on it. Never `--force`: if `git worktree remove` refuses, report the
reason. The branch stays (AGENTS.md); only the worktree's ignored files, such as `node_modules` or an
`.env` link, go with it. Report the path removed or kept.

## 7. Push

Use step 4's evidence: reused if the tree matched, rerun if it didn't. Step 5 changes only the plan. While
AGENTS.md has its pre-launch allowance, or the plan says "automatically", push without asking and report it;
otherwise ask Chris to approve the push, naming both refs. A push to `dev`
updates `gamma-theme/dev` on both stores: unpublished on Primary, whose published theme follows `live`,
and published on Gamma-Dev, so its storefront changes (AGENTS.md, "Project").

```sh
git push origin dev <branch>
```

Never force-push here. Report the merge commit, the checks and anything still untested.
