# The filter bar's « Plus » button framed like the filters (T71)

Status: ready
Repository: gamma-theme · Branch: `fix/filter-more-button` from current `dev`
Verified against: `dev` at `1a1cbef` (2026-12-08)
Specs: `specs/products.md`: G39's filters; `specs/design-language.md`: filter controls

## Goal
With the specification filters (T56), the chainsaws collection has eight filters, and at 1440 px the desktop bar shows four of them. Next comes Horizon's « Plus » / "More" button, which opens the filter drawer with the rest. It renders as plain grey paragraph text about 40 × 20 px beside four framed, 52 px, bold filter buttons. The batch's final review found that customers are least likely to notice it, and it hides the specification filters T56 added (evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-08-ad861c3-final-review/snapshots/pages/collection-chainsaws-fr-1440.png`). It fails if the button looks different from the filter buttons, or if Horizon's overflow measuring, the drawer it opens or its keyboard behaviour change.

## Requirements
1. **Same control.** The more button in the horizontal filter bar is framed like the filter summaries in `assets/gamma-branding.css`:
   - the Control border, the card radius, the Tile background;
   - bold 17 px Inter in Coal, 16 px inline padding, `--gamma-buy-control-height` tall;
   - the same hover (Coal border, Concrete) and visible focus.
   Its whole box is the click target. It has no caret, because it opens a dialog, not a dropdown (D1).
2. **Behaviour unchanged.** It opens the filter drawer as today, with `aria-haspopup="dialog"`. It shows only when filters overflow. Horizon's overflow list still measures which filters fit. The label stays Horizon's « Plus » / "More" (`actions.more`).
3. **Horizon changes.** The least invasive way that works, preferring CSS. Light-DOM content in the list's `more` slot is a fallback if the shadow-DOM button can't be styled whole from outside. Any edit inside a Horizon file starts with `Gamma:`, and README's "Updating Horizon" names it.

## Acceptance criteria
- [ ] A1 (R1): at 990, 1280 and 1440 px in French and English on `/collections/chainsaws`, the more button's computed border, radius, background, font, weight, height and padding equal a filter summary's. Its click target covers its whole box (an `elementFromPoint` check at the corners, inset 2 px). Hover and keyboard focus look like a filter summary's. Shown by: computed styles and captures.
- [ ] A2 (R2): click, Enter and Space open the filter drawer, and Escape closes it with focus back on the button. The set of filters shown in the bar at 990, 1280 and 1440 px is the same as on `dev`. The button is absent when every filter fits (a collection with few filters). Shown by: the recorded checks.
- [ ] A3 (R3): read-back of any Horizon edit and the README entry.
- [ ] A4: `npm run check:all` passes.

## Out of scope
- The phone filter bar, the drawer's content, the filters' order, and the label.

## Decisions
- D1: no caret or icon; framing alone makes it read as a control, and a caret would promise a dropdown.

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance. Rendered checks on Gamma-Dev's test themes (ports 9295 and 9296), never port 9292 or Chris's development theme. No Admin change; no Primary operation.

## Checks
- `npm run check:all`.
- `rendered-check` for A1 and A2.

## Steps
1. Style the button and check A1 and A2.
2. README entry if a Horizon file changed, then `npm run check:all`.

## Progress
Not started.
