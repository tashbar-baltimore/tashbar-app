// THE ONE SYSTEM on the screen (PROOF seat, PROMPT B10), at Chromebook (1366x768) and phone (390 wide) size. Made-up boys only.
// A boy placed at Kaf whose Beis slipped 3 times in a row: the golden door names the repair lesson; he plays it (only taught
// letters on every card, one gold button at a time); then he is straight back at Kaf, where a "point to" card asks the grown-up
// "Which one is Kaf?" and the answer counts only for Kaf.   node kriah-site/tests/play-system.js [pictures folder]
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
const C=require('../public/course.js'),T=require('../tools/item-check.js');
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.argv[2]||process.env.OUT||require('os').tmpdir();
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):path.join(root,u==='/'?'index.html':u);
 fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':f.endsWith('.png')?'image/png':f.endsWith('.jpg')?'image/jpeg':f.endsWith('.mp3')?'audio/mpeg':'application/octet-stream'});r.end(d);});});
const KAF = C.SEQ.findIndex(s=>/^n:/.test(s.id) && (s.n||[]).includes('כּ'));   // the lesson that meets Kaf (after the 12-20 reorder: 'Meet Yud, Kaf and Chaf at the end')
if(KAF<0) throw new Error('no lesson meets Kaf');
const taughtBy = i => { const K=C.knownAfter(i); return w => w.split(/\s+/).filter(Boolean).every(x=>{ const cs=T.clusters(x); if(cs.length===1 && !/[\u05B0-\u05BB]/.test(cs[0].m)) return true; return C.can(x,K) && !(T.DOUBLE(x)&&!K.has('dagesh')); }); };
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}),errs=[];
for(const vp of [{width:1366,height:768},{width:390,height:844}]){const p=await b.newPage({viewport:vp, reducedMotion:'reduce'});p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>sessionStorage.setItem('kk:arrived','1'));
 await p.goto('http://localhost:'+srv.address().port+'/');await KK.start(p,'parent');await KK.named(p,'Moshe');
 await p.evaluate(at=>{ const S=window.__kriah.K.S; S.course={at:0, v:2}; KriahSystem.placeApply(S, at, 1); const d=Math.floor(Date.now()/864e5);
   [d-2,d-1,d].forEach(x=>KriahSystem.recordItem(S, 'בּ', false, {day:x, kind:'letter'})); }, KAF);   // Beis slipped 3 times in a row (the letter: at Kaf no nekudah is taught yet, so a slipped בָּ blames something else)
 ok(await p.evaluate(()=>!!KriahSystem.repairDue(window.__kriah.K.S)), vp.width+': 3 slips in a row make a repair lesson due');
 await KK.passGate(p);
 const door = vp.width>1000 ? '.kkdoor[data-door=read]' : '.kkdock [data-door=read]';
 ok(/Beis|Fix/i.test(await p.evaluate(()=>document.querySelector('.kkguide')?.textContent + ' ' + document.querySelector('.kkdoor[data-door=read]')?.textContent)), vp.width+': the courtyard says the repair comes today');
 async function play(tag){ const seen=[], asks=[]; let golds=0, shot=false;
  await p.click(door,{force:true}); await p.waitForSelector('.qgo.in',{timeout:20000}); const banner=await p.textContent('.qbanner');
  for(let k=0;k<300;k++){
   const st=await p.evaluate(()=>{const q=document.querySelector('.qcard.in:not(.out):not(.won)'),big=q&&q.querySelector('.qbig'),ad=document.querySelector('.qadult:not([hidden]) .qwhat');
     return {cls:q?q.className:'', heb:big?big.textContent.trim():'', ad:ad?ad.textContent:'', orb:!!document.querySelector('.qorb:not(.on)'),ok:!!document.querySelector('.qadult:not([hidden]) .qok'),
       go:document.querySelector('.qgo.in:not([disabled])')?document.querySelector('.qgo.in').textContent:'', golds:[...document.querySelectorAll('.qgo.in')].filter(x=>x.offsetParent).length}});
   golds=Math.max(golds, st.golds); if(st.heb) seen.push(st.heb); if(/Ask:/.test(st.ad)) asks.push(st.ad);
   if(!shot && st.heb && st.ok && (tag==='repair' || /Ask:/.test(st.ad))){ shot=true; await p.screenshot({path:out+'/system-'+tag+'-'+vp.width+'.png'}); }
   if(st.orb){ for(let i=0;i<3;i++){ await p.click('.qorb:not(.on)',{force:true}); await p.waitForTimeout(60);} await p.waitForTimeout(700); continue; }
   if(st.ok){ await p.click('.qok',{force:true}); await p.waitForTimeout(800); continue; }
   if(st.go){ if(KK.END.test(st.go)) break; await p.click('.qgo',{force:true}); await p.waitForTimeout(450); continue; }
   await p.waitForTimeout(250); }
  await KK.endLesson(p); return {banner, seen:[...new Set(seen)], asks, golds}; }
 const R = await play('repair');
 ok(R.seen.length>=4, vp.width+': the repair lesson has Hebrew to read ('+R.seen.length+': '+R.seen.slice(0,8).join(' ')+')');
 ok(R.seen.every(taughtBy(KAF-1)), vp.width+': every card in the repair lesson uses only letters and nekudos taught before Kaf ('+R.seen.filter(x=>!taughtBy(KAF-1)(x)).join(' ')+')');
 ok(R.seen.some(x=>/בּ/.test(x.normalize('NFD').replace(/[\u05B0-\u05BB\u05C1\u05C2]/g,''))), vp.width+': the repair lesson reads Beis');
 ok(R.golds<=1, vp.width+': one gold button at a time');
 ok(await p.evaluate(()=>!KriahSystem.repairDue(window.__kriah.K.S)), vp.width+': after the repair, no repair is due');
 ok(await p.evaluate(()=>KriahCourse.next(window.__kriah.K.S))===KAF, vp.width+': straight back to Kaf, where he was');
 const L = await play('pick');
 ok(L.asks.some(a=>/Which one is Kaf\?/.test(a)), vp.width+': a "point to" card tells the grown-up what to ask ('+(L.asks[0]||'none')+')');
 ok(L.seen.every(taughtBy(KAF)), vp.width+': every card in the Kaf lesson uses only what he has been taught ('+L.seen.filter(x=>!taughtBy(KAF)(x)).join(' ')+')');
 ok(L.golds<=1, vp.width+': one gold button at a time in the lesson');
 ok(await p.evaluate(()=>{ const r=(window.__kriah.K.S.sys||{}).r||{}; return (r['L:כּ']||[]).some(x=>x[1]); }), vp.width+': Kaf is in his record as read right');

 {  // THE GROWN-UP SEES THE SYSTEM (PROMPT B8): the map's "In the course" card, after the repair and the Kaf lesson
  await p.evaluate(()=>{ window.__kriah.K.S.checkupDone=true; const b=document.querySelector('[data-door=grownups]'); if(b) b.click(); }); await p.waitForTimeout(800);
  const hasMap = await p.evaluate(()=>{ const b=[...document.querySelectorAll('[data-go=map]')].find(x=>x.offsetParent); if(b){ b.click(); return true; } return [...document.querySelectorAll('button')].filter(x=>x.offsetParent).map(x=>x.textContent.trim().slice(0,20)).join('|'); }); await p.waitForTimeout(500);
  ok(hasMap===true, vp.width+': the grown-up page has a way to the map'+(hasMap===true?'':' (buttons: '+hasMap+')'));
  const cc = await p.evaluate(()=>{ const c=document.querySelector('.panel.course'); if(c) c.scrollIntoView(); const r=c&&c.getBoundingClientRect(), top=c&&document.elementFromPoint(r.left+r.width/2, Math.max(r.top+20,1)); return c ? {seen: !!top && c.contains(top), now:KriahCourse.SEQ[KriahCourse.at(window.__kriah.K.S)].t, t:c.innerText, lands:c.querySelectorAll('.lands li').length, golds:document.querySelectorAll('.gold:not([hidden])').length} : null; });
  ok(!!cc && cc.seen, vp.width+': the grown-up map shows the "In the course" card on top');
  if(cc){ ok(cc.t.includes('Now: '+cc.now), vp.width+': it says where he is ('+cc.now+')');
   ok(cc.lands===C.LANDS.length || cc.lands>=8, vp.width+': it shows each land ('+cc.lands+')');
   ok(/Solid: \d+/.test(cc.t) && /Right once: \d+/.test(cc.t) && /Slipping: \d+/.test(cc.t), vp.width+': it counts solid, right once and slipping');
   ok(/Repair lessons: .*Beis/i.test(cc.t), vp.width+': it lists the repair lesson he had (Beis)');
   ok(!/\b(L|N|B|RU|PH):|undefined|NaN|null/.test(cc.t), vp.width+': no codes or blanks on the card');
   ok(cc.golds<=1, vp.width+': one gold button on the map page');
   if(vp.width===390){ await p.screenshot({path:path.join(out,'system-card-390.png')}); } } }

 if(vp.width===1366){   // ONE LADDER (PROMPT B7): a rank is lands of the course passed, nothing else; a rank once earned stays; the race never counts
  const LANDS=[2,5,6,7,9], endOf=u=>C.SEQ.reduce((e,x,i)=>x.u===u?i:e,-1);
  const rk = await p.evaluate(([LANDS,ends])=>{ const K=window.__kriah.K, S=K.S, keep=JSON.stringify(S), out=[];
    const upTo = n => { S.course.done = {}; KriahCourse.SEQ.slice(0, n).forEach(x => { S.course.done[x.id] = 1; }); S.course.at = n; };   // lessons passed as the app records them
    LANDS.forEach((u,j)=>{ S.rank=0; upTo(ends[j]); const a=window.__kriah.rankOf().i; upTo(ends[j]+1); const b=window.__kriah.rankOf().i; out.push([u,a,b]); });
    S.rank=3; S.course.done={}; S.course.at=0; const kept=window.__kriah.rankOf().i; Object.assign(S, JSON.parse(keep)); return {out, kept}; }, [LANDS, LANDS.map(endOf)]);
  ok(rk.out.every(([u,a,b],j)=>a===j && b===j+1), '1366: each rank comes exactly when its land is passed ('+rk.out.map(x=>'land '+x[0]+': '+x[1]+'->'+x[2]).join(', ')+')');
  ok(rk.kept===3, '1366: a rank once earned stays');
  const seeded = await p.evaluate(()=>{ const K=window.__kriah.K, d=Math.floor(Date.now()/864e5)-1; K.BANK.filter(i=>i.step!=='ear').slice(0,12).forEach(i=>{ K.record(i.id,true,null,900,d-2); K.record(i.id,true,null,900,d); }); return K.raceItems().length; });
  const snap = () => p.evaluate(()=>{ const S=window.__kriah.K.S; return JSON.stringify([S.sys, S.course, S.items, window.__kriah.rankOf().i]); });
  const before = await snap();
  await p.evaluate(()=>{ const g=document.createElement('button'); g.dataset.go='race'; g.id='kkrace'; document.getElementById('app').appendChild(g); g.click(); });
  await p.waitForTimeout(300); const inRace = await p.$('#r1');
  if(inRace){ for(const id of ['r1','r1','r0','r1','r0','r1']){ await p.evaluate(id=>document.getElementById(id).click(), id); await p.waitForTimeout(60); } }
  ok(!!inRace, '1366: the one-minute race opens for him ('+seeded+' items he reads right)');
  ok(await snap()===before, '1366: the race changed nothing in his reading record (the course\'s or the old one), his place in the course or his rank'); }
 await p.close(); }
ok(!errs.length,'no page errors '+errs.slice(0,3).join(' | ')); await b.close(); srv.close(); if(bad){ console.log('FAIL'); process.exit(1);} console.log('ok   the system plays');})();
