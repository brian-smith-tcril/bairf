process.env.PLAYWRIGHT_BROWSERS_PATH=__dirname+'/browsers';const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const w=[];p.on('console',m=>{if(/warn|error/.test(m.type()))w.push(m.text().slice(0,160))});
await p.setContent('<!doctype html><body></body>');await p.addScriptTag({content:fs.readFileSync('b/tt.out.js','utf8')});
for(const l of ['rb','rac','racFocusable','racButton','base','radix']){const o={};for(const k of ['button','disabled','span','focusableSpan']){
 await p.evaluate(([l,k])=>run(l,k),[l,k]);await p.waitForTimeout(150);await p.mouse.move(5,5);const t=p.locator('#r').locator('button,span').first();const bx=await t.boundingBox();
 const has=()=>p.evaluate(()=>document.body.innerText.includes('TIP'));
 await p.mouse.move(bx.x+bx.width/2,bx.y+bx.height/2,{steps:4});await p.waitForTimeout(400);const h=await has();
 await p.evaluate(([l,k])=>run(l,k),[l,k]);await p.mouse.move(5,5);await p.waitForTimeout(150);await p.focus('#s');await p.keyboard.press('Tab');await p.waitForTimeout(400);const f=await has();const desc=await p.evaluate(()=>document.querySelector('#r button,#r span')?.getAttribute('aria-describedby')?'described':'-');
 o[k]=`hover:${h?'Y':'n'} focus:${f?'Y':'n'} ${f?desc:''}`}console.log(l.padEnd(13),JSON.stringify(o))}
console.log([...new Set(w)].slice(0,8).join('\n'));
// cascade layer test
const t=async(css,cls='x mb-0')=>{const q=await b.newPage();await q.setContent(`<style>@layer paragon, shell, app, site, brand;</style><style>${css}</style><div class="${cls}">a</div>`);const r=await q.evaluate(()=>getComputedStyle(document.querySelector('div')).marginBottom);await q.close();return r};
console.log('A utility !important in paragon layer vs unlayered brand .x{7px}:',await t('@layer paragon{.mb-0{margin-bottom:0!important}} .x{margin-bottom:7px}'));
console.log('B utility normal in paragon layer vs app .x{7px}:',await t('@layer paragon{.mb-0{margin-bottom:0}} @layer app{.x{margin-bottom:7px}}'));
console.log('C own @layer utilities declared later vs brand layer .x{7px}:',await t('@layer utilities{.mb-0{margin-bottom:0}} @layer brand{.x{margin-bottom:7px}}'));
console.log('D same, unlayered runtime brand:',await t('@layer utilities{.mb-0{margin-bottom:0}} .x{margin-bottom:7px}'));
console.log('E app.utilities nested vs app .x{7px}:',await t('@layer app.utilities{.mb-0{margin-bottom:0}} @layer app{.x{margin-bottom:7px}}'));
await b.close()})();
