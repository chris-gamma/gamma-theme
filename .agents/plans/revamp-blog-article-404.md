# Blog, article and 404 pages on the revamp (T81)

Status: in review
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
- [x] A1 Blog (R1, R2): `/blogs/nouvelles`, French and English at the eight revamp widths, matches the approved mock (`mock/sheets2/blog2-*`, option a) without Horizon's frame around the list; the read-more link shows after a three-line excerpt and works by keyboard. A post with an image (a temporary Gamma-Dev post or a fixture) shows it as R2 says. Shown by: captures and a keyboard pass.
- [x] A2 Article (R3): `/blogs/nouvelles/lancement-nouveau-site-web` at the eight widths in both languages: title, date, body and comments share one left edge at the page margin, body width at most 64ch, computed body 17 px/1.65; form fields 44 px. Shown by: captures and an `info` read.
- [x] A3 Comment form states (R3): the form's empty-submit error and the moderation note render in the same column with visible focus; no comment is submitted. Shown by: a keyboard pass with an empty submit only.
- [x] A4 404 (R4): `/pages/zz-introuvable` (status 404) at the eight widths in both languages: centred title in the page-title role, the product list's heading within the first viewport at 1440 × 900. Shown by: captures.
- [x] A5 Text unchanged (R5): page text and labels match `dev` (`compare.mjs` with `"text": true`), and the changed templates still open in the theme editor with their blocks and settings. Shown by: compare output and a template read-back.
- [x] A6 Revamp checks: 200% zoom at 1440 and 768, dark appearance on with no light remnant, no layout shift regression. Shown by: rendered-check.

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
Done: all five steps on `79f7400`'s base. Evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-17-79f7400-blog-article-404/` (`before/` from a `git archive` of `79f7400`, `after/`, `override/`, `keyboard/`, `detect/`; job files beside them).
- Titles: the search page's page-title rule now also covers `blog`, `article` and `404` templates (44 px at 1440, 36 px on phones).
- Blog (A1): rows under a 1 px Coal rule, 24 px padding, 1 px Frame rule, no frame or fill; title 26/22 px Oswald, date 15 px Ink tabular, excerpt 17 px/1.65 clamped to three lines within 64ch; read-more bold with `icon-arrow.svg`, outside the excerpt via the marked card edit (D2), listed in README. Keyboard: Tab from the title reaches the link with a 2 px Coal focus ring, Enter opens the article (French and English, `keyboard/kb-*.json`). The image state was reached with a check-only override in a throwaway copy (card's `article.image` test forced true, image defaulting to the first product's photo; never committed): image left at 3:2 from 750 px (241×161 at 750, 400×267 at 1440), above on phones (`override/blog-image-*`). Image column is `min(36%, 400px)` with a 32 px gap, a call the plan left open.
- Article (A2, A3): title, date, body, comment headings, fields, note and button share one left edge at every width (16, 40, or 240 px at 1920); body 683 px (64ch at 17 px), 17 px/1.65; comment headings 22 px Oswald over a 1 px Coal rule; text fields 44 px with 1 px Control borders and 2 px radius; the red submit is the only primary. Empty submit by keyboard: focus moves to the name field with its required message, no comment request is sent. The error message (forced on in the same throwaway copy) and the moderation note (14 px Ink) sit in the column.
- 404 (A4): `section_height` auto and 64 px padding in `templates/404.json`; title centred at 44 px; sentence 18 px/1.6 in Ink; the product list's heading at 480 px from the top at 1440×900 (615 before).
- A5: `compare.mjs` with `text: true` shows no wording change; the only text diffs are the footer map's loading line and `article-en-320`, where Horizon's `content-visibility: auto` footer wasn't painted in the capture (the footer has its 408 characters once scrolled to). Template read-back: the three templates keep their blocks and settings; only alignment, `section_height` and padding values changed. The theme editor itself wasn't opened (the criterion asks for a read-back).
- A6: 200% zoom at 1440 and 768 and dark captures for the three routes show no overflow, overlap or light remnant. Load layout shift: blog 0.20/0.08 → 0.06/0.06 at 1440 (fr/en), the rest 0 (404 fr 1440: 0.0002).
- Checks: `npm run check:all` passes; Theme Check 52 warnings, the same count as `79f7400`, none in changed files. Captures flag clipped text only for the intentional excerpt clamp and Horizon's phone menu items (also in the baseline).
- Detector (blog, article, 404 at 390 and 1280): Gamma Red buttons 4.3:1 (approved exception); Inter as overused font (brand choice); Horizon's spring easing and skip link padding (upstream); article line length about 88 characters at 1280, which is the shared 64ch reading measure in Inter, as on the business pages, so left as specified.

Remaining: review (`/review-plan`), Chris's theme editor check.

## Review
- Independent review of `6c8f654`, two valid findings, both fixed. The post title's 6 px and the excerpt's 12 px came from CSS that overrode the template's padding settings, leaving the editor's settings without effect: they are now the template's values (`templates/blog.json`), and render as before (6 px, 12 px). Horizon's blog section still passed the old card grid's image `sizes`, so the first, eager image would load about twice the pixels it shows at 1440 px: a marked change gives every row `(min-width: 750px) min(36vw, 400px), calc(100vw - 32px)`, listed in README.
- Not acted on: the card's background colour and image height settings are overridden by the rows' rules, which the plan requires (no fill, 3:2); neither is set in the template.
- No findings on selector scope (the home page's featured blog uses other classes), breakpoints, the `Gamma:` comment, the moved read-more's focus and link, dark tokens, the comment form or the 404 template.

## References
- Design review: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-17-673a513-campaigns-templates/` (`PLAN.md` sections 3, 4 and 8; mock CSS in `mock/gen2.py` and `spec2-fix.json`, references only; approved option a in `mock/sheets2/blog2-*`, `article2-*`, `4042-*`).
