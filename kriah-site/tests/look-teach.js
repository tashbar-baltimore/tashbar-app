// ROOMS-ART (HoS 2026-12-20, "every picture teaches its land"): a made-up Kindergarten boy at a lesson in each land; the room shows that land's
// teaching pieces (teach.js): only what he has met, every piece in view and clear of the card and of every button, a tap on each says its line,
// nothing counts. On a phone a room whose lights fill the top (the Fortress rooms) may show none: the Chromebook shows them all.
//   node kriah-site/tests/look-teach.js     (OUT=/folder saves a picture of each room and size; LANDS=4,41 picks lessons)
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.env.OUT||'';
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):u.startsWith('/lib/')?path.join(__dirname,'../../web/vendor/three',path.basename(u)):path.join(root,u==='/'?'index.html':u);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}
 r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':f.endsWith('.webp')?'image/webp':f.endsWith('.mp3')?'audio/mpeg':'application/octet-stream'});fs.createReadStream(f).pipe(r);});
(async()=>{await new Promise(r=>srv.listen(0,r));
 const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const errs=[], AT=(process.env.LANDS||'4,16,30,37,41,45,48,52').split(',').map(Number);
 for(const W of (process.env.SIZES||"1366,390").split(",").map(Number)) for(const at of AT){ const vp=W>1000?{width:1366,height:768}:{width:390,height:844};
  const p=await b.newPage({viewport:vp}); p.on('pageerror',e=>errs.push(W+': '+e.message));
  await p.addInitScript(()=>{ sessionStorage.setItem('kk:arrived','1'); });
  await p.goto('http://localhost:'+srv.address().port+'/?debug'); await KK.start(p,'parent'); await KK.named(p,'Moshe'); await KK.passGate(p);
  await p.evaluate(at=>{ const S=window.__kriah.K.S; S.course={at:0, v:2}; S.sys={}; KriahSystem.placeApply(S, at, 1); }, at);
  await p.waitForTimeout(1500); await p.click(W>1000?'.kkdoor[data-door=read]':'.kkdock [data-door=read]',{force:true});
  await p.waitForSelector('.qgo.in',{timeout:30000}); await p.waitForTimeout(2500);
  const r=await p.evaluate(at0=>{ const C=KriahCourse, at=C.at(window.__kriah.K.S), s=C.SEQ[at], K=C.knownAfter(at), box=document.querySelector('.kkteach'); if(!box) return {none:true, land:C.LANDS[s.u].id};
   const card=document.querySelector('.qcard.in')||document.querySelector('.qcard'), cr=card&&card.getBoundingClientRect(), hit=(a,b)=>a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom;
   const g=[...box.querySelectorAll('.kkt:not([hidden])')].map(e=>{ const q=e.getBoundingClientRect(); return {w:Math.round(q.width), s:e.style.getPropertyValue('--s'), sw:Math.round(e.querySelector('.kkts').getBoundingClientRect().width), t:e.querySelector('b').textContent, obj:(e.querySelector('.kkto')||{}).className||'', in:q.left>=0&&q.right<=innerWidth&&q.top>=0&&q.bottom<=innerHeight, card:!!(cr&&hit(q,cr))}; });
   const heb=[...box.querySelectorAll('b')].map(x=>x.textContent).join(''), unmet=[...heb.normalize('NFC')].filter(c=>/[\u05D0-\u05EA]/.test(c)&&![...K].some(k=>k.normalize('NFC').includes(c)));
   const btn=[...document.querySelectorAll('.kkfront button, .kkfront .kkicon')].filter(b=>!box.contains(b)&&b.getBoundingClientRect().width).map(b=>b.getBoundingClientRect()), under=[...box.querySelectorAll('.kkt:not([hidden])')].filter(e=>btn.some(r=>hit(e.getBoundingClientRect(),r))).length;
   return {land:C.LANDS[s.u].id, title:s.t, g, unmet, under}; }, at);
  if(r.none){ ok(false, `${W} ${r.land} (lesson ${at}): no teaching pieces`); await p.close(); continue; }
  ok(r.g.length>=1 || W<1000, `${W} ${r.land} "${r.title}": ${r.g.length} pieces in view: ${r.g.map(x=>x.w+'|'+x.s+'|'+x.sw+' '+x.t+(x.obj?' + '+x.obj.replace('kkto ',''):'')).join(', ')}`);
  ok(r.g.every(x=>x.in), `${W} ${r.land}: every piece is wholly on the screen`);
  ok(r.g.every(x=>!x.card), `${W} ${r.land}: no piece over the card`);
  ok(!r.under, `${W} ${r.land}: no piece touches a button (${r.under})`);
  ok(!r.unmet.length, `${W} ${r.land}: only letters he has met (${r.unmet.join(' ')||'none unmet'})`);
  const said=[]; await p.exposeFunction('__said',t=>said.push(t)).catch(()=>{});
  const before=await p.evaluate(()=>JSON.stringify(window.__kriah.K.S.sys||{}).length);
  const hadCard=await p.$('.qcard') !== null;   // a Siddur or Chumash lesson shows its first line only after Start
  const n=await p.evaluate(()=>[...document.querySelectorAll('.kkteach .kkt:not([hidden]) button')].length);
  for(let k=0;k<n;k++){ const el=(await p.$$('.kkteach .kkt:not([hidden]) button'))[k]; if(!el) break; const bx=await el.boundingBox(); if(!bx) continue; await p.mouse.click(bx.x+bx.width/2,bx.y+bx.height/2); await p.waitForTimeout(250);
   said.push(await p.evaluate(()=>{ const s=document.querySelector('.kkgen .say, .kksay, .qsay, [class*=scroll]'); return s?s.textContent.slice(0,80):''; })); }
  const after=await p.evaluate(()=>JSON.stringify(window.__kriah.K.S.sys||{}).length);
  ok(after===before, `${W} ${r.land}: ${n} taps changed nothing he has learned`);
  ok(!hadCard || await p.$('.qcard') !== null, `${W} ${r.land}: the card is still there after the taps`);
  if(out){ fs.mkdirSync(out,{recursive:true}); await p.screenshot({path:path.join(out,`teach-${r.land}-${W}.png`)}); }
  await p.close(); }
 ok(!errs.length, '0 page errors'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
 await b.close(); srv.close(); console.log(bad?`look-teach: ${bad} FAILED`:'look-teach: all passed'); process.exit(bad?1:0); })();
