# Menu links to the rental site open a new tab (T48)

Status: draft
Repository: gamma-theme · Branch: `feature/menu-rental-new-tab` from current `dev`. It starts after the header menu line-count fix (T47, `fix/header-menu-two-lines`) is integrated.

## Goal
Everywhere else on the storefront the rental site opens in a new tab and says so. In the menu, 41 of the 43 links to it open in the same tab with no cue. On 2026-12-04 Chris chose to have every menu link to the rental site open a new tab, with the rental panel visibly cued (Q52).

## Requirements
1. **Rental links in a new tab (G30, G14, Q52).** These rules cover every link in the header menu and the phone menu whose address is on the rental site for the current language. The site addresses come from Theme settings, matched as the mega menu already matches its note; no address is written in code.
   - Each such link opens in a new tab with `rel="noopener"`.
   - Its accessible name ends with the existing "(new tab)" / « (nouvel onglet) » text (`gamma_store.new_tab`), as the rental note's link does today.
   - The panel shows this visibly: the top-level « Location » item, each rental group heading and the note's link carry the external-link icon the note's link uses today.
   - The links inside the groups carry the hidden text only.
   - In the phone menu, « Location » and the group headings are toggles that open their submenus. There they carry the icon only, with no hidden text, and the links inside follow the rules above.
   - The mobile navigation bar is off (`sections/header-group.json:50`) and isn't covered.

## Acceptance criteria
- [ ] A1 (R1): checked from the page HTML in both languages.
  - Every menu link to the rental site has `target="_blank"`, `rel="noopener"` and the new-tab text in its accessible name.
  - The links are counted per surface (the desktop menu's top level and panels, and the phone menu) and recorded. The review counted 43 in the page HTML on `4e6c37f`, 2 of them opening a new tab.
  - No other menu link changed.
- [ ] A2 (R1): the icon shows on « Location », the rental group headings and the note's link at 1024 and 1440 px, and in the phone menu at 390 px, in both languages.
- [ ] A3 (R1): the panels' pointer and keyboard behaviour is unchanged at 1024 and 1440 px, and the menu still takes two lines where G30 says.
- [ ] A4: `npm run check:all` passes.

## Out of scope
- Links to the rental site outside the menus, which already open a new tab and say so.
- The rental site itself.

## Decisions
- D1 (Q52, Chris, 2026-12-04): every link to the rental site in the menus opens a new tab, and the panel is cued as R1 says.
- D2: The panels' groups and links are Gamma's `snippets/gamma-mega-menu.liquid`. The desktop top-level item is rendered by Horizon's `blocks/_header-menu.liquid:121`, and the phone menu by `snippets/header-drawer.liquid:163-576`. Both already carry marked Gamma edits; the new ones are marked too and listed in README's "Updating Horizon".

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance.
- Rendered checks run on Gamma-Dev's development theme through the `rendered-check` skill, on port 9293 after the identity check. No Admin or Primary operation is needed.
- Clicking a rental link during a check opens the rental site; submit nothing there.
- Impeccable: check `telemetry status` first. Detect, audit, critique, polish, harden and adapt are allowed on the header. Never run init, shape, extract, document, world, live, hooks, pin, the storage verbs, login, health or telemetry on.

## Checks
- `npm run check:all` passes (Theme Check with no errors and only the known Horizon warnings in README.md, types, unit tests, whitespace).
- Links counted from the page HTML of `/` and `/en`; accessible names from the accessibility tree; captures of the icons at 390, 1024 and 1440 px.
- The evidence folder's `probe.mjs` (`pointerPath`) and `mega5.mjs` at 1024 and 1440 px for A3.
- Revamp checks 3 and 8 for the header.

## Steps
1. Count the menu's rental links per surface as they are today.
2. Apply R1 in the panels, the top level and the phone menu; run A1–A3.
3. Finish. Run `npm run check:all`, then update G30's record in the development plan (A4).

## Progress
Not started.

## References
- Review evidence: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-04-4e6c37f-revamp-completion/` (`findings.md` #24; `critique-header/assessment-a.md:87`).
- The note's link is `snippets/gamma-mega-menu.liquid:172-178` (new tab, `icon-external.svg`, `gamma_store.new_tab`), and the rental-site match is at `:71-90`. The group and item links are at `:114`, `:132` and `:143`.
- The desktop top-level links are at `blocks/_header-menu.liquid:121`; `:60` is the mobile navigation bar, which is off.
- The phone menu's links are in `snippets/header-drawer.liquid:163-576`.
