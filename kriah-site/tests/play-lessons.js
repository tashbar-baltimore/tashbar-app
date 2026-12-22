// LESSONS seat (PROMPT seat 2): a made-up boy plays EVERY lesson of the course, one after another, at Chromebook and phone size.
// For each lesson: placed there (what comes before counts as read right once), he opens it from the golden door and plays it to the
// end; he slips once (so "fix it" shows), the grown-up taps. Checks on every screen: one gold button at most, every card and every
// Hebrew word fits, the grown-up always has a line, nothing waits with no way on, no page errors; at the end he passes and the
// course moves to the next lesson. A picture of each kind of screen per lesson goes to OUT (default: the temp folder), never the repo.
//   node kriah-site/tests/play-lessons.js            (all 62, both sizes)
//   FROM=10 TO=12 SIZES=390 OUT=/some/folder node kriah-site/tests/play-lessons.js
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ if(!c||process.env.VERBOSE) console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.env.OUT||require('os').tmpdir();
const C=require('../public/course.js'), N=C.SEQ.length, FROM=+(process.env.FROM||0), TO=Math.min(N-1, process.env.TO!=null?+process.env.TO:N-1);
const SIZES=(process.env.SIZES||'1366,390').split(',').map(Number), SPEED=+(process.env.SPEED||3);   // the page's own timers run SPEED times faster
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):path.join(root,u==='/'?'index.html':u);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':f.endsWith('.webp')?'image/webp':'text/html'});fs.createReadStream(f).pipe(r);});
const said=new Map();   // every line the guide says, with the lessons where it is said (for the look)
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}),errs=[];
for(const W of SIZES){ const vp=W>1000?{width:1366,height:768}:{width:390,height:844};
 const p=await b.newPage({viewport:vp, reducedMotion:'reduce'}); p.on('pageerror',e=>errs.push(W+': '+e.message+' @'+(e.stack||'').split('\n').slice(1,3).join(' ')));
 await p.addInitScript(sp=>{ sessionStorage.setItem('kk:arrived','1'); const st=window.setTimeout; window.setTimeout=(f,d,...a)=>st(f,(d||0)/sp,...a); }, SPEED);
 await p.goto('http://localhost:'+srv.address().port+'/'); await KK.start(p,'parent'); await KK.named(p,'Moshe'); await KK.passGate(p);
 const door = W>1000 ? '.kkdoor[data-door=read]' : '.kkdock [data-door=read]';
 for(let i=FROM;i<=TO;i++){ const s=C.SEQ[i], tag=`${W} L${i} ${s.t}`;
  await p.evaluate(i=>{ const S=window.__kriah.K.S; S.course={at:0, v:2}; S.sys={}; S.heart={}; if(i) KriahSystem.placeApply(S, i, 1); }, i);   // placed there, a clean record (HEART too: its chest every 5th lesson is play-heart's to check)
  await p.click(door,{force:true}); await p.waitForSelector('.qgo.in',{timeout:20000});
  const banner=await p.textContent('.qbanner'); ok(banner.includes(s.t), tag+': the lesson opens with its name ('+banner.trim()+')');
  const seen={}, probs=new Set(); let slipped=false, reads=0, stuck=0, n=0, done=false;
  const shot=async k=>{ if(seen[k]) return; seen[k]=1; await p.screenshot({path:`${out}/L${String(i).padStart(2,'0')}-${W}-${k}.png`}); };
  await p.waitForTimeout(400); await shot('open');   // the room's opening line (VOICE: a silent one asks the grown-up to read it)
  for(;n<400;n++){
   const st=await p.evaluate(()=>{ const q=document.querySelector('.qcard.in:not(.out):not(.won):not(.slip)'), r=q&&q.getBoundingClientRect(), vis=e=>{ const r=e.getBoundingClientRect(), cs=getComputedStyle(e); return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&cs.display!=='none'&&+cs.opacity>0.05; };
    const golds=[...document.querySelectorAll('.qgo.in:not(.gone), button.gold')].filter(vis).length, ad=document.querySelector('.qadult:not([hidden])');
    const wide=q?[...q.querySelectorAll('.qbig, bdi')].filter(e=>e.scrollWidth>e.clientWidth+2 && getComputedStyle(e).overflow!=='visible').length:0;
    const bub=document.querySelector('.kkguide .kkscroll p'), qa=document.querySelector('.qadult');
    return {cls:q?q.className:'', orb:!!document.querySelector('.qorb:not(.on)'), ok:!!document.querySelector('.qadult:not([hidden]) .qok'), tw:!!document.querySelector('[data-tw]:not([data-tw=""])'), other:!!document.querySelector('[data-tw=""]'),
     go:document.querySelector('.qgo.in:not([disabled])')?document.querySelector('.qgo').textContent:'', golds, wide, adult:ad?ad.textContent.trim():'', say:bub?bub.textContent.trim():'',
     fits:!r||(r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1), adfits:!qa||qa.hidden||(qa.getBoundingClientRect().bottom<=innerHeight+1)}; });
   if(st.say){ const k=st.say; if(!said.has(k)) said.set(k,new Set()); said.get(k).add(i); }
   const kind=(st.cls.match(/\b(meet|model|together|check|fixit|end|stretch)\b/)||[])[1]||(st.cls?'read':'');
   if(st.golds>1) probs.add('two gold buttons on '+kind); if(!st.fits) probs.add('a card off the screen ('+kind+')'); if(!st.adfits) probs.add('the grown-up line off the screen ('+kind+')');
   if(st.wide) probs.add('Hebrew cut off on '+kind); if(st.cls && kind!=='end' && kind!=='stretch' && !st.adult) probs.add('no grown-up line on '+kind);
   if(st.cls && kind) await shot(kind);
   if(st.orb && i%2===0){ if(/3 times/.test(st.go)){ await p.click('.qgo',{force:true}); await p.waitForTimeout(900); seen.onetap=1; stuck=0; } else if(++stuck>60){ probs.add('no one-tap button on meet'); break; } else await p.waitForTimeout(150); continue; }   // HOS-1218-6: the grown-up's one tap on even lessons
   if(st.orb){ for(let k=0;k<3;k++){ await p.click('.qorb:not(.on)',{force:true}); await p.waitForTimeout(40);} await p.waitForTimeout(400); stuck=0; continue; }   // he taps the three lights on odd lessons
   if(st.tw||st.other){ await shot('whatdidhesay'); await p.click(st.tw?'[data-tw]:not([data-tw=""])':'[data-tw=""]',{force:true}); await p.waitForTimeout(400); stuck=0; continue; }
   if(st.ok){ reads++; const no=!slipped && reads===2; await p.click(no?'.qno':'.qok',{force:true}); if(no) slipped=true; await p.waitForTimeout(no?500:450); stuck=0; continue; }
   if(st.go){ if(/courtyard/.test(st.go)){ done=true; break; } await p.click('.qgo',{force:true}); await p.waitForTimeout(250); stuck=0; continue; }
   if(++stuck>60){ probs.add('waits with no way on ('+kind+')'); await p.screenshot({path:`${out}/L${String(i).padStart(2,'0')}-${W}-STUCK.png`}); break; }
   await p.waitForTimeout(150); }
  ok(done, tag+': plays to the end ('+n+' steps)'); probs.forEach(x=>ok(false, tag+': '+x));
  if(!s.check && !s.words && !s.ear && s.phrase==null && (s.chumash==null || s.chumash===0)) ok(seen.meet, tag+': he meets the new thing');   /* the Chumash Hall: only its first lesson meets something new (its two page rules) */
  ok(seen.fixit, tag+': a slip turns into fix it');
  const stars=(await p.$$('.qstars i.on')).length, endTxt=done?await p.textContent('.qcard.end'):'';
  ok(done && /You have it|is yours/.test(endTxt), tag+': he passes ('+endTxt.replace(/\s+/g,' ').trim()+')');
  if(done){ await p.click('.qgo',{force:true}); await p.waitForSelector('.kkdoor',{timeout:15000}); }
  else { await p.click('#kkgrown',{force:true}).then(()=>p.click('.kkgsheet [data-gk="1"]',{force:true})).catch(()=>{}); await p.waitForSelector('.kkdoor',{timeout:15000}).catch(()=>{}); }
  ok(await p.evaluate(()=>window.__kriah.K.S.course.at)===i+1 || i===N-1, tag+': the course moves on to the next lesson');
  console.log(`${done&&!probs.size?'ok   ':'LOOK '}${tag}: ${Object.keys(seen).join(' ')}, ${stars} stars`);
 }
 await p.close(); }
fs.writeFileSync(out+'/guide-lines.txt', [...said].map(([k,v])=>`${[...v].join(',')}\t${k}`).join('\n'));
ok(!errs.length,'no page errors '+errs.slice(0,5).join(' | ')); await b.close(); srv.close();
if(bad){ console.log('FAIL '+bad); process.exit(1); } console.log('ok   every lesson plays ('+FROM+'-'+TO+', '+SIZES.join(' and ')+')'); })();
