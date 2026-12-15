---
name: horizon-update
description: Update the theme to a new stable Shopify Horizon release - verify and tag the release, merge it on a chore/horizon-<version> branch, keep the vendor files and English/French locales right, and re-check every Gamma change inside Horizon's files. Use when Chris asks to update or evaluate a Horizon version.
---

# Horizon update

`README.md` ("Updating Horizon") holds the background; this is the sequence, with the vendor-file and
locale rules. The update is a `chore/horizon-<version>` branch; `main` mirrors the last pristine Horizon
release and the `vendor/horizon-v<version>` tags mark each one.

Two requests use it differently. "Evaluate" or "assess" a release is read-only: do step 1's verification and
step 3's reading, then stop at the report. "Apply" or "update to" a release also runs steps 2 to 4. Tagging
and merging need that explicit request to apply; moving `main` or publishing a ref is authorized separately
(step 4).

## 1. Pick and verify the release

```sh
git fetch upstream
git log --oneline upstream/main -20
```

`git fetch` only updates remote-tracking refs. Make no tag, branch, merge or file change in this step.

- Use a stable release commit ("Horizon v<version>" from Shopify's build bot), not upstream `main`'s
  latest commit. Confirm the version in `config/settings_schema.json` (`theme_info`), the release notes
  and the Theme Store's current version.
- Read the release notes for changes to anything Gamma overrides (product card, gallery, price, search,
  cart, filters, header, footer, slideshow, localization).

### Assessment report (read-only path)

For an evaluation, stop here and report: the verified version and its commit, how it was verified (release
commit, `theme_info`, release notes, Theme Store), the Gamma overrides the release notes affect (read the
notes against `git grep -n 'Gamma:'`), and the checks run or not run. Make no tag and no branch, and leave
the working tree as found. Offer the update as a separate step.

### Tagging (only when asked to apply the update)

- Tag it, in the existing format, locally (pushing the tag needs separate approval):

```sh
git tag -a vendor/horizon-v<version> <commit> -m "Pristine Shopify Horizon <version>; verified <date> against official release commit, version metadata, release notes, and Theme Store."
```

## 2. Merge on a branch (only when asked to apply the update)

```sh
git switch -c chore/horizon-<version> dev
git merge --no-ff vendor/horizon-v<version> -m "Merge Horizon <version>"
```

- Resolve conflicts keeping both Horizon's change and the Gamma change; every Gamma change inside a
  Horizon file is marked `Gamma:`. Don't fix upstream bugs or restyle while merging.
- Vendor files: Horizon's `README.md`, `LICENSE.md` and `release-notes.md` replace `README-horizon.md`,
  `LICENSE-horizon.md` and `release-notes-horizon.md`, with no duplicates left; Gamma's `README.md` and
  `LICENSE.md` stay.
- Locales: keep only `en.default.json`, `fr.json`, `en.default.schema.json` and `fr.schema.json`. Delete
  any other locale file the merge brings back, then check that new storefront and schema keys exist in
  both French and English (add French translations where Horizon added keys). For `fr.json` and
  `fr.schema.json`, compare the incoming file with the previous vendor copy: keep Gamma's text where
  Horizon's string didn't change, apply the Quebec French glossary and spacing in
  `.agents/plans/specs/shared-presentation.md` to new and changed keys, list them with old and new
  text for Chris, and keep the `shopify.*` keys.
  `node .agents/skills/horizon-update/scripts/locale-compare.mjs <previous-tag>:locales/fr.json
  locales/fr.json --en locales/en.default.json` lists the added, removed and changed keys with their
  text, and flags interpolation names, HTML and plural forms that differ from English, and French spacing.
  Validate the retained JSON and the theme's references to its keys.

## 3. Check the Gamma changes

```sh
git grep -n 'Gamma:' -- sections blocks snippets assets layout templates config
```

- Walk every marker against the new Horizon code: the selector, variable or markup it relies on must
  still exist and still be the thing to override. The README's update paragraph lists the ones with
  conditions to re-test (the variant-limited campaign card, search notices, card image frame and zoom,
  the full-width phone grid, collection card title clipping, cart line text size, stylesheet order and
  the aliased Horizon variables in `assets/gamma-branding.css`).
- `npm run check:all`: compare Theme Check with the new Horizon release checked the same way (the
  command in `README.md`, with its tag updated). Warnings Horizon has too are upstream; report any other.
- Rendered check (the `rendered-check` skill) of every template type in both languages at the four
  widths, before (on `dev`) and after, plus the interactions Gamma changes: Quick Add, swatches, filters,
  search dialog, cart notices, campaign pages, maps and store hours. Test the theme editor too, or report
  it as not run.
- Accessibility regression: run the Chrome DevTools `lighthouse_audit` (accessibility) on one page of
  each template type before and after, and compare the failing audits (see the `rendered-check` skill,
  including the approved contrast exceptions). A new failure that comes from Horizon is an upstream
  finding to report, not something to patch.
- For new Horizon Liquid, schema or block features the update brings in, check them against current
  Shopify documentation (shopify.dev or the Shopify connector's documentation search) before deciding
  whether a Gamma change is still needed, and use `repowise` `get_why` and `get_risk` for the history and
  co-changing files of each marker you re-check.

## 4. Finish

- Update the README's version and known-warnings notes and the changelog in the merge's follow-up commit
  ("Update docs for Horizon <version>").
- Record the update in the specs, then integrate with the `integrate` skill.
- Moving `main` to the new release, and pushing `main` or the vendor tag, are separate authorizations
  that a request to apply the update doesn't include. When Chris gives them, check that `main` is an
  ancestor of the release commit and move it only by fast-forward (`git merge --ff-only
  'vendor/horizon-v<version>^{commit}'` on `main`); stop and ask if it isn't.
