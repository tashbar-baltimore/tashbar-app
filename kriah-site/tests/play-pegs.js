const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.env.OUT||require('os').tmpdir();
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):path.join(root,u==='/'?'index.html':u);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':f.endsWith('.webp')?'image/webp':'text/html'});fs.createReadStream(f).pipe(r);});
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}),errs=[];
for(const vp of [{width:1366,height:768},{width:390,height:844}]){const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(e.message));
await p.route(/fonts\.(googleapis|gstatic)/,r=>r.continue());
await p.goto('http://localhost:'+srv.address().port+'/');await KK.start(p,'parent');await KK.named(p,'Moshe'); await KK.adult(p);await p.click('[data-go=check]');await p.click('#fgo');await KK.place(p);
const run=async()=>{for(let n=0;n<300;n++){ if(await p.$('.pegcard')) return 'peg'; if(await p.$('#mbgo')){await p.click('#mbgo');continue;} if(await p.$('#tdone')){await p.click('#tdone');continue;} if(!await p.$('[data-a=RIGHT]'))return 'end';
 const big=await p.$('.big'),t=big?(await big.textContent()).trim():''; if((t==='ב'||t==='כ')&&await p.$('[data-a=TW]')){await p.click('[data-a=TW]');const c=await p.$('[data-c^="TWIN:"]');if(c)await c.click();} else await p.click('[data-a=RIGHT]');}};
await run(); await p.evaluate(()=>{ const K=window.__kriah.K, B=window.KriahBrain, d0=Math.floor(Date.now()/864e5)-3;
  for(let d=0;d<3;d++) K.BANK.filter(i=>i.step==='let').forEach(i=>{ const tw=(i.show==='ב'||i.show==='כ'); K.record(i.id,!tw,tw?'TWIN:'+B.key(i.parts[0],i.show==='ב'?'כ':'ב'):null,900,d0+d,'today'); }); });
await p.click('[data-go=home], [data-go=court]'); await KK.adult(p); await p.click('[data-go=today]'); const r=await run(); console.log(vp.width,'teach screen:',r); if(r!=='peg') bad++;
if(r==='peg'){ await p.waitForTimeout(700); await p.screenshot({path:out+'/peg-teach-'+vp.width+'.png',fullPage:true}); }
await p.close();}
console.log('errors',errs.length,errs.join('|'));await b.close();srv.close(); if(bad||errs.length){console.log('FAIL');process.exit(1);} console.log('ok   peg teaching shows for look-alikes');})();
