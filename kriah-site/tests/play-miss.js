const KK=require('./kk.js');
/* A miss is never more fun than a right answer (HoS 2026-12-18: "it can't be funner to mess up ... it almost incentivizes them to put the
   wrong answer in on purpose"). node kriah-site/tests/play-miss.js: in the one-minute race, 10 Wrong in a row must be slower than 10 Right
   (each miss rests the buttons on his clock and gives the same one again) and duller (no sparks, nothing flies); in Catch a wrong tap gives one back. */
const {chromium}=require('playwright'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ console.log(c?'ok  ':'FAIL',m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds');
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):path.join(root,u==='/'?'index.html':u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);return r.end();} r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':f.endsWith('.webp')?'image/webp':f.endsWith('.png')?'image/png':'application/octet-stream'}); r.end(d); }); });
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}),errs=[];
for(const vp of [{width:1366,height:768},{width:390,height:844}]){const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(e.message));
 await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
 await p.goto('http://localhost:'+srv.address().port+'/'); await KK.start(p,'parent'); await KK.named(p,'Moshe'); await KK.passGate(p);
 await p.waitForFunction(()=>window.__kriah&&window.__kriah.K);
 await p.evaluate(()=>{ const K=window.__kriah.K, d=Math.floor(Date.now()/864e5)-2, C=window.KriahCourse, S=K.S; let x=0; while(x<C.SEQ.length-1 && !C.knownAfter(x).has('chirik')) x++; S.course={at:0, v:2}; window.KriahSystem.placeApply(S, x+1, 1);
   K.BANK.filter(i=>i.step==='let'||i.step==='nek'&&['kometz','pasach','segol','tzeirei','chirik'].includes(i.neks[0])).forEach(i=>K.record(i.id,true,null,700,d,'today'));
   S.races=[{day:'x',right:1},{day:'x',right:1},{day:'x',right:1}]; });   // past his first 3 races: no hand, the clock starts at once
 await KK.garden(p,'race'); await p.waitForSelector('#r0');
 await p.evaluate(()=>{ window.__fx=0; new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{ if(n.nodeType===1&&(n.classList.contains('spark')||n.classList.contains('ghost'))) window.__fx++; }))).observe(document.body,{childList:true}); });
 const ten=async id=>{ await p.evaluate(()=>window.__fx=0); const t0=Date.now(), words=[];
   for(let k=0;k<10;k++){ await p.waitForSelector(id+':not([disabled])'); words.push((await p.textContent('.kid .big')).trim()); await p.click(id); if(k===0&&process.env.OUT){ await p.waitForTimeout(250); await p.screenshot({path:process.env.OUT+'/miss-'+id.slice(1)+'-'+vp.width+'.png'}); } }
   await p.waitForTimeout(900); return {ms:Date.now()-t0, fx:await p.evaluate(()=>window.__fx), words}; };
 const W=await ten('#r0'), R=await ten('#r1');
 ok(W.ms > R.ms+4000, vp.width+`: 10 Wrong took ${W.ms} ms, 10 Right ${R.ms} ms (a miss costs him time)`);
 ok(W.fx===0 && R.fx>=10, vp.width+`: a miss shows nothing flying (${W.fx}), a right answer is the show (${R.fx} sparks and gold letters)`);
 ok(W.words.every((w,k)=>k%2===0||w===W.words[k-1]), vp.width+': after a miss he reads the same one again: '+W.words.join(' '));
 await p.click('[data-go=home]',{force:true}).catch(()=>{});
 // Catch: a wrong tap gives one caught letter back
 const c=await p.evaluate(()=>new Promise(res=>{ const app=document.getElementById('app'), St=window.KriahStage; const g=St.catchGame(app,['ב','כ'],'',()=>{},{});
   let caught=0, after=null; const t=setInterval(()=>{ const want=app.querySelector('.orb[data-w="1"]:not([data-done])'), not=app.querySelector('.orb[data-w=""]:not([data-done])');
     if(caught<2&&want){ want.click(); caught++; } else if(caught>=2&&not&&after===null){ not.click(); after=''; clearInterval(t); setTimeout(()=>{ g.stop(); res({after:document.querySelector('#chest b').textContent}); }, 1000); } }, 150); setTimeout(()=>{ clearInterval(t); g.stop(); res({after:'timeout'}); }, 20000); }));
 ok(c.after==='1', vp.width+': in Catch, 2 caught then a wrong tap leaves 1 in the chest (got '+c.after+')');
 await p.close(); }
ok(!errs.length, 'no errors in the console '+errs.slice(0,3).join(' | '));
await b.close(); srv.close(); process.exit(bad?1:0); })();
