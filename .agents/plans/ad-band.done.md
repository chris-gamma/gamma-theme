# Ad band (T53; G37)

Status: done
Repository: gamma-theme · Branch: `feature/ad-band`, first stacked on `fix/product-card-presets` (`6de7528`) at Chris's request, now on `dev` at `a0f1b4f` with the header font fix, the card fixes, the home page revamp (T37) and the home doors (T52) integrated.
Verified against: `dev` at `07a730d` (when written)
Specs: `specs/storefront-pages.md`: G37 (Ad band)

## Goal
Chris can place any number of independent ad bands on any page from the theme editor, each with its own art, copy, backing and optional information strip.

## Requirements
Layout values follow "Visual design language" in `specs/design-language.md` (Coal `#111111`, Paper `#ffffff`, Concrete `#f5f5f6`, Ink `#55575c`, Frame `#dcdde0`, Control `#6b6e74`; 2 px radius; type roles).

1. A section usable on every template and in every section group except the header group, any number of times, each instance independent: its look comes from its own settings, never from another instance or a page-specific rule. It takes the heading block below, Horizon's `text` block and Horizon's `button` block, in any order.
2. Settings, with IDs (templates persist them):
    - Art: `image` (desktop), `image_mobile` (falls back to `image`); `custom_focal_point` checkbox (off: each image's Admin focal point); when on, `focal_x`, `focal_y`, `focal_x_mobile`, `focal_y_mobile` (0–100 %, step 1, default 50).
    - Stage: `height` small, medium (default), large, 16:9, 21:9 (small `clamp(320px, 26vw, 420px)`, medium `clamp(420px, 34vw, 520px)`, large `clamp(520px, 42vw, 640px)`; Q51); `ratio_mobile` 4:5 (default), 1:1, 3:4; `background_color` default `#f5f5f6`; `inset` 16–80 px step 4, default 40; `inset_mobile` 12–40 px step 2, default 20.
    - Copy: `position` and `position_mobile`, each one of top/middle/bottom × left/center/right, default bottom left; `text_alignment` auto (follows the position, default), start, center, end; `text_width` 16–40 rem, default 34; `text_color` default `#111111`.
    - Backing: `backing_color` and `backing_color_mobile`, colours with opacity, no default (empty is off); `backing_padding` 0–48 px step 4, default 28; `backing_padding_mobile` 0–40 px step 2, default 20.
    - Frame: `show_frame`, default on (the plate's frame with its 3 px Coal top line).
    - Foot strip: `show_foot`, default off; `fact_1_label`, `fact_1_text`, `fact_2_label`, `fact_2_text` (text; an empty pair isn't rendered); `advice_label` (blank shows « Conseils » / "Advice") with the store phone from `shop.phone` as a `tel:` link, the cell left out when the phone is empty.
    - Spacing: Horizon's padding above and below.
3. Heading block settings: `heading` (text); `role` display (default), page, section, group; `size` s, m (default), l (display role only); `level` h2 (default), h3, h4; `brand` (the `brand` metaobject) with `show_badge` (default on); `category` (text) with `show_category` (default on). When the badge or category shows, the heading's accessible name includes them and the visible kicker is hidden from assistive technology.
4. Rendering: the art is a `<picture>` with the phone image below 750 px, widths 750–3000, sized to the page width, `object-position` from the focal point (custom or Admin), eager only when the section is among the first two on the page. The stage fills with art; copy is set on it per position, alignment, width and backing, per device. The kicker (Brand badge and category) is Inter 15 px semibold; the heading follows the role (display sizes S `clamp(2.75rem, 4.4vw, 3.75rem)`, M `clamp(3.5rem, 5.8vw, 4.75rem)`, L `clamp(4.25rem, 7.4vw, 6rem)`, `clamp(3rem, 14vw, 4rem)` on phones, line height 0.88, −0.01em); text 17 px at 1.5 within 36ch; buttons with an 18 px arrow. The foot strip is a Coal `dl` with one cell per fact (labels Paper at 74%, 13 px; values Paper 15 px semibold; 14 by 40 px cells with Paper 24% rules); below 990 px the cells stack as rows with the value at the end. No script.
5. Schema strings in both locales, in a new group "Ad band" / « Bande publicitaire ». Where Horizon already has a key with the same meaning (background colour, text colour, padding, the nine positions), reuse it. English follows the file's US spelling ("color"). The French takes the G32 glossary and Q18's typography: typographic apostrophes, and no-break spaces before colons and inside guillemets, which the text below shows.

    | Where | English | French |
    | --- | --- | --- |
    | Section name | Ad band | Bande publicitaire |
    | Heading: art | Art | Visuel |
    | `image` | Image (desktop) | Image (ordinateur) |
    | `image_mobile` | Image (phone) | Image (téléphone) |
    | `image_mobile` help | Uses the desktop image when empty | Utilise l’image d’ordinateur si vide |
    | `custom_focal_point` | Custom focal point | Point focal personnalisé |
    | `custom_focal_point` help | Off: each image’s focal point set in Admin | Désactivé : le point focal de chaque image, défini dans l’administration |
    | `focal_x`, `focal_y` | Horizontal focal point (desktop), Vertical focal point (desktop) | Point focal horizontal (ordinateur), Point focal vertical (ordinateur) |
    | `focal_x_mobile`, `focal_y_mobile` | Horizontal focal point (phone), Vertical focal point (phone) | Point focal horizontal (téléphone), Point focal vertical (téléphone) |
    | Heading: stage | Size and spacing | Format et espacement |
    | `height` | Height (desktop); Small, Medium, Large, 16:9, 21:9 | Hauteur (ordinateur); Petite, Moyenne, Grande, 16:9, 21:9 |
    | `ratio_mobile` | Format (phone); 4:5, 1:1, 3:4 | Format (téléphone); 4:5, 1:1, 3:4 |
    | `background_color` | Horizon's background colour key | Horizon's key |
    | `inset`, `inset_mobile` | Inner margin (desktop), Inner margin (phone) | Marge intérieure (ordinateur), Marge intérieure (téléphone) |
    | Heading: copy | Text | Texte |
    | `position`, `position_mobile` | Text position (desktop), Text position (phone); Horizon's nine position keys | Position du texte (ordinateur), Position du texte (téléphone); Horizon's keys |
    | `text_alignment` | Text alignment; Auto (follows the position), Start, Center, End | Alignement du texte; Auto (selon la position), Début, Centre, Fin |
    | `text_width` | Text width | Largeur du texte |
    | `text_color` | Horizon's text colour key | Horizon's key |
    | Heading: backing | Text backing | Fond du texte |
    | `backing_color`, `backing_color_mobile` | Backing color (desktop), Backing color (phone) | Fond du texte (ordinateur), Fond du texte (téléphone) |
    | `backing_color` help | Empty: no backing | Vide : aucun fond |
    | `backing_padding`, `backing_padding_mobile` | Backing padding (desktop), Backing padding (phone) | Marge du fond (ordinateur), Marge du fond (téléphone) |
    | `show_frame` | Frame | Cadre |
    | `show_frame` help | The plate’s frame and its top line | Le cadre de la plaque et sa ligne du haut |
    | Heading: foot strip | Information strip | Bande d’information |
    | `show_foot` | Show the information strip | Afficher la bande d’information |
    | `fact_1_label`, `fact_1_text` | Fact 1 label, Fact 1 text | Fait 1 : étiquette, Fait 1 : texte |
    | `fact_2_label`, `fact_2_text` | Fact 2 label, Fact 2 text | Fait 2 : étiquette, Fait 2 : texte |
    | `advice_label` | Advice label | Étiquette Conseils |
    | `advice_label` help | Empty shows “Advice”. The store’s phone number follows it. | Vide : affiche « Conseils ». Le numéro de téléphone de la boutique suit. |
    | Ad block name (R7) | Ad | Publicité |
    | Heading block name | Ad heading | Titre publicitaire |
    | `heading` | Heading | Titre |
    | `role` | Role; Display, Page title, Section, Group | Rôle; Vedette, Titre de page, Section, Groupe |
    | `size` | Size; Small, Medium, Large | Taille; Petite, Moyenne, Grande |
    | `size` help | Display role only | Rôle Vedette seulement |
    | `level` | Heading level; H2, H3, H4 | Niveau de titre; H2, H3, H4 |
    | `brand`, `show_badge` | Brand, Show the brand badge | Marque, Afficher l’insigne de marque |
    | `category`, `show_category` | Category, Show the category | Catégorie, Afficher la catégorie |
    | Storefront string | Advice | Conseils |
6. The test instance (store data item 7: STIHL badge, "Souffleuse à neige" / "Snow blower", "SFA 120" in display L, one sentence, "Voir la SFA 120" / "See the SFA 120" linking to a search, foot strip on) exists only in the local template for rendered checks; its art is a marked stand-in from Gamma-Dev's files.
7. Another section can show the same ad (D7): a private ad block with every setting above except `height` and the padding, the same IDs, and the heading, `text` and `button` blocks renders the same snippet. A host whose box has a definite height asks for fill-height mode, and from 750 px the plate then fills that box instead of taking the desktop height; every other setting applies and the phone format is unchanged. The ad band section never uses the mode, and its rendering and setting IDs are unchanged.

## Acceptance criteria
- [x] A1 (R1, R2, R3): every ad setting changes the rendering as specified at desktop and phone widths; positions and backings apply separately per device; two instances on one page and one in a section group render independently with different settings in both languages.
- [x] A2 (R4): with a backing on, text against the backing measures at least 4.5:1; the heading's accessible name includes the brand and category when shown; the foot strip renders with its facts, advice cell and phone, and leaves out an empty pair and an empty phone; the band renders with art present, colour only, and the foot strip on and off.
- [x] A3 (R5): the ad band's editor labels match R5's table and « Conseils » / "Advice" is present, in both locales; key references validate.
- [x] A4 (R6): the committed `templates/index.json` and any other pushed template contain no ad band; the test instance is absent from every commit.
- [ ] A5 (R7): the ad band renders as before; the ad block in a host that asks for fill-height mode fills the host's height from 750 px with every other setting applied, and takes the phone format below it (checked in the home hero, T66).

## Out of scope
- A real ad band on any template, and any ad band content on Primary: it waits for its product, copy and photograph (Q38).
- The home hero and doors (T37, T52).
- Shooting or editing photographs.

## Decisions
- D1: The ad band is a new section that renders a Gamma snippet and reuses Horizon's `text` and `button` blocks, because Horizon's `hero` and `media-with-content` have one alignment for every width, no phone position, no per-device backing, no frame or foot strip (G37).
- D2: The ad heading is a Gamma block listed with `text` and `button` as the section's only blocks; the section is disabled in the header group.
- D3: The ad band's per-instance values are written on its own element, and the art uses a `<picture>` with a phone source; no script.
- D4: The test ad band is never committed; Chris adds the first real one in the theme editor when its content exists (Q38).
- D5 (Q51, Chris, 2026-12-04): the ad band's small and large stage heights are as R2 gives them, one step of about 100 px and 8vw either side of medium.
- D6 (Chris, 2026-12-07): the ad heading is the private block `_gamma-ad-heading`, so only the ad band offers it; as a public theme block every section that takes theme blocks would list it.
- D7 (Chris, 2026-12-07): the ad is made shareable and able to fill its host's height for the home hero (T66), as R7 gives it.

## Open decisions
None.

## Boundaries
- Follow `AGENTS.md`: "Pre-launch allowance", "Store access", "Branches and commits", "Checks", "Theme rules" and "Tests and documentation". Reports state each store action.
- Store operations are on Gamma-Dev only, after the identity check. Locale strings and any fixtures the test instance needs on Gamma-Dev are allowed under the pre-launch allowance and reported. Primary is not touched by this plan.
- The ad band's test instance never reaches a pushed template (Q38); remove it before every commit and check the diff.
- No real contact or newsletter submissions. Chris's own `shopify theme dev` on port 9292 is never stopped.
- No Horizon file is edited for the ad band. `README.md`'s "Updating Horizon" section lists the Horizon selectors and properties used: the `spacing-style` and `contrast-override` snippets.
- Gamma-owned JavaScript: none planned; if any is added, it follows the unit-test rule.
- Impeccable: check `telemetry status` first. Detect, audit, critique, polish, harden and adapt are allowed on the ad band. Never run init, shape, extract, document, world, live, hooks, pin, the storage verbs, login, health or telemetry on.

## Checks
- `npm run check:all` passes: Theme Check without errors and only the known Horizon warnings README lists, JavaScript types, unit tests, whitespace.
- Rendered checks on Gamma-Dev with the `rendered-check` skill on port 9293 (never 9292), with the test instance (R6) on a local template only: each setting group at desktop and phone widths in French and English, two instances on one page and one in a section group, with real input where the band has controls and contrast pairs measured.
- Revamp check 6 (theme editor: adding, removing and reordering ad bands; each new setting and block saves and reloads) needs Chris and is reported as not run until he has done it.
- Performance: the `performance-check` skill against `927b82d` with the test instance on a local template and without it; the template that carries no ad band is no slower.
- Revamp check 9: Impeccable's polish, harden and detector on saved snapshots of the test instance in both languages at 390 and 1440 px; findings fixed or recorded with a reason, Gamma Red's and the Brand badges' exceptions and the plan's decisions taking precedence.
- `get_change_risk` for `dev..HEAD`; the diff holds no test instance in any template.
- Evidence under `/home/chris/shopify/gamma-scs-handoff/design-review/<date>-<short-commit>-ad-band/`; each check reported as passed, failed, blocked or not run with the commit.

## Steps
1. Confirm the dependencies are integrated and `dev` is at the expected commit; check the Gamma-Dev identity; start `shopify theme dev -e dev` on 9293.
2. Ad band: the snippet, section and heading block with their strings, then the local test instance; check each setting group at desktop and phone widths, two instances and a section-group instance. Remove the test instance. Ends with the ad band verified and the template free of it. Serves A1–A4.
3. Finishing: performance, Impeccable, the `README.md` Horizon-dependency note and the plan's row and feature updates in the same branch; hand Chris the theme editor check. Ends with `npm run check:all` passing on the final tree and all results recorded.

## Progress
- Done: step 2's code. `sections/gamma-ad-band.liquid` (disabled in the header group, taking only the ad heading, `text` and `button` blocks) renders `snippets/gamma-ad-plate.liquid`; `blocks/_gamma-ad-heading.liquid` is the ad heading, private to the ad band (D6). Each component keeps its CSS in its own `{% stylesheet %}`; `assets/gamma-branding.css` is unchanged. Strings are in a `gamma_ad_band` group in both schema locales and `gamma_ad_band.advice` in both storefront locales; R5's table is followed, with Horizon's keys reused for the background and text colours, the heading, size, padding, top and bottom, start, centre and end and the nine positions.
- Done: step 3's `README.md` note, in "Updating Horizon".
- Done: R7. `blocks/_gamma-ad.liquid` is the private ad block, rendered with `content_for 'block'` and its `fill_height` parameter; it can also take `sizes` for the art's column width and `loading`. The snippet's `fill_height` makes the plate a column filling its container from 750 px, the stage growing to fill it above the foot strip. The block's schema repeats the section's settings (Shopify can't share schema) with the same strings.
- `npm run check:all` passes on `677f493`, after the restack onto `dev` and the acceptance fixes: Theme Check without errors and 55 warnings, including two `UnusedDocParam` warnings for the snippet's `sizes` and `fill_height`. Theme Check counts only render calls from files a template reaches, and no section hosts the ad block until the home hero (T66) lists it, which clears them. 31 unit tests, whitespace.
- Done: the three acceptance fixes in Review: a display heading's long word breaks inside the copy box (`overflow-wrap: anywhere`, with `hyphens: auto` for words of 12 letters or more), the foot strip's phone number stays on one line, and the heading's accessible name is one hidden text over the visible heading, hidden from assistive technology, so it reads "STIHL SFA 120, Souffleuse à neige" with no stray space.
- Left: re-checking those fixes at 320 px; the performance check, which compares with `927b82d` as Checks give it and runs in the batch's final review; A5's fill-height half, in the home hero (T66); the roadmap row and spec at integration. Another session runs the rendered checks, review and integration for this branch.
- `npm run check:all` passed on `2e7ea90`: Theme Check without errors and the base's 53 warnings in the same files, 31 unit tests, whitespace.
- Revamp check 6 (the theme editor): Chris marked it done on 2026-12-07, as relayed by the session running final testing.
- Verify in the rendered checks: the art's `image_tag` gets `object-position: inherit` (as `snippets/image.liquid` does) so the picture's per-device focal point replaces the Admin one; the button arrow's mask; backing contrast.
- Calls, each reversible:
  - The frame setting sits in "Size and spacing", since R5 gives it no group.
  - A fact is shown only when both its label and its text are filled, so the strip never has an empty term or value.
  - Padding above and below defaults to 40 px, the ad's distance from its neighbours; Horizon's spacing scale reduces it on phones.
  - The art loads eagerly in the template's first two sections and where Shopify gives no index (the theme editor, section rendering), lazily elsewhere, with no `fetchpriority`.
  - The heading's accessible name reads brand, heading, then category ("STIHL SFA 120, Souffleuse à neige"). With no heading, the kicker stays readable by assistive technology.
  - A phone image without a desktop image shows on phones only; desktop shows the colour.
  - A primary button spans the copy on phones, as primary buttons do elsewhere.
  - Small, Medium and Large are one set of keys for the stage height and the heading size (the French feminine fits Hauteur and Taille); H2 to H4 are new keys because Horizon's read "Heading 2".

## Review
- Acceptance on `de1cfb6`, by the session running final testing (evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-de1cfb6-ad-spec-acceptance/`): A1, A2 and A4 pass except for three findings, all fixed and re-checked:
  - At 320 px a long display heading ("Débroussailleuses", display S, M and L) overflowed its copy box and backing and the plate clipped it. Fixed in "Break long ad heading words inside the copy".
  - At 320 px with a long advice label, the foot strip's phone number wrapped as "(514) 481-" / "5631". Fixed in "Keep the ad's phone number on one line".
  - The heading's accessible name read "SFA 120 , Souffleuse", with a space before the comma. Fixed in "Drop the space before the comma in the ad heading's name".
- Independent code review: no code defects.
- Checks allow only the known warnings, but this branch adds two `UnusedDocParam` warnings for `fill_height` and `sizes` in `snippets/gamma-ad-plate.liquid`, expected until the home hero ad band (T66) passes those parameters. Chris accepted them until then (2026-12-07).
- A5: its fill-height half stays unticked, to be checked in T66.
- Recheck on `4843399` (evidence `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-4843399-ad-fixes/`), a long display L heading with a category and a long advice label, French and English at 320, 390 and 1440 px: the title stays inside its copy box and the plate with no overflow (headless Chromium has no French hyphenation dictionary, so the word broke without a hyphen); the phone number is one line; the heading's name reads "Débroussailleuses, Souffleuse à neige". Rebased onto `dev` at `318883a` and integrated 2026-12-07 by `5521594`.
- Open: A5's fill-height half in T66; the performance comparison with `927b82d` and Impeccable's polish and harden passes in the batch's final review; the foot strip with no shop phone (needs a store write).

## References
- `specs/design-language.md`: "Visual design language", "Building the revamp", "Completing the revamp" (T53), store data item 7; `specs/storefront-pages.md`: G37; `decisions.md`: Q38, Q51.
- Revision G: the ad's address parameter `?gm_ad=` in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-01-39dda4d-theme-revamp-directions/mock/g.js`.
- Findings on `4e6c37f` (evidence, not instructions), in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/facts-t37-t40.md`:
  - Patterns to copy: `sections/gamma-promotion-home.liquid:67-70` (contrast override and spacing); `blocks/gamma-section-heading.liquid:19`; `snippets/gamma-brand-badge.liquid`; `blocks/gamma-policy.liquid:83-94` (metaobject setting); `sections/section.liquid:313-316` (colour with alpha); `sections/media-with-content.liquid:109-132` (padding settings).
  - Locale keys: `settings.background_color`, `content.padding`; the locale files contain `//` comments, so they don't parse as strict JSON.
