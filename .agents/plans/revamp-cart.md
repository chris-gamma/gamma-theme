# Cart revamp (T39; G28)

Status: in review
Repository: gamma-theme · Branch: `feature/revamp-cart` from current `dev`. It starts after the product page revamp (T38, `feature/revamp-product-page`) is integrated, as the [roadmap](roadmap.md) sets.
Verified against: `dev` at `07a730d` (when written)
Specs: `specs/storefront-pages.md`: G28 (Cart)

## Goal
The cart confirms what the customer is buying and what it earns. In the drawer, the total and « Payer » stay in view however long the cart is; the cart page gives the same lines and a summary plate in the same visual language.

## Requirements
Values follow "Visual design language" in `specs/design-language.md` (Coal `#111111`, Paper `#ffffff`, Concrete `#f5f5f6`, Ink `#55575c`, Frame `#dcdde0`, Control `#6b6e74`; 2 px radius; type roles).

Drawer (revision G's E)
1. The drawer is 34rem wide and square, with a 72 px header: the title in the group role at 30 px; the count in a 30 px Coal square with Paper text (its text for assistive technology is the existing cart-count string); the framed 44 px close button with a 20 px cross, as already built.
2. One scroller holds the lines, then the note, the discount field and the ship-together notice in one framed group. A summary pinned to the foot, on Paper, holds only the total (label Inter 18 px bold; value in the figure role at 30 px), the tax line and the checkout button, « Payer » / "Check out", as the one primary button (56 px, Inter 19 px bold). When a cart-level discount applies, the subtotal and the discount lines sit above the total in the pinned summary, as they do in the summary today, so the total is explained where it shows. The Concrete summary band is gone.
3. The note, discount and notice each appear once in the drawer, with their IDs unique, and the section re-render keeps working.

Lines (drawer and page)
4. A line has 20 px block padding on 1 px Frame rules; a 96 px image tile (contained, Paper, 1 px Frame); the title Inter 17 px bold; options and unit price Ink 15 px; the price in the figure role at 22 px; the availability line 15 px; a 52 px quantity stepper; and remove as the existing 44 px bin button named « Retirer {{ title }} » / "Remove {{ title }}". Line notices keep their order under the line: availability, then gift.

Cart page
5. The page starts with a short design-review mock-up (the lines and the summary plate) and Chris's approval. Then: the same line treatment, and the summary as a plate (Paper, 1 px Frame, 3 px Coal top edge, 28 px padding) beside the lines from 990 px and below them on narrower screens. The page's totals, note, discount and notice render as they do today.
6. The empty cart keeps its compact notice of menu links (Theme settings, Cart), in the drawer and on the page.

Strings
7. No new strings; existing keys only (title, count, estimated total, checkout, remove).

States and performance
8. States handled: mixed in-stock and backordered lines, several notices on one line, discounts and compare-at prices, long French product and option names, more than 50 lines, the note open, the discount's error, the empty cart with and without its menu, the drawer at 320 px, docked at 1440 px (the header's narrow step at 960 px) and at 200% zoom, reduced motion, forced colours. Keyboard order runs from the close button through the lines, note, discount and « Payer ».
9. Cart render time for the `performance-check` skill's test carts is no slower than `927b82d`; no new requests.

## Acceptance criteria
- [ ] A1 (R1): the drawer is 34rem and square with the 72 px header, 30 px title, 30 px Coal count square with Paper text and the framed 44 px close button, in both languages.
- [ ] A2 (R2): the total and « Payer » stay visible while the lines, note and discount scroll, at every width and at 200% zoom. Without a cart-level discount, the summary shows only the total, tax line and Payer, which is 56 px and the only primary button. With a discount code applied, the subtotal and discount lines show above the total, also at 320 px and at 200% zoom.
- [ ] A3 (R3): the drawer holds one note field, one discount field and one notice with unique IDs; quantity changes, removal, discounts, notes, Quick Add into the cart and the checkout handoff behave as before, with the section re-rendering correctly.
- [ ] A4 (R4): line sizes, fonts, tile and notice order match the requirement on the drawer and the page; remove is a named 44 px button; the stepper measures 52 px, buttons included.
- [ ] A5 (R5): the page's mock-up is approved before building; the page's line treatment matches the drawer's and its summary is a plate beside the lines from 990 px and below them under 990 px; totals, note, discount and notice behave as before.
- [ ] A6 (R6): the empty cart keeps its menu notice, with and without its menu, in the drawer and on the page.
- [ ] A7 (R7): no string was added or reworded.
- [ ] A8 (R8): every state listed renders without overflow, clipped text, overlap or Liquid error, and keyboard order is as stated.
- [ ] A9 (R9): cart render time for the nine-line test cart, a one-line cart and the empty cart is no slower than `927b82d`; the network log shows no new request.
- [ ] A10 (all): revamp checks 1–10 are reported on the nine-line test cart, a one-line cart and the empty cart, page and drawer, in both languages.

## Out of scope
- The checkout page and its branding (store data item 12).
- Cart state, quantity rules, discounts display logic, accelerated checkout and the note field's behaviour.
- The product page's Quick Add layout, and the header's cart icon beyond what exists.
- Fixing upstream Horizon behaviour found on the way: it is reported, not worked around.

## Decisions
- D1: The note, discount and ship-together notice live in the cart summary snippet, not the drawer snippet (G28's text is corrected here): the cart page renders the same summary, so splitting them takes two marked edits, justified because CSS can't reorder them without breaking reading order.
- D2: The two marked edits:
  - The cart summary snippet takes a part parameter. It renders one of: the actions (note and discount field) and the notice; the subtotal and discount lines, the totals and the checkout; or everything in today's order when the parameter is absent, so the cart page is unchanged.
  - The cart drawer snippet renders the two parts, in the scroller and in the pinned summary.
  - No other Horizon file is edited. The subtotal and discount container stays in the markup when it's empty, because Horizon morphs it.
- D3: Each part renders once, so the note and discount keep unique IDs and the section re-render keeps working.
- D4: The 52 px stepper is reached by setting Horizon's own button-size and stepper-width properties locally on the cart's stepper, rather than overriding its inner rules one by one.
- D5: The drawer's 34rem comes from the drawer width custom property, not a rewritten rule.
- D6: The page starts with a design-review mock-up because revision G didn't mock it (Building the revamp, "Approval within the build").
- D7: The cart page follows the mock-up's direction B, approved by Chris on 2026-12-11: a Concrete page with the lines in one Paper panel and the summary plate beside them from 990 px, below them on narrower screens; on phones the line keeps its 96 px tile, with the line price under the title (`mock/page-b-*.png`).
- D8: The drawers dock beside the page from 1294 px, so the page beside the 34rem cart drawer stays at least 750 px wide as M38 intends: the value in Gamma's three existing marked edits (`assets/theme-drawer.js`, `snippets/theme-drawer.liquid`, and the query in `blocks/filters.liquid` that hides the filters drawer's See results, which has to agree with them) changes, an exception to D2's "no other Horizon file" approved by Chris on 2026-12-11.
- D9: Accelerated checkout buttons, where the store offers them, stay under « Payer » in the drawer's pinned summary and count as part of the checkout in R2 (Chris, 2026-12-11). The pinned summary must stay usable when it's taller than the space below the header.

## Open decisions
None.

## Boundaries
- Follow `AGENTS.md`: "Pre-launch allowance", "Store access", "Branches and commits", "Checks", "Theme rules" and "Tests and documentation". Reports state each store action.
- Store operations are on Gamma-Dev only, after the identity check (test carts, discount codes and notes there are fine, and creating a discount code is an Admin write allowed under the pre-launch allowance and reported). Primary is not touched by this plan.
- Impeccable: check `telemetry status` first. Detect, audit, critique, polish, harden and adapt are allowed on the cart. Never run init, shape, extract, document, world, live, hooks, pin, the storage verbs, login, health or telemetry on.
- No real order or payment submissions: stop at the checkout handoff. Chris's own `shopify theme dev` on port 9292 is never stopped.
- The two marked edits start with `Gamma:` and are listed, with the Horizon selectors and properties used (the drawer width and button-size properties, the cart actions, totals and checkout containers, the quantity selector), in `README.md`'s "Updating Horizon" section.
- No JavaScript is added.

## Checks
- `npm run check:all` passes: Theme Check without errors and only the known Horizon warnings README lists, JavaScript types, unit tests, whitespace.
- Rendered checks on Gamma-Dev with the `rendered-check` skill on port 9293 (never 9292), in French (`/`) and English (`/en`), at 320, 390, 750, 768, 1024, 1280, 1440 and 1920 px as revamp checks 1–5 require, on the cart page (`/cart`, `/en/cart`) and the drawer, with the nine-line test cart, a one-line cart and the empty cart; the drawer docked at 1440 px and at 200% zoom.
- Test carts, written by step 1 to `carts.json` in the evidence folder as the `performance-check` skill expects (variant IDs looked up on Gamma-Dev):
  - `nine`, the nine-line cart: `t9-fixture-two-available` × 2, `t8-fixture-sale-backorder` (backorder and a compare-at price), `s5-proof-special`, `s5-proof-pickup`, a product from the `t5-fixture-gift-kinds` campaign with its gift line, `t8-fixture-swatches`, `stihl-gta-26-battery-pruning-saw-set` (long French title), `gamma-dev-b18-recip` (compare-at price) and `as-2-battery`;
  - `one`: `as-2-battery`;
  - `long`: 51 available variants of different products, one each, for the more-than-50-lines state;
  - the empty cart.
- An order-level discount code on Gamma-Dev (an amount or percentage off the order) for the valid-code and discount states. The subtotal and discount lines render only for cart-level discounts (`snippets/cart-summary.liquid:14`), so a product-level or shipping code doesn't test R2. Create one if none exists, through Admin or the Shopify connector; the CLI's token can't read discounts.
- Real input for quantity, removal, note, discount (valid and invalid codes), Quick Add into the cart, and keyboard order with Escape returning focus.
- Revamp check 6 (theme editor: cart settings save and reload) needs Chris and is reported as not run until he has done it.
- Revamp check 7: the `performance-check` skill against `927b82d` for cart render time on its test carts and traces at 4× and 6× CPU throttling for the cart page.
- Revamp check 9: Impeccable's polish, harden and detector on saved snapshots of the drawer and the page in both languages at 390 and 1440 px; findings fixed or recorded with a reason, Gamma Red's and the Brand badges' exceptions and the plan's decisions taking precedence.
- Captures compared with revision G's `mock/g/after/cart-*.png` for the drawer and with the approved mock-up for the page; `get_change_risk` for `dev..HEAD`.
- Evidence under `/home/chris/shopify/gamma-scs-handoff/design-review/<date>-<short-commit>-revamp-cart/`; each check reported as passed, failed, blocked or not run with the commit.

## Steps
1. Confirm the dependencies are integrated; check the Gamma-Dev identity; start `shopify theme dev -e dev` on 9293; write `carts.json` and set up the discount code as Checks lists; capture the drawer and page for the test carts in both languages as the baseline, one of them with the code applied. Then make the cart page mock-up (lines and summary plate) with the `design-review` skill and stop for Chris's approval before building the page. Stop point: nothing else is built until the mock-up is answered. Serves A5.
2. Markup: the two marked edits and the pinned summary, the framed group in the scroller, with unique IDs checked and the section re-render working. Ends with the drawer behaving as before functionally on the nine-line cart. Serves A2, A3.
3. Drawer styling: width, header, count, summary band replaced by the pinned Paper summary, Payer. Ends with the drawer checked at 320, 390 and docked 1440 px in both languages. Serves A1, A2.
4. Lines: tile, type, notices order, 52 px stepper, remove, for the drawer and the page. Ends with the mixed and backordered line states checked in both. Serves A4, A8.
5. Cart page: the approved mock-up built as the summary plate and layout, the empty cart on both. Ends with the page checked at all widths. Serves A5, A6.
6. Finishing: the state matrix, revamp checks 1–5, performance, Impeccable, the `README.md` Horizon-dependency note and the plan's row and feature updates in the same branch; hand Chris the theme editor check. Ends with `npm run check:all` passing on the final tree and all results recorded. Serves A7–A10.

## Progress
Steps 1–6, the review's fixes and the re-review's fixes done (Review). Left: revamp check 6 (the theme editor) for Chris, and the cart page's slowdown against `927b82d`, which comes from `dev` (Progress, lab loads).
- Step 2: the summary's `part` parameter and the drawer's two parts. The pinned summary now sits below the scroller rather than sticky inside it, so it stays in view even when Horizon's drawer script turns stickiness off (a summary over half the drawer's height, likely with the discount lines at 200% zoom); the lines' own scroller is turned off in `assets/gamma-branding.css` so the content is the one scroller. Checked on the nine-line cart in French at 1440 px with real input (`after-scripts/drawer-func.mjs`, `after/func-drawer-fr-1440.json`): one note, discount field and notice, no duplicate IDs, quantity, note, an invalid then a valid code and removal each re-render, totals match `/cart.js`, and the summary stays at the foot scrolled to the end. Branch from `dev` at `9022d78` (the product page revamp is integrated at `bcdeae1`), where `npm run check:all` passed (59 tests; Theme Check warnings only).
- Step 3: the drawer's width is set on `#cart-drawer` and on the page wrapper only while the cart drawer is open, so the filters and chat drawers keep Horizon's 30rem. Measured at 320, 390 and 1440 px in both languages on the nine-line cart with the code (`after/step3/`): 544 px (full width on phones), square, 72 px header, 30 px Oswald title, 30 px Coal count with Paper text, 44 px close; the Paper summary at the foot holds the subtotal and code lines, the total (18 px bold label, 30 px Oswald value, wrapping under the label at 320 px), the tax line and the 56 px Payer at 19 px bold. Docked at 1440 px the page is 896 px (not the plan's 960, which assumed 30rem) and the status row no longer overlaps.
- Step 4: one set of line rules for the drawer and the page, measured on the nine-line cart at 390 and 1440 px in both languages (`after/step4/`): 20 px rows on 1 px Frame rules, 96 px contained Paper tile, 17 px bold title, 15 px Ink details and notices, 22 px Oswald price, 52 px stepper with 50 px buttons, 44 px remove named « Retirer … » / "Remove …". Under 750 px the price moves under the title in the drawer too, so both share D7's phone line. The stepper is 140 px wide, not the mock-up's 105 px: D4's button-size route makes its buttons 50 px square.
- Step 5: the cart section takes Concrete from its own background setting in `templates/cart.json`, as the product page does; the lines' panel, the plate and the line tiles use the palette's Paper (`--gamma-color-tile`), since Paper follows the section's background inside it. Measured on the nine-line cart with the code at 320, 390, 750, 768, 1024, 1280, 1440 and 1920 px in both languages (`after/step5/`): the plate (Paper, 1 px Frame, 3 px Coal top edge, 28 px padding, 400 px) sits beside the lines from 1024 px and below them at 750 and 768 px; the notice inside it is Concrete again. The empty cart keeps its menu notice on the page (on Paper, so it stays a shell on Concrete) and in the drawer.
- Step 6, on the preview at the final tree's files: the full matrix (`after-scripts/jobs-full.json`, 102 captures in `after/full/`; empty, nine-line, nine-line with the code, one-line and 51-line carts, page and drawer, both languages, 320–1920 px, 200% zoom at 768 and 1440 px) has no horizontal overflow, no failed load, a 72 px header and the summary at the drawer's foot in every drawer, no status-row overlap, and Payer as the only primary button in the cart; clipping flags match the baseline's (closed note and discount panels, content below the fold). At 200% zoom the subtotal, code, total and Payer stay in view with the lines scrolling above. Keyboard (`after/keyboard-fr-1440.json`): close, each line's controls, note, discount, the tax line's link, Payer; Escape closes and returns focus to the cart button. Quick Add from `/collections/all` adds into the cart and the drawer then holds two lines with one note, discount field and totals. The behaviour script passes again in English at 390 px. Reduced motion and forced colours (`after/media/`): no overflow; forced colours dropped Payer's edge and the count's square, so both get a system-colour border there. Horizon's drawer still slides under reduced motion (its own behaviour, not changed here).
- Cart render time (`perf/`, `cart-timing.mjs`, French, back to back with `927b82d` served from a `git archive` copy on 9293): nine-line page 31 ms before, 33 ms after (16 samples, ranges 23–79 and 23–69); one-line 18 and 19.5 ms; drawer 1–2 ms on both. Within the skill's ±15 ms noise, so no slower. The script gives no timing for the empty cart on either build. The diff adds no asset, script, image or fetch. Lab loads of the cart page (`perf/final/`, `summary.txt`): the performance-check skill's lab script, phone at 4× and 6× CPU, the one-line and nine-line carts, five interleaved rounds of the final tree (`d9b2d62`), `927b82d` and `dev` at `9022d78`, each pushed in turn to the development theme from one baseline worktree; each cart was filled once and its cookies reused for every cold load, since filling before each load set off the storefront's 429. Medians (range), ms:
  - 4×, one line: LCP 3664 (3580–4448) final, 3876 (3592–4024) dev, 2824 (2764–2912) `927b82d`; FCP 3312, 3492, 2508; TBT 986, 1000, 699.
  - 4×, nine lines: LCP 3084 (3056–3540), 3092 (3036–3120), 2800 (2756–4316); FCP 2708, 2700, 2528; TBT 1147, 1119, 786.
  - 6×, one line: LCP 4144 (4044–4320), 4156 (3848–4372), 3108 (2952–3520); TBT 1908, 2022, 1317.
  - 6×, nine lines: LCP 3560 (3412–3620), 3480 (3440–3704), 3332 (3056–3688); TBT 2156, 2130, 1526.
  The branch matches `dev` within the runs' spread; the slowdown against `927b82d` (one line: about 800 ms on FCP and LCP, 300 to 700 ms of TBT) is in `dev` before this branch, with 9 KB more CSS and 5 KB more HTML and the same scripts, fonts and images. It is recorded here, not fixed: finding its cause among the 372 commits between the two baselines is its own piece of work. A9 holds against `dev`, not against `927b82d`.
- Impeccable (`after/impeccable/`, telemetry off): the detector on saved snapshots of the page and drawer, both languages, 390 and 1440 px, finds nothing in the cart (Horizon's `.section` wrappers, Shopify's terms popover, unresolved heading sizes in the saved files, the home page's test copy behind the drawer). Its polish and harden commands weren't run; the matrix above covers long French text, empty, error and forced-colour states.
- `get_change_risk` for the branch: no analysable code (Liquid and CSS); `dev` has three plan-only commits since the fork, touching `roadmap.md`.
- Docking (D8): drawers dock from 1294 px in `assets/theme-drawer.js` and `snippets/theme-drawer.liquid`, and `blocks/filters.liquid`'s marked query that hides the filters drawer's See results moves with them, since README asks all of them to agree. Checked with real clicks on the nine-line cart with the code (`after-scripts/dock.mjs`, `after/fixes/dock.json`): at 1293 px the drawer overlays a full-width page in both languages; at 1294 px it docks with the page 750 px wide and the menu on two lines; at 1440 px the page is 896 px; no horizontal overflow. See results shows at 1293 px and hides at 1294 px.
- Re-checks after the review's fixes on the final tree's files (`after/fixes/final/`, `after-scripts/jobs-final.json`): the drawer on the nine-line cart with the code, both languages, at 320, 390, 768, 1280 and 1440 px and at 200% zoom (768 and 1440): no horizontal overflow, clipping flags as before, the summary at the drawer's foot with the subtotal, code, total and Payer in every capture; at 1280 px the drawer now overlays the page.
- Gamma-Dev identity checked (shop 81927143660). Preview on port 9293 (development theme 190789222636) from this checkout; 9292 untouched.
- Evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-10-9022d78-revamp-cart/` (`carts.json`, `jobs-baseline.json`, `before/` with 66 captures, `mock/`, `PLAN.md`).
- `carts.json`: `nine`, `one`, `long` (51 published products, first variant each) and `empty`. The `t5-fixture-gift-kinds` campaign ended on 2026-12-01, so the nine-line cart takes `gamma-dev-b18-sander` from the live companion campaign (`t33-fixture-tools-a`) for its gift line; `gamma-dev-b18-recip` shows the same gift notice. `t9-fixture-two-available` is the in-stock Kit at quantity 2, so the cart counts 10.
- Discount code `REVAMPCART10` on Gamma-Dev: 10% off the order (order class), active 2026-12-10 to 2027-03-01, created because every existing code had expired. With the nine-line cart it shows the subtotal (1 435,96 $) and discount (−143,59 $) lines above the total.
- Baseline: no horizontal overflow. With the drawer docked at 1440 px the status row's links overlap (`cart-nine-code-drawer-fr-1440.png`); to look at in step 3 (the 960 px docked state in R8).
- Mock-up: three directions (open list; Concrete page with the lines in a Paper panel, recommended; drawer-style stacked lines in a centred pair) and a phone question (96 px tile with the price under the title, recommended), in `mock/` and `PLAN.md`.

## Review
Independent review against this plan on `35ae1e7` (fresh context, read-only). Findings and dispositions:
1. The pinned summary sits outside the scroller in a container that hides overflow, and Horizon's switch that unpins a summary taller than half the drawer no longer has any effect, so at very short heights (400% zoom, a 320 by 256 CSS viewport) « Payer » is cut off and unreachable. Fixed in `assets/gamma-branding.css` (re-review below): the summary stays below the lines' scroller, capped at 2rem less than the space under the header, and scrolls within itself from its foot past that.
2. The docked drawer leaves the page 686–749 px wide between 1230 and 1293 px, against M38, and `README.md` presents that range as settled. Fixed by D8 (Progress), with `README.md` and M38 to match.
3. Unrun checks: the empty cart's render time, the 4× and 6× traces, Impeccable's polish and harden, and the checkout handoff (A3). The traces are in Progress (the branch matches `dev`; both are slower than `927b82d`), Impeccable's findings below; the empty cart's timing gives nothing on either build with the lab script. The handoff (`after-scripts/checkout.mjs`, `after/fixes/checkout.json`, on the store's own storefront with the development theme, since checkout leaves the preview's proxy): clicking Payer on the nine-line cart with the code opened checkout with the 10 items, the code and 1 292,37 $ from the French page and from the English drawer and page; nothing was typed or submitted. The French drawer run was stopped twice by Shopify's verification page after the password and not retried.
4. With accelerated checkout on, the wallet buttons render in the pinned summary, untested because Gamma-Dev shows none. Settled by D9; the fix for finding 1 covers their height.
Impeccable's low findings (`after/impeccable-finish/findings.md`), checked on the nine-line cart with the code (`after-scripts/impeccable-check.mjs`, `after/fixes/impeccable-check.json`):
- The drawer's framed actions group has no block padding: kept, since the 44 px note and discount rows and the notice's 16 px margin give it about 15 px above the first label and 16 px below the notice, matching its 16 px sides (`after/fixes/actions-drawer-en-390.png`).
- The note and discount labels are 12 px in the page's plate: kept; they are Horizon's size in the drawer too, as in the approved mock-up (`mock/page-b-en-1440.png`), and R5 keeps the note and discount as they are.
- Lines without an image leave the 96 px tile column empty: kept; Horizon renders no media for them, the approved mock-up shows the same, and only test products lack an image.
- The note open with its toggle showing +: real, and Horizon's. The note and discount toggles wrap the plus icon in `cart-totals__icon` without the `icon-plus` class that Horizon's open-state rule needs, so the icon never turns; a click closes the note normally. Reported, not worked around.
Re-review on `f4d4087`, findings and dispositions:
1. The first fix left pinning to Horizon's rule in `assets/cart-drawer.js`, which unpins a summary taller than half the drawer, so the 223 px summary unpinned at 200% zoom (720 by 395), 683 by 330 and 844 by 390, and with wallet-height content at 320 by 568 and 375 by 667, though it fits below the header there (D9). Confirmed and fixed: Gamma's rules no longer read `cart-summary-sticky`. The summary sits below the scroller at any height, so it's pinned whenever it fits; it's capped at 2rem less than its container (`max-block-size`), and past that it scrolls within itself from its foot (`column-reverse`, with `.cart-totals` ordered above `.cart__ctas`), so the lines keep a 2rem window and the total and Payer stay at the foot while the subtotal and discount lines scroll up. No JavaScript and no Horizon file changes.
2. The pin state was only recomputed on open, line updates and back/forward restore, so a resize, zoom or discount with the drawer open left it stale. Confirmed and fixed by the same change: the layout is CSS alone and follows any height without reopening the drawer.
3. D8 named two files, but the docking change also moved the marked query in `blocks/filters.liquid`. Confirmed; D8 now names it.
Measured on the nine-line cart with the code in French, drawer opened with a real click (`after-scripts/pin2.mjs`, `after/fixes-2/pin2-fr.json`; "pinned": the whole summary at the drawer's foot, total and Payer in view with the lines scrolled to the top and the end; "reachable": the first and last line, discount toggle, subtotal, total, Payer and wallet each scroll fully into view):
- Pinned and reachable: 320 by 568 (234 px left for the lines), 375 by 667, 390 by 844, 683 by 330 (35 px), 720 by 395 (100 px), 844 by 390 (95 px), 768 by 1024 and 1440 by 900 docked; with the 108 px wallet stand-in (summary 340–379 px), 320 by 568, 375 by 667, 390 by 844, 768 by 1024 and 1440 by 900.
- Not fitting, reachable: 320 by 256 (summary 261 px in 184 px) and, with the stand-in, 320 by 256, 683 by 330, 720 by 395 and 844 by 390. The summary shows its foot, Payer in view without the stand-in; the lines scroll in a 32 px window. At 320 by 256 the total's figure sits cut at the summary's top edge until it's scrolled.
- Resized with the drawer open, 1440 by 900 to 320 by 256, 360 by 225 (400% zoom) and 720 by 450 (200%) and back, with and without the stand-in: the same results as opening fresh at each size.
- Re-renders at 683 by 330 and 320 by 256: applying the code through the drawer's field and + on the first line each re-render with no duplicate IDs and the total matching `/cart.js`; at 683 by 330 the summary grows from 162 to 222 px and stays pinned.

Set aside by the reviewer, kept as noted: removing the last line on the cart page briefly showed the empty state inside the Paper panel until the next morph, because Horizon's empty-cart template keeps the class of the cart it was rendered with: fixed by keying the panel on the lines' table (`after/fixes/empty-remove-fr.json`: the notice never shows framed after a real removal); the drawer still slides under reduced motion (Horizon's behaviour); `templates/cart.json`'s background colour is a template setting, as on the product page.

## References
- `specs/design-language.md`: "Visual design language", "Building the revamp", "Completing the revamp" (T39); `specs/storefront-pages.md`: G28.
- Revision G captures: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-01-39dda4d-theme-revamp-directions/mock/g/after/cart-{fr,en}-{390,1440}.png`.
- Findings on `4e6c37f` (evidence, not instructions), in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/facts-t38-t39.md`:
  - `snippets/cart-summary.liquid`: the subtotal and cart-level discount lines at `:13-42` (rendered only when a cart-level discount applies; the container always stays), `.cart-actions` at `:44-218` (note, discount), the ship-together notice at `:255`, totals at `:226`, checkout at `:258-284`; `blocks/_cart-summary.liquid:36` renders it for the page. The discount button's Gamma mark is at `:158-162`.
  - `snippets/cart-drawer.liquid`: existing mark at `:117`; the drawer is gated to `settings.cart_type == 'drawer'` and not the cart template; the count badge is `.theme-drawer__badge` (`:81-94`; Horizon sizes it in `snippets/theme-drawer-styles.liquid:117-137`); the close button is already restyled at `assets/gamma-branding.css:1139-1159`; width reads `var(--theme-drawer-width, var(--sidebar-width))`.
  - Existing Gamma cart rules: Concrete summary band `assets/gamma-branding.css:742-790`, page summary `:746-773`, total label and value `:792-805`, empty cart `:807-840`, stepper `:1093-1098` (52 px outer height; the inner buttons stay 36 px).
  - Horizon sizes the cart stepper from `--button-size-md` and `--quantity-selector-width` (`snippets/cart-products.liquid:1037-1052`); `--button-size-md` is 36 px (`snippets/theme-styles-variables.liquid:563`).
  - Strings: `content.cart_title`, `accessibility.cart_count`, `content.cart_estimated_total`, `content.checkout` (« Payer »), `accessibility.remove_item`; availability lines are `snippets/gamma-availability-line.liquid`.
  - Churn: `snippets/cart-products.liquid` is the highest (28 commits); `snippets/cart-summary.liquid` 16, `snippets/cart-drawer.liquid` 8.
