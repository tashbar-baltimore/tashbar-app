/* "Which picture?" with nekudos (node kriah-site/tests/play-pegnek.js [pictures folder]): a boy who has met letters and nekudos
   gets nekudah questions too, and a nekudah is asked only among nekudah pictures (look-alikes first), never among letters. */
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
 await p.evaluate(()=>{ const K=window.__kriah.K, d=Math.floor(Date.now()/864e5)-2;
   K.BANK.filter(i=>i.step==='let'||['kometz','pasach','segol','tzeirei','chirik'].includes(i.neks[0])&&i.step==='nek').forEach(i=>K.record(i.id,true,null,700,d,'today'));
   const g=document.createElement('button'); g.dataset.go='pegs'; document.getElementById('app').appendChild(g); g.click(); });
 const NEKS=['Kometz','Pasach','Segol','Tzeirei','Chirik','Cholam','Kubutz','Shuruk']; let nq=0, shot=false;
 for(let q=0;q<8;q++){ await p.waitForSelector('.pegq .pchoice:not([disabled])');
   const big=(await p.textContent('.pegq .big')).trim(), isNek=big.length>1 && big[0]==='מ'; if(isNek) nq++;
   if(isNek&&!shot){ await p.screenshot({path:out+'/pegnek-'+vp.width+'.png'}); shot=true; }
   const k=await p.$$('.pchoice'); const names=[];
   for(const c of k){ if(await c.isDisabled()) continue; await c.click(); await p.waitForTimeout(120);
     if(await p.$('.pchoice.right')) break; const t=await p.textContent('.bhint'); const m=t.match(/That one is (\S+)\./); if(m) names.push(m[1]); }
   if(names.length) ok(names.every(x=>NEKS.includes(x))===isNek, vp.width+': question '+(q+1)+' ('+(isNek?'nekudah':'letter')+') offered only '+(isNek?'nekudah':'letter')+' pictures: '+names.join(', '));
   await p.waitForTimeout(1700); }
 ok(nq>=1, vp.width+': '+nq+' nekudah questions in the round');
 await p.waitForSelector('.reward'); ok(true, vp.width+': the round ends with stars');
 await p.close(); }
ok(!errs.length,'no errors in the console '+errs.join('|')); await b.close(); srv.close(); process.exit(bad?1:0); })();
