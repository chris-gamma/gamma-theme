# Gamma theme development plan

## Project overview

Gamma is a bilingual Shopify storefront for Location Gamma, combining equipment sales with clear access to rental services. The theme will provide dependable product information, practical purchasing guidance, useful store information and coordinated promotional campaigns. Merchants should be able to manage content and presentation through Shopify's normal editing tools.

Development starts from the current modified Horizon fork on `dev`. The foundation is Horizon 4.5.0 at `51b31c9d34e9805cfd82bc86965138224d28394d`, identified by `vendor/horizon-v4.5.0`. The working tree, project configuration and merchant settings on the receiving development branch must be inspected before each change. [README.md](../../../README.md) covers the development environment; [AGENTS.md](../../../AGENTS.md) defines repository conventions.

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

The storefront uses one visual language, the "Spec sheet": a page reads like a well-set equipment specification sheet, with a label, a title, the facts, then the equipment. It covers the campaign pages (G19), the rest of the theme (G25–G31) and the revamp, which is revision G of Chris's mix approved at the revamp brief's gate 2: direction B ("Spec plate") for the foundation, status row, header, home and product page, C's mega menu, and E's cards and cart drawer, with his notes applied. The evidence is outside this repository: the brief in `gamma-scs-handoff/design-review/2026-11-30-927b82d-theme-revamp-brief/`, and the directions, mock-ups, captures and decisions in `2026-12-01-39dda4d-theme-revamp-directions/` (`PLAN.md`, "Chris's answers (gate 2)" and the notes after it; `mock/g.css` and `mock/g.js` over `b.css`, `c.css` and `e.css`; captures in `mock/g/after/`; the cohesion review in `critique-g/`). The mock-ups reach the look by rewriting pages after they render; they show the target, never the method ([building the revamp](#building-the-revamp)). Where they and the specs differ, the specs and the decisions log record the decision. The earlier rendering (16, 12 and 14 px radii, uppercase labels, the Signal Yellow announcement bar, Gamma Red field boundaries, the 1.5 px image ring) is superseded. Its functional rules stay: one primary action per view, prices exactly as Shopify computes them, no text baked into images, fine print visible, notices that never depend on colour, and equal native product cards.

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

  Text selection is Signal Yellow with Coal text, as in B. Emerald, Gamma Navy and Heather Grey aren't used.
- **Type roles.** Oswald 500 for titles and figures, Inter for everything that is read; body text is 16 px. A role sets a size, never a heading's semantic level. Labels are sentence case and appear only when they carry information the heading doesn't (a count, a date, a category or brand, a model code); a label that repeats or decorates its heading is dropped, and nothing is set in uppercase. Headings take `text-wrap: balance` and paragraphs `pretty`; prices, counts, specification values, hours and the phone number use tabular figures.

  | Role | Face | Sizes and placements |
  | --- | --- | --- |
  | Display | Oswald 500, line height 1 | Home hero `clamp(2.75rem, 5vw, 4.5rem)` (44–72 px) within 15ch, 40 px on phones; the ad's model code in three steps, S `clamp(2.75rem, 4.4vw, 3.75rem)`, M `clamp(3.5rem, 5.8vw, 4.75rem)`, L `clamp(4.25rem, 7.4vw, 6rem)`, and `clamp(3rem, 14vw, 4rem)` on phones, at line height 0.88 and −0.01em; campaign titles keep 56/36 px |
  | Page title | Oswald 500, 1.05 | Collection, search and business pages `clamp(2.25rem, 3.8vw, 2.75rem)` (36–44 px); the product title `clamp(2rem, 3vw, 2.5rem)` (32–40 px) in the buy box |
  | Section title | Oswald 500, 1.05 | `clamp(1.75rem, 3.2vw, 2.5rem)` (28–40 px): section headings; the product description's title at 28 px |
  | Group | Oswald 500, 1.15 | 22 px: mega-menu column headings and the rental note's title (20 px below 1280 px), the footer's menu headings and hours caption, phone-menu top-level items, promotion card titles; 26 px door titles (22 on phones); 24 px Gamma's advice; 20 px information rows and the phone menu's submenu title; 18 px the key specifications' caption; 30 px the cart drawer's title |
  | Figure | Oswald 500, tabular | Product price 40 px; card price 24 px (22 on phones); cart line price 22 px; cart total 30 px; key-specification values 18 px |
  | Body | Inter 400 | 16 px at 1.5 (1.6 for the footer's address block); reading text (the product description, business-page prose) 17 px at 1.65 within 64ch; lede 18 px at 1.6 within 66ch (the mock's measures, which replace Q24's 49ch and 44ch); ad text 17 px at 1.5 within 36ch |
  | Small | Inter 400 | Card titles 17 px at 1.4 (16 on phones); status lines, door lines, menu-note text, cart variants and secondary lines 15 px (14 on phones); the status row 14 px (13 on phones); the footer's closing strip 13 px; table rows (hours) 16 px at 1.3 |
  | Label | Inter 600–700, Ink | Specification labels 13 px bold; counts 15 px regular beside section titles and 17 px beside page titles; the product's brand line 14 px bold; the ad's category line 15 px semibold; the ad foot strip's labels 13 px regular |
  | Fine print | Inter 400, Ink | 14 px, visible under its heading, never collapsed or set larger than what it qualifies |
  | Controls | Inter 700 | Buttons 16 px; Quick Add's label 16 px; the cart drawer's checkout 19 px |

  The theme loads Inter at 400 and 700 and Oswald at 500 only (`config/settings_data.json:15-18`), so a 600 weight here or in a feature (the status row's links, the ad's kicker and foot-strip values) renders with Inter's 700 face, as in revision G's mock-ups. No 600 face is added.
- **Shape and surfaces.** One radius, 2 px, on every framed surface and control: cards, panels, notices, buttons, fields, badges, popovers and the controls in drawers. Images inside a frame, drawers and dialogs are square. A plate is Paper with a 1 px Frame border, a 3 px Coal top edge and the 2 px radius. Structure comes from frames and rules; only drawers, dialogs and popovers cast shadows (`0 10px 28px rgb(17 17 17 / 14%)`; the mega menu's underlay `0 14px 24px -12px rgb(17 17 17 / 22%)`; the cart's pinned summary `0 -12px 24px -16px rgb(17 17 17 / 28%)`). Section headings sit over a 1 px Frame rule with 12 px beneath the text. Group headings that head a list (mega-menu groups and the rental note, the footer's menus, the hours caption) sit on a 1 px Coal rule spanning their column, with 10 px between the text and the rule and 6 px below it, so neighbouring rules line up; a childless category standing as its own group takes a 1 px rule of Coal at 16%. Thick rules belong to plates only. Grounds are Paper, with Concrete for the promotions band and the product page, where cards are Paper. The page margin is Horizon's (`--page-margin`, 16 px on phones and 40 px at 1440 px in the mock), and everything aligns to it: the status row's ends, the header, section headings and grids. Every kind of card sits 20 px apart from 750 px and 12 px apart on phones, starting at the page margin, which leaves cards 138 px wide, and images about 122 px, at 320 px. Cards have 12 px padding (8 px on phones); the buy box 28 px and detail cards 24 by 28 px (20 by 16 px on phones). Home bands step 56 px (40 px on phones); the doors and the ad sit 40 px from their neighbours (24 px on phones).
- **Cards.** The product card is E's structure in B's shape: a Paper plate with 12 px padding (8 px on phones, as E's cards have); a 1:1 image tile with the photograph contained on white, never cropped (a product without an image shows a Concrete tile of the same ratio with its title in Oswald 22 px, 18 on phones, in Ink); the title; the price; a status line of icon and words (G08, F3), kept as an empty line on in-stock cards so prices align across a row; an optional specification line (F4); and Horizon's own Quick Add in the image tile's corner, which shows with the card's hover or focus (always on phones, with mobile Quick Add on) and opens to « Ajouter » or « Choisir » on hover or focus, restyled as a 44 px Paper button with a 1.5 px Coal border, the 2 px radius and a Concrete hover, without Horizon's round shape, blur and scale. On a device that hovers with a fine pointer, hovering turns the whole frame, top edge included, Gamma Red over 150 ms, and Horizon's subtle zoom scales the image to 1.015 inside its tile (G04); keyboard focus draws a 2 px Coal outline 2 px outside the card, except while Quick Add, which draws its own ring, has focus. Cards in a row share one height. Promotion cards are the same plate with the campaign art whole in a 3:2 tile inside the padding (14 px at the foot), the Brand badge over the art, the title in the group role, a 15 px Ink summary of at most three lines and a footer over a Frame rule; a promotion without art shows a Concrete tile with the store's monogram (the favicon setting) at 8% Coal. Doors and editorial panels use the 1 px frame without the top edge; their frame turns Control on hover.
- **Badges.** One family at 2 px with Horizon's badge padding and 13 px bold text. Product badges report status (the sale badge in Gamma Red); availability leaves the card image for the status line. Brand badges follow the rule in `AGENTS.md` and appear on campaign artwork, callouts, promotion cards and an ad's kicker only.
- **Notices.** One shell: a Concrete panel at 2 px with a Gamma Red icon, a bold lead-in and the message, plus the inline line variant for cart lines; no coloured edges, and meaning never depends on colour. Pickup is the shell's framed variant (a 1 px Frame, 14 by 16 px padding), because it sits right below the backorder notice and must read as a separate fact. A card's status line is information, not a notice, so its icon is Coal.
- **Actions and controls.** At most one red primary button per view (the footer's newsletter button is the footer's own, the one exception that can share a screen with another), through the native button colour settings, 44 px or taller (the cart's checkout is 56 px); full width on phones. Heights follow the job, not the placement: every control in a buying flow (the buy box's variant buttons, stepper, Add to cart and dynamic checkout button, filter and sort, pagination, the cart's stepper) is 52 px; Quick Add, an icon button over the card image that opens to its label, is 44 px; fields, icon buttons and other chrome are 44 px (the footer's newsletter field, with its joined button, is 48 px), except links in the mega menu and the footer's menus, which are 36 px rows because those lists are used with a pointer (the phone menu and the footer's phone accordions keep 44 and 48 px); the one 56 px case per surface is the hero's search field or the cart's checkout. Secondary buttons, a page-level action beside the primary one, stay Paper with a 1 px Gamma Red border and Coal text, with Horizon's computed hover (Q26). Controls that belong to a card, a form or a list (Quick Add, quantity steppers, variant buttons, filters and sort, framed icon buttons) are Paper with a 1 px Control border, or 1.5 px Coal for Quick Add, which sits on the card's image, and take a Concrete fill with a Coal border on hover; a selected variant is Coal with Paper text. Icon buttons are 44 px: the header's search, account and cart show icons only, with accessible names; close and back buttons are framed 44 px squares with 20 px Coal crosses and arrows. Fields are Paper with a 1 px Control border and 2 px radius, 44 px tall, Coal on hover and a 1 px inset Coal ring on focus; the home hero's search field is 56 px with a 2 px Coal border. A button paired with a field sits inside it (Q26). An invalid field is identified by its message, icon and `aria-invalid`, never by colour. Links in running text are underlined, 1 px at a 0.22em offset; onward links are bold with an 18 px arrow. The focus ring is a 2 px Coal outline at a 3 px offset, and a 2 px Paper outline inset by 4 px on Coal surfaces.
- **Status row.** Every page opens on the store status row (G33): Coal, one line 40 px tall (44 px on phones), Inter 14 px Paper text in content-sized cells with rules between them and its ends on the page margin. A highlighted announcement is the one Signal Yellow cell.
- **Header, menus and footer.** The header is one row of logo, menu, search field and icons, 77 px tall; when the menu can't share the row with a 200 px field it wraps onto two balanced, centred lines and the header grows to 100 px, never hiding items under "Plus" (G30). Mega-menu panels share whole groups over at most three columns, with « Louer chez Gamma » kept apart in Concrete. The footer is Concrete with Coal text between the 3 px Coal top line and a Coal closing strip, with headings in the group role on 1 px Coal rules and no logo.
- **Fine print.** Unchanged: terms stay visible as Ink 14 px text under their heading.
- **Motion.** Feedback takes 100–200 ms and panels at most 300 ms; only transform, opacity and colour change. The menu underline grows with `scaleX` over 160 ms on `cubic-bezier(0.2, 0.7, 0.2, 1)`; onward arrows move 4 px over 160 ms; card frames fade over 150 ms; controls keep Horizon's 125 ms fades; focus rings appear at once. Reduced motion removes movement (the underline appears at once, nothing nudges or zooms) and keeps the colour fades. No entrance animation, no auto-advancing content, no scroll effects; anything costly sits behind Horizon's `isLowPowerDevice` gate.
- **Phones.** Below 750 px the status row is 44 px and its store links move to the foot of the phone menu; any touch device, tablets included, gets the phone menu at every width (Horizon); cards sit two per row 12 px apart; primary buttons span the width; doors stack as rows with a 120 px image; an ad takes a 4:5 stage with its own copy position and backing.
- **Imagery.** Product images are shown whole: contained in 1:1 tiles on cards and in Paper tiles in the gallery. Campaign art is shown whole at 3:2. Photography (the hero, doors, ad art) fills its frame with `object-fit: cover` around the focal point set on the image in Admin. Images are language-neutral, carry no text and are never AI-generated (`PRODUCT.md` and the revamp brief). A missing photograph shows its component's empty state (a Concrete tile with the Gamma monogram at 8% Coal and no words); placeholders with words exist only as Gamma-Dev test content. The approved shot list is in the gate 2 record.
- **Not generic.** No eyebrow over every heading, no pill badges, no shadows on cards, no gradient text, glass or blur, no fade-in on sections, and no uniform card grid standing in for content. Gamma's look comes from the plate and its top line, the Coal status row, Oswald figures, real equipment and the store's own photography.

Shared values live in `assets/gamma-branding.css` as `--gamma-*` tokens, with the type-role, section-heading, card-grid, media-tile, notice and badge classes; the setting-backed tokens come from `snippets/gamma-tokens.liquid` (see `AGENTS.md`). `snippets/theme-styles-variables.liquid` renders after them, so a Gamma override of a Horizon custom property needs `:root:root` specificity, and no Gamma rule may sit in a cascade layer (Horizon's CSS is unlayered). `gamma-branding.css` loads before Horizon's compiled stylesheet, so a component rule that overrides a shared one needs the higher specificity. A change to a shared component (product card, header, footer, cart, notice or badge) has its own rendered before-and-after review in French and English before integration. `DESIGN.md` is written from the built system at the end of the revamp; until then this section is the source, and it wins over `DESIGN.md` and `PRODUCT.md` where they differ.

### External services and operating boundaries

Use supported Shopify app integrations and native services where appropriate. External failures must leave unaffected shopping functions usable. Validate external destinations, avoid unnecessary data transmission and respect the approved privacy behavior.

Store operations, pushes, integration into `dev` and releases follow `AGENTS.md`: "Store access" and "Branches and commits", with its pre-launch allowance until the soft launch. Before any store operation, verify the store identity, theme ID and actual role; names such as `dev` are not identity or safety evidence.

The SCS campaign administration app (G22) is, with the WordPress rental catalogue, one of Gamma's two self-operated services. It runs on the existing VPS that hosts the WordPress rental catalogue, isolated from WordPress, and must never be a runtime dependency of the storefront, cart or checkout: published campaigns, notices, prices and discounts are Shopify data. Its deployment and server configuration on the VPS need Chris's approval, which the pre-launch allowance doesn't cover; its store installation and scopes are store operations like any other.

## Implementation approach

The specs hold the features with their requirements and acceptance criteria, and the [decisions log](../decisions.md) the open questions and the decisions; the order of work and its status are in the [roadmap](../roadmap.md). How a branch is planned, committed and integrated is in `AGENTS.md`, "Branches and commits".

### From row to branch

Rows and their status are in the [roadmap](../roadmap.md). A row's plan is at `.agents/plans/<branch name without its type prefix>.md`, such as [header-menu-two-lines.done.md](../header-menu-two-lines.done.md) for `fix/header-menu-two-lines`, and is renamed to `.done.md` there once the branch is integrated. The plan takes its requirements and acceptance criteria from the features its row serves, and settles the open questions the row depends on before it's ready. After integration the roadmap row records the merge, the feature gets a short verification note in the shape below, and the plan stays in `.agents/plans/`.

Each feature reads as its current specification, in this order: its heading; one status line (priority, status, dependencies and its rows); a purpose of two or three sentences; `### Requirements`, one numbered list of settled rules for behaviour, appearance, data and edge cases, each citing the question or decision it came from, with short bold lead-ins where a feature has distinct increments; `### Acceptance criteria`; `### Verification`, one short paragraph per integrated branch (the branch or merge, the revision checked, what passed in summary, what's still open and any accepted limitation); and, where the feature had a prototype, a closing "Prototype:" line. Implementation records and test logs don't belong in the specs: the code, Git and the design-review evidence folders keep them. `ee691c5` is the last revision with every feature's full text, including the records and logs this shape left out.

### Prototype reference

Each feature's "Prototype:" line describes historical implementations in `/home/chris/shopify/gamma-shopify-theme-old`. Paths in those lines are relative to that repository unless another source is named. The principal source is `sales-campaign-system` at `6bf3a3815ff6a7a5bbd2e5b3d2a93a9c0abe11f6`; where stated, `origin/dev` at `fee1b1401f9854351639ff58a7f51fdbc14462a6` supplies additional behavior. They are a reference, not an authority: a sound approach can be reused where it still suits, a different one isn't an improvement in itself, and incidental defects and obsolete upstream components aren't carried over.

### Verification and implementation references

Useful starting points are Shopify's [theme architecture](https://shopify.dev/docs/storefronts/themes/architecture), [JSON templates](https://shopify.dev/docs/storefronts/themes/architecture/templates/json-templates), [theme blocks](https://shopify.dev/docs/storefronts/themes/architecture/blocks/theme-blocks), [Section Rendering API](https://shopify.dev/docs/api/ajax/section-rendering), [localization](https://shopify.dev/docs/storefronts/themes/markets/multiple-currencies-languages) and [performance guidance](https://shopify.dev/docs/storefronts/themes/best-practices/performance). Consult the relevant detailed documentation when the feature is developed.

## Roadmap and feature index

Priorities are P0 for shared prerequisites, P1 for purchasing/browsing/discovery, P2 for complete business-information and promotional workflows and P3 for the visual design language across the storefront (G25–G31 and the revamp's G33–G38), all of which are integrated before the soft launch (Q17; the revamp's schedule is in the [roadmap](../roadmap.md#rules-of-order)). G24 is a required final gate. G01's foundation is established; its compatibility requirements continue throughout development. An **Implemented** status records local code; feature acceptance remains pending until its criteria are verified.

| Phase | ID | Feature | Priority | Dependencies | Status |
| --- | --- | --- | --- | --- | --- |
| 1. Foundation and data | [G01](foundation.md#g01--horizon-foundation-and-development-compatibility) | Horizon foundation and development compatibility | P0 | Current `dev` | Established |
| 1. Foundation and data | [G02](foundation.md#g02--content-data-and-merchant-configuration) | Content, data and merchant configuration | P0 | G01 | Planned |
| 2. Shared storefront presentation | [G03](shared-presentation.md#g03--french-and-english-navigation) | French and English navigation | P1 | G01; G02 for content | Implemented |
| 2. Shared storefront presentation | [G04](shared-presentation.md#g04--gamma-branding) | Gamma branding | P1 | G02, G03 | Implemented |
| 2. Shared storefront presentation | [G05](shared-presentation.md#g05--native-privacy-presentation) | Native privacy presentation | P1 | G03, G04 | Implemented |
| 2. Shared storefront presentation | [G06](shared-presentation.md#g06--bilingual-cad-presentation) | Bilingual CAD presentation | P1 | G02, G03 | Implemented |
| 2. Shared storefront presentation | [G32](shared-presentation.md#g32--quebec-french-storefront-and-checkout-wording) | Quebec French storefront and checkout wording | P1 | G03; the approved French terms of G08, G11 and G13–G19; Q18 | Implemented |
| 3. Products and purchasing | [G07](products.md#g07--product-information-and-scoped-updates) | Product information and scoped updates | P1 | G02, G03 | Implemented |
| 3. Products and purchasing | [G08](products.md#g08--availability-and-fulfillment-information) | Availability and fulfillment information | P1 | G02, G03, G07 | Implemented |
| 3. Products and purchasing | [G09](products.md#g09--battery-systems-and-recommendations) | Battery systems and recommendations | P1 | G02, G03, G07 | Implemented |
| 3. Products and purchasing | [G10](products.md#g10--localized-media-and-product-video) | Localized media and product video | P1 | G03; G02 for content | Implemented |
| 3. Products and purchasing | [G11](products.md#g11--cart-experience) | Cart experience | P1 | G04, G06, G08 | Implemented |
| 3. Products and purchasing | [G12](products.md#g12--collection-layouts-and-filters) | Collection layouts and filters | P1 | G03, G04, G06, G08, G09, G10 | Implemented |
| 3. Products and purchasing | [G39](products.md#g39--typed-specifications-and-filters) | Typed specifications and filters | P1 | G02, G07, G09, G12 | Planned (T56) |
| 4. Search and rental discovery | [G13](search-rental.md#g13--home-search-entry) | Home search entry | P1 | G03, G06 | Implemented |
| 4. Search and rental discovery | [G14](search-rental.md#g14--rental-search-integration) | Rental search integration | P1 | G02, G05, G13 | Implemented |
| 5. Business content and location | [G15](business-content.md#g15--home-footer-and-information-pages) | Home, footer and information pages | P2 | G02, G03, G04, G07, G09, G10, G13 | Implemented |
| 5. Business content and location | [G16](business-content.md#g16--regular-and-holiday-hours) | Regular and holiday hours | P2 | G02, G03, G15 | Implemented |
| 5. Business content and location | [G17](business-content.md#g17--maps-directions-and-activation) | Maps, directions and activation | P2 | G02, G05, G15 | Implemented |
| 6. Promotions and integrations | [G18](promotions.md#g18--campaign-data-model-lifecycle-and-theme-contract) | Campaign data model, lifecycle and theme contract | P2 | G02, G03, G06, G10, G12, G14 | Implemented |
| 6. Promotions and integrations | [G19](promotions.md#g19--campaign-pages-and-index) | Campaign pages and index | P2 | G10, G12, G14, G18 | Implemented |
| 6. Promotions and integrations | [G20](promotions.md#g20--product-and-cart-promotional-notices) | Product and cart promotional notices | P2 | G07, G08, G09, G11, G18, G19 (including visual refinement stages 1 and 4) | Implemented |
| 6. Promotions and integrations | [G21](promotions.md#g21--financial-promotions-and-dealer-gift-operations) | Financial promotions and dealer-gift operations | P2 | G11, G18, G20, G22 | Planned |
| 6. Promotions and integrations | [G22](promotions.md#g22--campaign-administration-app) | Campaign administration app | P2 | G02, G18; the app's server checks (S3) | In progress in the app repository (A1) |
| 6. Promotions and integrations | [G23](promotions.md#g23--utm-and-referral-integration) | UTM and referral integration | P2 | G02, G05, G11 | Not applicable (Q10) |
| 7. Storefront design language | G25 | Design language foundation | P3 | G04, G08, G19 | Implemented; revamp foundation integrated (T34) |
| 7. Storefront design language | G26 | Collections, search and the collection list | P3 | G12, G14, G25 | Implemented; revamp integrated (T36) |
| 7. Storefront design language | G27 | Product page | P3 | G07, G08, G09, G10, G20, G25 | Implemented; revamp planned (T38) |
| 7. Storefront design language | G28 | Cart | P3 | G11, G20, G25 | Implemented; revamp planned (T39) |
| 7. Storefront design language | G29 | Home page | P3 | G13, G15, G19, G25, G36, G37 | Implemented; revamp planned (T37) |
| 7. Storefront design language | G30 | Header, mega menu and footer | P3 | G03, G04, G05, G13, G15, G16, G17, G25, G33–G35, G38 | Implemented; header revamp integrated (T35), its fixes T43, T44, T47–T49 and T57; footer revamp planned (T40) |
| 7. Storefront design language | G31 | Business-information pages | P3 | G15, G16, G17, G25, G38 | Implemented; revamp planned (T54) |
| 7. Storefront design language | G33 | Store status row | P3 | G03, G16, G25 | Planned (T35) |
| 7. Storefront design language | G34 | Store-links menu | P3 | G03 | Planned (T35) |
| 7. Storefront design language | G35 | Phone menu | P3 | G03, G25, G34 | Planned (T35) |
| 7. Storefront design language | G36 | Home doors | P3 | G15, G25 | Planned (T52) |
| 7. Storefront design language | G37 | Ad band | P3 | G19, G25 | Planned (T53) |
| 7. Storefront design language | G38 | Hours table | P3 | G16, G25 | Planned (T40) |
| 8. Integrated acceptance | [G24](acceptance.md#g24--complete-storefront-verification) | Complete storefront verification | Required gate | All required features | Planned |

Phases group related work; they need not be rigidly sequential. Once language and data contracts are settled, branding and money presentation can proceed independently. Product details, media and home search can also proceed independently when their dependencies are ready. Hours and map development can run alongside campaigns after shared content/privacy requirements are established. Coordinate changes to shared product templates, cards, cart snippets and locale files before local integration.

Use coherent feature branches following the repository workflow, typically one feature or independently useful increment at a time. Implementation research, local work, merchant setup and rendered acceptance can progress separately. A blocked external prerequisite should not stop unrelated development.

The Sales Campaign System (G18–G22) is one system developed in two repositories: theme features G18–G20 in this repository and the G22 campaign administration app in `gamma-campaign-manager`, with G21's operating procedures spanning both and Shopify Admin. The app's planning lives in that repository: its `docs/plan.md` and the specifications beside it hold the app's scope, decisions, branches (A1–A9), store and server tasks, proofs, open questions and risks, and the authoritative definition specification (`docs/data-contract.md`, machine-readable in `app/contract/g18.ts`). It is checked out beside this repository (`/home/chris/shopify/gamma-campaign-manager`) and has no remote yet, so this plan names its files instead of linking them. G18's data contract came first and the SCS proofs ran in S1 (2026-11-10); the app's server checks and operations proofs (S3, S4) are scheduled in its plan. Theme and app work proceed together toward the February 2027 soft launch. If the app cannot be ready, the theme and data contract launch unchanged and staff operate campaigns in Shopify Admin as an emergency contingency, not the plan; the app repository's `docs/operations.md` holds those emergency manual procedures. The storefront side of the selected architecture is described in [the SCS proposal](../../../docs/scs-redesign-proposal-with-app.md); the companion [no-app proposal](../../../docs/scs-redesign-proposal-no-app.md) is retained as a comparison and as background for those emergency procedures. The order of the remaining theme work is set out in the [roadmap](../roadmap.md).

The visual design language was delivered first on the campaign pages (G19), then as G25 and G26–G31, one surface at a time. The revamp approved on 2026-12-01 rebuilds it foundation first: G25 changes every shared token, control, notice, badge and card at once, and then one branch per surface recomposes its own layout (T34–T42 in the [roadmap](../roadmap.md)). G20 and G22 follow the same language. These features change presentation and add the approved store-information features; none alters eligibility, pricing, lifecycle or checkout behaviour.

The order of work, its status and the store and server tasks are in the [roadmap](../roadmap.md).

## Phase 7 — Storefront design language

These features carry the visual design language across the storefront. Each was first built on the original Spec sheet rendering and is rebuilt on the approved revamp ([Visual design language](#visual-design-language)). They change presentation and add the approved store-information features (F1–F8, F11 and F13 of the gate 2 record); Shopify stays authoritative for prices, availability, cart and checkout, and the behaviour, merchant settings, schema IDs and section ownership specified in G03–G23 are preserved. Each row starts from captures of its surface at the branch's base and integrates one surface at a time.

The gate 2 features map to rows as follows: F1 store status row (G33); F2 key specifications (G27); F3 status line on cards (G25, G08); F4 specification line on cards (G25; `custom.card_spec_line`, Q37); F5 home doors (G36); F6 header search field (G30, G13); F7 labels beside header icons, superseded by icon-only header actions in revision G; F8 rental note in the mega menu (G30); F11 full-width product details with Gamma's advice (G27); F12 menu intro sentences, superseded by "no intro sentences" in revision G; F13 labelled Quick Add (G25), superseded by Horizon's own Quick Add, restyled. F9 and F10 weren't approved.

### Building the revamp

These rules apply to every revamp row.

- **Change components, not their output.** The mock-ups reach the look by rewriting the page after it renders: `g.js` moves and clones nodes, removes menu items, injects sections and swaps text. That is evidence of the target, never a method. Each surface renders the approved markup and styles itself, in this order of preference:
  1. theme settings and `config/settings_data.json`;
  2. Gamma tokens in `assets/gamma-branding.css`, overriding Horizon's custom properties with `:root:root` specificity where no setting exists;
  3. CSS scoped to Gamma classes, one class more specific than Horizon's rule rather than `!important`;
  4. Gamma snippets, blocks and sections;
  5. only then, minimal `Gamma:`-marked edits inside Horizon files, each justified in its row.

  No script rearranges layout, rewrites store data or hides content after rendering. JavaScript is for behaviour a component owns: the status row's compaction and its announcement disclosure (G33), the header search hand-off that the home search block already performs (G13), and the key specifications' link that opens the full table (G27). Each such script exports its non-rendering logic with unit tests in `tests/`. Horizon's JavaScript isn't edited; a Horizon limitation is reported upstream, not worked around.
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
  8. `npm run check:all` reports only the known Horizon warnings (`README.md` shows how to find them for the installed Shopify CLI), with type checking, unit tests and whitespace passing.
  9. Impeccable's `polish`, `harden` and detector run once on the result, on saved snapshots because the live preview never goes network-idle; findings are fixed or recorded with a reason.
  10. Before-and-after evidence is kept in the design-review folder, and `README.md` lists the branch's Horizon dependencies.

### Completing the revamp

What remains of the revamp is one plan per branch under `.agents/plans/` ([From row to branch](#from-row-to-branch)), drawn from the review on `dev` at `4e6c37f` of the integrated foundation and header, with the collections and search branch and the header search fix rendered from their worktrees (evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/`).

The order of these branches is in the [roadmap](../roadmap.md).

#### Horizon behaviour found in the review, reported and not changed

These come from Horizon's own code on `4e6c37f`; no item changes them, and a Horizon update that fixes one is noted in its row.

- A diagonal pointer path from a menu item to its panel can close the panel: the safety box is only as wide as the link (`blocks/_header-menu.liquid:365-376`).
- A menu item without a panel still gets a safety box, and with no `.menu-list__trigger` around it the box spans the whole header row, so the item keeps the pointer over every item painted below it until the pointer pauses (`blocks/_header-menu.liquid:111-130`, `:365-376`). Found with T57, which removes it inside Gamma's menu rows (Q58).
- The phone menu doesn't return focus to its button after Escape or its close button; focus goes to the page (`assets/header-drawer.js:111-142`).
- The phone menu button's hit area is 14 × 46 px: `sections/header.liquid:938-941` and `:983-986` set `padding-inline: 0` on it.
- The desktop menu marks the current page only through `link.active` (`blocks/_header-menu.liquid:123`), so a section's top-level item isn't marked on its child pages; the drawer uses `link.child_active`.
- The language control is a button naming the other language on desktop and a select in the phone menu (`snippets/localization-form.liquid:260`).
- A product with a price range shows the sale badge when its first variant has a compare-at price, though the card shows no compare-at price (`snippets/card-gallery.liquid:23`).
- After load, the header's resize observer sets `--header-group-height` to the sum of only the elements whose size changed, so a change to the header's height alone (the font swap re-wrapping the menu, for one) drops the status row from it (`assets/header.js:284-297`). Found with T44, whose panel cap doesn't use it.

### G25 — Design language foundation

**Priority:** P3 (integrated before the soft launch). **Status:** Implemented for the original rendering (T7, T20, T27, T29); revamp built on `feature/revamp-foundation` (T34) and integrated into `dev` on 2026-12-02 by the merge `abea271`; the theme editor check is open, and its fixes from the review of 2026-12-04 are T45, T50 and T51 in the [roadmap](../roadmap.md). **Dependencies:** G04, G08 (the status resolution), G19; the `custom.card_spec_line` metafield (Q37). **Rows:** T7, T20, T27, T29, T34, T45, T50, T51.

Every surface takes colour, type, shape and the shared components from one source, so the whole storefront changes to the approved system at once and later branches only recompose their own surface. After this foundation no surface keeps the old radii, colours or card, so pages waiting for their own branch still read as one storefront.

#### Requirements

1. The colour roles, type roles, the 2 px radius, the plate, gaps and padding, text measures, focus, selection, caret, links, tabular figures and motion are `--gamma-*` tokens and Horizon settings, exactly as [Visual design language](#visual-design-language) sets them. Settings come first: the `color_palette` roles (foreground Coal, border, input border Control, and `ink`, `frame` and `control` beside `brand`, `brand_accessible` and `signal`), Horizon's radius settings for buttons, inputs, cards, products and popovers, 16 px body type and the button settings, in `config/settings_schema.json` defaults and `config/settings_data.json`.
2. Tokens and scoped CSS live in `assets/gamma-branding.css`, setting-backed tokens in `snippets/gamma-tokens.liquid`; overrides of Horizon custom properties use `:root:root` and nothing sits in a cascade layer. The revamp changes the original rendering's values and classes (type roles, fine print, media tile, section heading, label rail, card grid, `gamma-actions`, the `gamma-notice` shell with `compact` and line variants, the `gamma-badge` family) in place rather than adding a parallel set.
3. Shared controls are restyled: primary and secondary buttons (secondary keeps the Gamma Red border), fields, variant buttons, quantity steppers, icon buttons, the button inside a field, and the section heading (title, count and onward link over the 1 px Frame rule).
4. The notice shell, inline line and badge family take the 2 px shape without changing wording, order, announcements or update behaviour. `snippets/gamma-brand-badge.liquid` applies the Brand badge text rule (white unless black's contrast is at least three times white's).
5. **Product card.** The same card everywhere: the six collection templates, search, recommendations, the home product list, the cart, the 404 page and the campaign pages. The `_product-card` block's own settings in each of the thirteen card instances give the plate (Paper, solid 1 px Frame border, 2 px radius, 12 px padding); Horizon's card gallery runs at 1:1 with the image contained; scoped CSS adds the 3 px Coal top edge, the red hover frame (fine pointers only) and the Coal focus outline. Cards go one per row below 300 CSS px.
6. The status line (F3) is the `gamma-card-status` theme block, reusing G08's status resolution, in each card's block list; the image's availability badge is off through `gamma_availability_badges`.
7. The specification line (F4) is Horizon's `text` block with a dynamic source on the product metafield `custom.card_spec_line` (single-line text, translatable, readable on the storefront), rendering nothing when empty (Q37).
8. Quick Add is Horizon's, kept in its place in the card gallery with its visibility and behaviour: an icon button in the image's corner that shows on hover or focus and opens to its label, restyled to 44 px, Paper, a 1.5 px Coal border, 2 px radius, Concrete hover, no blur or scale. It replaces F13's labelled button. Collapsed, it shows no part of its label (T45).
9. Promotion cards take the same frame on the campaign index, campaign pages and home.
10. Backorder wording is « Sur commande » everywhere: cards, cart lines, the product notice and the pickup lines; English stays "Backorder" (G32, Q40). The nine remaining strings (partial-backorder label, the cart's delay and ship-together notices, three gift strings, two editor labels) say « sur commande », and the two gift sentences say « votre achat pourrait être retardé » (Q44, T50).
11. Superseded rules are removed: the 16, 12 and 14 px radii, the image ring and its overlay, Gamma Red field boundaries, uppercase label styling and B's gunmetal.
12. Horizon files: `blocks/_product-card.liquid` and `blocks/_product-card-group.liquid` each get one marked schema line allowing `gamma-card-status` (no setting or existing block can render the status line under the price); `blocks/_product-card.liquid` passes `gamma_card` so `snippets/product-card.liquid` adds the `gamma-product-card` class (two marked lines) and the plate's CSS reaches only the block's cards. The Horizon presets for product list (grid, carousel, editorial) and recommendations get marked edits giving their four `_product-card` blocks the templates' card settings and the status block, listed in `README.md` (Q45, T51).
13. Edge cases that must hold: long French titles and labels, missing images, sale and status together, swatches, combined listings, cards in carousels, Quick Add for single- and multi-variant products in every availability state, stacked notices, the Coal surfaces (status row, the footer's closing strip, ad foot), forced colours, 200% zoom and the theme editor.

#### Acceptance criteria

- [ ] Every token in [Visual design language](#visual-design-language) is defined once, read by the surfaces, and measured in the rendered page (colour values, radii, sizes, gaps).
- [x] Product cards are identical in structure and metrics on collection, search, recommendation, home, cart, 404 and campaign surfaces: 1:1 contained tile, frame with a 3 px Coal top edge, red frame on hover with a fine pointer, Coal focus outline, status line with icon and words, Horizon's Quick Add as a 44 px square-cornered button in the image's corner that shows on hover or focus and opens to its label; prices align across a row in both languages, and the grid's vertical gap follows its section setting.
- [x] Promotion cards share the frame, 12 px padding, 3:2 tile and 20 px gap (12 px on phones) on the index, campaign pages and home.
- [ ] Notices, badges, buttons, fields, variant buttons and steppers render at 2 px in the approved colours; secondary buttons keep the Gamma Red border; fields' boundaries measure at least 3:1; an invalid field shows its message and icon.
- [x] Cards, cart lines, the product notice and the pickup lines say « Sur commande » for a backordered variant in French, and "Backorder" in English.
- [ ] Wording, order, announcements and update behaviour of every notice are unchanged; Quick Add, swatches and localized media work as before.
- [ ] The revamp checks pass on the home page, a collection, search, a product page, the cart page and drawer, a campaign page and the contact page.

#### Verification

Original rendering (T7, T20, T27, T29): rendered on Gamma-Dev in November 2026; superseded in place by the revamp.

`feature/revamp-foundation` (T34), merged by `abea271`: ten routes in both languages at eight widths and 200% zoom with no sideways scrolling, Liquid error or clipped card text; card gaps 20 px at 1440 px and 12 px on phones; Quick Add by pointer, keyboard, dialog, a fresh cart add and reduced motion; the cart drawer, hover frame, forced colours and product notice. Liquid medians no slower than `927b82d` beyond noise on home, collection, product and cart; traces at 4× and 6× show LCP within the baseline's spread and CLS at or under 0.008 (a one-off 0.3 collection shift occurred in baseline and candidate alike). `npm run check:all`: seven known Horizon warnings, 28 tests. Review and Impeccable passes found nothing blocking. Open: the theme editor check.

Review on `4e6c37f`: « Sur commande » rendered on cards, cart lines, the product notice and pickup lines in both languages. Contrast: Add to cart white on Gamma Red 4.25:1 at rest and 3.86:1 on hover, the 13 px sale badge 4.25:1 (both under the Gamma Red exception); the STIHL Brand badge, white on `#f37a1f`, 2.76:1 against black's 7.61:1, so the rule gives white; the card's Frame edge 1.36:1, a decorative rule; field and control boundaries 5.1:1 or more. Defects found, fixed by T45, T50 and T51 (planned, before T37): the collapsed Quick Add's label sliver, the remaining « rupture » wording, and product-list and recommendation presets without plate or status line.

### G26 — Collections, search and the collection list

**Priority:** P3. **Status:** Implemented for the original rendering (T8); revamp built on `feature/revamp-collections-search` (T36) and integrated into `dev` on 2026-12-05 by the merge `e4f11db`. **Dependencies:** G12, G14, G25 (the revamped card). **Rows:** T8, T36.

Most shopping happens on collection and search pages. Their headers, filters and grids carry the new system around the new card, and search shows the same equipment the same way.

#### Requirements

1. The look follows [Visual design language](#visual-design-language) and E's collection area in revision G (`mock/g/after/collection-*.png`), in B's shape. The search dialog and page weren't mocked: a short mock-up for Chris precedes their build.
2. Collection header (`blocks/gamma-collection-header.liquid`): the title as the page's `h1` in the page-title role with `all_products_count` beside it (Inter 17 px Ink, tabular) over the 1 px Frame rule, and the description as a lede of 18 px within 66ch. The filter bar's live count keeps its announcement.
3. Filters and sort: labelled 52 px controls (Inter 17 px bold, Paper, 1 px Control border, 2 px radius) on the desktop bar and in the phone filter drawer; on phones the bar keeps Horizon's text opener and grid-density toggle, as revision G shows; facet panels at 2 px; the result count in Ink. Horizon's dimming of the other filter summaries stays (Q46).
4. Grid: through Horizon's product-grid custom properties, cards fill columns of at least 280 px from 750 px (four at 1440 px), 20 px apart, and two columns 12 px apart on phones from the page margin; the 280 px minimum applies to the medium card size only (Q46). Pagination items are 52 px squares, wrapping onto centred rows on phones. Pagination, the zoomed-out grid, filters (G12), browser history and G14 stay native.
5. The collection list frames its collection cards without the plate's top edge (Q46): 1 px Frame from the palette, 2 px radius, Paper, a Control hover with a fine pointer, square contained images, four columns of at least 280 px from 750 px, and titles in the group role (line height 1.15) at every width. Collection cards whose border is "none", and "Collection list" sections on other pages, keep Horizon's look and their own Columns setting. `sections/main-collection-list.liquid` skips hidden eligibility collections before Horizon's limit (marked edit).
6. Search dialog and page: product results use the card's 1:1 contained tile and type roles, at the dialog's smaller type (Q46: titles 15 px Coal, prices 20 px and 18 px on phones, the placeholder 16 and 12 px), as plates from 750 px and 72 px-thumbnail rows below; rental results take the same plate with G14's rental badge; a result reached by Tab looks like the arrow-key selection, and hover styles apply only with a fine pointer; the rental link stays a secondary button; empty and failed states are compact notices; the search page heading is its `h1`. G14's behaviour, toggle and request rules are unchanged. Search changes stay in the files already marked (`snippets/resource-card.liquid`, `sections/predictive-search.liquid`, `blocks/_search-input.liquid`, `snippets/gamma-rental-search.liquid`, `assets/gamma-rental-search.js`, `sections/search-header.liquid`); no new Horizon file is touched.
7. When nothing matches, the search page shows a curated collection, « Produits populaires » / "Popular products", named in Theme settings as Horizon's empty-state collection, which the dialog's opening list also uses. Primary needs it created with the same handle and Chris's products; until then Horizon falls back to today's list (Q47).
8. Also approved as built (Q46): T34's drawer close-button fix carried on this branch, curly quotes in five Horizon English strings, and the Clear button's `flex-shrink: 0`.
9. The campaign callout keeps the compact notice. Campaign card images take the grid's sizes and load lazily (marked in `snippets/card-gallery.liquid`).
10. Edge cases: missing images, long French titles, active filters, later pages and infinite scroll, the brand, type and power-source templates, an empty collection, filtered to nothing, no search results, the rental service unavailable, and two columns at 320 px.

#### Acceptance criteria

- [x] Collection headers, filters, sort, count, grid gaps and pagination render as specified on the six collection templates in both languages; four columns at 1440 px and two at 390 px.
- [x] The collection list, search dialog and search page use the revamped tiles and roles; rental results and their states keep G14's behaviour.
- [x] Filters, sorting, pagination, infinite scroll, Quick Add, swatches and localized media work as before.
- [ ] The revamp checks pass on two collections with filters applied, the collection list, the search page with and without results and four dialog states.

#### Verification

`feature/design-collections` (T8), merged as `e45a9d8`: the original rendering; its image ring and `adapt` ratio are superseded by G25's card. Fixtures kept on Gamma-Dev: `t8-fixture-swatches`, `t8-fixture-localized-media`, `t8-fixture-sale-backorder`, the `t8-fixture-cards` and `t8-fixture-hidden` collections, and the `shopify--color-pattern` entries `t8-fixture-rouge`, `-noir` and `-jaune`.

`feature/revamp-collections-search` (T36), checked on `f7749fc` and integrated as `e4f11db`, whose tree is the branch's final `b121ba5` (`npm run check:all` passed again there, seven known Horizon warnings, 31 tests). Passed: the rendered sweep in both languages at eight widths, 200% zoom at 1440, 1280, 768 and 390 px, the interaction list and edge cases, the keyboard pass with Escape returning focus, reduced motion, forced colours and increased contrast for this branch's surfaces, contrast (rental badge and pagination 18.9:1, the list's frame 1.36:1 at rest as a decorative edge and 5.1:1 on hover), Liquid medians against `927b82d`, `npm run check:all` (seven known Horizon warnings, 31 tests) and Impeccable's polish, harden and detector with nothing to fix. Recorded: at 195 CSS px the list's French titles break mid-word; Horizon's dialog, result and card-arrow animations ignore reduced motion; Horizon's primary buttons lose their shape in forced colours. Blocked: the 4× and 6× traces, because fresh headless loads of any Gamma-Dev page, this branch's theme and the published `dev` theme alike, intermittently stall about 90 s before first paint in this environment; accepted. The theme editor check passed (Chris). The drawer close-button fix reaches the cart and pickup drawers; the chat drawer has no theme close button, since Inbox draws its own. Details in [revamp-collections-search.done.md](../revamp-collections-search.done.md).

### G27 — Product page

**Priority:** P3. **Status:** Implemented for the original rendering (T9, T25, T26, T28); revamp planned (T38). **Dependencies:** G07, G08, G09, G10, G20, G25. **Rows:** T9, T25, T26, T28, T38.

The product page is where a purchase is decided. It reads as the equipment's data plate: brand, title, price and the key specifications first, then the choices and the purchase, with the full details and Gamma's advice below at reading width.

#### Requirements

1. The look is B's product area in revision G (`mock/g/after/product-*.png`, `product-set-*.png`). The page sits on Concrete (the product-information and recommendation sections' background setting); the buy box, gallery tiles, description, Gamma's advice, the information rows and recommendation cards are Paper.
2. The buy box is a plate (28 px padding, 20 by 16 px on phones) taking the plate's 3 px top edge as its frame, in this order: the brand line (the vendor, Horizon's `text` block with a dynamic source), the title (page-title role, 32–40 px), the price in the figure role at 40 px with its tax line (replacing Q21's 24/20 px), the battery-system row (G09), promotion notices (G20), key specifications (F2), the option picker, the availability notice (G08), quantity and Add to cart, the dynamic checkout button (secondary, also in Quick Add on phones), and pickup in its own Concrete panel.
3. The availability notice keeps its space while a variant loads, then eases to its new height, so the purchase controls move at most once per variant change (Q25, T28).
4. **Key specifications (F2).** A `gamma-key-specs` theme block in the product details group shows the first four rows of the selected variant's `custom.technical_specifications` (the product's when the variant has none), in the merchant's order, reading it through the same parsing as `snippets/gamma-product-information-content.liquid` (shared, not copied). Caption "Caractéristiques principales" / "Key specifications"; labels in the label role, values in the figure role, a second value for the same label as Ink 14 px after the first. "Toutes les caractéristiques" / "All specifications" opens the full table below and moves focus to it; without scripts it's an in-page link. The link script belongs to the block, with unit tests for its non-rendering logic. It follows variant changes and renders nothing when the list is empty.
5. Gallery: the first image full width, then thumbnails five across 8 px apart, each in a Paper tile with a 1 px Frame, images contained, through the gallery's own layout settings. Horizon's carousel is used between 750 and 989 px and on phones, in a Paper tile; the marked edit in `snippets/product-media-gallery-content.liquid` for the tablet carousel stays.
6. **Full-width details (F11).** Under the buy box and gallery: the description card (title 28 px, reading text) and, beside it from 990 px at 7:5 and below it on narrower screens, Gamma's advice as a plate of its own, always open at every width (a presentation without a disclosure), with the remaining information rows (G07) in one Paper card under it. They move into Horizon's dynamic `@theme` blocks after the product-information grid (`snippets/product-information-content.liquid`) as section blocks, so no second section is needed. Rows keep G07's families, order, variant updates and initial states (the first row draws no rule against its card's frame); the specification table is closed by default. "Open by default" stays a block setting, which `accordion-custom` re-applies when the viewport changes.
7. `assets/product-information-accordion.js` finds its owner through the `product-component` of its own section rather than the enclosing one, with a unit test for the owner lookup, and keeps rejecting cards and other products.
8. Recommendations: section headings on the thin rule, Paper cards on Concrete.
9. Quick Add's dialog shows the same buy box styling and loads the availability and promotion notice scripts. It loses the description and information rows in the desktop dialog and the key specifications on phones, where Horizon keeps only the title, price, picker and form (Q49). The sticky add-to-cart bar uses the figure role for its price and the primary button.
10. No Horizon file is newly edited; the buy box, gallery and sticky bar selectors go in `README.md`.
11. Edge cases: no battery system, no promotions, no availability notice, two promotion notices with a backorder notice, no specifications, fewer than four or duplicated labels, long French titles, labels and values, sold-out and special-order variants, a single image, video and 3D media, Quick Add, combined listings, and the sticky bar over the footer.

#### Acceptance criteria

- [ ] The buy box order and spacing hold for every combination of battery row, promotion notices, key specifications and availability notice; the purchase controls move at most once per variant change (Q25, T28).
- [ ] Key specifications follow variant changes on the page and in Quick Add, and the link opens and focuses the full table; without scripts it jumps to the table.
- [ ] The description, Gamma's advice and information rows sit full width below the buy box; rows update on variant change and keep their open state.
- [ ] Price, media, availability, pickup and promotion updates behave as before on the page and in Quick Add.
- [ ] The revamp checks pass on seven products (the fixtures and the review's products), in both languages.

#### Verification

T9, T25, T26 and T28, merged into `dev` (T9 as `286a4d8`, T26 as `ebcef59`, T28 as `0a5ccff`): the original rendering, which the revamp replaces. Fixtures kept on Gamma-Dev: `t9-fixture-two-available` and the complementary-products metafield on `stihl-gta-40-battery-pruning-saw-set`. Accepted limitation: Gamma-Dev can't make combined listings (its plan refuses them), so they can't be checked there.

The revamp (T38) is planned: [revamp-product-page.md](../revamp-product-page.md).

### G28 — Cart

**Priority:** P3. **Status:** Implemented for the original rendering (T10, T29); revamp planned (T39). **Dependencies:** G11, G20, G25. **Rows:** T10, T29, T39.

The cart confirms what the customer is buying and what it earns. In the drawer, the total and Payer stay in view however long the cart is.

#### Requirements

1. The drawer is E's in revision G (`mock/g/after/cart-*.png`), in Coal and square corners with E's first-line spacing: 34rem wide; a 72 px header with the title in the group role at 30 px, the count in a 30 px Coal square with Paper text, and a framed 44 px close button with a 20 px cross.
2. Lines: 20 px vertical padding on 1 px Frame rules; a 96 px image tile (contained, Paper, 1 px Frame); the title Inter 17 px bold; options and unit price Ink 15 px; the price in the figure role at 22 px; the availability line at 15 px, label only ("Sur commande"); a 52 px quantity stepper; remove as a 44 px bin icon button named "Retirer" / "Remove". Line notices stay in fixed order under their line: availability, then gift. Line images keep their ratio on the cart page.
3. One scroller in the drawer: the lines, then the note, the discount field and the ship-together notice in one framed group, then a summary pinned to the foot holding the total (label Inter 18 px bold, value in the figure role at 30 px), the tax line and Payer as the one primary button (56 px, Inter 19 px bold). With a cart-level discount, the subtotal and discount lines sit above the total. The pinned Paper summary replaces the original Concrete summary band.
4. Cart page: the same line and summary treatment, the summary as a plate beside the lines from 990 px and below them on narrower screens. The page wasn't mocked in revision G: a short mock-up precedes its build. The empty cart keeps its compact notice of menu links (Theme settings > Cart: `gamma_empty_cart_menu`, `_en`, `_fr`).
5. The discount button is secondary. Native cart sections, section re-rendering, quantity rules, discount display, the note field and accelerated checkout stay; no new cart state.
6. `snippets/cart-summary.liquid` (`.cart-actions` at `:44-218`, the notice at `:255`), rendered by both drawer and page, takes a marked `part` parameter rendering either the actions and notice or the totals and checkout (everything when absent, so the cart page is unchanged), and `snippets/cart-drawer.liquid` renders the two parts in the scroller and the pinned summary. These two marked edits are justified because CSS can't reorder them without breaking reading order; everything else is scoped CSS and the existing marks in `snippets/cart-products.liquid` and `snippets/cart-summary.liquid`.
7. Edge cases: mixed in-stock and backordered lines, several notices on one line, discounts and compare-at prices, long French product and option names, more than 50 lines, the note open, the empty cart with and without its menu, the drawer at 320 px and docked at 1440 px.

#### Acceptance criteria

- [ ] In the drawer the total and Payer stay visible while the lines, note and discount scroll, at every width and at 200% zoom.
- [ ] Line notices keep their order under their line; remove is a named 44 px button; the stepper is 52 px.
- [ ] Quantity changes, removal, discounts, notes, Quick Add into the cart and the checkout handoff behave as before.
- [ ] The revamp checks pass on the nine-line test cart, a one-line cart and the empty cart, page and drawer.

#### Verification

`feature/design-cart` (T10, `6c40706`) and `feature/design-controls` (T29, `152ed8a`): the original rendering, which the revamp replaces in place.

The revamp (T39) is planned: [revamp-cart.md](../revamp-cart.md).

### G29 — Home page

**Priority:** P3. **Status:** Implemented for the original rendering (T11); revamp planned (T37). **Dependencies:** G13, G15, G19, G25, G36, G37. **Rows:** T11, T37.

Within one screen the home page says that Location Gamma sells, rents and repairs equipment, offers search, and leads to each of the three; then it shows what's current.

#### Requirements

1. The look is B's home with revision G's notes (`mock/g/after/home-*.png`): section headings on the thin rule, one card system and one gap.
2. Default order: the hero, the doors (G36), current promotions, products and the editorial panels; sections stay merchant-ordered. Ad bands (G37) go where Chris places them in the theme editor once their content exists; Primary gets none until its product, copy and photograph exist (Q38).
3. **Hero (B).** A new Gamma section (Q48) replacing the `hero` section on the home template and keeping the heading and search blocks' IDs: the heading (the page's `h1`, display role, within 15ch) and the `gamma-search-entry` block (G13: 56 px, 2 px Coal border, Inter 17 px, its instruction in Ink 13 px) on Paper at the left, the photograph at the right, at least 520 px tall; on phones the text first and the photograph after at 4:3. Its image is the LCP element, not lazy-loaded or faded, with `fetchpriority`. A missing image leaves Concrete under the heading. (Horizon's `media-with-content` stacks media first on phones and lacks the height, ratio and `fetchpriority`.) The 60% hero overlay goes with the old hero.
4. The header is solid on the home page: `enable_transparent_header_home` stays off (`sections/header-group.json`), and the header's `gamma_home_heading` setting (marked in `sections/header.liquid`) stays off on the home page so the hero's heading is the `h1`.
5. Promotions (`sections/gamma-promotion-home.liquid`): the Concrete band with the section heading ("Promotions en cours", its count and "Tout voir"), then G25's framed promotion cards in the product grid's columns, 20 px apart; on phones the carousel shows two cards from the page margin, 12 px apart. A single campaign takes the feature card; the section disappears when none is live. It keeps its campaign-level reads, lifecycle, index ordering, expiry guard (`assets/gamma-hide-at.js`) and enumeration limits.
6. Products: the section heading with count and "Tout voir", then cards.
7. Editorial panels (`blocks/gamma-editorial-panel.liquid` in Horizon's `section`): two framed panels (1 px Frame, 2 px) 20 px apart on Paper, each with 16:9 media, heading, lede and one secondary button (the rental button uses the rental site settings); panel labels only where they inform.
8. Home text stays merchant content translated in Admin (G15).
9. Edge cases: no live campaign, one campaign, campaigns without artwork, long French headings, a missing hero image, the hero moved or removed, a slow or unavailable rental service, and the theme editor's reordering.

#### Acceptance criteria

- [ ] The hero, doors, promotions, products and panels render in the approved order and roles in both languages, with no ad band in the template until its content exists (Q38); the header shows its search icon, not a second field, on the home page.
- [ ] The promotions section shows only live campaigns in the index's order, hides expired ones on loaded pages and disappears when none is live.
- [ ] The hero's image is the page's LCP element and isn't lazy-loaded or faded; LCP on the home page isn't slower than at `927b82d`.
- [ ] The revamp checks pass on the French and English home pages.

#### Verification

`feature/design-home` (T11, `6ec0787`): the original rendering, whose promotions section, editorial panels and section heading block the revamp keeps.

The revamp (T37) is planned: [revamp-home.md](../revamp-home.md), with its hero LCP measured after the font preload (T49).

### G30 — Header, mega menu and footer

**Priority:** P3. **Status:** Implemented for the original rendering (T12); header and mega menu revamp built on `feature/revamp-header` (T35) and integrated into `dev` on 2026-12-03 by the merge `0f9a408`; its fixes from the review of 2026-12-04 are T43, T44 and T47–T49 in the [roadmap](../roadmap.md), and T57; footer revamp planned (T40). **Dependencies:** G03, G04, G05, G13, G15, G16, G17, G25, G33, G34, G35, G38. **Rows:** T12, T35, T43, T44, T47, T48, T49, T57, T40.

The header and footer frame every page. The header holds the six-item equipment menu, search and the cart at every desktop width in both languages without hiding any item; the mega menu makes a long group usable without overwhelming a short one; and the footer closes the page with the store's own facts.

#### Requirements

1. The look is B's header with the two-line menu, C's panel with whole groups in three columns, and the footer, as revision G shows them (version 7, "New since your last review"; `mock/g/h/` `nav-*`, `mega-*`, `foot-*`; `mock/g/after/header-*.png` for the header at rest).
2. **Header row.** Settings: `logo_position: left`, `menu_row: top`, `show_search: true` with `search_position: right`, `actions_display_style: icon`, `bubble_style: custom` with Coal and Paper, `show_language: false`, `enable_transparent_header_home: false`, and the divider and colour settings. The logo on the left (36 px tall from 750 px from the logo settings, 42 px from 1440 px in CSS, 44 px on phones), then the menu, then the search field or icon, account and cart as 44 px icon buttons 2 px apart, in one row. The language control lives in the status row and the phone menu; the phone menu keeps its select through a marked line in `snippets/header-drawer.liquid`, because Horizon's drawer reads the header's `show_language` (Q53). The cart count is a 2 px Coal square with Paper 11 px bold text. A 1 px Frame rule closes the header.
3. **No "Plus".** Behind Theme settings > Header > `gamma_menu_rows` (on), `blocks/_header-menu.liquid` renders the top-level items as a plain list instead of Horizon's `overflow-list`, without the "Plus" item (one marked edit; no setting stops the overflow list moving items). The list keeps `ref="overflowMenu"`, the only ref Horizon's menu script requires; with no shadow root every item takes the default-slot path, `overflowMinimum` never fires, and the drawer is chosen only for touch devices, so a pointer window from 750 px always gets the desktop menu. Horizon's JavaScript isn't edited for this (its one change is requirement 12's hover wait). With the setting off, Horizon's overflow list returns unchanged.
4. **Two balanced lines.** When the menu can't share the row with the logo, a 200 px field and the icons, it breaks onto a second line: a block of inline items with `text-wrap: balance` (three items a line today), centred between logo and field with equal space each side, re-balancing as the width changes. Logo, menu, field and icons share one flex row: the menu's basis is its one-line width and it may shrink; the field grows into what's left and never goes under 200 px. The logo and icon row is at least 76 px; each menu line is 40 px with 10 px above and below, so two lines make the row 100 px; with the 1 px rule the mock measured 77 px with one line and 100 px with two. The build sets the row's minimum and the menu's line box so those heights hold, and acceptance measures the header's border box (as built: 77 and 101 px). Logo, field and icons stay centred on the full height.
5. **Where it wraps.** One line at 1440 px in French and from 1280 px in English; two lines below that and with the cart docked at 1440 px; never three lines with today's six items in either language at any width from 750 px. It keeps two lines from 750 px with Horizon's shift points (Q53); T47 changes the narrow-header step as a whole, with no new breakpoint.
6. **Top links.** Inter 16 px Coal at full colour (Horizon's dimming removed), 6 px inline padding, 6 px between items, so labels are 18 px apart and English stays on one line at 1280 px with the external-link icon on « Location » (T48); a 2 px Coal underline grows under one item at a time: the item whose panel is open, or else the one under the pointer, and the item with keyboard focus (focus left by a mouse press shows none). The current section keeps a 1 px underline in the same place, 2 px while it's hovered, keyboard-focused or open (Q57). Items without a panel get no safety box (Q58) (T57).
7. **Narrow headers.** In a header under 1100 px wide (a container query on the header's own width, so it holds when the docked cart narrows the page to 960 px, and with no lower bound, since from a 750 px window a scrollbar or the docked cart can leave the header a little under 750 px): links 14 px, 5 px inline link padding, 4 px between items (labels 14 px apart) and 12 px each side of the menu instead of 24 px, to keep French on two lines from 750 px; lines are at most 500 px, centred in the menu's column, so English never fits on one line there (T47).
8. **Search field (F6).** The header variant of the home search box (G13), rendered by `snippets/gamma-header-search.liquid`, which duplicates the form markup of `blocks/gamma-search-entry.liquid` and shares its `assets/gamma-search-entry.js` component (Q53), through one marked edit in `sections/header.liquid`, with one header setting to turn it on and one to keep the icon on the home template (render-time, so nothing toggles after load). 44 px, 1 px Control border, 2 px radius, Inter 15 px with « Rechercher » / "Search" in Ink and a 44 px submit inside. As wide as a one-line menu leaves, never under 200 px, and 200 px once the menu wraps; the space beside a two-line menu stays empty (accepted: CSS can't shrink a box to its balanced lines, and no script closes it). It shows only in a header at least 990 px wide with the inline menu (a pointer device); elsewhere, including the touch layout at any width (touch devices get the phone menu, G35), and on the home page, where the hero holds the field, the header shows its search icon (T43). Typing opens the search dialog with the query; without scripts the form submits to the search page.
9. Store links live in their own menu (G34); the main menu holds the six equipment items. Every menu link to the rental site opens a new tab with hidden new-tab text, and « Location », the rental group headings and the note's link carry the external-link icon (Q52, T48).
10. Nothing in the header moves when the body font loads (T49).
11. Content guidance: top-level labels under about 24 characters (the longest, « Pièces et accessoires », is 21) and six items; a seventh item or longer label is checked at 768 and 1024 px in French before it's published.
12. **Mega menu panels.** `snippets/gamma-mega-menu.liquid` renders in place of `snippets/mega-menu-list.liquid` through one marked edit in `blocks/_header-menu.liquid`, keeping Horizon's classes, hover timers, keyboard handling and drawer. Panels open under the header's last line wherever the desktop menu shows (positioned from the header's bottom edge, with `text-align: start` and normal wrapping so they don't inherit the menu's centring or balancing). From 750 to 989 px they keep three columns with the rental note as the foot strip; labels may wrap there. A straight pointer path from a first-line item down to its panel reaches it without opening another item (T44). With no panel open or just left, an item on the second line opens its panel only once the pointer has stayed on it for Horizon's 150 ms hover delay, so a pointer leaving the header downward across it opens nothing; this is the one marked change in `assets/header-menu.js` (T48).
    - A Paper panel on the page grid, 28 px above and 32 px below. Groups share at most three equal columns, at least 270 px wide from 990 px, so French labels fit one line (only « Systèmes multi-outils (KombiSystème, PAS) » wraps); 1 px Frame rules between columns, 28 px column padding, the first flush.
    - A group is never split. Groups in a column are 36 px apart; consecutive childless categories stack as one short group with no gap.
    - Group headings in the group role (22 px, 20 px below 1280 px) on the group-heading rule of [Visual design language](#visual-design-language), spanning the column; links are 36 px rows of Inter 16 px, underlined on hover, with `hyphens: manual`; a bold « Tout voir » with a 16 px arrow; no intro sentences. The phone menu keeps 44 px rows (G35).
    - A panel built around one long group (the rental catalogue as the flat list it is today) spreads its links over columns at least 15rem wide (three at these widths), beside the note (`minmax(0, 1fr) minmax(240px, 0.3fr)`) or above its strip. Once the six rental groups are entered (store data item 1), the rental panel is balanced like the others.
    - A panel taller than the window scrolls inside. The cap is the full window less the header (Horizon caps at `80vh` less the header), as scoped Gamma CSS, and a scrolling panel ends inside the window with the status row counted (T44). The French parts panel needs about 810 px of window height at 1280 px under the two-line header.
13. **Column balancing.** Each group is assigned a column when the panel renders, from what Liquid knows. Weights in tenths: a group counts 10, plus 10 per line of its heading (24 characters a line), plus 10 per line of each link (34 characters a line), rounded up; a childless category counts 6 plus 10 per heading line. The rule in force is greedy (Q53): the first three groups open the columns and each later group goes into the lightest one, in menu order. (The exhaustive split search, shortest longest column then smallest gap then least movement from menu order, cost about 101 ms of Liquid per page against about 4 ms for greedy with the note's settings read once per page.) Each column keeps its groups in menu order. The parts panel keeps its uneven columns, about 170 px apart (473 to 645 px in French at 1280 px); « Pièces et accessoires » isn't regrouped (Q43).
14. **Rental note (F8).** « Louer chez Gamma » is never balanced. It shows in the rental panel (the one whose top-level link matches the rental site address in Theme settings) and in the panel of the top-level item linked to the collection named in Theme settings > Header (none by default; Gamma names Tools & equipment), never in Parts & accessories. Its own last column behind a 1 px Frame rule (`repeat(<columns>, 1fr) minmax(240px, 0.8fr)`, 28 px padding): its title on the headings' rule, then a Concrete box with one sentence (Inter 15 px) and ruled 36 px rows with 18 px icons for the rental catalogue (new-tab icon), the phone and « Heures et adresse ». In a panel narrower than 1180 px (a container query on the panel) it becomes a strip across the foot in the same box, sentence left, three links in a row. Title and sentence are locale content editable in Admin; links come from the rental site settings, `shop.phone` and a page picker for the store information page.
15. **Footer (the spec plate at page scale, Q42).** Horizon's own footer and utilities sections, through the footer's background on the palette's Concrete role and the utilities' on Coal (Horizon's contrast override gives Coal and Paper text), the blocks' settings and Gamma-scoped CSS; no new section, no Horizon file edit and no script. The "Visit us" text block and logo block are removed from `sections/footer-group.json`, not hidden.
    - Concrete, opened by the cards' 3 px Coal top line, Coal text, closed by a Coal utilities strip (copyright and policy links in Paper at 13 px, 14 px above and below) echoing the status row. Padding 56 px above, 40 px below. No logo.
    - Store band first, no heading: the contact text (store name bold, the address, then phone and e-mail as underlined links, Inter 16 px at 1.6), the map block (G17, unchanged; still loads automatically when allowed) in a 1 px Frame border with the 2 px radius, and the hours table (G38).
    - Menus: headings in the group role (22 px) on the group-heading rule, the same box as the hours caption, so their rules line up; links in 36 px rows, Inter 16 px, underlined on hover (3 px offset).
    - Lower band, after a 1 px Frame rule and 32 px: the newsletter, the social links, then the payment marks right-aligned; the newsletter and social headings, group role without a rule, line up. The newsletter field takes the header field's shape (Paper, 1 px Control border, 2 px radius, 48 px tall, 14 px inline padding) with a Gamma Red button joined to its end (Paper text, bold, 20 px inline padding). Social links are plain Coal glyphs in 44 px targets, no boxes or borders (Ink on hover), left edge on the heading's.
    - From 1280 px: a 12-column grid with 40 px gutters; the store band spans six columns (contact and map in its first half, hours in its second), the menus the other six, three across with « Mon compte » under « Juridique »; the lower band full width in 5/12, 3/12 and 4/12. From 990 to 1279 px: the store band full width in three columns (contact, hours, map), the four menus four across under it. From 750 to 989 px: Horizon's tablet grid as T12 set it, the store band in two columns (contact and map, then hours), menus two across. Phones: one column, Horizon's accordions as even 48 px rows.
    - The privacy banner and preferences (G05) sit on the button hierarchy with every choice equally reachable.
16. Horizon files: `sections/header.liquid` (the search render and its two settings), `blocks/_header-menu.liquid` (the plain list and the `gamma-mega-menu` render), `snippets/header-drawer.liquid` (the language select line and the rental links in its three-level layout with the accordion off; T48 also marks the top-level link and passes the rental addresses in `blocks/_header-menu.liquid`), `assets/header-menu.js` (requirement 12's hover wait) and `config/settings_schema.json` (`gamma_menu_rows` and the rental note's collection, in Gamma's group). `README.md` lists them with the selectors used, including, for the footer, `.footer-content`, `.menu__heading`, `.menu__item`, `.email-signup__*`, `.social-icons__*` and `.footer-utilities`.
17. Edge cases: a longer menu or labels needing three lines (balancing still applies); three-level menus; the cart docked and closed; the sticky header stuck and scrolling up with one and two lines; a missing logo; touch laptops (the drawer); a panel taller than the window; 200% zoom; the footer with the map's automatic loading on and off, a holiday notice, the newsletter's error and success states and long French menu labels; the theme editor's header and footer settings.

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

#### Verification

`feature/design-header-footer` (T12, `4db1798`): the original footer bands, drawer rows and narrow-screen header for windows under 300 CSS px; its underline, drawer and footer rules change in place, and the drawer moved to G35.

`feature/revamp-header` (T35), merged by `0f9a408`. The plain list passed the browser check before it was built on (pointer: desktop menu at 768, 1024 and 1440 px; touch: drawer; hover, Enter and Escape as Horizon's, no console error). The 10 px sweep from 750 to 1920 px: French on one line from 1360 px and two lines from 770 to 1350 px, three lines at 750 and 760 px only (fixed by T47); English one line from 1270 px and two below; never "Plus"; lines differ by less than their widest item; the header 77 px with one line and 101 px with two. Columns at 1280 px in French: Tools [Scies et outils de coupe, Par marque | Pelouse et jardin, Outils et équipement de chantier | Nettoyage et entretien, Autres équipements, Par système de batterie] with the note; Parts [Accessoires pour…, Carburants, lubrifiants et produits chimiques | Coupe et perçage, Sécurité et vêtements de travail | Fixation et ancrage, Accessoires pour barbecue]; Rentals [Béton, maçonnerie et toiture, Énergie, air et eau | Terrassement et paysagement, Déménagement et événements | Chantier et accès, Intérieur et finition] with the note. Accepted cost: the Liquid cost against `927b82d` was accepted by Chris (G33). `npm run check:all` passed with the seven known Horizon warnings and 31 tests; the theme editor check passed for T35's own settings and sections. Open: the panels at the other widths and in English, the note's strip, the cart docked, the revamp checks, and T34's card-block part of the theme editor check (G25).

Review on `4e6c37f`: a straight pointer path from « Outils et équipement » or « Pièces et accessoires » crosses a second-line item and closes the panel at 1024 and 1280 px in French; at the top of the page a scrolling panel ends 39–40 px below the window at 1024×900, 1280×900, 1366×768 and 1440×900 because its cap leaves out the status row (both T44); Tab reaches every link of the Tools (50) and Parts (45) panels, with the foot links 1–4 px below the window; from 990 px the touch layout's search field overlapped the account and cart icons (T43); on cold loads the font swap moves the row and re-wraps the menu, CLS 0.035 at 750 px in English (T49). Horizon behaviour found there is under [Completing the revamp](#completing-the-revamp). The footer (T40) is planned: [revamp-footer.md](../revamp-footer.md).

`fix/header-search-overlap` (T43), merged by `403b8be`, rendered on `7e16d3c`. On `/collections/chainsaws` and `/en/collections/chainsaws`: with touch at 1024 and 1440 px no field, the search icon opens the dialog, no overlap or overflow; with a pointer at 990, 1024 and 1440 px the field is 200, 200 and 268 px (French) or 359 px (English), the icon hidden, no overlap or overflow; the home page keeps its icon at 1440 px. Cold loads with the cache off (1024 px touch, 1440 px pointer, both languages): no frame shows the field with touch or the icon with a pointer, and the field paints in place the first time it shows. The first frames are partial while the page streams in, and with touch one French frame shows Horizon's search icon in the right-hand slot until the account button is parsed. `npm run check:all` passed on the merged tree with the seven known Horizon warnings and 31 tests. The help text passed Chris's theme editor check.

`fix/mega-menu-panels` (T44), merged by `2a680b3`, rendered on `1ba59b0`. Straight pointer paths on a 16 ms schedule from each first-line item with a panel to 40 px below the header: 37 of 37 passed in each of four runs, with the panel open at the end and no other item entered (two-line at 768, 990, 1024, 1100 and 1180 px in both languages and 1280 px in French; one-line at 1280 px in English and 1366 and 1440 px in both); on the base every two-line path entered the second-line item and closed the panel. With Tools open at 1024 px in both languages and 1280 px in French, the item beneath opened from its uncovered part, and when the pointer rested on its covered part it took hover and a click landed on its link; with no panel open every second-line item took hover and Rentals opened. Hover and close timing, Enter, Escape and focus return, and clicks on first-line links matched the base at 1024, 1280 and 1440 px in both languages; on the base and the branch alike, a pointer click on the hidden submenu button lands on the link. Scrolling panels at the top of the page, inner height and bottom edge: 627 px ending at 767 of 768 at 1024×768 and 651 px ending at 767 of 768 at 1366×768 (all three panels, both languages); at 1440×900 in both languages Tools scrolls at 783 px ending at 899 of 900, Parts (777 px) and Rentals (741 px) fit without scrolling. After the header alone grew 12 px, panels still ended inside the window. Tab reached all 50 Tools and 45 Parts links at those three sizes in both languages, each with its ring inside the window. `npm run check:all` passed on the merged tree with the seven known Horizon warnings and 31 tests.

`fix/header-menu-two-lines` (T47), merged by `904c35a`, rendered on the branch; `npm run check:all` passed on `c33a061`, the merged tree, with 31 tests and 52 warnings. The 10 px sweep from 750 to 1920 px with the cart closed: French on two lines from 750 to 1350 px and one line from 1360 px; English two lines to 1260 px and one line from 1270 px; never "Plus"; links 14 px from 750 to 1090 px and 16 px above; the header 101 px with two lines and 77 px with one; lines differ by less than the widest item. A 14 px step alone put English on one line at 970 and 980 px, so lines are capped at 500 px (Chris, 2026-12-05: cap, keep centred); both lines sit within 2 px of the column's centre with 16 px each side. Drawers now overlay the page below a 1230 px window instead of squeezing it from 990 px (Chris, 2026-12-05). With visible scrollbars (10 px in Chromium with `scrollbar-width: thin`) the header was 740 px at a 750 px window with the cart closed and at 1230 px docked, and French took three lines there in both cases; the step therefore has no lower bound and 12 px sides, which keep French on two lines down to a 734 px header (English to 707 px). Every sweep here was rerun after that with hidden and with visible scrollbars, closed and docked, in both languages: no header on three lines, and visible scrollbars move each change 10 px wider. The docked sweep in both languages: the cart overlays a full-width header to 1220 px, matching the closed sweep, and squeezes from 1230 px (a 750 px header) with two lines to 1570 px and one line from 1860 px in French and 1770 px in English; never three lines, links at least 14 px, the header 101 px with two lines. The cart drawer opened from the keyboard, took focus, closed with Escape and returned focus to the cart button at 990, 1024, 1229, 1230 and 1440 px in both languages, overlaying below 1230 px and squeezing from it. Pointer paths from Tools and Parts at 750, 768 and 1024 px in both languages passed 12 of 12; Tab reached all 50 Tools and 45 Parts links at 768×1024 and 1024×768 in both languages, each inside the window; Tab reached the six top items with a visible, uncovered ring at 750, 768 and 1024 px in both languages. `npm run check:all` passed with 31 tests and 52 warnings: Horizon v4.5.0 has 50 with Shopify CLI's current release, and the two others (an unused `@param` in `snippets/gamma-money.liquid` and in `snippets/gamma-store-hours-entry.liquid`) are on `dev` too.

`fix/menu-underline-hover` (T57), merged by `2e010f8`, rendered on the branch at 1024 and 1440 px (768 px too for the panels) in both languages, with real pointer and keyboard input and the bar's transition off while measuring. On `dev`, Service kept the bar while the pointer glided to Location, and a press released off Pièces left a second bar. On the branch, after every move of a glide along each line and from each item without a panel to its neighbours, at most one item had the 2 px bar and no item without a panel showed a safety box (546 moves). A straight move down in 4 px steps from each first-line item with a panel into its panel, five times at 768 and 1024 px in both languages, never let another item take the menu; the T44 pointer paths passed when straight and failed diagonally as on `dev`. A press released off a link then a hover on another item left one 2 px bar; Tab put the 2 px bar on each focused item and the ring on each focused submenu button; Enter opened and Escape closed with focus back on the button. On the promotions page the current item was 1 px at rest, 2 px hovered, and 1 px beside another item's 2 px bar while that item was hovered or open. Keyboard through every panel link at 768 and 1024 px and `menu-test.mjs megamenu` matched `dev`; with reduced motion the bar has no transition. Not run: WebKit, which isn't installed here. `npm run check:all` passed on `7bdabc7`, the merged tree, with 31 tests and 52 warnings.

`feature/menu-rental-new-tab` (T48), merged by `b0263cd`, rendered on the branch against `3aa13dc`; `npm run check:all` passed on `b5be5c7`, the merged tree. In both languages, 1 top-level, 42 panel and 35 phone-menu rental links open a new tab with the new-tab text (2 of 43 on `dev`), and every other link matches `dev`. With the icon on « Location » and 6 px between items in the wide step (labels 18 px apart, 14 px in the narrow step), the eight sweeps keep `dev`'s change points: French one line from 1360 px (1370 px with visible scrollbars), English from 1270 px (1280 px); docked, French from 1860 px (1870 px) and English from 1770 px (1780 px); never three lines or "Plus" once settled; French two lines down to a 735 px header. The icon is 11 px on the top item, 3.5 to 4 px after its label, 13.8 px on the panel headings and 11 px in the phone menu, each on its last word's line. The T44 pointer paths, keyboard through every panel link, `menu-test.mjs megamenu` and the T57 bar checks match `dev`. A straight drop from « Promotions » at 768 and 1024 px now crosses the wider « Location »; with the hover wait it opens nothing, as on `dev`, across 50 drops at 768 to 1180 px in both languages, while resting on « Location » opens its panel 150 ms later than before; slower drops open it for a moment at most, where `dev` opens it and leaves it open, and moving from an open panel to « Location » swaps the panels at once, as on `dev`. The mega menu and phone menu snippets each cost about 1.3 ms more per page. `npm run check:all` passed with 31 tests and 53 warnings, the new one being `snippets/header-drawer.liquid`'s Liquid complexity (126).

### G31 — Business-information pages

**Priority:** P3. **Status:** Implemented for the original rendering (T13); revamp planned (T54). **Dependencies:** G15, G16, G17, G25, G38. **Rows:** T13, T54.

About, contact, service, warranty, FAQ, policy and rental-terms pages build trust and answer practical questions. They read like the rest of the revamped storefront.

#### Requirements

1. Revision G didn't mock these pages: a short mock-up of the contact page and one long-text page precedes the build.
2. Page titles in the page-title role; prose in the reading role (17 px at 1.65 within 64ch); body headings by level in the section and group roles, with `h4`–`h6` in bold body text; fine print as before.
3. Contact page: the details and hours (G38) as a plate, departments as framed cards, the map (G17) in a framed tile, and the form with one primary button.
4. Tables follow the specification table: labels in the label role, values in body text, 1 px Frame rules, no shading; T13's phone layout stays.
5. One disclosure style (`snippets/gamma-disclosure-row.liquid`) for FAQ, warranty and policy rows and the product information rows: group-role titles at 20 px on Frame rules, 44 px or taller.
6. The leaf-blower comparison page keeps its authored content in the new roles.
7. Page bodies stay merchant content; styles apply to the rich-text output and existing blocks through `assets/gamma-page-content.css` (loaded on every page and policy) and `assets/gamma-branding.css`, changing the original panel and disclosure rules in place. No Horizon file is edited.
8. Edge cases: long tables on phones, pages without a lede, documents in one language, a holiday-hours notice, maps off, an empty FAQ topic.

#### Acceptance criteria

- [ ] About, contact, service, warranty, policy, rental-terms and FAQ pages share the title, prose, heading, table, disclosure and plate treatments.
- [ ] Hours, map, directions and the contact form behave as before.
- [ ] The revamp checks pass on those pages.

#### Verification

`feature/design-business-pages` (T13, `dea3530`): the original rendering, with 32 approved FAQ entries on Gamma-Dev and Primary.

The revamp (T54) is planned after T40: [revamp-business-pages.md](../revamp-business-pages.md).

### G33 — Store status row

**Priority:** P3. **Status:** Revamp built on `feature/revamp-header` (T35) and integrated into `dev` on 2026-12-03 by the merge `0f9a408`. **Dependencies:** G03, G16, G25; G34 supplies its store-link cells. Gate 2 feature F1. **Rows:** T35; T49 fixes its font-swap shift.

Every page answers "are they open today, how do I call, how do I get there" before anything else, for customers who phone or visit. The row also carries one short announcement that never displaces those facts.

#### Requirements

1. One row above the header on every page, left to right: today's hours with a clock icon, the phone, the store links (G34) from 750 px, a flexible space, the announcement, and the language control. Under 750 px the store links move to the foot of the phone menu (G35) and aren't in the row.
2. Today's hours are today's weekday (shop time zone) from the entry G16 selects, shown as authored: "Ouvert aujourd'hui 7 h à 17 h" / "Open today 7 AM to 5 PM", or « Fermé aujourd'hui » / "Closed today" when the value is exactly « Fermé » / "Closed", trimmed and case-insensitive (Q35). Liquid renders the day; a cached page keeps it until Shopify renders it again, with no overnight correction (decision of 2026-12-01), so the row and the hours tables always show the same entry. Without a usable entry the cell is G16's contact fallback, « Voir nos heures » / "See our hours", linking to the store information page set on the section (G30's page picker; Q53).
3. The phone is `shop.phone` (Settings > Store details) as entered, "Appelez-nous (514) 481-5631" / "Call us (514) 481-5631", as a `tel:` link.
4. The language control is Shopify's localization form with one button naming the other language ("English" / "Français").
5. **Announcement.** Section settings: text (one line, translatable), a highlight checkbox, a link and a link label (translatable). One announcement, no rotation. Precedence (Q38): while the entry G16 selects has its holiday notice on, that notice's text as plain text, highlighted and linked to the store information page with « Voir les heures » / "See the hours", even over the merchant's announcement; otherwise the merchant's announcement when its text is set; otherwise nothing. An announcement that fits is plain text, or a link when it has one.
6. **One line.** When the content doesn't fit, the row compacts one step at a time, only as far as needed: (1) "Aujourd'hui 7 h à 17 h" / "Today 7 AM to 5 PM"; (2) the number without "Appelez-nous"; (3) "EN" / "FR"; (4) Itinéraire to its icon; (5) the clock with "7 h à 17 h" / "7 AM to 5 PM", or "Fermé" / "Closed"; (6) the phone to its icon. Only then is the announcement cut with an ellipsis; it stays on the right and never replaces the hours. Hidden words stay in the accessibility tree and icon cells carry their full text as a tooltip. A cut announcement may shrink to a few letters at 320 px (accepted, Q53).
7. **Cut announcement.** It becomes a disclosure button (`aria-expanded`) that opens across the whole bar, edge to edge, its text on the page margin. Its link becomes a separate 44 px icon button at the right, named by the link label: an arrow for this store's pages, or the new-tab icon with hidden "(nouvel onglet)" / "(new tab)" for another site, since an announcement may be anything (a launch coupon code, say). Only tap, click, Enter or Space open it; hover doesn't (Q36). Escape (focus returns to the button), a second activation, a click or tap elsewhere or tabbing out closes it. Nothing re-measures the row while it's open.
8. **Look.** Coal, 40 px tall (44 px on phones), Inter 14 px Paper text (13 px on phones). Cells fit their content with 14 px each side (12 px on phones) and a 1 px Paper 24% rule between them; the first and last cells sit on the page margin; icon cells and the language control are at least 44 px wide; icons 16 px. Hours regular weight; store links and language 600. The announcement is Paper 82%; a highlighted one is the single Signal Yellow cell with bold Coal text and no rule. The open announcement covers the row in Coal, or Signal Yellow when highlighted. Focus is a 2 px Paper outline inset 4 px (Coal on Signal Yellow).
9. A `gamma-status-row` section in `sections/header-group.json` replaces Horizon's announcement section and its welcome placeholder; Horizon's section stays in the theme unused. No Horizon file is edited.
10. Compaction depends on the rendered width of merchant and translated text, so `assets/gamma-status-row.js` (a custom element) owns it and the disclosure. Container queries set the default step per width range from widths measured in both languages, so a typical load changes nothing; the script corrects the step only when the content differs, watching only the row's width and re-fitting after fonts load and on `shopify:section:load`. A correction happens before first paint or moves nothing measurable. The step choice (given a fits test) is exported and unit-tested.
11. Without scripts the row shows the full forms, CSS hides "Appelez-nous" and the long hours label below fixed container widths, and the announcement is cut with an ellipsis.
12. Holds for: closed today, a holiday override, no hours entry, no phone, no store menu, a long French announcement, a highlighted announcement with an external link, 320 px and 200% zoom (every step taken and the announcement cut), forced colours, screen readers on compacted cells, the theme editor changing the text, and the phone menu opened while the announcement is open.

#### Acceptance criteria

- [ ] From 320 to 1920 px, in both languages, with no, a short, a long and a highlighted announcement with an internal and an external link, the row is one line of the stated height with its ends on the page margin, and the steps apply in order and only as needed (the step at each width recorded).
- [ ] The hours show today's value of the entry G16 selects, verbatim, the same entry as the hours tables, and the closed form on a closed day.
- [ ] Layout shift attributed to the row is 0 at the eight test widths in both languages, on a cold load and after fonts load.
- [ ] The cut announcement opens and closes by tap, click, Enter and Space; Escape returns focus to it; tabbing out or clicking elsewhere closes it; `aria-expanded` follows; its link button is named by the label and marks a new tab.
- [ ] The accessibility tree gives every compacted cell its full text (a screen-reader pass when one is available); icon cells are at least 44 px.
- [ ] The step-choice unit tests pass, and the revamp checks pass on the home page, a product page and the contact page.

#### Verification

T35, merged by `0f9a408`; reviewed on `4e6c37f` (2026-12-04) with Gamma-Dev's store phone entered. At 320, 360, 390, 430, 750, 768, 1024, 1280, 1440 and 1920 px in both languages the row is one line, 44 px below 750 px and 40 px from it, with no overflow, and the script kept the container-query step every time. Steps in French: 5 at 320–390 px, 2 at 430, 5 at 750 and 768, none from 1024; in English: 6 at 320, 5 at 360, 3 at 390, 2 at 430, 4 at 750 and 768, none from 1024. A long highlighted test announcement is cut at 390 and 1024 px after step 6 and opens and closes by click, second click, Enter, Space, Escape (focus stays on it) and a click elsewhere, with its link button at the row's end; it fits whole at 1440 px. Open: cold loads attribute small shifts to the row when Inter replaces the fallback font (0.035 with the header at 750 px in English), fixed by T49; the remaining criteria and the revamp checks. Accepted cost: with the header it adds 6–11 ms of Liquid per page over the `927b82d` baseline on two of three measured pages, over the 3 ms budget (the hours lookup runs for the row and the footer table, and the store links load their pages to recognise the contact template); Chris accepted it on 2026-12-03, to be measured again on Primary's data before launch.

### G34 — Store-links menu

**Priority:** P3. **Status:** Revamp built on `feature/revamp-header` (T35) and integrated into `dev` on 2026-12-03 by the merge `0f9a408`. **Dependencies:** G03; G33 and G35 render it. **Rows:** T35.

The store's own pages stay out of the equipment menu but one click away: in the status row on wider screens and at the foot of the phone menu.

#### Requirements

1. A second Admin menu, "Le magasin" / "The store", holds the store links (Itinéraire, À propos, Nous joindre; values under [Store data and content](#store-data-and-content-for-the-revamp)). Theme settings > Store links names it, with G03's language counterpart settings, so menu edits in Admin need no code change. No handles or URLs are hardcoded; the menu, its translations and destinations are Admin content. On Gamma-Dev the menu is `le-magasin` (S9 item 2), titled "The store" because English is that store's primary language, with « Le magasin » and the link titles as French translations (approved as built, Q53). Itinéraire uses Google's directions URL (Q53).
2. `snippets/gamma-store-links.liquid` renders the top-level links in two forms: status-row cells (G33) from 750 px, and below 750 px the phone menu's Concrete group (G35), which starts with "Appelez-nous" and the number because the open menu covers the status row. Without a phone the call row is omitted.
3. Icons follow the link, not its handle: a link to another site is the map pin with the new-tab icon and hidden "(nouvel onglet)", and opens in a new tab (directions is the menu's only external link; another would need its own icon rule); a page using the `contact` template is the envelope; any other link is the information icon.
4. The row shows up to three store links, and the content keeps the menu at three. No menu chosen renders nothing; a fourth link, nested links (ignored) and long French labels hold.
5. In the row, cells look as in G33. In the phone menu: a Concrete group 24 px below the menu, 2 by 16 px padding, 48 px rows of Inter 15 px bold Coal with 18 px icons (14 px for the new-tab mark), Coal 16% rules between rows, no heading.

#### Acceptance criteria

- [ ] Editing, adding or removing a store link in Admin changes both placements in both languages without a code change.
- [ ] The main menu holds only the six equipment items, with no store links.
- [ ] Icons and the new-tab note follow each link's type.

#### Verification

T35, merged by `0f9a408`: both placements render in both languages with the icons by link type, from Gamma-Dev's `le-magasin` menu. The criteria aren't checked yet.

### G35 — Phone menu

**Priority:** P3. **Status:** Revamp built on `feature/revamp-header` (T35) and integrated into `dev` on 2026-12-03 by the merge `0f9a408`. **Dependencies:** G03, G25, G34. **Rows:** T35.

Phones and touch tablets get the same menu in the new design language. The counter stays reachable while the menu covers the status row.

#### Requirements

1. Horizon's drawer, with the six-item menu and its submenus (G03's language resolution), stays on any touch device at every width, tablets included.
2. Below 750 px its foot holds the store group (G34) with the call row first; from 750 px the group is hidden and touch tablets keep the store links in their status row (Q53).
3. A framed language control, the native localization select, closes the menu. The header's own language selector is off and the drawer keeps its select through one marked line in `snippets/header-drawer.liquid` (Q53).
4. Look: Paper, with no thick top rule. The close button is a framed 44 px square with a 20 px Coal cross; top-level items are Oswald 22 px on 54 px rows over 1 px Frame rules, with a 44 px caret target holding a 16 px chevron. A submenu has a bar with framed 44 px back and close buttons and its title in the group role at 20 px; its group headings sit on a 1 px Coal rule, and child links are full-width 44 px rows of Inter 15 px on Frame rules, with none after the last. The language select is 44 px with a 1 px Control border, 2 px radius and its own chevron.
5. Built from scoped CSS on `header-drawer` and the header menu block's drawer settings; the store group comes from one marked render of G34's snippet in `snippets/header-drawer.liquid`, since the drawer has no slot for extra content. Horizon's drawer script, focus handling and `setHeaderMenuStyle()` are unchanged.
6. Holds for long French labels at 320 px, three-level menus, 200% zoom, a touch laptop at 1440 px, the drawer opened from a stuck header, and Escape.

#### Acceptance criteria

- [ ] Every target in the drawer measures at least 44 px, top-level rows 54 px.
- [ ] The store group shows below 750 px only, call row first; the language control switches language.
- [ ] Opening, submenus, back, close, Escape and focus containment behave as before; the revamp checks pass at 320, 390, 768 and 1024 px with touch.

#### Verification

T35, merged by `0f9a408`; reviewed on `4e6c37f` (2026-12-04) at 320, 390, 768, 1024 and 1440 px with touch: the drawer opens, submenus open and go back, focus stays inside, Escape and the close button close it, every target is at least 44 px with top rows 54 px, and the store group shows below 750 px only. Upstream behaviour, not changed: after Escape or close, focus goes to the page rather than the menu button (`assets/header-drawer.js:111-142`). Open: a physical touch laptop and the revamp checks.

### G36 — Home doors

**Priority:** P3. **Status:** Planned (T52). **Dependencies:** G15, G25. Gate 2 feature F5. **Rows:** T52 ([home-doors.md](../home-doors.md)).

The home page shows at its front door the three things Gamma does, buy, rent and repair, as photographs a customer can follow.

#### Requirements

1. Under the hero, one to three doors, by default Acheter, Louer and Faire réparer. Each is one link holding its 3:2 image, title, one line and an arrow, named by its title; merchants set every image, title, line and link in the theme editor.
2. A door to another site (the rental catalogue) opens in a new tab and says so in hidden text. The Louer door's default destination is the rental site address for the current language from Theme settings.
3. A door without an image shows the empty state: a Concrete 3:2 tile with the Gamma monogram at 8% Coal and no words. On Primary at the soft launch, doors without shots 2 and 4 show it, and Louer uses an existing rental photo (Q38).
4. Prefer Horizon's `section` and its blocks: if a `group` can be one link containing its image and text with the frame from settings, use it; otherwise add a `gamma-door` theme block inside Horizon's `section`, which keeps the three-column layout and gap in section settings.
5. Look: three columns 20 px apart within the page margins, 40 px below the hero; each a Paper card with a 1 px Frame and 2 px radius, the image filling its tile from its Admin focal point, the body 16 by 18 px with the title in the group role at 26 px, the line in Ink 15 px and a 22 px arrow at the right. With a fine pointer, hover darkens the frame to Control, underlines the title (2 px) and moves the arrow 4 px over 160 ms; focus is a 2 px Coal outline 2 px out. On phones the doors stack 12 px apart as rows with a 120 px image (at least 96 px tall), a 12 by 14 px body and a 22 px title.
6. Images use `image_tag` with widths and `sizes` for a third of the page and 120 px on phones, lazy-loaded below the hero.
7. Holds for missing images, long French lines, one or two doors, an external link, 200% zoom and the theme editor.

#### Acceptance criteria

- [ ] Images, titles, lines and links change from the theme editor with no code change; empty images show the monogram state.
- [ ] Each door is a single link with a name that includes its title (and the new-tab note where it applies).
- [ ] The revamp checks pass on the home page with zero, one and three images.

#### Verification

Not built yet (T52).

### G37 — Ad band

**Priority:** P3. **Status:** Planned (T53). **Dependencies:** G25; G19 for Brand badges. **Rows:** T53 ([ad-band.md](../ad-band.md)).

Chris can place any number of distinct ads on any page, each set on its art like a printed plate, within the design language. Each band is independent of every other.

#### Requirements

1. A `gamma-ad-band` section usable on every template and in every section group except the header group, any number of times. Each instance takes its styles from its own settings through custom properties on its element, never from another instance or a page-specific selector. Chris places bands in the theme editor; Primary gets none until an ad's product, copy and photograph exist (Q38, Q51).
2. Its only blocks, in any order: an ad heading (`gamma-ad-heading`), Horizon's `text` block and Horizon's `button` block (label, link, primary or secondary style).
3. The ad heading block: the heading, its role (display, or the page, section or group heading roles), the display size step (S, M or L), the semantic level (`h2` by default), a Brand reference (the `brand` metaobject) with a toggle for its badge, and a category line with its toggle. When the badge or category shows, the heading's accessible name includes them.
4. **Art:** a desktop image and a phone image (falling back to the desktop image), each cropped around a focal point set on the ad (horizontal and vertical position, 0–100%, for desktop and for phones), defaulting to the image's Admin focal point; or colour only, with no art.
5. **Stage:** height or ratio for desktop (small `clamp(320px, 26vw, 420px)`, medium `clamp(420px, 34vw, 520px)` as mocked, large `clamp(520px, 42vw, 640px)` (Q51), 16:9 or 21:9) and for phones (4:5, 1:1 or 3:4; default 4:5); the background colour behind the art (default Concrete); the content inset for desktop (16–80 px, default 40) and phones (12–40 px, default 20).
6. **Copy:** position on a 3 × 3 grid for desktop and for phones (default bottom left); text alignment (follow the position, start, centre or end); text width (16–40 rem, default 34); text colour.
7. **Backing:** a colour with opacity for desktop and another for phones, each off when empty, using Shopify's `color` setting with `alpha: true` (as Horizon's overlay colour does), so there's no separate opacity setting; padding for each (default 28 px desktop, 20 px phones).
8. **Frame:** the plate frame with its 3 px Coal top line, on by default.
9. **Foot strip:** on or off; two facts (label and text, translatable) and a third cell with a label (default "Conseils" / "Advice") and the store's phone from `shop.phone`; empty facts aren't rendered.
10. **Spacing:** padding above and below (Horizon's spacing settings).
11. Look: within the page margins, the stage filled with the art and the copy set on it as if printed: the kicker (Brand badge and category, Inter 15 px semibold), the heading (display role by default, model codes at the chosen step), text 17 px within 36ch, and a button with an 18 px arrow. The foot strip is Coal with cells like the status row: labels Paper 74% at 13 px, values Paper 15 px semibold, 14 by 40 px cells with Paper 24% rules; below 990 px the cells stack as rows with the value at the end. The mock's address parameter `?gm_ad=<position>,<light|dark>,<s|m|l>,<phone position>,<backing>,<phone backing>` shows the settings (backing such as `coal@80`).
12. A new section, because Horizon's `hero` and `media-with-content` have one alignment for every width, no phone position, an overlay over the whole stage rather than a backing behind the copy, and no frame or foot strip, and Horizon's `section` has no phone image or position. It reuses Horizon's `text` and `button` blocks and renders `snippets/gamma-ad-plate.liquid`; a block can render the same snippet if an ad is later wanted inside another section's grid. No script.
13. The art is a `<picture>` with the phone source below 750 px, `image_tag` widths and `sizes` for the page width, `object-position` from the focal point, and eager loading only when the section is among the first two on the page.
14. Text contrast is measured on the actual art at each width; where it's below 4.5:1 without backing, backing is required and recorded as a content rule.
15. Holds for busy or light art without backing, colour only, no blocks, a heading only, two instances on one page with different settings, the band in the footer group, long French copy at 320 px, 200% zoom and the theme editor.

#### Acceptance criteria

- [ ] Two instances on one page, and one in a section group, render independently with different settings in both languages.
- [ ] Every setting above changes the rendering as specified at desktop and phone widths; positions and backings apply separately per device.
- [ ] With backing on, text against the backing measures at least 4.5:1; the heading's accessible name includes the brand and category when shown.
- [ ] The revamp checks pass with the art present, colour only, and the foot strip on and off.

#### Verification

Not built yet (T53).

### G38 — Hours table

**Priority:** P3. **Status:** Planned (T40). **Dependencies:** G16, G25. **Rows:** T40 ([revamp-footer.md](../revamp-footer.md)).

The week's hours on the contact page and in the footer take the status row's design language, so the schedule reads as one fact wherever it appears. Only the presentation changes.

#### Requirements

1. G16's selection, seven values, holiday notice and highlighted days stay as they are, and selection (`snippets/gamma-store-hours-entry.liquid`) is untouched; `blocks/gamma-store-hours.liquid`'s styles and the shared tokens change, and one style serves the contact page and the footer.
2. The caption is a heading in the group role (Oswald 1.375rem, 22 px, at 1.15) on a 1 px Coal rule, with 10 px between the text and the rule and 6 px below it: the same box as the footer's menu headings, so their rules line up. No letter-spaced capitals label.
3. Rows are Inter 16 px at 1.3 with 9 px above and below, on 1 px Frame rules; days are left-aligned and hours right-aligned in tabular figures, both in Coal.
4. The holiday notice sits in the notice shell above the rows; highlighted days are bold, not marked by colour alone.
5. The table sits on Paper on the contact page and on the footer's Concrete (Q42), with the same Frame rules on both.
6. The footer follows the revision G page (version 7) and `mock/g/h/foot-after-*.png`, approved under Q42; the compact layout keeps all seven values readable, and the contact page follows the same style without a separate mock-up.
7. Holds for long French closure text, a holiday override, the contact fallback, 320 px and 200% zoom.

#### Acceptance criteria

- [ ] Both placements render the same entry as the status row in both languages, in the one style above, with every pair measured; in the footer from 1280 px the caption's rule lines up with the menu headings' rules.
- [ ] The revamp checks pass on the contact page and the footer.

#### Verification

Not built yet (T40).

### Store data and content for the revamp

These are the store data changes and additions the design needs. On Gamma-Dev they run in S9 with the branch that needs them, after the store identity check. On Primary they run in S10 with the release that carries the revamp, because menus are shared by every theme and changing them earlier would change the published header. Before each change, read the current value and record it.

1. **Main menu** (`main-menu` in English, `main-menu-fr` through `menu_fr` in French; T35). Six top-level items in this order; groups are second-level links whose children are the third level. Existing links keep their current destinations and language counterparts (G03).

   | French | English | Groups and children |
   | --- | --- | --- |
   | Promotions | Promotions | none |
   | Outils et équipement | Tools & equipment | Scies et outils de coupe · Pelouse et jardin · Nettoyage et entretien · Outils et équipement de chantier (today's four groups, unchanged); **Autres équipements** / **Other equipment**: Génératrices, Rallonges et câbles, Barbecues (today's three loose links); **Par marque** / **By brand**: STIHL, ECHO, Shindaiwa, EGO, Hilti (item 3); **Par système de batterie** / **By battery system**: one link per active `battery_system` entry with a collection, labelled with the entry's name (item 4) |
   | Pièces et accessoires | Parts & accessories | today's five groups, then « Accessoires pour barbecue » / "Barbecue accessories" as a loose link at the end (Q41) |
   | Location | Rentals | six groups replacing today's alphabetical list, every category keeping its rental-site link and English label: **Béton, maçonnerie et toiture** / **Concrete, masonry and roofing**: Béton, Maçonnerie, Toiture; **Terrassement et paysagement** / **Earthmoving and landscaping**: Excavation, Compaction, Paysagement, Remorques, Treuils; **Chantier et accès** / **Jobsite and access**: Chantier, Échafaudages, Échelles, Équipement d'élévation, Conteneurs; **Énergie, air et eau** / **Power, air and water**: Génératrices, Compresseurs et outils pneumatiques, Chauffage, Ventilation, Éclairage, Pompes à eau; **Intérieur et finition** / **Interior and finishing**: Planchers, Peinture, Plomberie, Charpenterie et niveaux, Fixation, Mécanique et métal, Nettoyage; **Déménagement et événements** / **Moving and events**: Déménagement, Équipement événementiel. Group headings link to the rental catalogue's home for that language |
   | Équipement d'occasion | Used equipment | none |
   | Service | Service | none |

   "À propos" and "Nous joindre" leave the main menu. Correct the menu translations seen on Gamma-Dev: « Emplacement » for « Location », an untranslated "Parts and accessories", and « Nous contacter » for « Nous joindre ».
2. **Store-links menu** (T35): a new menu titled "Le magasin", handle `le-magasin`, translated to "The store" with Translate & Adapt: Itinéraire / Directions (the directions URL that G17's map block generates for the store's address, read from the rendered contact page), À propos / About us (the about page), Nous joindre / Contact (the contact page). Theme settings > Store links names it.
3. **Brand collections** (T35): for STIHL, ECHO, Shindaiwa, EGO and Hilti, an automated collection where the vendor equals the brand, titled with the brand name in both languages and using the `brand-collection` template; reuse an existing collection for a brand where one exists.
4. **Battery-system collections** (T35): confirm each active `battery_system` entry's `collection` reference and that collection's French and English titles; create a missing collection the same way as the brand collections, by its product condition.
5. **Status row** (T35): the store phone in Settings > Store details, "(514) 481-5631". On Gamma-Dev, test announcements in both languages: a short one, "Livraison et cueillette en magasin" / "Delivery and in-store pickup" with no link; a long highlighted one, "Fermé les 25 et 26 décembre et le 1er janvier : bonnes Fêtes de la part de toute l'équipe" / "Closed December 25 and 26 and January 1: happy holidays from the whole team", linked to the contact page with the label "Voir les heures des Fêtes" / "See holiday hours"; and an external link to the rental site labelled "Catalogue de location" / "Rental catalogue". On Primary the announcement stays empty unless there's real news (Q38), so the row shows the holiday notice when G16's entry has one and nothing otherwise. Closed days in `store_hours` entries are written exactly « Fermé » / "Closed", and English open days as "7 AM to 5 PM", on both stores (Q35).
6. **Doors** (T52): Acheter / Buy, "Équipement et outils, en magasin et en ligne." / "Equipment and tools, in store and online.", linking to the Tools & equipment collection; Louer / Rent, "Le catalogue de location : appelez ou passez au comptoir." / "The rental catalogue: call or come to the counter.", linking to the rental site for each language; Faire réparer / Get it repaired, "Notre atelier, avec des pièces d'origine." / "Our service shop, with original parts.", linking to the Service page. Images: shots 2, 3 and 4 of the shot list; until they exist, Louer uses an existing rental photo and the other two show the empty state. Placeholder images with words are Gamma-Dev test content only.
7. **Ad band** (T53): on Gamma-Dev, one test instance on the home page from the mock (STIHL badge, "Souffleuse à neige" / "Snow blower", the model code "SFA 120" in display L, one sentence, "Voir la SFA 120" / "See the SFA 120" linking to a search for it, the foot strip on with "Achat: Au comptoir et en ligne" / "Buy: At the counter and online" and "Entretien: Notre atelier, pièces d'origine" / "Service: Our shop, original parts"), its art a marked stand-in from Gamma-Dev's files. On Primary no ad band is placed until its product, copy and photograph exist (Q38).
8. **Specification line** (T34): the product metafield definition `custom.card_spec_line` (name « Ligne de caractéristique (fiche) » / "Card spec line", single-line text, translatable, storefront access read) on both stores, and its values, written as the one fact that tells a product apart in a grid (« Batterie 36 V · 2,0 Ah » / "36 V battery · 2.0 Ah", « Essence · 50,2 cm³ » / "Gas · 50.2 cc"), for the products Chris names first.
9. **Translations** (with the branch that renders them): the home editorial panels' French text; "Optional accessories" / « Accessoires optionnels » and "You may also like" / « Vous aimerez aussi »; panel labels that only decorate their heading, cleared; specification labels in product data, with "Réalisations" for kW corrected to « Puissance » and the PS row to « Puissance (ch) »; Gamma's advice and included items translated where they are English on French pages.
10. **Footer** (T40): colours, spacing and the removal of the "Visit us" text block and the logo block are theme settings in `sections/footer-group.json`, so they change in the branch, not in Admin. The footer's text is theme content translated in Admin: the social heading "Follow us" / « Suivez-nous »; the newsletter heading's French; and the store's name in the contact text, "Gamma Equipment Rental" in English and « Location Gamma » in French (the French pages show the English name until then). The copyright line shows the store's name from Shopify: Gamma-Dev shows "Gamma-Dev"; S10 reads what Primary shows and, if it isn't « Location Gamma », asks Chris before changing the store name in Settings, since it is used beyond the theme.
11. **Map previews on Primary** (T40): upload the three previews now on Gamma-Dev (`carte-statique-grande.webp`, `carte-statique-moyenne.webp`, `carte-statique-petite.webp`, made from the same address) to Primary's Files under the same names, or regenerate them with the script against Primary. Per-range previews follow only if T42's test is adopted.
12. **Checkout branding** (Primary Admin, the release; Q39): the logo; Gamma Red (`#ee2622`) for primary buttons; Coal (`#111111`) text on Paper with Concrete (`#f5f5f6`) for secondary surfaces; Inter for body text and Oswald for headings from Shopify's library; the smallest corner radius the editor offers.

## Completion and verification

### Feature completion

A feature is complete when its functional requirements, applicable appearance/placement requirements and acceptance criteria are satisfied, its required content/setup is ready, affected native regressions have been checked, and blocking decisions are resolved. Code presence, a successful static check or a mock alone is insufficient for platform-dependent acceptance. Verification reduces risk; it does not guarantee a bug-free implementation.

Installation and the local checks are in `AGENTS.md`, "Checks". Beyond them, use focused automated checks for meaningful complex contracts such as money units, lifecycle, membership, status precedence, cancellation and response identity; this plan does not prescribe a large testing framework or additional infrastructure.

Actual Shopify data and access, editor persistence, native section updates, localized routing, form and payment behaviour and third-party integration boundaries need rendering in Shopify, with test resources; real customer messages and orders are not verification fixtures.

### Progress tracking

Maintain the feature-index status and the acceptance checkboxes in each specification; row status is in the [roadmap](../roadmap.md). Use **Planned**, **In progress**, **Implemented**, **Blocked** or **Complete**; **Established** identifies the initial G01 foundation. **Implemented** means the local implementation exists but required external/rendered acceptance remains open. Record a blocked criterion and its prerequisite rather than treating unrelated work as blocked.

Keep feature IDs stable. Verification notes follow [From row to branch](#from-row-to-branch). Detailed investigation evidence and large reports belong outside the theme repository; the specs need only enough information to maintain the requirements and current acceptance state.

Record material changes to required behavior, data contracts or architecture in the [decisions log](../decisions.md#material-requirement-and-architecture-decisions). Update the affected specification and dependency/index entries together. Routine implementation choices that do not change requirements do not need a decision record.

## Optional extensions

The following require separate scope and acceptance decisions: directional product-to-kit links beyond G09's core battery/recommendation feature; catalog import/normalization tooling; PoR status or resale-quantity synchronization; additional analytics; campaign spreadsheet import; an immersive photographic campaign hero as an optional hero style, only once Gamma has its own campaign photography; a large benefit figure per offer, deferred because it needs a new optional offer field and so changes the data contract; a rental rate table and the presentation of a future Shopify rental catalogue; the G22 WordPress catalogue picker; and broader reward/volume programs. Automatic gift insertion and app-managed gift fulfilment are out of scope (G20, G21, G22).

These extensions must not become hidden prerequisites for required storefront behavior. Their absence does not justify omitting required rental discovery, product information, location content, promotional browsing or a truthful supported discount workflow. Any future extension must respect the same native authority, localization, accessibility, privacy and operational requirements.
