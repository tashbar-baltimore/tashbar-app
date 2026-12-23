// The course (COURSE-PLAN.md): a boy plays a whole lesson inside the kingdom, at Chromebook and phone size.
// Checks: the lesson opens in its castle, the new letter is met (3 lights), the model joins, he reads, a slip turns into "fix it",
// right answers fill his chest, the end shows stars, and passing moves him to the next lesson.
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.env.OUT||require('os').tmpdir();
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):path.join(root,u==='/'?'index.html':u);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':f.endsWith('.webp')?'image/webp':'text/html'});fs.createReadStream(f).pipe(r);});
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}),errs=[];
for(const vp of [{width:1366,height:768},{width:390,height:844}]){const p=await b.newPage({viewport:vp, reducedMotion:'reduce'});p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n').slice(1,3).join(' ')));
 await p.addInitScript(()=>sessionStorage.setItem('kk:arrived','1'));
 await p.goto('http://localhost:'+srv.address().port+'/');await KK.start(p,'parent');await KK.named(p,'Moshe');await KK.passGate(p);
 const LI = vp.width>1000 ? 0 : await p.evaluate(()=>KriahCourse.SEQ.reduce((e,x,i)=>x.u===0?i:e,-1));   // 390: the last lesson of the first land (its check), so the land ends
 const NEXT = await p.evaluate(i=>KriahCourse.SEQ[i+1].t, LI), BEATS = await p.evaluate(()=>(KriahCourse.SEQ[0].beats||[]).length);
 await p.evaluate(i=>{ window.__kriah.K.S.course={at:0, v:2}; if(i) KriahSystem.placeApply(window.__kriah.K.S, i, 1); }, LI);   // placed there (THE ONE SYSTEM: what comes before counts as read right once)   // 1366: Alef, Beis and Kometz (the first lesson); 390: the Fortress gate (the end of a land)
 await p.click(vp.width>1000?'.kkdoor[data-door=read]':'.kkdock [data-door=read]',{force:true});
 await p.waitForSelector('.qgo.in',{timeout:20000}); ok(/Fortress/i.test(await p.textContent('.qbanner')), vp.width+': the lesson opens in its castle');
 const seen=new Set(); let slipped=false, twin='', slips=0, chest=0, reads=0;
 for(let k=0;k<300;k++){
  const st=await p.evaluate(()=>{const q=document.querySelector('.qcard.in:not(.out):not(.won)'),r=q&&q.getBoundingClientRect();return {cls:q?q.className:'',orb:!!document.querySelector('.qorb:not(.on)'),ok:!!document.querySelector('.qadult:not([hidden]) .qok'),go:document.querySelector('.qgo.in:not([disabled])')?document.querySelector('.qgo').textContent:'',
   fits:!r||(r.left>=0&&r.right<=innerWidth+1&&r.top>=0&&r.bottom<=innerHeight)}});
  st.cls.split(' ').forEach(c=>seen.add(c)); if(!st.fits) seen.add('OFFSCREEN');
  if(st.orb){ for(let i=0;i<3;i++){ await p.click('.qorb:not(.on)',{force:true}); await p.waitForTimeout(60);} await p.waitForTimeout(700); continue; }
  const tw=await p.$('[data-tw]:not([data-tw=""])'); if(tw){ if(!twin) await p.screenshot({path:out+'/course-twin-'+vp.width+'.png'}); twin=await tw.getAttribute('data-tw'); await tw.click({force:true}); await p.waitForTimeout(900); continue; }
  if(st.ok){ reads++; const no=(!slipped&&reads===3)||(slipped&&!twin&&slips<4&&reads%4===0&&!/check/.test(st.cls)); await p.click(no?'.qno':'.qok',{force:true}); if(no){ slipped=true; slips++; } await p.waitForTimeout(no?900:850); continue; }
  if(st.go){ if(KK.END.test(st.go)) break; await p.click('.qgo',{force:true}); await p.waitForTimeout(450); continue; }
  await p.waitForTimeout(250); }
 chest=+(await p.textContent('.qchest b'));
 if(vp.width<1000) await p.screenshot({path:out+'/course-end-'+vp.width+'.png'});
 if(LI===0) ok(seen.has('meet')&&(BEATS===0||seen.has('model')), vp.width+': he meets the new letters'+(BEATS?' and watches them join':' (lesson 1 is letters only, the 12-20 plan)'));
 else if(await p.$('.kkroompic')){ await p.waitForSelector('.kkroompic .kkrp.glory.in',{timeout:10000}).catch(()=>{}); const et=await p.textContent('.qcard.end');   // the painted room (rooms.json): GLORY takes the castle's place indoors (ROOMS-STAGE)
   ok(!!await p.$('.kkroompic .kkrp.glory.in') && !await p.$('.kkroompic .kkrl:not(.on)') && /is yours/.test(et) && /Every light in your room is on/.test(et), vp.width+': the end of a land: every light in his room is on (GLORY) and it is his'); }
 else ok(!!await p.$('.qcastle.in') && /is yours/.test(await p.textContent('.qcard.end')), vp.width+': the end of a land: the castle opens and it is his');
 ok(seen.has('fixit'), vp.width+': a slip turns into "fix it" right away');
 ok(seen.has('check')&&seen.has('end'), vp.width+': the check, then the end with stars');
 ok(!seen.has('OFFSCREEN'), vp.width+': every card fits on the screen');
 ok(chest>=4, vp.width+': right answers fill his chest ('+chest+')');
 ok((await p.$$('.qstars i.on')).length>=2, vp.width+': stars at the end');
 ok(await p.evaluate(()=>Object.values(window.__kriah.K.S.items).some(x=>x.h.some(h=>h.mode==='course'))), vp.width+': his lesson answers reach the gap finder');
 if(twin) ok(await p.evaluate(c=>{ const r=(window.__kriah.K.S.sys||{}).r||{}, ls=c.slice(5).split('|').map(x=>'L:'+x); return ls.some(id=>(r[id]||[]).some(x=>!x[1])); }, twin), vp.width+': the grown-up taps which look-alike he said, and his record has the slip on that letter ('+twin+')');
 ok(await p.evaluate(()=>{ const r=(window.__kriah.K.S.sys||{}).r||{}; return Object.values(r).some(h=>h.some(x=>x[3]==='l')); }), vp.width+': every read goes into his one record per skill (THE ONE SYSTEM)');
 ok(await p.evaluate(()=>window.__kriah.K.S.course.at)===LI+1, vp.width+': passing moves him to the next lesson');
 await KK.endLesson(p);
 { const gd=(await p.textContent(vp.width>1000?'.kkdoor[data-door=read]':'.kkdock [data-door=read]')).replace(/\s+/g,' '); ok(gd.includes(NEXT), vp.width+': the golden door now names the next lesson ('+NEXT+')'); }
 if(LI===14){   // the Treasury shows the castles he won
  await p.click('.kkdock [data-door=treasury]',{force:true}); await p.waitForSelector('.tiles.jewels',{timeout:15000});
  ok(/Castles won: 2 of 9/.test(await p.textContent('#app')) && (await p.$$('.tile.jw')).length>=12, vp.width+': the Treasury shows his castles first, and the letters he learned shine ('+(await p.$$('.tile.jw')).length+')');
  await p.screenshot({path:out+'/course-treasury-'+vp.width+'.png'}); }
 if(LI===0){   // the Library shelf has the memory pictures of what he met in the lesson
  await p.click(vp.width>1000?'.kkdoor[data-door=library]':'.kkdock [data-door=library]',{force:true}); await p.waitForSelector('.pegshelf',{timeout:15000});
  ok((await p.$$('.pegmini')).length>=2, vp.width+': the Library shelf shows Alef and Beis after the lesson ('+(await p.$$('.pegmini')).length+')');
  await p.click('.roomcard [data-go=court]');   /* from a courtyard door, back to the courtyard */ await KK.toCourt(p, 15000); }
 if(vp.width>1000){   // finishing a land raises his rank: the courtyard celebrates
  await p.click('.kkdoor[data-door=read]',{force:true}); await p.waitForSelector('.qx',{timeout:20000}); await p.waitForTimeout(800);
  await p.evaluate(()=>{ window.__kriah.K.S.course.at=35; }); await p.click('.qx',{force:true}); await KK.toCourt(p, 15000); await p.waitForTimeout(2500);
  ok(/now a Gatekeeper/.test(await p.textContent('.kkguide')), vp.width+': a finished land makes him a Gatekeeper, and the courtyard says so');
  await p.screenshot({path:out+'/course-rank-'+vp.width+'.png'}); }
 await p.close();}
ok(!errs.length,'no page errors '+errs.join('|')); await b.close();srv.close(); if(bad){console.log('FAIL');process.exit(1);} console.log('ok   the course plays');})();
