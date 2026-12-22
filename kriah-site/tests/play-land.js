// A WHOLE LAND, played in order on the real screens (PROMPT tonight's goal 2: "a boy can go from his place in the course to the end of a land").
// 1366x768: with FULL=1 a new boy starts at lesson 1 and plays every lesson of the Letter Fortress, one after another, then the Fortress
//   gate (looked at 2026-12-17: all 11 pass); without it (GitHub) he is placed 4 lessons before the gate. One slip a lesson.
//   390 wide: a boy placed at Tes plays Tes and the gate.
// Checks: every lesson plays to its end with no dead end; the golden door always names the next lesson in the course's order;
// the gate's end says "The castle is yours!" (a rank comes only with the whole Alef-Beis, RANK_LAND); the golden door then opens the next land; 0 page errors.
//   node kriah-site/tests/play-land.js        (made-up boys only)
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.env.OUT||require('os').tmpdir();
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):path.join(root,u==='/'?'index.html':u);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':f.endsWith('.webp')?'image/webp':'text/html'});fs.createReadStream(f).pipe(r);});
const C=require('../public/course.js'), LAND=C.SEQ.map((s,i)=>[s,i]).filter(([s])=>s.u===0), GATE=LAND[LAND.length-1][1];
const door=(p,d)=>p.click(((p.viewportSize()||{}).width>1000?'.kkdoor[data-door=':'.kkdock [data-door=')+d+']',{force:true});
// one lesson, as the grown-up taps: Right, except his 5th read is a slip (one slip a lesson; he still has to pass it)
async function playLesson(p, tag){ let reads=0, moves=0, idle=0;
  for(let k=0;k<500;k++){
    const st=await p.evaluate(()=>({orb:!!document.querySelector('.qorb:not(.on)'),ok:!!document.querySelector('.qadult:not([hidden]) .qok'),go:(document.querySelector('.qgo.in:not(.gone):not([disabled])')||{}).textContent||'',end:!!document.querySelector('.qcard.end'),court:!!document.querySelector('.kkdoor')&&!document.querySelector('.qcard')}));
    if(st.court) return {ended:true, reads};
    if(st.orb){ for(let i=0;i<3;i++){ await p.click('.qorb:not(.on)',{force:true}); await p.waitForTimeout(40);} await p.waitForTimeout(500); idle=0; continue; }
    if(st.end && /courtyard|Run to the Garden/i.test(st.go)){ const said=(await p.textContent('.kkguide').catch(()=>''))||''; const run=/Garden/.test(st.go); await p.click('.qgo',{force:true});
      if(run){ await p.waitForSelector('.kkrun',{timeout:15000}); await p.evaluate(()=>window.KriahDash.skip()); await p.waitForSelector('.kkgames',{timeout:20000}); await p.waitForTimeout(2500);   /* SHIP 12-22: a lesson day ends with the Royal Run to the Garden (play-run.js plays it); then back to the courtyard */
        const r=await p.$eval('.kkringback',b=>{ const q=b.getBoundingClientRect(); return [q.left+q.width/2,q.top+q.height/2]; }); await p.mouse.click(r[0],r[1]); await p.waitForSelector('.kkgames',{state:'detached',timeout:20000}); }
      await p.waitForSelector('.kkdoor',{timeout:20000}); return {ended:true, reads, said}; }
    if(await p.$('[data-tw]')){ await p.click('[data-tw=""]',{force:true}); await p.waitForTimeout(600); idle=0; continue; }
    if(st.ok){ reads++; await p.click(reads===5?'.qno':'.qok',{force:true}); await p.waitForTimeout(650); idle=0; continue; }
    if(st.go){ await p.click('.qgo',{force:true}); await p.waitForTimeout(400); idle=0; continue; }
    if(++idle>60){ await p.screenshot({path:out+'/land-stuck-'+tag+'.png'}); return {ended:false, reads, stuck:true}; }
    await p.waitForTimeout(250); }
  return {ended:false, reads}; }
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}),errs=[];
for(const vp of [{width:1366,height:768},{width:390,height:844}]){const W=vp.width;const p=await b.newPage({viewport:vp, reducedMotion:'reduce'});p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n').slice(1,3).join(' ')));
 await p.addInitScript(()=>sessionStorage.setItem('kk:arrived','1'));
 await p.goto('http://localhost:'+srv.address().port+'/');await KK.start(p,'parent');await KK.named(p,'Moshe');await KK.passGate(p);
 const from = W>1000 ? (process.env.FULL ? 0 : GATE-4) : GATE-1;   // FULL=1: the whole land from lesson 1 (about 9 minutes; GitHub plays the short way)
 if(from) await p.evaluate(f=>{ const S=window.__kriah.K.S; S.checkupDone=true; KriahSystem.placeApply(S,f,Math.floor(Date.now()/864e5)); }, from);
 if(from){ await p.click('.kktop [data-door=grownups]',{force:true}); await p.waitForSelector('[data-go=court]',{timeout:15000}); await p.click('[data-go=court]'); await p.waitForSelector('.kkdoor',{timeout:20000}); }
 await p.waitForTimeout(1500);
 let inOrder=true, allEnd=true, n=0, at=from, again=0, gateSaid='';
 for(let guard=0; guard<30 && at<=GATE; guard++){
  const want=C.SEQ[at].t, name=(await p.textContent('.kkdoor[data-door=read]').catch(()=>''))||'', st=await p.evaluate(()=>KriahCourse.at(window.__kriah.K.S));
  if(st!==at || !name.includes(want)){ if(st<at || st>at+1 || !(C.SEQ[st] && name.includes(C.SEQ[st].t))) { inOrder=false; console.log('      door: "'+name.trim()+'", course at '+st+', expected '+at+' "'+want+'"'); } at=st; if(at>GATE) break; }
  await door(p,'read'); await p.waitForSelector('.qgo.in, .qorb, .qcard',{timeout:20000});
  const t0=Date.now(), r=await playLesson(p, W+'-'+at); n++; console.log(`      ${W}: lesson ${at+1} "${C.SEQ[at].t}": ${r.reads} reads, ${Math.round((Date.now()-t0)/1000)} s${r.ended?'':' (no end)'}`);
  if(at===GATE) gateSaid=r.said||'';
  if(!r.ended){ allEnd=false; console.log('      lesson '+(at+1)+' "'+C.SEQ[at].t+'" did not end'+(r.stuck?' (stuck: no button for 15 s)':'')); break; }
  await p.waitForTimeout(2600);
  const now=await p.evaluate(()=>KriahCourse.at(window.__kriah.K.S)); if(now>at){ at=now; again=0; } else if(++again>2){ allEnd=false; console.log('      lesson '+(at+1)+' not passed 3 times with one slip each'); break; } }
 ok(allEnd, `${W}: every lesson he opened played to its end, no dead end (${n} lessons played)`);
 ok(inOrder, `${W}: the golden door always named the next lesson in the course's order`);
 const fin=await p.evaluate(g=>({at:KriahCourse.at(window.__kriah.K.S), gate:window.__kriah.K.S.course.done[KriahCourse.SEQ[g].id]!=null}), GATE);
 ok(fin.gate && fin.at===GATE+1, `${W}: the Fortress gate is passed and the next land opens (course at lesson ${fin.at+1}: ${C.SEQ[fin.at].t})`);
 ok(/The castle is yours/.test(gateSaid), `${W}: the gate's end tells him the castle is his ("${gateSaid.trim()}")`);
 await p.screenshot({path:out+'/land-end-'+W+'.png'});
 const cg=((await p.textContent('.kkguide').catch(()=>''))||'').trim(); ok(/You won the Letter Fortress!/.test(cg), `${W}: back in the courtyard the General says the land is won ("${cg}")`);
 ok(((await p.textContent('.kkdoor[data-door=read]'))||'').includes(C.SEQ[GATE+1].t), `${W}: the golden door opens the next land ("${C.SEQ[GATE+1].t}")`);
 await p.close();}
ok(!errs.length,'no page errors '+errs.join('|')); await b.close();srv.close(); if(bad){console.log('FAIL');process.exit(1);} console.log('ok   a whole land plays in order');})();
