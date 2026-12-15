// Drives a headless Chrome over the DevTools protocol, with no dependencies.
// Adapted from review 878's screenshot-tooling/shot.mjs.
// usage: node strip-shot.mjs <port> <url> <expression-file> <width> <out.png> [<n> to open card n's dropdown | f<n> to show its trigger's focus ring]
// Sets a made-up, unsigned JWT payload cookie so frontend-base treats the browser as signed in;
// no request to the LMS is authenticated by it. Prints the measurements as JSON and saves a
// screenshot of the whole page at device pixel ratio 2.
import { readFileSync, writeFileSync } from 'node:fs';

const [port, url, exprFile, widthArg, outPng, openCard] = process.argv.slice(2);
const width = Number(widthArg);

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
await send('Emulation.setDeviceMetricsOverride', { width, height: 1200, deviceScaleFactor: 2, mobile: false });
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
if (value && value.pageHeight) {
  // The whole page in one viewport, so the screenshot has every card
  await send('Emulation.setDeviceMetricsOverride', { width, height: Math.ceil(value.pageHeight), deviceScaleFactor: 2, mobile: false });
  value = await settle();
}
if (openCard !== undefined && value && value.cards) {
  // "<n>" opens the dropdown of card n; "f<n>" only shows the focus ring of its trigger
  const focusOnly = String(openCard).startsWith('f');
  const index = Number(String(openCard).replace('f', ''));
  const trigger = `document.querySelectorAll('.course-card')[${index}].querySelector('.info-strip-trigger')`;
  // Paragon draws its ring for the .focus class as well as for :focus, and a background tab does not match :focus
  await evaluate(focusOnly ? `${trigger}.classList.add('focus')` : `${trigger}.click()`);
  value = await settle();
}
console.log(JSON.stringify(value, null, 2));
if (outPng && value && !value.error && !value.notReady) {
  // The made-up courses have no thumbnail file; a flat gray box stands in for each image that failed to load
  await evaluate(`(async () => {
    const gray = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'%3E%3Crect width='300' height='200' fill='%23d7d3d1'/%3E%3C/svg%3E";
    const failed = [...document.querySelectorAll('img')].filter((img) => img.complete && !img.naturalWidth);
    await Promise.all(failed.map((img) => new Promise((resolve) => { img.onload = resolve; img.onerror = resolve; img.alt = ''; img.src = gray; })));
  })()`);
  const { data } = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(outPng, Buffer.from(data, 'base64'));
  console.error(`saved ${outPng}`);
}
if (pageErrors.length) { console.error(`page errors (${pageErrors.length}):\n${[...new Set(pageErrors)].slice(0, 8).join('\n')}`); }
await fetch(`http://127.0.0.1:${port}/json/close/${tab.id}`);
ws.close();
