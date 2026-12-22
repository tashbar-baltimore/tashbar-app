/* Tashbar Learning 2.0: THE KINDERGARTEN AND GRADE 1 CASTLE (Royal Road lane 4; plan: docs/world-home/K1-CASTLE.md).
   HoS 2026-12-18: "a new castle, a much more kindergarten and grade 1 castle ... with things that are applicable to the kindergarten and first
   grade", with the garden path. A K-1 boy signs in with the same gold number coins, walks to HIS castle (not the big palace), chooses a door,
   and behind the golden door finds a garden path: one big stone per real game or lesson, in skill order, the next stone glowing.
   Art from the shared library (art/, Royal Road picture order 14), named here so v2/build.js copies it:
   /pics/world-k1-castle-1.webp /pics/world-k1-castle-2.webp /pics/world-k1-path-1.webp /pics/world-k1-path-2.webp /pics/ycw-k-sky-1.webp
   /pics/world-k1-stone-1.webp /pics/world-k1-stone-2.webp /pics/world-k1-stone-3.webp /pics/kk-garden-open.webp
   /pics/world-r-ari-stand.webp /pics/world-r-ari-walk-1.webp /pics/world-r-ari-walk-2.webp /pics/ycb-ic-lock.webp /pics/ycw-ic-trail.webp /pics/ycw-ic-bank.webp
   /pics/ycw-ic-lessons.webp /pics/ycw-ic-trophy.webp /pics/ycw-ic-games.webp
   Plain DOM and CSS (no 3D), so it runs on every Chromebook and phone; kit buttons only (.gold, .quiet from index.html). */


/* ---------- who gets it: the grade comes from the server, never a guess ---------- */
export const isK1Grade = g => g === 0 || g === 1 || g === '0' || g === '1' || g === 'K' || g === 'k';
export function isK1(boy) { return !!boy && boy.kind === 'kid' && boy.grade != null && boy.grade !== '' && isK1Grade(boy.grade); }

/* ---------- the stones: only what the server assigned, in each pack's own skill order ----------
   assigned: [{pack, id}] as the server lists them (the teacher's click order does not matter inside a pack);
   packs: {name: [{id, name, pic, url}, ...]} in skill order; done: ids he finished. Returns the stones in path order, each with a state:
   'done' (gold star), 'next' (glows; the only one that opens), 'later' (assigned, after the next one), 'locked' (not assigned yet: at most
   `peek` of them, the pieces right after his last assigned one in the same pack, so he sees the path go on). */
/* Lane 3's day (royal/today.js loadDay: {core, addons}) -> the K-1 path's {assigned, done}. One place says what is assigned.
   An item names a K piece as "K Numbers/<id>", "nk:<id>" or "kk:<id>", or by its bare id when only one pack has it; anything else is not a K-1 piece. */
export function k1FromDay(day, packs) {
  const tag = {nk:'K Numbers', kk:'K Kriyah', kq:'Kriyah Kingdom'}, assigned = [], done = [];
  [...((day && day.core) || []), ...((day && day.addons) || [])].forEach(it => {
    const raw = String((it && it.id) || '').replace(/#\d+$/, ''); let pack = null, id = raw, m;
    if ((m = raw.match(/^(nk|kk):(.+)$/))) { pack = tag[m[1]]; id = m[2]; }
    else if ((m = raw.match(/^([^/]+)\/(.+)$/)) && packs[m[1]]) { pack = m[1]; id = m[2]; }
    else { const has = Object.keys(packs).filter(k => packs[k].some(g => g.id === raw)); if (has.length === 1) pack = has[0]; }
    if (!pack || !packs[pack] || !packs[pack].some(g => g.id === id)) return;
    assigned.push({pack, id}); if (it.done) done.push(id);
  });
  return {assigned, done};
}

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
  if (!out.length) {   /* nothing assigned yet: the start of his path stands closed with little gold locks (never a "Coming to 2.0" sign) */
    const first = Object.values(packs)[0] || [];
    for (let i = 0; i < peek; i++) out.push(first[i] ? {...first[i], pack:Object.keys(packs)[0], state:'locked'} : {id:'soon-' + i, name:'Soon', state:'locked'});
  }
  return out;
}


/* ---------- the castle front: world-k1-castle (two halves, 2200 x 1238 together; picture order 14) ----------
   Boxes measured on the picture as [left, top, right, bottom] fractions: each door, and the blank marble band above it for its name.
   HoS 2026-12-18: My Jar yes, no My Rebbe ("They usually don't have a Rebbe"), so the red door stays a painted door: no name, no glow, no tap. */
export const FRONT = {pics:['world-k1-castle-1', 'world-k1-castle-2'], w:2200, h:1238,
  doors:{jar:[.153, .540, .293, .887], path:[.393, .466, .608, .835]},
  bands:{jar:[.137, .433, .309, .505], path:[.367, .352, .635, .446]},
  orn:[.691, .433, .863, .505],   /* the red door's blank plate: a gold flower on it, so it never looks unfinished (look log N8) */
  steps:[.5, .905]};   /* where the gold Start plaque stands: on the marble steps */
/* ---------- his grade's packs, each in its own skill order (only K has 2.0 packs today; Grade 1 joins as its games come to 2.0) ----------
   A stone's picture borrows a library icon by the stop's kind until each game has its own stone picture. */
const KIND_PIC = k => ({book:'ycw-ic-lessons', trophy:'ycw-ic-trophy'}[k] || 'ycw-ic-games');
export async function k1Packs(grade, base, pics, opt) {
  base = base || './'; pics = pics || '/pics/'; const out = {};
  /* Kriyah Kingdom (docs/kriah/INTO-2.0.md step 5): THE K-1 Kriyah course, Grade 1 too. Shown only on a look link (?kingdom) until an approver's
     own APPROVED FOR 2.0 line; then it takes K Kriyah's place in one step (the live K Kriyah stays exactly as it is until then). */
  if (opt && opt.kingdom && isK1Grade(grade)) { try { const {kriyahStone} = await import('./kriyah.js'); out['Kriyah Kingdom'] = [kriyahStone(base, pics)]; } catch (e) {} }
  if (!(grade === 0 || grade === '0' || grade === 'K' || grade === 'k')) return out;
  try {
    if (!self.NK_UNITS) await new Promise(res => { const sc = document.createElement('script'); sc.src = base + 'k-numbers/units.js'; sc.onload = sc.onerror = res; document.head.appendChild(sc); });
    if (self.NK_UNITS) out['K Numbers'] = self.NK_UNITS.flatMap(u => u.stops.map(([id, page, kind, name]) => ({id, name, url: base + 'k-numbers/' + page, pic: pics + KIND_PIC(kind) + '.webp', save:'nk'})));
  } catch (e) {}
  try {
    const {UNITS} = await import('../k-kriyah/units.js');
    out['K Kriyah'] = UNITS.flatMap(u => u.games.filter(g => !g.bonus).map(g => ({id:g.id, name:g.name, url: base + 'k-kriyah/play.html?g=' + encodeURIComponent(g.id), pic: pics + KIND_PIC(g.icon) + '.webp', save:'kk'})));
  } catch (e) {}
  return out;
}
/* the games he passed on this computer (2 stars or more), from the games' own saves; the server's list of done work is added to these */
export function k1Passed(packs) {
  const read = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }, nk = (read('tl2.kNumbers').games) || {}, kk = (read('tl2:k-kriyah').games) || {};
  return Object.values(packs).flat().filter(g => g.save === 'nk' ? nk[g.id] && nk[g.id].best >= 2 : g.save === 'kk' ? kk[g.id] && kk[g.id].stars >= 2 : false).map(g => g.id);
}

/* ---------- a game from his path, full screen, with one Back to his path ---------- */
export function k1Game(stone, opts) {
  opts = opts || {};
  const p = document.createElement('div'); p.className = 'k1-game'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', stone.name);
  p.innerHTML = `<iframe title="${String(stone.name).replace(/"/g, '&quot;')}" allow="autoplay; fullscreen${stone.kingdom ? '; microphone' : ''}" src="${stone.url}"></iframe><button type="button" class="quiet k1-gback">&larr; My Path</button>`;
  if (!document.getElementById('k1-game-css')) { const s = document.createElement('style'); s.id = 'k1-game-css'; s.textContent = '.k1-game{position:fixed;inset:0;z-index:60;background:#FFF8E8}.k1-game iframe{position:absolute;inset:0;width:100%;height:100%;border:0}.k1-game .k1-gback{position:absolute;left:12px;bottom:12px;z-index:2}'; document.head.appendChild(s); }
  const onMsg = e => { const d = e.data || {}; if (e.source === p.querySelector('iframe').contentWindow && d.tl2game && opts.onStars) opts.onStars(d.stars); };
  let host = null;   /* Kriyah Kingdom: this page answers it and keeps his record on the 2.0 server (royal/kriyah.js) */
  const close = () => { window.removeEventListener('message', onMsg); if (host) host.stop(); p.remove(); if (opts.onClose) opts.onClose(); };
  if (stone.kingdom && opts.call) import('./kriyah.js').then(K => { if (p.isConnected) host = K.kriyahHost(p.querySelector('iframe'), opts.call, opts.token, {onExit: close}); });
  window.addEventListener('message', onMsg); p.querySelector('.k1-gback').addEventListener('click', close);
  document.body.appendChild(p); p.querySelector('.k1-gback').focus({preventScroll:true});
  return {close};
}

export const DOORS = [
  {id:'jar', name:'My Jar', ic:'ycw-ic-bank'},
  {id:'path', name:'My Path', ic:'ycw-ic-trail'}];

/* ---------- the garden path: world-k1-path (two slices, 1100 x 1650 together) with nine clearings for the stones ----------
   [x, y, clearing width] as fractions of the picture's width and height, in walking order from the bottom up. */
export const PATH = {pics:['world-k1-path-1', 'world-k1-path-2'], w:1100, h:1650,
  spots:[[.486, .854, .34], [.233, .688, .30], [.759, .691, .30], [.502, .582, .28], [.682, .472, .245], [.242, .448, .24], [.473, .372, .245], [.494, .276, .21], [.673, .212, .17]]};

const CSS = `
.k1{position:fixed;inset:0;z-index:30;overflow:hidden;background:#9FD4F2;font-family:var(--sans,system-ui,sans-serif);color:#2A1A00;user-select:none;-webkit-tap-highlight-color:transparent}
.k1 .k1-sky{position:absolute;inset:-14px;background:url(PICS/kk-garden-open.webp) center 40%/cover no-repeat;filter:blur(5px) saturate(.95) brightness(1.06)}
.k1 .k1-plaza{position:absolute;left:0;right:0;bottom:0;background:radial-gradient(ellipse 60% 50% at 50% 0,rgba(255,236,170,.55),rgba(255,236,170,0) 70%),repeating-linear-gradient(90deg,rgba(201,160,74,0) 0 118px,rgba(201,160,74,.45) 118px 121px),linear-gradient(180deg,#FBF4E4,#EFE0BE);box-shadow:inset 0 3px 0 #D9A93A,inset 0 6px 0 #FFF3CF}   /* marble with gold inlay */
.k1 .k1-stage{position:absolute;top:0;left:0;transition:transform .7s cubic-bezier(.3,.7,.2,1)}
.k1 .k1-castle{position:absolute;inset:0;display:flex}
.k1 .k1-castle img{width:50%;height:100%;display:block}
.k1 .k1-door{position:absolute;border:0;padding:0;background:transparent;border-radius:48% 48% 3% 3%/34% 34% 3% 3%;cursor:pointer}
.k1 .k1-door::before{content:'';position:absolute;inset:0;border-radius:inherit;background:radial-gradient(ellipse at 50% 55%,rgba(255,240,170,.6),rgba(255,220,120,0) 72%);opacity:0;transition:opacity .35s}
.k1 .k1-door:hover::before,.k1 .k1-door:focus-visible::before,.k1 .k1-door.on::before,.k1 .k1-door.invite::before{opacity:1}
.k1 .k1-door:focus-visible{outline:3px solid rgba(255,228,140,.95);outline-offset:4px}
.k1 .k1-door.work::after{content:'';position:absolute;left:6%;right:6%;bottom:-4%;height:14%;border-radius:50%;background:radial-gradient(ellipse at 50% 30%,rgba(255,240,180,.95),rgba(255,214,110,0) 70%);animation:k1spill 3.2s ease-in-out infinite}
@keyframes k1spill{50%{opacity:.55}}
.k1 .k1-name{position:absolute;display:flex;align-items:center;justify-content:center;pointer-events:none;white-space:nowrap;
 font:900 var(--k1n,30px)/1 var(--sans,system-ui,sans-serif);letter-spacing:.03em;color:#7A5200;text-shadow:0 1px 0 #FFF8DC,0 -1px 0 rgba(90,60,0,.35)}
.k1 .k1-orn{position:absolute;transform:translate(-50%,-50%);pointer-events:none;filter:drop-shadow(0 1px 0 #FFF8DC)}
.k1 .k1-ic{position:absolute;transform:translate(-50%,-50%);pointer-events:none;filter:drop-shadow(0 8px 10px rgba(40,30,0,.4));animation:k1float 3.6s ease-in-out infinite}
@keyframes k1float{50%{transform:translate(-50%,-58%)}}
.k1 .k1-start{position:absolute;transform:translate(-50%,-50%);font-size:24px;padding:14px 42px;z-index:2}
.k1 .k1-top{position:absolute;top:12px;right:12px;display:flex;gap:8px;z-index:3}
.k1 .k1-arrow{position:absolute;top:50%;transform:translateY(-50%);z-index:3;font-size:26px;padding:14px 18px}
.k1 .k1-arrow.l{left:10px}.k1 .k1-arrow.r{right:10px}
.k1 .k1-blur.sky{background:url(PICS/ycw-k-sky-1.webp) center bottom/cover no-repeat;filter:none;inset:0}   /* look log N9: a phone sees real sky above the path, not a blurred copy */
.k1 .k1-walk.fade img.bg:first-child{-webkit-mask-image:linear-gradient(#0000,#000 110px);mask-image:linear-gradient(#0000,#000 110px)}
.k1 .k1-blur{position:absolute;inset:-14px;background:url(PICS/world-k1-path-1.webp) center top/cover no-repeat;filter:blur(8px) brightness(1.04)}
.k1 .k1-scroll{position:absolute;inset:0;overflow:auto;scrollbar-width:none}
.k1 .k1-scroll::-webkit-scrollbar{display:none}
.k1 .k1-walk{position:relative;margin:0 auto;box-shadow:0 0 40px rgba(40,60,20,.35)}
.k1 .k1-walk>img.bg{position:absolute;left:0;width:100%;display:block}
.k1 .k1-stone{position:absolute;border:0;padding:0;background:transparent;cursor:pointer}
.k1 .k1-stone>img{position:absolute;pointer-events:none}
.k1 .k1-stone img.s{inset:0;width:100%;height:100%}
.k1 .k1-stone img.p{left:31%;top:12%;width:38%;height:38%;object-fit:contain;filter:drop-shadow(0 6px 6px rgba(60,40,0,.35))}
.k1 .k1-stone.done img.p{left:12%;top:16%;width:24%;height:24%;opacity:.9}
.k1 .k1-stone.next::before{content:'';position:absolute;left:-14%;right:-14%;top:4%;bottom:4%;border-radius:50%;background:radial-gradient(ellipse at 50% 55%,rgba(255,226,120,.95),rgba(255,214,90,.5) 45%,rgba(255,214,90,0) 70%);animation:k1glow 2.6s ease-in-out infinite}
@keyframes k1glow{50%{opacity:.6;transform:scale(1.06)}}
.k1 .k1-stone.next img.s{animation:k1breathe 2.6s ease-in-out infinite}
@keyframes k1breathe{50%{filter:brightness(1.12) drop-shadow(0 0 14px rgba(255,214,90,.9))}}
.k1 .k1-stone.next img.p{animation:k1hop 2.6s ease-in-out infinite}
@keyframes k1hop{50%{transform:translateY(-7%)}}
.k1 .k1-stone.locked img.s{filter:saturate(.55) brightness(.92)}
.k1 .k1-stone.locked img.p{filter:grayscale(1) brightness(1.1);opacity:.5}
.k1 .k1-stone img.lock{left:60%;top:30%;width:26%;height:26%;filter:drop-shadow(0 2px 3px rgba(0,0,0,.3))}
.k1 .k1-stone.bob{animation:k1bob .45s ease}
@keyframes k1bob{40%{transform:translateY(-10px)}}
.k1 .k1-stone.shake img.lock{animation:k1shake .45s ease}
@keyframes k1shake{25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}
.k1 .k1-label{position:absolute;transform:translate(-50%,0);padding:.2em .7em;border-radius:12px;white-space:nowrap;pointer-events:none;z-index:2;
 font:800 24px/1.1 var(--sans,system-ui,sans-serif);color:#3A2600;background:rgba(255,253,244,.96);box-shadow:0 3px 10px rgba(40,30,0,.25),inset 0 0 0 2px #D9A93A}
.k1 .k1-ari{position:absolute;width:var(--k1a);height:calc(var(--k1a)*471/256);margin-left:calc(var(--k1a)/-2);pointer-events:none;z-index:1;
 background:url(PICS/world-r-ari-stand.webp) 0 0/400% 100% no-repeat;filter:drop-shadow(0 6px 6px rgba(0,0,0,.25))}
.k1.allDone .k1-walk>img.bg{filter:brightness(1.1) saturate(1.1);transition:filter 1.2s}
.k1 .k1-cam{position:absolute;inset:0;transform-origin:50% 78%}
.k1 .k1-walker{position:absolute;left:50%;z-index:4;pointer-events:none;background:0 0/400% 100% no-repeat;filter:drop-shadow(0 8px 8px rgba(0,0,0,.25))}
@media (prefers-reduced-motion: reduce){.k1 *{animation:none!important;transition:none!important}}
`;

/* createK1(root, opts): opts = {pics:'/pics/', stones:[from k1Stones], hasWork, onDoor(id), onStone(stone), onBack(), onSignOut(), say(text)}
   Returns {front(), path(), update({stones, hasWork}), destroy()}. It never decides what is assigned; it only shows what it is given. */
export function createK1(root, opts) {
  opts = opts || {};
  const PICS = opts.pics || '/pics/', reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  let st = {stones: opts.stones || [], hasWork: !!opts.hasWork}, view = null, focus = 'path', off = [];
  if (!document.getElementById('k1-css')) { const s = document.createElement('style'); s.id = 'k1-css'; s.textContent = CSS.split('url(PICS/').join('url(' + PICS); document.head.appendChild(s); }
  const el = document.createElement('div'); el.className = 'k1'; root.appendChild(el);
  const on = (t, e, f, o) => { t.addEventListener(e, f, o); off.push(() => t.removeEventListener(e, f, o)); };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  const say = t => { if (opts.say) try { opts.say(t); } catch (e) {} };
  const portraitNow = () => innerWidth / innerHeight < 1.15;
  const topBar = back => `<div class="k1-top">${back ? '<button type="button" class="quiet" data-k1="back">&larr; Back</button>' : ''}<button type="button" class="quiet" data-k1="out">Sign out</button></div>`;

  /* ----- the castle front: the castle stands on a marble plaza before the soft garden ----- */
  function front() {
    view = 'front'; self.RoyalSound?.ambience('k1');
    const W = innerWidth, H = innerHeight, portrait = portraitNow(), A = FRONT.w / FRONT.h;
    const sh = portrait ? Math.min(H * .84, W * 3.4 / A) : Math.min(H * .86, W * .94 / A), sw = sh * A;
    const top = portrait ? H * .9 - sh * .93 : H * .07, plaza = top + sh * .93;
    /* look log N9: on a phone the castle fills the screen from the top bar down, so no blurred copy shows above it */
    let h = `<div class="k1-sky"></div><div class="k1-cam"><div class="k1-plaza" style="top:${plaza}px"></div><div class="k1-stage" style="width:${sw}px;height:${sh}px">`
      + `<div class="k1-castle" role="img" aria-label="The little boys' castle: a big golden door up marble steps, a green door and a red door, gold domes and flowers">`
      + FRONT.pics.map(p => `<img src="${PICS}${p}.webp" alt="">`).join('') + '</div>';
    DOORS.forEach(d => {
      const [l, t, r, b] = FRONT.doors[d.id], [bl, bt, br, bb] = FRONT.bands[d.id], work = d.id === 'path' && st.hasWork, icW = (r - l) * sw * .6;
      h += `<button type="button" class="k1-door${work ? ' work' : ''}" data-door="${d.id}" aria-label="${esc(d.name)}" style="left:${l * sw}px;top:${t * sh}px;width:${(r - l) * sw}px;height:${(b - t) * sh}px"></button>`;
      h += `<span class="k1-name" style="left:${bl * sw}px;top:${bt * sh}px;width:${(br - bl) * sw}px;height:${(bb - bt) * sh}px;--k1n:${Math.max(22, Math.round((bb - bt) * sh * .6))}px">${esc(d.name)}</span>`;
      h += `<img class="k1-ic" src="${PICS}${d.ic}.webp" alt="" style="left:${(l + r) / 2 * sw}px;top:${(t + (b - t) * .4) * sh}px;width:${icW}px">`;
    });
    { const [ol, ot, or, ob] = FRONT.orn, oh = (ob - ot) * sh * .78;
      h += `<span class="k1-orn" aria-hidden="true" style="left:${(ol + or) / 2 * sw}px;top:${(ot + ob) / 2 * sh}px;height:${oh}px"><svg viewBox="0 0 120 40" height="100%"><g fill="#C9961E" stroke="#8A6200" stroke-width="1.2"><path d="M8 20c14-12 26-12 36 0-10 12-22 12-36 0z"/><path d="M112 20c-14-12-26-12-36 0 10 12 22 12 36 0z"/>${[0,72,144,216,288].map(a => `<ellipse cx="60" cy="11" rx="6" ry="9" transform="rotate(${a} 60 20)"/>`).join('')}</g><circle cx="60" cy="20" r="5.5" fill="#FFE9A8" stroke="#8A6200" stroke-width="1.2"/></svg></span>`; }
    if (st.hasWork) h += `<button type="button" class="gold k1-start" data-door="path" style="left:${FRONT.steps[0] * sw}px;top:${FRONT.steps[1] * sh}px">Start</button>`;
    h += '</div></div>' + topBar(false);
    if (portrait) h += '<button type="button" class="quiet k1-arrow l" data-k1="prev" aria-label="Door to the left">&lsaquo;</button><button type="button" class="quiet k1-arrow r" data-k1="next" aria-label="Door to the right">&rsaquo;</button>';
    el.className = 'k1'; el.innerHTML = h;
    const stage = el.querySelector('.k1-stage');
    const pan = () => {   /* phones: close on one door; the arrows and a swipe move along the front */
      let x = (W - sw) / 2;
      if (portrait && sw > W) { const [l, , r] = FRONT.doors[focus]; x = Math.min(0, Math.max(W - sw, W / 2 - (l + r) / 2 * sw)); }
      stage.style.transform = `translate(${x}px,${top}px)`;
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

  /* ----- the garden path: up to nine stones on the painted clearings, a window around the glowing one ----- */
  function path() {
    view = 'path'; self.RoyalSound?.ambience('k1');
    const W = innerWidth, H = innerHeight, portrait = portraitNow(), A = PATH.w / PATH.h;
    const pw = portrait ? Math.max(W, Math.min(H * A, W * 1.12)) : Math.min(H * A, W), ph = pw / A, n = st.stones.length, N = PATH.spots.length;
    /* look log N10: on a Chromebook the whole path fits the screen's height, so no stone is cut by the top edge */
    const ni = st.stones.findIndex(s => s.state === 'next');
    const from = n <= N ? 0 : Math.max(0, Math.min(n - N, (ni >= 0 ? ni : n - 1) - 2)), shown = st.stones.slice(from, from + N);
    let h = `<div class="k1-blur${portrait && ph < H ? ' sky' : ''}"></div><div class="k1-scroll"><div class="k1-walk${portrait && ph < H ? ' fade' : ''}" style="width:${pw}px;height:${ph}px;--k1a:${Math.round(pw * .085)}px;${pw > W ? `margin-left:${(W - pw) / 2}px;` : ''}${ph < H ? `margin-top:${H - ph}px` : ''}">`
      + PATH.pics.map((p, i) => `<img class="bg" src="${PICS}${p}.webp" alt="" style="top:${i * ph / 2}px;height:${ph / 2}px">`).join('');
    const at = [];
    shown.forEach((s, k) => {
      const i = from + k, [fx, fy, fw] = PATH.spots[k], sw = fw * pw * .86, x = fx * pw, y = fy * ph; at.push([x, y, sw]);
      const frame = s.state === 'next' ? 2 : s.state === 'done' ? 3 : 1;
      h += `<button type="button" class="k1-stone ${s.state}" data-i="${i}" aria-label="${esc(s.name)}${s.state === 'done' ? ', done' : s.state === 'locked' ? ', not yet' : ''}" style="left:${x - sw / 2}px;top:${y - sw * .46}px;width:${sw}px;height:${sw}px">`
        + `<img class="s" src="${PICS}world-k1-stone-${frame}.webp" alt="">` + (s.pic ? `<img class="p" src="${esc(s.pic)}" alt="">` : '')
        + (s.state === 'locked' ? `<img class="lock" src="${PICS}ycb-ic-lock.webp" alt="">` : '') + '</button>';
      if (i === ni) h += `<span class="k1-label" style="left:${x}px;top:${y + sw * .3}px">${esc(s.name)}</span>`;
    });
    let ak = -1; if (ni >= 0) ak = ni - from - 1; else shown.forEach((s, k) => { if (s.state !== 'locked') ak = k; });   /* Ari: on the stone before the glowing one, or the last done one */
    if (shown.length) { const [ax, ay, aw] = ak >= 0 ? at[ak] : [PATH.spots[0][0] * pw, Math.min(ph - 10, PATH.spots[0][1] * ph + at[0][2] * .55), 0]; h += `<span class="k1-ari" style="left:${ax}px;top:${ay - pw * .085 * 471 / 256 + aw * .02}px"></span>`; }
    h += '</div></div>' + topBar(true);
    const allDone = n && st.stones.every(s => s.state !== 'next' && s.state !== 'later') && st.stones.some(s => s.state === 'done');
    if (allDone && !el._sparkled) { el._sparkled = true; self.RoyalSound?.play('game-sfx-sparkle'); }   /* the garden glows once when today's path is done */
    el.className = 'k1' + (allDone ? ' allDone' : '');
    el.innerHTML = h;
    const lb = el.querySelector('.k1-label');   /* the name stays inside the screen */
    if (lb) { const r = lb.getBoundingClientRect(), dx = Math.max(0, 8 - r.left) - Math.max(0, r.right - (W - 8)); if (dx) lb.style.marginLeft = dx + 'px'; }
    const sc = el.querySelector('.k1-scroll'), k0 = ni >= 0 ? ni - from : at.length - 1;   /* the glowing stone in view */
    if (at[k0]) sc.scrollTop = Math.max(0, at[k0][1] - H * .55);
  }

  on(el, 'click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k1 === 'back') { opts.onBack ? opts.onBack() : front(); return; }
    if (b.dataset.k1 === 'out') { if (opts.onSignOut) opts.onSignOut(); return; }
    if (b.dataset.k1 === 'prev' || b.dataset.k1 === 'next') { el._step(b.dataset.k1 === 'next' ? 1 : -1); return; }
    if (b.dataset.door) {
      const portrait = innerWidth / innerHeight < 1.15;
      if (portrait && b.classList.contains('k1-door') && b.dataset.door !== focus) { focus = b.dataset.door; front(); return; }   /* first touch on a phone closes on the door */
      self.RoyalSound?.play('royal-k1-door');
      if (opts.onDoor) opts.onDoor(b.dataset.door); else if (b.dataset.door === 'path') path();
      return;
    }
    if (b.dataset.i != null) {
      const s = st.stones[+b.dataset.i]; say(s.name); self.RoyalSound?.k1Stone(+b.dataset.i);
      if (s.state === 'next' || s.state === 'done') { if (opts.onStone) opts.onStone(s); return; }   /* a done stone may be played again */
      const cls = s.state === 'locked' ? 'shake' : 'bob'; b.classList.remove(cls); void b.offsetWidth; b.classList.add(cls);
    }
  });
  on(el, 'keydown', e => { if (view === 'front' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { const i = DOORS.findIndex(d => d.id === focus), j = Math.max(0, Math.min(DOORS.length - 1, i + (e.key === 'ArrowRight' ? 1 : -1))); focus = DOORS[j].id; const t = el.querySelector(`.k1-door[data-door=${focus}]`); if (t) t.focus(); } });
  on(window, 'keydown', e => { if (e.key !== 'ArrowUp' || view !== 'front' || !el.isConnected || document.querySelector('.k1-game')) return; const t = el.querySelector(`.k1-door[data-door=${focus}]`); if (t) { e.preventDefault(); t.click(); } });   /* look log N11: arrow-up goes through the door he is at, as on the palace */
  let rt = null; on(window, 'resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (view === 'front') front(); else if (view === 'path') path(); }, 150); });

  return {
    el, front, path,
    /* his walk up to the castle (the boys' walk stays, HoS 2026-12-18): the castle grows closer while Ari walks up the plaza; reduce motion: none */
    walkIn(cb) {
      front(); const cam = el.querySelector('.k1-cam'); if (el.animate && !reduce) el.animate([{opacity:0}, {opacity:1}], {duration:600, easing:'ease-out'});   /* a soft dissolve from the gate */
      if (reduce || !cam || !cam.animate) { if (cb) cb(); return; }
      const W = innerWidth, H = innerHeight, aw = Math.min(W, H) * .16, w = document.createElement('div'); w.className = 'k1-walker';
      w.style.cssText = `width:${aw}px;height:${aw * 471 / 256}px;margin-left:${-aw / 2}px;top:${H}px`; el.appendChild(w);
      let f = 0; const tick = setInterval(() => { f = (f + 1) % 8; w.style.backgroundImage = `url(${PICS}world-r-ari-walk-${f < 4 ? 1 : 2}.webp)`; w.style.backgroundPosition = `${(f % 4) * 100 / 3}% 0`; if (f % 2 === 0) self.RoyalSound?.step('gravel'); }, 130);
      const T = 3600, ease = 'cubic-bezier(.35,.1,.3,1)';
      cam.animate([{transform:'translateY(9%) scale(.5)'}, {transform:'none'}], {duration:T, easing:ease});
      const a = w.animate([{transform:'translateY(0) scale(1.15)'}, {transform:`translateY(${-H * .42}px) scale(.62)`, opacity:1, offset:.88}, {transform:`translateY(${-H * .46}px) scale(.56)`, opacity:0}], {duration:T, easing:ease, fill:'forwards'});
      a.onfinish = () => { clearInterval(tick); w.remove(); if (cb) cb(); };
    },
    update(o) { st = {...st, ...(o || {})}; if (view === 'front') front(); else if (view === 'path') path(); },
    destroy() { off.forEach(f => f()); off = []; view = null; el.remove(); }
  };
}
