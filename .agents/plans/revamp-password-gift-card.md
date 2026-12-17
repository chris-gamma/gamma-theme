# Password and gift card pages on the revamp (T82)

Status: ready
Repository: gamma-theme · Branch: `feature/revamp-password-gift-card` from current `dev`
Verified against: `dev` at `673a513` (2026-12-17)
Specs: `specs/design-language.md` (type roles, controls, Building the revamp)
Integrate: automatically, once the checks and review pass

## Goal
The password page and the gift card page use the revamp's type roles, colours and controls without a new layout: the password page lives only until the soft launch, and the gift card page is rarely seen. It fails if the password form, the newsletter signup or any gift card action (copy code, print, Apple Wallet, QR code) stops working.

## Requirements
- R1 Password page: the layout stays centred as now; the heading takes the page-title role, the sentence Ink; the signup is the footer newsletter's joined control: one 48 px field with a 1 px Control border and the 2 px radius, the button joined at its end with square inner corners, 16 px bold; Shopify's footer line and links in Ink 14 px. Q85.
- R2 Gift card page: the card image in a plate (Paper, 1 px Frame, 3 px Coal top edge, 2 px radius), the balance as a Figure (Oswald, tabular), the code in a 44 px field with a 1 px Control border, buttons 52 px with the 2 px radius and at most one red primary; the QR code and Apple Wallet badge unchanged. Edits inside `templates/gift_card.liquid` are `Gamma:`-marked and listed in README's "Updating Horizon". Q85.
- R3 Behaviour unchanged: password entry, signup, copy, print and wallet actions behave as on `dev`; every string unchanged.

## Acceptance criteria
- [ ] A1 Password (R1, R3): `/password` on the preview, French and English at the eight revamp widths, matches the approved mock (`mock/sheets2/password2-*`, option b); the signup field measures 48 px with the joined button; the password disclosure opens and its field takes focus by keyboard. No signup or password is submitted. Shown by: captures and a keyboard pass.
- [ ] A2 Gift card (R2, R3): on a Gamma-Dev test gift card (no customer, no order) at 390, 768 and 1440 px in both languages, the page renders as R2 says; copy code works and print preview shows the card. Shown by: captures and an interaction pass.
- [ ] A3 Text unchanged (R3): page text matches `dev` (`compare.mjs` with `"text": true`).
- [ ] A4 Revamp checks: 200% zoom, dark appearance on with no light remnant, no overflow. Shown by: rendered-check.

## Out of scope
- The password page's content and the storefront password itself; gift card issuing, balances and notification emails; Shopify's gift card checkout.

## Decisions
- D1 Tokens only, no plate on the password page: Q85 (option b), because the page is replaced at the soft launch.
- D2 Gift card test data: issuing one Gamma-Dev gift card with no customer and no order is allowed under AGENTS.md's pre-launch allowance; disable it after the check and record its last four characters here, never the full code.

## Open decisions
None.

## Boundaries
AGENTS.md. Gamma-Dev only; no Primary operation. Never print the storefront password or a gift card's full code. No real signup.

## Checks
- `npm run check:all` passes (no new Theme Check warnings against `dev`).
- Rendered-check before/after captures of `/password`; gift card captures on the test card.
- Keyboard pass on the password page; gift card copy and print checked.

## Steps
1. Baseline captures on `dev` of `/password` (A3, A4).
2. Password page roles and joined signup (A1).
3. Issue the Gamma-Dev test gift card and capture its baseline, then the gift card page's tokens (A2).
4. Checks, after captures, compare; disable the test gift card; record results here (A3, A4).

## Progress
Not started.

## Review
Not reviewed.

## References
- Design review: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-17-673a513-campaigns-templates/` (`PLAN.md` sections 4 (D7, D8) and 8; approved option b in `mock/sheets2/password2-*`).
