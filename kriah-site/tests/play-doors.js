// The courtyard doors (WORLD-PLAN 1.2 and 1.5, kriah-site/FEEL.md E1-E3): a made-up boy at Chromebook and phone size.
// Checks: the golden door swings open on its hinges before he reaches it, warm light carries him in, the lesson opens;
// back in the courtyard he walks out of the same door, it shuts behind him, and he ends where the doors are his buttons;
// the grown-ups door works after; a new rank brings people round him; 0 page errors.
// Run: node kriah-site/tests/play-doors.js
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.mp3':'audio/mpeg'};
const srv=http.createServer((q,r)=>{ const u=q.url.split('?')[0];
  const f=u.startsWith('/sfx/')?path.join(art,'sounds',path.basename(u)):u.startsWith('/art/')?path.join(art,'pics',path.basename(u)):u.startsWith('/lib/')?path.join(__dirname,'../../web/vendor/three',path.basename(u)):path.join(root,u==='/'?'index.html':u);
  if(!fs.existsSync(f)){ r.writeHead(404); return r.end(); } r.writeHead(200,{'content-type':types[path.extname(f)]||'text/plain'}); fs.createReadStream(f).pipe(r); });
(async()=>{ await new Promise(r=>srv.listen(0,r)); const url='http://localhost:'+srv.address().port+'/?debug';
  const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}), errs=[];
  for(const vp of [{width:1366,height:768},{width:390,height:844}]){ const p=await b.newPage({viewport:vp}); const W=vp.width;
    p.on('pageerror',e=>errs.push(W+': '+e.message)); await p.route(/fonts\.(googleapis|gstatic)/, r=>r.abort());
    await p.addInitScript(()=>sessionStorage.setItem('kk:arrived','1'));
    await p.goto(url); await KK.start(p,'parent'); await KK.named(p,'Moshe'); await KK.passGate(p);
    ok(await p.evaluate(()=>!!(window.__kkw&&__kkw.doors&&Object.keys(__kkw.doors).length===5)), W+': the courtyard is 3D and its five doors hang on hinges');
    ok(await p.evaluate(()=>Object.values(__kkw.doors).every(d=>d.a===0)), W+': every door is shut when he arrives');
    await p.waitForTimeout(2500);
    // the golden door: it opens while he walks up, and is wide open before the warm light covers the screen
    await p.click(W>1000?'.kkdoor[data-door=read]':'.kkdock [data-door=read]',{force:true});
    let openAt=null, veilAt=null; const t0=Date.now();
    for(let i=0;i<200 && veilAt===null;i++){ const s=await p.evaluate(()=>({a:window.__kkw?__kkw.doors.read.a:-1, v:!!document.querySelector('.kkveil.warm')}));
      if(openAt===null && s.a>.9) openAt=Date.now()-t0; if(s.v) veilAt=Date.now()-t0; await p.waitForTimeout(50); }
    ok(openAt!==null && veilAt!==null && openAt<=veilAt, W+': the golden door swings wide open before he goes through ('+openAt+' ms), then warm light ('+veilAt+' ms)');
    await p.waitForSelector('.qtop',{timeout:20000}); ok(true, W+': the lesson opens behind the door');
    await p.waitForTimeout(1500);
    ok(await p.evaluate(()=>{ const b=document.querySelector('#kkgrown'), r=b.getBoundingClientRect(), e=document.elementFromPoint(r.left+r.width/2, r.top+r.height/2); return !!e && b.contains(e) && r.right>innerWidth-80 && r.bottom>innerHeight-80; }), W+': the way out of the room is the grown-ups\' corner, bottom right, and nothing lies over it (SHIP 12-22)');
    // back out: he starts in the open doorway, the door shuts behind him, he ends facing the palace in the middle of the courtyard
    await p.click('#kkgrown',{force:true}); await p.click('.kkgsheet [data-gk="1"]',{force:true});
    await p.waitForFunction(()=>window.__kkw&&__kkw.doors&&document.querySelector('.kkdoor'),null,{timeout:25000});
    const first=await p.evaluate(()=>__kkw.doors.read.a);
    ok(first>.5, W+': back in the courtyard he comes out of the golden door, open behind him');
    await p.waitForFunction(()=>__kkw.doors.read.a===0,null,{timeout:8000}).catch(()=>{});
    ok(await p.evaluate(()=>__kkw.doors.read.a===0), W+': the door shuts behind him');
    await p.waitForTimeout(1600);
    const c=await p.evaluate(()=>{ const q=__kkw.cam.position; return [q.x,q.z]; });
    ok(Math.abs(c[0])<.6 && Math.abs(c[1]-(W<vp.height?-4.5:-1.5))<.8, W+': he ends where the doors are his buttons (nearer the palace on an upright phone, CLEAR-2) ('+c.map(n=>n.toFixed(1))+')');
    // the grown-ups door still works after the walk out
    await p.click('#kkgrown',{force:true}); await p.waitForSelector('#app .panel'); ok(true, W+': the grown-ups door works');
    await p.close(); }
  // a new rank: people come and stand round him facing him
  { const p=await b.newPage({viewport:{width:1366,height:768}}); p.on('pageerror',e=>errs.push('rank: '+e.message)); await p.route(/fonts\.(googleapis|gstatic)/, r=>r.abort());
    await p.addInitScript(()=>sessionStorage.setItem('kk:arrived','1'));
    await p.goto(url); await KK.start(p,'parent'); await KK.named(p,'Moshe'); await KK.passGate(p);
    // out of the door with a lesson done (WORLD-PLAN 1.5): the people ahead of him stop and turn to him for a moment
    await p.evaluate(()=>{ KriahGate.close(); KriahGate.courtyard({rank:'', read:'Meet Alef', won:true, line:'Well read!', onGo:()=>{}}); });
    await p.waitForTimeout(1800);
    await p.waitForFunction(()=>{ const c=__kkw.cam.position; return __kkw.people.some(P=>P.hold>0) || !__kkw.people.some(P=>!P.gone&&!P.stand&&Math.hypot(P.m.position.x-c.x,P.m.position.z-c.z)<12&&P.m.position.z<c.z-2); },null,{timeout:10000,polling:50}).catch(()=>{});   // a slow machine builds the courtyard later (welcome() comes 500 ms after it)
    const [held, ahead]=await p.evaluate(()=>{ const c=__kkw.cam.position; return [__kkw.people.filter(P=>P.hold>0).length, __kkw.people.filter(P=>!P.gone&&!P.stand&&Math.hypot(P.m.position.x-c.x,P.m.position.z-c.z)<12&&P.m.position.z<c.z-2).length]; });
    ok(held>=1 || ahead===0, 'a lesson done: people near him stop and turn to him ('+held+' stopped, '+ahead+' walking ahead)');
    await p.waitForFunction(()=>__kkw.people.every(P=>!(P.hold>0)),null,{timeout:25000}).catch(()=>{});   // the hold runs on game time (dt capped at .05): a slow machine's frames make it longer in real seconds
    ok(await p.evaluate(()=>__kkw.people.every(P=>!(P.hold>0))), 'then they go on their way');
    const n0=await p.evaluate(()=>__kkw.people.length);
    await p.evaluate(()=>{ KriahGate.close(); KriahGate.courtyard({rank:'', read:'Meet Alef', rose:true, line:'Moshe is now a Gatekeeper!', onGo:()=>{}}); });
    await p.waitForTimeout(7000);
    await p.waitForFunction(()=>{ const c=__kkw.cam.position; return __kkw.people.filter(P=>!P.gone&&P.m.visible&&Math.hypot(P.m.position.x-c.x,P.m.position.z-c.z)<9).length>=5; },null,{timeout:12000}).catch(()=>{});   // game time, as above
    const near=await p.evaluate(()=>{ const c=__kkw.cam.position; return __kkw.people.filter(P=>!P.gone&&P.m.visible&&Math.hypot(P.m.position.x-c.x,P.m.position.z-c.z)<9).length; });
    ok(near>=5, 'a new rank: people stand round him ('+near+' near him)');
    await p.close(); }
  // the picture courtyard (reduced motion or no 3D, ?flat): the General is a medallion beside his words, clear of every door name; a lesson done cheers (FEEL E19, E17)
  for(const vp of [{width:1366,height:768},{width:390,height:844}]){ const p=await b.newPage({viewport:vp}), W=vp.width; p.on('pageerror',e=>errs.push('flat '+W+': '+e.message)); await p.route(/fonts\.(googleapis|gstatic)/, r=>r.abort());
    await p.addInitScript(()=>sessionStorage.setItem('kk:arrived','1'));
    await p.goto(url+'&flat'); await KK.start(p,'parent'); await KK.named(p,'Moshe'); await KK.passGate(p); await p.waitForTimeout(1200);
    const g=await p.evaluate(()=>{ const r=document.querySelector('.kkguide .kkgen-wrap').getBoundingClientRect(), hit=[...document.querySelectorAll('.kkdoor,.kkplaque,.kkglass')].filter(b=>{ const q=b.getBoundingClientRect(); return q.width&&q.left<r.right&&q.right>r.left&&q.top<r.bottom&&q.bottom>r.top; }).length; return {h:r.height, hit}; });
    ok(g.h<=90 && g.hit===0, 'flat '+W+': the General is a medallion clear of every door name ('+Math.round(g.h)+' px, '+g.hit+' overlaps)');
    await p.evaluate(()=>{ KriahGate.close(); KriahGate.courtyard({rank:'', read:'Meet Alef', won:true, line:'Well read!', onGo:()=>{}}); }); await p.waitForTimeout(1500);
    ok(/Well read/.test(await p.textContent('.kkguide')), 'flat '+W+': a lesson done: the courtyard greets him'); await p.close(); }
  ok(errs.length===0, 'no page errors '+errs.join(' | '));
  await b.close(); srv.close(); process.exit(bad?1:0); })();
