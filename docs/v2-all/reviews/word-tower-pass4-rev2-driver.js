// Word Tower re-check: keyboard-only play to the end (1-9 picks, Enter/Tab in boxes, ArrowUp sails); logs focus on boxes and the payoff; optional wrong-then-help on lantern messages (M4)
const { chromium } = require('playwright');
const [w,h,lv,pre,secs]=[+process.argv[2],+process.argv[3],process.argv[4],process.argv[5],+(process.argv[6]||300)];
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader']});const p=await (await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:+(process.env.DSF||1)})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/games/word-tower/index.html?lv='+lv);await p.waitForTimeout(3000);
const log=[];let shot=0,lastI=null,wrongDone=new Set(),t0=Date.now();const snap=async n=>{if(shot<30){shot++;await p.screenshot({path:`${pre}-${String(shot).padStart(2,'0')}-${n}.png`});}};
while(Date.now()-t0<secs*1000){
 if(await p.evaluate(()=>{const b=[...document.querySelectorAll('button.wt-gold')].find(b=>b.offsetParent&&/^Start$/.test(b.innerText.trim()));if(b){b.focus();return true}return false})){await p.keyboard.press('Enter');await p.waitForTimeout(1500);log.push({t:'start pressed by Enter'});continue;}
 const s=await p.evaluate(()=>{const T=window.__tower,st=T.state();const vis=e=>e&&e.offsetParent!==null&&e.getBoundingClientRect().width>0;
  const pay=document.querySelector('.gk-pay');const box=document.querySelector('.wt-pause, .wt-why, .gk-miss, .gk-pay');
  const ae=document.activeElement;const aeT=ae?(ae.tagName+'.'+ae.className+':'+(ae.innerText||'').slice(0,40)):'';
  const phase=[...document.querySelectorAll('.wt-hint,.wt-phase,[class*=phase]')].filter(vis).map(e=>e.innerText).join(' | ');
  let ch=[];if(st.cur&&!box){const cands=[...document.querySelectorAll('button')].filter(b=>vis(b)&&!b.disabled&&!/Pause|🔊|How to do it|Next|Keep going|Got it|Start|My turn|▲|Faster|Go/.test(b.innerText)&&!b.closest('.wt-top'));
   ch=cands.map(b=>({t:b.innerText.replace(/\s+/g,' ').trim(),cls:b.className}));}
  return{st:{lv:st.lv,done:st.done,cur:st.cur,firsts:st.firsts},pay:!!pay,payT:pay?pay.innerText.replace(/\s+/g,' ').slice(0,200):'',box:box?box.className+': '+box.innerText.replace(/\s+/g,' ').slice(0,300):'',boxBtns:box?[...box.querySelectorAll('button')].filter(vis).map(b=>b.innerText.replace(/\s+/g,' ')):[],ae:aeT,phase,ch,q:(document.querySelector('.wt-q')||{}).innerText||''}});
 if(s.pay){ for(const d of [300,1500,3000]){ await p.waitForTimeout(d===300?300:d-300); log.push({t:'pay',at:d,ae:await p.evaluate(()=>{const a=document.activeElement;return a.tagName+'.'+a.className+':'+(a.innerText||'').slice(0,30)})}); }
   await snap('pay'); await p.keyboard.press('Tab'); const afterTab=await p.evaluate(()=>{const a=document.activeElement;return a.tagName+'.'+a.className+':'+(a.innerText||'').slice(0,30)});
   await p.keyboard.press('p'); const pz=await p.evaluate(()=>!!document.querySelector('.wt-pause')); log.push({t:'payTabP',afterTab,pauseOpened:pz,payT:s.payT});
   await p.keyboard.press('Enter'); await p.waitForTimeout(2500); const after=await p.evaluate(()=>document.body.innerText.replace(/\s+/g,' ').slice(0,200)); log.push({t:'afterEnter',after}); break; }
 const why=await p.evaluate(()=>{const e=document.querySelector('.wt-why');return e&&e.getClientRects().length?e.innerText.replace(/\s+/g,' ').slice(0,500):null});
 if(why){ const L=log[log.length-1]; if(!L||L.why!==why){ log.push({why,ae:s.ae}); await snap('why'); } await p.waitForTimeout(1500); await p.keyboard.press('Enter'); await p.waitForTimeout(700);
   const ph=await p.evaluate(()=>({phase:[...document.querySelectorAll('.wt-hint,.wt-phase,[class*=phase]')].filter(e=>e.offsetParent).map(e=>e.innerText).join(' | '),why:!!document.querySelector('.wt-why'),up:(()=>{const u=[...document.querySelectorAll('button')].find(b=>b.offsetParent&&/▲/.test(b.innerText));return u?u.className+(u.disabled?' disabled':''):null})()}));
   if(!ph.why){ log.push({afterExample:ph}); await snap('myturn'); } continue; }
 if(s.box){ const L=log[log.length-1]; if(!L||L.box!==s.box){ log.push({box:s.box,ae:s.ae,btns:s.boxBtns,phase:s.phase}); await snap('box'); }
   // walk the worked example / miss: prefer How to do it once on lantern messages (M4), else Got it / Next / My turn
   const want=s.boxBtns.find(t=>/My turn|Got it|Next|Keep going|Try again|Go on/.test(t))||s.boxBtns.find(t=>/How to do it|Show me/.test(t))||s.boxBtns[0];
   const useHelp=s.boxBtns.find(t=>/How to do it|Show me/.test(t))&&s.st.cur&&s.st.cur.kind==='pick'&&!wrongDone.has('help'+s.st.cur.i);
   const target=useHelp?s.boxBtns.find(t=>/How to do it|Show me/.test(t)):want; if(useHelp) wrongDone.add('help'+s.st.cur.i);
   await p.waitForTimeout(1200); await p.locator('.wt-pause button, .wt-why button, .gk-miss button',{hasText:target}).first().click({timeout:1500}).catch(()=>{}); await p.waitForTimeout(500);
   const after=await p.evaluate(()=>({phase:[...document.querySelectorAll('.wt-hint,.wt-phase,[class*=phase]')].filter(e=>e.offsetParent).map(e=>e.innerText).join(' | '),ae:(document.activeElement.className||'')+':'+(document.activeElement.innerText||'').slice(0,30)}));
   log.push({clicked:target,phaseAfter:after.phase,aeAfter:after.ae}); continue; }
 if(s.st.cur&&s.ch.length){ const key=s.st.cur.i+':'+s.st.cur.seq;
   const r=await p.evaluate(({lv,i,ch})=>{const B=window.__tower.B;return ch.map(c=>{try{return !!B.judge(lv,i,c.t).ok}catch(e){return null}})},{lv:s.st.lv,i:s.st.cur.i,ch:s.ch});
   let k=r.indexOf(true); const lanternMsg=s.st.cur.kind==='pick';
   if(!process.env.NOWRONG&&lanternMsg&&!wrongDone.has('w'+s.st.cur.i)&&k>=0){ wrongDone.add('w'+s.st.cur.i); k=(k+1)%s.ch.length; }   // one wrong on each lantern message to open help (M4)
   if(key!==lastI){ lastI=key; log.push({q:s.q.slice(0,120),kind:s.st.cur.kind,ch:s.ch.map(c=>c.t.slice(0,50)),judge:r,phase:s.phase,ae:s.ae}); }
   if(k<0){ log.push({unsolved:s.q.slice(0,80)}); await p.keyboard.down('ArrowUp'); await p.waitForTimeout(400); await p.keyboard.up('ArrowUp'); continue; }
   await p.waitForTimeout(900); if(k<9) await p.keyboard.press(String(k+1)); await p.waitForTimeout(500); continue; }
 await p.keyboard.down('ArrowUp'); await p.waitForTimeout(500); await p.keyboard.up('ArrowUp');
}
require('fs').writeFileSync(pre+'.json',JSON.stringify({log,errs},null,1));console.log('entries',log.length,'errs',errs.length);await b.close();})();
