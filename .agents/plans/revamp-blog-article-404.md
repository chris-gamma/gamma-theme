# Blog, article and 404 pages on the revamp (T81)

Status: ready
Repository: gamma-theme · Branch: `feature/revamp-blog-article-404` from current `dev`
Verified against: `dev` at `673a513` (2026-12-17)
Specs: `specs/design-language.md` (type roles, Building the revamp), `specs/storefront-pages.md` (G26 page titles)
Integrate: automatically, once the checks and review pass

## Goal
The news blog, its articles and the not-found page read like the rest of the revamped storefront: page-title role titles (Q80), left-aligned reading text like the business pages, and posts listed as ruled rows rather than grey boxes. It fails if merchant content (titles, text, buttons) moves into code, or the read-more link disappears.

## Requirements
- R1 Blog title: the blog's title takes the page-title role (Q80).
- R2 Blog rows: posts list as rows under a 1 px Coal rule, each separated by a 1 px Frame rule with 24 px vertical padding and no box or background; the post title in the group role at 26 px (22 on phones), the date as Ink 15 px with tabular figures, the excerpt clamped to three lines at 17 px/1.65 within 64ch, then the read-more link in bold with the theme's arrow icon (no typed glyph), outside the clamp so it always shows. A post with an image shows it on the left at 3:2 from 750 px, above on phones. Q84.
- R3 Article: the title (page-title role) and date (Ink 15 px) are left-aligned at the page margin through the blocks' own alignment settings in `templates/article.json`; the body is in the reading role (17 px at 1.65) within 64ch, left-aligned at the same margin; the comments and the comment form follow at that margin with their headings in the group role (22 px) over a 1 px Coal rule, fields 44 px with 1 px Control borders and the 2 px radius, and the submit button as the page's one red primary. Q84.
- R4 404: stays centred; the title in the page-title role, the sentence in the lede role in Ink, the existing button; the main section's height comes down through its own `section_height` and padding settings in `templates/404.json` (about 64 px of padding) so the product list starts higher. No label and no « 404 » figure. Q84.
- R5 Merchant content stays in templates: titles, sentences and the button label stay block settings; native settings first, then scoped Gamma CSS, and only then `Gamma:`-marked edits to Horizon files, each listed in README's "Updating Horizon".

## Acceptance criteria
- [ ] A1 Blog (R1, R2): `/blogs/nouvelles`, French and English at the eight revamp widths, matches the approved mock (`mock/sheets2/blog2-*`, option a) without Horizon's frame around the list; the read-more link shows after a three-line excerpt and works by keyboard. A post with an image (a temporary Gamma-Dev post or a fixture) shows it as R2 says. Shown by: captures and a keyboard pass.
- [ ] A2 Article (R3): `/blogs/nouvelles/lancement-nouveau-site-web` at the eight widths in both languages: title, date, body and comments share one left edge at the page margin, body width at most 64ch, computed body 17 px/1.65; form fields 44 px. Shown by: captures and an `info` read.
- [ ] A3 Comment form states (R3): the form's empty-submit error and the moderation note render in the same column with visible focus; no comment is submitted. Shown by: a keyboard pass with an empty submit only.
- [ ] A4 404 (R4): `/pages/zz-introuvable` (status 404) at the eight widths in both languages: centred title in the page-title role, the product list's heading within the first viewport at 1440 × 900. Shown by: captures.
- [ ] A5 Text unchanged (R5): page text and labels match `dev` (`compare.mjs` with `"text": true`), and the changed templates still open in the theme editor with their blocks and settings. Shown by: compare output and a template read-back.
- [ ] A6 Revamp checks: 200% zoom at 1440 and 768, dark appearance on with no light remnant, no layout shift regression. Shown by: rendered-check.

## Out of scope
- Article content, the blog's handle and comment settings in Admin; featured blog post sections on other pages; search results' article cards.

## Decisions
- D1 Layout: as Q84 and the approved mock-ups; panels for the blog, a centred article and the left-aligned 404 with a label were rejected.
- D2 Read-more link: if Horizon's blog card offers no setting that places it outside the excerpt, a `Gamma:`-marked edit to the card moves it, listed in README.

## Open decisions
None.

## Boundaries
AGENTS.md. Rendered checks on Gamma-Dev; a temporary test post with an image may be created on Gamma-Dev under the pre-launch allowance and is deleted afterwards. Never submit a comment.

## Checks
- `npm run check:all` passes (no new Theme Check warnings against `dev`).
- Rendered-check before/after captures for the three routes, both languages, eight widths; `compare.mjs` reviewed.
- Keyboard pass on the blog list and the article's comment form.

## Steps
1. Baseline captures on `dev` (A5, A6).
2. Blog title and rows, read-more link outside the clamp (A1).
3. Article alignment through settings, reading role, comments and form (A2, A3).
4. 404 settings and title role (A4).
5. Checks, after captures, compare and record results here (A5, A6).

## Progress
Not started.

## Review
Not reviewed.

## References
- Design review: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-17-673a513-campaigns-templates/` (`PLAN.md` sections 3, 4 and 8; mock CSS in `mock/gen2.py` and `spec2-fix.json`, references only; approved option a in `mock/sheets2/blog2-*`, `article2-*`, `4042-*`).
