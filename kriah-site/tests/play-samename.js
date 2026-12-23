// GATE 12-23: a parent who taps "Add a reader" and types a name already on the account (any spaces or capitals) opens that boy,
// with his record and place: no second copy of him, no second sign-up. 1366 and 390.   node kriah-site/tests/play-samename.js
const T=__dirname+'/', {chromium}=require('playwright'),KK=require(T+'kk.js'),path=require('path'),http=require('http'),fs=require('fs');
const root=path.join(T,'../public'),art=path.join(T,'../../art/sounds');
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):u.startsWith('/lib/')?path.join(T,'../../web/vendor/three',path.basename(u)):path.join(root,u==='/'?'index.html':u);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.webp')?'image/webp':f.endsWith('.json')?'application/json':f.endsWith('.html')?'text/html':'application/octet-stream'});fs.createReadStream(f).pipe(r);});
(async()=>{await new Promise(r=>srv.listen(0,r)); const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}); let bad=0;
for(const vp of (process.env.SIZES||'390x844,360x740,412x915,1366x768').split(',').map(s=>s.split('x').map(Number))){ const [W,H]=vp; const c=await b.newContext({viewport:{width:W,height:H},reducedMotion:'reduce'}), p=await c.newPage();
 await p.addInitScript(()=>sessionStorage.setItem('kk:arrived','1'));
 await p.goto('http://localhost:'+srv.address().port+'/'); await KK.start(p,'parent'); await KK.named(p,'Moshe'); await KK.passGate(p);
 await p.reload(); await p.waitForSelector('[data-kk=add], [data-boy]',{timeout:30000}); await p.waitForTimeout(1200);
 const before=await p.evaluate(async()=>(await window.KriahStore.boys()).map(b=>b.name));
 await p.click('[data-kk=add]',{force:true}); await p.waitForSelector('#bn',{timeout:20000}); await p.fill('#bn',' moshe '); if(await p.$('[data-grade="1"]')) await p.click('[data-grade="1"]'); await p.click('#addb');
 await p.waitForTimeout(4000); const after=await p.evaluate(async()=>(await window.KriahStore.boys()).map(b=>b.name)), where=await p.evaluate(()=>({court:!!document.querySelector('.kkdoor, .kkdock'), mic:!!document.querySelector('#micgo'), start:!!document.querySelector('[data-start]'), h2:(document.querySelector('#app h2')||{}).textContent||''}));
 const good=after.length===before.length && where.court; if(!good) bad++; console.log(good?'ok  ':'FAIL', W, 'readers before', JSON.stringify(before), 'after', JSON.stringify(after), JSON.stringify(where));
 if(process.env.OUT) await p.screenshot({path:`${process.env.OUT}/same-${W}.png`});
 await c.close(); }
await b.close(); srv.close(); process.exit(bad?1:0); })();
