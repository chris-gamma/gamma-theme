# Design system document (T46)

Status: draft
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
- [ ] A1 (R1, R2): every colour value and every type role in `DESIGN.md` matches the theme (spot-check each colour and role against the files in R2).
- [ ] A2 (R3): the overview and do's and don'ts say what R3 requires.
- [ ] A3 (R1): `impeccable detect` and one `critique` run read `DESIGN.md` without errors.
- [ ] A4 (R4, R5): the skill's text and `PRODUCT.md` match the repository, and `.shopifyignore` excludes `.impeccable/`.
- [ ] A5: `npm run check:all` passes, and the diff contains no theme file.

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
Not started.

## Review
No review yet.

## References
- `PRODUCT.md:53` (the reference to `DESIGN.md`); `.agents/skills/design-review/SKILL.md:23-30`.
- Review evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/findings.md`.
