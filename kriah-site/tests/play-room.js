// ROOMS-STAGE (WORLD-PLAN 1.3, 1.4, 5): a lesson happens INDOORS, in the land's room (public/room.js), in real 3D (no reduced motion).
// A made-up boy, placed at "Meet Veis", some of the Letter Fortress skills already SOLID.
// Checks at 1366x768 and 390x844: the room opens (not the walk); one light per skill of the land, lit exactly for the skills ever SOLID;
// every card rests on the reading stand (its bottom on the stand's top); the grown-up's strip lies on the very bottom edge and never over
// the card; one gold button at most; the way out and the chest are floating icons; a tap on a light names it; at the end the skill that turned SOLID during the lesson
// lights one more light, the end card says so, and the light is remembered (S.rooms.lit); 0 page errors. Prints the frame times in the room (median and worst) for the look, never fails on them.
// A boy who finished the whole course sees the last room in GLORY; on a phone every painted room with a secret place glides to it.
//   node kriah-site/tests/play-room.js        (OUT=/folder saves a picture of each size)
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.env.OUT||'';
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):u.startsWith('/lib/')?path.join(__dirname,'../../web/vendor/three',path.basename(u)):path.join(root,u==='/'?'index.html':u);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}
 r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':f.endsWith('.webp')?'image/webp':f.endsWith('.mp3')?'audio/mpeg':'application/octet-stream'});fs.createReadStream(f).pipe(r);});
(async()=>{await new Promise(r=>srv.listen(0,r));
 const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const errs=[];
 for(const W of (process.env.SIZES||"1366,390").split(",").map(Number)){ const vp=W>1000?{width:1366,height:768}:{width:390,height:844};
  const p=await b.newPage({viewport:vp}); p.on('pageerror',e=>errs.push(W+': '+e.message));
  await p.addInitScript(()=>{ sessionStorage.setItem('kk:arrived','1'); });
  await p.goto('http://localhost:'+srv.address().port+'/?debug'); await KK.start(p,'parent'); await KK.named(p,'Moshe'); await KK.passGate(p);
  const want=await p.evaluate(()=>{ const S=window.__kriah.K.S, Y=KriahSystem; S.course={at:0, v:2}; S.sys={}; Y.placeApply(S, 1, 1);
   const d=new Date(), day=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5), ids=[...new Set(Y.landSkills(0))];
   ids.forEach((id,n)=>{ if(n%3!==2 && id!=='L:ב') S.sys.r[id]=[[day-9,1,0,'l'],[day-8,1,0,'l'],[day-7,1,0,'l']]; });   // ever SOLID: lit
   return {of:ids.length, lit:ids.filter((id,n)=>n%3!==2 && id!=='L:ב').length}; });
  await p.waitForTimeout(2500); await p.click(W>1000?'.kkdoor[data-door=read]':'.kkdock [data-door=read]',{force:true});
  await p.waitForSelector('.qgo.in',{timeout:30000});
  // during the lesson one more skill of the land turns SOLID (a made-up history; the record keeps only the newest tries, so a skill read
  // many times today is not SOLID until another day: this checks the room, not the system)
  await p.evaluate(()=>{ const S=window.__kriah.K.S, ids=[...new Set(KriahSystem.landSkills(0))], id=ids.filter((x,n)=>n%3===2).pop();   /* the land's last such skill: not read in this lesson */ S.sys.r[id]=[[1,1,0,'l'],[2,1,0,'l'],[3,1,0,'l']]; });
  const room=await p.evaluate(()=>({inroom:!!document.querySelector('.kkfront.inroom'), r:window.__kkr?{key:window.__kkr.key, n:window.__kkr.L.length, lit:window.__kkr.L.filter(l=>l.on).length}:null,
   door:!!document.querySelector('.qx.kkbk') && /Stop/.test((document.querySelector('.kkbarkey:not([hidden])')||{}).textContent||''),   /* FLOW 12-22: the way out is the grown-up's one key (bar.js), bottom-left */ chest:!!document.querySelector('.qchest.kkicon svg')}));
  const gl=await p.evaluate(()=>{ const c=document.createElement('canvas'); return !!(c.getContext('webgl2')||c.getContext('webgl')); });
  ok(room.inroom && room.r && room.r.key==='fortress', W+': the lesson opens indoors, in the Letter Fortress room'+(gl?'':' (this test browser has no WebGL: the site rightly falls back to the 2D scene; run it where WebGL works)'));
  ok(room.r && room.r.n===want.of && room.r.lit===want.lit, `${W}: one light per skill of the land (${room.r&&room.r.n} of ${want.of}), lit for the ever-SOLID ones (${room.r&&room.r.lit} of ${want.lit})`);
  ok(room.door && room.chest, W+': the way out is the grown-up key (Stop), the chest a floating icon');
  { const k=await p.evaluate(()=>[...document.querySelectorAll('.qlamp')].findIndex(b=>!b.hidden));   // he taps a light: the guide says what it is
    if(k>=0){ await p.click(`.qlamp >> nth=${k}`,{force:true}); await p.waitForTimeout(500); }
    const t=k<0?'':await p.evaluate(()=>(document.querySelector('.kkguide .kkscroll p')||{}).textContent||''), lit=k<0?null:await p.evaluate(k=>window.__kkr.L[k].on,k);
    ok(k>=0 && (lit ? /yours for good/.test(t) : /light it|coming soon/.test(t)), `${W}: a tap on a light names it (${t})`); }
  // frame times in the room, 3 seconds
  const ft=await p.evaluate(()=>new Promise(res=>{ const t=[]; let last=performance.now(); const f=now=>{ t.push(now-last); last=now; if(t.length<400 && t.reduce((a,b)=>a+b,0)<3000) requestAnimationFrame(f); else res(t.slice(5)); }; requestAnimationFrame(f); }));
  ft.sort((a,b)=>a-b); console.log(`info ${W}: frames in the room: median ${ft[ft.length>>1].toFixed(1)} ms, worst ${ft[ft.length-1].toFixed(1)} ms (software 3D here; a Chromebook's own measure is in HANDOFF)`);
  await p.waitForTimeout(1200);
  const probs=new Set(); let shot=false, end=null;
  let settled=0;
  for(let n=0;n<300;n++){
   const st=await p.evaluate(()=>{ const vis=e=>{ const r=e.getBoundingClientRect(), cs=getComputedStyle(e); return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&cs.display!=='none'&&+cs.opacity>.05; };
    const q=document.querySelector('.qcard.in:not(.out):not(.won):not(.slip)'), F=document.querySelector('.kkfront'), top=parseFloat(getComputedStyle(F).getPropertyValue('--standTop'));
    const ad=document.querySelector('.qadult:not([hidden])'), lip=[...document.querySelectorAll('.qlip, .kkroomlip')].find(e=>getComputedStyle(e).display!=='none');
    const cr=q?q.getBoundingClientRect():null, hid=cr?[...document.querySelectorAll('.kkroompic .kkrl')].map(l=>l.getBoundingClientRect()).filter(b=>b.width&&b.right-b.width*.2>cr.left&&b.left+b.width*.2<cr.right&&b.bottom-b.height*.1>cr.top+2&&b.top<cr.bottom).length:0;
    return {hid, low:F.classList.contains('lowcard'), cls:q?q.className:'', still:!!q&&!q.getAnimations().length, bottom:q?q.getBoundingClientRect().bottom:0, cardTop:q?q.getBoundingClientRect().top:0, top, lip:lip&&vis(lip),
     ad:ad?{b:ad.getBoundingClientRect().bottom, t:ad.getBoundingClientRect().top, moving:ad.getAnimations().length>0}:null, H:F.getBoundingClientRect().bottom, sy:scrollY+(document.scrollingElement||{}).scrollTop, golds:[...document.querySelectorAll('.qgo.in:not(.gone)')].filter(vis).length,
     orb:!!document.querySelector('.qorb:not(.on)'), okb:!!document.querySelector('.qadult:not([hidden]) .qok'), go:!!document.querySelector('.qgo.in:not([disabled])'),
     endText:(document.querySelector('.qcard.end')||{}).textContent||'', lit:window.__kkr?window.__kkr.L.filter(l=>l.on).length:-1}; });
   if(st.cls && !/\b(end|stretch)\b/.test(st.cls) && !st.cls.includes('won')){
    if(st.still) settled++;   // a card still rising from behind the lip (0.8 s) is measured again once it rests
    // FEEDBACK HOS-1218-13: a card rests on the stand, or (when it would hide one of his lights) comes down in front of it with the lip stepped back
    if(st.still && (st.low ? st.bottom<st.top : Math.abs(st.bottom-st.top)>14)) probs.add(`a card not on the stand (${st.cls.split(' ')[1]||'read'}: bottom ${Math.round(st.bottom)}, stand ${Math.round(st.top)})`);
    if(st.still && st.hid) probs.add(`a card covers ${st.hid} of his lights (${st.cls.split(' ')[1]||'read'})`);
    if(st.cardTop<0){ probs.add('a card above the screen'); }
    if(!st.lip && !st.low) probs.add('no stand lip');
    if(st.ad && !st.ad.moving && (Math.abs(st.ad.b-st.H)>1)) probs.add(`the grown-up strip is not on the bottom edge (${Math.round(st.ad.b)} of ${Math.round(st.H)}, scrolled ${st.sy})`);
    if(st.ad && st.ad.t < st.bottom-2) probs.add('the grown-up strip covers the card');
    if(!shot && out && /\bcheck\b/.test(st.cls)){ shot=true; await p.screenshot({path:`${out}/room-${W}.png`}); } }
   if(st.golds>1) probs.add('two gold buttons');
   if(/\bend\b/.test(st.cls)){ if(out){ await p.waitForTimeout(900); await p.screenshot({path:`${out}/room-${W}-end.png`}); } await p.waitForTimeout(out ? 2600 : 3500); end=await p.evaluate(()=>({t:document.querySelector('.qcard.end').textContent, lit:window.__kkr.L.filter(l=>l.on).length, kept:(window.__kriah.K.S.rooms||{}).lit||[]})); if(process.env.VERBOSE) console.log(end); break; }
   if(st.orb){ for(let k=0;k<3;k++){ await p.click('.qorb:not(.on)',{force:true}); await p.waitForTimeout(60);} await p.waitForTimeout(700); continue; }
   if(st.okb){ await p.click('.qadult .qok',{force:true}); await p.waitForTimeout(1500); continue; }
   if(st.go){ await p.click('.qgo',{force:true}); await p.waitForTimeout(1500); continue; }
   await p.waitForTimeout(400); }
  if(settled<5) probs.add('only '+settled+' cards measured at rest'); console.log('info '+W+': '+settled+' measures of a card at rest');
  ok(!probs.size, W+': every card on the stand (or in front of it, never over a light), the strip on the bottom edge and never over the card, one gold button'+(probs.size?' ('+[...probs].join('; ')+')':''));
  ok(end && end.lit===want.lit+1 && /new light in your room/.test(end.t) && end.kept.length===want.lit+1, `${W}: a skill turned SOLID: one more light (${end&&end.lit}), "A new light in your room!" on the end card, remembered (${end&&end.kept.length})`);
  await p.close(); }
 { // a boy who finished the whole course (the last land's check done) sees the last room in GLORY: every light on (REVIEW by ROOMS-WORLD, 14:33)
  const p=await b.newPage({viewport:{width:1366,height:768}}); p.on('pageerror',e=>errs.push('glory: '+e.message));
  await p.addInitScript(()=>{ sessionStorage.setItem('kk:arrived','1'); });
  await p.goto('http://localhost:'+srv.address().port+'/?debug'); await KK.start(p,'parent'); await KK.named(p,'Moshe'); await KK.passGate(p);
  const last=await p.evaluate(()=>{ const S=window.__kriah.K.S, Co=window.KriahCourse, d=new Date(), day=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
   Co.at(S); Co.SEQ.forEach(s=>{ S.course.done[s.id]=day-1; }); S.course.at=Co.SEQ.length-1; return Co.SEQ[Co.SEQ.length-1].id; });
  await p.waitForTimeout(2500); await p.click('.kkdoor[data-door=read]',{force:true});
  await p.waitForFunction(()=>window.__kkr && window.__kkr.L.length>0,null,{timeout:30000}).catch(()=>{});
  const g=await p.evaluate(()=>window.__kkr?{key:window.__kkr.key, n:window.__kkr.L.length, on:window.__kkr.L.filter(l=>l.on).length}:null);
  ok(g && g.key==='chumash' && g.n>0 && g.on===g.n, `every lesson done (${last}): the last room (${g&&g.key}) in GLORY, every light on (${g&&g.on} of ${g&&g.n})`);
  await p.close(); }
 { // a phone sees only the picture's middle: when the secret place is shown, the room glides to it (room.js look, rooms.json `secret`), then back
  const p=await b.newPage({viewport:{width:390,height:844}}); p.on('pageerror',e=>errs.push('secret: '+e.message));
  await p.goto('http://localhost:'+srv.address().port+'/'); await p.waitForTimeout(500);
  const r=await p.evaluate(async()=>{ const J=await (await fetch('rooms.json')).json(); const M=await import('./room.js'); const keys=Object.keys(J).filter(k=>J[k].secret!=null); const out=[];
   for(const k of keys){ const f=document.createElement('div'); f.className='kkfront inroom'; f.style.cssText='position:fixed;inset:0'; document.body.appendChild(f);
    const R=M.paintedRoom({land:k, lights:Array(12).fill(true), art:'art/', secret:true}); if(!(await R.ready)){ out.push({k, none:true}); f.remove(); continue; } f.appendChild(R.layer);
    const moved=R.look(2200), x=J[k].secret, pane=R.layer.querySelector('.kkrp'); await new Promise(z=>setTimeout(z,1600)); const m=new DOMMatrix(getComputedStyle(pane).transform).m41, pr=pane.getBoundingClientRect();
    const cx=pr.left+x/100*pr.width; await new Promise(z=>setTimeout(z,2400)); out.push({k, moved, cx:Math.round(cx), back:new DOMMatrix(getComputedStyle(pane).transform).m41===0, tx:Math.round(m)}); R.stop(); f.remove(); }
   return out; });
  for(const x of r) ok(!x.none && x.moved && x.cx>60 && x.cx<330 && x.back, `390: the ${x.k} secret place glides into view (its middle at ${x.cx} of 390), then back`);
  await p.close(); }
 ok(!errs.length, 'no page errors '+errs.slice(0,3).join(' | '));
 await b.close(); srv.close(); console.log(bad?`${bad} FAILED`:'the room plays'); process.exit(bad?1:0); })();
