const {chromium}=require('playwright');
(async()=>{const PH=process.env.PH,OUT=process.env.OUT||'/tmp/claude-0/s/335031400229/scratchpad/sw/',job=process.env.JOB||'W-0001';
require('fs').mkdirSync(OUT,{recursive:true});
const b=await chromium.launch();const pg=await b.newPage({viewport:PH?{width:390,height:844}:{width:1366,height:768}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('http://localhost:8772/?fast#'+job);await pg.waitForTimeout(900);
const tag=(PH?'ph-':'cb-')+job;let last=-1,steps=0;
const shot=async n=>pg.screenshot({path:OUT+tag+'-'+n+'.png'});
const click=async sel=>{const e=await pg.$(sel);if(e){await e.click({force:true});await pg.waitForTimeout(450);return true}return false};
while(steps++<200){const s=await pg.evaluate(()=>{const {G,S}=window.__w();return {i:G.i,type:S[G.i].type,sc:S[G.i],G:{money:G.money,check:G.check,board:G.board}}});
 if(s.i!==last){last=s.i;console.log(s.i,s.type);}
 if(s.type==='done'){await pg.waitForTimeout(1500);await shot('done');console.log('END',JSON.stringify(s.G));break}
 const sc=s.sc;
 if(await pg.$('#act [data-y]')){await shot(s.i+'-why');const ys=await pg.$$eval('#act [data-y]:not(:disabled)',a=>a.map(x=>x.dataset.y));const wrong=ys.find(y=>y!==sc.why.a);if(wrong&&!(await pg.$('#act .wrong')))await click(`#act [data-y="${wrong}"]`);await click(`#act [data-y="${sc.why.a.replace(/"/g,'\\"')}"]`);await pg.waitForTimeout(1000);continue}
 if(await pg.$('#next')){await shot(s.i+'-end');await click('#next');await pg.waitForTimeout(500);continue}
 if(sc.type==='umbrella'){if(sc.demo){await pg.waitForTimeout(1500);continue}
  const order=sc.choices.map((c,k)=>[c.fit,k]).sort((a,b)=>(a[0]==='right')-(b[0]==='right'));const w=order[0][1],r=order[order.length-1][1];
  if(!(await pg.$('.card.wrong'))&&!sc.check){await click(`[data-k="${w}"]`);await shot(s.i+'-miss')}await click(`[data-k="${r}"]`);await shot(s.i+'-right');continue}
 if(sc.type==='sortfit'){const k=await pg.evaluate(()=>window.__w().G.sk);const c=sc.cards[k];if(!c){await pg.waitForTimeout(300);continue}
  if(k===0){await click(`[data-b="${(c[1]+1)%3}"]`);await shot(s.i+'-miss')}await click(`[data-b="${c[1]}"]`);await pg.waitForTimeout(900);if(k===1)await shot(s.i+'-mid');continue}
 if(sc.type==='build'){const n=await pg.evaluate(()=>(window.__w().G.bw||[]).length);const tiles=await pg.evaluate(()=>window.__w().G.tiles);if(!tiles){await pg.waitForTimeout(300);continue}
  if(n===1&&!(await pg.$('.tile2.wrong'))){const x=tiles.findIndex(t=>!sc.words.includes(t));await click(`[data-t="${x}"]`);await shot(s.i+'-miss')}
  const want=sc.words[n];const x=tiles.findIndex((t,j)=>t===want);await click(`[data-t="${x}"]`);continue}
 if(sc.type==='write'){const t=await pg.evaluate(()=>{const G=window.__w().G;return G.wr&&G.wr.tries});if(!t){await pg.fill('#wbox','He checks the list two times.');await click('#chk');await shot(s.i+'-miss1');await pg.fill('#wbox','yitzchak gets the boxes ready');await click('#chk');await shot(s.i+'-miss2')}
  await pg.fill('#wbox','Yitzchak gets every box ready for the families.');await click('#chk');await pg.waitForTimeout(1300);await shot(s.i+'-paper');continue}
 await pg.waitForTimeout(600);if(steps%5===0)await click('#next');
}
console.log('errors',errs.length,errs.slice(0,3).join(' | '));await b.close()})();
