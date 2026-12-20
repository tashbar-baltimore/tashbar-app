// FIND THE MISTAKE in the Warm-up Garden (seat ONE-COURSE, 2026-12-18: the 2.0 K Kriyah's Find the Mistake moved into Kingdom,
// docs/kriah/INTO-2.0.md section 3), at 1366x768 and 390 wide. Made-up boys only.
// Proves: shut ("Not yet") for a boy who has met fewer than 4 letters; for the others, 6 rounds of Yaakov's train with one wrong car,
// only letters taught before today; tapping a right car says "Look again" and costs the first-try count; the right letter fixes it; the end screen has
// one gold button; the game never counts (his record, his place and his rank are the same after); no page errors.
//   node kriah-site/tests/play-gardenmistake.js [pictures folder]
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
const C=require('../public/course.js');
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.argv[2]||process.env.OUT||require('os').tmpdir();
const TYPES={'.js':'text/javascript','.css':'text/css','.html':'text/html','.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg','.webp':'image/webp'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):path.join(root,u==='/'?'index.html':u);
 fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'});r.end(d);});});
const ORDER=['א','בּ','ג','ד','ה','ו','ז','ח','ט','י','כּ','ל','מ','נ','ס','ע','פּ','צ','ק','ר','שׁ','תּ'];
const at=id=>C.SEQ.findIndex(s=>s.id===id || (s.n||[]).includes(id.slice(2)));   // the lesson that meets the letter (the 103-lesson course meets some letters together)
const BOYS=[[0,'at his first lesson'],[at('n:כּ'),'placed at Kaf'],[at('n:שׂ'),'placed at Sin']];
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}),errs=[];
for(const vp of (process.env.VP==='390'?[{width:390,height:844}]:[{width:1366,height:768},{width:390,height:844}])) for(const [i,who] of BOYS){
 if(i<0){ ok(false,'no lesson for '+who); continue; }
 const tag=vp.width+' '+who, K=C.knownAfter(Math.max(0,i-1)), taught=x=>[...K].some(k=>k.normalize('NFC')===String(x).normalize('NFC'));
 const p=await b.newPage({viewport:vp, reducedMotion:'reduce'}); p.on('pageerror',e=>errs.push(tag+': '+e.message));
 await p.addInitScript(()=>sessionStorage.setItem('kk:arrived','1'));
 await p.goto('http://localhost:'+srv.address().port+'/'); await KK.start(p,'parent'); await KK.named(p,'Moshe');
 await p.evaluate(i=>{ const S=window.__kriah.K.S; S.course={at:0,v:2}; if(i>0) KriahSystem.placeApply(S,i,1); S.checkupDone=true; }, i);
 await KK.passGate(p);
 const snap=()=>p.evaluate(()=>{ const S=window.__kriah.K.S; return JSON.stringify([S.sys||null, S.course, window.__kriah.rankOf().i]); });
 await KK.openDoors(p); const before=await snap(), door=vp.width>1000?'.kkdoor[data-door=garden]':'.kkdock [data-door=garden]';
 await p.waitForSelector(door,{timeout:20000}); await p.click(door,{force:true}); await p.waitForSelector('[data-g=mistake]',{timeout:20000}); await p.waitForTimeout(500);
 const shut=await p.evaluate(()=>document.querySelector('[data-g=mistake]').classList.contains('kklocked'));
 if(i===0){ ok(shut, tag+': find the mistake is shut (he has met fewer than 4 letters)'); await p.close(); continue; }
 ok(!shut, tag+': find the mistake is open');
 await KK.ringTo(p,'[data-g=mistake]'); await p.click('[data-g=mistake]',{force:true}); await p.waitForSelector('.mistakeq',{timeout:10000}); await p.waitForTimeout(400);
 { const said=await p.evaluate(()=>window.KKSay&&KKSay.last?KKSay.last():''); ok(/mistake|One car is wrong/.test(said), tag+': the guide says what to do ('+said+')'); }
 let rounds=0, allTaught=true, missed=false;
 for(let n=0;n<10 && await p.$('.mistakeq');n++){
  const q=await p.evaluate(()=>({cars:[...document.querySelectorAll('.mistakeq .tcar')].map(c=>c.textContent.trim()), ch:[...document.querySelectorAll('.mistakeq .tchoice')].map(c=>c.textContent.trim())}));
  q.cars.concat(q.ch).forEach(c=>{ if(!taught(c)) allTaught=false; });
  let wrong=-1, want=null;
  for(let k=0;k<4 && wrong<0;k++){ const o=q.cars.map((c,j)=>j===k?null:ORDER.indexOf(c)), f=o.findIndex(x=>x!==null), base=o[f]-f;
    if(o.every((x,j)=>x===null||x===base+j) && base>=0 && ORDER.indexOf(q.cars[k])!==base+k){ wrong=k; want=ORDER[base+k]; } }
  ok(wrong>=0, tag+': round '+(rounds+1)+' has exactly one wrong car ('+q.cars.join(' ')+')'); if(wrong<0) break;
  if(rounds===0) await p.screenshot({path:path.join(out,'gmistake-'+vp.width+'-'+i+'.png')});
  if(rounds===1 && !missed){ await p.click(`.tcar[data-k="${(wrong+1)%4}"]`,{force:true}); await p.waitForTimeout(250); missed=/Look again/.test(await p.textContent('.mistakeq .bhint')); }
  await p.click(`.tcar[data-k="${wrong}"]`,{force:true});
  if(!(await p.waitForSelector('.mistakeq .pchoices:not([hidden])',{timeout:4000}).catch(()=>null))) ok(false, tag+': round '+(rounds+1)+': a tap on the wrong car (right after a miss) finds it'), console.log('DEBUG', rounds, wrong, await p.evaluate(w=>{ const c=document.querySelector(`.tcar[data-k="${w}"]`), r=c.getBoundingClientRect(), e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2), hit=e&&e.closest('button'); c.click(); return JSON.stringify([hit&&hit.className, hit&&hit.dataset.k, Math.round(r.y), document.querySelector('.mistakeq .bhint').textContent]); }, wrong));
  if(rounds===0) await p.screenshot({path:path.join(out,'gmistake-pick-'+vp.width+'-'+i+'.png')});
  const k=q.ch.indexOf(want); ok(k>=0, tag+': round '+(rounds+1)+' offers the right letter '+want); if(k<0) break;
  await p.click(`.tchoice[data-k="${k}"]`,{force:true}); rounds++; await p.waitForTimeout(1600); }
 ok(rounds===6, tag+': 6 rounds ('+rounds+')'); ok(allTaught, tag+': every letter on the train and in the choices was taught before today');
 ok(missed, tag+': tapping a right car says "Look again"');
 await p.waitForSelector('.reward',{timeout:8000}); const end=await p.textContent('.reward');
 ok(/5 of 6 on the first try/.test(end), tag+': the end counts first tries only (5 of 6): '+end.replace(/\s+/g,' ').slice(0,60));
 const golds=await p.evaluate(()=>[...document.querySelectorAll('.gold')].filter(x=>x.offsetParent).length); ok(golds===1, tag+': one gold button at the end ('+golds+')');
 await p.screenshot({path:path.join(out,'gmistake-end-'+vp.width+'-'+i+'.png')});
 ok(before===await snap(), tag+': the game never counts (his record, place and rank are the same)');
 await p.close(); }
ok(!errs.length, 'no page errors'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
await b.close(); srv.close(); console.log(bad?`play-gardenmistake: ${bad} FAILED`:'play-gardenmistake: all passed'); process.exit(bad?1:0); })();
