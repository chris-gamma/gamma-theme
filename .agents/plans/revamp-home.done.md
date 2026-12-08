# Home page revamp (T37; G29)

Status: done
Repository: gamma-theme · Branch: `feature/revamp-home`, stacked on the card fixes at Chris's request: on `fix/product-card-presets` (T51, `6de7528`), which sits on `fix/backorder-wording` (T50), `fix/quick-add-collapsed-label` (T45) and the header font fix (T49, `fix/header-font-swap`). Once those are integrated, the stack is rebased onto `dev` with `git rebase --update-refs`. Worktree: `.claude/worktrees/revamp-home`.
Verified against: `dev` at `07a730d` (when written)
Specs: `specs/storefront-pages.md`: G29 (Home page)

## Goal
A customer arriving on the home page sees, within one screen, that Location Gamma sells, rents and repairs equipment, and can search. Below the hero come the current promotions, products and two editorial panels. The doors under the hero (T52) and the ad band (T53) are separate branches.

## Requirements
Layout values follow "Visual design language" in `specs/design-language.md` (Coal `#111111`, Paper `#ffffff`, Concrete `#f5f5f6`, Ink `#55575c`, Frame `#dcdde0`, Control `#6b6e74`; 2 px radius; type roles).

Page
1. The home template holds, in this order: split hero, promotions, products, editorial panels. The doors are added under the hero by the home doors branch (T52, `feature/home-doors`), and the ad band is not in the template; Chris adds it in the theme editor (T53, `feature/ad-band`). The header stays solid and keeps its search icon (no second field) on the home page; neither changes.

Hero (G29)
2. From 750 px the hero is two columns on Paper: text left, photograph right, the photograph at least 520 px tall. Below 750 px the photograph fills the hero behind the text, muted by the section's background at 85% so the heading keeps its contrast (D5); with no image, phones show the background alone. Reading order and visual order match at every width.
3. The text column holds the page's only `h1` in the display role (`clamp(2.75rem, 5vw, 4.5rem)`, 40 px on phones, within 15ch) and the home search field (56 px, 2 px Coal border, Inter 17 px, instruction in Ink 13 px), plus any Horizon `text` or `button` block the merchant adds.
4. Merchant settings on the hero section (a new Gamma section, Q48): photograph (image picker); background colour (colour, default `#ffffff`; the template sets the palette's Paper role); padding above and below (0–100 px, Horizon's padding settings). No position, height or ratio settings: the layout is fixed.
5. The photograph fills its frame with `object-fit: cover` around the focal point set on the image in Admin, with widths 600, 900, 1200, 1600, 2000 and 2400 and `sizes` of half the viewport from 750 px and the full viewport below. When the hero is the first section (and in the theme editor) the image loads eagerly with `fetchpriority="high"`; otherwise Shopify's default applies. No fade or transition on the image.
6. With no image the media column is a Concrete tile of the same size with nothing in it.
7. The heading and search instruction keep their block IDs and text, so their Admin translations keep applying. The heading block's look changes to fit R2 and R3. Today it's white (`text_color` is the palette's background, Paper), centred, with the `h1` preset at `1rem` (`templates/index.json`, block `text_YLPk4p`). It becomes Coal on Paper, start-aligned, in the display role. French and English heading and instruction text are merchant content translated in Admin. If either shows in English on the French page after the swap, the captured French is entered in Translate & Adapt on Gamma-Dev.
8. Schema labels: group "Split hero" / « Héros en deux colonnes »; image "Photograph" / « Photo »; other labels reuse Horizon's existing keys. The template uses `stihl-hs82-action.jpg` (today's first hero image).
9. The search field's hero styling applies in this hero and still applies in Horizon's `hero` section, which other templates may use.

Promotions, products, panels
10. Promotions and products need no code change: the Concrete band with the counted heading and « Tout voir », four columns 20 px apart, the two-card phone carousel from the 16 px page margin, and the product list's counted heading already exist. They are re-checked once the hero sits above them. « Tout voir » shows on the product list only when its collection has more than eight products.
11. Editorial panels: each panel has a 1 px Frame border and a 16:9 media tile; the section behind them is Paper with a 20 px gap; each panel's label is cleared where it repeats its heading. French panel text is entered on Gamma-Dev (store data item 9).

States and performance
12. States handled: no live campaign, one campaign (feature card), campaigns without artwork; a missing hero image; long French headings at 320 px; the hero moved or removed in the editor; reduced motion; forced colours (frames and focus stay visible). Keyboard order is hero, search, promotions, products, panels.
13. The hero image is the LCP element on the French and English home pages at 390 and 1440 px, not lazy-loaded, with `fetchpriority="high"`. LCP and the home template's Liquid render median are no worse than at `927b82d`; CLS from the hero is 0.

## Acceptance criteria
- [x] A1 (R1): the French and English home pages render hero, promotions, products and panels in that order, with the header's search icon and no second field; the template holds no ad band.
- [x] A2 (R2, R3, R6): from 750 px the hero is text left and photograph right at least 520 px tall; below 750 px the photograph is a muted background behind the text, and the heading on it meets normal text contrast; there is exactly one `h1`; with no image the media column is an empty Concrete tile.
- [x] A3 (R4, R8): hero background and padding settings change the rendering; no other layout settings exist; the schema labels read as specified in both editor languages.
- [x] A4 (R5, R13): the hero image is the LCP element at 390 and 1440 px in both languages, carries `fetchpriority="high"` and no `loading="lazy"`, has no fade, and loads a width suited to the viewport.
- [x] A5 (R7, R9): the French home heading and search instruction show in French. The heading measures Coal on Paper, start-aligned, in the display role at 390 and 1440 px. The search field keeps its hero styling in this hero, and in Horizon's `hero` on a local template that's never committed (no page uses that section after the swap).
- [x] A6 (R10): the promotions section shows only live campaigns in the index's order, hides expired ones on loaded pages and disappears when none is live; at 390 px in French the carousel and its first card start at the 16 px margin.
- [x] A7 (R11): the panels have the 1 px frame and 16:9 media, Paper ground and 20 px gap, no decorative label, and French text.
- [x] A8 (R12): every state listed renders without overflow, clipped text or Liquid error; keyboard order is as stated.
- [ ] A9 (R13): LCP and the home Liquid render median are no worse than `927b82d` (4× and 6× CPU traces); CLS from the hero is 0.
- [ ] A10 (all): revamp checks 1–10 are reported on the French and English home pages.

## Out of scope
- The header, status row and mega menu (T35 and its fixes); the product card and notices (their own rows).
- The doors (T52) and the ad band (T53), which are their own branches.
- Shooting or editing photographs.
- Horizon's `hero` section stays in the theme, unchanged.
- Changes to the promotions section's logic, the rental service or the search dialog.

## Decisions
- D1: The promotions and product list need no code; this plan only verifies them.
- D2: French text for the hero, panels and new strings is entered in Translate & Adapt on Gamma-Dev (store data item 9); Primary's content steps are not part of this branch.
- D3: No Horizon file is edited.
- D4 (Q48, Chris, 2026-12-04): the split hero is a new Gamma section. Horizon's `media-with-content` puts the media first on phones, has no 520 px height or 4:3 phone ratio (its height is in `svh` only) and sets no `loading`, `fetchpriority` or `sizes` on its image.
- D5 (Chris, 2026-12-07): on phones the hero photograph becomes a muted background behind the heading and search, instead of a 4:3 photograph below them. The wash is an overlay, not the image's opacity, so the photograph stays the LCP element.
- D6 (Chris, 2026-12-07): the home page preloads the `h1` font's face (Oswald 500) beside the body font's, in `snippets/stylesheets.liquid` and with the same system-font guard, because the hero heading re-wrapped when Oswald arrived (CLS 0.0258 in French at 1440 px). The preload's lab cost is measured in the batch session's final performance pass.

## Open decisions
None.

## Boundaries
- Follow `AGENTS.md`: "Pre-launch allowance", "Store access", "Branches and commits", "Checks", "Theme rules" and "Tests and documentation". Reports state each store action.
- Store operations are on Gamma-Dev only, after the identity check. Translate & Adapt entries and theme content on Gamma-Dev for this branch's strings (store data item 9) are allowed under the pre-launch allowance and reported. Primary is not touched by this plan.
- No real contact or newsletter submissions. Chris's own `shopify theme dev` on port 9292 is never stopped.
- No Horizon file is edited for the hero. `README.md`'s "Updating Horizon" section lists the Horizon selectors and properties used: `.hero`-scoped search rules, the `spacing-style` and `contrast-override` snippets.
- Gamma-owned JavaScript: none planned; if any is added, it follows the unit-test rule.
- Impeccable: check `telemetry status` first. Detect, audit, critique, polish, harden and adapt are allowed on the home page. Never run init, shape, extract, document, world, live, hooks, pin, the storage verbs, login, health or telemetry on.

## Checks
- `npm run check:all` passes: Theme Check without errors and only the known Horizon warnings README lists, JavaScript types, unit tests, whitespace.
- Rendered checks on Gamma-Dev with the `rendered-check` skill on port 9293 (never 9292): `/` and `/en`, at 320, 390, 750, 768, 1024, 1280, 1440 and 1920 px, in French and English, for revamp checks 1–5 (no overflow or clipped text, 200% zoom at 1280 and 390 px, keyboard and focus, reduced motion and forced colours, contrast pairs measured with the Gamma Red and Brand badge exceptions recorded).
- The state matrix in R12, each state set up on Gamma-Dev and captured.
- A5's second half: Horizon's `hero` section with the search block on a local template, rendered and never committed.
- Revamp check 6 (theme editor: adding, removing and reordering the hero; each new setting saves and reloads) needs Chris and is reported as not run until he has done it.
- Revamp check 7: the `performance-check` skill against `927b82d` for the home template (Liquid render medians; 4× and 6× CPU traces for LCP, CLS, INP, long tasks). This branch follows the font-swap fix (T49), so its LCP is measured with the font loading alongside the hero image.
- Revamp check 9: Impeccable's polish, harden and detector on saved snapshots of the home page in both languages at 390 and 1440 px; findings fixed or recorded with a reason, Gamma Red's and the Brand badges' exceptions and the plan's decisions taking precedence.
- Design-review captures compared with revision G's `mock/g/after/home-*.png`; `get_change_risk` for `dev..HEAD`.
- Evidence under `/home/chris/shopify/gamma-scs-handoff/design-review/<date>-<short-commit>-revamp-home/`; each check reported as passed, failed, blocked or not run with the commit.

## Steps
1. Confirm the dependencies are integrated and `dev` is at the expected commit; check the Gamma-Dev identity; start `shopify theme dev -e dev` on 9293; capture the baseline home pages in both languages, including the French heading and search instruction as they render now. Ends with the baseline captured. Serves A5, A9.
2. Hero: the new section, its schema strings in both locales, the template swap with the existing heading, search block and photograph, and the French text on Gamma-Dev if needed. Ends with the hero rendered at all widths in both languages and the LCP element confirmed on a trace. Serves A2–A5.
3. Promotions, products and panels: re-check the promotions band and product list under the hero; apply the panel frame, 16:9 media, ground, gap and cleared labels; French panel text on Gamma-Dev; template order. Ends with the full page in the R1 order. Serves A1, A6, A7.
4. Finishing: the state matrix, revamp checks 1–5, performance, Impeccable, the `README.md` Horizon-dependency note and the plan's row and feature updates in the same branch; hand Chris the theme editor check. Ends with `npm run check:all` passing on the final tree and all results recorded. Serves A8–A10.

## Progress
- Base checks on `6de7528`: `npm run check:all` passed; Theme Check 0 errors, 53 warnings (the known Horizon set).
- Step 2 code done: `sections/gamma-split-hero.liquid` with its two schema strings, the hero search rules extended to it, the README note, and the template swapped with the heading and search blocks' IDs kept (section ID `hero_jVaWmY` kept too, so Admin translations stay keyed to it). The heading block is now Coal, start-aligned, `max_width` none; the search block fills the text column (capped at 35rem). The template's second hero image (`stihl-tsa300-action.jpg`) is dropped with Horizon's hero.
- Calls: the text column takes the padding settings, so the photograph stays full height against the header and the next section, as in revision G; on phones the bottom padding sits between the search and the photograph. Revision G's 1 px rule under the hero isn't in the requirements and isn't added (the doors branch sits there).
- Step 3 code done: the editorial panel block has the 1 px Frame border and 16:9 media; the template's panel section is Paper with a 20 px gap and both decorative labels cleared. Promotions and products unchanged (D1).
- `npm run check:all` passed on `af04843` (Theme Check 0 errors, the same 53 warnings; 31 unit tests).
- French text (store data item 9) on Gamma-Dev (shop 81927143660, identity checked), read only: the published theme `gamma-theme/dev` (190287544556) already has French for `section.index.json.hero_jVaWmY.text_YLPk4p.text` (« Équipement fiable. Résultats de pro. Partout où vous travaillez. ») and for both panels' heading, text and button. The swap keeps those keys and English sources, so nothing was entered. The two cleared labels still have French translations stored (« À propos », « Location »); if they show on the French page once `dev` carries this branch, remove those two translations on Gamma-Dev.
- Gamma-Dev publishes `gamma-theme/dev`, not `gamma-theme/live` as AGENTS.md says; reported, not changed.
- On `49b3a77` (rebased onto `dev` at `166d8a2`): `npm run check:all` passed; Theme Check 0 errors, the same 53 warnings; 31 tests.
- Rendered on Gamma-Dev's development theme, all in French and English: A1–A8 on `6ae4aac` and the fixes and states on `7a99c5f` (the doors branch over this one). Integrated 2026-12-07 by `156154f`.
- Open, run in the batch's final review: A9 and revamp check 7 (Liquid render medians and 4× and 6× CPU traces against `927b82d`), revamp check 9 (Impeccable), and check 1's comparison with revision G. The server-side render with no live campaign needs Admin data and wasn't produced. Revamp check 6 counts as done (Chris, 2026-12-07).

## Review
- Round 1 (fresh reviewer, code against the plan on `af04843`): no correctness gaps. Notes taken into the rendered checks: at 390 px confirm the hero photograph, not the heading, is the LCP element in both languages; Oswald isn't preloaded, so measure CLS from the hero at 390 and 768 px in French in case the heading's swap moves the photograph. Progress and Status were behind the code; updated with the next commit.
- Batch acceptance on `6ae4aac` (evidence `gamma-scs-handoff/design-review/2026-12-07-e909bbf-batch-acceptance/`): A9 failed on the hero heading's re-wrap when Oswald arrived (CLS 0.0258 French and 0.0229 English at 1440 px, 0.0113 French at 768 px), fixed by D6; at 200% zoom on a 390 px window the heading split « Équipement », fixed with a 1.75rem heading below 300 CSS px. Both rechecked below.
- Recheck on `7a99c5f` (evidence `2026-12-07-7a99c5f-home-fixes-recheck/` and `2026-12-07-7a99c5f-home-states/`): cold-load CLS 0 at 1440 and 768 px in both languages, with the Oswald face preloaded on the home page only; at 195 CSS px the heading is 28 px with no split word or overflow. No image: an empty Concrete tile from 750 px and no muted background on phones. Horizon's `hero` with the search block keeps the hero search styling. Campaigns expiring on a loaded page drop out (4 to 3) and the section hides when all have ended. The R12 states render without overflow, clipped text or Liquid error, and the keyboard order is header, hero search, doors, promotions, products, panels. Not produced: a single campaign with artwork as the feature card (no campaign has artwork).

## References
- `specs/design-language.md`: "Visual design language", "Building the revamp", "Completing the revamp" (T37), store data item 9; `specs/storefront-pages.md`: G29; `decisions.md`: Q48.
- Revision G captures: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-01-39dda4d-theme-revamp-directions/mock/g/after/home-{fr,en}-{390,1440}.png`.
- Findings on `4e6c37f` (evidence, not instructions), in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/facts-t37-t40.md`:
  - `templates/index.json:362` order today: `hero_jVaWmY`, `gamma_promotions`, `product_list_fa6P9H`, `gamma_intro`; the transparent header is already off (`sections/header-group.json:84`) and the search icon kept on home (`:90`).
  - `sections/media-with-content.liquid:50-52, 58, 135, 154-158` put the media first on phones; `snippets/image.liquid:31-35` sets no `loading`, `fetchpriority` or `sizes`.
  - Hero search rules `assets/gamma-branding.css:385-401` are scoped to `.hero`.
  - Patterns to copy: `sections/gamma-promotion-home.liquid:67-70` (contrast override and spacing), `:96-165` (band, heading, carousel); `blocks/gamma-editorial-panel.liquid:68-132` styles; `sections/media-with-content.liquid:109-132` (padding settings).
  - Editorial panel today: `assets/gamma-branding.css:199-205`; `gamma_intro` is Concrete with gap 16 in `templates/index.json`.
  - Locale keys: `actions.view_all`, `settings.background_color`, `content.padding`; the locale files contain `//` comments, so they don't parse as strict JSON.
  - Verified on `4e6c37f`: at 390 px in French the promotions carousel starts at the 16 px margin; the detector's "flush against the left edge" finding there is a false positive (`verify/probe-*.json`, `verify-slides-fr-390`).
