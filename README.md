# Location Gamma theme

`gamma-theme` is Location Gamma's Shopify storefront theme, based on Shopify Horizon 4.5.0.

It keeps Horizon's core storefront features and adds Gamma's customizations, with English and French translations. Liquid, CSS and JavaScript are used directly, with no build step.

## Getting started

Use Node 24.23.0 (see `.nvmrc`) and npm 11.21.3. From the repository root, install the pinned tools:

```sh
npm ci --ignore-scripts
```

This installs Shopify CLI and TypeScript for local checks. In VS Code, accept the prompt to use the workspace TypeScript.

Coding agents use a local [Repowise](https://docs.repowise.dev) index of the repository. With Repowise installed (`uv tool install repowise --with fastembed`), build it once per checkout:

```sh
repowise init --yes --no-prose --no-agents --no-claude-md --no-distill-hook
repowise config set editor_setup false
git checkout -- .github/copilot-instructions.md
repowise reindex --embedder fastembed
```

This indexes without a model, connects the agents and installs a post-commit hook that keeps the index current. Turning off `editor_setup` stops updates from rewriting the agent instruction files; `AGENTS.md` covers Repowise for every agent.

## Checking changes

Run the full check before merging:

```sh
npm run check:all
```

This runs Theme Check, JavaScript type checking, the unit tests and whitespace checks on staged and unstaged changes. The checks also run individually:

| Command | Purpose |
| --- | --- |
| `npm run check` | Check Liquid, theme structure and Shopify conventions |
| `npm run check:json` | Get Theme Check results as JSON |
| `npm run check:js` | Check JavaScript types without generating files |
| `npm run check:js:watch` | Recheck JavaScript as you edit |
| `npm test` | Run the unit tests with Node's test runner |

Unit tests in `tests/` cover exported functions in Gamma's JavaScript that don't render. `tests/setup.mjs` lets Node load modules from `assets/`: `@theme/*` imports resolve to the stubs in `tests/stubs/`, and custom element registration does nothing. Node has no DOM, so the tests stub what they need, such as `fetch`.

The known Horizon warnings are the ones Theme Check also reports on Horizon's own release. They change with the Shopify CLI version, so check that release with the same CLI; a warning Horizon doesn't have is new:

```sh
dir=$(mktemp -d) && git archive vendor/horizon-v4.5.0 | tar -x -C "$dir"
npx shopify theme check --no-input --path "$dir"
```

Gamma's localized media filtering raises the complexity of `snippets/product-media-gallery-content.liquid` from Horizon's 125 to 130. The phone menu's rental links raise the complexity of `snippets/header-drawer.liquid` from 120 to 126.

Local checks don't replace testing in the storefront and theme editor. Confirm the target store and theme before any upload or deployment; `shopify theme dev` uploads a development theme.

## Map previews

The Map block's static images are generated from its uMap maps. On a branch connected to a Shopify theme through GitHub (for example `dev`, connected to `gamma-theme/dev`), run from the repository root:

```sh
node scripts/generate-map-previews.mjs
```

The script finds the theme named after the repository and branch on the default Shopify CLI environment's store and reads its Map blocks without changing anything. It saves a lossless PNG of each map at three times the block's display size in `docs/map_previews/`, named after the placement and size (for example `carte-pied-de-page-180x180.png`). Use `--environment <name>` for another store, `--theme <name or ID>` from another branch and `--dry-run` to list previews without capturing them. It needs Node 22+, Shopify CLI access to the store and Chrome, Chromium or Edge (set `CHROME_PATH` if not found). Upload the files to Shopify Files and select them in each Map block. Run it again after changing a map's view on uMap or a block's maximum width or aspect ratios.

## Development workflow

Use `dev` for ongoing work and keep `main` for releases. Keep changes focused and run the local checks before merging. Use the repository's configured commit identity and signing settings.

Preserve merchant settings, translations and working Horizon behaviour. Record meaningful Gamma changes in [CHANGELOG.md](CHANGELOG.md). The [roadmap](.agents/plans/roadmap.md), the specs and the decisions log are in `.agents/plans/`. [AGENTS.md](AGENTS.md) has the instructions for coding assistants.

Push with `git push origin dev`. The `upstream` remote is only for pulling Horizon updates; pushes to it are blocked locally.

## Checks on GitHub

`.github/workflows/checks.yml` runs Theme Check, the JavaScript types, the unit tests and `git diff --check` over the pushed commits on every push (except to `main`, `live` and `live-pilot`, which the release workflow checks) and on pull requests. Theme Check fails on errors and lists warnings without failing. The workflows use no secrets, and their actions are pinned to full commit SHAs; update the SHA and its version comment together.

## Releases

`dev` collects integrated work and `main` holds releases. Shopify's GitHub integration connects the `live` branch to the published theme of both the production and the development store. Pushes to `dev` and other branches never reach it.

To release:

1. On `dev`, rename the CHANGELOG's Unreleased heading to the new version, such as `## 1.2.0 - 2027-03-04`, and add a new Unreleased heading.
2. Preview the release candidate as an unpublished theme on the production store.
3. Open a pull request from `dev` to `main` and wait for its checks.
4. Merge it locally, sign a version tag and push both:

   ```sh
   git switch main
   git merge --no-ff dev
   git tag -s v1.2.0 -m v1.2.0
   git push origin main v1.2.0
   ```

   The push marks the pull request merged.

The push to `main` starts `.github/workflows/release.yml`. It runs the checks, then replaces `live` with `main`, and Shopify syncs the live theme. If `live` has admin changes that haven't been reviewed, it stops, leaves `live` and the theme unchanged and comments on the admin-changes issue. It pushes with the workflow's own token and `--force-with-lease`, so a Shopify commit during the run makes it fail safely. GitHub doesn't let that token push changes to workflow files, so a release that adds or changes a file in `.github/workflows/` stops after the guard and puts the exact `git push --force-with-lease` command in the run's summary. Run it yourself, then re-run the release: it finds `live` at `main`, closes the issue and checks the storefront. Afterwards it closes the issue and checks that `/` and `/en` load without a Liquid error. A failed sync shows only in Admin, under the theme's **View logs**.

### Admin changes on `live`

Theme editor and code editor saves on the live theme take effect at once and arrive on `live` as Shopify's commits. `.github/workflows/admin-changes.yml` keeps one open issue, "Admin changes on live", with the compare link, the commits and the changed files grouped as theme editor (`templates/`, `sections/*.json`, `config/settings_data.json`), theme content (`locales/`) and code. Each new batch adds a comment. `git diff $(git merge-base origin/main origin/live) origin/live` is always the set not yet reviewed.

From launch the merchant owns `templates/*.json`, `sections/*.json` and `config/settings_data.json`; change them on a branch only where a schema change requires it. A branch that renames or removes a setting, block or section names the content that has to move, and the review moves it.

### Reviewing admin changes

Before a release, when `live` has admin changes:

1. `git fetch origin`, then read the log and diff from `$(git merge-base origin/main origin/live)` to `origin/live`.
2. Start a `chore/live-edits-<date>` branch from `dev`.
3. Apply the changes with `git diff <base> origin/live | git apply --3way`. Edits to different parts of a file merge; edits to the same lines stop as conflicts. The merge is textual, so a clean result can still be wrong JSON content: read it.
4. Move content onto any renamed settings, blocks or sections, commit in plain signed steps (such as "Update home page from the live theme editor"), run `npm run check:all` and preview the result.
5. Tag the reviewed head: `git tag -s live-reviewed/<date> origin/live`, then `git push origin live-reviewed/<date>`. The tag records the review up to that commit, including changes deliberately left out, and keeps Shopify's commits reachable after `live` is replaced.
6. Integrate the branch into `dev` and release.

The release accepts `live` only if it has no commits since the last release, or if its head is the commit of the newest `live-reviewed/` tag and GitHub verifies that tag's signature for an address in the `LIVE_REVIEWER_EMAILS` variable. A save after the tag blocks the release until it is reviewed too.

### Repository settings

- Variables: `LIVE_RELEASES` set to `on` lets a push to `main` release to `live`; until then, run the release workflow by hand for `live-pilot`. `LIVE_REVIEWER_EMAILS` lists the addresses whose signed review tags are accepted, comma-separated. `STOREFRONT_URL` is the address the release checks.
- A ruleset on `live` blocks its deletion, with the admin role as its only bypass. It doesn't restrict updates: GitHub doesn't accept GitHub Actions as a bypass on a personal-account repository, and the release guard and the review tags already keep admin changes from being lost.
- If a ruleset on `main` requires pull requests, give the maintainer a bypass, so the local merge can be pushed.

## Updating Horizon

Pick a verified stable release from [Shopify Horizon](https://github.com/Shopify/horizon), read its release notes and merge it, keeping upstream history and Gamma's customizations. Upstream `main` isn't necessarily stable. Leave existing vendor tags alone.

After each update, check the Gamma changes inside Horizon's own files against the new release. `snippets/gamma-card-variant.liquid` supplies the variant on promotion pages; the product card's block and snippet, gallery, title, price, Quick Add and swatches each carry a marked Gamma addition that does nothing elsewhere. Check that a card limited to one variant still shows its image, price, badges and link, names the variant under its price and in the link's accessible name, and adds it from Quick Add. The card gallery also gives campaign cards (those whose closest context is an offer group) the collection grid's image sizes and lazy loading. Search: `snippets/resource-card.liquid` lists a dialog result's sale price first, `sections/predictive-search.liquid` and `blocks/_search-input.liquid` render empty states as Gamma notices, and `sections/search-header.liquid` makes the page heading an `h1`. `sections/main-collection-list.liquid` skips hidden eligibility collections without counting them toward its limit. `assets/gamma-branding.css` turns hovered or focused card gallery arrows Gamma Red by replacing the `slideshow-arrows` difference blend and the arrows' button colour transition, and lists Horizon's `arrowsSlideIn` animation by name beside its own. It replaces `.card-hover-effect-subtle-zoom` with a zoom of the inner image, because `.product-grid__card` and `.collection-card__inner` clip the scaled tile, and gives collection card titles room below their last line, because `.collection-card__inner` clips them. On the product page between 750 and 989px it shows the grid gallery's `slideshow-component` and its `desktop:hidden` phone controls in place of `.media-gallery__grid`, overriding Horizon's switch at 750px in `snippets/product-media-gallery-content.liquid` and `snippets/product-media-gallery-content-styles.liquid`; the gallery snippet's marked Gamma change gives the slides a single-column image size at those widths. Check those selectors and the clipping still match. `snippets/cart-products.liquid` sets a cart line's detail text size on the cell instead of Horizon's `.cart-items__details *` rule; drop that if Horizon fixes the rule. `snippets/quick-add-modal.liquid` loads the availability and promotion notice and key specification modules, because Quick Add morphs product HTML into its dialog without running the scripts inside it; check that Horizon still does. In the cart, `snippets/cart-products.liquid` gives drawer lines the image's own ratio and, with an empty-cart menu chosen, renders its notice in place of the continue-shopping button; `snippets/cart-summary.liquid` makes the discount button secondary; and `blocks/_cart-summary.liquid` and `snippets/cart-drawer.liquid` give the summaries `gamma-tokens`. `assets/gamma-branding.css` draws the summary panel on `.cart-summary__inner` and the drawer band on `.cart-drawer__summary` without Horizon's mask, drops the rule above `.cart-actions` inside them, stacks `.cart-page__summary` below the lines from 750 to 989px and visually hides the empty cart's heading when the notice repeats it; check those selectors still match. For controls, `assets/gamma-branding.css` fades the dimming of `.facets__summary`, puts the cart discount's button inside its field by restyling `.cart-discount__form`, `.cart-discount__input` and `.cart-discount__button`, and draws the focus ring of a field with its button inside around the whole field; check they still apply. `snippets/stylesheets.liquid` loads Gamma's stylesheets after `base.css` and renders `snippets/gamma-tokens.liquid` and `snippets/gamma-font-fallbacks.liquid`. The fallbacks snippet declares local faces sized to the web fonts' metrics and sets Horizon's `--font-body--family`, `--font-subheading--family`, `--font-heading--family` and `--font-accent--family` again with those faces between the web font and its fallback families, so check `snippets/theme-styles-variables.liquid` still builds those variables from the font's family and `fallback_families`, and that Horizon adds no font preload of its own; a font chosen in the settings without an entry in the snippet keeps Horizon's stack; `assets/gamma-branding.css` aliases Horizon's font, colour, spacing and badge variables, so check they still exist and that notices, badges and campaign headings keep their sizes.

The shared tokens override Horizon's `--style-border-radius-xs`, `--style-border-radius-sm`, `--style-border-radius-md`, `--style-border-radius-lg`, `--focus-outline-width`, `--focus-outline-offset`, and `--line-height--body-normal` with `:root:root`. Check Horizon's `--badge-rectangle-padding-block`, `--badge-rectangle-padding-inline`, heading preset families and weights, `--font-paragraph--size`, `--color-background` and `--color-foreground-muted`. The square media selectors are `.card-gallery`, `.collection-card:not(.collection-card--image-bg) .collection-card__image`, `.predictive-search-results__card--product .resource-card__media` and `.cart-items__media-container`. The figure rules use `.price`, `.cart-items__price` and `.cart-total`. The running-text link rule uses `.text-block` and `.rte` and excludes `.button` and `.button-secondary`.

The shared control rules use `.button`, `.button-secondary`, `.button-unstyled`, `.product-details`, `.product-form-buttons`, `.quick-add-modal`, `.shopify-payment-button__button`, `.variant-option`, `.variant-option__button-label`, `.variant-option__button-label--has-swatch`, `.variant-option__select-wrapper`, `.quantity-selector` with `.quantity-minus` and `.quantity-plus`, `.facets .facets__summary`, `.field .field__input` and `.contact-form__input`, and the `theme-drawer` element with `.theme-drawer__close-button` or `.quick-add-modal__close`. Check `--input-box-shadow-focus`, `--color-input-border`, `--color-variant-hover-background` and `--color-variant-hover-border`.

Check `.product__pickup-availabilities .pickup-availability__row` for the framed pickup panel and `.product-badges .product-badges__badge` for the shared badge type.

The product page's buy box is the details group's own settings plus `assets/gamma-branding.css`'s top edge on `.product-information .product-details > .group-block` and its phone padding on `.product-information.section--page-width .product-details > .group-block.group-block`, one class above `blocks/_product-details.liquid`'s rule that drops the inline padding; the title and price sizes go through `--font-h3--size` on `.text-block.h3:has(> h1)` and `--font-h4--size` on `product-price.text-block.h4` inside `.product-details` and `.quick-add-modal__content`. From 990px the grid gallery takes five columns on `media-gallery.media-gallery--grid .media-gallery__grid` with framed `.product-media-container` tiles, the first across them all; below that the `slideshow-component` is one framed tile. The sticky bar's price is styled on `sticky-add-to-cart .sticky-add-to-cart__price`, above `sections/product-information.liquid`'s own rules, and its `.sticky-add-to-cart__button` keeps Horizon's `button` class. `blocks/gamma-product-details.liquid` is a section block of the product information section, so it relies on `snippets/product-information-content.liquid` rendering `additional_blocks` after its grid and outside `product-component`; `assets/product-information-accordion.js` then takes the section's `product-component` as its owner, and `assets/variant-picker.js` looks for the accordions in that section. Quick Add copies the page's `[data-product-grid-content]` into its dialog, so the key specifications go with the buy box; in the desktop dialog Horizon hides all but an allow-list of the details with `!important`; `blocks/gamma-key-specifications.liquid` shows its block again with `!important` on `.quick-add-modal__content .product-details.product-details`, so check the allow-list's selector and specificity. On phones `assets/quick-add.js` keeps only the title, price, picker and form, so the key specifications don't show there.

On the product page and in Quick Add, `assets/variant-picker.js` carries marked Gamma selection recovery. It checks each variant response against the requested options and product and updates the URL only after that; when a response fails or doesn't match, it restores the last confirmed selection and shows the status and reload link that `snippets/variant-main-picker.liquid` renders, unless the product information accordions in the product component's section show it. Horizon's original fetch is `#fetchNativeSection`, which product cards still use. `assets/product-form.js` treats a restored or unrecoverable selection as no variant, sends `sections_url` with the current path so cart sections render in the storefront language, and prefers the server-rendered variant image; the picker snippet also drops variant-image swatches marked for the other language. Compare Horizon's `variantChanged`, `fetchUpdatedSection` and connect and disconnect handling with these changes, and check that a failed selection restores the picker and leaves Add to cart on the confirmed variant.

`blocks/_product-card.liquid` passes `gamma_card` so `snippets/product-card.liquid` adds the `gamma-product-card` class, and it and `blocks/_product-card-group.liquid` allow the status block. Quick Add stays where Horizon renders it, in the card gallery. Its CSS uses `.product-grid__card`, `.card-gallery`, `.product-media-container.media-fit`, `.product-card-gallery__title-placeholder` and `.title-text`, `ref="productTitleLink"`, `.text-block`, `.text-block` with the generated card specification ID class, `product-price`, `ref="priceContainer"`, `.compare-at-price`, `.unit-price`, `.svg-wrapper`, `.quick-add__button` with Horizon's `--quick-add-collapsed-width` and `--quick-add-icon-width`, `--product-grid-gap`, `--resource-list-row-gap` and `--padding-block-start`, `--padding-block-end`, `--padding-inline-start`, `--padding-inline-end`. Check the native desktop and mobile visibility, Add and Choose buttons, and add confirmation. The card blocks in the presets of `sections/product-list.liquid` (grid, carousel and editorial) and `sections/product-recommendations.liquid` carry the templates' card plate and status block, marked in their settings; keep them matching the cards in `templates/*.json`.

The phone promotion carousel retains Horizon's `.resource-list__carousel` and `.resource-list__slide` and overrides `--resource-list-column-gap`, `--gutter-slide-width` and `--slide-width`. Check it still shows two complete cards and wraps focus as the carousel scrolls.

Card rows use subgrid on the standard `.product-grid[product-grid-view="default"]`, `.resource-list--grid` and the campaign grid with their immediate item wrappers. Check that the image, title and price line up and that the Zoom out and carousel layouts keep their native item structure. The spacing uses `--product-card-gap` and the zoom-out heading uses `.product-grid-view-zoom-out--details`. Collection card titles in the h4 preset set `--font-h4--size` and `--font-h4--line-height` on `.collection-card .text-block.h4`.

On collection and search pages, `assets/gamma-branding.css` widens Horizon's medium card size to columns of at least 280 px from 750 px by setting `--product-grid-columns-desktop` on `.product-grid--grid[data-product-card-size='medium']`, leaving zoom-out (`product-grid-view='zoom-out'`) and the other sizes alone, and gives the collection list page's cards the same minimum through `grid-template-columns` on `.resource-list--grid` inside `main[data-template^='list-collections']`, which overrides that section's inline `--resource-list-columns`. The filter controls frame `.facets__summary` in the horizontal, vertical and drawer layouts and `.sorting-filter__container` in the drawer, and hide the `::before` dividers on `.facets__item` and `.sorting-filter` in the drawer and vertical layouts with a doubled `.facets.facets` that outranks Horizon's rules; pagination sets `--pagination-size`, `--pagination-inset` and `--pagination-radius` on `.pagination` and styles `.pagination__link`, and wraps `.pagination__list` below 750px; collection cards are framed through `.collection-card.border-style`, except those whose inline style from `snippets/border-override.liquid` has `--border-style: none`, the match Horizon's `snippets/accordion-styles.liquid` uses. `templates/list-collections.json` gives the collection card a solid 1 px border in the palette's Frame with a 2 px radius, a square image, four columns and 20 px gaps; keep those values when Horizon changes the template. `snippets/overflow-list.liquid` carries a marked change that names the More button's `more-button` part, so the horizontal filter bar can frame it like a filter through `.facets--horizontal .facets__overflow-list::part(more-button)`; check that the button keeps the part and still opens the drawer from the `more` slot's `on:click`. Check those selectors and variables still exist and that the grid's column count follows the card size setting.

In the search dialog, `assets/gamma-branding.css` turns `.predictive-search-results__card--product` results into framed tiles from 750px and rows below it, sets `--resource-card-aspect-ratio` on `.resource-card__image` and `.resource-card__image-placeholder` (Horizon sets it inline on `.resource-card__media`), positions `.resource-card__media` so the absolutely placed `.resource-card__image--secondary` hover image stays in the tile, cancels the item's hover and selection padding, fill and outline with a rule above Horizon's nested one in `snippets/predictive-search-styles.liquid`, draws selection for the `keyboard-focus` class with `aria-selected` and for a focused `.resource-card__link`, and stops `.predictive-search__reset-button` shrinking below its text. `snippets/gamma-rental-search.liquid` restyles the rental link's `.predictive-search-results__pill` as a secondary button over Horizon's pill state. In `locales/en.default.json`, Gamma uses curly quotes in `accessibility.search_results_count`, `search_results_no_results`, `search_suggestions_available` and `content.search_results_no_results` and `search_results_no_results_check_spelling`; keep them when Horizon's English changes.

The ad band (`sections/gamma-ad-band.liquid` and `blocks/_gamma-ad.liquid`, which render `snippets/gamma-ad-plate.liquid` and take `blocks/_gamma-ad-heading.liquid`) reuses Horizon's `text` and `button` blocks, the `spacing-style` snippet for its padding and the `contrast-override` snippet for its background and text colours on the stage's `color-custom-<section id>` class, which sets `--color` and `--color-background`. Its copy styles Horizon's blocks as direct children: the text block through `.text-block` with `.rte` or `.paragraph`, `--text-align-default`, `--font-paragraph--size` and `--font-paragraph--line-height`, and the button block's link through `.button`, `.button-secondary`, `.button-custom` and `.button-unstyled`, which Horizon lays out as a grid; the 18 px arrow is a mask on its `::after`. The art's image passes `object-position: inherit` to `image_tag`, as `snippets/image.liquid` does, so the picture can carry each device's focal point. Check that both blocks still render without a wrapper and the button without an icon, and that `image_tag` still lets that style replace the Admin focal point.

The home page's split hero, `sections/gamma-split-hero.liquid`, lays out Horizon's `.section` grid with `--full-page-grid-margin`, `--full-page-grid-central-column-width` and `--full-page-grid-with-margins`, paints its ground with `.section-background` and the `contrast-override` snippet, pads its text and, with an ad, the ad's wrapper (`blocks/_gamma-ad.liquid` as a static block) with the `spacing-style` snippet, overriding `.spacing-style`'s block padding on that wrapper, and sizes the `text` block's heading through `.text-block.h1`; check those still exist. The home doors (`blocks/gamma-door.liquid`) sit in Horizon's `section`: they take a third of its `.section-content-wrapper` each through its `--gap`, and stack 12 px apart on phones by setting that wrapper's `gap` when it holds a door, and zoom their image on hover under the body's `card-hover-effect-subtle-zoom` class with `--hover-subtle-zoom-amount`, as product cards do; check the classes and variables still exist. Check the hero search control on `.hero` and `.gamma-split-hero` and the square dialog shells (`.dialog-modal`, `.dialog-drawer`, `.theme-drawer__dialog`). The shared panel shadow overrides `--shadow-drawer` and `--shadow-popover` only when each native shadow setting is enabled.

The header carries seven marked changes. With Theme settings > Header > menu rows on, `blocks/_header-menu.liquid` renders the top-level items as a plain `<ul>` that keeps `ref="overflowMenu"` instead of `overflow-list`, and drops the More item; `assets/header-menu.js` lists that ref in `requiredRefs` and reaches the overflow list only through optional chaining, so check both still hold and that hovering, Enter, Escape and the touch drawer still work. The same block renders `snippets/gamma-mega-menu.liquid` instead of `snippets/mega-menu-list.liquid` for text menus. `sections/header.liquid` renders `snippets/gamma-header-search.liquid` in its search capture, with two Gamma settings in its schema, and `snippets/header-drawer.liquid` renders the store links at the drawer's foot and keeps the drawer's language select on while the header's `show_language` is off. Menu links to the rental site open a new tab with hidden new-tab text: `blocks/_header-menu.liquid` works out both languages' rental addresses, marks the top-level link with `snippets/gamma-menu-external.liquid`'s icon and passes the addresses to the mega menu and to `snippets/header-drawer.liquid`. The drawer marks its links only in the three-level layout: the submenu toggle gets the icon alone, and its title and childless groups the icon and text; with the accordion off, group headings get the icon and text and the links under them the text, while with it on they aren't marked. `assets/header-menu.js` carries a marked wait: with the menu on two lines and no panel open or just left, an item below the first line opens its panel only once the pointer has stayed on it for `HOVER_COMMIT_DELAY_MS`, so a pointer leaving the header downward doesn't open it; compare Horizon's `activate`, `deactivate` and `disconnectedCallback` with it. `assets/gamma-branding.css` lays out `#header-component .header__columns` through Horizon's `--header-left`, `--header-center`, `--header-right`, `--padding-block-start` and `--padding-block-end`, sizes `.header-logo__image`, centres `header-menu .header-menu__inner`, styles `.menu-list`, `.menu-list__list-item`, `.menu-list__link`, `.menu-list__link-title`, `.menu-list__disclosure` and `.menu-list__submenu`, caps `.menu-list__submenu-inner`'s `max-height` at the window less `--header-height` and the status row's 40px (Horizon's `--header-group-height` drops the status row when only the header changes height), gives it focus-ring `scroll-padding-block` and, around Gamma's text panels, sets Horizon's `--submenu-padding-block-start` and `--submenu-padding-block-end` to 0, lifts Horizon's pointer safety box (`.menu-list__link::after` while `data-safety-box='true'`, sized by `--box-height` in `assets/header-menu.js`) above the second menu line, squares `.cart-bubble` and `.cart-bubble__background`, and restyles the drawer's `.menu-drawer__menu-item--mainlist`, `--parent`, `--child`, `.menu-drawer__close-button`, `.menu-drawer__back-button`, `.menu-drawer__title`, `.menu-drawer__menu--childlist`, `--grandchildlist` and `.localization-form__select`. The mega menu keeps Horizon's `.mega-menu__link` and `.mega-menu__link--parent` on its links. The search field shows, and hides the header's `.search-action`, in a header 990px wide or more with the inline menu; the touch layout (`data-menu-style='drawer'`) keeps the icon. Check those selectors and variables still exist, and that the header is 77px with one menu line and 101px with two. `sections/header.liquid` marks `#header-component` with `data-gamma-account` when customer accounts are on, and `assets/gamma-branding.css` then puts the phone layout's `.search-action` in `leftB` from first paint: Horizon's `.header__columns:not(:has(shopify-account)) .search-action` keeps it in `rightA` (under 750px and with `data-menu-style='drawer'`) until `shopify-account` is parsed, so a first paint before then moved it. Check that Horizon still places the icon by that rule in those grid areas, and that `snippets/header-actions.liquid` still renders `shopify-account` exactly when customer accounts are on. From 750px the status row sticks above a header whose sticky setting is "always", and `assets/gamma-branding.css` sticks the header section at `top: 39px` under it; `assets/header.js` reads that `top` so the header counts as stuck from the row's bottom, in its intersection observer's `rootMargin` and in `#updateScrollState`'s `isAtTop`, only while the section is sticky; with that inset it observes against the document rather than the implicit root, whose `rootMargin` the theme editor's frame ignores, and it rebuilds the observer when a resize or an editor section change moves the header, so check `#observeStickyPosition`, `#updateScrollState`, `#resizeObserver` and the editor listeners in `connectedCallback` against Horizon's. The same file re-declares Horizon's `--sticky-header-offset` for the product page's sticky column and media, `--viewport-offset` for media limited to the window's height, and the cart summary's `top`, with the row's height added: check those selectors still match Horizon's in `snippets/product-information-content.liquid`, `snippets/product-media-container-styles.liquid` and `blocks/_cart-summary.liquid`.

Drawers squeeze the page only from a 1230px window and overlay it below that, so the 480px cart drawer never leaves a header under 750px. `MODAL_BREAKPOINT` in `assets/theme-drawer.js`, the restore and squeeze queries in `snippets/theme-drawer.liquid` and the query that hides `.facets__see-results` in `blocks/filters.liquid` carry marked changes from Horizon's 990px: check that all four still agree and that a drawer opens, closes with Escape and returns focus on both sides of 1230px. An overlaid drawer dims the page as the search modal does: `assets/gamma-branding.css` gives `.theme-drawer__dialog::backdrop` the `backdropFilter` keyframes from `assets/base.css` and fades it out with `.theme-drawer__dialog--closing`, so check both names still exist.

The footer uses Horizon's footer and utilities sections with their own settings; `sections/footer-group.json` sets the colours, padding and blocks. `assets/gamma-branding.css` finds the footer's three groups by what they hold (`.group-block-content` with `.gamma-hours`, `.menu` or `.email-signup-block`) and lays them out on `.footer-content` with a rule between them, and styles `.text-block.h4` and `.menu__heading.h4` (the h4 preset on the groups' headings), `.menu__heading`, `.menu__item`, `.menu--dividers .menu__details`, `.email-signup__input-group--integrated` with `.email-signup__input` and `.email-signup__button`, `.social-icons__wrapper` and `.social-icons__icon-wrapper`, `.payment-icons` and `.payment-icons__list`, and `.utilities` with `.footer-utilities__group-copyright`, `.policy-list-trigger`, and `.terms-policies-popover` with `.policy_list`, whose placement from 750px relies on Horizon anchoring it to the trigger's start edge. The social links' alignment uses Horizon's `--icon-size-lg`. Check those selectors and the variable still exist, that the footer keeps `content-visibility: auto`, and that the hours caption's rule and the menu headings' rules stay level from 1280px.

`assets/gamma-page-content.css` styles pages through Horizon's markup: page titles through `main[data-template^='page']` and `.text-block:is(.h1, .h2, .h3) > h1`, and the contact page's plate edge through `.group-block` with its `.group-block-content` holding `.gamma-hours`. Check those still exist.

During each update:

- Keep Shopify's unmodified README, license and release notes as `README-horizon.md`, `LICENSE-horizon.md` and `release-notes-horizon.md`; Gamma's own README and license stay in place.
- Keep only `en.default.json`, `fr.json`, `en.default.schema.json` and `fr.schema.json` in `locales/`, and validate their JSON and translation references.
- Run the local checks before merging, then test the storefront and theme editor before release.

## License

Gamma's original work is covered by the [project license](LICENSE.md). Shopify Horizon stays under its [original license](LICENSE-horizon.md), including its distribution restrictions. Upstream authorship and history are preserved in Git.
