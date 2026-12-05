// node lab-perf.mjs <out.json> <runs> <path>...
// Lab load metrics for Gamma-Dev's development theme served from Shopify's CDN (not the local preview's
// proxy; STORE and THEME as in profile.sh): each page loads in a fresh browser profile with 4x CPU slowdown and a 562 ms RTT, 1.26 Mbps
// network (harsher than Lighthouse's mobile 150 ms, 1.6 Mbps; keep it fixed for before/after), as phone
// (390x844, touch) and desktop (1440x900, CPU 1x, no network throttle). Records FCP, LCP and its element,
// CLS, total blocking time from long tasks, and transfer bytes by type. The storefront password comes from
// SHOPIFY_FLAG_STORE_PASSWORD in the environment and is never printed.
import { launch, sleep } from '../../rendered-check/scripts/cdp.mjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [outFile, runsArg, ...paths] = process.argv.slice(2);
const runs = +runsArg || 3;
const STORE = `https://${process.env.STORE || 'gamma-dev-2318.myshopify.com'}`;
// THEME, else the development theme the preview recorded in its log (as profile.sh does).
let THEME = process.env.THEME;
try {
  THEME ||= fs.readFileSync(path.join(process.env.TMPDIR || os.tmpdir(), 'gamma-preview-9293.log'), 'utf8').match(/preview_theme_id=(\d+)/)?.[1];
} catch {}
if (!THEME) throw new Error('No theme: start the preview (rendered-check) or set THEME=<id>.');
const PW = process.env.SHOPIFY_FLAG_STORE_PASSWORD;
if (!PW) throw new Error('SHOPIFY_FLAG_STORE_PASSWORD is not set');

const PROFILES = {
  phone: { w: 390, h: 844, mobile: true, cpu: 4, net: { latency: 562.5, downloadThroughput: (1.4 * 1024 * 1024) / 8 * 0.9, uploadThroughput: (675 * 1024) / 8 * 0.9 } },
  desktop: { w: 1440, h: 900, mobile: false, cpu: 1, net: null },
};

// Installed before any page script runs, so it sees the whole load.
const OBSERVE = `(() => {
  const m = window.__lab = { lcp: 0, lcpEl: '', cls: 0, tbt: 0, longTasks: 0 };
  new PerformanceObserver((l) => { for (const e of l.getEntries()) { m.lcp = e.startTime; const el = e.element; m.lcpEl = el ? (el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).slice(0, 2).join('.') : '') + (el.currentSrc ? ' ' + el.currentSrc.split('/').pop().split('?')[0] + ' w=' + (new URL(el.currentSrc, location.href).searchParams.get('width') || '') : '')) : (e.url || ''); m.lcpSize = e.size; } }).observe({ type: 'largest-contentful-paint', buffered: true });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) m.cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) { m.longTasks++; m.tbt += Math.max(0, e.duration - 50); } }).observe({ type: 'longtask', buffered: true });
})();`;

const COLLECT = `(() => {
  const nav = performance.getEntriesByType('navigation')[0];
  const fcp = performance.getEntriesByName('first-contentful-paint')[0];
  const kb = {};
  for (const r of performance.getEntriesByType('resource')) {
    const t = /\\.woff2?($|\\?)/.test(r.name) ? 'font' : r.initiatorType === 'img' || /\\.(png|jpe?g|webp|avif|gif|svg)($|\\?)/.test(r.name) ? 'img' : r.initiatorType === 'script' || /\\.m?js($|\\?)/.test(r.name) ? 'js' : r.initiatorType === 'link' || /\\.css($|\\?)/.test(r.name) ? 'css' : 'other';
    kb[t] = (kb[t] || 0) + (r.transferSize || r.encodedBodySize || 0) / 1024;
  }
  kb.doc = (nav.transferSize || nav.encodedBodySize || 0) / 1024;
  for (const k in kb) kb[k] = Math.round(kb[k]);
  const third = [...new Set(performance.getEntriesByType('resource').map((r) => new URL(r.name).host).filter((h) => !/gamma-dev-2318|cdn\\.shopify|shopifycdn/.test(h)))];
  return { ttfb: Math.round(nav.responseStart), fcp: Math.round(fcp ? fcp.startTime : 0), dcl: Math.round(nav.domContentLoadedEventEnd), load: Math.round(nav.loadEventEnd),
    lcp: Math.round(__lab.lcp), lcpEl: __lab.lcpEl, cls: +__lab.cls.toFixed(3), tbt: Math.round(__lab.tbt), longTasks: __lab.longTasks, requests: performance.getEntriesByType('resource').length + 1, kb, third };
})()`;

const results = [];
for (const [pname, p] of Object.entries(PROFILES)) {
  for (const page of paths) {
    for (let i = 1; i <= runs; i++) {
      const b = await launch();
      // Unlock the password page once per fresh profile, without throttling.
      await b.nav(STORE + '/password', 3000);
      await b.ev(`(async () => { const f = new FormData(); f.append('form_type', 'storefront_password'); f.append('utf8', '✓'); f.append('password', ${JSON.stringify(PW)}); await fetch('/password', { method: 'POST', body: f, credentials: 'include' }); })()`);
      await b.send('Network.enable', {});
      await b.send('Network.setCacheDisabled', { cacheDisabled: true });
      await b.send('Emulation.setDeviceMetricsOverride', { width: p.w, height: p.h, deviceScaleFactor: p.mobile ? 3 : 1, mobile: p.mobile });
      await b.send('Emulation.setTouchEmulationEnabled', { enabled: p.mobile, maxTouchPoints: p.mobile ? 5 : 0 });
      await b.send('Emulation.setCPUThrottlingRate', { rate: p.cpu });
      if (p.net) await b.send('Network.emulateNetworkConditions', { offline: false, ...p.net });
      await b.send('Page.addScriptToEvaluateOnNewDocument', { source: OBSERVE });
      const sep = page.includes('?') ? '&' : '?';
      await b.nav(`${STORE}${page}${sep}preview_theme_id=${THEME}&pb=0`, 2000);
      await sleep(p.net ? 12000 : 5000);
      const r = await b.ev(COLLECT);
      const title = await b.ev('document.title');
      await b.close();
      const rec = { profile: pname, path: page, run: i, title, ...r };
      results.push(rec);
      console.log(pname, page, i, JSON.stringify({ title: title.slice(0, 30), ttfb: r.ttfb, fcp: r.fcp, lcp: r.lcp, cls: r.cls, tbt: r.tbt, kb: r.kb, lcpEl: (r.lcpEl || '').slice(0, 90) }));
      await sleep(2000);
    }
  }
}
fs.writeFileSync(outFile, JSON.stringify(results, null, 1));
