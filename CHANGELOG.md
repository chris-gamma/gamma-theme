# Changelog

Location Gamma's storefront theme is based on Shopify Horizon 4.5.0.

## Unreleased

## 0.1.0 - 2026-11-30

### Added

- English/French storefront and editor translations, localized navigation and configurable three-level footer links.
- Gamma logos, Inter/Oswald typography, centred desktop navigation and responsive product titles.
- Gamma Red primary buttons and sale badges using native theme colour settings.
- Configurable product-information accordions with variant/product fallback, Gamma Red dividers and responsive specification tables.
- Failed product selection restores the confirmed variant and cancels Add to Cart actions queued against the failed choice.
- Battery-system identification below the product price with localized icons, system types and collection links, plus native complementary accessory recommendations.
- Language-specific product media: images with filenames ending -en/_en or -fr/_fr show only in the matching language across galleries, zoom, cards, swatches, search, sticky and cart images, falling back to all media when none match.
- Full native controls for product videos, contained video presentation in the gallery and privacy-enhanced YouTube and Vimeo embeds.
- Backorder and special-order notices before purchase controls, per-line cart availability text, product-card availability badges and native per-location pickup.
- Open order notes in the cart, Shopify cart-line status messages, a cart notice on supplier-dependent shipping for backordered and special-order items, hidden Shop Pay options in the cart and mobile Quick Add.
- Bilingual CAD money formatting on product, quantity/volume, quick-order, cart, filter and gift card prices; other currencies keep native formatting.
- Native Shopify privacy controls styled with the theme's typography, corners, wrapping and keyboard focus.
- Brand, product-type, power-source, brand/type and brand/power-source collection templates. Their filters omit the choice the collection already fixes, through new Filters block settings; a link that applies one keeps it visible and removable.
- Home search field under the hero slogan that opens the header search dialog with the same query and suggestions, and stays a plain search form without JavaScript. Width, corners, border, background, text colour and size are editable in the theme editor.
- Rental equipment in search, set up in Theme settings > Search with separate French and English rental site addresses (off by default). The search dialog shows up to four matching rental items above the store's results, with a link to all rental results and a switch to turn them off for the browser tab. A link to the rental site's search appears when nothing matches or the catalogue can't be reached, and the search results page links to it without JavaScript.
- Home page sections: current promotions in the promotions index's order (equal cards with a swipe rail on phones, a feature card for a lone campaign, hidden when none is live), a counted heading with a “View all” link for the featured products, and editorial panels with an image, a lede and one button, which can link to the rental site in the storefront's language. The hero heading is the page's main heading; a header setting turns off the hidden store-name heading.
- A four-part footer: logo, newsletter sign-up, social links and payment methods; address, telephone and email; and the shop, company, legal and account menus. The powered-by notice is off.
- A contact page with the store's contact details, the page content and the contact form. Department cards written in the content as a display-card-table of display-card boxes form a responsive grid; their styles load only where used.
- A Policy block showing a selected warranty or return-and-exchange entry, as a section or a collapsible row; consecutive collapsible blocks form one list. A warranty page template (warranty-info) and a comparison page template (leaf-blower-chart).
- Store hours in the footer (compact) and on the contact page (full), set in Theme settings > Store hours: an override, otherwise the dated exception in effect, otherwise the regular hours. Exceptions show a holiday notice above a seven-day table. Without reliable hours, customers are asked to contact the store.
- A Map block in the footer and beside the contact page's business details: a static map image with a linked © OpenStreetMap credit and Google Maps and Apple Maps directions from the block's address, all working without JavaScript. Clicking the image loads the block's uMap map in place, with zoom and full-screen controls, a loading indicator, a close button and a failure message with Try again. Without an image, a “Show interactive map” button loads it. Turning maps on or off applies to every map and is remembered on the device; with no choice, maps load as they scroll into view when Shopify's customer privacy settings allow preferences. The uMap map ID, address, images, aspect ratios and widths (up to 480 px) are block settings. The static image is drawn at the map's largest size and centred, so a narrower box crops it like the interactive map; `scripts/generate-map-previews.mjs` generates matching previews.
- Promotion pages from Shopify campaign content in French and English: campaign pages with offers, how each is redeemed (dealer-supplied gifts are never added to the cart), qualifying products as native cards with Quick Add (at most 60 per page) and rental equipment cards; notices when a promotion is scheduled, paused, ended or unavailable, with manufacturer claim instructions kept until their deadline; a promotions index sorted by priority and end date with sponsor badges, paged 24 at a time and fully listed without JavaScript; and a callout on collection pages. Sponsor badges show the sponsor's name and colour from its Brand entry, or the theme's brand colour for Location Gamma, with a plain outline when no colour is set. Time-limited content disappears from open pages when it ends.
- Promotion notices on product pages and in the cart. A product page shows up to two current offers for the selected variant (block setting, one to three) after the battery-system row, with title, how it is received, last day and a link to its conditions. In the cart, a dealer-supplied gift is named once the whole cart earns it, with its quantity and any per-order limit; until then the notice states what is still needed, says “to be confirmed” when staff confirm conditions and marks a backordered gift. Nothing is added to the cart, and notices show without JavaScript. A cart reads at most 8 promotions of up to 12 qualifying groups each, and a cart of more than 50 lines shows no notices.
- Pickup status for backordered and special-order variants: the product page says the item isn't ready for pickup yet and that timing depends on supplier availability, with no ready time or in-store stock claim.
- A logo offset setting (% of the logo's width) to centre the logo optically where the header centres it.
- An empty-cart menu, chosen per language in Theme settings > Cart, with links named by their purpose.
- Warranty and FAQ pages list their rows from Shopify entries. Warranty rows are grouped by brand, naming only the brands whose rows show; FAQ items are grouped by topic (rentals, in-store purchases, online orders), then by position and question.
- A leaf-blower bylaw chart for Montréal and nearby municipalities, from Shopify entries: fine print with the as-of date, links to each group, one table per group from 990 px and a disclosure per municipality below it, with times and fines written for each language.
- Checks on GitHub for every push and pull request, and workflows that track admin changes on the live branch in an issue and release `main` to it once they're reviewed. See README.md.

### Changed

- French contact and newsletter forms say “Courriel” instead of “E-mail”, and the password page sign-up button reads “Subscribe”. Long email addresses wrap instead of widening narrow layouts.
- French backorders read “En rupture de stock” (“En rupture” on product-card badges); “Épuisé” is for sold-out items.
- Promotion pages restyled: 56 px campaign title (36 px on phones), smaller offer and group headings, a larger opening summary, terms as small fine print, and one notice style for redemption and gift explanations with a Gamma Red gift icon. A gift is named once with a linked picture; a limited gift offer reads correctly for a single qualifying order; a rental group with no equipment is left out.
- Promotion pages show qualifying products on the collection grid (two per row on phones), with each group's count, heading and links beside larger groups on wide screens. Rental equipment uses the rental-search card linking to the rental catalogue. In-store and code offers say the prices shown are current.
- Sponsor badges sit over campaign artwork with a light outline. The campaign page opens with a panel showing its artwork whole; the promotions index shows each campaign's artwork in an even tile, its last day, a count per group and the first campaign as a larger card.
- Promotion pages open with a link back to all promotions and, from two offers, an overview linking to each offer. Each offer has an icon label, a list of its conditions and an icon notice on how it is redeemed; in-store offers lead to the contact page. Scheduled, paused, ended and unavailable promotions show a neutral notice with a button to current promotions, and an open manufacturer claim leads with its deadline. The collection callout is one compact notice with a line per promotion.
- Every product on a promotion page uses the standard product card with the same blocks as collection pages, swatches included. When only some variants qualify, the card shows the first qualifying variant (image, price, availability, link), Quick Add adds it, and its name appears under the card with links to the other qualifying variants. The card, gallery, title, price, Quick Add and swatches accept that variant only on promotion pages.
- French promotion dates write the first of a month as “1er”, and a single-day period is stated as that day.
- Text in a cart line's details inherits its size from the line instead of one forced size, so a notice's link can be smaller than its text.
- Availability, cart and promotion notices share one notice style, and Brand, sale and availability badges one badge style, loaded on every page.
- Brand carry-overs: a Signal Yellow announcement bar, a transparent home header over the hero, the product page price at 24 px (20 px on phones) with its tax, unit-price and instalment lines in body text, a subtle zoom on card hover, Gamma Red field borders and a 120 px password page logo.
- Brand badges have white text unless black's contrast with the badge colour is at least three times white's.
- Product cards keep their image's shape in a hairline frame that turns Gamma Red on hover and keyboard focus, with a red image arrow; cards use the same settings everywhere. Collection pages open with a counted header, collection list titles are larger, the search page heading is the page's main heading and campaign card images load lazily at the grid's sizes.
- Product page: a 26 px title on phones, product information rows in 20 px Oswald with hairline dividers, specification rows with hairlines and no shading, the description as 16 px reading text, recommendation headings over a hairline and a gallery carousel on tablets. The dynamic checkout button uses the secondary button colours, in Quick Add on phones too.
- Cart: line images whole in a framed tile, only the availability label on cart lines, the summary on a panel and a secondary discount code button.
- Secondary buttons have a Gamma Red border; fields and buttons share a 14 px rounding; the newsletter and discount code buttons sit inside their fields; control colour changes fade.
- Reading text holds about 65 characters per line.
- The availability notice keeps its space while the next variant loads, then eases to its new height, so the purchase controls move once. Taps on the purchase controls are ignored while they move; keyboard activation always goes through.
- The product notice block keeps its height while a variant change loads.
- Header and footer: the current menu section is underlined, menu parents are bold and drawer rows are 48 px; the logo and cart stay on screen on zoomed phones. The footer is set in ruled bands with visit details first, beside the menus from 1280 px, with the map sized to its column and 44 px menu headings.
- Business pages: page and policy text in 16 px reading text with headings by level and small print as fine print; tables like the product specification table, stacked on phones; policy, warranty and FAQ rows in the product information accordion's style; contact details, cards and actions set in the design language.
- French storefront text follows the Quebec French glossary and spacing (OQLF terms, no-break spaces before colons, `%`, `$` and units). Cart and promotion messages are shorter in both languages, and English is Canadian.
- French checkout text uses the same glossary on the checkout's main screens, as `shopify.*` overrides in `locales/fr.json` only where Shopify's default French differs.

- Updated the Horizon foundation from 4.3.0 to 4.4.0, keeping Gamma's customizations and English/French locales. Primary buttons use the Accent font's weight.
- Updated the Horizon foundation from 4.4.0 to 4.5.0, keeping Gamma's customizations and English/French locales. Quick Add renders its own product section when a product template lacks the price, variant picker or buy buttons, and new French strings use the Quebec terms.

### Fixed

- Add to cart, Quick Add and discount changes keep the cart in the shopper's language.
- The contact form's phone field accepts ordinary formats such as (514) 481-5631 and +1 514 481 5631 (fix for Horizon 4.4.0 in `blocks/contact-form.liquid`; remove once Horizon stops limiting it to digits and hyphens).
- Back and Forward after changing collection or search filters or sorting update the results, filters and counts (workaround for Horizon 4.4.0; see `assets/gamma-facets-history.js`).
- A query typed while predictive search is loading recently viewed products is no longer erased (fix for Horizon 4.4.0 in `assets/predictive-search.js`; remove once Horizon stops clearing it).
- Enter in the search dialog opens the highlighted suggestion or result, even with a single result (fix for Horizon 4.4.0 in `assets/predictive-search.js`).
- Links from link fields on promotion pages stay in the page's language when they lead to this store.
- Availability and promotion notices in Quick Add follow a variant change when the dialog opens outside the product page.
- The phone and email links in the footer and the contact panel have a 24 px target.
