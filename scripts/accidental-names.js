// Of the custom class names app stylesheets style, how many does Indigo target, and are any documented for themes?
const fs=require('fs'),path=require('path'),ps=require('postcss-scss'),postcss=require('postcss'),sass=require('sass');const C='../ref/consumers/',B='../ref/themes/edly-brand/paragon/';
const cl=s=>[...s.matchAll(/\.((?:[\w-]|\\.)+)/g)].map(m=>m[1].replace(/\\/g,''));
const pg=new Set();for(const f of ['core','light'])postcss.parse(fs.readFileSync(`../ref/paragon/dist/${f}.css`,'utf8')).walkRules(r=>cl(r.selector).forEach(c=>pg.add(c)));
const styled=new Set(),src=new Map(),md={};
(function w(d,repo){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory()){if(!/^(node_modules|dist|\.git|coverage|__snapshots__)$/.test(e.name)&&!(repo===undefined&&e.name==='brand-openedx'))w(p,repo||e.name);continue}
 if(/\.s?css$/.test(e.name)){let r;try{r=ps.parse(fs.readFileSync(p,'utf8'))}catch{continue}r.walkRules(x=>cl(x.selector).forEach(c=>{if(!pg.has(c))styled.add(c)}))}
 else if(/\.[jt]sx?$/.test(e.name)&&!/test|spec/.test(e.name)){for(const m of fs.readFileSync(p,'utf8').matchAll(/[cC]lassName\w*\s*[=:]\s*(?:"([^"]*)"|\{([^}]*)\})/g))for(const t of (m[1]||m[2]||'').split(/[^\w-]+/))if(t)src.set(t,(src.get(t)||0)+1)}}})(C);
const css=sass.compileString('@import "mx";@import "variables";'+fs.readFileSync(B+'_overrides.scss','utf8'),{loadPaths:[B,'stub'],logger:sass.Logger.silent}).css;
const tgt=new Set();postcss.parse(css).walkRules(r=>r.selectors.forEach(s=>cl(s).forEach(c=>tgt.add(c))));
const app=[...styled].filter(c=>src.has(c));const t=[...tgt].filter(c=>!pg.has(c)&&src.has(c));
console.log({customNamesAppsStyleAndUse:app.length,indigoTargetsAppNames:t.length,ofWhichAppStyles:t.filter(c=>styled.has(c)).length,appHasNoCssForIt:t.filter(c=>!styled.has(c)).length});console.log(t.filter(c=>!styled.has(c)).slice(0,40).join(' '));
