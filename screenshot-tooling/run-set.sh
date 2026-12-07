#!/usr/bin/env bash
# usage: run-set.sh <pr|master>   Renders the dashboard at three widths, top of page and stuck.
set -u
S=$(dirname "$0"); name=$1
for w in 1440 600 375; do
  for pos in 0 stuck; do
    label=$([ "$pos" = 0 ] && echo top || echo stuck)
    node "$S/shot.mjs" 9222 http://apps.local.openedx.io:1996/learner-dashboard/ "$S/measure.js" "$w" 900 "$pos" "$S/shots/$name-$w-$label.png" > "$S/shots/$name-$w-$label.json" 2> "$S/shots/$name-$w-$label.err"
  done
done
python3 -I - "$S/shots" "$name" <<'PY'
import json,sys,os
d,name=sys.argv[1],sys.argv[2]
for w in (1440,600,375):
    for label in ("top","stuck"):
        p=os.path.join(d,f"{name}-{w}-{label}.json")
        try: m=json.load(open(p))
        except Exception as e: print(name,w,label,"unreadable",e); continue
        if not m or m.get("notReady") or m.get("error"): print(name,w,label,m); continue
        c=m["container"]; g=m["gaps"]
        print(f"== {name} {w} {label}: scrollY={m['viewport']['scrollY']} stuckClass={m['stuckClass']} overflowX={m['horizontalOverflow']}")
        print(f"   container top={c['rect']['top']} h={c['rect']['height']} left={c['rect']['left']} right={c['rect']['right']} dir={c['style']['flex-direction']} mb={c['style']['margin-bottom']} pad={c['style']['padding-top']}/{c['style']['padding-bottom']}")
        print(f"   heading <{m['heading']['tag'].lower()}> '{m['heading']['text']}' font={m['heading']['style']['font-size']} margins={m['heading']['style']['margin-top']}/{m['heading']['style']['margin-bottom']} text top={m['heading']['textRect']['top']} bottom={m['heading']['textRect']['bottom']} left={m['heading']['textRect']['left']}")
        print(f"   button top={m['button']['rect']['top']} bottom={m['button']['rect']['bottom']} left={m['button']['rect']['left']} right={m['button']['rect']['right']}; first card top={m['firstCard']['top']} left={m['firstCard']['left']} right={m['firstCard']['right']}")
        print(f"   gaps {g}")
PY
