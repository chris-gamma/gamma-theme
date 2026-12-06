# Header menu: one underline that follows the pointer (T57)

Status: done
Repository: gamma-theme · Branch: `fix/menu-underline-hover` from current `dev`. The two-line menu (T47) is integrated.
Verified against: `dev` at `34c2cf0`.
Open decisions: None.

## Goal
The menu's 2 px Coal bar sometimes stays on an item the pointer has left, and sometimes shows on two items at once. This branch makes the bar follow the pointer, keyboard focus and the open panel, and nothing else, at every width where Gamma's menu rows show (`.gamma-menu-rows`, from 750 px).

## Background
Reproduced on Gamma-Dev's development theme at `34c2cf0`, 1024 and 1440 px, French, with real pointer input (evidence below).

1. **Stuck bar: row-wide safety boxes.** Horizon gives every active menu link a safety box (`.menu-list__link::after`, `blocks/_header-menu.liquid:365-376`), shown while the pointer moves and hidden 50 ms after it stops (`assets/header-menu.js:177-198`). It's positioned against `.menu-list__trigger`, which only items with a panel have. For the items without one (Promotions, Équipement d'occasion, Service today) the containing block is the header's top row, so with `inset-inline: 0` the box spans the whole row, from 11 px below its top to the header's bottom. Gamma's rule that lifts the box over the second line (`assets/gamma-branding.css`, `.gamma-menu-rows .menu-list__link[data-safety-box='true']::after { z-index: 1 }`) then puts it over every other item. Result: rest on Promotions, glide right across the row, and Promotions keeps its bar and `:hover` the whole way while no other item reacts; only after the pointer pauses does the item under it take over (`path.mjs`, same at 1024 and 1440 px, and from Service leftward along the second line). Without Gamma's z-index, Horizon's box still covers every item before it in the DOM, so Service and Équipement d'occasion stick in plain Horizon too.
2. **Two bars: focus left by a mouse press.** The bar shows on `:focus-within` as well as `:hover`. A mouse press on a link that doesn't navigate (pressed and dragged off, or Ctrl/Cmd-click to a new tab) leaves focus on it, so its bar stays while the pointer opens another item: two bars (`focus.mjs`).
3. **Two bars: the current section.** The current section's bar (`.menu-list__link--active`, `aria-current`) is the same 2 px bar as hover, so hovering another item on, say, `/pages/promotions` shows two identical bars (`focus.mjs`). The header's text underline before the revamp told them apart by thickness; Horizon itself lets the current item step back while another is hovered.

Not reproduced: once at 1024 px, a straight move down from Outils et équipement let Équipement d'occasion below take the menu; a direct repeat (`down.mjs`) logged the box holding Outils on every move. Not tested: Safari, where Horizon's `#reconcilePointerTarget` exists because hover isn't re-evaluated when the box disappears, so a stale `:hover` there can add a second bar.

## Requirements
1. **Safety box only where there's a panel (Q58).** In Gamma's menu rows, an item without a panel has no safety box. An item with a panel keeps its box over the strip under its own item, above the second line while the pointer moves (the purpose of the existing z-index rule), and no wider than its item.
2. **One pointer bar.** At any moment at most one item shows the 2 px bar for pointer or panel state: the item whose panel is open, or else the item under the pointer. Moving across the menu at any speed, the bar moves with the pointer between items without a panel, and to an item with a panel as Horizon's activation already does; leaving the header clears it unless a panel is open and the pointer is on its way to it or in it.
3. **Keyboard focus keeps its bar; mouse focus doesn't.** The focused item shows the 2 px bar when focus came from the keyboard (as `:focus-visible` would show). A mouse press that leaves focus on a menu link or disclosure button adds no bar. Tab, Enter, Escape and the focus ring around an item with a focused disclosure button work as today.
4. **Current section is a 1 px marker (Q57).** The current section's item always shows a 1 px Coal bar in the same place; it becomes the 2 px bar while it's hovered, keyboard-focused or open. With the pointer on another item, the current item shows 1 px and the hovered one 2 px.
5. Unchanged: the bar's position, colour, grow transition and reduced-motion rule; the panels' pointer path (T44) and two-line layout (T47); Horizon's link colours; the phone menu.

## Acceptance criteria
- [x] A1 (R1, R2): `path.mjs` at 1024 and 1440 px, French and English, logs at most one item with the 2 px bar after every move: gliding right from Promotions along the first line, left from Service along the second, and from each panel-less item to its neighbours. No item without a panel ever shows a safety box.
- [x] A2 (R1): the mega menu panels' pointer path still passes: `probe.mjs` (`pointerPath`) and `mega5.mjs` at 768 and 1024 px in both languages, plus a straight move down from each first-line item with a panel into its panel, with the second-line item below never taking the menu (`down.mjs` extended to every such item and five repeats).
- [x] A3 (R3): pressing a menu link and releasing off it, then hovering another item, shows one 2 px bar (`focus.mjs`); Tab through the menu shows the 2 px bar on the focused item and the ring on a focused disclosure button; Enter opens and Escape closes and returns focus, in both languages at 1024 px.
- [x] A4 (R4): on `/pages/promotions` and `/en/pages/promotions`, the current item shows a 1 px bar at rest, 2 px when hovered, and 1 px beside another item's 2 px bar while that one is hovered or open; captures at 768 and 1440 px.
- [x] A5 (R5): `menu-test.mjs megamenu` passes at 1024, 1280 and 1440 px; reduced motion shows no transition on the bar.
- [ ] A6: the A1 run in Playwright's WebKit at 1024 px, French. If WebKit can't run here, record it as not run.
- [x] A7: `npm run check:all` passes.

## Out of scope
- Horizon's other safety-box limits (the box only as wide as the link, recorded under Horizon behaviour in the development plan) and its link colour rules, which still use `:focus-within`.
- `assets/header-menu.js`: the fix shouldn't need to change Horizon's script; if it turns out to, stop and ask.
- The phone menu, the panels' content and the menu's items.

## Decisions
- Q57 (Chris, 2026-12-05): the current section keeps its bar while another item is hovered, drawn at 1 px so it reads as a marker; hover, keyboard focus and the open panel use 2 px.
- Q58 (Chris, 2026-12-05): inside Gamma's menu rows, items without a panel get no safety box. This works around Horizon's row-wide box for those items; it's listed under Horizon behaviour in the development plan and kept through Horizon updates.

## Boundaries
AGENTS.md applies, including its pre-launch allowance.
- Rendered checks run on Gamma-Dev's development theme through the `rendered-check` skill, on port 9293 after the identity check. No Admin or Primary operation is needed.
- Gamma's changes stay in the menu rows' block of `assets/gamma-branding.css`; a change inside a Horizon file needs a `Gamma:` comment and should not be necessary (see Out of scope).

## Checks
- `npm run check:all` (Theme Check with no errors and only the known warnings, types, unit tests, whitespace).
- The evidence folder's `path.mjs`, `focus.mjs` and `down.mjs`, run before the change to confirm the failures and after it to show them gone; the T44 review's `probe.mjs` and `mega5.mjs`; the rendered-check skill's `menu-test.mjs megamenu`.
- Captures for A4 with `shoot.mjs`.

## Steps
1. Rerun `path.mjs` and `focus.mjs` on `dev` to confirm the failures.
2. Limit the safety box to items with a panel (R1) and rerun A1 and A2.
3. Rework the bar's states (R2–R4) and run A3–A5.
4. Run A6 and A7, then update G30's record and the T57 row in the development plan.

## Progress
- Done: step 1 (failures confirmed on `dev`: Service holds the bar gliding to Location; a press on Pièces released off it leaves a second bar; the current item's bar matches hover). Step 2: panel-less items have no box; A1 and A2 pass. Step 3: the bar follows Horizon's active item (`aria-expanded`, which Horizon also sets on the link of an item without a panel), hover only while no item is active, and `:focus-visible`; the current section is 1 px. A1, A3, A4 and A5 pass.
- Step 4: A7 passes on `fed7eff`; G30's record is updated. A6 not run: Playwright has no WebKit here (only Chromium), and installing it wasn't part of the plan. The T57 row changes to integrated in the commit that records the integration.
- Integrated by `2e010f8` after a review against the plan that found no gaps. Remaining: A6 if WebKit is installed.
- Notes: evidence and the probes written for this branch (`path-all.mjs`, `down-all.mjs`, `ppath.mjs`, `mega5-768-1024.mjs`, `focus-current.mjs`, `a4-shots.mjs`, `reduce.mjs`) are in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-05-db45181-menu-underline-hover/`. `probe.mjs` needs a settle step before its first `pointerPath` (`paths-settled.json`): without it the first path fails on `dev` too. Its diagonal paths fail the same way on `dev` (Horizon's link-wide box, out of scope). A4's captures come from `a4-shots.mjs` rather than `shoot.mjs`, which can't hover with real input. `menu-test.mjs megamenu` gives the same results on `dev` and the branch.

## References
- Evidence and probes: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-05-34c2cf0-menu-underline/` (`layout.mjs` for each item's safety-box containing block, `path.mjs`, `focus.mjs`, `down.mjs`).
- T44's pointer-path probes: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/` (`probe.mjs`, `mega5.mjs`).
- The commits that added the box's z-index: `a67125b`, `475befd`.
