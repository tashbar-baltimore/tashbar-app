// REV-G-ORBITAL-6 cold play of the UNCHANGED page; real keys / taps / mouse only; state is read, never written
const {chromium,devices}=require('playwright');const fs=require('fs');
const size=process.argv[2]||'1366';const cfg={1366:{viewport:{width:1366,height:768},deviceScaleFactor:1,mode:'keys'},390:{...devices['iPhone 13'],mode:'touch'},150:{viewport:{width:911,height:512},deviceScaleFactor:1.5,mode:'mouse'}}[size];
const D=__dirname+'/shots-'+size+(process.env.THINK?'-long':'');fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D);
(async()=>{const b=await chromium.launch();const {mode,...ctxo}=cfg;const ctx=await b.newContext(ctxo);const pg=await ctx.newPage();const errs=[],bad=[];pg.on('pageerror',e=>errs.push(String(e)));pg.on('requestfailed',r=>errs.push('fail '+r.url()));
let k=0;const sh=n=>pg.screenshot({path:D+'/'+String(k++).padStart(2,'0')+'-'+n+'.png'});const L=(...a)=>console.log(a.join(' '));
const t0=Date.now();await pg.goto('http://localhost:8876/lab/orbital-expedition/index.html');await pg.waitForTimeout(700);await sh('cold');
const st=()=>pg.evaluate(()=>window.__orbital.state());const txt=s=>pg.evaluate(q=>{const e=document.querySelector(q);return e&&!e.closest('[hidden]')?e.innerText:''},s);
const click=async sel=>{const e=await pg.$(sel);if(!e)return false;if(mode==='touch')await e.tap();else await e.click();return true;};
const wide=await pg.evaluate(()=>({sw:document.documentElement.scrollWidth,iw:innerWidth,sh:document.documentElement.scrollHeight,ih:innerHeight}));if(wide.sw>wide.iw)bad.push('page wider than screen '+JSON.stringify(wide));
const small=await pg.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>{const r=b.getBoundingClientRect();return [b.id||b.dataset.key||b.innerText.slice(0,12),Math.round(r.width),Math.round(r.height)]}).filter(a=>a[1]<44||a[2]<44));
// fly to grid point g with this size's input
async function fly(g){const s=await st();if(mode==='keys'){for(const ax of [0,1]){const cur=()=>st().then(q=>ax?q.ship.y:q.ship.x);let c=await cur();if(Math.abs(c-g[ax])<0.3)continue;const key=ax?(g[1]>c?'ArrowUp':'ArrowDown'):(g[0]>c?'ArrowRight':'ArrowLeft');await pg.keyboard.down(key);for(let z=0;z<400;z++){c=await cur();if(Math.abs(c-g[ax])<0.3)break;await pg.waitForTimeout(10);}await pg.keyboard.up(key);await pg.waitForTimeout(200);}}
 else {const G=s.geometry,cv=await (await pg.$('#scene')).boundingBox();const x=cv.x+G.left+g[0]*G.s,y=cv.y+G.top+(10-g[1])*G.s;if(mode==='touch')await pg.touchscreen.tap(x,y);else await pg.mouse.click(x,y);for(let z=0;z<300;z++){const q=await st();if(!q.target)break;await pg.waitForTimeout(20);}await pg.waitForTimeout(150);}
 const q=await st();if(Math.round(q.ship.x)!==g[0]||Math.round(q.ship.y)!==g[1])bad.push('flew to '+[q.ship.x.toFixed(2),q.ship.y.toFixed(2)]+' not '+g);}
async function press(){if(mode==='keys')await pg.keyboard.press('Space');else await click('#act');await pg.waitForTimeout(250);}
async function answer(s){const ask=await txt('#ask');let m;
 if(s.phase==='tow'){m=/dock \((\d+), (\d+)\)/.exec(ask);return [+m[1],+m[2]];}
 if(s.stage===0){m=/Dock at \((\d+), (\d+)\)/.exec(ask);return [+m[1],+m[2]];}
 if(s.stage===1){const l=s.item.d.lit,once=a=>a.find(v=>a.filter(w=>w===v).length===1);return [once(l.map(p=>p[0])),once(l.map(p=>p[1]))];}
 m=/fly (\d+) across and (\d+) up/.exec(ask);const f=s.item.d.from;return [f[0]+ +m[1],f[1]+ +m[2]];}
const exps=[];
for(let e=0;e<(+process.env.EXPS||3)&&(Date.now()-t0)<(+process.env.MAXMS||9e9);e++){const te=Date.now();let jobs=0,firsts=0;
 if(e>0){if(!await click('#restart'))bad.push('no Play again');await pg.waitForTimeout(400);}
 for(let step=0;step<200;step++){let s=await st();
  if(s.mode==='brief'||s.mode==='reward'||s.mode==='debrief'){if(s.mode==='debrief'){await sh('debrief-'+e);break;}const ok=await click('#launch')||await click('#advance');if(!ok)bad.push('stuck panel '+s.mode);await pg.waitForTimeout(400);continue;}
  if(s.mode==='help'){await sh('teach');L('  TEACH panel:',(await txt('#dialog')).replace(/\n+/g,' | ').slice(0,260));await click('#reveal');await pg.waitForTimeout(300);continue;}
  if(s.pending){jobs++;await click('#next');await pg.waitForTimeout(350);continue;}
  const job=s.stage+'.'+s.turn,want=await answer(s);
  if(e===0&&job==='0.1'&&s.phase==='solve'&&!globalThis.idled){globalThis.idled=1;const a=await st();await pg.waitForTimeout(10000);const c=await st();L('  IDLE 10 s: decisions',a.decisions,'->',c.decisions,'total',a.total,'->',c.total,'ship',JSON.stringify(a.ship),'->',JSON.stringify(c.ship),'act disabled',await pg.$eval('#act',x=>x.disabled));if(c.decisions!==a.decisions||c.total!==a.total)bad.push('idle changed something');
   await pg.keyboard.press('Escape');await pg.waitForTimeout(300);const p1=await st();await pg.waitForTimeout(2000);const p2=await st();L('  PAUSE: mode',p1.mode,'playTime',p1.playTime.toFixed(2),'->',p2.playTime.toFixed(2));await sh('pause');await click('#resume');await pg.waitForTimeout(300);}
  let wrong=null;
  if(e===0&&job==='1.0'&&s.attempts<2)wrong=[want[0]+(s.attempts?0:1),want[1]+(s.attempts?1:0)].map(v=>Math.min(10,v));
  if(e===0&&job==='2.0'&&s.phase==='solve'&&s.attempts<1){const f=s.item.d.from;wrong=[f[0]+want[1]-f[1],f[1]+want[0]-f[0]];}
  if(e===0&&job==='2.0'&&s.phase==='tow'&&!globalThis.dockMiss){globalThis.dockMiss=1;wrong=s.dockSpots.find(q=>q[0]!==want[0]||q[1]!==want[1]);await sh('cargo-crates');}
  if(e===0&&job==='2.1'&&s.phase==='solve')await sh('cargo-crates2');
  if(mode==='touch'&&e===1&&job==='0.0'){// one job on the arrow pad
   const s0=await st();let c=[Math.round(s0.ship.x),Math.round(s0.ship.y)];for(let z=0;z<25&&(c[0]!==want[0]||c[1]!==want[1]);z++){const key=c[0]<want[0]?'right':c[0]>want[0]?'left':c[1]<want[1]?'up':'down';await (await pg.$('[data-key="'+key+'"]')).tap();await pg.waitForTimeout(120);const q=await st();c=[Math.round(q.ship.x),Math.round(q.ship.y)];}L('  arrow pad reached',c,'want',want);await press();continue;}
  if(process.env.THINK)await pg.waitForTimeout(+process.env.THINK);const before=await st();await fly(wrong||want);await press();const after=await st();
  if(wrong){L('  MISS',s.stage+1,s.phase,'at',wrong,'->',JSON.stringify(await txt('#status')),'attempts',after.attempts,'mode',after.mode);if(after.total!==before.total)bad.push('a wrong answer finished a job');}
  else if(s.phase==='solve'&&s.stage===2&&after.phase!=='tow')bad.push('right crate did not tow');
  if(e===0&&job==='0.0'&&!wrong)await sh('job1');}
 const s=await st();const rc=s.receipts;const fresh=rc.length;firsts=rc.filter(r=>r.firstTry).length;
 rc.forEach(r=>{const v=r.practiceSource==='orbital-equivalent';if(v&&r.item!==null)bad.push('variant receipt with item '+JSON.stringify(r));if(!v&&!(r.practiceSource==='flight-bank'&&Number.isInteger(r.item)))bad.push('bad bank receipt '+JSON.stringify(r));if(r.skill!=='MATH.GEO.L05.03'||!r.practiceId)bad.push('receipt skill/id '+JSON.stringify(r));});
 exps.push({e,secs:Math.round((Date.now()-te)/1000),receipts:fresh,first:firsts,variants:rc.filter(r=>r.practiceSource==='orbital-equivalent').length,bank:rc.filter(r=>r.practiceSource==='flight-bank').map(r=>r.level+'#'+r.item).join(','),ids:rc.map(r=>r.practiceId),dbg:(await txt('#dialog')).replace(/\n+/g,' | ').slice(0,140)});
 L('EXPEDITION',e+1,JSON.stringify({...exps[e],ids:undefined}));}
const all=exps.flatMap(x=>x.ids);L('distinct jobs over 3 expeditions',new Set(all).size,'of',all.length);
L('small buttons',JSON.stringify(small),'page',JSON.stringify(wide));L('total secs',Math.round((Date.now()-t0)/1000),'BAD',bad.length,JSON.stringify(bad.slice(0,8)),'errs',JSON.stringify(errs));await b.close();})();
