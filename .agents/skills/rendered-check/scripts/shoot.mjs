// node shoot.mjs <jobs.json> <outdir> [cdp-port, 0 = any free port] [only-name-substring]
// Captures pages through the local `shopify theme dev` preview (BASE, default http://127.0.0.1:9293).
// For each job, language and width it loads the page, scrolls once so lazy content loads, optionally
// runs `pre` (an async JS body), then screenshots the top of the page (`mode: 'page'`, up to `maxh`
// px) or one element (`mode: 'el'`, `sel`, `index`), and records `info` (a JS function of the
// document or element returning JSON). `vclip: true` adds text clipped vertically by an ancestor.
// `text: true` records the page's visible text and its aria-label, alt, placeholder and title values,
// which compare.mjs diffs word by word; use it for wording changes.
// Every capture is a fresh, unfocused window in one browser, so a page never inherits a previous width's touch
// emulation (Horizon checks touch at load) while cookies, the cart and localStorage are shared. Up to
// TABS (default 4) captures run at once, and page loads start at least GAP ms apart (default 1500) so the
// storefront isn't hit in bursts; that spacing is the speed floor. Waits follow the page rather than a
// clock: network quiet, fonts, decoded images and finished animations. Jobs that change stored state
// (names starting `zz-`, or `barrier: true`) run alone, after everything before them.
// Phones (< 750 px) emulate touch. Telemetry and checkout-prefetch requests are blocked (BLOCK_DEFAULT).
// Job: { name, fr, en?, langs?, widths?, h?, maxh?, mode?, sel?, index?, pad?, wait?, pre?, info?,
//        vclip?, text?, block?: [url patterns], hideHeader?, zoom?, media?, status?, typeText?, typeTextEn?, typeWait?, barrier? }
//   status: the HTTP status the page should answer with, for a deliberate error page (404).
//   media: 'dark', 'print' or 'forced' (forced colours), emulated before the page loads.
//   wait: ms of extra fixed wait after the scroll pass, for content the page can't signal (a live map iframe).
//   pre runs in the page with `sleep(ms)`, `frames(n)` and `quiet(ms?)` (resolves when the network is quiet
//   and animations have finished) in scope; prefer `quiet()` to a fixed sleep.
// Writes <outdir>/<name>-<lang>-<width>[-z200][-<media>].png and <outdir>/info-<time>.json. Exits 1 when a capture
// failed; a page that answers with an error the job doesn't expect is a failure, not a screenshot.
import { launch, sleep, trackNetwork, settle, BLOCK_DEFAULT } from './cdp.mjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// The words a customer reads or hears: rendered text (screen-reader-only text included, display: none
// excluded) plus accessible names. No-break spaces are kept, so French spacing changes show in the diff.
const TEXT = `(d) => {
  const labels = [...d.querySelectorAll('[aria-label], [alt], [placeholder], [title]')].flatMap((e) =>
    ['aria-label', 'alt', 'placeholder', 'title'].map((a) => e.getAttribute(a)).filter((v) => v && v.trim()));
  return { text: d.body.innerText.replace(/[ \\t\\n\\r\\f]+/g, ' ').trim(), labels: [...new Set(labels)] };
}`;

// Text whose glyph boxes extend past an ancestor that clips overflow: vertical clipping that a
// horizontal-overflow check can't see.
const VCLIP = `(d) => {
  const out = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: (n) => n.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
  let n;
  while ((n = walker.nextNode())) {
    const el = n.parentElement;
    if (!el || el.closest('script, style, noscript, [hidden], .visually-hidden, [aria-hidden="true"] svg')) continue;
    const r = document.createRange(); r.selectNodeContents(n);
    const rects = [...r.getClientRects()].filter((q) => q.width > 0 && q.height > 0);
    if (!rects.length) continue;
    const top = Math.min(...rects.map((q) => q.top)), bottom = Math.max(...rects.map((q) => q.bottom));
    let a = el;
    while (a && a !== document.body) {
      const s = getComputedStyle(a);
      if (s.overflowY !== 'visible' || s.overflowX !== 'visible') {
        const b = a.getBoundingClientRect();
        if (b.width === 0 || b.height === 0) break;
        // Elements clipped on purpose (visually hidden, scrolled panes, closed menus) are skipped.
        if (b.height < 4 || s.overflowY === 'auto' || s.overflowY === 'scroll') break;
        const over = Math.max(bottom - b.bottom, b.top - top);
        if (over > 0.5 && bottom > b.top && top < b.bottom) out.push({ text: n.textContent.trim().slice(0, 40), over: +over.toFixed(1), clipper: (a.className || a.tagName).toString().slice(0, 50) });
        break;
      }
      a = a.parentElement;
    }
  }
  return { clipped: out.length, examples: out.slice(0, 6) };
}`;


// `content-visibility: auto` skips rendering content far from the viewport (Horizon's footer on a long
// page), which drops it from innerText and leaves it blank beyond the viewport. Render it like
// `visible`, keeping the layout, style and paint containment that `auto` implies, so nothing else moves.
const UNSKIP = `(d) => {
  for (const e of d.querySelectorAll('*')) {
    const s = getComputedStyle(e);
    if (s.contentVisibility !== 'auto') continue;
    const c = { none: [], content: ['layout', 'paint', 'style'], strict: ['size', 'layout', 'paint', 'style'] }[s.contain] || s.contain.split(' ');
    e.style.setProperty('contain', [...new Set([...c, 'layout', 'paint', 'style'])].join(' '), 'important');
    e.style.setProperty('content-visibility', 'visible', 'important');
  }
}`;

const BASE = process.env.BASE || 'http://127.0.0.1:9293';
const GAP = Number(process.env.GAP || 1500);
const TABS = Math.max(1, Number(process.env.TABS || 4));
const [jobsFile, outdir, portArg = '0', only = ''] = process.argv.slice(2);
const jobs = JSON.parse(fs.readFileSync(jobsFile, 'utf8')).filter((j) => !only || j.name.includes(only));
fs.mkdirSync(outdir, { recursive: true });
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'gamma-shoot-'));
process.on('exit', () => fs.rmSync(profile, { recursive: true, force: true }));
const b = await launch({ port: Number(portArg), profile });

// Page loads start at least GAP ms apart across all tabs.
let nextNav = 0;
const gate = async () => {
  const at = Math.max(Date.now(), nextNav);
  nextNav = at + GAP;
  if (at > Date.now()) await sleep(at - Date.now());
};

const MEDIA = {
  dark: { features: [{ name: 'prefers-color-scheme', value: 'dark' }] },
  print: { media: 'print' },
  forced: { features: [{ name: 'forced-colors', value: 'active' }] },
};
for (const j of jobs) if (j.media && !MEDIA[j.media]) throw new Error(`${j.name}: media must be one of ${Object.keys(MEDIA).join(', ')}`);

// Page-side helpers for `pre` and the capture script; `quiet()` asks the host to run settle().
const HELPERS = `
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const frames = (n = 2) => new Promise((r) => { const f = (i) => (i ? requestAnimationFrame(() => f(i - 1)) : r()); f(n); });
  const quiet = (ms = 300, max = 8000) => new Promise((res) => { const id = (window.__gq = (window.__gq || 0) + 1); (window.__gqw ||= {})[id] = res; window.__gammaQuiet(JSON.stringify({ id, ms, max })); });
`;

async function capture(t, attempt = 0) {
  const { j, lang, w } = t;
  const url = lang === 'en' ? j.en || '/en' + j.fr : j.fr;
  const phone = w < 750;
  const h = j.h || (phone ? 844 : 900);
  const tag = (j.zoom ? `-z${j.zoom * 100}` : '') + (j.media ? `-${j.media}` : '');
  const f = `${j.name}-${lang}-${w}${tag}.png`;
  // Background windows: like the old single tab, never focused, so a dialog's first control shows no focus ring.
  const tab = await b.newTab({ background: true });
  const net = trackNetwork(tab, BASE);
  const t0 = performance.now();
  const stage = {};
  try {
    await tab.send('Network.enable');
    await tab.send('Network.setBlockedURLs', { urls: j.noBlock ? [] : [...BLOCK_DEFAULT, ...(j.block || [])] });
    await tab.send('Runtime.addBinding', { name: '__gammaQuiet' });
    tab.listeners.push(async (d) => {
      if (d.method !== 'Runtime.bindingCalled' || d.params.name !== '__gammaQuiet') return;
      const q = JSON.parse(d.params.payload);
      await settle(tab, net, q.ms, q.max);
      tab.send('Runtime.evaluate', { expression: `window.__gqw[${q.id}]()` });
    });
    await tab.send('Emulation.setTouchEmulationEnabled', { enabled: phone, maxTouchPoints: phone ? 5 : 0 });
    await tab.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: phone });
    if (j.media) await tab.send('Emulation.setEmulatedMedia', MEDIA[j.media]);
    await gate();
    stage.wait = performance.now() - t0;
    await tab.nav(BASE + url, 0);
    stage.load = performance.now() - t0;
    if (rateLimited) return null;
    if (net.status === 429) { rateLimited = true; console.log(f, 'HTTP 429: the storefront is rate-limiting; stopping.'); return null; }
    if (net.status === 401) {
      console.log(f, 'HTTP 401: the preview session is renewing or has expired; not captured.');
      return { f, error: 'HTTP 401', status: 401 };
    }
    if (net.status === 502 && attempt === 0) { await tab.close(); return capture(t, 1); }
    if (j.status ? net.status !== j.status : !net.status || net.status >= 400) {
      const got = net.status ? `HTTP ${net.status}` : 'No answer';
      console.log(f, `${got}${j.status ? ` instead of ${j.status}` : ''}: not captured.`);
      return { f, error: got, status: net.status };
    }
    let settled = await settle(tab, net);
    if (j.zoom) {
      // 200% zoom: a CSS-pixel viewport half as wide, rendered at twice the density.
      await tab.send('Emulation.setDeviceMetricsOverride', { width: Math.round(w / j.zoom), height: Math.round(h / j.zoom), deviceScaleFactor: j.zoom, mobile: phone });
      settled &&= await settle(tab, net);
    }
    if (j.typeText) {
      await tab.ev(`(async () => { ${HELPERS} document.querySelector('search-button button').click(); await quiet(); document.querySelector('#cmdk-input').focus(); })()`);
      await tab.send('Input.insertText', { text: lang === 'en' ? (j.typeTextEn || j.typeText) : j.typeText });
      // The predictive search debounces its input, then fetches results.
      if (j.typeWait) await sleep(j.typeWait);
      else { await sleep(700); settled &&= await settle(tab, net, 400); }
    }
    stage.settled = performance.now() - t0;
    const r = await tab.ev(`(async () => {
      ${HELPERS}
      ${j.hideHeader ? `const st = document.createElement('style'); st.textContent = '#header-group, .shopify-section-group-header-group { visibility: hidden !important; }'; document.head.append(st);` : ''}
      ${j.pre || ''}
      const pw = document.querySelector('.page-wrapper');
      const scroller = pw && pw.scrollHeight > pw.clientHeight + 4 ? pw : document.scrollingElement;
      const jump = (y) => scroller.scrollTo({ top: y, behavior: 'instant' });
      // Scroll through so lazy images and recommendations load, then return to the top; go again if the page grew.
      for (let pass = 0; pass < 3; pass++) {
        const before = scroller.scrollHeight;
        for (let y = 0; y < scroller.scrollHeight; y += 600) { jump(y); await frames(2); }
        jump(0); await quiet();
        if (scroller.scrollHeight <= before + 4) break;
      }
      ${j.wait ? `await sleep(${Number(j.wait)});` : ''}
      (${UNSKIP})(document); await frames(2);
      const out = { title: document.title, overflow: document.documentElement.scrollWidth > innerWidth, contentH: Math.max(scroller.scrollHeight, document.body.scrollHeight) };
      ${j.mode === 'el' ? `
        const els = [...document.querySelectorAll(${JSON.stringify(j.sel || 'main')})].filter((e) => e.getBoundingClientRect().width > 0);
        const el = els[${j.index || 0}];
        if (!el) return { ...out, missing: true };
        out.el = { w: el.getBoundingClientRect().width, h: el.getBoundingClientRect().height };
        out.info = (${j.info || '() => null'})(el);
      ` : `out.info = (${j.info || '() => null'})(document);`}
      ${j.vclip ? `out.vclip = (${VCLIP})(document);` : ''}
      ${j.text ? `out.text = (${TEXT})(document);` : ''}
      return out;
    })()`);
    stage.scrolled = performance.now() - t0;
    if (!r || r.__error || r.missing) {
      console.log(f, 'MISSING', JSON.stringify(r).slice(0, 300), net.status !== 200 ? `HTTP ${net.status}` : '');
      return { f, error: r, status: net.status };
    }
    if (j.mode === 'el') {
      // Grow the viewport so the element fits, scroll it to the top, then clip it.
      const need = Math.min(Math.ceil(r.el.h) + 2 * (j.pad ?? 12) + 200, j.maxh || 4000);
      const vw = j.zoom ? Math.round(w / j.zoom) : w;
      if (need > h) await tab.send('Emulation.setDeviceMetricsOverride', { width: vw, height: need, deviceScaleFactor: j.zoom || 1, mobile: phone });
      settled &&= await settle(tab, net);
      const c = await tab.ev(`(async () => {
        ${HELPERS}
        const els = [...document.querySelectorAll(${JSON.stringify(j.sel || 'main')})].filter((e) => e.getBoundingClientRect().width > 0);
        const el = els[${j.index || 0}];
        // The sticky header would cover the element's top, so hide it unless it's the subject.
        if (!el.closest('#header-group, .shopify-section-group-header-group')) {
          const st = document.createElement('style'); st.textContent = '#header-group, .shopify-section-group-header-group { visibility: hidden !important; }'; document.head.append(st);
        }
        el.scrollIntoView({ block: 'start', behavior: 'instant' }); await quiet();
        const q = el.getBoundingClientRect(); const pad = ${j.pad ?? 12};
        return { x: scrollX + Math.max(0, q.left - pad), y: scrollY + Math.max(0, q.top - pad), width: Math.min(q.width + 2 * pad, innerWidth), height: Math.min(q.height + 2 * pad, innerHeight - Math.max(0, q.top - pad)) };
      })()`);
      stage.prepared = performance.now() - t0;
      const r2 = await tab.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true, captureBeyondViewport: false, clip: { ...c, scale: 1 } });
      fs.writeFileSync(`${outdir}/${f}`, Buffer.from(r2.result.data, 'base64'));
    } else {
      const vw = j.zoom ? Math.round(w / j.zoom) : w;
      // Let the document scroll instead of .page-wrapper and capture beyond the viewport, so
      // viewport-sized sections (100svh heroes) keep their real height.
      const H = await tab.ev(`(async () => {
        ${HELPERS}
        const st = document.createElement('style');
        st.textContent = 'html:has(.page-wrapper), html:has(.page-wrapper) body, .page-wrapper { height: auto !important; max-height: none !important; overflow: visible !important; }';
        document.head.append(st);
        const height = () => Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
        let last = -1;
        for (let i = 0; i < 20 && height() !== last; i++) { last = height(); await frames(3); }
        await quiet(200);
        return height();
      })()`);
      stage.prepared = performance.now() - t0;
      const fullH = Math.min(H, j.maxh || 2400);
      const r2 = await tab.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true, captureBeyondViewport: true, clip: { x: 0, y: 0, width: vw, height: fullH, scale: 1 } });
      fs.writeFileSync(`${outdir}/${f}`, Buffer.from(r2.result.data, 'base64'));
    }
    stage.done = performance.now() - t0;
    console.log(f, r.overflow ? 'OVERFLOW' : '', r.vclip?.clipped ? `CLIPPED ${r.vclip.clipped}` : '', net.status !== 200 ? `HTTP ${net.status}` : '', settled ? '' : 'SETTLE-TIMEOUT', JSON.stringify(r.info || '').slice(0, 400));
    if (process.env.TIMING) console.log('  ', f, JSON.stringify(Object.fromEntries(Object.entries(stage).map(([k, v]) => [k, Math.round(v)]))));
    return { f, info: r.info, overflow: r.overflow, vclip: r.vclip, text: r.text, status: net.status };
  } catch (e) {
    console.log(f, 'ERROR', String(e).slice(0, 300));
    return { f, error: String(e) };
  } finally {
    await tab.close().catch(() => {});
  }
}

let rateLimited = false;
const tasks = [];
for (const j of jobs) for (const lang of j.langs || ['fr', 'en']) for (const w of j.widths || [320, 390, 768, 1440]) tasks.push({ j, lang, w, barrier: j.barrier ?? j.name.startsWith('zz-') });
const log = new Array(tasks.length);
const running = new Set();
const started = Date.now();
for (const [i, t] of tasks.entries()) {
  if (rateLimited) break;
  if (t.barrier) await Promise.all(running);
  else while (running.size >= TABS) await Promise.race(running);
  const p = capture(t).then((r) => { log[i] = r; running.delete(p); });
  running.add(p);
  if (t.barrier) await p;
}
await Promise.all(running);
fs.writeFileSync(`${outdir}/info-${Date.now()}.json`, JSON.stringify(log.filter(Boolean), null, 1));
const done = log.filter((r) => r && !r.error).length;
console.log(`${done}/${tasks.length} captures in ${Math.round((Date.now() - started) / 1000)} s`);
if (done < tasks.length) process.exitCode = 1;
await b.close();
fs.rmSync(profile, { recursive: true, force: true });
