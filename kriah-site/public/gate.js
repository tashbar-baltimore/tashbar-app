/* The Royal Gate and the courtyard (FRONT-DOOR-PLAN.md, build step 1).
   Every day he starts at the gate: he reads four letters he knows, each one a gold coin that lights a jewel on the gate.
   When all four shine, the gate opens and Yanky walks in. Then "Who is reading with you today?", then the courtyard:
   one gold door (today's reading with the grown-up) and four side doors (Warm-up Garden, Library, Treasury, Map Room).
   The General speaks in short lines. Pictures: art/kk-*.webp (order KRIAH-GATE-1). Never compares children. */
(function(root){
"use strict";
const A = n => 'art/'+n+'.webp';
const esc = t => String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const snd = (n,v) => root.KriahGame && root.KriahGame.Sound.play(n,v);
// where the four round jewels sit on the gate plate in kk-gate-closed (percent of the picture)
const JEWELS = [[40.0,19.9],[46.5,19.9],[53.2,19.9],[59.9,19.9]];
// the doors in kk-courtyard (left, top, width, height in percent)
const DOORS = {gold:[41.6,16,17,41], garden:[5.3,45,7.2,25], library:[18.6,49,5.8,21], treasury:[76.1,49,5.9,21], map:[88.3,45,7.4,25]};
const WHO = [['Abba','Read with Abba'],['Ima','Read with Ima'],['My rebbe','Read with my rebbe'],['A big brother','Read with my big brother'],['A tutor','Read with my tutor'],['Someone else','Read today']];
const general = (pose, cls) => `<div class="kkgen ${cls||''}" style="--p:${pose}" aria-hidden="true"></div>`;
const say = (t, cls) => `<p class="kksay ${cls||''}" aria-live="polite">${esc(t)}</p>`;
let host = null;
function mount(scene, pic){
  close(); host = document.createElement('div'); host.className = 'kkstage'; host.setAttribute('role','dialog'); host.setAttribute('aria-label', scene==='gate'?'The Royal Gate':'The courtyard');
  host.innerHTML = `<div class="kkbox"><div class="kkscene ${scene}" style="background-image:url('${A(pic)}')"></div></div>`;
  document.body.appendChild(host); document.body.classList.add('inkk'); return host.querySelector('.kkscene'); }
function close(){ if(host){ host.remove(); host=null; } document.body.classList.remove('inkk'); }
const after = (ms, f) => setTimeout(() => { if(host) f(); }, still() ? Math.min(ms, 150) : ms);

/* The gate. o: {name, coins:[{show, pic, name}], fresh, onOpen(reader)} */
function gate(o){
  const sc = mount('gate', 'kk-gate-closed'); let lit = 0;
  sc.insertAdjacentHTML('beforeend', JEWELS.map(([x,y],i)=>`<i class="kkjewel" data-j="${i}" style="left:${x}%;top:${y}%"></i>`).join('')
    + `<div class="kkopen" style="background-image:url('${A('kk-gate-open')}')"></div><div class="kkyanky" aria-hidden="true"></div>`);
  host.insertAdjacentHTML('beforeend', `<div class="kkhud">${general(0)}${say(o.fresh?'Say these four letters with me. Then tap each one!':'Read me these four letters, and the gate opens!')}</div>
    <div class="kkcoins" role="group" aria-label="Four gold coins">${o.coins.map((c,i)=>`<button class="kkcoin" data-c="${i}" aria-label="${esc(c.name)}"><img src="${A(c.pic)}" alt=""><bdi dir="rtl" class="kkl">${esc(c.show)}</bdi></button>`).join('')}</div>
    <p class="kkhelp">${o.fresh?'Say each letter with him.':'He reads each letter aloud.'} Then tap it.</p><button class="kkskip" data-kk="skip">Skip the gate today</button>`);
  const $say = host.querySelector('.kksay'), $gen = host.querySelector('.kkgen');
  host.querySelector('[data-kk="skip"]').onclick = () => opened(true);
  host.querySelectorAll('.kkcoin').forEach(b => b.onclick = () => {
    if(b.disabled) return; b.disabled = true; const i = lit++, j = sc.querySelector(`[data-j="${i}"]`), c = o.coins[+b.dataset.c];
    snd('sfx-coin-'+(1+i%4)); const r1 = b.getBoundingClientRect(), r2 = j.getBoundingClientRect();
    const fly = b.cloneNode(true); fly.className = 'kkcoin kkfly'; fly.removeAttribute('data-c'); Object.assign(fly.style, {left:r1.left+'px', top:r1.top+'px', width:r1.width+'px', height:r1.height+'px'});
    host.appendChild(fly); b.classList.add('spent');
    requestAnimationFrame(() => requestAnimationFrame(() => { const s = r2.width / r1.width;
      fly.style.transform = `translate(${r2.left + r2.width/2 - (r1.left + r1.width/2)}px, ${r2.top + r2.height/2 - (r1.top + r1.height/2)}px) scale(${s})`; }));
    after(650, () => { fly.remove(); j.classList.add('on'); j.innerHTML = `<bdi dir="rtl">${esc(c.show)}</bdi>`; snd('sfx-bell-'+(1+i%4), .5);
      if(i < 3){ $say.textContent = ['Yes! Three more.','Two more. Strong reading!','One more, and the gate opens!'][i]; return; }
      $gen.style.setProperty('--p', 3); $say.textContent = 'Well done, '+o.name+'! Open the gate!'; host.querySelectorAll('.kkcoins,.kkhelp').forEach(x=>x.remove());
      after(900, () => opened(false)); });
  });
  function opened(skip){
    const sk = host.querySelector('.kkskip'); if(sk) sk.remove(); host.querySelectorAll('.kkcoins,.kkhelp').forEach(x=>x.remove());
    if(!skip){ snd('sfx-whoosh'); after(300, () => snd('sfx-fanfare-1')); }
    sc.classList.add('opening'); after(skip?200:2600, () => who());
  }
  function who(){ $gen.style.setProperty('--p', 4); $say.textContent = 'Who is reading with you today?';
    host.insertAdjacentHTML('beforeend', `<div class="kkwho" role="group" aria-label="Who is reading with you today?">${WHO.map(([w],i)=>`<button class="${i?'':'gold'}" data-w="${i}">${esc(w)}</button>`).join('')}</div>`);
    host.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { snd('sfx-pop-2', .5); o.onOpen(WHO[+b.dataset.w]); });
    const f = host.querySelector('[data-w]'); if(f) f.focus(); }
}

/* The courtyard. o: {rank (html), read: label of the gold door, line, onGo(where)} where = read|garden|library|treasury|map|grownups|boys */
function courtyard(o){
  const sc = mount('court', 'kk-courtyard');
  const spot = k => { const [l,t,w,h] = DOORS[k]; return `<button class="kkdoor ${k==='gold'?'kkgold':''}" data-door="${k==='gold'?'read':k}" tabindex="-1" aria-hidden="true" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%"></button>`; };
  sc.insertAdjacentHTML('beforeend', Object.keys(DOORS).map(spot).join(''));
  host.insertAdjacentHTML('beforeend', `<div class="kktop">${o.rank}<span class="grow"></span><button data-door="boys">Readers</button><button data-door="grownups">For grown-ups</button></div>
    <div class="kkhud court">${general(1)}${say(o.line)}</div>
    <nav class="kkdock" aria-label="Doors"><button data-door="garden"><b>Warm-up Garden</b><small>He plays alone</small></button><button data-door="library"><b>Library</b><small>Memory pictures</small></button>
      <button class="gold kkmain" data-door="read"><b>${esc(o.read)}</b><small>10 minutes</small></button><button data-door="treasury"><b>Treasury</b><small>His jewels</small></button><button data-door="map"><b>Map Room</b><small>His rooms</small></button></nav>`);
  host.querySelectorAll('[data-door]').forEach(b => b.onclick = () => { const d = b.dataset.door; snd(d==='read'?'sfx-chest':'sfx-door-slide', .6);
    const go = () => { close(); o.onGo(d); };
    if(d!=='read' || still()) return go(); sc.classList.add('enter'); after(700, go); });
  const g = host.querySelector('.kkdock .gold'); if(g) g.focus({preventScroll:true});
}

/* The Warm-up Garden: games he plays alone. They never count as his reading. */
function garden(o){
  const sc = mount('garden', 'kk-warmup-garden');
  host.insertAdjacentHTML('beforeend', `<div class="kkhud">${general(2,'small')}${say('Warm up your eyes! These games are just for you.')}</div>
    <nav class="kkdock" aria-label="Games"><button data-g="catch"><b>Catch the letter</b></button><button data-g="build"><b>Build the word</b></button><button data-g="pegs"><b>Which picture?</b></button><button data-g="court"><b>Back to the courtyard</b></button></nav>`);
  host.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { snd('sfx-pop-1', .5); close(); o.onGo(b.dataset.g); });
}

root.KriahGate = {gate, courtyard, garden, close, WHO};
})(window);
