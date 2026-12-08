# Backorder wording: « sur commande » in the remaining strings (T50)

Status: done
Repository: gamma-theme · Branch: `fix/backorder-wording`, stacked on the Quick Add fix (T45, `fix/quick-add-collapsed-label`) at Chris's request, and rebased onto `dev` with it.
Verified against: `dev` at `07a730d` (when written)
Specs: `specs/design-language.md`: G25 (Design language foundation); `specs/shared-presentation.md`: G32 (Quebec French storefront and checkout wording)

## Goal
Q40 replaced « rupture » with « Sur commande » for a backorder across the cards, cart lines, the product notice and pickup lines. The review of 2026-12-04 found nine French strings that still say « rupture » for a backorder. This branch brings them in line with the wording Chris approved under Q44.

## Requirements
1. **Backorder wording (G25, Q40, Q44, G32).** These French strings use « sur commande » for a backorder. English is unchanged.
   - partial-backorder label: « Partiellement sur commande »
   - cart delay notice: « Le délai d’expédition des articles sur commande ou en commande spéciale dépend de la disponibilité chez le fournisseur. »
   - the two ship-together notices: start « Les articles sur commande ou en commande spéciale dépendent de la disponibilité chez le fournisseur… », rest unchanged
   - gift explanation: « Inutile d’ajouter le cadeau au panier : il accompagne votre commande. S’il est sur commande, votre achat pourrait être retardé et nous communiquerons avec vous. »
   - gift notice: « Ce cadeau est sur commande : votre achat pourrait être retardé. Nous communiquerons avec vous. »
   - gift line mark: « (sur commande) »
   - theme editor labels: « Afficher les pastilles d’articles sur commande et en commande spéciale » and « Afficher l’avis d’articles sur commande et en commande spéciale »

   Typographic apostrophes, a no-break space before each colon and none before semicolons, as the file already does (Q18).
2. **True stock-outs keep their wording.** Horizon's out-of-stock message and the pickup sentences « en rupture de stock au point de retrait sélectionné » describe a real stock-out and stay.

## Acceptance criteria
- [ ] A1 (R1): on Gamma-Dev in French, these show the new text; the same in English shows the unchanged text:
  - a product with a partly backordered quantity;
  - a cart with a backordered line beside an in-stock line, once with the order note shown and once without;
  - a campaign whose dealer gift is backordered.
- [ ] A2 (R1, R2): `grep -n rupture locales/fr.json locales/fr.schema.json` lists only Horizon's out-of-stock message and the pickup sentences.
- [ ] A3: `npm run check:all` passes.

## Out of scope
- Other wording, and the English strings.
- The Quick Add button (T45) and the section presets (T51).

## Decisions
- D1: Before changing a string, search its key's uses (AGENTS.md). Each of these keys is a visible notice or editor label.
- D2 (Q44, Chris, 2026-12-04): « sur commande » replaces « en rupture de stock », and the two gift sentences say « votre achat pourrait être retardé » so « commande » isn't repeated.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance.
- Rendered checks run on Gamma-Dev's development theme through the `rendered-check` skill, on port 9293 after the identity check.
- A1's fixtures exist on Gamma-Dev: `t9-fixture-two-available`, `t8-fixture-sale-backorder` and the `t5-fixture-gift-kinds` campaign. If a partly backordered quantity or a backordered gift needs a fixture change, that's a Gamma-Dev Admin write allowed under the pre-launch allowance, and it's reported. No order is placed, and nothing runs on Primary.

## Checks
- `npm run check:all` passes (Theme Check with no errors and only the known Horizon warnings in README.md, types, unit tests, whitespace).
- Rendered French and English on `/products/t9-fixture-two-available`, `/products/t8-fixture-sale-backorder`, the cart with a backordered and an in-stock line, and the gift campaign's product and cart, at 390 and 1440 px.
- The grep in A2.
- Revamp check 5 for the changed notices.

## Steps
1. Change the nine strings; run A1 and A2.
2. Finish. Run `npm run check:all`, then update G25's record in `specs/design-language.md` (A3).

## Progress
- Step 1: the nine strings changed in `locales/fr.json` and `locales/fr.schema.json`; both files parse. A2 passed: the grep lists only `inventory_out_of_stock` and the four pickup sentences. A1 not run yet: the rendered checks wait for the header font fix's session to free Gamma-Dev's development theme.
- Step 2: G25's verification note goes in with the integration, as AGENTS.md says.

## Review
- Code review (fresh reviewer, `6de7528`): no findings; the nine strings match R1, with no-break spaces before colons. Rendered acceptance on `6ae4aac`: on the cart in French and English at 390 and 1440 px, « Partiellement sur commande » and the ship-together notice with the order note beside an in-stock line, and « Sur commande » with the delay notice alone; English unchanged. A2 passed. A3: `npm run check:all` passed on the merged tree `91c8ab6`. Not shown on Gamma-Dev's current data (accepted at integration): the partial label on a product page (the page works out stock for one unit), the notice without the order note (the cart note is on), and the three gift strings (every campaign with a backordered gift has ended). They use the same keys and snippets as the strings shown. Evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-e909bbf-batch-acceptance/backorder/`.

## References
- Review evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/` (`findings.md` #3 and #38).
- Keys: `gamma_availability.partial_backorder.label` (`locales/fr.json:90`); `gamma_availability.cart_notice.delay`, `.ship_together_with_note` and `.ship_together_without_note` (`:106-108`); `gamma_promotion.gift.how` (`:273`), `.gift.backordered` (`:274`) and `gamma_promotion.notice.gift_backordered` (`:319`); the editor labels at `locales/fr.schema.json:42` and `:44`.
- Horizon's stock-out text stays at `locales/fr.json:595` and `:807-812`.
- Uses: `snippets/gamma-availability-notice.liquid:26`, `gamma-availability-line.liquid:29`, `gamma-availability-cart-notice.liquid:39-44` and `gamma-promotion-gift-notice.liquid:47`.
