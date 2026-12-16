const fs=require('fs'),postcss=require('postcss'),z=require('zlib');const map=require('./map.js');const P='../ref/paragon/';
const u=JSON.parse(fs.readFileSync('../work/usage.json')).cls;const sp=JSON.parse(fs.readFileSync('spike.json'));
const cls=f=>{const q=new Set();postcss.parse(fs.readFileSync(f,'utf8')).walkRules(r=>{for(const m of r.selector.matchAll(/\.((?:[\w-]|\\.)+)/g))q.add(m[1].replace(/\\/g,''))});return q};
const core=cls(P+'dist/core.css'),light=cls(P+'dist/light.css');const pg=new Set([...core,...light]);
const b4=cls('node_modules/bootstrap4/dist/css/bootstrap.css'),b5=cls('node_modules/bootstrap5/dist/css/bootstrap.css'),b6=cls('node_modules/bootstrap6/dist/css/bootstrap.css');
const used=Object.keys(u).filter(c=>pg.has(c));const N=used.reduce((a,c)=>a+u[c],0);console.log('defined-in-Paragon uses',N,'distinct',used.length);
const T={same:0,collide:0,rename:0,handTypo:0,handGrid:0,component:0,other:0};const bySame={},o=[];
for(const c of used){const r=map(c);const n=u[c];if(r.tw){if(sp.naive[c]===1)T.collide+=n;else if(r.tw===c)T.same+=n;else T.rename+=n}else if(r.fam==='component')T.component+=n;else if(r.fam==='grid')T.handGrid+=n;else if(/^(h\d|small|x-small|micro|lead|display|list-|text-|font-)/.test(c))T.handTypo+=n;else{T.other+=n;o.push(c+':'+n)}}
console.log('TAILWIND',T,Object.values(T).reduce((a,b)=>a+b),o.join(' '));
// Bootstrap 5/6: only classes that are Bootstrap's own; Paragon-only ones stay Paragon's
for(const [k,B] of [['BS5',b5],['BS6',b6]]){const q={same:0,paragonOwn:0,rename:0,gone:0};const g=[],rn={};for(const c of used){const n=u[c];
 const pre6=x=>{const m=x.match(/^(.*?)-(sm|md|lg|xl|xxl)(-.*)?$/);return m?`${m[2]==='xxl'?'2xl':m[2]}:${m[1]}${m[3]||''}`:x};
 let t=map(c).bs5??c;if(k==='BS6')t=/^rounded|^shadow|^border-(?!top|bottom|start|end)/.test(t)?t:pre6(t);
 if(!b4.has(c)){q.paragonOwn+=n;continue}
 if(B.has(c))q.same+=n;else if(B.has(t)){q.rename+=n;rn[c+'>'+t]=n}else{q.gone+=n;g.push(c+':'+n)}}
 console.log(k,q,'RENAMES',Object.entries(rn).sort((a,b)=>b[1]-a[1]).slice(0,14).map(x=>x.join(':')).join(' '),'GONE',g.sort((a,b)=>b.split(':')[1]-a.split(':')[1]).slice(0,50).join(' '))}
// share of shipped utility classes used by anybody
const isU=c=>map(c).fam!=='component'&&map(c).fam!=='other'||/^(x-small|micro|h\d|mw-|w-\w+-\d|zindex|box-shadow|mi[se]-|offset|order|col|row|d-print|min-d|max-d|dv)/.test(c);
const shipped=[...pg].filter(isU);console.log('utility-ish shipped',shipped.length,'used by a consumer',shipped.filter(c=>u[c]).length);
let usedCss='',allCss='';for(const f of ['core','light'])postcss.parse(fs.readFileSync(P+`dist/${f}.min.css`,'utf8')).walkRules(r=>{const cs=[...r.selector.matchAll(/\.((?:[\w-]|\\.)+)/g)].map(m=>m[1].replace(/\\/g,''));if(!cs.length||!cs.every(isU))return;allCss+=r.toString();if(cs.some(c=>u[c]))usedCss+=r.toString()});
const g=s=>z.gzipSync(s,{level:9}).length;console.log('util css all',allCss.length,g(allCss),'used',usedCss.length,g(usedCss));
// tailwind only used+mapped
