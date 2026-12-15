---
name: Location Gamma
description: A bilingual equipment storefront that reads like a well-set specification sheet.
colors:
  gamma-red: "#ee2622"
  gamma-red-hover: "#f03d3a"
  signal-yellow: "#f6c700"
  coal: "#111111"
  paper: "#ffffff"
  concrete: "#f5f5f6"
  ink: "#55575c"
  frame: "#dcdde0"
  control: "#6b6e74"
  coal-dark: "#e9eaeb"
  paper-dark: "#1b1d20"
  concrete-dark: "#121315"
  ink-dark: "#a2a5ab"
  frame-dark: "#363940"
  control-dark: "#8b8f96"
  band-dark: "#08090a"
  photo-tile-dark: "#d8d9db"
typography:
  display:
    fontFamily: "Oswald, sans-serif"
    fontSize: "clamp(2.75rem, 5vw, 4.5rem)"
    fontWeight: 500
    lineHeight: 1
  campaign-title:
    fontFamily: "Oswald, sans-serif"
    fontSize: "clamp(3rem, 5.6vw, 3.5rem)"
    fontWeight: 500
    lineHeight: 1
  page-title:
    fontFamily: "Oswald, sans-serif"
    fontSize: "clamp(2.25rem, 3.8vw, 2.75rem)"
    fontWeight: 500
    lineHeight: 1.05
  product-title:
    fontFamily: "Oswald, sans-serif"
    fontSize: "clamp(2rem, 3vw, 2.5rem)"
    fontWeight: 500
    lineHeight: 1.05
  section-title:
    fontFamily: "Oswald, sans-serif"
    fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)"
    fontWeight: 500
    lineHeight: 1.05
  group:
    fontFamily: "Oswald, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 500
    lineHeight: 1.15
  door-title:
    fontFamily: "Oswald, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 500
    lineHeight: 1.15
  price:
    fontFamily: "Oswald, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 500
    lineHeight: 1
  card-price:
    fontFamily: "Oswald, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.15
  lede:
    fontFamily: "Inter, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  reading:
    fontFamily: "Inter, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.4
  fine-print:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.35
  button:
    fontFamily: "Inter, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.5
rounded:
  none: "0"
  frame: "2px"
spacing:
  card-padding-phone: "8px"
  card-padding: "12px"
  grid-gap-phone: "12px"
  grid-gap: "20px"
  page-margin-phone: "16px"
  page-margin: "40px"
  inner-phone: "1rem"
  inner: "1.5rem"
  group-phone: "1.75rem"
  group: "2.25rem"
  section-phone: "2.5rem"
  section: "3.5rem"
components:
  button-primary:
    backgroundColor: "{colors.gamma-red}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.frame}"
    padding: "16px 24px"
  button-primary-hover:
    backgroundColor: "{colors.gamma-red-hover}"
    textColor: "{colors.paper}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.coal}"
    typography: "{typography.button}"
    rounded: "{rounded.frame}"
    padding: "16px 24px"
  field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.coal}"
    typography: "{typography.body}"
    rounded: "{rounded.frame}"
  variant-button-selected:
    backgroundColor: "{colors.coal}"
    textColor: "{colors.paper}"
    rounded: "{rounded.frame}"
    height: "52px"
  product-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.coal}"
    rounded: "{rounded.frame}"
    padding: "12px"
  quick-add:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.coal}"
    typography: "{typography.button}"
    rounded: "{rounded.frame}"
    height: "44px"
  quick-add-hover:
    backgroundColor: "{colors.concrete}"
  badge-sale:
    backgroundColor: "{colors.gamma-red}"
    textColor: "{colors.paper}"
    rounded: "{rounded.frame}"
    padding: "4px 10px"
  notice:
    backgroundColor: "{colors.concrete}"
    textColor: "{colors.coal}"
    rounded: "{rounded.frame}"
    padding: "0.8rem"
  status-row:
    backgroundColor: "{colors.coal}"
    textColor: "{colors.paper}"
    height: "40px"
---

# Design System: Location Gamma

## Overview

**Creative North Star: "The Spec Sheet"**

A page reads like a well-set equipment specification sheet: a label, a title, the facts, then the equipment. The shapes come from the logo's rectangular frame, so corners are nearly square, structure comes from thin frames and rules, and a thick dark line runs along the top of anything a customer can buy or take up. Oswald sets titles and figures; Inter sets everything that is read.

The system is plain, dense enough to compare products, and calm. Red marks the one action that matters, yellow marks rare news, and the rest is black, white and greys. Real equipment carries the pages, and products are always shown whole. The same layout, type and components appear in a light and a dark appearance; only the colours change.

This file describes the theme as it is built, for design tools and anyone adding a screen. "Visual design language" in `.agents/plans/specs/design-language.md` and the brand rules in `AGENTS.md` win wherever this file disagrees with them. The values come from `assets/gamma-branding.css`, `snippets/gamma-tokens.liquid`, `snippets/gamma-dark-tokens.liquid` and the theme settings; change them there, then refresh this file.

**Key Characteristics:**

- Near-square 2px corners, thin frames, and no shadows on cards.
- A 3px dark top line on every plate, from product cards to the buy box and the cart summary.
- Oswald 500 for titles and prices, Inter for reading, sentence case throughout.
- One red primary button per view.
- French first: every layout holds the longer French text.

## Colors

Black, white and neutral greys, with one working red and one rare yellow. Each neutral has a light value and a dark one, named with `-dark` above; the dark appearance follows the device until the visitor chooses Light or Dark.

### Primary

- **Gamma Red** (`gamma-red`): the primary button, the sale badge, notice icons, the secondary button's border, the text caret, and the frame of a hovered product card, promotion card or door. It keeps its value in dark. `gamma-red-hover` is the primary button's hover fill, which Horizon computes from it.

### Secondary

- **Signal Yellow** (`signal-yellow`): a highlighted status announcement, such as a holiday closure, and selected text. Its text is always the light appearance's Coal, bold in the announcement.

### Neutral

- **Coal** (`coal`, `coal-dark`): text, plate top lines, focus rings, rules under list headings, and the selected variant's fill. In dark it becomes the light text colour, so lines and rings follow it.
- **Paper** (`paper`, `paper-dark`): the page ground, cards, fields, and panels set on Concrete.
- **Concrete** (`concrete`, `concrete-dark`): the ground of the product page, cart page, footer and the home page's promotions band, notices, the pickup panel, empty image tiles and the hover fill of controls.
- **Ink** (`ink`, `ink-dark`): secondary text such as counts, captions, unit prices, placeholders and fine print.
- **Frame** (`frame`, `frame-dark`): 1px frames of cards and panels, and rules under section headings. Decorative only.
- **Control** (`control`, `control-dark`): the 1px boundary of fields, steppers, unselected variant buttons, filters and framed icon buttons.
- **Band** (`coal`, `band-dark`): Coal used as a surface, with light text on it: the status row, the footer's closing strip and the ad's foot strip.
- **Photo tile** (`paper`, `photo-tile-dark`): the ground behind product photos and campaign art. In dark the image is multiplied into it, so a white photo background takes the tile's colour.

### Named Rules

**The One Red Button Rule.** A view has at most one primary button. The footer's newsletter button is the only one that can share a screen with another.

**The Frame Is Not a Boundary Rule.** Frame never marks the edge of something to click or type in; Control does, because it has the contrast for it.

**The Role, Not the Hex Rule.** Use a colour by its role token, so it changes with the appearance. Shared components on a coloured surface carry the `gamma-tokens` class.

## Typography

**Display Font:** Oswald 500 (with a sans-serif fallback)
**Body Font:** Inter 400 and 700 (with a sans-serif fallback)

**Character:** Oswald is narrow and upright, like lettering on an equipment plate, and gives titles and prices their weight. Inter stays neutral and legible around it. No other weights are loaded.

### Hierarchy

- **Display** (`display`): the home hero's title, 40px on phones. An ad's model code uses the same face in three larger steps at line height 0.88.
- **Campaign title** (`campaign-title`): the title of a campaign page, 36px on phones.
- **Page title** (`page-title`): collection, search, collection list and business page titles. The cart, the blog, its articles and the 404 page keep Horizon's own title sizes.
- **Product title** (`product-title`): the product's name in the buy box.
- **Section title** (`section-title`): the heading of a section within a page.
- **Group** (`group`): footer and menu headings, promotion card titles and the phone menu's top level.
- **Door title** (`door-title`): the titles of the home page's doors, 22px on phones.
- **Price** (`price`, `card-price`): the product page's price, and the price on a card, 22px on phones. The cart total is 30px.
- **Lede** (`lede`): an introduction under a page title, at most 66ch wide.
- **Reading** (`reading`): longer text such as product descriptions and business pages, at most 64ch wide.
- **Body** (`body`): everything else. Product card titles are 17px at line height 1.4 (16px on phones).
- **Small** (`small`): a product card's status line, a door's line and a promotion card's summary. The first two are 14px on phones. Line height is 1.5 for doors and promotions.
- **Fine print** (`fine-print`): terms and conditions, in Ink, visible under their heading.
- **Label** (`label`): specification labels, small captions and badges.
- **Button** (`button`): every button. The cart's checkout button is 19px.

### Named Rules

**The Role Sets the Size Rule.** A type role changes how a heading looks, never its level in the page's outline.

**The Useful Label Rule.** A label appears only when it adds a fact the heading doesn't give: a count, a date, a category or a model code. No decorative line above every heading.

**The Steady Figures Rule.** Prices, the counts beside headings, specification values and hours use tabular figures so they line up.

## Layout

Content sits in a column up to 90rem wide, with a page margin of 40px, or 16px on phones. The header, section headings and grids all start on that margin. Responsive changes happen at Horizon's 750px and 990px steps. Two wider steps rearrange content: 1200px puts the label of a large card group in a side rail, and 1280px sets the footer on twelve columns.

From 750px, collection and search grids fill the width with columns of at least 280px and product grids on campaign pages with at least 250px, while the home page's product list and the recommendations keep four columns. Phones show two product cards per row, or one below 300px. Promotion cards keep fixed columns: two, then three from 990px and four from 1200px. Cards sit 20px apart (12px on phones). Vertical rhythm uses three steps: `section` between page bands, `group` between groups in a band, and `inner` inside a panel. Cards in a row share their inner rows, so a long title never pushes one price out of line.

Primary buttons span the width on phones, and the home page's doors become rows with a 120px image. Text in both languages wraps rather than shrinking or cutting off.

## Elevation & Depth

Flat. Depth comes from Paper on Concrete, 1px frames and the plate's top line. Only dialogs, popovers and menus that open over the page cast a shadow. Drawers have a 1px Coal line at their edge instead, and the cart drawer's pinned summary a 1px Frame line, with the cart's lines fading out above it. Dialogs, and drawers that overlay the page, also dim it.

### Shadow Vocabulary

- **Panel** (`box-shadow: 0 10px 28px rgb(17 17 17 / 14%)`, or `0 10px 28px rgb(0 0 0 / 42%)` in dark): dialogs, popovers and menus that open over the page, such as Quick Add, search, the mega menu, the sort menu and the store hours under the status row.

### Named Rules

**The Flat Card Rule.** A card never casts a shadow or lifts. Its hover state is its frame changing colour.

## Shapes

One corner radius, 2px (`frame`), on framed surfaces and controls: cards, panels, notices, buttons, fields and badges. Images inside a frame, drawers and dialogs have square corners (`none`).

The plate is the signature shape: a Paper rectangle with a 1px Frame border, a 3px Coal top edge and the 2px radius. It marks something the customer can buy or take up: a product, a promotion, an ad, the buy box. The home page's doors share it, as do the panels that hold a page's main facts: the product description, Gamma's advice, the contact details and hours, and the cart summary. Product results in the search dialog take it from 750px. Editorial panels and collection cards have the thin frame without the top edge. The footer is a plate at page scale, opened by the same 3px line and closed by a dark strip.

Section headings sit on a 1px Frame rule. Headings that head a list, such as footer and mega menu groups, sit on a 1px Coal rule.

## Components

### Buttons

Square-set and plain, with only their colours changing on hover.

- **Shape:** 2px radius, 16px by 24px padding, at least 44px tall, apart from Horizon's plain text buttons. Controls in the buying flow are 52px, and the cart's checkout button is 56px.
- **Primary:** white on Gamma Red, with the lighter hover fill that Horizon computes.
- **Secondary:** Paper with Coal text and a 1px Gamma Red border, for the action beside the primary one. Its hover fill is also computed by Horizon.
- **Focus:** a 2px Coal outline, 3px outside the button. On the status row the outline is light and sits 4px inside.
- **Icon buttons:** 44px squares. Close and back buttons have a 1px Control border, a Coal border and Concrete fill on hover, and 20px icons.

### Chips

- **Filters and sort:** Paper, a 1px Control border and bold 17px text, 52px tall. Open or hovered, the border turns Coal and the fill Concrete. On phones, one button framed the same way, with a filter icon and the count of active filters, opens these controls in a drawer. The two grid-size icons beside it stay small and have 44px tap areas.
- **Variant buttons:** Paper with a 1px Control border. The selected one is filled with Coal and its text is Paper.

### Cards / Containers

- **Product card:** a plate with 12px padding (8px on phones). A square tile shows the photo whole, then the title, the price, a status line with an icon and words, and an optional specification line in Ink.
- **Card hover and focus:** with a fine pointer the whole frame, top edge included, turns Gamma Red over 150ms and the photo grows slightly inside its tile. Keyboard focus draws a 2px Coal outline 2px outside the card.
- **Buy box:** the product page's plate, with 28px padding (20px by 16px on phones).
- **Quick Add:** a 44px Paper button with a 1.5px Coal border in the photo's corner. It shows with the card's hover or focus, always shows on phones, and opens to its label.
- **Promotion card:** the same plate with the artwork whole in a 3:2 tile, the Brand badge over it, the title, up to three lines of summary and a footer over a rule.
- **No photo:** a product's tile is Concrete with its title in Ink. A promotion or door shows the store's monogram faintly on Concrete.

### Inputs / Fields

- **Style:** Paper with a 1px Control border and the 2px radius, at least 44px tall, with Ink placeholders. The home page's search field is 56px with a 2px Coal border.
- **Hover and focus:** the border turns Coal on hover. Focus adds a 1px Coal line inside and the 2px outline outside; the header's search field shows only the inner line.
- **Error:** a message and an icon name the problem; colour alone never does.
- **Field with a button:** the button sits inside the field, and the focus ring goes around both.

### Navigation

- **Status row:** a single Coal line at the top of every page, 40px tall (44px on phones), with the store's hours and phone number and its links in cells divided by thin rules. On phones its store links move to the phone menu. A highlighted announcement is its one yellow cell.
- **Header:** one row with the logo, menu, search field and icons. A 2px Coal line grows under the menu item that is hovered, open or focused, and the current section keeps a 1px line.
- **Mega menu:** groups in columns under headings on Coal rules, with 36px link rows.
- **Phone menu:** a drawer with 54px top-level rows in the group role and 44px rows below them.
- **Footer:** Concrete with Coal text, in bands for the store, the menus and the newsletter.

### Badges

- **Style:** one family, 13px bold with 4px by 10px padding (1px by 6px on phones) and the 2px radius.
- **Sale badge:** white on Gamma Red.
- **Brand badge:** the manufacturer's own colour, set on its Brand entry, under the contrast rule in Do's and Don'ts.

### Notices

- **Style:** a Concrete panel with a Gamma Red icon, a bold lead-in and the message. It has no coloured edge.
- **Variants:** a compact size beside purchase controls and a plain line for cart items. The pickup panel adds a 1px Frame border so it reads as a separate fact.

### Motion

Feedback is quick and small: 125ms for controls, 150ms for frames and 160ms for arrows, which move 4px. With reduced motion, movement stops and colour fades stay. Nothing animates on entry or advances by itself.

## Do's and Don'ts

### Do:

- **Do** keep primary Gamma Red (`gamma-red`) as it is. It is an accepted exception to contrast targets, except in fine print under 10 CSS pixels. Record any shortfall accurately.
- **Do** colour a Brand badge with the manufacturer's colour from its Brand entry, with white text unless black's contrast is at least three times white's: black on light colours, and never white below 2.6:1. This second exception covers badge text of 10 CSS pixels and larger, and nothing else on manufacturer colours. Record each Brand's measured ratio.
- **Do** use the native theme colour settings for primary buttons, with Horizon's computed hover colours.
- **Do** show products and campaign artwork whole, never cropped. Photographs in the hero, doors, editorial panels and ads fill their frame around the image's focal point.
- **Do** give every state an icon or words as well as a colour.
- **Do** check each layout with its French text, at phone width and in both appearances.

### Don't:

- **Don't** swap in a darker red only to gain contrast. The palette's accessible red is reserved for button hover and pressed states, and today's buttons use Horizon's computed hover instead.
- **Don't** use Signal Yellow for stock, notices or badges.
- **Don't** put the 3px top line on editorial panels, collection cards or new panels that are none of the plates listed under Shapes.
- **Don't** set text in uppercase, or use pill shapes, gradients, glass or blur.
- **Don't** recolour or filter a manufacturer's logo.
- **Don't** hide prices, availability or fine print behind hover or collapsed text.
- **Don't** hardcode a colour, size or radius that has a token.
