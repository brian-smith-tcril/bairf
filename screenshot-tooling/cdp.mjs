// Drives a headless Chrome over the DevTools protocol, with no dependencies.
// usage: node cdp.mjs <port> <url> <expression-file> [<out.png> <clip-json>]
// Evaluates the expression file in the page and prints the JSON result. With an
// output path and a clip ({x,y,width,height} in CSS pixels), saves a screenshot.
import { readFileSync, writeFileSync } from 'node:fs';

const [port, url, exprFile, outPng, clipJson] = process.argv.slice(2);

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
    pageErrors.push(`exception: ${(d.exception && d.exception.description) || d.text}`.slice(0, 600));
  }
  if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error' && !String(message.params.args[0] && message.params.args[0].value).includes('defaultProps')) {
    pageErrors.push(`console.error: ${message.params.args.map((a) => a.value || a.description || '').join(' ')}`.slice(0, 600));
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
  const { result, exceptionDetails } = await send('Runtime.evaluate', {
    expression, returnByValue: true, awaitPromise: true,
  });
  if (exceptionDetails) { throw new Error(JSON.stringify(exceptionDetails)); }
  return result.value;
};
const sleep = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', {
  width: 1280, height: 1000, deviceScaleFactor: 2, mobile: false,
});
await send('Page.navigate', { url });

const expression = readFileSync(exprFile, 'utf8');
let value;
for (let attempt = 0; attempt < 30; attempt += 1) {
  await sleep(1000);
  value = await evaluate(expression).catch((error) => ({ error: String(error) }));
  if (value && !value.error && !value.notReady) { break; }
}
if (!outPng) { console.log(JSON.stringify(value, null, 2)); }

if (outPng && value && !value.error && !value.notReady) {
  // Wait until two measurements in a row agree, so late layout (truncation, images) has finished.
  let settled = await evaluate(expression);
  for (let attempt = 0; attempt < 15; attempt += 1) {
    await sleep(2000);
    const next = await evaluate(expression);
    const same = JSON.stringify(next) === JSON.stringify(settled);
    settled = next;
    if (same) { break; }
  }
  value = settled;
  const clip = clipJson ? JSON.parse(clipJson) : settled.clip;
  const { data } = await send('Page.captureScreenshot', {
    format: 'png', captureBeyondViewport: true, clip: { ...clip, scale: 1 },
  });
  console.log(JSON.stringify(value, null, 2));
  writeFileSync(outPng, Buffer.from(data, 'base64'));
  console.error(`saved ${outPng}`);
}

if (pageErrors.length) { console.error(`page errors (${pageErrors.length}):\n${[...new Set(pageErrors)].slice(0, 8).join('\n')}`); }
await fetch(`http://127.0.0.1:${port}/json/close/${tab.id}`);
ws.close();
