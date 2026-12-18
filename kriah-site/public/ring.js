/* Kriyah Kingdom: THE RING OF FLOATING ICONS (FEEDBACK HOS-1218-14, HoS 2026-12-18: "I like the floating icon type symbol things that
   we have in the rooms of Royal Road ... very clean and very fun to use. They float and they're not buttons ... wherever we can put them").
   The same ring as 2.0's room ring (v2/app/royal/ring.js on claude/v2-all; docs/v2-all/RULES.md rule 19): picture icons on a slow ring,
   the one in front a little bigger with its name UNDER it (never on it), the others smaller and further back; swipe, the arrows or the
   arrow keys turn it; left alone 15 seconds it turns on by itself, one place at a time. Each icon floats gently up and down: never a loop
   that grows and shrinks or pops in and out (HOS-1218-5). Reduce motion: still, and turns are instant.
   Kept light for a school Chromebook (HOS-1218-1): plain pictures moved by transform only, no second 3D canvas, no work a frame while
   it rests. The icons are the place's own elements (buttons with their data-*), so the place keeps its own tap rules (gate.js go():
   on a touch screen the first tap says the name, the second goes). A tap on an icon also brings it to the front.
   Use: KriahRing.make(nav, {start}) where nav holds the icons, each <button class="kkri"><img class="kkrimg"><b class="kkrname"><span>name</span><small>note</small></b></button>.
   Returns {goTo(i), turn(d), front, stop()}. */
(function(root){
'use strict';
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function make(nav, o){ o = o || {};
  const items = [...nav.querySelectorAll('.kkri')], n = items.length; if(!n) return null;
  const TAU = Math.PI*2, wrap = n >= 4, STEP = wrap ? TAU/n : .62;   // fewer than four: a fan in front, none hidden behind another
  nav.classList.add('kkring'); nav.setAttribute('role', 'group');
  const prev = document.createElement('button'), next = document.createElement('button');
  prev.className = 'kkrarrow l'; next.className = 'kkrarrow r'; prev.setAttribute('aria-label', 'Turn'); next.setAttribute('aria-label', 'Turn');
  prev.innerHTML = '<span aria-hidden="true">&#8249;</span>'; next.innerHTML = '<span aria-hidden="true">&#8250;</span>'; if(n > 1) nav.append(prev, next);
  let idx = Math.max(0, Math.min(n-1, o.start||0)), ang = -idx*STEP, vel = 0, raf = 0, last = 0, idle = 0, drag = null, front = -1, on = true;
  const mod = (a, m) => ((a % m) + m) % m;
  const frontOf = () => wrap ? mod(Math.round(-ang/STEP), n) : Math.max(0, Math.min(n-1, Math.round(-ang/STEP)));
  function lay(){ const W = nav.clientWidth, H = nav.clientHeight, size = items[0].offsetWidth || 120, R = Math.min(W*(W < 600 ? .33 : .4), wrap ? Math.max(size*1.25, n*size*.32) : size*1.5), f = frontOf();
    items.forEach((b, i) => { const th = i*STEP + ang, x = Math.sin(th)*R, depth = wrap ? (Math.cos(th)+1)/2 : Math.max(0, 1-Math.abs(th)/(STEP*2.2)),
        k = i===f ? 1 : 0, s = (.55 + .33*depth) + k*.22, y = -(1-depth)*Math.min(H*.42, size*.95);   // the ring seen from a little above: the ones behind rise above the front one, never hidden behind it
      b.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(3)})`; b.style.zIndex = String(10 + Math.round(depth*20) + k*10);
      b.style.opacity = (wrap ? .5 + .5*depth : depth > .05 ? .6 + .4*depth : 0).toFixed(2); b.style.pointerEvents = depth < .08 && !wrap ? 'none' : ''; });
    if(f !== front){ if(front >= 0 && items[front]) items[front].classList.remove('front'); front = f; items[f].classList.add('front'); if(o.front) o.front(f); } }
  function frame(t){ raf = 0; if(!on) return; const dt = Math.min(.05, (t - (last||t))/1000); last = t;
    if(!drag){ const target = -idx*STEP; if(still()){ ang = target; vel = 0; } else { const K = 40; vel += ((target - ang)*K - vel*2*Math.sqrt(K))*dt; ang += vel*dt; }
      if(Math.abs(target - ang) < .0015 && Math.abs(vel) < .002){ ang = target; vel = 0; lay(); last = 0; return; } }   // at rest: no work a frame
    lay(); raf = requestAnimationFrame(frame); }
  const kick = () => { if(!raf && on){ last = 0; raf = requestAnimationFrame(frame); } };
  const wake = () => { clearTimeout(idle); if(!still() && wrap) idle = setTimeout(function tick(){ if(!on || !nav.isConnected) return; turn(1, true); idle = setTimeout(tick, 4000); }, 15000); };
  function goTo(i, self){ if(wrap){ let d = mod(i - mod(idx, n), n); if(d > n/2) d -= n; idx += d; } else idx = Math.max(0, Math.min(n-1, i)); if(!self) wake(); kick(); }
  function turn(d, self){ if(wrap) idx += d; else idx = Math.max(0, Math.min(n-1, idx + d)); if(!self) wake(); kick(); }
  prev.onclick = () => turn(-1); next.onclick = () => turn(1);
  nav.addEventListener('keydown', e => { if(e.key==='ArrowLeft'){ turn(-1); e.preventDefault(); } else if(e.key==='ArrowRight'){ turn(1); e.preventDefault(); } });
  items.forEach((b, i) => { b.addEventListener('pointerdown', () => goTo(i), true); b.addEventListener('focus', () => goTo(i)); b.style.setProperty('--f', (i*.7%4).toFixed(1)+'s'); });
  // a swipe anywhere on the ring turns it; a short touch is a tap (the icon's own rule)
  nav.addEventListener('pointerdown', e => { if(e.target.closest('.kkrarrow')) return; drag = {x: e.clientX, a: ang, moved: false}; wake(); }, true);
  addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up); addEventListener('resize', lay);
  function mv(e){ if(!drag) return; const dx = e.clientX - drag.x; if(Math.abs(dx) > 10) drag.moved = true; if(drag.moved){ ang = drag.a + dx/Math.max(240, nav.clientWidth)*(wrap ? 3.4 : 1.6); lay(); } }
  function up(){ const d = drag; drag = null; if(!d || !d.moved) return; const k = Math.round(-ang/STEP); idx = wrap ? k : Math.max(0, Math.min(n-1, k)); vel = 0; kick(); }
  lay(); requestAnimationFrame(lay); wake();
  return {goTo, turn, get front(){ return frontOf(); },
    stop(){ on = false; clearTimeout(idle); cancelAnimationFrame(raf); removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); removeEventListener('resize', lay); } };
}
root.KriahRing = {make};
})(window);
