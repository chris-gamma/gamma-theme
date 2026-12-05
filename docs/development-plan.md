# Gamma theme development plan

## Project overview

Gamma is a bilingual Shopify storefront for Location Gamma, combining equipment sales with clear access to rental services. The theme will provide dependable product information, practical purchasing guidance, useful store information and coordinated promotional campaigns. Merchants should be able to manage content and presentation through Shopify's normal editing tools.

Development starts from the current modified Horizon fork on `dev`. The foundation is Horizon 4.5.0 at `51b31c9d34e9805cfd82bc86965138224d28394d`, identified by `vendor/horizon-v4.5.0`. The working tree, project configuration and merchant settings on the receiving development branch must be inspected before each change. [README.md](../README.md) covers the development environment; [AGENTS.md](../AGENTS.md) defines repository conventions.

### Objectives

- Provide complete French and English shopping, discovery and store-information journeys.
- Keep product selection, pricing, inventory, pickup, cart and checkout consistent with Shopify.
- Make content and appearance manageable in the theme editor without routine source edits.
- Support accurate availability information and promotional claims across related surfaces.
- Retain Horizon's native capabilities, accessibility and performance while keeping custom changes maintainable through future updates.

All required features in this plan contribute to the finished storefront. Priorities determine development order; they do not remove lower-priority requirements. Optional extensions are identified explicitly. Integration-dependent work remains planned until its business requirement is confirmed or a decision records why it is not applicable.

## Architecture and project-wide requirements

### Horizon and Online Store 2.0

- Keep the theme buildless. Use `layout/` and JSON templates for composition, `sections/` and `blocks/` for editor components, `snippets/` for shared rendering, and `assets/` for CSS and JavaScript.
- Prefer native settings and components when they meet the requirement. Keep custom components focused on Gamma behavior and avoid unnecessary changes to upstream files.
- Report confirmed upstream Horizon issues. Fixes or workarounds for them require explicit authorization; a feature requirement does not itself authorize that additional work.
- Preserve section/block ownership, schema IDs, merchant settings, presets, editor selection and dynamic section insertion/removal. Use dynamic blocks where merchants need ordering and composition control; retain appropriate native static blocks.
- Follow current Horizon custom-element, event, rendering and CSS conventions. Check the actual receiving version before relying on a component contract.
- Preserve vendor attribution and the project license. During authorized Horizon updates, retain unmodified vendor documents as `README-horizon.md`, `LICENSE-horizon.md` and `release-notes-horizon.md`, following repository guidance.
- Keep the existing local development tools and locked dependencies. Add narrowly scoped development improvements only when implemented features demonstrate their need. This plan does not require a bundler, hooks or CI infrastructure. Theme behaviour is developed against each feature's acceptance criteria and verified by rendering; exported JavaScript functions that don't render have unit tests in `tests/`, run by Node's built-in test runner and written before the change they cover.

### Shopify authority and shared state

Shopify supplies authoritative variants, numeric amounts, availability, quantity rules, cart state, discounts, pickup locations and resource URLs. Theme enhancements display this information and support interaction; they must not independently determine checkout prices or purchase eligibility.

Product-dependent content must remain correct after native option changes, combined-product selection, Quick Add rendering and asynchronous section updates. Scope updates to the owning product and section/dialog. Reject stale responses, handle aborted or failed work, and remove listeners and timers when components disconnect. Preserve useful initial server-rendered content and meaningful native navigation without JavaScript.

At the planning baseline, `assets/product-price.js` and `assets/product-inventory.js` demonstrate the `StandardEvents.productSelect` promise contract; `assets/header-actions.js` demonstrates native cart-count announcements. These are current integration examples, not frozen APIs. Confirm their behavior during implementation and after an upstream update.

### Content and localization

- Maintain `en.default.json`, `fr.json`, `en.default.schema.json` and `fr.schema.json`. Regional locale files need a demonstrated requirement.
- Use natural Quebec French for French customer-facing content. Preserve Shopify's exact published language codes; language-family normalization is appropriate for choices such as French imagery or menu counterparts.
- Keep Shopify's localization forms and locale-aware resource URLs. Preserve supported resource, query and cart context when switching languages.
- Translate merchant content, menu labels, options, filters, metaobjects, image descriptions and linked documents as well as theme strings. Matching locale keys do not establish content completeness.
- Preserve typed metafields, references, IDs/handles and source ownership. Review definitions, publication/access and actual values before introducing schema changes. New fields require an explicit purpose, definition, population plan and consumer.
- Keep public content separate from private operational state. Credentials, supplier costs, customer information and internal inventory identifiers do not belong in storefront markup or public content objects.

### Accessibility, responsiveness and performance

Each feature must support keyboard use, visible focus, semantic structure, accessible names and appropriate announcements. Validate contrast and readable states, including long French labels. Primary Gamma Red is an approved brand exception to contrast-ratio targets except for fine print smaller than 10 CSS pixels; keep normal contrast requirements below that threshold and record shortfalls accurately. Dark Gamma Red is permitted for button hover/pressed states or fine print where needed; avoid replacing the primary brand colour elsewhere solely for contrast. Use native theme colour settings for primary buttons and retain Horizon's automatic interaction colours. Use responsive layouts, support zoom and reduced motion, and avoid conveying information through color alone.

Feature appearance requirements define the intended placement, content hierarchy and visual treatment. Use native editor controls for supported layout choices and let merchants reorder configurable blocks. Exact dimensions, spacing and breakpoints remain design choices where no value is established; validate them with real content in both languages rather than treating an illustrative size as a fixed requirement.

Check representative widths of 320, 375, 768 and 1440 pixels, 200% text/zoom scenarios and reflow where relevant. These are verification cases, not a prescribed breakpoint system. Include touch interactions and available Safari, Chromium and Firefox coverage for affected behavior.

Measure affected pages against the native theme using comparable data and conditions. Keep initial content useful, load enhancements only where needed, and bound third-party requests. Agree measurable performance budgets from representative fixtures before accepting expensive scans or integrations; do not invent a catalog-size limit or performance guarantee without evidence.

### Visual design language

The storefront uses one visual language, the "Spec sheet": a page reads like a well-set equipment specification sheet, with a label, a title, the facts, then the equipment. It was piloted on the campaign pages (G19), extended to the rest of the theme (G25–G31) and then revamped. The revamp was approved on 2026-12-01 at the revamp brief's gate 2, as revision G of Chris's mix: direction B ("Spec plate") for the foundation, status row, header, home and product page, C's mega menu, and E's cards and cart drawer, with his notes applied. The evidence is outside this repository: the brief in `gamma-scs-handoff/design-review/2026-11-30-927b82d-theme-revamp-brief/`, and the directions, mock-ups, captures and decisions in `2026-12-01-39dda4d-theme-revamp-directions/` (`PLAN.md`, "Chris's answers (gate 2)" and the notes after it; `mock/g.css` and `mock/g.js` over `b.css`, `c.css` and `e.css`; captures in `mock/g/after/`; the cohesion review in `critique-g/`). The mock-ups reach the look by rewriting pages after they render; they show the target, never the method ([building the revamp](#building-the-revamp)). Where they and this plan differ, this plan records the decision. The 2026-11-09 rendering (16, 12 and 14 px radii, uppercase labels, the Signal Yellow announcement bar, Gamma Red field boundaries, the 1.5 px image ring) is superseded. Its functional rules stay: one primary action per view, prices exactly as Shopify computes them, no text baked into images, fine print visible, notices that never depend on colour, and equal native product cards.

The shape language comes from the logo's rectangular frame: square corners, thin frames and rules instead of shadows, and a 3 px Coal line along the top edge of anything that is a plate. A plate is something the customer can buy or take up: a product, a promotion, an ad, the product's buy box and Gamma's advice. Doors, editorial panels and detail cards are navigation or reading and carry the frame without the top edge. By extension, the footer is the plate at page scale: the same top line opens it, and a Coal strip closes it.

- **Colour roles.** Contrast ratios are measured on Paper unless stated.

  | Role | Value | Use |
  | --- | --- | --- |
  | Coal | `#111111` | Text, and the contrast colour wherever the design needs weight: the status row, the footer's closing strip, plate top lines, the selected variant, the cart count, focus rings, heading rules in plates and over lists. 18.9:1, 17.3:1 on Concrete. Never navy or blue-grey. |
  | Paper | `#ffffff` | Page ground, cards, and panels set on Concrete. |
  | Concrete | `#f5f5f6` | The product page's ground, the footer's ground, the promotions band, notices, the pickup panel, the rental note's body, the phone menu's store group, the hover fill of controls. |
  | Ink | `#55575c` | Secondary text: counts, brand lines, specification labels, captions, tax and unit lines, placeholders. 7.2:1, 6.6:1 on Concrete. Replaces the gunmetal `#40505d`, which read as blue next to Coal. |
  | Frame | `#dcdde0` | 1 px frames of cards, doors, panels and drawer rows, and section-heading rules. Decorative (1.4:1): never the only boundary of a control. |
  | Control | `#6b6e74` | Boundaries of fields, quantity steppers, unselected variant buttons, filter and sort controls and framed icon buttons. 5.1:1, 4.7:1 on Concrete. |
  | Rules on tints | Coal at 16% on Concrete; Paper at 24% on Coal | Rows inside Concrete groups; cell rules in the status row and the ad's foot strip (decorative). Secondary text on Coal is Paper at 82% (12.7:1) or 74% (10.5:1). |
  | Gamma Red | `#ee2622` (`settings.color_palette.brand`) | The primary button (native colour settings, Horizon's computed hover), the sale badge, notice icons, the frame of a hovered card, the secondary button's border (Q26) and the text caret. 4.25:1; the brand exception above 10 px applies. |
  | Signal Yellow | `#f6c700` | Only for something special: a highlighted status announcement (a holiday closure, a sale), with bold Coal text at 11.8:1, and text selection, with Coal text. Never for stock, notices or badges. |
  | Manufacturer colours | Brand entries | Only inside Brand badges, under the Brand badge rule in `AGENTS.md`. |

  Text selection is Signal Yellow with Coal text, as in B (confirmed by Chris on 2026-12-01). Emerald, Gamma Navy and Heather Grey aren't used.
- **Type roles.** Oswald 500 for titles and figures, Inter for everything that is read; body text is 16 px. A role sets a size, never a heading's semantic level. Labels are sentence case and appear only when they carry information the heading doesn't (a count, a date, a category or brand, a model code); a label that repeats or decorates its heading is dropped, and nothing is set in uppercase. Headings take `text-wrap: balance` and paragraphs `pretty`; prices, counts, specification values, hours and the phone number use tabular figures.

  | Role | Face | Sizes and placements |
  | --- | --- | --- |
  | Display | Oswald 500, line height 1 | Home hero `clamp(2.75rem, 5vw, 4.5rem)` (44–72 px) within 15ch, 40 px on phones; the ad's model code in three steps, S `clamp(2.75rem, 4.4vw, 3.75rem)`, M `clamp(3.5rem, 5.8vw, 4.75rem)`, L `clamp(4.25rem, 7.4vw, 6rem)`, and `clamp(3rem, 14vw, 4rem)` on phones, at line height 0.88 and −0.01em; campaign titles keep 56/36 px |
  | Page title | Oswald 500, 1.05 | Collection, search and business pages `clamp(2.25rem, 3.8vw, 2.75rem)` (36–44 px); the product title `clamp(2rem, 3vw, 2.5rem)` (32–40 px) in the buy box |
  | Section title | Oswald 500, 1.05 | `clamp(1.75rem, 3.2vw, 2.5rem)` (28–40 px): section headings; the product description's title at 28 px |
  | Group | Oswald 500, 1.15 | 22 px: mega-menu column headings and the rental note's title (20 px below 1280 px), the footer's menu headings and hours caption, phone-menu top-level items, promotion card titles; 26 px door titles (22 on phones); 24 px Gamma's advice; 20 px information rows and the phone menu's submenu title; 18 px the key specifications' caption; 30 px the cart drawer's title |
  | Figure | Oswald 500, tabular | Product price 40 px; card price 24 px (22 on phones); cart line price 22 px; cart total 30 px; key-specification values 18 px |
  | Body | Inter 400 | 16 px at 1.5 (1.6 for the footer's address block); reading text (the product description, business-page prose) 17 px at 1.65 within 64ch; lede 18 px at 1.6 within 66ch (the mock's measures, chosen by Chris on 2026-12-01 over Q24's 49ch and 44ch); ad text 17 px at 1.5 within 36ch |
  | Small | Inter 400 | Card titles 17 px at 1.4 (16 on phones); status lines, door lines, menu-note text, cart variants and secondary lines 15 px (14 on phones); the status row 14 px (13 on phones); the footer's closing strip 13 px; table rows (hours) 16 px at 1.3 |
  | Label | Inter 600–700, Ink | Specification labels 13 px bold; counts 15 px regular beside section titles and 17 px beside page titles; the product's brand line 14 px bold; the ad's category line 15 px semibold; the ad foot strip's labels 13 px regular |
  | Fine print | Inter 400, Ink | 14 px, visible under its heading, never collapsed or set larger than what it qualifies |
  | Controls | Inter 700 | Buttons 16 px; Quick Add's label 16 px; the cart drawer's checkout 19 px |

  The theme loads Inter at 400 and 700 and Oswald at 500 only (`config/settings_data.json:15-18`), so a 600 weight here or in a feature (the status row's links, the ad's kicker and foot-strip values) renders with Inter's 700 face, as it did in revision G's mock-ups, which ran on the theme's fonts. No 600 face is added.
- **Shape and surfaces.** One radius, 2 px, on every framed surface and control: cards, panels, notices, buttons, fields, badges, popovers and the controls in drawers. Images inside a frame, drawers and dialogs are square. A plate is Paper with a 1 px Frame border, a 3 px Coal top edge and the 2 px radius. Structure comes from frames and rules; only drawers, dialogs and popovers cast shadows (`0 10px 28px rgb(17 17 17 / 14%)`; the mega menu's underlay `0 14px 24px -12px rgb(17 17 17 / 22%)`; the cart's pinned summary `0 -12px 24px -16px rgb(17 17 17 / 28%)`). Section headings sit over a 1 px Frame rule with 12 px beneath the text. Group headings that head a list (mega-menu groups and the rental note, the footer's menus, the hours caption) sit on a 1 px Coal rule spanning their column, with 10 px between the text and the rule and 6 px below it, so neighbouring rules line up; a childless category standing as its own group takes a 1 px rule of Coal at 16%. Thick rules belong to plates only. Grounds are Paper, with Concrete for the promotions band and the product page, where cards are Paper. The page margin is Horizon's (`--page-margin`, 16 px on phones and 40 px at 1440 px in the mock), and everything aligns to it: the status row's ends, the header, section headings and grids. Every kind of card sits 20 px apart from 750 px and 12 px apart on phones, starting at the page margin, which leaves cards 138 px wide, and images about 122 px, at 320 px. Cards have 12 px padding (8 px on phones); the buy box 28 px and detail cards 24 by 28 px (20 by 16 px on phones). Home bands step 56 px (40 px on phones); the doors and the ad sit 40 px from their neighbours (24 px on phones).
- **Cards.** The product card is E's structure in B's shape: a Paper plate with 12 px padding (8 px on phones, as E's cards have); a 1:1 image tile with the photograph contained on white, never cropped (a product without an image shows a Concrete tile of the same ratio with its title in Oswald 22 px, 18 on phones, in Ink); the title; the price; a status line of icon and words (G08, F3), kept as an empty line on in-stock cards so prices align across a row; an optional specification line (F4); and Horizon's own Quick Add in the image tile's corner, which shows with the card's hover or focus (always on phones, with mobile Quick Add on) and opens to « Ajouter » or « Choisir » on hover or focus, restyled as a 44 px Paper button with a 1.5 px Coal border, the 2 px radius and a Concrete hover, without Horizon's round shape, blur and scale. On a device that hovers with a fine pointer, hovering turns the whole frame, top edge included, Gamma Red over 150 ms, and Horizon's subtle zoom scales the image to 1.015 inside its tile (G04); keyboard focus draws a 2 px Coal outline 2 px outside the card, except while Quick Add, which draws its own ring, has focus. Cards in a row share one height. Promotion cards are the same plate with the campaign art whole in a 3:2 tile inside the padding (14 px at the foot), the Brand badge over the art, the title in the group role, a 15 px Ink summary of at most three lines and a footer over a Frame rule; a promotion without art shows a Concrete tile with the store's monogram (the favicon setting) at 8% Coal. Doors and editorial panels use the 1 px frame without the top edge; their frame turns Control on hover.
- **Badges.** One family at 2 px with Horizon's badge padding and 13 px bold text. Product badges report status (the sale badge in Gamma Red); availability leaves the card image for the status line. Brand badges follow the rule in `AGENTS.md` and appear on campaign artwork, callouts, promotion cards and an ad's kicker only.
- **Notices.** One shell: a Concrete panel at 2 px with a Gamma Red icon, a bold lead-in and the message, plus the inline line variant for cart lines; no coloured edges, and meaning never depends on colour. Pickup is the shell's framed variant (a 1 px Frame, 14 by 16 px padding), because it sits right below the backorder notice and must read as a separate fact. A card's status line is information, not a notice, so its icon is Coal.
- **Actions and controls.** At most one red primary button per view (the footer's newsletter button is the footer's own, the one exception that can share a screen with another), through the native button colour settings, 44 px or taller (the cart's checkout is 56 px); full width on phones. Heights follow the job, not the placement: every control in a buying flow (the buy box's variant buttons, stepper, Add to cart and dynamic checkout button, filter and sort, pagination, the cart's stepper) is 52 px; Quick Add, an icon button over the card image that opens to its label, is 44 px; fields, icon buttons and other chrome are 44 px (the footer's newsletter field, with its joined button, is 48 px), except links in the mega menu and the footer's menus, which are 36 px rows because those lists are used with a pointer (the phone menu and the footer's phone accordions keep 44 and 48 px); the one 56 px case per surface is the hero's search field or the cart's checkout. Secondary buttons, a page-level action beside the primary one, stay Paper with a 1 px Gamma Red border and Coal text, with Horizon's computed hover (Q26). Controls that belong to a card, a form or a list (Quick Add, quantity steppers, variant buttons, filters and sort, framed icon buttons) are Paper with a 1 px Control border, or 1.5 px Coal for Quick Add, which sits on the card's image, and take a Concrete fill with a Coal border on hover; a selected variant is Coal with Paper text. Icon buttons are 44 px: the header's search, account and cart show icons only, with accessible names (an approved choice); close and back buttons are framed 44 px squares with 20 px Coal crosses and arrows. Fields are Paper with a 1 px Control border and 2 px radius, 44 px tall, Coal on hover and a 1 px inset Coal ring on focus; the home hero's search field is 56 px with a 2 px Coal border. A button paired with a field sits inside it (Q26). An invalid field is identified by its message, icon and `aria-invalid`, never by colour. Links in running text are underlined, 1 px at a 0.22em offset; onward links are bold with an 18 px arrow. The focus ring is a 2 px Coal outline at a 3 px offset, and a 2 px Paper outline inset by 4 px on Coal surfaces.
- **Status row.** Every page opens on the store status row (G33): Coal, one line 40 px tall (44 px on phones), Inter 14 px Paper text in content-sized cells with rules between them and its ends on the page margin. A highlighted announcement is the one Signal Yellow cell.
- **Header, menus and footer.** The header is one row of logo, menu, search field and icons, 77 px tall; when the menu can't share the row with a 200 px field it wraps onto two balanced, centred lines and the header grows to 100 px, never hiding items under "Plus" (G30). Mega-menu panels share whole groups over at most three columns, with « Louer chez Gamma » kept apart in Concrete. The footer is Concrete with Coal text between the 3 px Coal top line and a Coal closing strip, with headings in the group role on 1 px Coal rules and no logo.
- **Fine print.** Unchanged: terms stay visible as Ink 14 px text under their heading.
- **Motion.** Feedback takes 100–200 ms and panels at most 300 ms; only transform, opacity and colour change. The menu underline grows with `scaleX` over 160 ms on `cubic-bezier(0.2, 0.7, 0.2, 1)`; onward arrows move 4 px over 160 ms; card frames fade over 150 ms; controls keep Horizon's 125 ms fades; focus rings appear at once. Reduced motion removes movement (the underline appears at once, nothing nudges or zooms) and keeps the colour fades. No entrance animation, no auto-advancing content, no scroll effects; anything costly sits behind Horizon's `isLowPowerDevice` gate.
- **Phones.** Below 750 px the status row is 44 px and its store links move to the foot of the phone menu; any touch device, tablets included, gets the phone menu at every width (Horizon); cards sit two per row 12 px apart; primary buttons span the width; doors stack as rows with a 120 px image; an ad takes a 4:5 stage with its own copy position and backing.
- **Imagery.** Product images are shown whole: contained in 1:1 tiles on cards and in Paper tiles in the gallery. Campaign art is shown whole at 3:2. Photography (the hero, doors, ad art) fills its frame with `object-fit: cover` around the focal point set on the image in Admin. Images are language-neutral, carry no text and are never AI-generated (`PRODUCT.md` and the revamp brief). A missing photograph shows its component's empty state (a Concrete tile with the Gamma monogram at 8% Coal and no words); placeholders with words exist only as Gamma-Dev test content. The approved shot list is in the gate 2 record.
- **Not generic.** No eyebrow over every heading, no pill badges, no shadows on cards, no gradient text, glass or blur, no fade-in on sections, and no uniform card grid standing in for content. Gamma's look comes from the plate and its top line, the Coal status row, Oswald figures, real equipment and the store's own photography.

Shared values live in `assets/gamma-branding.css` as `--gamma-*` tokens, with the type-role, section-heading, card-grid, media-tile, notice and badge classes; `snippets/gamma-tokens.liquid` writes the tokens that come from theme settings on `:root`, and both load on every page through `snippets/stylesheets.liquid`. `snippets/theme-styles-variables.liquid` renders after them, so a Gamma override of a Horizon custom property needs `:root:root` specificity, and no Gamma rule may sit in a cascade layer (Horizon's CSS is unlayered). Colour tokens are declared again on Horizon's `color-custom-*` surfaces and on elements with the `gamma-tokens` class. Shopify loads `{% stylesheet %}` CSS only for files in a page's render tree, and `gamma-branding.css` loads before Horizon's compiled stylesheet, so a component rule that overrides a shared one needs the higher specificity. A change to a shared component (product card, header, footer, cart, notice or badge) has its own rendered before-and-after review in French and English before integration. `DESIGN.md` is written from the built system at the end of the revamp; until then this section is the source, and it wins over `DESIGN.md` and `PRODUCT.md` where they differ.

### External services and operating boundaries

Use supported Shopify app integrations and native services where appropriate. External failures must leave unaffected shopping functions usable. Validate external destinations, avoid unnecessary data transmission and respect the approved privacy behavior.

Store operations, pushes, integration into `dev` and releases follow `AGENTS.md`: "Store access" and "Branches and commits", with its pre-launch allowance until the soft launch. Before any store operation, verify the store identity, theme ID and actual role; names such as `dev` are not identity or safety evidence.

The SCS campaign administration app (G22) is, with the WordPress rental catalogue, one of Gamma's two self-operated services. It runs on the existing VPS that hosts the WordPress rental catalogue, isolated from WordPress, and must never be a runtime dependency of the storefront, cart or checkout: published campaigns, notices, prices and discounts are Shopify data. Its deployment and server configuration on the VPS need Chris's approval, which the pre-launch allowance doesn't cover; its store installation and scopes are store operations like any other.

## Implementation approach

This plan holds the features with their requirements and acceptance criteria, the branch order and status, the open questions and the decisions. How a branch is planned, committed and integrated is in `AGENTS.md`, "Branches and commits".

### From row to branch

Each row under [Branch sequence](#branch-sequence) gets a plan at `docs/plans/<branch name without its type prefix>.md`, such as [header-search-overlap.md](plans/header-search-overlap.md) for `fix/header-search-overlap`. The plan takes its requirements and acceptance criteria from the features its row serves, and settles the open questions the row depends on before it's ready. After integration the row records the merge, the feature gets a short verification note in the shape below, and the plan file stays in `docs/plans/`.

Each feature reads as its current specification, in this order: its heading; one status line (priority, status, dependencies and its rows); a purpose of two or three sentences; `#### Requirements`, one numbered list of settled rules for behaviour, appearance, data and edge cases, each citing the question or decision it came from, with short bold lead-ins where a feature has distinct increments; `#### Acceptance criteria`; `#### Verification`, one short paragraph per integrated branch (the branch or merge, the revision checked, what passed in summary, what's still open and any accepted limitation); and a closing "Prototype:" line. Implementation records and test logs don't belong here: the code, Git and the design-review evidence folders keep them. `ee691c5` is the last revision with every feature's full text, including the records and logs this shape left out.

### Prototype reference

Each feature's "Prototype:" line describes historical implementations in `/home/chris/shopify/gamma-shopify-theme-old`. Paths in those lines are relative to that repository unless another source is named. The principal source is `sales-campaign-system` at `6bf3a3815ff6a7a5bbd2e5b3d2a93a9c0abe11f6`; where stated, `origin/dev` at `fee1b1401f9854351639ff58a7f51fdbc14462a6` supplies additional behavior. They are a reference, not an authority: a sound approach can be reused where it still suits, a different one isn't an improvement in itself, and incidental defects and obsolete upstream components aren't carried over.

### Verification and implementation references

Useful starting points are Shopify's [theme architecture](https://shopify.dev/docs/storefronts/themes/architecture), [JSON templates](https://shopify.dev/docs/storefronts/themes/architecture/templates/json-templates), [theme blocks](https://shopify.dev/docs/storefronts/themes/architecture/blocks/theme-blocks), [Section Rendering API](https://shopify.dev/docs/api/ajax/section-rendering), [localization](https://shopify.dev/docs/storefronts/themes/markets/multiple-currencies-languages) and [performance guidance](https://shopify.dev/docs/storefronts/themes/best-practices/performance). Consult the relevant detailed documentation when the feature is developed.

## Roadmap and feature index

Priorities are P0 for shared prerequisites, P1 for purchasing/browsing/discovery, P2 for complete business-information and promotional workflows and P3 for the visual design language across the storefront (G25–G31 and the revamp's G33–G38), all of which are integrated before the soft launch (Q17; the revamp's schedule is under [Branch sequence](#branch-sequence)). G24 is a required final gate. G01's foundation is established; its compatibility requirements continue throughout development. An **Implemented** status records local code; feature acceptance remains pending until its criteria are verified.

| Phase | ID | Feature | Priority | Dependencies | Status |
| --- | --- | --- | --- | --- | --- |
| 1. Foundation and data | G01 | Horizon foundation and development compatibility | P0 | Current `dev` | Established |
| 1. Foundation and data | G02 | Content, data and merchant configuration | P0 | G01 | Planned |
| 2. Shared storefront presentation | G03 | French and English navigation | P1 | G01; G02 for content | Implemented |
| 2. Shared storefront presentation | G04 | Gamma branding | P1 | G02, G03 | Implemented |
| 2. Shared storefront presentation | G05 | Native privacy presentation | P1 | G03, G04 | Implemented |
| 2. Shared storefront presentation | G06 | Bilingual CAD presentation | P1 | G02, G03 | Implemented |
| 2. Shared storefront presentation | G32 | Quebec French storefront and checkout wording | P1 | G03; the approved French terms of G08, G11 and G13–G19; Q18 | Implemented |
| 3. Products and purchasing | G07 | Product information and scoped updates | P1 | G02, G03 | Implemented |
| 3. Products and purchasing | G08 | Availability and fulfillment information | P1 | G02, G03, G07 | Implemented |
| 3. Products and purchasing | G09 | Battery systems and recommendations | P1 | G02, G03, G07 | Implemented |
| 3. Products and purchasing | G10 | Localized media and product video | P1 | G03; G02 for content | Implemented |
| 3. Products and purchasing | G11 | Cart experience | P1 | G04, G06, G08 | Implemented |
| 3. Products and purchasing | G12 | Collection layouts and filters | P1 | G03, G04, G06, G08, G09, G10 | Implemented |
| 4. Search and rental discovery | G13 | Home search entry | P1 | G03, G06 | Implemented |
| 4. Search and rental discovery | G14 | Rental search integration | P1 | G02, G05, G13 | Implemented |
| 5. Business content and location | G15 | Home, footer and information pages | P2 | G02, G03, G04, G07, G09, G10, G13 | Implemented |
| 5. Business content and location | G16 | Regular and holiday hours | P2 | G02, G03, G15 | Implemented |
| 5. Business content and location | G17 | Maps, directions and activation | P2 | G02, G05, G15 | Implemented |
| 6. Promotions and integrations | G18 | Campaign data model, lifecycle and theme contract | P2 | G02, G03, G06, G10, G12, G14 | Implemented |
| 6. Promotions and integrations | G19 | Campaign pages and index | P2 | G10, G12, G14, G18 | Implemented |
| 6. Promotions and integrations | G20 | Product and cart promotional notices | P2 | G07, G08, G09, G11, G18, G19 (including visual refinement stages 1 and 4) | Implemented |
| 6. Promotions and integrations | G21 | Financial promotions and dealer-gift operations | P2 | G11, G18, G20, G22 | Planned |
| 6. Promotions and integrations | G22 | Campaign administration app | P2 | G02, G18; the app's server checks (S3) | In progress in the app repository (A1) |
| 6. Promotions and integrations | G23 | UTM and referral integration | P2 | G02, G05, G11 | Not applicable (Q10) |
| 7. Storefront design language | G25 | Design language foundation | P3 | G04, G08, G19 | Implemented; revamp foundation integrated (T34) |
| 7. Storefront design language | G26 | Collections, search and the collection list | P3 | G12, G14, G25 | Implemented; revamp planned (T36) |
| 7. Storefront design language | G27 | Product page | P3 | G07, G08, G09, G10, G20, G25 | Implemented; revamp planned (T38) |
| 7. Storefront design language | G28 | Cart | P3 | G11, G20, G25 | Implemented; revamp planned (T39) |
| 7. Storefront design language | G29 | Home page | P3 | G13, G15, G19, G25, G36, G37 | Implemented; revamp planned (T37) |
| 7. Storefront design language | G30 | Header, mega menu and footer | P3 | G03, G04, G05, G13, G15, G16, G17, G25, G33–G35, G38 | Implemented; header revamp integrated (T35), its fixes T43, T44 and T47–T49; footer revamp planned (T40) |
| 7. Storefront design language | G31 | Business-information pages | P3 | G15, G16, G17, G25, G38 | Implemented; revamp planned (T54) |
| 7. Storefront design language | G33 | Store status row | P3 | G03, G16, G25 | Planned (T35) |
| 7. Storefront design language | G34 | Store-links menu | P3 | G03 | Planned (T35) |
| 7. Storefront design language | G35 | Phone menu | P3 | G03, G25, G34 | Planned (T35) |
| 7. Storefront design language | G36 | Home doors | P3 | G15, G25 | Planned (T52) |
| 7. Storefront design language | G37 | Ad band | P3 | G19, G25 | Planned (T53) |
| 7. Storefront design language | G38 | Hours table | P3 | G16, G25 | Planned (T40) |
| 8. Integrated acceptance | G24 | Complete storefront verification | Required gate | All required features | Planned |

Phases group related work; they need not be rigidly sequential. Once language and data contracts are settled, branding and money presentation can proceed independently. Product details, media and home search can also proceed independently when their dependencies are ready. Hours and map development can run alongside campaigns after shared content/privacy requirements are established. Coordinate changes to shared product templates, cards, cart snippets and locale files before local integration.

Use coherent feature branches following the repository workflow, typically one feature or independently useful increment at a time. Implementation research, local work, merchant setup and rendered acceptance can progress separately. A blocked external prerequisite should not stop unrelated development.

The Sales Campaign System (G18–G22) is one system developed in two repositories: theme features G18–G20 in this repository and the G22 campaign administration app in `gamma-campaign-manager`, with G21's operating procedures spanning both and Shopify Admin. The app's planning lives in that repository: its `docs/plan.md` and the specifications beside it hold the app's scope, decisions, branches (A1–A9), store and server tasks, proofs, open questions and risks, and the authoritative definition specification (`docs/data-contract.md`, machine-readable in `app/contract/g18.ts`). It is checked out beside this repository (`/home/chris/shopify/gamma-campaign-manager`) and has no remote yet, so this plan names its files instead of linking them. G18's data contract came first and the SCS proofs ran in S1 (2026-11-10); the app's server checks and operations proofs (S3, S4) are scheduled in its plan. Theme and app work proceed together toward the February 2027 soft launch. If the app cannot be ready, the theme and data contract launch unchanged and staff operate campaigns in Shopify Admin as an emergency contingency, not the plan; the app repository's `docs/operations.md` holds those emergency manual procedures. The storefront side of the selected architecture is described in [the SCS proposal](scs-redesign-proposal-with-app.md); the companion [no-app proposal](scs-redesign-proposal-no-app.md) is retained as a comparison and as background for those emergency procedures. The branch sequence for the remaining theme work is set out under [Branch sequence](#branch-sequence).

The visual design language was delivered first on the campaign pages (G19), then as G25 and G26–G31, one surface at a time. The revamp approved on 2026-12-01 rebuilds it foundation first: G25 changes every shared token, control, notice, badge and card at once, and then one branch per surface recomposes its own layout (T34–T42 under [Branch sequence](#branch-sequence)). G20 and G22 follow the same language. These features change presentation and add the approved store-information features; none alters eligibility, pricing, lifecycle or checkout behaviour.

### Branch sequence

The remaining work is divided into the branches below. Each is one reviewable increment, started from current `dev` in its repository and planned as [From row to branch](#from-row-to-branch) describes. Branches keep the names below, named as `AGENTS.md` sets out. Feature work added later gets a row named the same way, and integrated branches are kept; fixes, refactors, maintenance and documentation outside these rows need no row. Store and server work that changes no repository (fixtures, proofs, server checks, migrations and installation) is listed first as store and server tasks. Within each track, numbers give the order; the theme and app tracks run in parallel and meet at the Primary cutover and G24. A branch can be implemented once its dependencies are integrated, and its rendered acceptance follows when the matching store task has run. The design-language branches followed Q17's recommended launch placement until all of them were integrated before the soft launch (Q17, resolved 2026-11-27).

**Store and server tasks (no branch).**

| ID | Task | Scope | Needed before |
| --- | --- | --- | --- |
| S1 | SCS proofs | G18 Gamma-Dev proofs and the `promotions-g18` route migration; P-B, P-D, P-TR and P-PRE (SCS proposal, section 19) | T5 (P-B), A3 (P-TR), A4 (P-PRE); the claim margin (P-D) |
| S2 | Campaign fixtures | G19 Stage 0 on Gamma-Dev | Rendered checks of T1–T3 (French rental cards and artwork that contains text) and T6 |
| S3 | Server and platform checks | The app's server checklist and platform proofs, planned in the app repository's `docs/plan.md` (formerly Q11 and P-VPS here) | A2 |
| S4 | Operations proofs | P-PL, P-ORD, P-FLOW and P-RENT, planned in the app repository's `docs/plan.md` | A6, A8 and A9 in the app track |
| S5 | Pickup availability proof | Gamma-Dev fixtures and the rendered `store_availabilities` values (`available`, `pick_up_enabled`, `pick_up_time`) with the native pickup output for G08's pickup increment: tracked in-stock, continue-selling at zero and below zero, untracked, service-managed and sold-out variants, a variant stocked at only one of two pickup locations and a location with pickup turned off; whether checkout offers pickup for the backordered variant. Needs inventory and location changes on Gamma-Dev. The fixtures were created on 2026-11-10 (`s5-proof-pickup` with six variants and `s5-proof-special`, both published); only one Gamma-Dev location has pickup enabled. The rendered proof ran on 2026-11-23 (recorded under G08's pickup increment); the two-location case is not applicable while Gamma has one pickup location, and the checkout question moves to G24 (Q19) | T18 |
| S6 | Primary checkout wording check | Read-only on Primary: the published theme's `shopify.*` and `customer_accounts.*` keys in every locale file, compared with the eight French keys known from the prototype and with Shopify's default text for each; the French checkout's own term for shipping. Run on 2026-11-10 with the results under G32; Shopify's default text was read through the Admin API on 2026-11-27, from Gamma-Dev's published theme, and is recorded under G32 | T17's checkout keys; the Primary cutover |
| S7 | Release flow pilot | Gamma-Dev: a `live-pilot` branch connected to an unpublished theme, running T30's collection and release workflows by manual dispatch; the four checks under [Pilot and launch setup](#pilot-and-launch-setup) | Enabling T30's release workflow on Primary; the launch setup of `live`. Run on 2026-11-30, with the results under [Pilot and launch setup](#pilot-and-launch-setup) |
| S8 | French outside the theme | Last, after T30 and the Primary cutover, on Primary: every customer-facing Shopify text the theme can't override, brought to G32's glossary in Admin, mostly through Translate & Adapt. Notification templates (order confirmation, shipping, ready for pickup, abandoned checkout, account, gift card), shipping and delivery (rate and pickup names, pickup instructions and ready times, local delivery, and the names the DG rate service returns per language), payment method names and instructions, policies, the cookie banner, store metadata, packing slips, discount titles shown in cart and checkout, and text from apps (the campaign app, Shopify Email, Forms). Surfaces Shopify doesn't translate, or translates only in part (Shop Pay and the Shop app), are recorded with what customers see | Launch |
| S9 | Revamp store data on Gamma-Dev | The Gamma-Dev content steps under [Store data and content for the revamp](#store-data-and-content-for-the-revamp), run with the branch that needs each one (the store identity check first). Items 1–5 ran with T35 on 2026-12-02 and 2026-12-03, with the French Tools link pointed at its collection and the store phone set in Admin | Rendered checks of T34–T41 |
| S10 | Revamp store data on Primary | The same steps on Primary, run with the release that carries the revamp (additive steps before it, the main menu right after publication): menus, collections, translations, the store phone, the announcement, doors and ad content, map previews and checkout branding | The revamp release |

**Theme track (this repository).**

| # | Branch | Scope | Depends on | Launch |
| --- | --- | --- | --- | --- |
| T1–T3 | `feature/scs-refinement-foundations-artwork` | G19 Stages 1–3, as separate commits in stage order. Stage 1: scoped tokens, heading roles, lede and summaries, fine print, the notice shell and the six rendering defects. Stage 2: collection grid, label rail, shared rental card. Stage 3: badges over artwork, hero panel, index card media and feature card | S2 for French rental cards and artwork that contains text | Soft launch; integrated into `dev` on 2026-11-10 (`645dcec`) |
| T4 | `feature/scs-refinement-offers` | G19 Stage 4: label chip, facts list, store and gift notices, offer overview and navigation | T1 | Soft launch; integrated into `dev` on 2026-11-12 (`d78593f`) |
| T5 | `feature/scs-promotion-notices` | G20: product notice block, cart-line gift notices and entitlement counting, shared cart lookup (8 campaigns, 12 groups each), expiry guard | T1, T4; S1 (P-B) | Soft launch; integrated into `dev` on 2026-11-12 (`5e14349`), with the performance stage (`e368e70`) |
| T6 | `feature/scs-refinement-states` | G19 Stage 5: ended, claim, scheduled, paused, invalid and empty views; compact callout | T1; S2 | Soft launch; integrated into `dev` on 2026-11-12 (`451262d`) |
| T7 | `feature/design-foundation` | G25: shared tokens, notice shell and badge family adopted by G08, G11 and the SCS notices; campaign-page copies removed | T1–T5 | Soft launch; integrated into `dev` on 2026-11-13 (`3fa98e5`) |
| T8 | `feature/design-collections` | G26: product card image and frame, collection headers and list, search dialog and page | T7 | Soft launch; integrated into `dev` on 2026-11-21 (`e45a9d8`) |
| T9 | `feature/design-product-page` | G27: product header order, accordion and specification table, recommendations | T5, T8 | Soft launch; integrated into `dev` on 2026-11-21 (`286a4d8`) |
| T10 | `feature/design-cart` | G28: line notices, summary panel, empty cart, recommendations | T5, T8 | After soft launch; integrated into `dev` on 2026-11-22 (`6c40706`) |
| T11 | `feature/design-home` | G29: hero, featured collections, current-promotions section, editorial panels | T8 | After soft launch (Q17); integrated into `dev` on 2026-11-22 (`6ec0787`) |
| T12 | `feature/design-header-footer` | G30: announcement bar, navigation, drawer, footer groups, privacy banner alignment | T7 | After soft launch; integrated into `dev` on 2026-11-23 (`4db1798`) |
| T13 | `feature/design-business-pages` | G31: titles, reading column, contact panels, tables and the shared disclosure style | T7, T9 | After soft launch; integrated into `dev` on 2026-11-27 (`dea3530`) |
| T14 | `feature/utm-referral` | G23, or a recorded non-applicability decision | Q10 | Not needed: G23 doesn't apply (Q10, resolved 2026-11-27), so no branch is made |
| T15 | `feature/leaf-blower-chart` | The deferred G15 comparison chart | The other theme branches; its design review was pulled forward on 2026-11-27, ahead of them | Optional; integrated into `dev` on 2026-11-27 (`4cc8292`) |
| T16 | `feature/storefront-acceptance` | G24: candidate reconciliation, connected journeys and the SCS scenarios; defects return to their owning branch, and this branch records only status and verification notes | All required features; A1–A8; cutover | Final gate (scope per Q17) |
| T17 | `feature/quebec-french-wording` | G32: the approved glossary applied to Horizon's strings in `locales/fr.json`, French typographic spacing, the versioned French checkout overrides and the Horizon-update review step. The spacing and the OQLF terms came first with `fix/french-oqlf-wording` (2026-11-22); this branch carries the rest | Q18; S6 for the checkout keys. Shares `locales/fr.json` with T4–T6 and T18, key by key | Soft launch; integrated into `dev` on 2026-11-23 (`7466d43`) |
| T18 | `feature/availability-pickup` | G08's pickup increment: status-aware pickup summary and dialog rows for backordered and special-order variants | S5 and Q19 (both settled 2026-11-23); T17 for the French pickup term. Uses G08's resolver and icons as they stand, or T7's shared pieces if T7 is integrated first | Soft launch; integrated into `dev` on 2026-11-23 (`6f2f7da`) |
| T19 | `feature/branding-carryover` | G04's carry-over increment, one commit per item: Signal Yellow announcement bar, transparent home header, product-page price role, card hover zoom, Gamma Red input boundary, password-page logo | Q20, Q21 (both resolved 2026-11-12). Precedes T8, T9 and T12, which inherit its result; it changes settings and templates, with one scoped price rule in `assets/gamma-branding.css` (2026-11-12), and its branch is stacked on T7's | Soft launch; integrated into `dev` on 2026-11-13 (`3da95c1`) |
| T20 | `feature/brand-badge-text` | G25: Brand badge text colour by the three-times rule, with its contrast exception in `AGENTS.md` | T7, T19 (stacked) | Soft launch; integrated into `dev` on 2026-11-13 (`47f50d6`) |
| T21 | `feature/logo-seam-alignment` | G04: the `gamma_logo_offset` theme setting, set to 2.5% so the first M of GAMMA sits on the page centre and the home hero's seam | T19, T20 (stacked) | Soft launch; integrated into `dev` on 2026-11-13 (`230bfbd`) |
| T22 | `feature/campaign-card-variant` | G19: a variant-limited campaign card names its variant under the price and in its link name; links to other listed variants follow directly under the card | T19–T21 (stacked) | Soft launch; integrated into `dev` on 2026-11-13 (`dea217b`) |
| T23 | `fix/promotion-notice-height` | G20: the product notice block keeps its height while a variant change loads | T19–T22 (stacked) | Soft launch; integrated into `dev` on 2026-11-13 (`02a2c4c`) |
| T24 | `chore/agent-tooling` | Agent guidance and tooling: the project context, branch and commit rules and store access in `AGENTS.md` and a `CLAUDE.md` that loads it, the project skills for rendered checks, design review, performance, integration and Horizon updates, unit tests for Gamma's JavaScript, and a local Repowise index | None | Integrated into `dev` on 2026-11-23 (`f3336b0`) |
| T25 | `fix/quick-add-notices` | G08, G20: Quick Add loads the availability and promotion notice scripts, so their notices follow a variant change in a dialog opened outside the product page | None | Soft launch; integrated into `dev` on 2026-11-22 (`d888647`) |
| T26 | `fix/quick-add-checkout-button` | G27: the unbranded dynamic checkout button takes the secondary button colours in Quick Add on phones, where Horizon moves the product form out of the product details | None | Soft launch; integrated into `dev` on 2026-11-22 (`ebcef59`) |
| T27 | `fix/text-measure` | G25 (Q24): the text measure tokens hold about 60–68 characters of Inter per line, and panels of short rows keep their width through their own token | None | Soft launch; integrated into `dev` on 2026-11-22 (`fae51ed`) |
| T28 | `fix/availability-notice-motion` | G08, G27 (Q25): the availability notice keeps its space while a variant change loads and then eases to its new height, so the purchase controls move once and smoothly | None | Soft launch; integrated into `dev` on 2026-11-22 (`0a5ccff`) |
| T29 | `feature/design-controls` | G25, G28: Gamma Red secondary button borders, one 14 px rounding for fields and buttons, buttons inside the fields they're paired with, and fades for the control colours that changed at once (Q26) | T10 (stacked) | Soft launch; integrated into `dev` on 2026-11-22 (`152ed8a`) |
| T30 | `chore/release-ci` | [Releases and the live theme](#releases-and-the-live-theme): the checks, admin-change collection and release workflows; `AGENTS.md` and `README.md` on `live`, the review step and releases | Q28 (resolved 2026-11-27) for the release workflow; S7 before it runs on Primary | Before the soft launch; integrated into `dev` on 2026-11-28 (`dec2483`) |
| T31 | `chore/lighthouse-budgets` | Lighthouse CI on Gamma-Dev for pushes to `dev` and the release pull request, reporting until a baseline is recorded, then enforcing minimum scores | T30; a Gamma-Dev Dev Dashboard app with `write_themes` | After T30 |
| T32 | `feature/french-checkout-overrides` | G32: Shopify's default French recorded beside the eight checkout keys from `c8a6f67`, and the keys whose approved text differs from it restored as `shopify.*` overrides in `locales/fr.json`; then the glossary on the checkout's normal path, as approved | T17; Shopify's default French, read on Gamma-Dev (2026-11-27); Chris's approval of the normal-path list | Soft launch; integrated into `dev` on 2026-11-27 (`dceb263`) |
| T33 | `feature/promotion-editor-preview` | G19, G22: in the theme editor only, a paused campaign renders its page in full, as at its start when that's still ahead, under a "Paused: preview only" notice, so the campaign app can preview it (Plan B, since P-PRE failed). Only the offers that are public show, financial claims keep every existing gate, and the public view, index and product notices are unchanged. Also G20: one companion unit counts toward one offer only, so when cart groups sharing a companion collection need more of its units than the cart holds, their gift notices say "to be confirmed" instead of earned | G19, G20; the campaign app's preview and companion rules | Before the app's A4; integrated into `dev` on 2026-11-30 (`c540e6e`) |
| T34 | `feature/revamp-foundation` | G25: tokens, settings, type, colour, radius, controls, notices, badges, the section heading, the product and promotion cards with the status line, specification line and Horizon's Quick Add restyled, "Sur commande" | Current `dev` | Soft launch; integrated 2026-12-02 (`abea271`); the theme editor check is open; its fixes are T45, T50 and T51 |
| T35 | `feature/revamp-header` | G33, G34, G35 and G30's header and mega menu: the status row, the store-links menu, the header row and search field (G13's header variant), the two-line menu, the mega menu with whole groups balanced over three columns at render and the rental note, the phone menu; S9's menus and collections | T34 (stacked until T34 is integrated) | Soft launch; integrated 2026-12-03 (`0f9a408`); its fixes are T43, T44 and T47–T49 |
| T36 | `feature/revamp-collections-search` | G26: collection header, filters and sort, grid, pagination, the collection list, the search dialog and page | T34 | Soft launch; built to `2c8466b` (13 commits, not pushed); the fixes and checks under [Completing the revamp](#completing-the-revamp) remain |
| T37 | `feature/revamp-home` | G29: the split hero, promotions band, products and editorial panels | T34, T35 | Soft launch; 2027-01-04 to 2027-01-12 |
| T38 | `feature/revamp-product-page` | G27: Concrete page, buy box plate, key specifications, gallery, full-width details with Gamma's advice, recommendations, Quick Add and the sticky bar | T34 | Soft launch; 2027-01-04 to 2027-01-15 |
| T39 | `feature/revamp-cart` | G28: the drawer and the cart page | T34 | Soft launch; 2027-01-11 to 2027-01-15 |
| T40 | `feature/revamp-footer` | G30's footer (the approved spec-plate footer) and G38: the footer and the hours table | T34, T35 | Soft launch; 2027-01-13 to 2027-01-22 |
| T41 | `feature/revamp-campaigns-templates` | G19's index, campaign pages and callouts beyond the cards, the blog and article, 404, password and gift card templates | T34 | Below the cut line; 2027-01-18 to 2027-01-22 if time allows, otherwise before the grand opening |
| T42 | `feature/map-preview-ranges` | G17: one preview per layout range, cropped by CSS (the brief's map test); adopted only if Chris approves its evidence | T40 | Below the cut line; after the soft launch |
| T43 | `fix/header-search-overlap` | G30, G13: the header's search field shows only with the inline menu, so the touch layout keeps its search icon from 990 px | T35 | Soft launch; built (`2a5d105`); its help text, rendered check and integration remain, first in the order |
| T44 | `fix/mega-menu-panels` | G30: a straight pointer path from a first-line item reaches its panel in the two-line menu; a scrolling panel ends inside the window | T35 | Soft launch; before T37 |
| T45 | `fix/quick-add-collapsed-label` | G25: the collapsed Quick Add button shows only its icon | T34 | Soft launch; before T37 |
| T46 | `chore/design-system-doc` | `DESIGN.md` from the finished revamp, and the design-review skill's note on it | T54 | After T54 |
| T47 | `fix/header-menu-two-lines` | G30: the six menu items stay on two lines from 750 px in both languages, with Horizon's shift points (Q53) | T35 | Soft launch; before T37 |
| T48 | `feature/menu-rental-new-tab` | G30, G14: every menu link to the rental site opens a new tab, cued in the rental panel (Q52) | T35 | Soft launch; before T37 |
| T49 | `fix/header-font-swap` | G30, G33: nothing in the status row or header moves when the body font loads | T35 | Soft launch; before T37 |
| T50 | `fix/backorder-wording` | G25, G32: « sur commande » in the remaining backorder wording (Q44) | T34 | Soft launch; before T37 |
| T51 | `fix/product-card-presets` | G25: product list and recommendations sections added in the theme editor get the card plate and status line (Q45) | T34 | Soft launch; before T37 |
| T52 | `feature/home-doors` | G36: the three doors under the home hero | T37 | Soft launch; after T37, within its dates |
| T53 | `feature/ad-band` | G37: the ad band section, placed by Chris in the theme editor (Q51) | T34 | Soft launch; after T52, within T37's dates |
| T54 | `feature/revamp-business-pages` | G31: the contact page and the business pages | T40 | Soft launch; after T40, within its dates |
| T55 | `chore/launch-guards` | `AGENTS.md`'s pre-launch allowance removed and the guards it set aside restored: the Claude Code store guard, the Codex forbidden and prompt rules, the ask rules for pushes and store writes, the removal of the `--allow-mutations` pre-approval, and manual-only `integrate` and `horizon-update` skills (and `integrate` in `gamma-campaign-manager`) | None | At the soft launch |

**Revamp schedule, cut line and coherence.** The revamp's branches (T34–T42) are dated above so that everything above the cut line is integrated into `dev` by 2027-01-22, leaving G24 (T16) from 2027-01-25 ahead of the February soft launch. Nothing is planned between 2026-12-24 and 2027-01-03. Each branch starts from current `dev` (T35 may stack on T34 until T34 is integrated), and follows [Building the revamp](#building-the-revamp). The fixes found in the review of 2026-12-04 (T43–T45 and T47–T51) are small and undated; they land before T37 in the order that [Completing the revamp](#completing-the-revamp) sets. The home doors and the ad band (T52, T53) follow T37 within its dates, the business pages (T54) follow T40 within its dates, and T46 follows T54. With one branch at a time, the dates for T37–T40 above are a guide: each starts when the one before it is integrated, and the cut line's date is what holds.

- **Cut line.** T34–T40, T52 and T54 are the storefront's frame and main surfaces and aren't cut, nor are the fixes to them (T43–T45 and T47–T51). If time runs short, cut from the bottom: T42 first (today's fixed map previews stay); then T41 (campaign pages and the remaining templates already carry T34's tokens, controls, cards and notices, so they stay coherent); then the ad band (T53; the home page is complete without it, and the section ships when its first photograph exists); then F4's specification line (its block renders nothing without data). Inside T35, the greedy column assignment can stand in for the exhaustive search if time runs short, since both keep groups whole and in menu order.
- **Coherent at every stage.** T34 changes every shared value at once, so no page keeps the old radii, colours, cards or notices while its own layout waits; later branches only recompose their surface. The status row, header, mega menu, phone menu and store-links menu land together in T35, because moving the store links out of the main menu needs both their new homes. Integrated stages reach only the unpublished `gamma-theme/dev` themes; the published `gamma-theme/live` on both stores changes in one release that carries every integrated revamp branch, so customers never see a half-revamped storefront. S10's additive Primary steps (the store-links menu, collections, translations, the store phone) run before that release, since nothing shows them until the new theme does; the main menu's change runs right after publication, in the same window. Until launch Primary is password-protected, which covers that window too.

G02 has no branch of its own: its acceptance is recorded as each feature's data contract is verified and reconciled in G24, and a gap found there becomes a branch for the owning feature. Stages 1–3 share one branch because they share the tokens, the notice shell and the card and media rules; where T4–T6 name T1, they mean Stage 1, which was integrated on its own from `feature/scs-refinement-foundations` (`a99dc5e`) before the stages were combined. T17–T19 come from the prototype carry-over review and keep their numbers though they come before T16, which still closes the track. The French checkout wording check described under G32 is still to run on Primary.

**Current state.** Integration status is in the tables above. Both stores publish `gamma-theme/live`, which carries release 0.1.0 (`v0.1.0`, made from `dev` at `b1f024b`); the unpublished `gamma-theme/dev` on each store follows `dev`, so the integrated revamp branches reach customers only with the release that carries the revamp ([Releases and the live theme](#releases-and-the-live-theme)). S1, S2, S5, S6 and S7 have run, and S9's items 1–5 ran with T35; S3 and S4 are scheduled in the app's plan, S10 runs with the revamp release and S8 comes last. Still open: store acceptance of the Implemented features on Primary, where only the 0.1.0 preview's page renders and the publication check have run; a French checkout rendered with the overrides (G32); the theme editor check of T34's card blocks (G25); the cart drawer, keyboard and accessibility checks of the campaign corrections of 2026-11-11 (G19); the wording, legal and manufacturer reviews (Q12, Q13, Q16); and the cart's performance targets and worst-case limit (Q22).

**App track (`gamma-campaign-manager`).** The app's branches A1–A9, with their scope, dependencies, acceptance criteria and status, its store and server tasks (S3, S4 and its own) and the Primary cutover are planned in that repository's `docs/plan.md` (Delivery sequence). A1 and S3 come first, because app readiness is the SCS's highest-ranked risk. After A7, the cutover task installs the app on Primary, creates the definitions and moves the `promotions` handle (the app repository's `docs/operations.md`, Primary cutover), before T16's end-to-end checks.

## Phase 1 — Foundation and data

### G01 — Horizon foundation and development compatibility

**Priority:** P0. **Status:** Established. **Dependencies:** Current modified `dev` branch. **Rows:** none; Horizon updates run on `chore/horizon-<version>` branches.

Gamma's features stay compatible with the purchasing, editing and accessibility capabilities Horizon already supplies. Merchants can change layouts and settings without custom behaviour breaking, and Horizon updates stay practical to evaluate and integrate.

#### Requirements

1. Customers keep Horizon's native rendering, product and cart interactions, account controls, localization and disclosures as Gamma features are added; merchants keep the matching editor controls and alternative layouts. Native behaviour used outside the preferred configuration (cart drawer, Quick Add, alternate editor layouts) keeps working, and no configuration choice hides a regression in it.
2. Each custom change is bounded and identifiable against the vendor baseline. The buildless architecture, the existing `package.json` commands, the dependency pins and the project configuration are the source of truth; the local checks, lockfile, development exclusions and English/French locale selection are maintained.
3. Merchant settings, licences, upstream authorship and vendor documents survive development and Horizon updates. An update follows the `horizon-update` skill: a tagged vendor commit, `README-horizon.md`, `LICENSE-horizon.md` and `release-notes-horizon.md` identical to the release, only the four English and French locale files, and French for every new key in the Q18 terms.
4. A suspected native defect is reproduced against the receiving baseline and reported; an upstream fix or workaround needs explicit authorization. Known upstream diagnostics stay visible: the seven Horizon warnings listed in `README.md`.
5. Development improvements come in only when implemented code justifies them and repository guidance allows them.
6. Gamma changes in `assets/variant-picker.js`, `blocks/buy-buttons.liquid`, `snippets/quick-add.liquid` and `config/settings_schema.json` are checked at every update, and Horizon's Quick Add fallback section (`sections/section-rendering-quick-add.liquid`) must keep the section and block IDs that Gamma's selection recovery and availability notice match on. Gamma's product template has every part Quick Add needs, so the fallback isn't used.

#### Acceptance criteria

- [x] Horizon 4.3.0 and the existing development setup form the starting foundation.
- [ ] Each implemented feature passes applicable existing checks and full-diff review.
- [ ] No feature unnecessarily replaces native purchase, localization or editor behavior.
- [ ] Authorized upstream updates preserve Gamma requirements and vendor notices.

#### Verification

Horizon 4.4.0 (`chore/horizon-4.4.0`, merged in `5d50e45`, recorded in `7c8a706`, 2026-11-05): vendor commit `b2b74b0` tagged `vendor/horizon-v4.4.0`; vendor documents identical to the release; four locale files kept; `npm run check:all` reports the seven known warnings (rechecked after the SCS integration on 2026-11-12). Features implemented since were verified on 4.4.0; rendered regression of the update as a whole belongs to G24.

Horizon 4.5.0 (`chore/horizon-4.5.0`, merged in `60ce1fa`, 2026-11-22), the first run of the `horizon-update` skill: vendor commit `51b31c9` (Theme Store 4.5.0) tagged `vendor/horizon-v4.5.0`; one conflict, in `locales/fr.schema.json`; new French strings use the Q18 terms, with “magasin” for the premises in Horizon's new in-store strings (Chris, 2026-11-22); the seven known warnings; every Gamma change in the four files both sides edited survives. Rendered before and after on Gamma-Dev in French and English at 320–1440 px (15 pages, Quick Add, a variant-limited campaign card, swatches, a filter, the search dialog, cart notices, a variant change, store hours): no regression. From Horizon: after a variant change the pickup line keeps the server's hidden state, so a variant with no pickup location no longer shows “Pickup currently not available”. Open: the theme editor, Firefox, 200% zoom, opening the contact map and arrow keys in the search dialog; and 4.5.0's Buy buttons setting `show_physical_stores` (on by default, not set in `templates/product.json`), which lists physical stores whose stock needs no transfer as “In stock at …” without regard to G08's status (no Gamma-Dev location showed it).

Prototype: Horizon 3.4.0 with project settings, definition exporters and long development guidance (`package.json`, `.theme-check.yml`, `.shopifyignore`, `shopify.theme.toml`, `scripts/shopify/`), and partial upstream backports with uncalled helper snippets; current native implementations and project conventions replace that support structure, and its environment labels didn't reliably identify theme roles.

### G02 — Content, data and merchant configuration

**Priority:** P0. **Status:** Planned. **Dependencies:** G01. **Rows:** none; its acceptance is recorded as each feature's data contract is verified and reconciled in G24, and a gap found there becomes a branch for the owning feature.

Staff maintain reusable business and product information in Shopify's normal content tools, with clear ownership of each value, and shared advice and policies don't need a separate copy for every variant or placement. Dependent features get reliable definitions, references and translations before they present that information.

#### Requirements

1. Product and variant details, policies, battery systems, menus, media, authored pages, hours, campaigns and app settings each have an identified approved source in Shopify's content tools; a merchant updates that source without editing Liquid or keeping unrelated copies.
2. Shared advice and policies are owned at product or business level; option-specific information stays expressible where it differs, by option, language or placement.
3. Before dependent behaviour is enabled, its required fields, reference targets, publication and storefront access, translations and template assignments are recorded and checked against the store. A cached definition (such as `.shopify/metafields.json`) or a populated CSV column isn't evidence of store readiness.
4. Absent data is distinguished from empty or deliberately cleared content, and each consumer has a documented fallback, covering draft, deleted or inaccessible references, wrong types, missing translations, unavailable files and incomplete exports.
5. Exact identifiers and typed relationships are preserved. An additive definition change is reviewed before data is populated; existing ownership and types don't change incidentally. A new data structure is chosen only after checking native references, translatability and storefront access.
6. Product information interface, namespace `custom` on products and variants: five rich-text families (`included_in_the_set`, `gamma_s_advice`, `spare_parts_accessories`, `manuals_documentation`, `frequently_asked_questions`), `technical_specifications` as `list.single_line_text_field`, and typed `warranty_policy` and `return_exchange_policy` metaobject references. Product-owned relationships: `battery_system` and the optional `item_set_link` product reference.
7. Catalog identifiers and offsets (`por_key`, `inventory_offset`) are supporting data. Catalog import, PoR synchronization and quantity automation are optional projects, not theme services.
8. Public campaign, offer, hours and policy content stays manageable in Shopify's content tools. Campaign content uses G18's merchant-owned definitions, administered through the G22 app; campaign eligibility uses collections with app-maintained back-links, not a product membership projection.
9. Private identifiers, supplier costs and operational records stay out of public output.

#### Acceptance criteria

- [ ] Every dependent feature has a verified data/setup contract or a named unresolved prerequisite.
- [ ] Required definitions, references, access and bilingual content have been checked before feature acceptance.
- [ ] Any approved new fields have definitions, population instructions and demonstrated consumers.
- [ ] Empty, invalid and unavailable data produces the specified safe presentation.

#### Verification

No branch of its own. G07's schema check (2026-11-04) found all eight `custom` metafields with the required types on `PRODUCT` and `PRODUCTVARIANT` on Gamma-Dev and Primary, and compatible `warranty_policy` and `return_exchange_policy` definitions on both (required fields, public storefront access, merchant editing, publishable and translatable, references restricted to their own definition); nothing needed creating or changing. Open: content, translations, active policy entries and the other contracts.

Prototype: definitions under `docs/metaobjects/`, the eight information families in `templates/product.json` and product fallback to variant fields on `origin/dev`; `por_key`, `inventory_offset` and `item_set_link` sat in supporting data unused, and its export scripts give field and reference evidence, not current values or publication readiness.

## Phase 2 — Shared storefront presentation

### G03 — French and English navigation

**Priority:** P1. **Status:** Implemented. **Dependencies:** G01; G02 for menus, destinations and translations. **Rows:** none; built in `2eb212e` and `60be37a` before the branch table.

Customers reach the French or English destination for their language, including services and documents outside Shopify. Translate & Adapt can translate a custom menu link's text but not its destination: Shopify's [translatable resource specification](https://shopify.dev/docs/api/admin-graphql/latest/enums/TranslatableResourceType#valid-values-LINK) exposes only a link's `title`, so language-specific menus fill that gap while native links keep Shopify's localized routing.

#### Requirements

1. In the header, mobile drawer, navigation bar and footer, both the label and the destination suit the selected language wherever an approved counterpart exists.
2. Native product, collection and page links use Shopify's localized routing and translated handles and are never rewritten. One translated menu serves both languages when its links are native or genuinely shared; a language-specific menu is used when external URLs or the structure differ, since translating labels alone isn't enough.
3. Each menu placement has optional English and French menu overrides (`menu_en`, `menu_fr`) maintained in the editor. One shared selection takes the override for the storefront language's family (so `fr` and `fr-CA` behave alike) when it exists and has links, and otherwise the configured menu. The fallback keeps navigation usable but doesn't satisfy acceptance for a missing required French destination.
4. Counterpart URLs are the approved ones, never derived by replacing words, domains or path prefixes.
5. Nested links, ordering, active and current states, disclosure controls and supported language-switch context are preserved, with usable spacing for longer French labels. Editor menu selection and native account and country controls are unchanged, and language and country controls stay recognizably distinct.
6. Native links and forms work without JavaScript; any enhancement keeps focus and accessible names. Theme and editor translations are complete, with interpolation and plural forms intact.
7. Covered: missing or empty counterparts, unrelated configured menus, external links, long French labels and nested mobile navigation.
8. **Revamp.** The main menu holds six equipment items (Promotions, Outils et équipement, Pièces et accessoires, Location, Équipement d'occasion, Service) with grouped panels, and the store links move to their own menu (G34), shown in the status row and the phone menu; the menus' content is under [Store data and content for the revamp](#store-data-and-content-for-the-revamp). The language selector leaves the header for the status row (G33) and the phone menu (G35), still as Shopify's localization form. The same counterpart selection applies to the store-links menu.

#### Acceptance criteria

- [ ] Both languages expose approved menus, nesting and working destinations on desktop and mobile.
- [ ] An external link with different approved French/English URLs reaches the correct destination in each language; a translated label pointing to the wrong-language destination fails acceptance.
- [ ] Native product, collection and page links retain Shopify's localized routing and translated handles where configured.
- [ ] Missing or unsuitable counterparts fall back to the configured menu.
- [ ] Language changes preserve supported resource/query/cart context.
- [ ] Keyboard, no-JS and editor-selection checks pass without affecting native account/country controls.
- [ ] The six-item main menu and the store-links menu resolve their French and English labels and destinations in the header, mega menu, status row and phone menu.

#### Verification

`2eb212e` and `60be37a` (before the branch table): shared bilingual menu selection, merchant overrides with fallback and the shell menu configuration are in place. Open: approved destinations, live localized routing, and desktop, mobile and editor acceptance.

Prototype: `blocks/_header-menu.liquid` selected `main-menu-fr` and `blocks/menu.liquid` mapped terminal `-en`/`_en` handles to French counterparts, handling `fr-CA` differently and letting a global header override disregard another configured menu; the counterpart and fallback idea is kept, as one shared selection with explicit overrides.

### G04 — Gamma branding

**Priority:** P1. **Status:** Implemented. **Dependencies:** G02, G03. **Rows:** T19 (prototype carry-overs), T21 (logo offset); the earlier work in `5da60b7`, `173b51d` and `2f8844b`, before the branch table.

The storefront is recognizably Location Gamma across browsing, purchasing and business-information pages: approved logos, typography and colours form one identity that stays legible in normal, inverse and sticky layouts. Brand styling never gets in the way of using the store.

#### Requirements

1. Approved primary and inverse logos, favicon, Inter and Oswald and the Gamma palette are applied through Horizon's palette, font and image settings before any CSS, in consistent heading, body, accent, button and link roles; each background gets the artwork that keeps the business identifiable, and missing artwork falls back coherently. Older colour-scheme IDs aren't current interfaces. Artwork availability and usage rights come through G02.
2. Logo sizing, menu emphasis, spacing, corners and product-title wrapping form one style, settled by rendered review rather than copied pixel values or positional patches; necessary styling is scoped to its component and keeps native fluid sizing.
3. Text and controls meet the contrast targets in default, hover, focus and disabled states. Primary buttons and sale badges use primary Gamma Red through the native colour settings.
4. Merchants manage appearance through normal theme settings and presets; inverse and sticky states stay coherent. Covered: logo and tagline readability, transparent and inverse backgrounds, French accents, long labels, narrow headers and zoom.
5. **Logo offset (T21).** Theme settings > Logo and favicon has `gamma_logo_offset` (−5 to 5% of the logo's width, step 0.1, default 0; Gamma sets 2.5), which puts the first M of GAMMA on the page centre and the home hero's seam: the artwork's M sits 2.518% of its width left of centre. `snippets/gamma-tokens.liquid` writes it only when it isn't 0 and a logo image is set, as a `translate` of the header logo link, so the focus ring and hit area move with the artwork. It applies only where Horizon centres the logo (the header's centre column, the drawer layout and phones), never to a logo placed on the left; with the logo on the left from 750 px (G30), that means phones.
6. **Prototype carry-overs (T19; Q20, Q21).** Six appearance choices from the prototype theme, each a theme or template setting. The revamp supersedes a, b, c and e as stated in each item; d stays inside the card's 1:1 tile, and f stays. With the header solid and the footer without a logo, no revamp surface uses the inverse artwork.
7. **a. Announcement bar.** A `signal` palette role (`#F6C700`) in `color_palette`'s default and current values is the announcement section's `background_color` in `sections/header-group.json`; Horizon's `snippets/contrast-override.liquid` then gives the page text colour (black, 13.09:1). Gamma Red is never used on the yellow (2.65:1). The block is in the label role (Inter Bold 12 px, `case: uppercase`) with Horizon's loose letter spacing (0.03em, accepted for the role's 0.08em, with no CSS on the bar), 12 px padding and Horizon's `speed` of 5. One short line with a link and no conditions (G21); the block's link covers the line and is named by its text, inline links stay underlined, and the focus ring reaches 3:1 on the yellow. One block at a time: `assets/announcement-bar.js` has no pause control, doesn't suspend on keyboard focus and ignores reduced motion (upstream, WCAG 2.2.2), so a second block waits for a separately authorized pause. With no announcement the section is disabled, not left as an empty band. Revamp: the bar becomes the Coal status row (G33), with Signal Yellow kept for a highlighted announcement.
8. **b. Transparent home header.** `enable_transparent_header_home`, `home_inverse_logo` and Paper `text_color_transparent_home`, on the `index` template only; with the sticky header it's `not-sticky` (transparent at the top, the normal Paper header once stuck and while a menu is hovered or open). The hero's overlay is 60% `#121212` (from 40%) in `templates/index.json`. Legibility is measured against the pixels behind each element by G13's method (text 4.5:1, icons and focus ring 3:1); a shortfall is fixed in the hero's image or overlay, not header CSS. The drawer, menus and search dialog open on their own surfaces in normal colours, and other templates keep the normal header. Composition rule: while the setting is on, the home template starts with the hero or a section whose media has an overlay of at least 60% `#121212` (Paper text over a Paper section is 1.00:1); turn it off before removing or moving the hero. Revamp: the transparent header is off and the overlay goes with the split hero (G29).
9. **c. Product-page price.** The header price block in `templates/product.json` takes `type_preset: h4` (24 px), with one scoped rule in `assets/gamma-branding.css` setting it at 20 px below 750 px and the tax, unit-price and instalment lines in body type (Inter 14 px, line height 1.6), because Horizon's `snippets/typography-style.liquid` emits a block's font and size only for the `custom` preset and scales only presets of 48 px and up. Quick Add copies the block (`assets/quick-add.js`); card prices are out of scope. The current price leads, the compare-at price is secondary, G06 formatting is unchanged, and a variant change doesn't shift the purchase controls. Revamp: the figure role at 40 px (G27), replacing Q21.
10. **d. Card hover zoom.** `card_hover_effect: subtle-zoom`: Horizon's `snippets/card-hover-effect-styles.liquid` scales product and collection card image tiles by 1.5% and predictive-search result cards whole (rental results included), only under a fine pointer without reduced motion; keyboard focus keeps its ring. Variant-limited campaign cards (G19) zoom with the native card; campaign index and rental cards don't move. Artwork is never cropped and G10's hover image keeps swapping.
11. **e. Input boundary.** Full Gamma Red (the palette's `brand` role, 4.25:1 on Paper) through `palette_input_border`; the prototype's 60% tint (2.59:1) is never used. Red dividers appear only where a component has a colour setting (G07's accordion, G15's policy rows), and the 12% Coal section hairlines stay. Secondary buttons keep Horizon's native hover, pressed and focus colours, with no scoped hover rule and no `brand_accessible` (Q20). An invalid field is identified by its message, icon and `aria-invalid` where Horizon provides them, never by border colour, the focus ring stays distinct from the boundary, and the boundary stays off while any listed field (contact, newsletter, password, cart note, discount, search) signals an error by colour alone. Variant option borders are out of scope. Revamp: fields take the Control grey `#6b6e74` (5.1:1), and secondary buttons keep a Gamma Red border (Q26).
12. **f. Password-page logo.** The logo block's `pixel_height` is 120 in `templates/password.json`, fitting a 320 px viewport inside the gutters and at 200% zoom; a custom mobile width only if it didn't.

#### Acceptance criteria

- [ ] Approved artwork, fonts and palette roles render correctly in applicable header/footer states.
- [ ] No overlap, clipping or arbitrary positioning is needed at representative widths and zoom.
- [ ] Text, controls and focus states meet the agreed accessibility requirements.
- [ ] Merchant settings/presets and native font delivery continue to work.
- [ ] The announcement bar renders on `#F6C700` with text at 4.5:1 or better, in the label role's face, size, weight and case with the block's loose letter spacing (0.03em), in both languages; one announcement shows with no rotation; once the real announcement and its link are set, that link is reachable by keyboard, named by the announcement text and shows a focus ring at 3:1 or better against the yellow (measured on that link), and a screen reader confirms its name.
- [x] On the home page in both languages at the four widths, every transparent-header element meets the measured thresholds over both hero images; the header becomes the normal Paper header when stuck without moving hero content; the announcement bar, drawer, menus and search dialog are unaffected; other templates keep the normal header.
- [x] With the hero removed or reordered in the theme editor, the header stays legible and nothing is hidden beneath it, or the limitation is recorded as a composition rule for the home template.
- [x] The product-page price renders in the role approved under Q21 on the page and in Quick Add; compare-at, unit-price, volume-pricing and tax lines keep their order and G06 format; no line overflows at 320 px or at 200% zoom, and a variant change doesn't shift the purchase controls.
- [x] With a fine pointer, native product and collection cards zoom on hover on collection, search, recommendation, home and campaign surfaces, including cards that show a qualifying variant; with reduced motion or touch nothing moves; no artwork is cropped and G10's hover image still swaps.
- [x] Input boundaries measure 3:1 or better against their background in the form approved under Q20; each listed field's invalid state is identifiable without colour; secondary buttons keep Horizon's native hover, pressed and focus colours.
- [x] The password-page logo renders at 120 px on desktop and fits the viewport at 320 px and at 200% zoom in both languages.
- [ ] Every carry-over setting survives a theme-editor save and reload; the before-and-after review is recorded for each item; `npm run check:all` reports no new findings.

#### Verification

`5da60b7`, `173b51d`, `2f8844b` (before the branch table): artwork references, native font and palette settings, header and footer configuration and scoped title wrapping. Open: artwork availability, rendered accessibility and editor acceptance.

T19 (`feature/branding-carryover`, stacked on T7's branch, integrated 2026-11-13 in `3da95c1`): rendered on Gamma-Dev before (`c513b50`) and after (`a8a6ed8`), corrections rendered again, in French and English at 320–1440 px and 200% zoom on eight page types; no Liquid errors or new overflow; Theme Check shows the seven known warnings. a: one slide, no rotation, long French lines wrap; a link added in the browser took focus with a ring at 13.09:1. b: at 60% every element measures 4.88:1 or better, what a white pixel under the overlay gives, so it holds for any image (at 40% 49 failed). c: steady block height through a variant change; no fixture has a unit price or volume pricing. e: no field changes colour when invalid; the setting also reaches quantity selectors and price-filter fields. Accepted: the 0.03em letter spacing; the transparent header and 60% overlay; on phones the top edge of the logo link's focus ring falls on the announcement bar at 1.6:1 (the other edges 4.88:1 or better); Horizon pulls the hero up by the bar's height, so its top 37 px sit behind the bar, and the hero heading, 24 px or more below the header at 320 and 390 px, touches it at 200% zoom of 320 px; the zoomed card tile loses 1.9 px on three edges to Horizon's card clipping (upstream). Upstream, reported and not changed: the password page's newsletter focus outline is white on Paper, and the header's language selector has no focus indicator. Open: the real announcement and link (the bar still shows the untranslated placeholder "Welcome to our store") with its ring measured and a screen reader run; the theme editor (settings surviving save and reload, the new palette role in the colour picker); screen readers, non-Chromium browsers, touch devices and form submissions. Evidence: `gamma-scs-handoff/design-review/2026-11-12-a8a6ed8-branding-carryover/` and `2026-11-12-5f8689f-design-stack-corrections/`.

T21 (`feature/logo-seam-alignment`, integrated 2026-11-13 in `230bfbd`): on home (transparent header) and contact pages in French and English at 320–1920 px, top and stuck, the M is within 0.04 px of the seam or page centre, except at 768 px in French (−4.27 px): between 750 and about 800 px in French and 777 px in English Horizon gives the header's right column more than its share, recorded and not corrected. At 0 nothing is written; with the logo on the left nothing applies from 750 px. Open: the setting's English and French label and help text are drafts awaiting approval. Evidence: `gamma-scs-handoff/design-review/2026-11-12-6135ab6-logo-seam/`.

Prototype: `config/settings_data.json` set Gamma logos at 60 px, fonts, colours and component preferences, and `assets/custom.css`, `sections/header.liquid` and `_header-menu.liquid` added spacing, a 5.55 px centring offset, wrapping and menu emphasis; at `6bf3a38` its announcement, transparent header, price block, hover zoom, scheme borders and password logo gave the carry-overs, while colour-scheme IDs, the 60% input tint, low-contrast pairings, positional patches and the price block's ineffective font values weren't carried over. The brand guidelines' Signal Yellow for alerts and low stock is approved only for the announcement bar.

### G05 — Native privacy presentation

**Priority:** P1. **Status:** Implemented. **Dependencies:** G03, G04. **Rows:** none; built in `d74e409` before the branch table.

Customers control permitted data processing through Shopify's native privacy choices, presented in Gamma's style without losing any choice. Maps and attribution act on the permission actually recorded, so the storefront never gives conflicting signals about what a customer allowed.

#### Requirements

1. Shopify is the consent authority. Banner copy, translations, regions, colours and placement are managed in Customer privacy settings and supported translation tools; theme styling establishes neither permission nor policy approval.
2. Accept, decline, preferences and close are clearly labelled, usably prominent and distinguishable in French and English; styling never hides or buries decline or preferences. Native placement, regional behaviour, persistence, preference review and withdrawal are kept.
3. `assets/gamma-privacy.css` scopes Gamma typography, control shape, wrapping and visible focus to Shopify's `#shopify-pc__banner` and `#shopify-pc__prefs__dialog` roots; Shopify keeps colours, placement, markup and handlers. If the hooks stop matching, native presentation still works; recheck them after platform changes.
4. Reopening uses the `#shopifyReshowConsentBanner` link Shopify injects into the policy list; no custom control or JavaScript.
5. Consumers use the [Customer Privacy API](https://shopify.dev/docs/api/customer-privacy) directly: reuse an available API or load `consent-tracking-api` version `0.2` through `Shopify.loadFeatures`, then read `preferencesProcessingAllowed()`, `analyticsProcessingAllowed()`, `marketingAllowed()` and `saleOfDataAllowed()` after readiness and again on `visitorConsentCollected` (subscribing alone gives no initial state). A missing method or API or a failed load is unavailable permission, never a grant. No consumer reads or changes Shopify's consent cookies, infers permission from the banner's visibility or adds another consent store.
6. Each integration's permission mapping, persistence, withdrawal cleanup and request verification belong to it: G17's maps follow Q03; Shopify classifies attribution as marketing, and G23 verifies the selected app's permission and revocation behaviour. These don't gate G05. A customer who declines an optional integration keeps shopping normally; more analytics needs its own confirmed requirement.
7. Covered: first visit, a previously recorded choice, denied permission, withdrawal, unavailable API or hooks, long French labels and zoom; an external integration's processing is verified through its actual requests.

#### Acceptance criteria

- [ ] All native choices are visible and keyboard-operable in both languages.
- [ ] Preference reopening, persistence and withdrawal work through native navigation.
- [ ] Layout, contrast and focus remain usable on narrow screens and at zoom.
- [ ] Dependent integrations respect the approved permission and revocation behavior.

#### Verification

`d74e409` (before the branch table): the scoped typography, control shape, wrapping and focus styling is loaded. Open: live choices, persistence, reopening, withdrawal, and responsive and keyboard acceptance.

Prototype: `assets/custom.css` styled Shopify's privacy controls but hid the banner's decline button, and an earlier layout (`f80ccf12:layout/theme.liquid`) loaded Clarity after privacy permission; the branded native presentation is kept, not hidden choices or an assumed analytics requirement.

### G06 — Bilingual CAD presentation

**Priority:** P1. **Status:** Implemented. **Dependencies:** G02, G03. **Rows:** none; built on `feature/money-formatting` before the branch table.

English- and French-speaking customers read CAD prices in familiar notation without misreading decimal or thousands separators. Language changes the presentation, never the amount owed, and initial Liquid output and later updates agree.

#### Requirements

1. Covered surfaces: selected, range and compare-at prices, cards and search, unit, tier and per-item prices, cart lines, discounts and totals, and a gift card's remaining balance.
2. CAD shows two decimal places with U+00A0 spacing: English `$1,234.56`, French `1 234,56 $` when the currency code is hidden. Code visibility stays the merchant's setting; the currency comes from the authoritative price, cart or gift-card context, not an assumed CAD label or the country selector; other currencies use native formatting.
3. One shared Liquid and JavaScript display layer covers only demonstrated gaps in native output under the merchant's money format, and keeps each renderer's units and escaping. After a language change, option selection or cart update the customer sees the same authoritative amount in their notation.
4. Native price labels, measurement units, quantity and tier selection, asynchronous updates and the hierarchy between current, compare-at, discount, unit and tier prices and totals are preserved. The symbol or code stays attached to its amount; long ranges wrap without clipping or overlapping controls.
5. Filter inputs, bounds, parsing and requests stay unchanged and internally consistent; visible summaries are localized separately.
6. A gift card shows what remains to spend, including after partial use.
7. Machine values and native structured data stay numeric and invariant. The Open Graph amount keeps Horizon's inherited display format, by explicit scope decision.
8. No display helper calculates checkout discounts or totals. A suspected native metadata or facet defect is reproduced and reported under G01's authorization rule.
9. Covered: zero, one cent, whole amounts, thousands, large values, absent inputs, code visibility, partial gift-card balance, empty filter bounds and rapid section updates.

#### Acceptance criteria

- [ ] Representative CAD amounts are correct in both languages across every listed surface.
- [ ] Visible prices agree with Shopify responses after product, quantity, filter and cart updates.
- [ ] Filter boundaries remain exact, including empty bounds and clearing, with no 100-fold conversion error.
- [ ] Gift cards show the remaining balance; machine metadata and structured amounts remain valid.
- [ ] Applicable non-CAD behavior and native tier/unit-price functions remain intact.

#### Verification

`feature/money-formatting` (based on `5add767`): local renderer checks covered formatter parity, consumers, price-break JSON, native fallback routing and unchanged filter inputs, and a Chromium harness covered English and French summaries, wrapping, keyboard focus and 320/375/768/1440 px; `npm run check:all` passed with the six Horizon warnings known then. Open: store-backed product, cart, editor and gift-card acceptance, and other browsers. Accepted: the Open Graph display-format amount.

Prototype: `snippets/qc-money.liquid` used native French money output and an English string transformation for price, cart, filter, quantity, volume, buy-button and gift-card callers; the shared display concern is kept, while its string assumptions, raw gift-card balance, display text in `meta-tags.liquid` and a facet fallback mixing cents with major units aren't.

### G32 — Quebec French storefront and checkout wording

**Priority:** P1. **Status:** Implemented; the checkout overrides aren't yet seen in a French checkout. **Dependencies:** G03; the approved French terms of G08, G11 and G13–G19; Q18. **Rows:** T17, then T32 for the checkout keys; T50 for the remaining backorder wording.

Customers reading French meet the vocabulary Quebec retailers use (rabais, livraison, retrait, courriel) from the storefront through checkout. Horizon's French is written for international French, and both the prototype's 101 revised strings and its checkout overrides were lost when the theme was rebuilt on Horizon 4.x and `gamma-theme/dev` became Primary's published theme.

#### Requirements

1. One approved glossary (Q18) applies to every Horizon string in `locales/fr.json`, including the strings Horizon added or changed between 3.4.0 and 4.4.0 (30 added and 7 changed, among them the fourteen `…_with_fees…` cart lines, `actions.log_in`, `actions.log_out` and `gift_cards.issued.how_to_use_gift_card`), to Gamma's own French and to `locales/fr.schema.json`:

| Horizon's French | Gamma's Quebec French | Notes |
| --- | --- | --- |
| réduction, code de réduction | réduction, code de réduction | OQLF review (GDT « réduction »); Gamma's own text uses it too |
| Promotion (sale badge), prix promotionnel | Rabais, prix en rabais | “Promotion” stays the word for SCS campaigns; “Prix avant rabais” for the compare-at price |
| expédition, frais d’expédition | livraison, frais de livraison | The charge and the method; Gamma's approved notices keep “expédier” and “délai d’expédition” for the act of shipping |
| retrait | retrait (« Retrait possible ») | OQLF review; the GDT gives « retrait en magasin » and « ramassage en magasin » as equals. The term for G08's pickup increment |
| e-mail | courriel | |
| blog, article de blog | blogue, article de blogue | |
| se connecter, se déconnecter | se connecter, se déconnecter | OQLF review (GDT « ouverture de session ») |
| s’inscrire (account) | créer un compte | “S’inscrire” stays for the newsletter button |
| soumettre | envoyer | |
| boutique (the premises) | magasin | “Boutique” stays for the online store; also Horizon 4.5.0's in-store strings |
| informations | renseignements (store), détails (product) | |
| frais de douane | droits de douane | |
| conditions générales | modalités | |
| tarification basée sur la quantité | tarification dégressive | |
| afficher (view actions) | voir | |

2. Further OQLF terms (each checked on the Vitrine linguistique): “État du stock”, “Prix courant”, balayer (a QR code), “Zoom arrière”, “au moment du paiement” throughout, pastille for the editor's badges, Kit “Trousse” and Set “Ensemble”; “Web” keeps its capital.
3. Spacing (Q18): a no-break space before a colon, `%` and `$`, inside guillemets, between a number and its unit and as the thousands separator; no space before `?`, `!` and `;`; the single “…” character.
4. Exclusions: `blocks.sold_out`, `content.product_badge_sold_out` and `products.product.sold_out` keep “Épuisé”, since the prototype's “Rupture de stock” would collide with the backorder wording. No sentence approved under Q02 changes without Chris's approval. Where 4.4.0 changed a string the prototype had revised, 4.4.0's text is the starting point (`actions.remove` is “Retirer”, so “Tout supprimer” isn't re-applied); the prototype's code promo, ramassage and ouvrir une session, and revisions that lengthen tight labels, aren't re-applied.
5. A conflict in Gamma's own French is listed for Chris, not edited. G11's cart notices say “frais de livraison supplémentaires”. Left for the campaign wording review (Q12, Q16): “Soumettez votre réclamation”, the “Conditions de l’offre” labels and “prix promotionnels” on campaign pages.
6. Horizon's English is unchanged and has no US-only spelling in storefront text. Gamma's English is Canadian (“to” and “until” in date ranges, not “through”) and, like its French, brief. Merchant content, menus, metaobjects and notifications are translated in Admin (G02), not in the theme.
7. Edits change values only: key names, `{{ interpolation }}` names, HTML tags and attributes and plural categories stay exactly as they are.
8. Longer French labels (“Retrait possible à …”, “Se connecter”, “À partir de …”, “Tarification dégressive offerte”) fit their controls in the header, cart totals, pickup line and buttons at 320 px and 200% zoom, with no layout change.
9. `locales/fr.json` is a vendor file with Gamma edits: at each Horizon update the incoming file is compared with the previous vendor copy, the glossary applied to new and changed keys, and Gamma's text kept where Horizon's source didn't change (`AGENTS.md` and the `horizon-update` skill).
10. **Checkout overrides.** Shopify's checkout and system strings live under the reserved `shopify` and `customer_accounts` keys; a key in a theme locale file overrides the default for that theme only, and removing it restores the default. Approved French overrides are versioned as `shopify.*` keys in `locales/fr.json`, only where the approved text differs from Shopify's default (Q18, S6); English gets none unless S6 finds one on Primary. Theme Check's `MatchingTranslations` skips `shopify.` and `customer_accounts.` paths, so French-only keys raise no finding.
11. Of the eight keys from `c8a6f67`, `local_pickup.stock_details.in_stock` (“En stock”) and the three `split_delivery.delivery_updated_toast` lines equal Shopify's default and get no override. The others restore the prototype's “transféré à l’expédition” and “élément supprimé” (with plurals, typographic apostrophe) against Shopify's “déplacé vers l’expédition” and “retiré”, and `split_delivery.items_moved_to_shipping_toast` reads “transférés à l’expédition” (Chris, 2026-11-27).
12. On the checkout's normal path (contact, delivery and pickup, payment, order summary, review, policy links, field errors, thank-you and order status pages), overrides replace Shopify's “collecte”, “e-mail”, “expédition” (method and charge), “boutique” (premises) and “code promo” with retrait, courriel, livraison, magasin and réduction: 156 keys approved by Chris, the list kept outside this repository. Rare states, unused features and customer accounts keep Shopify's French. Shopify can rename a key without warning, so the set is read again against Shopify's keys before the Primary cutover and in G24.
13. Still undecided by Shopify's documentation: which surfaces besides checkout read the keys (customer accounts are a separate category, and only some edits apply to Shop Pay).
14. Text the theme can't override (notifications, shipping and pickup texts, policies and other Admin surfaces) follows the glossary through S8, the last store task before launch.
15. Covered: plurals at 0, 1, 2 and 1,000 or more; strings with links; error-only strings (discount code, quantity maximum, forms); screen-reader-only labels; gift-card and password pages; Quick Add and the cart drawer; a term in both theme and checkout; an override key Shopify renames.
16. **Revamp wording (Q40).** « Sur commande » is the French backorder wording everywhere, replacing « En rupture » on cards (`gamma_availability.backorder.badge`) and « En rupture de stock » on cart lines and as the product notice's lead-in (`gamma_availability.backorder.label`); the notice's sentence is « Cet article n'est pas en stock, mais vous pouvez le commander. » (`gamma_availability.backorder.message`), and the pickup lines are « Sur commande : pas encore prêt pour le retrait à <b>{{ location }}</b> » and « Sur commande : retrait selon la disponibilité chez le fournisseur » (`gamma_availability.pickup.backorder_html`, `pickup.backorder_row`). English stays "Backorder"; Horizon's `inventory_out_of_stock` is unchanged. The remaining nine backorder strings follow Q44 (T50). New status-row, store-link, menu, door and ad strings follow the glossary and spacing (« Appelez-nous », « Itinéraire », « Ouvert aujourd'hui 7 h à 17 h », « (nouvel onglet) »).

#### Acceptance criteria

- [x] Chris has approved the glossary and every changed string (Q18, Q16) from a list of keys with their previous and new text, kept outside this repository.
- [ ] Every Horizon string in `locales/fr.json` conforms to the glossary, including keys added or changed since 3.4.0; the three sold-out keys still read “Épuisé” and no Q02 sentence changed without approval.
- [ ] A comparison of the changed keys shows the same interpolation names, HTML and plural categories before and after; `en.default.json` changes only in Gamma's own keys and `fr.schema.json` is unchanged; `npm run check:all` reports only the known Horizon warnings.
- [ ] Rendered French pages (home, collection, product, Quick Add, cart drawer and page, search, contact, newsletter, password, gift card and the header account link) show the approved terms with no clipped or overflowing label at 320, 390, 768 and 1440 px and at 200% zoom; the English routes under `/en` are unchanged.
- [ ] Shopify's default French is recorded beside each of the eight keys from `c8a6f67`, the retained keys are in `locales/fr.json`, and a French Gamma-Dev checkout shows the approved pickup stock line and split-delivery messages.
- [ ] The approved normal-path overrides are in `locales/fr.json`, and a French Gamma-Dev checkout shows them on the contact, delivery, pickup, payment and thank-you screens.
- [ ] After publication on Primary, the French checkout shows the same approved wording (G24 and the cutover).
- [ ] S8 records each Admin surface outside the theme as following the glossary, changed, or left as Shopify's text with the reason.
- [ ] `AGENTS.md` carries the glossary step for Horizon updates.
- [ ] « Sur commande » is the only French backorder wording on cards, cart lines, the product notice and the pickup lines, and the revamp's new strings follow the glossary.

#### Verification

`fix/french-oqlf-wording` (2026-11-22): `locales/fr.json` and `locales/fr.schema.json` brought in line with the OQLF, each change checked on the Vitrine linguistique (the list with sources is kept outside this repository); Gamma-Dev's French merchant translations (collections, menus, pages, metaobjects, delivery methods) corrected to the same terms in Admin.

T17 (`feature/quebec-french-wording`, integrated 2026-11-23 in `7466d43`): 78 keys approved by Chris from a list with old and new text: 64 Horizon keys (livraison in the 33 shipping lines, Rabais, envoyer, renseignements sur le magasin, détails du produit, modalités, tarification dégressive, voir, and 14 prototype revisions that still apply, such as “À partir de {{ price }}”) and 14 of Gamma's keys shortened in English and French (the three cart notices, now 87–320 characters, keeping Q02's substance and saying the whole order ships together and separate shipping costs extra; the gift, unavailable-promotion and redemption lines; the hours fallback; “Until … inclusive” and “to … inclusive”, matching the French “inclusivement”). Six Horizon strings with a no-break space before `?`, `!` or `;` and sixteen Gamma strings with a breaking space before a colon were corrected. A script confirmed the same keys, order, interpolation names, HTML and plural categories. Open: the rendered French pages check.

T32 (`feature/french-checkout-overrides`, integrated 2026-11-27 in `dceb263`): Shopify's default French for the eight keys was read through the Admin API (`translatableResources` of type `ONLINE_STORE_THEME_LOCALE_CONTENT`, `translations(locale: "fr")`) on Gamma-Dev's published theme, matching Translate & Adapt; S6 (2026-11-10) had found no `shopify.*` or `customer_accounts.*` key on Primary's published theme. Gamma-Dev's published theme then carried all 161 overrides. Open: no French checkout has rendered them; in the 0.1.0 preview on Primary the verification page and password form stopped the headless browser and only the English checkout was reached. The Gamma-Dev and Primary checkout checks, the key re-read before cutover and S8 remain.

T50 (`fix/backorder-wording`): not yet integrated.

Prototype: `locales/fr.json` at `c8a6f67` (`origin/dev`) against Horizon 3.4.0 at `df79657` revised 101 strings and added the eight checkout keys, on the theme then published on Primary (since unpublished, S6); at this plan's base 5 survive (`blocks.email_signup.label` and `.placeholder`, `blocks.contact_form.email`, `actions.continue_shopping`, `content.pagination.nav_label`), `accessibility.open_hotspot` is gone and 95 differ. The vocabulary is kept; its sold-out wording, the breaking space before a colon in `content.price_filter_html` and “Tout supprimer” aren't.

## Phase 3 — Products and purchasing

### G07 — Product information and scoped updates

**Priority:** P1. **Status:** Implemented. **Dependencies:** G02, G03. **Rows:** none; built on `feature/product-information` before the branch table.

Customers see what a purchase includes, whether its specifications suit the job, how to use and maintain it and which policies apply, for the option they actually selected. Merchants maintain common information once on the product and supply variant differences only where a bare tool and a kit differ.

#### Requirements

1. Eight independently configurable rows from G02's typed fields: included items, technical specifications, Gamma's advice, parts and accessories, manuals and documentation, FAQ, warranty, and returns and exchanges. Included items are the contents of the selected purchase, kept distinct from optional accessories; nothing implies compatibility or included equipment the approved content doesn't establish (Q08).
2. Usable selected-variant content first, then the product's; empty or cleared variant content inherits the product's. There is no hide override.
3. A row with no useful content leaves no heading or separator, while meaningful rich text, image- or file-only output and document links count as content and whitespace-only markup doesn't. Wrong-type, draft and deleted references render nothing.
4. The rows sit in a disclosure group below the product description. Merchants set order, headings, icons and initial state; the starting composition opens included items and technical specifications. Titles, icons and content keep their native colours open and closed; headings are escaped once in summaries and captions.
5. Dividers default to 12% Coal hairlines, with a divider colour setting still overriding them; row titles are 20 px Oswald (G27, decision of 2026-11-21, replacing the earlier Gamma Red default).
6. Specification table: a semantic table with a visually hidden caption matching its heading, no visible column headings, `th scope="row"` labels, fixed 40/60 columns, start/top alignment, both columns kept on phones, natural wrapping without clipping, fixed heights or horizontal scrolling, and inline padding reduced to the extra-small token below 400 px of table width. Labels are 14 px semibold sentence case on no shading, with 12% Coal rules and a rule above the first row (G27, 2026-11-21). Styles stay scoped to the component.
7. Specification entries keep their order, units and punctuation; each splits at the first colon and keeps the whole remainder (ratios, URLs); both cells are escaped; an entry without a usable pair spans both columns and a whitespace-only one is dropped. Lists render in batches within Liquid's per-loop limit so no entry is lost. An effectively empty variant list inherits the product's.
8. An option or combined-product change updates the rows without a reload, through `StandardEvents.productSelect`'s promise and response with a stable update target even when empty, and adds no request of its own. The rows agree with price and purchase controls, hide while the selection loads, and keep surviving disclosure state and focus; if focused content disappears, focus moves only within that interaction context.
9. Updates are matched by product, block and owning section or dialog: independent products and Quick Add never update one another, and A→B→A changes and aborted responses never show stale content. Pickers validate a response before applying it and update the URL only after success, keeping unrelated history state. Card swatches keep their native request path.
10. A failed selection restores the last confirmed variant, picker and information, announces the recovery and cancels Add to cart actions queued against the failed choice (a restored response carries `selectionRestored`); buying the restored variant takes a fresh action. Superseded requests and stale failures can't undo a newer selection; sold-out variants and rendered nonexistent combinations stay native states; without a restorable state, a full-page recovery link shows.

#### Acceptance criteria

- [x] Required product and variant definitions and policy dependencies are compatible on both stores; no creation was necessary.
- [ ] All eight families show the correct variant or product content and translated headings.
- [ ] Empty rows disappear without losing useful content, values or document links.
- [ ] Native option and product updates can't display stale or another product's information.
- [ ] Disclosure and focus behaviour, no-JS initial content and editor add, reorder, remove and save work.
- [ ] The group, initial-open settings, specification table and rich-text rows render legibly below the description in both languages and at narrow widths.
- [ ] Price, picker, media, purchase controls and native Quick Add remain functional.
- [ ] Failed selection restores the last confirmed variant and cancels its queued Add actions; stale failures and superseded requests can't undo a newer selection.

#### Verification

`feature/product-information` (based on `dc0bfe2`): Chromium and Firefox checks of the actual modules with simulated responses passed for both languages' layouts, disclosure state, races, isolation, dropdown and combined-product selection, failed-selection recovery, queued-cart cancellation and reconnection; both stores' definitions needed no writes. The heading and divider follow-up rendered real English and French Liquid in the development preview at 320–1440 px (colours, keyboard, reduced motion, table alignment, merchant overrides, no-JS output). Open: approved content and translations (French merchant information is still English), real catalog, media and purchase journeys, a product with a variant picker in the rendered preview, and theme-editor acceptance; WebKit couldn't launch and the follow-up's Firefox run was blocked by the browser tooling, and preview errors (privacy, Shop Pay, header section rendering, recommendations) limited whole-page acceptance.

Prototype: eight Liquid renderers embedded in `templates/product.json`'s `accordion-dynamic` rows below the description, included items and specifications open. The families, typed references and relevance rules are kept; text stripping, colon slicing and the missing variant refresh were redesigned.

### G08 — Availability and fulfillment information

**Priority:** P1. **Status:** Implemented; the pickup increment (T18) integrated into `dev` on 2026-11-23 (`6f2f7da`). **Dependencies:** G02, G03, G07; S5 and Q19 for the pickup increment. **Rows:** T7, T18, T25, T28; the core built on `feature/availability` before the branch table.

Customers can tell an item they can order from one that's in stock: a purchasable item may be backordered or need special procurement. Approved explanations appear before purchase while Shopify stays authoritative for order eligibility and per-location pickup availability.

#### Requirements

1. One shared resolver serves the product page (selected variant), cards and cart lines (each line's variant, counting all cart units of it). Precedence: unavailable → quantity-limited → tracked stock covering the required quantity → exact product tag `special order` → continue-selling backorder or partial backorder → untracked or service-managed (no claim). Only `inventory_management == 'shopify'` is stock evidence, so untracked inventory never implies a backorder and a tagged item with enough tracked stock shows no delay. A tag never makes an unavailable item purchasable or turns aggregate stock into a pickup-location promise.
2. Wording follows Q02: shipping for backorders and special orders depends on supplier availability with no lead time; native Shopify quantity messages suffice; no pickup promise; mixed-order wording is G11's. French backorders read « Sur commande » everywhere, with « Cet article n'est pas en stock, mais vous pouvez le commander. » as the notice's sentence; English stays "Backorder" (Q40, replacing Q02's « En rupture de stock »; the remaining strings follow Q44). Messages are brief and the English Canadian (decision of 2026-11-22).
3. The product notice sits after the option picker and before the purchase controls, in desktop and mobile Quick Add too: a softly highlighted notice in the shared notice shell (T7, 2 px shape) with a status-specific icon, the condition named in text. In-stock and unavailable states add no panel and keep native indicators.
4. The notice clears while a selection loads and updates only from responses matching section, block, product and variant; mixed options never inherit one option's claim. Quick Add loads the notice scripts so a dialog follows variant changes (T25).
5. The notice keeps its space while the next variant loads, then eases to its new height over 200 ms ease-out (at once with reduced motion), so purchase controls move once (Q25, T28). Pointer clicks below the notice in that product are ignored from the start of the move until 150 ms after it ends, or for 300 ms with reduced motion; keyboard clicks always go through; a provider-framed checkout button isn't covered (Q27).
6. Cards make a product-wide delay claim only from complete variant data (at most 250 variants) and show a neutral "Varies" label otherwise, beside native Sale and sold-out; a Badges theme setting turns them off. In the revamp the label leaves the image for a status line of icon and words under the price (F3, G25).
7. Cart lines show line-specific text visibly tied to their line; any whole-order notice is G11's.
8. Native per-location pickup is on in the product template and stays after the purchase buttons in its own Concrete panel (G27).
9. **Pickup increment (T18).** S5 showed that Liquid reports `available`, and `available_without_transfer`, for continue-selling stock at zero or below, so the native "Pickup available … Usually ready in …" line contradicted the notice. The pickup status comes from the same resolver call as the notice, for the selected variant at its minimum quantity (the product page doesn't re-resolve on quantity changes; the cart line does). Each location contributes only its native `pick_up_enabled`, `available` and `pick_up_time`; `inventory_quantity` never says which location holds stock.
10. Pickup states: `in_stock`, `quantity_limited`, `untracked` or `service_managed` with `available` → native; any token without `available` → native "Pickup currently not available"; `backorder` or `partial_backorder` with `available` → backorder icon and wording, no ready time; `special_order` with `available` → special-order icon and wording, no ready time; `unavailable` → nothing, natively. No in-store stock claim for a backordered or special-order variant; Horizon's "Also sold in store" line stays.
11. The summary uses the first pickup-enabled location reporting `available`, as Horizon does; the dialog gives each pickup-enabled location its own row; a location with pickup off is omitted and a variant with no pickup location hides the component. With several locations, `in_stock` reflects total stock, so a location holding none can still show the native line (accepted; Gamma has one pickup location, Q19).
12. `icon-gamma-backorder.svg` or `icon-gamma-special-order.svg` in the notice's accent colour replaces the green check; the summary keeps its two lines, type sizes and "View store information" button; no panel is added.
13. Pickup wording (Q19; Chris reviews all wording, Q16), using G32's « retrait », under `gamma_availability.pickup` in both locale files with a no-break space before each French colon; Horizon's `content.pickup_*` keep their role. No lead time, pickup date or promise to contact the customer. The backorder French is Q40's; Q19 approved « En rupture de stock » as its lead-in.

    | Key | English | French |
    | --- | --- | --- |
    | `backorder_html` | Backordered: not yet ready for pickup at <b>{{ location }}</b> | Sur commande : pas encore prêt pour le retrait à <b>{{ location }}</b> |
    | `special_order_html` | Special order: not yet ready for pickup at <b>{{ location }}</b> | En commande spéciale : pas encore prêt pour le retrait à <b>{{ location }}</b> |
    | `timing` | Pickup timing depends on supplier availability. | Le moment du retrait dépend de la disponibilité chez le fournisseur. |
    | `backorder_row` | Backordered: pickup timing depends on supplier availability | Sur commande : retrait selon la disponibilité chez le fournisseur |
    | `special_order_row` | Special order: pickup timing depends on supplier availability | En commande spéciale : retrait selon la disponibilité chez le fournisseur |

14. `blocks/buy-buttons.liquid` carries Gamma edits: the notice before the purchase controls, and one `gamma-` pickup snippet rendered from the `local-pickup` summary and dialog row. They keep `local-pickup`'s `data-variant-id`, `data-section-id`, `data-block-id` (Horizon 4.5.0) and `ref` and the sibling `theme-drawer.pickup-drawer`, so `assets/local-pickup.js` is unchanged and the wording is server-rendered per selection, including its in-store state when `show_physical_stores` is on.
15. Native behaviour reported, not changed: the previous variant's pickup line stays until the response arrives while the notice clears at once, and a failed request hides the component.

#### Acceptance criteria

- [ ] The approved status table is satisfied on the product page, cards and actual cart lines.
- [ ] Mixed or incomplete variant data never produces an unsupported product-wide claim.
- [ ] Product, card and cart updates clear obsolete messages and stay isolated by owner.
- [ ] Multiple pickup locations and native quantity and purchase validation remain correct.
- [ ] Approved wording is accessible in both languages and adds no invented stock or delivery promise.
- [ ] Notices appear at the purchase decision point, card labels stay compact and each cart message is visibly tied to its line.
- [ ] Cards show availability as a status line of icon and words matching the product page's status for the same variant, in both languages.
- [x] Pickup: S5's record shows `available`, `pick_up_enabled` and `pick_up_time` for each fixture, and the state table was confirmed against it before implementation.
- [ ] Pickup: for each state, the summary and every dialog row show the specified icon and wording in English and French; a backordered or special-order variant shows no green check or ready time; other states render natively.
- [ ] Pickup: after a variant change on the page, in desktop and mobile Quick Add and across a combined listing, the summary, dialog and notice describe the same variant once settled; rapid changes leave no earlier wording; a failed request hides the component.
- [ ] Pickup: two locations with different availability show their own row states (not applicable while Gamma has one pickup location; Q19), a location with pickup off is absent, and nothing renders with the block's pickup setting off.
- [ ] Pickup: status is identifiable without colour, icons are hidden from assistive technology with the status in text, the dialog keeps its focus behaviour, and lines reflow without clipping at 320, 390, 768 and 1440 px and 200% zoom.
- [ ] Pickup: the wording is Q19's approved version; `npm run check:all` reports no new findings and the English and French keys match.

#### Verification

`feature/availability` (based on `2f8844b`): isolated Chromium and Firefox checks with simulated responses passed for updates, races, aborts, restoration, failures, mismatches, isolation and owner moves. Open: rendered Liquid with fixtures and pickup locations, responsive and screen-reader checks, the theme editor and card-grid performance. The approved Q02 wording was pending then and has since been settled (Q02, Q40).

T18, merge `6f2f7da` (2026-11-23): rendered on Gamma-Dev in both languages at 320–1440 px and 200% zoom, with variant changes, rapid changes and the dialog's focus and Escape on the product page. Open: Quick Add and combined listings, a service-managed variant, a second pickup location (not applicable, Q19), and whether checkout offers pickup for a backordered variant, checked in G24's checkout journey with the S5 fixtures `s5-proof-pickup` and `s5-proof-special` on Gamma-Dev.

T25 (`d888647`) and T28 (`0a5ccff`), 2026-11-22: Quick Add notices and the eased notice with Q27's tap guard, checked with real input on `t9-fixture-two-available` at 1440 and 390 px.

Prototype: `snippets/inventory-status.liquid` fed a pale highlighted notice between picker and purchase controls, card badges and cart output, and `buy-buttons.liquid` swapped pickup icons and text by aggregate stock and the tag. The placement, icons and absence of a ready time are kept; the truth table, which labelled untracked items backordered and ignored policy and quantity rules, and the wording, which promised pickup and a follow-up, were redesigned.

### G09 — Battery systems and recommendations

**Priority:** P1. **Status:** Implemented. **Dependencies:** G02, G03, G07. **Rows:** none; built on `feature/battery-systems` before the branch table.

Customers recognize the battery platform a tool belongs to and can follow it to the range and to relevant accessories, which matters when buying around a battery they already own. The system identity stays distinct from what's included in the purchase and implies no compatibility beyond the merchant's approved relationships.

#### Requirements

1. The `product-battery-system` block renders only an active `battery_system` metaobject from the product's typed `custom.battery_system` reference, using `name`, `icon_fr`, `icon_en`, `system_type` and `collection`. Missing, draft or wrong-type objects render nothing.
2. It sits in the product header group below the price and before the option picker and purchase controls; merchants can move it within the product composition.
3. The icon is the language family's, with the other language's as fallback, beside the type text. The two approved `system_type` choices map to English and French theme strings ("Interchangeable battery", "Integrated battery"); other values display as returned. Products aren't implied to use a removable battery when the data says otherwise. Wording is subject to Q08.
4. Without a usable image, the system name shows beside the type. Artwork keeps its aspect ratio under an icon-height setting (16–64 px, default 30), wide logos are clamped to the column, and long labels wrap beside the icon without overlap.
5. Icon and text together link to the referenced collection only when it's published and nonempty, with visually hidden "View the range" link text; otherwise the row is informative and unlinked.
6. No JavaScript: a combined-product change updates the row through the native `<main>` morph, a variant change leaves it alone, and native Quick Add doesn't show it.
7. A native complementary-products section ("Optional accessories") precedes the related-products section after the main information, both separately headed; Horizon hides an empty or failed complementary result. The related section's catalog fallback is unchanged upstream behaviour.
8. The directional product-to-kit link from `custom.item_set_link` is an unimplemented optional extension: it would need its own approved scope, self-reference and unavailable-destination handling, and would imply no reciprocity, bundle or shared stock (a sold-out destination isn't automatically invalid).

#### Acceptance criteria

- [ ] Battery content, icons and native collection destinations are correct in both languages.
- [ ] Missing content has appropriate text, unlinked or empty behaviour.
- [ ] Native complementary and related recommendations work without misleading empty headings.
- [ ] Product ownership, Quick Add isolation, accessible links and responsive presentation pass.
- [ ] The battery icon shows beside its translated type below the price; configured height, proportional scaling, text fallback and narrow-screen wrapping work without displacing purchase controls.
- [ ] Any optional set link has separate approved scope and implies no inventory relationship.

#### Verification

`feature/battery-systems` (based on `4b0856e`): English and French keys matched, and a static Chromium layout harness confirmed wrapping, wide-logo clamping and no overflow at 288, 343, 768 and 1440 px content widths. Open: store definitions and content, French headings and metaobject translations, Search & Discovery's complementary setup, rendered Liquid, combined listings, Quick Add, the theme editor and screen readers; wording waits on Q08.

Prototype: `blocks/product-system-badges.liquid` showed the localized icon beside `system_type` under a collection link, 30 px high, placed after the price, with recommendations after the main information. The placement, icon height and link are kept; the image and text fallback and responsive constraints were redesigned, and `item_set_link` had no consumer.

### G10 — Localized media and product video

**Priority:** P1. **Status:** Implemented. **Dependencies:** G03; G02 for approved catalog media. **Rows:** none; built on `feature/localized-media` before the branch table.

Customers see illustrations whose embedded text is in their language, alongside shared neutral photography, and product videos they can control and see whole. Text inside an image doesn't change with the theme's language, so artwork needs its own selection rule.

#### Requirements

1. Each media item is classified by its preview filename: query and fragment removed, decoded, lowercased, one extension removed. Only a terminal `-en`/`_en`/`-fr`/`_fr` marker of the other language family excludes it; incidental SKU text isn't a marker, regional language codes normalize to `en`/`fr`, and other languages are unfiltered.
2. A product with no neutral or matching-language media shows all its media (decision of 2026-11-05). A translated caption or alt text doesn't make opposite-language artwork eligible.
3. One eligibility decision, made before anything else, drives featured media, ratios, slide counts, thumbnails, zoom and model selection, cards and swatches, transitions, predictive-search cards, sticky and fly-to-cart images and cart thumbnails, in native media order. An excluded variant image follows the native no-image path. The picker drops variant-image swatches marked for the other language.
4. The filter runs inside Horizon's product gallery, zoom, card gallery, slideshow, deferred media and video files through `snippets/gamma-media-exclusions.liquid`; those edits are checked on each Horizon update.
5. Product videos use native controls, including pause and seeking, with the player API kept for pausing; gallery videos and posters are contained so the whole demonstration stays visible; video slides don't open zoom on click and carousel dragging ignores the video controls. Embeds use `youtube-nocookie.com` and Vimeo `dnt=1` for both URL-based and external product video; a privacy-enhanced host isn't proof of consent behaviour.
6. The native gallery layout, desktop grid or slideshow choice, image sizing and editor controls stay merchant-configurable; cards keep native image areas, hover and swatches.
7. Accepted limitations: regional filename aliases (a future decision) and Shopify's duplicate-name UUID suffix aren't recognized; product videos still start muted after the click; the quick-order list, hotspots, the `_image` product fallback, collection thumbnails built from product images, the featured-product section's ratio and Open Graph and structured-data images aren't filtered.
8. Suspected upstream issues, reported and not changed: the gallery never passes `first_3d_model`/`selected_product` to `product-media`, so XR model data isn't emitted; single-media and dots thresholds ignore hidden variant media; URL-based video iframes can't be paused programmatically.

#### Acceptance criteria

- [ ] Every media surface uses the same approved eligibility and fallback rules.
- [ ] Featured media, controls, counts, thumbnails and zoom and model targets agree after selection changes.
- [ ] Full product-video controls, contain/crop behaviour and applicable provider settings work.
- [ ] Single, empty and high-count cases, both languages, no-JS initial output and editor settings pass.
- [ ] Native card transitions, playback, image loading and XR capabilities remain functional.

#### Verification

`feature/localized-media` (based on `a64d0fb`): scratch Chromium and Firefox checks with the actual slideshow and deferred-media modules confirmed the drag exemption, containment and pausing. Open: rendered Liquid, `external_video_tag` with the privacy-enhanced URL, high-count lists, real catalog filenames, provider behaviour, mobile seeking, the theme editor and performance.

Prototype: `card-gallery.liquid` and `product-media-gallery-content.liquid` filtered preview filenames separately, `product-media.liquid` enabled controls, `custom.css` contained video and `video.liquid` changed the YouTube host for URL-based video only. The intent is kept; inconsistent underscore handling, featured insertion and pre-filter counts were redesigned across the whole media pipeline.

### G11 — Cart experience

**Priority:** P1. **Status:** Implemented. **Dependencies:** G04, G06, G08. **Rows:** none; built on `feature/cart` before the branch table.

Customers review the actual items, quantities, costs and fulfillment expectations before checkout, and can leave instructions for staff in the order note. Line-specific availability makes delays clear in mixed orders, without the notes or notices changing the store's fulfillment rules or promising that a request will be accepted.

#### Requirements

1. The native cart drawer is the default, with the cart page still reachable from the drawer and `/cart`; desktop and mobile Quick Add are on (decision of 2026-11-05). The order note shows open by default, Shop Pay payment options (installments) are hidden in the cart, and accelerated checkout buttons stay where eligible.
2. Each line shows G08's availability text and Shopify's native `line_item.error_message` beside its details, visibly tied to that line.
3. Above the checkout actions, a cart with any line resolving to backorder, partial backorder or special order shows a delay notice: shipping time depends on supplier availability. When another line resolves to tracked stock covering its variant's cart units, a ship-together notice replaces it: the order ships together once everything has arrived, and customers who want in-stock items sent separately can say so in the order note, at additional shipping charge (« frais de livraison supplémentaires », Q18); without notes enabled it asks them to contact the store. Untracked and service-managed lines count as neither. A theme setting turns the notice off (Q02; decision of 2026-11-05, without the prototype's pickup claim).
4. The notices are brief, in Canadian English, keeping Q02's substance (decision of 2026-11-22), and keep « expédier » and « délai d'expédition » in French (Q18); « sur commande » replaces « en rupture de stock » in them once T50 lands (Q44).
5. Everything is Liquid inside the native cart sections, so native re-rendering, queueing, note persistence, live-region announcements, back/forward restoration, error recovery and checkout handoff stay Horizon's; there's no second cart state and no client-calculated total. Discounts, selling plans, quantity rules and line identity stay native, and amounts follow G06.
6. Add to cart, Quick Add and discount requests send the current page as `sections_url`, so re-rendered cart sections stay in the shopper's language rather than the default French.
7. Layout is the native item list and summary, keeping item prices, adjustments, subtotal and checkout controls distinct; phones stack natively with note, errors and actions readable. In the revamp the drawer keeps the total and Payer pinned while lines, note, discount field and the ship-together or delay notice scroll above them (G28).
8. Suspected upstream issues, reported and not changed: a failed note save is silent, a line removal that fails on the network leaves the row hidden, and a quantity change that fails on the network shows no visible error.

#### Acceptance criteria

- [ ] Approved cart, note, installment, accelerated-button and mobile Quick Add settings work.
- [ ] Correct line-specific fulfillment messages update with native cart changes.
- [ ] Discounts, quantities, notes, totals and line identity stay authoritative and consistent.
- [ ] Empty, error and back-navigation, keyboard and screen-reader cases pass in both languages.
- [ ] Native drawer, Quick Add and accelerated-checkout eligibility remain compatible.
- [ ] In the drawer the ship-together or delay notice, the note and the discount field scroll with the lines while the total and Payer stay visible.

#### Verification

`feature/cart` (based on `7c8a706`), in the development preview in Chromium, English and French, at 1440 and 375 px with real backorder, special-order and in-stock products: notices on the product page, cards, drawer and cart page; the delay and ship-together notices and the switch on removal; the note keeping typed text through adds, quantity changes, removal and Back and reaching the checkout post; native cart-count announcements; language kept after Quick Add and discount requests; the invalid-discount error; drawer accelerated checkout; mobile Quick Add; no horizontal scrolling. Open: checkout itself, `error_message` population, real discounts, selling plans, quantity rules, network failures, screen readers, other browsers, editor settings and the sticky desktop summary. The preview proxy intermittently redirected requests to the password page.

Prototype: `config/settings_data.json` chose the cart page, open notes, hidden installments, accelerated buttons and no mobile Quick Add, and cart snippets added a ship-together notice. The open note and accelerated buttons are kept; the drawer, Quick Add and the notice wording were decided again, and native announcements replace the `header-actions.js` backport.

### G12 — Collection layouts and filters

**Priority:** P1. **Status:** Implemented. **Dependencies:** G03, G04, G06, G08, G09, G10. **Rows:** none; built on `feature/collections` before the branch table.

Customers narrow a collection with choices that can change the result. A collection already limited to one brand, product type or power source doesn't ask them to choose it again, while keeping the filters, descriptions and product controls that still matter.

#### Requirements

1. Six collection contexts: the default `collection.json` and `collection.brand-collection`, `type-collection`, `power-source-collection`, `brand-type-collection` and `brand-pwrsrc-collection`, which copy it and differ only in their Filters block settings. The names and parameters match Primary's published templates, so existing assignments keep working (decision of 2026-11-05).
2. Three Filters block settings (hide brand/vendor, product type, power source) remove `filter.p.vendor`, `filter.p.product_type` and `filter.v.t.shopify.power-source` by `param_name`, so translated labels and markup don't matter; brand views hide vendor, type views product type, power-source views power source, and combined views the pair. `filter.p.m.custom.battery_system` and other filters stay.
3. A fixed filter is removed only while it has no active value: a URL-applied value stays visible, removable and preserved by later submissions, so nothing is stranded. One filter list feeds the counts, the horizontal bar, the overflow and mobile drawer and the removal pills, so they stay consistent; removed controls close up their space.
4. Back and Forward re-render the facets section when filter or sort state differs from what's rendered (`assets/gamma-facets-history.js`; page-only changes are left alone), because Horizon 4.4.0 pushes history entries but only restores scroll. The workaround is removed when Horizon fixes it (decision of 2026-11-05).
5. Native headings, descriptions, cards, sorting, density, pagination and infinite scroll, facet counts and responses stay as they are; G06 amounts, G08 badges, G10 media, swatches and Quick Add render inside the same section request for filtering, sorting and later pages.
6. In the revamp, grid columns are at least 280 px wide (four at 1440 px) with 20 px gaps, 12 px on phones, and filter and sort are labelled 52 px controls (G26); the templates, filters and counts keep this behaviour.

#### Acceptance criteria

- [ ] All six collection contexts expose the intended controls and approved content.
- [ ] Direct filtered URLs, removal, sorting and later-page navigation remain usable.
- [ ] Desktop and drawer behaviour, counts and state stay consistent after asynchronous updates.
- [ ] Native product cards, language URLs, keyboard and responsive behaviour pass.

#### Verification

`feature/collections` (based on `8eac4da`): an unpublished Gamma-Dev theme accepted the settings and templates, and the development preview rendered all six templates through `?view=` in both languages. Gamma-Dev exposes only availability and price filters, so the omission rule was exercised by temporarily pointing a setting at `filter.v.availability` (reverted): inactive omission, URL-applied visibility, pills, counts, Clear all, sorting, unchecking and Back/Forward passed at 1440 and 375 px, as did infinite scroll across three pages, filtering after scrolling, price bounds in both languages, empty and zero-result states, the search page, 320–1440 px reflow and keyboard focus for panels and the drawer; specialized and default templates responded comparably. Under `?view=`, Horizon drops the parameter after the first filter change; assigned templates are unaffected. A read-only Primary check found no collection assigned to an alternate template yet, and product-type values that differ between English and French. Open: real vendor, product-type and power-source filters on a store that enables them, editor persistence and collection assignment, screen readers, swatch and hover-image cards (no Gamma-Dev fixtures), other browsers and French collection content.

Prototype: `templates/collection.json` and five specialized templates hid vendor, product-type or power-source facets with `custom_css`. The template names, assignments and filter differences are kept; hiding moved to settings keyed on filter parameters.

## Phase 4 — Search and rental discovery

### G13 — Home search entry

**Priority:** P1. **Status:** Implemented. **Dependencies:** G03, G06. **Rows:** none for the home field, built on `feature/home-search` before the branch table; the header variant came with T35, and T43 fixes its touch layout.

Customers who know what they want start searching straight from the home page. The field is another way into the header's search dialog, so they never type twice or learn a second set of result interactions.

#### Requirements

1. The `gamma-search-entry` theme block is a valid GET form to Shopify's search route with a real label, `options[prefix]=last` and a 44 px submit button. Its localized instruction precedes the input in reading order (and is its `aria-describedby`) and shows below the field in the theme's small text size. Without JavaScript, or without a usable dialog, it submits to the localized search page.
2. The first committed input of a query (typing, paste, replacement or finished IME composition) opens the header's native dialog (`#search-modal`) once Horizon's dialog and predictive search are ready. The exact text, caret and selection move into the dialog's input as one input event, so Horizon's search, results, keyboard navigation, focus return and `SearchUpdateEvent` run unchanged; the home field is then cleared. The block never runs a second request or result controller.
3. A query begun before the dialog is ready stays an ordinary form query until the field is cleared. Focus and script loading never open the dialog; Enter or the button with a typed query goes to the search page, and an empty submit opens the dialog. If the dialog fails to open, the field stays a form and an empty submit goes to the search page.
4. The field sits in the home hero below its heading: wide, rounded, with an integrated icon, a centred custom desktop width and a mobile width that fits its container. Field and instruction share one background colour and opacity setting (black at 60% by default) with white text and border; the button and focus ring are styled inside the block, so the dialog is unchanged. `templates/index.json` follows the published hero: both STIHL images, the slogan, then the field at 60% desktop width at the bottom of the image.
5. `#loadEmptyState()` in `assets/predictive-search.js` carries a Gamma change: it loads the empty state at once and skips it when a query is present, because Horizon 4.4.0's debounced reset cleared a returning visitor's typed query about 100 ms after initialization. Remove it once Horizon stops clearing the query.
6. Native issues recorded and left unchanged: the Clear button's 100 ms debounce can drop characters typed right after it; a failed predictive request leaves the previous results and count without an error; superseded requests aren't aborted at the network level; the combobox doesn't expose the highlighted result to screen readers (no `aria-activedescendant`, static `aria-expanded`, non-option listbox children) and Tab moves the highlight; the dialog has unused `on:click`/`on:keydown` handlers. A confirmed upstream defect is reported, and fixed only with authorization.
7. **Revamp.** The hero field becomes B's: 56 px, 2 px Coal border and 2 px radius, Inter 17 px, its instruction in Ink below (G29). The block gains a header variant (G30): typing there opens the header's search dialog with the query, as here, and the form submits to the search page without scripts. On the home page the header keeps its icon.

#### Acceptance criteria

- [ ] Home typing, paste and committed composition reach the shared dialog without losing or duplicating text.
- [ ] No-JS and missing-dialog forms navigate to correct localized search results.
- [ ] Clear, close, reopening and rapid requests cannot apply stale content or clear a newer query.
- [ ] Native focus, keyboard, search events and editor placement remain functional.
- [ ] The hero search field remains recognizable and readable over the configured image, including French text, mobile width and keyboard focus.
- [ ] The header variant hands its query to the search dialog and submits without scripts, with the same suggestions and keyboard behaviour as the home field.

#### Verification

`feature/home-search` (from `ab697e2`): checks passed with the seven known Horizon warnings. Scratch harnesses on Horizon's real dialog and predictive-search modules passed in Chromium and Firefox (hand-off, paste, IME, selection, plain-form mode before load, submit races, empty submit, missing or failing dialog, reconnect, two blocks, no-JS, the header and home paths of U1). Against `shopify theme dev` on Gamma-Dev, French `/` and English `/en` localized and submitted to `/search` and `/en/search` with and without JavaScript; hand-off, results, arrow keys, Escape and focus return, a returning visitor typing at once, IME, touch emulation, 320–1440 px, 200% text, text spacing and forced colours passed in Chromium. Contrast over the hero at the default 60%: input text 8.4:1, placeholder 6.1:1, instruction 9:1, icon 9.2:1, field boundary 3.44:1 and focus ring 4.59:1 or better; at 50% the boundary fell to 2.96:1 against mid-tone pixels. Firefox scrolls horizontally at 320–375 px because of the footer copyright line and mobile-menu backdrop, with or without the block. Open: theme-editor add/remove/reorder/save; WebKit/Safari; real iOS/Android devices and keyboards; NVDA and VoiceOver; the French slogan (still English template text, to come through Translate & Adapt or G15); contrast with other hero images, a lower opacity, other colours or no border; and, not attributed to G13, keystrokes after closing the dialog with its close button (Chromium drops them, Firefox sends them to the closed input), to confirm with real input devices.

The header variant was integrated with T35 (`0f9a408`, 2026-12-03). T43 (`fix/header-search-overlap`, built `2a5d105`) still needs its help text, rendered check and integration.

Prototype: `blocks/search-box.liquid` under the hero heading had the rounded field, icon, width, transparency and spacing and opened `search-modal`; the shared-dialog entry is kept, while its unconditional interception (no fallback without the modal) and the duplicate controller in a snapshot-only `assets/search-box.js` are not.

### G14 — Rental search integration

**Priority:** P1. **Status:** Implemented. **Dependencies:** G02, G05, G13. **Rows:** none for the search, built on `feature/rental-search` before the branch table; T48 opens the menu's rental links in a new tab (Q52).

Customers find equipment before deciding whether to rent or buy. The rental catalogue lives outside Shopify, so a separate, clearly labelled rental group in the search dialog and a link from the search page lead to the rental service, never to a Shopify purchase or booking.

#### Requirements

1. Theme settings > Search holds `gamma_rental_search` (off in the schema) and `gamma_rental_site_fr` / `gamma_rental_site_en`; the theme's settings turn it on with `https://www.locationgamma.com/fr/` and `https://www.locationgamma.com/` (Q09). An address counts only as an https folder without query, fragment or credentials; otherwise that language gets no markup, script or request. No rental host is in code: the move to `locations.locationgamma.com` is a change of the two settings once that host serves the same WordPress structure (`wp-json/wp/v2/products` under each language folder, `?post_type=gamma_product&s=` search pages) and is verified (Q09).
2. Customer-initiated queries go out without a consent gate (decision 2026-11-05), without credentials or referrer, with redirects rejected.
3. The rental group follows the dialog input itself (input, finished composition, Escape, Clear, close), so it neither waits for nor depends on native results: 3–100 characters, 300 ms debounce, one request at a time, a 3 s timeout, a 256 KB limit enforced while streaming, four results through `_embed`, and a 20-entry, 5-minute in-memory cache. Requests pause after two failures (60 s), a 429 (Retry-After, 30–600 s) or a 401/403 (10 min); cancelled requests don't count. Changing, shortening, clearing or closing never shows stale results.
4. Titles are decoded once as inert text; links and images must be https on the configured origin, and links under the language folder. Images use the medium size, else the next uncropped size up to full, never WordPress's square thumbnail; they load as ordinary requests with `referrerpolicy="no-referrer"` because the image server sends no CORS header (browsers may send cookies they hold for the rental site; none are set for anonymous visitors), and a page stops requesting images after two fail with none loaded.
5. The group renders above `#predictive-search-results`, from `sections/predictive-search.liquid` and `snippets/predictive-search-empty-state.liquid`, with a fixed ID and morph's `data-skip-node-update`/`data-skip-subtree-update`, so native updates keep it intact.
6. Cards reuse the native result-card markup without price or purchase controls: full titles where native cards show the price, each photo fitted to a white 4:5 box. Rental pages and the rental search open in a new tab. The `h3` heading row holds a switch labelled by the heading and, on the right, the pill “See all” link. Horizon's arrow keys reach the switch, link and cards without adding to native result counts or search events.
7. With the switch off, the catalogue isn't searched: a searchable query shows only the heading row, tighter, with a “See rental results” link to the rental search; turning it on searches the current query. The choice lasts for the tab (`sessionStorage`); Enter and Space on the focused switch are claimed before Horizon's document-level key handling.
8. Zero matches hide the group; while rental results show, native search's no-results block is hidden; a failure shows a short message with a rental search link.
9. The search page shows `gamma-rental-search-link` after the search header: a server-rendered link to the rental search for the terms (decoded from `search.terms` before `url_encode`), or to the rental site without terms.
10. A narrow Gamma change in `assets/predictive-search.js` makes Enter follow the highlighted item before Horizon's single-result shortcut (Horizon 4.4.0 opened the only native result even with a suggestion or rental card highlighted). Remove it once Horizon gives the highlighted item precedence.

#### Acceptance criteria

- [ ] Approved bilingual queries produce correctly labeled, usable rental results and full-search destinations.
- [ ] Native sales search remains usable during every external failure or delay case.
- [ ] Shortening, changing, clearing and closing queries cannot display stale rental results.
- [ ] Request/cache limits, safe text/URLs, keyboard behavior and narrow layouts pass focused and rendered checks.
- [ ] Actual endpoint/CORS checks confirm the configured service contract before activation.
- [ ] Rental and sale results are visually distinguishable, while image, text and status layouts remain coherent on narrow screens and with long French titles.

#### Verification

`feature/rental-search` (from `4c43f1e`): checks passed with the seven known Horizon warnings. A harness passed 53 adapter checks in Chromium and Firefox. From the `shopify theme dev` origin on Gamma-Dev both browsers confirmed the live contract: CORS GETs without preflight, `X-WP-Total` readable, no cookie or referrer sent, four results of about 35 KB, anonymous CORS images blocked. Rendered checks in both browsers on `/` and `/en` passed the result combinations, native failures with rentals working, rental errors, timeouts and unsafe responses with native search unaffected, rapid and out-of-order requests, morphs, keyboard and Enter, G13's hand-off, IME, disabled and invalid settings, 320–1440 px, 200% zoom, forced colours, reduced motion and touch, with no axe violations and native timing and `SearchUpdateEvent` totals matching the disabled baseline; follow-ups covered the top placement, image boxes, the no-results block, the heading row, new tabs, the switch and its persistence. Open: Safari/WebKit, real iOS/Android devices, NVDA and VoiceOver, theme-editor setting changes and section add/remove/save, and enabling the integration on Primary.

Prototype: `assets/predictive-search-legacy.js` queried `wp-json/wp/v2/products` and the search header added a rental link; its abort tokens and text output are kept, while native-success coupling, unbounded media fetches, indefinite caching, debug logging and unvalidated destinations were redesigned.

## Phase 5 — Business content and location

### G15 — Home, footer and information pages

**Priority:** P2. **Status:** Implemented. **Dependencies:** G02, G03, G04, G07, G09, G10, G13. **Rows:** T15 (the leaf-blower chart); the rest built on `feature/business-pages` before the branch table.

Customers understand the business, reach the right department and see the service and policies behind a purchase. Staff keep those details, policies and documents consistent in both languages without changing theme code.

#### Requirements

1. Template and section-group text is English, the primary language, with French as theme-content translations (decision 2026-11-06). Shopify keeps those per theme, so each new theme registers them: read its `translatableResources`, confirm each source is unchanged and call `translationsRegister` with the source's SHA-256 as the digest. `url` settings are translatable, so language-specific external links can differ per language. Content is approved by its owners (Q08, open).
2. Home: G13's hero and search field, then the featured products under an `h2`, then `gamma_intro`, the introduction in a group 66% of the page wide on larger screens and full width on phones.
3. Footer: a group with the logo, newsletter heading and native sign-up, Facebook and Instagram, and native payment icons (named by the block's hidden label); `gamma_visit` with the business name, address and `tel:`/`mailto:` links in the same tab, plus G16's hours and G17's map; and `gamma_menus_shop` / `gamma_menus_info` with the footer menus and G03's overrides. Menu headings stay blank so Horizon shows the translatable menu titles and names each `nav` (decision 2026-11-06). Powered-by is off; `footer-policy-list` stays native for G05's consent-reopening link.
4. Contact page: the title, `gamma_business` (`gamma_business_row` > `gamma_business_details` > `gamma_business_contact`, with G16's hours in the details and G17's map beside them), the page body, then the native form ("Send" / « Envoyer », French labels « Courriel »), with Shopify's delivery and spam protection. The form's phone pattern is removed, a fix for Horizon 4.4.0.
5. Department cards stay in the contact page body (decision 2026-11-06): `.display-card-table` and `.display-card` lay out as a wrapping grid with a foreground tint, from `assets/gamma-page-content.css`, which G31 loads on every page.
6. The Policy block shows the selected `warranty_policy` or `return_exchange_policy` entry (warranty first if both are set), headed by its name or an override, as a section or as a collapsible row in Horizon's accordion markup. A missing, draft or unselected entry renders nothing but editor guidance; the setting stores the entry handle. Consecutive collapsible Policy blocks form one list with dividers, each row labelled by its translatable entry name and no empty heading left behind. Product pages share the policy rendering with G07, so both state the same terms. The `warranty` page lists the entries (built from them since G31); `page.leaf-blower-chart` matches `page.json` for other pages using it.
7. Newsletter, payment and social content reflect configured services; credit documents use their existing destination, and a new credit-data process is out of scope.
8. **Leaf-blower chart** (T15; deferred and optional for launch, decision 2026-11-06). The page `using-gas-leaf-blowers-in-montreal`, « Règlements sur les souffleurs à feuilles à Montréal et environs » / "Leaf-blower bylaws in and around Montréal", uses `page.leaf-blower-chart` with a short intro as its body. It renders a `blower_bylaw_chart` entry: an as-of date and three ordered lists of `blower_bylaw` entries (19 Montréal boroughs, 14 other island cities, 11 off-island municipalities; L'Île-Dorval is left out). The lists give group and order, so there's no `group` or `intro` field; entries are English with French translations. Layout: the « À savoir » / "Good to know" fine print (as-of date in bold, the recheck advice, not legal advice, the power-tools line), links to the groups, then from 990 px one table per group (Municipality, Gas, Allowed season, four hour columns, Rule with an asterisk on power-tool rows, Bylaw linked in a new tab with the fine muted, and notes) and below 990 px a disclosure per municipality with its gas status under the name. Hours and fines format per language (« 7 h à 19 h », "7 a.m.–7 p.m.", « 1 000 $ »). All 44 rows link their bylaw; the research is rechecked before each spring and fall. It's authored content, not a comparison tool.
9. Upstream behaviour recorded and left unchanged: Horizon's menu block names its `nav` only when the heading is blank; footer utilities don't wrap at 200% text; the contact form's email error reference, fixed input IDs and placeholder-only visible labels; sign-up messages aren't scoped to one block.
10. **Revamp.** The home page becomes B's split hero with the doors (G36) and ad bands (G37) under it (G29). The footer becomes the spec plate at page scale: Concrete between a 3 px Coal top line and a Coal closing strip, the store's contact, map and hours first, no logo and no empty band (G30, Q42). English text on French pages is translation content under [Store data and content for the revamp](#store-data-and-content-for-the-revamp).

#### Acceptance criteria

- [ ] Home, footer and information pages contain approved bilingual content and working destinations.
- [ ] Warranty and document links show the approved policy/language/version without unsupported promises.
- [ ] Native contact/newsletter validation and confirmation behavior works; real customer messages are not used for testing.
- [ ] Department, comparison, password and generic page content has correct assignments and responsive presentation.
- [ ] Merchants can edit, reorder and save the intended content through supported editor tools.
- [ ] Home, footer, contact departments and policy/comparison pages follow the specified hierarchy and remain readable with complete bilingual content at mobile widths and zoom.

#### Verification

`feature/business-pages`: checks passed with the seven known Horizon warnings. Against `shopify theme dev`, `/` and `/en` in Chromium and Firefox at 320–1440 px, 200% text, text spacing and forced colours showed no overflow and localized links; G13 and G14 unchanged; footer accordions, tab order, focus, hCaptcha on first interaction and the three phone formats (without submitting) passed. 1,024 product-information rows, 14 of them policies, rendered identically before and after the shared snippet; axe reported only the approved Gamma Red buttons and heading levels inside policy text; script tags unchanged and CLS at most 0.01. Open: a rendered check of the French theme text; theme-editor add/remove/reorder/save and policy selection; the consent-reopening link (the privacy banner isn't served through the proxy); valid contact and newsletter submissions (need approval); Safari/WebKit, NVDA and VoiceOver and real devices.

T15 (`feature/leaf-blower-chart`, `6914ccd`, merged 2026-11-27 as `4cc8292`; evidence in the design-review folder `2026-11-27-97735ce-leaf-blower-chart`): checks passed; French and English at 320–1440 px, open rows and 200% zoom without overflow or clipping; keyboard, forced colours and Lighthouse accessibility 100 desktop and 97 mobile, failing only the footer's 17 px phone link. Content is loaded on Gamma-Dev and Primary. Open: L'Île-Bizard–Sainte-Geneviève's hours (the ordinance isn't online), the Dollard-des-Ormeaux and Longueuil minutes, and Westmount's promulgation notice.

Prototype: the old home, header and footer groups, contact, `page.warranty-info`, password and leaf-blower templates, with fixed policy handles and department cards from `assets/custom.css`; the compositions and card treatment are kept, fixed handles became typed policy references, and English text in template settings, which needed merchant translation, is now registered theme-content translation.

### G16 — Regular and holiday hours

**Priority:** P2. **Status:** Implemented. **Dependencies:** G02, G03, G15. **Rows:** none; built on `feature/store-hours` before the branch table.

Customers plan a visit from the schedule that actually applies, holidays included, and every placement shows the same one. Staff prepare dated exceptions ahead of time and use an override when needed.

#### Requirements

1. One selection serves every placement (contact page, footer, status row): a usable enabled override, then the applicable dated exception, then the regular-hours entry; without a usable one, customers see the localized contact message. The override applies regardless of dates and stops when cleared, set to Force off or Draft (Q04).
2. Theme settings > Store hours holds the Regular hours and Override pickers (`metaobject_type: "store_hours"`); Regular hours defaults to the `regular-hours` entry, which exists on Primary and Gamma-Dev.
3. A usable entry is published, has Force off not `true` and has all seven days. Booleans are true only when `.value == true`; true, false, absent and null are distinguished.
4. An exception's window runs from `display_start` (inclusive) to `display_end` (exclusive), or seven days without an end; an end without a start, a reversed window or an empty day is ignored with an editor note. Instants are compared absolutely and authored in the store's time zone, so selection is language-independent and DST-safe (Q04). A window selects a timetable; it doesn't say whether the store is open this minute.
5. Overlapping exceptions: the shortest window wins, then the later start, then `system.handle` A–Z. There is no priority field and no Sunday highlight (Sunday isn't highlighted) (Q04).
6. A dated exception must show its enabled notice: without one the contact message replaces an undated holiday timetable, and a notice without a digit raises an editor warning to state the affected dates.
7. Enumeration is complete or it fails safe: if the unpaginated loop returns 50 entries, exceptions can't all be checked and customers see the contact message (an override still applies), with an editor warning from 45. Draft entries are excluded from the loop and `values_count`, so expired exceptions are archived by setting them to Draft.
8. Selection uses render-time `'now'`; a loaded page keeps its schedule and cached pages update when Shopify renders them again (Q04).
9. The content interface is the `store_hours` metaobject: `name`, `monday` through `sunday`, `show_holiday_hours_notice`, `holiday_hours_notice`, `highlight_monday` through `highlight_saturday`, `force_off`, `display_start` and `display_end`. Gamma-Dev's definition matches Primary's (19 fields, public storefront read, publishable and translatable); the shop time zone is America/New_York.
10. The table shows the notice above a captioned seven-row table (`th scope="row"`); highlighted days are bold Gamma Red with an inline bar and visually hidden "(changed hours)" / « (horaire modifié) » text, not colour alone. Day and hours stack below a 16rem container; long translated values and closure text stay legible. Full and compact layouts: compact in the footer's `gamma_visit`, full in the contact page's `gamma_business_details`, beside G17's map slots. No JavaScript.
11. **Revamp.** Today's value from the selected entry appears in the status row on every page (G33), and the table is restyled in both placements (G38). Every entry writes a closed day exactly « Fermé » / "Closed" and English open days as "7 AM to 5 PM" (Q35).

#### Acceptance criteria

- [ ] Regular, manual and automatic modes follow the approved precedence and date rules.
- [ ] Seven day values, notices and supported highlights render correctly in both languages and placements.
- [ ] Boolean/null, overlap, exact-boundary, invalid-data and incomplete-enumeration cases have deterministic fallbacks.
- [ ] Timezone/DST authoring, compact layout, accessibility and editor controls pass actual Shopify checks.
- [ ] Any approved schema extension is defined, populated and verified before the renderer relies on it.
- [ ] Contact/footer placements, full/compact tables, highlighted days and notice placement stay legible with long translated day values and closure text.
- [ ] The status row and both hours tables show the same selected entry.

#### Verification

`feature/store-hours`, against `shopify theme dev -e dev` with temporary Gamma-Dev entries (since deleted): 27 fixed-instant cases passed (overlap and tie order, exact start and end seconds, the seven-day default, reversed and end-only windows, Force off true and false, drafts, notice off, blank and undated, both 2027 DST changes and the St-Jean/Canada Day boundary); 51 published entries fell back to the contact message, 49 published with 32 drafts evaluated normally; a real entry starting three minutes ahead switched footer and contact page together on reload. Both languages and placements rendered identically, the fallback in both, with no overflow at 320–1440 px and 200% zoom. Open: theme-editor settings, block add/remove/reorder and design-mode notes; screen readers; Firefox and Safari; Admin date-time authoring around DST; Primary's configuration and bilingual holiday content, including dated notices for upcoming holidays.

Prototype: `blocks/hours-table.liquid` read `store_hours` through `force_hours`/`default_hours` pickers with automatic exceptions and `regular-hours`, defaulting missing ends to seven days; precedence and authored schedules kept, while typed access, overlap order and date semantics were redesigned (the first match won, boolean checks were ambiguous and it read an absent `highlight_sunday`).

### G17 — Maps, directions and activation

**Priority:** P2. **Status:** Implemented. **Dependencies:** G02, G05, G15. **Rows:** none for the block, built on `feature/maps` before the branch table; T42 (per-range previews, below the cut line).

Customers find the store and start directions in their preferred service, with the address, a static map and directions useful at once, even when the interactive map can't load. The interactive map loads only under the visitor's control, so the page avoids needless remote requests.

#### Requirements

1. Map choice (Q03, decision 2026-11-08): turning maps on or off applies to every map and persists on the device (`localStorage` `gamma-map:choice`), and other tabs follow. Without a choice, maps load automatically, once near the viewport, when Shopify reports preferences permission, and turn off when it's withdrawn. Turning maps on needs no Shopify permission; turning them off overrides it. This is the only consent logic: G05's native privacy stays authoritative.
2. The `gamma-map` block's settings: the uMap map ID, address, show address, show directions, desktop and mobile images, desktop and mobile aspect ratios (image, 1:1, 4:3, 16:9), Horizon's width options and a maximum width of 120–480 px, with no Gamma-specific defaults. The maximum stops at 480 px because uMap folds its tile credits under its ? control only up to that width.
3. Static output works without JavaScript and makes no third-party request: the art-directed image (lazy outside the first two template sections), a linked `© OpenStreetMap` credit in its corner with no setting to remove it, an optional address line, and Google (`https://www.google.com/maps/dir/?api=1&destination=`) and Apple (`https://maps.apple.com/?daddr=`) directions built from the address (Q03). The credit hides while the interactive map shows.
4. With a map ID and scripting, the whole image is a button marked by a white chip, icon and “Show interactive map” (icon only below 15rem); without an image a text button replaces it. The credit link is a sibling of that button. The active map has a 2rem white close button in its top-right corner to turn maps off; a failure shows its message and Try again below the map, and the image or text button also retries. Status and Try again don't shift the page; an invalid ID hides the controls and the theme editor says why.
5. The iframe sits in a `<template>` without `src`, titled with the address, `referrerpolicy="no-referrer"`, `sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"` and `allow="fullscreen"` only. Its URL is built once on the fixed origin `https://umap.openstreetmap.fr` from a validated ID (`slug_number`) and language (`en`/`fr`), with only zoom and full screen: every optional control, Print included, is set off explicitly, since uMap 3.8 shows “More controls” otherwise, and `moreControl` isn't sent.
6. Each attempt has a 20-second limit (Q03), fails at once when offline, is cancelled with its listeners and timer by turning off, retry or removal, and ignores late events. Automatic loading waits while focus is in the map box and never moves focus unless the focused control disappears; Try again takes focus only after an attempt the visitor started. The status region announces the visitor's own actions and every failure. One page-level controller holds the observer and the permission, `pageshow` and `storage` listeners for all maps.
7. Placements: on the contact page `gamma_business_map`, a 55% column after `gamma_business_details` in `gamma_business_row`, with a 4:3 map up to 480 px; in the footer a square `gamma_map` up to 180 px after `gamma_hours` in `gamma_visit`. Both use the store's uMap map and address, with the address line hidden beside the adjacent text.
8. Static images are previews without uMap's buttons, uploaded to Primary and Gamma-Dev before launch acceptance (Q03, S10); today's `carte-statique-*` screenshots are provisional. `scripts/generate-map-previews.mjs` (see the README) reads the Map blocks of the theme named after the repository and branch, read-only, and saves a 3× lossless PNG of each map at its block's largest box size in `docs/map_previews/`; the block draws it at that size, centred, so narrower boxes crop it as they crop the live map.
9. Accepted limitations: OSM's standard tiles have no high-density version, so previews and the live map show enlarged zoom-14 tiles on 2× and 3× screens; uMap's ? control expands on hover only; without a static image, a map that loads automatically moves the content below it; where the footer column is under 180 px (about 129 px at 1024 px) the map takes the column's width; at 160 px (320 px at 200%) the footer's existing groups are 16 px wider than the viewport with or without maps.
10. **Revamp.** The map sits in a framed 2 px tile on the contact page and in the footer, and Itinéraire is also in the store-links menu (G34). The brief's per-range preview test is T42, below the cut line; today's previews are on Gamma-Dev and reach Primary as a content step.

#### Acceptance criteria

- [ ] Static maps/contact/directions work in both languages, at narrow widths and without JavaScript.
- [ ] No external map request precedes the approved activation condition.
- [ ] Activation, session/multiple-instance behavior, retry, disable and privacy withdrawal follow the agreed policy.
- [ ] Frame title, URL encoding/validation, focus/status and editor lifecycle are correct.
- [ ] Merchant map/dimension/image controls remain usable and do not introduce overflow.

#### Verification

`feature/maps`, against `shopify theme dev -e dev`: checks passed with the seven known Horizon warnings. Chromium passed no-JS output without third-party requests; no map request before a click, an on choice or permission; activation by click, tap, Enter and Space, with the credit link not loading the map; the focus rules; automatic loading, withdrawal, a later grant, remembered choices, turning off from either map and another tab following; the 20 s timeout, Try again, offline and cancellation; removal and reinsertion; an invalid ID; attribute escaping; the loaded map in `/` and `/en` without Print or More controls and with credits under ? at 370 and 343 px; both directions services; sizes of 370×277 (contact), 180×180 (footer) and full width up to 480 px on phones with no overflow at 320–1440 px; axe with no violations; forced colours; CLS at most 0.0005. Previews matched the live embed within 1 CSS px at 480–129 px. Firefox passed opt-out, failure, cancellation, cross-tab, activation, turning off and persistence. Open: theme-editor add/remove/reorder/save and settings changes (needs an admin session); Firefox navigation and Safari/WebKit; back/forward-cache restoration; NVDA/VoiceOver; touch devices and real iOS/Android directions, including an iOS release before 18.4; uploading and selecting the generated previews.

Prototype: `blocks/map-block.liquid` combined static images, dimensions, map ID, Google/Apple directions and a session cookie for all maps; that foundation and the remembered workflow are kept, while double-escaped URLs, untitled frames, fixed widths, unbounded loading and a noscript iframe that bypassed activation were not.

## Phase 6 — Promotions and integrations

### G18 — Campaign data model, lifecycle and theme contract

**Priority:** P2. **Status:** Implemented. **Dependencies:** G02, G03, G06, G10, G12, G14; definitions created by G22's setup step (or a manual setup on Gamma-Dev). **Rows:** S1; built on `feature/scs-data-contract` before the branch table.

Every promotional surface reads one description of a campaign: its offers, who qualifies, what the customer receives and how. STIHL, ECHO and Shindaiwa campaigns mix promotional prices, discounts, dealer gifts, manufacturer claims and in-store offers, and rental or informational campaigns have no products at all. Content is published Shopify data the theme renders without the G22 app, and the lifecycle stops claims at the right moment.

#### Requirements

1. Four merchant-owned metaobject definitions (no `$app:` prefix, so content survives an app uninstall), with public storefront read and translation: `promotion` (the campaign page; publishable, renderable, online-store-capable, URL handle `promotions`), `promotion_offer` (one benefit, its redemption and terms), `promotion_group` (who qualifies and, for gifts, what they receive) and `rental_item` (a reusable card linking to the WordPress catalogue). Products are optional at every level (decisions of 2026-11-08).
2. Fields. `promotion`: `title`, `sponsor` (required reference to the shared, Admin-owned `brand` metaobject), `business`, `summary`, `eyebrow`, `intro`, `image`, `starts_at`, `ends_at`, `paused`, `priority`, `offers` (max 12), `button`, `terms`, `source`. `promotion_offer`: `title`, `summary`, `label`, `details`, `terms`, `how_to`, `benefit`, `redemption`, `funding`, `code`, `action`, `image`, `starts_at`, `ends_at`, `claim_deadline`, `groups` (max 8), `gift_availability`, `gift_quantity_limit`, `gift_supply`, `enforcement_verified_at`, `map_reviewed_at` and `app_config` (the last two app-only; the theme never reads `app_config`). `promotion_group`: `heading`, `note`, `description`, `collection`, `variants_only`, `variants` (max 50), `min_quantity`, `requires_companion`, `requires_collection`, `requires_quantity`, `requires_label`, `staff_confirmed_terms`, `reward_label`, `reward_varies`, `rewards` (max 3), `reward_quantity`, `reward_limit`, `rental_items` (max 24), `link`. `rental_item`: `title`, `url`, `image`, `note`, `catalogue_ref`. Collection metafields: `promotion.promotions` (max 5) and `seo.hidden` (provisional).
3. The authoritative field table (Shopify validations, app checks and Liquid safeguards told apart) is the app repository's `docs/data-contract.md`, machine-readable in `app/contract/g18.ts`; section 6 of [the SCS proposal](scs-redesign-proposal-with-app.md) keeps the theme contract (decision of 2026-11-28). Fixed choices are untranslated `snake_case` values; `financing` is reserved. App-written fields mean the same when staff write them in the emergency fallback.
4. An offer states a benefit (promotional price, percentage or amount off, kit or bundle price, free gift, manufacturer rebate, financing, rental discount or rate, information), a redemption (price shown, automatic at checkout, discount code, supplied by Gamma, manufacturer fulfils, in store, contact us, no action) and its funding (manufacturer program, Location Gamma, shared). Only valid benefit/redemption pairs claim anything; a free gift is never redeemed automatically at checkout.
5. Eligibility lives on groups (Q05): a qualifying collection, narrowed to listed variants only when `variants_only` is set, an optional minimum quantity per entitlement, and a companion set only when `requires_companion` is set. Gift groups carry a translatable gift label, whether the model varies, up to three reward products, a gift quantity, an optional per-order limit (`reward_limit`, separate from the advertised `gift_quantity_limit`) and whether staff must confirm some terms. A variant matching two groups of one offer is invalid. Missing or contradictory scope data suppresses the claim, and translated labels never decide eligibility.
6. Gift offers record whether the gift is guaranteed for every qualifying order (may be backordered) or limited to an advertised quantity, and whether it is backordered now. Gifts are dealer-fulfilled: no cart insertion or reward lines (decision of 2026-11-08).
7. Lifecycle is derived at render time, in this order: unavailable (Draft, archived or deleted), invalid dates (unreadable, or empty or reversed windows), ended, paused, scheduled, live. Start is inclusive and end exclusive, absolute instants authored in the store time zone; blank dates are unbounded, unreadable ones fail closed; the displayed end is the last valid day (Q06). An offer's window is intersected with its campaign's; an offer with a blank end inherits the campaign's.
8. Discount-dependent claims hide `CLAIM_MARGIN_SECONDS` = 1,800 seconds before the end and are held when there is no finite end; the constant changes only with a coordinated theme and app release (Q06, decision of 2026-11-28). Financial claims render only when `enforcement_verified_at` is at or before the evaluation time and not before the effective start (G21, G22). Gift claims follow G20's qualification rules.
9. Cached pages don't refresh at time boundaries, so the browser hides claims at `hide_at` and the app writes a trivial change at each campaign and offer boundary (decision of 2026-11-10).
10. Ended campaign pages show an ended notice without offers or calls to action and are `noindex`, for an app-owned retention period (default 30 days; Q06's defaults await approval). The app owns retention and archival: archiving sets a campaign to Draft and unpublishes its app-created collections; expired discounts stay. Scheduled campaigns under manufacturer embargo disclose nothing before their start.
11. Routes are native metaobject webpages: the index is the `promotions` page (template `page.promotions`) at `/pages/promotions` and `/en/pages/promotions`, campaigns at `/pages/promotions/{handle}` and `/en/pages/promotions/{handle}` (decision of 2026-11-09). Every link derives from `system.url`; `promotions-g18` is retired. A child path matching no entry, or a Draft entry, returns the parent index with status 200 (Liquid can't set statuses), so old paths need redirects.
12. Production cutover, in order: move the `promotions` URL handle from the legacy definitions to `promotion` with Shopify's automatic redirects (which cover only entries published at that moment); add redirects on the French paths, which also cover `/en`; confirm links, redirects, Draft and unknown handles, `noindex`, neutral titles, menu links and `hreflang` in both languages; delete the old `sales_campaigns` and `promo_offers` definitions (not migrated) once the new theme is live (SCS proposal, section 20). G22's setup creates or adopts `promotion` with the `promotions` handle and never changes it.
13. A product's live offers are found through its collections: each eligibility collection's `promotion.promotions` back-link, matching a group only through its own collection's back-link, so nothing scans every campaign. Each offer is evaluated under every live campaign that references it, with all its relevant groups; an offer matched by several campaigns keeps its first record. Records are ordered by priority, effective end, authored offer position and IDs, and carry IDs, positions, claim, `hide_at`, end, priority and the quantity, companion and staff conditions. A missing or invalid link, reference or collection gives no claim.
14. Bounded or suppressed: list ceilings of 5 campaigns per collection, 12 offers and 8 groups, at most 12 group references per campaign across its offers (G22 blocks saving above it; lookups suppress such a campaign), 50 product collections, and a per-call budget of 30 campaign references, 8 campaigns, 50 offer references and 200 group references. Exceeding any suppresses the whole lookup; each list reserves its ceiling before loading and counts its real length after. The cart shares one lookup across its lines (Q05, decision of 2026-11-10).
15. Verified Liquid limits: 50 iterations per loop, 250 entries per paginated page, 1,000 entries per metaobject type per render, 20 handle lookups; `product.collections` excludes collections not on the Online Store but includes `seo.hidden` ones. Past 1,000 unique entries of a type, a list iterates as empty without any error, so a list whose `size` is positive but which yields nothing must suppress. Reading `size` or `count` doesn't load entries. The index paginates by 250 and never re-fetches by handle.
16. Deleted variants drop out of variant lists (an emptied list blanks the field and the group is invalid); an unpublished companion collection reads as blank (invalid group); Shopify omits Draft and deleted list references and rejects a list that names an entry twice. French images and URLs are translations of the same fields (P-TR passed).

#### Acceptance criteria

- [ ] Definitions, validations, translation and storefront access match the contract on Gamma-Dev and Primary.
- [ ] Every lifecycle state and boundary produces the approved presentation in both languages.
- [ ] Every researched manufacturer offer, a rental campaign with cards and a product-free campaign can be expressed without workarounds.
- [ ] The lookup is bounded, fails closed on missing data and agrees with the discount targets.
- [ ] Native bilingual routes, index assignment and enumeration limits are verified.

#### Verification

`feature/scs-data-contract`: static checks and a desk check of the fixture matrix against the snippet rules; the lifecycle, offer and lookup rules were then rendered through G19 and G20.

S1 (Gamma-Dev, 2026-11-10, after the read-only preflight A0; disposable entries and theme since deleted). P-B: the 50/51 offer-reference boundary and the 30-link budget suppress as specified; hidden collections appear in `product.collections`; deleted variants shorten or blank lists. Cost (`shopify theme profile`, medians): one campaign with two offers added 9.4 ms in French and 10.1 ms in English, 6.1–6.2% of a product page's Liquid render, within 10%; at the per-call ceiling 62–68 ms, 35–39% slower; a 10-line cart with eight linked lines went from 89 to 112 ms (about 26%), and ten lines at the ceiling took 478 ms. That led to the shared cart lookup, settled before T5; the targets remain Q22. Caching (P-D): an Admin change reached cached pages within 30 seconds, but with no change pages kept their pre-boundary state for 21–24 minutes and cache entries lived 33–35 minutes, so a no-JavaScript view could show a claim about 35 minutes past `hide_at`. Gamma-Dev is password-protected; Primary's cache may differ. P-TR passed; P-PRE failed (the editor can't preview Draft campaigns), so the editor preview became T33 under G19. On variant change a section-rendered block swapped by a `shopify:product:select` listener, as G08's is, showed the right records (G20 relies on it). The storefront rate-limited after a few hundred requests.

Route migration on Gamma-Dev (2026-11-10): complete; the handle is `promotions`, redirects cover old French and English paths, and unknown, Draft, paused, scheduled and ended pages behave as in requirements 10–11. Open: everything on Primary (definitions, the cutover and its redirects), the cache delay at real boundaries, and Q22's targets.

Prototype: `sales_campaigns` and `promo_offers` definitions, SCS lifecycle and URL helpers and `templates/page.promotions.json`; the routes and index are kept, while the inclusive end, the `end + (end - start)` detail grace, the required collection, the uneven grouped membership and the unused `banner_priority` were redesigned.

### G19 — Campaign pages and index

**Priority:** P2. **Status:** Implemented (campaign pages and visual refinement Stages 1–5 implemented and rendered on Gamma-Dev; the wording, legal and manufacturer reviews are open). **Dependencies:** G10, G12, G14, G18. **Rows:** S2 (Stage 0), T1–T3 (Stages 1–3), T4 (Stage 4), T6 (Stage 5), T22, T33 (with G20 and G22), T41 (revamp); the pages built on `feature/scs-campaign-pages` and `feature/scs-sponsor-brands` before the branch table.

Customers browse promotions and understand offers a price badge can't explain. A manufacturer campaign can hold several offers with different products, gifts and redemption routes, each needing its own explanation, qualifying equipment and terms; rental and informational campaigns need equally clear pages without products.

#### Requirements

1. **Pages and index.** One generic metaobject template (`templates/metaobject/promotion.json`) and native product cards configured once in the theme editor; no campaign-specific templates or campaign content in theme JSON. States, claims and `hide_at` come from G18 with one evaluation time per render; links come from `system.url` and the index page. IDs are scoped by section and offer.
2. The index (`page.promotions`) lists live campaigns grouped by business (equipment sales, rentals), each group sorted as a whole by priority, end (open-ended last), title and handle, with an empty state; optional "Coming soon" and "Recently ended" groups stay off. It reads campaign-level fields only, from one `paginate … by 250` block, never resolving offers and groups; it shows 24 cards per page with numbered buttons and a hash per page, lists every campaign without JavaScript, and above 250 published campaigns falls back to Shopify's pagination with an editor warning.
3. A live campaign page has a back link to the index, a hero (sponsor badge, eyebrow, title, artwork in the current language, dates without times with the end as the last valid day, the offer count from two offers, summary, introduction, the red primary link to the offers, the merchant's HTTPS button as a secondary button and the official source as a text link), an offer overview from two offers, an h2 section per offer whose claim isn't `none` (a gift offer also needs a valid product group), campaign terms and a closing "all promotions" button.
4. Each offer section shows its label, title, summary, artwork and details, a facts list of its conditions, a notice matching its redemption, inline terms, and each valid qualifying group as a labelled grid; invalid groups are skipped. A list naming the same offer twice is impossible, and a repeated offer shows once; a group reused by a later offer renders its cards in full.
5. Every product in a group renders through Horizon's product card with the collection template's blocks, swatches included, so it follows the card's settings and Horizon updates (decision of 2026-11-11). Collection-wide groups show a bounded number of products and a "see all" link to the native collection; variant-limited groups show only products still in the collection. When only some variants qualify, the card shows the first listed one (image, price, badges, link, and Quick Add adding that variant directly), without swatches; the section passes the group as the card's closest `promotion_group` and the product as a parameter. The marked Horizon changes are those README's "Updating Horizon" lists.
6. A variant-limited card names its variant on a muted 13 px line under the price, 5.74:1 on the card's white, and in its link's accessible name; links to other listed variants ("Aussi : …" / "Also: …") follow 4 px under the card only when there are some. Reading order: title, price, variant, other variants (T22, decision of 2026-11-12).
7. No card shows an offer tag, struck price or percentage unless Shopify's own price does; in-store and code offers with product cards state that displayed prices are current prices.
8. A page stops cards at 60 and lists the remaining items as links (lists print in runs of 50).
9. Rental cards accept only an HTTPS URL on the current language's configured rental address (no French address on English pages), independently of the rental-search toggle, and reuse G14's presentation and URL checks. They show no prices or rates; a rental group with no valid card is omitted with its heading.
10. Free-gift offers name the gift and the qualifying equipment, state conditions and exclusions, explain that nothing goes in the cart and that Location Gamma supplies the gift with the order, and carry the backorder and limited-quantity statements (G20 wording); never implying checkout insertion. Financial offers show native prices and "Applied automatically at checkout" or "Use code … at checkout", only after G21/G22 verification. Manufacturer-redeemed offers show steps, deadline and an HTTPS claim link; in-store offers show store contact and hours links, and `contact_us` offers their own lead-in and sentence.
11. Post-sale claims: after a campaign's or offer's purchase window ends, a manufacturer-redeemed offer with a future `claim_deadline` keeps only its claim (deadline first and bold, the purchases it covers, steps and claim form) until the deadline, its purchase window validated apart from the live gate (SCS proposal, section 6, adopted 2026-11-09). Ended pages show it between the ended notice and the index button; live pages show it after the offers. A claims heading hides once its last claim is hidden.
12. Scheduled, paused, invalid, ended and unavailable views have an h1, a neutral notice and a button to the index, and are `noindex`. Scheduled, paused and invalid campaigns share one neutral wording and get a neutral title, description and social preview without their image, through a marked Gamma change in `snippets/meta-tags.liquid`.
13. The loaded-page guard hides offers, overview rows, the hero count, claims, index cards and callout items at their `data-gamma-hide-at` instant.
14. A collection-page callout before the products on the six collection templates lists the collection's live campaigns from `promotion.promotions` (at most 5). Promotion-only eligibility collections are published to the Online Store, hidden with `seo.hidden` (they still resolve on campaign pages), and skipped by Horizon's collection list (README). Manufacturer pages contain only that campaign's products.
15. Sponsors are entries of the shared `brand` metaobject (`promotion.sponsor`); the badge shows the translated `name`. Fill: `settings.color_palette.brand` when `use_theme_brand_color` is true, else `badge_color`, else an outline in the text colour; filled badges take black or white text, whichever contrasts more (at least 4.5:1 for any colour). Measured: STIHL black 7.61:1, Shindaiwa white 6.44:1, Location Gamma (`#ee2622`) black 4.94:1. A missing, Draft or wrong-type Brand renders nothing; `logo` is reserved. The theme holds no Brand IDs, handles, names or colours.
16. Dates: the first of a month is « 1er » in French through a locale string, and a single-day period is stated as that day (« Le 9 novembre 2026 seulement », « effectués le 9 novembre 2026 »).
17. Horizon sets `scroll-behavior: smooth` unconditionally (reported upstream behaviour); the campaign section turns it off under a reduced-motion preference without changing a Horizon file.
18. **Editor preview (T33).** Only in the theme editor, a paused campaign renders in full, as at its start when that's still ahead, under a "Paused: preview only" notice (Plan B, since P-PRE failed), showing only offers that would be public; financial claims keep every gate. Public views, the index and product notices are unchanged; the editor's diagnostic codes are separated by ", ".
19. **Stage 1, foundations.** Scoped `--gamma-*` tokens and type roles; the campaign title 56 px from 1000 px (Horizon's fluid H1) and 36 px on phones, offer titles 32/26 px, group headings 24/20 px, terms headings in the label role (12 px bold), 16 px summaries and the lede (Q15); fully visible HTML fine print under label headings, never only inside artwork; one notice shell with G08's geometry and the panel tint G08 and G11 use. Defects fixed: the gift icon sits beside its heading in Gamma Red; no "Default Title" (the eligible-variant line shows only with more than one variant); singular limited-quantity wording; the gift named once; theme badges on variant cards; empty rental groups omitted; heading order unchanged.
20. **Stage 2, cards and grids.** The collection grid: 250 px minimum, 24 and 16 px gaps, two columns with a 12 px gap below 750 px, inside the page margin on phones (decided 2026-11-10). From 1200 px a group of five or more cards has a 264 px label rail (count, heading, conditions, note, "see all") beside its grid; smaller groups, and every group below 1200 px, stack the label above a grid identical to collection pages (Q15). The shared rental card shares class names and media rules with rental search: the image in the product cards' shape (4:5 white box until G26, 2026-11-21), the name and a visible rental-catalogue line, one link over the card whose name adds the new-tab notice. Adjacent rental groups are separated by a 12% Coal hairline, without panels. The dealer campaign stays under 3,800 px tall at 390 px.
21. **Stage 3, artwork and badges.** One badge per card or hero, never also in the text, over the artwork's top-left fully inside it: 12 px inset on index cards and phones, 16 px in the hero; 2 px Paper keyline and soft shadow; an uncoloured Brand gets an opaque Paper plate with Coal text over artwork and its outline inline. Badge radius 14 px, padding 4 by 10 px, 13 px bold, wrapping to two lines, not interactive. The hero is a Concrete panel beside a white tile holding the artwork uncropped (between 4:3 and 16:9), loaded eagerly, first below 990 px; without artwork the badge sits above the eyebrow. Index: one to four columns (750, 990, 1200 px), each group heading with a quiet count above a rule; cards with a 3:2 tile, the badge, title, three-line summary, last day (« Jusqu’au … » / "Through …", or "See the promotion" without an end) and an arrow; a neutral Concrete tile without tint from 750 px and a slim band below (omitted without a badge either); the first card of the first live group is a two-column feature card from 750 px, with no featured field; the whole card is the link and hover underlines the title.
22. **Stage 4, offer anatomy.** The red "Voir les offres" / "See the offers" button, the only red primary in view, leads to the overview (or the only offer) from 750 px and is hidden on phones, where the overview follows the hero. Overview rows (icon, label, title, at least 72 px) jump to their offer and focus follows. Each offer has a label chip with an icon from its `benefit` (gift, price tag or information; no chip without a label) and a facts list (`dl`) beside the notice from 990 px, above it below: the offer's own period when it differs, a backordered gift, a limited quantity and the group's conditions. An offer's only group gives its gift to the notice (each published reward's linked image, then the label once, with a quantity above one) and its conditions to the facts; with several groups each names its gift beside it. Every notice has an icon; the in-store notice has a store icon, a lead-in and a secondary contact button. A minimum quantity on a non-gift offer doesn't say "for each gift". Touch targets are at least 44 px on phones.
23. **Stage 5, states and callout.** The state views above use the shared shell with an information icon; ended pages show no prices or cards. The empty index shows a notice and Horizon's "continue shopping" button. The callout is one compact `aside` (« Promotions en cours » / "Current promotions") with a price-tag icon and one flowing line per campaign: badge, underlined title, last day; under 110 px at 390 px with one campaign, and gone when its last campaign ends on a loaded page.
24. **Revamp.** Promotion cards take the product card's frame (G25) on the index, campaign pages and home page, Brand badges the 2 px shape; the pages otherwise take the new tokens, with their own refinements in T41.

#### Acceptance criteria

- [ ] Index, campaign pages, offer sections, gift panels, redemption panels and rental cards render correctly in both languages for the STIHL, ECHO, rental and informational fixtures.
- [ ] Gift panels state the gift, conditions and backorder statement without implying cart or checkout insertion.
- [ ] Financial claims appear only when verified; native prices match Shopify.
- [ ] Native cards, Quick Add, no-JS links and theme-editor settings work; IDs are unique.
- [ ] Ended, scheduled, paused and unavailable views, accessibility, long French copy and responsive layouts pass rendered review.
- [ ] Qualifying products use native cards on the collection grid, two per row below 750 px; groups of one to four cards match collection pages exactly, and groups of five or more use the label rail from 1200 px; a variant-limited card is the native card showing the first qualifying variant, whose Quick Add adds that variant, named beneath it; a reused group shows its cards in full; no card implies an unapplied discount.
- [ ] Rental cards match the rental-search card without prices and link to the rental catalogue in both languages; rental groups are separated by hairline rules, without panels.
- [ ] Sponsor badges overlay campaign artwork once per card or hero at the specified insets, with keyline, shadow, unchanged Brand colours and text contrast, and the Paper plate for uncoloured Brands; long French names wrap at 320 px; cards without artwork show the neutral tile or slim band, and a hero without artwork shows the badge inline; a missing or Draft Brand shows nothing.
- [ ] Heading roles (campaign title 36 px on phones), the overview from two offers, the red hero button from 750 px only, offer facts and notices, fine print, the feature card and quiet states follow the visual design language in French and English at 320, 390, 768 and 1440 px.

#### Verification

`feature/scs-campaign-pages` and `feature/scs-sponsor-brands` (Gamma-Dev, 2026-11-09): Shopify enforced 12 offers and 8 groups; the routes, `/en` in `system.url`, the language switch, Draft list omissions, the Draft URL returning the index, and translated file, URL and link fields (Translate & Adapt) behaved as specified. Rendered in both languages: 60 cards on the 12-offer, 8-group campaign; a verified financial offer with a blank end hid 1,800 s before the campaign end while unverified and open-ended ones stayed hidden; all state views and `noindex`; the claim view; index order over 57 campaigns and pagination; Quick Add, the guard, the callout and the collection filter; badges in both languages at 320–1440 px. Theme Check then had the two `OrphanedSnippet` warnings expected until G20. Accepted then: Horizon's 20-collection limit still counted hidden collections.

Design review (2026-11-09, `125a83e`): its six defects and layout findings became Stages 1–5. S2 (Stage 0, 2026-11-10 and 11-11) added the Gamma-Dev fixtures (French rental addresses, back-links, three-offer, ended-claim, scheduled, paused, gift-kind, offer-kind and invalid-window campaigns); the artwork's own top-left text sits under the badge.

T1–T3 (`645dcec`), T4 (`d78593f`) and T6 (`451262d`), each rendered in French and English at 320, 390, 768 and 1440 px (1024 for grids) and 200% zoom, every stage check passing, then re-rendered from S2's fixtures on 2026-11-11. T22 (`dea217b`) rendered at 320, 390 and 1440 px; the "also" line, the several-groups layout and the empty index only through temporary local changes. The 2026-11-11 corrections were rendered at 320–1440 px and 200% zoom on 2026-11-27 (`09af108`). T33 rendered publicly and in forced design mode, and passed in the real editor (Chris, 2026-11-30).

Open: Chris's review of the proposed wording (Q16): the eligible-variant line, product and rental counts, rental-catalogue line, current-price lines, index count and last-day line; the back and closing links, offers button, offer count, overview heading, six facts labels, in-store and contact lead-ins and sentences, the non-gift quantity condition; and `dates.on`, `dates.first_day` and `post_sale.on`. Legal review of gift wording (Q12), manufacturer confirmations (Q13), the cache delay at real boundaries (P-D), Q22's targets, screen readers, browsers other than Chromium, other colour schemes, the theme editor beyond T33, the cart drawer and keyboard checks of 2026-11-27, an offer with its own artwork and the plate over real artwork (no fixtures), and T41.

Prototype: `sections/scs-sales-index.liquid`, `sections/scs-sales-campaign.liquid`, campaign-card and rich-text snippets and campaign templates; the offer presentation is kept, while membership, limits, links, unlinked call-to-action text, handle reloads and conditional pagination were redesigned.

### G20 — Product and cart promotional notices

**Priority:** P2. **Status:** Implemented (rendered on Gamma-Dev from store fixtures; the wording, the legal review and the performance targets and worst-case limit (Q22) are open). **Dependencies:** G07, G08, G09, G11, G18; G19 for the offer-conditions pages the notices link to and for the notice shell and wording roles of its visual refinement (stages 1 and 4).

#### Purpose

Explain a relevant offer while the customer is deciding whether to buy, and again beside the qualifying item in the cart, even when they arrive directly from search or an external link. Dealer-supplied gifts are not visible in the cart or checkout, so the notices must say what the purchase earns and lead to the offer's conditions — and must never claim a gift is earned when the cart does not prove it.

#### Expected behaviour and functional requirements

- A notice says only what a customer needs at a glance and links to the offer's conditions on its campaign page, which state everything that applies to every gift (decided by Chris, 2026-11-11; this replaces the earlier requirement that every gift notice carry the supply, backorder-delay and contact statements).
- On product pages, show live offers that apply to the displayed product and selected variant (up to a configurable number, default two), each with its last day and a link to the offer's conditions.
- A gift notice has a short lead label from the theme ("Free item:" / « Cadeau : »), the gift and its quantity, and its state: earned, conditional on a stated quantity or companion purchase, or to be confirmed by staff ("Free item, to be confirmed:" / « Cadeau à confirmer : »). A gift that is currently backordered adds a short marker ("(backordered)" / « (en rupture) »). It doesn't repeat the supplier, the general backorder delay, the limited quantity, the gift model or the campaign's title, all of which are on the campaign page. Never use "while supplies last".
- Other notices lead with the offer's title, followed only by how the offer is received when that takes an action or happens elsewhere (automatic at checkout, a code, a manufacturer claim, in store, contact) and by a quantity or companion condition.
- Under each qualifying cart line, show the gift notice when the whole cart satisfies the group's conditions: entitlements are the qualifying units divided by the minimum quantity, limited by the companion units when a companion set exists, multiplied by the gift quantity and capped by the per-order limit. Multi-line conditions show the full notice under the first participating line and a short "counts toward" note under the others. Until the cart proves the gift, the notice states the condition.
- Recommended wording (subject to legal review, Q12, which now also has to confirm that the stated quantity of a limited gift and the possible delay may be left to the conditions page): "Free item: {gift}" / « Cadeau : {gift} »; "Free item: {gift}, with 2 eligible items" / « Cadeau : {gift}, à l’achat de 2 articles admissibles »; "Free item, to be confirmed: {gift} (backordered)" / « Cadeau à confirmer : {gift} (en rupture) ».
- Nothing is added to the cart, no line properties or attributes are written and no financial discount is implied for a gift.

#### Appearance and placement

Follow the visual design language. Place the product-page block in the product header after the battery-system row and before the option picker, as a compact notice in the shared shell: an icon for the kind of offer in Gamma Red, a bold first line naming the benefit, then the end date and a link to the offer's conditions on one line of 12 px text, visibly smaller than the notice's 14 px text. The notices carry no sponsor badge, chip, struck price or percentage, stay quieter than the G08 availability notice and never move the purchase controls; text-only output must look intentional and long French copy must reflow. In the cart, render the gift notice as the inline line variant inside the line's details immediately after the G08 availability line, with a gift icon, so it is visibly associated with that line, its conditions link following the text at 12 px, underlined; other participating lines show the short "counts toward" note without an icon. It adds no cart-wide summary message and never sits beside G11's ship-together notice.

**Revamp.** The notices keep their content, order and behaviour in the 2 px shell (G25).

#### Technical requirements and compatibility

Resolve product-page offers through G18's bounded collection lookup (`gamma-promotion-lookup`); resolve its records by position, confirm their IDs and apply the product notice limit after resolution. The cart shares one lookup across its lines (approved 2026-11-10): a first pass gathers the distinct campaigns linked from every line's collections, in line order, and evaluates each campaign, offer and group once; a second pass matches every line against those results, counts entitlements and renders notices. A cart render loads at most 8 campaigns, each with at most 12 group references across its offers, so a render stays far below Shopify's 1,000 unique entries per metaobject type. A line linked to a campaign past the eighth, or to a campaign above 12 groups, shows no claim, while every other line still renders. Count a line in both the qualifying and companion sets toward the qualifying set only. Shopify silently empties a list that crosses the per-type limit, so a list whose size is positive but which iterates nothing suppresses the claims that depend on it. The cart notice is Liquid inside the native cart sections, rendered from `snippets/cart-products.liquid` after `gamma-availability-line`, so it re-renders with every quantity change, removal, Quick Add and drawer or page update and works without JavaScript; no second cart-state owner, client controller or Horizon JavaScript change is added. The product block re-renders through G07's native variant updates. A small known-expiry script hides time-limited notices on cached pages; Shopify's next render is authoritative. The wording must stay consistent with G11's ship-together notice (orders with delayed items ship together once everything has arrived). Order notes, discounts, totals, accelerated checkout and checkout handoff are unchanged. Proposed performance targets: the product-page lookup adds at most 10% to the page's median server render time, and cart notices add at most 10% to the render of a 10-line cart. S1 measured both (recorded under G18): a typical product page meets its target, while a 10-line cart that repeated the lookup for each of its eight linked lines took about 26% longer, which led to the shared cart lookup. It had been estimated that a cart with one or two campaigns would meet the 10% target and that a cart at the 8-campaign, 12-group limit (about 200 entries) would render roughly 60–70% slower. T5 and the performance stage measured otherwise (recorded below): one gift campaign of four offers already adds about a quarter to a third to a 10-line cart's render, and a cart at the limit renders about five times slower than one without campaigns. The targets and the worst-case limit are open (Q22). No storefront path calls the app or the VPS.

#### Edge cases and quality

Cover a product alone versus incomplete multi-product conditions, quantity changes across the threshold, several qualifying lines, a product in two offers, ECHO tier kits as variants, ambiguous kits, variable rewards, gifts marked backordered, expired or paused offers on loaded pages, carts with more than 50 lines, mixed qualifying and ordinary lines, and backordered qualifying products alongside G11's notice.

#### Acceptance criteria

- [ ] Product and cart notices match actual eligibility for every fixture, including incomplete and staff-confirmed cases, in both languages.
- [ ] No notice implies that a gift is in the cart or applied at checkout, and none contradicts G11's notices.
- [ ] Notices update with variant, quantity and line changes in the drawer, page and Quick Add, and render without JavaScript.
- [ ] Placement, accessibility, mobile layouts and long French copy pass rendered review; lookup cost stays within the agreed budget.
- [ ] Notices use the shared notice shell and inline line, show end dates without times and no sponsor badge, and pass review in French and English at 320, 390, 768 and 1440 px beside the G08 and G11 notices.

Local implementation (`feature/scs-promotion-notices`). Product page: the `gamma-promotion-notices` theme block (in `templates/product.json` after the battery-system row; setting: one to three notices, default two) renders `snippets/gamma-promotion-product-notices.liquid`, which calls `gamma-promotion-lookup`, reaches each record's entries by position (a reference list has no index access in Liquid, so each is reached by a one-step loop), confirms the four IDs and applies the limit after that. Each notice is the shared shell with the benefit's icon, a bold first line, the redemption sentence and one small line with the last day and a link to the offer's conditions; it has no badge, price or percentage and hides at the record's `hide_at`. To stay quieter than the G08 notice, the block sets its notices at the small text size with less padding, a smaller icon and tighter rows than the shell's default (the theme's paragraph size is currently that same 14 px, so today the difference is the padding, icon and spacing). Financial, in-store, contact, manufacturer and information offers lead with the offer's title; a quantity, companion or staff condition adds its sentence. Gifts use `snippets/gamma-promotion-gift-notice.liquid`, shared with the cart: the label, the gift and its quantity, the quantity or companion condition when the group has one (a product page can't know the cart), the "to be confirmed" label for staff-confirmed conditions and the backorder marker. The block's element is always present and takes no space when empty; `assets/gamma-promotion-notices.js` swaps its notices from the section response on Horizon's product-select event, hiding the previous variant's claim while the new one loads, and without JavaScript the page shows the notices of the variant in its address. Campaign pages gain a stable `#offer-{id}` anchor in each offer for these links, because a notice can't know the campaign section's ID; its scroll margin adds the offer's padding and rule, so a link stops with the offer's top rule just below the header, as an overview row does.

Cart: `snippets/cart-products.liquid` (a reported Gamma change in a Horizon snippet that Gamma already changes) renders `snippets/gamma-promotion-cart.liquid` once before its lines and prints each line's notices after `gamma-availability-line`, so they re-render with every native cart update and without JavaScript; no cart state, line property, attribute or Horizon JavaScript is added. The first pass walks at most 50 lines, reads each product's collections once, records every (campaign, collection) back-link and evaluates each of the first 8 distinct campaigns once with `snippets/gamma-promotion-cart-campaign.liquid`, which gives records only for a live campaign with at most 12 offers and 12 group references whose lists all iterate. The second pass matches lines to group records (through the group's own back-linked collection and its variant list), counts qualifying and companion units across the whole cart, and derives entitlements as specified, with a line in both sets counted as qualifying. The first qualifying line of a group gets the full notice as the shell's inline line with the gift icon; other qualifying and companion lines get "Compte pour l’offre de cadeau : …" without an icon. A line in an invalid group's collection, or eligible for two groups of one offer, gets no claim from that offer, as on product pages, and an offer shared by two campaigns belongs to the first of them that one of its groups' collections links back to; a cart of more than 50 lines gets no notices. `gamma-promotion-lookup` now also drops a campaign above 12 group references and suppresses when a list with a positive size iterates nothing. `assets/gamma-hide-at.js` is loaded with the cart and the product block and re-checks when notices arrive with a variant or cart update.

New wording, proposed and awaiting review (Q16; gift wording also Q12): the 11 `gamma_promotion.notice` strings, rewritten on 2026-11-11 for the shorter notices. Theme Check reports the seven known Horizon warnings (the two `OrphanedSnippet` warnings are gone); JavaScript checking and whitespace checks pass. Rendered on Gamma-Dev (2026-11-10, `shopify theme dev` on development theme 190121214188, shop 81927143660) in French and English at 320, 390, 768 and 1440 px, with no Liquid errors or horizontal overflow, including at 200% zoom: products of `gamma-dev-platform-b18` show the two in-store offers of `s2-fixture-active-tool-days` (the second with its two-item condition) and products of `stihl-as-system` its STIHL offer, after the battery row and before the divider and picker, above the G08 notice; a variant change on the two-variant drill hides, then restores the notices for the new variant; the conditions link shows keyboard focus and opens the campaign page at that offer (offer top at 106 px under a 105 px header at 1440 px, and at 60 px under 59 px at 390 px); real carts of five and ten lines without a gift offer render with no notices. Before the fixtures of 2026-11-11 no gift notice could render from store data, so the cart's wordings and counting were first checked through temporary local changes with synthetic records, among them a copy of a gift's records under an unlinked campaign, placed first, which didn't stop the notice. Rendered from store data on 2026-11-11 with those fixtures (G19, Stage 0), in French and English at the four widths and at 200% zoom, with no Liquid errors or overflow. Product pages: a gift earned alone, by quantity (with the gift-model statement), with a companion and with both under staff confirmation and a limited quantity; the staff-confirmed, backordered, limited gift of `g19v-stihl-battery-bonus`, whose French notice is the longest at 223 px tall at 1440 px and 262 px at 390 px; the price-shown, automatic, code, manufacturer, contact and information offers; nothing for an offer whose own period has ended; the best two of a product's three offers; and a variant change on a two-variant saw swaps a gift and a discount notice for the other variant's conditional gift, which the address alone also gives without JavaScript. Cart: the staff-confirmed, backordered, limited notice under the first listed set, the short note under the second and nothing under the unlisted battery; an earned gift capped by its limit per order (three saws, two gifts); the quantity, companion and combined conditional wordings, which become the earned or "may qualify" wording once the cart meets them; the short note twice under a battery that completes two offers (one companion unit counts toward every offer that requires it, a business rule to confirm); a quantity change across the threshold and a removal follow through native updates on the page, as do an add from a product page and a removal in the drawer; the open drawer shows the notices unclipped at 1440, 390 and 320 px; and a cart of 50 lines shows its notices while one of 51 shows none. Horizon's cart removes the underline from links in a line's details, so the conditions link in a cart notice looked like plain text; the shell's line variant now sets the underline itself, and the link shows keyboard focus. Shorter notices and text sizes (2026-11-11): the last day and the conditions link weren't smaller than a notice's text, because the paragraph size and `--font-size--sm` are both 14 px and because Horizon's `.cart-items__details *` rule gave every element in a cart line's details one size, which a nested element couldn't undercut. That rule in `snippets/cart-products.liquid` now sets the size on the details cell, to be inherited (a reported Gamma fix to Horizon 4.4.0 behaviour, marked in place, to review at each Horizon update); the only other element it affects is the compliance-disclosure tooltip beside a line's title, whose 1em box follows the title's 16 px, which no fixture could render. Rendered from store data in French and English: every element of a line's details still computes to 14 px, the title to 16 px, and the link to 12 px, underlined, on the cart page and in the drawer; product notices show 14 px text over a 12 px line. Lines at 390 px: the staff-confirmed, backordered gift of `g19v-stihl-battery-bonus` takes two lines of text in the product block (83 px tall, from 262 px) and in the drawer, and three (French) or four (English) on the cart page, whose details column is 178 px wide; an earned gift takes two lines on the cart page, and gifts conditional on a quantity or a companion take three to six there, because the companion label is the merchant's. The two-line target is therefore met in the product block for gifts without a combined condition and in the drawer, and not on the phone cart page; moving cart notices to a full-width row would need a further change to Horizon's cart markup, which wasn't authorized. Performance (targets unchanged, criterion open). Product pages, median of seven profiles: with three linked campaigns and five offers (the GTA 26 set) the lookup takes 14.4 ms and the whole block 19.1 ms, 9.7% and 13.3% over the page without them; with two campaigns of twelve offers and twelve variant-limited groups (the A38) they take 37.6 ms and 43.6 ms, 25% and 30% (on 2026-11-10 a product with two campaigns and three offers gave 10.1 ms and 15.0 ms, the block 9.9% over the page without it). Cart section server render, median of 14 samples on 10-line carts: 68.5 ms with no linked campaign, 86 ms with one gift campaign of four offers (26% more) and 99 to 105.5 ms with a second campaign of eight other offers (45% to 54% more); the earlier cart of three campaigns with three offers and no gift took about 9% more. At the limit, with eight measurement campaigns of twelve gift offers and one variant-limited group each (200 entries): 58 ms unlinked, 98 ms with one such campaign, 193 to 201 ms with four, 310.5 ms with all eight when no line qualifies and 338 ms when every group gives a notice (96 notices, against 59 ms unlinked), about five to six times the unlinked render where 60–70% more was estimated; groups listing 20 variants in place of one changed the four-campaign figure little (206 ms). The cost follows the number of offers and groups, at roughly 2 to 3 ms for each pair. Performance stage (2026-11-12, `feature/scs-performance`, on the corrected stack; each change proven by byte-identical HTML on 31 fixture pages and the fixture carts in both languages, and by identical raw lookup records for seven products): line-level profiles put the cost in Shopify itself, not in the theme's logic. Resolving a variant-limited group's list of variants takes about 1 ms the first time anything reads it, whether that is an emptiness test, `count` or `map` (11.8 ms of the 33.8 ms the cart spends on a campaign of twelve such groups, and 10.5 of the 13 ms of group checks on the A38's product page); the rules need that list, so it can't be avoided without changing them. Seven changes were written and measured. Kept: the cart passes over a non-gift offer before evaluating it (about 1 ms less for a campaign of eight such offers, 6.0 to 4.4–5.3 ms in profiles; below the noise of cart timings). Measured and dropped for no gain: reading the variant and reward lists once and only when set, evaluating each campaign-page offer once (about 1.5 ms on a 124 ms section), rendering the lookup's group helper only for groups whose collection holds the product, skipping unlinked collections in the lookup's second pass, skipping cart records whose collection no line is in while indexing line data once (345 and 348 ms at the limit: matching lines to records is not where the time goes, contrary to the earlier estimate of 50 ms), and rendering the notice tokens once per cart (341 against 352.5 ms, within noise). Figures on the corrected stack, medians of seven profiles: product page with three campaigns and five offers 163.5 ms, the lookup 15.4 ms and the block 19.9 ms; with two campaigns of twelve offers 170.3, 33.5 and 38.4 ms; campaign pages 160.6 to 216.8 ms, of which the section is 71.6 to 123.9 ms, mostly Horizon's product cards; ended and invalid views 119.4 and 100.2 ms; the index 139.1 ms (section 27.5 ms); a collection with a callout 332.5 ms (callout 18.2 ms). Cart section, medians of 14 samples on 10-line carts: 64 ms with no campaign, 85 ms (93 ms in a second run) with the two fixture campaigns, 65.5 ms for the drawer, and at the 8-campaign limit 345 ms when every group gives a notice and 303.5 ms when none does. Client side, nothing was found that changes neither markup nor behaviour; campaign cards fetch images about 2.8 times wider than they are shown at 1440 px (1.1 on collection pages), because Horizon's card sizes images from section settings the campaign section doesn't have, and Horizon loads every card image eagerly: both are left for a decision. So one gift campaign of four groups already exceeds the proposed 10% cart target, and a product page reaches its target at about five offers; the targets and the worst-case limit both need a decision. The measurement entries (`t5-worst-c1` to `t5-worst-c8`, with 96 offers and 96 groups) stay on Gamma-Dev with their campaigns in Draft and no back-link. Not covered: screen readers, browsers other than Chromium and the theme editor.

Notice height on a variant change (T23, `fix/promotion-notice-height`, `02a2c4c`, decided 2026-11-12). Measured on the A38 (14 selections, 2 s apart, 1440 px): the notices are hidden 10 ms after the click and appear in the same task as the new price, a median of about 590 ms later, because both wait for Horizon's full-page response (`?option_values=`, about 410 kB, `no-cache, no-store`, fetched again for every selection; median TTFB 517–558 ms through the preview, of which Server-Timing processing about 300 ms); profiles put the notice block at 35–44 ms of a 188–203 ms page render. The block collapsed while loading, so the purchase controls moved twice per selection (up about 154 px, then back). `assets/gamma-promotion-notices.js` now keeps the block's height while the previous notices are hidden, and releases it when the latest selection's response is handled: the controls moved once in each of 14 A38 selections, not at all in 8 drill selections whose two notice sets have the same height, and once when the new variant had no notices (a temporary local change, reverted), where the block collapses. The previous claim still disappears at once; the no-JavaScript render, the stale-response guards, `hide_at` and the absence of a live region are unchanged; two selections 80 ms apart end on the second variant with its notices and no held height. Deferred option: a small notices-only section requested beside Horizon's own request (a section-only render answered in a median of 244 ms against 517 ms for the page) and prefetched on hover, focus or touch would show notices before the price; it was set aside on 2026-11-12 in favour of the held height. Evidence: `gamma-scs-handoff/design-review/2026-11-12-57334da-notice-height/`.

#### Prototype reference

`blocks/scs-product-sale-banner.liquid` called `snippets/scs-banner-content.liquid`. It scanned collection/offer membership and chose the earliest finite end; an initial sentinel prevented open-ended-only campaigns from winning. Winner selection preceded usable-copy checks, and image selection was partly coupled to offer description. Existing copy/media/CTA fallbacks explain the intended feature; these defects need independent correction. The prototype had no cart notices.

### G21 — Financial promotions and dealer-gift operations

**Priority:** P2; required before enabling financial or gift claims. **Status:** Planned. **Dependencies:** G11, G18, G20, G22; approved commercial and legal rules.

#### Purpose

Keep every promotional promise true. Shopify must actually apply the prices and discounts the storefront advertises, and staff must reliably supply the gifts it promises, without turning the campaign app into an order or fulfillment system.

#### Expected behaviour and functional requirements

- Support Shopify-native financial promotions on Grow: promotional prices (price and compare-at), percentage and fixed-amount automatic discounts, discount codes (a code per language on one discount), product, variant and collection targets, minimums, native schedules and combination settings, and native kit or bundle prices where appropriate. No Functions, Plus-only stacking or custom checkout behavior. Buy X Get Y is not used for gifts.
- Configure each financial offer once in G22; the app creates and verifies the Shopify resources. A claim appears only after read-back verification (`enforcement_verified_at`); a staff checkout-summary check (stopping before payment) follows within one business day of each activation.
- Order operations so that the benefit exists before it is promised and the claim is hidden before enforcement is removed. Manufacturer-funded benefits never run outside the manufacturer's window.
- Detect conflicts before publication: two product discounts on one product (only the best applies on Grow), unowned discounts on the same products, overlapping price plans, percentage-of-MSRP rules while a promotional price is active, and the 25 active automatic discount limit.
- Apply MAP rules from the manufacturers' policies: manufacturer programs as published are allowed; store-funded price claims on MAP brands only at or above MAP (STIHL) or not more than $1.00 below it (ECHO), with a named reviewer; gifts and non-price benefits without dollar values; the gift's value never subtracted from a price.
- Dealer-gift operations are a staff procedure in Shopify Admin, not app functions: check each new order against the app's read-only gift reference (and an optional Shopify Flow `gift-review` tag); verify line items, quantities, conditions and the order date against the published offer version; tag `gift-owed`, `gift-backordered`, `gift-fulfilled` or `gift-cancelled` and add a timeline note naming the gift and offer version; add the gift to unfulfilled orders by order editing with a 100% line discount (otherwise a $0 draft order); contact customers about backorders; keep saved order views for gifts to review and gifts owed. The procedure is in the app repository's `docs/operations.md` (Staff gift procedure).
- Cart line properties and attributes are not used as proof of entitlement. The app has no order, customer or fulfillment scopes.
- Document an emergency manual procedure for financial promotions if the app is unavailable (the app repository's `docs/operations.md`, Emergency manual procedures).

#### Appearance and placement

Use the native header announcement area only for an approved store-wide promotion or code; detailed conditions belong on campaign, product and cart surfaces (G19, G20). An approved announcement is one short line with a link to its campaign page, set in the visual design language's label and body roles; it repeats no conditions. This feature adds no checkout layout or second promotional overlay.

#### Technical requirements and compatibility

Shopify is authoritative for prices, allocations and totals; application calculations only plan. The app's price plans, conflict rules, MAP attestation and resource ordering are specified in the app repository's `docs/domain-rules.md`: none of an offer's prices are applied if any differ from the approved regular values, and restore happens only when current values still equal what the app applied (a promotional price list replaces price plans if P-PL shows it works on the primary market). Basic discounts have no per-order cap in Admin API 2026-10, so a manufacturer's per-order limit is stated in the offer's terms (2026-11-28). Gift fulfilment relies on native order editing within its documented limits (unfulfilled items only; not local-delivery or Shop Pay Installments orders). Optional Flow automation uses an order-created condition on a hidden `promo-gift-live` collection maintained by the app, as a review hint only.

#### Edge cases and quality

Cover excluded variants, mixed carts, minimums, overlapping campaigns, incompatible combinations, discounts edited or deleted in Admin, partial plan failures, price conflicts at start and end, missed price jobs during an outage, cancelled or returned qualifying items, backordered gifts, orders partly fulfilled before a gift arrives, and duplicates prevented by tags. Test transactions need Chris's approval.

#### Acceptance criteria

- [ ] Advertised financial benefits and actual Shopify allocations in cart and checkout summary agree for automatic, code, promotional-price and kit offers in both languages.
- [ ] Activation, pause, natural end, early end and rollback follow the required order, with partial failures reported.
- [ ] MAP and conflict rules block or flag the approved cases.
- [ ] Staff identify, record, fulfil and close gift entitlements on test orders, including backorder, cancellation and return cases, without app involvement.
- [ ] Approved bilingual gift wording, return terms and limited-quantity policy are documented after legal review.

#### Prototype reference

SCS theme files displayed claims; the related `/home/chris/shopify/sales-campaign-manager` application contained native-discount planning/execution code. Source/audit findings included ambiguous percentage conversion, untrusted posted lifecycle/IDs, incomplete target removal and weak partial-failure persistence. `sections/header-group.json` contained a launch-code announcement. These show the coordination need, not a production-ready financial workflow or a requirement to reuse that app's executor.

### G22 — Campaign administration app

**Priority:** P2; required project deliverable. **Status:** In progress in the app repository (A1). **Dependencies:** G02, G18; the app's server checks (S3).

#### Purpose

Make campaign creation, translation, scheduling and Shopify-native discount management easy and reliable for staff. A purpose-built custom app, installed only on Location Gamma's store, is the primary administration tool for the SCS; staff should rarely edit the underlying metaobjects, collections or discounts directly.

#### Planning

G22 is planned in the app repository, `gamma-campaign-manager`: `docs/plan.md`, with the architecture, data contract, domain rules, API definitions, admin experience and operations beside it. That plan holds G22's requirements, exclusions, technical decisions, acceptance criteria and maintenance schedule, replacing the specification that stood here until 2026-11-28. This section keeps only what the theme relies on.

#### What the theme relies on

- The storefront, cart and checkout never depend on the app or the VPS: no app proxy, storefront endpoint, script tag or theme write.
- The app writes only the Shopify data the G18 contract defines, and app-written fields mean the same as when staff write them in the emergency fallback.
- `enforcement_verified_at` is cleared before any enforcement input changes and written only after a successful read-back, at or after the offer's effective start.
- A trivial change is written at every campaign and offer start, end and `hide_at`, and at each `claim_deadline`, so cached pages refresh (S1, P-D). The claim margin is the contract constant `CLAIM_MARGIN_SECONDS` = 1,800 seconds, matching `snippets/gamma-promotion-offer.liquid`; changing it is a coordinated release (2026-11-28).
- Saving is blocked above 12 group references across a campaign's offers (G18, G20).
- Campaign content is guided toward the storefront's design language: 16:9 or 3:2 artwork for each language with the top-left keep-clear zone for the sponsor badge, offer labels short enough for a chip, benefit-led titles, and previews of the index card and hero in both languages. Publication is blocked when a rental item lacks a valid rental-catalogue address in either language or the campaign's Brand isn't Active.
- Preview uses Plan B, because P-PRE failed: Active entries with `paused` set, rendered in full only in design mode and limited to publicly safe content. That design-mode rendering is T33.
- Ended campaigns are archived (set to Draft, app-built collections unpublished) after the later of the retention period and the last `claim_deadline` of their manufacturer-redeemed offers.
- Setup creates or adopts the definitions with the `promotions` URL handle and doesn't change it afterwards; it requires the shared `brand` definition and never changes it.

#### Acceptance criteria

G22's acceptance criteria are in the app's plan (Definition of production ready). G24 (T16) checks the storefront side with the app installed: published campaigns, notices, prices and discounts agree with what the app configured, and keep working with the app stopped.

#### Prototype reference

SCS blocks/sections emitted `data-scs-*` markers. In `/home/chris/shopify/sales-campaign-manager`, `app/lib/scs/contracts.ts`, `app/services/scs/theme-compatibility.server.ts` and `app/services/scs/setup-proof.server.ts` consumed them. A substring check could mistake `data-scs-banner-block` for an active `data-scs-banner`. Setup also depended on the promotions template/route contract. The new app starts from a fresh scaffold; its representability, fingerprint and conflict ideas are references only, and DOM markers are unnecessary because the app reads Shopify data directly.

### G23 — UTM and referral integration

**Priority:** P2. **Status:** Not applicable (Q10, resolved 2026-11-27): Shopify's own analytics, which records UTM parameters and referrers for sessions and orders, covers Gamma's need, so the theme captures nothing and the prototype's Checkout Blocks embed isn't carried over. The specification below stays for a later need. **Dependencies:** G02, G05, G11.

#### Purpose

Retain the marketing or referral context needed by the merchant's configured downstream behavior after a customer leaves their landing URL. Query parameters can disappear during ordinary browsing; the supported integration's cart attributes provide continuity where that capability is required. Capturing parameters is only one step and does not, by itself, establish reporting accuracy or prove that dependent content appeared.

#### Expected behaviour and functional requirements

- Confirm current need, installed capability, the UTM/referral parameters to retain and which downstream content or operational use requires each value.
- Use the supported app embed/configuration where it meets the requirement.
- Preserve its intended cart-attribute behavior through locale navigation and normal cart changes, so an eligible arrival value remains available to its approved consumer even when it is no longer in the current page URL. Persistence and replacement follow the selected integration's supported rules.
- Respect the approved privacy behavior and any dependent blocks. Avoid duplicate custom tracking.
- Make missing/uninstalled/disabled integration behavior explicit to the merchant.

#### Technical requirements and compatibility

Research the installed Checkout Blocks capability and its current supported configuration, including plan requirements where applicable. Keep the theme-specific setup difference small and preserve native cart state, notes and checkout. Confirm permission/revocation handling through G05. Installation, embed activation and tests that change cart or store state are store operations.

#### Edge cases and quality

Cover absent parameters, repeated/changed visits, long or malformed values, locale switching, cart updates, denied/withdrawn permission and missing application. Do not invent persistence or overwrite rules unsupported by the selected integration. Verify dependent behavior rather than assuming parameter capture alone proves attribution.

#### Acceptance criteria

- [ ] The merchant's required fields and downstream use are confirmed.
- [ ] An isolated test demonstrates correct supported cart-attribute behavior across navigation and updates.
- [ ] Native lines, notes, totals and checkout remain unaffected.
- [ ] Privacy and missing-integration cases are verified and communicated appropriately.
- [ ] Any non-applicability decision is explicit; no parallel tracking script is introduced without a separate need.

#### Prototype reference

`config/settings_data.json` enabled the Checkout Blocks app embed with `utm_id`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term` and `ref`. Shopify documents this integration as storing eligible URL parameters in cart attributes. Repository configuration alone does not establish current installation, plan support, consent behavior or downstream content rules.

## Phase 7 — Storefront design language

These features carry the visual design language across the storefront. They were built in November 2026 on the original Spec sheet rendering and are now rebuilt on the revamp approved on 2026-12-01 (see [Visual design language](#visual-design-language)). They change presentation and add the approved store-information features (F1–F8, F11 and F13 of the gate 2 record); Shopify stays authoritative for prices, availability, cart and checkout, and the behaviour, merchant settings, schema IDs and section ownership specified in G03–G23 are preserved. Each row starts from captures of its surface at the branch's base and integrates one surface at a time.

The gate 2 features map to rows as follows: F1 store status row (G33); F2 key specifications (G27); F3 status line on cards (G25, G08); F4 specification line on cards (G25; `custom.card_spec_line`, Q37); F5 home doors (G36); F6 header search field (G30, G13); F7 labels beside header icons, superseded by icon-only header actions in revision G; F8 rental note in the mega menu (G30); F11 full-width product details with Gamma's advice (G27); F12 menu intro sentences, superseded by "no intro sentences" in revision G; F13 labelled Quick Add (G25), superseded on 2026-12-01 by Horizon's own Quick Add, restyled. F9 and F10 weren't approved.

### Building the revamp

These rules apply to every revamp row.

- **Change components, not their output.** The mock-ups reach the look by rewriting the page after it renders: `g.js` moves and clones nodes, removes menu items, injects sections and swaps text. That is evidence of the target, never a method. Each surface renders the approved markup and styles itself, in this order of preference:
  1. theme settings and `config/settings_data.json`;
  2. Gamma tokens in `assets/gamma-branding.css`, overriding Horizon's custom properties with `:root:root` specificity where no setting exists;
  3. CSS scoped to Gamma classes, one class more specific than Horizon's rule rather than `!important`;
  4. Gamma snippets, blocks and sections;
  5. only then, minimal `Gamma:`-marked edits inside Horizon files, each justified in its row.

  No script rearranges layout, rewrites store data or hides content after rendering. JavaScript is for behaviour a component owns: the status row's compaction and its announcement disclosure (G33), the header search hand-off that the home search block already performs (G13), and the key specifications' link that opens the full table (G27). Each such script exports its non-rendering logic with unit tests in `tests/`, as `AGENTS.md` requires. Horizon's JavaScript isn't edited; a Horizon limitation is reported upstream, not worked around.
- **Minimal and upstream-friendly.** Prefer native settings and blocks; keep section and block ownership, schema IDs and merchant settings; never use the theme editor's Custom CSS. A copied Horizon file is a fork and needs its row's justification. Each branch lists every Horizon file it touches and every Horizon selector or custom property it depends on in `README.md`'s "Updating Horizon" section, so a `horizon-update` run stays no harder than today.
- **Merchant control.** Everything Chris named as content is a setting or Admin data, never hardcoded: the status announcement with its highlight, link and link label; the door images, titles, lines and links; the ad bands' content and look; the menus; the rental note's text. No store IDs, handles or URLs in theme code; links come from settings, menus or resources.
- **Approval within the build.** A surface whose layout or behaviour departs from the approved mock-ups, or that revision G didn't mock (the cart page, the search dialog and page, business pages, campaign pages and the remaining templates; the footer and its hours table were mocked in revision G's version 7 and approved under Q42), starts with a short `design-review` mock-up and Chris's approval before it is built. Routine details inside the approved system don't.
- **The revamp checks.** Each row is accepted on its own criteria and on these checks, reported as passed, failed, blocked or not run:
  1. Rendered in French and English at 320, 390, 750, 768, 1024, 1280, 1440 and 1920 px with no horizontal overflow, clipped text or Liquid error, compared with captures of the branch's base and with the revision G captures where the surface has them; every deviation is recorded.
  2. At 200% zoom of 1280 and 390 px windows, content reflows with nothing hidden or overlapping.
  3. By keyboard alone, every control is reachable in reading order with a visible focus ring that the sticky header and status row never cover; every disclosure, drawer and dialog closes with Escape and returns focus.
  4. With reduced motion nothing moves; with forced colours and increased contrast, frames, boundaries and focus stay visible.
  5. Every new text and background pair, and every control boundary, is measured: 4.5:1 for text (3:1 for large text), 3:1 for boundaries and focus, with the Gamma Red and Brand badge exceptions recorded.
  6. In the theme editor, each new setting and block saves and reloads, sections can be added, removed and reordered, and the preview doesn't break. This needs Chris's sign-in and is reported as not run until he has checked it.
  7. With the `performance-check` skill, against the `927b82d` baseline: Liquid render medians for the affected templates, and Chrome DevTools traces at 4× and 6× CPU throttling on the home page, a collection, a product page and the cart (LCP, CLS, INP and long tasks). No template is slower beyond run-to-run noise, and the status row and header add no layout shift.
  8. `npm run check:all` reports the seven known Horizon warnings only, with type checking, unit tests and whitespace passing.
  9. Impeccable's `polish`, `harden` and detector run once on the result, on saved snapshots because the live preview never goes network-idle; findings are fixed or recorded with a reason.
  10. Before-and-after evidence is kept in the design-review folder, and `README.md` lists the branch's Horizon dependencies.

### Completing the revamp

The review of 2026-12-04 (on `dev` at `4e6c37f`; evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/`) checked the integrated foundation and header, rendered the collections and search branch and the header search fix from their worktrees, and turned what remains of the revamp into one plan per branch under `docs/plans/` ([From row to branch](#from-row-to-branch)).

**Order.** One branch at a time, in this order:

1. T43, the header search field only with the inline menu: [header-search-overlap.md](plans/header-search-overlap.md).
2. T36, collections and search: [revamp-collections-search.md](plans/revamp-collections-search.md) (Q46, Q47).
3. T44, the mega menu panels' pointer path and height: [mega-menu-panels.md](plans/mega-menu-panels.md).
4. T47, the menu on two lines from 750 px: [header-menu-two-lines.md](plans/header-menu-two-lines.md) (Q53).
5. T48, menu links to the rental site in a new tab: [menu-rental-new-tab.md](plans/menu-rental-new-tab.md) (Q52).
6. T49, no header shift when the body font loads: [header-font-swap.md](plans/header-font-swap.md).
7. T45, Quick Add with no label showing when collapsed: [quick-add-collapsed-label.md](plans/quick-add-collapsed-label.md).
8. T50, the remaining backorder wording: [backorder-wording.md](plans/backorder-wording.md) (Q44).
9. T51, the card plate in new product list and recommendations sections: [product-card-presets.md](plans/product-card-presets.md) (Q45).
10. T37, home: [revamp-home.md](plans/revamp-home.md) (Q48).
11. T52, the home doors: [home-doors.md](plans/home-doors.md).
12. T53, the ad band: [ad-band.md](plans/ad-band.md) (Q51).
13. T38, product page: [revamp-product-page.md](plans/revamp-product-page.md) (Q49).
14. T39, cart: [revamp-cart.md](plans/revamp-cart.md).
15. T40, footer and hours table: [revamp-footer.md](plans/revamp-footer.md).
16. T54, contact and business pages: [revamp-business-pages.md](plans/revamp-business-pages.md).
17. T46, the design system document: [design-system-doc.md](plans/design-system-doc.md) (Q50).

The header fixes (T44, T47–T49) and the card fixes (T45, T50, T51) land before T37 because the home page shows the header, cards and notices they correct, and T37's hero LCP is measured with the font preload (T49) in place, since the font then loads alongside the hero image. Every branch touches `assets/gamma-branding.css`: a branch that was never pushed rebases onto `dev` before its review when an earlier one was integrated meanwhile, as the `integrate` skill says, and keeps its rules in its own surface's block of that file.

#### Horizon behaviour found in the review, reported and not changed

These come from Horizon's own code on `4e6c37f`; no item changes them, and a Horizon update that fixes one is noted in its row.

- A diagonal pointer path from a menu item to its panel can close the panel: the safety box is only as wide as the link (`blocks/_header-menu.liquid:365-376`).
- The phone menu doesn't return focus to its button after Escape or its close button; focus goes to the page (`assets/header-drawer.js:111-142`).
- The phone menu button's hit area is 14 × 46 px: `sections/header.liquid:938-941` and `:983-986` set `padding-inline: 0` on it.
- The desktop menu marks the current page only through `link.active` (`blocks/_header-menu.liquid:123`), so a section's top-level item isn't marked on its child pages; the drawer uses `link.child_active`.
- The language control is a button naming the other language on desktop and a select in the phone menu (`snippets/localization-form.liquid:260`).
- A product with a price range shows the sale badge when its first variant has a compare-at price, though the card shows no compare-at price (`snippets/card-gallery.liquid:23`).

### G25 — Design language foundation

**Priority:** P3 (integrated before the soft launch). **Status:** Implemented for the original rendering (T7, T20, T27, T29); revamp built on `feature/revamp-foundation` (T34) and integrated into `dev` on 2026-12-02 by the merge `abea271`; the theme editor check is open, and its fixes from the review of 2026-12-04 are T45, T50 and T51 under [Completing the revamp](#completing-the-revamp). **Dependencies:** G04, G08 (the status resolution), G19; the `custom.card_spec_line` metafield (Q37).

#### Purpose

Give every surface one source for colour, type, shape and the shared components, so that the whole storefront changes to the approved system at once and later branches only recompose their own surface.

#### Expected behaviour and functional requirements

- Define the approved colour roles, type roles, the 2 px radius, the plate, the gaps and padding, the text measures, focus, selection, caret, links, tabular figures and motion as `--gamma-*` tokens and Horizon settings, exactly as [Visual design language](#visual-design-language) sets them.
- Restyle the shared controls: primary and secondary buttons, fields, variant buttons, quantity steppers, icon buttons, the button inside a field, and the section heading (title, count and onward link over the 1 px Frame rule).
- Move the notice shell, the inline line and the badge family to the 2 px shape without changing their wording, order, announcements or update behaviour.
- Rebuild the product card everywhere it appears (the six collection templates, search, recommendations, the home product list, the cart, the 404 page and the campaign pages), with the frame and top edge, the 1:1 contained tile, the title, price, status line (F3), optional specification line (F4) and Horizon's Quick Add in the card's design (it replaces F13's labelled button). Give promotion cards the same frame on the campaign index, campaign pages and the home page.
- Change the backorder wording to « Sur commande » everywhere it appears: cards, cart lines, the product notice and the pickup lines (G32, Q40).
- Remove the superseded rules: the 16, 12 and 14 px radii, the image ring and its overlay, Gamma Red field boundaries, uppercase label styling, and B's gunmetal.

#### Appearance and placement

As defined in [Visual design language](#visual-design-language). After this branch no surface keeps the old radii, colours or card, so pages whose layouts wait for their own branch still read as one storefront.

#### Technical requirements and compatibility

- Settings first: the `color_palette` roles (foreground Coal, border, input border Control, and new `ink`, `frame` and `control` roles beside `brand`, `brand_accessible` and `signal`), Horizon's radius settings for buttons, inputs, cards, products and popovers, the body type size (16 px) and the button settings, in `config/settings_schema.json` defaults and `config/settings_data.json`.
- Tokens and scoped CSS in `assets/gamma-branding.css`; setting-backed tokens in `snippets/gamma-tokens.liquid`. Overrides of Horizon custom properties use `:root:root`; nothing sits in a cascade layer.
- Product card: the `_product-card` block's own settings in each of the thirteen card instances (Paper background, solid 1 px Frame border, 2 px radius, 12 px padding), Horizon's card gallery at a 1:1 ratio, and scoped CSS for the top edge, the contained image, the red hover frame and Quick Add's shape; Quick Add keeps Horizon's position, visibility and behaviour. The specification line (F4) is Horizon's `text` block in each card with a dynamic source pointing at the product metafield `custom.card_spec_line` (single-line text, translatable, readable on the storefront; Q37), so it renders nothing when the value is empty and needs no new code. The status line (F3) is a Gamma theme block, `gamma-card-status`, reusing G08's status resolution, added to each card's block list in the templates; the availability badge in the image is turned off with the existing `gamma_availability_badges` setting.
- Horizon files: `blocks/_product-card.liquid` and `blocks/_product-card-group.liquid` list their allowed child blocks and accept no `@theme`, so each gets one marked schema line adding `gamma-card-status` (justified: no setting or existing block type can render the status line under the price). `blocks/_product-card.liquid` also passes `gamma_card` to `snippets/product-card.liquid`, which adds the `gamma-product-card` class (two marked lines), so the plate's CSS reaches only the product card block's cards; Quick Add isn't moved. The existing `Gamma:` edits in the product card files, `snippets/card-gallery.liquid` and `snippets/resource-card.liquid` are re-checked, and the Quick Add, card gallery and badge selectors used are listed in `README.md`.

#### Edge cases and quality

Long French titles and labels; missing images; sale and status together; swatches; combined listings; cards inside carousels; Quick Add for single- and multi-variant products, in stock, backordered, special order and sold out; several notices stacked; the Coal surfaces (status row, the footer's closing strip, ad foot); forced colours; 200% zoom; and the theme editor.

#### Acceptance criteria

- [ ] Every token in [Visual design language](#visual-design-language) is defined once, read by the surfaces, and measured in the rendered page (colour values, radii, sizes, gaps).
- [x] Product cards are identical in structure and metrics on collection, search, recommendation, home, cart, 404 and campaign surfaces: 1:1 contained tile, frame with a 3 px Coal top edge, red frame on hover with a fine pointer, Coal focus outline, status line with icon and words, Horizon's Quick Add as a 44 px square-cornered button in the image's corner that shows on hover or focus and opens to its label; prices align across a row in both languages, and the grid's vertical gap follows its section setting.
- [x] Promotion cards share the frame, 12 px padding, 3:2 tile and 20 px gap (12 px on phones) on the index, campaign pages and home.
- [ ] Notices, badges, buttons, fields, variant buttons and steppers render at 2 px in the approved colours; secondary buttons keep the Gamma Red border; fields' boundaries measure at least 3:1; an invalid field shows its message and icon.
- [x] Cards, cart lines, the product notice and the pickup lines say « Sur commande » for a backordered variant in French, and "Backorder" in English.
- [ ] Wording, order, announcements and update behaviour of every notice are unchanged; Quick Add, swatches and localized media work as before.
- [ ] The revamp checks pass on the home page, a collection, search, a product page, the cart page and drawer, a campaign page and the contact page.

#### Built so far

The revamp (T34, `feature/revamp-foundation`; rendered on Gamma-Dev's development theme on 2026-12-01): theme settings for colour, size and radius; the shared tokens, controls, notices, badges and section heading; the card plate on the thirteen card instances through the `_product-card` block's settings, the `gamma-product-card` class hook and scoped CSS; the `gamma-card-status` block and the specification line as a `text` block on `custom.card_spec_line`; Horizon's Quick Add restyled in place; promotion cards on the same frame; « Sur commande ». Captures of ten routes in French and English at eight widths and 200% zoom show no sideways scrolling, Liquid error or clipped card text; card rows follow the grid's gap setting (20 px at 1440 px, 12 px on phones), and below 300 CSS px (a phone at 200% zoom) cards go one per row. Quick Add was checked with a pointer, the keyboard, the dialog, an add to a fresh cart and reduced motion; the cart drawer, red hover frame, forced colours and the product notice in the earlier run. Liquid render medians over five runs are no slower than `927b82d` beyond run-to-run noise on home, collection, product and cart in both languages; browser traces at 4× and 6× CPU throttling (three baseline and two candidate samples) show LCP within the baseline's spread and CLS at or under 0.008, apart from a one-off 0.3 collection shift that occurred in both baseline and candidate runs through the preview. `npm run check:all` reports the seven known Horizon warnings, with 28 tests passing. An independent review and Impeccable's polish, harden and detector passes found no blocking issue; their fixes (one card per row below 300 CSS px, wrapping long titles in an empty image tile, the monogram on empty promotion art, three-line summaries, one focus ring, hover only on devices that hover) are in the branch. Open: the theme editor check. The review of 2026-12-04 on `4e6c37f` rendered « Sur commande » on cards, cart lines, the product notice and the pickup lines in both languages, and measured the rendered states: Add to cart white on Gamma Red 4.25:1 at rest and 3.86:1 on hover, the 13 px sale badge 4.25:1 (both under the Gamma Red exception); the STIHL badge white on `#f37a1f` at 2.76:1 against black's 7.61:1, so the Brand badge rule gives white; the card's Frame edge 1.36:1, a decorative rule; field and control boundaries 5.1:1 or more. It found three defects, which T45, T50 and T51 fix: the collapsed Quick Add's sliver, the remaining « rupture » wording, and the product-list and recommendation presets, which give cards no plate or status line.

The original rendering (T7, T20, T27, T29; rendered on Gamma-Dev in November 2026): `assets/gamma-branding.css` holds the tokens, type-role classes, fine print, media tile, section heading, label rail, card grid, `gamma-actions`, the notice shell (`snippets/gamma-notice.liquid`, with `compact` and line variants) and the `gamma-badge` family; `snippets/gamma-tokens.liquid` writes the setting-backed tokens on `:root`, rendered once by `snippets/stylesheets.liquid` (a marked Gamma addition to a Horizon snippet). `snippets/gamma-brand-badge.liquid` applies the Brand badge text rule. The text measure tokens and the control rules (Gamma Red secondary border, button inside a field, colour fades) are in place. The revamp changes these values and classes in place rather than adding a parallel set.

### G26 — Collections, search and the collection list

**Priority:** P3. **Status:** Implemented for the original rendering (T8); revamp built on `feature/revamp-collections-search` (T36) to `2c8466b`, not yet integrated; its fixes and checks are under [Completing the revamp](#completing-the-revamp). **Dependencies:** G12, G14, G25 (the revamped card).

#### Purpose

Most shopping happens on collection and search pages. Their headers, filters and grids should carry the new system around the new card, and search should show the same equipment the same way.

#### Expected behaviour and functional requirements

- Collection header: the title in the page-title role with the count beside it (Inter 17 px Ink, tabular) over the 1 px Frame rule, and the description as a lede of 18 px within 66ch. The filter bar's live count keeps its announcement.
- Filters and sort: labelled 52 px controls (Inter 17 px bold, Paper, 1 px Control border, 2 px radius) on the desktop bar and inside the phone filter drawer; on phones the bar keeps Horizon's text opener and grid-density toggle, as revision G shows; facet panels at 2 px; the result count in Ink.
- Grid: cards fill columns of at least 280 px from 750 px (four at 1440 px), 20 px apart, and two columns 12 px apart on phones from the page margin; pagination items are 52 px squares.
- The collection list uses the same frame on its collection cards with titles in the group role; hidden eligibility collections stay excluded.
- Search dialog and search page: product results use the card's 1:1 contained tile and type roles; rental results use the shared rental card with the same tile; the rental link stays a secondary button; empty and failed states are compact notices. G14's behaviour, toggle and request rules are unchanged.
- The campaign callout keeps the compact notice.

#### Appearance and placement

As [Visual design language](#visual-design-language) and E's collection area in revision G (`mock/g/after/collection-*.png`), in B's shape. The search dialog and page weren't mocked: a short mock-up for Chris precedes their build.

#### Technical requirements and compatibility

Change `blocks/gamma-collection-header.liquid`, the filters block's settings and scoped CSS; the grid's column minimum and gaps through Horizon's product-grid custom properties; keep pagination, the zoomed-out grid, filters (G12), browser history and G14 native. Search changes stay in the files T8 already marked (`snippets/resource-card.liquid`, `sections/predictive-search.liquid`, `blocks/_search-input.liquid`, `snippets/gamma-rental-search.liquid`, `assets/gamma-rental-search.js`, `sections/search-header.liquid`); no new Horizon file is touched.

#### Edge cases and quality

Missing images, long French titles, active filters, later pages and infinite scroll, the brand, type and power-source templates, an empty collection, filtered to nothing, no search results, the rental service unavailable, and two columns at 320 px.

#### Acceptance criteria

- [ ] Collection headers, filters, sort, count, grid gaps and pagination render as specified on the six collection templates in both languages; four columns at 1440 px and two at 390 px.
- [ ] The collection list, search dialog and search page use the revamped tiles and roles; rental results and their states keep G14's behaviour.
- [ ] Filters, sorting, pagination, infinite scroll, Quick Add, swatches and localized media work as before.
- [ ] The revamp checks pass on two collections with filters applied, the collection list, the search page with and without results and four dialog states.

#### Built so far

T8 (`feature/design-collections`, integrated 2026-11-21): `blocks/gamma-collection-header.liquid` (title as the `h1`, `all_products_count` beside it, description); the thirteen card instances share one configuration; `sections/main-collection-list.liquid` skips hidden collections before Horizon's limit (marked); campaign card images take the grid's sizes and load lazily (`snippets/card-gallery.liquid`, marked); the search page heading is its `h1`; no-results and rental-failure states are compact notices. The image ring overlay and the `adapt` ratio are superseded by G25's card. Fixtures kept on Gamma-Dev: `t8-fixture-swatches`, `t8-fixture-localized-media`, `t8-fixture-sale-backorder`, the `t8-fixture-cards` and `t8-fixture-hidden` collections, and the `shopify--color-pattern` entries `t8-fixture-rouge`, `-noir` and `-jaune`.

### G27 — Product page

**Priority:** P3. **Status:** Implemented for the original rendering (T9, T25, T26, T28); revamp planned (T38). **Dependencies:** G07, G08, G09, G10, G20, G25.

#### Purpose

The product page is where a purchase is decided. It should read as the equipment's data plate: brand, title, price and the key specifications first, then the choices and the purchase, with the full details and Gamma's advice below at reading width.

#### Expected behaviour and functional requirements

- The page sits on Concrete; the buy box, gallery tiles, description, Gamma's advice, the information rows and recommendation cards are Paper.
- The buy box is a plate (28 px padding, 20 by 16 px on phones) in this order: the brand line (the product's vendor), the title, the price with its tax line, the battery-system row (G09), promotion notices (G20), key specifications (F2), the option picker, the availability notice (G08), quantity and Add to cart, the dynamic checkout button (secondary), and pickup in its own Concrete panel.
- Key specifications (F2): the first four rows of the selected variant's `custom.technical_specifications` (the product's when the variant has none), in the merchant's order; a caption "Caractéristiques principales" / "Key specifications"; labels in the label role, values in the figure role, a second value for the same label as Ink 14 px after the first; and "Toutes les caractéristiques" / "All specifications", which opens the full table below and moves focus to it (an in-page link without scripts). It follows variant changes like the rest of the page and renders nothing when the list is empty.
- Gallery: the first image full width, then thumbnails five across 8 px apart, each in a Paper tile with a 1 px Frame, images contained; Horizon's carousel between 750 and 989 px (G27's tablet decision) and on phones, in a Paper tile.
- Full-width details (F11): under the buy box and gallery, the description card (title 28 px, reading text) and, beside it from 990 px at 7:5 as revision G lays them out and below it on narrower screens, Gamma's advice as a plate of its own, always open, with the remaining information rows (G07) in one Paper card under it. Rows keep G07's families, order, variant updates and initial states (the first row draws no rule against its card's frame), with the specification table closed by default because the key specifications show its top rows.
- Recommendations: section headings on the thin rule, Paper cards on Concrete.
- Quick Add's dialog shows the same buy box styling; the sticky add-to-cart bar uses the figure role for its price and the primary button.

#### Appearance and placement

B's product area in revision G (`mock/g/after/product-*.png`, `product-set-*.png`). The title is the page-title role at 32–40 px and the price the figure role at 40 px, replacing Q21's 24/20 px. The buy box takes the plate's 3 px top edge as its frame, where the mock drew the rule inside the padding.

#### Technical requirements and compatibility

- Section and block settings first: the product-information and recommendation sections' background colour Concrete; the details group's background, border, radius and padding; the gallery's own layout settings; the vendor line as Horizon's `text` block with a dynamic source.
- Key specifications: a `gamma-key-specs` theme block in the product details group, reading the metafield through the same parsing as `snippets/gamma-product-information-content.liquid` (shared, not copied); its link script is part of the block, with unit tests for its non-rendering logic.
- Full-width details: Horizon's product-information section renders dynamic `@theme` blocks after its grid (`snippets/product-information-content.liquid`), outside the section's `product-component`. The description, Gamma's advice and the information rows move there as section blocks, so no second section is needed. `assets/product-information-accordion.js` (Gamma's) finds its owner through the enclosing `product-component` today; it changes to the `product-component` of its own section, with a unit test for the owner lookup, and keeps rejecting cards and other products. "Open by default" stays a block setting, which `accordion-custom` re-applies when the viewport changes; Gamma's advice uses a presentation without a disclosure, so it stays open at every width.
- Horizon files: none newly edited; the marked edit in `snippets/product-media-gallery-content.liquid` stays. Selectors used for the buy box, gallery and sticky bar go in `README.md`.

#### Edge cases and quality

No battery system, no promotions, no availability notice, two promotion notices with a backorder notice, no specifications, fewer than four or duplicated labels, long French titles, labels and values, sold-out and special-order variants, a single image, video and 3D media, Quick Add, combined listings, and the sticky bar over the footer.

#### Acceptance criteria

- [ ] The buy box order and spacing hold for every combination of battery row, promotion notices, key specifications and availability notice; the purchase controls move at most once per variant change (Q25, T28).
- [ ] Key specifications follow variant changes on the page and in Quick Add, and the link opens and focuses the full table; without scripts it jumps to the table.
- [ ] The description, Gamma's advice and information rows sit full width below the buy box; rows update on variant change and keep their open state.
- [ ] Price, media, availability, pickup and promotion updates behave as before on the page and in Quick Add.
- [ ] The revamp checks pass on seven products (the fixtures and the review's products), in both languages.

#### Built so far

T9, T25, T26 and T28 (integrated 2026-11-21 and 2026-11-22): the unbranded dynamic checkout button takes the secondary colours, also in Quick Add on phones; the description's reading role; information-row dividers on the rule token; the tablet carousel (marked edit in `snippets/product-media-gallery-content.liquid`); Quick Add loads the availability and promotion notice scripts; the availability notice keeps its space while a variant loads. Fixtures kept on Gamma-Dev: `t9-fixture-two-available`, and the complementary-products metafield on `stihl-gta-40-battery-pruning-saw-set`. Gamma-Dev can't make combined listings (its plan refuses them).

### G28 — Cart

**Priority:** P3. **Status:** Implemented for the original rendering (T10, T29); revamp planned (T39). **Dependencies:** G11, G20, G25.

#### Purpose

The cart confirms what the customer is buying and what it earns. In the drawer, the total and Payer stay in view however long the cart is.

#### Expected behaviour and functional requirements

- Drawer (E in revision G): 34rem wide and square; a 72 px header with the title in the group role at 30 px, the count in a 30 px Coal square with Paper text, and a framed 44 px close button with a 20 px cross.
- Lines: 20 px vertical padding on 1 px Frame rules; a 96 px image tile (contained, Paper, 1 px Frame); the title Inter 17 px bold; options and unit price Ink 15 px; the price in the figure role at 22 px; the availability line at 15 px ("Sur commande"); a 52 px quantity stepper; and remove as a 44 px bin icon button named "Retirer" / "Remove".
- One scroller: the lines, then the note, the discount field and the ship-together notice in one framed group, then a summary pinned to the foot holding the total (label Inter 18 px bold, value in the figure role at 30 px), the tax line and Payer as the one primary button (56 px, Inter 19 px bold). When a cart-level discount applies, the subtotal and the discount lines sit above the total, as they do today.
- Cart page: the same line and summary treatment; the summary as a plate beside the lines from 990 px, below them on narrower screens; the empty cart keeps its compact notice of menu links (Theme settings > Cart).
- Line notices stay in the fixed order under their line: availability, then gift.

#### Appearance and placement

E's drawer in Coal and square corners, with E's first-line spacing, as revision G shows (`mock/g/after/cart-*.png`). The page wasn't mocked: a short mock-up precedes its build.

#### Technical requirements and compatibility

Keep the native cart sections, section re-rendering, quantity rules, discounts display, note field and accelerated checkout; no new cart state. The summary's note, discount and ship-together notice move into the drawer's scrolling area. They are rendered by `snippets/cart-summary.liquid` (`.cart-actions` at `:44-218`, the notice at `:255`), which the drawer and the cart page both render, so this takes two marked edits, justified because CSS can't reorder them without breaking reading order: a `part` parameter in `snippets/cart-summary.liquid` that renders either the actions and notice or the totals and checkout (everything when it's absent, so the cart page is unchanged), and `snippets/cart-drawer.liquid` (already carrying marked Gamma changes) rendering the two parts in the scroller and the pinned summary, as T39 specifies. Everything else is scoped CSS and the existing `snippets/cart-products.liquid` and `snippets/cart-summary.liquid` marks.

#### Edge cases and quality

Mixed in-stock and backordered lines, several notices on one line, discounts and compare-at prices, long French product and option names, more than 50 lines, the note open, the empty cart with and without its menu, the drawer at 320 px and docked at 1440 px.

#### Acceptance criteria

- [ ] In the drawer the total and Payer stay visible while the lines, note and discount scroll, at every width and at 200% zoom.
- [ ] Line notices keep their order under their line; remove is a named 44 px button; the stepper is 52 px.
- [ ] Quantity changes, removal, discounts, notes, Quick Add into the cart and the checkout handoff behave as before.
- [ ] The revamp checks pass on the nine-line test cart, a one-line cart and the empty cart, page and drawer.

#### Built so far

T10 and T29 (integrated 2026-11-22): line images keep their ratio on the cart page; availability lines show the label only (`snippets/gamma-availability-line.liquid`); the discount button is secondary; the empty cart's menu notice (`gamma_empty_cart_menu`, `_en`, `_fr`; marked edits in `snippets/cart-products.liquid`); `blocks/_cart-summary.liquid` and `snippets/cart-drawer.liquid` carry `gamma-tokens`. The Concrete summary band in the drawer is superseded by the pinned Paper summary.

### G29 — Home page

**Priority:** P3. **Status:** Implemented for the original rendering (T11); revamp planned (T37). **Dependencies:** G13, G15, G19, G25, G36, G37.

#### Purpose

Within one screen the home page should say that Location Gamma sells, rents and repairs equipment, offer search, and lead to each of the three; then show what's current.

#### Expected behaviour and functional requirements

- In order, by default: the hero, the doors (G36), current promotions, products, and the editorial panels. Sections stay merchant-ordered. Ad bands (G37) go where Chris places them in the theme editor once their content exists (Q38).
- Hero (B): a split with the heading (the page's `h1`, display role, within 15ch) and the home search field (G13: 56 px, 2 px Coal border, Inter 17 px, its instruction in Ink 13 px) on Paper at the left, and the photograph at the right, at least 520 px tall; on phones the text comes first and the photograph follows at 4:3. The header is solid on the home page (the transparent header is retired).
- Promotions: the Concrete band with the section heading ("Promotions en cours", its count and "Tout voir"), then framed promotion cards in the product grid's columns, 20 px apart; on phones the carousel shows two cards from the page margin, 12 px apart. A single campaign takes the feature card as before; the section disappears when none is live.
- Products: the section heading with count and "Tout voir", then cards.
- Editorial panels: two framed panels (1 px Frame, 2 px) 20 px apart on Paper, each with its 16:9 media, heading, lede and one secondary button; panel labels only where they inform.

#### Appearance and placement

B's home with revision G's notes (`mock/g/after/home-*.png`): section headings on the thin rule, one card system and one gap.

#### Technical requirements and compatibility

The hero is a new Gamma section (Q48): the text blocks and the `gamma-search-entry` block on the left, the photograph on the right and the text first on phones. It replaces the `hero` section on the home template and keeps the heading and search blocks' IDs. Horizon's `media-with-content` stacks the media first on phones and has no 520 px height, 4:3 phone ratio or `fetchpriority`. `enable_transparent_header_home` stays off (`sections/header-group.json:84`), and the 60% hero overlay goes with the hero. The promotions section (`sections/gamma-promotion-home.liquid`) keeps its campaign-level reads, lifecycle, expiry guard and enumeration limits; its card is G25's. Editorial panels stay `blocks/gamma-editorial-panel.liquid` in Horizon's `section`. Home text stays merchant content translated in Admin (G15).

#### Edge cases and quality

No live campaign, one campaign, campaigns without artwork, long French headings, a missing hero image (Concrete under the heading), the hero moved or removed, a slow or unavailable rental service, and the theme editor's reordering.

#### Acceptance criteria

- [ ] The hero, doors, promotions, products and panels render in the approved order and roles in both languages, with no ad band in the template until its content exists (Q38); the header shows its search icon, not a second field, on the home page.
- [ ] The promotions section shows only live campaigns in the index's order, hides expired ones on loaded pages and disappears when none is live.
- [ ] The hero's image is the page's LCP element and isn't lazy-loaded or faded; LCP on the home page isn't slower than at `927b82d`.
- [ ] The revamp checks pass on the French and English home pages.

#### Built so far

T11 (integrated 2026-11-22): `sections/gamma-promotion-home.liquid` with `snippets/gamma-promotion-sort-key.liquid` and the expiry guard (`assets/gamma-hide-at.js`); `blocks/gamma-editorial-panel.liquid` (its rental button uses the rental site settings); `blocks/gamma-section-heading.liquid`; the header's `gamma_home_heading` setting (marked in `sections/header.liquid`), off on the home page so the hero's heading is the `h1`.

### G30 — Header, mega menu and footer

**Priority:** P3. **Status:** Implemented for the original rendering (T12); header and mega menu revamp built on `feature/revamp-header` (T35) and integrated into `dev` on 2026-12-03 by the merge `0f9a408`; its fixes from the review of 2026-12-04 are T43, T44 and T47–T49 under [Completing the revamp](#completing-the-revamp); footer revamp planned (T40). **Dependencies:** G03, G04, G05, G13, G15, G16, G17, G25, G33, G34, G35, G38.

#### Purpose

The header and footer frame every page. The header should hold the six-item equipment menu, search and the cart at every desktop width in both languages without hiding any item, the mega menu should make a long group usable without overwhelming a short one, and the footer should close the page with the store's own facts.

#### Expected behaviour and functional requirements

- **Header row (B, two-line menu).** The logo on the left (36 px tall from 750 px, 42 px from 1440 px, 44 px on phones), then the menu, then the search field or icon, account and cart as 44 px icon buttons 2 px apart, all in one row. The language control lives in the status row and the phone menu, not the header. The cart count is a 2 px Coal square with Paper 11 px bold text. A 1 px Frame rule closes the header.
- **No "Plus".** The menu never moves items into an overflow item. When it can't share the row with the logo, a 200 px field and the icons, it breaks onto a second line. The two lines are balanced by width (`text-wrap: balance` on a block of inline items; three items on each line today) and centred between the logo and the field, with equal space on each side, and they re-balance as the width changes. The logo and icon row is at least 76 px; each menu line is 40 px with 10 px above and below the menu, so two lines make the row 100 px. With the 1 px rule below, the mock measured 77 px with one line and 100 px with two; the build sets the row's minimum and the menu's line box so those heights hold, and acceptance measures the header's border box. The logo, field and icons stay vertically centred on the full height.
- **Top links.** Inter 16 px Coal at full colour (Horizon's dimming of the others is removed), 6 px inline padding, 8 px between items; a 2 px Coal underline grows under the hovered, focused, open or current item, and the open item keeps it while its panel is open.
- **Narrow headers.** For a header 750 to 1099 px wide (a container query on the header's own width, so it holds when the docked cart narrows the page to 960 px), the links are 15 px, the gap between items 4 px and the space each side of the menu 16 px instead of 24 px. This keeps French on two lines at 768 px.
- **Where it wraps, as measured in the mock.** One line at 1440 px in French and from 1280 px in English; two lines below that, down to 768 px, and with the cart docked at 1440 px; never three lines with today's six items in either language.
- **Search field (F6).** The header variant of the home search box (G13): 44 px, a 1 px Control border, 2 px radius, Inter 15 px with « Rechercher » / "Search" in Ink and a 44 px submit inside it. It is as wide as a one-line menu leaves, never under 200 px, and stays at 200 px once the menu wraps; the space beside a two-line menu stays empty, because CSS can't shrink a box to its balanced lines, and no script closes it. In a header narrower than 990 px, and in the touch layout at any width (touch devices get the phone menu, G35), it is the search icon, and on the home page the header keeps its icon because the hero holds the field. Typing opens the search dialog with the query; without scripts the form submits to the search page.
- **Mega menu (C's panel, with the rental note, F8).** Panels open under the header's last line wherever the desktop menu shows (a pointer device from 750 px; touch devices get the phone menu). From 750 to 989 px they keep the same three columns, with the rental note as its foot strip; labels may wrap there.
  - A Paper panel on the page grid, 28 px above and 32 px below. Its groups are shared over at most three equal columns, at least 270 px wide from 990 px, so French labels fit on one line (only « Systèmes multi-outils (KombiSystème, PAS) » still wraps); columns are separated by 1 px Frame rules with 28 px column padding, the first flush.
  - A group is never split. Groups in a column are 36 px apart; consecutive childless categories stack as one short group with no gap between them.
  - Group headings in the group role (22 px, 20 px below 1280 px) on the group-heading rule of [Visual design language](#visual-design-language), spanning the column; links are 36 px rows of Inter 16 px, underlined on hover, with `hyphens: manual`; a bold « Tout voir » with a 16 px arrow; no intro sentences. The phone menu keeps its 44 px rows (G35).
  - Columns are balanced when the panel renders (see the technical requirements): each column keeps its groups in menu order, and the columns follow the order of their first group.
  - « Louer chez Gamma » is never part of the balancing. It appears in the rental panel and in the panel of the top-level item linked to a collection named in Theme settings (none by default; Gamma names Tools & equipment, which revision G shows with it), never in Parts & accessories. It has its own last column behind a 1 px Frame rule (the grid `repeat(<columns>, 1fr) minmax(240px, 0.8fr)`, 28 px column padding): its title on the headings' rule, then a Concrete box with one sentence (Inter 15 px) and ruled 36 px rows with 18 px icons for the rental catalogue (new-tab icon), the phone and « Heures et adresse ». In a panel narrower than 1180 px (a container query on the panel) it becomes a strip across the foot, inside the same Concrete box: the sentence on the left, its three links in a row.
  - A panel built around one long group (the rental catalogue as the flat list it is today) spreads that group's links over columns at least 15rem wide (three at these widths), beside the note (the grid `minmax(0, 1fr) minmax(240px, 0.3fr)`) or above its strip. Once the six rental groups are entered (store data item 1), the rental panel is balanced like the others.
  - A panel taller than the window scrolls inside. Horizon caps a panel at `80vh` less the header; C's panel raises the cap to the full window (`100dvh` less the header), as scoped Gamma CSS, and with it the French parts panel needs about 810 px of window height at 1280 px under the two-line header. Its columns differ by about 170 px (473 to 645 px), the best its six whole groups allow; the groups stay as they are (Q43).
- **Footer (the spec plate at page scale; Q42).**
  - Surface: Concrete, opened by the cards' 3 px Coal top line, with Coal text, and closed by a Coal strip for the utilities section (copyright and policy links in Paper at 13 px, 14 px above and below) that echoes the status row. Padding 56 px above and 40 px below.
  - Store band first, with no heading: the contact text (the store's name in bold, the address, then the phone and e-mail as underlined links, Inter 16 px at 1.6), the map block (G17, unchanged in behaviour: it still loads automatically when allowed) in a 1 px Frame border with the 2 px radius, and the hours table (G38).
  - Menus: headings in the group role (22 px) on the group-heading rule, the same box as the hours caption, so their rules line up; links in 36 px rows, Inter 16 px, underlined on hover (3 px offset).
  - Lower band, after a 1 px Frame rule and 32 px of space: the newsletter, then the social links, then the payment marks right-aligned; the newsletter and social headings, in the group role without a rule, line up with each other. The newsletter field takes the header field's shape (Paper, 1 px Control border, 2 px radius, 48 px tall, 14 px inline padding) with a Gamma Red button joined to its end (Paper text, bold, 20 px inline padding). Social links are plain Coal glyphs in 44 px targets with no boxes or borders (Ink on hover), their left edge on the heading's.
  - From 750 to 989 px: Horizon's tablet grid as T12 set it, the store band in two columns (contact and map, then the hours) and the menus two across.
  - From 1280 px: a 12-column grid with 40 px gutters. The store band spans six columns, contact and map in its first half and the hours in its second; the menus span the other six, three across, with « Mon compte » under « Juridique »; the lower band runs full width in 5/12, 3/12 and 4/12.
  - From 990 to 1279 px: the store band runs full width in three columns (contact, hours, map), and the four menus sit four across under it.
  - On phones: one column, with Horizon's accordions as even 48 px rows.
  - No logo: the header carries it on every page.
  - The privacy banner and preferences (G05) sit on the button hierarchy with every choice equally reachable.

#### Appearance and placement

B's header with the two-line menu, C's panel with whole groups in three columns, and the footer as revision G shows them on the revision G page (version 7, "New since your last review") and in `mock/g/h/` (`nav-*`, `mega-*`, `foot-*`), with `mock/g/after/header-*.png` for the header at rest.

#### Technical requirements and compatibility

- **Header settings:** `logo_position: left`, `menu_row: top`, `show_search: true` with `search_position: right`, `actions_display_style: icon`, `bubble_style: custom` with Coal and Paper, `show_language: false`, `enable_transparent_header_home: false`, and the divider and colour settings.
- **Two-line menu.** Behind a theme setting (Theme settings > Header, `gamma_menu_rows`, on), `blocks/_header-menu.liquid` renders the top-level items as a plain list instead of Horizon's `overflow-list`, without the "Plus" item: one marked edit in that file, around the list's render and the "Plus" item, justified because no setting stops the overflow list from moving items. The plain list keeps `ref="overflowMenu"`, which `assets/header-menu.js` lists in `requiredRefs`. Its overflow getters use optional chaining on the list's shadow root (`overflowMenu`, `overflowListHovered`, the first overflow item) and `#getOverflowListLinksHeight` falls back to 0, so with no shadow root and no `slot` attributes every item takes the default-slot path; `assets/header.js` reacts only to the overflow list's `overflowMinimum` event, which never fires, and `setHeaderMenuStyle()` then chooses the drawer only for touch devices. The plain list gives up Horizon's switch to the drawer when the menu reaches its minimum: a pointer window from 750 px always gets the desktop menu, and a longer menu wraps to a third line instead, which the three-line criterion and the label guidance cover. T35 confirms this in the browser before relying on it; if Horizon's script needs more than the ref, stop and report it rather than editing Horizon's JavaScript. With the setting off, Horizon's overflow list returns unchanged.
- **One CSS row.** Logo, menu, field and icons sit in one flex row: the menu's basis is its one-line width and it may shrink; the field grows into what is left and never goes under 200 px; so the menu keeps one line while the field can have 200 px, and past that the field holds at 200 px while the menu shrinks and wraps. The menu list is a block of inline items with `text-wrap: balance`, centred; the narrow-header step and the field's icon state are container queries on the header. The mock sizes the field in JavaScript only because B lays the menu over a second row; the build has no script for this. The space beside a two-line menu is accepted.
- **Panels under a taller header.** Horizon positions panels from the header's bottom edge; the panel takes `text-align: start` and normal wrapping so it doesn't inherit the menu's centring or balancing.
- **Search field.** The shared markup of `blocks/gamma-search-entry.liquid` and `assets/gamma-search-entry.js`, rendered in the header by a `gamma-header-search` snippet through one marked edit in `sections/header.liquid`, with a header setting to turn it on and a second to keep the icon on the home template (a render-time choice, so nothing toggles after load).
- **Store links** moved out of the main menu to their own menu (G34); the main menu holds the six equipment items.
- **Mega menu.** A `gamma-mega-menu` snippet rendered in place of `snippets/mega-menu-list.liquid` through one marked edit in `blocks/_header-menu.liquid` (option 2 of the gate 2 record), keeping Horizon's classes, hover timers, keyboard handling and drawer. It assigns each group to a column when it renders, from what Liquid knows:
  - Weights, in tenths so comparisons are exact integers: a group counts 10 plus 10 per line of its heading plus 10 per line of each link, where a heading takes one line per 24 characters and a link one per 34 (rounded up); a childless category counts 6 plus 10 per line of its heading.
  - Choice: every column non-empty (with two groups, two columns); the assignment with the shortest longest column; on a tie, the smallest gap between longest and shortest; then the one that moves groups least from menu order (the fewest places where a group lands in an earlier column than the group before it).
  - Search: columns are numbered by their first group, so the first group is always in column 1 and each later group goes into a column already used or the next new one. That lists each distinct split once (301 splits for seven groups, 966 for eight, against 3^n labellings) and gives the same result as the mock, which T35 confirms on today's menus. It runs as one nested loop of at most three per group, up to eight groups; above eight, or if the search exceeds its budget, a greedy assignment places the groups in menu order, each into the lightest column. The budget: at most 3 ms added to the header group's median render (`shopify theme profile`, `performance-check`) on any template. T35 first measures a throwaway version on Gamma-Dev's development theme (the standing rendered-check preview), records the render time and any Liquid limit before choosing, and the plan records which rule is in force.
  - The rental note is rendered after the columns and never weighed; it shows in the panels named above. Its title and sentence are theme content in the locale files (editable in Admin); its links come from the rental site settings, `shop.phone` and a page picker for the store information page. The rental panel is the one whose top-level link matches the rental site address in Theme settings; the other panel is the one whose top-level link is the collection named in the note's setting.
- **Footer.** Horizon's own footer and utilities sections: the footer section's background colour on the palette's Concrete role and the utilities section's on Coal, with Horizon's contrast override giving Coal and Paper text; the blocks' own settings; and Gamma-scoped CSS for the grid, rules, headings, field and icons. The "Visit us" text block and the logo block are removed from `sections/footer-group.json`, not hidden. No new section, no Horizon file edit and no script.
- **Horizon files:** `sections/header.liquid` (one marked render for the search field, and its two settings in the section's schema), `blocks/_header-menu.liquid` (one marked edit for the plain list and one marked render for `gamma-mega-menu`) and `config/settings_schema.json` (the `gamma_menu_rows` setting and the rental note's collection, in Gamma's own group). `README.md` lists them with the selectors used: the header row and columns, `.menu-list__list-item`, `.menu-list__link`, `.menu-list__submenu`, `.mega-menu__*`, `header-menu`'s refs, the footer's `.footer-content`, `.menu__heading`, `.menu__item`, `.email-signup__*`, `.social-icons__*` and `.footer-utilities`.

#### Edge cases and quality

- A longer menu or longer labels could need three lines; balancing still applies. Content guidance: keep top-level labels under about 24 characters (the longest today, « Pièces et accessoires », is 21) and the main menu at six items; a seventh item or a longer label is checked at 768 and 1024 px in French before it is published.
- Three-level menus; the cart docked and closed; the sticky header stuck and scrolling up with one and two lines; a missing logo; touch laptops (the drawer); a panel taller than the window; 200% zoom.
- The footer with the map's automatic loading on and off, a holiday notice, the newsletter's error and success states, and long French menu labels.
- The theme editor's header and footer settings.

#### Acceptance criteria

- [ ] In French and English at 768, 990, 1024, 1100, 1180, 1280, 1440 and 1920 px, with the cart closed and docked: no "Plus" ever; one line at 1440 px in French and from 1280 px in English; two lines elsewhere, whose lengths differ by less than the widest item; the header 77 px or 100 px with the logo, field and icons centred on it.
- [ ] The six current items never take three lines at any width from 750 to 1920 px in either language, swept in 10 px steps.
- [ ] The field is the one-line spare width and at least 200 px, 200 px when the menu wraps, the icon in a header under 990 px and on the home page; nothing in the header moves after load (CLS 0 from the header).
- [ ] Panels open under the last line with the open item's underline kept, by hover intent, click and keyboard, with Escape and focus return as before; each panel's groups are whole, in at most three columns, in menu order within each column, with the rental note in its own column or, in a panel under 1180 px, its strip.
- [ ] Each panel's height is measured and recorded at 768, 1024, 1280 and 1440 px in both languages under the two-line and one-line header; at 1366×768 and 1440×900 a panel taller than the window scrolls inside, and every link is reachable by keyboard and scrolled into view.
- [ ] With the two-line menu, moving the pointer from each first-line item down to its panel reaches the panel without opening another item.
- [ ] The column assignment matches the rule in force for the Tools and Parts panels in both languages, with each panel's expected column contents recorded in the plan, and the header group's median render adds at most 3 ms against `927b82d`.
- [ ] The footer renders as specified at 1440, 1280, 1024, 768 and 390 px in both languages (at 768 px on Horizon's tablet grid); from 1280 px the hours caption's and menu headings' rules are on one line; the map works with automatic loading on and off; the newsletter shows its errors; nothing overflows at 200% zoom; and the footer's settings survive the theme editor.
- [ ] The revamp checks pass on ten templates for the header and on the home, contact and product pages for the footer.

#### Built so far

T12 (integrated 2026-11-23): the footer bands (visit, menus, brand) with the four menus in one group, the map at 320 px, `localization_font: body`, the narrow-screen header for windows under 300 CSS px, and drawer rows of 48 px with 44 px controls, all through settings and scoped rules in `assets/gamma-branding.css`. The underline, drawer and footer rules change in place; the drawer moves to G35.

#### Built so far

The header and mega menu revamp (T35, `feature/revamp-header`; rendered on Gamma-Dev's development theme on 2026-12-02 and 2026-12-03): the header settings above, with the logo at 36 px (44 px on phones) from the logo settings and 42 px from 1440 px in CSS; Theme settings > Header > `gamma_menu_rows` and the marked plain list in `blocks/_header-menu.liquid`; one grid row (logo at its own width, the menu up to its one-line width, the icons taking the rest) with the list as inline items under `text-wrap: balance`; the narrow-header container query, with 5 px link padding instead of 6 px so French fits two lines at 768 px; the 2 px Coal underline; the search field (`snippets/gamma-header-search.liquid`, sharing the home block's component); the square cart count; `snippets/gamma-mega-menu.liquid` with the rental note, its collection and information page in Theme settings > Header (Tools & equipment and the contact page on Gamma-Dev). The phone menu keeps its language select through a marked line in `snippets/header-drawer.liquid`, because Horizon's drawer reads the header's `show_language`.

- The plain list passed the browser check before it was built on: Horizon's menu script needs only the `overflowMenu` ref; with a pointer the desktop menu stays at 768, 1024 and 1440 px, with touch the drawer is used, and hover, Enter and Escape behave as with Horizon's list, with no console error.
- The 10 px sweep from 750 to 1920 px: French on one line from 1360 px and two lines from 770 to 1350 px; English on one line from 1270 px and two lines below; never "Plus"; the two lines differ by less than their widest item. French wraps to three lines at 750 and 760 px only. The header measures 77 px with one line and 101 px with two, its 1 px rule included.
- Column rule in force: greedy. The exhaustive split search cost about 101 ms of Liquid per page for the three panels; greedy (the first three groups open the columns, each later group goes into the lightest one) costs about 4 ms once the note's settings are read once per page. Columns at 1280 px in French: Tools [Scies et outils de coupe, Par marque | Pelouse et jardin, Outils et équipement de chantier | Nettoyage et entretien, Autres équipements, Par système de batterie] with the note; Parts [Accessoires pour…, Carburants, lubrifiants et produits chimiques | Coupe et perçage, Sécurité et vêtements de travail | Fixation et ancrage, Accessoires pour barbecue], as the revision G capture shows; Rentals [Béton, maçonnerie et toiture, Énergie, air et eau | Terrassement et paysagement, Déménagement et événements | Chantier et accès, Intérieur et finition] with the note.
- The review of 2026-12-04 on `4e6c37f` measured what was open here. Pointer paths: a straight path from « Outils et équipement » or « Pièces et accessoires » down to its panel crosses a second-line item and closes the panel at 1024 and 1280 px in French (T44). Panel heights: at the top of the page a scrolling panel ends 39–40 px below the window at 1024×900, 1280×900, 1366×768 and 1440×900, because its cap leaves out the status row (T44); Tab reaches every link of the Tools (50) and Parts (45) panels, with the links at the panel's foot 1–4 px below the window. Touch layout: from 990 px the search field overlapped the account and cart icons (T43). Cold loads: the font swap moves the row and re-wraps the menu, 0.035 at 750 px in English (T49). Horizon behaviour found there is listed under [Completing the revamp](#completing-the-revamp).
- Open: the panels at the other widths and in English, the note's strip, the cart docked, the revamp checks and T34's card-block part of the theme editor check (G25), which passed for T35's own settings and sections; the Liquid cost against `927b82d` was accepted by Chris on 2026-12-03 (G33). `npm run check:all` passed on T35's tree with the seven known Horizon warnings and 31 tests. On 2026-12-04 Chris approved T35's other choices as built (Q53); French at three lines at 750 and 760 px and the menu's same-tab rental links (Q52) are fixed by T47 and T48.

### G31 — Business-information pages

**Priority:** P3. **Status:** Implemented for the original rendering (T13); revamp planned (T54). **Dependencies:** G15, G16, G17, G25, G38.

#### Purpose

About, contact, service, warranty, FAQ, policy and rental-terms pages build trust and answer practical questions. They should read like the rest of the revamped storefront.

#### Expected behaviour and functional requirements

- Page titles in the page-title role; prose in the reading role (17 px at 1.65 within 64ch); body headings by level in the section and group roles, with `h4`–`h6` in bold body text; fine print as before.
- Contact page: the details and hours (G38) as a plate, departments as framed cards, the map (G17) in a framed tile, and the form with one primary button.
- Tables follow the specification table: labels in the label role, values in body text, 1 px Frame rules, no shading; the phone layout of T13 stays.
- One disclosure style for FAQ, warranty and policy rows and the product information rows: group-role titles at 20 px on Frame rules, 44 px or taller.
- The leaf-blower comparison page keeps its authored content in the new roles.

#### Appearance and placement

Not mocked in revision G: a short mock-up of the contact page and one long-text page precedes the build.

#### Technical requirements and compatibility

Page bodies stay merchant content; styles apply to the rich-text output and the existing blocks through `assets/gamma-page-content.css` and `assets/gamma-branding.css`. No Horizon file is edited.

#### Edge cases and quality

Long tables on phones, pages without a lede, documents in one language, a holiday-hours notice, maps off, and an empty FAQ topic.

#### Acceptance criteria

- [ ] About, contact, service, warranty, policy, rental-terms and FAQ pages share the title, prose, heading, table, disclosure and plate treatments.
- [ ] Hours, map, directions and the contact form behave as before.
- [ ] The revamp checks pass on those pages.

#### Built so far

T13 (integrated 2026-11-27): `assets/gamma-page-content.css` on every page and policy; `blocks/gamma-warranty-policies.liquid` and `blocks/gamma-faq.liquid` rendering rows with `snippets/gamma-disclosure-row.liquid` and sorting through `snippets/gamma-sort-key.liquid`; the contact page's Concrete panel; 32 approved FAQ entries on Gamma-Dev and Primary. The panel and disclosure rules change in place.

### G33 — Store status row

**Priority:** P3. **Status:** Revamp built on `feature/revamp-header` (T35) and integrated into `dev` on 2026-12-03 by the merge `0f9a408`. **Dependencies:** G03, G16, G25. Gate 2 feature F1. G34 supplies its store-link cells.

#### Purpose

Answer "are they open today, how do I call, how do I get there" on every page before anything else, for the customers who phone or visit, and carry one short announcement without ever displacing those facts.

#### Expected behaviour and functional requirements

- One row above the header on every page, left to right: today's hours with a clock icon, the phone, the store links (G34) from 750 px, a flexible space, the announcement, and the language control.
- Today's hours come from the entry G16 selects (override, exception or regular hours) for today's weekday in the shop's time zone: "Ouvert aujourd'hui 7 h à 17 h" / "Open today 7 AM to 5 PM", or « Fermé aujourd'hui » / "Closed today" when the day's value is exactly « Fermé » / "Closed" (Q35). Liquid renders the day, and a cached page keeps it until Shopify renders the page again, as G16 records for the hours tables, so the row and the tables always show the same entry. The day's value is shown as authored (English values are authored as "7 AM to 5 PM", a content rule (Q35)). Without a usable entry the cell shows G16's contact fallback as a link to the store information page.
- The phone is the store's phone from Settings > Store details (`shop.phone`), shown as entered, "Appelez-nous (514) 481-5631" / "Call us (514) 481-5631", as a `tel:` link.
- The language control is Shopify's localization form with one button naming the other language ("English" / "Français").
- The announcement, all section settings: text (one line, translatable), a "highlight" checkbox, a link and a link label (translatable). There is one announcement and no rotation. What shows, in order of precedence (Q38): while the entry G16 selects has its holiday notice turned on, that notice's text, as plain text, as a highlighted announcement linked to the store information page (G30's page picker) with « Voir les heures » / "See the hours", even when the merchant's own announcement is set; otherwise the merchant's announcement, when its text is set; otherwise nothing.
- The row is always one line. When its content doesn't fit, it compacts one step at a time, only as far as needed: (1) "Aujourd'hui 7 h à 17 h" / "Today 7 AM to 5 PM"; (2) the number without "Appelez-nous"; (3) "EN" / "FR"; (4) Itinéraire to its icon; (5) the clock with "7 h à 17 h" / "7 AM to 5 PM", or "Fermé" / "Closed"; (6) the phone to its icon. Only then is the announcement cut with an ellipsis. Hidden words stay in the accessibility tree, and icon cells carry their full text as a tooltip. The announcement stays on the right and never replaces the hours.
- A cut announcement becomes a disclosure button (`aria-expanded`) that opens across the whole bar, edge to edge, its text on the page margin. Its link becomes a separate 44 px icon button at the right, an arrow for this store's pages or the new-tab icon (with a hidden "(nouvel onglet)" / "(new tab)") for another site, named by the link label, because an announcement may be anything (a launch coupon code, for one). Escape (focus returns to the button), a second activation, a click or tap elsewhere, or tabbing out closes it. Nothing re-measures the row while it is open. Hover doesn't open it: only tap, click, Enter or Space (Q36).
- An announcement that fits is plain text, or a link when it has one.
- Under 750 px the store links leave the row for the foot of the phone menu (G35); from 750 px they are in the row only.

#### Appearance and placement

Coal, 40 px tall (44 px on phones), Inter 14 px Paper text (13 px on phones). Cells are sized to their content with 14 px each side (12 px on phones) and a 1 px rule of Paper at 24% between them; the first and last cells sit on the page margin; icon cells and the language control are at least 44 px wide; icons are 16 px. The hours are regular weight; the store links and language 600. The announcement is Paper at 82%; a highlighted one is the single Signal Yellow cell with bold Coal text and no rule. The open announcement covers the row in Coal, or Signal Yellow when highlighted. Focus is a 2 px Paper outline inset by 4 px (Coal on Signal Yellow).

#### Technical requirements and compatibility

- A `gamma-status-row` section in the header group, placed in `sections/header-group.json` in place of Horizon's announcement section, which stays in the theme unused; its welcome placeholder goes with it. The store-links cells render G34's snippet.
- `assets/gamma-status-row.js`, a custom element owning the compaction and the disclosure. Compaction depends on the rendered width of merchant and translated text, so neither Liquid nor CSS can choose the steps exactly. CSS container queries set the default step for each width range from the widths measured in both languages, so on a typical load the script changes nothing; the script corrects the step only when the content differs, watching the row's width only, re-fitting after fonts load and on `shopify:section:load`. Moving cells sideways counts as layout shift, so the correction must happen before first paint or not move anything measurable. It exports the step choice (given a fits test) with unit tests in `tests/gamma-status-row.test.mjs`.
- Without scripts the row shows the full forms, CSS hides "Appelez-nous" and the long hours label below fixed container widths, and the announcement is cut with an ellipsis.
- No Horizon file is edited.

#### Edge cases and quality

Closed today; a holiday override; no hours entry; no phone; no store menu; a long French announcement; a highlighted announcement with an external link; 320 px and 200% zoom (every step taken and the announcement cut); forced colours; screen readers reading the compacted cells; the theme editor changing the text; the phone menu opened while the announcement is open.

#### Acceptance criteria

- [ ] At every width from 320 to 1920 px, in both languages, with no announcement, a short one, a long one and a highlighted one with an internal and an external link, the row is one line of the stated height with its ends on the page margin, and the steps apply in order and only as needed (the step at each width recorded).
- [ ] The hours show today's value of the entry G16 selects, verbatim, the same entry as the hours tables, and the closed form on a closed day.
- [ ] Layout shift attributed to the row is 0 at the eight test widths in both languages, on a cold load and after fonts load.
- [ ] The cut announcement opens and closes by tap, click, Enter and Space; Escape returns focus to it; tabbing out or clicking elsewhere closes it; `aria-expanded` follows; its link button is named by the label and marks a new tab.
- [ ] The accessibility tree gives every compacted cell its full text (a screen-reader pass when one is available); icon cells are at least 44 px.
- [ ] The unit tests for the step choice pass, and the revamp checks pass on the home page, a product page and the contact page.

#### Built so far

T35 (`feature/revamp-header`; rendered on Gamma-Dev's development theme on 2026-12-02): `sections/gamma-status-row.liquid` in place of Horizon's announcement section in `sections/header-group.json`, with the announcement settings and the holiday notice's precedence, and a page setting for the store information page; `assets/gamma-status-row.js` with the step choice and its unit tests. Rendered in French and English from 320 to 1920 px as one line of 44 or 40 px with no overflow; a long highlighted announcement is cut at 390 and 1024 px after step 6 and opens and closes by click, a second click, Enter, Space, Escape (focus stays on it) and a click elsewhere, with its link button at the row's end; it fits whole at 1440 px. With Gamma-Dev's store phone entered, the review of 2026-12-04 on `4e6c37f` rendered the row with the phone cell at 320, 360, 390, 430, 750, 768, 1024, 1280, 1440 and 1920 px in both languages: one line of 44 px below 750 px and 40 px from 750 px, no overflow and no announcement cut, and the script left the container-query step in place every time. Steps in French: 5 at 320–390 px, 2 at 430 px, 5 at 750 and 768 px, none from 1024 px; in English: 6 at 320 px, 5 at 360 px, 3 at 390 px, 2 at 430 px, 4 at 750 and 768 px, none from 1024 px. Cold loads attribute small shifts to the row when Inter replaces the fallback font (0.035 with the header at 750 px in English), against this feature's criterion of 0; T49 fixes it. With the header, it adds 6–11 ms of Liquid per page over the `927b82d` baseline on two of three measured pages, over the 3 ms budget: the hours lookup now runs for the row and for the footer's table, and the store links load their pages to recognise the contact template. Chris accepted that cost on 2026-12-03; it is measured again on Primary's data before launch.

### G34 — Store-links menu

**Priority:** P3. **Status:** Revamp built on `feature/revamp-header` (T35) and integrated into `dev` on 2026-12-03 by the merge `0f9a408`. **Dependencies:** G03. G33 and G35 render it.

#### Purpose

Keep the store's own pages out of the equipment menu while keeping them one click away: in the status row on wider screens and at the foot of the phone menu.

#### Expected behaviour and functional requirements

- A second Admin menu, "Le magasin" / "The store", holds the store links (Itinéraire, À propos, Nous joindre; values under [Store data and content](#store-data-and-content-for-the-revamp)). Theme settings name it with G03's language counterpart settings, so menu edits in Admin need no code change.
- `snippets/gamma-store-links.liquid` renders its top-level links in two forms: status-row cells (G33) from 750 px, and the phone menu's Concrete group (G35) below 750 px, which starts with "Appelez-nous" and the number because the open menu covers the status row.
- Icons follow the link, not its handle: a link to another site is the map pin with the new-tab icon and a hidden "(nouvel onglet)" and opens in a new tab (the store menu's only external link is directions; another one would need its own icon rule); a page using the `contact` template is the envelope; any other link is the information icon.

#### Appearance and placement

In the row: cells as G33. In the phone menu: a Concrete group 24 px below the menu, 2 by 16 px padding, 48 px rows of Inter 15 px bold Coal with 18 px icons (14 px for the new-tab mark), rules of Coal at 16% between rows, no heading.

#### Technical requirements and compatibility

No hardcoded handles or URLs; the menu, its translations and destinations are Admin content. The row shows up to three store links; the content step keeps the menu at three.

#### Edge cases and quality

No menu chosen (nothing renders), a fourth link, nested links (ignored), long French labels, and a missing phone (the call row is omitted).

#### Acceptance criteria

- [ ] Editing, adding or removing a store link in Admin changes both placements in both languages without a code change.
- [ ] The main menu holds only the six equipment items, with no store links.
- [ ] Icons and the new-tab note follow each link's type.

#### Built so far

T35 (`feature/revamp-header`): `snippets/gamma-store-links.liquid` and Theme settings > Store links (with the language counterparts); on Gamma-Dev the `le-magasin` menu (S9 item 2). Gamma-Dev's primary language is English, so the menu is titled "The store" with « Le magasin » and the link titles as French translations. Both placements render in both languages with the icons by link type.

### G35 — Phone menu

**Priority:** P3. **Status:** Revamp built on `feature/revamp-header` (T35) and integrated into `dev` on 2026-12-03 by the merge `0f9a408`. **Dependencies:** G03, G25, G34.

#### Purpose

Give phones and touch tablets the same menu in the new language, with the counter still reachable while the menu covers the status row.

#### Expected behaviour and functional requirements

- Horizon's drawer, with the six-item menu and its submenus (G03's language resolution), stays on any touch device at every width, tablets included.
- Below 750 px its foot holds the store group (G34) with the call row first; touch tablets from 750 px keep the store links in their status row.
- A framed language control (the native localization select) closes the menu.

#### Appearance and placement

Paper, with no thick top rule. The close button is a framed 44 px square with a 20 px Coal cross; top-level items are Oswald 22 px on 54 px rows over 1 px Frame rules, with a 44 px caret target holding a 16 px chevron. A submenu has a bar with framed 44 px back and close buttons and its title in the group role at 20 px; its group headings sit on a 1 px Coal rule, and child links are full-width 44 px rows of Inter 15 px on Frame rules, with none after the last. The language select is 44 px with a 1 px Control border, 2 px radius and its own chevron.

#### Technical requirements and compatibility

Scoped CSS on `header-drawer` and the header menu block's drawer settings first; the store group through one marked render of G34's snippet in `snippets/header-drawer.liquid`, justified because the drawer has no slot for extra content. Horizon's drawer script, focus handling and `setHeaderMenuStyle()` are unchanged.

#### Edge cases and quality

Long French labels at 320 px, three-level menus, 200% zoom, a touch laptop at 1440 px, the drawer opened from a stuck header, and Escape.

#### Acceptance criteria

- [ ] Every target in the drawer measures at least 44 px, top-level rows 54 px.
- [ ] The store group shows below 750 px only, call row first; the language control switches language.
- [ ] Opening, submenus, back, close, Escape and focus containment behave as before; the revamp checks pass at 320, 390, 768 and 1024 px with touch.

#### Built so far

T35 (`feature/revamp-header`): scoped CSS on the drawer and the marked store-links render. Measured at 390 px with touch: top rows 54 px in the group role at 22 px, child rows 44 px spanning the drawer, close and back framed 44 px squares on the 16 px margin, the store group inset on the margin below 750 px, the language select 44 px and framed. The review of 2026-12-04 on `4e6c37f` ran the behaviour checks at 320, 390, 768, 1024 and 1440 px with touch: the drawer opens, submenus open and go back, focus stays inside, and Escape and the close button close it, with every target at least 44 px and the top rows 54 px; the store group shows below 750 px only. After Escape or close, focus goes to the page rather than the menu button, which is Horizon's behaviour (`assets/header-drawer.js:111-142`). Open: a physical touch laptop and the revamp checks.

### G36 — Home doors

**Priority:** P3. **Status:** Planned (T52). **Dependencies:** G15, G25. Gate 2 feature F5.

#### Purpose

Show at the front door the three things Gamma does, buy, rent and repair, as photographs a customer can follow.

#### Expected behaviour and functional requirements

- Under the hero, three doors: Acheter, Louer and Faire réparer by default. Each is one link holding its image (3:2), title, one line and an arrow; merchants set every image, title, line and link, and may show one to three doors.
- A door to another site (the rental catalogue) opens in a new tab and says so in hidden text; the Louer door's default destination is the rental site address for the current language from Theme settings.
- A door without an image shows the empty state: a Concrete 3:2 tile with the Gamma monogram at 8% Coal and no words.

#### Appearance and placement

Three columns 20 px apart within the page margins, 40 px below the hero; each a Paper card with a 1 px Frame and 2 px radius, the image filling its 3:2 tile from its Admin focal point, the body 16 by 18 px with the title in the group role at 26 px, the line in Ink 15 px and a 22 px arrow at the right. With a fine pointer, hovering darkens the frame to Control, underlines the title (2 px) and moves the arrow 4 px over 160 ms; focus is a 2 px Coal outline 2 px out. On phones the doors stack 12 px apart as rows with a 120 px image (at least 96 px tall), 12 by 14 px body and a 22 px title.

#### Technical requirements and compatibility

Prefer Horizon's `section` and its blocks: if a `group` can be one link containing its image and text with the frame from settings, use it; otherwise add a `gamma-door` theme block inside Horizon's `section`, which keeps the three-column layout and gap in section settings. Images use `image_tag` with widths and `sizes` for a third of the page and 120 px on phones, lazy-loaded below the hero.

#### Edge cases and quality

Missing images, long French lines, one or two doors, an external link, 200% zoom and the theme editor.

#### Acceptance criteria

- [ ] Images, titles, lines and links change from the theme editor with no code change; empty images show the monogram state.
- [ ] Each door is a single link with a name that includes its title (and the new-tab note where it applies).
- [ ] The revamp checks pass on the home page with zero, one and three images.

### G37 — Ad band

**Priority:** P3. **Status:** Planned (T53). **Dependencies:** G25; G19 for Brand badges.

#### Purpose

Let Chris place any number of distinct, unique ads on any page, each set on its art like a printed plate, within the design language.

#### Expected behaviour and functional requirements

- A `gamma-ad-band` section usable on every template and in every section group except the header group, any number of times, each instance independent: its styles come from its own settings through custom properties on its element, never from another instance or a page-specific selector.
- Content blocks in any order: an ad heading (`gamma-ad-heading`), Horizon's `text` block and Horizon's `button` block (label, link, primary or secondary style).
- The ad heading block: the heading, its role (display, or the page, section or group heading roles), the display size step (S, M or L), the semantic level (`h2` by default), a Brand reference (the `brand` metaobject) with a toggle for its badge, a category line with its toggle. When the badge or category shows, the heading's accessible name includes them.
- Section settings:
  - **Art:** a desktop image and a phone image (falling back to the desktop image), each cropped around a focal point set on the ad itself (horizontal and vertical position, 0–100%, for desktop and for phones), defaulting to the focal point set on the image in Admin, or colour only with no art.
  - **Stage:** height or ratio for desktop (small, medium, large, 16:9 or 21:9; medium is the mock's `clamp(420px, 34vw, 520px)`, small `clamp(320px, 26vw, 420px)` and large `clamp(520px, 42vw, 640px)` (Q51)) and for phones (4:5, 1:1 or 3:4; default 4:5); the background colour behind the art (default Concrete); the content inset for desktop (16–80 px, default 40) and phones (12–40 px, default 20).
  - **Copy:** position on a 3 × 3 grid for desktop and for phones (default bottom left); text alignment (follow the position, start, centre or end); text width (16–40 rem, default 34); text colour.
  - **Backing:** a colour with opacity for desktop and another for phones, each off when empty, using Shopify's `color` setting with `alpha: true` (as Horizon's overlay colour does), so no separate opacity setting is needed; padding for each (default 28 px desktop, 20 px phones).
  - **Frame:** the plate frame with its 3 px Coal top line, on by default.
  - **Foot strip:** on or off; two facts (label and text, translatable) and a third cell with a label (default "Conseils" / "Advice") and the store's phone from `shop.phone`; empty facts aren't rendered.
  - **Spacing:** padding above and below (Horizon's spacing settings).

#### Appearance and placement

Within the page margins. The plate's stage fills with the art and the copy is set on it as if printed: the kicker (Brand badge and category, Inter 15 px semibold), the heading (display role by default, model codes at the chosen step), text 17 px within 36ch, and a button with an 18 px arrow. The foot strip is Coal with cells like the status row: labels Paper 74% at 13 px, values Paper 15 px semibold, 14 by 40 px cells with Paper 24% rules; below 990 px the cells stack as rows with the value at the end. The mock's address parameter `?gm_ad=<position>,<light|dark>,<s|m|l>,<phone position>,<backing>,<phone backing>` shows the settings (backing such as `coal@80`).

#### Technical requirements and compatibility

Horizon's `hero` and `media-with-content` sections can't carry this: they have one alignment for every width, no phone position, an overlay over the whole stage rather than a backing behind the copy, and no frame or foot strip; Horizon's `section` adds a background image and border but no phone image or position. So the ad is a new section that reuses Horizon's `text` and `button` blocks and renders `snippets/gamma-ad-plate.liquid`. A theme block isn't needed now; if an ad is later wanted inside another section's grid, a block can render the same snippet. The art uses `<picture>` with the phone source below 750 px, `image_tag` widths and `sizes` for the page width, `object-position` from the image's focal point, eager loading only when the section is among the first two on the page. No script.

#### Edge cases and quality

Busy or light art without backing (text contrast measured on the actual art at each width; below 4.5:1 the backing is required and recorded as a content rule), colour only, no blocks, a heading only, two instances on one page with different settings, the band in the footer group, long French copy at 320 px, 200% zoom and the theme editor.

#### Acceptance criteria

- [ ] Two instances on one page, and one in a section group, render independently with different settings in both languages.
- [ ] Every setting above changes the rendering as specified at desktop and phone widths; positions and backings apply separately per device.
- [ ] With backing on, text against the backing measures at least 4.5:1; the heading's accessible name includes the brand and category when shown.
- [ ] The revamp checks pass with the art present, colour only, and the foot strip on and off.

### G38 — Hours table

**Priority:** P3. **Status:** Planned (T40). **Dependencies:** G16, G25.

#### Purpose

Show the week's hours in the contact page and the footer in the same language as the status row, so the schedule reads as one fact wherever it appears.

#### Expected behaviour and functional requirements

- G16's selection, seven values, holiday notice and highlighted days stay as they are; only the table's presentation changes, and one style serves the contact page and the footer.
- The caption is a heading in the group role (Oswald 1.375rem, 22 px, at 1.15) on a 1 px Coal rule, with 10 px between the text and the rule and 6 px below it: the same box as the footer's menu headings, so their rules line up. No letter-spaced capitals label.
- Rows are Inter 16 px at 1.3 with 9 px above and below, on 1 px Frame rules; days are left-aligned and hours right-aligned in tabular figures, both in Coal.
- The holiday notice sits in the notice shell above the rows; highlighted days are bold, with no reliance on colour.
- The table sits on Paper on the contact page and on the footer's Concrete (Q42), with the same Frame rules on both.

#### Appearance and placement

As the footer on the revision G page (version 7) and `mock/g/h/foot-after-*.png` show it. The compact layout keeps all seven values readable; the contact page's placement follows the same style without a separate mock-up.

#### Technical requirements and compatibility

Change `blocks/gamma-store-hours.liquid`'s styles and the shared tokens; selection logic (`snippets/gamma-store-hours-entry.liquid`) is untouched.

#### Edge cases and quality

Long French closure text, a holiday override, the contact fallback, 320 px and 200% zoom.

#### Acceptance criteria

- [ ] Both placements render the same entry as the status row in both languages, in the one style above, with every pair measured; in the footer from 1280 px the caption's rule lines up with the menu headings' rules.
- [ ] The revamp checks pass on the contact page and the footer.

### Store data and content for the revamp

These are the store data changes and additions the design needs. On Gamma-Dev they run in S9 with the branch that needs them, after the store identity check in `AGENTS.md`. On Primary they run in S10 with the release that carries the revamp, because menus are shared by every theme and changing them earlier would change the published header. Before each change, read the current value and record it.

1. **Main menu** (`main-menu` in English, `main-menu-fr` through `menu_fr` in French; T35). Six top-level items in this order; groups are second-level links whose children are the third level. Existing links keep their current destinations and language counterparts (G03).

   | French | English | Groups and children |
   | --- | --- | --- |
   | Promotions | Promotions | none |
   | Outils et équipement | Tools & equipment | Scies et outils de coupe · Pelouse et jardin · Nettoyage et entretien · Outils et équipement de chantier (today's four groups, unchanged); **Autres équipements** / **Other equipment**: Génératrices, Rallonges et câbles, Barbecues (today's three loose links); **Par marque** / **By brand**: STIHL, ECHO, Shindaiwa, EGO, Hilti (item 3); **Par système de batterie** / **By battery system**: one link per active `battery_system` entry with a collection, labelled with the entry's name (item 4) |
   | Pièces et accessoires | Parts & accessories | today's five groups, then « Accessoires pour barbecue » / "Barbecue accessories" as a loose link at the end (Q41) |
   | Location | Rentals | six groups replacing today's alphabetical list, every category keeping its rental-site link and English label: **Béton, maçonnerie et toiture** / **Concrete, masonry and roofing**: Béton, Maçonnerie, Toiture; **Terrassement et paysagement** / **Earthmoving and landscaping**: Excavation, Compaction, Paysagement, Remorques, Treuils; **Chantier et accès** / **Jobsite and access**: Chantier, Échafaudages, Échelles, Équipement d'élévation, Conteneurs; **Énergie, air et eau** / **Power, air and water**: Génératrices, Compresseurs et outils pneumatiques, Chauffage, Ventilation, Éclairage, Pompes à eau; **Intérieur et finition** / **Interior and finishing**: Planchers, Peinture, Plomberie, Charpenterie et niveaux, Fixation, Mécanique et métal, Nettoyage; **Déménagement et événements** / **Moving and events**: Déménagement, Équipement événementiel. Group headings link to the rental catalogue's home for that language |
   | Équipement d'occasion | Used equipment | none |
   | Service | Service | none |

   "À propos" and "Nous joindre" leave the main menu. Correct the menu translations seen on Gamma-Dev in November 2026: « Emplacement » for « Location », an untranslated "Parts and accessories", and « Nous contacter » for « Nous joindre ».
2. **Store-links menu** (T35): a new menu titled "Le magasin", handle `le-magasin`, translated to "The store" with Translate & Adapt: Itinéraire / Directions (the directions URL that G17's map block generates for the store's address, read from the rendered contact page), À propos / About us (the about page), Nous joindre / Contact (the contact page). Theme settings > Store links names it.
3. **Brand collections** (T35): for STIHL, ECHO, Shindaiwa, EGO and Hilti, an automated collection where the vendor equals the brand, titled with the brand name in both languages and using the `brand-collection` template; reuse an existing collection for a brand where one exists.
4. **Battery-system collections** (T35): confirm each active `battery_system` entry's `collection` reference and that collection's French and English titles; create a missing collection the same way as the brand collections, by its product condition.
5. **Status row** (T35): the store phone in Settings > Store details, "(514) 481-5631". On Gamma-Dev, test announcements in both languages: a short one, "Livraison et cueillette en magasin" / "Delivery and in-store pickup" with no link; a long highlighted one, "Fermé les 25 et 26 décembre et le 1er janvier : bonnes Fêtes de la part de toute l'équipe" / "Closed December 25 and 26 and January 1: happy holidays from the whole team", linked to the contact page with the label "Voir les heures des Fêtes" / "See holiday hours"; and an external link to the rental site labelled "Catalogue de location" / "Rental catalogue". On Primary the announcement stays empty unless there's real news (Q38), so the row shows the holiday notice when G16's entry has one and nothing otherwise. Closed days in `store_hours` entries are written exactly « Fermé » / "Closed", and English open days as "7 AM to 5 PM", on both stores (Q35).
6. **Doors** (T52): Acheter / Buy, "Équipement et outils, en magasin et en ligne." / "Equipment and tools, in store and online.", linking to the Tools & equipment collection; Louer / Rent, "Le catalogue de location : appelez ou passez au comptoir." / "The rental catalogue: call or come to the counter.", linking to the rental site for each language; Faire réparer / Get it repaired, "Notre atelier, avec des pièces d'origine." / "Our service shop, with original parts.", linking to the Service page. Images: shots 2, 3 and 4 of the shot list; until they exist, Louer uses an existing rental photo and the other two show the empty state. Placeholder images with words are Gamma-Dev test content only.
7. **Ad band** (T53): on Gamma-Dev, one test instance on the home page from the mock (STIHL badge, "Souffleuse à neige" / "Snow blower", the model code "SFA 120" in display L, one sentence, "Voir la SFA 120" / "See the SFA 120" linking to a search for it, the foot strip on with "Achat: Au comptoir et en ligne" / "Buy: At the counter and online" and "Entretien: Notre atelier, pièces d'origine" / "Service: Our shop, original parts"), its art a marked stand-in from Gamma-Dev's files. On Primary no ad band is placed until its product, copy and photograph exist (Q38).
8. **Specification line** (T34): the product metafield definition `custom.card_spec_line` (name « Ligne de caractéristique (fiche) » / "Card spec line", single-line text, translatable, storefront access read) on both stores, and its values, written as the one fact that tells a product apart in a grid (« Batterie 36 V · 2,0 Ah » / "36 V battery · 2.0 Ah", « Essence · 50,2 cm³ » / "Gas · 50.2 cc"), for the products Chris names first.
9. **Translations** (with the branch that renders them): the home editorial panels' French text; "Optional accessories" / « Accessoires optionnels » and "You may also like" / « Vous aimerez aussi »; panel labels that only decorate their heading, cleared; specification labels in product data, with "Réalisations" for kW corrected to « Puissance » and the PS row to « Puissance (ch) »; Gamma's advice and included items translated where they are English on French pages.
10. **Footer** (T40): colours, spacing and the removal of the "Visit us" text block and the logo block are theme settings in `sections/footer-group.json`, so they change in the branch, not in Admin. The footer's text is theme content translated in Admin: the social heading "Follow us" / « Suivez-nous »; the newsletter heading's French; and the store's name in the contact text, "Gamma Equipment Rental" in English and « Location Gamma » in French (today the French pages show the English name). The copyright line shows the store's name from Shopify: Gamma-Dev shows "Gamma-Dev"; S10 reads what Primary shows and, if it isn't « Location Gamma », asks Chris before changing the store name in Settings, since it is used beyond the theme.
11. **Map previews on Primary** (T40): upload the three previews now on Gamma-Dev (`carte-statique-grande.webp`, `carte-statique-moyenne.webp`, `carte-statique-petite.webp`, made from the same address) to Primary's Files under the same names, or regenerate them with the script against Primary. Per-range previews follow only if T42's test is adopted.
12. **Checkout branding** (Primary Admin, the release; Q39): the logo; Gamma Red (`#ee2622`) for primary buttons; Coal (`#111111`) text on Paper with Concrete (`#f5f5f6`) for secondary surfaces; Inter for body text and Oswald for headings from Shopify's library; the smallest corner radius the editor offers.

## Phase 8 — Integrated acceptance

### G24 — Complete storefront verification

**Priority:** Required final gate. **Status:** Planned. **Dependencies:** All required G01–G23 and G25–G32 outcomes and their applicable merchant decisions.

#### Purpose

Establish that customers can complete whole journeys with consistent information across features. A correct price beside stale variant advice, a localized gallery that changes language after filtering, or a promotion that disappears from its detail page but remains in the cart can all escape isolated feature checks. Acceptance must cover these interactions and the native Horizon capabilities they affect.

#### Expected behaviour and functional requirements

- Reconcile the exact candidate tree, enabled settings/content and resolved decisions with every required feature.
- Test connected journeys in both languages, on mobile/touch and desktop/keyboard, including failure paths and asynchronous updates.
- Confirm that a product or option change leaves price, details, media, availability, promotion and the eventual cart line in agreement; filtering and later-page rendering must preserve the same language and eligibility rules.
- Verify shared business content across placements, and check that privacy changes have the agreed effects on maps and attribution while ordinary search and purchasing remain usable.
- Verify editor add/remove/reorder/save, no-JS content, accessibility, metadata and representative performance.
- Review the specified appearance and placement with complete content: product-header hierarchy, icon/text alignment, disclosures, notices, search groups, campaign cards and business-information layouts must remain coherent across languages, widths and asynchronous updates.
- Confirm affected checkout/account/notification handoffs where they depend on the theme's language, promotions or fulfillment information. Broader platform redesign is not implied.
- Verify the Sales Campaign System end to end: campaigns created and published through the G22 app appear correctly on campaign, product and cart surfaces; gift notices match actual cart eligibility without implying a cart or checkout gift; native discounts and promotional prices match their claims in cart and checkout summary; staff identify and record gift-entitled test orders; and the storefront keeps working while the app or VPS is unavailable.
- Separate passed, failed, blocked and not-run checks; return defects to their owning feature before acceptance.

#### Technical requirements and compatibility

Use the existing local checks, focused feature verification and rendering in Shopify for platform-dependent behavior. Reverify store identity, theme ID and role before connected testing. Compare with native Horizon at the current vendor baseline (4.4.0) using comparable content/conditions and review the complete diff. Establish representative performance limits and investigate regressions; local tests cannot prove actual Liquid Drops, native editor behavior, payments or external services.

#### Edge cases and quality

Include combined product changes, incomplete data, cached pages, overlapping promotions, unavailable services, long translations and independent component instances. Do not label merchant configuration or environment failures as native defects without evidence. Automated accessibility checks supplement manual focus, keyboard, screen-reader and reflow review; they do not certify accessibility by themselves.

#### Acceptance criteria

- [ ] Every required feature is represented by verified behavior, with optional/non-applicable scope recorded explicitly.
- [ ] Required connected journeys pass on the exact candidate configuration; unavailable checks remain incomplete and block the affected acceptance.
- [ ] Native purchasing, cart, pickup, localization, editor, media and applicable disclosures remain compatible.
- [ ] No unresolved critical purchasing, financial, navigation, localization or accessibility defect is accepted.
- [ ] Performance and metadata meet agreed requirements, and available/unavailable verification is reported accurately.
- [ ] Required visual hierarchies and responsive layouts are verified with real content, including long French labels, missing artwork, zoom and dynamically replaced output.
- [ ] The visual design language is applied consistently across campaign, product, cart, collection, search, home, navigation and business-information surfaces, and every shared-component change has its recorded review.
- [ ] The revamp's surfaces pass [the revamp checks](#building-the-revamp) on the candidate tree, and no template is slower than at `927b82d` beyond run-to-run noise.
- [ ] SCS scenarios — dealer-gift offers (STIHL battery, ECHO tiers, multiple gifts, conditional tool-plus-battery and two-unit offers, backordered gift, incomplete carts), mixed and multiple offers, expiry and pause, real automatic and code discounts, scheduled price changes and rollback, rental and product-free campaigns, English and French — pass on Gamma-Dev with actual Shopify behavior.
- [ ] App and VPS outage, restart and backup-restore drills leave storefront, cart and checkout unaffected.
- [ ] Pickup information agrees with the availability notice for in-stock, backordered, special-order, untracked and sold-out variants after variant changes on the product page and in Quick Add, in both languages (G08).
- [ ] French storefront and checkout wording follows the approved glossary on the candidate theme, and after publication on Primary the French checkout still shows the approved overrides (G32).
- [ ] The result is reviewable before any deployment or publication decision.

### Connected-journey matrix

| Journey | Required interactions and observations |
| --- | --- |
| Home → search → product | Immediate typing/paste/IME, recently viewed initialization, native/rental results, localized links/media and selected product information |
| Collection → filter/sort → Quick Add → cart | Correct specialized filters, numeric bounds, availability/media, later pages, swatches, quantities and back navigation |
| Product → variant → pickup → cart | Details, price, media, campaign and availability agree; the pickup summary and dialog match the selected variant's status (in stock, backordered, special order, untracked, sold out) with no earlier variant's wording left behind; location information and added line identity remain native |
| Campaign index → campaign page → product → cart | Lifecycle, ordering, offer and group membership, gift and redemption panels, product-page notices for the selected variant and matching cart-line gift notices, including incomplete conditions |
| Active campaign → expiry/pause → existing page/cart | Known-expiry presentation, claim margin, actual discount and price boundaries, app lifecycle actions and documented cache freshness limits |
| App edit → publication → storefront | Validation, preview, publication, owned discount and price creation, read-back before financial claims, drift detection after a manual Admin change |
| Qualifying order → staff gift record → fulfilment | Gift reference, optional Flow review tag, verification against the published offer version, tags and order edit, backorder contact, cancellation and return handling |
| App or VPS unavailable → storefront | Published campaigns, notices, prices, discounts, cart and checkout unaffected; jobs catch up after restart |
| Cart → checkout → confirmation | Mixed fulfillment, note, quantities, discounts, eligibility and supported language/terms/account/notification continuity; French checkout wording (pickup stock line, split-delivery messages) as approved, before and after publication |
| Any page → status row → call, directions or store page | Today's hours from the selected entry, the phone link, the store links and the announcement's disclosure, in both languages, at phone and desktop widths, with the phone menu's store group below 750 px |
| Contact → hours → map → directions | Current exception/override, translated notice, static fallback, activation, timeout/retry/disable and privacy withdrawal |
| Privacy choice → attribution/external media/search | Correct processing/activation conditions, revocation and useful native shopping when an integration is unavailable |
| Theme editor → storefront update | Add/reorder/remove/save/reset where applicable; settings, content ownership and lifecycle cleanup across multiple instances |

## Completion and verification

### Feature completion

A feature is complete when its functional requirements, applicable appearance/placement requirements and acceptance criteria are satisfied, its required content/setup is ready, affected native regressions have been checked, and blocking decisions are resolved. Code presence, a successful static check or a mock alone is insufficient for platform-dependent acceptance. Verification reduces risk; it does not guarantee a bug-free implementation.

Installation and the local checks are in `AGENTS.md`, "Checks". Beyond them, use focused automated checks for meaningful complex contracts such as money units, lifecycle, membership, status precedence, cancellation and response identity; this plan does not prescribe a large testing framework or additional infrastructure.

Actual Shopify data and access, editor persistence, native section updates, localized routing, form and payment behaviour and third-party integration boundaries need rendering in Shopify, with test resources; real customer messages and orders are not verification fixtures.

### Progress tracking

Maintain the feature-index status and the acceptance checkboxes in each specification. Use **Planned**, **In progress**, **Implemented**, **Blocked** or **Complete**; **Established** identifies the initial G01 foundation. **Implemented** means the local implementation exists but required external/rendered acceptance remains open. Record a blocked criterion and its prerequisite rather than treating unrelated work as blocked.

Keep feature IDs stable. Verification notes follow [From row to branch](#from-row-to-branch). Detailed investigation evidence and large reports belong outside the theme repository; this plan needs only enough information to maintain the requirements and current acceptance state.

Record material changes to required behavior, data contracts or architecture in the decision table below. Update the affected specification and dependency/index entries together. Routine implementation choices that do not change requirements do not need a decision record.

## Releases and the live theme

**Status:** In use (T30). Both stores publish `gamma-theme/live`, which carries release 0.1.0; the checks run on every push outside `live`, and passed on their first runs with the seven known Theme Check warnings and 28 tests. `LIVE_RELEASES` is `on`, so each push to `main` releases to `live`, and `live-pilot` can be released by hand; review tags are accepted from the addresses in `LIVE_REVIEWER_EMAILS`, and `STOREFRONT_URL` is the address the release checks. S7 has run; T31 hasn't started. Q28–Q30 were resolved on 2026-11-27, Q31 on 2026-11-28 and Q32 on 2026-11-30. The procedure for a release is in `README.md`, "Releases", and the `release` skill; this section holds the design and the pilot's results.

The theme stays buildless. Shopify minifies theme CSS and JavaScript when the storefront requests them, compresses them with Brotli or gzip, serves them with versioned one-year cache URLs and subsets `{% stylesheet %}` CSS to each page's render tree. Its minifier keeps identifiers, which leaves about 11 KB of brotli-compressed JavaScript on a first home-page visit (measured on 2026-11-21 against Shopify's Horizon demo store); a build step or transformed deploy branch would cost more in sync, debugging and Horizon-update work than that saves. CI instead checks every push, collects the changes made in Shopify Admin on the live theme for review, and moves the live theme to each release.

### Branches and the live theme

- `dev` receives integrated work. It is connected to the unpublished `gamma-theme/dev` on Primary (`190128586925`) and Gamma-Dev (`190287544556`), which also serves as the release candidate's preview on Primary (Q30).
- `main` receives releases from `dev` (Q28). On 2026-11-30 an unpublished `gamma-theme/main` on Gamma-Dev (`190287577324`) followed it; Primary's (`190128554157`) had been removed by the end of that day, leaving Primary's library with `gamma-theme/live`, `gamma-theme/dev` and a saved `Horizon` theme.
- `live` was created from `main` at `v0.1.0` on 2026-11-30 and is connected through the Shopify GitHub integration to the published theme of both stores, `gamma-theme/live`: `191182766253` on Primary and `191137808620` on Gamma-Dev. An editor save on either store is committed to `live` and then synced to the other store's published theme (Q34). It starts each release identical to `main`; after that its only commits are Shopify's: theme editor and code editor saves, app embeds and app blocks, and default theme content edited in Admin. `git diff $(git merge-base main live) live` is always exactly the set of admin changes not yet reviewed. Apart from Shopify, only the release workflow changes `live`; nobody pushes to it by hand, except Chris for a release that changes a workflow file (Q31).
- Editor saves on the live theme take effect on the storefront at once and stay on `live` until the next release. Pushes to `dev` and other branches don't touch `live` or the live theme.
- Admin content outside the theme files (Translate & Adapt translations, menus, metaobjects, pages and files) is unaffected by releases.

### Workflows

1. **Checks** (T30), on pushes to every branch except `live` and on pull requests: Node from `.nvmrc`, `npm ci --ignore-scripts`, `npm run check`, `npm run check:js`, `npm test`, and `git diff --check` over the pushed range. They fail on Theme Check errors and keep its warnings visible. No secrets, read-only permissions, and actions pinned to full commit SHAs (the repository is public).
2. **Admin-change collection** (T30), on pushes to `live` by Shopify's GitHub app. It keeps one open issue current: the `main...live` compare link, the commits with the editor each names ("Committed from shop"), and the changed files grouped as theme editor (`templates/`, `sections/*.json`, `config/settings_data.json`), theme content (`locales/`) and code (everything else, flagged, since it should be rare). Each new batch adds a comment. It never changes `live`.
3. **Release** (T30), on pushes to `main` and on a manual re-run, one run at a time:
   - The checks above.
   - A guard: `live` may be replaced only when it has no commits since the last release, or when its head is the commit named by the newest `live-reviewed/<date>` tag, signed by Chris and verified through GitHub's API. Otherwise the run stops, leaves `live` and the live theme unchanged, and comments on the issue with the edits made after the review.
   - The deploy: `git push --force-with-lease=live:<checked commit> origin <main commit>:live` with `GITHUB_TOKEN`, so a Shopify commit during the run makes it fail safely. No Shopify credential for Primary is stored in GitHub.
   - Afterwards it closes the issue, checks that `/` and `/en` return 200 without "Liquid error", and reminds that a failed sync shows only under the theme's **View logs**.

### Reviewing admin changes

Before a release, when `live` has admin changes:

1. `git fetch origin`, then read `git log` and `git diff` from `$(git merge-base origin/main origin/live)` to `origin/live`.
2. Start a `chore/live-edits-<date>` branch from `dev`; it brings the live storefront's own state into the repository, with no intended storefront change.
3. Apply the changes with `git diff <base> origin/live | git apply --3way`. Git compares the release commit, `live` and `dev`: edits to different parts of a file merge, and edits to the same lines stop as conflicts. Nothing is overwritten silently. Commit in logical steps with plain, signed commits, such as "Update home page from the live theme editor".
4. Move merchant content onto any changed schema (below), run `npm run check:all` and preview the result (below).
5. Tag the reviewed head with `git tag -s live-reviewed/<date> origin/live`. The tag records the review up to that commit, including edits deliberately left out, and keeps Shopify's commits reachable after `live` is replaced.
6. Integrate into `dev` and release.

The merge is textual, not JSON-aware, so a clean merge can still be wrong; the next two subsections limit and catch that.

### Content ownership and schema changes

- From launch the merchant owns the content JSON: `templates/*.json`, `sections/*.json` and `config/settings_data.json`. Developer branches change those files only where a schema change requires it, which keeps the overlap with editor saves, and the conflicts, small.
- A branch that renames or removes a setting, block or section names in its plan row the merchant JSON that must change. The review checks `live` for the old names and moves the merchant's content onto the new ones.
- Theme Check's `ValidJSON`, `JSONSyntaxError`, `JSONMissingBlock`, `ValidSettingsKey`, `ValidBlockTarget` and `ValidStaticBlockType` catch much of what a merge can break. They don't catch content left in a block whose purpose changed.
- If Shopify writes the JSON in a different layout or key order than the repository's files, Shopify's layout is committed once before launch, so a small editor save stays a small diff (S7).

### Preview before release

Each release candidate is rendered before it reaches `main`. Gamma-Dev lacks Primary's products and collections, so the faithful preview is an unpublished theme on Primary carrying the candidate; that is a store write (Q30).

Release 0.1.0 went from `dev` to `main` through [pull request 1](https://github.com/chris-gamma/gamma-theme/pull/1), merged locally by `77e7d1f` and tagged `v0.1.0`, both signed. Its preview was `b1f024b` served as a temporary development theme on Primary, with Primary's data, deleted afterwards: home, a collection, a backordered product with its pickup status, the cart, contact, FAQ, warranty, the bylaw chart, the promotions index and search, in French and English at 390 and 1440 px, all rendered without a Liquid error or sideways scrolling, with only Horizon's 1 px filter-checkbox overhang flagged; the French theme-content text a development theme lacks showed in English, as expected. The pull request's checks failed on a blank line at the end of this plan, which the push checks hadn't covered, and the release run on `main` failed on the same line before skipping its release job; the line was removed, so the next release's checks start clean. GitHub runs a workflow by hand only from the default branch, which is why the workflows had to reach `main` before the pilot.

### Performance budgets

T31 runs Shopify's Lighthouse CI action against Gamma-Dev only, on pushes to `dev` and on the release pull request, never on pull requests from forks. The action needs a Dev Dashboard app with `write_themes`; keeping it on Gamma-Dev means no credential in GitHub can write Primary's themes. The store, password and source theme are repository secrets and variables. It reports only until a baseline is recorded, then enforces minimum scores. Preview themes aren't streamed and Gamma-Dev's data is test data, so it tracks trends alongside the performance checks of individual changes rather than replacing them.

### Pilot and launch setup

S7 runs the collection and release workflows by manual dispatch on Gamma-Dev, with a `live-pilot` branch connected to an unpublished theme, and establishes:

1. that Shopify's app can push under the `live` ruleset, and whether its commits show as verified;
2. that a force push made with `GITHUB_TOKEN` triggers the theme sync and removes deleted files from the theme;
3. that a save after the review tag blocks the release;
4. how Shopify lays out the JSON it writes;
5. whether the workflow's `GITHUB_TOKEN` may move `live-pilot` to a `main` that adds or changes files in `.github/workflows/`: GitHub refuses workflow changes from a token without the `workflows` permission, which `GITHUB_TOKEN` can't have, so the first pilot release, onto a branch without the workflows, should show it (Q31);
6. that GitHub reports a review tag as unverified when its tagger address isn't a verified address of the signing key's owner, which the release guard relies on.

S7 ran on 2026-11-30 with `live-pilot` created from Horizon's `51b31c9` and connected to the unpublished Gamma-Dev theme `gamma-theme/live-pilot` (`191135088876`), with releases of `main` at `77e7d1f` (0.1.0) by manual dispatch:

1. Passed: Shopify's GitHub app (`shopify[bot]`, app 101950) pushed under the pilot ruleset, and GitHub shows its commits as verified. They are titled "Update from Shopify for theme <theme> by <staff name>", with "Committed from shop: <shop>" in the body. A file pushed with Shopify CLI arrives the same way, as an ordinary commit. GitHub refused GitHub Actions as a bypass actor on a personal-account repository, so the pilot ruleset only blocks deletion (Q32).
2. Passed: a release pushed with `GITHUB_TOKEN`, fast-forward or forced, triggers the theme sync. The forced release over two editor commits left the theme matching `main`, `templates/index.json` byte for byte, and removed `templates/page.pilot.json`, which had been added outside GitHub. A push made while Shopify was still importing the newly connected branch wasn't synced; the theme took it from the next push.
3. Passed: with admin changes and no review tag, and again with a save after `live-reviewed/2026-11-30`, the release stopped, left `live-pilot` and the theme unchanged and commented on the issue. The issue listed each Shopify commit with its shop and grouped the files by area; the reviewed release closed it.
4. Shopify rewrites the JSON it saves in its own layout: hiding one section rewrote `templates/index.json` with keys in schema order and empty values for unset settings, 16 lines added and 3 removed, and a file it writes gains its "auto-generated" comment header. Committing Shopify's layout once before launch stays necessary.
5. `GITHUB_TOKEN` moved `live-pilot` from `51b31c9` to a `main` that adds `.github/workflows/`: GitHub's check applies to commits new to the repository, and a release only moves the branch to commits already on `main`. The hand push of Q31 stays in the workflow as a fallback and wasn't needed.
6. Passed: `live-reviewed/2026-11-30b`, signed with Chris's key but with a tagger address that isn't his, is reported by GitHub as unverified (`no_user`), and the guard refused it; `live-reviewed/2026-11-30c`, the same commit tagged properly, released.

The review tags `live-reviewed/2026-11-30`, `-30b` and `-30c` stay on GitHub, keeping the pilot's Shopify commits reachable. `live-pilot`, its ruleset and its theme stay for later pilots.

`live` was created from `main` (`v0.1.0`) on 2026-11-30, with a ruleset that blocks its deletion, with the admin role as its only bypass (Q32), and connected to a new Gamma-Dev theme, `gamma-theme/live` (`191137808620`), which was published in place of `gamma-theme/dev`: its 524 theme files matched `v0.1.0`, the 32 French theme-content translations of `gamma-theme/dev` were registered on it, and the storefront served it in both languages without a Liquid error. The same day, at Chris's request, `live` was connected to a new Primary theme, `gamma-theme/live` (`191182766253`), published in place of `gamma-theme/dev` with the same checks: Primary's `gamma-theme/dev` already matched `v0.1.0` file for file, the new theme's 524 files matched it, its 32 French theme-content translations were registered on it, and the storefront served it at `/` and `/en` without a Liquid error, with the French 404 heading. With `LIVE_RELEASES` on since the same day, each push to `main` releases to both (Q33). The Primary cutover still installs the app, creates the definitions and moves the `promotions` handle; the theme part is done. Commits on `live` are exempt from the signing rule, because they never reach `dev` or `main`; the release workflow's force push to `live` is the one standing exception to the force-push rule. T30 records both in `AGENTS.md`, with the review step and the release in `README.md`.

### Acceptance criteria

- [x] The checks run on every push and pull request outside `live` and fail on errors.
- [x] An editor save on the pilot theme reaches the tracking issue, grouped by area.
- [x] A release with edits newer than the review tag leaves `live` and the theme unchanged and reports those edits.
- [x] A reviewed release replaces `live` with `main`; the theme then matches `main`, deleted files included, and the review tag keeps the replaced commits.
- [x] No Primary credential is stored in GitHub; actions are pinned and workflow permissions are no broader than each job needs.
- [x] `AGENTS.md` and `README.md` describe `live`, the review step and the release.

## Open decisions and prerequisites

Independent local work can proceed while these are resolved. Resolve each before the affected behavior is enabled or marked complete. Confirmed requirements remain in the specifications; the choices below must not be filled by unrecorded assumptions.

| ID | Decision or evidence needed | Affected features | Resolution |
| --- | --- | --- | --- |
| Q01 | Current definitions, content, references, translations, menus/files, assignments, installed capabilities and authorized target identity | G02 and dependent acceptance | Open; confirm from approved current sources |
| Q02 | Backorder/special-order terms and real lead times, minimum-quantity wording, mixed-order shipping and pickup promises | G08, G11, G21 | Resolved 2026-11-05: backorder/special-order shipping depends on supplier availability with no stated lead time; mixed orders ship together, with separate shipments on request at additional charge; native Shopify quantity messages suffice; no pickup promise; current line wording approved, with French backorders labelled “En rupture de stock” (“En rupture” on badges). G21 campaign wording remains separate |
| Q03 | Remembered-session versus per-instance map activation, multiple-instance disable and native privacy behavior; permitted editable destinations | G05, G17 | Resolved 2026-11-08: a visitor's choice to turn maps on or off applies to every map and persists on the device; without a choice, maps load automatically when Shopify reports preferences permission and turn off when it is withdrawn; turning maps on needs no Shopify permission and turning them off overrides it; directions are generated from each block's address for Google Maps and Apple Maps, and the uMap ID, address and images are block settings; loading fails after 20 s with a manual retry; the provisional screenshots need clean replacements before launch |
| Q04 | Hours missing-end fallback, start/end boundaries, overlap ordering, timezone authoring, Sunday highlighting and optional priority | G16 | Resolved 2026-11-08: start inclusive, end exclusive; instants compared absolutely, authored in the store timezone; shortest overlapping window wins, then later start, then handle; 7-day default without an end; unusable data falls through to the contact message; no Sunday highlight or priority field; loaded pages keep their schedule until re-rendered |
| Q05 | Campaign collection/offer membership, off-collection products, variant restrictions, intended scale and any projection maintenance | G18–G22 | Resolved 2026-11-08: eligibility lives on offer groups as a collection, narrowed to variants only by an explicit flag, with quantity and flagged companion conditions; collections carry app-maintained back-links to their promotions; no product membership projection; bounded lookup that fails closed, with a per-call work budget (G18) and an aggregate cart budget (G20); budgets confirmed by P-B. After P-B (2026-11-10): the cart shares one lookup across its lines, with at most 8 campaigns of up to 12 groups each |
| Q06 | Campaign end boundary, duration-based grace/archive presentation, winner ties, remote-claim freshness and operator/recheck responsibility | G18–G21 | Resolved 2026-11-08 in principle: start inclusive, end exclusive, store time zone; financial claims hide a margin before the end (provisionally 1,800 seconds pending a caching proof of concept) and are held without a finite end; ended pages show an ended notice for an app-owned retention period (default 30 days) and are then archived; product pages show up to two offers in priority (1 first, blank 50), end (open-ended last) and offer order. The defaults await approval. On 2026-11-28 the margin became the contract constant `CLAIM_MARGIN_SECONDS` = 1,800 seconds, after P-D |
| Q07 | Required campaign-application workflows, diagnostic destinations and ownership of financial changes | G21, G22 | Resolved 2026-11-08: a custom app installed only on Location Gamma's store is the required SCS administration tool and the only writer of SCS-owned Shopify resources; it has no order, fulfillment or customer responsibilities; DOM-marker diagnostics are unnecessary |
| Q08 | Approved bilingual branding, copy, external menu destinations, documents/policies, contact/department information and authored comparison content | G03, G04, G07, G09, G15–G21 | Open; content owners approve the relevant material |
| Q09 | Approved bilingual rental API/page/image origins, response/CORS behavior and any separately proposed domain changes | G14 | Resolved 2026-11-05: the current WordPress catalogue is approved, with English `https://www.locationgamma.com/` and French `https://www.locationgamma.com/fr/` (API `wp-json/wp/v2/products` under each, equipment links as returned, `?post_type=gamma_product&s=` search pages); browser-verified CORS reflects the storefront origin without preflight and exposes `X-WP-Total`. The image server doesn't allow anonymous cross-origin images, so images load as ordinary no-referrer requests. The planned move to `locations.locationgamma.com` is a future change of the two theme settings once that host serves the same structure; it isn't operational or verified yet |
| Q10 | Attribution need, current Checkout Blocks capability, selected fields, downstream behavior and privacy handling | G23 | Resolved 2026-11-27: Shopify's own analytics, which records UTM parameters and referrers for sessions and orders, is enough; G23 doesn't apply and no theme capture or Checkout Blocks embed is added |
| Q11 | VPS suitability for the G22 app | G22 | Moved to the app's plan on 2026-11-28, as Q-A01 in the app repository's `docs/plan.md`. The app uses SQLite, so the MariaDB checks no longer apply |
| Q12 | Dealer-gift legal and policy wording: bilingual gift and backorder notices, gift return terms when a qualifying item is returned, limited-quantity gifts (stated quantity required under Quebec guidance), wrong-claim policy; whether product and cart notices may leave the stated quantity and the backorder delay to the linked conditions page (G20, 2026-11-11) | G19–G21 | Open; recommended defaults in the SCS proposal; legal review before publication |
| Q13 | Manufacturer confirmations: Gamma's online sales qualify for each program, pre-approval of Gamma-authored campaign pages, treatment of prices shown only in the cart, MAP reviewer | G19–G21 | Open; confirm with STIHL and ECHO before publishing the affected offers |
| Q14 | SCS operating options: the optional Shopify Flow `gift-review` workflow and an optional second approver for financial offers | G21, G22 | Resolved 2026-11-27: the Flow workflow is adopted if its proof of concept (P-FLOW, S4) passes, and there is no second approver |
| Q15 | Visual design language choices on the campaign pages: a label rail with four columns from 1200 px or a full-width five-column grid for qualifying groups; the placeholder tile and feature card on the index; the lede, 16 px reading text and 36 px phone display size as additions to the brand type scale; the badge overlay details (keyline, Paper plate, a small covered corner of the artwork); the offer overview from two offers | G19, G20, G25 | Resolved 2026-11-09: "Spec sheet" is the approved design language. From 1200 px the label rail applies only to groups of five or more cards; smaller groups, and every group below 1200 px, stack above a grid identical to collection pages. Rental groups are separated by hairline rules, without panels, and a reused group renders its cards in full. Index cards without artwork use a neutral Concrete tile from 750 px and a slim band below it, and the first campaign in the existing order is a two-column feature card with no new field. The 18/16 px lede, 16 px offer summaries and 36 px phone campaign title are additions to the brand guidelines. The badge overlay is as specified under G19. The offer overview shows from two offers, and the red hero button from 750 px up only |
| Q16 | New bilingual wording: the offer-overview and navigation labels, the in-store notice lead-in, the current-price line for in-store and code offers, the eligible-variant line, the rental-catalogue link text and singular limited-quantity wording | G19, G20 | Resolved 2026-11-09: Chris reviews all new French and English wording, including the current-price line |
| Q17 | Scope and order of G25–G31: which must precede the February 2027 soft launch; the product-card image tile (ratio and background); whether body text rises above 14 px storewide | G24–G31 | Resolved 2026-11-27: G25–G31 were all integrated into `dev` before the soft launch, with the card tile and body size settled in each feature's design review. Settled for G26 on 2026-11-21: product cards keep Horizon's adaptive, cropped image in a hairline frame; body text on product cards, collection headers and the collection list stays 14 px (card prices 14 px bold, collection descriptions in the lede role). Settled for G31 on 2026-11-27: business-page prose (page bodies, policies, warranty and FAQ rows) is 16 px at the reading measure; tables, fine print and the contact panels stay 14 px. Body text on the other surfaces stays 14 px The revamp (2026-12-01) supersedes the 14 px body text (now 16 px) and the card image (now a 1:1 tile with the photograph contained) (G25). |
| Q18 | Quebec French glossary and conventions: the term table under G32; “livraison” for the charge and method while G08 and G11's approved notices keep “expédier” and “délai d’expédition”; “Rabais” for the sale badge beside “promotion” for campaigns; “Ouvrir une session” and “Fermer la session” for the account links; spacing (no space before `?`, `!` and `;`, a no-break space before a colon); and whether the French checkout overrides are versioned in `locales/fr.json` | G32, G08, G11, G24 | Partly decided on 2026-11-22: the OQLF review settled réduction and code de réduction, se connecter and se déconnecter, retrait, courriel, blogue, droits de douane, the spacing (a no-break space also before `%` and `$`, between a number and its unit and in thousands; the single “…”), Kit = “Trousse” and Set = “Ensemble”, and is integrated in `dev` (see G32). Decided by Chris on 2026-11-22: livraison and frais de livraison for the charge and method, with G08 and G11's notices keeping “expédier” and “délai d’expédition”; Rabais and prix en rabais for sales, with “promotion” for campaigns; “frais de livraison supplémentaires” in G11's cart notices; the other rows of the G32 table as listed there; and the checkout overrides versioned as `shopify.*` keys in `locales/fr.json`, only where they differ from Shopify's default. Applied by T17 (see G32); the override text waits for Shopify's default French |
| Q19 | Pickup wording for backordered and special-order variants (drafts under G08): a neutral status line with no ready time, or the prototype's "Pickup will be available … we'll let you know" | G08, G24 | Resolved 2026-11-23: the neutral drafts, with G32's « retrait » in French; customers aren't told Gamma will contact them. S5 showed the native line contradicts the notice, so the increment stays. A second pickup location isn't tested while Gamma has one, and checkout's pickup offer for a backordered variant is checked in G24 |
| Q20 | The form of the Gamma Red borders in Horizon 4.4.0, which has one input palette for every field, no general border setting and computed hover colours | G04, G25–G31 | Resolved 2026-11-12: the input boundary is full Gamma Red (the palette's `brand` role, 4.25:1 on Paper) through the native input-border setting, and the 60% tint is never used; red dividers appear only where a component already has a colour setting, and the 12% Coal section hairlines stay; secondary buttons keep Horizon's native hover, pressed and focus colours, with no scoped hover rule and no use of `brand_accessible`. The safeguard stands: the boundary stays off while any listed field shows an error through colour alone, and that field is reported as an upstream finding The input boundary is superseded by the revamp (2026-12-01): fields take the Control grey `#6b6e74` (5.1:1), and secondary buttons keep their Gamma Red border (Q26). |
| Q21 | The product-page price's type role | G04, G27 | Resolved 2026-11-12: the group-heading role (`type_preset: h4`, 24 px and 20 px on phones), one step under the 32 px title Superseded by the revamp (2026-12-01): the price takes the figure role at 40 px (G27). |
| Q22 | Promotion performance: the product-page and cart targets (proposed: at most 10% added to the median render), the cart's worst-case limit (8 campaigns of up to 12 groups each), and whether campaign product cards should size and lazy-load their images, which Horizon's card sizes from section settings the campaign section lacks (about 2.8 times wider than shown at 1440 px) and loads eagerly | G18–G20, G22, G24, G26 | Open; measured under G20 (2026-11-12): one gift campaign of four offers adds about a quarter to a third to a 10-line cart, a cart at the limit renders about five times slower, and a product page reaches 10% at about five offers. The cost is in Shopify's resolution of variant lists and entries, not the theme's logic, so the choice is between relaxed targets and lower limits. Settled on 2026-11-13 (G26): campaign card images take the collection grid's sizes and load lazily, which cut card bytes before scrolling by 74–95% on the measured campaign; the performance targets and the cart's worst-case limit stay open |
| Q23 | Whether one companion unit counts toward every offer that requires it; the cart does so today, so a battery that completes two offers counts toward both (G20, 2026-11-11) | G20, G21 | Open; a business rule to confirm against the manufacturers' terms before gift claims are enabled |
| Q24 | The text measure tokens: `--gamma-measure-text` (`68ch`) and `--gamma-measure-lede` (`60ch`) hold 80–95 and 72–81 characters of Inter per line, over the design language's 60–68; the facts list and the search page's empty notice take the text token for their box width | G19, G25, G26 | Resolved 2026-11-22: `49ch` and `44ch` (T27), with the facts list and the search page's empty notice on a `--gamma-measure-panel` token at `68ch`, which keeps them 601 px wide. Measured on T27 in French and English at 1440 and 768 px: offer summaries, fine print and hero text have median lines of 58–66 characters and longest lines of 59–70, ledes and collection descriptions 57–60; phones are unchanged (40–52) The revamp replaces them for reading text and ledes with the mock's 64ch and 66ch (Chris, 2026-12-01; G25). |
| Q25 | Purchase controls when the availability notice appears: G08 places the backorder or special-order notice between the option picker and the purchase controls, so choosing a backordered variant after an in-stock one moves Add to cart down by the notice (81 px at 1440 px, up to 104 px in French at 390 px; measured under G27) | G08, G27 | Resolved 2026-11-22: the movement is accepted and smoothed (T28). The notice keeps its space while the next variant loads, with its text removed, and then eases to its new height over Horizon's slow animation speed (200 ms, ease-out); with reduced motion it changes at once. Measured on T28 with real clicks on `t9-fixture-two-available` (Chromium, 1440 and 390 px): Add to cart rests where it did (468 and 549 px at 1440, 562 and 666 at 390) and moves once, 0.5–0.8 s after the click, over about 200 ms; before, removing the notice moved it about 40 ms after the click, which put "Acheter maintenant" where a quick second tap on Add to cart would land. A guard against taps during that movement is Q27 |
| Q26 | Secondary buttons, fields and colour fades (Chris, 2026-11-22, under G28): fields take the secondary buttons' rounding where they're paired, secondary buttons take Gamma Red to match the fields' boundary, and colour changes fade alike on every control. This departs from the colour roles above (Gamma Red only for the primary action, notice icons and sale badges) and from Q20's native secondary hover | G04, G25, G27, G28 | Resolved 2026-11-22: secondary buttons take a Gamma Red border (native setting) and keep Coal text and Horizon's computed hover colours; red text was tried and returned to the default the same day. A button paired with a field sits inside it: the newsletter blocks in the footer and on the password page through their integrated-button setting, and the cart's discount code, which has no setting, through scoped rules in the same form (the form draws the field, the button keeps Horizon's 44 px size inset by 8 px, so the field is 62 px). The focus ring of such a field goes around the whole field, as on the home search, instead of across it. Checked with real input in fresh carts at 1440 and 390 px: an invalid code shows the error by click and by Enter, and the ring shows on keyboard focus. Fields and buttons share the 14 px button rounding: the native field setting, the newsletter field, the home search field and Quick Add, which loses Horizon's fixed pill. Measured at 1440 px on eight page types, every visible field and button is 14 px except the map's off button, which keeps uMap's 4 px control shape beside uMap's own controls, and swatch circles. Of the 25 kinds of control without a colour transition, 19 change no colour on hover or focus apart from the focus ring, which stays immediate; the header's links, cart link and menu disclosures keep Horizon's header timing; card arrows already fade by keyframes; the dimming of the other filter summaries, the home search button and the map buttons now fade over 125 ms. Evidence in `gamma-scs-handoff/design-review/2026-11-22-375e52e-design-controls/` The revamp keeps the Gamma Red secondary border and the button inside the field, and replaces the 14 px rounding with 2 px (G25). |
| Q27 | Whether to ignore taps on the purchase controls while they move after a variant change (T28): the move starts 0.5–0.8 s after the option is chosen and lasts about 200 ms, about when a quick customer reaches for Add to cart; when the notice goes, "Acheter maintenant" rises into Add to cart's place | G08, G27 | Resolved 2026-11-22: yes. After a variant change that moves the controls, a pointer click on anything below the notice in its product is ignored from the start of the move until 150 ms after it ends (200 ms ease plus 150 ms), or for 300 ms after the change with reduced motion; a click with no detail, as from the keyboard, always goes through. The guard listens on the window so it runs before Horizon's delegated click handlers. A checkout button drawn in a payment provider's frame isn't covered; Gamma's unbranded Buy now button is. Checked with real input on `t9-fixture-two-available` at 1440 and 390 px, Kit to Outil seul: a tap on Add to cart as the move began (380–740 ms after the choice) added nothing and showed no added tick, a tap on the spot it left and a tap on quantity + did nothing; a tap 600 ms after the move added the item or raised the quantity, and Enter during the move added the item; with reduced motion a tap right after the jump was ignored and one 400 ms later added the item |
| Q28 | Release convention: how `dev` reaches `main`, and whether releases get version tags and CHANGELOG headings | All (releases) | Resolved 2026-11-27: a pull request from `dev` to `main` for the checks, merged locally with `git merge --no-ff dev` (signed, keeping Git's message) and pushed, which marks the pull request merged. `main` has no ruleset or branch protection yet; the ruleset that requires the pull request must allow that push for Chris. Releases get signed `v<major>.<minor>.<patch>` tags, and the CHANGELOG's Unreleased heading becomes the version |
| Q29 | Whether Primary's development theme, connected to `dev`, is edited in the theme editor after launch; Shopify's commits from it would land on `dev` unsigned | All (releases) | Resolved 2026-11-27: content is edited only on the live theme, and the development theme only through code |
| Q30 | The preview of each release candidate as an unpublished theme on Primary: approved with each release, or a standing approval | All (releases) | Resolved 2026-11-27: approved with each release |
| Q31 | How a release that adds or changes workflow files reaches `live`, since the release workflow's `GITHUB_TOKEN` can't push workflow changes (review of T30, 2026-11-27; confirmed or ruled out by S7): a GitHub App token with the `workflows` permission, stored as a repository secret, which can then write any branch; or Chris moving `live` himself for those releases once the workflow's guard has passed, an exception to “nobody pushes to it by hand”. `live` is created from `main` at the cutover, so only later releases that change a workflow are affected | All (releases) | Resolved 2026-11-28: Chris moves `live` by hand for those releases, so GitHub holds no credential that can write the repository. The workflow stops after its guard with the exact `git push --force-with-lease` command in the run's summary; a re-run then finds `live` at `main`, closes the issue and checks the storefront |
| Q32 | The `live` ruleset: GitHub lets only installed GitHub Apps, deploy keys and roles bypass a ruleset on a personal-account repository, and refused GitHub Actions (S7, 2026-11-30), so a ruleset that restricts updates to Shopify's app and GitHub Actions can't be made. Either the ruleset only blocks deletion and `live` relies on Chris being the only writer, with the guard and the review tags unchanged; or it also restricts updates, with Shopify's app and the admin role as bypass actors, and every release is pushed by hand with the command the workflow gives; or the repository moves to an organization | All (releases) | Resolved 2026-11-30: the ruleset blocks deletion only. The repository has one writer, and the release guard and the review tags, not the ruleset, keep admin changes from being lost; releases stay automatic |
| Q33 | When to set `LIVE_RELEASES` and `STOREFRONT_URL`: the release workflow releases to `live` only once `LIVE_RELEASES` is on, and since 2026-11-30 `live` is the published theme of Primary and Gamma-Dev, so until then both storefronts and checkouts stay at 0.1.0 while `dev` moves on. Setting it releases each push to `main` to both stores through the guard; `STOREFRONT_URL` set to Primary's address adds the release's storefront check | All (releases) | Resolved 2026-11-30: `STOREFRONT_URL` is `https://location-gamma.myshopify.com`. While Primary is password-protected its check follows the redirect to `/password` and `/en/password`, so it only proves those pages load without a Liquid error. `LIVE_RELEASES` was set to `on` the same day, so each push to `main` releases to both stores through the guard |
| Q34 | Whether Gamma-Dev's published theme stays connected to `live`: with both stores on one branch, a theme editor save on Gamma-Dev is committed to `live` and synced to Primary's published theme, and Primary's saves reach Gamma-Dev; settings that name store-specific resources (collections, menus, metaobjects, pages) then point at the other store's missing ones | All (releases) | Open; recommended: keep it until the soft launch with editor experiments on unpublished themes, then disconnect Gamma-Dev's theme so `live` carries only Primary's admin changes |
| Q35 | How the status row recognises a closed day for its wording (« Ouvert aujourd'hui 7 h à 17 h » or « Fermé aujourd'hui »): `store_hours` day values are authored text with no closed flag | G16, G33 | Resolved 2026-12-01: a day written exactly « Fermé » / "Closed" (trimmed, case-insensitive) reads as closed, and English open days are written "7 AM to 5 PM", so the row shows them verbatim; a content rule for every `store_hours` entry on both stores, with no schema change |
| Q36 | Whether hovering opens a cut announcement, as the revision G mock does | G33 | Resolved 2026-12-01: only activation opens it (tap, click, Enter or Space); hover doesn't |
| Q37 | The specification line on cards (F4): the data it reads | G25, G26 | Resolved 2026-12-01: a new product metafield `custom.card_spec_line` (single-line text, translatable, readable on the storefront), written per product and filled first for the products Chris names; cards render it with Horizon's text block and show nothing when it is empty |
| Q38 | Primary's revamp content at the soft launch: the status announcement, the first ad band and the door photographs | G29, G33, G36, G37 | Resolved 2026-12-01: the holiday notice of the entry G16 selects, while that notice is turned on, takes precedence over any announcement; otherwise real news Chris sets; otherwise nothing. No ad band on Primary until its product, copy and photograph exist. Doors without shots 2 and 4 show the monogram tile; Louer uses an existing rental photo |
| Q39 | Checkout and customer accounts' basic branding, set in Admin on Primary | The revamp, G24 | Resolved 2026-12-01: match the revamp: the logo; Gamma Red primary buttons; Coal text on Paper with Concrete for secondary surfaces; Inter body and Oswald headings; the smallest corner radius offered. Applied in S10 with Chris's go-ahead |
| Q40 | Whether « Sur commande » also replaces « En rupture de stock » in the product notice's lead-in and the pickup rows, as the gate 2 record recommended | G08, G32 | Resolved 2026-12-01: « Sur commande » everywhere: cards, cart lines, the product notice (« Sur commande » with « Cet article n'est pas en stock, mais vous pouvez le commander. ») and both pickup lines. English stays "Backorder" |
| Q41 | Where barbecue accessories go in the Parts & accessories panel | G03 | Resolved 2026-12-01: a loose link, « Accessoires pour barbecue » / "Barbecue accessories", at the end of the panel |
| Q42 | The footer's surface and layout, which revision G hadn't mocked | G15, G30, G38 | Resolved 2026-12-01: Chris approved the mock-up "Footer: the spec plate at page scale" (revision G page, version 7): Concrete between the cards' 3 px Coal top line and a Coal closing strip for the utilities, the store's contact, map and hours first with no heading, menus under Oswald headings on Coal rules aligned with the hours caption, the lower band of newsletter, social links and payment marks, no logo; built from the footer's colour settings, block settings and Gamma-scoped CSS (G30). The plan's earlier Coal proposal and white footer logo are dropped |
| Q43 | Whether to regroup « Pièces et accessoires » in Admin so its mega-menu columns even out: with its six whole groups the three columns differ by about 170 px (473 to 645 px in French at 1280 px), where the Tools panel's are within about 100 px; moving two of « Fixation et ancrage »'s ten links into another group would narrow the gap | G03, G30 | Resolved 2026-12-01: leave « Pièces et accessoires » as it is; no regrouping, and the parts panel keeps its uneven columns |
| Q44 | The French for the nine backorder strings Q40 didn't list: the partial-backorder label, the cart's delay and ship-together notices, the three gift strings and two editor labels (T50) | G25, G32 | Resolved 2026-12-04: « sur commande » replaces « en rupture de stock », and the two gift sentences say « votre achat pourrait être retardé » so « commande » isn't repeated; T50's plan lists the nine strings |
| Q45 | How product list and recommendations sections added in the theme editor get the card plate and status line (T51) | G25 | Resolved 2026-12-04: marked edits in the Horizon presets. The four `_product-card` blocks in two files (the product list's grid, carousel and editorial presets, and the recommendations preset) get the templates' card settings and the status block, listed in `README.md` |
| Q46 | Whether the collections and search branch's deviations from G26 stand as built (T36): the dialog's smaller type, the collection list's frame without the plate edge, the 280 px minimum for the medium card size only, Horizon's dimming of the other filter summaries, T34's drawer close-button fix carried on this branch, curly quotes in five Horizon English strings and the Clear button's `flex-shrink: 0` | G26, G25 | Resolved 2026-12-04: approved as built; T36 records them in G26 |
| Q47 | What the search page shows when nothing matches (T36) | G26 | Resolved 2026-12-04: a curated collection, French « Produits populaires » with English "Popular products", named in Theme settings as Horizon's empty-state collection, which the search dialog's opening list also uses. T36 creates it on Gamma-Dev; on Primary it's created with the same handle and Chris's choice of products, and until then Horizon falls back to today's list |
| Q48 | Whether the split hero is a new Gamma section or Horizon's `media-with-content` (T37) | G29 | Resolved 2026-12-04: a new Gamma hero section |
| Q49 | What Quick Add loses when the product page's details move out of `product-details` (T38): the description and information rows in the desktop dialog, and the key specifications on phones, where Horizon keeps only the title, price, picker and form | G27, G25 | Resolved 2026-12-04: accepted |
| Q50 | `DESIGN.md`: write it from the finished revamp (T46) or drop the reference to it in `PRODUCT.md` | G25 | Resolved 2026-12-04: write it after the revamp's last branch, T40 when Chris answered and T54 since the split (T46) |
| Q51 | The ad band's small and large stage heights (T53), which revision G didn't define (it shows only medium, `clamp(420px, 34vw, 520px)`) | G37 | Resolved 2026-12-04: small `clamp(320px, 26vw, 420px)` and large `clamp(520px, 42vw, 640px)` |
| Q52 | Whether menu links to the rental site open in a new tab: 41 of the menu's 43 rental links open in the same tab with no cue, while the rental note's link, the doors, the rental search and the store links open a new tab and say so | G30, G14 | Resolved 2026-12-04: every menu link to the rental site opens a new tab with hidden new-tab text, and « Location », the rental group headings and the note's link carry the external-link icon (T48) |
| Q53 | Whether the header revamp's choices stand as built (T35's checkpoint): the store-links menu with English as its primary language, Google's directions URL, « Voir nos heures » / "See our hours" when no hours apply, the store information page as a status row setting, the three new Tools groups' headings linking to the Tools collection, a collection for every battery system, the header's language selector off with the phone menu keeping its select (one marked line), the search field duplicating the home block's form markup, a cut announcement that can shrink to a few letters at 320 px, the drawer's store group hidden from 750 px; and two departures from G30: greedy column balancing instead of the exhaustive search (101 ms of Liquid against about 4 ms), and French wrapping to three lines at 750 and 760 px, where G30 says never three | G30, G33, G34, G35 | Resolved 2026-12-04: approved as built, except that G30 keeps two lines from 750 px with Horizon's shift points. T47 changes the narrow-header step as a whole, with no new breakpoint |

### Material requirement and architecture decisions

| Date | Features | Decision | Reason and acceptance impact |
| --- | --- | --- | --- |
| 2026-11-04 | All | Development uses the current modified Horizon 4.3.0 fork on `dev`; feature scope and status are tracked here | Native capabilities and the receiving branch remain the implementation foundation; G24 establishes complete storefront acceptance |
| 2026-11-05 | All | The foundation moves to Horizon 4.4.0 (`b2b74b0`, merged in `5d50e45`), with Gamma's changes and English/French locales retained | Later features build on 4.4.0; its seven known Theme Check warnings are the baseline, and the update's rendered regression belongs to G24 |
| 2026-11-05 | G10 | A product with no neutral or matching-language media shows all of its media; languages other than English/French are unfiltered | Avoids empty galleries and cards when localized artwork is incomplete; matches the G09 other-language icon fallback |
| 2026-11-05 | G11 | The cart drawer stays the default and mobile Quick Add stays enabled; any backordered or special-order line shows a supplier-availability notice, replaced by a ship-together notice when the cart also has in-stock lines, without the prototype's pickup claim | Approved cart preferences and operational wording |
| 2026-11-05 | G12 | Collection contexts use the five prototype template suffixes plus the default template; Filters block settings name the fixed attributes, whose filters are omitted only while inactive; Back/Forward re-renders filtered results until Horizon does | Preserves existing template assignments, keeps URL-applied filters removable instead of stranded, and makes browser history usable; the history workaround is removable on an upstream fix |
| 2026-11-05 | G14 | Rental search is configured in Theme settings > Search (off by default in the schema, enabled with the current French/English addresses in the theme's settings); it sends customer-initiated queries without a consent gate, opens rental pages and the rental search in a new tab, shows rental results above the store's results with a switch that hides them and stops rental requests for the tab, hides the group when nothing matches and the native no-results message when only rentals match, and shows a search link when the service fails; images load as ordinary no-referrer requests because the rental server doesn't allow CORS images; Enter follows the highlighted search item | Keeps the rental host a configuration value, keeps irrelevant rental messaging out of ordinary product searches, lets visitors who won't rent hide the rental cards and makes keyboard activation reliable; the Enter fix is removable once Horizon prioritizes the highlighted item |
| 2026-11-06 | G15 | Template and section-group text is written in English, the primary language, with French supplied as theme-content translations; footer menu headings come from menu titles; department cards stay in the contact page body | Shopify keeps theme-content translations per theme, so they are registered on each new theme. Menu titles and page bodies are translatable content that survives theme changes |
| 2026-11-06 | G15 | The leaf-blower comparison chart is deferred until after the remaining planned theme feature branches and may be unfinished at launch; the `leaf-blower-chart` template stays available | Low-priority content; its absence does not block G15 completion, merging or publication |
| 2026-11-08 | G05, G17 | Interactive maps use a persistent first-party map choice (`localStorage`) alongside Shopify's preferences permission: an explicit choice applies to every map and outlasts the session, a turn-off overrides the permission, and automatic loading waits until a map is near the viewport | Approved customer workflow; replaces the earlier session-scoped planning preference recorded under G05 |
| 2026-11-08 | G16 | One Theme settings override and regular selection serve every hours block; dated exceptions must show a notice stating their dates; more than 49 published entries shows the contact message; expired entries are archived as Draft | Placements can't disagree, undated holiday timetables aren't shown, and draft archival keeps the unpaginated loop complete |
| 2026-11-08 | G18–G22 | The SCS includes a purpose-built custom app, installed only on Location Gamma's store, as the campaign administration tool and part of the launch implementation; Grow remains the plan. Manual Shopify Admin operation is only an emergency fallback | Easy, reliable campaign and discount administration; G22 becomes a required deliverable instead of a compatibility layer, and the earlier no-app and phased-hybrid recommendations are superseded |
| 2026-11-08 | G22 | Superseded on 2026-11-28 (SQLite, below). The app is self-hosted on the existing rental VPS, with its own MariaDB database if the server checks (Q11) pass; Prisma ORM 7 is pinned because Prisma 8 doesn't yet support MariaDB | Uses existing infrastructure without a paid host; isolation from WordPress and storefront independence are acceptance requirements |
| 2026-11-08 | G18–G21 | Free gifts are dealer-fulfilled promotional benefits: no automatic cart insertion, no Buy X Get Y for gifts, no reward lines and no app-managed fulfilment; campaign, product and cart-line notices explain the gift and that a backordered gift may delay the order; staff record gifts on orders with native Shopify tools | Faithfully presents every researched manufacturer gift offer, including conditional ones, without cart manipulation; replaces the earlier automatic-gift design |
| 2026-11-08 | G18–G22 | The G18 contract moves `staff_confirmed_terms` to groups and adds explicit `variants_only`, `requires_companion` and `reward_varies` group flags; stores choices as untranslated `snake_case` values; reserves `financing`; separates the advertised `gift_quantity_limit` from the per-order `reward_limit`; and keeps `app_config`, `map_reviewed_at` and ownership fields outside the theme interface | Deleted variants or companion collections and translated labels can't widen eligibility; claims fail closed on missing or contradictory data; the interface stays provisional until the Gamma-Dev proofs |
| 2026-11-08 | G18–G20 | Campaign content lives in merchant-owned metaobjects rendered by generic theme sections; eligibility uses collections with back-links for bounded product and cart lookup; financial claims require app read-back verification | One membership definition shared by display and discounts; the storefront never depends on the app at runtime |
| 2026-11-09 | G19–G22, G25–G31 | "Spec sheet" is the approved visual design language, piloted on the SCS campaign pages and then extended to the rest of the theme. It is presentation only and builds on the brand guidelines, to which it adds an 18/16 px lede, 16 px offer summaries and a 36 px campaign title on phones; shared-component changes are reviewed individually. At most one red primary button appears per view, and none in the phone hero. An immersive photographic hero and a large benefit figure remain optional extensions | Gives every remaining surface one reference. G19 returns to In progress for its visual refinement (Stage 0 fixtures, then five stages), G20–G22 are specified against the language, and G25–G31 are added before G24 |
| 2026-11-09 | G19 | Qualifying products use the theme's standard product card and collection grid; from 1200 px a label rail accompanies only groups of five or more cards, and smaller groups stack above a grid identical to collection pages. Variant-limited cards match the native card, link to the eligible variant and have no Quick Add. Rental cards follow the rental-search card without prices, in groups separated by hairline rules; a reused group renders in full. Sponsor badges overlay campaign artwork, top-left and fully inside it, with a Paper keyline and shadow and a Paper plate for Brands without a colour. Index cards without artwork use a neutral Concrete tile, and the first campaign is a two-column feature card. The offer overview shows from two offers and the red hero button from 750 px up only | Customers recognise what qualifies, no card implies a discount that isn't applied, and badges stay legible on any artwork without changing Brand data |
| 2026-11-09 | G18, G19 | `/pages/promotions` is the canonical promotions index and campaign pages belong beneath it; the Gamma-Dev proof handle `promotions-g18` is retired through the redirecting migration recorded under G18 | One index address in each language for menus, campaign links and notices; the theme needs no change because every link derives from `system.url` |
| 2026-11-10 | G04, G08, G24, G26, G27, G30, G32 | After the 2026-11-09 prototype review, these items from the prototype theme, then believed to be Primary's published theme, are carried over: status-aware pickup information for backordered and special-order variants (G08); the Quebec French revision of Horizon's strings and the French checkout overrides (new G32); and, under G04, a Signal Yellow announcement bar, a transparent home header, a larger product-page price, the subtle card hover zoom, Gamma Red input boundaries and secondary-button hover, and a 120 px password-page logo. Signal Yellow is limited to the announcement bar, and the red secondary hover is a Gamma exception to Horizon's computed interaction colours | Restores what the prototype showed customers where it was deliberate. Each item is specified again for Horizon 4.4.0 and this plan's accessibility rules instead of copied, with its form pending Q18–Q21; T17–T19 and S5–S6 are added |
| 2026-11-10 | G03, G04, G10, G11, G26, G27 | Reviewed in the prototype and not carried over: the five-column mega menu and parent-link emphasis; the large first gallery image, mobile thumbnails, the product gallery's 12 px media and 8 px thumbnail radii and the h2 product title; 20 px pills, the cart-thumbnail radius and border and the drawer border; the larger card price; justified paragraphs | Recorded once so later reviews don't reopen them; the current settings and the visual design language stand |
| 2026-11-10 | All | Superseded on 2026-11-30 (`live`, below). Primary's published theme is `gamma-theme/dev` (`190128586925`), connected to this repository's `dev` branch, so a push to `dev` updates the live theme of the password-protected production storefront. Work happens on feature branches, local integration into `dev` stays local, and Chris approves every push to `dev` | The October audit's finding that the prototype theme was published is superseded. There is no separate theme cutover to wait for: what is pushed to `dev` is what Primary serves, including the loss of the prototype's checkout overrides |
| 2026-11-21 | All | Superseded on 2026-11-30 (`live`, below). The 2026-11-10 setup holds only during development: while the store is password-protected, a push to `dev` updates Primary's published theme. From release on, the live theme won't follow `dev`; pushing `dev` updates only the development setup, and releases reach the live store separately | Clarifies the 2026-11-10 decision, whose "no separate theme cutover" applies to development only; agents shouldn't treat `dev` as the live theme after release |
| 2026-11-21 | All, G22 | Testing approach: theme work stays driven by each feature's acceptance criteria and is verified by rendering, Theme Check and type checking. Exported JavaScript functions in `assets/` that don't render get unit tests with Node's built-in test runner (`npm test`, part of `npm run check:all`), written before a change to them. The G22 app develops its domain logic test-first with Vitest. Rendered regression stays manual; automating it is reconsidered with G24 (T16) | Most theme defects so far were in rendered or localized output, which unit tests can't reach without imitating Shopify, and tests on Horizon files would add work to every Horizon update. Parsing, validation and request handling, such as the rental destination check, and the app's activation, conflict and budget rules are where tests catch defects before rendering |
| 2026-11-10 | G18, G20, G22 | After S1, the cart resolves promotions through one shared lookup across its lines, limited to 8 campaigns per render; a campaign has at most 12 group references across its offers, which G22 enforces; and the app writes a trivial change at each campaign and offer boundary so cached pages refresh. The 16-offer, 12-group ceiling proof is dropped | A 10-line cart that repeated the lookup per line was about 26% slower than without it, over the 10% target; with time boundaries alone, cached pages stayed stale for 21–24 minutes after a boundary, and cache entries lived at least 33 minutes |
| 2026-11-11 | G19, G26 | Every product in an offer group renders through Horizon's product card with the collection template's blocks; when only some variants qualify, the card shows the first qualifying variant, its Quick Add adds that variant, and the other qualifying variants are named and linked beneath it. Gamma's variant-limited card is deleted | Replaces the 2026-11-09 variant-limited card without Quick Add: campaign cards follow the card's settings and Horizon updates, at the cost of small, marked Gamma changes in Horizon's card, gallery, title, price, Quick Add and swatch files that are inert outside campaign pages |
| 2026-11-11 | G20 | Product and cart notices state only the offer, its state and a link to the offer's conditions on the campaign page; the supply, backorder-delay, limited-quantity and gift-model statements stay on the campaign page, with a short "(backordered)" marker on the notice | Replaces the 2026-11-08 requirement that every gift notice carry those statements; notices stay short beside the purchase controls and cart lines. Q12 must confirm that the stated quantity and delay may be left to the conditions page |
| 2026-11-12 | G04, G25–G31 | Q20: input boundaries use full Gamma Red through the native input-border setting, never the 60% tint; red dividers appear only where a component already has a colour setting; secondary buttons keep Horizon's native hover, pressed and focus colours. Q21: the product-page price uses the group-heading role (`h4`, 24 px and 20 px on phones) | Replaces the red secondary hover carried over on 2026-11-10, so no Gamma exception to Horizon's computed interaction colours remains and T19 adds no CSS; item e and its acceptance criterion under G04 are reduced to the input boundary, and the colour roles of the visual design language are updated |
| 2026-11-12 | G04, G25 | After the review of T7 and T19: the transparent home header and the 60% hero overlay stay, with the logo focus ring's top edge on the announcement bar (1.6:1) accepted; the product-page price follows the group-heading role's 20 px on phones and its tax, unit-price and instalment lines are body type, through one scoped rule; Brand badges take Horizon's badge padding at every width; the offer overview titles stay 24 px; the card zoom's 1.9 px clip is Horizon's; the announcement keeps Horizon's speed and its block's 0.03em letter spacing | Closes the open points of G04's carry-over increment and G25's badge-geometry criterion; the announcement criterion waits for the real announcement and a screen-reader check |
| 2026-11-12 | G25 | A filled Brand badge has white text unless black's contrast with its colour is at least three times white's; white text on manufacturer colours is an approved contrast exception for Brand badges (`AGENTS.md`) | Gamma Red, STIHL and ECHO badges change to white text; light colours keep black |
| 2026-11-12 | G04 | The header logo takes an optical offset, a theme setting in % of its width, where it is centred; Gamma sets 2.5% so the first M of GAMMA sits on the page centre | Replaces the prototype's fixed 5.55 px nudge; 750 to about 800 px keeps Horizon's column layout |
| 2026-11-12 | G19 | A variant-limited campaign card names its variant on a muted line under its price and in its link's accessible name; links to other listed variants follow under the card only when there are some | Changes Horizon's price block and card link in two marked places |
| 2026-11-12 | G20 | On a variant change the product notice block keeps its height until the new notices arrive; a notices-only request with prefetching is deferred | The purchase controls move at most once per selection; notices still appear with the new price |
| 2026-11-21 | G07, G27 | Product page: the unbranded dynamic checkout button takes the secondary button colours; the title is 26 px on phones; accordion row titles are 20 px Oswald at every width, divided by 12% Coal hairlines by default; specification labels are 14 px semibold sentence case on no shading, with 12% Coal rules and a rule above the first row; the description is 16 px reading text within the text block's own width; recommendation headings sit above a hairline with no count; Horizon's phone carousel replaces the two-column gallery between 750 and 989 px | One red button per page; replaces G07's Gamma Red default dividers (a divider colour setting still overrides them), so Q20's red dividers no longer apply to the product information accordion; departs from G27's counted recommendation headings |
| 2026-11-21 | G19, G26 | Product cards, the collection list and the search dialog's product results keep Horizon's own image: each card follows its image's ratio (`adapt`) with Horizon's crop and dialog results are 4:5, rounded at the product corner radius; rental cards follow the product cards beside them (4:5 in the dialog, their own shape on campaign pages); campaign artwork stays whole at 3:2. A 1.5 px ring at 12% Coal frames these images and fades to Gamma Red in 150 ms on hover (fine pointers) and keyboard focus, under reduced motion too, and isn't drawn in Horizon's edge-to-edge phone grid; Horizon's subtle zoom scales the image inside the frame; a hovered or focused image arrow fades to Gamma Red. Collection pages get a counted header; the collection list's titles take the group-heading role; body text on these surfaces stays 14 px; campaign card images load lazily at the grid's sizes; the search page heading is an `h1`; hidden collections no longer shorten the collection list | Product photography keeps Horizon's native presentation, with uneven rows when uploads differ in shape; the frame and the red arrow give hover and focus a Gamma cue that the clipped tile zoom couldn't |
| 2026-11-22 | G25, G28 | Secondary buttons have a Gamma Red border with Coal text; fields and buttons share the 14 px rounding; a button paired with a field sits inside it; control colour changes fade over 125 ms, focus rings excepted (Q26) | Replaces Q20's native secondary border; T29 changes theme settings and the newsletter and home search blocks' settings, and adds scoped rules to `assets/gamma-branding.css` for Quick Add's rounding, the filter dimming and the cart's discount field |
| 2026-11-22 | G29 | Home: current promotions as equal campaign cards with a phone rail, a lone live campaign with artwork as the feature card; editorial panels paired on one Concrete band without stretching; the hero heading is the page's `h1` and the hero falls back to Coal | T11 adds a promotions section, an editorial panel section, a section-heading block and a header setting, and changes `templates/index.json` |
| 2026-11-22 | G08, G11, G21, G32 | Gamma's storefront messages are brief and its English is Canadian: the ship-together and delay cart notices are rewritten shorter in both languages with Q02's substance (supplier-dependent timing, one shipment, separate shipment on request at extra charge), and the campaign gift, availability and redemption lines are shortened; date ranges say “to” and “until” | Chris's review of T17's list; Horizon's English is unchanged |
| 2026-11-22 | All | Releases: the theme stays buildless and relies on Shopify's minification; CI checks every push; from launch, `live` holds the admin changes made on the live theme until they are reviewed into `dev` on a branch of signed commits; each release replaces `live` with `main` once a signed review tag covers its head. The merchant owns the content JSON from launch, and schema changes name the merchant JSON they move ([Releases and the live theme](#releases-and-the-live-theme)) | No admin edit is lost to a release, and each reaches the history as a reviewed, signed commit; a release waits while edits are unreviewed. Adds S7, T30, T31 and Q28–Q30 |
| 2026-11-23 | G30 | Header and footer: the current section underlined, bold menu parents, 48 px drawer rows; the footer in ruled bands with visit details first and, from 1280 px, beside the menus; the footer map sized to its column; a narrow-screen header for phones at 200% zoom; the privacy banner's rendered check moved to the pre-launch pass | The approved direction of the G30 design review (A's header, B's footer, refined in review) |
| 2026-11-23 | G08 | Backordered and special-order variants show a neutral pickup status ("not yet ready for pickup", timing per supplier availability) with no ready time and no in-store stock claim; the second-location and checkout checks are deferred (Q19) | S5 showed Liquid reports `available` for continue-selling stock at zero or below; Q02 allows no pickup promise |
| 2026-11-27 | All | Releases (Q28–Q30): `dev` reaches `main` through a pull request that runs the checks, merged locally with a signed `git merge --no-ff dev` and pushed; releases get signed `v<major>.<minor>.<patch>` tags and the CHANGELOG's Unreleased heading becomes the version; Primary's development theme changes only through code, never in the theme editor; each release candidate's preview on Primary is approved with that release | T30's release workflow builds on this convention; `main`'s ruleset must allow Chris's merge push, and no unsigned Shopify commits reach `dev` |
| 2026-11-27 | G25–G31 | Q17: every design-language surface was integrated before the soft launch; body text stays 14 px except business-page prose at 16 px | Closes the ordering question; later surfaces follow the settled type roles |
| 2026-11-28 | G18–G22 | The app's planning moves to `gamma-campaign-manager`: its `docs/plan.md` and specifications replace G22's specification, the app track and the app parts of the SCS proposal here, and its data contract becomes the authoritative definition specification, which this repository's Liquid interface follows | One planning source for the app; this repository keeps the theme contract, the storefront rules and pointers to the app's plan |
| 2026-11-28 | G18, G22 | The app runs on the VPS with SQLite instead of MariaDB, hourly verified snapshots, a Shopify Flow heartbeat for alerts, and reconcile in place of owned-resource webhooks; the claim margin is the contract constant `CLAIM_MARGIN_SECONDS` = 1,800 seconds, changed only by a coordinated theme and app release | Fewer moving parts on the shared server, and no app setting can drift from the theme's `assign margin = 1800`; the full decisions are in the app's plan |
| 2026-11-30 | All | The `live` ruleset blocks deletion only, with the admin role as its bypass (Q32) | GitHub doesn't accept GitHub Actions as a bypass actor on a personal-account repository, so restricting updates would make every release a hand push; with one writer, the release guard and the signed review tags protect the admin changes |
| 2026-11-30 | All | `live` is the published theme of Primary and Gamma-Dev, `gamma-theme/live` on each, and `gamma-theme/dev` is unpublished on both and still follows `dev` | Chris's request: working on `dev` no longer touches a published theme, and releases reach both stores by moving `live`. Replaces the development setup of 2026-11-10 and 2026-11-21; editor saves on either store reach the other through `live` (Q34) |
| 2026-12-01 | G03, G04, G08, G12, G13, G15–G17, G19, G20, G25–G38 | The theme revamp's gate 2: revision G of Chris's mix (B for the foundation, status row, header, home and product page; C's mega menu; E's cards and cart drawer) is the approved rendering of the Spec sheet, recorded in [Visual design language](#visual-design-language): Coal as the contrast colour, Signal Yellow only for something special, 16 px body text, 2 px radii, plates with a 3 px Coal top line, the store status row, a six-item main menu with a separate store-links menu, the drawer kept on tablets, « Sur commande » on cards and lines, informative labels only, features F1–F8 and F11–F13 (F7 and F12 then superseded by revision G's icon-only header actions and panels without intro sentences), and the shot list | Supersedes the 2026-11-09 rendering, Q17's body size and card image, Q20's field boundary and Q21's price role, and Q26's 14 px rounding (Q24's measures stay); the revamp's rows are built foundation first (T34–T42) and integrated before the soft launch, with the published theme changed in one release |
| 2026-12-01 | G25–G38 | The revamp is built by changing components, not their output: settings, tokens, scoped CSS, Gamma snippets, blocks and sections, and only then justified `Gamma:` edits; no script rearranges layout, rewrites store data or hides content after rendering ([Building the revamp](#building-the-revamp)) | The mock-ups' scripts are evidence of the target only; Horizon updates stay routine |
| 2026-12-01 | The revamp | Chris pre-approved changing or adding the store data the design needs; Gamma-Dev changes run with each branch (S9), and each Primary change needs his go-ahead for that operation with the release (S10) | Store access rules in `AGENTS.md` still decide the store |
| 2026-12-01 | G08, G16, G25, G26, G31–G33, G36, G37, G32 | Chris's answers to the revamp's open decisions: Q35–Q41 as resolved in the table; reading text within 64ch and ledes within 66ch, as mocked, over Q24's 49ch and 44ch; text selection in Signal Yellow with Coal text; a 12 px card gap on phones; the buy box as a plate; no overnight correction of the status row's hours. The footer (Q42) was then resolved by its approved mock-up (next row) | Unblocks T34 and T35; the selection colour is the one Signal Yellow use outside announcements |
| 2026-12-01 | G13, G15, G30, G38 | Chris approved three more designs from the revision G page (version 7): the header menu wraps onto two balanced lines instead of using "Plus" (a plain list behind a theme setting, one CSS row, a container query for headers of 750–1099 px); the mega menu shares whole groups over at most three columns, balanced at render time, with « Louer chez Gamma » in its own column or a foot strip and 36 px link rows; and the footer as the spec plate at page scale (Q42) | Replaces the overflow "Plus", C's up-to-six-column panels, the "no panel scrolls" criterion and the Coal footer proposal; T35 gains two working days |
| 2026-12-01 | G25 | Quick Add keeps Horizon's behaviour (an icon button in the card image's corner that shows on hover or focus and opens to its label), restyled to the card controls: 44 px, Paper, a 1.5 px Coal border, 2 px radius, Concrete hover, no blur or scale | Replaces F13's labelled 52 px button at the card's foot, which moved Quick Add out of Horizon's gallery and left independently added card blocks without it; the card files keep only the status-block schema lines and the plate's class hook |

## Optional extensions

The following require separate scope and acceptance decisions: directional product-to-kit links beyond G09's core battery/recommendation feature; catalog import/normalization tooling; PoR status or resale-quantity synchronization; additional analytics; campaign spreadsheet import; an immersive photographic campaign hero as an optional hero style, only once Gamma has its own campaign photography; a large benefit figure per offer, deferred because it needs a new optional offer field and so changes the data contract; a rental rate table and the presentation of a future Shopify rental catalogue; the G22 WordPress catalogue picker; and broader reward/volume programs. Automatic gift insertion and app-managed gift fulfilment are out of scope (G20, G21, G22).

These extensions must not become hidden prerequisites for required storefront behavior. Their absence does not justify omitting required rental discovery, product information, location content, promotional browsing or a truthful supported discount workflow. Any future extension must respect the same native authority, localization, accessibility, privacy and operational requirements.
