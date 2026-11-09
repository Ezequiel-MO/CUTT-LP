#!/usr/bin/env node
// Headless Chrome capture over CDP (no dependencies; Node 22 global WebSocket).
// Emulates the viewport, so 390px widths are real (plain --window-size has a ~500px floor).
//
// node shot.mjs <url> <out.png | -> [--w 1440] [--h 900] [--full] [--reduced-motion] [--no-js]
//               [--wait 800] [--no-scroll] [--eval "<js expression, may return a promise>"] [--wait-after 600]
//
// --eval runs after load + fonts + --wait; its JSON result is printed; the screenshot is taken
// --wait-after ms later. Pass "-" as out to skip the screenshot.
// --full guard (R54): the page is scrolled through so lazy images load, then every document.images entry must be
// complete with naturalWidth > 0; otherwise nothing is written and the exit code is 1. --no-scroll skips the
// scroll-through (it exists to show the guard refusing a capture with unloaded lazy images).
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const [url, out] = args;
const opt = (n, d) => { const i = args.indexOf(n); return i === -1 ? d : args[i + 1]; };
const flag = (n) => args.includes(n);
const W = +opt('--w', 1440), H = +opt('--h', 900);
const EVAL = opt('--eval', null);
if (!url || !out) { console.error('usage: node shot.mjs <url> <out.png|-> [options]'); process.exit(2); }

const profile = mkdtempSync(join(process.env.TMPDIR || '/tmp', 'chrome-'));
const chrome = spawn('/usr/bin/google-chrome', [
  '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', 'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'] });
const exited = new Promise((r) => chrome.on('exit', r));
const cleanup = async () => {
  try { chrome.kill(); } catch {}
  await Promise.race([exited, new Promise((r) => setTimeout(r, 3000))]);
  try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {}
};
const killer = setTimeout(async () => { console.error('timeout'); await cleanup(); process.exit(1); }, 60000);

try {
  const wsUrl = await new Promise((res, rej) => {
    let buf = '';
    chrome.stderr.on('data', (d) => { buf += d; const m = buf.match(/DevTools listening on (ws:\/\/\S+)/); if (m) res(m[1]); });
    chrome.on('exit', () => rej(new Error('chrome exited')));
  });
  const ws = new WebSocket(wsUrl);
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));
  let id = 0; const pending = new Map(); const listeners = [];
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      const { res, rej } = pending.get(m.id); pending.delete(m.id);
      m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result);
    } else listeners.forEach((l) => l(m));
  });
  const send = (method, params = {}, sessionId) => new Promise((res, rej) => {
    const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params, sessionId }));
  });
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const s = (m, p) => send(m, p, sessionId);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  await s('Page.enable');
  await s('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: W < 600 });
  if (flag('--reduced-motion')) await s('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  if (flag('--no-js')) await s('Emulation.setScriptExecutionDisabled', { value: true });
  const loaded = new Promise((r) => listeners.push((m) => { if (m.method === 'Page.loadEventFired' && m.sessionId === sessionId) r(); }));
  await s('Page.navigate', { url });
  await loaded;
  await s('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => true)', awaitPromise: true });
  await sleep(+opt('--wait', 800));

  if (EVAL) {
    const r = await s('Runtime.evaluate', { expression: EVAL, awaitPromise: true, returnByValue: true });
    console.log(JSON.stringify(r.exceptionDetails ? { exception: r.exceptionDetails.text, detail: r.exceptionDetails.exception?.description } : r.result.value ?? null));
    await sleep(+opt('--wait-after', 600));
  }
  if (out !== '-') {
    const params = { format: 'png' };
    if (flag('--full')) {
      if (!flag('--no-scroll')) {
        await s('Runtime.evaluate', { awaitPromise: true, expression: `(async () => {
          const step = Math.max(200, innerHeight / 2);
          for (let y = 0; y < document.documentElement.scrollHeight; y += step) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); }
          scrollTo(0, 0);
        })()` });
      }
      let bad = [];
      for (let i = 0; i < 50; i++) {
        const r = await s('Runtime.evaluate', { returnByValue: true, expression: `[...document.images].filter((i) => !(i.complete && i.naturalWidth > 0)).map((i) => (i.currentSrc || i.src) + ' loading=' + i.loading)` });
        bad = r.result.value;
        if (!bad.length) break;
        await sleep(100);
      }
      if (bad.length) throw new Error(`refusing --full capture: ${bad.length} image(s) not loaded:\n  ${bad.join('\n  ')}`);
      const { cssContentSize } = await s('Page.getLayoutMetrics');
      params.captureBeyondViewport = true;
      params.clip = { x: 0, y: 0, width: W, height: Math.ceil(cssContentSize.height), scale: 1 };
    }
    const { data } = await s('Page.captureScreenshot', params);
    writeFileSync(out, Buffer.from(data, 'base64'));
    console.log('wrote', out);
  }
  ws.close();
} catch (e) {
  console.error(e.message); process.exitCode = 1;
} finally {
  clearTimeout(killer); await cleanup();
}
