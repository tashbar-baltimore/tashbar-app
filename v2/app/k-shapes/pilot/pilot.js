/* Shape Train Town: K1-SHAPE-OVERHAUL private pilot (see index.html). Pre-reader first: every ask is spoken and can be heard again
   (the ear repeats the TASK, never the praise); the demo moves with no voice; the guided try is never scored; his own items are new;
   two misses on one item: the hand shows it, it is not counted, and a fresh item of that shape comes next. Idle is never an answer.
   window.__pilot is the test's window (state, items, said lines, cuts, and points to aim at). */
const Q = new URLSearchParams(location.search), FAST = Q.get('fast') === '1', ONLY = +Q.get('m') || 0;
const $ = (id) => document.getElementById(id), NS = 'http://www.w3.org/2000/svg';
const rnd = Math.random, pick = (a) => a[Math.floor(rnd() * a.length)], shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wait = (ms) => new Promise((r) => setTimeout(r, FAST ? Math.min(ms, 30) : ms));
const el = (tag, attrs = {}, parent) => { const e = tag.includes(':') || ['svg', 'g', 'path', 'circle', 'ellipse', 'rect', 'polygon', 'polyline', 'line', 'text'].includes(tag) ? document.createElementNS(NS, tag) : document.createElement(tag);
  for (const k in attrs) { if (k === 'text') e.textContent = attrs[k]; else if (k === 'cls') e.setAttribute('class', attrs[k]); else e.setAttribute(k, attrs[k]); } if (parent) parent.appendChild(e); return e; };

/* ================= the shapes ================= */
const NAME = { tri: 'triangle', square: 'square', rect: 'rectangle', circle: 'circle', hex: 'hexagon', oval: 'oval' };
const RULE = { tri: 'A triangle has 3 sides and 3 corners.', square: 'A square has 4 sides, all the same.', rect: 'A rectangle has 2 long sides and 2 short sides.',
  circle: 'A circle is round. It has no corners.', hex: 'A hexagon has 6 sides and 6 corners.', oval: 'An oval is long and round.' };
const CLOSE = { tri: ['square', 'hex', 'rect'], square: ['rect', 'tri', 'hex'], rect: ['square', 'oval', 'tri'], circle: ['oval', 'hex', 'square'], hex: ['circle', 'tri', 'square'] };
const COLORS = ['#E03A33', '#1F6FEB', '#FFC814', '#2FA35A', '#8E44AD', '#F07F1A'];
/* unit pieces in a 100 x 100 box; variants so "turned, big or small" is still the same shape */
const UNIT = {
  tri: [[[50, 12], [90, 84], [10, 84]], [[16, 14], [16, 86], [86, 86]], [[50, 6], [78, 92], [22, 92]], [[50, 30], [97, 80], [3, 80]]],
  square: [[[22, 22], [78, 22], [78, 78], [22, 78]], [[30, 30], [70, 30], [70, 70], [30, 70]]],
  rect: [[[6, 28], [94, 28], [94, 72], [6, 72]], [[4, 36], [96, 36], [96, 64], [4, 64]], [[14, 22], [86, 22], [86, 78], [14, 78]]],
  hex: [[[90, 50], [70, 85], [30, 85], [10, 50], [30, 15], [70, 15]]]
};
function shapeEl(kind, v, parent, attrs = {}) {   /* a piece drawn in its 100-box, variant v, rotated by attrs.rot */
  const g = el('g', { transform: 'rotate(' + (attrs.rot || 0) + ' 50 50) translate(50 50) scale(' + (attrs.scale || 1) + ') translate(-50 -50)' }, parent);
  const a = { fill: attrs.color || '#E03A33', cls: 'fill' };
  if (kind === 'circle') el('circle', Object.assign({ cx: 50, cy: 50, r: 40 }, a), g);
  else if (kind === 'oval') el('ellipse', Object.assign({ cx: 50, cy: 50, rx: 46, ry: 26 }, a), g);
  else el('polygon', Object.assign({ points: UNIT[kind][v % UNIT[kind].length].map((p) => p.join(',')).join(' ') }, a), g);
  return g;
}
function slotGeom(kind, gm, parent, cls, color) {   /* a building part in board coordinates (viewBox 0 0 400 300) */
  const a = { cls, fill: color || undefined }; if (!color) delete a.fill;
  if (kind === 'circle') return el('circle', Object.assign({ cx: gm.cx, cy: gm.cy, r: gm.r }, a), parent);
  if (kind === 'tri') return el('polygon', Object.assign({ points: gm.pts.map((p) => p.join(',')).join(' ') }, a), parent);
  if (kind === 'hex') { const p = []; for (let i = 0; i < 6; i++) p.push([gm.cx + gm.r * Math.cos(i * Math.PI / 3), gm.cy + gm.r * Math.sin(i * Math.PI / 3)]); return el('polygon', Object.assign({ points: p.map((q) => q.join(',')).join(' ') }, a), parent); }
  return el('rect', Object.assign({ x: gm.cx - gm.w / 2, y: gm.cy - gm.h / 2, width: gm.w, height: gm.h, rx: 3 }, a), parent);
}

/* ================= sound and voice ================= */
const SFX = { right: '/sounds/game-sfx-stone-2.mp3', miss: '/sounds/game-sfx-soft-miss.mp3', star: '/sounds/game-sfx-sparkle.mp3', couple: '/sounds/game-sfx-couple.mp3',
  rails: '/sounds/game-sfx-rails.mp3', start: '/sounds/game-jingle-start.mp3', count: '/sounds/royal-k1-stone.mp3', click: '/sounds/game-sfx-click.mp3' };
const sndCache = {}; let muted = Q.get('snd') === '0';
function sfx(k, rate) { W.sfx.push(k); if (FAST || muted) return; try { const a = (sndCache[k] = sndCache[k] || new Audio(SFX[k])).cloneNode(); a.volume = k === 'rails' ? 0.5 : 0.8; if (rate) { a.preservesPitch = false; a.playbackRate = rate; } a.play().catch(() => {}); } catch (e) {} }
const TTS = 'https:' + '/' + '/' + 'tts-q26c275eaa-uk.a.run.app', vcache = {};
let vtok = 0, audio = null, talking = false;
function hush() { vtok++; if (talking) W.cuts.push(W.said[W.said.length - 1]); talking = false; try { if (audio) audio.pause(); } catch (e) {} audio = null; try { speechSynthesis.cancel(); } catch (e) {} }
function hushNum() { if (!talking || !/^\d+$/.test(W.said[W.said.length - 1] || '')) return; vtok++; talking = false; try { if (audio) audio.pause(); } catch (e) {} audio = null; try { speechSynthesis.cancel(); } catch (e) {} }   /* a number he has counted past: stopped quietly */
function say(t) {   /* one line, in the school's teacher voice, else the device voice; resolves when it ends (or a safe time) */
  W.said.push(t); if (FAST) return Promise.resolve();
  const my = vtok; talking = true; $('guide').classList.add('talk'); $('guide').src = '../art/mendy-talk.png';
  return new Promise((done) => {
    let fin = false; const end = () => { if (fin) return; fin = true; if (my === vtok) { talking = false; $('guide').classList.remove('talk'); $('guide').src = '../art/mendy-idle.png'; } done(); };
    setTimeout(end, t.length * 85 + 2200);
    const t0 = performance.now(), heard = () => { W.voiceOk = true; end(); }, failed = () => { if (performance.now() - t0 < 250 && my === vtok) W.voiceFail = (W.voiceFail || 0) + 1; end(); };
    const dev = () => { if (my !== vtok) return end(); try { const u = new SpeechSynthesisUtterance(t); u.rate = 0.92; u.pitch = 1.05; u.onend = () => (performance.now() - t0 < 250 ? failed() : heard()); u.onerror = failed; speechSynthesis.speak(u); } catch (e) { failed(); } };
    const playUrl = (url) => { if (my !== vtok) return end(); const a = new Audio(url); audio = a; a.onended = heard; a.onerror = dev; const p = a.play(); if (p && p.catch) p.catch(dev); };
    if (vcache[t]) return playUrl(vcache[t]);
    Promise.race([fetch(TTS, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: t, voice: 'teacher' }) }).then((r) => r.json()).then((j) => { if (j && j.ok && j.url) { vcache[t] = j.url; return j.url; } throw new Error('tts'); }),
      new Promise((_, rej) => setTimeout(() => rej(new Error('slow')), 1500))]).then(playUrl).catch(dev);
  });
}
let runTok = 0;
const noVoice = () => !W.voiceOk && (W.voiceFail || 0) >= 2;   /* the voice cannot speak here: his own items show the shape as a picture too */
async function talk(lines, keepAsk) {   /* a new set of lines stops the old set; returns false if something newer started */
  const my = ++runTok; hush(); for (const t of [].concat(lines)) { if (my !== runTok) return false; await say(t); } return my === runTok;
}
const W = window.__pilot = { mission: 0, phase: 'start', said: [], cuts: [], sfx: [], ask: [], items: [], stars: [0, 0, 0], idle: 0, again: 0, misses: 0, streak: 0, lights: 0, done: false, target: null };
$('again').onclick = () => { W.again++; if (W.ask.length) talk(W.ask); };   /* the TASK again, never the last praise */
$('home').onclick = () => { hush(); try { window.parent.postMessage(W.result ? 'half-done' : { half: 'exit' }, location.origin); } catch (e) {} if (window.parent === window) history.back(); };   /* REV-K1-SHAPE-OVERHAUL SHOULD-1: before the end card, Home is an exit, never 'played' */

/* ================= the hand, the guide, sparks ================= */
const hand = $('hand');
function handTo(x, y, tap) { hand.style.display = 'block'; hand.style.left = (x - 18) + 'px'; hand.style.top = (y - 6) + 'px'; hand.classList.remove('tap'); if (tap) { void hand.offsetWidth; hand.classList.add('tap'); } }
function handOff() { hand.style.display = 'none'; }
const mid = (e) => { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
function sparks(x, y, n = 14) { if (FAST) return; for (let i = 0; i < n; i++) { const s = el('i', {}, $('fx')); s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.background = pick(['#F5B400', '#fff3b0', '#E03A33', '#1F6FEB', '#2FA35A']);
  const a = rnd() * Math.PI * 2, d = 40 + rnd() * 90; s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px'); setTimeout(() => s.remove(), 900); } }
function cheer(x, y) { $('guide').src = '../art/mendy-happy.png'; sparks(x, y); setTimeout(() => { if (!talking) $('guide').src = '../art/mendy-idle.png'; }, 900); }
const PRAISE = ['Yes!', 'You got it!', 'Right!', 'Good eyes!', 'That is it!', 'Great job!'];
let lastPraise = ''; const praise = () => { let p; do p = pick(PRAISE); while (p === lastPraise); lastPraise = p; return p; };
/* earned: every own first-try right lights a lamp; 3 in a row, a train crosses the town */
function earned(x, y) { W.lights++; W.streak++; cheer(x, y); if (W.streak % 3 === 0) { W.trains = (W.trains || 0) + 1; sfx('couple'); runTrain(); } }
function runTrain() { if (FAST) return; const t = el('div', {}, document.body); t.textContent = ''; Object.assign(t.style, { position: 'fixed', left: '-260px', top: 'calc(46% - 64px)', width: '250px', height: '56px', zIndex: 2, transition: 'left 4.5s linear',
  background: 'linear-gradient(90deg,#b23a24 0 28%,#0000 28% 30%,#1d5aa6 30% 58%,#0000 58% 60%,#2fa35a 60% 88%,#0000 88%)', borderRadius: '10px', boxShadow: '0 6px 0 #0003' }); sfx('rails'); requestAnimationFrame(() => requestAnimationFrame(() => { t.style.left = '110vw'; })); setTimeout(() => t.remove(), 4800); }
function setStars() { const m = $('mstars'); m.innerHTML = ''; for (let i = 0; i < 3; i++) el('b', { cls: W.stars[i] ? 'on' : '', text: W.stars[i] ? '★' : '☆', 'aria-label': 'Mission ' + (i + 1) + ': ' + W.stars[i] + ' stars' }, m); }

/* ================= picking and dropping: drag, tap then tap, or keys ================= */
let sel = null, targets = [], onDrop = null, lastAct = 0;
function act() { lastAct = performance.now(); W.idle = 0; }
function clearSel() { if (sel) sel.classList.remove('sel'); sel = null; }
function choose(p) { act(); clearSel(); sel = p; p.classList.add('sel'); sfx('click'); }
function tryDrop(p, tgt) { act(); clearSel(); if (onDrop) onDrop(p, tgt); }
function makePiece(p) {
  p.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(p); if (targets.length) targets[0].focus(); } });
  p.addEventListener('pointerdown', (e) => {
    if (p.classList.contains('gone')) return; e.preventDefault(); act(); const r = p.getBoundingClientRect(), ox = e.clientX - r.left, oy = e.clientY - r.top, sx = e.clientX, sy = e.clientY;
    let moved = false, ghost = null;
    const mv = (ev) => { if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 8) return; if (!moved) { moved = true; ghost = p.cloneNode(true); ghost.classList.add('drag'); ghost.style.width = r.width + 'px'; ghost.style.height = r.height + 'px'; document.body.appendChild(ghost); p.style.opacity = '.35'; }
      ghost.style.left = (ev.clientX - ox) + 'px'; ghost.style.top = (ev.clientY - oy) + 'px'; act(); };
    const up = (ev) => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
      if (!moved) { choose(p); return; } ghost.remove(); p.style.opacity = '';
      const hit = targets.find((t) => { const q = t.getBoundingClientRect(), pad = 24; return ev.clientX > q.left - pad && ev.clientX < q.right + pad && ev.clientY > q.top - pad && ev.clientY < q.bottom + pad; });
      if (hit) tryDrop(p, hit); };
    addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up); });
}
function makeTarget(t) {
  t.setAttribute('tabindex', '0'); t.setAttribute('role', 'button'); t.classList.add('target');
  t.addEventListener('click', () => { if (sel) tryDrop(sel, t); });
  t.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && sel) { e.preventDefault(); tryDrop(sel, t); } });
  targets.push(t);
}
addEventListener('keydown', (e) => {   /* arrows move between pieces (or targets once one is picked) */
  if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return; const list = sel && targets.length ? targets : [...document.querySelectorAll('.piece:not(.gone)')]; if (!list.length) return;
  e.preventDefault(); let i = list.indexOf(document.activeElement); i = (i + (e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 1) + list.length) % list.length; list[Math.max(0, i)].focus(); });

/* dealt places: the right piece is never in the same place 3 times running, and no repeating pattern */
const posLog = [];
function dealRight(n) { let i, tries = 0; do { i = Math.floor(rnd() * n); tries++; } while (tries < 20 && ((posLog.length >= 2 && posLog.at(-1) === i && posLog.at(-2) === i) || (posLog.length >= 3 && posLog.at(-2) === i && posLog.at(-3) === posLog.at(-1)))); posLog.push(i); return i; }

/* idle: a reminder after 9 s (the ask again; the right target only in demo / guided / reteach), never an answer */
let idleFn = null;
setInterval(() => { if (!idleFn || W.phase === 'start' || W.done) return; const quiet = performance.now() - lastAct; if (quiet > (FAST ? 400 : 9000) && !talking) { W.idle++; W.reminders = (W.reminders || 0) + 1; act(); idleFn(W.idle); } }, 500);

/* ================= mission 1: build the town ================= */
const BUILDS = [
  { name: 'house', parts: [
    { k: 'square', g: { cx: 200, cy: 200, w: 140, h: 140 }, c: '#F2C98B' }, { k: 'tri', g: { pts: [[118, 130], [282, 130], [200, 52]] }, c: '#C0392B' },
    { k: 'rect', g: { cx: 232, cy: 232, w: 40, h: 76 }, c: '#7B4A2A' }, { k: 'circle', g: { cx: 162, cy: 182, r: 22 }, c: '#9ED8F5' }] },
  { name: 'tower', parts: [
    { k: 'rect', g: { cx: 200, cy: 182, w: 92, h: 196 }, c: '#E8D3A8' }, { k: 'tri', g: { pts: [[142, 84], [258, 84], [200, 18]] }, c: '#C0392B' },
    { k: 'circle', g: { cx: 200, cy: 128, r: 30 }, c: '#FFF8E7' }, { k: 'square', g: { cx: 200, cy: 212, w: 40, h: 40 }, c: '#9ED8F5' }] },
  { name: 'shop', parts: [
    { k: 'rect', g: { cx: 200, cy: 206, w: 250, h: 128 }, c: '#F6B5A0' }, { k: 'hex', g: { cx: 200, cy: 112, r: 34 }, c: '#FFC814' },
    { k: 'square', g: { cx: 132, cy: 200, w: 52, h: 52 }, c: '#9ED8F5' }, { k: 'rect', g: { cx: 262, cy: 228, w: 46, h: 84 }, c: '#7B4A2A' }] }
];
const SPARE = { tri: { pts: [[160, 190], [240, 190], [200, 110]] }, square: { cx: 200, cy: 160, w: 90, h: 90 }, rect: { cx: 200, cy: 160, w: 150, h: 70 }, circle: { cx: 200, cy: 160, r: 46 }, hex: { cx: 200, cy: 160, r: 48 } };
let board = null, tray = null;
function newBoard() { if (board) board.remove(); board = el('div', { cls: 'board' }, $('stage')); const s = el('svg', { viewBox: '0 0 400 300', 'aria-label': 'Building' }, board); return s; }
function newTray(cls = 'tray') { if (tray) tray.remove(); tray = el('div', { cls }, $('stage')); return tray; }
function piecesFor(kind, n = 3) {   /* the right shape (a random turn, size and color) + look-alikes, one of them close */
  const cl = CLOSE[kind], others = [cl[0], pick(cl.slice(1))], at = dealRight(n), out = [];
  for (let i = 0, o = 0; i < n; i++) { const k = i === at ? kind : others[o++ % others.length];
    out.push({ k, v: Math.floor(rnd() * 4), rot: k === 'circle' || k === 'oval' ? 0 : pick([0, 0, 15, 30, 45, 90, 180, -20]), scale: pick([0.8, 0.9, 1]), color: pick(COLORS) }); }
  return { list: out, at };
}
function drawTray(list) { const t = newTray(); targets = []; return list.map((d, i) => { const b = el('button', { cls: 'piece', 'aria-label': 'Piece ' + (i + 1) }, t); const s = el('svg', { viewBox: '0 0 100 100' }, b); shapeEl(d.k, d.v, s, d); b._d = d; makePiece(b); return b; }); }
async function mission1() {
  W.mission = 1; setStars(); const start = +(localStorage.getItem('stt-build') || 0); localStorage.setItem('stt-build', (start + 1) % 3);
  const order = [BUILDS[start % 3], BUILDS[(start + 1) % 3]];
  let misses = 0, own = 0, right = 0, extra = [];
  for (let b = 0; b < order.length; b++) {
    const B = order[b], svg = newBoard(), drawn = [];
    const queue = B.parts.map((p, i) => ({ p, i }));
    for (let qi = 0; qi < queue.length; qi++) {
      const { p, i } = queue[qi], mode = b === 0 && i === 0 ? 'demo' : b === 0 && i === 1 ? 'guided' : 'own';
      const r = await buildItem(svg, B, p, mode, drawn);
      if (mode === 'own') { own++; if (r.first) right++; misses += r.misses; if (r.helped) extra.push(p.k); }
      drawn.push(p);
    }
    /* the building comes alive */
    if (!FAST) { svg.querySelectorAll('.fill').forEach((f) => f.animate([{ filter: 'brightness(1)' }, { filter: 'brightness(1.35)' }, { filter: 'brightness(1)' }], { duration: 900 })); }
    sfx('star'); await talk(pick(['The ' + B.name + ' is built!', 'Look at the ' + B.name + '!']));
    /* a fresh item of any shape he needed help with, on a new sign */
    while (extra.length) { const k = extra.shift(); const s2 = newBoard(); const r = await buildItem(s2, { name: 'sign' }, { k, g: SPARE[k], c: pick(COLORS) }, 'own', []); own++; if (r.first) right++; misses += r.misses; if (r.helped) extra.push(k); }
  }
  W.stars[0] = starsFor(misses, own, right); setStars(); return { own, right, misses };
}
function buildItem(svg, B, p, mode, drawn) {
  return new Promise(async (resolve) => {
    svg.innerHTML = ''; el('ellipse', { cx: 200, cy: 284, rx: 165, ry: 14, fill: '#3a2a1a33' }, svg); for (const d of drawn) slotGeom(d.k, d.g, svg, 'fill', d.c);
    /* the empty part: its outline in the demo and the guided try; in his own items only a spot and the spoken name */
    const showOutline = mode !== 'own' || noVoice();
    const outline = slotGeom(p.k, p.g, svg, 'slot glow');
    let slot = outline, qm = null;
    if (!showOutline) {   /* the same rounded spot for every shape (no outline, no long or tall cue): he must know the name */
      const bb = outline.getBBox(), side = Math.max(64, Math.min(110, Math.max(bb.width, bb.height))), cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2;
      outline.style.display = 'none'; slot = el('rect', { cls: 'slot glow', x: cx - side / 2, y: cy - side / 2, width: side, height: side, rx: 22 }, svg);
      qm = el('text', { x: cx, y: cy + 12, 'text-anchor': 'middle', cls: 'qmark', text: '?' }, svg); }
    const { list, at } = piecesFor(p.k), btns = drawTray(list); makeTarget(slot);
    const item = { m: 1, mode, kind: p.k, pos: at, misses: 0, first: false, helped: false, idleCredit: 0 }; W.items.push(item);
    W.phase = mode; W.target = { kind: p.k }; const nm = NAME[p.k];
    W.ask = mode === 'own' ? ['The ' + B.name + ' needs a ' + nm + '.', 'Find the ' + nm + '.'] : ['The ' + B.name + ' needs a ' + nm + '.', 'Find the ' + nm + '. Put it here.'];
    W.pts = () => ({ pieces: btns.map((x) => Object.assign(mid(x), { k: x._d.k, gone: x.classList.contains('gone') })), slot: mid(slot) });
    const fill = (b, how) => { b.classList.add('gone'); slot.remove(); outline.remove(); if (qm) qm.remove(); slotGeom(p.k, p.g, svg, 'fill', b._d.color); };
    const finish = async (b, how) => { onDrop = null; idleFn = null; targets = []; handOff(); fill(b, how); const m = mid(board);
      if (how === 'own') { sfx('right'); earned(m.x, m.y); } else { sfx('right'); cheer(m.x, m.y); }
      const SYM = { circle: 1, square: 90, rect: 180, hex: 60, tri: 120 }, turned = b._d.rot && SYM[p.k] !== 1 && Math.abs(b._d.rot) % (SYM[p.k] || 360) !== 0;   /* REV NIT: a square turned 90 looks the same: not 'turned' */
      await talk(how === 'own' ? [praise() + ' A ' + nm + '.', ...(turned ? ['Turned, it is still a ' + nm + '.'] : [])] : how === 'demo' ? ['A ' + nm + '.'] : ['A ' + nm + '!']);
      resolve(item); };
    const show = async (lines) => {   /* the hand takes the right piece to the spot (demo, guided help, reteach) */
      const b = btns[at]; const a = mid(b), s = mid(slot); handTo(a.x, a.y, true); await wait(900); b.style.transition = 'transform .9s ease-in-out'; handTo(s.x, s.y);
      b.style.transform = 'translate(' + (s.x - a.x) + 'px,' + (s.y - a.y) + 'px)'; await wait(1000); b.style.transform = ''; b.style.transition = ''; return b; };
    if (mode === 'demo') {   /* moves with no voice too: the voice only adds the words */
      await talk(['Watch me build.']); const said = talk(['The ' + B.name + ' needs a ' + nm + '.', 'I find the ' + nm + '.']); const b = await show(); await said; finish(b, 'demo'); return; }
    await talk(W.ask);
    idleFn = (n) => { talk(W.ask); if (mode !== 'own') { const a = mid(btns[at]); handTo(a.x, a.y, true); } slot.classList.add('glow'); };
    onDrop = async (b, tgt) => {
      if (tgt !== slot) return;
      if (b._d.k === p.k) { item.first = item.misses === 0 && mode === 'own'; return finish(b, mode === 'own' ? 'own' : 'guided'); }
      item.misses++; W.misses++; W.streak = 0; sfx('miss'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
      if (mode === 'own' && item.misses >= 2) {   /* reteach: the hand shows it; not counted; a fresh one comes later */
        item.helped = true; onDrop = null; await talk(['That is a ' + NAME[b._d.k] + '.', RULE[p.k], 'Watch.']); outline.style.display = ''; slot.style.display = 'none'; if (qm) qm.remove(); slot = outline;
        const rb = await show(); finish(rb, 'helped'); return; }
      await talk(['That is a ' + NAME[b._d.k] + '.', RULE[p.k]]);
      if (mode !== 'own') { const a = mid(btns[at]); handTo(a.x, a.y, true); }   /* guided: the hand points; it is never scored */
    };
  });
}
function starsFor(misses, own, right) { if (!own) return 1; return misses <= 1 && right >= own - 1 ? 3 : misses <= 3 ? 2 : 1; }

/* ================= mission 2: load the train, count, which car has the most ================= */
async function mission2() {
  W.mission = 2; setStars(); if (board) board.remove(); board = null; let misses = 0, own = 0, right = 0; const fresh = [];
  for (let round = 0; round < 2; round++) {
    const kinds = shuffle(['tri', 'square', 'circle', 'rect', 'hex']).slice(0, 3);
    const counts = shuffle([3, 2, 1]);
    const cars = el('div', { cls: 'cars' }, $('stage')); board = cars; targets = [];
    const carEls = kinds.map((k, i) => { const c = el('div', { cls: 'car', 'aria-label': NAME[k] + ' car' }, cars); const pl = el('div', { cls: 'plate' }, c); shapeEl(k, 0, el('svg', { viewBox: '0 0 100 100' }, pl), { color: '#1F2A44' });
      el('div', { cls: 'load' }, c); c._k = k; c._n = 0; makeTarget(c); return c; });
    let pieces = []; kinds.forEach((k, i) => { for (let n = 0; n < counts[i]; n++) pieces.push({ k, v: Math.floor(rnd() * 4), rot: pick([0, 20, 45, 90, -30]), scale: pick([0.7, 0.85, 1]), color: pick(COLORS) }); });
    pieces = shuffle(pieces); for (let i = 2; i < pieces.length; i++) if (pieces[i].k === pieces[i - 1].k && pieces[i].k === pieces[i - 2].k) { const j = pieces.findIndex((x, n) => n > i && x.k !== pieces[i].k); if (j > 0) [pieces[i], pieces[j]] = [pieces[j], pieces[i]]; }
    if (round === 0) await talk(['Load the train.', 'Same shape, same car.']);
    for (let i = 0; i < pieces.length; i++) {
      const mode = round === 0 && i === 0 ? 'demo' : round === 0 && i === 1 ? 'guided' : 'own';
      const r = await loadItem(pieces[i], carEls, mode); if (mode === 'own') { own++; if (r.first) right++; misses += r.misses; if (r.helped) fresh.push(pieces[i].k); }
    }
    /* count each car by touching each piece */
    for (const c of carEls) { await countCar(c); }
    const r = await mostItem(carEls, round === 1 ? 'fewest' : 'most'); own++; if (r.first) right++; misses += r.misses;
    /* REV-K1-SHAPE-OVERHAUL SHOULD-4: a shape he was shown after two misses comes again as a NEW piece of his own (after the count, so the counts stay as asked) */
    /* the most/fewest step cleared the drop targets and rolled his car away; REV-K1-SHAPE-OVERHAUL-2 MUST-1: every car comes back so the new piece has its car */
    if (fresh.length) { targets = []; carEls.forEach((c) => { c.classList.remove('away'); makeTarget(c); }); await wait(700); }
    while (fresh.length) { const k = fresh.shift(); await talk(['One more!']); const r2 = await loadItem({ k, v: Math.floor(rnd() * 4), rot: pick([0, 20, 45, -30]), scale: pick([0.8, 1]), color: pick(COLORS) }, carEls, 'own'); own++; if (r2.first) right++; misses += r2.misses; }
    cars.remove(); board = null;
  }
  if (tray) tray.remove(); tray = null; W.stars[1] = starsFor(misses, own, right); setStars(); return { own, right, misses };
}
function loadItem(d, carEls, mode) {
  return new Promise(async (resolve) => {
    const t = newTray(); const b = el('button', { cls: 'piece', 'aria-label': 'Piece' }, t); shapeEl(d.k, d.v, el('svg', { viewBox: '0 0 100 100' }, b), d); b._d = d; makePiece(b);
    const rightCar = carEls.find((c) => c._k === d.k), item = { m: 2, mode, kind: d.k, pos: carEls.indexOf(rightCar), misses: 0, first: false, helped: false }; W.items.push(item);
    W.phase = mode; W.target = { kind: d.k }; W.ask = ['Where does this one go?', 'Same shape, same car.'];
    W.pts = () => ({ pieces: [Object.assign(mid(b), { k: d.k, gone: b.classList.contains('gone') })], cars: carEls.map((c) => Object.assign(mid(c), { k: c._k })) });
    const put = async (how) => { onDrop = null; idleFn = null; handOff(); b.classList.add('gone'); rightCar._n++; const s = el('div', { cls: 'in' }, rightCar.querySelector('.load')); shapeEl(d.k, d.v, el('svg', { viewBox: '0 0 100 100' }, s), Object.assign({}, d, { scale: 0.9 }));
      sfx('couple'); const m = mid(rightCar); if (how === 'own') earned(m.x, m.y); else cheer(m.x, m.y);
      await talk(how === 'own' ? [praise() + ' ' + cap(NAME[d.k]) + ' car.'] : [cap(NAME[d.k]) + ' car.']); resolve(item); };
    const show = async () => { const a = mid(b), s = mid(rightCar); handTo(a.x, a.y, true); await wait(800); b.style.transition = 'transform .9s ease-in-out'; handTo(s.x, s.y); b.style.transform = 'translate(' + (s.x - a.x) + 'px,' + (s.y - a.y) + 'px)'; await wait(1000); b.style.transform = ''; b.style.transition = ''; };
    if (mode === 'demo') { const said = talk(['Watch me.', 'This is a ' + NAME[d.k] + '.', 'It goes in the ' + NAME[d.k] + ' car.']); await wait(600); await show(); await said; return put('demo'); }
    await talk(mode === 'guided' ? ['Your turn.', ...W.ask] : W.ask);
    idleFn = () => { talk(W.ask); if (mode !== 'own') { const a = mid(rightCar); handTo(a.x, a.y, true); } };
    onDrop = async (p, car) => {
      if (car === rightCar) { item.first = mode === 'own' && item.misses === 0; return put(mode === 'own' ? 'own' : 'guided'); }
      item.misses++; W.misses++; W.streak = 0; sfx('miss'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
      if (mode === 'own' && item.misses >= 2) { item.helped = true; onDrop = null; await talk(['This is a ' + NAME[d.k] + '.', 'Watch.']); await show(); return put('helped'); }
      await talk(['That is the ' + NAME[car._k] + ' car.', 'This is a ' + NAME[d.k] + '.']);
      if (mode !== 'own') { const a = mid(rightCar); handTo(a.x, a.y, true); }
    };
  });
}
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six'];
function countCar(c) {   /* he touches each piece once; each touch says the next number (one to one); not scored, never skipped */
  return new Promise(async (resolve) => {
    const ins = [...c.querySelectorAll('.in')]; if (!ins.length) return resolve();
    W.phase = 'count'; c.classList.add('glow'); let n = 0; const nm = NAME[c._k] + (ins.length === 1 ? '' : 's');
    W.ask = ['Count the ' + nm + '.', 'Touch each one.']; await talk(W.ask);
    W.pts = () => ({ count: ins.map((x) => Object.assign(mid(x), { done: !!x._c })) });
    ins.forEach((x) => { x._car = c; x.style.cursor = 'pointer'; x.setAttribute('tabindex', '0'); x.setAttribute('role', 'button');
      const tap = async (e) => { if (W.phase !== 'count' || x._car !== c) return; e.stopPropagation(); act(); if (x._c) { talk(['We counted that one.']); return; } x._c = ++n; el('b', { text: n }, x); sfx('count', 0.9 + n * 0.1); hushNum(); say(String(n));   /* REV-K1-SHAPE-OVERHAUL SHOULD-2: a new number stops the last one, never on top of it */
        if (n === ins.length) { idleFn = null; c.classList.remove('glow'); ins.forEach((y) => { y.removeAttribute('tabindex'); y.style.cursor = ''; }); await wait(700); c._count = n; await talk([cap(WORDS[n] || String(n)) + ' ' + nm + '.']); resolve(); } };
      x.addEventListener('click', tap); x.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(e); } }); });
    idleFn = () => { const nx = ins.find((x) => !x._c); if (nx) { const m = mid(nx); handTo(m.x, m.y, true); } talk(W.ask); };   /* counting is taught, not judged */
  });
}
function mostItem(carEls, ask) {   /* ask: 'most' or 'fewest' */
  return new Promise(async (resolve) => {
    const few = ask === 'fewest', most = carEls.reduce((a, c) => (few ? c._n < a._n : c._n > a._n) ? c : a), item = { m: 2, mode: 'own', kind: ask, pos: carEls.indexOf(most), misses: 0, first: false, helped: false }; W.items.push(item);
    W.phase = 'most'; W.ask = ['Which car has the ' + ask + '?', 'Touch that car.']; targets = []; await talk(W.ask);
    W.pts = () => ({ cars: carEls.map((c) => Object.assign(mid(c), { n: c._n })) });
    const pickCar = async (c) => { act(); if (!onPick) return;
      if (c === most) { onPick = null; idleFn = null; item.first = item.misses === 0; const m = mid(c); if (item.first) earned(m.x, m.y); sfx('rails'); c.classList.add('away');
        await talk([(item.first ? praise() + ' ' : '') + 'The ' + NAME[c._k] + ' car has the ' + ask + '.', cap(WORDS[c._n]) + (few ? ' is less.' : ' is more.')]); return resolve(item); }
      item.misses++; W.misses++; W.streak = 0; sfx('miss');
      if (item.misses >= 2) { item.helped = true; onPick = null; const m = mid(most); handTo(m.x, m.y, true); await talk(['Look. This car has ' + WORDS[most._n] + '.', 'That is the ' + ask + '.']); handOff(); most.classList.add('away'); sfx('rails'); await wait(900); return resolve(item); }
      await talk(['That car has ' + WORDS[c._n] + '.', 'Look for the car with the ' + ask + '.']); };
    let onPick = pickCar; carEls.forEach((c) => { c.onclick = () => onPick && onPick(c); c.onkeydown = (e) => { if ((e.key === 'Enter' || e.key === ' ') && onPick) { e.preventDefault(); onPick(c); } }; });
    idleFn = () => talk(W.ask);
  });
}

/* ================= mission 3: the peg board ================= */
const COLS = 6, ROWS = 4;
function polyCheck(pts, want) {   /* pts: grid points in tap order, closed. Returns { ok, corners, why } */
  let v = pts.slice(); for (let changed = true; changed && v.length > 2;) { changed = false;   /* a point on a straight line is not a corner */
    for (let i = 0; i < v.length; i++) { const a = v[(i - 1 + v.length) % v.length], b = v[i], c = v[(i + 1) % v.length]; if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) === 0) { v.splice(i, 1); changed = true; break; } } }
  const n = v.length, d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
  if (n < 3) return { ok: false, corners: n, why: 'line' };
  let sgn = 0, convex = true; for (let i = 0; i < n; i++) { const a = v[i], b = v[(i + 1) % n], c = v[(i + 2) % n], x = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]); if (x) { if (sgn && Math.sign(x) !== sgn) convex = false; sgn = sgn || Math.sign(x); } }
  if (want === 'tri') return { ok: n === 3, corners: n, why: n === 3 ? '' : 'count' };
  if (n !== 4) return { ok: false, corners: n, why: 'count' };
  if (!convex) return { ok: false, corners: 4, why: 'cross' };
  const s = [0, 1, 2, 3].map((i) => d2(v[i], v[(i + 1) % 4])), rect = s[0] === s[2] && s[1] === s[3] && d2(v[0], v[2]) === d2(v[1], v[3]), square = rect && s[0] === s[1];
  if (want === 'square') return { ok: square, corners: 4, why: square ? '' : rect ? 'notsame' : 'lean' };
  return { ok: rect && !square, corners: 4, why: rect && !square ? '' : square ? 'issquare' : 'lean' };
}
const GHOST = { tri: [[1, 3], [4, 3], [1, 0]], square: [[1, 0], [3, 0], [3, 2], [1, 2]], rect: [[0, 1], [4, 1], [4, 3], [0, 3]] };
async function mission3() {
  W.mission = 3; setStars(); if (board) board.remove(); if (tray) tray.remove(); tray = null; let misses = 0, own = 0, right = 0;
  const plan = [['tri', 'demo'], ['square', 'guided'], ...shuffle([['tri', 'own'], ['rect', 'own'], ['square', 'own']]), ['tri', 'own']];
  for (let i = 1; i < plan.length; i++) if (plan[i][0] === plan[i - 1][0] && plan[i][1] === 'own') { const j = plan.findIndex((x, n) => n > i && x[0] !== plan[i][0]); if (j > 0) [plan[i], plan[j]] = [plan[j], plan[i]]; }
  for (let i = 0; i < plan.length; i++) { const r = await pegItem(plan[i][0], plan[i][1]); if (plan[i][1] === 'own') { own++; if (r.first) right++; misses += r.misses; if (r.helped) plan.splice(i + 2, 0, [plan[i][0], 'own']); } }
  if (board) board.remove(); board = null; const w = document.querySelector('.want'); if (w) w.remove();
  W.stars[2] = starsFor(misses, own, right); setStars(); return { own, right, misses };
}
function pegItem(kind, mode) {
  return new Promise(async (resolve) => {
    if (board) board.remove(); const box = el('div', { cls: 'pegs' }, $('stage')); board = box; targets = [];
    const svg = el('svg', { viewBox: '0 0 600 400', 'aria-label': 'Peg board' }, box), X = (c) => 60 + c * 96, Y = (r) => 60 + r * 93;
    const old = document.querySelector('.want'); if (old) old.remove(); const want = el('div', { cls: 'want', 'aria-hidden': 'true' }, $('stage')); shapeEl(kind, 0, el('svg', { viewBox: '0 0 100 100' }, want), { color: '#e2533a' });
    if (mode === 'own' && !noVoice()) want.style.visibility = 'hidden';   /* his own: he hears the name; no picture to copy */
    const ghost = mode === 'guided' ? el('polygon', { cls: 'band ghost', points: GHOST[kind].map(([c, r]) => X(c) + ',' + Y(r)).join(' ') }, svg) : null;
    const band = el('polyline', { cls: 'band', points: '' }, svg), pegs = []; let path = [];
    const item = { m: 3, mode, kind, misses: 0, first: false, helped: false }; W.items.push(item); W.phase = mode; W.target = { kind };
    const nm = NAME[kind]; W.ask = mode === 'own' ? ['Make a ' + nm + '.', 'Touch the corners.', 'Then touch the first one again.'] : ['Make a ' + nm + '.', 'Touch each corner.', 'Then touch the first one again.'];
    const draw = (closed) => { band.setAttribute('points', path.concat(closed ? [path[0]] : []).map(([c, r]) => X(c) + ',' + Y(r)).join(' ')); band.classList.toggle('closed', !!closed);
      pegs.forEach((p) => { p.dot.classList.toggle('on', path.some(([c, r]) => c === p.c && r === p.r)); p.dot.classList.toggle('first', path.length >= 3 && path[0][0] === p.c && path[0][1] === p.r); }); };
    let busy = false;
    const done = async (how) => { idleFn = null; handOff(); draw(true); sfx('star'); const m = mid(box); if (how === 'own') earned(m.x, m.y); else cheer(m.x, m.y);
      await talk(how === 'own' ? [praise() + ' A ' + nm + '.'] : ['A ' + nm + '.']); await wait(400); resolve(item); };
    const show = async () => {   /* the hand touches the corners of a right one, and the band follows */
      path = []; draw(); for (const [c, r] of GHOST[kind]) { const p = pegs.find((q) => q.c === c && q.r === r); const m = mid(p.dot); handTo(m.x, m.y, true); await wait(700); path.push([c, r]); draw(); sfx('count'); }
      const m0 = mid(pegs.find((q) => q.c === GHOST[kind][0][0] && q.r === GHOST[kind][0][1]).dot); handTo(m0.x, m0.y, true); await wait(700); };
    const touch = async (c, r) => {
      if (busy) return; act();
      if (path.length && path.at(-1)[0] === c && path.at(-1)[1] === r) { path.pop(); draw(); return; }   /* the last one again: take it back */
      if (path.length >= 3 && path[0][0] === c && path[0][1] === r) {   /* closed: judge it */
        const res = polyCheck(path, kind); busy = true;
        if (res.ok) { item.first = mode === 'own' && item.misses === 0; return done(mode === 'own' ? 'own' : 'guided'); }
        item.misses++; W.misses++; W.streak = 0; sfx('miss'); draw(true);
        const why = res.why === 'count' ? ['That has ' + WORDS[res.corners] + ' corners.', 'A ' + nm + ' has ' + (kind === 'tri' ? 'three' : 'four') + ' corners.']
          : res.why === 'issquare' ? ['All four sides are the same.', 'That is a square.', RULE.rect] : res.why === 'notsame' ? ['Those sides are not all the same.', RULE.square]
          : res.why === 'cross' ? ['The lines cross.', 'Go around the shape.'] : res.why === 'line' ? ['That is a line.', 'A ' + nm + ' has corners.'] : ['That shape leans.', 'Make square corners, like a book.'];
        if (mode === 'own' && item.misses >= 2) { item.helped = true; await talk([...why, 'Watch.']); await show(); return done('helped'); }
        await talk(why); path = []; draw(); busy = false; return; }
      if (path.some(([a, b]) => a === c && b === r)) { talk(['Touch the first one to close it.']); return; }
      path.push([c, r]); draw(); sfx('count', 0.9 + path.length * 0.08);
      if (path.length >= 7) { item.resets = (item.resets || 0) + 1; busy = true; await talk(['Too many corners.', "Let's start again."]); path = []; draw(); busy = false; talk(W.ask); } };   /* never judged, never counted */
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const dot = el('circle', { cls: 'peg', cx: X(c), cy: Y(r), r: 13 }, svg), hit = el('circle', { cls: 'peghit', cx: X(c), cy: Y(r), r: 40, tabindex: 0, role: 'button', 'aria-label': 'Peg ' + (r * COLS + c + 1) }, svg);
      hit.addEventListener('click', () => touch(c, r)); hit.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); touch(c, r); } }); pegs.push({ c, r, dot, hit }); }
    W.pts = () => ({ pegs: pegs.map((p) => Object.assign(mid(p.dot), { c: p.c, r: p.r })), path: path.slice() });
    if (mode === 'demo') { await talk(['Watch me make a ' + nm + '.']); const said = talk(['I touch ' + (kind === 'tri' ? 'three' : 'four') + ' corners.', 'Then the first one again.']); await show(); await said; return done('demo'); }
    await talk(mode === 'guided' ? ['Your turn.', ...W.ask] : W.ask);
    idleFn = () => { talk(W.ask); if (mode === 'guided') { const nx = GHOST[kind][path.length] || GHOST[kind][0]; const m = mid(pegs.find((q) => q.c === nx[0] && q.r === nx[1]).dot); handTo(m.x, m.y, true); } };
  });
}

/* ================= the whole game ================= */
async function run() {
  $('start').remove(); act(); sfx('start'); W.phase = 'intro';
  await talk(['Welcome to Shape Train Town!']);
  const res = [];
  if (!ONLY || ONLY === 1) res.push(await mission1());
  if (!ONLY || ONLY === 2) { if (res.length) await talk(['Now load the train!']); res.push(await mission2()); }
  if (!ONLY || ONLY === 3) { if (res.length) await talk(['Now the peg board!']); res.push(await mission3()); }
  W.phase = 'end'; W.done = true; idleFn = null; handOff(); if (board) board.remove(); if (tray) tray.remove();
  const got = W.stars.filter((s, i) => !ONLY || ONLY === i + 1), total = got.reduce((a, b) => a + b, 0), max = got.length * 3;
  $('endStars').innerHTML = got.map((s) => '★'.repeat(s) + '<b>' + '★'.repeat(3 - s) + '</b>').join(' ');
  $('end').hidden = false; sfx('star'); runTrain();
  W.result = { missions: res, stars: total, of: max, ownRight: W.items.filter((i) => i.mode === 'own' && i.first).length, own: W.items.filter((i) => i.mode === 'own').length };
  await talk([total === max ? 'You built the whole town!' : 'You built Shape Town!', 'Play again for a new town.']);
}
$('start').onclick = () => run();
$('replay').onclick = () => location.reload();
setStars(); W.ready = true;
