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

## Not yet established

- Whether the extension was loaded and enabled in shell pid 717663 when the 12:11:31 screenshot was saved.
- Which screenshot showed the size change, and whether it came from the screenshot UI or through Gradia.
- Whether the 12:11:31 PNG is a 2x upscale (pixel test not run).
- Whether gnome-shell 51.1's `screenshot.js` still has the members `extension.js` patches and reads.
- Whether `global.stage.paint_to_content(rect, scale, ...)` in mutter 51.1 paints a scale-1 monitor 1:1.
- Whether `gradia-integration` patches `ScreenshotUI` or takes its own capture.
