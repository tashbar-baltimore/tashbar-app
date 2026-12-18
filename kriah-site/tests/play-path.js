const KK=require('./kk.js');
/* One path a day (FEEDBACK HOS-1218-7, -8; node kriah-site/tests/play-path.js [pictures folder]):
   before today's lesson only the gold door opens; a side door wears a lock, and a tap on it keeps him in the courtyard,
   the General says "First your lesson!" and the gold door calls him. Each door's plaque has a picture of what is inside.
   A grown-up can open every door for today; a finished lesson opens them too. At 1366 and 390. */
const {chromium}=require('playwright'),path=require('path'),http=require('http'),fs=require('fs');
let bad=0; const ok=(c,m)=>{ console.log(c?'ok  ':'FAIL',m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.argv[2]||process.env.OUT||require('os').tmpdir();
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):path.join(root,u==='/'?'index.html':u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);return r.end();} r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':'application/octet-stream'}); r.end(d); }); });
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}),errs=[];
for(const vp of [{width:1366,height:768},{width:390,height:844}]){const p=await b.newPage({viewport:vp}), W=vp.width;p.on('pageerror',e=>errs.push(e.message));
 p.on('console',m=>{ if(m.type()==='error'&&!/Failed to load resource|ERR_|fonts/.test(m.text())) errs.push(m.text()); });
 await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
 const url='http://localhost:'+srv.address().port+'/';
 await p.goto(url); await KK.start(p,'parent'); await KK.named(p,'Moshe'); await KK.passGate(p);
 await p.waitForSelector('.kkdock .kkplaque',{state:'attached'}); await p.waitForTimeout(2600); await KK.skipTour(p).catch(()=>{}); await p.waitForTimeout(400);
 if(W<=1000){   // CLEAR-2: on a phone the gold sign is alone before his lesson; a shut door is part of the painting, not a button
  ok((await p.$$eval('.kkdock button', xs=>xs.filter(x=>x.getClientRects().length).length))===1 && !!(await p.$('.kkdock .main:not(.kkshut)')), W+': before his lesson the dock is the gold sign alone (no locked stickers)');
  ok(/Then the Garden opens/.test(await p.$eval('.kkdock .main', e=>e.innerText)), W+': the gold sign says where the lesson ends (the Garden)');
  ok(await p.$$eval('.kkdoors3 .kkdoor:not(.kkgold)', xs=>xs.length===4 && xs.every(x=>getComputedStyle(x).pointerEvents==='none'&&getComputedStyle(x).visibility==='hidden')), W+': the 4 side doors are painting, not buttons');
  const g=await p.$eval('.kkdock .main', e=>e.getBoundingClientRect()), f=await p.evaluate(()=>{ const r=document.querySelector('.kkdoors3 .kkgold').getBoundingClientRect(); return r.bottom; });
  ok(g.top>=f-40 && g.top<f+260, W+': the gold sign hangs right under the gold door and the fountain ('+Math.round(g.top)+' px, door ends '+Math.round(f)+')');
  await p.screenshot({path:out+'/path-shut-'+W+'.png'});
 } else {
 ok((await p.$$('.kkdock .kkplaque.kkshut')).length===4 && !(await p.$('.kkdock .first.kkshut')), W+': before his lesson the 4 side doors are shut, the gold door is not');
 ok((await p.$$(W>1000?'.kkdoor .kkhang .kkpic':'.kkdock .kkplaque .kkpic')).length===4 || (await p.$$('.kkdock .kkplaque .kkobj')).length===4, W+': each side door shows a picture of what is inside');
 const pics = await p.$$eval(W>1000?'.kkdoor .kkpic':'.kkdock .kkpic', xs=>xs.map(i=>i.complete&&i.naturalWidth>0)); ok(pics.every(Boolean), W+': the door pictures load');
 const gd = W>1000 ? '.kkdoor[data-door=garden]' : '.kkdock [data-door=garden]';
 await p.click(gd,{force:true}); await p.waitForTimeout(400); await p.click(gd,{force:true}); await p.waitForTimeout(700);
 ok(!!(await p.$(gd)) && !(await p.$('.kkstage [data-g]')), W+': a tap on a shut door keeps him in the courtyard');
 ok(/First your lesson/.test(await p.evaluate(()=>document.body.innerText)), W+': the General says "First your lesson! Then this door opens."');
 ok(!!(await p.$('.kkcall')), W+': the gold door calls him');
 await p.screenshot({path:out+'/path-shut-'+W+'.png'});
 }
 await KK.openDoors(p); await p.waitForTimeout(2600);
 ok(!(await p.$('.kkshut')), W+': "Open every door today" (For grown-ups) opens them');
 await p.click(W>1000?'.kkdoor[data-door=garden]':'.kkdock [data-door=garden]',{force:true}); if(W<=1000){ await p.waitForTimeout(300); await p.click('.kkdock [data-door=garden]',{force:true}).catch(()=>{}); }
 await p.waitForSelector('.kkstage [data-g]',{timeout:15000}).then(()=>ok(true, W+': then the garden opens')).catch(()=>ok(false, W+': then the garden opens'));
 // a finished lesson opens them too: the record of today's path
 await p.evaluate(()=>{ const S=window.__kriah.K.S, d=new Date(); S.openDay=0; S.pathDay=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5); });
 await p.evaluate(()=>window.__kriah.court()); await p.waitForSelector('.kkdock .kkplaque',{state:'attached'}); await p.waitForTimeout(600);
 ok(!(await p.$('.kkshut')), W+': after his lesson every door is open');
 await p.close(); }
ok(!errs.length, 'no errors in the console '+errs.join('|')); await b.close(); srv.close(); process.exit(bad?1:0); })();
