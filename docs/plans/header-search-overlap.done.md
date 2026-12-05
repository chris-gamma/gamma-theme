# Header search field only with the inline menu (T43)

Status: done
Repository: gamma-theme · Branch: `fix/header-search-overlap` from `dev` at `4e6c37f` (rebased onto `dev` at `cdabf34`; never pushed; checked out in the worktree `.claude/worktrees/header-search-overlap`)

## Goal
On touch devices the header uses the phone menu at every width, but the header revamp (T35) showed its search field whenever the header was 990 px or wider, so on an iPad in landscape or a touch laptop the field ran under the account and cart icons and off the window, beside a second search icon. Shoppers on those devices should get the search icon, as on phones, and the field only where the inline menu shows.

## Requirements
1. The header's search field shows only when the header is at least 990 px wide and uses the inline menu (a pointer device). Everywhere else, including the touch layout at any width, the header shows its search icon, which opens the search dialog. (G30's "Search field (F6)" as amended in the development plan.)
2. Nothing changes between first paint and load: the field never appears and then hides, or the reverse.
3. With a pointer, the field keeps G30's sizes: the one-line spare width and at least 200 px, 200 px when the menu wraps; the home page keeps its icon.
4. The header setting's help text in the theme editor describes the rule:
   - English: "From a 990 px wide header with the inline menu; touch screens and narrower headers keep the search icon."
   - French: « À partir d’un en-tête de 990 px de large avec le menu en ligne; les écrans tactiles et les en-têtes plus étroits gardent l’icône de recherche. » (typographic apostrophes, as in the file)

## Acceptance criteria
- [x] A1 (R1): with touch at 1024 and 1440 px in French and English, no field, the search icon shows and opens the dialog, and nothing overlaps or overflows (rendered on `2a5d105`, 2026-12-04; again on `7e16d3c`).
- [x] A2 (R1, R3): with a pointer at 990, 1024 and 1440 px in French and English, the field shows at 200 px or more, the icon is hidden, nothing overlaps or overflows (rendered on `2a5d105`, 2026-12-04; again on `7e16d3c`, with the home page keeping its icon).
- [x] A3 (R2): a cold load with the cache off at 1024 px with touch and at 1440 px with a pointer, in both languages, never shows the field with touch or the icon with a pointer in any frame, and the field paints in its final place the first time it shows. The frames come from a Chrome DevTools performance trace with screenshots, recorded with the cache disabled (on `7e16d3c`; see Progress).
- [x] A4 (R4): the theme editor's header settings show the new help text in both languages (Chris, on `7e16d3c`).
- [x] A5: `npm run check:all` passes on the final tree (`7e16d3c`: seven known Horizon warnings, 31 tests).

## Out of scope
- The font-swap shift in the row and header (T49, `fix/header-font-swap`).
- Horizon's own header behaviour (the phone menu's focus return and button size; see the development plan's "Completing the revamp").

## Decisions
- D1: The rule keys on the header's menu style as well as its width, because the touch layout is decided before first paint and the width alone can't tell a touch laptop from a desktop.
- D2: The help text is the only remaining code change; no other wording changes.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance. The session starts in the main checkout (`gamma-theme`, on `dev`) and does all of the branch's work in `.claude/worktrees/header-search-overlap`, where the branch is checked out: edits, commits, the rebase, checks and `shopify theme dev` run from there, and the main checkout stays on `dev`, untouched. Rendered checks run on Gamma-Dev's development theme through the `rendered-check` skill on port 9293 after the identity check; say which tree the development theme holds when you stop. No Admin or Primary operation is needed. Impeccable isn't needed for this fix.

## Checks
- `npm run check:all` passes: Theme Check with no errors and only the known Horizon warnings listed in README.md, types, unit tests, whitespace.
- Rendered on Gamma-Dev from this branch: any collection page (`/collections/chainsaws`, `/en/collections/chainsaws`) with touch at 1024 and 1440 px and with a pointer at 990, 1024 and 1440 px; the home page (`/`, `/en`) with a pointer at 1440 px keeps its icon. Probe script for reuse: the evidence folder's `probe.mjs` with `t43/jobs-t43.json`.
- A3's cold loads: a Chrome DevTools performance trace with screenshots and the cache disabled, at 1024 px with touch and 1440 px with a pointer, on `/collections/chainsaws` and `/en/collections/chainsaws`; the first painted frame is saved with the evidence.
- Theme editor (Chris): the header's search setting and its help text.

## Steps
1. Update the setting's help text in both schema locale files (A4, A5).
2. Rebase onto current `dev` if it has moved (the branch was never pushed), re-run `npm run check:all` and the rendered checks, including A3 (A1–A3, A5).
3. Record the result in the development plan: G30's "Verification" and the T43 row.

## Progress
Done: the rule change and README's header paragraph (`e6eccff`, rebased from `2a5d105`); the help text (`7e16d3c`); the branch rebased onto `dev` at `cdabf34`; A1–A3 and A5 on `7e16d3c`; the development plan's T43 row, G13 note and G30 verification. A4 confirmed by Chris; reviewed, and integrated into `dev` by `403b8be`.

Notes:
- A3 read as the field and icon state. The first painted frames are partial because the page streams in (the touch header shows only the menu button, the pointer header only part of the menu), so no first frame holds the whole final header. Across every frame of the four traces the touch layout never shows the field and the pointer layout never shows the icon, and the field paints at its final place the first time it shows. Chris accepted this reading.
- In the French touch trace one frame (986 ms) shows the search icon in the right-hand slot before it moves left: Horizon's `&:not(:has(shopify-account)) .search-action { grid-area: rightA }` applies until the account button is parsed. That's Horizon's header, out of scope.
- The trace screenshots are in the evidence folder's `2026-12-05-7e16d3c-header-search-overlap/a3/` (raw traces, first frames, per-trace frame strips).
- The G13 note in the development plan said T43 still needed its help text and check; it now says it waits for integration, since leaving it would contradict the T43 row.

## References
- Review evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/` (`findings.md` #16 and #50–#53; `t43/`, with `t43/jobs-t43.json` and `t43/probe.log`; `critique-header/touch-*-closed.png` for the defect).
- The menu style is set before first paint in `sections/header.liquid:395-400`; the help text key is `gamma_header.search_field_info` (`locales/en.default.schema.json:182`, `locales/fr.schema.json:173`), used only by the header's settings.
- Development plan: G30 (header), G13 (search entry), G35 (phone menu on touch devices).
