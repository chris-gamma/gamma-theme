---
name: release
description: Release dev to the live theme the way this repository does it - changelog version, release-candidate preview, pull request checks, local no-ff merge to main, signed tag, and the push that starts the release workflow. Use when Chris starts a release.
argument-hint: <version, e.g. 1.2.0>
disable-model-invocation: true
---
README.md ("Releases" and "Reviewing admin changes") is the procedure; when it and this summary differ, follow README.md.

1. Confirm with Chris the version ($ARGUMENTS) and that everything meant for this release is integrated into `dev`.
2. `git fetch origin`, then check `live` for unreviewed admin changes: `git log $(git merge-base origin/main origin/live)..origin/live`. If there are any, stop; they come in first through a `chore/live-edits-<date>` branch and a signed `live-reviewed/<date>` tag.
3. On `dev`, rename the CHANGELOG's Unreleased heading to `## <version> - <date>`, add a new Unreleased heading, and commit.
4. Previewing the release candidate as an unpublished theme on Primary and every push are Primary operations: ask Chris for each, or hand him the command.
5. With Chris's approval to push `dev`, open the pull request from `dev` to `main` and wait for its checks.
6. Merge locally (`git switch main`, `git merge --no-ff dev`), sign the tag (`git tag -s v<version> -m v<version>`), check `git log --format='%G? %h %s'` shows `G`, then give Chris `git push origin main v<version>` to run: that push releases to the live theme.
7. When the release workflow finishes, report its result, including whether `/` and `/en` load without a Liquid error. If it stopped because the release changes a workflow file, give Chris the command from its summary.
