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
ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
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
for (let attempt = 0; attempt < 120; attempt += 1) {
  await sleep(1000);
  value = await evaluate(expression).catch((error) => ({ error: String(error) }));
  if (value && !value.error && !value.notReady) { break; }
}
console.log(JSON.stringify(value, null, 2));

if (outPng && value && !value.error && !value.notReady) {
  await sleep(3000);
  const settled = await evaluate(expression);
  const clip = clipJson ? JSON.parse(clipJson) : settled.clip;
  const { data } = await send('Page.captureScreenshot', {
    format: 'png', captureBeyondViewport: true, clip: { ...clip, scale: 1 },
  });
  writeFileSync(outPng, Buffer.from(data, 'base64'));
  console.error(`saved ${outPng}`);
}

await fetch(`http://127.0.0.1:${port}/json/close/${tab.id}`);
ws.close();
