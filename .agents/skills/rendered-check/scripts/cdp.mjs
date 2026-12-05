// Small Chrome DevTools Protocol helper for headless Chromium checks.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// A timeout to race against, which doesn't keep the process alive once the race is decided.
const timeout = (ms) => new Promise((r) => setTimeout(r, ms).unref());

// Headless Chromium reports no fine pointer, so hover rules gated on `(any-pointer: fine)` never
// match unless the pointer is declared.
const FINE_POINTER =
  '--blink-settings=primaryPointerType=4,availablePointerTypes=4,primaryHoverType=2,availableHoverTypes=2';

// Browsers still running when the script ends, crashes or is interrupted are stopped and their profiles removed.
const running = new Set();
process.on('exit', () => running.forEach((stop) => stop()));
for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => process.exit(1));

// CHROME_PATH, else the first Chromium or Chrome on PATH.
function findBrowser() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const dirs = (process.env.PATH || '').split(path.delimiter);
  for (const name of ['chromium-browser', 'chromium', 'google-chrome-stable', 'google-chrome', 'chrome']) {
    for (const dir of dirs) {
      const file = path.join(dir, name);
      try {
        fs.accessSync(file, fs.constants.X_OK);
        return file;
      } catch {}
    }
  }
  throw new Error('No Chromium or Chrome found on PATH; set CHROME_PATH to its executable.');
}

// One DevTools session on a page target: send, evaluate, navigate, screenshot and real input.
async function attach(wsUrl) {
  const ws = new WebSocket(wsUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const pending = new Map();
  const listeners = [];
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && pending.has(d.id)) {
      pending.get(d.id)(d);
      pending.delete(d.id);
    } else if (d.method) listeners.forEach((l) => l(d));
  };
  const send = (method, params = {}) =>
    new Promise((r) => {
      const i = ++id;
      pending.set(i, r);
      ws.send(JSON.stringify({ id: i, method, params }));
    });
  await send('Page.enable');
  await send('Runtime.enable');

  const ev = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (r.result?.exceptionDetails) {
      return { __error: r.result.exceptionDetails.exception?.description ?? r.result.exceptionDetails.text };
    }
    return r.result?.result?.value;
  };
  const viewport = (width, height = 900, scale = 1) =>
    send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile: width < 750 });
  const nav = async (url, wait = 2500) => {
    const loaded = new Promise((r) => {
      const l = (d) => {
        if (d.method === 'Page.loadEventFired') {
          listeners.splice(listeners.indexOf(l), 1);
          r();
        }
      };
      listeners.push(l);
    });
    await send('Page.navigate', { url });
    await Promise.race([loaded, timeout(30000)]);
    await sleep(wait);
  };
  const shot = async (file, clip) => {
    const r = await send('Page.captureScreenshot', {
      format: 'png',
      ...(clip ? { clip: { ...clip, scale: 1 } } : {}),
      captureBeyondViewport: false,
    });
    fs.writeFileSync(file, Buffer.from(r.result.data, 'base64'));
  };
  // Real input: Horizon reacts to trusted events only (focus-visible, predictive search typing).
  // Enter and Space carry their text, or Chromium doesn't activate the focused button or link.
  const KEY_TEXT = { Enter: '\r', ' ': ' ' };
  const key = async (key, code = key, keyCode = 0) => {
    const text = KEY_TEXT[key];
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: keyCode, ...(text ? { text } : {}) });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: keyCode });
  };
  const move = (x, y) => send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
  const click = async (x, y) => {
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
  };
  const type = (text) => send('Input.insertText', { text });
  return { send, ev, viewport, nav, shot, key, move, click, type, listeners, ws };
}

// Requests that never affect what's captured: Shopify telemetry and the checkout assets the storefront prefetches.
export const BLOCK_DEFAULT = [
  '*://otlp-http-production.shopifysvc.com/*',
  '*://monorail-edge.shopifysvc.com/*',
  '*://error-analytics-sessions-production.shopifysvc.com/*',
  '*/cdn/shopifycloud/checkout-web/*',
];

// Only the preview and Shopify's CDNs count toward "network quiet". Third-party frames (a live map, Shop's
// sign-in frame) and the web-pixels sandbox can stay pending indefinitely without changing the capture, and
// prefetches (types Other and Prefetch, such as the checkout assets above) are background work.
// What a tab's network is doing: requests in flight, a counter that moves on every start and finish, and the
// status of the main document (the first document response from the preview; frames come later).
export function trackNetwork(tab, base) {
  const counted = new RegExp(`^(${base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}|https://([a-z0-9-]+\\.)?(cdn\\.shopify\\.com|shopifycdn\\.com))/(?!web-pixels@)`);
  const live = new Map();
  const n = { seq: 0, status: 0, live };
  tab.listeners.push((d) => {
    const p = d.params;
    if (d.method === 'Network.requestWillBeSent') {
      if (p.type === 'Ping' || p.type === 'CSPViolationReport' || p.type === 'Prefetch' || p.type === 'Other' || !counted.test(p.request.url)) return;
      live.set(p.requestId, `${p.type} ${p.request.url.slice(0, 120)}`); n.seq++;
    } else if (d.method === 'Network.responseReceived') {
      if (!n.status && p.type === 'Document' && p.response.url.startsWith(base)) n.status = p.response.status;
    } else if (d.method === 'Network.loadingFinished' || d.method === 'Network.loadingFailed') {
      if (live.delete(p.requestId)) n.seq++;
    }
  });
  n.quiet = async (ms, max) => {
    const t0 = performance.now();
    let mark = -1, since = t0;
    while (performance.now() - t0 < max) {
      if (n.seq !== mark || live.size) { mark = n.seq; since = performance.now(); }
      else if (performance.now() - since >= ms) return true;
      await sleep(20);
    }
    return false;
  };
  return n;
}

// In the page: fonts loaded, two frames drawn, images near the viewport decoded, and the number of finite
// animations or transitions still running (infinite ones, such as marquees, don't count).
const SETTLE = `(async () => {
  const frames = (n) => new Promise((r) => { const f = (i) => (i ? requestAnimationFrame(() => f(i - 1)) : r()); f(n); });
  await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 3000))]);
  await frames(2);
  const near = [...document.images].filter((i) => { if (!i.complete || !i.naturalWidth) return false; const r = i.getBoundingClientRect(); return r.height > 0 && r.bottom > -300 && r.top < innerHeight + 300; });
  await Promise.race([Promise.all(near.map((i) => i.decode().catch(() => {}))), new Promise((r) => setTimeout(r, 1500))]);
  return document.getAnimations().filter((a) => { if (a.playState !== 'running') return false; const t = a.effect && a.effect.getComputedTiming(); return t && Number.isFinite(t.endTime) && typeof a.currentTime === 'number' && t.endTime - a.currentTime > 0; }).length;
})()`;

// Wait until the network has been quiet for `ms` and nothing is animating, up to `max`. Returns false on timeout.
export async function settle(tab, net, ms = 300, max = 8000) {
  const t0 = performance.now();
  for (;;) {
    if (!(await net.quiet(ms, Math.max(0, max - (performance.now() - t0))))) {
      if (process.env.DEBUG) console.log('  not quiet:', [...net.live.values()].slice(0, 8));
      return false;
    }
    const mark = net.seq;
    const running = await tab.ev(SETTLE);
    if (running === 0 && net.seq === mark && net.live.size === 0) return true;
    if (performance.now() - t0 > max) return false;
    await sleep(40);
  }
}

// With no `port`, Chromium picks a free one and reports it in the profile's DevToolsActivePort file, so
// scripts can run side by side. Pass a port only to attach another tool to that browser.
export async function launch({ port = 0, fine = true, profile, extra = [], scrollbars = false } = {}) {
  // A new profile for each launch, so every run starts with an empty cart and no cookies; a profile the
  // caller names is kept.
  const bin = findBrowser();
  const temporary = !profile;
  profile ??= fs.mkdtempSync(path.join(os.tmpdir(), 'gamma-cdp-'));
  const portFile = path.join(profile, 'DevToolsActivePort');
  fs.rmSync(portFile, { force: true });
  const args = ['--headless=new', `--remote-debugging-port=${port}`, '--no-first-run', '--disable-gpu', `--user-data-dir=${profile}`];
  if (!scrollbars) args.push('--hide-scrollbars');
  if (fine) args.push(FINE_POINTER);
  // In its own process group, so stopping it also stops its renderer and helper processes.
  const chrome = spawn(bin, [...args, ...extra, 'about:blank'], { stdio: 'ignore', detached: true });
  const signal = (name) => {
    try {
      process.kill(-chrome.pid, name);
    } catch {}
  };
  const removeProfile = () => {
    if (temporary) fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
  };
  const stop = () => {
    signal('SIGKILL');
    removeProfile();
  };
  running.add(stop);

  let target;
  for (let i = 0; i < 80 && !target; i++) {
    try {
      if (!port) port = Number(fs.readFileSync(portFile, 'utf8').split('\n')[0]) || 0;
      if (port) target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page');
    } catch {}
    if (!target) await sleep(250);
  }
  if (!target) throw new Error(`Chromium didn't start (${bin}, port ${port || 'auto'})`);

  const page = await attach(target.webSocketDebuggerUrl);
  let browserSession;

  // A new window in the same browser, so it shares the profile's cookies, cart and localStorage with the
  // other tabs but starts as a fresh page (including one that never had touch emulation). Close it with
  // its own `close()`; the browser stays up.
  const newTab = async ({ background = false } = {}) => {
    browserSession ??= await (async () => {
      const { webSocketDebuggerUrl } = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
      const bws = new WebSocket(webSocketDebuggerUrl);
      await new Promise((r) => (bws.onopen = r));
      let n = 0;
      const wait = new Map();
      bws.onmessage = (m) => {
        const d = JSON.parse(m.data);
        if (d.id && wait.has(d.id)) wait.get(d.id)(d), wait.delete(d.id);
      };
      return (method, params) => new Promise((r) => { wait.set(++n, r); bws.send(JSON.stringify({ id: n, method, params })); });
    })();
    const { result } = await browserSession('Target.createTarget', { url: 'about:blank', newWindow: true, background });
    const tab = await attach(`ws://127.0.0.1:${port}/devtools/page/${result.targetId}`);
    tab.close = async () => {
      try {
        tab.ws.close();
      } catch {}
      await browserSession('Target.closeTarget', { targetId: result.targetId });
    };
    return tab;
  };
  const close = async () => {
    try {
      page.ws.close();
    } catch {}
    running.delete(stop);
    if (chrome.exitCode === null && chrome.signalCode === null) {
      const exited = new Promise((r) => chrome.once('exit', r));
      signal('SIGTERM');
      await Promise.race([exited, timeout(5000)]);
      signal('SIGKILL');
    }
    removeProfile();
  };
  return { ...page, newTab, close, pid: chrome.pid };
}
