// ROYAL FLIGHT (Kriyah 2.0, Lane C; kriah-site/public/royal/flight/), its private test page with made-up readers, at 1366x768 (keyboard)
// and 390x844 (touch): the teaching card first (each letter, its memory picture, what is different); the goal stays at the top;
// the letters are live text, big, apart and on screen while they come close; arrows / WASD steer the gold ring and Space flies through;
// a tap on a sign flies there; a deliberate miss shows the repair card (what he chose beside what was asked) and then a fresh sign
// with the same letter in a NEW place (aidUsed true); the right place never repeats; with no key pressed, a ring resting on a sign
// flies through once the signs arrive (no countdown); every attempt is {mode:'recognize', verifiedBy:'none'} (never oral mastery);
// the last sign opens the fortress gate and the grown-up's report; a reload resumes at the next sign; reduced motion is calm;
// the frame meter is read (this machine has no graphics card: speeds are not Chromebook results).
// Run: node kriah-site/tests/play-royal-flight.js [screenshot folder]
const {chromium}=require('playwright'),path=require('path'),http=require('http'),fs=require('fs');
const root=path.join(__dirname,'../public'),pics=path.join(__dirname,'../../art/pics'),shots=process.argv[2];
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u.endsWith('/')) u+='index.html'; const f=u.startsWith('/art/')?path.join(pics,path.basename(u)):path.join(root,u);
  if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':types[path.extname(f)]||'text/plain'});fs.createReadStream(f).pipe(r);});
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
const shot=async(p,n)=>{ if(shots) await p.screenshot({path:path.join(shots,n+'.png')}); };
(async()=>{ await new Promise(r=>srv.listen(0,r)); const base='http://localhost:'+srv.address().port+'/royal/flight/'; const b=await chromium.launch();
 const S=p=>p.evaluate(()=>{ const c=__rf.ctl, s=c.state, it=c.items[s.gate]; return {ph:s.phase, gate:s.gate, p:s.p, ans:it&&it.answer, spot:s.spots&&s.spots[[...document.querySelectorAll('.rf-sign')].findIndex(d=>d.dataset.letter===(it&&it.answer))], n:__rf.events.length}; });
 const rightK=p=>p.evaluate(()=>{ const c=__rf.ctl, it=c.items[c.state.gate]; return [...document.querySelectorAll('.rf-sign')].findIndex(d=>d.dataset.letter===it.answer); });
 const waitPh=(p,ph,ms)=>p.waitForFunction(x=>__rf.ctl.state.phase===x,ph,{timeout:ms||15000});
 const labels=p=>p.evaluate(()=>{ const g=document.querySelector('.rf-goal').getBoundingClientRect(), r=[...document.querySelectorAll('.rf-sign')].map(d=>({b:d.getBoundingClientRect(), f:parseFloat(getComputedStyle(d.querySelector('b')).fontSize), t:d.querySelector('b').textContent})); const out=[];
   r.forEach((a,i)=>{ if(a.f<30) out.push('letter '+i+' is '+a.f+' px'); if(!/[\u05D0-\u05EA]/.test(a.t)) out.push('sign '+i+' has no live Hebrew'); if(a.b.left<0||a.b.right>innerWidth||a.b.top<0||a.b.bottom>innerHeight) out.push('sign '+i+' off screen');
     if(a.b.top<g.bottom && a.b.bottom>g.top && a.b.left<g.right && a.b.right>g.left) out.push('sign '+i+' under the goal bar');
     r.forEach((c,j)=>{ if(j>i && a.b.left<c.b.right && c.b.left<a.b.right && a.b.top<c.b.bottom && c.b.top<a.b.bottom) out.push('signs '+i+' and '+j+' overlap'); }); }); return out; });
 /* steer the ring with the keyboard until it sits on sign k (holds the arrow keys a little at a time, like a boy) */
 const steer=async(p,k)=>{ for(let i=0;i<60;i++){ const d=await p.evaluate(k=>{ const s=document.querySelectorAll('.rf-sign')[k].getBoundingClientRect(), r=document.querySelector('.rf-ring').getBoundingClientRect();
     return {dx:(s.left+s.width/2)-(r.left+r.width/2), dy:(s.top+s.height/2)-(r.top+r.height/2), near:document.querySelectorAll('.rf-sign')[k].classList.contains('near')}; },k);
   if(d.near && Math.abs(d.dx)<30 && Math.abs(d.dy)<30) return true; const ks=[]; if(d.dx>20) ks.push(i%2?'ArrowRight':'d'); if(d.dx<-20) ks.push(i%2?'ArrowLeft':'a'); if(d.dy>20) ks.push(i%2?'ArrowDown':'s'); if(d.dy<-20) ks.push(i%2?'ArrowUp':'w');
   if(!ks.length) return d.near; for(const x of ks) await p.keyboard.down(x); await p.waitForTimeout(90); for(const x of ks) await p.keyboard.up(x); } return false; };
 for(const W of [1366,390]){ const vp=W>1000?{width:1366,height:768}:{width:390,height:844}, touch=W<1000, tag=W+': ';
  const ctx=await b.newContext({viewport:vp, hasTouch:touch}), p=await ctx.newPage(), errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.route(/fonts\.(googleapis|gstatic)/, r=>r.abort()); await p.addInitScript(()=>{ const rec=t=>{ const a=JSON.parse(sessionStorage.rfSpoken||'[]'); a.push(t); sessionStorage.rfSpoken=JSON.stringify(a); }; window.SpeechSynthesisUtterance=function(t){ this.text=t; }; Object.defineProperty(window,'speechSynthesis',{value:{speak:u=>rec(u.text), cancel(){}}, configurable:true}); });
  const t0=Date.now(); let taps=0;
  await p.goto(base+'?reader=remedial12&fresh=1&calm=0');
  /* 1. teaching first */
  await p.waitForSelector('.rf-card.in .rf-tl'); const tl=await p.$$eval('.rf-tl',ts=>ts.map(t=>({heb:t.querySelector('b').textContent, pic:!!t.querySelector('img'), name:t.querySelector('span').textContent})));
  ok(tl.length===2 && tl.every(x=>x.pic && /[\u05D0-\u05EA]/.test(x.heb)), tag+'the teaching card shows Alef and Beis, each with its memory picture ('+tl.map(x=>x.name).join(' / ')+')');
  await shot(p,W+'-0-teach'); if(touch){ const bb=await (await p.$('.rf-go')).boundingBox(); await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2); } else await p.keyboard.press('Enter'); taps++;
  await waitPh(p,'fly'); const goal=await p.$eval('.rf-name',e=>e.textContent); ok(/Alef|Beis/.test(goal), tag+'the goal stays at the top: "Fly through '+goal+'"');
  await p.waitForTimeout(500); let lb=await labels(p); ok(!lb.length, tag+'signs far away: live Hebrew, 30 px+, apart, on screen, clear of the goal '+(lb[0]||''));
  /* 2. gate 1: keyboard steer + Space (desktop), touch tap (phone) on the RIGHT sign */
  const s1=await S(p), k1=await rightK(p);
  if(touch){ const bb=await (await p.$('.rf-sign[data-k="'+k1+'"]')).boundingBox(); await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2); taps++; }
  else { ok(await steer(p,k1), tag+'arrows and WASD bring the ring onto the sign'); await p.waitForFunction(()=>__rf.ctl.state.p>.6); await p.keyboard.press('Space'); taps++; }
  await p.waitForFunction(n=>__rf.events.length>n, s1.n); let ev=await p.evaluate(()=>__rf.events[__rf.events.length-1]);
  ok(ev.result==='right' && ev.mode==='recognize' && ev.verifiedBy==='none' && ev.aidUsed===false && ev.skillId==='L:'+s1.ans && ev.syntheticReaderKey==='synthetic-remedial12', tag+'right sign: event '+JSON.stringify({r:ev.result,m:ev.mode,v:ev.verifiedBy,a:ev.aidUsed,s:ev.skillId}));
  const tFirst=Date.now()-t0; await shot(p,W+'-1-right');
  /* 3. gate 2: a deliberate miss, the repair, a fresh retry in a new place */
  await waitPh(p,'fly'); await p.waitForTimeout(400); lb=await labels(p); ok(!lb.length, tag+'signs coming close: still clear '+(lb[0]||''));
  const s2=await S(p), k2=await rightK(p), wk=(k2+1)%2;   if(touch){ const bb=await (await p.$('.rf-sign[data-k="'+wk+'"]')).boundingBox(); await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2); } else { await steer(p,wk); await p.waitForFunction(()=>__rf.ctl.state.p>.6); await p.keyboard.press('Space'); } taps++;
  await p.waitForSelector('.rf-card.in .rf-pair'); ev=await p.evaluate(()=>__rf.events[__rf.events.length-1]);
  const rp=await p.$eval('.rf-card',c=>({was:c.querySelector('.rf-was b').textContent, want:c.querySelector('.rf-want b').textContent, pics:c.querySelectorAll('img').length, txt:c.textContent}));
  ok(ev.result==='notyet' && rp.want===s2.ans && rp.was!==s2.ans && rp.pics===2, tag+'a miss shows the repair: "'+rp.txt.replace(/\s+/g,' ').slice(0,90)+'"'); await shot(p,W+'-2-repair');
  if(touch){ const bb=await (await p.$('.rf-go')).boundingBox(); await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2); } else await p.keyboard.press('Space'); taps++;
  await waitPh(p,'fly'); const s3=await S(p); ok(s3.ans===s2.ans && s3.spot!==s2.spot, tag+'fresh retry: the same letter ('+s3.ans+') in a new place ('+s2.spot+' -> '+s3.spot+')');
  /* the retry: no key, no tap: the ring is moved onto the sign by finger drag (phone) or keys (desktop), then he simply waits: it flies through when the signs arrive */
  const k3=await rightK(p);
  /* a boy's finger comes after he sees the ring: wait until it is shown (C 2026-12-24: COORD's run read its box in the same moment as 'Fly again') */
  await p.waitForFunction(()=>{ const r=document.querySelector('.rf-ring'); return r && r.getClientRects().length; },null,{timeout:5000});
  ok(await p.evaluate(()=>__rf.ctl.state.phase==='fly' && document.querySelector('.rf-ring').style.display!=='none'), tag+'after "Fly again" the gold ring is shown at once with the new signs');
  if(touch){ const bb=await (await p.$('.rf-sign[data-k="'+k3+'"]')).boundingBox(); const r=await (await p.$('.rf-ring')).boundingBox();
    await p.dispatchEvent('.rf-sky','pointerdown',{clientX:r.x+40,clientY:r.y+40}); await p.waitForTimeout(100);
    for(let i=0;i<30;i++){ const sb=await (await p.$('.rf-sign[data-k="'+k3+'"]')).boundingBox(); await p.dispatchEvent('.rf-sky','pointermove',{clientX:sb.x+sb.width/2,clientY:sb.y+sb.height/2}); await p.waitForTimeout(80); if(await p.$('.rf-sign[data-k="'+k3+'"].near')) break; }
    await p.dispatchEvent('.rf-sky','pointerup',{}); taps++; }
  else await steer(p,k3);
  await p.waitForFunction(n=>__rf.events.length>n, s3.n, {timeout:12000}); ev=await p.evaluate(()=>__rf.events[__rf.events.length-1]);
  ok(ev.result==='right' && ev.aidUsed===true, tag+'resting on the right sign flies through when it arrives (no countdown); after help aidUsed is true ('+(touch?'finger drag':'keys')+')');
  /* 4. the rest: always right, by tap (fast); the right place never repeats */
  const spots=[s3.spot]; let repeat=0;
  for(let g=0; g<12; g++){ try { await waitPh(p,'fly',8000); } catch(e){ break; } const s=await S(p); if(s.spot===spots[spots.length-1]) repeat++; spots.push(s.spot);
    const k=await rightK(p); await p.dispatchEvent('.rf-sign[data-k="'+k+'"]','pointerdown'); taps++;
    await p.waitForFunction(n=>__rf.events.length>n, s.n); if(g===2) { await p.goto(base+'?reader=remedial12&calm=0'); await p.waitForFunction(()=>window.__rf&&__rf.ctl);
      const rs=await p.evaluate(()=>({gate:__rf.ctl.state.gate, ph:__rf.ctl.state.phase, ev:__rf.events.length}));
      ok(rs.gate===s.gate+1 && rs.ph==='fly' && rs.ev===s.n+1, tag+'reload resumes at the next sign (sign '+(rs.gate+1)+', '+rs.ev+' attempts kept, no teaching again)'); } }
  ok(!repeat, tag+'the right sign never stands in the same place twice in a row ('+spots.join(',')+')');
  await p.waitForSelector('.rf-arrive',{timeout:8000}); await p.waitForTimeout(1600); await shot(p,W+'-3-gate'); const opened=await p.$('.rf-opened');
  ok(!!opened, tag+'the last sign opens the fortress gate (Dot\'s closed, then open picture)');
  await p.waitForSelector('.rf-card.in .rf-sum',{timeout:6000}); await shot(p,W+'-4-end');
  if(touch){ const bb=await (await p.$('.rf-go')).boundingBox(); await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2); } else await p.keyboard.press('Enter');
  await p.waitForSelector('#report table'); const rep=await p.$eval('#report',e=>e.textContent); await shot(p,W+'-5-report');
  const all=await p.evaluate(()=>__rf.events);
  const endSum=await p.evaluate(()=>__rf.summary); const tot=Object.values(endSum.byLetter).reduce((n,b)=>n+b.right+b.notyet,0);
  ok(tot===all.length, tag+'the end counts the whole run, across the reload ('+tot+' of '+all.length+' attempts)');
  ok(/Recognition only/.test(rep) && /not reading aloud/.test(rep) && all.every(e=>e.mode==='recognize'&&e.verifiedBy==='none'&&e.version==='royal-flight-1'), tag+'the report says recognition only; all '+all.length+' attempts are recognize / none');
  const m=await p.evaluate(()=>__rf.ctl.meter());
  console.log('     '+tag+'first right sign '+(tFirst/1000).toFixed(1)+' s after load (teaching card included), '+all.filter(e=>e.result==='right').length+' right / '+all.filter(e=>e.result==='notyet').length+' not yet, '+taps+' taps and keys; frames '+m.fps+' fps, '+m.slow+' slow, worst '+m.worst+' ms (software drawing, not a Chromebook)');
  { const sp=await p.evaluate(()=>{ const N=Object.values(KriahCourse.NAME).map(x=>String(x).toLowerCase()); const S=JSON.parse(sessionStorage.rfSpoken||'[]'); return {n:S.length, bad:S.filter(t=>/[\u0590-\u05FF]/.test(t)||String(t).toLowerCase().split(/[^a-z]+/).some(w=>w&&N.includes(w)))}; });
    ok(sp.n>0 && !sp.bad.length, tag+'voice rule: '+sp.n+' lines spoken, no letter names or Hebrew '+(sp.bad[0]||'')); }
  ok(!errs.length, tag+'no page errors '+(errs[0]||'')); await ctx.close(); }
 /* 5. reduced motion */
 { const ctx=await b.newContext({viewport:{width:1366,height:768}, reducedMotion:'reduce'}), p=await ctx.newPage(); await p.addInitScript(()=>{ if(window.speechSynthesis) speechSynthesis.speak=()=>{}; });
   await p.goto(base+'?reader=remedial12&fresh=1&voice=0&calm=0'); await p.waitForSelector('.rf-card.in'); const calm=await p.$eval('.rf',e=>e.classList.contains('rf-calm'));
   ok(calm, 'reduced motion: the flight is calm (no shake, no zoom through, fewer sparks)'); await ctx.close(); }
 await b.close(); srv.close(); console.log(bad?bad+' FAILED':'all ok'); process.exit(bad?1:0); })();
