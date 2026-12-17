# Password and gift card pages on the revamp (T82)

Status: done
Repository: gamma-theme · Branch: `feature/revamp-password-gift-card` from current `dev`
Verified against: `dev` at `673a513` (2026-12-17)
Specs: `specs/design-language.md` (type roles, controls, Building the revamp)
Integrate: automatically, once the checks and review pass

## Goal
The password page and the gift card page use the revamp's type roles, colours and controls without a new layout: the password page lives only until the soft launch, and the gift card page is rarely seen. It fails if the password form, the newsletter signup or any gift card action (copy code, print, Apple Wallet, QR code) stops working.

## Requirements
- R1 Password page: the layout stays centred as now; the heading takes the page-title role, the sentence Ink; the signup is the footer newsletter's joined control: one 48 px field with a 1 px Control border and the 2 px radius, the button joined at its end with square inner corners, 16 px bold; Shopify's footer line and links in Ink 14 px. Q85.
- R2 Gift card page: one plate (Paper, 1 px Frame, 3 px Coal top edge, 2 px radius) holds the card image, the balance as a Figure (Oswald, tabular), the expiry and instructions, the code in a 44 px field with a 1 px Control border, and the QR code; the buttons follow outside it, 52 px with the 2 px radius and at most one red primary; the QR code and Apple Wallet badge otherwise unchanged. Edits inside `templates/gift_card.liquid` are `Gamma:`-marked and listed in README's "Updating Horizon". Q85, D3.
- R3 Behaviour unchanged: password entry, signup, copy, print and wallet actions behave as on `dev`; every string unchanged.

## Acceptance criteria
- [x] A1 Password (R1, R3): `/password` on the preview, French and English at the eight revamp widths, matches the approved mock (`mock/sheets2/password2-*`, option b); the signup field measures 48 px with the joined button; the password disclosure opens and its field takes focus by keyboard. No signup or password is submitted. Shown by: captures and a keyboard pass.
- [x] A2 Gift card (R2, R3): Shopify's theme editor preview of the gift card template (sample data) on an unpublished Gamma-Dev theme, reviewed by Chris, and a stand-in page rendering the template's markup at 390, 768 and 1440 px in both languages, render as R2 says; copy code works and print preview shows the card. Shown by: Chris's editor check, captures and an interaction pass.
- [x] A3 Text unchanged (R3): page text matches `dev` (`compare.mjs` with `"text": true`).
- [x] A4 Revamp checks: 200% zoom, dark appearance on with no light remnant, no overflow. Shown by: rendered-check.

## Out of scope
- The password page's content and the storefront password itself; gift card issuing, balances and notification emails; Shopify's gift card checkout.

## Decisions
- D1 Tokens only, no plate on the password page: Q85 (option b), because the page is replaced at the soft launch.
- D2 Gift card test data: issuing one Gamma-Dev gift card with no customer and no order is allowed under AGENTS.md's pre-launch allowance; disable it after the check and record its last four characters here, never the full code.
- D3 One plate (Chris, 2026-12-17, after the editor preview): the balance, instructions and codes move into the card image's plate; the buttons stay outside. A test gift card couldn't be used: the CLI's Gamma-Dev login has no gift card permissions, the Admin API gives no page address for a card, and the page is reached through the gift card email, which a card without a customer doesn't send. The editor preview replaces it (Chris, 2026-12-17).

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
Done; in review. Checks on the branch's final tree (see the final commit); evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-17-231d87e-password-gift-card/` (`before/`, `after/`, `compare.json`, `keyboard/`, `detect/`).
- Drift since `673a513`: T41 and T81 don't touch these templates; T81's page-title rule is keyed on `data-template`, which the password layout's `main` lacks, so the password title joins that rule through `.password-main-content`.
- Password (R1): title 36 px at 320–390 and 44 px at 1440 (page-title role, Oswald 500); sentence Ink `#55575c`; signup group 48 px, 1 px Control, 2 px radius, button joined (0 px gap, square corners, 16 px bold, Gamma Red); footer line and links Ink 14 px. The footer newsletter's rules now take `.password-main-content` too, so `templates/password.json` is unchanged.
- Mock versus written requirement: the mock's title rule missed (`.section-password .h3` doesn't reach the `h1`), so `mock/shots2/password2-b-*` show the title at today's 32 px; built to R1 and Q85's page-title role (44 px at 1440). Reverting is one selector.
- Gift card (R2): plate on the logo's wrapper (Paper, 1 px Frame, 3 px Coal top, 2 px radius); Horizon's generic card artwork keeps its own shape, no plate. Balance Oswald 500 tabular at Horizon's 48 px; code in a 44 px field, 1 px Control, 2 px radius, 18 px tabular; buttons 52 px, 2 px radius, one red primary (copy), the shop link secondary. Button column widened to 22rem so « Copier le code de la carte‑cadeau » fits one line from 390 px; the Apple Wallet badge kept at Horizon's 256 px. No edit inside `templates/gift_card.liquid`; README lists the selectors.
- Test gift card (D2): not issued. The CLI login on Gamma-Dev has no `read_gift_cards` or `write_gift_cards` scope (`ACCESS_DENIED`), and no connector was available. The gift card was rendered instead through a throwaway, never-committed `templates/page.zz-gift.liquid` in the preview copies (`gift_card.liquid` with literal balance, code, QR identifier and wallet URL; `/pages/contact?view=zz-gift`). A2 on a real card stays open.
- A1/A3/A4: 42 captures before and after (password at the eight widths, gift card at 320, 390, 768, 1440; both languages; 200% zoom; dark; print): no overflow or clipping, no text change in the 24 text captures, no light remnant in dark. Keyboard: Tab reaches the field (ring around the joined field), Subscribe, the Shopify link and « Accéder avec le mot de passe »; Enter opens the dialog with focus in the password field, Escape closes it; nothing submitted (only analytics POSTs). Copy code shows the success message and puts the code on the clipboard in both languages; print preview shows the card.
- Detector on `/password` (390, 1280): Gamma Red button contrast (approved exception), Horizon's spring easing on `body` (upstream), and at 390 the footer's admin line flush to the viewport edge, which `dev` shows too (Horizon's `.password-footer` has no inline padding).

## Review
- Independent review of `cc2de5a`: no correctness findings. Not acted on: the password footer's text takes the Ink token rather than the section's colour scheme, so a dark footer background set later in the editor would leave it hard to read; today the footer has no background setting.
- A2: Chris checked the real template in the theme editor's gift card preview on an unpublished Gamma-Dev theme (since deleted) and asked for one plate (D3), which was built, checked on the stand-in at 390 px in French and 1440 px in English, and approved by Chris in the editor (2026-12-17). The one-plate change is self-reviewed.
- Found in the editor check and left for its own row: the expiry line prints the month in English on the French page (Horizon's `date: '%B %e, %Y'`).

## References
- Design review: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-17-673a513-campaigns-templates/` (`PLAN.md` sections 4 (D7, D8) and 8; approved option b in `mock/sheets2/password2-*`).
