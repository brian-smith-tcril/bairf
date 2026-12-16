const fs=require('fs'),path=require('path'),sass=require('sass'),postcss=require('postcss');
const R='../ref/';const B=R+'themes/edly-brand/paragon/';
const clsOf=s=>[...s.matchAll(/\.((?:[\w-]|\\.)+)/g)].map(m=>m[1].replace(/\\/g,''));
const pgDecl={};const add=(map,c,p)=>{(map[c]??=new Set).add(p)};
const fam=p=>/^(margin|padding|border|background|font|flex|grid|overflow|text-decoration|outline|inset|gap)/.test(p)?(/^border.*radius/.test(p)?'radius':/^border.*color/.test(p)?'border':p.match(/^(margin|padding|border|background|font-size|font-weight|font-family|font|flex|grid|overflow|text-decoration|outline|inset|gap)/)[1]):p;
const last=s=>s.trim().split(/\s*[>+~]\s*|\s+/).pop();
for(const f of ['core','light']){postcss.parse(fs.readFileSync(R+`paragon/dist/${f}.css`,'utf8')).walkRules(r=>{for(const s of r.selectors)for(const c of clsOf(last(s)))r.walkDecls(d=>add(pgDecl,c,fam(d.prop)))})}
const pgAny=new Set();for(const f of ['core','light'])postcss.parse(fs.readFileSync(R+`paragon/dist/${f}.css`,'utf8')).walkRules(r=>clsOf(r.selector).forEach(c=>pgAny.add(c)));
// app source: class tokens anywhere in js/ts; app css decls
const appSrc=new Map(),appDecl={};const appVals={};
(function walk(d,repo){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory()){if(!/^(node_modules|dist|\.git|coverage|__snapshots__)$/.test(e.name))walk(p,repo||e.name);continue}
 if(/\.(jsx?|tsx?)$/.test(e.name)&&!/test|spec/.test(e.name)){for(const m of fs.readFileSync(p,'utf8').matchAll(/(['"`])((?:(?!\1)[^\\\n]|\\.)*)\1/g))for(const t of m[2].split(/\s+/))if(/^[a-zA-Z_][\w-]*$/.test(t)){if(!appSrc.has(t))appSrc.set(t,new Set);appSrc.get(t).add(repo)}}
 else if(/\.s?css$/.test(e.name)){let css=fs.readFileSync(p,'utf8');const root=(()=>{try{return require('postcss-scss').parse(css)}catch(x){return null}})();if(!root)continue;root.walkDecls(dc=>{if(dc.prop.startsWith('$')||dc.prop.startsWith('--'))return;let q=dc.parent;while(q&&q.type!=='rule')q=q.parent;if(!q)return;for(let s of q.selectors){let cs=clsOf(last(s));if(/^&/.test(last(s))){let u=q.parent;while(u&&u.type!=='rule')u=u.parent;if(u){const base=clsOf(last(u.selector)).pop();const suf=last(s).match(/^&([\w-]+)/);if(base)cs=suf?[base+suf[1]]:cs.length?cs:[base]}}for(const c of cs){add(appDecl,c,fam(dc.prop));(appVals[c+'|'+fam(dc.prop)]??=[]).push(dc.value)}}})}}})(R+'consumers');
const kind=p=>/color|background|shadow|fill|stroke/.test(p)?'colour':/^font|line-height|letter|text-(dec|trans)/.test(p)?'type':/radius|^border|outline/.test(p)?'border':/^(margin|padding|gap)/.test(p)?'spacing':'layout';
const files=process.argv.slice(2);const T={},K={},V={},ex={},perFile={};let N=0,imp=0,rules=0;const appCls={};
for(const f of files){let css;try{css=sass.compileString((/overrides/.test(f)?'@import "fn";@import "mx";@import "variables";':'@import "variables";')+fs.readFileSync(B+f,'utf8').split('\n').filter(l=>!/@import.*dark/.test(l)).join('\n'),{loadPaths:[B,__dirname+'/stub'],logger:sass.Logger.silent}).css}catch(e){console.log('skip',f,e.message.slice(0,80));continue}
 postcss.parse(css).walkRules(r=>{rules++;const sel=r.selectors[0],l=last(sel),cs=clsOf(l),all=clsOf(sel);
  const app=c=>!pgAny.has(c)&&appSrc.has(c);let who=cs.some(app)?'app class':cs.some(c=>pgAny.has(c))?(all.some(app)?'Paragon class inside app scope':'Paragon class, global'):cs.length?'class not found in source':all.some(app)?'bare element inside app scope':all.some(c=>pgAny.has(c))?'bare element inside Paragon class':'other';
  r.walkDecls(d=>{if(d.prop.startsWith('--')&&0)return;N++;if(d.important)imp++;T[who]=(T[who]||0)+1;(perFile[f]??={})[who]=((perFile[f]||{})[who]||0)+1;const k=d.prop.startsWith('--')?'token var':kind(d.prop);K[k]=(K[k]||0)+1;
   const v=d.prop.startsWith('--')?'sets a variable':/var\(--pgn/.test(d.value)?'uses token':/#[0-9a-f]{3,8}\b|rgba?\(|\d(px|rem|em)\b/i.test(d.value)?'hardcoded':'keyword/other';V[k+' / '+v]=(V[k+' / '+v]||0)+1;
   const F=fam(d.prop);let why;if(who==='app class'){const c=cs.filter(app);why=c.some(x=>appDecl[x]?.has(F))?'app CSS sets this property':c.some(x=>appDecl[x])?'app CSS styles the class, not this property':'app has no CSS for the class';for(const x of c)appCls[x]=(appCls[x]||0)+1;
     if(why==='app CSS sets this property'){const x=c.find(x=>appDecl[x]?.has(F));(ex[why]??=[]).push(`.${x} {${d.prop}: ${d.value}} app: ${appVals[x+'|'+F].slice(0,2).join(' | ')}`)}}
   else if(/^Paragon class/.test(who))why=cs.some(x=>pgDecl[x]?.has(F))?'Paragon sets this property':'Paragon does not set it here';
   if(why)(T._why??={})[who+' → '+why]=((T._why||{})[who+' → '+why]||0)+1})})}
console.log({rules,decls:N,important:imp});console.log(T,K,V);console.log(perFile);console.log('app classes',Object.keys(appCls).length,Object.entries(appCls).sort((a,b)=>b[1]-a[1]).slice(0,30).map(x=>x.join(':')).join(' '));console.log((ex['app CSS sets this property']||[]).slice(0,45).join('\n'));
