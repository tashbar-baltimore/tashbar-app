/* Kriyah Kingdom: THE OPENING TOUR (HoS 2026-12-18, HOS-1218-3: "a quick demo ... get the kid excited where you can go.
   Where's the steps? Where's he going with all of it?").
   About 25 seconds over the painted map of the whole kingdom (order KRIAH-GATE-1, cut from its original into six sharp pieces, the TILES below):
   the gate where his road starts, then the 10 lands in order up to the Chumash Hall, each light coming on as the camera reaches it,
   a light at "You are here", what he wins on the way (each castle, and a new rank at the lands that give one), and the General:
   "This is your kingdom. Let's go!" Then one gold button: his first step.
   It plays by itself the first time he comes into the courtyard (app.js court(), K.S.tourSeen) and from the courtyard's map button.
   Rules kept: no word on the picture (every name sits under it, HOS-1218-4); the lights stand still and light once (HOS-1218-5);
   one eased camera move from place to place, transform only, the 3D world behind it paused (HOS-1218-1);
   never stuck: if the map cannot load in 4 seconds there is no tour, and "Skip" is always there for the grown-up. */
(function(root){
"use strict";
const A = n => '/pics/'+n+'.webp';
// the land pictures it shows (named here so the site copies them): 'kk-fortress-open' 'kk-bridge-open' 'kk-gate-open' 'kk-tower-open' 'kk-secrets-open' 'kk-siddur-open'
const TILES = ['kk-kingdom-map-t1','kk-kingdom-map-t2','kk-kingdom-map-t3','kk-kingdom-map-t4','kk-kingdom-map-t5','kk-kingdom-map-t6'];   // 3 x 2 pieces of 1050 x 675
const MW = 3150, MH = 1350;
// where each place is on the map (% of the picture), checked on the painting: the gate at the bottom, then the lands in course order
const GATE = [51.4, 89];
const AT = [[21.5,50],[38,58],[68.5,58],[72.3,40],[73.6,64],[72.3,25],[54.5,45],[38.6,24],[60.5,22],[65,8.5]];
// what he becomes at the end of a land (app.js RANK_LAND: Gatekeeper after land 2, Palace Guard 5, Captain 6, Royal Advisor 7, Prince 9)
const RANK = {2:'Gatekeeper', 5:'Palace Guard', 6:'Captain of the Guard', 7:'Royal Advisor', 9:'Prince of the Kingdom'};
const SAY = {2:'Here you become a Gatekeeper!', 5:'Here, a Palace Guard!', 6:'Here, a Captain!', 7:'Here, a Royal Advisor!', 9:'At the top, you become a Prince!'};
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = t => String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const snd = n => { const S = root.KriahSound; if(S && S[n]) try{ S[n](); }catch(e){} };
const say = t => { if(root.KKSay) KKSay.speak(t); };
const load = (src, ms) => new Promise(r => { const i = new Image(); let d = false; const end = ok => { if(!d){ d = true; r(ok); } };
  i.onload = () => (i.decode ? i.decode().then(() => end(true), () => end(true)) : end(true)); i.onerror = () => end(false); i.src = src; setTimeout(() => end(false), ms); });
let pre = null;
// start loading the map early (while the gate plays), so the tour is ready the moment he walks in
const PICS = ['kk-fortress-open','kk-bridge-open','kk-gate-open','kk-tower-open','kk-secrets-open','kk-siddur-open','kk2-yanky-wave','kk2-general-salute','kk2-general-cheer'];
function preload(){ return pre || (pre = (PICS.forEach(n => load(A(n), 8000)), Promise.all(TILES.map(n => load(A(n), 4000))).then(a => a.every(Boolean)))); }   // the small pictures load alongside, never waited for
const CSS = `
.kktour{position:fixed;inset:0;z-index:60;background:#0d1a2b;display:flex;flex-direction:column;color:#fff;opacity:0;transition:opacity .5s}
.kktour.in{opacity:1}.kktour.out{opacity:0}
.kkt-view{position:relative;flex:1 1 auto;min-height:0;overflow:hidden;contain:strict}
.kkt-map{position:absolute;left:0;top:0;width:${MW}px;height:${MH}px;transform-origin:0 0;will-change:transform;transition:transform 1.5s cubic-bezier(.45,0,.2,1)}
.kkt-map img{position:absolute;width:${MW/3+2}px;height:${MH/2+2}px;display:block;user-select:none;-webkit-user-drag:none}
.kkt-l{position:absolute;width:96px;height:96px;margin:-48px 0 0 -48px;border-radius:50%;background:radial-gradient(circle,#fffbe6 0 22%,#ffd34d55 45%,#ffd34d00 70%);opacity:.35;transform:scale(.8);transition:opacity .5s,transform .5s cubic-bezier(.3,1.6,.5,1)}
.kkt-l.on{opacity:1;transform:scale(1.6)}
.kkt-l.done{opacity:1;transform:scale(1.3);background:radial-gradient(circle,#ffe58a 0 30%,#ffd34d88 48%,#ffd34d00 70%)}
.kkt-l.here{opacity:1;transform:scale(1.9);background:radial-gradient(circle,#fff 0 20%,#fff3b0 30%,#ffd34dcc 46%,#ffd34d00 70%);box-shadow:0 0 0 3px #fff8}
.kkt-map img.kkt-me{position:absolute;width:auto;height:190px;transform:translate(-50%,-100%);opacity:0;transition:opacity .6s;filter:drop-shadow(0 6px 10px #0008);pointer-events:none}
.kkt-map img.kkt-me.on{opacity:1}
.kkt-bar{flex:none;display:flex;align-items:center;gap:14px;padding:12px max(14px,env(safe-area-inset-left)) max(14px,env(safe-area-inset-bottom));background:#0d1a2bf2;min-height:118px}
.kkt-gen{flex:none;width:84px;height:96px;object-fit:contain;object-position:bottom}
.kkt-pic{flex:none;width:84px;height:84px;border-radius:14px;object-fit:cover;border:2px solid #ffd34d;background:#ffffff14}
.kkt-pic[hidden]{display:none}
.kkt-txt{flex:1 1 auto;min-width:0}
.kkt-txt b{display:block;font-size:22px;line-height:1.2}
.kkt-txt span{display:block;font-size:17px;color:#ffe9a8;margin-top:4px}
.kkt-steps{display:flex;gap:5px;margin-top:8px}.kkt-steps i{width:16px;height:6px;border-radius:3px;background:#ffffff33}.kkt-steps i.d{background:#ffd34d}.kkt-steps i.h{background:#fff}
.kkt-go{flex:none}
.kkt-go button.gold{min-height:60px;font-size:22px;padding:12px 28px}
.kkt-go button.gold[hidden]{display:none}
.kkt-skip{min-height:44px;padding:6px 18px;border-radius:999px;background:transparent;color:#fff;border:1px solid #ffffff66;font-size:16px}
.kkt-skip[hidden]{display:none}
@media (max-width:640px){.kkt-bar{flex-wrap:wrap;gap:10px;min-height:0}.kkt-gen{width:60px;height:70px}.kkt-pic{width:64px;height:64px}.kkt-txt{flex-basis:calc(100% - 160px)}.kkt-txt b{font-size:19px}.kkt-txt span{font-size:16px}.kkt-go{flex-basis:100%}.kkt-go button.gold{width:100%}.kkt-go{display:flex;justify-content:flex-end}}
@media (prefers-reduced-motion: reduce){.kkt-map,.kkt-l,.kktour{transition:none}}`;
/* play({here: the land he is in (0-9), lands: KriahCourse.LANDS, onGo(): his first step, onEnd(): the tour is over (seen)}) */
async function play(o){
  o = o || {}; const LANDS = o.lands || (root.KriahCourse && KriahCourse.LANDS) || [];
  if(document.querySelector('.kktour') || LANDS.length < AT.length) return false;
  const ok = await preload(); if(!ok) return false;   // never stuck: no map, no tour
  if(!document.getElementById('kktour-css')){ const s = document.createElement('style'); s.id = 'kktour-css'; s.textContent = CSS; document.head.appendChild(s); }
  const here = Math.max(0, Math.min(AT.length-1, o.here|0));
  const el = document.createElement('div'); el.className = 'kktour'; el.setAttribute('role','dialog'); el.setAttribute('aria-label','Your kingdom');
  el.innerHTML = `<div class="kkt-view"><div class="kkt-map">${TILES.map((n,i)=>`<img src="${A(n)}" alt="" style="left:${(i%3)*MW/3}px;top:${Math.floor(i/3)*MH/2}px">`).join('')}
      ${AT.map(([x,y],u)=>`<i class="kkt-l" data-u="${u}" style="left:${x}%;top:${y}%"></i>`).join('')}<i class="kkt-l" data-u="g" style="left:${GATE[0]}%;top:${GATE[1]}%"></i>
      <img class="kkt-me" src="${A('kk2-yanky-wave')}" alt="" style="left:${AT[here][0]}%;top:${AT[here][1]-2}%"></div></div>
    <div class="kkt-bar"><img class="kkt-gen" src="${A('kk2-general-arms')}" alt=""><img class="kkt-pic" alt="" hidden>
      <div class="kkt-txt" aria-live="polite"><b></b><span></span><div class="kkt-steps" aria-hidden="true">${AT.map(()=>'<i></i>').join('')}</div></div>
      <div class="kkt-go"><button class="kkt-skip" data-t="skip">Skip</button><button class="gold" data-t="go" hidden>Let's go!</button></div></div>`;
  document.body.appendChild(el); document.body.classList.add('kkhold');   // world.js: the 3D courtyard behind it rests
  const view = el.querySelector('.kkt-view'), map = el.querySelector('.kkt-map'), name = el.querySelector('.kkt-txt b'), win = el.querySelector('.kkt-txt span'),
    pic = el.querySelector('.kkt-pic'), gen = el.querySelector('.kkt-gen'), go = el.querySelector('[data-t=go]'), steps = [...el.querySelectorAll('.kkt-steps i')],
    light = u => el.querySelector(`.kkt-l[data-u="${u}"]`);
  let timers = [], over = false, at = null;
  const after = (ms, f) => timers.push(setTimeout(() => { if(!over) f(); }, still() ? Math.min(ms, 400) : ms));
  // the camera: cover the view at least; zoomed in on a place; never an empty edge
  const fit = () => { const w = view.clientWidth, h = view.clientHeight; return {w, h, cover: Math.max(w/MW, h/MH), contain: Math.min(w/MW, h/MH)}; };
  const look = (p, zoom) => { at = [p, zoom]; const F = fit(), s = zoom ? Math.max(F.cover*1.3, F.contain*2.4) : F.cover, x = p[0]/100*MW*s, y = p[1]/100*MH*s;
    const tx = Math.min(0, Math.max(F.w - MW*s, F.w/2 - x)), ty = Math.min(0, Math.max(F.h - MH*s, F.h/2 - y));
    map.style.transform = `translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0) scale(${s.toFixed(4)})`; };
  const onSize = () => { if(at){ map.style.transition = 'none'; look(at[0], at[1]); void map.offsetWidth; map.style.transition = ''; } };
  addEventListener('resize', onSize);
  const show = (t, w, src) => { name.textContent = t; win.textContent = w || ''; if(src){ const u = A(src); if(pic.getAttribute('src') !== u){ pic.hidden = true; pic.onload = () => { pic.hidden = false; }; pic.src = u; } else pic.hidden = !pic.complete; } else pic.hidden = true; };   // the box shows only with its picture in
  const end = how => { if(over) return; over = true; timers.forEach(clearTimeout); removeEventListener('resize', onSize); removeEventListener('keydown', key);
    document.body.classList.remove('kkhold'); if(root.KKSay) KKSay.stop(); el.classList.add('out'); setTimeout(() => el.remove(), still() ? 0 : 450);
    if(o.onEnd) o.onEnd(how); if(how === 'go' && o.onGo) o.onGo();
    else { const w = document.querySelector('.kkguide .kkscroll p'); if(w && w.textContent.trim()) setTimeout(() => say(w.textContent.trim()), 500); } };   // skipped: the courtyard's General says his line (the tour spoke over it)
  const key = e => { if(e.key === 'Escape') end('skip'); };
  addEventListener('keydown', key);
  el.querySelector('[data-t=skip]').onclick = () => { snd('tap'); end('skip'); };
  go.onclick = () => { snd('enter'); end('go'); };
  // 1. the whole kingdom
  map.style.transition = 'none'; look([50, 50], false); void map.offsetWidth; map.style.transition = '';
  requestAnimationFrame(() => el.classList.add('in'));
  show('This is your kingdom!', 'Ten lands, from the gate to the Chumash Hall.'); after(900, () => say('This is your kingdom!'));
  // 2. the gate: his road starts here
  let t = 2800;
  after(t, () => { look(GATE, true); after(600, () => show('The gate', 'Your road starts here.')); after(1300, () => { light('g').classList.add('on'); snd('tap'); }); say('Your road starts here.'); });
  t += 2400;
  // 3. every land in order: the camera goes there, its light comes on, what he wins there
  LANDS.slice(0, AT.length).forEach((L, u) => {
    const stay = u === here || RANK[u] ? 2300 : 1600;
    after(t, () => { look(AT[u], true);
      const isHere = u === here, rank = RANK[u];
      after(600, () => show((isHere ? 'You are here: ' : '') + L.name, (rank ? 'Win it: you become a ' + rank + '!' : 'Win its castle.'), (L.pic || 'kk-fortress') + '-open'));
      after(1300, () => { const l = light(u); l.classList.add(u < here ? 'done' : isHere ? 'here' : 'on'); steps[u].className = u < here ? 'd' : isHere ? 'h' : '';
        snd(isHere || rank ? 'jewel' : 'tap'); if(isHere){ gen.src = A('kk2-general-salute'); el.querySelector('.kkt-me').classList.add('on'); } else if(gen.getAttribute('src') !== A('kk2-general-arms')) gen.src = A('kk2-general-arms'); });
      if(isHere) after(1200, () => say('You are here!')); else if(SAY[u]) after(1200, () => say(SAY[u])); });
    t += stay; });
  // 4. back to the whole kingdom, his light the brightest; the General; the one gold button
  after(t, () => { look(AT[here], false); for(let u = 0; u < AT.length; u++){ light(u).className = 'kkt-l ' + (u < here ? 'done' : u === here ? 'here' : 'on'); } el.querySelector('.kkt-me').classList.add('on');
    gen.src = A('kk2-general-cheer'); show('This is your kingdom. Let\'s go!', '', null); say('This is your kingdom. Let\'s go!'); snd('open');
    go.hidden = false; el.querySelector('[data-t=skip]').hidden = true; try{ go.focus({preventScroll:true}); }catch(e){} });
  if(o.onStart) o.onStart();
  return true;
}
root.KriahTour = {play, preload, AT, GATE};
})(typeof self !== "undefined" ? self : this);
