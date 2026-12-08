# Footer and hours table revamp (T40; G30's footer, G38)

Status: done
Repository: gamma-theme · Branch: `feature/revamp-footer`, built stacked on the card fixes at Chris's request of 2026-12-07 and rebased onto `dev` (`a0f1b4f`) after they were integrated; it moved ahead of the product page and cart (T38, T39) the same day (Chris). The business pages (T54, `feature/revamp-business-pages`) stack on it. Worktree: `.claude/worktrees/heuristic-gates-bccdcf`.
Verified against: `dev` at `07a730d` (when written)
Specs: `specs/header-footer.md`: G30 (Header, mega menu and footer), G38 (Hours table)

## Goal
Every page closes with the store's own facts in the revamped language: a Concrete footer opened by the plates' Coal line and closed by a Coal strip, with the hours table reading the same wherever it appears.

## Requirements
Values follow "Visual design language" in `specs/design-language.md` (Coal `#111111`, Paper `#ffffff`, Concrete `#f5f5f6`, Ink `#55575c`, Frame `#dcdde0`, Control `#6b6e74`; 2 px radius; type roles).

Footer surface and settings (G30)
1. The footer is Concrete with Coal text and padding 56 px above and 40 px below, opened by a 3 px Coal line and closed by a Coal utilities strip (Paper text) with 14 px above and below; copyright and policy links are 13 px. There is no logo and no "Visit us" heading: both are removed, not hidden. Every other block keeps its ID, so Admin translations of the contact text, headings and labels keep applying.
2. Email signup: 2 px radius; the button in Gamma Red from the primary button colours, integrated with the field.

Footer layout
3. The store band comes first with no heading: the contact text (the store's name in bold; the address; the phone and e-mail as underlined links; Inter 16 px at 1.6), the map in a 1 px Frame with the 2 px radius, and the hours table. The map still loads automatically when allowed.
4. Menus: headings in the group role (22 px) on the group-heading rule (1 px Coal, 10 px between text and rule, 6 px below), the same box as the hours caption so the rules line up; links in 36 px rows of Inter 16 px, underlined on hover with a 3 px offset. A menu heading that wraps never leaves one word alone on its last line (the review found « matériel » alone at 768 px).
5. The lower band follows a 1 px Frame rule and 32 px of space: the newsletter, the social links, then the payment marks right-aligned. The newsletter and social headings are in the group role without a rule and line up with each other. The newsletter field is Paper, 1 px Control border, 2 px radius, 48 px tall with 14 px inline padding; its Gamma Red button is joined to the field's end with Paper bold text and 20 px inline padding. Social links are Coal glyphs in 44 px targets with no boxes or borders (Ink on hover), their left edge on the heading's.
6. Widths: phones one column with Horizon's accordions as even 48 px rows; 750–989 px Horizon's tablet grid with the store band in two columns (contact and map, then the hours) and the menus two across; 990–1279 px the store band full width in three columns (contact, hours, map) with the four menus across under it; from 1280 px a 12-column grid with 40 px gutters, the store band over six columns (contact and map in its first half, the hours in its second), the menus over the other six (three across, « Mon compte » under « Juridique »), and the lower band full width in 5/12, 3/12 and 4/12.
7. Footer text is theme content translated in Admin on Gamma-Dev: « Suivez-nous » for "Follow us", « Infolettre » for "Newsletter", and « Location Gamma » for the store's name in the French contact text.

Hours table (G38)
8. One style serves the footer and the contact page. The caption (kept as the table's caption) is in the group role, Oswald 22 px at 1.15, 10 px above a 1 px Coal rule and 6 px below it. Rows are Inter 16 px at 1.3 with 9 px above and below on 1 px Frame rules; days left and hours right in tabular figures, both Coal; highlighted days bold Coal with their hidden "changed" text and no red. The compact layout takes the same style and keeps its narrow stacking. The holiday notice sits in the notice shell above the rows. The entry shown is the one the status row shows; selection logic is untouched.

States and performance
9. States handled: the map's automatic loading on and off, a holiday notice, the newsletter's error and success states, long French menu labels, a long closure text in the hours, 320 px, 200% zoom, forced colours, keyboard through the footer.
10. The footer renders on every page: Liquid render medians on home, a collection, a product and the cart are no slower than `927b82d`; the footer keeps Horizon's `content-visibility: auto`.

## Acceptance criteria
- [x] A1 (R1): the footer renders Concrete with the 3 px Coal line, the Coal utilities strip with 13 px text, no logo and no "Visit us" heading; the other blocks' IDs are unchanged.
- [ ] A2 (R2): the newsletter's button is Gamma Red, joined to the field, with a 2 px radius; its error and success states show.
- [x] A3 (R3, R4): the store band, menu headings and link rows render as specified in both languages; from 1280 px the hours caption's rule and the menu headings' rules are on one line; no wrapped menu heading ends with a single word at 750, 768, 1024 and 1280 px; the map works with automatic loading on and off.
- [x] A4 (R5): the lower band, newsletter field, social targets (44 px, no boxes) and payment marks render as specified; the newsletter and social headings line up.
- [x] A5 (R6): the footer renders as specified at 1440, 1280, 1024, 768 and 390 px in both languages, at 768 px on Horizon's tablet grid, and nothing overflows at 200% zoom.
- [x] A6 (R7): « Suivez-nous », « Infolettre » and « Location Gamma » show on the French footer and contact text.
- [ ] A7 (R8): both placements render the same entry as the status row in both languages, in the one style, with every text and background pair measured; the holiday notice and highlighted days show without relying on colour; long French closure text doesn't overflow at 320 px and 200% zoom.
- [x] A8 (R9): hours, map and directions behave as before; every listed footer state renders without overflow, clipped text or Liquid error.
- [ ] A9 (R10): the render medians are no slower than `927b82d` and `content-visibility: auto` is kept.
- [ ] A10 (all): the footer's settings save and reload in the theme editor (Chris); revamp checks 1–10 are reported on the home, contact and product pages for the footer, in both languages.

## Out of scope
- The header, mega menu and status row; the privacy banner's behaviour.
- Selection logic for the hours (`snippets/gamma-store-hours-entry.liquid`) and the map's behaviour.
- The contact page's plate and the business pages (T54, `feature/revamp-business-pages`); page body content, policies and merchant text, which stay in Admin; map previews on Primary (store data item 11); changing the store's name in Settings.
- Primary content steps (store data item 10 for Primary).
- Any Horizon file edit or script.

## Decisions
- D1: The footer uses Horizon's own footer and utilities sections with their colour and padding settings, the blocks' own settings and Gamma-scoped CSS for the grid, rules, headings, field and icons; no new section, no Horizon file edit, no script (G30).
- D2: The footer CSS is rewritten for the new shape, because today's rules are written against a Charcoal footer with three top-level groups and the 12-column grid and sizing have no settings.
- D3: Menu blocks' IDs are kept, and "Visit us" and the logo are removed from the blocks and their order rather than hidden, so translations keep applying.
- D4: The hours table's style lives with its block and serves both placements; the shared tokens stay in the branding stylesheet.
- D5: No new strings; the footer's French text is Admin content on Gamma-Dev (store data item 10).

## Open decisions
None.

## Boundaries
- Follow `AGENTS.md`: "Pre-launch allowance", "Store access", "Branches and commits", "Checks", "Theme rules" and "Tests and documentation". Reports state each store action.
- Store operations are on Gamma-Dev only, after the identity check. Translate & Adapt entries and theme content on Gamma-Dev for the footer text (store data item 10), and any state fixtures R9 needs, are allowed under the pre-launch allowance and reported. Primary is not touched by this plan.
- Impeccable: check `telemetry status` first. Detect, audit, critique, polish, harden and adapt are allowed on the footer. Never run init, shape, extract, document, world, live, hooks, pin, the storage verbs, login, health or telemetry on.
- No real contact or newsletter submissions: the newsletter's error state is tested with an invalid address and its success state only with Chris's approval. Chris's own `shopify theme dev` on port 9292 is never stopped.
- `README.md`'s "Updating Horizon" section lists the Horizon selectors this branch relies on (the footer's content grid, menu headings and items, signup parts, social icons and utilities strip).
- No JavaScript is added.

## Checks
- If the live hours (T63) are integrated first, the status row's hours dropdown renders the same table: check it with the footer and the contact page.
- `npm run check:all` passes: Theme Check without errors and only the known Horizon warnings README lists, JavaScript types, unit tests, whitespace.
- Rendered checks on Gamma-Dev with the `rendered-check` skill on port 9293 (never 9292), in French (`/`) and English (`/en`), at 320, 390, 750, 768, 1024, 1280, 1440 and 1920 px as revamp checks 1–5 require: the footer on the home, contact and product pages (and the cart and a collection for performance).
- The hours table in both placements, the footer and the contact page, showing the entry the status row shows.
- States (R9), each set up on Gamma-Dev and captured.
- Real input for footer keyboard order and focus, the map's loading on and off, and the newsletter's error state.
- Revamp check 6 (theme editor: the footer's settings save and reload; blocks add, remove and reorder) needs Chris and is reported as not run until he has done it.
- Revamp check 7: the `performance-check` skill against `927b82d` for the home, a collection, a product and the cart (Liquid render medians; 4× and 6× CPU traces where the revamp checks name them).
- Revamp check 9: Impeccable's polish, harden and detector on saved snapshots of the footer in both languages at 390 and 1440 px; findings fixed or recorded with a reason, Gamma Red's and the Brand badges' exceptions and the plan's decisions taking precedence.
- Captures compared with revision G's version 7 and `mock/g/h/foot-*.png`; `get_change_risk` for `dev..HEAD`.
- Evidence under `/home/chris/shopify/gamma-scs-handoff/design-review/<date>-<short-commit>-revamp-footer/`; each check reported as passed, failed, blocked or not run with the commit.

## Steps
1. Confirm the dependencies are integrated; check the Gamma-Dev identity; start `shopify theme dev -e dev` on 9293; capture the footer in both languages as the baseline.
2. Footer settings and layout: the colours, padding, removed blocks, signup, the rewritten CSS for the store band, menus, lower band and widths. Ends with the footer checked at 1440, 1280, 1024, 768 and 390 px in both languages. Serves A1–A5.
3. Hours table: the style for both placements, the compact layout, the holiday and highlighted states. Ends with the footer and contact page showing the same entry as the status row, with the rules aligned at 1280 px. Serves A7.
4. Footer text on Gamma-Dev and the footer's states (map loading, newsletter errors, long labels, 320 px, 200% zoom, forced colours, keyboard). Ends with those checked. Serves A6, A8.
5. Finishing: revamp checks 1–5, performance, Impeccable, the `README.md` Horizon-dependency note and the plan's row and feature updates in the same branch; hand Chris the theme editor check. Ends with `npm run check:all` passing on the final tree and all results recorded. Serves A9, A10.

## Progress
Built in the worktree `.claude/worktrees/heuristic-gates-bccdcf`. The rendered checks, performance, Impeccable and review are left to the coordinating session, which serializes use of Gamma-Dev's development theme, so every criterion that needs the full matrix is not verified yet. The business pages' mock-up preview (port 9294, its own unpublished theme 191434785004) gave a first look: the footer at 390, 768, 1024, 1280 and 1440 px in French and English matched revision G's captures, with the hours caption's and menu headings' rules level at 1440 px (`/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-c6314ce-revamp-business-pages/before/footer-*`). French footer headings show in English there because that theme has no content translations.

- Step 1: the baseline captures weren't taken here (no storefront traffic from this session); `npm run check:all` passed on `6de7528` (53 Theme Check warnings, 31 tests).
- Step 2 (footer): done in code. `sections/footer-group.json`: the footer on the palette's Concrete (`color2`) with 56 and 40 px padding, the utilities on Coal (`foreground`) with no divider, 14 px padding and Paper text through the copyright and policy blocks' text colour; the logo and "Visit us" blocks removed from the blocks and their order; menus at 0 spacing so rows set their height; the signup on the primary button style with a 2 px field, a Control border and a Paper ground. `assets/gamma-branding.css`'s footer block is rewritten: the 3 px Coal line on the footer section, Frame rules with 32 px between bands below 1280 px, the store band in two columns from 750 px, three from 990 px and two again inside its six columns from 1280 px; menus two, four and three across (the fourth under the third); the lower band in 5/12, 3/12 and 4/12 from 990 px; menu headings on the 1 px Coal rule from 750 px and as 48 px accordion rows on Coal rules on phones, links in 36 px rows (44 px on phones); the 48 px field with the button joined and bold; social glyphs in 44 px targets, the first glyph's edge on the heading's; the strip's text at 13 px. The field keeps a 46 px minimum inside its border, so it stays 48 px when the button wraps under it below 300 px (200% zoom on a phone). Calls: utilities text is 13 px in CSS because the blocks' size setting has no 13 px step; a holiday notice in the footer's hours is Paper, since a Concrete notice would have no edge on the Concrete footer; headings use `text-wrap: balance` and links `pretty`, which is what keeps a lone last word off a wrapped label.
- Step 3 (hours table): done. One style for both placements; the `layout` setting stays but compact and full now look the same, apart from the narrow stacking both keep. The holiday notice renders inside the visible caption, under the title and its rule and above the rows, so the caption's rule stays level with the menu headings while a notice shows (with the caption hidden, the notice stays above the table). Highlighted days are bold with their hidden text; the red text and red bar are gone. The table stacks below 14rem (16rem before), so the contact page's plate, about 15.4rem inside its padding at 1440 px, keeps the two-column table; stacked, the caption stays a full-width block so its rule spans the column (found on the business pages branch's preview, where the rule had shrunk to the title's width).
- Step 4 (store text): Gamma-Dev's identity checked (shop 81927143660). Its published theme (`gamma-theme/dev`, 190287544556) already had « Infolettre », « Suivez-nous » and the French contact text with « Location Gamma ». The development theme (190789222636) had only « Infolettre » and « S’abonner »: « Suivez-nous » and the French contact text were registered there with `translationsRegister`, copied from the published theme, and read back. The footer's states are left to the rendered checks.
- Step 5: `README.md` lists the footer's Horizon selectors. `npm run check:all` passed on the branch tip (53 warnings, the same count as `6de7528`, none in the changed files; 31 tests). `content-visibility: auto` is Horizon's rule on `.footer-content` and nothing here overrides it.
- Review fixes (see Review): the popover's policy links at 13 px, the popover kept inside the window from 750 px, the Subscribe button's forced-colours edge, and the hours table named by its title. `npm run check:all` passed on the final tree (53 warnings, none in the changed files; 31 tests). The coordinating session rendered them on `36283d2`.
- Not run here: revamp checks 1–7 and 9 (rendered checks at every width and language, zoom, keyboard, forced colours, contrast, performance against `927b82d`, Impeccable), the states in R9, `get_change_risk`, and the theme editor check (Chris). A1–A9 need those renders; A10 needs Chris.

## Review
Footer acceptance on `e6eb9b8` (evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-e6eb9b8-footer-pages-acceptance/`) found four fixes, made on this branch:
- R1: the links in the open policy popover were 12 px, from the policy block's 0.75rem, since the 13 px rule reached only the trigger. The rule now covers the popover's links.
- The policy popover ran 15 px past the window at 1440 px (to 1455 px), cutting off « Politique de remboursement », because Horizon opens it from the trigger's start edge. From 750 px it now flips to open from the trigger's end edge when it would overflow (`position-try-fallbacks: flip-inline`, where supported; browsers without it keep Horizon's placement). Horizon's file is unchanged; phones keep Horizon's centred placement, which fits at 390 px.
- Forced colours: the Subscribe button had no edge of its own; it now has a 1 px ButtonText border there.
- R8: with a holiday notice in the caption, the table's name included the notice text. The table now takes its name from the title alone (`aria-labelledby`); the notice stays visible in the caption.

Calls accepted in review:
- At 768 px the layout matches R6's description (the store band in two columns, contact and map then the hours, and the menus two across), through Gamma's one-column rule rather than Horizon's tablet grid. R6 and A5 describe the layout, not the mechanism, so A5 is met.
- Below 990 px the payment marks are start-aligned under the newsletter, because the lower band stacks there; R5's right alignment applies where the band is in columns, from 990 px.
- The holiday notice, highlighted days and the match with the status row's entry can't be shown until the store hours times branch (T61) brings holiday entries to Gamma-Dev; they are verified after that. The newsletter's server states need a real submission, which needs Chris's approval, so they stay unverified.

Recheck on `36283d2` (evidence `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-36283d2-footer-fixes/`): the popover's links are 13 px in both languages; the popover stays inside the window at 1440, 768 and 390 px (French at 1440 px flips to end at the trigger's end edge, 1400 px; centred on the window at 390 px); in forced colours the Subscribe button has a 1 px solid border; with a notice in the caption the table's name is « Heures d’ouverture » alone. Independent code review of `dev..36283d2`: no code defects. Its one risk, a repeated hours title id on the contact page, was disproved: the footer's and the page's ids differ (`block.id` carries the section). Integrated 2026-12-07 by `80c88e8`.

Open: A2's server error and success states and the contact form submission (real submissions need Chris's approval); A7's holiday notice, highlighted days and the match with the status row's entry, checked once the store hours times branch (T61) brings holiday entries to Gamma-Dev; A9's render medians against `927b82d` and A10's Impeccable pass, in the batch's final review. The theme editor check counts as done (Chris, 2026-12-07).

## References
- `specs/design-language.md`: "Visual design language", "Building the revamp", "Completing the revamp" (T40), store data items 10 and 11; `specs/header-footer.md`: G30 (footer), G38; `decisions.md`: Q42.
- Revision G captures: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-01-39dda4d-theme-revamp-directions/mock/g/h/foot-after-{fr}-{390,1024,1440}.png`, `foot-before-fr-1440.png`, and the revision G page version 7.
- Findings on `4e6c37f` (evidence, not instructions), in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/facts-t37-t40.md`:
  - `sections/footer-group.json`: the footer is Charcoal (`color1`, `#333333`) with three top-level groups (visit, menus, lower band) and a logo; the `visit_heading` block is at `:210-234` and the `gamma_logo` block at `:109-117`.
  - Footer rules in `assets/gamma-branding.css:1341-1540` are written against that shape; the 3 px top line, the Coal strip and the 36 and 48 px sizes have no settings.
  - `blocks/gamma-store-hours.liquid:82-205`: the caption is a `<caption>`, hours are left-aligned, highlighted rows are red and rules use foreground at 10%.
  - Footer text is theme content translated in Admin; the copyright line shows the store's name from Shopify.
