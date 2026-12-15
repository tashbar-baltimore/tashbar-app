const {chromium}=require('playwright');const OUT='/tmp/claude-0/s/335031400229/scratchpad/s3/';require('fs').mkdirSync(OUT,{recursive:true});
const jobs=(process.env.JOBS||'T-0001,T-0003,T-0006,T-0008').split(',');const vp=process.env.PH?{width:390,height:844}:{width:1366,height:768};const tag=process.env.PH?'ph':'cb';
(async()=>{const b=await chromium.launch();
for(const job of jobs){const pg=await b.newPage({viewport:vp});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await pg.goto('http://localhost:8772/?fast');await pg.waitForTimeout(500);if(job===jobs[0])await pg.screenshot({path:OUT+tag+'-picker.png'});
 await pg.goto('http://localhost:8772/?fast#'+job);await pg.waitForTimeout(700);
 const shot=async n=>pg.screenshot({path:OUT+tag+'-'+job+'-'+n+'.png'});const seen=new Set(),once=k=>!seen.has(k)&&seen.add(k);
 let steps=0,last='',same=0,types={};
 while(steps++<600){const st=await pg.evaluate(()=>window.__sg());const key=JSON.stringify([st.i,st.phase,st.chunk,st.ai,st.stage]);
  if(key===last){if(++same>40){console.log(job,'STUCK',key,st.type);await shot('stuck');break}}else{same=0;last=key}
  types[st.type]=1;
  if(st.type==='done'){await pg.waitForTimeout(2500);await shot('done');console.log(job,'END steps',steps,JSON.stringify(st.G),'solo',st.solo,Object.keys(types).join(','));break}
  if(['hook','tip','solved'].includes(st.type)){if(once(st.type)){await pg.waitForTimeout(st.type==='hook'?200:2000);await shot(st.type)}await pg.click('#next');await pg.waitForTimeout(250);continue}
  if(st.type==='watch'){const n=await pg.$('#next');if(n){if(once('w'))await shot('watch');await n.click();await pg.waitForTimeout(250)}else await pg.waitForTimeout(250);continue}
  if(st.type==='suspects'||st.type==='guess'){if(!(await pg.$('#next'))){await pg.click('[data-g]');await pg.waitForTimeout(300);await shot(st.type)}else{await pg.click('#next');await pg.waitForTimeout(250)}continue}
  if(st.type==='because'){if(st.stage===2){if(once('b2'))await shot('because');await pg.click('#next');await pg.waitForTimeout(250);continue}
   const list=st.stage===0?st.scene.answers:st.scene.proofs;
   if(st.stage===0&&once('bwrong')){const w=list.find(x=>!x.ok);await pg.click(`[data-t="${w.t.replace(/"/g,'\\"')}"]`,{force:true});await pg.waitForTimeout(300);await shot('because-wrong');continue}
   const r=list.find(x=>x.ok);await pg.click(`[data-t="${r.t.replace(/"/g,'\\"')}"]`,{force:true});await pg.waitForTimeout(300);continue}
  if(st.phase==='read'){if(once('read'+st.i)&&seen.size<12)await shot('read'+st.i);await pg.click('#more');await pg.waitForTimeout(120);continue}
  if(st.phase==='end'){await pg.click('#next');await pg.waitForTimeout(200);continue}
  if(st.phase==='ask'){const cards=await pg.$$('#cards .card:not([disabled])');
   if((once('wp')||st.type==='check'&&st.ai===1&&once('cw'))){for(const c of cards){if((await c.getAttribute('data-c'))!==st.ask.answer){await c.click();break}}await pg.waitForTimeout(350);if(seen.size<20)await shot('wrongpick');continue}
   await pg.click(`#cards .card[data-c="${st.ask.answer.replace(/"/g,'\\"')}"]`);await pg.waitForTimeout(300);continue}
  if(st.phase==='prove'){
   if(st.type==='page'&&st.ask.twin&&!st.ask.solo&&(once('wtA')||once('wtB'))){const n=await pg.evaluate(()=>document.querySelectorAll('#book .w').length);let k=0;const bad=new Set(st.proof);while(bad.has(k)&&k<n)k++;await pg.click(`#book .w[data-w="${k}"]`);await pg.waitForTimeout(300);if(seen.has('wtB')&&once('shown'))await shot('shown');continue}
   if(st.ask.solo&&once('solo'))await shot('solo');
   if(!st.proof.length){console.log(job,'NO PROOF',st.i,st.ask.q);break}
   await pg.click(`#book .w[data-w="${st.proof[0]}"]`);await pg.waitForTimeout(200);if(once('proved'))await shot('proved');await pg.waitForTimeout(900);continue}
  if(st.phase==='done'){await pg.click('#next');await pg.waitForTimeout(250);continue}
  await pg.waitForTimeout(200)}
 console.log(job,'errors',errs.length,errs.slice(0,3).join(' | '));await pg.close()}
await b.close()})();
