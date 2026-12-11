---
name: performance-check
description: Measure the storefront cost of a theme change on Gamma-Dev - Liquid render profiles per page and per template file, cart render time for test carts, image bytes and requested widths, and which elements shift while a page loads - comparing a baseline with the branch. Use for changes to Liquid loops and lookups, the product page, cart, campaign pages, images or anything that renders on every page.
---

# Performance check

Measure before and after; one number on its own doesn't say anything. Serve the baseline with
`PREVIEW_PATH` from a `git archive` copy and the branch from the checkout (the `rendered-check` skill
starts both previews). The specs hold the performance targets, and the decisions log the open questions.

## Liquid render time

```sh
scripts/profile.sh <evidence>/prof/after 5 /products/<handle> /en/products/<handle> /collections/<handle>
scripts/profile_summary.py pages <evidence>/prof/after gamma-     # median total and Gamma templates
scripts/profile_summary.py lines '<evidence>/prof/after/products_<handle>.*.json' gamma-promotion-lookup
```

- `shopify theme profile` renders on Shopify's side, so its numbers aren't affected by the preview's page
  cache (which can make Server-Timing on page loads misleading). Use five or more runs per page and
  compare medians; differences under about 10% need more runs before they mean anything.
- Profile the pages the change touches in both languages, including the heaviest real case (a product in
  several campaigns, a long collection, a full cart).

## Cart render time

```sh
node scripts/cart-timing.mjs carts.json 12              # cart page, 12 French samples per cart
node scripts/cart-timing.mjs carts.json 12 big --drawer # the cart drawer, one cart
```

`carts.json` names test carts as variant IDs (`{ "big": [[123, 2], 456] }`); look IDs up on Gamma-Dev.
The section request's `render;dur` is uncached but noisy (±15 ms between runs); take 12+ samples and
compare medians of runs made the same way.

## Lab load metrics

```sh
node scripts/lab-perf.mjs <evidence>/lab-after.json 10 / /products/<handle> /collections/<handle>
```

Loads each page from Shopify's CDN (`preview_theme_id` of the development theme, not the preview's proxy)
as a phone (390x844, touch, 4x CPU, 562 ms RTT, 1.26 Mbps) and as a desktop (1440x900, no throttling). It
records FCP, LCP and its element, CLS, total blocking time, requests and bytes by type, then prints the
medians, the flagged loads and how long the pass took. `STORE` and `THEME` default to Gamma-Dev and the
preview's theme; the storefront password comes from `SHOPIFY_FLAG_STORE_PASSWORD` and is never printed.

One browser serves the pass, but every load is cold: a new tab, no cache, and only the cookies the password
unlock left. A load ends once the network, LCP and long tasks have been quiet for 2 s (phone) or 1 s
(desktop), and at most 12 s or 5 s after the load event; a load that reaches that limit is flagged
(`hitLimit`). `CPU=6` slows the phone's CPU 6x instead of 4x. Each load records the 1-minute load average
and is flagged (`busy`) above `LOAD_MAX`, half the logical cores by default. The checkout's scripts,
styles and fonts that the page prefetches arrive long after the load, so their bytes are counted apart as
`prefetch` and depend on when the load ended; compare the other types.

- Server timing is noisy: take medians of 10 runs per page and profile before comparing; three runs
  mislead.
- The phone network profile is harsher than Lighthouse's mobile one, so absolute numbers sit above
  Lighthouse's. Keep the settings fixed between baseline and branch and compare only like with like.
- A load that returns the password page or a 401 isn't a measurement: check the recorded `title`.
- Run passes on a quiet machine, one at a time, and rerun a pass with busy loads.
- An earlier baseline can stand in for measuring it again when it was taken the same day with the same
  script and settings and its load was recorded. Measure the baseline build once more at the end as a
  drift check: if its medians land within the earlier runs' range plus the plan's allowance, keep the
  earlier runs; if not, measure both builds again back to back.
- A comparison can stop at 5 runs per build when the two builds' ranges don't overlap and their medians
  are more than twice the allowance apart. Otherwise take 10.

## Layout shift sweep

```sh
node scripts/cls-sweep.mjs <evidence>/cls-after / /en /products/<handle> /en/products/<handle>
node scripts/cls-sweep.mjs <evidence>/cls-after / /en --widths 750,1024p --watch 'gamma-status-row,#header-component'
```

Run it for changes that can move content while a page loads: fonts, the header and status row, heroes,
images without fixed dimensions and blocks that scripts add or resize after the first paint. It loads each
path cold from the preview at 320, 390, 768 and 1440 px (touch below 990 px; `--widths 768p,1024t` forces
pointer or touch), three runs each, and records every layout shift with the elements that moved, as a
selector path with their rectangles before and after. `cls-sweep.txt` gives the median CLS per path and
width and the elements that moved in more than one load; `cls-sweep.json` holds every load. `--watch`
reports named elements on every load, with zero when they held still. Failed loads (an error status, a
timeout) are listed apart and the rest are still summarized. `--net slow` uses the lab script's phone
network; `--script <file>` runs a script in every page first, for example to inject a known shift and
check that the sweep catches it.

Compare a baseline with the branch: sweep the baseline served from a copy with `PREVIEW_PATH` (the
`rendered-check` skill), stop that preview, start the branch's and sweep again with the same options;
`--origin` points at another preview if one is already running. The sweep says which elements move and
where; it doesn't replace the lab script's CLS on the slow phone profile, which measures the whole load
as a phone sees it.

## Images

```sh
node scripts/image-bytes.mjs <evidence>/images.json /collections/<handle> /pages/promotions/<handle>
```

Reports what loads before scrolling and after a full scroll at 1440x900 and 390x844 (`VIEWPORTS` to
change), with product-card images split out: requested width against displayed width, priority and
eager loading. Card images shouldn't load far wider than shown, or eagerly below the first screen.

## Browser-side checks

The Chrome DevTools tools (the `chrome-devtools` and `debug-optimize-lcp` skills, with the rules in the
`rendered-check` skill) add what the scripts above don't measure; they don't replace them.

- `performance_start_trace` with `reload: true` on a product, collection or campaign page, then
  `performance_analyze_insight`, names the LCP element and which of its four parts is the delay, and lists
  render-blocking requests. The preview proxies every request, so don't take time to
  first byte or total load time from it: use the trace for which element, which resource and what
  priority, and compare before and after under the same throttling (`emulate`).
- `list_network_requests` confirms what `image-bytes.mjs` reports for one page: the requested widths,
  formats and the order resources load in.
- Impeccable's `optimize` command is a source of front-end loading ideas (images, fonts, rendering). Treat
  it as a lens, not a measurement; a change counts only when a number before and after shows it.

## Report

Pages, runs and medians before and after, the templates or lines that account for the difference, and
whether it meets the plan's target. Keep raw profiles in the evidence folder, not the repository, and
compress them (`tar -czf`) once the summaries are written: each before/after set is 80–200 MB.
