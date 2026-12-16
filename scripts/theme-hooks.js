const fs=require('fs'),sass=require('sass'),postcss=require('postcss'),map=require('./map.js');const B='../ref/themes/edly-brand/paragon/';
const src='@import "mx";@import "variables";'+fs.readFileSync(B+'_overrides.scss','utf8');
const run=(s,n)=>{const css=sass.compileString(s,{loadPaths:[B,__dirname+'/stub'],logger:sass.Logger.silent}).css;let R=0,U=0,D=0,UD=0,imp=0,colHard=0;const top={};
postcss.parse(css).walkRules(r=>{const cs=[...r.selectors[0].matchAll(/\.((?:[\w-]|\\.)+)/g)].map(m=>m[1].replace(/\\/g,''));const ut=cs.filter(c=>{const f=map(c).fam;return !['component','other'].includes(f)&&!/^container/.test(c)});let d=0;r.walkDecls(x=>{d++;if(x.important)imp++});R++;D+=d;if(ut.length){U++;UD+=d;ut.forEach(c=>top[c]=(top[c]||0)+1)}});
console.log(n,{rules:R,withUtilityHook:U,decls:D,declsWithUtilityHook:UD,important:imp},Object.entries(top).sort((a,b)=>b[1]-a[1]).slice(0,14).map(x=>x.join(':')).join(' '))};
run(src,'all');const light=src.split('\n').filter(l=>!/@import.*dark/.test(l)).join('\n');run(light,'without dark');
