# Partner brands band (T67; G41)

Status: in review
Repository: gamma-theme · Branch: `feature/partner-brands-band` from current `dev`, after the cart revamp (T39); the home doors (T52) and the hero ad band (T66), which share the home template, are integrated before it. Its design review comes first, in its own session, and settles the brands page's direction (T68) at the same time.
Verified against: `dev` at `bf44305`, with the home doors (T52), the ad band (T53) and the spec filters (T56) integrated; Brand data read on Gamma-Dev and, read-only, on Primary (2026-12-07)
Specs: `specs/storefront-pages.md`: G41 (Partner brands band), G29 (Home page, its default order); `specs/design-language.md`: store data item 13

## Goal
Customers see the manufacturers Gamma works with, including brands it rents or services but doesn't sell online, such as Kubota and Rhino, on the home page and on the brands page (T68). Chris chooses which brands show and in what order in the theme editor, and each logo opens that manufacturer's site in a new tab. It fails if a logo is distorted or cropped, or altered by the theme (filters, blending or tinting; one-colour versions come as files), if a band with nothing to show leaves a heading behind, or if it slows the home page or moves anything on load.

## Requirements
1. **Section.** A `gamma-partner-brands` section, "Partner brands" / « Marques partenaires » in the editor, usable on every template and in every section group except the header group, any number of times. Each instance takes its look from its own settings, never from another instance or a page-specific selector.
2. **Settings.** A heading (text); the brands (a `metaobject_list` of `brand` entries, up to Shopify's 50, shown in the order Chris sets); an optional line of text under the heading (D7); Horizon's padding above and below. No colour setting for logos.
3. **Each brand.** The Brand's `logo` in its manufacturer's colours as the file has them (D6), inside a cell of fixed height, scaled to fit without cropping or stretching, with the Brand's `name` as its text alternative. A logo's height follows its shape so wide wordmarks and near-square marks carry similar weight: base × (3 ÷ aspect ratio)^0.4, held between 0.75 and 1.35 times the base (36 px, 28 px on phones), and never wider than its cell. A brand without a logo shows its name in Oswald 22 px (18 px on phones) Ink, centred in the same cell. A Draft, deleted or missing entry is skipped.
4. **Links (Q69).** A brand whose `website` is set is one link to that address, opening in a new tab, named by the brand's name and the hidden new-tab note. A brand without a website isn't a link and takes no keyboard focus. On French pages the link uses the field's French value where one is entered; if Shopify doesn't translate URL fields on metaobjects, one address serves both languages, and G41 records which holds.
5. **Heading.** The heading uses the section heading role at `h2`. With a heading, the list is named by it. When the heading setting is empty, no heading shows and the list of brands is named « Marques partenaires » / "Partner brands" for assistive technology.
6. **Nothing to show.** With no brand left to show, the section renders nothing, heading included.
7. **Look (D6).** The spec strip: the band is a Concrete ground. From 990 px the heading (section title role) and the optional line (15 px Ink, within 28ch) sit in a 264 px rail at the left, 40 px from the logos, aligned to the top of the cells; below 990 px they stack above the cells, 20 px apart. The logos sit in equal ruled cells, centred: five columns from 990 px, four from 750 px and two below, 96 px tall (76 px on phones) with 16 by 22 px padding (12 by 16 px on phones); the rules are Coal at 16% (the design language's rules on tints), on the cells' right and bottom and the grid's top and left, so a short last row closes cleanly. No frame, radius or shadow beyond the rules. A linked cell fills with Paper over 150 ms on hover with a fine pointer; its focus is the 2 px Coal outline drawn inside the cell (offset −4 px), since cells touch. An unlinked cell has no hover. Nothing moves on its own: no carousel, marquee or auto-scroll. Reduced motion and forced colours hold, the rules staying visible in forced colours. Reference captures: `band-c-colour-*` and `page-rows-c-colour-*` in the review's evidence (References).
8. **Images.** Logos render with `image_tag`, widths suited to their box, lazy-loaded unless the band is among the first two sections on the page; each box reserves its space so nothing shifts as logos load.
9. **Placement.** The home template gets one band after the editorial panels, last before the footer (D8), listing the ten partners in D10's order, never the `g19-proof-*` entries; G29's default order then names it. The brands page's band comes with T68.
10. **Store data (item 13, Gamma-Dev).** The Brand definition gains `website` (URL, "Website", described as the manufacturer's site that the partner band links to), and the `logo` field's description loses "reserved for future use". Brand entries `kubota` and `rhino` are created with their names, and every partner entry gets its website from D10, with the French address as the field's French translation where the site has one. Logos are files Chris supplies; until then Gamma-Dev uses stand-ins that are plainly not real logos, marked as test content, on the partner entries and on STIHL, ECHO, Hilti, EGO, OX Tools, Big Green Egg and Napoleon, so a full band can be tested; Shindaiwa stays without one for the text fallback. The entries use the same handles Primary will use, so the template's selection can resolve on both stores. Primary's data is S10's.
11. **Strings.** Schema labels in `locales/en.default.schema.json` and `locales/fr.schema.json`, reusing Horizon's or Gamma's keys where the meaning is the same; the list's name in `locales/en.default.json` and `locales/fr.json`; the new-tab note reuses an existing key. French follows Q18. The heading's and line's default text are template content in English with French through Translate & Adapt (M06): « Marques partenaires » / "Partner brands" and « Les fabricants dont on vend, loue ou répare l’équipement. » / "The manufacturers whose equipment we sell, rent or repair."
12. **Performance.** With the band, the home template's Liquid render median is no worse than without it, beyond the run-to-run range, and CLS from the band is 0.

## Acceptance criteria
- [x] A1 (R1, R2): two instances on one test page and one in the footer group render independently with different brands, orders and headings in both languages. Shown by: a local template and footer group change, rendered and never committed.
- [x] A2 (R3, R4): each logo fits its box uncropped and unstretched at 390 and 1440 px, a very wide and a nearly square stand-in included; a brand without a logo shows its name; a brand with a website is one link whose accessible name is its name plus the new-tab note and which opens the address in a new tab; a brand without one isn't focusable. Shown by: rendered checks with real clicks and Tab, and the accessibility tree.
- [x] A3 (R4): on `/` the link uses the French address where one is entered, on `/en` the English; or, if URL fields don't translate, G41 says so and both use the one address. Shown by: a read-back of the translation on Gamma-Dev and the rendered hrefs.
- [x] A4 (R3, R6): a Draft entry and a deleted one (a temporary entry made for the check) are skipped; with every selected brand unusable, or none selected, the section outputs no markup, heading included. Shown by: the state matrix on Gamma-Dev.
- [x] A5 (R5): with a heading there's one `h2`; with none, no heading and the list is named as R5 says in each language. Shown by: the accessibility tree.
- [x] A6 (R7): the band matches the approved direction at 320, 390, 750, 768, 1024, 1280, 1440 and 1920 px in both languages, with two brands and with the eight manufacturer entries plus the two partners (ten, nine with stand-in logos), with no overflow at 200% zoom; nothing moves without input; focus is visible in forced colours. Shown by: rendered checks compared with the review's mock-ups.
- [x] A7 (R8, R12): logos load lazily below the first two sections; the home Liquid render median and CLS are as R12 says. Shown by: the `performance-check` skill, 4× and 6× CPU traces.
- [x] A8 (R9): the home page shows the band where the design review placed it, in both languages. Shown by: rendered checks.
- [x] A9 (R10, R11): the definition, entries and labels read back as specified; schema label keys exist with the R11 text in both schema locale files; locale key references validate. Shown by: GraphQL read-backs, the locale files and `npm run check:all`; the labels as the editor shows them are part of the theme editor check.

## Out of scope
- The brands page and its band (T68), and the `collection` field on Brand entries (T68's).
- Linking a logo to Gamma's own brand collection (Q69 chose the manufacturer's site).
- Primary's Brand data and logos (S10), and sourcing or editing logo artwork.
- Brand badges, the campaign app and its Brand handling.

## Decisions
- D1 (Q69): logos link to the manufacturer's site from a `website` field on the Brand entry; a brand without one isn't a link.
- D2: each band chooses its brands with a `metaobject_list` setting rather than a flag on Brand entries, because the home page and the brands page may show different brands, and the order is Chris's.
- D3: a new Gamma section, because Horizon's `logo` section and block show only the store's own logo, its `image` block can't read Brand entries, and its `marquee` moves on its own.
- D4: no Horizon blocks in the band: a heading and the logos are its whole content, so it takes no text or button blocks.
- D5: nothing in the band moves on its own, under the design language's motion rules and WCAG 2.2.2.
- D6 (Q75, M44; Chris, 2026-12-11): the spec strip (the review's direction C) over a calm wrapping row and framed tiles, with logos in their manufacturers' colours rather than one-colour versions. Logo files need transparent backgrounds, since they sit on Concrete and on Paper when hovered.
- D7: the spec strip's rail carries an optional line of text under the heading, so each band says who it lists.
- D8 (Q75): on the home page the band follows the editorial panels, last before the footer; the footer's 3 px Coal top line separates its Concrete ground from the band's.
- D9 (Chris, 2026-12-11): Rhino is Rhino Tool Company (post drivers). The logos are the manufacturers' own SVG files, collected with their permission in `/home/chris/shopify/gamma-scs-handoff/brand-logos/2026-12-11/` (`SOURCES.md` gives each one's source); Kubota uses its teal wordmark, not the Canadian orange mark, which has no official vector. They replace the stand-ins in R10 on Gamma-Dev, Shindaiwa's included, so the text fallback is tested with a temporary entry instead.
- D10 (Chris, 2026-12-11): the partners are the ten brands whose logos were collected, in this order on the home page, with their Canadian sites or the one most relevant to Canada (each checked on 2026-12-11):

  | Brand | English | French |
  | --- | --- | --- |
  | STIHL | https://www.stihl.ca/en | https://www.stihl.ca/fr |
  | ECHO | https://www.echo.ca/home | https://www.echo.ca/fr-ca/home |
  | Shindaiwa | https://www.shindaiwa.ca/home | https://www.shindaiwa.ca/fr-ca/home |
  | EGO | https://egopowerplus.com/ (egopowerplus.ca redirects there) | none |
  | Hilti | https://www.hilti.ca/ | https://www.hilti.ca/fr |
  | OX Tools | https://www.oxtools.ca/ | none |
  | Big Green Egg | https://biggreenegg.ca/ | https://biggreenegg.ca/fr |
  | Napoleon | https://www.napoleon.com/en/ca | https://www.napoleon.com/fr/ca |
  | Kubota | https://www.kubota.ca/ | https://www.kubota.ca/fr |
  | Rhino | https://rhinotool.com/ (no Canadian site) | none |

## Open decisions
None.

## Boundaries
- Follow `AGENTS.md`: "Pre-launch allowance", "Store access", "Branches and commits", "Checks", "Theme rules" and "Tests and documentation". Reports state each store action.
- Store operations are on Gamma-Dev only, after the identity check: the definition change, the two entries, stand-in files and test placements, reported; temporary entries made for the state matrix are removed afterwards. Primary isn't touched by this plan (S10).
- Adding a field to the Brand definition changes the campaign app's record of the store's schema, so its setup screen reports the definitions as changed until they're adopted again. Don't touch the app; say so in the report.
- Real manufacturer logos go on a store only from files Chris supplies.
- No real contact or newsletter submissions. Chris's own `shopify theme dev` on port 9292 is never stopped; use a port no other session is using.
- No Horizon file is edited. If the band relies on Horizon selectors or properties, `README.md`'s "Updating Horizon" section lists them.
- Gamma-owned JavaScript: none planned; if any is added, it follows the unit-test rule.
- Impeccable: check `telemetry status` first. Detect, audit, critique, polish, harden and adapt are allowed on the pages the band renders on. Never run init, shape, extract, document, world, live, hooks, pin, the storage verbs, login, health or telemetry on.

## Checks
- `npm run check:all` passes: Theme Check without errors and only the known Horizon warnings README lists, JavaScript types, unit tests, whitespace.
- Rendered checks on Gamma-Dev with the `rendered-check` skill: `/` and `/en`, and the test page of A1, at the widths in A6, in French and English: no overflow or clipped text, 200% zoom at 1280 and 390 px, keyboard and focus, reduced motion and forced colours, the heading's contrast measured; real clicks on a linked logo.
- The state matrix in A4 and the fallbacks in A2, each set up on Gamma-Dev and captured.
- Theme editor check (adding, removing and reordering bands and brands; each setting saves and reloads) needs Chris and is reported as not run until he has done it.
- The `performance-check` skill for the home template with and without the band on the same build (Liquid render medians; 4× and 6× CPU traces for LCP, CLS, INP, long tasks).
- Impeccable's polish, harden and detector on saved snapshots of the home page in both languages at 390 and 1440 px; findings fixed or recorded with a reason, the plan's decisions and the approved direction taking precedence.
- `get_change_risk` for `dev..HEAD`.
- Evidence under `/home/chris/shopify/gamma-scs-handoff/design-review/<date>-<short-commit>-partner-brands-band/`; each check reported as passed, failed, blocked or not run with the commit.

## Steps
1. Design review and Chris's approval, recorded in this plan and T68's (done 2026-12-11); the partner data (Open decisions), then Status ready.
2. Confirm the cart revamp (T39) is integrated and `dev` is at the expected commit; check the Gamma-Dev identity; add the `website` field, update the `logo` description and create the partner entries with stand-ins (or Chris's files); start a preview and capture the baseline home pages. Ends with the data read back and the baseline captured. Serves A9.
3. The section, its settings and strings, and the band on the home template. Ends with the band rendered in both languages with linked, unlinked and text-only brands. Serves A1–A3, A5, A8.
4. Finishing: the state matrix, rendered checks, performance, Impeccable, any `README.md` Horizon-dependency note, and G41's verification, G29's order and this plan's row in the same branch; hand Chris the theme editor check. Ends with `npm run check:all` passing on the final tree and every result recorded. Serves A4, A6, A7.

## Progress
Design review done on `dev` at `4c0b203`: evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-11-4c0b203-partner-brands-band/` (`PLAN.md`, `research.md`, `mock/`); Chris chose its direction C with logos in colour, after the editorial panels (D6–D8).

Branch `feature/partner-brands-band` from `dev` at `0896cee`, in the worktree `/home/chris/shopify/gamma-theme/.claude/worktrees/partner-brands-band`. Baseline `npm run check:all` passed on `0896cee` (Theme Check 52 warnings, no errors; 59 tests). Evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-11-0896cee-partner-brands-band/`, from the preview of Gamma-Dev's development theme on port 9293.

Store data on Gamma-Dev (shop 81927143660, identity checked first; Primary not touched):
- The Brand definition gained `website` (URL, "Website", "The manufacturer's site that the partner brands band links to."); `logo`'s description is now "Brand image, shown in the partner brands band." Read back.
- The ten logo files from `brand-logos/2026-12-11/` uploaded as images (`brand-logo-<handle>.svg`, alt text the brand's name); Shopify reads their sizes from the SVGs (for example STIHL 363 × 159, Big Green Egg 307 × 53).
- `kubota` and `rhino` created (Active); all ten partners have their logo and D10's website, and the French address is the `website` field's French translation for STIHL, ECHO, Shindaiwa, Hilti, Big Green Egg, Napoleon and Kubota. URL fields on metaobjects are translatable, and the storefront serves the French value on `/`.
- Temporary entries for the state matrix: `t67-test-text`, `t67-test-square`, `t67-test-wide`, `t67-test-draft` (Draft) and `t67-test-deleted` (deleted right after creation), with two dashed "TEST" stand-in files. Removed at the end of the checks.

Done: every step; the branch is ready for review against `049e2d2`. Left: the theme editor check (Chris); G41's verification note and status go in with the integration.

- A1: a local `templates/page.t67-test.json` (shown with `?view=t67-test`, never committed) held two bands with different headings, brands and order, plus two that must render nothing; a local band in `sections/footer-group.json` (never committed) rendered on every page. Each kept its own heading, brands, order and list name in both languages.
- A2: logos fit their cells uncropped and unstretched at 320–1920 px (no image box outside its cell in any capture); the near-square stand-in renders 49 × 49 (the 1.35 cap) and the very wide one (10:1) is held to its cell's width with `object-fit: contain`. The text-only brand shows its name in Oswald, isn't a link and has no tab stop: Tab goes Hilti → STIHL → square stand-in → Rhino. Linked cells are named "Rhino (opens in a new tab)" and « … (s’ouvre dans un nouvel onglet) »; real clicks on Hilti and STIHL on `/` opened `https://www.hilti.ca/fr` and `https://www.stihl.ca/fr` in new tabs.
- A3: hrefs on `/` are the French addresses where entered (`https://www.stihl.ca/fr`, `https://www.echo.ca/fr-ca/home` …) and the English ones on `/en`; EGO, OX Tools and Rhino use their one address on both.
- A4: the Draft and deleted entries were skipped; the band with only those, and the band with no brands chosen, rendered nothing inside Shopify's section wrapper, heading and line included.
- A5: one `h2` per headed band, with its list named by it; the band without a heading has no heading and its list is named "Partner brands" / « Marques partenaires ».
- A6: `after/` holds the home band at 320, 390, 750, 768, 1024, 1280, 1440 and 1920 px in both languages, the ten-brand and two-brand bands, the state band and the footer band. Five columns from 990 px with the 264 px rail 40 px from the cells and aligned to their top; four columns at 750–989 px and two below, with the rail stacked 20 px above; cells 96 px tall (76 px below 750 px); Concrete ground. No horizontal overflow, including 200% zoom at 390 and 1280 px; the clipped-text flags on phones are all in the closed menu drawer, outside the band. Forced colours keep the rules and the focus outline (`after/forced-colours-focus-en-1440.png`); hover fills a linked cell with Paper over 150 ms; nothing moves on its own. Heading Coal on Concrete 17.3:1 and the line Ink on Concrete 6.6:1 (the design language's ratios for those tokens).
- A7: the logos carry `loading="lazy"` on the home page (the band is its sixth section). "Without the band" is the same build with the section marked `"disabled": true` in a local, uncommitted template change; removing it from the order instead is refused by Shopify ("Section id … must exist in order"), and the first runs made that way kept the band on the remote theme and were set aside (`invalid-band-not-removed/`). Liquid render (`shopify theme profile`, 10 runs per build and page): `/` 228 ms without and 225 ms with; `/en` 191 and 211 ms without in two batches, 206.5 and 226 ms with, 200.5 against 215 ms over twenty runs each, the with-band batches each run second. The band itself takes 4 ms of either page, so the English gap is inside the batch-to-batch range. Lab (`lab-perf.mjs`, 10 cold loads per page): phone LCP at 4× CPU 4138 / 4234 ms without and 4108 / 4206 ms with (`/` / `/en`), at 6× 4736 / 4582 and 4542 / 4474 ms; phone CLS 0 in every pass; bytes the same, the logos deferred; desktop CLS on `/en` 0.003–0.016 in both builds. Layout shift sweep (`cls-with/`, 3 runs at 320, 390, 768 and 1440 px, `--watch` on the band): the band 0 in every load; page medians 0. Scrolling a cold page to the band records no layout shift.
- A8: on `/` and `/en` the band is the last section of `main`, right after the editorial panels (`gamma_intro`).
- A9: definition, entries and translations read back as above; the schema labels exist in both schema locale files and the list's name in both storefront files; Theme Check reports no errors.
- Impeccable (telemetry off): the detector found nothing in the section or the band on saved snapshots of `/` and `/en`; its findings there are in the promotions band, the footer and a test fixture's text, all already on `dev`. URL scans timed out waiting for the storefront to go idle. The harden and polish checklists, applied by hand, add one recorded limit: a text-only brand name long enough to need four lines would spill out of its fixed-height cell.

Calls the plan left open:
- A brand entry with no name is skipped, since its logo would have no text alternative and its link no name.
- Template values for the `brands` setting are plain handles (`"stihl"`); `brand.stihl` and GIDs don't resolve. Handles also resolve on Primary once its entries exist.
- The Concrete ground is drawn on Horizon's `section-background` element, as the promotions band does, because Horizon makes `.section` backgrounds transparent.
- Each cell draws its whole rule and overlaps its neighbour by 1 px, in Coal at 16% mixed opaque into Concrete, so a band with fewer brands than columns closes cleanly; the plan's top-and-left rules on the grid left a rule running past the last cell.
- The heading and line defaults are set on the home template in English, as for other template content; their French comes through Translate & Adapt on each store.
- The new-tab note reuses `gamma_promotion.new_tab`; the list's name is a new `gamma_brands.partner_list`.

## Review
Independent review of `0896cee..5553d71` against the plan (read-only, from the plan, diff and patterns). No blocking findings. Dispositions:
1. The working tree's `"disabled": true` on the home band would hide it if committed. It was the temporary without-band setup for A7 and was reverted; never committed.
2. README's "Updating Horizon" didn't list the Horizon selectors the band relies on (Boundaries). Fixed in `049e2d2`.
3. The logo height's fallback never applied, because a `clamp()` with `pow()` and `var()` only fails at computed-value time; without `pow()` a logo would take its natural height. Fixed: the curve sits in `@supports (height: calc(1px * pow(2, 1)))`, `049e2d2`.
4. The `line` label duplicated `gamma_door.line`. Fixed: the band reuses that key.
5. `sizes` asked for 240 px for every logo, so near-square logos downloaded about five times too wide. Fixed: each logo's `sizes` comes from its shape (STIHL now asks for 112 px and loads the 120 px file).
6. R7's rules on the grid's top and left, as written, leave a rule running past the last cell when a band has fewer brands than columns; each cell draws its own frame instead (Progress, calls). Recorded for Chris, since R7's text differs from the code.

Re-review of `5553d71..049e2d2`: findings 2–5 fixed; no new blocking or should-fix finding. Set aside: a wordmark wider than about 8.6:1 can render a little wider than its `sizes` cap on 1× phones and pick a slightly small file; the partners' logos are SVGs, and 2× screens still load the 480 px file.

## References
- `specs/storefront-pages.md`: G29, G36, G37 (the ad band's `brand` reference and per-instance settings), G41; `specs/design-language.md`: "Visual design language", "Building the revamp", store data items 3 and 13; `decisions.md`: Q38, Q69, Q75, M44.
- Design review: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-11-4c0b203-partner-brands-band/` (`PLAN.md`; approved mock-ups `mock/full/band-c-colour-*`; the mock-up helper `mock/helper.js` with the logo sizing curve).
- Brand data on 2026-12-07: the `brand` definition has `name`, `badge_color`, `use_theme_brand_color` and `logo` on both stores, storefront access public; Gamma-Dev has 12 entries (three of them `g19-proof-*`), Primary 9; no entry has a logo on either store.
- Patterns: `snippets/gamma-brand-badge.liquid` (reading a Brand entry, skipping a missing one); `blocks/gamma-policy.liquid` (a `metaobject` setting); the home doors (`blocks/gamma-door.liquid`: a new-tab link with its hidden note, `gamma_promotion.new_tab`).
