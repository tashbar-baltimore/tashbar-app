const KK=require('./kk.js');
/* "Which picture?" with nekudos (node kriah-site/tests/play-pegnek.js [pictures folder]): a boy who has met letters and nekudos
   gets nekudah questions too, and a nekudah is asked only among nekudah pictures (look-alikes first), never among letters. */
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
 await p.evaluate(()=>{ const K=window.__kriah.K, d=Math.floor(Date.now()/864e5)-2; const C=window.KriahCourse, S=K.S; let x=0; while(x<C.SEQ.length-1 && !C.knownAfter(x).has('chirik')) x++; S.course={at:0, v:2}; window.KriahSystem.placeApply(S, x+1, 1);   /* the one system: he is past the lessons that taught these (Chirik and every letter) */
   K.BANK.filter(i=>i.step==='let'||['kometz','pasach','segol','tzeirei','chirik'].includes(i.neks[0])&&i.step==='nek').forEach(i=>K.record(i.id,true,null,700,d,'today'));
   }); await KK.garden(p,'pegs');   // the way a boy comes: courtyard, garden, "Which picture?"
 const NEKS=['Kometz','Pasach','Segol','Tzeirei','Chirik','Cholam','Kubutz','Shuruk']; let nq=0, shot=false;
 for(let q=0;q<20;q++){ await p.waitForSelector('.pegq .pchoice:not([disabled]), .reward'); if(await p.$('.reward')) break;   // a missed one comes back at the end (HoS 2026-12-18), so a round can be longer than 8
   if(q===1) ok(!await p.$('.kkhand'), vp.width+': the showing hand ended with round 1 (it does not stay to catch his next tap)');   // FIX-PROMPT GATE 4
   const big=(await p.textContent('.pegq .big')).trim(), isNek=big.length>1 && big[0]==='מ'; if(isNek) nq++;
   if(isNek&&!shot){ await p.screenshot({path:out+'/pegnek-'+vp.width+'.png'}); shot=true; }
   const k=await p.$$('.pchoice'); const names=[];
   for(const c of k){ if(await c.isDisabled()) continue; await c.click(); await p.waitForTimeout(120);
     if(await p.$('.pchoice.right')) break; const t=await p.textContent('.bhint'); const m=t.match(/That one is (\S+)\./); if(m) names.push(m[1]); }
   if(names.length) ok(names.every(x=>NEKS.includes(x))===isNek, vp.width+': question '+(q+1)+' ('+(isNek?'nekudah':'letter')+') offered only '+(isNek?'nekudah':'letter')+' pictures: '+names.join(', '));
   await p.waitForTimeout(1700); }
 ok(nq>=1, vp.width+': '+nq+' nekudah questions in the round');
 await p.waitForSelector('.reward'); ok(true, vp.width+': the round ends with stars');
 // his mix-ups come first: a boy who mixes up two look-alike letters gets those two as the first questions
 const pr=await p.evaluate(()=>{ const K=window.__kriah.K, B=window.KriahBrain, d=Math.floor(Date.now()/864e5)-1;
   const L=K.BANK.filter(i=>i.step==='let').map(i=>i.parts[0]||i.show), c=L.find(x=>B.twinsOf(x).some(t=>L.includes(t.o)&&t.o!==x)), o=B.twinsOf(c).find(t=>L.includes(t.o)).o;
   const it=K.BANK.find(i=>i.step==='beat'); for(let k=0;k<3;k++) K.record(it.id,false,'TWIN:'+B.key(c,o),900,d,'today');
   return [c,o]; }); await p.click('.reward [data-go=pegs]');   // "Play again"
 const firsts=[];
 for(let q=0;q<2;q++){ await p.waitForSelector('.pegq .pchoice:not([disabled])'); firsts.push((await p.textContent('.pegq .big')).trim());
   for(const c of await p.$$('.pchoice')){ if(await c.isDisabled()) continue; await c.click(); await p.waitForTimeout(120); if(await p.$('.pchoice.right')) break; }
   await p.waitForTimeout(1700); }
 ok(firsts.every(x=>pr.includes(x)), vp.width+': his mix-up '+pr.join(' / ')+' comes first (got '+firsts.join(', ')+')');
 await p.click('.pegq [data-go=home]');
 // THE ONE SYSTEM (seat THE WARM-UP GARDEN): a letter slipping in his one record comes first of all, before his mix-ups
 const sl=await p.evaluate(pr=>{ const K=window.__kriah.K, C=window.KriahCourse, L=K.BANK.filter(i=>i.step==='let').map(i=>i.parts[0]||i.show).filter(x=>!pr.includes(x));
   const x=L[Math.floor(L.length/2)]; K.S.sys.r[C.sid(x)]=[[1,true,0,'l'],[2,false,0,'l'],[3,false,0,'l']]; return x; }, pr);
 await KK.garden(p,'pegs'); await p.waitForSelector('.pegq .pchoice:not([disabled])');
 { const f=(await p.textContent('.pegq .big')).trim(); ok(f===sl, vp.width+': his slipping letter '+sl+' comes first (got '+f+')'); }
 await p.click('.pegq [data-go=home]');
 await p.close(); }
ok(!errs.length,'no errors in the console '+errs.join('|')); await b.close(); srv.close(); process.exit(bad?1:0); })();
