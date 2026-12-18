# Dates in the storefront's language (T83)

Status: done
Repository: gamma-theme · Branch: `fix/localized-dates` from current `dev`
Verified against: `dev` at `657b4e6` (2026-12-18); formats read on Gamma-Dev in both languages
Specs: `specs/shared-presentation.md`, G32 (Quebec French wording); `specs/promotions.md`, G19 requirement 16 (the 1st as « 1er »)
Integrate: automatically, once the checks and review pass (AGENTS.md's pre-launch allowance)

## Goal
Every date a customer reads in French is natural French: « 31 décembre 2027 », and « 1er janvier 2027 » on the 1st. Today the gift card's expiry prints the English month on French pages, and blog dates on the 1st print « 1 janvier 2027 ». It fails if an English date, or any promotion date, changes.

## Findings
- Shopify's named formats (`date: format: 'date'`, `abbreviated_date`, `on_date` and the others, and the same names on `time_tag`) follow the page's language. `date` gives « 31 décembre 2027 » and "December 31, 2027", in the store's time zone, like a written-out pattern.
- A pattern written in Liquid (`date: '%B %e, %Y'`) always prints English names, on French pages too. The gift card has the theme's only one that prints a name; the others give machine values (`%s`, `%A` compared as a key, `%Y-%m-%d`) and the footer's year.
- A pattern under `date_formats` in the locale files is translated, but like Shopify's own formats it can't write « 1er ». Custom formats add nothing here.
- No named format writes « 1er ». `snippets/gamma-promotion-dates.liquid` does it for promotions and the leaf-blower chart; blog posts and comments (`time_tag`) don't.

## Requirements
- R1 Gift card expiry: the expiry line prints the date in the page's language: « Expire le 31 décembre 2027 », "Expires December 31, 2027".
- R2 The 1st in French: the gift card's expiry, a blog post's date and a comment's date write the 1st as « 1er », in `<time>` where they do now, with the same `datetime` value.
- R3 One rule: « 1er » is applied in one shared snippet, which the promotion dates use too.
- R4 Nothing else changes: English dates, French dates on other days, promotion and leaf-blower chart dates, the time zone, the editor's placeholder post date and a gift card without an expiry read as on `dev`.

## Acceptance criteria
- [x] A1 Gift card (R1, R2, R4): with expiries of 2027-12-31 and 2027-01-01 and with none, the page reads « Expire le 31 décembre 2027 », « Expire le 1er janvier 2027 » and no line in French, and "Expires December 31, 2027", "Expires January 1, 2027" and no line in English. Shown by: the stand-in page T82 used (the template with literal card values, in a preview copy only), since no gift card page can be opened on Gamma-Dev.
- [x] A2 Blog (R2, R4): a post and a comment dated the 1st read « 1er … » in French and "… 1, …" in English, inside `<time>` with `dev`'s `datetime`; the 11th, 21st and 31st and the placeholder are unchanged. Shown by: the blog, its article and literal dates in a preview copy.
- [x] A3 Promotions (R3, R4): every mode of the promotion dates (from and through, through, from, one day, last, first, blank), on the 1st and other days, reads the same as `dev` in both languages, as do a campaign page, the promotions index and the leaf-blower chart. Shown by: text comparison with `dev`.
- [x] A4 No pattern that prints a day or month name is left in a theme file. Shown by: a search for `%A`, `%a`, `%B`, `%b` and `%h` in date filters, leaving only values the code compares.
- [x] A5 `npm run check:all` passes with no new Theme Check warning against `dev`.

## Out of scope
- Dates typed into content, Shopify's emails and checkout, the footer's year, and the gift card form's date field (the browser writes it).
- Store hours, whose day names already come from the locale files.

## Decisions
- D1 Shopify's `date` format, not custom `date_formats`: same result, without a pattern to keep in each locale file.
- D2 « 1er » on blog dates too, at the cost of two marked edits in Horizon files: G19 already settled « 1er » as the theme's French.
- D3 The « 1er » string moves out of the promotion strings, since it's no longer only theirs.

## Open decisions
None.

## Boundaries
AGENTS.md. Gamma-Dev previews only; no store data changes.

## Checks
- `npm run check:all` passes.
- Rendered checks on Gamma-Dev for A1–A3, French and English; the gift card and a blog post also looked at at 390 and 1440 px.

## Steps
1. The shared snippet, with the promotion dates moved onto it (R3, A3).
2. The gift card's expiry (R1, A1), then blog posts and comments (R2, A2), marked and listed in README's "Updating Horizon".
3. Checks (A4, A5).

## Progress
Done; integrated by `960738b`, whose tree is the one checked at `2ff2f7c`. Evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-18-2ff2f7c-localized-dates/` (`text-before.txt`, `text-after.txt`, `after/`).
- A1: the stand-in page reads as specified for both expiries and for none, in both languages. A real gift card page wasn't opened, as in T82; `gift_card.expires_on` goes through the same filter as before, with another format.
- A2: post and comment dates of 2027-01-01 and 2027-08-01 read « 1er … » with `dev`'s `datetime`; 11 February, 21 August and 31 December are unchanged; the placeholder prints "Date" in both languages as on `dev`. Comments were stand-ins, since the test article has none.
- A3: eight periods in every mode, a campaign page, the promotions index and the leaf-blower chart read the same as `dev` in both languages.
- A4: only `%A` is left, twice, compared as a weekday key.
- A5: `npm run check:all`'s steps pass; Theme Check 52 warnings, the same as `dev`; 63 tests.

## Review
Independent review of `2ff2f7c`: no correctness findings, no unmet criterion.
