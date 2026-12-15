const {chromium}=require('playwright');
(async()=>{const jobs=process.argv.slice(2);const b=await chromium.launch();
for(const j of jobs){const p=await b.newPage({viewport:{width:1366,height:768}});const errs=[];
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url())});
await p.goto('http://localhost:8768/#'+j+'-play');await p.waitForSelector('#scr');let steps=0,done=false;
while(steps++<600){
  if(await p.$('#scr [data-again]')){done=true;break}
  const nx=await p.$('#scr [data-next]');if(nx){await nx.click();continue}
  const sel=['#scr [data-adde]','#scr [data-pick]:not([disabled])','#scr [data-guess]','#scr [data-opt]','#scr [data-w]'];let did=false;
  for(const s of sel){const e=await p.$(s);if(e){await e.click();did=true;break}}
  if(!did){await p.waitForTimeout(700)}
}
const sc=await p.$eval('#scr',e=>e.innerText.slice(0,80)).catch(()=>'');
for(const t of ['audit','compare','changes','review']){await p.goto('http://localhost:8768/#'+j+'-'+t);await p.waitForTimeout(250)}
console.log(j,done?'REACHED END':'STUCK: '+sc.replace(/\n/g,' '),'steps',steps,'errors',JSON.stringify(errs.slice(0,3)));await p.close()}
await b.close()})();
