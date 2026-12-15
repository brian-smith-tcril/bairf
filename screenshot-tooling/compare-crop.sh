#!/usr/bin/env bash
# usage: compare-crop.sh <name> <height> <card index>...   Crops the top <height> px of each named card, at the card's
# full width, out of shots/<name>.png (device pixel ratio 2) and stacks them into shots/<name>-cmp.png.
set -eu
S=$(dirname "$0"); name=$1; height=$2; shift 2
parts=()
for i in "$@"; do
  g=$(python3 -I - "$S/shots/$name.json" "$i" "$height" <<'PY'
import json, sys
c = json.load(open(sys.argv[1]))['cards'][int(sys.argv[2])]['card']
print(f"{round(c['width']*2)}x{int(sys.argv[3])*2}+{round(c['left']*2)}+{round(c['top']*2)}")
PY
)
  magick "$S/shots/$name.png" -crop "$g" +repage "$S/shots/$name-cmp-part-$i.png"
  parts+=("$S/shots/$name-cmp-part-$i.png")
done
magick "${parts[@]}" -background white -splice 0x16 -append -bordercolor white -border 16 "$S/shots/$name-cmp.png"
for p in "${parts[@]}"; do rm -f -- "$p"; done
echo "$S/shots/$name-cmp.png"
