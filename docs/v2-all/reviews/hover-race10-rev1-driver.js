// REV-HOVER-G2 independent driver (written by the reviewer, not the builder's play10.js).
// Reads only what a boy sees (card text, tile labels, check text) to decide; the right tile is computed from the visible question.
// node play.js <w> <h> <mode> <secs> <prefix> [query] [races]
// modes: keys | touch | numpad | wrong (one wrong in 3) | slow (brake, think 12 s) | idle | checkfail
const { chromium } = require('playwright');
const [w,h,mode,secs,pre,q,races]=[+process.argv[2],+process.argv[3],process.argv[4],+process.argv[5],process.argv[6],process.argv[7]||'',+(process.argv[8]||1)];
const solve=(txt,vals)=>{ // visible question -> index of right tile, or -1
  const t=txt.replace(/×|x/g,'*').replace(/\s+/g,' ');
  let m=t.match(/(\d+|\?) ?\* ?(\d+|\?)(?: ?= ?(\d+|\?))?/); if(!m) return -1;
  for(let i=0;i<vals.length;i++){const v=+vals[i]; if(isNaN(v)) continue; let [a,b,c]=[m[1],m[2],m[3]];
    const f=s=>s==='?'?v:+s; if(c===undefined){ if(f(a)*f(b)===v) return i; } else if(f(a)*f(b)===f(c)) return i; }
  return -1; };
(async()=>{const touch=mode==='touch';const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:touch,isMobile:touch});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__probe=[];let last='';setInterval(()=>{const R=window.__race;if(!R||!R.G)return;const g=R.G.cur,P=R.P,h=R.ctx&&R.ctx.held||{};const k=[g&&g.i,g&&g.aimK,g&&!!g.done,P.turbo>0?1:0,h.gas?1:0,h.left?1:0,h.right?1:0,h.up?1:0,h.dn?1:0].join(',');if(k!==last){last=k;window.__probe.push([Date.now(),k,g?+(g.s-P.s).toFixed(1):null,+P.v.toFixed(1)]);}},30);window.__fr=0;const f=()=>{window.__fr++;requestAnimationFrame(f)};requestAnimationFrame(f);});
await p.goto('http://localhost:8765/lab/race10/'+q);await p.waitForTimeout(1500);
const cdp=touch?await ctx.newCDPSession(p):null;
const tap=async(sel)=>{const r=await p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();return{x:b.x+b.width/2,y:b.y+b.height/2,vis:b.width>0}},sel);if(!r||!r.vis)return false;
  if(touch){await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x,y:r.y,id:3}]});await p.waitForTimeout(60);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}else await p.mouse.click(r.x,r.y);return true;};
const holdTouch=async(x,y,ms)=>{await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:4}]});await p.waitForTimeout(ms);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});};
const TL=[];const out={TL,mode,w,h,q,qs:[],picks:[],ends:[],checks:[],tut:[],toasts:new Set(),cards:new Set(),fps:[],errs};
let wasOn=false,lastCard='',cardAt=0,picked=false,shot=0,nQ=0,doneRaces=0,gasDown=false,lastFr=0,lastFt=Date.now();
const snap=async(n)=>{if(shot<40){shot++;await p.screenshot({path:`${pre}-${String(shot).padStart(2,'0')}-${n}.png`});}};
const t0=Date.now();
while(Date.now()-t0<secs*1000){
  const s=await p.evaluate(()=>{const $=i=>document.getElementById(i);const vis=e=>e&&getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().height>0;
    return{start:vis($('start')),help:$('help').innerText,tut:$('help').classList.contains('tut'),card:$('card').innerText,cardHide:$('card').classList.contains('hide'),
    lanes:[...document.querySelectorAll('#lanes button')].map(b=>b.innerText.trim().split('\n')[0]),lanesOn:!$('lanes').classList.contains('hide'),
    end:getComputedStyle($('end')).display==='flex',endT:$('endT').innerText,endL:$('endL').innerText,checkgo:vis($('checkgo'))?$('checkgo').innerText:null,
    ck:getComputedStyle($('check')).display==='flex',ckN:$('ckN').innerText,ckQ:$('ckQ').innerText,ckA:[...document.querySelectorAll('#ckA button')].map(b=>b.innerText),ckMsg:$('ckMsg').innerText,ckGo:vis($('ckGo')),
    toast:$('toast').innerText,hud:$('hud').innerText,turboOn:!$('turbo').classList.contains('off'),paused:$('paused').className,fr:window.__fr}});
  {const pr=await p.evaluate(()=>{const a=window.__probe||[];window.__probe=[];return a});(out.P=out.P||[]).push(...pr);}
  const now=Date.now(); if(now-lastFt>=2000){out.fps.push(Math.round((s.fr-lastFr)*1000/(now-lastFt)));lastFr=s.fr;lastFt=now;}
  if(s.toast) out.toasts.add(s.toast); if(s.card){ if(/comes back|still needs/.test(s.card)&&!out.cards.has(s.card.replace(/\n/g,' / '))){TL.push({t:Date.now()-t0,pt:Date.now(),MISS:s.card.split('\n')[0]});await snap('MISS');} out.cards.add(s.card.replace(/\n/g,' / '));}
  if(s.start){await snap('start'); if(touch) await tap('#stGo'); else await p.keyboard.press('Enter'); await p.waitForTimeout(500); continue;}
  if(s.ck){ if(s.ckGo){out.checks.push({n:s.ckN,q:s.ckQ,msg:s.ckMsg});await snap('checkend');
      doneRaces++; if(doneRaces>=races) break; await tap('#ckGo'); await p.waitForTimeout(2500); continue;}
    if(s.ckQ && s.ckA.join('')){ if(lastCard!=='CK'+s.ckN+s.ckQ){lastCard='CK'+s.ckN+s.ckQ; await snap('check'); await p.waitForTimeout(1800);
      const r=solve(s.ckQ,s.ckA); const k=(mode==='checkfail'&&/^[12]/.test(s.ckN||'')||mode==='checkfail'&&out.checks.length===0&&out.picks.filter(x=>x.ck).length<2)?(r+1)%3:r;
      out.picks.push({ck:1,q:s.ckQ,a:s.ckA,right:r,chose:k}); if(touch) await tap(`#ckA button[data-j="${k}"]`); else await p.keyboard.press('Digit'+(k+1)); await p.waitForTimeout(600);} }
    await p.waitForTimeout(200); continue; }
  if(s.end){ (out.RL=out.RL||[]).push(await p.evaluate(()=>({log:window.__raceLog&&window.__raceLog.log,cross:window.__r5&&window.__r5.crosses,t0:window.__r5&&window.__r5.t0,now:performance.now(),wall:Date.now()})));out.ends.push({t:s.endT,l:s.endL,checkgo:s.checkgo,hud:s.hud}); await p.waitForTimeout(3500); await snap('end');
    if(gasDown){await p.keyboard.up('Space');gasDown=false;}
    if(s.checkgo && mode!=='idle'){ await tap('#checkgo'); await p.waitForTimeout(800); continue; }
    doneRaces++; if(doneRaces>=races||mode==='idle') break; await tap('#again'); await p.waitForTimeout(2500); continue; }
  if(mode==='idle'){ if(now-t0>shot*8000) await snap('idle'); await p.waitForTimeout(400); continue; }
  if(s.tut){ out.tut.push(s.help); if(touch){ if(/steer/.test(s.help)) await holdTouch(w*0.92,h*0.45,700); else await tap(/Gas/.test(s.help)?'#gas':'#brake'); }
     else { if(/steer/.test(s.help)){await p.keyboard.down('ArrowRight');await p.waitForTimeout(600);await p.keyboard.up('ArrowRight');} else if(/Space/.test(s.help)){await p.keyboard.down('Space');await p.waitForTimeout(600);await p.keyboard.up('Space');} else {await p.keyboard.down('KeyB');await p.waitForTimeout(400);await p.keyboard.up('KeyB');} }
     await p.waitForTimeout(300); continue; }
  const qtxt=s.lanesOn&&s.lanes.join('')&&(/\?/.test(s.card.split('\n')[0])||/Practice/.test(s.card))?s.card:'';
  const fresh=qtxt&&!wasOn; wasOn=!!qtxt;
  if(qtxt && (qtxt!==lastCard||fresh) && !/^(Great|That was|Right)/.test(qtxt)){ lastCard=qtxt; cardAt=now; picked=false; nQ++; out.qs.push({t:+((now-t0)/1000).toFixed(1),card:qtxt.replace(/\n/g,' / '),lanes:s.lanes}); if(nQ<=3||nQ%6===0) await snap('q'+nQ); }
  if(qtxt && !picked){ const think=mode==='slow'?12000:mode==='numpad'?600:900+Math.random()*900;
    if(mode==='slow'&&!gasDown){await p.keyboard.down('KeyB');}
    if(now-cardAt>think){ const prac=/Practice/.test(qtxt); let r=solve(prac?qtxt.replace(/.*fly into (\d+).*/s,'? * 1 = $1'):qtxt,s.lanes);
      if(prac){r=s.lanes.indexOf((qtxt.match(/fly into (\d+)/)||[])[1]);}
      let k=r; if(mode==='wrong'&&nQ%3===0&&!prac) k=(r+1)%3;
      TL.push({t:Date.now()-t0,pt:Date.now(),ring:await p.evaluate(()=>{const R=window.__race,g=R.G.cur;return g&&g.q?{i:g.i,card:g.q.card||null,items:g.q.items.map(x=>x.v).join(','),aimK:g.aimK,ahead:+(g.s-R.P.s).toFixed(1)}:null}),pick:k,q:qtxt.split('\n')[0],a:s.lanes.join(',')});out.picks.push({q:qtxt.replace(/\n/g,' / '),a:s.lanes,right:r,chose:k,ms:now-cardAt,prac});TL[TL.length-1].cardAt=cardAt;
      if(mode==='slow') await p.keyboard.up('KeyB');
      if(r<0){ out.picks[out.picks.length-1].unsolved=1; await snap('unsolved'); }
      else if(touch) await tap(`#lanes button[data-k="${k}"]`);
      else if(mode==='numpad'){ // steer by the number pad toward the ring (no 1-2-3 pick)
        for(let n=0;n<40;n++){const d=await p.evaluate((k)=>{const R=window.__race,g=R.G.cur;if(!g||g.done||!g.q)return null;return{dx:g.sp[k]-R.P.off,dy:(g.hy?g.hy[k]:R.P.y)-R.P.y}},k); if(!d)break;
          const kx=Math.abs(d.dx)>0.4?(d.dx>0?'Numpad6':'Numpad4'):null, ky=Math.abs(d.dy)>0.5?(d.dy>0?'Numpad8':'Numpad2'):null;
          if(!kx&&!ky)break; if(kx)await p.keyboard.down(kx); if(ky)await p.keyboard.down(ky); await p.waitForTimeout(90); if(kx)await p.keyboard.up(kx); if(ky)await p.keyboard.up(ky);}
      } else await p.keyboard.press('Digit'+(k+1));
      picked=true; out.picks[out.picks.length-1].place=s.hud;
      if(mode!=='slow'){ await p.waitForTimeout(900); const on=await p.evaluate(()=>!document.getElementById('turbo').classList.contains('off')); if(on&&!process.env.NOTURBO){ out.turbo=(out.turbo||0)+1;TL.push({t:Date.now()-t0,turbo:1,st:await p.evaluate(()=>{const R=window.__race,g=R.G.cur;return g&&g.q?{ahead:+(g.s-R.P.s).toFixed(1),aimK:g.aimK,off:+R.P.off.toFixed(2),sp:g.sp.map(x=>+x.toFixed(2)),v:+R.P.v.toFixed(1),done:!!g.done}:null})}); if(touch) await tap('#turbo'); else await p.keyboard.press(mode==='numpad'?'NumpadAdd':'KeyT'); } }
      if(nQ<=2) {await p.waitForTimeout(700); await snap('fb'+nQ);} }
  }
  if(mode!=='slow'&&!touch&&!gasDown&&!process.env.NOGAS){await p.keyboard.down(mode==='numpad'?'Numpad0':'Space');gasDown=true;}
  if(false){ // between questions: gas, fire a saved turbo on the straight
    if(s.turboOn){ if(touch) await tap('#turbo'); else await p.keyboard.press(mode==='numpad'?'NumpadAdd':'KeyT'); }
    if(!touch&&!gasDown){await p.keyboard.down(mode==='numpad'?'Numpad0':'Space');gasDown=true;} }
  
  if(mode==='slow'&&!qtxt){ await p.keyboard.up('KeyB'); }
  await p.waitForTimeout(150);
}
out.secs=Math.round((Date.now()-t0)/1000); out.toasts=[...out.toasts]; out.cards=[...out.cards];
out.hg=await p.evaluate(()=>localStorage.getItem('hover-hangar'));
require('fs').writeFileSync(pre+'.json',JSON.stringify(out,null,1)); await b.close();
const P=out.picks.filter(x=>!x.ck&&!x.prac); const pos=[0,0,0];P.forEach(x=>x.right>=0&&pos[x.right]++);
console.log(JSON.stringify({miss:out.cards.filter(c=>/comes back|still needs/.test(c)).length,turbo:out.turbo,mode,secs:out.secs,qs:out.qs.length,picks:P.length,unsolved:P.filter(x=>x.unsolved).length,rightPos:pos,medianMs:P.map(x=>x.ms).sort((a,b)=>a-b)[P.length>>1],ends:out.ends,checks:out.checks,fps:out.fps.slice(2).sort((a,b)=>a-b)[out.fps.length>>1],errs:errs.length}));
})();
