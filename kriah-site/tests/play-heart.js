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
 await p.evaluate(()=>{ const S=window.__kriah.K.S, C=KriahCourse, Y=KriahSystem, t=Math.floor(Date.now()/864e5); S.course={at:0, v:2}; S.checkupDone=true; Y.placeApply(S,14,t-10);
   for(const d of [t-10,t-8,t-5]){ for(let i=0;i<14;i++) (C.lesson(i,S,d).check||[]).forEach(it=>Y.recordItem(S,it.show,true,{day:d,kind:it.kind,answer:it.answer})); KriahHeart.visit(S,d); } });
 await KK.adult(p);
 ok(/this month/.test(await p.textContent('.gamebar')) && !/in a row/.test(await p.textContent('#app')), W+': the grown-up sees days this month, never days in a row');
 ok(!!await p.$('[data-go=calm]'), W+': "Slow and big" is one tap on the grown-up page');
 await p.click('[data-go=court]'); await p.waitForSelector('.kkdoor',{timeout:20000}); await p.waitForTimeout(2600);
 const g=await p.textContent('.kkguide'); ok(/Welcome back, Moshe! Your lights stayed on\./.test(g), W+': after missed days the guide welcomes him back ('+g.trim()+')');
 await p.screenshot({path:out+'/heart-welcome-'+W+'.png'});
 await door(p,'read'); await p.waitForSelector('.qgo.in',{timeout:20000}); await p.click('.qgo',{force:true}); await p.waitForTimeout(900);
 ok(/You know these/.test(await p.textContent('.kkguide')), W+': the lesson opens with what he already reads');
 const first=await p.evaluate(()=>{ const q=document.querySelector('.qcard.in:not(.out)'); return q?q.textContent.trim():''; });
 ok(await p.evaluate(f=>{ const S=window.__kriah.K.S, C=KriahCourse, Y=KriahSystem; return [...C.skillsOf(f)].length>0 && [...C.skillsOf(f)].every(id=>['solid','once'].includes(Y.state(S,id))); }, first), W+': the first card is made only of skills he reads ('+first+')');
 await p.screenshot({path:out+'/heart-win-'+W+'.png'});
 let ends=false, reads=0, breathed=false;
 for(let k=0;k<300;k++){
  const st=await p.evaluate(()=>({orb:!!document.querySelector('.qorb:not(.on)'),ok:!!document.querySelector('.qadult:not([hidden]) .qok'),go:(document.querySelector('.qgo.in:not(.gone):not([disabled])')||{}).textContent||'',end:!!document.querySelector('.qcard.end')}));
  if(st.orb){ for(let i=0;i<3;i++){ await p.click('.qorb:not(.on)',{force:true}); await p.waitForTimeout(60);} await p.waitForTimeout(700); continue; }
  if(st.end && /courtyard/.test(st.go)){ ends=true; break; }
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
 await p.click('.qgo',{force:true}); await p.waitForSelector('.kkdoor',{timeout:15000}); await p.waitForTimeout(2600);
 ok(!/Welcome back/.test(await p.textContent('.kkguide')), W+': back from the lesson, no second welcome');
 // the grown-up turns on "Slow and big": the next lesson's letters are bigger
 const size=async()=>p.evaluate(()=>{ const q=document.querySelector('.qcard.in:not(.out) .qbig'); return q?parseFloat(getComputedStyle(q).fontSize):0; });
 await p.evaluate(()=>{ window.__kriah.K.S.withToday={day:Math.floor(Date.now()/864e5), who:'Abba'}; });
 await p.click('.kktop [data-door=grownups]',{force:true}); await p.waitForSelector('[data-go=calm]',{timeout:15000}); await p.click('[data-go=calm]');
 ok(/on/.test(await p.textContent('[data-go=calm]')) && await p.evaluate(()=>document.body.classList.contains('kkcalm')), W+': one tap turns on Slow and big');
 await p.click('[data-go=court]'); await p.waitForSelector('.kkdoor',{timeout:20000}); await p.waitForTimeout(2500);
 await door(p,'read'); await p.waitForSelector('.qgo.in',{timeout:20000}); await p.click('.qgo',{force:true}); await p.waitForTimeout(1200);
 const big=await size(); const fits=await p.evaluate(()=>{ const q=document.querySelector('.qcard.in:not(.out)'), r=q&&q.getBoundingClientRect(); return !r||(r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight); });
 ok(big>=(W>1000?150:110) && fits, W+': in Slow and big the letters are bigger ('+big+'px) and the card still fits');
 await p.screenshot({path:out+'/heart-calm-'+W+'.png'});
 await p.close();}
ok(!errs.length,'no page errors '+errs.join('|')); await b.close();srv.close(); if(bad){console.log('FAIL');process.exit(1);} console.log('ok   heart plays');})();
