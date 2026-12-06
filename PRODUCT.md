# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Location Gamma's storefront serves three kinds of customer, in French first and in English:

- **Homeowners** buying a trimmer, a chainsaw or a battery and charger, or looking up a tiller or pressure washer to rent for a weekend. They know the job, not the model, and compare a few options by price, power source and what's in the box.
- **Landscapers, contractors and work crews**, including property managers and construction and municipal crews, who know exactly what they need. They rent and buy, come for a model, a part or a battery that fits a system they already own, check that it's in stock, and want to reach it fast, often from a phone.
- **Older and less technical customers** who phone or visit the store when a website confuses them. For them the site succeeds when it answers "do they have it, how much, when are they open, how do I get there" without a hunt.

Municipal and institutional buyers mostly arrive from a search, on pages planned for them, and the site's job there is to get them to contact the store directly rather than to check out.

Most visitors are in or near Montréal and many will pick up in store. Some arrive from a manufacturer's dealer locator or a promotion.

## Product Purpose

The storefront sells outdoor power equipment and jobsite tools online and in store, sends rental customers to Gamma's rental catalogue, and tells everyone what they need to know before they come in: availability, pickup, promotions, hours and directions. Success is a customer who finds the right equipment, trusts the price and availability shown, and either buys online for pickup or delivery, or phones or walks into the store knowing what to ask for.

## Positioning

Location Gamma is a family-owned rental and equipment dealer founded in 1983 in Notre-Dame-de-Grâce, Montréal, on rue Saint-Jacques. It rents thousands of pieces of equipment, sells a curated range of outdoor power equipment (mainly STIHL, ECHO, Shindaiwa and EGO, with some Hilti) and jobsite tools, and keeps both in shape in its own service department with original parts. A national chain or a manufacturer's site can't truthfully claim that combination: one local counter that rents, sells and repairs the same equipment.

## Operating Context

- Shopify is authoritative for products, variants, prices, discounts, availability, pickup, cart and checkout. The theme shows what Shopify computes and never invents a price or an offer.
- The rental catalogue lives outside Shopify on Gamma's rental site. The storefront searches it and links to it, read-only: no online booking or reservation is offered anywhere.
- Promotions are manufacturer and dealer campaigns with dates, eligible equipment and fine print, managed as structured content and shown on campaign pages, product pages and in the cart.
- Store information (address, regular and holiday hours, map and directions, contact) is managed in Shopify Admin and appears in the footer and on business pages.
- The announcement bar carries store status information, such as today's hours or a holiday closure, and can also show a short text announcement, such as a promotion. It never carries a welcome message.
- Customers often phone the store; the phone number and hours must be easy to find from any page.
- Merchants edit content, menus and settings in the theme editor and Admin; no routine change needs a code edit.

## Capabilities and Constraints

- Bilingual: French at `/` in natural Quebec French, English at `/en`. Long French labels are the usual breaking case.
- Built on Shopify's Horizon theme, buildless, and kept close enough to upstream that Horizon updates stay routine. Customizations are Gamma-prefixed and listed in the README.
- Product pages carry specifications, documents, battery-system compatibility, availability by location, pickup and promotion notices. Collections filter by brand, type, power source and battery system.
- Checkout and customer accounts are hosted by Shopify. The store isn't on Shopify Plus, so they take only the checkout editor's basic branding: logo, colours, fonts from Shopify's library and corner shape.
- Must load measurably faster than the theme does today on older phones and laptops, and be accessible to WCAG 2.2 AA with the brand exceptions recorded in `AGENTS.md`.
- One path serves homeowners and professionals: the same pages carry the facts each needs. The final menu structure is undecided.

## Brand Commitments

- Gamma Red `#EE2622` is fixed. Other brand colours from the *Gamma Brand Display Guidelines v1.0* are available and may be adjusted.
- Typefaces are Oswald and Inter, final.
- Logos: primary, white, white frameless, black and the monogram forms from the brand package.
- The design language is the "Spec sheet": a page reads like a well-set equipment specification sheet, with a label, a title, the facts, then the equipment. Its approved rules and decisions are in `.agents/plans/specs/design-language.md` ("Visual design language"), which wins where this file or `DESIGN.md` disagree.
- Brand rules in `AGENTS.md`: Gamma Red's contrast exception above fine print, the Brand badge colour rule, primary buttons through native colour settings.
- Voice: plain, direct and helpful, like the people at the counter. Quebec French that reads as written here, not translated.

## Evidence on Hand

- The real product catalogue with manufacturer photography (mostly 3:2 product shots on white) and the rental catalogue's own photos.
- The store's history and About text in Shopify (founded 1983, family-owned, in-house service).
- The brand guide and logo package in `/home/chris/shopify/data/Brand packages/Gamma/`.
- Not yet available: Gamma's own photography of the store, staff, equipment in use and the service department. It is planned; until then, layouts use clearly marked placeholders and nothing AI-generated.
- None of these exist and none may be invented: customer reviews or testimonials, ratings, awards, sales figures, delivery promises beyond what Shopify's settings give, or rental rates.

## Product Principles

1. **Shopify's numbers, Gamma's counter.** Prices, stock, pickup and discounts come from Shopify exactly; the theme's job is to make them easy to read and impossible to misread.
2. **Answer before you sell.** Availability, pickup, hours, the phone number and the fine print are visible where people need them, never hidden behind hover, carousels or collapsed text.
3. **Rent here, buy here, fix here.** Sales, rentals and service are one business; every page makes the next step to the other two obvious without offering a booking the site can't take.
4. **Real equipment, real place.** Identity comes from actual products, the actual store and precise facts, not decoration or category clichés.
5. **French first, never second-class.** Every layout is designed with the French text in it.

## Accessibility & Inclusion

WCAG 2.2 AA, with the approved exceptions in `AGENTS.md` (Gamma Red above fine print, Brand badges). Design for older and less technical customers: readable body text, labelled icons, underlined links in running text, nothing essential on hover, no auto-advancing content, familiar positions for navigation, search and cart, and generous targets. Respect reduced motion, forced colours and increased contrast.
