const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const W of [1366,390]){const c=await b.newContext({viewport:{width:W,height:W<500?844:768},hasTouch:W<500});const p=await c.newPage();
await c.addInitScript(()=>{if(window.speechSynthesis)window.speechSynthesis.speak=()=>{}});
await p.goto('http://localhost:8731/grammar/g3-67.html');await p.waitForFunction(()=>window.PV&&window.__pv&&window.GR);
for(let s=0;s<40&&await p.evaluate(()=>__pv.id!=='practice');s++){await p.evaluate(()=>PV.go());await p.waitForTimeout(120)}
await p.evaluate(()=>{const o=GR.build('Shmuli will come back soon.','Build it.','The sentence.',[],{low:false});o.alt=['Soon Shmuli will come back.'];PV.ask(PV.L.screens.find(s=>s.id==='practice'),o,'check',r=>{window.__r=r})});
await p.waitForSelector('#wbw [data-wb]');
for(const w of ['soon','Shmuli','will','come','back','.']){const i=await p.evaluate(w=>[...document.querySelectorAll('#wbw [data-wb]')].findIndex(b=>b.innerText===w&&!b.disabled),w);await p.locator('#wbw [data-wb="'+i+'"]').click();await p.waitForTimeout(60)}
console.log(W,await p.evaluate(()=>document.querySelector('.wbline').innerText.replace(/\s+/g,' ')));
await p.locator('#wbk').click();await p.waitForTimeout(700);console.log(W,'judged',await p.evaluate(()=>window.__r));
await p.screenshot({path:'wb2-'+W+'.png'});await c.close()}await b.close()})();
