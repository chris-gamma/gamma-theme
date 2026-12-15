# Design system document (T46)

Status: in review
Repository: gamma-theme · Branch: `chore/design-system-doc` from current `dev`. It starts after the business pages revamp (T54, `feature/revamp-business-pages`) is integrated, the last of the revamp's branches, and after the dark mode toggle (T74) (Q73); Chris chose on 2026-12-04 to write the document (Q50).
Verified against: `dev` at `07a730d` (when written)
Specs: none

## Goal
`PRODUCT.md` says "Visual design language" in `specs/design-language.md` wins where `PRODUCT.md` or `DESIGN.md` disagree, but there is no `DESIGN.md`, and the design-review skill still says neither file exists. Impeccable reads `DESIGN.md` as its design context when it exists; without it every critique, audit, polish and harden run rebuilds that context from the plan and the code. Once the revamp's surfaces exist, a `DESIGN.md` taken from the shipped theme gives those runs one accurate source.

## Requirements
1. `DESIGN.md` at the repository root and its sidecar `.impeccable/design.json` describe the theme as built: colour (light and dark, G42), type-role, radius and spacing tokens, components and their rules.
2. Every value in them is one the theme defines (`assets/gamma-branding.css`, `snippets/gamma-tokens.liquid`, `config/settings_data.json`); nothing is invented or taken from the mock-ups alone.
3. Its overview says "Visual design language" in `specs/design-language.md` and AGENTS.md's brand rules win where it disagrees; its do's and don'ts carry the Gamma Red and Brand badge contrast exceptions as AGENTS.md states them.
4. The design-review skill (`.agents/skills/design-review/SKILL.md`) says `PRODUCT.md` and `DESIGN.md` exist and are read as context; that `init`, `shape` and `extract` still aren't run; and that `document` runs only to refresh `DESIGN.md` after a change to the visual design language.
5. Neither file uploads to a theme. `.shopifyignore` excludes the `.impeccable/` folder in the file's own style (`/^\.impeccable\/.*$/`), which also covers the tracked `.impeccable/config.json`. `DESIGN.md` is already covered by the file's `*.md` rule.

## Acceptance criteria
- [x] A1 (R1, R2): every colour value and every type role in `DESIGN.md` matches the theme (spot-check each colour and role against the files in R2).
- [x] A2 (R3): the overview and do's and don'ts say what R3 requires.
- [x] A3 (R1): `impeccable detect` and one `critique` run read `DESIGN.md` without errors.
- [x] A4 (R4, R5): the skill's text and `PRODUCT.md` match the repository, and `.shopifyignore` excludes `.impeccable/`.
- [x] A5: `npm run check:all` passes, and the diff contains no theme file.

## Out of scope
- Any theme change, and rewriting `PRODUCT.md`.

## Decisions
- D1: Written with Impeccable's `document` command in scan mode, after the revamp's surfaces exist, so it records what shipped. Chris allowed committing `PRODUCT.md` and `DESIGN.md` on 2026-11-30.
- D2: Neither file is theme code. `.shopifyignore` keeps them out of CLI uploads (R5).
- D3 (Q50, Chris, 2026-12-04): write `DESIGN.md` after the revamp's last branch rather than drop the reference to it. That was T40 when Chris answered; the footer and the business pages are now T40 and T54.

## Open decisions
None.

## Boundaries
AGENTS.md applies. Impeccable: `document`, `detect` and `critique` only; never `init`, `shape`, `extract`, `world`, `live`, `hooks`, `pin`, the storage verbs, `login`, `health` or `telemetry on`, and check `telemetry status` first. No store operation.

## Checks
- `npm run check:all` passes.
- A1's spot-check; A3's two runs.

## Steps
1. Run `document` in scan mode; correct anything that isn't the theme's value; add R3's text (A1–A3).
2. Update the design-review skill and `.shopifyignore` (A4).
3. `npm run check:all` (A5) and the T46 row in the [roadmap](roadmap.md).

## Progress
Built from `dev` at `4735ba8`, with T54 and T74 integrated. Evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-15-4735ba8-design-system-doc/`.
- A1: every colour, type size and spacing step with a `--gamma-*` token or theme setting was compared with it by script and matches; the component sizes and the dark colours were read from the rendered pages (1440 and 390 px, home, collection, product and contact).
- A2: the overview and the do's and don'ts carry R3's text.
- A3: `impeccable context` and one `critique` (the collection page, single context) read `DESIGN.md` without errors. `detect` reads it too, checking fonts, colours, radii and sizes against it, and ran without errors on the card, door, promotion card, notice and status row sources and on a saved copy of the rendered collection page; it first reported the 15 px and 26 px sizes as missing, and both are now roles.
- A4: the skill and `.shopifyignore` are updated; `PRODUCT.md` needed no change.
- A5: `npm run check:all` passes (Theme Check 52 warnings, as on `dev`; 63 tests); no theme file in the diff.
- The overview's wording comes from the visual design language and `PRODUCT.md` rather than from the `document` command's questions. The sidecar leaves out that command's tonal ramps, which the theme doesn't define (R2).
- The visual design language gives shadows for the mega menu's underlay and the cart's pinned summary that the theme doesn't have, and puts the search page's title in the page-title role; `DESIGN.md` records what's built.

## Review
Independent review of `6661b6d` against this plan, read-only, with the disputed values measured on Gamma-Dev. Eight findings, all confirmed and fixed in `DESIGN.md`:
- the search page's title isn't in the page-title role (48 px at 1440 px);
- the header's current section has a 1 px line, not 2 px;
- the plate also frames the product description, Gamma's advice, the contact details and hours, the cart summary and search results;
- the 280 px column minimum applies only to collection and search grids;
- left out: the 1280 px step, the header search field's focus style, photographs that fill their frame, and the Quick Add dialog's shadow.

It also questioned A3, because Progress said `detect` doesn't use `DESIGN.md`. That was wrong, as a test page with and without the file showed; Progress is corrected.

A second review of the fixes found all eight closed and three inaccuracies in the new wording (which panels never take the top line, the campaign and promotion grids, and the pages that keep Horizon's title sizes), corrected from the cited sources.

## References
- `PRODUCT.md:53` (the reference to `DESIGN.md`); `.agents/skills/design-review/SKILL.md:23-30`.
- Review evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/findings.md`.
