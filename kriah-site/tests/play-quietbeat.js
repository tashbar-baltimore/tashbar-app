/* Fix it now for a quiet letter (node kriah-site/tests/play-quietbeat.js [pictures folder]):
   a slip on a beat whose letter is quiet (אָ, עִ) says only the nekudah, with the nekudah's memory picture,
   never "say each beat ... slide them together" (seat CHECK). */
const {chromium}=require('playwright'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ console.log(c?'ok  ':'FAIL',m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.argv[2]||process.env.OUT||require('os').tmpdir();
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):path.join(root,u==='/'?'index.html':u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);return r.end();} r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':f.endsWith('.webp')?'image/webp':f.endsWith('.png')?'image/png':'application/octet-stream'}); r.end(d); }); });
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch(),errs=[];
for(const vp of [{width:1366,height:768},{width:390,height:844}]){const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(e.message));
 await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
 await p.goto('http://localhost:'+srv.address().port+'/'); await p.waitForSelector('#bn'); await p.fill('#bn','Moshe'); await p.click('#addb');
 await p.waitForFunction(()=>window.__kriah&&window.__kriah.K);
 // he knows his letters, nekudos and beats; only the beats with a quiet letter (א, ע) are due today
 await p.evaluate(()=>{ const K=window.__kriah.K, d0=Math.floor(Date.now()/864e5)-9; K.S.checkupDone=true;
   K.BANK.filter(i=>['let','nek','beat'].includes(i.step)).forEach(i=>{ for(let k=0;k<3;k++) K.record(i.id,true,null,600,d0+k*3,'today'); K.S.items[i.id].due = (i.step==='beat'&&['א','ע'].includes(i.parts[0])) ? d0 : d0+999; }); });
 await p.evaluate(()=>{ const g=document.createElement('button'); g.dataset.go='home'; document.getElementById('app').appendChild(g); g.click(); }); await p.waitForSelector('[data-go=today]'); await p.click('[data-go=today]');
 let seen=false;
 for(let n=0;n<80 && !seen;n++){
   if(await p.$('#mbgo')){ await p.click('#mbgo'); continue; } if(await p.$('#tdone')){ await p.click('#tdone'); continue; }
   if(await p.$('#fixdone')){ await p.click('#fixdone'); continue; }
   if(!await p.$('[data-a]')){ if(await p.$('.reward')) break; await p.waitForTimeout(150); continue; }
   const it=await p.evaluate(()=>{ const t=document.querySelector('.kid .big'); if(!t) return null; const x=window.__kriah.K.BANK.find(i=>i.show===t.textContent.trim()); return x&&{step:x.step,parts:x.parts,say:x.say}; });
   if(it&&it.step==='beat'&&['א','ע'].includes(it.parts[0])&&await p.$('[data-a=STUCK]')){ await p.click('[data-a=STUCK]'); await p.waitForSelector('#fixdone');
     const t=await p.textContent('.fixsteps'); ok(/This letter is quiet/.test(t) && t.includes('"'+it.say+'"'), vp.width+': a quiet-letter beat says only the nekudah ('+it.say+')');
     ok(!/Slide them together/.test(t), vp.width+': and never "slide them together"');
     ok(await p.$$eval('.fix .pegcard',x=>x.length)===1, vp.width+': with the nekudah\'s memory picture');
     await p.screenshot({path:out+'/quietbeat-'+vp.width+'.png'}); seen=true; continue; }
   if(process.env.DBG) console.log('saw', JSON.stringify(it)); await p.click('[data-a=RIGHT]'); }
 ok(seen, vp.width+': met a quiet-letter beat in practice');
 await p.close(); }
ok(!errs.length,'no errors in the console '+errs.join('|')); await b.close(); srv.close(); process.exit(bad?1:0); })();
