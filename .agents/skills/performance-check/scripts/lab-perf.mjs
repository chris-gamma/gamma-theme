// node lab-perf.mjs <out.json> <runs> <path>...
// Lab load metrics for Gamma-Dev's development theme served from Shopify's CDN (not the local preview's
// proxy; STORE and THEME as in profile.sh), as phone (390x844, touch, 4x CPU, 562 ms RTT and 1.26 Mbps,
// harsher than Lighthouse's mobile 150 ms and 1.6 Mbps; keep it fixed for before/after) and desktop
// (1440x900, CPU 1x, no network throttle). Records FCP, LCP and its element, CLS, total blocking time from
// long tasks, and transfer bytes by type, then prints medians per page.
//
// One browser serves the whole pass and unlocks the storefront password once. Every load is cold: a new
// tab with the cache disabled, the cache cleared, the cookies reset to those the unlock left and the
// origin's storage cleared. A load ends once the load event has fired and the network, LCP and long tasks
// have been quiet for SETTLE ms (2000 phone, 1000 desktop), or at LIMIT ms after the load event (12000
// phone, 5000 desktop), which flags the load.
//
// CPU=<rate> sets the phone's CPU slowdown (default 4). Each load records the 1-minute load average and is
// flagged when it's above LOAD_MAX (default half the logical cores). The storefront password comes from
// SHOPIFY_FLAG_STORE_PASSWORD in the environment and is never printed.
import { launch, sleep, trackNetwork } from '../../rendered-check/scripts/cdp.mjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [outFile, runsArg, ...paths] = process.argv.slice(2);
const runs = +runsArg || 3;
const STORE = `https://${process.env.STORE || 'gamma-dev-2318.myshopify.com'}`;
// THEME, else the development theme the preview recorded in its log (as profile.sh does).
let THEME = process.env.THEME;
try {
  THEME ||= fs.readFileSync(path.join(process.env.TMPDIR || os.tmpdir(), `gamma-preview-${process.env.PREVIEW_PORT || 9293}.log`), 'utf8').match(/preview_theme_id=(\d+)/)?.[1];
} catch {}
if (!THEME) throw new Error('No theme: start the preview (rendered-check) or set THEME=<id>.');
const PW = process.env.SHOPIFY_FLAG_STORE_PASSWORD;
if (!PW) throw new Error('SHOPIFY_FLAG_STORE_PASSWORD is not set');
const LOAD_MAX = +process.env.LOAD_MAX || (os.availableParallelism?.() ?? os.cpus().length) / 2;

const PROFILES = {
  phone: { w: 390, h: 844, mobile: true, cpu: +process.env.CPU || 4, settle: 2000, limit: 12000, net: { latency: 562.5, downloadThroughput: (1.4 * 1024 * 1024) / 8 * 0.9, uploadThroughput: (675 * 1024) / 8 * 0.9 } },
  desktop: { w: 1440, h: 900, mobile: false, cpu: 1, settle: 1000, limit: 5000, net: null },
};
for (const p of Object.values(PROFILES)) {
  if (process.env.SETTLE) p.settle = +process.env.SETTLE;
  if (process.env.LIMIT) p.limit = +process.env.LIMIT;
}

// Installed before any page script runs, so it sees the whole load.
const OBSERVE = `(() => {
  const m = window.__lab = { lcp: 0, lcpEl: '', lcpN: 0, cls: 0, tbt: 0, longTasks: 0 };
  new PerformanceObserver((l) => { for (const e of l.getEntries()) { m.lcpN++; m.lcp = e.startTime; const el = e.element; m.lcpEl = el ? (el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).slice(0, 2).join('.') : '') + (el.currentSrc ? ' ' + el.currentSrc.split('/').pop().split('?')[0] + ' w=' + (new URL(el.currentSrc, location.href).searchParams.get('width') || '') : '')) : (e.url || ''); m.lcpSize = e.size; } }).observe({ type: 'largest-contentful-paint', buffered: true });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) m.cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) { m.longTasks++; m.tbt += Math.max(0, e.duration - 50); } }).observe({ type: 'longtask', buffered: true });
})();`;

// Requests the page prefetches for later pages (the checkout's scripts, styles and fonts) keep arriving long after
// the load and are counted apart, as `prefetch`, so the other byte counts don't depend on when a load ends.
const COLLECT = (prefetched) => `(() => {
  const pre = new Set(${JSON.stringify(prefetched)});
  const nav = performance.getEntriesByType('navigation')[0];
  const fcp = performance.getEntriesByName('first-contentful-paint')[0];
  const kb = {};
  for (const r of performance.getEntriesByType('resource')) {
    const t = pre.has(r.name) ? 'prefetch' : /\\.woff2?($|\\?)/.test(r.name) ? 'font' : r.initiatorType === 'img' || /\\.(png|jpe?g|webp|avif|gif|svg)($|\\?)/.test(r.name) ? 'img' : r.initiatorType === 'script' || /\\.m?js($|\\?)/.test(r.name) ? 'js' : r.initiatorType === 'link' || /\\.css($|\\?)/.test(r.name) ? 'css' : 'other';
    kb[t] = (kb[t] || 0) + (r.transferSize || r.encodedBodySize || 0) / 1024;
  }
  kb.doc = (nav.transferSize || nav.encodedBodySize || 0) / 1024;
  for (const k in kb) kb[k] = Math.round(kb[k]);
  const third = [...new Set(performance.getEntriesByType('resource').map((r) => new URL(r.name).host).filter((h) => !/gamma-dev-2318|cdn\\.shopify|shopifycdn/.test(h)))];
  return { ttfb: Math.round(nav.responseStart), fcp: Math.round(fcp ? fcp.startTime : 0), dcl: Math.round(nav.domContentLoadedEventEnd), load: Math.round(nav.loadEventEnd),
    lcp: Math.round(__lab.lcp), lcpEl: __lab.lcpEl, cls: +__lab.cls.toFixed(3), tbt: Math.round(__lab.tbt), longTasks: __lab.longTasks, requests: performance.getEntriesByType('resource').length + 1, kb, third };
})()`;

// Chromium occasionally fails to start; try again before giving up.
let b;
for (let k = 0; !b; k++) {
  try { b = await launch(); } catch (err) { if (k === 2) throw err; await sleep(5000); }
}
// Unlock the password page once, without throttling, and keep the cookies it leaves for every load.
await b.nav(STORE + '/password', 0);
await b.ev(`(async () => { const f = new FormData(); f.append('form_type', 'storefront_password'); f.append('utf8', '✓'); f.append('password', ${JSON.stringify(PW)}); await fetch('/password', { method: 'POST', body: f, credentials: 'include' }); })()`);
await b.send('Network.enable', {});
const { result: { cookies } } = await b.send('Network.getAllCookies', {});
await b.nav('about:blank', 0);

// One cold load in a new tab: returns the metrics, or throws when the page never fires its load event.
async function measure(p, url) {
  await b.send('Network.clearBrowserCache', {});
  await b.send('Network.clearBrowserCookies', {});
  await b.send('Network.setCookies', { cookies });
  await b.send('Storage.clearDataForOrigin', { origin: STORE, storageTypes: 'local_storage,indexeddb,service_workers,cache_storage,file_systems,websql' });
  const t = await b.newTab();
  try {
    await t.send('Network.enable', {});
    await t.send('Network.setCacheDisabled', { cacheDisabled: true });
    await t.send('Emulation.setDeviceMetricsOverride', { width: p.w, height: p.h, deviceScaleFactor: p.mobile ? 3 : 1, mobile: p.mobile });
    await t.send('Emulation.setTouchEmulationEnabled', { enabled: p.mobile, maxTouchPoints: p.mobile ? 5 : 0 });
    await t.send('Emulation.setCPUThrottlingRate', { rate: p.cpu });
    if (p.net) await t.send('Network.emulateNetworkConditions', { offline: false, ...p.net });
    await t.send('Page.addScriptToEvaluateOnNewDocument', { source: OBSERVE });
    const net = trackNetwork(t, STORE);
    const prefetched = new Set();
    t.listeners.push((d) => { if (d.method === 'Network.requestWillBeSent' && (d.params.type === 'Prefetch' || /prefetch/i.test(d.params.request.headers['Sec-Purpose'] || d.params.request.headers.Purpose || ''))) prefetched.add(d.params.request.url); });
    let timer;
    const loaded = new Promise((r) => {
      t.listeners.push((d) => d.method === 'Page.loadEventFired' && r(true));
      timer = setTimeout(() => r(false), 30000);
    });
    await t.send('Page.navigate', { url });
    const fired = await loaded;
    clearTimeout(timer);
    if (!fired) throw new Error(`no load event within 30 s: ${url}`);
    // Quiet: nothing in flight, no request started or finished, no new LCP entry or long task for p.settle ms.
    const t0 = performance.now();
    let mark = '', since = t0, hitLimit = true;
    while (performance.now() - t0 < p.limit) {
      // A frame's document (Shop's sign-in frame) can stay open indefinitely, so only the page's own requests count.
      const open = [...net.live.values()].filter((v) => !v.startsWith('Document ')).length;
      const state = `${net.seq} ${open} ${await t.ev('__lab.lcpN + " " + __lab.longTasks')}`;
      const now = performance.now();
      if (state !== mark || open) { mark = state; since = now; }
      else if (now - since >= p.settle) { hitLimit = false; break; }
      await sleep(100);
    }
    const waited = Math.round(performance.now() - t0);
    const r = await t.ev(COLLECT([...prefetched]));
    const title = await t.ev('document.title');
    return { title, ...r, prefetches: prefetched.size, waited, hitLimit };
  } finally {
    await t.close();
  }
}

const started = new Date();
const results = [];
for (const [pname, p] of Object.entries(PROFILES)) {
  for (const page of paths) {
    for (let i = 1; i <= runs; i++) {
      const load1 = +os.loadavg()[0].toFixed(2);
      const sep = page.includes('?') ? '&' : '?';
      let r;
      try {
        r = await measure(p, `${STORE}${page}${sep}preview_theme_id=${THEME}&pb=0`);
      } catch (err) {
        // A load that never finishes is recorded and left out of the medians; the pass carries on.
        results.push({ profile: pname, path: page, run: i, cpu: p.cpu, load1, busy: load1 > LOAD_MAX, error: err.message });
        console.log(pname, page, i, 'failed:', err.message);
        continue;
      }
      const rec = { profile: pname, path: page, run: i, cpu: p.cpu, load1, busy: load1 > LOAD_MAX, ...r };
      results.push(rec);
      console.log(pname, page, i, JSON.stringify({ title: r.title.slice(0, 30), ttfb: r.ttfb, fcp: r.fcp, lcp: r.lcp, cls: r.cls, tbt: r.tbt, kb: r.kb, waited: r.waited, hitLimit: r.hitLimit, load1, lcpEl: (r.lcpEl || '').slice(0, 90) }));
    }
  }
}
await b.close();
fs.writeFileSync(outFile, JSON.stringify(results, null, 1));

// Summary: medians and ranges per profile and page, flagged loads and the pass's wall-clock time.
const median = (xs) => { const s = [...xs].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2); };
const span = (xs) => `${median(xs)} (${Math.min(...xs)}–${Math.max(...xs)})`;
const ended = new Date();
console.log(`\nSummary: ${started.toTimeString().slice(0, 8)}–${ended.toTimeString().slice(0, 8)}, ${Math.round((ended - started) / 1000)} s, phone CPU ${PROFILES.phone.cpu}x, load limit ${LOAD_MAX}`);
for (const [pname] of Object.entries(PROFILES)) {
  for (const page of paths) {
    const rs = results.filter((r) => r.profile === pname && r.path === page && !r.error);
    if (!rs.length) continue;
    const kb = rs.map((r) => Object.entries(r.kb).filter(([t]) => t !== 'prefetch').reduce((a, [, x]) => a + x, 0));
    console.log(`${pname} ${page}: ${rs.length} loads; FCP ${span(rs.map((r) => r.fcp))}, LCP ${span(rs.map((r) => r.lcp))}, CLS ${median(rs.map((r) => r.cls * 1000)) / 1000}, TBT ${median(rs.map((r) => r.tbt))}, KB ${median(kb)} plus ${median(rs.map((r) => r.kb.prefetch || 0))} prefetched`);
  }
}
const limited = results.filter((r) => r.hitLimit).length;
const busy = results.filter((r) => r.busy).length;
const failed = results.filter((r) => r.error).length;
console.log(`Flagged: ${limited} of ${results.length} loads hit their limit; ${busy} of ${results.length} ran above load ${LOAD_MAX}${failed ? `; ${failed} failed` : ''}.`);
