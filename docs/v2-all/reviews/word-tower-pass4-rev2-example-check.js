// re-implements game.js example() (lines 347-361) in the page against the live bank, for the M2 repro questions
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:800,height:600}})).newPage();
await p.goto('http://localhost:8765/games/word-tower/index.html?lv=R5-3');await p.waitForTimeout(3000);
console.log(await p.evaluate(()=>{const B=window.__tower.B;
 const paras=t=>String(t).split(/\n+/).filter(p=>p.trim()), clean=t=>String(t).replace(/^[#^]\s*/,'').replace(/\*/g,'').trim();
 const rowsOf=d=>{const r=[];paras(d[1]).forEach(p=>{if(/^#\s/.test(p))return;B.lines(p).forEach(x=>r.push(clean(x)))});return r};
 const proofKey=(L,i)=>{const d=L.items[i];return d[0]==='line'?d[3]:d[0]==='pick'?d[6]||'':''};
 const WORDS=['reason','cause','why','lesson','think','feel','caption','picture','happen','mean','first','last','opinion','fact','clue'];
 const ws=t=>{t=String(t).toLowerCase();return WORDS.filter(w=>t.indexOf(w)>=0)};
 const run=(lvId,match)=>{const RL=B.levels.find(l=>l.id===lvId);const ci=RL.items.findIndex(d=>d&&String(d[2]).includes(match));const cur={i:ci,d:RL.items[ci]};const mine=ws(cur.d[2]);const all=[];
  B.levels.forEach(L=>L.items.forEach((d,i)=>{ if(!d||!d[1]||!proofKey(L,i)||L===RL&&i===cur.i||rowsOf(d).indexOf(clean(proofKey(L,i)))<0)return;
   const same=ws(d[2]).filter(w=>mine.indexOf(w)>=0).length; if(!same&&L!==RL)return; const sc=(d[0]===cur.d[0]?2:0)+3*same-Math.abs(L.n-RL.n)*0.6+(L===RL?2:0); all.push({lv:L.id,q:d[2],sc:+sc.toFixed(1)})}));
  all.sort((a,b)=>b.sc-a.sc); return {lvId,q:cur.d[2],kind:cur.d[0],mine,top:all.slice(0,4),n:all.length}};
 return JSON.stringify([run('R5-3','Follow it back. How did Yossi'),run('RR-0030','long legs'),run('R3-4','')],null,1)}));await b.close();})();
