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
4. Previewing the release candidate as an unpublished theme on Primary and every push are Primary operations. While AGENTS.md's pre-launch allowance is in force, run them and report them; otherwise ask Chris for each, or hand him the command.
5. Push `dev` (with Chris's approval once the pre-launch allowance is gone), open the pull request from `dev` to `main` and wait for its checks.
6. Merge locally (`git switch main`, `git merge --no-ff dev`), sign the tag (`git tag -s v<version> -m v<version>`), check `git log --format='%G? %h %s'` shows `G`, then push with `git push origin main v<version>`: that push releases to the live theme. Once the pre-launch allowance is gone, give Chris that command to run instead.
7. When the release workflow finishes, report its result, including whether `/` and `/en` load without a Liquid error. If it stopped because the release changes a workflow file, give Chris the command from its summary.
