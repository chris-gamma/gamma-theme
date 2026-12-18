# Shopify's own date format everywhere (T84)

Status: done
Repository: gamma-theme · Branch: `fix/shopify-date-format` from current `dev`
Verified against: `dev` at `2eb4b8e` (2026-12-18)
Specs: `specs/shared-presentation.md`, G32 requirement 17; `specs/promotions.md`, G19 requirement 16
Integrate: automatically, once the checks and review pass (AGENTS.md's pre-launch allowance)

## Goal
The theme prints dates with Shopify's `date` format and nothing of its own (M46). French dates on the 1st read « 1 janvier 2027 », which Chris accepts in exchange for less custom code. It fails if the gift card's month goes back to English.

## Requirements
- R1 No date logic: the « 1er » rule, its string and the shared date snippet (T83) are gone. Gift card, blog, comment, promotion and leaf-blower chart dates are Shopify's `date` format as it comes.
- R2 Horizon's files: the blog block and section that T83 changed are Horizon's again, and README no longer lists them. The gift card keeps its one marked change of format.
- R3 Nothing else changes: English dates, French dates on other days, promotion wording, the last valid day and one-day periods, `<time>` values and the time zone.

## Acceptance criteria
- [x] A1 (R1, R3): in French and English, the only differences from `dev` are « 1er » becoming « 1 » on the gift card, a blog post, a comment and every mode of the promotion dates; a campaign page, the promotions index and the leaf-blower chart are unchanged but for that. Shown by: text comparison with `dev` on preview copies with literal dates, as for T83.
- [x] A2 (R1): the gift card reads « Expire le 31 décembre 2027 » and "Expires December 31, 2027". Shown by: the same comparison.
- [x] A3 (R1, R2): no theme file or locale file holds « 1er » or the removed snippet's name, and the two blog files match `vendor/horizon-v4.5.0`. Shown by: a search and a diff.
- [x] A4 `npm run check:all` passes with no new Theme Check warning against `dev`.

## Out of scope
- `snippets/gamma-promotion-dates.liquid` itself: it words campaign periods ("From … to … inclusive") and finds the last valid day, which Shopify has no function for.
- « 1er » typed into content, and the 0.1.0 changelog.

## Decisions
- M46 replaces T83's D2 and D3 and the « 1er » part of G19 requirement 16.

## Open decisions
None.

## Boundaries
AGENTS.md. Gamma-Dev previews only; no store data changes.

## Checks
- `npm run check:all` passes.
- Rendered text comparison on Gamma-Dev for A1 and A2.

## Steps
1. Promotion dates, gift card and blog back on Shopify's format; the snippet, its string and the README notes removed (A1–A3).
2. Checks (A4).

## Progress
Done; integrated by `8c42d27`, whose tree is the one checked at `9d0c81e`. Evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-18-9d0c81e-shopify-date-format/` (`text-before.txt`, `text-after.txt`).
- A1, A2: 18 pages compared with `dev`; only « 1er » became « 1 », on the gift card, post, comment and promotion dates. English is identical, and so is « 1er » typed into the leaf-blower chart's entries. The gift card's year-end expiry reads as specified.
- A3: no « 1er » or snippet name left in theme files; both blog files are Horizon 4.5.0's.
- A4: Theme Check 52 warnings, the same as `dev`; types, 63 tests and whitespace pass.

## Review
Self-reviewed on `9d0c81e`: the change only removes T83's code and uses Shopify's filter in its place.
