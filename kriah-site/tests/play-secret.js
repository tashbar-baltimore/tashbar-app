// PROOF (HANDOFF "Open: a whole lesson in a finished land's room with its secret place is still untested"):
// a made-up boy who passed every lesson of the Letter Fortress, now in land 1, slips on one Fortress letter: today is its repair, in the
// Fortress room. Checks at 1366x768 and 390x844: the room opens with every light on and its secret place (kk-room-fortress-secret-*);
// the General points it out once (remembered in S.heart.secrets); on a phone the room glides to it; the whole repair lesson plays to
// its end card; back in the courtyard the repair is done; the next time the place is open and quiet; 0 page errors.
//   node kriah-site/tests/play-secret.js        (OUT=/folder saves pictures)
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
  // a made-up boy: every lesson of the Letter Fortress (land 0) passed, now in land 1; one Fortress letter slipped, so today is its repair, in the Fortress
  const set=await p.evaluate(()=>{ const S=window.__kriah.K.S, Co=window.KriahCourse, Y=window.KriahSystem, d=new Date(), day=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
   Co.at(S); const first1=Co.SEQ.findIndex(s=>s.u===1); Co.SEQ.slice(0,first1).forEach(s=>{ S.course.done[s.id]=day-2; }); S.course.at=first1;
   S.sys=S.sys||{}; S.sys.r=S.sys.r||{}; const id=[...new Set(Y.landSkills(0))].find(x=>Co.teachOf(x)>=0 && Y.poolFor(x, Co.teachOf(x)+1).length);
   S.sys.repair={id, lesson:Co.teachOf(id), back:first1, day, fails:0}; delete (S.heart||{}).secrets; window.__kriah.save && window.__kriah.save(true);
   return {id, at:first1}; });
  await p.waitForTimeout(2500); await p.click(W>1000?'.kkdoor[data-door=read]':'.kkdock [data-door=read]',{force:true});
  await p.waitForSelector('.qgo.in',{timeout:30000});
  const t0=Date.now(); let peek=false, line='';
  while(Date.now()-t0<7000){ const s=await p.evaluate(()=>({pk:document.querySelector('.kkfront').classList.contains('secretpeek'), t:[...document.querySelectorAll('.kkguide .kkscroll p, .kkguide p')].map(e=>e.textContent).join(' ')}));
   peek=peek||s.pk; if(/secret door/i.test(s.t)) line=s.t; await p.waitForTimeout(250); }
  const room=await p.evaluate(()=>{ const sp=document.querySelector('.kkrp.glory.secret'), im=sp&&sp.querySelector('img');
   return {key:window.__kkr&&window.__kkr.key, n:window.__kkr?window.__kkr.L.length:0, on:window.__kkr?window.__kkr.L.filter(l=>l.on).length:0, pane:!!sp, src:im?im.getAttribute('src'):'', seen:((window.__kriah.K.S.heart||{}).secrets||[]).slice(), title:(document.querySelector('.qbanner b')||{}).textContent}; });
  ok(room.key==='fortress' && /^Fix it/.test(room.title||''), `${W}: the repair of ${set.id} opens in the Letter Fortress room (${room.key}, "${room.title}")`);
  { const ad=await p.evaluate(()=>(document.querySelector('.qadult .qwhat')||{}).textContent||''); ok(/strong again\. Point to it\./.test(ad), `${W}: the grown-up's line says it is a repair, not a new one (${ad})`); }
  ok(room.n>0 && room.on===room.n, `${W}: a finished land: every light on (${room.on} of ${room.n})`);
  ok(room.pane && /kk-room-fortress-secret-/.test(room.src), `${W}: the room shows its secret place (${room.src})`);
  ok(/secret door/i.test(line) && room.seen.includes(0), `${W}: the General points it out the first time ("${line.trim()}"), and it is remembered`);
  if(W<1000) ok(peek, '390: the room glides to the secret place while he says it');
  if(out) await p.screenshot({path:`${out}/secret-${W}.png`});
  // the whole repair lesson, every answer right, to the end card
  let end=null;
  for(let n=0;n<300;n++){ const st=await p.evaluate(()=>({cls:(document.querySelector('.qcard.in:not(.out)')||{}).className||'', orb:!!document.querySelector('.qorb:not(.on)'), okb:!!document.querySelector('.qadult:not([hidden]) .qok'), go:!!document.querySelector('.qgo.in:not([disabled])'), golds:[...document.querySelectorAll('.qgo.in:not(.gone)')].length}));
   if(st.golds>1) errs.push(W+': two gold buttons');
   if(/\bend\b/.test(st.cls)){ await p.waitForTimeout(1200); if(out) await p.screenshot({path:`${out}/secret-${W}-end.png`}); end=await p.evaluate(()=>({t:document.querySelector('.qcard.end').textContent})); break; }
   if(st.orb){ for(let k=0;k<3;k++){ await p.click('.qorb:not(.on)',{force:true}); await p.waitForTimeout(60);} await p.waitForTimeout(700); continue; }
   if(st.okb){ await p.click('.qadult .qok',{force:true}); await p.waitForTimeout(1200); continue; }
   if(st.go){ await p.click('.qgo',{force:true}); await p.waitForTimeout(1200); continue; }
   await p.waitForTimeout(400); }
  ok(!!end, `${W}: the whole repair lesson plays to its end card in the secret room (${end?end.t.replace(/\s+/g,' ').slice(0,80):'no end'})`);
  if(end){ await p.click('.qgo',{force:true}); await p.waitForTimeout(2500);
   const after=await p.evaluate(()=>({rep:(window.__kriah.K.S.sys||{}).repair||null, court:!!document.querySelector('.kkdoor, .kkdock')}));
   ok(!after.rep && after.court, `${W}: back in the courtyard, the repair done (${JSON.stringify(after.rep)})`);
   // a second visit: the secret place is still there, but the General no longer announces it
   const again=await p.evaluate(()=>window.KriahHeart.secret(window.__kriah.K.S, 0));
   ok(again && again.open && !again.first && !again.line, `${W}: the next time the secret place is open and quiet (${JSON.stringify(again)})`); }
  await p.close(); }
 ok(!errs.length, 'no page errors '+errs.slice(0,3).join(' | '));
 await b.close(); srv.close(); console.log(bad?`${bad} FAILED`:'the secret room plays'); process.exit(bad?1:0); })();
