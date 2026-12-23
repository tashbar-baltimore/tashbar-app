// SHIP proof (HoS 12-22 Monday standard): a NEW learner who reads some (checkup quest -> his lesson), a NEW learner who is just starting
// (lesson 1), each with a deliberate miss, then the RETURNING learner after a reload. Records the grown-up's Right / Not yet boxes on
// every scored card kind (they must not move), time and taps, at 1366x768 and 390x844. Run: OUT=<folder> node kriah-site/tests/play-proof.js
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; }, out=process.env.OUT;
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds');
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):path.join(root,u==='/'?'index.html':u);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':f.endsWith('.webp')?'image/webp':'text/html'});fs.createReadStream(f).pipe(r);});
const box=async(p,sel)=>{ let a=null;   // where it rests: read until two looks 120 ms apart agree (the stage slides in on his first card)
  for(let k=0;k<15;k++){ await p.waitForTimeout(120); const b=await p.evaluate(s=>{ const e=document.querySelector(s); if(!e) return null; const r=e.getBoundingClientRect(); return [Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)]; }, sel); if(!b) return null; if(a&&a.join()===b.join()) return b; a=b; } return a; };
const spread=bs=>{ if(!bs.length) return 0; const k=[0,1]; return Math.max(...k.map(i=>Math.max(...bs.map(b=>b[i]))-Math.min(...bs.map(b=>b[i])))); };
async function lesson(p, W, tag, missAt){   // plays the lesson he is on; the grown-up taps Not yet once (read number missAt); returns what was seen
  const kinds={}, okB=[], noB=[]; let reads=0, taps=0, missed=false; const t0=Date.now();
  for(let k=0;k<400;k++){
    const st=await p.evaluate(()=>{const q=document.querySelector('.qcard.in:not(.out):not(.won)');return {cls:q?[...q.classList].filter(c=>!['qcard','in','today'].includes(c)).join('.'):'',orb:!!document.querySelector('.qorb:not(.on)'),ok:!!document.querySelector('.qadult:not([hidden]) .qok'),go:document.querySelector('.qgo.in:not([disabled])')?document.querySelector('.qgo').textContent:''}});
    if(st.orb){ for(let i=0;i<3;i++){ await p.click('.qorb:not(.on)',{force:true}); taps++; await p.waitForTimeout(60);} await p.waitForTimeout(700); continue; }
    const tw=await p.$('[data-tw]:not([data-tw=""])'); if(tw){ await tw.click({force:true}); taps++; await p.waitForTimeout(900); continue; }
    if(st.ok){ reads++; const a=await box(p,'.qadult:not([hidden]) .qok'), n=await box(p,'.qadult:not([hidden]) .qno'); okB.push(a); if(n) noB.push(n);
      const kk=st.cls||'card'; (kinds[kk]=kinds[kk]||[]).push(a);
      if(out && reads===2) await p.screenshot({path:`${out}/${tag}-${W}-read.png`});
      const no=!missed&&reads===missAt; await p.click(no?'.qno':'.qok',{force:true}); taps++; if(no){ missed=true; await p.waitForTimeout(300); if(out) await p.screenshot({path:`${out}/${tag}-${W}-miss.png`}); }
      await p.waitForTimeout(no?900:850); continue; }
    if(st.go){ if(KK.END.test(st.go)) break; await p.click('.qgo',{force:true}); taps++; await p.waitForTimeout(450); continue; }
    await p.waitForTimeout(250); }
  if(out) await p.screenshot({path:`${out}/${tag}-${W}-end.png`});
  const stars=(await p.$$('.qstars i.on')).length;
  return {kinds, okB, noB, reads, taps, ms:Date.now()-t0, stars, missed}; }
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}),errs=[], R=[];
for(const vp of [{width:1366,height:768},{width:390,height:844}]){ const W=vp.width, door=W>1000?'.kkdoor[data-door=read]':'.kkdock [data-door=read]', url='http://localhost:'+srv.address().port+'/';
 // ---- 1. NEW learner who reads some: the checkup quest finds his lesson
 { const c=await b.newContext({viewport:vp, reducedMotion:'reduce'}), p=await c.newPage(); p.on('pageerror',e=>errs.push(W+' A: '+e.message));
  await p.addInitScript(()=>sessionStorage.setItem('kk:arrived','1'));
  const t0=Date.now(); await p.goto(url); await KK.start(p,'parent'); await p.waitForSelector('#bn'); await p.fill('#bn','Avi'); await p.click('[data-grade="1"]'); await p.click('#addb'); await KK.mic(p);
  await p.waitForSelector('[data-start]',{timeout:20000}); if(out) await p.screenshot({path:`${out}/A-${W}-start.png`});
  await p.click('[data-start=place]'); const tSign=Date.now()-t0;
  await p.waitForSelector('#fgo, .place .big',{timeout:20000}); let taps=0; if(await p.$('#fgo')){ await p.click('#fgo'); taps++; }
  await p.waitForSelector('.place .big'); if(out) await p.screenshot({path:`${out}/A-${W}-checkup.png`});
  const okB=[], noB=[], t1=Date.now(); let n=0, rights=0;
  for(; n<200 && await p.$('.place .big'); n++){ okB.push(await box(p,'.place .qok')); noB.push(await box(p,'.place .answers>.qno:not([data-c])'));
    const right = n<14; await p.click(right?'.place .qok':'.place .answers>.qno:not([data-c])'); taps++; if(right) rights++; await p.waitForTimeout(60); }
  const tCheck=Date.now()-t1; await p.waitForSelector('#placego'); const line=(await p.textContent('.placeline')).trim(), where=(await p.textContent('.placeend .muted')).trim();
  if(out) await p.screenshot({path:`${out}/A-${W}-placed.png`});
  ok(n>=15 && n<=60, `${W} A: the checkup quest: ${n} cards (${rights} Right, then Not yet until it stopped) in ${Math.round(tCheck/1000)} s of tapping`);
  ok(spread(okB)<=2 && spread(noB)<=2, `${W} A: Right and Not yet stay in one place on every checkup card (moved ${spread(okB)} / ${spread(noB)} px; Right at ${okB[0]})`);
  await p.click('#placego'); taps++; await KK.passGate(p); const at=await p.evaluate(()=>window.KriahCourse.at(window.__kriah.K.S));
  ok(at>0, `${W} A: placed: "${line}" (${where.split('.')[0]}); course lesson ${at+1}`);
  const gold=(await p.textContent(door)).trim(); ok(gold.length>0, `${W} A: one gold door names his lesson: "${gold.replace(/\s+/g,' ')}"`);
  if(out) await p.screenshot({path:`${out}/A-${W}-court.png`});
  await p.click(door,{force:true}); taps++; await p.waitForSelector('.qgo.in',{timeout:20000});
  const L=await lesson(p,W,'A',3); const after=await p.evaluate(()=>window.KriahCourse.at(window.__kriah.K.S));
  ok(L.missed && after===at+1, `${W} A: his lesson with one Not yet: ${L.reads} reads, ${L.stars} stars, ${Math.round(L.ms/1000)} s, ${L.taps} taps; passed to lesson ${after+1}`);
  const ks=Object.keys(L.kinds); ok(spread(L.okB)<=2 && spread(L.noB)<=2, `${W} A: Right / Not yet stay put on every scored card kind (${ks.join(', ')}; moved ${spread(L.okB)} / ${spread(L.noB)} px; Right at ${L.okB[0]})`);
  { const d=(a,b)=>a&&b?Math.max(...a.map((v,i)=>Math.abs(v-b[i]))):99, dOk=d(okB[0],L.okB[0]), dNo=d(noB[0],L.noB[0]);   // HoS 12-22 11:30 item 2: the SAME place on placement and lesson cards
    ok(dOk<=2 && dNo<=2, `${W} A: Right / Not yet are in the same place and size on the checkup as in his lesson (off by ${dOk} / ${dNo} px; checkup ${okB[0]}, lesson ${L.okB[0]})`); }
  await KK.endLesson(p); const next=(await p.textContent(door)).trim().replace(/\s+/g,' ');
  const recN=await p.evaluate(()=>Object.keys((window.__kriah.K.S.sys||{}).r||{}).length);
  // ---- 2. RETURNING: the same learner the next visit (reload)
  const t2=Date.now(); await p.reload(); await p.waitForSelector('[data-boy], .kkname, .kkdoor',{timeout:20000}); let rt=0;
  if(await p.$('[data-boy]')){ const names=await p.$$eval('[data-boy]',x=>x.map(e=>e.textContent.trim())); ok(names.length===1, `${W} B: returning: the readers' gate shows his name once (${names.join(' | ')})`); await p.click('[data-boy]'); rt++; }
  await KK.passGate(p); rt++; const tBack=Date.now()-t2;
  const at2=await p.evaluate(()=>window.KriahCourse.at(window.__kriah.K.S)), rec2=await p.evaluate(()=>Object.keys((window.__kriah.K.S.sys||{}).r||{}).length);
  ok(at2===after && rec2===recN, `${W} B: returning: saved (lesson ${at2+1}, ${rec2} skills in his record), back in his courtyard in ${Math.round(tBack/1000)} s and ${rt} taps`);
  ok((await p.textContent(door)).trim().replace(/\s+/g,' ')===next, `${W} B: the gold door still names his next lesson: "${next}"`);
  if(out) await p.screenshot({path:`${out}/B-${W}-court.png`});
  await p.click('.kktop [data-door=grownups]',{force:true}); await p.waitForSelector('#app .panel'); await p.click('[data-go=map]',{force:true}); await p.waitForSelector('.skillmap',{timeout:10000});
  const sm=(await p.textContent('.skillmap')).replace(/\s+/g,' '); ok(/solid/i.test(sm) && /Next/.test(sm), `${W} B: the skill map: "${sm.slice(0,160)}..."`);
  if(out) await p.screenshot({path:`${out}/B-${W}-map.png`});
  R.push({W, sign:tSign, check:{cards:n,ms:tCheck,ok:okB[0],no:noB[0]}, lesson:{reads:L.reads,taps:L.taps,ms:L.ms,ok:L.okB[0],no:L.noB[0],kinds:Object.fromEntries(ks.map(k=>[k,L.kinds[k][0]]))}, back:tBack, line});
  await c.close(); }
 // ---- 3. NEW learner who is just starting: lesson 1 at once
 { const c=await b.newContext({viewport:vp, reducedMotion:'reduce'}), p=await c.newPage(); p.on('pageerror',e=>errs.push(W+' C: '+e.message));
  await p.addInitScript(()=>sessionStorage.setItem('kk:arrived','1'));
  const t0=Date.now(); await p.goto(url); await KK.start(p,'parent'); await KK.named(p,'Dov'); await KK.passGate(p); const tIn=Date.now()-t0;
  const gold=(await p.textContent(door)).trim().replace(/\s+/g,' '); ok(/Alef/.test(gold), `${W} C: just starting: in his courtyard in ${Math.round(tIn/1000)} s; the gold door: "${gold}"`);
  await p.click(door,{force:true}); await p.waitForSelector('.qgo.in',{timeout:20000}); const L=await lesson(p,W,'C',4);
  const at=await p.evaluate(()=>window.KriahCourse.at(window.__kriah.K.S));
  ok(L.missed && at===1, `${W} C: lesson 1 with one Not yet: ${L.reads} reads, ${L.stars} stars, ${Math.round(L.ms/1000)} s, ${L.taps} taps; on to lesson ${at+1}`);
  ok(spread(L.okB)<=2 && spread(L.noB)<=2, `${W} C: Right / Not yet stay put (${Object.keys(L.kinds).join(', ')}; moved ${spread(L.okB)} / ${spread(L.noB)} px)`);
  await c.close(); } }
ok(!errs.length, 'no page errors'+(errs.length?': '+errs.slice(0,4).join(' | '):''));
console.log(JSON.stringify(R)); await b.close(); srv.close(); process.exit(bad?1:0); })();
