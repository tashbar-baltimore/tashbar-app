const {chromium}=require('playwright');
(async()=>{const PH=process.env.PH,OUT=process.env.OUT||'/tmp/claude-0/s/335031400229/scratchpad/sr/',job=process.env.JOB||'W-0002';
require('fs').rmSync(OUT,{recursive:true,force:true});require('fs').mkdirSync(OUT,{recursive:true});
const b=await chromium.launch();const pg=await b.newPage({viewport:PH?{width:390,height:844}:{width:1366,height:768}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('http://localhost:8772/?fast#'+job);await pg.waitForTimeout(900);
const tag=PH?'ph':'cb';let last=-1,steps=0;const shot=async n=>pg.screenshot({path:OUT+tag+'-'+String(n).padStart(3,'0')+'.png'});
const click=async sel=>{const e=await pg.$(sel);if(e){await e.click({force:true});await pg.waitForTimeout(350);return true}return false};
const q=s=>s.replace(/\\/g,'\\\\').replace(/"/g,'\\"');const done={};
while(steps++<500){const s=await pg.evaluate(()=>{const {G,S}=window.__w();return {i:G.i,type:S[G.i].type,sc:S[G.i],x:G.x,G:{money:G.money,check:G.check,board:G.board}}});
 const sc=s.sc,x=s.x;if(s.i!==last){last=s.i;console.log(s.i,s.type,typeof sc.title==='string'?sc.title:'');await pg.waitForTimeout(250);await shot(s.i+'a')}
 if(s.type==='done'){await pg.waitForTimeout(1500);await shot('zzz');console.log('END',JSON.stringify(s.G));break}
 if(await pg.$('#act [data-y]:not(:disabled)')){await click(`#act [data-y="${q(sc.why.a)}"]`);await pg.waitForTimeout(900);continue}
 if(await pg.$('#next')){const k='n'+s.i+'.'+(x.k||0);if(!done[k]){done[k]=1;await shot(s.i+'-'+(x.k||0)+'end')}await click('#next');continue}
 const key=s.i+'.'+(x.k||0)+'.'+(x.set||0);
 if(s.type==='tapone'){const it=sc.items[x.k||0];if(!done[key]&&(x.k||0)===0){done[key]=1;await click(`[data-o="${q(it.o.find(o=>o!==it.a))}"]`);await shot(s.i+'-miss')}await click(`[data-o="${q(it.a)}"]`);continue}
 if(s.type==='proof'){if(sc.demo){await pg.waitForTimeout(700);continue}const bad=sc.lines.findIndex((_,i)=>!sc.a.includes(i));if(!done[key]){done[key]=1;await click(`[data-l="${bad}"]`);await shot(s.i+'-miss')}
  const g=sc.a.find(i=>!(x.got||[]).includes(i));if(g!=null)await click(`[data-l="${g}"]`);continue}
 if(s.type==='race'){if(sc.demo){await pg.waitForTimeout(700);continue}if(!x.all){await pg.waitForTimeout(300);continue}
  const nxk=sc.parts.findIndex((_,k)=>!(x.got||[])[k]);if(nxk<0){await pg.waitForTimeout(300);continue}
  if(!done[key]&&sc.extra){done[key]=1;const e=x.all.indexOf(sc.extra[0].t);await click(`[data-c="${e}"]`);await shot(s.i+'-miss')}
  await click(`[data-c="${x.all.indexOf(sc.parts[nxk])}"]`);if(nxk===1)await shot(s.i+'-mid');continue}
 if(s.type==='whosright'){const w=sc.boys.findIndex(b=>!b.ok),r=sc.boys.findIndex(b=>b.ok);await click(`[data-b="${w}"]`);await shot(s.i+'-miss');await click(`[data-b="${r}"]`);continue}
 if(s.type==='keywords'){const W=sc.q.split(' ');if(!done[key]){done[key]=1;await click(`[data-i="${W.indexOf('the')}"]`);await shot(s.i+'-miss')}
  const k=W.findIndex(w=>sc.kw.includes(w.replace(/[?.,]/g,''))&&!(x.got||[]).includes(w.replace(/[?.,]/g,'')));await click(`[data-i="${k}"]`);continue}
 if(s.type==='racewrite'){if(!done[key]){done[key]=1;const f=await pg.$$('[data-w]');await f[0].fill('Then it rained.');await f[1].fill('He was wet.');await f[2].fill('Then he ran.');await click('#chk');await shot(s.i+'-miss1');}
  const f=await pg.$$('[data-w]');for(let k=0;k<3;k++)await f[k].fill(sc.boxes[k].model);await click('#chk');await pg.waitForTimeout(600);continue}
 if(s.type==='checkset'){if(x.show){await pg.waitForTimeout(300);continue}const set=sc.sets[x.set||0],it=set[x.k||0];if(!it){await pg.waitForTimeout(300);continue}
  const wrong=(x.set||0)===0&&(x.k||0)<2;await click(`[data-o="${q(wrong?it.o[1]:it.a)}"]`);if((x.k||0)===0)await shot(s.i+'-c'+(x.set||0));await pg.waitForTimeout(800);continue}
 if(s.type==='story'){await pg.waitForTimeout(300);continue}
 await pg.waitForTimeout(400);
}
console.log('errors',errs.length,errs.slice(0,3).join(' | '));await b.close()})();
