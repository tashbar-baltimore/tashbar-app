/* Kriyah Kingdom: the game stage (the kingdom in the sky).
   Pictures are the 2.0 Kingdom art from the shared library (/pics/pics, served at art/): sky, far mountains,
   clouds, the treasure chest, the royal gate's two doors and the hall behind them. Everything else is drawn here.
   What the boy sees: each letter or word comes down from the heavens (a new one bursts up out of the mountain),
   floats while he reads, flies into the chest when he reads it right, and floats back up to come again when not.
   Every 8 he gets up and moves. At the end the royal gate opens. Solo play is only "Catch the letter",
   a look-alike game that needs no listener (he taps the shape, he does not read aloud). */
(function(){
const A = n => '/pics/'+n+'.webp';
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s==null?'':s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const snd = n => { try{ window.KriahGame.Sound.play(n); }catch(e){} };
let root, chest, chestN, ear, count=0;

function mount(){
  if(root) return;
  root = document.createElement('div'); root.id='stage'; root.setAttribute('aria-hidden','true'); root.hidden=true;
  const pano = (cls, base) => `<div class="pano ${cls}">${[1,2,3].map(i=>`<img src="${A(base+'-'+i)}" alt="">`).join('')}</div>`;
  root.innerHTML = pano('sky','ycw-c-sky') + `<div class="drift d1"><img src="${A('ycw-k-clouds')}" alt=""><img src="${A('ycw-k-clouds')}" alt=""></div>`
    + pano('far','ycw-k-far') + `<div class="drift d2"><img src="${A('ycw-k-clouds')}" alt=""><img src="${A('ycw-k-clouds')}" alt=""></div><div class="peakglow"></div>`;
  document.body.prepend(root);
  chest = document.createElement('div'); chest.id='chest'; chest.hidden=true;
  chest.innerHTML = `<img src="${A('ycw-k-chest')}" alt=""><b>0</b>`; chest.title='Read right today';
  document.body.appendChild(chest); chestN = chest.querySelector('b');
  // the ear (VOICE, WORLD-PLAN 8.1): on a screen with no General (a garden game, a palace room) he taps it to hear the last line again
  ear = document.createElement('button'); ear.id='kkear'; ear.type='button'; ear.hidden=true; ear.setAttribute('aria-label','Say it again'); ear.title='Say it again';
  ear.addEventListener('click', e => { e.stopPropagation(); if(window.KKSay) KKSay.again(); }); document.body.appendChild(ear);
}
function rectMid(el){ const r=el.getBoundingClientRect(); return {x:r.left+r.width/2, y:r.top+r.height/2, w:r.width, h:r.height}; }
function sparks(x, y, n, colors){
  if(still()) return;
  for(let i=0;i<n;i++){ const s=document.createElement('i'); s.className='spark'; s.style.left=x+'px'; s.style.top=y+'px';
    s.style.background=colors[i%colors.length]; document.body.appendChild(s);
    const a=Math.random()*Math.PI*2, d=40+Math.random()*110;
    s.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d}px)) scale(.2)`,opacity:0}],
      {duration:600+Math.random()*400, easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>s.remove(); }
}
function ghost(bigEl){ // a copy of the letter that can fly on its own while the next one comes down
  const r=bigEl.getBoundingClientRect(), cs=getComputedStyle(bigEl), g=document.createElement('div');
  g.className='ghost'; g.textContent=bigEl.textContent; g.dir='rtl';
  Object.assign(g.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',fontSize:cs.fontSize,lineHeight:r.height+'px'});
  document.body.appendChild(g); return g;
}

const MOVES = [
  ['Stand up and reach for the sky!', 'Stretch up as high as the clouds. Hold it.'],
  ['March like a royal guard!', 'Knees up high, 10 steps in place.'],
  ['Jump 5 times!', 'Count them out loud: 1, 2, 3, 4, 5.'],
  ['Touch your toes, then reach up tall!', 'Down to the floor, up to the sky. 3 times.'],
  ['Clap 3 times over your head!', 'Then 3 times behind your back.'],
  ['Stand on one foot like a flamingo!', 'Count to 5. Now the other foot.'],
];

const Stage = {
  on(){ mount(); document.body.classList.add('inrun'); root.hidden=false; chest.hidden=false; ear.hidden=!window.KKSay; },
  off(){ document.body.classList.remove('inrun','inpalace'); if(root){ root.hidden=true; chest.hidden=true; ear.hidden=true; } document.querySelectorAll('.stageover').forEach(x=>x.remove()); },
  setCount(n){ mount(); count=n; chestN.textContent=n; },
  /* the item arrives: from the heavens, or (new to him) bursting up out of the mountain */
  enter(bigEl, fresh){
    if(!bigEl) return;
    if(still()){ bigEl.classList.add('floating'); return; }
    if(fresh){ root.classList.remove('erupt'); void root.offsetWidth; root.classList.add('erupt');
      setTimeout(()=>{ const m={x:innerWidth/2,y:innerHeight*.86}; sparks(m.x,m.y,22,['#ffd34d','#fff3b0','#ff9f43']); }, 80);
      snd('sfx-level-1'); }
    bigEl.classList.add(fresh?'erupting':'falling');
    bigEl.addEventListener('animationend', function f(e){ if(e.target!==bigEl) return; bigEl.classList.remove('falling','erupting'); bigEl.classList.add('floating'); bigEl.removeEventListener('animationend', f); });
  },
  /* read right: the letter turns gold and flies into the chest */
  right(bigEl, fast){
    count++; if(!bigEl||still()){ if(chestN) chestN.textContent=count; return; }
    const g=ghost(bigEl), from=rectMid(bigEl), to=rectMid(chest); g.classList.add('gold');
    sparks(from.x, from.y, fast?26:14, ['#ffd34d','#fff3b0','#ffffff']);
    g.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${(to.x-from.x)*.45}px,${(to.y-from.y)*.45-80}px) scale(.7)`,opacity:1,offset:.5},{transform:`translate(${to.x-from.x}px,${to.y-from.y}px) scale(.12)`,opacity:.3}],
      {duration:fast?650:800, easing:'cubic-bezier(.4,0,.6,1)'}).onfinish=()=>{ g.remove(); chestN.textContent=count;
        chest.animate([{transform:'scale(1)'},{transform:'scale(1.25) rotate(-6deg)'},{transform:'scale(1)'}],{duration:350});
        sparks(to.x, to.y, 10, ['#ffd34d','#fff3b0']); };
  },
  /* not yet: it floats gently back up into the clouds. No buzzer. */
  wrong(bigEl){
    if(!bigEl||still()) return; const g=ghost(bigEl); g.classList.add('away');
    g.animate([{transform:'translateY(0) scale(1)',opacity:.9},{transform:'translateY(-60vh) scale(.6)',opacity:0}],{duration:1100,easing:'ease-in'}).onfinish=()=>g.remove();
  },
  /* a miss in a game (HoS 2026-12-18: "it can't be funner to mess up"): it greys where it stands for under a second, no flight, no sparks;
     the right answer is the show. Lessons keep wrong() above (gentle). */
  miss(bigEl){
    if(!bigEl) return; bigEl.classList.add('kkmiss'); setTimeout(()=>bigEl.classList.remove('kkmiss'), 800);
  },
  /* a miss costs him one from the chest (Catch); the number just changes, quietly */
  lose(){ mount(); if(count>0) count--; chestN.textContent=count; },
  /* every 8: up and move, 12 seconds, then back to the kingdom (the grown-up can skip) */
  breakTime(n, done){
    const [what, how] = MOVES[(n-1)%MOVES.length], o=document.createElement('div'); let left=12, t;
    o.className='stageover movebreak'; o.setAttribute('role','dialog');
    o.innerHTML=`<div class="mbcard"><p class="mbtag">Royal stretch</p><h2>${esc(what)}</h2><p>${esc(how)}</p>
      <div class="ring" style="--p:1"><b>${left}</b></div><button class="gold" id="mbgo">Back to the kingdom</button></div>`;
    document.body.appendChild(o); snd('sfx-chest');
    const end=()=>{ clearInterval(t); o.remove(); done(); };
    o.querySelector('#mbgo').onclick=end;
    t=setInterval(()=>{ left--; const r=o.querySelector('.ring'); if(!r){ clearInterval(t); return; } r.style.setProperty('--p', left/12); r.querySelector('b').textContent=left; if(left<=0) end(); },1000);
    return { stop:()=>{ clearInterval(t); o.remove(); } };
  },
  /* the end of a practice: the royal gate swings open onto the hall of light */
  gate(done){
    const o=document.createElement('div'); o.className='stageover gate'+(still()?' open':'');
    o.innerHTML=`<img class="hall" src="${A('ycw-k-gate-hall')}" alt=""><img class="door l" src="${A('ycw-k-gate-royal-door-l')}" alt=""><img class="door r" src="${A('ycw-k-gate-royal-door-r')}" alt="">`;
    document.body.appendChild(o); snd('sfx-fanfare-1');
    let gone=false; const go=()=>{ if(gone) return; gone=true; o.remove(); done(); };
    if(still()) return setTimeout(go, 400);
    requestAnimationFrame(()=>requestAnimationFrame(()=>o.classList.add('open')));
    setTimeout(()=>sparks(innerWidth/2, innerHeight/2, 40, ['#ffd34d','#fff3b0','#ffffff','#9ad7ff']), 700);
    setTimeout(()=>o.classList.add('fade'), 1500); setTimeout(go, 2000); o.onclick=go;
  },

  /* Catch the letter: he plays alone. Look-alikes fall from the sky; he taps only the one on the crown.
     A wrong tap shows him which letter it was (no buzzer). It trains telling the two apart by shape. */
  /* show, don't write: a glowing hand moves to each target in turn, taps it (a ring), and the General's voice says the line (say.js) */
  /* quiet (after his first rounds): no hand, but the direction is still what the ear says again (REVIEW 2026-12-17: it said the courtyard's old line) */
  demo(steps, done, ok, quiet){ const all=steps.map(s=>s[1]).filter(Boolean).join(' '); if(window.KKSay && KKSay.hold) KKSay.hold(all); if(quiet) return done();
    const h=document.createElement('div'); h.className='kkhand'; h.setAttribute('aria-hidden','true'); h.textContent='\u{1F446}'; document.body.appendChild(h);
    let k=0; const fin=()=>{ h.remove(); done(); };
    const next=()=>{ if(ok && !ok()) return h.remove(); if(k>=steps.length) return fin(); const [el, line]=steps[k++]; if(!el) return next(); const m=rectMid(el);
      h.style.left=(m.x-18)+'px'; h.style.top=(m.y+m.h/2+6)+'px'; h.classList.add('on'); el.classList.add('kkshown');
      if(line && window.KKSay) KKSay.label(line, all);
      setTimeout(()=>{ h.classList.add('tap'); sparks(m.x, m.y, 6, ['#ffd34d','#fff6c8']); }, 650);
      setTimeout(()=>{ h.classList.remove('tap'); el.classList.remove('kkshown'); next(); }, still()?1300:1500); };
    h.addEventListener('click', fin); setTimeout(next, 250); },
  catchGame(app, pair, cue, onEnd, opts){
    Stage.on(); Stage.setCount(0);
    const [want, other] = pair, secs = 45; let left=secs, hit=0, miss=0, lost=0, alive=true, spawnT, tick;
    app.innerHTML=`<section class="catch"><div class="crownbox"><span class="cl">Catch every</span><bdi dir="rtl" class="want">${esc(want)}</bdi><span class="cl">not</span><bdi dir="rtl" class="not">${esc(other)}</bdi></div>
      <p class="cue">${esc(cue||'')}</p><div class="ctimer">${left}</div><div class="field" id="field"></div>
      <div class="row cfoot"><button class="plain" data-go="home">Stop</button></div></section>`;
    const field=app.querySelector('#field');
    const drop=()=>{
      if(!alive) return; const isWant=Math.random()<.5, o=document.createElement('button');
      o.className='orb'; o.type='button'; o.dir='rtl'; o.textContent=isWant?want:other; o.dataset.w=isWant?'1':'';
      const W=field.clientWidth; o.style.left=Math.round(8+Math.random()*Math.max(10,W-110))+'px';
      const fall=Math.max(2600, 5200-(secs-left)*45);   // a little faster as he goes
      field.appendChild(o);
      const an=o.animate([{transform:'translateY(-120px)'},{transform:`translateY(${field.clientHeight+40}px)`}],{duration:still()?fall*1.6:fall,easing:'linear'});
      an.onfinish=()=>{ if(o.dataset.w&&!o.dataset.done) lost++; o.remove(); };
      o.onclick=()=>{ if(o.dataset.done) return; o.dataset.done='1'; const m=rectMid(o);
        if(o.dataset.w){ hit++; Stage.right(o, true); snd('sfx-coin-1'); an.cancel(); o.remove(); }
        else { miss++; if(hit>0){ hit--; Stage.lose(); } an.pause(); o.classList.add('nope'); o.innerHTML=`${esc(other)}<small>not ${esc(want)}</small>`; setTimeout(()=>o.remove(), 900); } };   // a wrong tap gives one back, quietly (HoS 2026-12-18)
      spawnT=setTimeout(drop, Math.max(550, 1100-(secs-left)*12));
    };
    const stop=()=>{ alive=false; clearTimeout(spawnT); clearInterval(tick); };
    const go=()=>{ if(!alive) return; tick=setInterval(()=>{ left--; const t=app.querySelector('.ctimer'); if(t) t.textContent=left; if(left<=0){ stop(); field.querySelectorAll('.orb').forEach(x=>x.remove()); onEnd({hit,miss,lost}); } },1000);
      drop(); };
    // a boy who cannot read is SHOWN what to do (WORLD-PLAN section 8): a glowing hand points at the one to catch, then the one to leave
    Stage.demo([[app.querySelector('.crownbox .want'), 'Catch this one!'], [app.querySelector('.crownbox .not'), 'Not this one!']], go, () => alive, !(opts && opts.demo));
    return { stop };
  },
};
window.KriahStage = Stage;
})();
