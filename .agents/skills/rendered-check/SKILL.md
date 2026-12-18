---
name: rendered-check
description: Render theme changes on Gamma-Dev with `shopify theme dev` and check them in a headless browser - before/after captures in French and English at four widths, interaction with real input, accessibility, computed styles, network requests, and Gamma-Dev test data. Use for any visual or interactive change before it is integrated.
---

# Rendered checks on Gamma-Dev

Local checks don't prove rendering. Use this for changes to templates, sections, blocks, snippets,
CSS or storefront JavaScript. The scripts are in `scripts/` next to this file; run them with Node 22+.
They use the Chromium or Chrome on `PATH` (or `CHROME_PATH`) and give each run its own free debugging
port, so runs can overlap.

Pick the tool by the question, cheapest first:

| Question | Tool |
| --- | --- |
| Does every changed surface hold up in both languages at every width? What changed against the baseline? | `shoot.mjs` and `compare.mjs` (section 2): batch, repeatable, nothing enters the conversation but the log |
| Does it work with real input: hover, Tab order, typing, opening a drawer, Quick Add? | Playwright MCP (section 3) |
| Is the accessibility tree, focus order, tap target, computed style, console issue or image request right? | Chrome DevTools MCP with the `a11y-debugging` and `chrome-devtools` skills (section 4) |
| Does a value change over time (colour or transform after 0, 60 and 300 ms), or does a flow need exact repeatability? | A script on `cdp.mjs` (section 3) |

The two MCP servers (`playwright`, `chrome-devtools`) are user-level, pinned, headless, with a fresh
in-memory profile and Google usage statistics and CrUX lookups off. Their tools are deferred: load them
with ToolSearch before the first call. If a server isn't listed, fall back to the scripts and say so in
the report.

A session and its helpers share one MCP browser of each kind: Playwright runs as one server for every
session, giving each session its own isolated context, and Chrome DevTools starts one server per session.
So a helper that navigates takes over the tab the session is using. Only one agent per session drives
them, the main session unless it hands them to one helper; other helpers checking at the same time use
the scripts, which launch their own browser for each run.

Rules for every browser tool: open only your preview (the port it printed, `http://127.0.0.1:9293` by
default), never Primary or a store domain directly; never submit orders, contact or newsletter forms;
keep page loads about 1.5 s apart (section 5); close the page or browser when done. Only the preview
handles the storefront password, so a browser tool never needs it.

## 1. Preview

- `scripts/preview.sh start` confirms the store is Gamma-Dev, then runs `shopify theme dev` from this
  checkout on port 9293. Start a preview whenever a check needs one and stop it when the check no longer
  does; previews on Gamma-Dev, including their own unpublished themes, are authorized without asking
  (AGENTS.md); writing store data is only while its pre-launch allowance lasts. Say which theme holds your files.
- Several previews can run at once. Give each its own port with `PREVIEW_PORT=<port>` (9293–9299; pass the
  same value to `status` and `stop`, and point the scripts at it with the `BASE` environment variable, for example `BASE=http://127.0.0.1:<port>`; the scripts take no `--origin`). When the port
  is taken, the script names a free one. Previews that share a theme overwrite each other's files, so
  when another `theme dev` already uses the shared development theme, the script creates an unpublished
  theme for this preview; `OWN_THEME=1` asks for one anyway. `stop` deletes a theme the script created.
- Don't touch port 9292: it's Chris's own preview. Don't switch branches or edit theme files in the
  checkout while the preview runs, since it uploads whatever the checkout holds; tell a helper running
  captures about any edits made beside it.
- For a before/after review, serve the baseline from a copy:
  `git archive <commit> | tar -x -C <scratch>/base`, then `PREVIEW_PATH=<scratch>/base scripts/preview.sh start`.
  Copy no ignored files such as `.env` into it: the script reads `.env` from the checkout.
- If it asks for an identity check, send Chris the link it prints and start again afterwards.
- `scripts/preview.sh stop` when done, and before ending a turn that leaves no check running. The script
  only signals a preview it started: it records the owning worktree, served path, port, the theme it
  created and the process's pid and start time, and `status` and `stop` check them against the live
  process. It leaves alone a preview another worktree or path owns, a port held by something it didn't
  start, such as Chris's 9292, and a recorded pid that now belongs to an unrelated process: take another
  port instead. A preview theme left behind by a crash is deleted by the next `start` or `stop` on that
  port; otherwise delete it with `shopify theme delete -s gamma-dev-2318.myshopify.com --theme <id> --force`,
  only for a theme whose name starts with `Preview <port>`.

## 2. Captures

Write a job file and run `node scripts/shoot.mjs jobs.json <evidence>/after`:

```json
[
  { "name": "collection", "fr": "/collections/chainsaws", "vclip": true },
  { "name": "dialog", "fr": "/collections/chainsaws", "typeText": "scie", "widths": [390, 1440] },
  { "name": "card", "fr": "/collections/chainsaws", "mode": "el", "sel": "product-card", "widths": [1440],
    "info": "(el) => getComputedStyle(el.querySelector('.card-gallery')).aspectRatio" }
]
```

- While iterating, shoot one relevant route in one locale at one viewport (the one the change shows
  best at). Before calling the change done, run the full acceptance matrix below; iteration captures
  don't count toward it.
- Acceptance: every changed surface in French (`/`) and English (`/en`) at 320, 390, 768 and
  1440 px, plus 200% zoom (`"zoom": 2`, widths 1440 and 768) for layout changes. `"media"` set to `"dark"`,
  `"print"` or `"forced"` captures a page in that mode when the change can reach it. Cover the empty,
  error and long-French-text states the change can reach; a page that should answer with an error needs it
  in `"status"` (`404`).
- The log flags horizontal overflow and, with `vclip`, text clipped by an ancestor. Known Horizon
  cases: the two-line title clamp in the search dialog, the 1 px filter checkbox overhang and the
  closed sort menu (`sorting-filter__options-inner`).
- Page captures let the document scroll and capture beyond the viewport, so `svh` heroes keep their real
  height, up to `maxh`. Each capture is a fresh unfocused window in one browser (Chromium keeps reporting touch
  in a tab once touch emulation has been on, a new window starts clean), so a stored choice or a seeded cart
  carries over. Four captures run at once (`TABS`) with page loads at least 1.5 s apart (`GAP`, in ms), which
  is the speed floor: about 1.5 s per capture. Waits follow the page (network quiet, fonts, decoded images,
  finished animations); in a job's `pre`, use `await quiet()` rather than a fixed `sleep`, and set `wait`
  only for content the page can't signal, such as a live map. Jobs named `zz-*` run alone, in order.
- For a full baseline, `python3 scripts/build-jobs.py jobs.json` writes the job file for every template, page,
  overlay, map and cart state (about 300 captures at Gamma-Dev's test handles; edit the handles for other data).
  A full run takes about 10 minutes. Keep the evidence folder; the same file serves the after run.
- Look at the screenshots that matter; a passing log isn't a visual review.
- Before/after: shoot the same job file into `before/` and `after/`, then run
  `node scripts/compare.mjs <evidence>`. It writes `compare.json` and lists the captures that differ, with
  the changed area; open those pairs rather than every shot. Small differences inside images are usually
  resampling.
- Wording changes: add `"text": true` to the jobs. `compare.mjs` then lists, for each capture, the words
  that changed in the page text and in `aria-label`, `alt`, `placeholder` and `title` values, so a change
  outside the intended strings stands out.
- The development theme carries no theme-content translations (text typed into sections and templates in
  the editor, such as footer headings), so French captures show that text in English. The published theme
  has the French; check it there before calling it a regression.
- Many changes don't show in a screenshot (`loading`, `sizes`, ARIA labels, a rule that only matters
  for long text). State each expected change as something to measure in the page, and read it with a
  job's `info` or the interaction script.

## 3. Interaction

Use the Playwright MCP tools for one-off interaction checks: `browser_navigate`, `browser_resize`,
`browser_snapshot` (the accessibility tree with element refs; prefer it to screenshots for finding what
to act on), `browser_hover`, `browser_click`, `browser_press_key`, `browser_type`,
`browser_emulate_media` and `browser_take_screenshot`. Its browser reports a fine pointer and hover, and
its input is real input. The cart and any stored choice last as long as the MCP server runs, so close
the browser (`browser_close`) between checks that need an empty cart or no stored choice.
`browser_evaluate` reads page values; avoid `browser_run_code_unsafe`, which runs arbitrary code.

Write a script on `scripts/cdp.mjs` (`launch`, then `key`, `move`, `click`, `type`) instead when the
check measures state over time, must repeat identically, or belongs in the evidence folder as a rerunnable
file. Pitfalls that cost time before:

- Run hover and keyboard checks in a fresh browser that never had touch emulation on; `launch()`
  declares a fine pointer by default, which headless Chromium otherwise lacks. Playwright's browser needs
  no declaration, but an emulated device leaves touch on for that browser.
- `key()` sends Enter and Space with their text, which is what activates a focused button; a key event
  without it does nothing.
- `node scripts/menu-test.mjs <evidence>/menu` runs the header checks that need real input: mega menu by
  hover at 1024, 1280 and 1440 px (open and close timing, panel size and fit, link inventory), the keyboard
  path (Tab to the disclosure button, Enter, Tab into the panel, Escape) and the sticky header scrolled down
  and up on a collection and a product page. Pass `megamenu` or `sticky` to run one part.
- Horizon scrolls `.page-wrapper`, not the document. Scroll it (with `behavior: 'instant'`) before
  measuring positions, and to load lazy images.
- `:focus-visible` needs real Tab key events (`browser_press_key`, `key()`); programmatic `focus()`
  doesn't count. Predictive search only reacts to trusted typing: `type()` in a script, or
  `browser_type` with `slowly: true` (key by key); don't set the field's value.
- Search dialog: focus stays in the field while the arrow keys move the highlight; the highlighted
  result has `aria-selected="true"` (and `keyboard-focus`). `aria-activedescendant` isn't used.
- Cart: the cart is a drawer, but auto-open after adding is off (Horizon's default), so adding leaves
  it closed. Open it from the header's cart button, or check the cart page. `/cart.js` gives
  `variant_title: null` for a product with a single variant.
- Maps: with no stored choice, a map loads as it scrolls into view when privacy allows preferences,
  which it does headless. To test the static image and its show button, set
  `localStorage['gamma-map:choice'] = 'off'` on the storefront and reload.
- Reduced motion: `browser_emulate_media` with `reducedMotion: 'reduce'`, Chrome DevTools `emulate` with
  `prefersReducedMotion: 'reduce'`, or in a script
  `send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] })`.
- Measure state over time (colour or transform after 0, 60 and 300 ms) rather than trusting one sample.
- Preview pages are never restored from the back/forward cache, so Back reloads them: test that behaviour on the
  published theme.
- Checkout can't be reached through the preview: it leaves the proxy for the password-protected store.
- Quick Add and cart checks add items to a fresh headless cart only; never submit orders, contact or
  newsletter forms. Each `launch()` starts with a new profile, removed on close, so a cart lasts for
  one launch: fill it in the same run that checks it.

## 4. Inspection with Chrome DevTools

Load the `chrome-devtools` skill for the tool workflow (navigate, wait, snapshot, then act; `filePath` for
large outputs) and `a11y-debugging` for accessibility. They are user-level skills; if they aren't listed,
use `wcag-accessibility` and the scripts. Use it for what a screenshot can't show:

- Accessibility: `take_snapshot` is the accessibility tree (names, roles, heading levels, landmarks);
  `list_console_messages` with `types: ["issue"]` lists Chrome's own a11y and form issues;
  `lighthouse_audit` (accessibility category, both `device` values) gives a baseline, and its failures are
  read from `report.json` with a one-liner, not loaded whole. Use `press_key` Tab with a snapshot after each
  press for focus order, and the skill's tap-target snippet through `evaluate_script`. Lighthouse
  doesn't replace the keyboard pass or a visual review; treat a 100 as no automatic failures found.
  Contrast failures on primary Gamma Red (above fine print) and on Brand badges are approved exceptions in
  AGENTS.md; list them as such, and report any other contrast failure.
- Design anti-patterns: the design detector scans a rendered page, which sees what the Liquid sources don't.
  `<detector>` below is the launcher named in `design-and-proof`'s `detector.md`; if it isn't installed, skip
  the scan and say so. Given the preview URL it times out, because storefront pages never stop loading (the
  footer map, Shop Pay), so open the page yourself and scan that tab:
  `~/.local/share/mcp-servers/chromium-headless-shell --remote-debugging-port=9334 --user-data-dir=<scratch>
  --window-size=390,844 http://127.0.0.1:9293/<path> &`, then after it loads
  `<detector> detect --json --cdp 9334 --target 127.0.0.1:9293/<path>`. Repeat at 1280,800. `--viewport`
  doesn't apply to a `--cdp` scan, and full Chromium won't go below 500 px wide, hence the headless shell.
  Stop it and delete the profile afterwards. Run it once on finished UI; the `design-review` skill covers
  how to read its findings.
- Computed style: `get_css_styles` for a selected element's matched rules, cascade and custom properties,
  which is how to see why a Gamma rule loses to a Horizon one.
- Environment: `emulate` for reduced motion, forced colors, contrast preference, colour scheme, CPU and
  network throttling, and viewport.
- Network: `list_network_requests` for image requests, widths and formats; use it with the
  `performance-check` skill for image bytes, not instead of it.
- LCP: `debug-optimize-lcp` and `performance_start_trace` work on the preview, but the preview proxies
  every request, so time to first byte and total load time aren't the live store's. Use a trace for
  which element is the LCP, render-blocking resources and the resource's discovery and priority, and take
  timings from the published theme.

## 5. Pacing and failures

- Keep page loads about 1.5 s apart. Bursts earn HTTP 429 and a verification page for 10–25 minutes.
- The preview proxy sometimes answers 502 under load; `shoot.mjs` retries it once. Any error
  answer a job doesn't expect fails its capture (and exits 1): re-shoot it on its own before calling it a
  defect. A 401 for about a minute means the preview session is renewing.
- The preview's theme-dev session expires after about an hour of running (401 on every request). Restart
  the preview and re-shoot what it served after that; for a long sweep, run it in chunks.
- Run one heavy job at a time (a sweep, an interaction run, a Theme Check).

## 6. Evidence and report

- Keep evidence outside the repository in
  `/home/chris/shopify/gamma-scs-handoff/design-review/<date>-<short-commit>-<topic>/` (`before/`,
  `after/`, and any one-off scripts). Save MCP screenshots and reports there too. Chrome DevTools
  (`filePath`, `outputDirPath`) only writes inside the session's workspace: save to its scratchpad or the
  checkout. Playwright only writes inside its output folder (`~/.cache/playwright-mcp`) and the checkout:
  give `filename` a bare name. Move the file into the evidence folder afterwards.
- Report each check as passed, failed, blocked or not run, with the decisive measurement. Say what
  wasn't covered (missing test data, the theme editor, other browsers). A screenshot doesn't prove
  interaction.
- Firefox: use the `playwright-firefox` MCP server. Without it, Playwright's Firefox works through the cached `playwright` package
  (`ls ~/.npm/_npx/*/node_modules/playwright`); install its matching browser with that package's
  `cli.js install firefox` if it complains.

## Test data

`fixtures.md` has the Gamma-Dev data that already exists and recipes for adding more. While
AGENTS.md's pre-launch allowance is in force, make the store writes a check needs and report them; once it's
gone, each needs Chris's approval for that exact change.
