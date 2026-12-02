# Manual testing: Shell.Screenshot hooks alongside gradia-integration

Code under test: branch `shell-screenshot-hooks` (`1c9950f`) of `/var/home/bsmith/code/environment-stuff/GNOME-Sharp-Screenshots`.

Status: a plan. Nothing below has been run; the only check made so far is `make check` (syntax). Fill in each "Observed" as you go.

## Layout this plan assumes

- Laptop panel `eDP-1`: scale 2, logical 1920x1080.
- LG `HDMI-1`: scale 1, logical 3840x2160, primary.

Stock behaviour captures everything at scale 2, so on the LG a stock file is twice the selection in each direction and is a 2x upscale.

## Reading a result

Size: `file "<png>"`.

Sharpness, from this directory:

```
python3 -I check_upscale.py "<png>"
```

It prints `2x UPSCALE`, `not a 2x upscale` or `too little detail to tell`. Select something with text in it; a mostly flat selection gives the third answer.

Clipboard instead of a file:

```
wl-paste -t image/png > /tmp/clip.png && python3 -I check_upscale.py /tmp/clip.png
```

Gradia's size label shows the selection times 2 on both monitors. On the LG the expected file is half the label in each direction; on the laptop panel it equals the label.

Extension log lines, for the whole session:

```
journalctl --user -b -o cat | grep -i 'sharp-screenshots'
```

## Install

```
cd /var/home/bsmith/code/environment-stuff/GNOME-Sharp-Screenshots
git switch shell-screenshot-hooks
make install
```

Log out and back in. Do not enable it yet.

## Cases

Run them in order; 3 onward need the extension enabled.

### 1. Baseline, extension not enabled

`make status` first.

- Expected: `Enabled: No`.
- Observed:

Area selection with text on the LG, capture button.

- Expected: file size equals Gradia's label; `check_upscale.py` prints `2x UPSCALE`.
- Observed:

### 2. Enable

```
make enable
make status
```

- Expected: `Enabled: Yes` and `State: ACTIVE`.
- Observed:

### 3. Area on the LG, Gradia capture button

Same kind of selection as case 1.

- Expected: file width and height are each half of Gradia's label; `check_upscale.py` prints `not a 2x upscale`.
- Observed:

### 4. Area on the LG, Ctrl+C

Then paste check with the `wl-paste` line above.

- Expected: clipboard image width and height are each half of the label; `not a 2x upscale`.
- Observed:

### 5. Area on the LG with an annotation

Draw one rectangle with Gradia's rectangle tool around a word, then capture.

- Expected: file is half the label in each direction; the rectangle surrounds the same word in the file; `not a 2x upscale`.
- Observed:

### 6. Screen mode, LG selected

- Expected: file is 3840x2160; `not a 2x upscale`.
- Observed:

### 7. Screen mode, laptop panel selected

- Expected: file is 3840x2160 (unchanged from stock).
- Observed:

### 8. Area on the laptop panel

- Expected: file size equals Gradia's label (unchanged from stock).
- Observed:

### 9. Area spanning both monitors

- Expected: file size equals Gradia's label (unchanged from stock; one image cannot have two scales).
- Observed:

### 10. Window mode, a window on the LG

- Expected: a file is saved; same size as the same window gives with the extension disabled.
- Observed:

### 11. Pointer shown, area on the LG

Turn "show pointer" on, leave the pointer over a recognisable spot inside the selection, capture.

- Expected: the pointer is in the file, its tip on the same spot, and it is not doubled in size relative to the content around it.
- Observed:

### 12. Whole-stage shortcut

Shift+Print.

- Expected: a file is saved at 11520x4320 (unchanged from stock).
- Observed:

### 13. Gradia enabled after this extension

```
gnome-extensions disable gradia-integration@alexandervanhee.github.io
gnome-extensions enable gradia-integration@alexandervanhee.github.io
```

Repeat case 3.

- Expected: same as case 3.
- Observed:

### 14. Without Gradia

```
gnome-extensions disable gradia-integration@alexandervanhee.github.io
```

Area on the LG with the stock capture button, then screen mode with the LG selected.

- Expected: area file is the selection's logical size (the default selection right after login is 960x540); screen file is 3840x2160; both `not a 2x upscale`.
- Observed:

Re-enable Gradia afterwards:

```
gnome-extensions enable gradia-integration@alexandervanhee.github.io
```

### 15. Portal

Start a capture from the Gradia app (`be.alexandervanhee.gradia`), select an area on the LG.

- Expected: the image Gradia opens is half the label in each direction.
- Observed:

### 16. Disable restores stock

```
make disable
```

Repeat case 3.

- Expected: file size equals Gradia's label; `2x UPSCALE`.
- Observed:

### 17. Log

Run the `journalctl` line above after all cases.

- Expected: no line containing `[sharp-screenshots]`.
- Observed:

## If a case fails

- Case 3 gives a label-sized `2x UPSCALE` file and case 17 shows no log line: the swap in `composite_to_stream` did not happen. The first thing to check is whether the texture the save passes is the same object the capture stored (decision 3 in `decisions-gradia-coexistence.md`).
- A line `per-monitor capture failed`: `captureMonitors()` threw; the message after the colon is the error.
- A line `capture failed, falling back`: the swapped call was rejected and the stock arguments were used; the message after the colon is the error.
