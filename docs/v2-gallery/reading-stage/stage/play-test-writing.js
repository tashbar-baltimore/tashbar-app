const {chromium}=require('playwright');
(async()=>{const PH=process.env.PH,OUT=process.env.OUT||'/tmp/claude-0/s/335031400229/scratchpad/sw2/',job='W-0001';
require('fs').rmSync(OUT,{recursive:true,force:true});require('fs').mkdirSync(OUT,{recursive:true});
const b=await chromium.launch();const pg=await b.newPage({viewport:PH?{width:390,height:844}:{width:1366,height:768}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('http://localhost:8772/?fast#'+job);await pg.waitForTimeout(900);
const tag=PH?'ph':'cb';let last=-1,steps=0;const shot=async n=>pg.screenshot({path:OUT+tag+'-'+String(n).padStart(2,'0')+'.png',fullPage:!!PH});
const click=async sel=>{const e=await pg.$(sel);if(e){await e.click({force:true});await pg.waitForTimeout(400);return true}return false};
const q=s=>s.replace(/"/g,'\\"');const missed={};
while(steps++<400){const s=await pg.evaluate(()=>{const {G,S}=window.__w();return {i:G.i,type:S[G.i].type,sc:S[G.i],x:G.x,G:{money:G.money,check:G.check,board:G.board}}});
 const sc=s.sc,x=s.x;if(s.i!==last){last=s.i;console.log(s.i,s.type,sc.title&&typeof sc.title==='string'?sc.title:'');await pg.waitForTimeout(300);await shot(s.i+'a')}
 if(s.type==='done'){await pg.waitForTimeout(1500);await shot('zz-done');console.log('END',JSON.stringify(s.G));break}
 if(await pg.$('#act [data-y]:not(:disabled)')){await shot(s.i+'-why');const ys=await pg.$$eval('#act [data-y]:not(:disabled)',a=>a.map(x=>x.dataset.y));const wrong=ys.find(y=>y!==sc.why.a);if(wrong&&!(await pg.$('#act .wrong')))await click(`#act [data-y="${q(wrong)}"]`);await click(`#act [data-y="${q(sc.why.a)}"]`);await pg.waitForTimeout(1000);continue}
 if(await pg.$('#next')){if(!missed['n'+s.i+'.'+(x.k||0)+'.'+(x.p||0)]){missed['n'+s.i+'.'+(x.k||0)+'.'+(x.p||0)]=1;await shot(s.i+'-'+(x.k||x.p||0)+'-end')}await click('#next');await pg.waitForTimeout(400);continue}
 const key=s.i+'.'+(x.k||0)+'.'+(x.p||0)+'.'+(x.set||0);
 if(s.type==='tapone'){const it=sc.items[x.k||0];if(!missed[key]&&(x.k||0)===0){missed[key]=1;await click(`[data-o="${q(it.o.find(o=>o!==it.a))}"]`);await shot(s.i+'-miss')}await click(`[data-o="${q(it.a)}"]`);continue}
 if(s.type==='umbrella'){if(sc.demo){await pg.waitForTimeout(1200);continue}
  const w=sc.choices.findIndex(c=>c.fit!=='right'),r=sc.choices.findIndex(c=>c.fit==='right');if(!missed[key]&&!sc._spun){missed[key]=1;await click(`[data-k="${w}"]`);await shot(s.i+'-miss')}await click(`[data-k="${r}"]`);await pg.waitForTimeout(500);await shot(s.i+'-right');continue}
 if(s.type==='worked'){await pg.waitForTimeout(300);continue}
 if(s.type==='whosright'){const w=sc.boys.findIndex(b=>!b.ok),r=sc.boys.findIndex(b=>b.ok);await click(`[data-b="${w}"]`);await shot(s.i+'-miss');await click(`[data-b="${r}"]`);continue}
 if(s.type==='build'){if(!x.tiles){await pg.waitForTimeout(300);continue}const n=(x.got||[]).length;
  if(n===0&&!missed[key]){missed[key]=1;const j=x.tiles.findIndex(t=>!sc.words.includes(t));await click(`[data-t="${j}"]`);await shot(s.i+'-miss')}
  const j=x.tiles.findIndex((t,k)=>t===sc.words[n]&&!(x.got||[]).includes(k));await click(`[data-t="${j}"]`);continue}
 if(s.type==='sortfit'){if(!x.q){await pg.waitForTimeout(300);continue}const c=x.q[x.k];if(!c){await pg.waitForTimeout(300);continue}
  if(x.k===0&&!missed[key]){missed[key]=1;await click(`[data-b="${(c[1]+1)%3}"]`);await shot(s.i+'-miss')}await click(`[data-b="${c[1]}"]`);await pg.waitForTimeout(1000);continue}
 if(s.type==='write'){if(!missed[key]){missed[key]=1;await pg.fill('#wbox',sc.details[0]);await click('#chk');await shot(s.i+'-miss1');await pg.fill('#wbox',sc.model.toLowerCase().replace('.',''));await click('#chk');await shot(s.i+'-miss2')}
  await pg.fill('#wbox',sc.model);await click('#chk');await pg.waitForTimeout(1300);continue}
 if(s.type==='bigpara'){const p=x.p||0;
  if(p===0){if(!missed[key]){missed[key]=1;await pg.fill('#wbox','Tzvi Hirsch braids the challah.');await click('#chk');await shot(s.i+'-p0miss')}await pg.fill('#wbox',sc.topic.model);await click('#chk');await pg.waitForTimeout(1300);continue}
  if(p===1){const bad=sc.strips.findIndex(t=>!t[1]);if(!(x.out||[]).includes(bad)){await click(`[data-s="${bad}"]`);await shot(s.i+'-p1bad');continue}
   const g=sc.strips.findIndex((t,k)=>t[1]&&!(x.in||[]).includes(k));await click(`[data-s="${g}"]`);continue}
  const it=p===2?sc.closing:sc.head;if(!missed[key]){missed[key]=1;await click(`[data-o="${q(it.o.find(o=>o!==it.a))}"]`);await shot(s.i+'-p'+p+'miss')}await click(`[data-o="${q(it.a)}"]`);continue}
 if(s.type==='checkset'){if(x.show){await pg.waitForTimeout(300);continue}const set=sc.sets[x.set||0],it=set[x.k||0];if(!it){await pg.waitForTimeout(300);continue}
  const wrongPick=(x.set||0)===0&&(x.k||0)<2;const k=it.choices.findIndex(c=>wrongPick?c.fit!=='right':c.fit==='right');await click(`[data-k="${k}"]`);await pg.waitForTimeout(300);if((x.k||0)===0)await shot(s.i+'-c'+(x.set||0));await pg.waitForTimeout(700);continue}
 await pg.waitForTimeout(500);
}
console.log('errors',errs.length,errs.slice(0,3).join(' | '));await b.close()})();
