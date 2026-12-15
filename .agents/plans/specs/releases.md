# Releases and the live theme

How the live theme, its checks and its releases work, and the pilot that proved them.

**Status:** In use (T30). Primary publishes `gamma-theme/live`, which carries release 0.1.0, and Gamma-Dev publishes `gamma-theme/dev` (M45); the checks run on every push outside `live`, and passed on their first runs with the seven known Theme Check warnings and 28 tests. `LIVE_RELEASES` is `on`, so each push to `main` releases to `live`, and `live-pilot` can be released by hand; review tags are accepted from the addresses in `LIVE_REVIEWER_EMAILS`, and `STOREFRONT_URL` is the address the release checks. S7 has run; T31 hasn't started. Q28–Q30 were resolved on 2026-11-27, Q31 on 2026-11-28 and Q32 on 2026-11-30. The procedure for a release is in `README.md`, "Releases", and the `release` skill; this section holds the design and the pilot's results.

The theme stays buildless. Shopify minifies theme CSS and JavaScript when the storefront requests them, compresses them with Brotli or gzip, serves them with versioned one-year cache URLs and subsets `{% stylesheet %}` CSS to each page's render tree. Its minifier keeps identifiers, which leaves about 11 KB of brotli-compressed JavaScript on a first home-page visit (measured on 2026-11-21 against Shopify's Horizon demo store); a build step or transformed deploy branch would cost more in sync, debugging and Horizon-update work than that saves. CI instead checks every push, collects the changes made in Shopify Admin on the live theme for review, and moves the live theme to each release.

## Branches and the live theme

- `dev` receives integrated work. It is connected to `gamma-theme/dev` on both stores: unpublished on Primary (`190128586925`), where it also serves as the release candidate's preview (Q30), and published on Gamma-Dev (`190287544556`, M45), so each push to `dev` changes Gamma-Dev's storefront.
- `main` receives releases from `dev` (Q28). On 2026-11-30 an unpublished `gamma-theme/main` on Gamma-Dev (`190287577324`) followed it; Primary's (`190128554157`) had been removed by the end of that day, leaving Primary's library with `gamma-theme/live`, `gamma-theme/dev` and a saved `Horizon` theme.
- `live` was created from `main` at `v0.1.0` on 2026-11-30 and is connected through the Shopify GitHub integration to `gamma-theme/live` on both stores: `191182766253`, published, on Primary and `191137808620`, unpublished (M45), on Gamma-Dev. An editor save on either theme is committed to `live` and then synced to the other (Q34). It starts each release identical to `main`; after that its only commits are Shopify's: theme editor and code editor saves, app embeds and app blocks, and default theme content edited in Admin. `git diff $(git merge-base main live) live` is always exactly the set of admin changes not yet reviewed. Apart from Shopify, only the release workflow changes `live`; nobody pushes to it by hand, except Chris for a release that changes a workflow file (Q31).
- Editor saves on the live theme take effect on the storefront at once and stay on `live` until the next release. Pushes to `dev` and other branches don't touch `live` or the live theme.
- Admin content outside the theme files (Translate & Adapt translations, menus, metaobjects, pages and files) is unaffected by releases.

## Workflows

1. **Checks** (T30), on pushes to every branch except `live` and on pull requests: Node from `.nvmrc`, `npm ci --ignore-scripts`, `npm run check`, `npm run check:js`, `npm test`, and `git diff --check` over the pushed range. They fail on Theme Check errors and keep its warnings visible. No secrets, read-only permissions, and actions pinned to full commit SHAs (the repository is public).
2. **Admin-change collection** (T30), on pushes to `live` by Shopify's GitHub app. It keeps one open issue current: the `main...live` compare link, the commits with the editor each names ("Committed from shop"), and the changed files grouped as theme editor (`templates/`, `sections/*.json`, `config/settings_data.json`), theme content (`locales/`) and code (everything else, flagged, since it should be rare). Each new batch adds a comment. It never changes `live`.
3. **Release** (T30), on pushes to `main` and on a manual re-run, one run at a time:
   - The checks above.
   - A guard: `live` may be replaced only when it has no commits since the last release, or when its head is the commit named by the newest `live-reviewed/<date>` tag, signed by Chris and verified through GitHub's API. Otherwise the run stops, leaves `live` and the live theme unchanged, and comments on the issue with the edits made after the review.
   - The deploy: `git push --force-with-lease=live:<checked commit> origin <main commit>:live` with `GITHUB_TOKEN`, so a Shopify commit during the run makes it fail safely. No Shopify credential for Primary is stored in GitHub.
   - Afterwards it closes the issue, checks that `/` and `/en` return 200 without "Liquid error", and reminds that a failed sync shows only under the theme's **View logs**.

## Reviewing admin changes

Before a release, when `live` has admin changes:

1. `git fetch origin`, then read `git log` and `git diff` from `$(git merge-base origin/main origin/live)` to `origin/live`.
2. Start a `chore/live-edits-<date>` branch from `dev`; it brings the live storefront's own state into the repository, with no intended storefront change.
3. Apply the changes with `git diff <base> origin/live | git apply --3way`. Git compares the release commit, `live` and `dev`: edits to different parts of a file merge, and edits to the same lines stop as conflicts. Nothing is overwritten silently. Commit in logical steps with plain, signed commits, such as "Update home page from the live theme editor".
4. Move merchant content onto any changed schema (below), run `npm run check:all` and preview the result (below).
5. Tag the reviewed head with `git tag -s live-reviewed/<date> origin/live`. The tag records the review up to that commit, including edits deliberately left out, and keeps Shopify's commits reachable after `live` is replaced.
6. Integrate into `dev` and release.

The merge is textual, not JSON-aware, so a clean merge can still be wrong; the next two subsections limit and catch that.

## Content ownership and schema changes

- From launch the merchant owns the content JSON: `templates/*.json`, `sections/*.json` and `config/settings_data.json`. Developer branches change those files only where a schema change requires it, which keeps the overlap with editor saves, and the conflicts, small.
- A branch that renames or removes a setting, block or section names in its plan row the merchant JSON that must change. The review checks `live` for the old names and moves the merchant's content onto the new ones.
- Theme Check's `ValidJSON`, `JSONSyntaxError`, `JSONMissingBlock`, `ValidSettingsKey`, `ValidBlockTarget` and `ValidStaticBlockType` catch much of what a merge can break. They don't catch content left in a block whose purpose changed.
- If Shopify writes the JSON in a different layout or key order than the repository's files, Shopify's layout is committed once before launch, so a small editor save stays a small diff (S7).

## Preview before release

Each release candidate is rendered before it reaches `main`. Gamma-Dev lacks Primary's products and collections, so the faithful preview is an unpublished theme on Primary carrying the candidate; that is a store write (Q30).

Release 0.1.0 went from `dev` to `main` through [pull request 1](https://github.com/chris-gamma/gamma-theme/pull/1), merged locally by `77e7d1f` and tagged `v0.1.0`, both signed. Its preview was `b1f024b` served as a temporary development theme on Primary, with Primary's data, deleted afterwards: home, a collection, a backordered product with its pickup status, the cart, contact, FAQ, warranty, the bylaw chart, the promotions index and search, in French and English at 390 and 1440 px, all rendered without a Liquid error or sideways scrolling, with only Horizon's 1 px filter-checkbox overhang flagged; the French theme-content text a development theme lacks showed in English, as expected. The pull request's checks failed on a blank line at the end of this plan, which the push checks hadn't covered, and the release run on `main` failed on the same line before skipping its release job; the line was removed, so the next release's checks start clean. GitHub runs a workflow by hand only from the default branch, which is why the workflows had to reach `main` before the pilot.

## Performance budgets

T31 runs Shopify's Lighthouse CI action against Gamma-Dev only, on pushes to `dev` and on the release pull request, never on pull requests from forks. The action needs a Dev Dashboard app with `write_themes`; keeping it on Gamma-Dev means no credential in GitHub can write Primary's themes. The store, password and source theme are repository secrets and variables. It reports only until a baseline is recorded, then enforces minimum scores. Preview themes aren't streamed and Gamma-Dev's data is test data, so it tracks trends alongside the performance checks of individual changes rather than replacing them.

## Pilot and launch setup

S7 runs the collection and release workflows by manual dispatch on Gamma-Dev, with a `live-pilot` branch connected to an unpublished theme, and establishes:

1. that Shopify's app can push under the `live` ruleset, and whether its commits show as verified;
2. that a force push made with `GITHUB_TOKEN` triggers the theme sync and removes deleted files from the theme;
3. that a save after the review tag blocks the release;
4. how Shopify lays out the JSON it writes;
5. whether the workflow's `GITHUB_TOKEN` may move `live-pilot` to a `main` that adds or changes files in `.github/workflows/`: GitHub refuses workflow changes from a token without the `workflows` permission, which `GITHUB_TOKEN` can't have, so the first pilot release, onto a branch without the workflows, should show it (Q31);
6. that GitHub reports a review tag as unverified when its tagger address isn't a verified address of the signing key's owner, which the release guard relies on.

S7 ran on 2026-11-30 with `live-pilot` created from Horizon's `51b31c9` and connected to the unpublished Gamma-Dev theme `gamma-theme/live-pilot` (`191135088876`), with releases of `main` at `77e7d1f` (0.1.0) by manual dispatch:

1. Passed: Shopify's GitHub app (`shopify[bot]`, app 101950) pushed under the pilot ruleset, and GitHub shows its commits as verified. They are titled "Update from Shopify for theme <theme> by <staff name>", with "Committed from shop: <shop>" in the body. A file pushed with Shopify CLI arrives the same way, as an ordinary commit. GitHub refused GitHub Actions as a bypass actor on a personal-account repository, so the pilot ruleset only blocks deletion (Q32).
2. Passed: a release pushed with `GITHUB_TOKEN`, fast-forward or forced, triggers the theme sync. The forced release over two editor commits left the theme matching `main`, `templates/index.json` byte for byte, and removed `templates/page.pilot.json`, which had been added outside GitHub. A push made while Shopify was still importing the newly connected branch wasn't synced; the theme took it from the next push.
3. Passed: with admin changes and no review tag, and again with a save after `live-reviewed/2026-11-30`, the release stopped, left `live-pilot` and the theme unchanged and commented on the issue. The issue listed each Shopify commit with its shop and grouped the files by area; the reviewed release closed it.
4. Shopify rewrites the JSON it saves in its own layout: hiding one section rewrote `templates/index.json` with keys in schema order and empty values for unset settings, 16 lines added and 3 removed, and a file it writes gains its "auto-generated" comment header. Committing Shopify's layout once before launch stays necessary.
5. `GITHUB_TOKEN` moved `live-pilot` from `51b31c9` to a `main` that adds `.github/workflows/`: GitHub's check applies to commits new to the repository, and a release only moves the branch to commits already on `main`. The hand push of Q31 stays in the workflow as a fallback and wasn't needed.
6. Passed: `live-reviewed/2026-11-30b`, signed with Chris's key but with a tagger address that isn't his, is reported by GitHub as unverified (`no_user`), and the guard refused it; `live-reviewed/2026-11-30c`, the same commit tagged properly, released.

The review tags `live-reviewed/2026-11-30`, `-30b` and `-30c` stay on GitHub, keeping the pilot's Shopify commits reachable. `live-pilot`, its ruleset and its theme stay for later pilots.

`live` was created from `main` (`v0.1.0`) on 2026-11-30, with a ruleset that blocks its deletion, with the admin role as its only bypass (Q32), and connected to a new Gamma-Dev theme, `gamma-theme/live` (`191137808620`), which was published in place of `gamma-theme/dev`: its 524 theme files matched `v0.1.0`, the 32 French theme-content translations of `gamma-theme/dev` were registered on it, and the storefront served it in both languages without a Liquid error. The same day, at Chris's request, `live` was connected to a new Primary theme, `gamma-theme/live` (`191182766253`), published in place of `gamma-theme/dev` with the same checks: Primary's `gamma-theme/dev` already matched `v0.1.0` file for file, the new theme's 524 files matched it, its 32 French theme-content translations were registered on it, and the storefront served it at `/` and `/en` without a Liquid error, with the French 404 heading. With `LIVE_RELEASES` on since the same day, each push to `main` releases to both (Q33). The Primary cutover still installs the app, creates the definitions and moves the `promotions` handle; the theme part is done. Commits on `live` are exempt from the signing rule, because they never reach `dev` or `main`; the release workflow's force push to `live` is the one standing exception to the force-push rule. T30 records both in `AGENTS.md`, with the review step and the release in `README.md`.

## Acceptance criteria

- [x] The checks run on every push and pull request outside `live` and fail on errors.
- [x] An editor save on the pilot theme reaches the tracking issue, grouped by area.
- [x] A release with edits newer than the review tag leaves `live` and the theme unchanged and reports those edits.
- [x] A reviewed release replaces `live` with `main`; the theme then matches `main`, deleted files included, and the review tag keeps the replaced commits.
- [x] No Primary credential is stored in GitHub; actions are pinned and workflow permissions are no broader than each job needs.
- [x] `AGENTS.md` and `README.md` describe `live`, the review step and the release.
