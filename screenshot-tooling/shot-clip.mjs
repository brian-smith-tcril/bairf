// Drives a headless Chrome over the DevTools protocol, with no dependencies.
// Adapted from the #878 review's screenshot-tooling/shot.mjs: no sign-in cookie (the catalog
// home page loads signed out), and the screenshots are clipped to rectangles the expression returns.
// usage: node shot-clip.mjs <port> <url> <expression-file> <width> <height> <out-prefix>
//   saves <out-prefix>-<key>.png for every key of the expression's value that ends in "clip" or "Clip".
import { readFileSync, writeFileSync } from 'node:fs';

const [port, url, exprFile, widthArg, heightArg, outPrefix] = process.argv.slice(2);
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

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: false });
await send('Page.navigate', { url });

const expression = readFileSync(exprFile, 'utf8');
let previous = null;
let value = null;
for (let attempt = 0; attempt < 60; attempt += 1) {
  await sleep(750);
  const next = await evaluate(expression).catch((error) => ({ error: String(error) }));
  if (next && !next.error && !next.notReady && JSON.stringify(next) === JSON.stringify(previous)) { value = next; break; }
  previous = next;
}
if (!value) { value = previous; }
console.log(JSON.stringify(value, null, 2));
if (outPrefix && value && !value.error && !value.notReady) {
  for (const [key, clip] of Object.entries(value)) {
    if (!/clip$/i.test(key) || !clip) { continue; }
    const { data } = await send('Page.captureScreenshot', {
      format: 'png', captureBeyondViewport: true, clip: { ...clip, scale: 1 },
    });
    const out = `${outPrefix}-${key}.png`;
    writeFileSync(out, Buffer.from(data, 'base64'));
    console.error(`saved ${out}`);
  }
}
if (pageErrors.length) { console.error(`page errors (${pageErrors.length}):\n${[...new Set(pageErrors)].slice(0, 8).join('\n')}`); }
await fetch(`http://127.0.0.1:${port}/json/close/${tab.id}`);
ws.close();
