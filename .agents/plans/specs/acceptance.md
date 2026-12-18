# Phase 8 — Integrated acceptance

The final storefront verification and the journeys it walks end to end.

## G24 — Complete storefront verification

**Priority:** Required final gate. **Status:** Planned. **Dependencies:** All required G01–G23 and G25–G32 outcomes and their applicable merchant decisions. **Rows:** T16 (`feature/storefront-acceptance`), from 2027-01-25 after the revamp's cut line (scope per Q17).

Customers must be able to complete whole journeys with consistent information across features. A correct price beside stale variant advice, a localized gallery that changes language after filtering, or a promotion that disappears from its detail page but stays in the cart can all escape isolated feature checks, so acceptance covers these interactions and the native Horizon capabilities they affect.

### Requirements

1. Reconcile the exact candidate tree, enabled settings and content, and resolved decisions with every required feature (G25–G31 included, Q17). G02 has no branch of its own: its acceptance is recorded here as each feature's data contract is verified, and a gap becomes a branch for the owning feature.
2. T16 records only status and verification notes; defects return to their owning feature and branch before acceptance. Passed, failed, blocked and not-run checks are kept separate, and an unavailable check stays incomplete and blocks the acceptance it affects.
3. Test the [connected journeys](#connected-journey-matrix) in both languages, on mobile/touch and desktop/keyboard, including failure paths and asynchronous updates.
4. A product or option change leaves price, details, media, availability, promotion and the eventual cart line in agreement; filtering and later-page rendering keep the same language and eligibility rules.
5. Shared business content agrees across placements; privacy choices have the agreed effects on maps and attribution while ordinary search and purchasing stay usable.
6. Verify editor add/remove/reorder/save, no-JS content, accessibility, metadata and representative performance. Automated accessibility checks supplement manual focus, keyboard, screen-reader and reflow review; they don't certify it alone.
7. Review appearance with complete content: product-header hierarchy, icon/text alignment, disclosures, notices, search groups, campaign cards and business-information layouts stay coherent across languages, widths and asynchronous updates.
8. Check checkout, account and notification handoffs where they depend on the theme's language, promotions or fulfilment information; no broader platform redesign is implied. This includes checkout's pickup offer for a backordered variant (Q19), the French checkout overrides on Primary after publication (G32), and the checkout and account branding applied in S10 (Q39).
9. **Sales Campaign System.** With the G22 app installed, campaigns created and published through it appear correctly on campaign, product and cart surfaces, and published campaigns, notices, prices and discounts agree with what the app configured; gift notices match actual cart eligibility without implying a cart or checkout gift; native discounts and promotional prices match their claims in the cart and checkout summary; staff identify and record gift-entitled test orders; and the storefront keeps working while the app or its host is unavailable. Depends on A1–A8 and the cutover.
10. **Method.** Use the existing local checks, focused feature verification and rendering in Shopify for platform-dependent behaviour; reverify store identity, theme ID and role before connected testing. Compare with native Horizon at the vendor baseline (4.4.0) under comparable content and conditions, review the complete diff, and include the Horizon 4.4.0 update's rendered regression (2026-11-05). Establish representative performance limits and investigate regressions. Local tests can't prove real Liquid drops, native editor behaviour, payments or external services.
11. **Edge cases.** Combined product changes, incomplete data, cached pages, overlapping promotions, unavailable services, long translations and independent component instances. Merchant configuration or environment failures aren't labelled native defects without evidence.

### Acceptance criteria

- [ ] Every required feature is represented by verified behaviour, with optional or non-applicable scope recorded explicitly.
- [ ] Required connected journeys pass on the exact candidate configuration; unavailable checks remain incomplete and block the affected acceptance.
- [ ] Native purchasing, cart, pickup, localization, editor, media and applicable disclosures remain compatible.
- [ ] No unresolved critical purchasing, financial, navigation, localization or accessibility defect is accepted.
- [ ] Performance and metadata meet agreed requirements, and available/unavailable verification is reported accurately.
- [ ] Required visual hierarchies and responsive layouts are verified with real content, including long French labels, missing artwork, zoom and dynamically replaced output.
- [ ] The visual design language is applied consistently across campaign, product, cart, collection, search, home, navigation and business-information surfaces, and every shared-component change has its recorded review.
- [ ] The revamp's surfaces pass [the revamp checks](design-language.md#building-the-revamp) on the candidate tree, and no template is slower than at `927b82d` beyond run-to-run noise.
- [ ] SCS scenarios — dealer-gift offers (STIHL battery, ECHO tiers, multiple gifts, conditional tool-plus-battery and two-unit offers, backordered gift, incomplete carts), mixed and multiple offers, expiry and pause, real automatic and code discounts, scheduled price changes and rollback, rental and product-free campaigns, English and French — pass on Gamma-Dev with actual Shopify behaviour.
- [ ] App and host outage, restart and backup-restore drills leave storefront, cart and checkout unaffected.
- [ ] Pickup information agrees with the availability notice for in-stock, backordered, special-order, untracked and sold-out variants after variant changes on the product page and in Quick Add, in both languages (G08).
- [ ] French storefront and checkout wording follows the approved glossary on the candidate theme, and after publication on Primary the French checkout still shows the approved overrides (G32).
- [ ] The result is reviewable before any deployment or publication decision.

### Verification

Not started: T16 begins once every branch above the revamp's cut line is integrated.

## Connected-journey matrix

| Journey | Required interactions and observations |
| --- | --- |
| Home → search → product | Immediate typing/paste/IME, recently viewed initialization, native/rental results, localized links/media and selected product information |
| Collection → filter/sort → Quick Add → cart | Correct specialized filters, numeric bounds, availability/media, later pages, swatches, quantities and back navigation |
| Product → variant → pickup → cart | Details, price, media, campaign and availability agree; the pickup summary and dialog match the selected variant's status (in stock, backordered, special order, untracked, sold out) with no earlier variant's wording left behind; location information and added line identity remain native |
| Campaign index → campaign page → product → cart | Lifecycle, ordering, offer and group membership, gift and redemption panels, product-page notices for the selected variant and matching cart-line gift notices, including incomplete conditions |
| Active campaign → expiry/pause → existing page/cart | Known-expiry presentation, claim margin, actual discount and price boundaries, app lifecycle actions and documented cache freshness limits |
| App edit → publication → storefront | Validation, preview, publication, owned discount and price creation, read-back before financial claims, drift detection after a manual Admin change |
| Qualifying order → staff gift record → fulfilment | Gift reference, optional Flow review tag, verification against the published offer version, tags and order edit, backorder contact, cancellation and return handling |
| App or its host unavailable → storefront | Published campaigns, notices, prices, discounts, cart and checkout unaffected; jobs catch up after restart |
| Cart → checkout → confirmation | Mixed fulfillment, note, quantities, discounts, eligibility and supported language/terms/account/notification continuity; French checkout wording (pickup stock line, split-delivery messages) as approved, before and after publication |
| Any page → status row → call, directions or store page | Today's hours from the selected entry, the phone link, the store links and the announcement's disclosure, in both languages, at phone and desktop widths, with the phone menu's store group below 750 px |
| Contact → hours → map → directions | Current exception/override, translated notice, static fallback, activation, timeout/retry/disable and privacy withdrawal |
| Privacy choice → attribution/external media/search | Correct processing/activation conditions, revocation and useful native shopping when an integration is unavailable |
| Theme editor → storefront update | Add/reorder/remove/save/reset where applicable; settings, content ownership and lifecycle cleanup across multiple instances |
