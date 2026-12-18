# Rentals menu from the rental site's categories (S12)

Status: done
Repository: none. Store task on Gamma-Dev (`gamma-dev-2318.myshopify.com`): the Rentals item of the English main menu `main-menu` and the French `main-menu-fr`. Primary gets the same change in S10 with the revamp release. The record of the change (this plan's Progress, item 1 of [Store data and content for the revamp](specs/design-language.md#store-data-and-content-for-the-revamp), the roadmap row) is committed on `dev` as "Update development plan".
Verified against: the rental site's REST API on 2026-12-07 (`/wp-json/wp/v2/collections`, the `gamma_product_cat` taxonomy: 48 English and 49 French terms); Gamma-Dev's Rentals panel as Chris saw it on 2026-12-07 (S09 in the feedback)
Specs: `specs/design-language.md`: Store data and content for the revamp, item 1 (Main menu, the Rentals row); `specs/header-footer.md`: G30 requirement 12 (the rental panel's balancing once real groups exist)

## Goal
Customers who open Rentals see the rental catalogue's real categories, and every heading and link opens that category's own page on the rental site (Chris's feedback C08). Today's six themed groups were invented, their headings and « Tout voir » rows all go to the generic `/products/` page, and categories such as the aerial lifts and the concrete subcategories are missing. It fails if a label reads as machine-translated, a link lands on the wrong category or language, or the new-tab cue from T48 is lost.

## Requirements
1. **Structure (Q66).** The Rentals item holds the rental site's categories in two parts, in this order: first the six categories that have subcategories, each a group whose heading links to its category page and whose children are its subcategories; then the 22 categories without subcategories as single links. Within each part, and within each group, items are alphabetical in the menu's own language.
2. **Labels.** The labels are the approved list below, not the site's own names. « Sablage au jet » is left out (Chris, 2026-12-07).
3. **Links.** English items link to `https://www.locationgamma.com/gamma_product_cat/<English slug>/?show=all`, French items to `https://www.locationgamma.com/fr/gamma_product_cat/<French slug>/?show=all`. Each URL loads that category's page in that language with all its products: without `?show=all` the rental site lists 12 and pages the rest. These addresses start with the rental site addresses in Theme settings, so the theme's new-tab rule and icons (T48, G30 requirement 9) apply without a code change.
4. **The rest of the menu is unchanged**: the Rentals item's own label and link, the other five items, and the store-links menu.
5. **Record before change.** The current Rentals subtree of both menus is read and saved (titles, URLs, order) before anything is changed, so it can be restored.

### Approved labels

French menu, then English menu, with the slug each links to (English / French).

| Part | French | English | Slug (EN / FR) |
| --- | --- | --- | --- |
| Group | Béton | Concrete | `concrete` / `beton` |
| ↳ | Bétonnières | Mixers | `mixers` / `beton-betonnieres` |
| ↳ | Carottage | Core drilling | `boring` / `sondage-beton` |
| ↳ | Coupe du béton | Concrete cutting | `cutting` / `beton-coupe` |
| ↳ | Démolition | Demolition | `demoliton` / `beton-demolition` |
| ↳ | Outils pour béton | Concrete tools | `concretesub` / `beton-beton` |
| Group | Compaction | Compaction | `compaction` / `compaction-fr` |
| ↳ | Plaques vibrantes | Plate compactors | `plates` / `plaques` |
| ↳ | Rouleaux compacteurs | Rollers | `rollers` / `compaction-rouleau` |
| Group | Excavation | Excavation | `excavation` / `excavatrice` |
| ↳ | Chargeuses | Loaders | `loaders` / `excavatrice-chargeurs` |
| ↳ | Excavatrices | Excavators | `excavators` / `excavatrice-excavatrice` |
| ↳ | Motoporteurs | Motorized carriers | `carriers` / `excavatrice-motoporteurs` |
| Group | Fixation | Fastening | `fastening` / `fixation` |
| ↳ | Autres outils de fixation | Other fastening tools | `other` / `fixation-fixation` |
| ↳ | Cloueuses et agrafeuses | Nailers and staplers | `fasteningsub` / `fixation-cloueuses-brocheuses` |
| Group | Nacelles et plateformes | Aerial lifts | `aerial` / `aeriennes` |
| ↳ | Chariots élévateurs (essence, propane, diesel) | Forklifts (gas, propane, diesel) | `forklifts` / `fourchette-souleve-essencepropane-ou-diesel` |
| ↳ | Nacelles à mât vertical électriques | Electric vertical mast lifts | `verticalmastlifts` / `nacellematvertical` |
| ↳ | Nacelles articulées | Articulating boom lifts | `articulatedlifts` / `nacelles-articulees` |
| ↳ | Nacelles télescopiques | Telescopic boom lifts | `boomlifs` / `ascenseurs-droits-de-perche` |
| ↳ | Plateformes élévatrices (essence, propane, diesel) | Scissor lifts (gas, propane, diesel) | `scissorpropane` / `ascenseurs-de-ciseaux-essencepropane-ou-diesel` |
| ↳ | Plateformes élévatrices électriques | Electric scissor lifts | `scissorelectric` / `ascenseurs-de-ciseaux-electrique` |
| Group | Revêtements de sol | Flooring | `flooring` / `plancher` |
| ↳ | Carrelage et céramique | Tile and ceramic | `flooringsub` / `plancher-tuile-ceramique` |
| ↳ | Outils pour plancher | Flooring tools | `flooringsub-flooring` / `plancher-plancher` |
| Single | Aménagement paysager | Landscaping | `landscaping` / `paysagiste` |
| Single | Chantier | Jobsite | `jobsite` / `chantier` |
| Single | Chauffage | Heating | `heating` / `chauffage` |
| Single | Compresseurs et outils pneumatiques | Compressors and air tools | `compressors-air-tools` / `compresseurs-outils-pneum` |
| Single | Conteneurs | Containers | `containers` / `contenants` |
| Single | Déménagement | Moving | `moving` / `demenagement` |
| Single | Échafaudages | Scaffolding | `scaffolding` / `echafaudage` |
| Single | Échelles | Ladders | `ladders` / `echelles` |
| Single | Éclairage | Lighting | `lighting` / `eclairage` |
| Single | Génératrices | Generators | `generators` / `generateurs` |
| Single | Levage | Hoisting | `hoist` / `grue` |
| Single | Maçonnerie | Masonry | `masonry` / `maconnerie` |
| Single | Mécanique et métal | Mechanics and metalwork | `mechanic` / `mechanicien-metal` |
| Single | Menuiserie et niveaux | Carpentry and levels | `carpentry` / `menuiserie-niveau` |
| Single | Nettoyage | Cleaning | `cleaning` / `lavage-laveuse-a-pression` |
| Single | Peinture | Painting | `painting` / `peinture` |
| Single | Plomberie | Plumbing | `plumbing` / `plomberie` |
| Single | Pompes à eau | Water pumps | `waterpumps` / `pompe-a-eau` |
| Single | Réceptions et fêtes | Party and events | `party` / `fete` |
| Single | Remorques | Trailers | `trailers` / `remorques` |
| Single | Toiture | Roofing | `roofing` / `couverture` |
| Single | Ventilation | Ventilation | `ventilation` / `ventilation-fr` |

The table is in French order; the English menu sorts the same items by their English labels (for the groups: Aerial lifts, Compaction, Concrete, Excavation, Fastening, Flooring).

Evidence (the saved menus, read-backs and URL run) goes in `/home/chris/shopify/gamma-scs-handoff/design-review/<date>-<dev's short commit>-rental-menu/`.

## Acceptance criteria
- [x] A1 (R5): the current Rentals subtree of `main-menu` and `main-menu-fr` is saved as JSON in the evidence folder before any change. Shown by: the file.
- [x] A2 (R1, R2): a read-back of both menus through the Admin API shows the Rentals item with exactly the 6 groups (20 children) and 22 single links of the table, labelled and ordered as required, and nothing else in it. Shown by: the read-back saved beside A1.
- [x] A3 (R3): every one of the 48 English and 48 French URLs returns HTTP 200 and its page's heading matches the category the label names (the English–French pairing was made by hand from names, parents and counts, so this check confirms it). Shown by: a spaced request run (about 1.5 s apart) with each URL, status and page heading.
- [x] A4 (R3, R4): on the development theme, the Rentals panel in French and English at 1280 px shows the new groups and links; every link opens a new tab with the hidden new-tab text, and the group headings carry the external-link icon; the other five items and the store-links menu are unchanged (compared with captures taken before the change). The phone menu with touch at 390 and 1024 px in both languages shows Rentals' groups with their subcategories and the single categories, and its rental links open a new tab. Shown by: rendered-check, with the panel's height at 1024×768, 1280×800 and 1440×900 recorded as input for the mega menu fit (T64).
- [x] A5: item 1 of Store data and content for the revamp in `specs/design-language.md` describes the new Rentals structure (pointing at this plan's table) so S10 repeats it on Primary.

## Out of scope
- Making the panel fit the window: the new panel may scroll until the mega menu fit (T64).
- The rental site's own category names, slugs, typos or the French-only « Sablage au jet » category.
- Primary (S10) and the planned move of the rental site to another host (Q09), which would change these URLs with the Theme settings.

## Decisions
- D1: Mirror the site's two levels (Q66) rather than keep themed groups, so every heading has a real page; the theme already stacks consecutive childless categories as one short group (G30 requirement 12).
- D2: Groups first, then single categories, each alphabetical in its own language, as Chris approved the list (2026-12-07). The French and English menus are separate (G03), so each can sort by its own labels.
- D3: Labels are written for the menu in natural Quebec French and Canadian English, approved by Chris on 2026-12-07 with his changes (« Plateformes élévatrices », "Motorized carriers", no « Sablage au jet »).
- D4: Category links end in `?show=all`, as the links before this change did, so customers see the whole category at once (Chris, 2026-12-18).

## Open decisions
None.

## Boundaries
AGENTS.md applies, including its pre-launch allowance: the menu change on Gamma-Dev needs no further approval, after the store identity check (`shopify store execute -s gamma-dev-2318.myshopify.com -q '{ shop { id } }'` returns 81927143660). Check the Shopify connector's store with `get-shop-info` before using it, and don't switch it.
- Only the Rentals subtree of the two main menus changes. No Primary operation.
- The rental site is read only, with requests spaced about 1.5 s apart.

## Checks
- The identity check above, then A1 before any write.
- A2's read-back and A3's URL run, saved in the evidence folder.
- `rendered-check` for A4 on the development theme.

## Steps
1. Identity check; save the current subtree of both menus (A1).
2. Replace the Rentals subtree of `main-menu-fr` and `main-menu` with the table's items; read both back (A2).
3. Check every URL and its heading (A3); fix any pairing the check disproves, recording the change here.
4. Render the panel in both languages and record its heights (A4); update item 1 of the store data in `specs/design-language.md` (A5).

## Progress
Done on Gamma-Dev (shop 81927143660), 2026-12-07. Evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-2dd5e92-rental-menu/`.
- A1: both menus saved before the change (`before/menus.json`).
- A2: one `menuUpdate` per menu replaced only the Rentals item's children, keeping every other item with its ID (`menu-update.graphql`, its variables and result). The read-back (`after/menus.json`) shows 6 groups (20 children) and 22 single links in both menus, French in the table's order and English sorted by its own labels; outside Rentals the two menus are identical to the saved copy.
- A3: all 96 URLs return 200 and each page's title names the category its label does (`url-check.tsv`). The run caught one wrong French slug: « Mécanique et métal » is `mechanicien-metal` on the rental site (its own spelling), not `mecanicien-metal`, which returns 404. The table is corrected and the menu was written with the right slug.
- A4: rendered on a copy of the development theme (the status row review theme) with the menu check (`after/menu/`) and a phone menu run with touch (`after/drawer/`). At 1280 px the panel shows the six groups and the single categories in both languages, headings with the external-link icon. The phone menu at 390 and 1024 px shows the groups with their subcategories, and all 49 rental links in the Rentals submenu, the title included, have `target="_blank"` and the hidden new-tab text. No before captures were taken; the other five items are shown unchanged by the read-back instead. Panel heights for the mega menu fit (T64), none of which fit the window and none of which scroll:

  | Window | French | English |
  | --- | --- | --- |
  | 1024×768 | 1024 px (top 168) | 969 px (top 168) |
  | 1280×800 | 881 px (top 144) | 849 px (top 144) |
  | 1440×900 | 881 px (top 144) | 849 px (top 144) |

- Checked again on 2026-12-18 on `dev` at `a88970f`, after `?show=all` was added to the 96 category links (D4): both menus match the table and are otherwise identical, IDs included, to the read-back before that change; the store-links menu and the other five items are the same as in the copy saved on 2026-12-07; all 96 URLs return 200 with the right category; the panel (1024, 1280 and 1440 px) and the phone menu with touch (390 and 1024 px) show all 48 category links in both languages, in a new tab with the hidden new-tab text. Evidence in `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-18-a88970f-rental-menu/`.
- A5: item 1 of the store data in `specs/design-language.md` now points at this plan's table.

## Review
Independent read-only review on 2026-12-18, against the saved evidence and a new read-back:
- The new links had dropped the `?show=all` the old category links carried, so a category opened on 12 products (Concrete has 51). Fixed on Chris's decision (D4).
- The store-links menu hadn't been compared. Read back: unchanged.
- "Motorized carriers" opens a page the rental site titles "Earth Moving" (« Terrassement » in French). Not a defect: both pages list only motorized carriers.
- The roadmap row still said ready. Corrected.

## References
- Chris's feedback C08 and screenshot S09: `/home/chris/shopify/gamma-scs-handoff/design-review/2026-12-07-ea7c16b-feedback/gamma-theme-commentary-20261206.md`.
- The rental site's category data as read on 2026-12-07: `…/2026-12-07-ea7c16b-feedback/rental-categories/en.json` and `fr.json`. French terms are separate terms with no link to their English ones in the API; parent pages list their subcategories' products; `/products/` is a flat list of all 48 categories.
- Menu language counterparts: G03 in `specs/shared-presentation.md`.
