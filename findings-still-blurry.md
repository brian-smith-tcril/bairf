# Still blurry after trying the extension

Report (2026-12-02): "i tried using this and it changed the size of the screenshots but they still were coming out blurry".

Code under investigation: `extension.js` at `90f37e8` in `/var/home/bsmith/code/environment-stuff/GNOME-Sharp-Screenshots`.

## Confirmed

Machine state, read 2026-12-02 around 12:25:

- GNOME Shell 51.1, mutter 51.1, Wayland.
- `eDP-1`: 3840x2160 at scale 2, logical 1920x1080 at (0, 864).
- `HDMI-1` (LG HDR 4K): 3840x2160 at scale 1, logical 3840x2160 at (1920, 0), primary.
- Stock capture scale is therefore 2; anything on `HDMI-1` is captured at 2x its native pixels.
- `gradia-integration@alexandervanhee.github.io` is enabled.

Install timeline, from the journal, the trash and file times:

- 12:04:40 `~/Downloads/GNOME-Sharp-Screenshots-main.zip` downloaded (commit `90f37e8`).
- 12:08:05 shell pid 712175 logs `Could not load extension GNOME-Sharp-Screenshots-main: Error: UUID "sharp-screenshots@local" from metadata.json does not match directory name "GNOME-Sharp-Screenshots-main"`.
- 12:08:50 `~/.local/share/gnome-shell/extensions/GNOME-Sharp-Screenshots-main` moved to the trash.
- 12:11:09 shell pid 717663 starts (the running shell).
- 12:11:31 `~/Pictures/Screenshots/Screenshot From 2026-12-02 12-11-31.png` saved, 1920x1080.
- 12:13 `~/.local/share/gnome-shell/extensions/` last modified; it now holds only `ddterm@amezin.github.com`.
- Now: `gnome-extensions info sharp-screenshots@local` says the extension doesn't exist; `sharp-screenshots@local` is in `org.gnome.shell disabled-extensions` and not in `enabled-extensions`.
- The journal for this boot has no line containing `[sharp-screenshots]`.

Observation about the 12:11:31 file: 1920x1080 equals the screenshot UI's default selection on the primary monitor (a quarter of 3840x2160 logical, 960x540) at scale 2. The extension's crop path would give 960x540 for that selection.

## Mechanism

`gradia-integration` replaces the save path on the instance, so the prototype patch in `extension.js` is never reached.

- `extension.js:96` here assigns `ScreenshotUI.prototype._saveScreenshot`, and `:78` assigns `ScreenshotUI.prototype.open`.
- `/usr/share/gnome-shell/extensions/gradia-integration@alexandervanhee.github.io/extension.js:406` and `:413` assign `Main.screenshotUI.open` and `Main.screenshotUI._saveScreenshot` as own properties of the instance. An own property shadows the prototype's.
- Gradia's `_saveScreenshot` calls its own `_captureScreenshot` (`:529`). For area and screen mode that crops `ui._stageScreenshot.get_content()` at `ui._getSelectedGeometry(true)` and `ui._scale` (`:605`-`:627`): the shared capture at the highest monitor scale.
- `_originalSaveScreenshot` is bound at `:385` and restored in `disable()` at `:430`; it is called nowhere.
- Enable order does not change the saved pixels. Gradia first: its bound `_originalOpen` is the stock `open`, so the per-monitor captures are not even taken. This extension first: Gradia's `_originalOpen` is the patched `open`, the per-monitor captures are taken, and nothing reads them.

Pixel test on today's screenshots (`3*o[2i] - o[2i-1] == 3*o[2i+1] - o[2i+2]` holds along a row for a 2x bilinear upscale; counted where the 4-pixel window spans at least 24 levels):

| file | size | even-x mean residual | even-x within 4 | odd-x mean residual | odd-x within 4 |
|---|---|---|---|---|---|
| 12-11-31 | 1920x1080 | 0.94 | 0.998 | 28.44 | 0.155 |
| 11-53-51 | 1510x688 | 0.88 | 1.000 | 39.05 | 0.100 |
| 10-15-19 | 1184x272 | 0.88 | 1.000 | 42.74 | 0.072 |
| 09-34-21 | 1146x428 | 0.75 | 1.000 | 35.68 | 0.085 |

The 12:11:31 file is a 2x bilinear upscale like the three taken before the extension existed on this machine: it is the stock scale-2 capture, not the crop path of `extension.js`.

gnome-shell 51.1 `screenshot.js` (extracted from `/usr/lib64/gnome-shell/libshell-51.so`) still matches what `extension.js` assumes: `open()` at 1999 with the `!this.visible` capture branch at 2013, `this._scale` set at 2049, `_finishClosing()` at 2111, `_getSelectedGeometry(rescale)` at 2287, `_saveScreenshot()` at 2327, `captureScreenshot(texture, geometry, scale, cursor)` exported at 2802 and calling `Shell.Screenshot.composite_to_stream` at 2812.

`extensionSystem.js:297` `disableExtension(uuid)` returns before writing `disabled-extensions` unless the running shell has the uuid in `this._extensions`, so `sharp-screenshots@local` being in that key means a shell had it loaded under that uuid at some point.

Gradia's annotation overlay scales strokes by `pixbuf.get_width() / selW` (`_compositeStrokesOntoPixbuf`, `:778`-`:786`), not by `ui._scale`.

## Upstream state of gradia-capture (checked 2026-12-02)

`AlexanderVanhee/gradia-capture` (renamed from `gradia-companion`), `master` at `0b7e47e` (2026-10-16):

- The installed `extension.js`, `screenshotStore.js`, `gradiaIntegration.js` and `settings.js` are byte-identical to `src/` at `0b7e47e`.
- `src/extension.js:406` and `:413` still assign `Main.screenshotUI.open` and `Main.screenshotUI._saveScreenshot` on the instance; `:618`-`:619` still crop at `ui._getSelectedGeometry(true)` and `ui._scale`. No file in `src/` calls `get_monitor_scale` or takes a per-monitor capture.
- All 23 issues and 21 pull requests, listed by title: none is about blur, sharpness, scale or mixed-scale monitors.
- Open PR `AlexanderVanhee/gradia-capture#40` ("Fix regressions on GNOME 51"): no added or removed line touches `_saveScreenshot`, `_scale`, `_stageScreenshot`, `_getSelectedGeometry` or `composite_to_stream`.
- Branches `pin`, `selection`, `save-as`: no diff against `master` on `ui._scale` or `_stageScreenshot`.

## Load order and hook points (read 2026-12-02)

Enable order, gnome-shell 51.1 `extensionSystem.js`:

- `_getEnabledExtensions()` (`:548`) is the session-mode extensions, then `enabled-extensions` in list order, sorted by `_compareExtensions` (`:688`): more `session-modes` entries first. Neither `metadata.json` lists `session-modes`, so list order decides.
- `enableExtension(uuid)` (`:277`) pushes a newly enabled uuid on the end of `enabled-extensions`. `gradia-integration` is already in the list, so `sharp-screenshots@local` is enabled after it, at runtime and at every login.
- `_callExtensionDisableWithRebase` (`:195`): disabling an extension first disables every extension enabled after it, in reverse, then re-enables them.

With Gradia enabled first, its `_originalOpen` (`:384`) is the stock `open` bound to the instance, so neither prototype patch in `extension.js` (`open` at `:78`, `_saveScreenshot` at `:96`) is reached.

Gradia entry points that call `_captureScreenshot` without going through `_saveScreenshot`: OCR (`:1266`), Ctrl+C (`:1301`), save-as (`:1311`).

Calls that neither extension shadows, both looked up at call time:

- `this._shooter.screenshot_stage_to_content()` in stock `open()` (`screenshot.js:2047`). `shell_screenshot_screenshot_stage_to_content` (`shell-screenshot.c`, tag 51.1) calls `grab_screenshot_content` synchronously, which calls `clutter_stage_paint_to_content (stage, &screenshot_rect, scale, NULL, CLUTTER_PAINT_FLAG_NO_CURSORS, &error)` with the whole-stage rect and the scale from `clutter_stage_get_capture_final_size` (maximum over the views the rect touches). `captureMonitors()` in `extension.js:43` makes the same call with one monitor's rect and scale.
- `Shell.Screenshot.composite_to_stream(...)`, called by stock `captureScreenshot` (`screenshot.js:2812`) and by Gradia's `captureAndStoreScreenshot` (`screenshotStore.js:254`). In C it crops with `cogl_sub_texture_new (ctx, texture, x, y, width, height)` and paints the cursor at `((cursor_x - x) / scale, (cursor_y - y) / scale)` on a surface whose device scale is `scale`; nothing is resampled.
- `Gio._promisify` returns early when `_original_<name>` already exists on the object, and `screenshot.js:23`-`:24` has already promisified both methods.
- `ScreenshotUI` emits `closed` at the end of `_finishClosing()` (`screenshot.js:2132`).

`clutter_stage_paint_to_content` (mutter 51.1 `clutter-stage.c:2824`) allocates a `round(rect.width * scale)` by `round(rect.height * scale)` texture and paints the stage with the viewport offset by `-(rect.x * scale)`, `-(rect.y * scale)`.

Gradia's size label (`resolutionOverlay.js:99`-`:111`) shows the selection times the highest monitor scale.

## Not established

- Which screenshot showed the size change. The only file saved since the extension could have loaded is the stock-sized 12:11:31 one; with `gradia-integration` enabled this extension cannot change the saved size.
- Whether `extension.js`'s crop path is sharp when it does run. Nothing on this machine has exercised it: `global.stage.paint_to_content(rect, scale, ...)` in mutter 51.1 was not read, and no screenshot was taken with `gradia-integration` disabled.

## Separate finding

A GitHub zip unpacks to `GNOME-Sharp-Screenshots-main`, which the shell refuses because the directory name must equal the uuid `sharp-screenshots@local`. `make install` and `make link` produce the right name.
