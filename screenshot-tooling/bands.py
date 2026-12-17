import subprocess, sys
img, x, y, w, h, thr = sys.argv[1], *map(int, sys.argv[2:6]), sys.argv[6]
# one pixel per row: the darkest pixel of each row inside the crop
out = subprocess.run(['magick', img, '-crop', f'{w}x{h}+{x}+{y}', '+repage', '-colorspace', 'Gray', '-scale', f'{w}x{h}!',
                      '-morphology', 'Erode', f'Rectangle:{w}x1', '-crop', f'1x{h}+0+0', '+repage', '-depth', '8', 'txt:-'],
                     capture_output=True, text=True).stdout.splitlines()[1:]
vals = []
for line in out:
    v = line.split('gray(')[1].split(')')[0] if 'gray(' in line else line.split('(')[1].split(')')[0].split(',')[0]
    vals.append(float(v.rstrip('%')) * (2.55 if v.endswith('%') else 1))
bg = max(vals); t = float(thr)
bands = []; start = None
for i, v in enumerate(vals):
    ink = v < bg - t
    if ink and start is None: start = i
    if not ink and start is not None: bands.append((start, i - 1)); start = None
if start is not None: bands.append((start, len(vals) - 1))
print('background', round(bg), '| rows', len(vals))
prev = None
for a, b in bands:
    print(f'  ink rows {a:4d}-{b:4d}  height {b - a + 1:3d}' + (f'   gap above {a - prev - 1:3d}' if prev is not None else ''))
    prev = b
