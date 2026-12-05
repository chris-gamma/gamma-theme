# Location Gamma theme: agent guidance

Shared by Claude Code (through CLAUDE.md), Codex and Copilot. Working preferences that apply to every project live in each tool's global instructions; this file holds what's specific to this repository.

## Project
- Location Gamma's Shopify storefront: a customized Horizon theme, bilingual (French at `/`, English at `/en`; never assume `/fr`). Soft launch February 2027, grand opening April 2027.
- [docs/development-plan.md](docs/development-plan.md) holds features, acceptance criteria, branch order and decisions; follow its approved decisions. A plan for a single work area goes in `docs/plans/<work-area>.md`.
- Stores:
  - Primary (production): `location-gamma.myshopify.com`, permanent domain `d2e135-ff.myshopify.com`, shop ID 74939334829. Password-protected until launch.
  - Gamma-Dev (development): `gamma-dev-2318.myshopify.com`, shop ID 81927143660.
- Themes and branches: both stores publish `gamma-theme/live`, which follows the `live` branch through Shopify's GitHub integration; each also has an unpublished `gamma-theme/dev` that follows `dev`. A push to `dev` updates Primary's unpublished theme; a release (moving `live`) changes both published themes; a theme editor save on either store becomes a Shopify commit on `live` that the next release must review. Use an unpublished theme for editor experiments.

## Pre-launch allowance (until the February 2027 soft launch)
Remove this section at the soft launch; the rules below then apply as written.
- Until then, this section overrides the approval requirements in "Store access" and "Branches and commits". Agents may, without asking first: push any branch, including `dev` and `main`; integrate into `dev`; run releases, including the push that moves `live`; and run store operations on Gamma-Dev and Primary (theme pushes, previews, publishing, uploads, Admin data changes, fixtures, switching the connector's store).
- Report each such action in the final summary: what ran, against which store, theme or branch, and the result.
- Still confirm the store's identity before a store operation. These rules keep applying: every commit and merge is signed; branches are named as below; a force push or history rewrite states its reason in the report; secrets are never printed. Real contact, newsletter, order or payment submissions still need Chris's approval.

## Scope
- Make minimal, targeted changes inside this repository. Preserve Gamma's customizations, vendor tags, attribution and [LICENSE.md](LICENSE.md); inspect the code and its history before replacing anything.
- Decide in this order: Chris's instructions; current Shopify platform behaviour; Horizon's architecture and conventions; Gamma's established conventions; general practice. Name conflicts. The order never justifies unsupported or unsafe changes, or replacing working Gamma behaviour because a newer pattern exists.
- Don't fix or work around upstream Horizon bugs unless authorized; report them.
- Don't add hooks, scripts, skills, workflows, CI or agent tooling unless asked, or change plugin and MCP configuration. Exceptions: the skills in `.agents/skills/` and the Claude Code hooks in `.claude/hooks/`, which may be kept current; and buildless development infrastructure (local checks, type declarations, editor configuration, narrowly scoped dev dependencies) when implemented code shows it's useful. No compilation, bundling, generated storefront assets, new test infrastructure or store-connected tooling.

## Store access
This section governs every store operation, including development and unpublished themes.
- Confirm the store first: `shopify store execute -s gamma-dev-2318.myshopify.com -q '{ shop { id } }'` must return Gamma-Dev's shop ID. `shopify.theme.toml`'s default environment is Primary, so theme commands for Gamma-Dev use `-e dev`.
- The one standing authorization is a rendered check: `shopify theme dev` previewing Gamma-Dev's development theme, after that identity check, with the `rendered-check` skill.
- Everything else needs Chris's approval for that exact operation: Admin data changes, fixtures, uploads to other themes, publishing, pushes and switching the connector's store.
- Every Primary operation, read or write, needs explicit approval, and a Gamma-Dev approval never extends to it. Pushing `dev` and moving `live` are Primary operations.
- Chris may be running his own `shopify theme dev` on port 9292 against the same development theme: use another port, never stop his process, and say when the development theme holds your files. Switching branches in a checkout that a running `theme dev` watches uploads those files.
- The Shopify connector may be connected to either store: check `get-shop-info` first and don't switch its store unasked (switching revokes its access). For authorized Admin operations prefer the connector or Shopify CLI to browser automation.
- `.env` holds the storefront password: load it into commands without printing it.
- Storefronts rate-limit bursts (HTTP 429 and a verification page for 10–25 minutes): space rendered-check requests about 1.5 seconds apart and stop pollers before other storefront work.
- Keep design-review evidence outside the repository, under `/home/chris/shopify/gamma-scs-handoff/design-review/<date>-<short-commit>-<topic>/`.

## Branches and commits
- One branch per piece of work, named `<type>/<area-scope>` (two to four kebab-case words that no branch uses yet); say which name you chose. Types: `feature/` (storefront behaviour, design or content contracts; add it to the plan's tables first), `fix/` (a defect in work already in `dev`; fix an unintegrated branch on that branch), `refactor/` (no change to output, settings or behaviour), `chore/` (dependencies, tooling, agent configuration; Horizon updates as `chore/horizon-<version>`), `docs/`. A change that fits two types takes the one with the larger storefront effect, in that order. A branch in the plan's tables keeps the plan's name.
- Start from current `dev`, or stack on the parent the plan names. Verify Git status and the branch's dependencies before implementing, and review the complete diff before integration.
- Integrate into `dev` only when Chris asks, in the plan's order: `git switch dev`, `git merge --no-ff <branch>`, keeping Git's message `Merge branch '<branch>' into dev`. Never fast-forward or squash. Record each plan-row integration with an "Update development plan" commit on `dev`; record another branch only when it changes a feature's status or a decision.
- Pushing `dev` needs Chris's approval each time; push the integrated branch with it. `main` is for releases (README.md, "Releases", and the `release` skill). Only Shopify's GitHub app, the release workflow and Chris change `live`; admin changes return through a `chore/live-edits-<date>` branch from `dev` and a signed `live-reviewed/<date>` tag.
- Keep integrated `feature/*` branches. Removing a worktree doesn't delete its branch; delete a branch only when Chris names it.
- Commit in logical steps with messages like those on `origin/dev`: a short imperative subject in sentence case, in plain words ("Add store hours block", "Fix French dates for the 1st"), with no prefix, full stop, body, plan ID, design-system jargon, trailers or attribution. A plan-only commit is "Update development plan"; README and CHANGELOG updates go in the commit of the change they describe.
- Every commit and merge is SSH-signed with the key this repository's `.git/config` names, which differs from the global default: use plain `git commit` and `git merge`, never `--no-gpg-sign`, a `user.signingkey` override or unsigned plumbing. Before asking to push, `git log --format='%G? %h %s'` shows `G` on every line. Shopify's commits on `live` are the unsigned exception and never reach `dev` or `main`.
- Rewrite or force-push history only when Chris asks. The standing exceptions are the release workflow's force push of `main` to `live` and Chris's own push of that commit, with the same lease, for a release that changes a workflow file. A rewrite keeps Horizon's history, vendor tags and `main` intact, keeps each commit on its day and in order, dates nothing after the push, signs every commit, keeps the integration merges, and is built and checked in a separate clone with a backup bundle before it replaces anything.

## Checks
- Install with `npm ci --ignore-scripts` on the Node version in `.nvmrc`. Pin new development dependencies and update only their lockfile entries; never regenerate the lockfile or upgrade other packages incidentally.
- `npm run check:all` is the gate: Theme Check, JavaScript types, unit tests and whitespace on staged and unstaged changes. `npm run check:json` gives Theme Check as JSON. No auto-correction or broad formatting, and never suppress a finding to pass.
- Theme Check must report no errors. README.md lists the known Horizon warnings; distinguish upstream findings from regressions.
- Local checks don't prove store behaviour. Beyond them, match verification to the risk: French and English routes, responsive widths, keyboard and focus, empty and error states for UI; real interaction for dynamic components (`rendered-check`); wider regression for shared, high-risk behaviour. A screenshot doesn't prove interaction. Never make real contact, newsletter, order or payment submissions without approval.
- Report each meaningful check as passed, failed, blocked or not run; distinguish observed results from another agent's claims, and feature readiness from launch readiness. Confirm which host and `localhost` are in use before diagnosing a preview failure.

## Theme rules
- Theme code stays reusable. Merchant content, policies, metaobject values, menus, translations and assignments belong in Shopify Admin; no store-specific IDs, handles, URLs or content in theme code.
- Follow nearby Horizon code, its native custom elements and event interfaces. Keep server-rendered content and progressive enhancement. Preserve section and block ownership, schema IDs, merchant settings, accessibility and performance.
- Keep Shopify authoritative for selected variants, money, cart, pickup and locale and resource URLs. Keep the English/French string references and native localization forms. Before rewording a string, search its key's uses: the same text can be a label, an `aria-label` or a meta description.
- Shared Gamma styles and `--gamma-*` tokens live in `assets/gamma-branding.css`, which `snippets/stylesheets.liquid` loads on every page with the setting-backed tokens from `snippets/gamma-tokens.liquid`. Colour tokens are declared again on `color-custom-*` surfaces and on elements with the `gamma-tokens` class, so a shared component that uses them carries that class. `{% stylesheet %}` CSS loads only for files in a page's render tree: render the snippet whose styles you rely on. Don't rely on rule order between files; a component's override of a shared rule needs higher specificity.
- A Gamma change inside a Horizon file starts with a `Gamma:` comment.
- Primary Gamma Red (`settings.color_palette.brand`, `#ee2622`) is an approved exception to contrast targets everywhere except fine print under 10 CSS pixels, where normal contrast applies; record shortfalls accurately. Don't substitute dark red just for contrast; `brand_accessible` is for button hover and pressed states. Primary buttons use native theme colour settings with Horizon's automatic interaction colours.
- Brand badges (`snippets/gamma-brand-badge.liquid`) are a second exception for text of 10 CSS pixels and larger: the manufacturer's colour from the Brand entry, white text unless black's contrast is at least three times white's (so black on light colours, and never white below 2.6:1). Record each Brand's measured ratio. The exception covers nothing else on manufacturer colours.
- Keep keyboard access, visible focus, semantics, reduced motion and non-colour state cues.
- For visual work, inspect what renders today first; for substantial new designs, offer alternatives with a recommendation and get approval (`design-review`); refine details within an approved direction yourself. Copy is natural Quebec French and English. The SCS promotions-page design is the reference for the evolving visual standard, not permission for unrelated redesigns.
- For nontrivial Liquid, schema, settings, localization, accessibility, performance or platform questions, check current Shopify documentation (Shopify AI Toolkit, Dev MCP, Theme Check) and Horizon's conventions; skip lookups for trivial edits, and don't use store-management tools just because they're exposed.

## Horizon updates
Use the `horizon-update` skill. Evaluate a verified stable release on `chore/horizon-<version>`, preserving upstream history and Gamma's changes. Keep incoming `README.md`, `LICENSE.md` and `release-notes.md` as `README-horizon.md`, `LICENSE-horizon.md` and `release-notes-horizon.md`, replacing the previous vendor copies and removing duplicates. Keep only `en.default.json`, `fr.json`, `en.default.schema.json` and `fr.schema.json`; validate retained JSON and key references. In `fr.json` and `fr.schema.json`, keep Gamma's Quebec French where Horizon's text didn't change, apply the plan's glossary and spacing (G32, Q18) to new and changed keys, and list those keys with old and new text for Chris. Keep the `shopify.*` checkout overrides. These steps are manual: `.shopifyignore` doesn't stop Git merges adding files.

## Tests and documentation
- Exported functions in Gamma's own JavaScript (`assets/gamma-*.js`) that don't render have unit tests in `tests/<asset name>.test.mjs` (Node's test runner, `npm test`). Before adding such a function or changing what one does, write or update a test that fails without the change, then make it pass. `tests/setup.mjs` maps `@theme/*` to `tests/stubs/`: add a stub there when a tested module imports another Horizon module, and a missing browser global in `tests/setup.mjs` when every test needs it. Other tests, DOM libraries and test dependencies need approval; Horizon's own files get no tests.
- Create other documentation, tests, fixtures, reports, examples or scripts only when asked, and don't materially expand existing ones; suggest them instead. No progress logs or session reports.
- Outside `docs/development-plan.md`, `docs/plans/` and the agent files, write briefly in a plain developer's voice and leave out plan IDs (G26, T8, Q17, S1), reviews, approvals, decision dates, measurements, store or session details and "now/previously" history. Plans never name models, effort levels, agents or sessions.

## Repowise
Repowise keeps a local, model-free index of this checkout in `.repowise/` (MCP server `repowise`; CLI `repowise ask|search|context|risk|why|health|dead-code`); a linked worktree reads its main checkout's index. Ask it first for where/how/why questions, `get_risk` before changing a shared snippet, asset or Horizon file, and `get_change_risk` for `dev..HEAD` before review. Its graph doesn't follow Liquid (`render`, `section`, `content_for`, `asset_url`), so a dead-code finding never proves a theme file unused: find Liquid dependents with a search. `repowise generate`, a model provider, `repowise publish` and the hosted service need Chris's approval. In Codex, check that the local MCP config points at this checkout.

## Agent handoffs
A handoff names the checkout or worktree under `/home/chris/shopify`, the branch, exact HEAD and integration base, uncommitted work, check commands and results, and any pending approval. The receiving agent verifies these before continuing and keeps the same store and preview boundaries.

## Skills
Skills live in `.agents/skills/` and are linked into `.claude/skills/`: `rendered-check`, `design-review`, `performance-check`, `integrate`, `horizon-update`, `release`. They name features in plain words, without plan IDs. Add a skill only for a workflow that has repeated, and update it in the branch that changes the workflow.

## Maintaining this file
Update only the relevant section when work verifies a durable change, and remove what's obsolete. Keep shared rules here, Copilot's entry point in `.github/copilot-instructions.md`, and only `@AGENTS.md` in `CLAUDE.md`.
