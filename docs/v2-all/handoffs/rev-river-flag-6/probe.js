// REV-RIVER-FLAG-6 independent probe: real keys / number pad / touch only; the page is only read, never driven by code
const {chromium}=require('playwright');const open=require('./srv.js');const fs=require('fs');
const W0=+process.argv[2]||1366,H=+process.argv[3]||768,lv=process.argv[4]||'W5',touch=W0<700,NP=!!process.env.NP;const KEY=k=>NP?({ArrowLeft:'Numpad4',ArrowRight:'Numpad6',Space:'Numpad5'}[k]||k):k;
const D=process.env.OUT||(__dirname+'/pshots/'+W0+'-'+lv+(NP?'-np':''));fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D,{recursive:true});
(async()=>{const b=await chromium.launch();const pg=await open(b,W0,H,'/games/river/index.html?lv='+lv+'&from=lesson',{touch});let k=0;const sh=n=>pg.screenshot({path:D+'/'+String(k++).padStart(2,'0')+'-'+n+'.png'});const L=(...a)=>console.log(a.join(' ').slice(0,600));
await pg.waitForTimeout(2500);for(let z=0;z<6;z++){const g=await pg.$('#go, .gk-skip, .gk-payok');if(!g)break;await g.click().catch(()=>{});await pg.waitForTimeout(1200);if(await pg.$('.rv-run'))break;}
await pg.waitForSelector('.rv-run',{timeout:20000});
// passive recorder: each crate row as it ends: boat x, crate x, which counted
await pg.evaluate(()=>{window.__ev=[];let prev=[];let dPrev=null;setInterval(()=>{const r=window.__river;if(!r||!r.W)return;const R=r.state().R;if(!R)return;const l=r.W.waveLanes(),x=r.W.stats().x;
 const gone=prev.filter(p=>!l.some(c=>c.key===p.key));if(gone.length){window.__ev.push({at:+r.W.clock().toFixed(1),bx:+x.toFixed(2),crates:gone.map(c=>({k:c.key,x:c.x,dx:+Math.abs(c.x-x).toFixed(2),d:+c.d.toFixed(2)})),decs:R.decs||0,hint:''});const ev=window.__ev[window.__ev.length-1];setTimeout(()=>{ev.decsAfter=R.decs||0;ev.R=R.echoR||0;ev.X=R.echoX||0;ev.hint=(document.querySelector('#hint')||{}).innerText||'';ev.ban=(document.querySelector('.st-banner')||{}).innerText||'';ev.card=(document.querySelector('.rv-q h2')||{}).innerText||'';},350);}
 prev=l.map(c=>Object.assign({},c));},16);});
const S=()=>pg.evaluate(()=>{const r=window.__river,s=r.W.stats(),R=r.state().R||{},c=r.state().cur;return {x:s.x,speed:s.speed,clock:r.W.clock(),up:r.W.gatesUp(),keys:r.W.keys(),lanes:s.lanes,cur:c&&{lv:c.lv,i:c.i},end:!!document.querySelector('.rv-end, .gk-pay'),decs:R.decs||0,asked:R.asked,right:R.right,echo:R.echo&&{rows:!!R.echo.rows,row:R.echo.row,first:R.echo.first,good:R.echo.rows?R.echo.rows[R.echo.row].good:R.echo.p.good,right:R.echo.p.right},wave:r.W.waveLanes(),why:!(document.querySelector('#why')||{hidden:true}).hidden,card:(document.querySelector('.rv-q h2')||{}).innerText,hint:(document.querySelector('#hint')||{}).innerText}});
const steerTo=async x=>{let held=null;for(let t=0;t<300;t++){const s=await S();const d=x-s.x;if(Math.abs(d)<0.15)break;const key=d>0?'ArrowRight':'ArrowLeft';
  if(touch){const bs=await pg.evaluate(()=>window.__river.W.boatScreen());if(held!==key){if(held)await pg.mouse.up();await pg.mouse.move(d>0?bs.x+90:bs.x-90,bs.y);await pg.mouse.down();held=key;}}
  else if(held!==key){if(held)await pg.keyboard.up(KEY(held));await pg.keyboard.down(KEY(key));held=key;}
  await pg.waitForTimeout(Math.abs(d)<0.8?15:40);if(Math.abs(d)<0.8){if(touch)await pg.mouse.up();else await pg.keyboard.up(KEY(held));held=null;}}
 if(held){if(touch)await pg.mouse.up();else await pg.keyboard.up(KEY(held));}};
const row=async()=>{if(touch){const r=await pg.$('#row:not([hidden])');if(r)await r.tap().catch(()=>r.click());else L('  (no row button)');}else await pg.keyboard.press(KEY('Space'));};
const waitWaveChange=async(keys,ms=15000)=>{const t=Date.now();while(Date.now()-t<ms){const s=await S();if(!s.wave.some(c=>keys.includes(c.key)))return s;await pg.waitForTimeout(60);}return null;};
let cc=0,ropes=0;const t0=Date.now();
for(let step=0;step<200&&Date.now()-t0<720000;step++){let s=await S();if(s.end)break;
 if(s.why){const g=await pg.$('#gotit');if(g){await g.click();await pg.waitForTimeout(300);continue;}}
 if(s.wave.length&&s.echo){const near=Math.min(...s.wave.map(c=>c.d));const rowL=s.wave.filter(c=>c.d<near+3);const keys=rowL.map(c=>c.key);const good=rowL.find(c=>c.key===s.echo.good),bad=rowL.find(c=>c.key!==s.echo.good);
  const tag=(s.echo.first?'WATCH':s.echo.rows?'TWO-ROW#'+cc+' row'+(s.echo.row+1):'ONE-ROW')+' "'+s.card+'"  crates '+rowL.map(c=>c.key+'@'+c.x).join(' ')+' right '+s.echo.good;L(tag);
  let plan='right';if(s.echo.rows&&cc===0&&s.echo.row===0)plan='idle-then-middle';else if(s.echo.rows&&cc===0&&s.echo.row===1)plan='miss';else if(s.echo.rows&&cc===1&&s.echo.row===0)plan='edge-in';else if(s.echo.rows&&cc===1&&s.echo.row===1)plan='idle-then-edge-out';else if(s.echo.rows&&cc===2&&s.echo.row===0)plan='miss';else if(s.echo.rows&&cc===2&&s.echo.row===1)plan='right-slow';
  if(/idle/.test(plan)){const a=await S();await pg.waitForTimeout(plan==='idle-then-middle'?10000:8000);const c=await S();L('  IDLE',plan==='idle-then-middle'?10:8,'s: nearest crate',Math.min(...a.wave.map(x=>x.d)).toFixed(2),'->',Math.min(...c.wave.map(x=>x.d)).toFixed(2),'speed',c.speed.toFixed(2),'decs',a.decs,'->',c.decs,'asked',a.asked,'->',c.asked);await sh('idle-'+cc+'-row'+(s.echo.row+1));}
  if(plan==='right-slow')await pg.waitForTimeout(5000);
  let tx=good.x;if(plan==='miss')tx=bad.x;if(plan==='idle-then-middle')tx=0;if(plan==='edge-in')tx=good.x-Math.sign(good.x)*1.95;if(plan==='idle-then-edge-out')tx=good.x-Math.sign(good.x)*2.35;
  await steerTo(tx);const b0=await S();L('  plan',plan,'boat at',b0.x.toFixed(2),'target',tx.toFixed(2));await row();
  if(plan==='edge-in'||plan==='idle-then-edge-out'){for(let z=0;z<200;z++){const q=await S();const m=q.wave.filter(c=>keys.includes(c.key));if(!m.length||Math.min(...m.map(c=>c.d))<1.6)break;await pg.waitForTimeout(20);}await sh('contact-'+plan);}
  const af=await waitWaveChange(keys);await pg.waitForTimeout(500);const q=await S();if(plan==='miss'){await sh('miss-'+cc);const mb=await pg.evaluate(()=>{const m=document.querySelector('.gk-miss');return m?m.innerText.replace(/\n+/g,' | '):null});L('  miss box',mb);}
  L('  after: decs',b0.decs,'->',q.decs,'hint "'+q.hint+'" card "'+q.card+'"');if(s.echo.rows&&s.echo.row===1)cc++;else if(s.echo.rows&&s.echo.row===0&&!(q.echo&&q.echo.rows))cc++;continue;}
 if(s.wave.length&&!s.echo){const R=await pg.evaluate(()=>{const r=window.__river,c=r.state().cur;return c?r.B.judge(c.lv,c.i,'').right:null});const t=s.wave.find(c=>c.key===R)||s.wave[0];L('FLOOD wave, right',R);await steerTo(t.x);await row();await waitWaveChange(s.wave.map(c=>c.key));continue;}
 const f=await pg.evaluate(()=>window.__river.W.forkState&&window.__river.W.forkState());if(f&&!f.side){await steerTo(f.open?-5:5);await pg.waitForTimeout(1500);continue;}
 if(s.up&&s.keys.length&&s.cur){const j=await pg.evaluate(()=>{const r=window.__river,c=r.state().cur;return r.W.keys().map(k=>r.B.judge(c.lv,c.i,k).ok)});const lane=j.indexOf(true);if(lane<0){await pg.waitForTimeout(200);continue;}const sig=s.cur.lv+'#'+s.cur.i+'#'+s.asked;
  if(process.env.SLOW)await pg.waitForTimeout(+process.env.SLOW);await steerTo(s.lanes[lane].x);await row();ropes++;
  for(let w=0;w<60;w++){const c=await S();if(c.end||c.wave.length||(c.cur&&(c.cur.lv+'#'+c.cur.i+'#'+c.asked)!==sig))break;await pg.waitForTimeout(200);}continue;}
 await pg.waitForTimeout(200);}
await pg.waitForTimeout(2500);await sh('end');const ev=await pg.evaluate(()=>window.__ev);
L('CRATE ROWS PASSED',ev.length);ev.forEach(e=>L(' ',JSON.stringify(e)));
const R=await pg.evaluate(()=>{const R=window.__river.state().R||{};return {asked:R.asked,right:R.right,decs:R.decs,echoN:R.echoN,echoR:R.echoR,echoX:R.echoX}});L('END',JSON.stringify(R),'ropes',ropes,'secs',Math.round((Date.now()-t0)/1000),'errs',JSON.stringify(pg.errs));
L('end screen',(await pg.evaluate(()=>(document.querySelector('.rv-end, .gk-pay')||{innerText:'none'}).innerText)).replace(/\n+/g,' | ').slice(0,300));await b.close();})();
