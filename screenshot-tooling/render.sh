#!/usr/bin/env bash
# usage: render.sh <name> [<card index to open>]   One render at 1440 wide, the strips cropped, a one-line summary per card.
set -eu
S=$(dirname "$0"); name=$1
node "$S/strip-shot.mjs" 9222 'http://apps.local.openedx.io:1996/learner-dashboard/?harness=1' "$S/measure-strip.js" 1440 "$S/shots/$name.png" ${2:-} > "$S/shots/$name.json" 2> "$S/shots/$name.err" || true
grep -v '^saved' "$S/shots/$name.err" | head -6 || true
python3 -I - "$S/shots/$name.json" <<'PY'
import json, sys
m = json.load(open(sys.argv[1]))
if not m or m.get('notReady') or m.get('error'):
    print(m); sys.exit()
for i, c in enumerate(m['cards']):
    s = c.get('strip')
    if not s: continue
    L = c['labels']; t = c['trigger']; b = c['badge']; mo = c['more']; ic = c['icon']['rect']
    gap = lambda a, b: round(b['left'] - a['right'], 1)
    line = f"{i}: strip {s['rect']['height']} font {s['style']['font-size']} | inset {round(c['leadIn']['rect']['left'] - s['rect']['left'],1)} | icon {ic['width']} | text>icon {gap(c['leadIn']['text'], ic)} icon>label {gap(ic, L[0]['rect'])} | labels {len(L)}"
    if len(L) > 1: line += f" bullet {L[1]['bullet']}"
    if t: line += f" | label>more {gap(L[-1]['rect'], mo['rect'])} more h {mo['rect']['height']} line>badge {round(b['rect']['left'] - mo['rect']['left'],1)} | trigger {t['rect']['width']}x{t['rect']['height']} badge {b['rect']['width']}x{b['rect']['height']} font {b['style']['font-size']} arrow {c['arrow']['rect']['width']} | right {round(s['rect']['right'] - t['rect']['right'],1)}"
    print(line)
if m.get('popup'):
    print('popup', m['popup']['rect'], [(x['text'], x['markerColor'], x['textColor'], x['fontSize']) for x in m['popup']['items']])
PY
"$S/crop-strips.sh" "$name" > /dev/null
