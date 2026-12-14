# Dark mode palette (T73; G42)

Status: ready
Repository: gamma-theme · Branch: `feature/dark-mode-palette` from current `dev`, after the brands page (T68) is integrated (Q73). Its design review comes first, in its own session, once the cart revamp (T39) is integrated so it sees the finished cart. The choice in the status row is the next branch, the dark mode toggle (T74).
Verified against: `dev` at `d652d8f` (2026-12-14)
Specs: `specs/design-language.md`: G42 (Dark appearance) requirements 1–3 and 5, Visual design language (the colour roles), G25 (Design language foundation)

## Goal
Customers whose device is set to dark see the whole storefront in a dark version of the Spec sheet, with the same layout, type and components and only the colours changed. This branch builds the dark palette and the rule for when it applies; the visitor's own choice comes with T74. It fails if a surface stays light, or turns unreadable, in dark; if the light storefront changes at all; or if Horizon's section and block colour settings stop working in either appearance.

## Requirements
1. **When dark applies (G42 R1, M42).** The page is dark when the root element's `data-gamma-appearance` attribute is `dark`, or when the attribute is absent and the device prefers dark; it's light when the attribute is `light`, or absent on a device that prefers light. This branch never sets the attribute (T74 does); its checks set it by hand. The page declares the appearance it shows (`color-scheme`), so native form controls and scrollbars follow; the browser's own interface colour keeps Horizon's behaviour. Printing uses the light appearance. Forced colours keep overriding both, as today.
2. **Settings.** Theme settings > Colours gets a dark appearance group: the dark appearance checkbox (on or off) and one colour setting per role that changes in dark, each defaulting to the value the design review approves, with help text naming the light role it replaces. With the checkbox off the storefront is light for everyone, whatever the device or the attribute. The branch lands with the checkbox off in `config/settings_data.json` (on in the schema's default); T74 turns it on.
3. **Roles.** Every role in Visual design language's colour table gets its dark value: Coal, Paper, Concrete, Ink, Frame, Control, the rules on tints, secondary text on Coal, the shadows, the hover and pressed fills of controls and the status row's cells, the focus ring and the selection. Gamma Red, `brand_accessible`, Signal Yellow and manufacturer colours keep their values unless the design review changes one. Each dark text and background pair and each control boundary meets revamp check 5 (4.5:1 for text, 3:1 for large text, boundaries and focus), with the Gamma Red and Brand badge exceptions recorded as measured.
4. **Gamma surfaces.** Every Gamma rule takes its colours from the role tokens, so it changes with them: `assets/gamma-branding.css`, the Gamma sections, blocks and snippets, and their `{% stylesheet %}` blocks. A literal colour in Gamma's code (a search for hex values, `rgb(`, `white` and `black` finds about 15 in `gamma-branding.css` and more in the map, search entry, status row, split hero, ad band and brand badge files) either moves to a role or stays for a stated reason (text over a photograph, a manufacturer's colour), each listed in Progress.
5. **Horizon's palette variables.** The page-level variables Horizon writes from its palette settings (page background and text, primary and secondary buttons with their computed hover values, fields, variant buttons, drawers, popovers, badges, and the opacities that depend on the background's brightness) take dark values from Gamma's tokens with `:root:root` specificity, without editing Horizon's palette snippet, unless a value can't be reached that way.
6. **Horizon's section and block colours (M42).** A colour set on a section or block (background, text, border, button or field colour) whose value equals a palette role's light value takes that role's dark value in dark, with Horizon's contrast and opacity choices made again for the dark value. A colour that equals no role (a merchant's own colour, the `#00000026` overlays) stays as set in both appearances, and so do the text, overlay and button colours of a section or block whose background is an image or video, since they sit on a photograph. Roles that share a light value (Frame and `color3`, both `#dcdde0` today) take the dark value of the first in palette order. Horizon resolves these colours to fixed values in Liquid, so this takes marked `Gamma:` edits in Horizon's colour snippets: `snippets/contrast-override.liquid`, and the other snippets that write custom colours only where a template, section group or setting uses them, each listed in README.md's "Updating Horizon".
7. **Media and marks.** Images and artwork are never filtered or recoloured. The header and password-page logos use Horizon's inverse logo (`logo_inverse`, Theme settings > Logo and favicon; `logo-gamma-inverted.svg` on Gamma-Dev) in dark, and the normal logo where none is set. The product-photo tiles, the monogram tile, map previews and the embedded map, campaign art, the hero, door and ad photographs, payment icons and Brand badges follow the design review's direction.
8. **Same geometry.** Dark changes colours only: no size, spacing, type, border width or layout differs between the appearances, so nothing moves on load or when the appearance changes, and layout shift on cold loads in dark matches light.
9. **Light unchanged.** On a device that prefers light, with the checkbox on or off, every page renders as on the branch's base.
10. **Cost.** No new render-blocking resource; the inverse logo is the only added request, its bytes reported, and the logo shows no flash of the other version. No template's Liquid render is slower than the branch's base beyond run-to-run noise; the CSS added is reported in bytes.
11. **Theme editor.** The new settings save and reload; changing a light palette colour still updates the light surfaces, and the dark ones follow their own settings; the preview follows Chris's device appearance.
12. **Shopify's own surfaces.** Checkout, customer accounts, Shopify's privacy banner, Shop Pay and the other accelerated checkout buttons, and notification emails stay as Shopify renders them.
13. **Partner logos in dark (Q77).** The Brand definition gets a file field, key `logo_dark`, named "Logo for dark backgrounds". In the partner brands band (`sections/gamma-partner-brands.liquid`) and on the brands page (`sections/gamma-brand-directory.liquid`), in the dark appearance (R1's rule, including the checkbox), an entry with `logo_dark` shows it and an entry without shows its normal `logo` on white. The light appearance is unchanged. The switch follows R1 in CSS, with no script. Logos are never filtered or recoloured (M44). The hidden logo's file isn't requested, or its bytes are reported under R10 where it must be.

## Acceptance criteria
- [ ] A1 (R1): with the browser emulating a dark device, each page in the Checks list renders dark, and light with a light device; with the attribute set by hand, `light` wins on a dark device and `dark` on a light one; print emulation shows the light appearance; a select, a checkbox and the scrollbar render dark. Shown by: `rendered-check` with emulated colour scheme and print media, captures and computed styles.
- [ ] A2 (R2): with the checkbox off in the working tree, emulated dark and the attribute set to `dark` both leave the page light; `config/settings_data.json` has the checkbox off at the end of the branch. Shown by: `rendered-check` captures and a read-back of the file.
- [ ] A3 (R3): a contrast table lists every dark text and background pair and boundary measured from computed styles on the Checks pages, all meeting R3 except the recorded exceptions; focus rings and selection are visible on every dark ground. Shown by: the measurement script's output in the evidence folder, and the spec's colour table.
- [ ] A4 (R4, R12): the literal-colour search returns only colours listed in Progress with a reason; dark captures of every page in the Checks list, in both languages at 320, 390, 750, 768, 1024, 1280, 1440 and 1920 px, show no light remnant (white boxes, Coal text or rules on a dark ground, light shadows), each compared with its light capture and any deviation recorded; Shopify's own surfaces on these pages (the accelerated checkout buttons, and the privacy banner where it loads) are recorded as Shopify renders them (R12). Shown by: the search output and the captures.
- [ ] A5 (R3, R5, R6): on the product page and the home page, a section set to Concrete and one set to Paper show their roles' dark values in dark (computed backgrounds equal the dark settings and differ from each other), with their text and borders measured against R3; primary and secondary buttons, fields and variant buttons show dark rest, hover and focus states; a test section given a colour that matches no role keeps it in dark, and a test section with a background image and white text keeps its white text (both set in the working tree only, never committed). Shown by: computed-style reads and captures.
- [ ] A6 (R7): in dark the header and password-page logos are the inverse logo; with it cleared in the working tree, the normal logo; no image has a filter or blend. Shown by: captures and computed styles.
- [ ] A7 (R8, R9): layout shift attributed to any element is the same in dark and light on cold loads of the home, a collection, a product page and the cart at 390, 768 and 1440 px in both languages; light captures at the eight widths match the base's. Shown by: the cold-load scripts and an image comparison against base captures.
- [ ] A8 (R10): with the `performance-check` skill, Liquid render medians of the home, a collection, a product page and the cart are within the base's noise, with the CSS bytes added. Shown by: the performance report.
- [ ] A9 (R11): the settings save and reload in the theme editor, and changing a light palette colour updates light surfaces only. Shown by: Chris's editor check, reported not run until he has done it.
- [ ] A11 (R13): in dark, an entry with `logo_dark` shows it and one without shows its normal logo on white, in the band and on the brands page, in French and English at 390 and 1440 px; light captures match the base's; the network log shows which logo files load in each appearance. Shown by: captures and network reads.
- [ ] A10: revamp checks 2–4 pass in dark (200% zoom, keyboard with visible focus, reduced motion, forced colours); `npm run check:all` passes; Impeccable's detector and `harden` run on dark snapshots, with findings fixed or recorded; any Horizon file edit carries a `Gamma:` comment and is listed in README.md.

## Out of scope
- The visitor's choice: the toggle, the phone menu choice, storing the choice and applying it before first paint (T74).
- Dark colour settings per section or block; a section's dark colour always follows its role.
- Dark versions of photographs, artwork or logos other than Horizon's inverse logo.
- Shopify's own surfaces (R12) and `DESIGN.md` (T46, which follows T74 and records both appearances).

## Decisions
- D1: Placement before the soft launch, after the brands page and before `DESIGN.md`, cut first if time runs short (Q73).
- D2: The look is settled in a design review in its own session before implementation (Chris, 2026-12-10); its result becomes this plan's design decision, a design-language change and a decision in the log.
- D3: The device's preference decides by default, and the one interface for the visitor's choice is the root attribute in R1, so CSS alone handles System and T74 only sets or removes the attribute (M42).
- D4: Dark values are separate colour settings, not palette entries: a theme has one palette of at most 20 colours (11 used), and its entries are offered in every colour picker, where a dark value would be picked for a light surface.
- D5: Section and block colours follow their palette role by value through marked Horizon edits (M42): Horizon resolves them to fixed values in Liquid, so no setting, token or scoped CSS can tell a Concrete surface from a Paper one, which [Building the revamp](specs/design-language.md#building-the-revamp)'s order otherwise prefers.
- D6: The branch lands with the dark appearance checkbox off on `dev`, and T74 turns it on, so no release can offer the dark appearance without the toggle.
- D7: Print stays light (paper and ink), and forced colours keep their own colours.
- D8: The dark direction is Graphite (Q76, design review of 2026-12-14, evidence `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-14-d652d8f-dark-mode-palette/`). Dark values: Paper `#1b1d20` (plates, panels, drawers and the page ground), Concrete `#121315` (a step darker than Paper: the product page's and footer's ground, the promotions band, notices), text (Coal's role) `#e9eaeb`, Ink `#a2a5ab`, Frame `#363940`, Control `#8b8f96`, and a band `#08090a` for Coal used as a surface: the status row and its panels, the ad's foot strip and the footer's closing strip, with text-coloured type on it. Product photo tiles stay white; plates' 3 px top line takes the text colour; the inverse logo; Gamma Red, `brand_accessible`, Signal Yellow and manufacturer colours unchanged.
- D9: Because Coal and Paper take one dark value as a background and another as text (the band behind the status row, text-coloured type on it), R6's mapping uses a background table and a text table: a section or block background equal to Coal takes the band, and a text colour equal to Paper takes the dark text colour (Q76).
- D10: Found in the mock-ups and required here: primary button text stays white on Gamma Red in dark; Brand badge text keeps the colour its rule picks from the manufacturer colour; the photo tile and the Paper surface get separate tokens (`--gamma-color-tile` serves both today); the cart's tax and shipping line was barely readable in the mock and is measured under A3.

- D11: Partner logos switch with the appearance (Q77, Chris, 2026-12-14): a dark logo per Brand entry where the manufacturer has one, and the normal logo on white otherwise, folded into this branch.

## Open decisions
None.

## Boundaries
- AGENTS.md applies, including its pre-launch allowance: "Store access", "Branches and commits", "Checks", "Theme rules" and "Tests and documentation". Reports state each store action.
- Rendered checks run on Gamma-Dev's development theme through the `rendered-check` skill on its own port, after the identity check. Chris's own `shopify theme dev` on port 9292 is never stopped. Test colours, a cleared inverse logo and the checkbox turned on exist only in the working tree during checks and are never committed.
- Gamma-Dev Admin writes for R13 only (Q77): the Brand definition's `logo_dark` field and test dark logos (`t73-fixture-*` files) on one or two entries. Nothing on Primary. Primary needs the inverse logo file uploaded, as on Gamma-Dev, before the release that carries T74: S10 gains that step, and the report says so, because without it Primary's header shows the normal logo on a dark ground.
- Evidence goes under `/home/chris/shopify/gamma-scs-handoff/design-review/<date>-<short-commit>-dark-mode-palette/`.

## Checks
- `npm run check:all` passes: Theme Check with no errors and only the known Horizon warnings in README.md, types, unit tests and whitespace.
- `rendered-check` in French (`/`) and English (`/en`) with dark and light emulated, at the widths in A4, on: the home page; a collection with filters; the search dialog and page; a product page with a backorder variant, a promotion notice and pickup, Quick Add and the sticky bar; the cart drawer and page, empty and with notices; the promotions index and a campaign page; the contact page and a business page; a blog article; the 404 page; the password page; the gift card page where Gamma-Dev has one; the mega menu panels, the phone menu, the status row with the hours dropdown and a highlighted test announcement, and the footer with its map.
- The contrast measurement and the literal-colour search (A3, A4), with their outputs in the evidence folder.
- `performance-check` against the branch's base (A8), and the cold-load scripts in the T49 evidence folder (A7).
- Theme editor check by Chris (A9).

## Steps
1. Design review and Chris's choice (D8–D10); Status set to ready.
2. The appearance rule, the settings and the dark role tokens, with `color-scheme`, print and the checkbox (A1–A3).
3. Gamma's surfaces through the tokens and the literal-colour sweep (A4).
4. Horizon's palette variables and the section and block colours, with the marked edits (A5).
5. The logos and media (A6).
6. The partner logos in dark, with the Brand field and test dark logos on Gamma-Dev (A11).
7. Finish: the full dark and light sweep, cold loads, performance, revamp checks, `npm run check:all`, the checkbox left off, and G42 and Visual design language updated with the dark values and verification (A4, A7–A10).

## Progress
- [x] Step 1: design review on `dev` at `d652d8f`; Chris chose Graphite on 2026-12-14 (D8–D10, Q76). Mock-ups and measurements: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-14-d652d8f-dark-mode-palette/` (`PLAN.md`, `mock/full/`).

## Review
Not reviewed.

## References
- Shopify's colour palette setting and colour system guidance: https://shopify.dev/docs/storefronts/themes/architecture/settings/input-settings (color_palette) and https://shopify.dev/docs/storefronts/themes/best-practices/design/color-system.
- Horizon's colour handling: `snippets/color-palette.liquid` (page-level variables), `snippets/contrast-override.liquid` (section and block colours), `snippets/theme-styles-variables.liquid` (drawer and popover surfaces).
- The revamp's design evidence named in Visual design language.
