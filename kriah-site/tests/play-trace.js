/* Tracing: a finger that follows the road finishes the letter 3 times; one that wanders does nothing. Run: node kriah-site/tests/play-trace.js */
const {chromium}=require('playwright'), path=require('path');
const out=process.env.OUT||require('os').tmpdir(); let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
(async()=>{ const b=await chromium.launch(), errs=[];
 for(const vp of [{width:1366,height:768},{width:390,height:844}]){ const p=await b.newPage({viewport:vp}); p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+path.join(__dirname,'../public/index.html')); await p.waitForSelector('[data-role]');
  ok(await p.evaluate(()=>Object.keys(window.KriahTrace).length>=27), 'tracing roads load for all 27 letters, with Shin, Tov and the end letters');
  for(const ch of ['ב','א','ע','שׁ','ת','ך','ם','ן','ף','ץ']){
   await p.evaluate(ch=>{ window.__n=0; KriahTracer.open(ch,'Test',n=>{ window.__n=n; }); }, ch);
   // a wandering finger: corners of the box
   const bx=await p.$eval('.tracesvg', e=>{ const r=e.getBoundingClientRect(); return [r.left,r.top,r.width,r.height]; });
   await p.mouse.move(bx[0]+5,bx[1]+5); await p.mouse.down(); await p.mouse.move(bx[0]+bx[2]-5,bx[1]+5,{steps:5}); await p.mouse.up();
   ok(await p.$$eval('.trdots i.on', x=>x.length)===0, ch+': a finger off the road traces nothing');
   for(let k=0;k<3;k++){
    const strokes=await p.evaluate(ch=>{ const g=document.querySelector('.tracesvg g'), m=g.getScreenCTM(), T=KriahTrace[KriahTracer.base(ch)];
      return T.strokes.map(s=>s.map(([x,y])=>{ const q=new DOMPoint(x,y).matrixTransform(m); return [q.x,q.y]; })); }, ch);
    for(const s of strokes){ await p.mouse.move(s[0][0],s[0][1]); await p.mouse.down(); for(const [x,y] of s.slice(1)) await p.mouse.move(x,y,{steps:4}); await p.mouse.up(); }
    if(k===0&&ch==='ב') await p.screenshot({path:path.join(out,'trace-'+vp.width+'.png')});
    await p.waitForTimeout(1000); }
   ok(await p.$$eval('.trdots i.on', x=>x.length)===3, ch+': following the road 3 times fills 3 stars ('+vp.width+')');
   await p.click('#trskip'); ok(await p.evaluate(()=>window.__n)===3 && !await p.$('.traceover'), ch+': Done closes it');
  } }
 ok(errs.length===0, 'no page errors '+errs.join('|')); await b.close(); if(bad) process.exit(1); })();
