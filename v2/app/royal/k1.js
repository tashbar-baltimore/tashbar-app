/* Tashbar Learning 2.0: THE KINDERGARTEN AND GRADE 1 CASTLE (Royal Road lane 4; plan: docs/world-home/K1-CASTLE.md).
   HoS 2026-12-18: "a new castle, a much more kindergarten and grade 1 castle ... with things that are applicable to the kindergarten and first
   grade", with the garden path. A K-1 boy signs in with the same gold number coins, walks to HIS castle (not the big palace), chooses a door,
   and behind the golden door finds a garden path: one big stone per real game or lesson, in skill order, the next stone glowing.
   Art from the shared library (art/), named here so v2/build.js copies it:
   /pics/kk-courtyard.webp /pics/kk-garden-open.webp /pics/world-r-ari-stand.webp /pics/ycb-ic-lock.webp
   /pics/ycw-ic-trail.webp /pics/ycw-ic-bank.webp /pics/ycw-ic-talk.webp
   Plain DOM and CSS (no 3D), so it runs on every Chromebook and phone; kit buttons only (.gold, .quiet from index.html). */

/* ---------- who gets it: the grade comes from the server, never a guess ---------- */
export const isK1Grade = g => g === 0 || g === 1 || g === '0' || g === '1' || g === 'K' || g === 'k';
export function isK1(boy) { return !!boy && boy.kind === 'kid' && boy.grade != null && boy.grade !== '' && isK1Grade(boy.grade); }

/* ---------- the stones: only what the server assigned, in each pack's own skill order ----------
   assigned: [{pack, id}] as the server lists them (the teacher's click order does not matter inside a pack);
   packs: {name: [{id, name, pic, url}, ...]} in skill order; done: ids he finished. Returns the stones in path order, each with a state:
   'done' (gold star), 'next' (glows; the only one that opens), 'later' (assigned, after the next one), 'locked' (not assigned yet: at most
   `peek` of them, the pieces right after his last assigned one in the same pack, so he sees the path go on). */
export function k1Stones(assigned, packs, done, peek = 3) {
  const fin = new Set(done || []), out = [], seen = new Set(), packOrder = [];
  (assigned || []).forEach(a => { if (a && packs[a.pack] && !packOrder.includes(a.pack)) packOrder.push(a.pack); });
  packOrder.forEach(p => {
    const want = new Set(assigned.filter(a => a.pack === p).map(a => a.id)), list = packs[p];
    let last = -1;
    list.forEach((g, i) => { if (want.has(g.id) && !seen.has(p + '/' + g.id)) { seen.add(p + '/' + g.id); out.push({...g, pack:p, state: fin.has(g.id) ? 'done' : 'later'}); last = i; } });
    if (last >= 0) list.slice(last + 1, last + 1 + peek).forEach(g => { if (!want.has(g.id)) out.push({...g, pack:p, state:'locked'}); });
  });
  const nx = out.find(s => s.state === 'later'); if (nx) nx.state = 'next';
  return out;
}

/* ---------- the castle front: kk-courtyard (1100 x 619) until picture order 14's measured castle arrives ----------
   Door boxes measured on the picture, as [left, top, right, bottom] fractions. Blue and purple stay painted doors: no name, no glow, no tap. */
export const FRONT = {pic:'kk-courtyard', w:1100, h:619,
  doors:{path:[.414, .170, .586, .565], jar:[.052, .457, .123, .703], rebbe:[.886, .457, .955, .703]},
  steps:[.5, .64]};   /* where the gold Start plaque stands: the middle of the marble steps */
export const DOORS = [
  {id:'jar', name:'My Jar', ic:'ycw-ic-bank'},
  {id:'path', name:'My Path', ic:'ycw-ic-trail'},
  {id:'rebbe', name:'My Rebbe', ic:'ycw-ic-talk'}];

const CSS = `
.k1{position:fixed;inset:0;overflow:hidden;background:#BFE3F7;font-family:var(--sans,system-ui,sans-serif);color:#2A1A00;user-select:none;-webkit-tap-highlight-color:transparent}
.k1 .k1-stage{position:absolute;top:0;left:0;transform-origin:0 0;transition:transform .7s cubic-bezier(.3,.7,.2,1)}
.k1 .k1-stage>img.k1-bg{position:absolute;inset:0;width:100%;height:100%;display:block}
.k1 .k1-door{position:absolute;border:0;padding:0;background:transparent;border-radius:46% 46% 4% 4%/30% 30% 4% 4%;cursor:pointer}
.k1 .k1-door::before{content:'';position:absolute;inset:0;border-radius:inherit;background:radial-gradient(ellipse at 50% 60%,rgba(255,236,160,.55),rgba(255,220,120,0) 70%);opacity:0;transition:opacity .35s}
.k1 .k1-door:hover::before,.k1 .k1-door:focus-visible::before,.k1 .k1-door.on::before,.k1 .k1-door.invite::before{opacity:1}
.k1 .k1-door:focus-visible{outline:3px solid rgba(255,228,140,.95);outline-offset:4px}
.k1 .k1-door.work::after{content:'';position:absolute;left:4%;right:4%;bottom:-3%;height:16%;border-radius:50%;background:radial-gradient(ellipse at 50% 30%,rgba(255,236,170,.95),rgba(255,214,110,0) 70%);animation:k1spill 3.2s ease-in-out infinite}
@keyframes k1spill{50%{opacity:.6}}
.k1 .k1-name{position:absolute;transform:translate(-50%,0);padding:.16em .7em .2em;border-radius:12px;white-space:nowrap;pointer-events:none;
 font:900 var(--k1n,30px)/1.05 var(--sans,system-ui,sans-serif);letter-spacing:.02em;color:#5A3A00;background:linear-gradient(180deg,#FFFDF4,#F6E7C2);
 box-shadow:0 3px 10px rgba(60,40,0,.28),inset 0 0 0 2.5px #D9A93A}
.k1 .k1-ic{position:absolute;transform:translate(-50%,0);pointer-events:none;filter:drop-shadow(0 6px 10px rgba(40,30,0,.35));animation:k1float 3.6s ease-in-out infinite}
@keyframes k1float{50%{transform:translate(-50%,-7%)}}
.k1 .k1-start{position:absolute;transform:translate(-50%,-50%);font-size:24px;padding:14px 40px}
.k1 .k1-top{position:absolute;top:12px;right:12px;display:flex;gap:8px;z-index:3}
.k1 .k1-arrow{position:absolute;top:50%;transform:translateY(-50%);z-index:3;font-size:26px;padding:14px 18px}
.k1 .k1-arrow.l{left:10px}.k1 .k1-arrow.r{right:10px}
.k1 .k1-garden{position:absolute;inset:-12px;background:center/cover no-repeat;filter:blur(3px) saturate(.95) brightness(1.04)}
.k1 .k1-scroll{position:absolute;inset:0;overflow:auto;scrollbar-width:none}
.k1 .k1-scroll::-webkit-scrollbar{display:none}
.k1 .k1-walk{position:relative}
.k1 .k1-walk svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.k1 .k1-stone{position:absolute;width:var(--k1s);height:var(--k1s);margin:calc(var(--k1s)/-2) 0 0 calc(var(--k1s)/-2);border-radius:50%;border:0;padding:0;cursor:pointer;
 background:radial-gradient(circle at 38% 32%,#FFFFFF,#F4EBD8 55%,#E2D2B0);box-shadow:0 8px 16px rgba(40,50,20,.35),inset 0 0 0 6px #D9A93A,inset 0 0 0 9px #FFE7A0}
.k1 .k1-stone img.p{position:absolute;inset:18%;width:64%;height:64%;object-fit:contain}
.k1 .k1-stone.next{animation:k1halo 2.6s ease-in-out infinite}
@keyframes k1halo{0%,100%{box-shadow:0 0 0 6px rgba(255,214,90,.55),0 0 34px 14px rgba(255,214,90,.55),inset 0 0 0 6px #D9A93A,inset 0 0 0 9px #FFE7A0}
 50%{box-shadow:0 0 0 10px rgba(255,214,90,.35),0 0 54px 24px rgba(255,214,90,.75),inset 0 0 0 6px #D9A93A,inset 0 0 0 9px #FFE7A0}}
.k1 .k1-stone.later{opacity:.86}
.k1 .k1-stone.locked img.p{filter:grayscale(1) brightness(1.1);opacity:.5}
.k1 .k1-stone .lock{position:absolute;right:-4%;bottom:-4%;width:38%;height:38%;filter:drop-shadow(0 2px 3px rgba(0,0,0,.3))}
.k1 .k1-stone .star{position:absolute;right:-6%;top:-6%;width:42%;height:42%}
.k1 .k1-stone.bob{animation:k1bob .45s ease}
@keyframes k1bob{40%{transform:translateY(-10px)}}
.k1 .k1-stone.shake .lock{animation:k1shake .45s ease}
@keyframes k1shake{25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}
.k1 .k1-label{position:absolute;transform:translate(-50%,0);margin-top:calc(var(--k1s)/2 + 10px);padding:.2em .7em;border-radius:12px;white-space:nowrap;pointer-events:none;
 font:800 24px/1.1 var(--sans,system-ui,sans-serif);color:#3A2600;background:rgba(255,253,244,.96);box-shadow:0 3px 10px rgba(40,30,0,.25),inset 0 0 0 2px #D9A93A}
.k1 .k1-ari{position:absolute;width:var(--k1a);height:calc(var(--k1a)*471/256);margin-left:calc(var(--k1a)/-2);pointer-events:none;
 background:url(PICS/world-r-ari-stand.webp) 0 0/400% 100% no-repeat;filter:drop-shadow(0 6px 6px rgba(0,0,0,.25))}
.k1 .k1-label.up{margin-top:0;transform:translate(-50%,calc(-100% - var(--k1s)/2 - 10px))}
.k1.allDone .k1-garden{filter:blur(3px) saturate(1.1) brightness(1.14);transition:filter 1.2s}
@media (prefers-reduced-motion: reduce){.k1 *{animation:none!important;transition:none!important}}
`;

const STAR = '<svg class="star" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 6l13 28 30 3-23 20 7 30-27-16-27 16 7-30-23-20 30-3z" fill="#FFD34D" stroke="#B57A00" stroke-width="5" stroke-linejoin="round"/></svg>';

/* createK1(root, opts): opts = {pics:'/pics/', stones:[from k1Stones], hasWork, onDoor(id), onStone(stone), onBack(), onSignOut(), say(text)}
   Returns {front(), path(), update({stones, hasWork}), destroy()}. It never decides what is assigned; it only shows what it is given. */
export function createK1(root, opts) {
  opts = opts || {};
  const PICS = opts.pics || '/pics/', reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  let st = {stones: opts.stones || [], hasWork: !!opts.hasWork}, view = null, focus = 'path', off = [];
  if (!document.getElementById('k1-css')) { const s = document.createElement('style'); s.id = 'k1-css'; s.textContent = CSS.replace('url(PICS/', 'url(' + PICS); document.head.appendChild(s); }
  const el = document.createElement('div'); el.className = 'k1'; root.appendChild(el);
  const on = (t, e, f, o) => { t.addEventListener(e, f, o); off.push(() => t.removeEventListener(e, f, o)); };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  const say = t => { if (opts.say) try { opts.say(t); } catch (e) {} };
  const topBar = back => `<div class="k1-top">${back ? '<button type="button" class="quiet" data-k1="back">&larr; Back</button>' : ''}<button type="button" class="quiet" data-k1="out">Sign out</button></div>`;

  /* ----- the castle front ----- */
  function front() {
    view = 'front';
    const W = innerWidth, H = innerHeight, portrait = W / H < 1.15;
    const k = portrait ? H / FRONT.h : Math.max(W / FRONT.w, H / FRONT.h), sw = FRONT.w * k, sh = FRONT.h * k;
    const nameFs = Math.max(28, Math.round(sw * .026)), icW = Math.round(Math.min(170, Math.max(96, sw * .095)));
    let h = `<div class="k1-stage" style="width:${sw}px;height:${sh}px"><img class="k1-bg" src="${PICS}${FRONT.pic}.webp" alt="The little boys' castle: a big golden door up marble steps, a fountain, and colored side doors">`;
    DOORS.forEach(d => {
      const [l, t, r, b] = FRONT.doors[d.id], cx = (l + r) / 2 * sw, work = d.id === 'path' && st.hasWork;
      h += `<button type="button" class="k1-door${work ? ' work' : ''}" data-door="${d.id}" aria-label="${esc(d.name)}" style="left:${l * sw}px;top:${t * sh}px;width:${(r - l) * sw}px;height:${(b - t) * sh}px"></button>`;
      const nameTop = d.id === 'path' ? t * sh + 8 : b * sh + 10, icTop = d.id === 'path' ? t * sh + nameFs * 1.9 : t * sh - icW * 1.02;   /* the golden door: name on its arch, icon floating before it */
      h += `<img class="k1-ic" src="${PICS}${d.ic}.webp" alt="" style="left:${cx}px;top:${Math.max(4, icTop)}px;width:${icW}px">`;
      h += `<span class="k1-name" style="left:${cx}px;top:${nameTop}px;--k1n:${nameFs}px">${esc(d.name)}</span>`;
    });
    if (st.hasWork) h += `<button type="button" class="gold k1-start" data-door="path" style="left:${FRONT.steps[0] * sw}px;top:${FRONT.steps[1] * sh}px">Start</button>`;
    h += '</div>' + topBar(false);
    if (portrait) h += '<button type="button" class="quiet k1-arrow l" data-k1="prev" aria-label="Door to the left">&lsaquo;</button><button type="button" class="quiet k1-arrow r" data-k1="next" aria-label="Door to the right">&rsaquo;</button>';
    el.className = 'k1'; el.innerHTML = h;
    const stage = el.querySelector('.k1-stage');
    const pan = () => {   /* phones: close on one door, the arrows and a swipe move along the front */
      let x = (W - sw) / 2, y = (H - sh) / 2;
      if (portrait) { const [l, , r] = FRONT.doors[focus]; x = Math.min(0, Math.max(W - sw, W / 2 - (l + r) / 2 * sw)); y = 0; }
      stage.style.transform = `translate(${x}px,${y}px)`;
      el.querySelectorAll('.k1-door').forEach(b => b.classList.toggle('on', portrait && b.dataset.door === focus));
      const i = DOORS.findIndex(d => d.id === focus), pv = el.querySelector('[data-k1=prev]'), nx = el.querySelector('[data-k1=next]');
      if (pv) pv.style.visibility = i > 0 ? '' : 'hidden'; if (nx) nx.style.visibility = i < DOORS.length - 1 ? '' : 'hidden';
    };
    const step = dir => { const i = DOORS.findIndex(d => d.id === focus), j = Math.max(0, Math.min(DOORS.length - 1, i + dir)); if (j !== i) { focus = DOORS[j].id; pan(); say(DOORS[j].name); } };
    pan();
    el.querySelectorAll('.k1-door').forEach(b => { on(b, 'pointerenter', () => say(DOORS.find(d => d.id === b.dataset.door).name)); });
    let sx = null; on(stage, 'touchstart', e => { sx = e.touches[0].clientX; }, {passive:true});
    on(stage, 'touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (portrait && Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); }, {passive:true});
    if (!reduce) setTimeout(() => {   /* after 4 quiet seconds the doors glow once, left to right, as an invitation (no words) */
      if (view !== 'front') return; el.querySelectorAll('.k1-door').forEach((b, i) => setTimeout(() => { b.classList.add('invite'); setTimeout(() => b.classList.remove('invite'), 700); }, i * 450));
    }, 4000);
    el._step = step;
  }

  /* ----- the garden path ----- */
  function path() {
    view = 'path';
    const W = innerWidth, H = innerHeight, portrait = W / H < 1.15, S = portrait || W < 700 ? 96 : 120, n = st.stones.length;
    const gap = S * 1.45, len = Math.max(portrait ? H - 70 : W, n * gap + S * 1.6);
    const pts = st.stones.map((s, i) => {   /* a winding path: up the screen on a phone, left to right on a Chromebook */
      const t = n < 2 ? .5 : i / (n - 1), u = S * .9 + t * (len - S * 1.8), wv = Math.sin(i * 1.15 + .4);
      return portrait ? [W / 2 + wv * Math.min(W * .26, 110), len - u + 30] : [u, H * .56 + wv * H * .14];
    });
    const ww = portrait ? W : len, hh = portrait ? len + 60 : H;
    const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(0) + ' ' + p[1].toFixed(0)).join(' ');
    let h = `<div class="k1-garden" style="background-image:url(${PICS}kk-garden-open.webp)"></div><div class="k1-scroll"><div class="k1-walk" style="width:${ww}px;height:${hh}px;--k1s:${S}px;--k1a:${Math.round(S * .62)}px">`;
    h += `<svg viewBox="0 0 ${ww} ${hh}" aria-hidden="true"><path d="${d}" fill="none" stroke="#E9D9B4" stroke-width="${S * .5}" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/><path d="${d}" fill="none" stroke="#F7EED8" stroke-width="${S * .34}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 ${S * .2}" opacity=".8"/></svg>`;
    const ni = st.stones.findIndex(s => s.state === 'next');
    st.stones.forEach((s, i) => {
      const [x, y] = pts[i];
      h += `<button type="button" class="k1-stone ${s.state}" data-i="${i}" aria-label="${esc(s.name)}${s.state === 'done' ? ', done' : s.state === 'locked' ? ', not yet' : ''}" style="left:${x}px;top:${y}px">`
        + (s.pic ? `<img class="p" src="${esc(s.pic)}" alt="">` : '') + (s.state === 'done' ? STAR : '') + (s.state === 'locked' ? `<img class="lock" src="${PICS}ycb-ic-lock.webp" alt="">` : '') + '</button>';
      if (i === ni) h += `<span class="k1-label${portrait ? ' up' : ''}" style="left:${x}px;top:${y}px">${esc(s.name)}</span>`;
    });
    let ai = ni >= 0 ? ni - 1 : -1; if (ni < 0) st.stones.forEach((s, i) => { if (s.state !== 'locked') ai = i; });   /* Ari stands on the stone before the glowing one, at the path's start before the first, on the last done one when all is done */
    if (n) { const [ax, ay] = ai >= 0 ? pts[ai] : portrait ? [pts[0][0], pts[0][1] + S * .95] : [pts[0][0] - S * .95, pts[0][1]]; h += `<span class="k1-ari" style="left:${ax}px;top:${ay - S * 1.05}px"></span>`; }
    h += '</div></div>' + topBar(true);
    el.className = 'k1' + (n && st.stones.every(s => s.state !== 'next' && s.state !== 'later') && st.stones.some(s => s.state === 'done') ? ' allDone' : '');
    el.innerHTML = h;
    const sc = el.querySelector('.k1-scroll'), tgt = ni >= 0 ? pts[ni] : pts[n - 1];   /* the glowing stone in view */
    if (tgt) { if (portrait) sc.scrollTop = Math.max(0, tgt[1] - H * .55); else sc.scrollLeft = Math.max(0, tgt[0] - W * .5); }
  }

  on(el, 'click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k1 === 'back') { opts.onBack ? opts.onBack() : front(); return; }
    if (b.dataset.k1 === 'out') { if (opts.onSignOut) opts.onSignOut(); return; }
    if (b.dataset.k1 === 'prev' || b.dataset.k1 === 'next') { el._step(b.dataset.k1 === 'next' ? 1 : -1); return; }
    if (b.dataset.door) {
      const portrait = innerWidth / innerHeight < 1.15;
      if (portrait && b.classList.contains('k1-door') && b.dataset.door !== focus) { focus = b.dataset.door; front(); return; }   /* first touch on a phone closes on the door */
      if (opts.onDoor) opts.onDoor(b.dataset.door); else if (b.dataset.door === 'path') path();
      return;
    }
    if (b.dataset.i != null) {
      const s = st.stones[+b.dataset.i]; say(s.name);
      if (s.state === 'next' || s.state === 'done') { if (opts.onStone) opts.onStone(s); return; }   /* a done stone may be played again */
      const cls = s.state === 'locked' ? 'shake' : 'bob'; b.classList.remove(cls); void b.offsetWidth; b.classList.add(cls);
    }
  });
  on(el, 'keydown', e => { if (view === 'front' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { const i = DOORS.findIndex(d => d.id === focus), j = Math.max(0, Math.min(2, i + (e.key === 'ArrowRight' ? 1 : -1))); focus = DOORS[j].id; const t = el.querySelector(`.k1-door[data-door=${focus}]`); if (t) t.focus(); } });
  let rt = null; on(window, 'resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (view === 'front') front(); else if (view === 'path') path(); }, 150); });

  return {
    el, front, path,
    update(o) { st = {...st, ...(o || {})}; if (view === 'front') front(); else if (view === 'path') path(); },
    destroy() { off.forEach(f => f()); off = []; view = null; el.remove(); }
  };
}
