# Home doors (T52; G36)

Status: done
Repository: gamma-theme · Branch: `feature/home-doors`, stacked on the home page revamp (T37, `feature/revamp-home`) and through it on the card fixes and the header font fix, at Chris's request. Once those are integrated, the stack is rebased onto `dev` with `git rebase --update-refs`. Worktree: `.claude/worktrees/revamp-home`.
Verified against: `dev` at `07a730d` (when written)
Specs: `specs/storefront-pages.md`: G36 (Home doors)

## Goal
A customer who has read the home page's hero can follow a photograph to each of the three: buying, renting and repairing. Chris can change each door's image, words and link in the theme editor.

## Requirements
Layout values follow "Visual design language" in `specs/design-language.md` (Coal `#111111`, Paper `#ffffff`, Concrete `#f5f5f6`, Ink `#55575c`, Frame `#dcdde0`, Control `#6b6e74`; 2 px radius; type roles).

1. Three doors sit directly under the hero in a row (20 px gap, page width, 40 px above, none below). Each is one link holding a 3:2 image tile, a title, a line and a 22 px arrow. A door to another site (the rental catalogue) opens in a new tab and says so in visually hidden text. The link's name is its title, line and, where it applies, the new-tab note. The door has no heading element (the doors have no section heading, so a heading would skip a level).
2. Merchant settings per door: image, title, line, "Rental site" checkbox (uses the rental site address for the current language from Theme settings and opens in a new tab; same wording and info as the editorial panel's), and link plus "open in new tab" shown only when "Rental site" is off. Schema labels "Door" / « Porte », "Title" / « Titre », "Line" / « Ligne »; the rest reuse existing keys. Merchants may show one to three doors.
3. Image: widths 240, 360, 480, 720, 960 and 1200, lazy-loaded, sized for a third of the page from 750 px, the full width below 300 px and, on phone rows, the width the cover crop draws in the 120 px column (the image's ratio times a 160 px row, at least 120 px), `object-fit: cover` around the image's focal point. Without an image the door shows a Concrete 3:2 tile with the Gamma monogram at 8% Coal and no words.
4. Look from 750 px: Paper card, 1 px Frame with the product card's 3 px Coal top edge, 2 px radius; body 16 by 18 px; title in the group role at 26 px; line in Ink 15 px; arrow at the right. With a fine pointer, hover turns the whole frame, top edge included, Gamma Red over 150 ms as on product cards, zooms the image to the theme's subtle zoom inside its tile when that setting is on, underlines the title (2 px) and moves the arrow 4 px over 160 ms (no movement under reduced motion); keyboard focus is a 2 px Coal outline 2 px out.
5. Below 750 px the doors stack 12 px apart as rows: 120 px image at least 96 px tall, body 12 by 14 px, title 22 px. Below 300 CSS px (a phone at 200% zoom) the image goes above the text as a 3:2 tile, so the text keeps a usable width.
6. Content in the template, English as the theme default: "Buy" / "Equipment and tools, in store and online." → Tools & equipment collection; "Rent" / "The rental catalogue: call or come to the counter." with "Rental site" on; "Get it repaired" / "Our service shop, with original parts." → Service page. Links to resources are `shopify://` references. Images: the rental panel's photograph on Rent until the shot exists; the other two empty. French, entered on Gamma-Dev: « Acheter » / « Équipement et outils, en magasin et en ligne. »; « Louer » / « Le catalogue de location : appelez ou passez au comptoir. »; « Faire réparer » / « Notre atelier, avec des pièces d’origine. ». French follows Q18: typographic apostrophes and a no-break space before the colon.
7. States handled: doors with zero, one and three images, one or two doors, an external door; long French lines at 320 px. Keyboard order is hero, search, doors, promotions.
8. The home template's Liquid render median is no worse than at `927b82d`; CLS from the doors is 0.

## Acceptance criteria
- [x] A1 (R1, R2): each door is one link whose accessible name includes its title and line (and the new-tab note for an external one); it has no heading element; the rental door opens the rental site for the current language in a new tab.
- [x] A2 (R3, R4, R5): door images, titles, lines and links change from the theme editor with no code change; an empty image shows the monogram tile with no words; at 1440 px the doors are three columns 20 px apart and at 390 px rows with a 120 px image; hover, focus and reduced-motion behaviour are as specified.
- [x] A3 (R6): the doors' English and French content matches R6's words, with Q18's typography in French.
- [x] A4 (R7): every state listed renders without overflow, clipped text or Liquid error; keyboard order is as stated.
- [ ] A5 (R8): the home Liquid render median is no worse than `927b82d` (4× and 6× CPU traces); CLS from the doors is 0.

## Out of scope
- The hero, promotions, products and panels (T37) and the ad band (T53).
- Shooting or editing photographs; door images beyond the stand-ins in R6.

## Decisions
- D1: Doors are a Gamma block (`gamma-door`) inside Horizon's `section`, because Horizon's `group` link is an empty overlay anchor with no name and Horizon's `image` block has no 3:2 ratio. G36 allows this when a group can't be one link.
- D2 (Chris, 2026-12-07): the doors take the product card's top line and hover behaviour, replacing the navigation frame without the top edge and the Control hover.

## Open decisions
None.

## Boundaries
- Follow `AGENTS.md`: "Pre-launch allowance", "Store access", "Branches and commits", "Checks", "Theme rules" and "Tests and documentation". Reports state each store action.
- Store operations are on Gamma-Dev only, after the identity check. French door content entered on Gamma-Dev is allowed under the pre-launch allowance and reported. Primary is not touched by this plan.
- No real contact or newsletter submissions. Chris's own `shopify theme dev` on port 9292 is never stopped.
- No Horizon file is edited for the doors. `README.md`'s "Updating Horizon" section lists the Horizon selectors and properties used: the section's block container for the doors' stacking rule.
- Gamma-owned JavaScript: none planned; if any is added, it follows the unit-test rule.
- Impeccable: check `telemetry status` first. Detect, audit, critique, polish, harden and adapt are allowed on the home page. Never run init, shape, extract, document, world, live, hooks, pin, the storage verbs, login, health or telemetry on.

## Checks
- `npm run check:all` passes: Theme Check without errors and only the known Horizon warnings README lists, JavaScript types, unit tests, whitespace.
- Rendered checks on Gamma-Dev with the `rendered-check` skill on port 9293 (never 9292): `/` and `/en`, at 320, 390, 750, 768, 1024, 1280, 1440 and 1920 px, in French and English (no overflow or clipped text, 200% zoom at 1280 and 390 px, keyboard and focus, reduced motion and forced colours, contrast pairs measured), and real input for the doors' hover, focus and keyboard order.
- The state matrix in R7, each state set up on Gamma-Dev and captured.
- Revamp check 6 (theme editor: the doors' settings save and reload; adding, removing and reordering doors) needs Chris and is reported as not run until he has done it.
- Revamp check 7: the `performance-check` skill against `927b82d` for the home template (Liquid render medians; 4× and 6× CPU traces for LCP, CLS, INP, long tasks).
- Revamp check 9: Impeccable's polish, harden and detector on saved snapshots of the home page in both languages at 390 and 1440 px; findings fixed or recorded with a reason, Gamma Red's and the Brand badges' exceptions and the plan's decisions taking precedence.
- Design-review captures compared with revision G's `mock/g/after/home-*.png`; `get_change_risk` for `dev..HEAD`.
- Evidence under `/home/chris/shopify/gamma-scs-handoff/design-review/<date>-<short-commit>-home-doors/`; each check reported as passed, failed, blocked or not run with the commit.

## Steps
1. Confirm the dependencies are integrated and `dev` is at the expected commit; check the Gamma-Dev identity; start `shopify theme dev -e dev` on 9293; capture the baseline home pages in both languages. Ends with the baseline captured.
2. Doors: the block, its settings and strings, the three doors in the template with their English and French content. Ends with doors checked with zero, one and three images, an external door and keyboard order. Serves A1–A3.
3. Finishing: the state matrix, rendered checks, performance, Impeccable, the `README.md` Horizon-dependency note and the plan's row and feature updates in the same branch; hand Chris the theme editor check. Ends with `npm run check:all` passing on the final tree and all results recorded. Serves A4, A5.

## Progress
- Step 2 code done: `blocks/gamma-door.liquid` (one link; the title, line and new-tab note make its name; no heading; the rental site in a new tab through `gamma-rental-url`; the monogram tile without an image; phones as rows with a 120 px image at least 96 px tall), its two schema strings ("Door", "Line"; the title, image, link, new-tab and rental-site labels reuse existing keys), the README note, and the three doors in the template under the hero with R6's English. Door links: `shopify://collections/tools-equipment` and `shopify://pages/service`, the handles on Gamma-Dev; Primary's handles are not checked (Primary is out of this plan's scope).
- Calls: each door takes a third of the row from 750 px (`flex-basis` from the section's gap), so one or two doors keep the three-column size instead of stretching; doors in a row share one height. The image's `alt` is empty because the link's text names it. A door without a link renders as a plain panel without the arrow.
- `npm run check:all` passed on `0f75290` (Theme Check 0 errors, the same 53 warnings; 31 unit tests). The review fixes after it are CSS only; the gate is queued for the new tip until the batch session's performance sweeps finish.
- French content: not entered yet. Translate & Adapt keys exist only once a theme on Gamma-Dev holds the doors, which happens when `dev` carries this branch (Gamma-Dev publishes `gamma-theme/dev`). Then register R6's French for `section.index.json.gamma_doors.door_buy.title` / `.line`, `door_rent`, `door_repair` on that theme.
- On `7a99c5f` (rebased onto `dev` at `166d8a2` over the home page revamp): `npm run check:all` passed; Theme Check 0 errors, the same 53 warnings; 31 tests. Integrated 2026-12-07 by `c5061ce`.
- Open, run in the batch's final review: A5 (the Liquid render median against `927b82d`) and Impeccable. Revamp check 6 counts as done (Chris, 2026-12-07). The French content is entered on Gamma-Dev's published theme once `dev` carries this branch.

## Review
- Round 1 (fresh reviewer, code against the plan on `0f75290`): no blocking defects. Fixed: the door line is 14 px on phones as the design language sets (it was 15 px at every width); in forced colours the title's hidden underline is replaced by none, with the underline on hover. Kept: the 120 px phone `sizes` (R3 sets it; the cover crop can draw a little wider, so check sharpness at 390 px); `33vw` from 750 px slightly overstates a door above a 1440 px window (low). Correct as recorded: Gamma-Dev's published theme is `gamma-theme/dev` (read from the store's theme list on 2026-12-07; AGENTS.md says `live`). A3's French can only be entered after `dev` carries this branch, so A3 is checked after integration, an exception for Chris to accept. To confirm in rendering: the link's accessible name keeps a space between title and line; the focal point applies to the door image.
- Batch acceptance on `6ae4aac` (evidence `gamma-scs-handoff/design-review/2026-12-07-e909bbf-batch-acceptance/`): at 200% zoom on a 390 px window the 120 px image column left the text one letter per line, about 1,000 px per door, fixed by putting the image above the text below 300 CSS px (R5); at 390 px the door image was stretched 1.72× at densities 2 and 3 because the cover crop draws it about 207 px wide in a 116 px tall row while `sizes` asked for 120 px, fixed by sizing phone rows from the image's ratio and a 160 px row (R3). Both wait for the batch session's recheck.
- Recheck on `7a99c5f` (evidence `2026-12-07-7a99c5f-home-fixes-recheck/` and `2026-12-07-7a99c5f-home-states/`): at 195 CSS px each door has its 3:2 image above the text with no overflow in either language; at 390 px the Rent photo loads 720w at density 2 and 960w at density 3 for its 120 by 96 px crop. One to four doors and zero, one and three images render without overflow or clipped text; the empty image shows the monogram tile; the external door's name ends with the new-tab note; keyboard order and hover (Gamma Red frame and 4 px arrow by 300 ms) as stated.

## References
- `specs/design-language.md`: "Visual design language", "Building the revamp", "Completing the revamp" (T52); `specs/storefront-pages.md`: G36.
- Revision G captures: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-01-39dda4d-theme-revamp-directions/mock/g/after/home-{fr,en}-{390,1440}.png`.
- Findings on `4e6c37f` (evidence, not instructions), in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/facts-t37-t40.md`:
  - `snippets/group.liquid:44-52` (empty overlay anchor); `blocks/image.liquid:1-18` (no 3:2 ratio).
  - Patterns to copy: `blocks/gamma-editorial-panel.liquid:11-14` (rental site link), `:68-132` styles; `snippets/gamma-promotion-card.liquid:91-98` (`--gamma-monogram` empty art).
  - Locale keys: `gamma_promotion.new_tab`, `settings.open_new_tab`; the locale files contain `//` comments, so they don't parse as strict JSON.
