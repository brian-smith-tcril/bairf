#!/usr/bin/env bash
# usage: crop-strips.sh <name>   Crops the top 100px of every card with a strip out of shots/<name>.png
# (device pixel ratio 2), 800px wide from the card's left edge, and stacks them into shots/<name>-strips.png.
set -eu
S=$(dirname "$0"); name=$1
args=$(python3 -I - "$S/shots/$name.json" <<'PY'
import json, sys
m = json.load(open(sys.argv[1]))
for c in m['cards']:
    if c.get('strip'):
        r = c['card']
        print(f"{int(800*2)}x{int(100*2)}+{int(r['left']*2)}+{int(r['top']*2)}")
PY
)
parts=()
i=0
for g in $args; do
  magick "$S/shots/$name.png" -crop "$g" +repage "$S/shots/$name-part-$i.png"
  parts+=("$S/shots/$name-part-$i.png")
  i=$((i+1))
done
magick "${parts[@]}" -background white -splice 0x12 -append "$S/shots/$name-strips.png"
for p in "${parts[@]}"; do rm -f -- "$p"; done
echo "$S/shots/$name-strips.png"
