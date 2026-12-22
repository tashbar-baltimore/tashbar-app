/* Kriyah Kingdom: THE ROYAL RUN (SHIP audit 2026-12-22: "replace passive wandering with meaningful Midbar Dash-style movement,
   adventure, chizuk and visible accomplishment"; FOCUS-TRAINING: a skill the lesson already taught, every tap a real answer).
   After his lesson he does not wait for doors and camera walks: he RUNS from the lesson to the Garden, through his own eyes, up a
   golden path. Six gates come toward him, two at a time. The shield at the top shows a letter's MEMORY PICTURE from his lessons
   (the watermelon for Alef); he runs through the gate with that letter (the other is a look-alike he was taught, or another letter he
   knows). Picture to letter is the lesson's own skill; the first two gates also show the letter faintly on the shield (I do, we do).
   - Only letters his lessons have taught (app.js passes them); nothing untaught, no nekudos, no words. The machine never says Hebrew:
     the shield shows the letter, the General's lines are plain English (VOICE-LINES.md, "The Royal Run").
   - A miss is quiet (HOS-1218-15): the right gate glows and waits for him; that lamp lights silver, not gold. Never a loss, never a timer.
   - The pace adjusts every answer: two right in a row, the gates come faster; a miss, slower. A gate always waits once it is close.
   - What he did is seen: a lamp lights for every gate, and at the end the Garden gate opens with his letters shining over it.
   - It never counts as reading (the race rule, THE ONE SYSTEM B7) and pays nothing (money is the server's).
   KriahDash.run({letters:[today's first, ...], twins:c=>[look-alikes], name, art:n=>url, onEnd(result)}); .on(); .skip(); .stop() */
(function(root){
"use strict";
const N = 6, LAMP_GOLD = 'gold', LAMP_SILVER = 'silver';
const CHEER = ['Fast feet!', 'Sharp eyes!', 'You know it!', 'Strong running!', 'Keep going!', 'That is the one!'];
const JOKE = ['Whoa! Slow down! I can\'t keep up with you!', 'Wait for me! My boots are too heavy!'];   // GATE 12-22: the General puffs behind him
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const snd = (n, ...a) => { const S = root.KriahSound; if(S && S[n]) try{ S[n](...a); }catch(e){} };
const say = t => { if(root.KKSay) try{ root.KKSay.speak(t); }catch(e){} };
const base = c => String(c).normalize('NFD').replace(/[\u0591-\u05C7]/g, '');
let R = null;   // the run now: {el, timers, done}

const CSS = `
.kkrun{position:fixed;inset:0;z-index:65;overflow:hidden;background:linear-gradient(#7fc4ff,#cfeaff 42%,#9bd27a 42.2%,#5da544);user-select:none;-webkit-user-select:none;touch-action:manipulation;opacity:0;transition:opacity .35s}
.kkrun.in{opacity:1}.kkrun.out{opacity:0;transition:opacity .45s}
.kr-far{position:absolute;left:0;right:0;top:0;height:58%;background-size:cover;background-position:center 62%;transform-origin:50% 92%;transition:transform 1.2s cubic-bezier(.2,.7,.3,1),opacity .6s}
.kr-far.b{opacity:0}.kkrun.home .kr-far.b{opacity:1}
.kr-road{position:absolute;left:0;right:0;bottom:0;height:46%;clip-path:polygon(43% 0,57% 0,100% 100%,0 100%);
  background:repeating-linear-gradient(180deg,#f3dfaa 0 26px,#e7cc8c 26px 30px),#efd89d;background-size:100% 60px;box-shadow:inset 0 30px 30px -20px #0003}
.kr-road::before,.kr-road::after{content:"";position:absolute;top:0;bottom:0;width:3%;background:#c99a2e}
.kr-road::before{left:0;clip-path:polygon(43% 0,45% 0,4% 100%,0 100%);width:100%}.kr-road::after{right:0;clip-path:polygon(55% 0,57% 0,100% 100%,96% 100%);width:100%}
.kkrun.moving .kr-road{animation:krroad var(--sp,.5s) linear infinite}
@keyframes krroad{from{background-position:0 0}to{background-position:0 60px}}
.kr-view{position:absolute;inset:0;transform-origin:50% 60%}
.kkrun.moving .kr-view{animation:krbob .36s ease-in-out infinite alternate}
@keyframes krbob{from{transform:translateY(0)}to{transform:translateY(5px)}}
.kr-top{position:absolute;left:0;right:0;top:max(10px,env(safe-area-inset-top));display:flex;flex-direction:column;align-items:center;gap:8px;z-index:3;pointer-events:none}
.kr-lamps{display:flex;gap:10px;padding:6px 12px;border-radius:999px;background:#0d1a2b99}
.kr-lamps i{width:22px;height:22px;border-radius:50%;background:#ffffff33;border:2px solid #ffffff66;transition:background .3s,box-shadow .3s,transform .3s}
.kr-lamps i.gold{background:radial-gradient(#fff6c8,#ffd34d 55%,#e0a100);border-color:#fff3b0;box-shadow:0 0 14px #ffd34d;transform:scale(1.15)}
.kr-lamps i.silver{background:radial-gradient(#fff,#cfd8e3 60%,#9aa6b5);border-color:#fff;box-shadow:0 0 8px #fff8}
.kr-shield{width:min(25vh,150px);height:min(29vh,174px);display:flex;align-items:center;justify-content:center;
  background:linear-gradient(#fff8dd,#ffe7a1);border:6px solid #e0a100;border-radius:16px 16px 50% 50% / 16px 16px 38% 38%;box-shadow:0 6px 20px #0005,inset 0 0 0 3px #fff6;transition:transform .25s}
.kr-shield bdi{font-size:min(15vh,96px);line-height:1;color:#1b1206;font-family:"Noto Serif Hebrew","Times New Roman",serif;font-weight:500}
.kkrun.home .kr-shield{opacity:0;transform:scale(.7);transition:opacity .3s,transform .3s}
.kr-shield img{width:82%;height:72%;object-fit:contain;display:block}
.kr-shield.pic{flex-direction:column;gap:0}.kr-shield.pic bdi{font-size:min(6vh,36px);opacity:.45}
.kr-run{position:absolute;left:50%;bottom:0;width:min(17vh,110px);height:min(34vh,220px);margin-left:calc(min(17vh,110px) / -2);z-index:2;pointer-events:none;
  background-size:400% 100%;background-repeat:no-repeat;transition:transform .35s cubic-bezier(.3,.7,.4,1);filter:drop-shadow(0 6px 6px #0004)}
.kkrun.moving .kr-run{animation:krlegs .5s steps(4) infinite}
@keyframes krlegs{from{background-position:0 0}to{background-position:133.33% 0}}
.kr-gen{animation:krgen 2.6s ease-in-out infinite alternate}@keyframes krgen{to{transform:translateY(-4px) rotate(-1deg)}}
.kr-shield.pop{animation:krpop .45s cubic-bezier(.3,1.6,.5,1)}
@keyframes krpop{from{transform:scale(.6)}to{transform:scale(1)}}
.kr-gate{position:absolute;bottom:14%;width:min(34vw,34vh);height:min(44vh,44vw);margin-left:calc(min(34vw,34vh) / -2);transform-origin:50% 100%;z-index:2;cursor:pointer;
  display:flex;align-items:flex-end;justify-content:center;padding:0;border:0;background:none;-webkit-tap-highlight-color:transparent}
.kr-gate .arch{position:absolute;inset:0;border:12px solid #e0a100;border-bottom:0;border-radius:50% 50% 0 0 / 34% 34% 0 0;background:linear-gradient(#ffffff10,#ffffff28);box-shadow:0 0 0 3px #fff3b0 inset,0 8px 18px #0004}
.kr-gate .tile{position:relative;margin-bottom:22%;width:62%;aspect-ratio:1;display:flex;align-items:center;justify-content:center;background:#fffdf5;border:4px solid #c98a00;border-radius:18px;box-shadow:0 4px 12px #0004}
.kr-gate .tile bdi{font-size:min(15vh,15vw);line-height:1;color:#1b1206;font-family:"Noto Serif Hebrew","Times New Roman",serif;font-weight:500}
.kr-gate.wait .arch{animation:krwait 1.2s ease-in-out infinite}
@keyframes krwait{50%{box-shadow:0 0 0 3px #fff3b0 inset,0 0 26px #ffe58a}}
.kr-gate.no{filter:grayscale(.8) brightness(.8);opacity:.55;transition:filter .3s,opacity .3s}
.kr-gate.royal .arch{border-color:#ffd34d;box-shadow:0 0 0 3px #fff8 inset,0 0 34px #ffd34dcc}.kr-gate.royal{filter:drop-shadow(0 0 12px #ffe48f)}
.kr-crown{font:800 clamp(18px,3.4vh,26px)/1 system-ui,sans-serif;font-style:normal;color:#5a3600;background:linear-gradient(#fff3b8,#ffd34d);border:3px solid #fff;border-radius:999px;padding:8px 18px;box-shadow:0 0 30px #ffd34d,0 4px 10px #0006;animation:krcrown .9s cubic-bezier(.3,1.6,.5,1)}
@keyframes krcrown{from{transform:scale(.2) rotate(-12deg);opacity:0}}
@media (prefers-reduced-motion: reduce){.kr-crown{animation:none}}
.kr-gate.hint .arch{border-color:#ffd34d;box-shadow:0 0 0 4px #fff inset,0 0 40px #ffd34d}
.kr-gate.hint .tile{animation:krhint .8s ease-in-out infinite}
@keyframes krhint{50%{transform:scale(1.08)}}
.kr-gate.thru{transition:transform .42s cubic-bezier(.5,0,.9,.6),opacity .42s;opacity:0}
.kkrun.shake .kr-view{animation:krshake .3s}
@keyframes krshake{25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}
.kr-gen{position:absolute;left:max(6px,1.5vw);bottom:0;height:min(40vh,300px);z-index:3;pointer-events:none;filter:drop-shadow(0 6px 10px #0005)}
.kr-say{position:absolute;left:max(8px,1.5vw);bottom:calc(min(40vh,300px) + 8px);z-index:4;max-width:min(42vw,300px);background:#fffdf5;color:#1b1206;
  font:700 clamp(17px,2.4vh,22px)/1.25 system-ui,-apple-system,"Segoe UI",sans-serif;padding:10px 14px;border-radius:16px;box-shadow:0 4px 14px #0004;opacity:0;transform:translateY(6px);transition:opacity .25s,transform .25s;pointer-events:none}
.kr-say.on{opacity:1;transform:none}
.kr-end{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%) scale(.8);z-index:5;display:flex;flex-direction:column;align-items:center;gap:10px;opacity:0;transition:opacity .4s,transform .5s cubic-bezier(.3,1.5,.5,1);pointer-events:none}
.kr-end.on{opacity:1;transform:translate(-50%,-50%) scale(1)}
.kr-end b{font:800 clamp(28px,6vh,48px)/1 system-ui,sans-serif;color:#fff;text-shadow:0 3px 12px #0008}
.kr-end .mine{display:flex;gap:12px}.kr-end .mine bdi{display:flex;align-items:center;justify-content:center;width:min(13vh,84px);height:min(13vh,84px);border-radius:16px;background:#fffdf5;border:4px solid #ffd34d;box-shadow:0 0 24px #ffd34d;font:700 min(9vh,58px)/1 "Noto Serif Hebrew",serif;color:#1b1206}
@media (max-width:560px){.kr-gen{height:min(15vh,120px)}.kr-say{left:72px;bottom:10px;max-width:calc(100vw - 150px);font-size:16px}.kr-run{height:min(16vh,130px);width:min(8vh,65px);margin-left:calc(min(8vh,65px) / -2)}.kr-gate{width:40vw;height:52vw;margin-left:-20vw;bottom:20%}.kr-gate .tile bdi{font-size:20vw}}
@media (prefers-reduced-motion: reduce){.kkrun.moving .kr-road,.kkrun.moving .kr-view,.kkrun.moving .kr-run,.kr-gen{animation:none}.kr-gate.thru{transition:none}}`;

function style(){ if(document.getElementById('kkrun-css')) return; const s = document.createElement('style'); s.id = 'kkrun-css'; s.textContent = CSS; document.head.appendChild(s); }

/* the six rounds: today's letters first, each again later; the other gate is a look-alike he was taught when there is one */
function rounds(letters, twins){
  const L = [...new Set(letters)].filter(Boolean); if(L.length < 2) return [];
  const out = [], sides = [1,0,0,1,0,1];
  for(let k = 0; k < N; k++){
    const t = L[k % Math.min(L.length, k < 3 ? Math.min(2, L.length) : L.length)];
    const tw = (twins ? twins(t) : []).map(base).map(b => L.find(x => base(x) === b)).filter(x => x && x !== t);
    const others = L.filter(x => x !== t), d = tw.length ? tw[k % tw.length] : others[(k + 1) % others.length];
    out.push({t, d, right: sides[k]}); }
  return out; }

function run(o){
  stop(); style();
  const list = rounds(o.letters || [], o.twins);
  if(!list.length){ if(o.onEnd) o.onEnd({skipped:true}); return false; }
  const A = o.art || (n => '/pics/' + n + '.webp');
  const el = document.createElement('div'); el.className = 'kkrun'; el.setAttribute('role', 'application'); el.setAttribute('aria-label', 'The Royal Run to the Garden');
  el.innerHTML = `<div class="kr-view"><div class="kr-far" style="background-image:url('${A('kk-garden-closed')}')"></div><div class="kr-far b" style="background-image:url('${A('kk-garden-open')}')"></div><div class="kr-road"></div><i class="kr-run" style="background-image:url('${A('kk-walk-a-back-1')}')"></i></div>
    <div class="kr-top"><div class="kr-lamps" aria-label="Gates">${list.map(() => '<i></i>').join('')}</div><div class="kr-shield" aria-live="polite"><bdi dir="rtl" lang="he"></bdi></div></div>
    <img class="kr-gen" alt="" src="${A('kk2-general-forward')}"><p class="kr-say"></p><div class="kr-end"></div><button type="button" class="kr-skip" data-kkbar="skiprun" aria-label="Skip the run">Skip the run</button>`;
  document.body.appendChild(el);
  el.querySelector('.kr-skip').addEventListener('click', () => finish(true));   // GATE 12-22: the grown-up's one key (bar.js) skips the run to the Garden; a skipped run is not kept
  R = {el, timers:[], done:false, o, list, k:0, streak:0, ms:1700, res:{gold:0, silver:0}};
  const after = (ms, f, keep) => R && R.timers.push(setTimeout(() => { if(R && R.el === el) f(); }, still() && !keep ? Math.min(ms, 300) : ms));
  const bubble = el.querySelector('.kr-say'), gen = el.querySelector('.kr-gen'), shield = el.querySelector('.kr-shield'), lamps = [...el.querySelectorAll('.kr-lamps i')], far = el.querySelector('.kr-far');
  const line = (t, pose) => { bubble.textContent = t; bubble.classList.add('on'); say(t); if(pose) gen.src = A(pose); clearTimeout(R.bt); R.bt = setTimeout(() => bubble.classList.remove('on'), 2200); };
  const lane = r => innerWidth < 560 ? (r ? 74 : 26) : (r ? 66 : 34);
  const keys = e => { if(!R || !R.gates) return; if(e.key === 'ArrowLeft') pick(R.gates[0]); else if(e.key === 'ArrowRight') pick(R.gates[1]); };
  addEventListener('keydown', keys); R.keys = keys;
  requestAnimationFrame(() => el.classList.add('in'));
  line(o.pic ? 'Run to the Garden! Find the letter for the picture!' : 'Run to the Garden! Find the same letter!', 'kk2-general-forward'); snd('enter');

  function round(){
    const q = R.list[R.k]; if(!q) return home();
    bubble.classList.remove('on'); clearTimeout(R.bt); if(R.k) gen.src = A('kk2-general-forward');
    const pic = o.pic && o.pic(q.t); shield.classList.toggle('pic', !!pic); const oi = shield.querySelector('img'); if(oi) oi.remove();
    if(pic){ shield.insertAdjacentHTML('afterbegin', `<img alt="" src="${esc(pic)}">`); }
    shield.querySelector('bdi').textContent = pic && R.k >= 2 ? '' : q.t; shield.classList.remove('pop'); void shield.offsetWidth; shield.classList.add('pop');
    const mk = (c, right) => { const g = document.createElement('button'); g.type = 'button'; g.className = 'kr-gate'; g.dataset.right = right ? '1' : '0';
      g.setAttribute('aria-label', right ? 'gate' : 'gate'); g.innerHTML = `<span class="arch"></span><span class="tile"><bdi dir="rtl" lang="he">${esc(c)}</bdi></span>`;
      g.style.transition = 'none'; return g; };
    const a = mk(q.right ? q.d : q.t, !q.right), b = mk(q.right ? q.t : q.d, q.right);   // left, right
    R.gates = [a, b]; R.tries = 0; R.missed = false;
    if(R.k === R.list.length - 1){ a.classList.add('royal'); b.classList.add('royal'); after(150, () => line('Last gate! The Garden is right there!', 'kk2-general-forward')); }   // GATE 12-22: suspense: the last gate is the Royal Gate
    [a, b].forEach((g, i) => { g.style.left = '50%'; g.style.transform = `translateX(${(i ? 1 : -1) * 4}vw) scale(.16)`; g.style.opacity = '0'; el.querySelector('.kr-view').appendChild(g);
      g.addEventListener('pointerdown', e => { e.preventDefault(); pick(g); }); g.addEventListener('click', e => { if(e.detail === 0) pick(g); }); });
    el.style.setProperty('--sp', (R.ms / 3400).toFixed(2) + 's'); el.classList.add('moving');
    requestAnimationFrame(() => requestAnimationFrame(() => { if(!R || R.el !== el) return; [a, b].forEach((g, i) => {
      g.style.transition = `transform ${R.ms}ms cubic-bezier(.25,.6,.4,1), opacity ${Math.min(500, R.ms/2)}ms`; g.style.opacity = '1';
      g.style.transform = `translateX(${(lane(i) - 50)}vw) scale(1)`; }); }));
    R.arrive = setTimeout(() => { if(!R || !R.gates || R.gates[0] !== a) return; el.classList.remove('moving'); a.classList.add('wait'); b.classList.add('wait'); }, still() ? 0 : R.ms); }

  function pick(g){
    if(!R || !R.gates || !R.gates.includes(g) || R.busy) return;
    const [a, b] = R.gates, ok = g.dataset.right === '1', other = g === a ? b : a;
    if(!ok){ R.tries++; R.missed = true; R.streak = 0; R.ms = Math.min(2600, R.ms + 400); snd('tap');
      g.classList.add('no'); other.classList.add('hint'); el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
      line(o.pic ? 'Look again. Look at the picture!' : 'Look again. Find the same one!', 'kk2-general-arms'); return; }
    R.busy = true; clearTimeout(R.arrive); const lamp = lamps[R.k], gold = !R.missed;
    R.streak = gold ? R.streak + 1 : 0; if(R.streak >= 2) R.ms = Math.max(1000, R.ms - 250);
    R.res[gold ? 'gold' : 'silver']++;
    snd('jewel'); el.classList.add('moving'); el.style.setProperty('--sp', '.22s');
    other.style.transition = 'transform .4s ease-in, opacity .3s'; other.style.opacity = '0';
    const x = parseFloat((g.style.transform.match(/translateX\(([-\d.]+)vw/) || [0, 0])[1]);
    g.classList.remove('wait', 'hint'); g.classList.add('thru'); g.style.transform = `translateX(${x * 2.2}vw) scale(3.2)`;
    if(lamp) lamp.className = gold ? LAMP_GOLD : LAMP_SILVER;
    const rn = el.querySelector('.kr-run'); if(rn){ rn.style.transform = `translateX(${x * .6}vw)`; after(430, () => { rn.style.transform = ''; }); }
    far.style.transform = `scale(${(1 + (R.k + 1) * 0.07).toFixed(2)})`;
    if(gold && R.streak === 3 && !R.joked){ R.joked = true; line(JOKE[Math.floor(Math.random() * JOKE.length)], 'kk2-general-arms'); }   // GATE 12-22: warm humor, about his speed only
    else if(gold && R.k < R.list.length - 1 && (R.k % 2 === 1 || R.streak >= 3)){ const ok = CHEER.filter(c => c !== R.last); R.last = ok[Math.floor(Math.random() * ok.length)]; line(R.last, 'kk2-general-cheer'); }
    after(460, () => { [a, b].forEach(x => x.remove()); R.gates = null; R.busy = false; R.k++; if(R.k < R.list.length) round(); else home(); }); }

  // the Garden gate opens: his letters shine over it, then into the Garden
  function home(){
    el.classList.add('home', 'moving'); el.style.setProperty('--sp', '.3s'); far.style.transform = 'scale(1.5)';
    el.querySelector('.kr-far.b').style.transform = 'scale(1.15)';
    const mine = [...new Set(R.list.map(q => q.t))];
    const end = el.querySelector('.kr-end'); end.innerHTML = `<b>${R.res.gold + R.res.silver} gates!</b><div class="mine" dir="rtl">${mine.map(c => `<bdi lang="he">${esc(c)}</bdi>`).join('')}</div>`;
    lamps.forEach((l, i) => after(i * 90, () => { l.style.transform = 'scale(1.35)'; after(200, () => { l.style.transform = ''; }); }));
    const past = ((R.o.S && R.o.S.runs) || []).filter(x => x && typeof x.gold === 'number'), best = past.reduce((m, x) => Math.max(m, x.gold), 0), g = R.res.gold;
    const perfect = g === R.list.length, newBest = !perfect && past.length > 0 && g > best;   // GATE 12-22: an achievement he can see and feel
    if(perfect || newBest) end.insertAdjacentHTML('afterbegin', `<i class="kr-crown">${perfect ? 'A perfect run!' : 'Your best run yet!'}</i>`);
    snd('open'); if(perfect || newBest) after(500, () => snd('jewel', 3));
    line(perfect ? 'A perfect run! All six gold!' : newBest ? 'Your best run yet! You beat your record!' : R.res.silver ? 'You made it to the Garden! Your eyes are getting sharp!' : 'You ran all the way to the Garden!', 'kk2-general-cheer');
    after(350, () => end.classList.add('on'));
    after(2600, () => finish(false), true); }   // his gates and letters stay up long enough to see, reduced motion too
  after(900, round);
  return true; }

function finish(skipped){ if(!R) return; const r = R, res = Object.assign({skipped:!!skipped}, r.res); r.done = true;
  try{ const S = r.o.S; if(S && !skipped){ S.runs = (S.runs || []).concat([{day:r.o.day, gold:res.gold, silver:res.silver}]).slice(-30); } }catch(e){}
  cleanup(true); if(r.o.onEnd) r.o.onEnd(res); }
function cleanup(fade){ if(!R) return; const r = R; R = null; r.timers.forEach(clearTimeout); clearTimeout(r.arrive); clearTimeout(r.bt); removeEventListener('keydown', r.keys);
  if(root.KKSay) try{ root.KKSay.stop(); }catch(e){}
  if(fade){ r.el.classList.add('out'); setTimeout(() => r.el.remove(), still() ? 0 : 480); } else r.el.remove(); }
function stop(){ cleanup(false); }
root.KriahDash = {run, rounds, on:() => !!R, skip:() => finish(true), stop};
})(typeof self !== 'undefined' ? self : this);
