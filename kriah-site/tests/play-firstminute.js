// CLEAR-3: lesson 1's first minute, at 1366x768 and 390x844. The opening card brings each new one in as the General names it (Alef,
// then Beis, then the Kometz lands under the Alef), each with its memory picture; the meet card shows "quiet" (finger to lips) and
// the letter is the biggest thing on it; the grown-up's line is at least 16 px; the lights he has not lit step back while he reads.
// Run: node kriah-site/tests/play-firstminute.js [screenshot folder]
const {chromium}=require('playwright'),KK=require('./kk.js'),path=require('path'),http=require('http'),fs=require('fs');
const root=path.join(__dirname,'../public'),pics=path.join(__dirname,'../../art/pics'),shots=process.argv[2];
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp'};
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u.startsWith('/art/')?path.join(pics,path.basename(u)):path.join(root,u==='/'?'index.html':u);
  if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':types[path.extname(f)]||'text/plain'});fs.createReadStream(f).pipe(r);});
let bad=0; const ok=(c,m)=>{ console.log((c?'ok   ':'FAIL ')+m); if(!c) bad++; };
(async()=>{ await new Promise(r=>srv.listen(0,r)); const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}), errs=[];
 for(const W of [1366,390]){ const vp=W>1000?{width:1366,height:768}:{width:390,height:844};
  const p=await b.newPage({viewport:vp, reducedMotion:'reduce'}); p.on('pageerror',e=>errs.push(W+': '+e.message));
  await p.route(/fonts\.(googleapis|gstatic)/, r=>r.abort()); await p.route(/\/sfx\//, r=>r.abort());
  await p.addInitScript(()=>sessionStorage.setItem('kk:arrived','1'));
  await p.goto('http://localhost:'+srv.address().port+'/'); await KK.start(p,'parent'); await KK.named(p,'Moshe'); await KK.passGate(p);
  await p.click(W>1000 ? '.kkdoor[data-door=read]' : '.kkdock [data-door=read]',{force:true});
  await p.waitForSelector('.qcard.today .qtile'); const t0=Date.now();
  const on=()=>p.$$eval('.qcard.today .qtile',ts=>ts.map(t=>t.classList.contains('on')));
  const first=await on(); ok(first.filter(Boolean).length<=1, W+': the opening card does not show all three at once ('+first+' at '+(Date.now()-t0)+' ms)');
  await p.waitForTimeout(1300); const mid=await on(); ok(mid[0], W+': Alef first, then the next as the General names it ('+mid+')');
  await p.waitForTimeout(1800); const all=await on(); ok(all.length>=2 && all.every(Boolean), W+': all '+all.length+' are on the stand once he has named them');
  const t=await p.$$eval('.qcard.today .qtile',ts=>ts.map(t=>({pic:!!t.querySelector('img.qtpic'), nek:t.classList.contains('nek'), landed:t.classList.contains('landed')})));
  ok(t.every(x=>x.pic), W+': each one has its memory picture'); ok(t.length===2 && !t.some(x=>x.nek), W+': lesson 1 is Alef and Beis, letters only (the 12-20 plan: nekudos come in Part B)');
  const ad=await p.$eval('.qadult .qwhat',e=>parseFloat(getComputedStyle(e).fontSize)); ok(ad>=16, W+': the grown-up\'s line is '+ad+' px (at least 16)');
  const lamp=await p.$$eval('.kkroompic .kkrl:not(.on)',ls=>ls.length?Math.max(...ls.map(l=>+getComputedStyle(l).opacity)):0); ok(lamp<.5, W+': the lights he has not lit step back behind the card (opacity '+lamp+')');
  if(shots) await p.screenshot({path:path.join(shots,W+'-1-open.png')});
  await p.click('.qgo.in'); 
  for(let n=0;n<40 && !(await p.$('.qcard.meet.in .qshh'));n++){ await p.waitForTimeout(300); const g=await p.$('.qgo.in:not(.gone)'); const rd=await p.$('.qadult .qok'); if(rd) await rd.click(); else if(g && !(await p.$('.qcard.meet'))) await g.click(); }
  const m=await p.$('.qcard.meet.in .qshh'); ok(!!m, W+': "Alef is quiet" shows a finger to the lips');
  if(m){ const z=await p.$eval('.qcard.meet.in',c=>{ const g=c.querySelector('.qbig'), i=c.querySelector('.qposter'); return {g:parseFloat(getComputedStyle(g).fontSize), i:i?i.getBoundingClientRect().width:0}; });
   ok(z.g>=z.i, W+': on the meet card the letter is the biggest thing (letter '+Math.round(z.g)+' px, picture '+Math.round(z.i)+' px)');
   if(shots) await p.screenshot({path:path.join(shots,W+'-2-meet.png')}); }
  await p.close(); }
 ok(!errs.length, 'no page errors'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
 await b.close(); srv.close(); process.exitCode=bad?1:0; })();
