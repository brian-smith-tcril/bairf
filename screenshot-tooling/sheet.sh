#!/usr/bin/env bash
# usage: sheet.sh <round> <out.png> <variant>...
# Crops the first two cards of each named variant out of shots/<round>.png (device pixel ratio 2, boxes from
# shots/<round>.json) and stacks them under the Figma frame, which is scaled so its cards are as wide as the rendered ones.
set -eu
S=$(dirname "$0"); round=$1; out=$2; shift 2
tmp=$(mktemp -d)
label() { magick -background white -fill '#333333' -pointsize 26 label:"$1" -bordercolor white -border 24x14 "$tmp/label-$2.png"; }
read -r cardw clipy < <(python3 -I - "$S/shots/$round.json" <<'PY'
import json,sys
d=json.load(open(sys.argv[1])); s=next(iter(d['sections'].values()))
print(s['cards'][0]['width'], d['clip']['y'])
PY
)
# Figma frame: 2500px wide, each card 1185px wide
scale=$(python3 -I -c "print(round($cardw*2/1185*100, 3))")
label "Figma (Brian's screenshot, scaled to the same card width)" figma
magick "$S/../images/figma-certificate-cards.png" -resize "$scale%" -bordercolor white -border 24x0 "$tmp/figma.png"
parts=("$tmp/label-figma.png" "$tmp/figma.png")
for v in "$@"; do
  read -r x y w h text < <(python3 -I - "$S/shots/$round.json" "$v" <<'PY'
import json,sys
d=json.load(open(sys.argv[1])); s=d['sections'][sys.argv[2]]; c=s['cards']; clip=d['clip']
x0=c[0]['x']-12; x1=c[1]['x']+c[1]['width']+12
y0=min(k['y'] for k in c[:2])-12; y1=max(k['y']+k['height'] for k in c[:2])+12
print((x0-clip['x'])*2, (y0-clip['y'])*2, (x1-x0)*2, (y1-y0)*2)
PY
  )
  label "$v" "$v"
  magick "$S/shots/$round.png" -crop "${w}x${h}+${x}+${y}" +repage "$tmp/$v.png"
  parts+=("$tmp/label-$v.png" "$tmp/$v.png")
done
magick "${parts[@]}" -background white -gravity West -append +repage -depth 8 "$out"
echo "saved $out"
