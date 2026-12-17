const KK=require('./kk.js');
/* Fix it now with memory pictures (node kriah-site/tests/play-fixpeg.js [pictures folder]):
   in daily practice a slip on a beat shows the letter's and the nekudah's memory pictures, then "slide them together";
   a slip on a word with a letter he is not solid on yet shows that letter's picture above the word. */
const {chromium}=require('playwright'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ console.log(c?'ok  ':'FAIL',m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.argv[2]||process.env.OUT||require('os').tmpdir();
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):path.join(root,u==='/'?'index.html':u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);return r.end();} r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':f.endsWith('.webp')?'image/webp':f.endsWith('.png')?'image/png':'application/octet-stream'}); r.end(d); }); });
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}),errs=[];
for(const vp of [{width:1366,height:768},{width:390,height:844}]){const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(e.message));
 await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
 await p.goto('http://localhost:'+srv.address().port+'/'); await KK.start(p,'parent'); await KK.named(p,'Moshe');
 await p.waitForFunction(()=>window.__kriah&&window.__kriah.K);
 // he knows his letters, nekudos and most beats; he is done with the checkup
 await p.evaluate(()=>{ const K=window.__kriah.K, d0=Math.floor(Date.now()/864e5)-9; K.S.checkupDone=true;
   K.BANK.filter(i=>['let','nek','beat'].includes(i.step)&&!(i.step==='beat'&&i.parts[0]==='ל')).forEach(i=>{ for(let k=0;k<3;k++) K.record(i.id,true,null,600,d0+k*3,'today'); }); });
 await p.evaluate(()=>{ const g=document.createElement('button'); g.dataset.go='home'; document.getElementById('app').appendChild(g); g.click(); }); await p.waitForSelector('[data-go=today]'); await p.click('[data-go=today]');
 let beat=false, word=false;
 for(let n=0;n<200 && !(beat&&word);n++){
   if(await p.$('#mbgo')){ await p.click('#mbgo'); continue; } if(await p.$('#tdone')){ await p.click('#tdone'); continue; }
   if(await p.$('#fixdone')){ await p.click('#fixdone'); continue; }
   if(!await p.$('[data-a]')){ if(await p.$('.reward')) break; await p.waitForTimeout(150); continue; }
   const it=await p.evaluate(()=>{ const t=document.querySelector('.kid .big'); if(!t) return null; const K=window.__kriah.K, x=K.BANK.find(i=>i.show===t.textContent.trim()); return x&&{step:x.step,parts:x.parts,neks:x.neks}; });
   if(it&&it.step==='beat'&&!['א','ע'].includes(it.parts[0])&&!beat&&await p.$('[data-a=BLEND]')){ await p.click('[data-a=BLEND]'); await p.waitForSelector('#fixdone');
     const n=await p.$$eval('.fix .pegrow .pegcard',x=>x.length); ok(n===2, vp.width+': a slip on a beat shows 2 memory pictures (letter, nekudah), got '+n);
     ok(/Slide them together/.test(await p.textContent('.fixsteps')), vp.width+': then "slide them together"');
     await p.screenshot({path:out+'/fixpeg-beat-'+vp.width+'.png'}); beat=true; continue; }
   if(it&&it.step!=='beat'&&it.parts&&it.parts.length&&!word&&await p.$('[data-a=BLEND]')){
     const nm=await p.evaluate(c=>{ const K=window.__kriah.K; delete K.S.items['L:'+c]; return window.KriahBrain.L[c].n; }, it.parts[0]);   // its first letter is new to him again
     await p.click('[data-a=BLEND]'); await p.waitForSelector('#fixdone');
     ok(await p.$$eval('.fix .pegrow .pegcard',x=>x.length)===1, vp.width+': a slip on a word whose letter '+nm+' is not solid shows its picture');
     ok((await p.textContent('.fixsteps')).includes(nm), vp.width+': the first step names '+nm);
     await p.screenshot({path:out+'/fixpeg-word-'+vp.width+'.png'}); word=true; continue; }
   await p.click('[data-a=RIGHT]'); }
 ok(beat, vp.width+': met a beat in practice'); ok(word, vp.width+': met a word in practice');
 // a rule step: he has finished every step below the quiet Sheva; a slip on a quiet-Sheva word shows the rule first
 await p.evaluate(()=>{ const K=window.__kriah.K, d=Math.floor(Date.now()/864e5)-40; K.S.items={};
   K.BANK.filter(i=>['ear','let','nek','beat','two','closed','sheva','long','siddur'].includes(i.step)).forEach(i=>{ for(let k=0;k<4;k++) K.record(i.id,true,null,600,d+k*9,'today'); });
   const g=document.createElement('button'); g.dataset.go='today'; document.getElementById('app').appendChild(g); g.click(); });
 let rule=false;
 for(let n=0;n<200&&!rule;n++){
   if(await p.$('#mbgo')){ await p.click('#mbgo'); continue; } if(await p.$('#tdone')){ await p.click('#tdone'); continue; }
   if(await p.$('#fixdone')){ await p.click('#fixdone'); continue; }
   if(!await p.$('[data-a]')){ if(await p.$('.reward')) break; await p.waitForTimeout(150); continue; }
   const st=await p.evaluate(()=>{ const t=document.querySelector('.kid .big'); const K=window.__kriah.K, x=t&&K.BANK.find(i=>i.show===t.textContent.trim()); return x&&x.step; });
   if(st==='sheva2'&&await p.$('[data-a=BLEND]')){ await p.click('[data-a=BLEND]'); await p.waitForSelector('#fixdone');
     ok(/The rule: A Sheva right after a short sound/.test(await p.textContent('.fixsteps')), vp.width+': a slip on a quiet-Sheva word shows the rule');
     const box=await p.$eval('#fixdone',e=>{ const r=e.getBoundingClientRect(); return r.bottom; }); ok(box<=vp.height+2, vp.width+': the gold button is on the screen ('+Math.round(box)+')');
     await p.screenshot({path:out+'/fixpeg-rule-'+vp.width+'.png'}); rule=true; continue; }
   await p.click('[data-a=RIGHT]'); }
 ok(rule, vp.width+': met a quiet-Sheva word in practice');
 await p.close(); }
ok(!errs.length,'no errors in the console '+errs.join('|')); await b.close(); srv.close(); process.exit(bad?1:0); })();
