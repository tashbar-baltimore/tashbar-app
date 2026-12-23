// Fix it in the lesson, with memory pictures (THE ONE SYSTEM B7: the old practice's picture fix-it now lives in the course).
// A slip on a beat shows its letter's and its nekudah's pictures, then "slide them together"; a slip on a word shows the picture of
// the first letter he is not solid on yet; a slip on a quiet-Sheva word shows the rule first. At 1366 and 390.
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.env.OUT||require('os').tmpdir();
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):path.join(root,u==='/'?'index.html':u);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}
 r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':f.endsWith('.webp')?'image/webp':f.endsWith('.json')?'application/json':'application/octet-stream'});fs.createReadStream(f).pipe(r);});
const play = async (p, vp, LI, want, mix) => {   // mix: the grown-up taps the look-alike he said (not "Something else")   // plays lesson LI; slips once on the first card that want() picks; returns what the fix card showed
  await p.evaluate(i=>{ const S=window.__kriah.K.S; S.course={at:0, v:2}; S.sys={}; KriahSystem.placeApply(S, i, 1); }, LI);
  await p.click(vp.width>1000?'.kkdoor[data-door=read]':'.kkdock [data-door=read]',{force:true}); await p.waitForSelector('.qgo.in',{timeout:20000});
  let got=null;
  for(let k=0;k<200 && !got;k++){
    const st=await p.evaluate(()=>{ const q=document.querySelector('.qcard.in:not(.out):not(.won)'), b=q&&q.querySelector('.qbig');
      return {cls:q?q.className:'', show:b?b.textContent.replace(/[A-Za-z][A-Za-z' -]*/g,' ').replace(/\s{4,}/g,'   ').trim():'', orb:!!document.querySelector('.qorb:not(.on)'), ok:!!document.querySelector('.qadult:not([hidden]) .qok'), go:(document.querySelector('.qgo.in')||{}).textContent||''}; });
    if(st.orb){ for(let i=0;i<3;i++){ await p.click('.qorb:not(.on)',{force:true}); await p.waitForTimeout(60);} await p.waitForTimeout(700); continue; }
    if(st.ok){ const slip=await p.evaluate(want, st.show);
      await p.click(slip?'.qno':'.qok',{force:true});
      if(slip){ const tw=await p.$(mix?'[data-tw^="TWIN"], [data-tw^="NTWIN"]':'[data-tw=""]'); if(mix && !tw){ await p.waitForTimeout(400); continue; } if(tw) await tw.click({force:true});
        await p.waitForSelector('.qcard.fixit .qsteps, .qadult .qsteps',{timeout:8000}); await p.waitForTimeout(700);
        got=await p.evaluate(()=>{ const c=document.querySelector('.qcard.fixit'), r=c.getBoundingClientRect();
          return {show:c.querySelector('.qbig').textContent.trim(), pics:c.querySelectorAll('.qpeg img, .qpeg svg').length, mix:c.querySelectorAll('.qpeg.qmix figure').length, ring:!!c.querySelector('.qmix figure.qright'), caps:[...c.querySelectorAll('.qmix figcaption')].map(x=>x.textContent), plus:!!c.querySelector('.qplus'), beats:!!c.querySelector('.qbeats'),
            steps:(document.querySelector('.qadult .qsteps')||{}).textContent||'', what:(document.querySelector('.qadult .qwhat')||{}).textContent||'', fits:r.left>=0&&r.right<=innerWidth+1&&r.top>=0&&r.bottom<=innerHeight}; }); }
      else await p.waitForTimeout(800); continue; }
    if(st.go){ if(KK.END.test(st.go)) break; await p.click('.qgo',{force:true}); await p.waitForTimeout(450); continue; }
    await p.waitForTimeout(250); }
  return got; };
const leave = async p => { await p.click('.qx',{force:true}).catch(()=>{}); await KK.toCourt(p, 15000); };   // through a new land's gate first, if there is one (GATE 12-22)
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}),errs=[];
for(const vp of [{width:1366,height:768},{width:390,height:844}]){const p=await b.newPage({viewport:vp, reducedMotion:'reduce'});p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>sessionStorage.setItem('kk:arrived','1'));
 await p.goto('http://localhost:'+srv.address().port+'/');await KK.start(p,'parent');await KK.named(p,'Moshe');await KK.passGate(p);
 // 0. a look-alike he mixes up (Veis read as Chaf on two days): its two-picture card comes before he reads (was the old practice's teach screen)
 await p.evaluate(()=>{ const S=window.__kriah.K.S, Y=KriahSystem, d=Math.floor(Date.now()/864e5); S.course={at:0, v:2}; S.sys={}; Y.placeApply(S, 20, d-3);
   Y.recordItem(S,'ב',false,{day:d-2,kind:'name',code:'TWIN:ב|כ'}); Y.recordItem(S,'ב',false,{day:d-1,kind:'name',code:'TWIN:ב|כ'}); });
 await p.click(vp.width>1000?'.kkdoor[data-door=read]':'.kkdock [data-door=read]',{force:true}); await p.waitForSelector('.qgo.in',{timeout:20000});
 let tw=false, read=false;
 for(let k=0;k<60 && !tw && !read;k++){ tw=!!await p.$('.qcard.in .qtwins'); if(tw) break; read=!!await p.$('.qadult:not([hidden]) .qok'); if(read) break;
   if(await p.$('.qorb:not(.on)')){ for(let i=0;i<3;i++){ await p.click('.qorb:not(.on)',{force:true}); await p.waitForTimeout(60);} await p.waitForTimeout(700); continue; }
   if(await p.$('.qgo.in')){ await p.click('.qgo',{force:true}); await p.waitForTimeout(450); continue; } await p.waitForTimeout(250); }
 ok(tw, vp.width+': Veis slipping and mixed with Chaf: the lesson opens with the Veis / Chaf look-alike card, before he reads');
 if(tw){ ok(/Veis/.test(await p.textContent('.qcard.in .qtwins')) && /Chaf/.test(await p.textContent('.qcard.in .qtwins')), vp.width+': it names Veis and Chaf'); await p.waitForTimeout(500); await p.screenshot({path:out+'/lessonfix-twins-'+vp.width+'.png'}); }
 if(tw){ let q=''; for(let k=0;k<40 && !q;k++){ if(await p.$('.qadult:not([hidden]) .qok')){ q=await p.textContent('.qadult .qwhat'); break; }
     if(await p.$('.qgo.in')){ await p.click('.qgo',{force:true}); await p.waitForTimeout(450); continue; } await p.waitForTimeout(250); }
   ok(/Which one is (Veis|Chaf)\?/.test(q), vp.width+': then a look-alike drill on that pair: '+q.slice(0,60));
   const two=await p.evaluate(()=>{ const c=document.querySelector('.qcard.in:not(.out) .qbig'); return c?c.textContent.trim().split(/\s+/):[]; });
   ok(two.length===2 && two.every(x=>['ב','כ'].includes(x)), vp.width+': the drill card shows Veis and Chaf: '+two.join(' '));
   await p.screenshot({path:out+'/lessonfix-drill-'+vp.width+'.png'}); }
 await leave(p);
 // 1. a beat (one letter with its nekudah)
 const AT = id => { const i = require('../public/course.js').SEQ.findIndex(x=>x.id===id); if(i<0) throw new Error('no lesson '+id); return i; };   // by what it teaches (numbers changed in the 12-20 reorder)
 let g=await play(p, vp, AT('set:b1:2'), s=>{ const C=KriahCourse, sk=[...C.skillsOf(s,'beat')]; return sk.filter(x=>x.startsWith('B:')).length===1 && sk.includes('B:'+C.nfc(s)) && !'אע'.includes(s[0]); });
 ok(!!g, vp.width+': slipped on a beat in a lesson'+(g?' ('+g.show+')':''));
 if(g){ ok(g.pics===2 && g.plus, vp.width+': its fix-it shows 2 memory pictures, letter + nekudah (got '+g.pics+')');
   ok(/Slide them together/.test(g.steps), vp.width+': then "slide them together"'); ok(g.fits, vp.width+': the fix-it card fits');
   await p.screenshot({path:out+'/lessonfix-beat-'+vp.width+'.png'}); }
 await leave(p);
 // 2. a word: the first letter he is not solid on yet
 g=await play(p, vp, AT('set:b1:words'), s=>KriahCourse.clusters(s).length>=2 && !/\s/.test(s));
 ok(!!g, vp.width+': slipped on a word in a lesson'+(g?' ('+g.show+')':''));
 if(g){ ok(g.pics===1 && g.beats, vp.width+': its fix-it shows one letter picture above the beats (got '+g.pics+')');
   ok(/^Point to /.test(g.steps), vp.width+': the first step names that letter: '+g.steps.slice(0,60)); ok(g.fits, vp.width+': the fix-it card fits');
   await p.screenshot({path:out+'/lessonfix-word-'+vp.width+'.png'}); }
 await leave(p);
 // 3. a quiet-Sheva word: the rule first
 g=await play(p, vp, AT('n:sheva2'), s=>[...KriahCourse.skillsOf(s,'real')].includes('RU:sheva2'));
 ok(!!g, vp.width+': slipped on a quiet-Sheva word'+(g?' ('+g.show+')':''));
 if(g){ ok(/^The rule: /.test(g.what), vp.width+': its fix-it shows the rule first: '+g.what.slice(0,70)); ok(g.fits, vp.width+': the fix-it card fits');
   await p.screenshot({path:out+'/lessonfix-rule-'+vp.width+'.png'}); }
 await leave(p);
 // 4. a look-alike mix-up (the grown-up taps the one he said): both memory pictures, the right one ringed, the tell-apart line first
 g=await play(p, vp, 45, s=>KriahCourse.clusters(s).length>=1 && !/\s/.test(s), true);
 ok(!!g, vp.width+': mixed up a look-alike in a lesson'+(g?' ('+g.show+')':''));
 if(g){ ok(g.mix===2 && g.ring, vp.width+': its fix-it shows both memory pictures, the right one ringed ('+g.caps.join(' / ')+')');
   ok(/^He said .+\. Here it is /.test(g.steps), vp.width+': the first step names what he said and what it is: '+g.steps.slice(0,90));
   ok(g.fits, vp.width+': the fix-it card fits'); await p.screenshot({path:out+'/lessonfix-mix-'+vp.width+'.png'}); }
 await p.close(); }
ok(!errs.length,'no page errors '+errs.join('|')); await b.close();srv.close(); if(bad){console.log('FAIL');process.exit(1);} console.log('ok   fix it in the lesson shows the memory pictures and the rule');})();
