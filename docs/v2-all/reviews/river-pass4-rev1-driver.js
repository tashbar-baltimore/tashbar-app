// REV-WATER-G2 independent River driver. node rv.js <w> <h> <mode> <secs> <prefix> <lv>
// modes: keys | numpad | touch | wrong (every 3rd rope wrong) | idle
// Steering aims at the lane the game calls right (W.screenOf / boatScreen = the boy's eyes); every rope's question, boards and the game's right are logged and checked OFFLINE by the reviewer.
const { chromium } = require('playwright');
const [w,h,mode,secs,pre,lv]=[+process.argv[2],+process.argv[3],process.argv[4],+process.argv[5],process.argv[6],process.argv[7]];
(async()=>{const touch=mode==='touch';const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const ctx=await b.newContext({deviceScaleFactor:+(process.env.DSF||1),viewport:{width:w,height:h},hasTouch:touch,isMobile:touch});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/games/river/index.html?lv='+lv);await p.waitForTimeout(2500);
const K=mode==='numpad'?{l:'Numpad4',r:'Numpad6',row:'Numpad5'}:{l:'ArrowLeft',r:'ArrowRight',row:'Space'};
const cdp=touch?await ctx.newCDPSession(p):null;
const out={mode,w,h,lv,ropes:[],dialogs:[],ends:[],errs,fps:[]};let shot=0,lastKey='',nR=0,t0=Date.now(),lastDlg='',held=null,firstSeen=null;
const snap=async n=>{if(shot<36){shot++;await p.screenshot({path:`${pre}-${String(shot).padStart(2,'0')}-${n}.png`});}};
const hold=async(dir)=>{ if(held===dir) return; if(held){ if(touch) await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]}); else await p.keyboard.up(K[held]); held=null;}
  if(dir){ if(touch) await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:dir==='l'?w*0.12:w*0.88,y:h*0.6,id:5}]}); else await p.keyboard.down(K[dir]); held=dir; } };
const row=async()=>{ if(touch){ const r=await p.evaluate(()=>{const e=document.querySelector('.rv-row');if(!e||!e.offsetParent)return null;const b=e.getBoundingClientRect();return{x:b.x+b.width/2,y:b.y+b.height/2}}); if(r){await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x,y:r.y,id:6}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});} else out.noRowBtn=(out.noRowBtn||0)+1; } else await p.keyboard.press(K.row); };
await p.addInitScript(()=>{});
let frames0=await p.evaluate(()=>{window.__fr=0;const f=()=>{window.__fr++;requestAnimationFrame(f)};requestAnimationFrame(f);return 0});let lastFt=Date.now(),lastFr=0;
while(Date.now()-t0<secs*1000){
  const s=await p.evaluate(()=>{const V=window.__river; if(!V) return null; const W=V.W, st=V.state();
    const dlg=[...document.querySelectorAll('[role=dialog], .rv-why, .rv-tog, .rv-end, .rv-endcard, .rv-map, .rv-title, .rv-intro, .rv-pause.on, .rv-watch, .rv-newgear')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>40);
    const btns=[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&b.getBoundingClientRect().width>0&&!/Pause|🔊|How to do it/.test(b.innerText)).map(b=>b.innerText.replace(/\s+/g,' ').trim());
    const q=document.querySelector('.rv-q'); const n=W.lanes();
    return{st:st.cur, armed:st.armed, R:st.R&&{right:st.R.right,asked:st.R.asked,k:st.R.k,streak:st.R.streak}, q:q?q.innerText.replace(/\s+/g,' '):'', ui:document.getElementById('ui').innerText.replace(/\s+/g,' ').slice(0,300),
      dlg:dlg.map(e=>e.innerText.replace(/\s+/g,' ').slice(0,400)).join(' || '), btns, gates:W.gatesUp(), n, keys:W.keys(), lanesX:n?[...Array(n)].map((_,i)=>W.screenOf(i).x):[], boat:W.boatScreen().x, waiting:W.waiting&&W.waiting(), fr:window.__fr,
      right: (()=>{try{const c=st.cur; const it=V.B.levels&&null; return null}catch(e){return null}})() } });
  if(!s){await p.waitForTimeout(300);continue;}
  const now=Date.now(); if(now-lastFt>=2000){out.fps.push(Math.round((s.fr-lastFr)*1000/(now-lastFt)));lastFr=s.fr;lastFt=now;}
  const dk=s.dlg||s.btns.join('|'); if(dk && dk!==lastDlg && (s.dlg||s.btns.length)){ lastDlg=dk; out.dialogs.push({t:((now-t0)/1000).toFixed(1),dlg:s.dlg||s.ui,btns:s.btns}); await snap('dlg'); if(/stars|of 12 right|Run done|harbour|Well rowed/i.test(s.dlg)) out.ends.push(s.dlg); }
  if(s.btns.length && (s.dlg || s.btns.some(t=>/Got it|Go on|Try again|Next|Start|Row on|Keep going|Back to the river|Play/i.test(t)))){ await hold(null); if(mode==='idle'){await p.waitForTimeout(500);continue;}
    const pick=s.btns.find(t=>/Got it|Go on|Try it|Row on|Next|Start|Back to the river|Keep going|Play|Row again|Again|Continue|OK/i.test(t))||s.btns[0];
    await p.waitForTimeout(1200); if(touch){ const r=await p.evaluate(t=>{const e=[...document.querySelectorAll('button')].find(b=>b.offsetParent&&b.innerText.replace(/\s+/g,' ').trim()===t);if(!e)return null;const b=e.getBoundingClientRect();return{x:b.x+b.width/2,y:b.y+b.height/2}},pick); if(r){await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x,y:r.y,id:7}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});} }
    else await p.locator('button',{hasText:pick}).first().click({timeout:1500}).catch(()=>{});
    out.dialogs[out.dialogs.length-1].clicked=pick; await p.waitForTimeout(600); if(/Back to the map|Map/.test(pick)&&out.ends.length) break; continue; }
  if(mode==='idle'){ if(now-t0>shot*7000) await snap('idle'); await p.waitForTimeout(500); continue; }
  const key=JSON.stringify(s.st)+s.keys.join(',');
  if(s.st && s.n && key!==lastKey){ lastKey=key; nR++; const right=await p.evaluate(()=>{const V=window.__river;try{return V.B.item? null:null}catch(e){return null}});
    out.ropes.push({t:((now-t0)/1000).toFixed(1),q:s.q,ui:s.ui,keys:s.keys,cur:s.st}); firstSeen=now; if(nR<=4||nR%5===0) await snap('rope'+nR); }
  if(s.st && s.n){ // aim: the game's right board (read from the item) unless wrong mode
    const rl=await p.evaluate(()=>{const V=window.__river,c=V.state().cur;const L=V.B.levels.find(l=>l.id===c.lv);const it=L&&L.items?L.items[c.i]:null;
      const val=k=>{k=String(k).trim().replace('−','-');let m;if((m=k.match(/^(-?)(\d+) (\d+)\/(\d+)$/)))return (m[1]?-1:1)*(+m[2]+m[3]/m[4]);if((m=k.match(/^(-?\d+)\/(\d+)$/)))return m[1]/m[2];return +k;};
      const rv=it&&it.right&&it.right.n!=null?it.right.n/it.right.d:null; const keys=V.W.keys(); const lane=rv==null?-1:keys.findIndex(k=>Math.abs(val(k)-rv)<1e-9);
      return {lane,rv,t:it&&it.t,why:it&&it.why,from:it&&it.from,kind:it&&it.kind,wrong:it&&it.wrong&&it.wrong.map(x=>x.why)}});
    let lane=rl.lane; const R=out.ropes[out.ropes.length-1]; Object.assign(R,{gameLane:rl.lane,rv:rl.rv,t:rl.t,why:rl.why,kind:rl.kind,wrongWhy:rl.wrong});
    if(mode==='wrong'&&nR%3===0&&lane>=0) lane=(lane+1)%s.n; if(lane<0) lane=Math.floor(s.n/2);
    const dx=s.lanesX[lane]-s.boat; await hold(Math.abs(dx)>w*0.012?(dx>0?'r':'l'):null); R.aim=lane;
    if(Math.abs(dx)<w*0.03) await row(); }
  else { await hold(null); await row(); }
  await p.waitForTimeout(140);
}
await hold(null); out.secs=Math.round((Date.now()-t0)/1000);
out.final=await p.evaluate(()=>{const V=window.__river;const s=V.state();return {R:s.R&&{right:s.R.right,asked:s.R.asked,answers:s.R.answers},P:s.P,ui:document.getElementById('ui').innerText.replace(/\s+/g,' ').slice(0,400)}});
require('fs').writeFileSync(pre+'.json',JSON.stringify(out,null,1));await b.close();
console.log(JSON.stringify({mode,lv,secs:out.secs,ropes:out.ropes.length,noRight:out.ropes.filter(r=>r.gameLane==null||r.gameLane<0).length,ends:out.ends.slice(0,2),fps:out.fps.slice(1).sort((a,b)=>a-b)[out.fps.length>>1],errs:errs.length,final:JSON.stringify(out.final.R&&{right:out.final.R.right,asked:out.final.R.asked})}));
})();
