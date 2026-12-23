// HEART (public/heart.js, WORLD-PLAN section 4) on the real screens, at Chromebook and phone size.
// A boy who has read before comes back after missed days: the guide welcomes him back; his lesson opens with 3 he already
// reads ("You know these"), then the warm-up and the lesson; the end shows the grown-up one exact thing to praise; the grown-up
// page shows days this month (two slips in a row bring a breathing lantern; a new rank's line is never the same twice) (never a streak) and "Slow and big", which makes the letters bigger in the next lesson.
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.env.OUT||require('os').tmpdir();
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):path.join(root,u==='/'?'index.html':u);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':f.endsWith('.webp')?'image/webp':'text/html'});fs.createReadStream(f).pipe(r);});
const door=(p,d)=>p.click(((p.viewportSize()||{}).width>1000?'.kkdoor[data-door=':'.kkdock [data-door=')+d+']',{force:true});
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}),errs=[];
for(const vp of [{width:1366,height:768},{width:390,height:844}]){const W=vp.width;const p=await b.newPage({viewport:vp, reducedMotion:'reduce'});p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n').slice(1,3).join(' ')));
 await p.addInitScript(()=>sessionStorage.setItem('kk:arrived','1'));
 await p.goto('http://localhost:'+srv.address().port+'/');await KK.start(p,'parent');await KK.named(p,'Moshe');await KK.passGate(p);
 // he started at lesson 14 ten days ago, read it all right on 3 days, and last came 5 days ago
 await p.evaluate(()=>{ const S=window.__kriah.K.S, C=KriahCourse, Y=KriahSystem, t=Math.floor(Date.now()/864e5); S.course={at:0, v:2}; S.checkupDone=true; const AT=C.SEQ.findIndex(s=>s.id==='set:b1:words')+2; Y.placeApply(S,AT,t-10);   // past his first real words (12-20 order), so a chest word exists
   for(const d of [t-10,t-8,t-5]){ for(let i=0;i<AT;i++) (C.lesson(i,S,d).check||[]).forEach(it=>Y.recordItem(S,it.show,true,{day:d,kind:it.kind,answer:it.answer})); KriahHeart.visit(S,d); } S.heart.passed=4; S.rank=1; });   // his 5th lesson today: the chest; Gatekeeper (the Golden Gate behind him) was celebrated when he earned it
 await KK.adult(p);
 ok(/this month/.test(await p.textContent('.gamebar')) && !/in a row/.test(await p.textContent('#app')), W+': the grown-up sees days this month, never days in a row');
 ok(!!await p.$('[data-go=calm]'), W+': "Slow and big" is one tap on the grown-up page');
 await p.click('[data-go=court]'); await KK.toCourt(p, 20000); await p.waitForTimeout(2600);
 const g=await p.textContent('.kkguide'); ok(/Welcome back, Moshe! Your lights stayed on\./.test(g), W+': after missed days the guide welcomes him back ('+g.trim()+')');
 await p.screenshot({path:out+'/heart-welcome-'+W+'.png'});
 await door(p,'read'); await p.waitForSelector('.qgo.in',{timeout:20000}); await p.click('.qgo',{force:true}); await p.waitForTimeout(900);
 ok(/You know these/.test(await p.textContent('.kkguide')), W+': the lesson opens with what he already reads');
 const first=await p.evaluate(()=>{ const q=document.querySelector('.qcard.in:not(.out)'); return q?q.textContent.trim():''; });
 ok(await p.evaluate(f=>{ const S=window.__kriah.K.S, C=KriahCourse, Y=KriahSystem, n=s=>C.nfc(s).replace(/\s+/g,' ').trim(), it=(window.__kriah.lastWins||[]).find(x=>n(x.show)===n(f));   // the win card as the lesson made it (its kind: a "point to" card tests only the letter asked)
   return !!it && [...C.skillsOf(it.show, it.kind, it.answer)].length>0 && [...C.skillsOf(it.show, it.kind, it.answer)].every(id=>['solid','once'].includes(Y.state(S,id))); }, first), W+': the first card is one of his wins, made only of skills he reads ('+first+')');
 await p.screenshot({path:out+'/heart-win-'+W+'.png'});
 let ends=false, reads=0, breathed=false;
 for(let k=0;k<300;k++){
  const st=await p.evaluate(()=>({orb:!!document.querySelector('.qorb:not(.on)'),ok:!!document.querySelector('.qadult:not([hidden]) .qok'),go:(document.querySelector('.qgo.in:not(.gone):not([disabled])')||{}).textContent||'',end:!!document.querySelector('.qcard.end')}));
  if(st.orb){ for(let i=0;i<3;i++){ await p.click('.qorb:not(.on)',{force:true}); await p.waitForTimeout(60);} await p.waitForTimeout(700); continue; }
  if(st.end && /chest/.test(st.go)){ ends=true; break; }
  if(st.end && KK.END.test(st.go)){ ends=true; break; }
  if(await p.$('.qcard.breathe.in:not(.out)') && !breathed){ breathed=true; await p.waitForTimeout(1500); await p.screenshot({path:out+'/heart-breathe-'+W+'.png'}); }
  const tw=await p.$('[data-tw]'); if(tw){ await p.click('[data-tw=""]',{force:true}); await p.waitForTimeout(900); continue; }
  if(st.ok){ reads++; await p.click(reads===5||reads===6?'.qno':'.qok',{force:true}); await p.waitForTimeout(900); continue; }
  if(st.go){ await p.click('.qgo',{force:true}); await p.waitForTimeout(450); continue; }
  await p.waitForTimeout(250); }
 ok(ends, W+': the lesson plays to its end');
 ok(breathed, W+': two slips in a row bring the breathing lantern (once)');
 const pr=await p.evaluate(()=>{ const e=document.querySelector('.qadult:not([hidden]) .qpraise'), r=e&&e.getBoundingClientRect(); return e?{t:e.textContent, fits:r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight}:null; });
 ok(pr && /^Tell him: ".+"$/.test(pr.t) && pr.fits, W+': the grown-up sees one exact thing to praise ('+(pr&&pr.t)+')');
 await p.screenshot({path:out+'/heart-praise-'+W+'.png'});
 ok(/Open the chest/.test(await p.textContent('.qgo')), W+': his 5th lesson passed: a treasure chest to open');
 await p.click('.qgo',{force:true}); await p.waitForSelector('.qcard.chest.in',{timeout:8000}); await p.waitForTimeout(1900);
 const cw=await p.evaluate(()=>{ const q=document.querySelector('.qcard.chest.in'), r=q.getBoundingClientRect(), w=q.querySelector('.qbig').textContent, S=window.__kriah.K.S;
   return {w, fits:r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight, real:KriahCourse.WORDS.some(x=>x.show===w), mine:[...KriahCourse.skillsOf(w)].every(id=>['solid','once'].includes(KriahSystem.state(S,id))), kept:(S.heart.found||[]).some(f=>f.show===w)}; });
 ok(cw.real && cw.mine && cw.kept && cw.fits, W+': inside, a real word he can read, kept in his treasury ('+cw.w+')');
 await p.screenshot({path:out+'/heart-chest-'+W+'.png'});
 await p.waitForSelector('.qgo.in:not(.gone)',{timeout:8000}); await KK.endLesson(p); await p.waitForTimeout(2600);
 ok(!/Welcome back/.test(await p.textContent('.kkguide')), W+': back from the lesson, no second welcome');
 await door(p,'treasury'); await p.waitForSelector('.tiles.jewels',{timeout:15000});
 ok((await p.textContent('#app')).includes(cw.w) && !!await p.$('.chestwords'), W+': the chest word is in his Treasury');
 ok(/Choose your shield/.test(await p.textContent('.myshield')), W+': the Treasury invites him to choose his shield');
 await p.click('.myshield [data-go=shield]'); await p.waitForSelector('.kkshields .shieldbtn',{timeout:5000});
 const nsh=(await p.$$('.kkshields .shieldbtn')).length, shFits=await p.evaluate(()=>{ const r=document.querySelector('.kkshields .tracecard').getBoundingClientRect(); return r.top>=0&&r.bottom<=innerHeight&&r.right<=innerWidth+1; });
 ok(nsh===11 && shFits && !await p.$('[data-sh=moon]'), W+': 11 shields to choose from, all on the screen (the moon waits for its creator)');
 await p.screenshot({path:out+'/heart-shields-'+W+'.png'});
 await p.click('[data-sh=eagle]'); await p.waitForSelector('.myshield',{timeout:8000});
 ok(/eagle/.test(await p.getAttribute('.myshield .kkshield','aria-label')) && await p.evaluate(()=>window.__kriah.K.S.heart.shield)==='eagle', W+': he picked the eagle: it is his shield now');
 if(W<1000) await p.screenshot({path:out+'/heart-treasury-'+W+'.png'});
 // his shelf (WORLD-PLAN 4.5): he taps an earned word, it goes up on his shelf; a tap on the shelf takes it down; it stays after he leaves
 await p.click(`.tile[data-shelf="${cw.w}"]`); await p.waitForTimeout(300);
 const sh1=await p.evaluate(()=>{ const s=document.querySelector('.myshelf'), r=s&&s.getBoundingClientRect(); return s?{n:s.querySelectorAll('.shelfw').length, w:(s.querySelector('.shelfw b')||{}).textContent, slots:s.querySelectorAll('.shelfslot').length, fits:r.left>=0&&r.right<=innerWidth+1, kept:(window.__kriah.K.S.heart.shelf||[]).length}:null; });
 ok(sh1 && sh1.n===1 && sh1.w===cw.w && sh1.slots===4 && sh1.fits && sh1.kept===1, W+': he taps his chest word: it goes up on his shelf (4 places left, fits)');
 if(W<1000) await p.screenshot({path:out+'/heart-shelf-'+W+'.png'});
 await p.click('.myshelf .shelfw'); await p.waitForTimeout(300);
 ok(await p.evaluate(()=>document.querySelectorAll('.myshelf .shelfw').length===0 && !(window.__kriah.K.S.heart.shelf||[]).length), W+': a tap on the shelf takes it down');
 await p.click(`.tile[data-shelf="${cw.w}"]`); await p.waitForTimeout(200);
 ok(await p.evaluate(w=>{ try{ return Object.values(JSON.parse(localStorage.getItem('kriahsite:db')).states).some(s=>((s.heart||{}).shelf||[]).includes(w)); }catch(e){ return false; } }, cw.w), W+': a word put on his shelf is saved at once');
 await p.click('.roomcard [data-go=court]');   /* from a courtyard door, back to the courtyard */ await KK.toCourt(p, 15000); await p.waitForTimeout(1500);
 // his shelf hangs in My palace as his banner; a tap on it opens the Treasury (one door)
 await KK.openDoors(p); await p.click(W>1000?'.kkdoor[data-door=map]':'.kkdock [data-door=map]',{force:true}); await p.waitForSelector('.palace',{timeout:15000});
 const ps=await p.evaluate(()=>{ const s=document.querySelector('.palshelf'), r=s&&s.getBoundingClientRect(); return s?{w:(s.querySelector('b')||{}).textContent, n:s.querySelectorAll('.shelfw').length, fits:r.left>=0&&r.right<=innerWidth+1}:null; });
 ok(ps && ps.n===1 && ps.w===cw.w && ps.fits, W+': My palace shows his shelf as his banner (his word, fits)');
 if(W<1000) await p.screenshot({path:out+'/heart-palace-'+W+'.png'});
 ok(!await p.$('.palace .room.locked[data-room=library]') && !await p.$('.palace .room.locked[data-room=treasury]'), W+': My palace never shows the Library or the Treasury locked (each has its own courtyard door)');
 await p.click('.palshelf'); ok(await p.waitForSelector('.roomcard .myshelf',{timeout:8000}).then(()=>true,()=>false), W+': a tap on the banner opens the Treasury');
 await p.click('.roomcard [data-go=palace]'); await p.waitForSelector('.palace',{timeout:8000}); await p.click('.palace [data-go=court]'); await KK.toCourt(p, 15000); await p.waitForTimeout(1500);
 // the grown-up turns on "Slow and big": the next lesson's letters are bigger
 const size=async()=>p.evaluate(()=>{ const q=document.querySelector('.qcard.in:not(.out) .qbig'); return q?parseFloat(getComputedStyle(q).fontSize):0; });
 await p.evaluate(()=>{ window.__kriah.K.S.withToday={day:Math.floor(Date.now()/864e5), who:'Abba'}; });
 await p.click('.kktop [data-door=grownups]',{force:true}); await p.waitForSelector('[data-go=calm]',{timeout:15000}); await p.click('[data-go=calm]');
 ok(/on/.test(await p.textContent('[data-go=calm]')) && await p.evaluate(()=>document.body.classList.contains('kkcalm')), W+': one tap turns on Slow and big');
 await p.click('[data-go=court]'); await KK.toCourt(p, 20000); await p.waitForTimeout(2500);
 await door(p,'read'); await p.waitForSelector('.qgo.in',{timeout:20000}); await p.click('.qgo',{force:true}); await p.waitForTimeout(1200);
 const big=await size(); const fits=await p.evaluate(()=>{ const q=document.querySelector('.qcard.in:not(.out)'), r=q&&q.getBoundingClientRect(); return !r||(r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight); });
 ok(big>=(W>1000?150:110) && fits, W+': in Slow and big the letters are bigger ('+big+'px) and the card still fits');
 await p.screenshot({path:out+'/heart-calm-'+W+'.png'});
 await p.close();}
ok(!errs.length,'no page errors '+errs.join('|')); await b.close();srv.close(); if(bad){console.log('FAIL');process.exit(1);} console.log('ok   heart plays');})();
