process.env.PLAYWRIGHT_BROWSERS_PATH=__dirname+'/browsers';const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const t=async(css)=>{const q=await b.newPage();await q.setContent(`<style>@layer paragon, shell, app, site, utilities, brand;</style><style>${css}</style><div class="x mb-0">a</div>`);return q.evaluate(()=>getComputedStyle(document.querySelector('div')).marginBottom)};
const U='@layer utilities{.mb-0{margin-bottom:0}}';
console.log('slot: vs paragon component',await t(U+'@layer paragon{.x{margin-bottom:7px}}'),'vs app',await t(U+'@layer app{.x{margin-bottom:7px}}'),'vs site',await t(U+'@layer site{.x{margin-bottom:7px}}'),'vs brand layer',await t(U+'@layer brand{.x{margin-bottom:7px}}'),'vs runtime brand',await t(U+'.x{margin-bottom:7px}'));
console.log('no layers (frontend-build), later app rule:',await (async()=>{const q=await b.newPage();await q.setContent(`<style>.mb-0{margin-bottom:0}</style><style>.x{margin-bottom:7px}</style><div class="x mb-0">a</div>`);return q.evaluate(()=>getComputedStyle(document.querySelector('div')).marginBottom)})());
await b.close()})()
