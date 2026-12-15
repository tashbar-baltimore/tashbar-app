/* Kriyah Kingdom: trace the letter with a finger (Orton-Gillingham: see it, say it, trace it).
   The letter is big; a road runs along its shape, an orange ring shows where the finger goes next,
   and the road turns gold where he has been. Tapping along the road works too. He traces it 3 times,
   saying its sound each time. Roads and outlines: trace.js (from 2.0 Kindergarten Kriyah). */
(function(){
const NS='http://www.w3.org/2000/svg';
const base = c => String(c||'').replace(/[ְ-ׇ]/g,'');      // the letter without dagesh or nekudos
const has = c => !!(window.KriahTrace && window.KriahTrace[base(c)]);
const mk = (tag, at, parent) => { const e=document.createElementNS(NS, tag); for(const k in at) e.setAttribute(k, at[k]); if(parent) parent.appendChild(e); return e; };

/* draws one letter in el and calls onDone() when every stroke is traced */
function traceOnce(el, ch, onDone){
  const T=window.KriahTrace[base(ch)], W=T.adv+16, R=9;
  // the end letters (ך ן ף ץ) and ק go below the line, so the box grows down for them
  const lo=Math.min(0,...T.strokes.flat().map(p=>p[1])), H=86+Math.max(0,-lo-2);
  el.innerHTML=''; const svg=mk('svg',{viewBox:`-8 -76 ${W} ${H}`, class:'tracesvg', role:'img', 'aria-label':'Trace the letter'}, el);
  const g=mk('g',{transform:'scale(1,-1)'}, svg);
  mk('path',{d:T.d, class:'tr-shape'}, g);
  const roads=T.strokes.map(s=>mk('polyline',{points:s.map(p=>p.join(',')).join(' '), class:'tr-road'}, g));
  const lit=T.strokes.map(()=>mk('polyline',{points:'', class:'tr-lit'}, g));
  T.strokes.forEach(s=>mk('circle',{cx:s[0][0], cy:s[0][1], r:2.2, class:'tr-start'}, g));
  const ring=mk('circle',{r:R*0.8, class:'tr-ring'}, g);
  let si=0, pi=0, done=false;
  const place=()=>{ const p=T.strokes[si][pi]; ring.setAttribute('cx',p[0]); ring.setAttribute('cy',p[1]); };
  const draw=()=>{ lit[si].setAttribute('points', T.strokes[si].slice(0,pi).map(p=>p.join(',')).join(' ')); };
  place();
  const at=e=>{ const m=g.getScreenCTM(); if(!m) return null; const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()); return [q.x,q.y]; };
  const step=e=>{ if(done) return; const q=at(e); if(!q) return;
    let moved=false;
    while(!done){ const p=T.strokes[si][pi]; if(Math.hypot(q[0]-p[0], q[1]-p[1])>R) break;
      pi++; moved=true; draw();
      if(pi>=T.strokes[si].length){ roads[si].classList.add('done'); si++; pi=0;
        if(si>=T.strokes.length){ done=true; ring.remove(); svg.classList.add('glow'); setTimeout(onDone, 500); break; } } }
    if(moved&&!done) place(); };
  let down=false;
  svg.addEventListener('pointerdown', e=>{ down=true; try{ svg.setPointerCapture(e.pointerId); }catch(x){} step(e); });
  svg.addEventListener('pointermove', e=>{ if(down) step(e); });
  svg.addEventListener('pointerup', ()=>{ down=false; });
  svg.addEventListener('pointercancel', ()=>{ down=false; });
}

/* the full screen: trace it 3 times, saying its sound; then done() */
function open(ch, label, done){
  const o=document.createElement('div'); o.className='stageover traceover'; o.setAttribute('role','dialog');
  o.innerHTML=`<div class="tracecard"><p class="trtag">Trace it with your finger</p><h2>${label||''}</h2>
    <p class="trsay">Say its sound each time you trace it.</p><div class="trdots"><i></i><i></i><i></i></div>
    <div class="trbox"></div><div class="row" style="justify-content:center"><button class="plain" id="trskip">Done</button></div></div>`;
  document.body.appendChild(o);
  const box=o.querySelector('.trbox'), dots=o.querySelectorAll('.trdots i'); let n=0;
  const end=()=>{ o.remove(); done&&done(n); };
  o.querySelector('#trskip').onclick=end;
  const go=()=>traceOnce(box, ch, ()=>{ dots[n].classList.add('on'); n++;
    try{ window.KriahGame.Sound.play(n>=3?'sfx-fanfare-2':'sfx-star-'+n); }catch(e){}
    if(n>=3){ o.querySelector('#trskip').className='gold'; o.querySelector('#trskip').textContent='Done, next'; return; }
    setTimeout(go, 400); });
  go();
  return { el:o, close:end };
}
window.KriahTracer = { has, open, traceOnce, base };
})();
