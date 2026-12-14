// node shoot.js <job> <outdir> <types-or-indexes,comma> [phone]
// Plays the lesson with one wrong pick and one wrong proof tap (then right answers, read from the lesson file),
// screenshots the first screen of each listed type or scene index, and reports console errors and failed requests.
const {chromium}=require('playwright');const fs=require('fs');
const norm=s=>String(s).toLowerCase().replace(/[’]/g,"'").replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();
(async()=>{const [job,out,typesArg,phone]=process.argv.slice(2);const want=(typesArg||'').split(',');
const L=JSON.parse(fs.readFileSync(`${process.env.RR||'/home/user/review-room'}/lessons/${job}.json`,'utf8'));const S=L.scenes,n=S.length;
const b=await chromium.launch();const vp=phone?{width:390,height:844}:{width:1366,height:768};
const p=await b.newPage({viewport:vp,deviceScaleFactor:1});const errs=[];
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
p.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url())});
await p.goto('http://localhost:8768/#'+job+'-play');await p.waitForSelector('#scr .prog i',{state:'attached'});
const shot=new Set();let steps=0,done=false,wrongPick=0,wrongProof=0,lastKey='',askN=0;
const idx=async()=>{const w=await p.$eval('#scr .prog i',e=>parseFloat(e.style.width));return Math.round(w*(n-1)/100)};
while(steps++<700){
  const i=await idx(),s=S[i]||{};
  for(const k of [s.type,String(i)]) if(want.includes(k)&&!shot.has(i)){shot.add(i);await p.waitForTimeout(700);
    await p.screenshot({path:`${out}/${job}-${String(i).padStart(2,'0')}-${s.type}${phone?'-phone':''}.png`,fullPage:true})}
  if(await p.$('#scr [data-again]')){done=true;break}
  const nx=await p.$('#scr [data-next]');if(nx){await nx.click();askN=0;continue}
  const asks=s.asks||(s.ask?[s.ask]:[]);
  const picks=await p.$$('#scr [data-pick]:not([disabled])');
  if(picks.length){ // which ask? the one whose choices match the buttons
    const txt=await Promise.all(picks.map(e=>e.getAttribute('data-pick')));
    const a=asks.find(a=>a.choices&&a.choices.every(c=>txt.includes(c)))||{};
    let tgt=null;
    if(!wrongPick&&s.type!=='check')for(let k=0;k<picks.length;k++)if(txt[k]!==a.answer){tgt=picks[k];wrongPick=1;break}
    if(!tgt)tgt=picks[Math.max(0,txt.indexOf(a.answer))];
    await tgt.click();await p.waitForTimeout(150);continue}
  const ws=await p.$$('#scr [data-w]');
  if(ws.length){
    const words=await Promise.all(ws.map(e=>e.innerText()));const wn=words.map(norm);
    // the current ask: the first one whose proof phrase is not yet marked right
    const marked=await p.$$eval('#scr [data-w]',es=>es.map(e=>/right|show/.test(e.className)));
    let target=-1;
    for(const a of asks){const ph=[].concat(a.proof||a.answer||[]).flatMap(x=>String(x).split('|'));
      for(const phrase of ph){const pw=norm(phrase).split(' ');
        for(let k=0;k+pw.length<=wn.length;k++){if(pw.every((w,j)=>wn[k+j]===w)){if(!marked[k]){target=k}break}}
        if(target>=0)break}
      if(target>=0)break}
    if(!wrongProof&&s.type!=='check'){const bad=wn.findIndex((w,k)=>w.length>3&&!marked[k]&&k!==target&&Math.abs(k-target)>6);
      if(bad>=0){wrongProof=1;await ws[bad].click();await p.waitForTimeout(150);continue}}
    await ws[target>=0?target:0].click();await p.waitForTimeout(150);continue}
  let did=false;
  for(const q of ['#scr [data-adde]','#scr [data-guess]','#scr [data-opt]']){const e=await p.$(q);if(e){await e.click();did=true;break}}
  if(!did)await p.waitForTimeout(500)}
console.log(job,done?'REACHED END':'STUCK at '+(await idx()),'steps',steps,'wrongPick',wrongPick,'wrongProof',wrongProof,'errors',errs.length,JSON.stringify(errs.slice(0,4)));
await b.close()})();
