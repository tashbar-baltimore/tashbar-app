const KK=require('./kk.js');
/* Catch from his own mix-ups (node kriah-site/tests/play-catch.js [pictures folder]): a boy who mixes up Kometz and Pasach
   more than any letters gets a Catch round of מָ and מַ; a boy who mixes up Beis and Kaf gets בּ and כּ. */
const {chromium}=require('playwright'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ console.log(c?'ok  ':'FAIL',m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.argv[2]||process.env.OUT||require('os').tmpdir();
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):path.join(root,u==='/'?'index.html':u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);return r.end();} r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':f.endsWith('.webp')?'image/webp':f.endsWith('.png')?'image/png':'application/octet-stream'}); r.end(d); }); });
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}),errs=[];
for(const vp of [{width:1366,height:768},{width:390,height:844}]){const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(e.message));
 await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
 await p.goto('http://localhost:'+srv.address().port+'/'); await KK.start(p,'parent'); await KK.named(p,'Moshe'); await KK.passGate(p);
 await p.waitForFunction(()=>window.__kriah&&window.__kriah.K);
 for(const [code,want,other] of [['NTWIN:kometz|pasach','מָ','מַ'],['TWIN:בּ|כּ','בּ','כּ']]){
   await p.evaluate(c=>{ const K=window.__kriah.K, d=Math.floor(Date.now()/864e5); K.S.items={}; K.S.catches=[]; const C=window.KriahCourse, S=K.S; let x=0; while(x<C.SEQ.length-1 && !C.knownAfter(x).has('chirik')) x++; S.course={at:0, v:2}; window.KriahSystem.placeApply(S, x+1, 1);   /* the one system: he is past the lessons that taught these (Chirik and every letter) */
     const it=K.BANK.find(i=>i.step==='beat'); for(let k=0;k<4;k++) K.record(it.id,false,c,900,d-1,'today');
   }, code); await KK.garden(p,'catch');   // the way a boy comes to Catch: the courtyard, the garden, the plaque
   await p.waitForSelector('.catch .want'); const w=(await p.textContent('.want')).trim(), o=(await p.textContent('.not')).trim();
   ok(w===want&&o===other, vp.width+': '+code+' gives Catch every '+want+' not '+other+' (got '+w+' / '+o+')');
   if(code.startsWith('N')) ok(/Kometz/.test(await p.textContent('.cue')), vp.width+': the hint names Kometz');
   await p.waitForSelector('.orb'); await p.screenshot({path:out+'/catch-'+(code[0]==='N'?'nek':'let')+'-'+vp.width+'.png'});
   await p.click('.catch [data-go=home]'); await p.waitForSelector('.kkdoor',{timeout:20000}); }
 // two mix-ups take turns: Kometz/Pasach (more) first, then after two rounds Beis/Kaf
 for(const [done,want] of [[0,'מָ'],[1,'מַ'],[2,'בּ'],[4,'מָ']]){
   await p.evaluate(n=>{ const K=window.__kriah.K, d=Math.floor(Date.now()/864e5); K.S.items={}; K.S.catches=Array.from({length:n},()=>({day:d,pair:'x|y',hit:1,miss:0,lost:0})); const C=window.KriahCourse, S=K.S; let x=0; while(x<C.SEQ.length-1 && !C.knownAfter(x).has('chirik')) x++; S.course={at:0, v:2}; window.KriahSystem.placeApply(S, x+1, 1);   /* the one system: he is past the lessons that taught these (Chirik and every letter) */
     const its=K.BANK.filter(i=>i.step==='beat'); for(let k=0;k<4;k++) K.record(its[0].id,false,'NTWIN:kometz|pasach',900,d-1,'today');
     for(let k=0;k<2;k++) K.record(its[1].id,false,'TWIN:בּ|כּ',900,d-1,'today');
   }, done); await KK.garden(p,'catch');
   await p.waitForSelector('.catch .want'); const w=(await p.textContent('.want')).trim();
   ok(w===want, vp.width+': after '+done+' rounds Catch asks for '+want+' (got '+w+')');
   await p.click('.catch [data-go=home]'); await p.waitForSelector('.kkdoor',{timeout:20000}); }
 await p.close(); }
ok(!errs.length,'no errors in the console '+errs.join('|')); await b.close(); srv.close(); process.exit(bad?1:0); })();
