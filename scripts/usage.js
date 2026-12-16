const fs=require('fs'),path=require('path');
const root=process.argv[2];
// class-ish tokens from string literals in JSX/TSX/JS that match bootstrap 4 utility / component patterns
const bp='(?:-(?:sm|md|lg|xl|xxl))?';
const fam={
 spacing:new RegExp(`^[mp][trblxy]?${bp}-(?:n?[0-9](?:\\.5|\\d)?|auto)$`),
 display:new RegExp(`^d${bp}-(?:none|inline|inline-block|block|table|table-cell|table-row|flex|inline-flex)$|^d-print-\\w+$`),
 flex:new RegExp(`^(?:flex${bp}-(?:row|column|row-reverse|column-reverse|wrap|nowrap|fill|wrap-reverse|grow-[01]|shrink-[01])|(?:justify-content|align-items|align-self|align-content)${bp}-\\w+)$`),
 grid:new RegExp(`^(?:row|no-gutters|container|container-fluid|container-mw-\\w+|col${bp}(?:-(?:\\d+|auto))?|offset${bp}-\\d+|order${bp}-(?:\\d+|first|last)|row-cols\\S*)$`),
 text:new RegExp(`^(?:text${bp}-(?:left|right|center)|text-(?:justify|wrap|nowrap|truncate|lowercase|uppercase|capitalize|break|monospace|reset|decoration-none|hide)|font-weight-\\w+|font-italic|small|lead|h[1-6]|x-small|micro|display-[1-4]|list-unstyled|list-inline\\S*)$`),
 color:/^(?:text|bg|border)-(?:primary|secondary|success|danger|warning|info|light|dark|white|black|brand|muted|body|gray|transparent|accent-[ab]|black-50|white-50)(?:-\d{3})?$/,
 border:/^(?:border|border-(?:top|right|bottom|left)(?:-0)?|border-0|rounded(?:-\w+)?)$/,
 sizing:/^(?:[wh]-(?:25|50|75|100|auto)|m[wh]-(?:100|\w+)|min-v[wh]-100|v[wh]-100)$/,
 position:/^(?:position-\w+|fixed-(?:top|bottom)|sticky-top|float(?:-\w+)?-(?:left|right|none)|clearfix|overflow-\w+|align-(?:baseline|top|middle|bottom|text-top|text-bottom)|zindex-\w+|cursor-pointer|pointer-events-none)$/,
 a11y:/^(?:sr-only|sr-only-focusable|stretched-link|invisible|visible)$/,
 shadow:/^shadow(?:-\w+)?$|^box-shadow-\S+$/,
 component:/^(?:btn(?:-\S+)?|card(?:-\S+)?|alert(?:-\S+)?|badge(?:-\S+)?|form-(?:control|group|row|check|inline|text|label)\S*|input-group\S*|nav|nav-\S+|navbar\S*|dropdown\S*|modal\S*|table|table-\S+|list-group\S*|media|media-body|pagination|page-\S+|progress\S*|custom-\S+|close|collapse|spinner-\S+|tooltip\S*|popover\S*|breadcrumb\S*|jumbotron|carousel\S*|pgn__\S+)$/,
};
const tot={},files={},cls={},perRepo={},scss={},scssFiles=new Set();let nfiles=0,withAny=0;
function walk(d,repo){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);
 if(e.isDirectory()){if(/^(node_modules|dist|\.git|coverage|__snapshots__|__mocks__|www|docs)$/.test(e.name))continue;walk(p,repo);continue}
 if(/\.(test|spec)\./.test(e.name)||/\.snap$/.test(e.name))continue;
 if(/\.(jsx?|tsx?)$/.test(e.name)){const t=fs.readFileSync(p,'utf8');nfiles++;let any=false;
  // only strings in className contexts: className="..", className={...}, classNames(...)
  const ctx=[];let m;const r1=/[cC]lassName\w*\s*[=:]\s*(?:"([^"]*)"|'([^']*)'|\{((?:[^{}]|\{[^{}]*\})*)\})/g;
  while(m=r1.exec(t)){if(m[3]!==undefined){const r=/(['"`])((?:(?!\1)[^\\]|\\.)*)\1/gs;let k;while(k=r.exec(m[3]))ctx.push(k[2].replace(/\$\{[^}]*\}/g,' \u0000 '))}else ctx.push(m[1]??m[2])}
  const r2=/\b(?:classNames?|cx|clsx)\(((?:[^()]|\([^()]*\))*)\)/g;while(m=r2.exec(t)){const r=/(['"`])((?:(?!\1)[^\\]|\\.)*)\1/gs;let k;const isIn=ctx.length;while(k=r.exec(m[1]))if(!ctx.includes(k[2]))ctx.push(k[2].replace(/\$\{[^}]*\}/g,' \u0000 '))}
  for(const s of ctx)for(const c of s.split(/\s+/)){for(const f in fam)if(fam[f].test(c)){tot[f]=(tot[f]||0)+1;(files[f]??=new Set).add(p);cls[c]=(cls[c]||0)+1;perRepo[repo]=(perRepo[repo]||0)+1;any=true;break}}
  if(any)withAny++}
 else if(/\.s?css$/.test(e.name)){const t=fs.readFileSync(p,'utf8');for(const m of t.matchAll(/@include\s+([\w-]+)|@extend\s+([.%][\w-]+)|\$([\w-]+)(?!\s*:)|(var\(--pgn)/g)){const k=m[1]?'@include '+m[1]:m[2]?'@extend '+m[2]:m[3]?'$'+m[3]:'var(--pgn-*)';scss[k]=(scss[k]||0)+1;scssFiles.add(p)}}
}}
const repos=fs.readdirSync(root);for(const r of repos){const s=path.join(root,r);if(fs.statSync(s).isDirectory())walk(s,r)}
const sum=Object.values(tot).reduce((a,b)=>a+b,0);
const out={repos:repos.length,nfiles,withAny,sum,fam:Object.fromEntries(Object.entries(tot).sort((a,b)=>b[1]-a[1]).map(([k,v])=>[k,{uses:v,files:files[k].size}])),distinct:Object.keys(cls).length,top:Object.entries(cls).sort((a,b)=>b[1]-a[1]).slice(0,60),perRepo:Object.entries(perRepo).sort((a,b)=>b[1]-a[1]),scss:Object.entries(scss).sort((a,b)=>b[1]-a[1]).slice(0,45)};
fs.writeFileSync(process.argv[3],JSON.stringify({...out,cls},null,1));
console.log(JSON.stringify(out,null,0).replace(/\],\[/g,'] ['));
