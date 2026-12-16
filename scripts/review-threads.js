const {execFileSync}=require('child_process');const L={'frontend-app-catalog':[185,183,178,177,176,175,174,169,163,162,80,79,76,70,68,64,63,62,58,54,47,42,38,37,33,31,30,24,18,7,5,4,3,2],'frontend-app-learner-dashboard':[875,878,879,880,881],'frontend-app-learning':[2159,2231,2232,2233,2268]};
const B='brian-smith-tcril',re=/paragon|s?css|styl|class ?name|custom|component|token|\dpx|important|\bdiv\b|out.of.the.box|design system|override|storybook|figma|icon/i;let tot=0,hit=0;
const gh=p=>{try{return JSON.parse(execFileSync('gh',['api','--paginate','--slurp',p],{maxBuffer:1e8})).flat()}catch(e){return[]}};
for(const r in L)for(const n of L[r]){const c=gh(`repos/openedx/${r}/pulls/${n}/comments?per_page=100`);const rv=gh(`repos/openedx/${r}/pulls/${n}/reviews?per_page=100`),ic=gh(`repos/openedx/${r}/issues/${n}/comments?per_page=100`);
 const T={};for(const x of c)(T[x.in_reply_to_id||x.id]??=[]).push(x);
 for(const x of [...rv,...ic])if(x.user?.login===B&&x.body&&re.test(x.body))console.log(`\n@@ ${r}#${n} SUMMARY ${(x.submitted_at||x.created_at).slice(0,10)}\n${x.body.slice(0,1800)}`);
 for(const id in T){const t=T[id];if(!t.some(x=>x.user.login===B))continue;tot++;if(!t.some(x=>x.user.login===B&&re.test(x.body)))continue;hit++;console.log(`\n## ${r}#${n} ${t[0].path} ${t[0].html_url.split('#')[1]}\nHUNK: ${t[0].diff_hunk.split('\n').slice(-5).join('\n')}`);for(const x of t)console.log(`[${x.user.login}] ${x.body.replace(/!\[[^\]]*\]\([^)]*\)|<img[^>]*>/g,'(img)').slice(0,1400)}`)}}
console.log('\nTOTAL threads with Brian',tot,'matched',hit);
