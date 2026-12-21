// MEMORY MATCH in the Warm-up Garden (seat ONE-COURSE, 2026-12-18: the 2.0 K Kriyah's Memory Match moved into Kingdom,
// docs/kriah/INTO-2.0.md section 3), at 1366x768 and 390 wide. Made-up boys only.
// Proves: shut ("Not yet") for a boy who has met fewer than 4 letters; for the others, 8 cards: 4 letters taught before today, each
// with its own memory picture; two misses in a row make the partner glow; every pair found; the end screen has
// one gold button; the game never counts (his record, his place and his rank are the same after); no page errors.
//   node kriah-site/tests/play-gardenmemory.js [pictures folder]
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
 await p.waitForSelector(door,{timeout:20000}); await p.click(door,{force:true}); await p.waitForSelector('[data-g=memory]',{timeout:20000}); await p.waitForTimeout(500);
 const shut=await p.evaluate(()=>document.querySelector('[data-g=memory]').classList.contains('kklocked'));
 if(i===0){ ok(shut, tag+': memory match is shut (he has met fewer than 4 letters)'); await p.close(); continue; }
 ok(!shut, tag+': memory match is open');
 await KK.ringTo(p,'[data-g=memory]'); await p.click('[data-g=memory]',{force:true}); await p.waitForSelector('.memq',{timeout:10000}); await p.waitForTimeout(400);
 { const said=await p.evaluate(()=>window.KKSay&&KKSay.last?KKSay.last():''); ok(/Find the pairs|Tap a card/.test(said), tag+': the guide says what to do ('+said+')'); }
 const faces=await p.evaluate(()=>[...document.querySelectorAll('.memq .mcard')].map(c=>{ const h=c.querySelector('.mface .hx'); if(h) return {L:h.textContent.trim()};
   const svg=c.querySelector('.mface .pegpic').innerHTML, L=Object.keys(PEGS.letters).find(k=>{ const t=document.createElement('span'); t.innerHTML=PEGS.letters[k].svg; return t.innerHTML===svg; }); return {P:L||'?'}; }));
 const letters=faces.filter(f=>f.L).map(f=>f.L);
 ok(letters.length===4 && faces.filter(f=>f.P).length===4, tag+': 8 cards, 4 letters and 4 pictures ('+letters.join(' ')+')');
 ok(letters.every(taught), tag+': every letter was taught before today');
 ok(letters.every(l=>faces.some(f=>f.P && f.P.normalize('NFC')===l.normalize('NFC'))), tag+': each letter has its own memory picture on the table');
 await p.screenshot({path:path.join(out,'gmemory-'+vp.width+'-'+i+'.png')});
 const key=f=>(f.L||f.P).normalize('NFC'), flip=async k=>{ await p.click(`.mcard[data-k="${k}"]`,{force:true}); await p.waitForTimeout(250); };
 // two misses in a row: card 0 with a card that is not its partner, twice
 const non=j=>faces.findIndex((f,k)=>k!==j && key(f)!==key(faces[j]) && !(f.L&&faces[j].L) && !(f.P&&faces[j].P));
 await flip(0); await flip(non(0)); await p.waitForTimeout(1300); await flip(1); await flip(non(1)); await p.waitForTimeout(1300);
 const glow=await p.$$eval('.mcard.glow', g=>g.map(x=>+x.dataset.k)); const last=non(1);
 ok(glow.length===1 && key(faces[glow[0]])===key(faces[last]) && glow[0]!==last, tag+': after two misses the partner of the card he just turned glows');
 await p.screenshot({path:path.join(out,'gmemory-glow-'+vp.width+'-'+i+'.png')});
 for(let j=0;j<8;j++){ if(await p.$(`.mcard[data-k="${j}"].done`)) continue; const m=faces.findIndex((f,k)=>k!==j && key(f)===key(faces[j]));
   await flip(j); await flip(m); await p.waitForTimeout(500); if(j===2) await p.screenshot({path:path.join(out,'gmemory-pair-'+vp.width+'-'+i+'.png')}); }
 await p.waitForSelector('.reward',{timeout:8000}); const end=await p.textContent('.reward');
 ok(/4 pairs in 6 turns/.test(end), tag+': the end counts first tries only (4 pairs in 6 turns): '+end.replace(/\s+/g,' ').slice(0,60));
 const golds=await p.evaluate(()=>[...document.querySelectorAll('.gold')].filter(x=>x.offsetParent).length); ok(golds===1, tag+': one gold button at the end ('+golds+')');
 await p.screenshot({path:path.join(out,'gmemory-end-'+vp.width+'-'+i+'.png')});
 ok(before===await snap(), tag+': the game never counts (his record, place and rank are the same)');
 await p.close(); }
ok(!errs.length, 'no page errors'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
await b.close(); srv.close(); console.log(bad?`play-gardenmemory: ${bad} FAILED`:'play-gardenmemory: all passed'); process.exit(bad?1:0); })();
