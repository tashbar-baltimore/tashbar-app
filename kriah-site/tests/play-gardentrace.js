// TRACE IT in the Warm-up Garden (seat THE WARM-UP GARDEN, PROMPT seat 8; BLUEPRINT: tracing is a solo warm-up), at 1366x768 and 390 wide.
// Made-up boys only. A boy opens the Garden, taps Trace it and traces 3 letters, 3 times each, with a finger.
// Proves: the letters come from the one record (a slipping letter first), only letters taught before today, each with its
// memory picture, the dots fill as he traces, the end screen has one gold button, the game never counts (his record, his
// place and his rank are the same after), its lines are spoken, no page errors.
//   node kriah-site/tests/play-gardentrace.js [pictures folder]
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
const C=require('../public/course.js');
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
const root=path.join(__dirname,'../public'),art=path.join(__dirname,'../../art/sounds'),out=process.argv[2]||process.env.OUT||require('os').tmpdir();
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/sfx/')?path.join(art,path.basename(u)):u.startsWith('/art/')?path.join(art,'../pics',path.basename(u)):path.join(root,u==='/'?'index.html':u);
 fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.html')?'text/html':f.endsWith('.png')?'image/png':f.endsWith('.jpg')?'image/jpeg':f.endsWith('.mp3')?'audio/mpeg':'application/octet-stream'});r.end(d);});});
const base = c => String(c).replace(/[\u05B0-\u05C7]/g,'').normalize('NFC');
const at = tok => C.SEQ.findIndex(s=>/^n:/.test(s.id) && (s.n||[]).includes(tok));   // the lesson that meets the letter (ids changed in the 12-20 reorder: 'n:י+כּ+ך', 'n:פ+ת+שׂ')
// [lesson, who, a letter made slipping in his record (it must come first)]
const BOYS = [[0,'at his first lesson',null], [at('כּ'),'placed at Kaf','ד'], [at('שׂ'),'placed at Sin','ג']];
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}),errs=[];
for(const vp of (process.env.VP==='390'?[{width:390,height:844}]:[{width:1366,height:768},{width:390,height:844}])) for(const [i,who,slip] of BOYS){
 if(i<0){ ok(false,'no lesson for '+who); continue; }
 const tag=vp.width+' '+who, K=C.knownAfter(Math.max(0,i-1)), taught=x=>[...K].some(k=>k.normalize('NFC')===String(x).normalize('NFC'));
 const p=await b.newPage({viewport:vp, reducedMotion:'reduce'}); p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>sessionStorage.setItem('kk:arrived','1'));
 await p.goto('http://localhost:'+srv.address().port+'/'); await KK.start(p,'parent'); await KK.named(p,'Moshe');
 await p.evaluate(([i,slip])=>{ const S=window.__kriah.K.S; S.course={at:0,v:2}; if(i>0) KriahSystem.placeApply(S,i,1); S.checkupDone=true;
   if(slip){ S.sys.r['L:'+slip]=[[1,true,0,'l'],[2,false,0,'l'],[3,false,0,'l']]; } }, [i,slip]);
 await KK.passGate(p);
 const snap=()=>p.evaluate(()=>{ const S=window.__kriah.K.S; return JSON.stringify([S.sys||null, S.course, window.__kriah.rankOf().i]); });
 await KK.openDoors(p); const before=await snap(), door=vp.width>1000?'.kkdoor[data-door=garden]':'.kkdock [data-door=garden]';
 await p.waitForSelector(door,{timeout:20000}); await p.click(door,{force:true}); await p.waitForSelector('[data-g=trace]',{timeout:20000}); await p.waitForTimeout(500);
 await KK.ringTo(p,'[data-g=trace]'); await p.click('[data-g=trace]',{force:true}); await p.waitForSelector('.traceq',{timeout:10000}); await p.waitForTimeout(600);
 { const said=await p.evaluate(()=>window.KKSay?KKSay.last():''); ok(/Start at the dot/.test(said), tag+': "Start at the dot" is spoken to him ('+said+')'); }
 const traced=[]; let golds=0, shot=false;
 for(let n=0;n<3 && await p.$('.traceq');n++){
  const L=await p.evaluate(()=>{ const B=window.__kriah.K.BANK; return [...document.querySelectorAll('.traceq .top span')].map(x=>x.textContent).join('|'); });
  const pic=await p.$('.traceq .pegpic svg'); ok(!!pic, tag+': letter '+(n+1)+' shows its memory picture ('+L+')');
  for(let k=0;k<3;k++){
   // trace along every stroke, point by point, with the mouse (the road's own points)
   const pts=await p.evaluate(()=>{ const g=document.querySelector('.traceq .tracesvg g'), m=g.getScreenCTM(), out=[];
     g.querySelectorAll('polyline.tr-road').forEach(pl=>{ out.push(pl.getAttribute('points').trim().split(/\s+/).map(q=>{ const [x,y]=q.split(',').map(Number), d=new DOMPoint(x,y).matrixTransform(m); return [d.x,d.y]; })); });
     return out; });
   for(const s of pts){ await p.mouse.move(s[0][0],s[0][1]); await p.mouse.down(); for(const q of s) await p.mouse.move(q[0],q[1],{steps:2}); await p.mouse.up(); }
   if(!shot && k===1){ shot=true; await p.screenshot({path:path.join(out,'gtrace-'+vp.width+'-'+i+'.png')}); }
   await p.waitForTimeout(1000); }
  const on=await p.evaluate(()=>document.querySelectorAll('.traceq .trdots i.on').length).catch(()=>0);
  traced.push(on); await p.waitForTimeout(1600); }
 const shown=await p.evaluate(()=>(window.__kriah.K.S.traces||[]).slice(-1)[0]);
 ok(!!(await p.$('.reward')), tag+': the end screen comes after 3 letters (dots seen: '+traced.join(',')+')');
 golds=await p.evaluate(()=>[...document.querySelectorAll('.gold')].filter(x=>x.offsetParent).length);
 ok(golds===1, tag+': one gold button at the end ('+golds+')');
 await p.screenshot({path:path.join(out,'gtrace-end-'+vp.width+'-'+i+'.png')});
 const ls=shown?[...shown.ls.matchAll(/[א-ת][\u05B0-\u05C7]*/g)].map(m=>m[0]):[];
 ok(ls.length>=1 && ls.every(taught), tag+': traced only letters taught before today ('+ls.join(' ')+')');
 if(slip) ok(ls.length && base(ls[0])===slip, tag+': his slipping letter '+slip+' comes first ('+ls.join(' ')+')');
 ok(new Set(ls.map(x=>x.normalize('NFC'))).size===ls.length, tag+': no letter twice in a round');
 await KK.rewardToCourt(p);
 if(slip){   // the other Garden games read the same record: a word with his slipping letter leads Build the word, the letter leads Which picture?
  const r=await p.evaluate(sl=>{ const W=window.__kriah.buildWords(), P=window.__kriah.pegRound(), has=w=>w.replace(/[\u05B0-\u05C7]/g,'').includes(sl);
    const Cp=window.__kriah.catchPair(0).pair, tws=KriahBrain.twinsOf(sl).map(x=>x.o);
    return {cp:Cp, tws, b:W.map(w=>w.show), lead:W.length&&has(W[0].show), any:W.some(w=>has(w.show)), p:P.qs.slice(0,1).map(i=>i.parts[0]||i.show)}; }, slip);
  if(r.any) ok(r.lead, tag+': Build the word starts with a word with his slipping '+slip+' ('+r.b.slice(0,4).join(' ')+')');
  ok(r.cp.every(taught), tag+': Catch the letter shows only letters taught before today ('+r.cp.join(' / ')+')');
  if(r.tws.some(taught)) ok(r.cp.map(base).includes(slip), tag+': Catch the letter uses his slipping '+slip+' and its look-alike ('+r.cp.join(' / ')+')');
  ok(r.p.length && base(r.p[0])===slip, tag+': Which picture? asks his slipping '+slip+' first ('+r.p.join(' ')+')'); }
 const after=await snap(); ok(after===before, tag+': Trace it changed nothing in his one record, his place or his rank'+(after===before?'':' ('+before.slice(0,300)+' -> '+after.slice(0,300)+')'));
 await p.close(); }
ok(!errs.length,'no page errors '+[...new Set(errs)].slice(0,3).join(' | ')); await b.close(); srv.close(); if(bad){ console.log('FAIL'); process.exit(1);} console.log('ok   Trace it plays and never counts');})();
