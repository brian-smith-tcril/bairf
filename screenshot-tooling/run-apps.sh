#!/usr/bin/env bash
# usage: run-apps.sh <before|after>
set -u
S=$(dirname "$0"); state=$1
shot() { # name url
  node "$S/cdp.mjs" 9222 "$2" "$S/page.js" "$S/apps/$1-$state.png" > "$S/apps/$1-$state.json" 2> "$S/apps/$1-$state.err"
  python3 -I - "$S/apps/$1-$state.json" "$1" <<'PY'
import json,sys
d=json.load(open(sys.argv[1]))
print('==', sys.argv[2], {k:d.get(k) for k in ('notReady','error','wrapperFontSize','cardViewFontSize','cards','height','cardViewRule')})
for k,v in d.get('sizes',{}).items(): print('    ',k,'|',v)
PY
}
shot learning-recommendations "http://apps.local.openedx.io:2000/card-view-harness"
shot catalog-courses "http://apps.local.openedx.io:1997/catalog/courses"
shot catalog-home "http://apps.local.openedx.io:1997/catalog/#m=plain"
