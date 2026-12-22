// THE WARM-UP GARDEN under THE ONE SYSTEM (PROOF seat, PROMPT seats 4 and 8), at 1366x768 and 390 wide. Made-up boys only.
// A boy placed in the course opens the Warm-up Garden and plays every game there (Catch the letter, Build the word,
// Which picture?, the Listening game), and his library shelf is checked. Proves: the games never count as reading (his one record, his place in the course
// and his rank are the same after), every Hebrew letter and nekudah a game shows was taught before today, a game that
// cannot open yet says so in a boy's words with a way back (Catch: the letter he catches was taught; the one NOT to catch may be
// its look-alike not yet taught, as in a "point to" card), one gold button at a time, no page errors.
//   node kriah-site/tests/play-garden.js [pictures folder]
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
const C=require('../public/course.js'),T=require('../tools/item-check.js'),LIB=require('../public/library.js');
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.argv[2]||process.env.OUT||require('os').tmpdir();
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):path.join(root,u==='/'?'index.html':u);
 fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':f.endsWith('.png')?'image/png':f.endsWith('.jpg')?'image/jpeg':f.endsWith('.mp3')?'audio/mpeg':'application/octet-stream'});r.end(d);});});
const NEK=/[\u05B0-\u05BB\u05C7]/;
// taught before lesson i: a word reads only with what was taught; a lone letter with no nekudah (a catch orb) only a taught letter, dot and all
const taughtBy = i => { const K=C.knownAfter(i); return w => String(w).split(/\s+/).filter(Boolean).every(x=>{ if(!/[א-ת]/.test(x)) return true;
  const cs=T.clusters(x); if(cs.length===1 && !NEK.test(cs[0].m)) return [...K].some(k=>k.normalize('NFC')===x.normalize('NFC'));   // the dot counts: Beis is not Veis, Shin is not Sin (REVIEW)
  return C.can(x,K) && !(T.DOUBLE(x)&&!K.has('dagesh')); }); };
const land = s => { const L=C.LANDS[s.u]; return L && (L.name||L.t||String(L)); };
const PH = C.SEQ.findIndex(s=>/^ph:/.test(s.id));   // a siddur word or book (ה׳, ָיו, phrase/line books) waits until a Siddur Palace lesson is behind him (REVIEW 2026-12-17)
const BOYS = [[0,'at his first lesson'], [C.SEQ.findIndex(s=>s.id==='n:כּ'||(s.n||[]).includes('כּ')),'placed at Kaf'], [C.SEQ.findIndex(s=>s.id==='n:שׂ'||(s.n||[]).includes('שׂ')),'placed at Sin, mixing Shin and Sin','TWIN:שׁ|שׂ'], [C.SEQ.findIndex(s=>/Tower/i.test(land(s)||'')),'placed at the Nekudos Tower'], [55,'placed at lesson 56'], [PH+1,'placed after Modeh Ani']];
// THE LIBRARY BY LESSON (LIB, PROMPT seat 9): a book opens when enough of its lines read with only what the course taught before today
// (the shelf's own rule: at least 6 lines, or all of a short book, and 2 lines of every 3), never by the old record
const readsAt = i => { const K=C.knownAfter(i); return w => (w==='ה׳' ? i>=PH : C.can(w,K)) && !(T.DOUBLE(w)&&!K.has('dagesh')) && !((T.KAT.has(w)||LIB.analyze(w).needs.includes('katan'))&&!K.has('katan')); };
const lineAt = i => { const r=readsAt(i); return l => (i>=PH || !l.needs.some(s=>['siddur','line','phrase'].includes(s))) && l.words.every(r); };
const shouldOpen = i => LIB.BOOKS.filter(b=>{ const r=lineAt(i), n=b.L.filter(r).length; return n>=Math.min(LIB.MIN_LINES,b.L.length) && n*3>=b.L.length*2; }).map(b=>b.id);
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}),errs=[];
for(const vp of [{width:1366,height:768},{width:390,height:844}]) for(const [at,who,mix] of BOYS){
 if(at<0){ ok(false, 'no lesson for the boy '+who); continue; }
 const tag=vp.width+' '+who+' ('+C.SEQ[at].t+')', taught=taughtBy(Math.max(0,at-1));   // a new boy at lesson 1: only lesson 1's own letters
 const p=await b.newPage({viewport:vp, reducedMotion:'reduce'}); p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>sessionStorage.setItem('kk:arrived','1'));
 await p.goto('http://localhost:'+srv.address().port+'/'); await KK.start(p,'parent'); await KK.named(p,'Moshe');
 await p.evaluate(([at,mix])=>{ const S=window.__kriah.K.S; S.course={at:0, v:2}; if(at>0) KriahSystem.placeApply(S, at, 1); S.checkupDone=true; if(mix){ S.sys.mix={}; S.sys.mix[mix]=5; } }, [at,mix]);   // mix: his own mix-up, so Catch uses that pair
 await KK.passGate(p);
 const snap = () => p.evaluate(()=>{ const S=window.__kriah.K.S; return JSON.stringify([S.sys||null, S.course, window.__kriah.rankOf().i]); });
 await KK.openDoors(p); const before = await snap(), door = vp.width>1000 ? '.kkdoor[data-door=garden]' : '.kkdock [data-door=garden]';
 const seen = {}, golds = {}, dead = [], inorder = []; let builds = 0;
 for(const [gi,g] of ['catch','catch','build','pegs'].concat(at===0?['listen']:[]).entries()){   // the Listening game (no Hebrew on it) once per size
  if(gi===1) await p.evaluate(()=>{ const S=window.__kriah.K.S; S.catches=[{day:0,pair:'',hit:0,miss:0,lost:0}]; });   // the next round turns the pair around
  await p.waitForSelector(door,{timeout:20000}); await p.click(door,{force:true}); await p.waitForSelector('[data-g='+g+']',{timeout:20000}); await p.waitForTimeout(500);
  await KK.ringTo(p,'[data-g='+g+']'); await p.click('[data-g='+g+']',{force:true}); await p.waitForTimeout(1200);
  const heb=new Set(); let gmax=0, shot=false;
  const look = async () => { const s = await p.evaluate(g=>{ const t=[...document.querySelectorAll(g==='catch' ? '.crownbox .want' : '.kid .big, .btile, .qbig')].filter(x=>x.offsetParent).map(x=>x.textContent.trim());
    return {t, golds:[...document.querySelectorAll('.gold, .qgo.in')].filter(x=>x.offsetParent).length, txt:(document.querySelector('#app')||document.body).innerText.slice(0,300)}; }, g);
    s.t.forEach(x=>x.split(/\s+/).forEach(w=>{ if(/[א-ת]/.test(w)) heb.add(w.replace(/[^\u05B0-\u05EA]/g,'')); })); gmax=Math.max(gmax,s.golds); return s; };
  const shoot = async () => { if(!shot){ shot=true; await p.screenshot({path:path.join(out,'garden-'+g+'-'+vp.width+'-'+at+'.png')}); } };
  // a game his lessons have not opened: its plaque is locked; a tap says "Not yet!" and he stays in the Garden (no dead end)
  if(await p.$('[data-g='+g+'].kklocked')){ seen[g+(gi===1?' (round 2)':'')]='is locked: Not yet'; await shoot();
   ok(/^Not yet!/.test(await p.evaluate(()=>window.KKSay?KKSay.last():'')) && !!(await p.$('[data-g=court]')), tag+': '+g+' is locked: a tap says "Not yet" aloud and he stays in the Garden');
   await p.click('[data-g=court]',{force:true}); await p.waitForTimeout(1500); continue; }
  let s = await look();
  if(/Not yet/.test(s.txt)){ seen[g+(gi===1?' (round 2)':'')]='says "Not yet": '+s.txt.replace(/\s+/g,' ').slice(0,160); await shoot(); golds[g]=gmax;
   ok(/^Not yet!/.test(await p.evaluate(()=>window.KKSay?KKSay.last():'')), tag+': '+g+' "Not yet" is spoken to him (a boy who cannot read)');
   const back=await p.$('[data-go=home]'); if(!back) dead.push(g); else { await back.click({force:true}); await p.waitForTimeout(900); } continue; }
  if(g==='catch'){ for(let k=0;k<12;k++){ await p.evaluate(()=>{ const o=document.querySelector('.orb:not([data-done])'); if(o) o.click(); }); await look(); if(k===4) await shoot(); await p.waitForTimeout(400); }
   await p.click('.cfoot [data-go=home]',{force:true}); }
  else if(g==='build'){ for(let k=0;k<60;k++){ await look(); if(!(await p.$('.build'))) break; await shoot();
     // a new word: the pieces never already stand in its order, right to left (he would copy, not read; REVIEW 2026-12-17)
     const ord = await p.evaluate(()=>{ if([...document.querySelectorAll('.slot')].some(x=>x.textContent.trim())) return null; const N=x=>x.normalize('NFC').replace(/\s+/g,'');
       const wb=document.querySelector('.kid .big'); if(!wb) return null; const w=N(wb.textContent), t=[...document.querySelectorAll('.btile')].map(x=>N(x.textContent));
       return t.some((_,d)=>N(t.filter((x,j)=>j!==d).join(''))===w) || N(t.join(''))===w ? w : ''; });
     if(ord!==null){ builds++; if(ord) inorder.push(ord); }
     const n = await p.evaluate(k=>{ const t=[...document.querySelectorAll('.btile:not([disabled])')]; if(t.length) t[k%t.length].click(); return t.length; }, k); await p.waitForTimeout(n?120:300); }
   await look(); }
  else if(g==='pegs'){ for(let k=0;k<10;k++){ await look(); if(!(await p.$('.pegq'))) break; await shoot();
     await p.evaluate(k=>{ const c=[...document.querySelectorAll('.pchoice:not([disabled])')]; if(c.length) c[k%c.length].click(); }, k); await p.waitForTimeout(400); if(await p.$('.pchoice.right')) await p.waitForTimeout(1700); }
   await look(); const st=await p.$('.pegq [data-go=home]'); if(st) await st.click({force:true}); }
  else { for(let k=0;k<150;k++){ await look(); if(await p.$('.qcard.in')) await shoot();
     if(await p.$('.qorb:not(.on)')){ await p.click('.qorb:not(.on)',{force:true}); await p.waitForTimeout(300); continue; }
     { const okb=await p.$('.qadult:not([hidden]) .qok'); if(okb && await okb.isVisible()){ await okb.click({force:true}).catch(()=>{}); await p.waitForTimeout(700); continue; } }   // only when he can see it (it flaked once while the strip slid in; REVIEW)
     const go = await p.$('.qgo.in:not([disabled])'); if(go){ const t=await go.textContent(); if(/courtyard/i.test(t)) break; await go.click({force:true}); await p.waitForTimeout(500); continue; }
     if(await p.$('.qpad')){ await p.click('.qpad',{force:true}); await p.waitForTimeout(200); continue; }
     await p.waitForTimeout(250); } }
  seen[g+(gi===1?' (round 2)':'')]=[...heb]; golds[g+(gi===1?' (round 2)':'')]=gmax;
  // back to the courtyard (a reward page's Back, or the quest's last button)
  if(await p.$('.reward [data-go=garden]')) await KK.rewardToCourt(p);
  for(let k=0;k<4 && !(await p.$(door)); k++){ const any = await p.$('[data-go=home], .qgo.in'); if(any){ await any.click({force:true}); } await p.waitForTimeout(1200); } }
 { const want=at>0?shouldOpen(at-1):[], got=await p.evaluate(()=>KriahLibrary.shelf(window.__kriah.K).filter(x=>x.open).map(x=>x.b.id));
   const miss=want.filter(x=>!got.includes(x)), extra=got.filter(x=>!want.includes(x));
   ok(!miss.length && !extra.length, tag+': the library opens the books he can read with what the course taught ('+want.length+' should open'+(miss.length?'; shut: '+miss.join(' '):'')+(extra.length?'; open too early: '+extra.join(' '):'')+')'); }
 const after = await snap();
 ok(after===before, tag+': the garden games changed nothing in his one record, his place in the course or his rank'+(after===before?'':' ('+before.slice(0,160)+' -> '+after.slice(0,160)+')'));
 for(const g of Object.keys(seen)){ const v=seen[g];
  if(typeof v==='string'){ ok(!/today's practice/i.test(v), tag+': '+g+' '+v); continue; }
  const off = v.filter(w=>!taught(w));
  ok(!off.length, tag+': '+g+' shows only what was taught before today ('+v.length+' seen: '+v.slice(0,10).join(' ')+(off.length?'; NOT TAUGHT: '+off.slice(0,10).join(' '):'')+')');
  ok(golds[g]<=1, tag+': '+g+': one gold button at a time ('+golds[g]+')'); }
 ok(!dead.length, tag+': every "Not yet" has a way back ('+dead.join(' ')+')');
 if(builds) ok(!inorder.length, tag+`: Build the word never shows its pieces already in order (${builds} looks${inorder.length?'; in order: '+[...new Set(inorder)].join(' '):''})`);
 await p.close(); }
ok(!errs.length,'no page errors '+[...new Set(errs)].slice(0,3).join(' | ')); await b.close(); srv.close(); if(bad){ console.log('FAIL'); process.exit(1);} console.log('ok   the garden plays and never counts');})();
