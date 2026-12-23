// WEEK seat (PROMPT seat 4): the Chromebook test. A school Chromebook is about 4 times slower than this server, so the page runs with
// Chrome's CPU throttling at 4x in a 1366x768 window, real 3D (software WebGL here), no reduced motion: the way a boy meets it.
// Measured: (1) the courtyard opens (page load to the doors); (2) the golden door to the room with the first card (must be under 3 s);
// (3) a lesson: every frame while he plays 12 cards, how many are long (over 50 ms is a stutter a child sees, over 100 ms a jerk).
// The numbers are printed and written to OUT/chromebook.txt. Software 3D on a server has no graphics chip, so a frame here costs more than
// on a real Chromebook: the frame numbers are an upper bound; the door-to-room time is mostly loading and building, so it counts.
//   node kriah-site/tests/play-chromebook.js        RATE=6 OUT=/some/folder node kriah-site/tests/play-chromebook.js
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.env.OUT||require('os').tmpdir(), RATE=+(process.env.RATE||4);
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):u.startsWith('/lib/')?path.join(__dirname,'../../web/vendor/three',path.basename(u)):path.join(root,u==='/'?'index.html':u);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}
 r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':f.endsWith('.webp')?'image/webp':f.endsWith('.png')?'image/png':f.endsWith('.mp3')?'audio/mpeg':'application/octet-stream'});fs.createReadStream(f).pipe(r);});
const lines=[];
(async()=>{await new Promise(r=>srv.listen(0,r));
 const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const errs=[], ctx=await b.newContext({viewport:{width:1366,height:768}}), p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message));
 if(process.env.HWC) await p.addInitScript(n=>Object.defineProperty(navigator,'hardwareConcurrency',{get:()=>n}), +process.env.HWC);   // HWC=4: a 4-core school Chromebook (the lite path)
 const url='http://localhost:'+srv.address().port+'/';
 if(process.env.PROFILE) await p.addInitScript(()=>{ window.__lt=[]; try{ new PerformanceObserver(l=>l.getEntries().forEach(e=>window.__lt.push({s:Math.round(e.startTime), d:Math.round(e.duration)}))).observe({type:'longtask', buffered:true}); }catch(e){} });
 // a new boy, signed up on the fast machine first (sign-up is a grown-up's one-time step); his first lesson is in the Letter Fortress room
 await p.goto(url); await KK.start(p,'parent'); await KK.named(p,'Moshe');
 await KK.passGate(p);
 const gl=await p.evaluate(()=>{ const c=document.createElement('canvas'); return !!(c.getContext('webgl2')||c.getContext('webgl')); });
 const cdp=await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate',{rate:RATE});
 // 1. the courtyard, from a fresh load (the way he comes back tomorrow)
 let t0=Date.now(); await p.goto(url); await p.waitForSelector('[data-boy], .kkname, .kkdoor',{timeout:60000});
 if(await p.$('[data-boy]')) await p.click('[data-boy]',{force:true}); if(await p.$('.kkname:not(.away)')) await p.click('.kkname',{force:true});
 await p.waitForSelector('.kkdoor',{timeout:60000}); const yard=Date.now()-t0;
 if(process.env.PROFILE){ const pr=await p.evaluate(()=>{ const R=performance.getEntriesByType('resource').map(e=>({n:e.name.replace(location.origin,''), kb:Math.round((e.encodedBodySize||e.transferSize||0)/1024), ms:Math.round(e.duration), at:Math.round(e.startTime)}));
   const nav=performance.getEntriesByType('navigation')[0]; return {R, dom:nav&&Math.round(nav.domContentLoadedEventEnd), load:nav&&Math.round(nav.loadEventEnd), lt:(window.__lt||[]).slice(0,25)}; });
  console.log(`info PROFILE dom ${pr.dom} ms, load ${pr.load} ms, ${pr.R.length} files, ${pr.R.reduce((a,b)=>a+b.kb,0)} KB`);
  pr.R.sort((a,b)=>b.kb-a.kb).slice(0,12).forEach(r=>console.log(`info   ${r.kb} KB ${r.ms} ms @${r.at} ${r.n}`));
  console.log('info   long tasks (start+duration ms): '+pr.lt.map(x=>x.s+'+'+x.d).join(' ')); }
 await p.waitForTimeout(3000);   // the camera flies in
 const walk=await p.evaluate(()=>new Promise(res=>{ const t=[]; let last=performance.now(); const f=now=>{ t.push(now-last); last=now; if(t.reduce((a,b)=>a+b,0)<3000) requestAnimationFrame(f); else res(t.slice(3)); }; requestAnimationFrame(f); }));
 // 2. the golden door to the room
 await p.evaluate(()=>{ window.__dt=[]; let last=performance.now(); const f=now=>{ window.__dt.push(now-last); last=now; if(!document.querySelector('.qgo.in')) requestAnimationFrame(f); }; requestAnimationFrame(f); });   // every frame of the walk through the door (HOS-1222-7)
 t0=Date.now(); await p.click('.kkdoor[data-door=read]',{force:true}); await p.waitForSelector('.kkfront.inroom .qstage',{timeout:60000}); const seen=Date.now()-t0; await p.waitForSelector('.qgo.in',{timeout:60000}); const door=Date.now()-t0;
 const doorF=(await p.evaluate(()=>window.__dt)).slice(1);
 const inroom=await p.evaluate(()=>!!document.querySelector('.kkfront.inroom'));
 // 3. a lesson: frames recorded while the grown-up taps through 12 cards
 await p.evaluate(()=>{ window.__ft=[]; let last=performance.now(); const f=now=>{ window.__ft.push(now-last); last=now; if(!window.__ftStop) requestAnimationFrame(f); }; requestAnimationFrame(f); });
 let cards=0; for(let n=0; n<300 && cards<12; n++){
  const st=await p.evaluate(()=>({orb:!!document.querySelector('.qorb:not(.on)'), ok:!!document.querySelector('.qadult:not([hidden]) .qok'), tw:!!document.querySelector('[data-tw]'), go:document.querySelector('.qgo.in:not([disabled])')?document.querySelector('.qgo').textContent:''}));
  if(st.orb){ for(let k=0;k<3;k++){ await p.click('.qorb:not(.on)',{force:true}); await p.waitForTimeout(150);} cards++; await p.waitForTimeout(900); continue; }
  if(st.tw){ await p.click('[data-tw=""]',{force:true}); await p.waitForTimeout(900); continue; }
  if(st.ok){ await p.click('.qok',{force:true}); cards++; await p.waitForTimeout(1200); continue; }
  if(st.go){ if(KK.END.test(st.go)) break; await p.click('.qgo',{force:true}); cards++; await p.waitForTimeout(1200); continue; }
  await p.waitForTimeout(300); }
 const ft=(await p.evaluate(()=>{ window.__ftStop=1; return window.__ft; })).slice(3);
 const stat=(t,name)=>{ const s=[...t].sort((a,b)=>a-b), q=k=>s[Math.min(s.length-1, Math.floor(s.length*k))]||0, long=t.filter(x=>x>50).length, jerk=t.filter(x=>x>100).length;
  const l=`${name}: ${t.length} frames, median ${q(.5).toFixed(0)} ms (${(1000/q(.5)).toFixed(0)} a second), 95% under ${q(.95).toFixed(0)} ms, worst ${s[s.length-1].toFixed(0)} ms; over 50 ms: ${long} (${(100*long/t.length).toFixed(0)}%), over 100 ms: ${jerk}`; lines.push(l); console.log('info '+l); return {long, jerk, n:t.length}; };
 lines.push(`CPU ${RATE}x slower, 1366x768, WebGL: ${gl?'yes (software)':'no (the 2D scene)'}`);
 lines.push(`the courtyard from a fresh load: ${(yard/1000).toFixed(1)} s`); lines.push(`his tap on the golden door to the room around him: ${(seen/1000).toFixed(1)} s`); lines.push(`the golden door to the room's first card: ${(door/1000).toFixed(1)} s (${inroom?'indoors, the 3D room':'the 2D scene'})`);
 console.log('info '+lines.slice(-4).join('\ninfo '));
 stat(doorF,'the walk through the golden door');
 const W=stat(walk,'the courtyard, 3 s of the walk'), L=stat(ft,`the lesson, ${cards} cards`);
 if(process.env.STRICT) ok(door<3000, `the room opens in under 3 seconds on a ${RATE}x slower CPU (${(door/1000).toFixed(1)} s)`);
 else console.log(`${door<3000?'ok  ':'LOOK'} the room opens in ${(door/1000).toFixed(1)} s on a ${RATE}x slower CPU (the bar: 3 s; STRICT=1 fails on it; a test machine's speed varies)`);
 ok(cards>=10, `the lesson plays on the slow machine (${cards} cards)`);
 if(process.env.STRICT) ok(L.jerk===0, 'no frame over 100 ms in the lesson');
 await p.screenshot({path:path.join(out,'chromebook-lesson.png')});
 fs.writeFileSync(path.join(out,'chromebook.txt'), lines.join('\n')+'\n');
 ok(!errs.length, 'no page errors '+errs.slice(0,3).join(' | '));
 await b.close(); srv.close(); if(bad){ console.log('FAIL '+bad); process.exit(1);} console.log('ok   the Chromebook test'); })();
