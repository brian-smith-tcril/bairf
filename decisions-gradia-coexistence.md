# Decisions: working alongside gradia-integration

Evidence for every claim here is in `findings-still-blurry.md`.

## 1. Hook `Shell.Screenshot`, not `ScreenshotUI` (2026-12-02)

`extension.js` stops patching `ScreenshotUI.prototype.open`, `_saveScreenshot` and `_finishClosing`. It wraps two calls instead:

- `Shell.Screenshot.prototype.screenshot_stage_to_content`: takes the per-monitor captures right before the stock whole-stage capture, then keeps them next to the stage texture the call returns.
- `Shell.Screenshot.composite_to_stream`: when the texture argument is that stage texture and the crop rectangle lies inside one monitor whose scale is lower than the stage capture's, passes that monitor's texture, the crop and cursor position converted to that monitor's pixels, and that monitor's scale. Every other call passes through with its arguments untouched.

Why: `gradia-integration` assigns `open` and `_saveScreenshot` on the `Main.screenshotUI` instance and never calls the `_saveScreenshot` it replaced, so a prototype patch is not reached. Both the stock code and Gradia make these two `Shell.Screenshot` calls, looked up at call time, so the wrap works in either enable order.

Rejected: assigning `Main.screenshotUI._saveScreenshot` ourselves after Gradia.

- It replaces Gradia's `_captureScreenshot` for the capture button, losing annotations, the format setting and the toast on that path.
- Gradia's OCR, Ctrl+C and save-as paths call `_captureScreenshot` directly and would stay at the stage scale.
- It only holds while this extension is enabled after Gradia; toggling Gradia off and on puts it last again.

## 2. Only the screenshot UI's own capture is tracked (2026-12-02)

The `screenshot_stage_to_content` wrap acts only when `this === Main.screenshotUI._shooter` and the call is the promise form. The `screenshot` keybinding (`screenshot.js:1882`) makes the same call on its own `Shell.Screenshot` and saves the whole stage; it passes through.

Why: the per-monitor textures are released on the UI's `closed` signal. The keybinding path never opens the UI, so nothing would release them.

## 3. The stage texture is held by reference and compared by identity (2026-12-02)

The extension keeps `{texture, scale, monitors}` for the open UI and `composite_to_stream` compares its texture argument with `===`.

Not used: a `WeakMap` keyed by the texture. Nothing in JS holds that wrapper between open and save, and whether gjs keeps the wrapper of an otherwise unreferenced object alive was not checked.

## 4. Cleanup on `closed` (2026-12-02)

`Main.screenshotUI.connect('closed', ...)` replaces the `_finishClosing` patch. Both stock and Gradia reach `composite_to_stream` synchronously from the save call, before `close()` runs, so the state is still there when it is needed.

## 5. Gradia's size label is left alone (2026-12-02)

`resolutionOverlay.js` shows the selection times the highest monitor scale on every monitor. That is already twice the real pixel count on the scale-1 monitor today. Correcting it means patching Gradia's overlay and is a separate decision.

## 6. No upstream issue or pull request yet (2026-12-02)

Brian: the AI contribution policy of `AlexanderVanhee/gradia-capture` is unknown, so nothing is filed there for now.
