/* MY LEARNING: TODAY'S GARDEN, AND THE MORNING DOOR (Royal Road lane 3; HoS 2026-12-18, docs/world-home/PROMPT-ROYAL-ROAD-NEXT.md).
   HoS: "When you go into the my learning, there can be a start here. Once we assign someone the work ... core learning needs can be lit up,
   and they can choose which ones they want to do first." ... "differentiate between the core skills that he has to learn, the subjects that
   were chosen for him, and then the electives and the other stuff."
   - CORE (he has to do it today): each piece stands on its own garden stop with a soft golden halo and a faint gold arrow resting toward it.
     No words like "you must", and no gold Start in here. He does them in any order.
   - ADD-ONS the teacher chose: lit, no halo. He can do them.
   - THE REST (every room of My Learning, exactly as it is): a quiet row at the foot of the garden, his to pick.
   - Done: a gold mark, no halo. Every core piece done: the garden glows, and the door outside loses its Start.
   The server alone decides what is assigned (docs/world-home/patch-1.0-core-addon.md, `ycMyDay`); this file only shows it.
   No WebGL here: the same garden is the no-3D look. Reduce motion: nothing moves. */

const IC = {MATH:'/pics/ycb-ic-math.webp', READ:'/pics/ycb-ic-reading.webp', WORDS:'/pics/ycb-ic-worksheet.webp', GRAMMAR:'/pics/ycb-ic-writing.webp', LANG:'/pics/ycb-ic-writing.webp', WRIT:'/pics/ycb-ic-writing.webp',
 SCI:'/pics/ycb-ic-science.webp', SOC:'/pics/ycw-ic-lessons.webp', COMP:'/pics/ycw-ic-lessons.webp', ELEC:'/pics/ycb-ic-electives.webp',
 VOC:'/pics/ycb-ic-trades.webp', KODESH:'/pics/ycb-ic-chumash.webp', SHEET:'/pics/ycb-ic-worksheet.webp', GAME:'/pics/ycw-ic-games.webp', REVIEW:'/pics/ycw-ic-lessons.webp'};
const SUBJ = {MATH:'Math', READ:'Reading', WORDS:'Word Study', GRAMMAR:'Grammar', LANG:'Writing', WRIT:'Writing', SCI:'Science', SOC:'Social Studies', COMP:'Computing', ELEC:'Elective',
 VOC:'Vocational', KODESH:'Kodesh', SHEET:'Worksheet', GAME:'Game', REVIEW:'Review'};
const CORE_BY_DEFAULT = {READ:1, WORDS:1, GRAMMAR:1, LANG:1, WRIT:1, MATH:1};   /* the plan's default when a pick carries no mark */
export const GARDEN_PIC = '/pics/kk-garden-open.webp', STOP_PIC = '/pics/ycw-k-stop.webp', GLOW_PIC = '/pics/ycw-k-board-glow.webp';

/* 2.0 lessons given as work (1.0 Give Work, #1519): a pick's id is V2.<its id on lessons/LESSONS.json>. Only ids on that approved list are
   shown (index.html hands the list in with setLessons); its subject and title come from the list. A V2 id not on it is left out. */
/* the four 2.0 subjects each keep their own name and tile (COORD 2026-12-24: Word study and Reading had shared one "Reading" tile, and Grammar was called Writing) */
const V2SUBJ = {math:'MATH', 'word study and spelling':'WORDS', 'reading comprehension':'READ', reading:'READ', english:'READ', 'word study':'WORDS', spelling:'WORDS', writing:'LANG', grammar:'GRAMMAR',
 science:'SCI', 'social studies':'SOC', kodesh:'KODESH', kriyah:'KODESH'};
let V2L = [];
export function setLessons(list) { V2L = Array.isArray(list) ? list : []; }
export const v2Lesson = id => { const m = /^V2\.(.+)$/.exec(String(id || '')); return m ? V2L.find(l => l && l.id === m[1]) || null : null; };
const isV2 = id => /^V2\./.test(String(id || ''));
const v2Fix = p => { if (!p || !isV2(p.id)) return p; const L = v2Lesson(p.id); if (!L) return null;
 return {...p, subj: V2SUBJ[String(L.subject || '').toLowerCase()] || String(L.subject || '').toUpperCase(), name: L.title, L}; };
const subjOf = p => { const s = String(p.subj || p.k || String(p.id || '').split('.')[0] || '').toUpperCase();
 return /^K:/.test(s) ? 'KODESH' : s === 'MR' ? 'REVIEW' : s; };
const clean = (p, need) => { p = v2Fix(p); if (!p || !(p.id || p.name)) return null; const s = subjOf(p);
 return {id: String(p.id || p.skill || p.name), name: String(p.name || SUBJ[s] || 'Lesson').slice(0, 60), subj: s, subjName: SUBJ[s] || s,
  kind: p.kind || 'lesson', done: !!p.done, due: p.due || '', by: p.by || '', need, L: p.L || null}; };

/* the day as the server sent it; never adds, drops or reorders a piece. Same id twice: once, as core if either says core. */
export function normalizeDay(raw) {
 const seen = {}, core = [], addons = [];
 (raw && raw.core || []).forEach(p => { const x = clean(p, 'core'); if (x && !seen[x.id]) { seen[x.id] = x; core.push(x); } });
 (raw && raw.addons || []).forEach(p => { const x = clean(p, 'addon'); if (x && !seen[x.id]) { seen[x.id] = x; addons.push(x); } });
 const done = core.filter(x => x.done).length;
 /* lines: a 2.0 boy's subjects with nothing to do now, said plainly ({subject, note}; sign-up, HoS 2026-12-20). They never become a piece. */
 const lines = (raw && Array.isArray(raw.lines) ? raw.lines : []).filter(l => l && l.subject && l.note).map(l => ({subject: String(l.subject), note: String(l.note)}));
 return {day: raw && raw.day || '', core, addons, done, total: core.length, complete: core.length > 0 && done >= core.length, has: core.length + addons.length + lines.length > 0, lines};
}

/* until 1.0 sends ycMyDay: the same shape from what a boy can read today (sgMyDesk picks: Reading, Writing, Math are core, the rest add-ons;
   tdlToday lines: core). Today's-list lines come first, then picks, as the server lists them. */
export function fromDeskAndList(desk, tdl) {
 const core = [], addons = [];
 ((tdl && tdl.items) || []).forEach(it => { const g = it.game; for (let i = 0; i < (it.n || 0); i++) core.push({id: (g ? g.skill : 'TDL.' + it.k) + (it.n > 1 ? '#' + i : ''),
  name: g ? g.name : it.name, subj: it.k === 'KNOW' ? 'SCI' : it.k, kind: g ? 'game' : 'lesson', done: i < (it.c || 0)}); });
 ((desk && desk.picks) || []).forEach(p0 => { const p = v2Fix(p0); if (!p) return; const s = subjOf(p), x = {id: p.id, name: p.name, subj: s, done: !!p.done, by: p.by, L: p.L || null};
  (p.need ? p.need === 'core' : CORE_BY_DEFAULT[s]) ? core.push(x) : addons.push(x); });
 return normalizeDay({core, addons});
}

/* ask the server for his day: ycMyDay first (the 1.0 plan), else what exists now. Never throws: no answer = nothing assigned. */
export async function loadDay(call, token) {
 try { const d = await call('ycMyDay', token); if (d && (d.core || d.addons)) return normalizeDay(d); } catch (e) {}
 try { const [desk, tdl] = await Promise.all([call('sgMyDesk', token).catch(() => null), call('tdlToday', token).catch(() => null)]); return fromDeskAndList(desk, tdl); }
 catch (e) { return normalizeDay(null); }
}

/* the Morning Door outside: it glows, and the one gold Start stands on its step, only while core work is waiting */
export const doorState = day => ({glow: !!(day && day.total && !day.complete), start: !!(day && day.total && !day.complete)});

/* the preview school's boy with work today (code 3333): math, reading and writing (core), science and an elective (add-ons), a vocational add-on */
export const DEMO_DAY = {day: 'preview', core: [
  {id:'MATH.L05.03', name:'Factor Hunt', subj:'MATH', by:'Rabbi Stern'},
  {id:'READ.L05.07', name:'The Lighthouse Keeper', subj:'READ', by:'Rabbi Stern'},
  {id:'LANG.L05.02', name:'Strong Sentences', subj:'LANG', by:'Rabbi Stern'}],
 addons: [
  {id:'SCI.L05.04', name:'How Bridges Hold Up', subj:'SCI', by:'Mr. Feld'},
  {id:'ELEC.ART.02', name:'Drawing Hands', subj:'ELEC', by:'Mr. Weiss'},
  {id:'VOC.WOOD.01', name:'Measure and Cut', subj:'VOC', by:'Mr. Weiss'}]};

let css = false;
function style() { if (css) return; css = true; const s = document.createElement('style'); s.id = 'tl2-today-css'; s.textContent = `
.tgdn{position:absolute;inset:0;z-index:3;overflow:hidden;background:#7E9A62;display:flex;flex-direction:column;align-items:center}
.tgdn .tgbg{position:absolute;inset:-12px;z-index:0;background:center/cover no-repeat;filter:brightness(.8) saturate(.88) blur(1.2px);pointer-events:none}
.tgdn::before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(20,24,40,.45),rgba(20,24,40,.06) 22%,rgba(20,24,40,.06) 48%,rgba(28,20,6,.55));z-index:0}
.tgdn>*{position:relative;z-index:1}
.tgdn .tghead{margin-top:14px;text-align:center;color:#FFF8E6;text-shadow:0 2px 10px rgba(0,0,0,.55)}
.tgdn .tghead h1{margin:0;font:700 34px/1.05 var(--serif)}
.tgdn .tgdots{display:flex;gap:8px;justify-content:center;margin-top:8px}
.tgdn .tgdots i{width:14px;height:14px;border-radius:50%;background:rgba(255,248,230,.35);box-shadow:inset 0 0 0 2px #F2C45A}
.tgdn .tgdots i.on{background:radial-gradient(circle at 35% 30%,#FFF4C2,#F2B734 55%,#C58612)}
.tgdn .tgadd{display:flex;gap:clamp(10px,2.4vw,34px);justify-content:center;flex-wrap:wrap;margin-top:auto;padding:0 12px;position:relative;z-index:2}
.tgdn .tgcore{display:flex;gap:clamp(12px,3.4vw,54px);justify-content:center;flex-wrap:wrap;margin:clamp(40px,7vh,64px) 0 0;padding:0 12px}
.tgp{position:relative;border:0;background:none;padding:0;display:flex;flex-direction:column;align-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent}
.tgp .tgst{position:relative;display:flex;flex-direction:column;align-items:center}
.tgp .tgic{position:relative;z-index:2;object-fit:contain;filter:drop-shadow(0 8px 10px rgba(40,24,0,.38))}
.tgp .tgstop{position:relative;z-index:1;object-fit:contain;pointer-events:none;filter:drop-shadow(0 10px 12px rgba(30,20,0,.4))}
.tgp .tgplate{position:relative;z-index:2;margin-top:-10px;padding:7px 14px 8px;border-radius:14px;background:linear-gradient(180deg,rgba(255,252,243,.97),rgba(255,244,214,.95));
 box-shadow:0 8px 18px rgba(30,20,0,.3),inset 0 0 0 1.5px #C9A04A;text-align:center;max-width:220px}
.tgp .tgplate small{display:block;font:700 12px/1 var(--caps);letter-spacing:.12em;color:#9A6B12;text-transform:uppercase}
.tgp .tgplate b{display:block;margin-top:3px;font:700 19px/1.12 var(--serif);color:#2A1C06}
.tgp.core .tgic{width:clamp(96px,10vw,140px);height:clamp(96px,10vw,140px)}
.tgp.core .tgstop{width:clamp(150px,15vw,200px);height:auto;margin-top:calc(-.62 * clamp(96px,10vw,140px))}
.tgp.core .tghalo{position:absolute;z-index:0;left:50%;top:34%;width:clamp(230px,23vw,310px);height:clamp(230px,23vw,310px);transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;
 background:radial-gradient(circle,rgba(255,246,205,1) 0,rgba(255,222,130,.85) 22%,rgba(255,206,96,.42) 44%,rgba(255,200,90,0) 68%);animation:tghalo 3.6s ease-in-out infinite}
.tgp.core .tgarrow{position:absolute;z-index:3;left:50%;top:-40px;width:36px;height:28px;transform:translateX(-50%);opacity:.92;animation:tgarrow 2.8s ease-in-out infinite;
 background:linear-gradient(180deg,#FFF6CF,#F2B734 55%,#C88A14);clip-path:polygon(0 0,50% 62%,100% 0,100% 30%,50% 100%,0 30%);filter:drop-shadow(0 2px 4px rgba(120,70,0,.5))}
.tgp.add .tgic{width:clamp(64px,6.6vw,92px);height:clamp(64px,6.6vw,92px)}
.tgp.add .tgplate{padding:5px 11px 6px}
.tgp.add .tgplate b{font-size:17px}
.tgp.add .tgst::before{content:"";position:absolute;inset:-14%;border-radius:50%;background:radial-gradient(circle,rgba(255,255,250,.55),rgba(255,255,250,0) 66%)}
.tgp.done .tghalo,.tgp.done .tgarrow{display:none}
.tgp .tgmark{display:none;position:absolute;z-index:4;right:-6px;top:-4px;width:38px;height:38px;border-radius:50%;color:#4A2E00;font:900 22px/38px var(--sans);text-align:center;
 background:radial-gradient(circle at 35% 30%,#FFF4C2,#F2B734 55%,#C58612);box-shadow:0 3px 8px rgba(90,50,0,.45),inset 0 0 0 2px #FFF1B8}
.tgp.done .tgmark{display:block}
.tgp.add.done .tgmark{width:30px;height:30px;font-size:17px;line-height:30px}
.tgp:hover .tgic,.tgp:focus-visible .tgic{transform:translateY(-4px) scale(1.04);transition:transform .2s}
.tgdn .tgrest{margin:clamp(10px,3vh,30px) 0 12px;display:flex;gap:8px;max-width:100%;overflow-x:auto;padding:6px 14px;scrollbar-width:none}
.tgdn .tgrest button{flex:0 0 auto;display:flex;align-items:center;gap:7px;border:0;border-radius:999px;padding:6px 14px 6px 6px;font:700 15px/1 var(--sans);color:#3A2A10;
 background:rgba(255,251,240,.72);box-shadow:inset 0 0 0 1px rgba(201,160,74,.55)}
.tgdn .tgrest img{width:28px;height:28px;object-fit:contain}
.tgdn .tgglow{position:absolute;inset:0;z-index:0;pointer-events:none;opacity:0;transition:opacity 1.6s;background:center 62%/min(120vw,1400px) auto no-repeat}
.tgdn.complete .tgglow{opacity:.85}
.tgdn .tgnote{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);z-index:6;padding:12px 20px;border-radius:16px;font:700 20px/1.2 var(--serif);color:#2A1C06;
 background:rgba(255,252,243,.96);box-shadow:0 12px 30px rgba(0,0,0,.3),inset 0 0 0 1.5px #C9A04A;opacity:0;transition:opacity .3s;pointer-events:none;text-align:center;max-width:80vw}
.tgdn .tgnote.on{opacity:1}
.tgdn .tglines{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 12px 0;max-width:min(1000px,96vw)}
.tgdn .tgline{margin:0;display:flex;flex-direction:column;gap:2px;padding:7px 14px 8px;border-radius:14px;background:rgba(255,252,243,.9);box-shadow:inset 0 0 0 1.5px rgba(201,160,74,.7);text-align:center}
.tgdn .tgline b{font:700 12px/1.1 var(--caps);letter-spacing:.1em;text-transform:uppercase;color:#9A6B12}
.tgdn .tgline span{font:700 16px/1.2 var(--sans);color:#2A1C06}
@media (max-width:700px){.tgdn .tgline span{font-size:14px}.tgdn .tglines{gap:6px}}
.tgin{animation:tgin .6s ease-out both}
@keyframes tghalo{0%,100%{opacity:.86;transform:translate(-50%,-50%) scale(.96)}50%{opacity:1;transform:translate(-50%,-50%) scale(1.05)}}
@keyframes tgarrow{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,5px)}}
@keyframes tgin{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@media (max-width:700px){.tgdn .tghead{margin-top:16px}.tgdn .tghead h1{font-size:27px}.tgdn .tgcore{gap:44px 2px;margin-top:52px;flex-wrap:wrap;padding:0 4px}.tgp.core{width:118px}
 .tgp.core .tgic{width:70px;height:70px}.tgp.core .tgstop{width:104px;margin-top:-44px}.tgp.core .tghalo{width:160px;height:160px}.tgp.core .tgarrow{top:-34px;width:28px;height:22px}
 .tgp .tgplate{max-width:118px;padding:5px 8px 6px}.tgp .tgplate b{font-size:15px}.tgp .tgplate small{font-size:10px}
 .tgdn .tgadd{gap:8px}.tgp.add .tgic{width:50px;height:50px}.tgp.add .tgplate{max-width:112px}.tgp.add .tgplate b{font-size:14px}}
 .tgp .tgplate{max-width:160px}.tgp .tgplate b{font-size:17px}.tgdn .tgadd{gap:10px 14px}.tgp.add .tgic{width:56px;height:56px}.tgp.add .tgplate b{font-size:15px}.tgdn .tgadd{margin-top:auto}}
@media (max-height:560px){.tgp.core .tgic{width:78px;height:78px}.tgp.add .tgic{width:52px;height:52px}}
@media (prefers-reduced-motion:reduce){.tgp.core .tghalo,.tgp.core .tgarrow,.tgin{animation:none}.tgdn .tgglow{transition:none}}`; document.head.appendChild(s); }

const e = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const piece = (p, i, kind) => `<button type="button" class="tgp ${kind}${p.done ? ' done' : ''} tgin" style="animation-delay:${(kind === 'core' ? 120 : 380) + i * 90}ms" data-tgp="${e(p.id)}"
 aria-label="${e(p.subjName + ': ' + p.name + (p.done ? ', done' : kind === 'core' ? ', for today' : ''))}">
 <span class="tgst">${kind === 'core' ? '<span class="tghalo" aria-hidden="true"></span><span class="tgarrow" aria-hidden="true"></span>' : ''}
 <img class="tgic" src="${IC[p.subj] || IC.REVIEW}" alt=""><span class="tgmark" aria-hidden="true">&#10003;</span>${kind === 'core' ? `<img class="tgstop" src="${STOP_PIC}" alt="">` : ''}</span>
 <span class="tgplate"><small>${e(p.subjName)}</small><b>${e(p.name)}</b></span></button>`;

/* the garden: draws into `host` (the My Learning page). o: {day, rooms:[[name, pic], ...], open(piece), room(i)} */
export function openGarden(host, o) {
 style(); let day = o.day; const g = document.createElement('div'); g.className = 'tgdn';
 const draw = () => {
  g.classList.toggle('complete', day.complete);
  g.innerHTML = `<div class="tgbg" style="background-image:url(${GARDEN_PIC})"></div><div class="tgglow" style="background-image:url(${GLOW_PIC})"></div>
  <div class="tghead"><h1>My Learning</h1>${day.total ? `<div class="tgdots" role="img" aria-label="${day.done} of ${day.total} done">${day.core.map(p => `<i class="${p.done ? 'on' : ''}"></i>`).join('')}</div>` : ''}</div>
  ${(day.lines || []).length ? `<div class="tglines">${day.lines.map(l => `<p class="tgline"><b>${e(l.subject)}</b><span>${e(l.note)}</span></p>`).join('')}</div>` : ''}
  <div class="tgadd">${day.addons.map((p, i) => piece(p, i, 'add')).join('')}</div>
  <div class="tgcore">${day.core.map((p, i) => piece(p, i, 'core')).join('')}</div>
  <nav class="tgrest" aria-label="More to learn">${(o.rooms || []).map((r, i) => `<button type="button" data-tgr="${i}"><img src="${e(r[1])}" alt="">${e(r[0])}</button>`).join('')}</nav>
  <div class="tgnote" aria-live="polite"></div>`; };
 draw(); host.appendChild(g);
 const all = () => day.core.concat(day.addons);
 g.addEventListener('click', ev => { const b = ev.target.closest('[data-tgp],[data-tgr]'); if (!b) return;
  if (b.dataset.tgr != null) { o.room && o.room(+b.dataset.tgr); return; }
  const p = all().find(x => x.id === b.dataset.tgp); if (p && o.open) o.open(p); });
 let nt = 0; const api = {
  el: g,
  /* a short line in the middle of the garden (a piece that is not in 2.0 yet) */
  note(t) { const n = g.querySelector('.tgnote'); n.textContent = t; n.classList.add('on'); clearTimeout(nt); nt = setTimeout(() => n.classList.remove('on'), 2200); },
  update(d) { const was = day.complete; day = d; draw(); g.querySelectorAll('.tgin').forEach(x => x.classList.remove('tgin')); return !was && day.complete; },
  focusFirst() { const b = g.querySelector('.tgp.core:not(.done)') || g.querySelector('.tgp'); if (b) b.focus({preventScroll:true}); },
  dispose() { clearTimeout(nt); g.remove(); }};
 return api;
}

/* a piece he finished: the same day with that piece done (the server's next answer replaces it) */
export function markDone(day, id) {
 const f = p => p.id === id ? {...p, done: true} : p;
 return normalizeDay({day: day.day, core: day.core.map(f), addons: day.addons.map(f), lines: day.lines});
}

/* THE MORNING DOOR (the middle door outside, when core work is waiting): it glows warm, light spills from under it onto the step, and the gold
   Start stands on its step (index.html places that kit button with the label hook '@step'). Built into the door's own group, so it moves with
   it. Hook (one line in the palace file, after the doors are made): `const md = morningDoor(THREE, doors['@today'])`; each frame `md.tick(dt, open)`;
   `md.set(on)` from index.html with doorState(day).glow. Cost: two sprites and one plane. Reduce motion: steady light, no breathing. */
export function morningDoor(THREE, o) {
 const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, s = o.s;
 const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
 const warm = tex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,236,170,.9)'); g.addColorStop(.35, 'rgba(255,200,96,.45)'); g.addColorStop(1, 'rgba(255,180,70,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
 /* light from under the door: bright at the sill, fading out over the step */
 const spill = tex(64, 128, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,240,190,.95)'); g.addColorStop(.25, 'rgba(255,214,120,.55)'); g.addColorStop(1, 'rgba(255,200,90,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  const m = x.createLinearGradient(0, 0, w, 0); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(.18, 'rgba(0,0,0,0)'); m.addColorStop(.82, 'rgba(0,0,0,0)'); m.addColorStop(1, 'rgba(0,0,0,1)'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = m; x.fillRect(0, 0, w, h); });
 const add = (m) => { m.transparent = true; m.depthWrite = false; m.blending = THREE.AdditiveBlending; m.toneMapped = false; m.opacity = 0; return m; };
 const halo = new THREE.Sprite(add(new THREE.SpriteMaterial({map: warm}))); halo.scale.set(s.lw * 4.2, s.lw * 4.2, 1); halo.position.set(0, s.lh * .55, .5); o.g.add(halo);
 const floor = new THREE.Mesh(new THREE.PlaneGeometry(s.lw * 2, 1.4), add(new THREE.MeshBasicMaterial({map: spill}))); floor.rotation.x = -Math.PI / 2; floor.position.set(0, .2, .72); floor.renderOrder = 3; o.g.add(floor);
 const pool = new THREE.Sprite(add(new THREE.SpriteMaterial({map: warm}))); pool.scale.set(s.lw * 2.6, s.lw * .9, 1); pool.position.set(0, .3, 1.0); o.g.add(pool);
 let on = false, k = 0, t = 0;
 return {
  set(v) { on = !!v; },
  /* dt in seconds; open = how far the leaves are open (0..1): the light gives way to the room as he walks in */
  tick(dt, open) { t += dt; k += ((on ? 1 : 0) - k) * Math.min(1, dt * 2.5); const b = reduce ? 1 : .9 + .1 * Math.sin(t * 1.3), f = k * b * Math.max(0, 1 - (open || 0) * 2);
   halo.material.opacity = .85 * f; floor.material.opacity = 1 * f; pool.material.opacity = .8 * f; return k > .001; },
  get on() { return on; },
  dispose() { [halo, floor, pool].forEach(m => { o.g.remove(m); m.material.map && m.material.map.dispose(); m.material.dispose(); m.geometry && m.geometry !== halo.geometry && m.geometry.dispose(); }); }};
}
