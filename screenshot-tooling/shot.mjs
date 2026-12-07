// Drives a headless Chrome over the DevTools protocol, with no dependencies.
// Adapted from the card-view-font-size effort's screenshot-tooling/cdp.mjs.
// usage: node shot.mjs <port> <url> <expression-file> <width> <height> <scroll> <out.png>
//   scroll: 0 for the top of the page, or "stuck" to scroll until the courses heading is pinned.
// Sets a made-up, unsigned JWT payload cookie so frontend-base treats the browser as signed in;
// no request to the LMS is authenticated by it.
import { readFileSync, writeFileSync } from 'node:fs';

const [port, url, exprFile, widthArg, heightArg, scroll, outPng] = process.argv.slice(2);
const width = Number(widthArg); const height = Number(heightArg);

const tab = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });

let nextId = 0;
const pending = new Map();
const pageErrors = [];
ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  if (message.method === 'Runtime.exceptionThrown') {
    const d = message.params.exceptionDetails;
    pageErrors.push(`exception: ${(d.exception && d.exception.description) || d.text}`.slice(0, 500));
  }
  if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
    pageErrors.push(`console.error: ${message.params.args.map((a) => a.value || a.description || '').join(' ')}`.slice(0, 500));
  }
  if (message.id && pending.has(message.id)) {
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) { reject(new Error(JSON.stringify(message.error))); } else { resolve(message.result); }
  }
};
const send = (method, params = {}) => new Promise((resolve, reject) => {
  nextId += 1;
  pending.set(nextId, { resolve, reject });
  ws.send(JSON.stringify({ id: nextId, method, params }));
});
const evaluate = async (expression) => {
  const { result, exceptionDetails } = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (exceptionDetails) { throw new Error(JSON.stringify(exceptionDetails)); }
  return result.value;
};
const sleep = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });
const base64url = (object) => Buffer.from(JSON.stringify(object)).toString('base64url');

await send('Page.enable');
await send('Runtime.enable');
await send('Network.enable');
const payload = {
  user_id: 1, preferred_username: 'harness', name: 'Harness User', email: 'harness@example.com',
  administrator: false, roles: [], exp: Math.floor(Date.now() / 1000) + 3600,
};
await send('Network.setCookie', {
  name: 'edx-jwt-cookie-header-payload',
  value: `${base64url({ alg: 'none', typ: 'JWT' })}.${base64url(payload)}`,
  domain: '.local.openedx.io',
  path: '/',
});
await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: false });
await send('Page.navigate', { url });

const expression = readFileSync(exprFile, 'utf8');
const settle = async () => {
  let previous = null;
  for (let attempt = 0; attempt < 40; attempt += 1) {
    await sleep(750);
    const next = await evaluate(expression).catch((error) => ({ error: String(error) }));
    if (next && !next.error && !next.notReady && JSON.stringify(next) === JSON.stringify(previous)) { return next; }
    previous = next;
  }
  return previous;
};

let value = await settle();
if (scroll === 'stuck' && value && value.container) {
  // Scroll far enough that the heading has to pin: its page position plus a few card heights.
  await evaluate(`window.scrollTo(0, ${Math.round(value.container.rect.top + 600)})`);
  value = await settle();
}
console.log(JSON.stringify(value, null, 2));
if (outPng && value && !value.error && !value.notReady) {
  const { data } = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(outPng, Buffer.from(data, 'base64'));
  console.error(`saved ${outPng}`);
}
if (pageErrors.length) { console.error(`page errors (${pageErrors.length}):\n${[...new Set(pageErrors)].slice(0, 8).join('\n')}`); }
await fetch(`http://127.0.0.1:${port}/json/close/${tab.id}`);
ws.close();
