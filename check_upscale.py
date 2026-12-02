#!/usr/bin/env python3
"""Report whether a PNG is a 2x bilinear upscale.

Usage: python3 -I check_upscale.py FILE...
       wl-paste -t image/png > /tmp/clip.png && python3 -I check_upscale.py /tmp/clip.png

A 2x bilinear upscale o of a source row s satisfies
    3*o[2i] - o[2i-1] == 3*o[2i+1] - o[2i+2]      (both are 2*s[i])
up to 8-bit rounding. Native-resolution pixels have no such parity: the
residual is the same size at even and odd x.

"within4" is the share of positions whose residual is at most 4, counted only
where the 4-pixel window spans at least 24 levels. Measured on 2026-12-02:
stock screenshots of the scale-1 monitor give even-x within4 of 0.998 to
1.000 and odd-x within4 of 0.07 to 0.16; a native-resolution estimate of the
same content gives 0.114 and 0.125.
"""
import sys

from PIL import Image


def measure(path):
    green = Image.open(path).convert("RGB").split()[1]
    width, height = green.size
    data = green.tobytes()
    small = [0, 0]
    count = [0, 0]
    for y in range(0, height, 3):
        row = data[y * width:(y + 1) * width]
        for x in range(1, width - 2):
            window = row[x - 1:x + 3]
            if max(window) - min(window) < 24:
                continue
            residual = abs(3 * row[x] - row[x - 1] - 3 * row[x + 1] + row[x + 2])
            parity = x & 1
            count[parity] += 1
            if residual <= 4:
                small[parity] += 1
    share = [small[p] / count[p] if count[p] else 0.0 for p in (0, 1)]
    return width, height, share, count


for path in sys.argv[1:]:
    width, height, (even, odd), (n_even, n_odd) = measure(path)
    if min(n_even, n_odd) < 500:
        verdict = "too little detail to tell"
    elif even >= 0.9 and odd < 0.5:
        verdict = "2x UPSCALE"
    else:
        verdict = "not a 2x upscale"
    print(f"{width}x{height}  even-x within4={even:.3f} (n={n_even})  "
          f"odd-x within4={odd:.3f} (n={n_odd})  {verdict}  {path}")
