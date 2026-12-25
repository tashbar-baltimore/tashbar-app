/* v2/app/lab/castle-puzzle-5/castle.js: THE CASTLE OF KEYS, private proof 5 (in progress: Sorting Library, Water Lock, sound; see docs/v2-all/handoffs/castle-puzzle/README.md). Proof 4 (REV-G-CASTLE-PUZZLE-3: castle full width, fractions said in words, the line under the task said, crank labels above, Zeidy pictures preloaded; proof 3 kept at ../castle-puzzle-3/ 89db7a5c3). Proof 3: (REV-G-CASTLE-PUZZLE-2 MUSTs: ones stop at 9, every line said aloud and short, 44 px+ targets, the phone view fills the width; proof 2 kept at ../castle-puzzle-2/ 1db56ebea) (seat G-CASTLE-PUZZLE). Proof 1 is kept as it was at
   ../castle-puzzle/ (commit c4727ebcf). New in proof 2:
   - The castle changes for good as he works it: a dark room lights up when its machine works; each restored wing changes the
     courtyard (the Gate Wing raises the Great Hall gate, the Rune Bridge builds the stone bridge over the dry channel, the Drawbridge
     Tower brings the water back to the fountain and the channel). The goal is clear: restore all three, then walk into the Great Hall.
   - Earned equipment that helps him work faster and never answers for him: Crank Gear (hold Use to keep cranking), Satchel (carry two
     blocks), Swift Boots (walk faster, for 3 first tries in a row), Rail Sled (ride the rail instead of walking it).
   - The measuring rail has a big rail pad (both sizes): one button per step, at least 46 px wide, with step buttons, Drop and Pull.
   - Teaching on repeated errors: a second miss starts "Let's do it together": the steps on a checklist, each one checked as he does it,
     with a correction the moment a step goes wrong. A second time in the same wing, Zeidy Shlomo first works a DIFFERENT item of the
     same kind, then guides him through his. Either way, a fresh item follows that he does alone. Help never earns a key.
   - The Rune Bridge uses every Word Study Level 2 spelling item in SNOWBANK (WS19 eer/ear/ere, WS21 ou/ow, WS22 oi/oy, WS28 -le,
     WS29 ai/ay): 39 real items, one unit per chamber, mixed in the Chazara Hall. No word is invented.
   - The guide is Zeidy Shlomo, approved library art (art/pics/dash-act-zeidy-1.webp, -2.webp; bands B23, E45, M68).
   The banks judge every answer. No server, no money, no saving. */
(function () {
'use strict';
var T = 48, RW = 15, RH = 9, VW = 15, PLX = 11;   /* VW: columns in view (12 on a phone: bigger tiles, the camera follows him; from every work spot the machine stays in view). PLX: the gold plate, beside the lift */
function $(id) { return document.getElementById(id); }
var cv = $('cv'), ctx = cv.getContext('2d'), dk = document.createElement('canvas'), dctx = dk.getContext('2d');
var W = 0, H = 0, DPR = 1, SC = 1, OX = 0, OY = 0;
function resize() {
  var r = cv.getBoundingClientRect(); DPR = Math.min(window.devicePixelRatio || 1, 2); W = r.width; H = r.height;
  cv.width = dk.width = Math.max(1, Math.round(W * DPR)); cv.height = dk.height = Math.max(1, Math.round(H * DPR));
  VW = window.matchMedia('(max-width: 560px)').matches ? 12 : RW;
  SC = Math.min(W / (VW * T), H / (RH * T)); OX = (W - VW * T * SC) / 2; OY = (H - RH * T * SC) / 2;
}
window.addEventListener('resize', resize);
try { new ResizeObserver(function () { resize(); }).observe(cv); } catch (e) {}   /* the canvas also changes size when the rail pad or Zeidy's line comes and goes */
function rnd(n) { return Math.floor(Math.random() * n); }
function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function range(n) { var o = []; for (var i = 0; i < n; i++) o.push(i); return o; }

/* ---------------- Zeidy Shlomo talks ---------------- */
var ART = /\/v2\/app\//.test(location.pathname) ? '../../../../art/pics/' : '/pics/';
var POSE = { lamp: ['dash-act-zeidy-1', '0 0'], welcome: ['dash-act-zeidy-1', '100% 0'], point: ['dash-act-zeidy-2', '0 0'], clap: ['dash-act-zeidy-2', '100% 0'] };
function poseCss(el, p) { var q = POSE[p] || POSE.lamp; el.style.backgroundImage = 'url(' + ART + q[0] + '.webp)'; el.style.backgroundPosition = q[1]; }
var sayT = 0; ['dash-act-zeidy-1', 'dash-act-zeidy-2'].forEach(function (n) { var im = new Image(); im.src = ART + n + '.webp'; });   /* both Zeidy pictures ready before his first line */
function say(html, cls, ms, pose, quiet) { $('sayText').innerHTML = html; $('say').className = 'say on' + (cls ? ' ' + cls : ''); sayT = ms || 0; if (!quiet) speak(plain(html));
  poseCss($('zeidy'), pose || (cls === 'good' ? 'clap' : cls === 'miss' ? 'point' : 'lamp')); }
function hush() { $('say').className = 'say'; sayT = 0; }
var voiceOK = false;
function checkVoice() { try { voiceOK = !!(window.speechSynthesis && speechSynthesis.getVoices().length); } catch (e) { voiceOK = false; } }
checkVoice(); try { if (window.speechSynthesis) speechSynthesis.onvoiceschanged = checkVoice; } catch (e) {}
var spokeAt = -9, lastSpoken = '';
function plain(h) { var d = document.createElement('div'); d.innerHTML = h; return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
/* every task, example and miss line is said aloud (REV-G-CASTLE-PUZZLE-2 MUST 2); a line said right after another waits its turn */
/* fractions are said in words (REV-G-CASTLE-PUZZLE-3: some voices read 2/4 as a date): 1 2/4 + 3/4 -> 1 and 2 fourths plus 3 fourths */
var FW = { 1: ['whole', 'wholes'], 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['fourth', 'fourths'], 5: ['fifth', 'fifths'], 6: ['sixth', 'sixths'], 7: ['seventh', 'sevenths'], 8: ['eighth', 'eighths'], 9: ['ninth', 'ninths'], 10: ['tenth', 'tenths'], 12: ['twelfth', 'twelfths'] };
function fw(n, d) { var w = FW[+d] || [d + 'th', d + 'ths']; return (+n === 1 ? '1 ' + w[0] : n + ' ' + w[1]); }
function sayable(t) { return String(t).replace(/(\d+) (\d+)\/(\d+)/g, function (m, a, n, d) { return a + ' and ' + fw(n, d); }).replace(/(\d+)\/(\d+)/g, function (m, n, d) { return fw(n, d); })
  .replace(/ [−-] /g, ' minus ').replace(/ \+ /g, ' plus ').replace(/ = /g, ' is '); }
function speak(t, queue) { if (!voiceOK || !t) return false; t = sayable(t); try { var at = performance.now() / 1000; if (!queue && at - spokeAt > 0.35) speechSynthesis.cancel(); spokeAt = at; lastSpoken = t; var u = new SpeechSynthesisUtterance(t); u.rate = 0.85; speechSynthesis.speak(u); return true; } catch (e) { return false; } }

/* ---------------- item pools from the banks ---------------- */
var POOL = {};
function pool(key, make) { if (!POOL[key]) POOL[key] = { all: make(), left: [] }; var p = POOL[key]; if (!p.left.length) p.left = shuffle(p.all.slice()); return p.left.pop(); }
function yardPool(lv, keep) { return function () { var l = YARDBANK.level(lv); return range(l.count).filter(function (i) { return keep(YARDBANK.item(lv, i).d); }); }; }
function snowPool(lv) { return function () { var L = SNOWBANK.level(lv); return range(L.items.length).filter(function (i) { return L.items[i][0] === 'spell'; }); }; }
function riverPool(lv) { return function () { var L = RIVERBANK.level(lv); return range(L.items.length).filter(function (i) { return L.items[i].kind === 'spot'; }); }; }

/* ---------------- equipment: earned by first tries, makes work faster, never answers ---------------- */
var EQ = { gear: { name: 'Crank Gear', how: 'Hold the crank. It keeps turning.' }, satchel: { name: 'Satchel', how: 'Carry 2 blocks at once.' },
  boots: { name: 'Swift Boots', how: 'You walk faster.' }, sled: { name: 'Rail Sled', how: 'Ride fast to any step.' } };
var have = {};
function earn(id) { if (have[id]) return; have[id] = true; sfx('sparkle', 0.45); side(); fx.push({ k: 'eq', t: 0 });
  setTimeout(function () { say('You earned the <b>' + EQ[id].name + '</b>! ' + EQ[id].how, 'good', 3600, 'clap'); }, 900); }

/* ---------------- the map ---------------- */
/* tiles: 0 floor, 1 wall, 2 chasm, 3 water, 4 door, 5 plate, 7 drawbridge, 8 arch, 9 way back, 10 Great Hall door, 11 fountain */
var map = null, hero = { x: 7.5, y: 6.5, dir: 1, bag: [], step: 0 }, npc = { show: false, x: 0, y: 0, bag: [], step: 0 };
var scene = 'title', wing = null, camX = 0, paused = false, overlay = true, lastInput = 0, nudged = false, now = 0, streak = 0;
var stats = { keys: 0, crests: {}, done: {} }, fx = [];
function mkMap(nRooms) { var w = nRooms * RW, t = new Uint8Array(w * RH); for (var x = 0; x < w; x++) for (var y = 0; y < RH; y++) { var lx = x % RW; t[y * w + x] = (lx === 0 || lx === RW - 1 || y === 0 || y === RH - 1) ? 1 : 0; } return { w: w, h: RH, t: t, rooms: [] }; }
function tile(x, y) { if (!map || x < 0 || y < 0 || x >= map.w || y >= map.h) return 1; return map.t[y * map.w + x]; }
function setT(x, y, v) { map.t[y * map.w + x] = v; }
function roomAt(x) { return map.rooms[Math.floor(x / RW)] || null; }
function solid(x, y) {
  var k = tile(x, y), r = roomAt(x);
  if (scene === 'court') { if (k === 2) return !(stats.done.B && x === 7); if (k === 10) return !stats.done.A; if (k === 11) return true; }
  if (k === 2) return !(r && r.open && r.bridgeRow === y);
  if (k === 1 || k === 3 || k === 11) return true;
  if (k === 4 || k === 7) return !(r && r.open);
  if (r && r.objs) for (var i = 0; i < r.objs.length; i++) { var o = r.objs[i]; if (o.solid && o.x === x && o.y === y) return true; }
  if (r && r.block && r.block(x - r.x0, y)) return true;
  return false;
}
function hit(x, y, rad) { return solid(Math.floor(x - rad), Math.floor(y - rad)) || solid(Math.floor(x + rad), Math.floor(y - rad)) || solid(Math.floor(x - rad), Math.floor(y + rad)) || solid(Math.floor(x + rad), Math.floor(y + rad)); }
function bfs(sx, sy, goals) {
  var w = map.w, prev = new Int32Array(w * RH).fill(-2), q = [sy * w + sx]; prev[q[0]] = -1;
  var G = {}; goals.forEach(function (g) { G[g[1] * w + g[0]] = 1; });
  while (q.length) { var c = q.shift(); if (G[c]) { var p = []; while (c >= 0) { p.unshift([c % w, Math.floor(c / w)]); c = prev[c]; } return p; }
    var cx = c % w, cy = Math.floor(c / w); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var nx = cx + d[0], ny = cy + d[1], n = ny * w + nx; if (nx < 0 || ny < 0 || nx >= w || ny >= RH || prev[n] !== -2 || solid(nx, ny)) return; prev[n] = c; q.push(n); }); }
  return null;
}
function nextTo(x, y) { return [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].filter(function (g) { return !solid(g[0], g[1]); }); }
var path = null, onArrive = null;
function walkTo(goals, then, exact) { var p = bfs(Math.floor(hero.x), Math.floor(hero.y), goals); if (!p) { say('There is no way there yet.', 'miss', 1800); return; }
  path = p.slice(1).map(function (g) { return [g[0] + 0.5, g[1] + 0.5]; }); if (exact) path.push(exact); onArrive = then || null; if (!path.length) arrive(); }
function arrive() { path = null; var f = onArrive; onArrive = null; if (f) f(); }
function speed() { return have.boots ? 6.4 : 4.6; }

/* ---------------- the wings ---------------- */
var PLAN = ['demo', 'p', 'p', 'p', 'p', 'rapid', 'crest'];
var DEFS = {
  A: { id: 'A', name: 'The Gate Wing', grade: 'Grade 1', skill: 'Tens and ones', col: 3, color: '#d9a441', gift: 'gear', does: 'raises the Great Hall gate' },
  B: { id: 'B', name: 'The Rune Bridge', grade: 'Grade 2', skill: 'Spelling patterns', col: 7, color: '#7fb6d9', gift: 'satchel', does: 'builds the stone bridge in the courtyard' },
  C: { id: 'C', name: 'The Drawbridge Tower', grade: 'Grade 4', skill: 'Fractions on a line', col: 11, color: '#9bd36a', gift: 'sled', does: 'brings the water back' }
};
var P_ITEMS = ['m', 'r', 'm', 'm'], RAPID = ['r', 'm', 'r', 'm'];
var WINGS = {};

/* ===== Wing A: the gate lift (YARDBANK) ===== */
var GA = {
  hint: 'The 10 crank adds a beam. The 1 crank adds a stone. Then step on the gold plate.',
  pick: function (which) {
    if (/[?&]a1cross\b/.test(location.search)) { var c = pool('A1x', yardPool('A1', function (d) { return d[1] === 1 && d[0] % 10 === 9 && d[0] >= 12 && d[0] <= 99; })); return { lv: 'A1', i: c, d: YARDBANK.item('A1', c).d }; }   /* lab QA switch: only ten-crossing items (19+1 ... 99+1) */
    if (which === 'm') { var i = pool('A2', yardPool('A2', function (d) { return d.length === 1 && d[0] >= 21; })); return { lv: 'A2', i: i, d: YARDBANK.item('A2', i).d }; }
    if (rnd(2)) { var k = pool('K2', yardPool('K2', function (d) { return d.length === 1; })); return { lv: 'K2', i: k, d: YARDBANK.item('K2', k).d }; }
    var j = pool('A1', yardPool('A1', function (d) { return d[0] >= 12 && d[0] <= 99 && (d[1] === 1 || d[1] === 10); })); return { lv: 'A1', i: j, d: YARDBANK.item('A1', j).d };
  },
  jump: function (it) { return it.d.length > 1 && it.lv === 'A1'; },
  /* the last guided step still corrects a wrong turn (a 0 in the ones finishes the ones step at once) */
  fixUp: function (r, b, s) { return r.beams > b ? 'Too many beams. Take one back.' : r.beams < b ? 'You need ' + b + ' beams. Turn the 10 crank.' : r.stones > s ? 'Too many stones. Take one back.' : r.stones < s ? 'You need ' + s + ' stones. Turn the 1 crank.' : null; },
  cross: function (it) { return GA.jump(it) && it.d[1] === 1 && it.d[0] % 10 === 9; },   /* 39 + 1: 10 stones make a beam (the bank has 19+1 ... 99+1) */
  ask: function (it) { return GA.jump(it) ? 'The lift has ' + it.d[0] + '. Put ' + it.d[1] + ' more.' : 'Load the lift with ' + it.d[0] + '.'; },
  sub: function (it) { return GA.jump(it) ? 'Which crank adds ' + it.d[1] + '? Then step on the gold plate.' : GA.hint; },
  plaque: function (r) { return GA.jump(r.item) ? '+' + r.item.d[1] : String(r.item.d[0]); },
  layout: function (r) { var x0 = r.x0; setT(x0 + PLX, 4, 5);
    r.objs = [{ id: 'tens', x: x0 + 3, y: 2, solid: true, label: 'Turn the tens crank' }, { id: 'ones', x: x0 + 3, y: 6, solid: true, label: 'Turn the ones crank' }];
    r.block = function (lx, y) { return lx >= 8 && lx <= 10 && y >= 3 && y <= 5; }; },
  begin: function (r) { r.beams = 0; r.stones = 0; if (GA.jump(r.item)) { r.beams = Math.floor(r.item.d[0] / 10); r.stones = r.item.d[0] % 10; } },
  crank: function (r, id, alt) { if (r.busy) return;
    if (id === 'tens') { if (alt) { if (r.beams > 0) r.beams--; } else if (r.beams < 10) r.beams++; else return; }
    else { if (alt) { if (r.stones > 0) r.stones--; } else if (r.stones < 9) r.stones++; else { hold = null; if (now - (r.tenT || -9) > 2) say('10 stones make 1 beam. Turn the 10 crank.', 'miss', 2600, 'point'); r.tenT = now; return; } }   /* at most 9 ones: 10 of them is a ten (MUST A) */
    r.drop = { k: id, t: 0.3 }; sfx('click', 0.3); guideCheck(r); },
  onPlate: function (r) { return Math.floor(hero.x) === r.x0 + PLX && Math.floor(hero.y) === 4; },
  use: function (r, o, alt, rep) { if (!alt && !rep && GA.onPlate(r)) { GA.step(r, PLX, 4); return true; }
    if (o && (o.id === 'tens' || o.id === 'ones')) { if (rep && !have.gear) return false; GA.crank(r, o.id, alt); return true; } return false; },
  tap: function (r, tx, ty) { var lx = tx - r.x0, o = r.objs.filter(function (b) { return b.x === tx && b.y === ty; })[0];
    if (o) { if (near(o)) GA.crank(r, o.id, false); else walkTo(nextTo(o.x, o.y), function () { GA.crank(r, o.id, false); }); return true; }
    if (lx === PLX && ty === 4) { if (GA.onPlate(r)) GA.step(r, PLX, 4); else walkTo([[tx, ty]]); return true; }
    return false; },
  holdable: function (r, tx, ty) { return r.objs.some(function (b) { return b.x === tx && b.y === ty && near(b); }) ? r.objs.filter(function (b) { return b.x === tx && b.y === ty; })[0] : null; },
  step: function (r, lx, y) { if (lx === PLX && y === 4 && !r.open && !r.busy && !demo) { if (!r.beams && !r.stones) say('Turn a crank first.', 'miss', 2200); else submit(r, String(r.beams * 10 + r.stones)); } },
  judge: function (it, s) { return YARDBANK.judge(it.lv, it.i, s); },
  good: function (r) { r.anim = { k: 'rise', t: 0 }; sfx('gate', 0.4); },
  miss: function (r, j) { r.anim = { k: 'jam', t: 0 }; busyFor(r, 900); var t = r.beams * 10 + r.stones, it = r.item;
    var s = 'You made <b>' + t + '</b>. ';
    if (GA.cross(it)) s += '9 stones and 1 more make 10. <b>10 stones make 1 beam.</b>';
    else if (GA.jump(it)) s += it.d[1] === 10 ? '10 more is 1 more <b>beam</b>. The stones stay.' : '1 more is 1 more <b>stone</b>. The beams stay.';
    else s += 'The front digit tells the beams. The end digit tells the stones.';
    return s; },
  /* the guided steps for a helped item: the target comes from the bank's own answer */
  guide: function (r) { var g = +YARDBANK.judge(r.item.lv, r.item.i, '').right, b = Math.floor(g / 10), s = g % 10, it = r.item;
    if (GA.cross(it)) { var c0 = Math.floor(it.d[0] / 10);
      return [{ t: 'The lift has ' + it.d[0] + '. Count: ' + c0 + ' beam' + (c0 === 1 ? '' : 's') + ', 9 stones.', auto: 2.2 },
        { t: '1 more makes 10 stones. <b>10 stones make 1 beam.</b> Turn the 10 crank once.', ok: function () { return r.beams === b; },
          warn: function () { return r.beams > b ? 'Just 1 more beam. Take one back.' : null; } },
        { t: 'Now take the 9 stones off. Use Take back at the 1 crank.', ok: function () { return r.beams === b && r.stones === s; },
          warn: function () { return r.beams !== b ? 'Keep ' + b + ' beams.' : null; } },
        { t: b + ' beams, 0 stones: ' + g + '. Step on the gold plate.', ok: function () { return false; }, warn: function () { return GA.fixUp(r, b, s); } }]; }
    if (GA.jump(it)) { var tens = it.d[1] === 10, b0 = Math.floor(it.d[0] / 10), s0 = it.d[0] % 10;
      return [{ t: 'The lift has ' + it.d[0] + '. Count: ' + b0 + ' beam' + (b0 === 1 ? '' : 's') + ', ' + s0 + ' stone' + (s0 === 1 ? '' : 's') + '.', auto: 2.2 },
        { t: it.d[1] + ' more is <b>1 more ' + (tens ? 'beam' : 'stone') + '</b>. Turn the ' + it.d[1] + ' crank once.', ok: function () { return r.beams === b && r.stones === s; },
          warn: function () { return tens ? (r.stones !== s0 ? 'Keep ' + s0 + ' stones. 10 more is a beam.' : r.beams > b ? 'Just 1 more beam. Take one back.' : null) : (r.beams !== b0 ? 'Keep ' + b0 + ' beams. 1 more is a stone.' : r.stones > s ? 'Just 1 more stone. Take one back.' : null); } },
        { t: 'Step on the gold plate.', ok: function () { return false; }, warn: function () { return GA.fixUp(r, b, s); } }]; }
    return [{ t: '<b>' + g + '</b>. The front ' + b + ' is ' + b + ' beam' + (b === 1 ? '' : 's') + '. Turn the 10 crank ' + b + ' time' + (b === 1 ? '' : 's') + '.', ok: function () { return r.beams === b; },
        warn: function () { return r.beams > b ? 'Too many beams. Take one back.' : null; } },
      { t: 'The end ' + s + ' is ' + s + ' stone' + (s === 1 ? '' : 's') + '. ' + (s ? 'Turn the 1 crank ' + s + ' time' + (s === 1 ? '' : 's') + '.' : 'The 0 means no stones.'), ok: function () { return r.beams === b && r.stones === s; },
        warn: function () { return r.beams > b ? 'Too many beams. Take one back.' : r.beams < b ? 'You need ' + b + ' beams. Turn the 10 crank.' : r.stones > s ? 'Too many stones. Take one back.' : null; } },
      { t: b + ' beam' + (b === 1 ? '' : 's') + ', ' + s + ' stone' + (s === 1 ? '' : 's') + ': ' + g + '. Step on the gold plate.', ok: function () { return false; }, warn: function () { return GA.fixUp(r, b, s); } }];
  },
  demo: function (r, it) { var g = +YARDBANK.judge(it.lv, it.i, '').right, b = Math.floor(g / 10), s = g % 10, x0 = r.x0, st = [], jump = GA.jump(it);
    st.push({ act: function () { GA.begin(r); } });
    if (GA.cross(it)) { st.push({ say: '<b>Watch me.</b> The lift has ' + it.d[0] + '. 1 more makes 10 stones. 10 stones make 1 beam.' });
      st.push({ walk: [x0 + 4.5, 4.5] }, { walk: [x0 + 4.5, 2.5] }, { wait: 0.3 }, { act: function () { GA.crank(r, 'tens', false); say('1 more beam.', 'demo', 0, 'point'); } }, { wait: 0.8 }, { walk: [x0 + 4.5, 6.5] });
      for (var q = 9; q >= 1; q--) (function (q) { st.push({ act: function () { GA.crank(r, 'ones', true); if (q === 1) say('The 9 stones come off.', 'demo', 0, 'point'); } }, { wait: 0.15 }); })(q);
      st.push({ wait: 0.4 }); }
    else if (jump) { var tens = it.d[1] === 10; st.push({ say: '<b>Watch me.</b> The lift has ' + it.d[0] + '. ' + (tens ? '10 more is 1 more beam.' : '1 more is 1 more stone.') });
      st.push({ walk: [x0 + 4.5, 4.5] }, { walk: [x0 + 4.5, tens ? 2.5 : 6.5] }, { wait: 0.3 }, { act: function () { GA.crank(r, tens ? 'tens' : 'ones', false); } }, { wait: 0.5 }, { say: (tens ? 'One more beam: ' : 'One more stone: ') + '<b>' + g + '</b>.' }); }
    else { st.push({ say: '<b>Watch me.</b> ' + g + ' is <b>' + b + ' beam' + (b === 1 ? '' : 's') + '</b> and <b>' + s + ' stone' + (s === 1 ? '' : 's') + '</b>.' }, { walk: [x0 + 4.5, 4.5] }, { walk: [x0 + 4.5, 2.5] });
      for (var i = 1; i <= b; i++) (function (i) { st.push({ act: function () { GA.crank(r, 'tens', false); say('<b>' + i + '0</b>', 'demo', 0, 'point'); } }, { wait: 0.3 }); })(i);
      st.push({ walk: [x0 + 4.5, 6.5] });
      for (var k = 1; k <= s; k++) (function (k) { st.push({ act: function () { GA.crank(r, 'ones', false); say('<b>' + (b * 10 + k) + '</b>', 'demo', 0, 'point'); } }, { wait: 0.3 }); })(k); }
    st.push({ walk: [x0 + 6.5, 6.5] }, { walk: [x0 + PLX + 0.5, 6.5] }, { walk: [x0 + PLX + 0.5, 4.5] }, { act: function () { r.anim = { k: 'show', t: 0 }; say('The lift has <b>' + g + '</b>. The gate goes up!', 'good'); } }, { wait: 1.4 });
    return st; },
  draw: function (r, P, Q, S) {
    var x0 = r.x0, lx = P(x0 + 8), ly = Q(3), lw = 3 * S, lh = 3 * S, sink = 0;
    if (r.anim && (r.anim.k === 'rise' || r.anim.k === 'show')) sink = Math.min(1, r.anim.t / 0.8) * 0.12 * S;
    if (r.open && (!r.anim || r.anim.k !== 'show')) sink = 0.12 * S;
    ctx.fillStyle = '#1b1512'; ctx.fillRect(lx, ly, lw, lh);
    ctx.fillStyle = '#6b5a4b'; ctx.fillRect(lx + 0.1 * S, ly + 0.1 * S + sink, lw - 0.2 * S, lh - 0.2 * S);
    ctx.strokeStyle = '#a58c6f'; ctx.lineWidth = Math.max(1, S * 0.04); ctx.strokeRect(lx + 0.1 * S, ly + 0.1 * S + sink, lw - 0.2 * S, lh - 0.2 * S);
    ctx.strokeStyle = '#8f8a84'; ctx.setLineDash([S * 0.08, S * 0.06]); [[0.15, 0.15], [2.85, 0.15]].forEach(function (c) { ctx.beginPath(); ctx.moveTo(lx + c[0] * S, ly); ctx.lineTo(lx + c[0] * S, ly - 0.6 * S); ctx.stroke(); }); ctx.setLineDash([]);
    var bw = Math.min(0.17 * S, (lw - 0.4 * S) / Math.max(10, r.beams || 1)), bx = lx + 0.25 * S, by = ly + 0.25 * S + sink, cell = 1.3 * S / 10;
    for (var i = 0; i < (r.beams || 0); i++) { var fresh = r.drop && r.drop.k === 'tens' && i === r.beams - 1 ? (r.drop.t / 0.3) * 0.5 * S : 0;
      for (var c = 0; c < 10; c++) { ctx.fillStyle = c % 2 ? '#d9a441' : '#e8b955'; ctx.fillRect(bx + i * (bw + 0.03 * S), by + c * cell - fresh, bw, cell - 1); }
      ctx.strokeStyle = '#7a5a1d'; ctx.lineWidth = 1; ctx.strokeRect(bx + i * (bw + 0.03 * S), by - fresh, bw, cell * 10 - 1); }
    var ss = Math.min(0.2 * S, (lw - 0.6 * S) / 11), sy0 = ly + 1.85 * S + sink;
    for (var k = 0; k < (r.stones || 0); k++) { var row = Math.floor(k / 10), col = k % 10, fr = r.drop && r.drop.k === 'ones' && k === r.stones - 1 ? (r.drop.t / 0.3) * 0.5 * S : 0;
      var sx = lx + 0.25 * S + col * (ss + 0.04 * S) + (col >= 5 ? 0.12 * S : 0), sy = sy0 + row * (ss + 0.06 * S) - fr;
      ctx.fillStyle = '#b9c3cc'; ctx.fillRect(sx, sy, ss, ss); ctx.strokeStyle = '#59636c'; ctx.strokeRect(sx, sy, ss, ss); }
    r.objs.forEach(function (o) { var cx = P(o.x + 0.5), cy = Q(o.y + 0.5), sp = (o.id === 'tens' ? 1 : -1) * (r.drop && r.drop.k === o.id ? r.drop.t * 9 : 0);
      ctx.fillStyle = '#3c312a'; ctx.beginPath(); ctx.arc(cx, cy, 0.42 * S, 0, 7); ctx.fill(); ctx.strokeStyle = have.gear ? '#f3c95a' : '#a58c6f'; ctx.lineWidth = Math.max(2, S * 0.07); ctx.stroke();
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(sp); ctx.beginPath(); for (var a = 0; a < 4; a++) { ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a * Math.PI / 2) * 0.36 * S, Math.sin(a * Math.PI / 2) * 0.36 * S); } ctx.stroke(); ctx.restore();
      if (o.id === 'tens') { for (var c2 = 0; c2 < 5; c2++) { ctx.fillStyle = c2 % 2 ? '#d9a441' : '#e8b955'; ctx.fillRect(P(o.x + 1.05), Q(o.y + 0.1) + c2 * 0.16 * S, 0.14 * S, 0.15 * S); } label('10', P(o.x + 0.5), Q(o.y - 0.14), S * 0.3, '#f3c95a'); }
      else { ctx.fillStyle = '#b9c3cc'; ctx.fillRect(P(o.x + 1.05), Q(o.y + 0.38), 0.22 * S, 0.22 * S); label('1', P(o.x + 0.5), Q(o.y - 0.14), S * 0.3, '#dfe6ec'); } });
    ctx.fillStyle = r.open ? '#6f7d4a' : '#b8902f'; ctx.fillRect(P(x0 + PLX) + 0.12 * S, Q(4) + 0.12 * S, 0.76 * S, 0.76 * S);
    drawGate(r, P(x0 + RW - 1), Q(4), S);
    if (r.open) banner(P(x0 + 4), Q(0.05), S, DEFS.A.color);
  },
  plaqueX: 12.2, plaqueW: 2.6
};

/* ===== Wing B: the rune bridge (SNOWBANK, Word Study Level 2) ===== */
var GR = ['tch', 'igh', 'eer', 'ear', 'ere', 'sh', 'ch', 'th', 'wh', 'ph', 'ck', 'ng', 'nk', 'ou', 'ow', 'aw', 'oi', 'oy', 'oe', 'oa', 'ai', 'ay', 'ae', 'ey', 'ee', 'ea', 'ew', 'ue', 'tt', 'pp', 'dd', 'bb', 'll', 'ss', 'ff', 'zz'];
function toks(w) { var o = [], i = 0; while (i < w.length) { var g = null;
    if (i + 2 === w.length && /^(le|el)$/.test(w.substr(i))) g = w.substr(i);   /* -le / -el only at the end (clear is c-l-ear) */
    else for (var k = 0; k < GR.length; k++) if (w.substr(i, GR[k].length) === GR[k] && !(GR[k] === 'aw' && w[i + 2] === 'a')) { g = GR[k]; break; }   /* away is a-w-ay */
    if (!g) g = w[i]; o.push(g); i += g.length; } return o; }
var SPOTS = [[3, 1], [5, 1], [2, 3], [4, 3], [6, 3], [1, 5], [3, 5], [5, 5], [2, 7], [4, 7], [6, 7]];   /* 2+ tiles apart: each block is its own big target on a phone */
var B_UNITS = ['WS19', 'WS21', 'WS22', 'WS28', 'WS29'];   /* one unit per chamber, in unit order; the Chazara Hall mixes them */
var GB = {
  hint: 'One block for each sound. Put them in order.',
  pick: function (which, r) { var lv = r && r.kind === 'rapid' ? B_UNITS[rnd(B_UNITS.length)] : B_UNITS[Math.min(r ? r.i : 0, 4)], i = pool(lv, snowPool(lv)); return { lv: lv, i: i, it: SNOWBANK.item(lv, i) }; },
  ask: function (it) { return voiceOK ? 'Build the word you hear.' : 'Build the word on the stone.'; },
  sub: function (it) { return (voiceOK ? 'Ring the bell to hear it again. ' : 'Look at it. It hides when you pick up a block. ') + GB.hint + (have.satchel ? ' You can carry 2.' : ''); },
  plaque: function (r) { return r.showWord || r.guide ? r.item.it.word : (voiceOK ? '♪  listen' : '…'); },
  layout: function (r) { var x0 = r.x0; for (var x = 8; x <= 12; x++) for (var y = 1; y < RH - 1; y++) setT(x0 + x, y, 2);
    r.objs = [{ id: 'bell', x: x0 + 1, y: 1, solid: true, label: 'Ring the bell to hear the word' }]; r.bridgeRow = 4; },
  begin: function (r) { var it = r.item.it, right = toks(it.word), set = {}; r.k = right.length; r.planks = []; for (var p = 0; p < r.k; p++) r.planks.push(null);
    var all = right.slice(); it.gates.forEach(function (gw) { toks(gw).forEach(function (g) { if (right.indexOf(g) < 0 && !set[g]) { set[g] = 1; all.push(g); } }); });
    var spots = shuffle(SPOTS.slice()); r.tiles = all.map(function (g, i) { return { tok: g, x: r.x0 + spots[i][0], y: spots[i][1], home: [r.x0 + spots[i][0], spots[i][1]], state: 'floor' }; });
    r.showWord = !voiceOK; hero.bag = []; if (voiceOK) setTimeout(function () { if (r.item && r.item.it === it) speak(it.word, true); }, 450); },
  edge: function (who) { var lx = who.x - roomAt(who.x).x0; return lx > 6.6 && lx < 8.05 && Math.abs(who.y - 4.5) < 1.3; },
  place: function (r, who) { var t = who.bag[0], n = r.planks.indexOf(null); if (!t || n < 0) return false;
    if (who === hero && r.guide && r.gb) { var R = r.gb.right; if (t.tok !== R[n]) { who.bag.shift(); home(t); say(r.gb.why(n, t.tok), 'miss', 4200, 'point'); r.anim = { k: 'bounce', t: 0 }; return true; } }
    who.bag.shift(); r.planks[n] = t; t.state = 'plank'; r.drop = { n: n, t: 0.3 }; sfx('stone-1', 0.4); guideCheck(r);
    if (r.planks.indexOf(null) < 0 && who === hero) { r.busy = true; setTimeout(function () { r.busy = false; if (!r.open && r.planks.indexOf(null) < 0) submit(r, r.planks.map(function (p) { return p.tok; }).join('')); }, 420); } return true; },
  take: function (r, who, t) { t.state = 'hand'; who.bag.push(t); if (who === hero) r.showWord = false; },
  cap: function () { return have.satchel ? 2 : 1; },
  use: function (r, o, alt) {
    if (o && o.id === 'bell') { if (!speak(r.item.it.word)) say('This computer has no voice. Look at the stone.', '', 2000); return true; }
    if (r.busy || r.open) return false;
    if (alt) { if (GB.edge(hero) && hero.bag.length < GB.cap()) { for (var n = r.k - 1; n >= 0; n--) if (r.planks[n]) { var t = r.planks[n]; r.planks[n] = null; GB.take(r, hero, t); return true; } } if (hero.bag.length) { GB.drop(r); return true; } return false; }
    if (hero.bag.length && GB.edge(hero)) return GB.place(r, hero);
    var best = null, bd = 1.05; r.tiles.forEach(function (t) { if (t.state !== 'floor') return; var d = Math.hypot(t.x + 0.5 - hero.x, t.y + 0.5 - hero.y); if (d < bd) { bd = d; best = t; } });
    if (best && hero.bag.length < GB.cap()) { GB.take(r, hero, best); return true; }
    if (hero.bag.length) { GB.drop(r); return true; } return false; },
  drop: function (r) { var t = hero.bag.pop(), tx = Math.floor(hero.x), ty = Math.floor(hero.y); if (!t) return;
    if (r.tiles.some(function (o) { return o.state === 'floor' && o.x === tx && o.y === ty; }) || tile(tx, ty) !== 0) { home(t); return; }
    t.x = tx; t.y = ty; t.state = 'floor'; },
  tap: function (r, tx, ty) { var lx = tx - r.x0;
    if (lx === 1 && ty === 1) { walkTo(nextTo(tx, ty), function () { GB.use(r, r.objs[0]); }); return true; }
    var t = r.tiles.filter(function (o) { return o.state === 'floor' && o.x === tx && o.y === ty; })[0];
    if (t && !r.busy && !r.open) { if (hero.bag.length >= GB.cap()) { say('Your hands are full. Go to the bridge.', '', 2000); return true; }
      walkTo([[tx, ty]], function () { if (t.state === 'floor' && hero.bag.length < GB.cap()) GB.take(r, hero, t); }); return true; }
    if (lx >= 8 && lx <= 12 && !r.open && hero.bag.length) { walkTo([[r.x0 + 7, 4]], function () { GB.place(r, hero); }); return true; }
    return false; },
  judge: function (it, s) { return SNOWBANK.judge(it.lv, it.i, s); },
  good: function (r) { r.anim = { k: 'glow', t: 0 }; },
  miss: function (r, j) { var right = toks(j.right), built = r.planks.map(function (p) { return p ? p.tok : '?'; }), L = SNOWBANK.level(r.item.lv);
    var bad = []; built.forEach(function (g, i) { if (g !== right[i]) bad.push(i); });
    r.anim = { k: 'crack', t: 0, bad: bad };
    r.busy = true; setTimeout(function () { r.busy = !!r.helpPending; bad.forEach(function (i) { var t = r.planks[i]; if (t) { home(t); r.planks[i] = null; } }); }, 700);
    return 'You built <b>' + built.join('‑') + '</b>. Look at the red block' + (bad.length > 1 ? 's' : '') + '. <b>' + esc(L.rule) + '</b>'; },
  /* the pattern block: where the bank's three spellings differ */
  patIdx: function (it) { var A = it.gates.map(toks), R = toks(it.word), o = []; R.forEach(function (g, i) { if (A.some(function (a) { return a[i] !== g; })) o.push(i); }); return o; },
  guide: function (r) { var it = r.item.it, R = toks(SNOWBANK.judge(r.item.lv, r.item.i, '').right), pat = GB.patIdx(it), L = SNOWBANK.level(r.item.lv), ord = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh'];
    r.showWord = true;
    var steps = [{ t: 'Say <b>' + esc(it.word) + '</b> slowly. It has <b>' + R.length + ' sounds</b>.', auto: 2.4 }];
    R.forEach(function (g, n) { steps.push({ t: 'Sound ' + (n + 1) + ': ' + (pat.indexOf(n) >= 0 ? 'the tricky one. <b>' + esc(L.rule) + '</b>' : 'find its block.'), ok: function () { return !!r.planks[n]; } }); });
    r.gb = { right: R, why: function (n, tok) { return pat.indexOf(n) >= 0 ? 'Not <b>' + esc(tok) + '</b> in <b>' + esc(it.word) + '</b>. ' + esc(L.rule) + ' Find the other block.' : 'Say it slowly. Sound ' + (n + 1) + ' is not <b>' + esc(tok) + '</b>.'; } };
    return steps; },
  demo: function (r, it) { var right = toks(SNOWBANK.judge(it.lv, it.i, '').right), st = [], x0 = r.x0, pat = GB.patIdx(it.it), L = SNOWBANK.level(it.lv);
    st.push({ act: function () { r.planks.forEach(function (t, i) { if (t) { home(t); r.planks[i] = null; } }); while (hero.bag.length) home(hero.bag.pop()); r.showWord = true; } });
    st.push({ say: '<b>Watch me.</b> <b>' + esc(it.it.word) + '</b>: ' + right.length + ' sounds, so ' + right.length + ' blocks.' });
    var used = [];
    right.forEach(function (g, n) { var t = null; r.tiles.forEach(function (o) { if (!t && o.tok === g && used.indexOf(o) < 0) t = o; }); used.push(t);
      st.push({ walk: [t.home[0] + 0.5, t.home[1] + 0.5] }, { act: function () { home(t); GB.take(r, npc, t); say('Sound ' + (n + 1) + ': <b>' + g + '</b>' + (pat.indexOf(n) >= 0 ? '. ' + esc(L.rule) : g.length > 1 ? '. 2 letters, 1 sound.' : ''), 'demo', 0, 'point'); } }, { walk: [x0 + 7.4, 4.5] }, { act: function () { GB.place(r, npc); } }, { wait: pat.indexOf(n) >= 0 ? 1.2 : 0.2 }); });
    st.push({ act: function () { r.anim = { k: 'glow', t: 0 }; say('<b>' + right.join('‑') + '</b> spells <b>' + esc(it.it.word) + '</b>.', 'good'); } }, { wait: 1.6 });
    return st; },
  draw: function (r, P, Q, S) { var x0 = r.x0, cx = P(x0 + 8), cw = 5 * S, py = Q(4) + 0.08 * S, ph = 0.84 * S;
    if (r.planks) { var pw = cw / r.k;
      r.planks.forEach(function (t, i) { var x = cx + i * pw;
        if (!t) { var next = r.planks.indexOf(null) === i; ctx.strokeStyle = next && r.guide ? '#f3c95a' : '#6d5d4c88'; ctx.lineWidth = next && r.guide ? 3 : 1; ctx.setLineDash([4, 4]); ctx.strokeRect(x + 3, py + 3, pw - 6, ph - 6); ctx.setLineDash([]); return; }
        var bad = r.anim && r.anim.k === 'crack' && r.anim.bad.indexOf(i) >= 0, fall = bad ? Math.max(0, r.anim.t - 0.35) * 2.2 * S : 0, lift = r.drop && r.drop.n === i ? r.drop.t * S : 0;
        var stone = r.open, glow = r.anim && r.anim.k === 'glow';
        ctx.globalAlpha = bad ? Math.max(0, 1 - Math.max(0, r.anim.t - 0.35) * 2.5) : 1;
        ctx.fillStyle = bad ? '#b5483a' : stone ? '#9a958c' : glow ? '#e6c56b' : '#8c6d4f'; ctx.fillRect(x + 2, py + fall - lift, pw - 4, ph);
        ctx.strokeStyle = stone ? '#d8d2c4' : glow ? '#fff1b8' : '#3b2a1c'; ctx.lineWidth = 2; ctx.strokeRect(x + 2, py + fall - lift, pw - 4, ph);
        label(t.tok, x + pw / 2, py + ph / 2 + fall - lift, Math.min(ph * 0.55, pw * 0.42), bad ? '#fff' : '#1f150c'); ctx.globalAlpha = 1; });
      if (r.open) { ctx.fillStyle = '#9a958c'; ctx.fillRect(cx, py - 0.08 * S, cw, 0.08 * S); ctx.fillRect(cx, py + ph, cw, 0.08 * S); } }
    (r.tiles || []).forEach(function (t) { if (t.state === 'floor') block(P(t.x + 0.5), Q(t.y + 0.5), S, t.tok); });
    var b = r.objs[0], bx = P(b.x + 0.5), by = Q(b.y + 0.5); ctx.fillStyle = '#c99a3c'; ctx.beginPath(); ctx.moveTo(bx - 0.3 * S, by + 0.25 * S); ctx.quadraticCurveTo(bx - 0.28 * S, by - 0.35 * S, bx, by - 0.35 * S); ctx.quadraticCurveTo(bx + 0.28 * S, by - 0.35 * S, bx + 0.3 * S, by + 0.25 * S); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7a5a1d'; ctx.beginPath(); ctx.arc(bx, by + 0.3 * S, 0.07 * S, 0, 7); ctx.fill();
    if (r.item) label(SNOWBANK.level(r.item.lv).name, P(x0 + 10.5), Q(8.5), S * 0.24, '#c9bfa8');
    if (r.open) banner(P(x0 + 4), Q(0.05), S, DEFS.B.color);
  },
  plaqueX: 8.4, plaqueW: 4.2
};
function home(t) { t.state = 'floor'; t.x = t.home[0]; t.y = t.home[1]; }
function block(x, y, S, tok) { var s = 0.7 * S; ctx.fillStyle = '#9a7a58'; ctx.fillRect(x - s / 2, y - s / 2, s, s); ctx.fillStyle = '#b48f68'; ctx.fillRect(x - s / 2, y - s / 2, s, s * 0.18); ctx.strokeStyle = '#3b2a1c'; ctx.lineWidth = 2; ctx.strokeRect(x - s / 2, y - s / 2, s, s); label(tok, x, y + s * 0.06, s * 0.5, '#1f150c'); }

/* ===== Wing C: the drawbridge (RIVERBANK) ===== */
var RX0 = 1.5, RX1 = 11.5, RY = 6.5;
function fracLabel(v) { if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v)); var q = Math.round(1 / v); return Math.abs(1 / q - v) < 1e-9 ? '1/' + q : String(+v.toFixed(3)); }
var GC = {
  hint: 'Walk the rail and drop the anchor. Then pull the lever.',
  pick: function (which) { var lv = which === 'm' ? 'W4' : 'W1', i = pool(lv, riverPool(lv)); return { lv: lv, i: i, it: RIVERBANK.item(lv, i) }; },
  ask: function (it) { return it.it.t.replace(/^Steer to /, 'Set the anchor at '); },
  sub: function (it) { return (it.it.from ? 'The lamp is at ' + it.it.from.label + '. ' : '') + GC.hint; },
  plaque: function (r) { return GC.ask(r.item).replace(/^Set the anchor at /, '').replace(/\.$/, ''); },
  n: function (it) { var L = it.it.line; return Math.round((L.hi - L.lo) / L.tick); },
  tx: function (r, k) { return r.x0 + RX0 + (RX1 - RX0) * k / GC.n(r.item); },
  snap: function (r, x) { var n = GC.n(r.item), k = Math.round((x - r.x0 - RX0) / (RX1 - RX0) * n); return Math.max(0, Math.min(n, k)); },
  val: function (r, k) { var L = r.item.it.line; return L.lo + k * L.tick; },
  kOf: function (r, v) { var L = r.item.it.line; return Math.round((v - L.lo) / L.tick); },
  key: function (r, k) { var v = GC.val(r, k), g = r.item.it.gates.filter(function (g) { return Math.abs(g.v - v) < 1e-7; })[0]; return g ? g.key : 'at ' + v.toFixed(5); },
  layout: function (r) { var x0 = r.x0; for (var y = 1; y < RH - 1; y++) { setT(x0 + 12, y, 3); setT(x0 + 13, y, 3); } setT(x0 + 12, 4, 7); setT(x0 + 13, 4, 7);
    r.objs = [{ id: 'lever', x: x0 + 11, y: 2, solid: true, label: 'Pull the lever' }]; },
  begin: function (r) { r.anchor = null; },
  onRail: function (who) { var r = roomAt(who.x), lx = who.x - r.x0; return Math.abs(who.y - RY) < 0.6 && lx > RX0 - 0.45 && lx < RX1 + 0.45; },
  heroK: function (r) { return GC.onRail(hero) ? GC.snap(r, hero.x) : null; },
  setAnchor: function (r, k) { r.anchor = k; r.drop = { t: 0.3 }; sfx('click', 0.3); guideCheck(r); railPad(); },
  pull: function (r) { if (r.open || r.busy) return; if (r.anchor == null) { say('Drop the anchor on the rail first.', 'miss', 2000); return; } r.anim = { k: 'pull', t: 0 }; sfx('lever', 0.5); r.busy = true; setTimeout(function () { r.busy = false; submit(r, GC.key(r, r.anchor)); }, 380); },
  use: function (r, o, alt) { if (r.open || r.busy) return false;
    if (alt) { if (r.anchor != null) { r.anchor = null; railPad(); return true; } return false; }
    if (o && o.id === 'lever') { GC.pull(r); return true; }
    if (GC.onRail(hero)) { GC.setAnchor(r, GC.snap(r, hero.x)); return true; }
    return false; },
  /* go to step k on the rail: ride it with the Rail Sled, else walk */
  goK: function (r, k, then) { var x = GC.tx(r, k);
    if (have.sled && GC.onRail(hero)) { hero.x = x; hero.y = RY; path = null; fx.push({ k: 'slide', t: 0, x: x }); guideCheck(r); railPad(); if (then) then(); return; }
    walkTo([[Math.floor(x), 6]], function () { guideCheck(r); railPad(); if (then) then(); }, [x, RY]); },
  tap: function (r, tx, ty, px) { var lx = tx - r.x0;
    if (lx === 11 && ty === 2) { walkTo(nextTo(tx, ty), function () { GC.pull(r); }); return true; }
    if (ty === 6 && lx >= 1 && lx <= 11 && !r.open) { var k = GC.snap(r, px); GC.goK(r, k, function () { if (!r.open && !r.guide) GC.setAnchor(r, k); }); return true; }
    return false; },
  judge: function (it, s) { return RIVERBANK.judge(it.lv, it.i, s); },
  good: function (r) { r.anim = { k: 'lower', t: 0 }; },
  miss: function (r, j) { var right = r.item.it.gates.filter(function (g) { return g.key === j.right; })[0], v = GC.val(r, r.anchor);
    r.anim = { k: 'short', t: 0, far: right && v > right.v }; busyFor(r, 1200);
    var dir = right ? (v > right.v ? 'The anchor is <b>too far</b> along.' : 'The anchor is <b>not far enough</b> along.') : '';
    return dir + ' Each step on the rail is <b>' + fracLabel(r.item.it.line.tick) + '</b>. ' + (j.slip ? esc(j.why || '') : 'Count the steps again.'); },
  guide: function (r) { var it = r.item.it, j = RIVERBANK.judge(r.item.lv, r.item.i, ''), g = it.gates.filter(function (x) { return x.key === j.right; })[0], L = it.line;
    var kR = GC.kOf(r, g.v), k0 = it.from ? GC.kOf(r, it.from.v) : GC.kOf(r, Math.max(L.lo, 0)), m = Math.abs(kR - k0), dir = kR >= k0 ? 'on' : 'back', step = fracLabel(L.tick);
    r.count = { k0: k0, kR: kR };
    return [{ t: 'Each step on the rail is <b>' + step + '</b>. Go to ' + (it.from ? 'the lamp, <b>' + esc(it.from.label) + '</b>' : '<b>' + fracLabel(Math.max(L.lo, 0)) + '</b>') + '.', ok: function () { var h = GC.heroK(r); return h === k0 || h === kR; } },
      { t: esc(j.rule || '') + ' Count <b>' + m + ' step' + (m === 1 ? '' : 's') + ' ' + dir + '</b>.', ok: function () { return GC.heroK(r) === kR || r.anchor === kR; },
        warn: function () { var h = GC.heroK(r); if (h == null) return null; return (kR >= k0 ? h > kR : h < kR) ? 'Past it: that is more than ' + m + (m === 1 ? ' step' : ' steps') + '. Go back one.' : null; } },
      { t: 'Drop the anchor here.', ok: function () { return r.anchor === kR; }, warn: function () { var h = GC.heroK(r); if (r.anchor != null && r.anchor !== kR) return 'The anchor is not on step ' + m + '. Pick it up (X) and drop it on step ' + m + '.';
          if (h != null && h !== kR) return (kR >= k0 ? h > kR : h < kR) ? 'Past it: that is more than ' + m + (m === 1 ? ' step' : ' steps') + '. Go back one.' : 'Not there yet: go on to step ' + m + '.'; return null; } },
      { t: 'Pull the lever.', ok: function () { return false; } }]; },
  demo: function (r, it) { var j = RIVERBANK.judge(it.lv, it.i, ''), g = it.it.gates.filter(function (x) { return x.key === j.right; })[0], L = it.it.line, x0 = r.x0, st = [];
    var kR = Math.round((g.v - L.lo) / L.tick), k0 = it.it.from ? Math.round((it.it.from.v - L.lo) / L.tick) : Math.round((Math.max(L.lo, 0) - L.lo) / L.tick), dir = kR >= k0 ? 1 : -1;
    st.push({ act: function () { r.anchor = null; } }, { say: '<b>Watch me.</b> Each step on the rail is <b>' + fracLabel(L.tick) + '</b>. I start at ' + (it.it.from ? 'the lamp, ' + it.it.from.label : fracLabel(Math.max(L.lo, 0))) + '.' }, { walk: [GC.tx(r, k0), RY] }, { wait: 0.5 });
    for (var k = k0 + dir, c = 1; dir > 0 ? k <= kR : k >= kR; k += dir, c++) (function (k, c) { st.push({ walk: [GC.tx(r, k), RY] }, { act: function () { say('Step ' + c + (it.it.from ? (dir > 0 ? ' on' : ' back') : '') + '.', 'demo', 0, 'point'); } }, { wait: 0.16 }); })(k, c);
    st.push({ act: function () { GC.setAnchor(r, kR); say('Here: <b>' + esc(g.label) + '</b>. ' + esc(String(j.rule || '').replace(/^(.+?) = (.+) = ([^=]+?)\.?$/, '$1 = $2. That is $3.')), 'good');   /* REV-G-CASTLE-PUZZLE-4 nit: a two-step rule is said as two short sentences */ } }, { wait: 1.0 }, { walk: [x0 + 10.5, RY] }, { walk: [x0 + 10.5, 2.5] }, { act: function () { r.anim = { k: 'show', t: 0 }; } }, { wait: 1.6 }, { act: function () { r.anim = null; } });
    return st; },
  draw: function (r, P, Q, S) { var x0 = r.x0, it = r.item && r.item.it;
    ctx.fillStyle = '#3a312b'; ctx.fillRect(P(x0 + RX0 - 0.35), Q(RY - 0.22), (RX1 - RX0 + 0.7) * S, 0.44 * S);
    ctx.strokeStyle = '#c9b48f'; ctx.lineWidth = Math.max(2, S * 0.05); ctx.beginPath(); ctx.moveTo(P(x0 + RX0), Q(RY)); ctx.lineTo(P(x0 + RX1), Q(RY)); ctx.stroke();
    if (it) { var n = GC.n(r.item);
      for (var k = 0; k <= n; k++) { var x = P(GC.tx(r, k)); ctx.beginPath(); ctx.moveTo(x, Q(RY - 0.2)); ctx.lineTo(x, Q(RY + 0.2)); ctx.stroke(); }
      it.line.marks.forEach(function (m) { label(m.label, P(GC.tx(r, GC.kOf(r, m.v))), Q(RY + 0.55), S * 0.34, '#f4efe3'); });
      if (it.from) { var fx2 = P(GC.tx(r, GC.kOf(r, it.from.v))); ctx.fillStyle = '#ffd36b'; ctx.beginPath(); ctx.arc(fx2, Q(RY - 0.45), 0.13 * S, 0, 7); ctx.fill(); ctx.fillStyle = '#ffd36b33'; ctx.beginPath(); ctx.arc(fx2, Q(RY - 0.45), 0.3 * S, 0, 7); ctx.fill(); label(it.from.label, fx2, Q(RY - 0.85), S * 0.3, '#ffd36b'); }
      if (r.guide && r.count) { var c0 = r.count.k0, cR = r.count.kR, d = cR >= c0 ? 1 : -1, h = GC.heroK(r);   /* guided: the steps count with him, up to where he is */
        for (var kk = c0 + d, c = 1; d > 0 ? kk <= cR : kk >= cR; kk += d, c++) if (h != null && (d > 0 ? h >= kk : h <= kk)) label(String(c), P(GC.tx(r, kk)), Q(RY - 0.42), S * 0.28, '#9bd36a'); }
      if (r.anchor == null && GC.onRail(hero) && roomAt(hero.x) === r && !r.open) { ctx.strokeStyle = '#f3c95a88'; ctx.beginPath(); ctx.arc(P(GC.tx(r, GC.snap(r, hero.x))), Q(RY), 0.2 * S, 0, 7); ctx.stroke(); }
      if (r.anchor != null) { var ax = P(GC.tx(r, r.anchor)), ay = Q(RY) - (r.drop ? r.drop.t * S : 0); ctx.fillStyle = '#9aa4ad'; ctx.beginPath(); ctx.moveTo(ax, ay - 0.28 * S); ctx.lineTo(ax + 0.2 * S, ay + 0.12 * S); ctx.lineTo(ax - 0.2 * S, ay + 0.12 * S); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#2b2f33'; ctx.lineWidth = 2; ctx.stroke();
        ctx.strokeStyle = '#8f8a84'; ctx.setLineDash([S * 0.08, S * 0.06]); ctx.beginPath(); ctx.moveTo(ax, ay - 0.28 * S); ctx.quadraticCurveTo(P(x0 + 11.5), Q(1.2), P(x0 + 12), Q(3.9)); ctx.stroke(); ctx.setLineDash([]); } }
    var o = r.objs[0], lx = P(o.x + 0.5), ly = Q(o.y + 0.75), ang = r.anim && (r.anim.k === 'pull' || r.anim.k === 'show') ? 0.9 : r.open ? 0.9 : -0.6;
    ctx.fillStyle = '#3c312a'; ctx.fillRect(lx - 0.3 * S, ly - 0.1 * S, 0.6 * S, 0.25 * S); ctx.strokeStyle = '#a58c6f'; ctx.lineWidth = Math.max(3, S * 0.09); ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + Math.sin(ang) * 0.6 * S, ly - Math.cos(ang) * 0.6 * S); ctx.stroke();
    ctx.fillStyle = '#d9a441'; ctx.beginPath(); ctx.arc(lx + Math.sin(ang) * 0.6 * S, ly - Math.cos(ang) * 0.6 * S, 0.12 * S, 0, 7); ctx.fill();
    var b = r.open ? 1 : 0; if (r.anim) { var t = r.anim.t; if (r.anim.k === 'lower') b = Math.min(1, t / 0.9); else if (r.anim.k === 'show') b = t < 0.8 ? t / 0.8 : t < 1.2 ? 1 : Math.max(0, 1 - (t - 1.2) / 0.4); else if (r.anim.k === 'short') b = t < 0.6 ? (t / 0.6) * (r.anim.far ? 1.15 : 0.62) : Math.max(0, (r.anim.far ? 1.15 : 0.62) * (1 - (t - 0.6) / 0.6)); }
    var hx = P(x0 + 14), len = 2 * S * Math.min(1, b), y = Q(4) + 0.1 * S;
    ctx.fillStyle = b >= 1 ? '#8c6d4f' : '#7a5f45'; ctx.fillRect(hx - len, y, len, 0.8 * S); ctx.strokeStyle = '#3b2a1c'; ctx.lineWidth = 2; ctx.strokeRect(hx - len, y, len, 0.8 * S);
    for (var p = 1; p < 4; p++) { ctx.beginPath(); ctx.moveTo(hx - len * p / 4, y); ctx.lineTo(hx - len * p / 4, y + 0.8 * S); ctx.stroke(); }
    if (b < 1) { ctx.fillStyle = '#5b4a3c'; ctx.fillRect(hx - 0.15 * S, Q(3.2), 0.3 * S, 2.6 * S * (1 - Math.min(1, b)) + 0.2 * S); }
    if (r.open) banner(P(x0 + 4), Q(0.05), S, DEFS.C.color);
  },
  plaqueX: 3, plaqueW: 7
};
var G = { A: GA, B: GB, C: GC };

/* ===== proof 5, Wing B new rooms: the Sorting Library (SNOWBANK sort items, WS17/WS18/WS20/WS24) =====
   He hears the word; the scroll shows it with a gap where the sound is spelled. He carries the scroll to the shelf with the letters
   that fill the gap. The bank judges the shelf he chose. 3 right fill the wall and the bookcase door slides open. */
var S_SETS = [['WS17', 'WS18'], ['WS20', 'WS24']];
function sortPool(lv) { return function () { var L = SNOWBANK.level(lv); return range(L.items.length).filter(function (i) { return L.items[i][0] === 'sort'; }); }; }
var GS = {
  pick: function (which, r) { var lv = r.slv, i = pool('S' + lv, sortPool(lv)); return { lv: lv, i: i, it: SNOWBANK.item(lv, i) }; },
  right: function (it) { return SNOWBANK.judge(it.lv, it.i, '').right; },
  gap: function (it, R) { var w = it.word, ps = String(R).split('/'); for (var k = 0; k < ps.length; k++) { var at = w.indexOf(ps[k]); if (at >= 0) return { a: w.slice(0, at), p: ps[k], b: w.slice(at + ps[k].length) }; } return null; },
  face: function (r) { var it = r.item.it, g = GS.gap(it, r.gs); return r.showWord || r.guide || !g ? it.word : (g.a + ' _ ' + g.b).trim(); },
  refresh: function (r) { (r.tiles || []).forEach(function (t) { t.tok = GS.face(r); }); },
  ask: function () { return 'Put the scroll on its shelf.'; },
  sub: function () { return voiceOK ? 'Hear the word. Which letters fill the gap? Take it to that shelf.' : 'Read the word. Take it to the shelf with its letters.'; },
  plaque: function (r) { return GS.face(r); },
  layout: function (r) { var x0 = r.x0;
    if (!r.shelves) { var sp = {}, L = SNOWBANK.level(r.slv); L.items.forEach(function (x, i) { if (x[0] === 'sort') SNOWBANK.item(r.slv, i).gates.forEach(function (g) { sp[g] = 1; }); }); r.shelves = shuffle(Object.keys(sp)); r.placed = []; }
    var n = r.shelves.length; r.objs = [{ id: 'bell', x: x0 + 1, y: 1, solid: true, label: 'Ring the bell to hear the word' }].concat(r.shelves.map(function (s, k) { return { id: 'shelf', sp: s, x: x0 + 7 - (n - 1) + 2 * k, y: 6, solid: true, label: 'Put it on the ' + s + ' shelf' }; })); },
  begin: function (r) { var it = r.item.it; hero.bag = []; r.gs = GS.right(r.item); r.showWord = !voiceOK;
    r.tiles = [{ tok: '', x: r.x0 + 2, y: 3, home: [r.x0 + 2, 3], state: 'floor', scroll: true }]; GS.refresh(r);
    if (voiceOK) setTimeout(function () { if (r.item && r.item.it === it && !demo) speak(it.word, true); }, 450); },
  take: function (r, who) { var t = r.tiles[0]; if (t.state !== 'floor') return; t.state = 'hand'; who.bag = [t]; sfx('page', 0.45); if (who === hero && voiceOK) speak(r.item.it.word); },
  place: function (r, who, o) { var t = who.bag[0]; if (!t) return;
    if (who === hero && r.guide && o.sp !== r.gs) { r.anim = { k: 'shake', sp: o.sp, t: 0 }; say('Not the <b>' + esc(o.sp) + '</b> shelf. ' + GS.made(r, o.sp) + ' Find <b>' + esc(GS.gap(r.item.it, r.gs).p) + '</b>.', 'miss', 4200, 'point'); return; }
    who.bag = []; t.state = 'shelf'; t.sp = o.sp; t.x = o.x; t.y = o.y; sfx('page', 0.5); r.drop = { t: 0.3 }; guideCheck(r);
    if (who === hero) { r.busy = true; setTimeout(function () { r.busy = false; if (!r.open && t.state === 'shelf' && r.tiles[0] === t) submit(r, o.sp); }, 380); } },
  /* what his shelf would spell: "hurd" for herd on the ur shelf */
  made: function (r, sp) { var g = GS.gap(r.item.it, r.gs); return g ? '<b>' + esc(g.a + sp.split('/')[0] + g.b) + '</b> is not how <b>' + esc(r.item.it.word) + '</b> is spelled.' : ''; },
  use: function (r, o, alt) {
    if (o && o.id === 'bell') { if (!speak(r.item.it.word)) say('This computer has no voice. Read the scroll.', '', 2000); return true; }
    if (r.busy || r.open) return false; var t = r.tiles[0];
    if (alt) { if (hero.bag.length) { hero.bag = []; home(t); return true; } return false; }
    if (hero.bag.length) { if (o && o.id === 'shelf') GS.place(r, hero, o); else say('Take it to a shelf.', '', 1800); return true; }
    if (t.state === 'floor' && Math.hypot(t.x + 0.5 - hero.x, t.y + 0.5 - hero.y) < 1.3) { GS.take(r, hero); return true; }
    return false; },
  tap: function (r, tx, ty) { var lx = tx - r.x0, t = r.tiles[0];
    if (lx === 1 && ty === 1) { walkTo(nextTo(tx, ty), function () { GS.use(r, r.objs[0]); }); return true; }
    if (r.busy || r.open) return false;
    if (t.state === 'floor' && t.x === tx && t.y === ty) { walkTo([[tx, ty]], function () { if (t.state === 'floor' && !r.busy) GS.take(r, hero); }); return true; }
    var o = r.objs.filter(function (b) { return b.id === 'shelf' && b.x === tx && b.y === ty; })[0];
    if (o) { if (!hero.bag.length) { say('Pick up the scroll first.', '', 1800); return true; } walkTo([[tx, ty - 1]], function () { if (hero.bag.length && !r.busy && !r.open) GS.place(r, hero, o); }); return true; }
    return false; },
  judge: function (it, s) { return SNOWBANK.judge(it.lv, it.i, s); },
  good: function (r) { var t = r.tiles[0]; r.placed.push({ sp: t.sp, word: r.item.it.word }); t.state = 'gone'; r.anim = { k: 'glow', sp: t.sp, t: 0 }; },
  miss: function (r, j) { var t = r.tiles[0], sp = t.sp, L = SNOWBANK.level(r.item.lv); r.anim = { k: 'shake', sp: sp, t: 0 };
    r.busy = true; setTimeout(function () { r.busy = !!r.helpPending; if (t.state === 'shelf' && r.tiles[0] === t) { t.state = 'hand'; hero.bag = [t]; } }, 700);
    return GS.made(r, sp) + ' <b>' + esc(L.rule) + '</b>'; },
  guide: function (r) { var it = r.item.it, g = GS.gap(it, r.gs); r.showWord = true; GS.refresh(r);
    return [{ t: 'Say <b>' + esc(it.word) + '</b> slowly.', auto: 2.2 },
      { t: 'The sound is spelled <b>' + esc(g.p) + '</b>: ' + esc([g.a, g.p, g.b].filter(Boolean).join('‑')) + '.', auto: 2.8 },
      { t: 'Pick up the scroll.', ok: function () { return hero.bag.length > 0 || r.tiles[0].state === 'shelf'; } },
      { t: 'Put it on the <b>' + esc(r.gs) + '</b> shelf.', ok: function () { return false; } }]; },
  demo: function (r, it) { var R = GS.right(it), g = GS.gap(it.it, R), sh = r.objs.filter(function (o) { return o.sp === R; })[0], t = r.tiles[0], st = [];
    st.push({ act: function () { hero.bag = []; r.showWord = true; GS.refresh(r); } });
    st.push({ say: '<b>Watch me.</b> The word is <b>' + esc(it.it.word) + '</b>.' }, { wait: 1.6 });
    st.push({ walk: [t.home[0] + 0.5, t.home[1] + 0.5] }, { act: function () { home(t); GS.take(r, npc); say('The sound is spelled <b>' + esc(g.p) + '</b>: ' + esc([g.a, g.p, g.b].filter(Boolean).join('‑')) + '.', 'demo', 0, 'point'); } }, { wait: 1.8 });
    st.push({ walk: [sh.x + 0.5, sh.y - 0.5] }, { act: function () { GS.place(r, npc, sh); r.anim = { k: 'glow', sp: R, t: 0 }; say('So <b>' + esc(it.it.word) + '</b> goes on the <b>' + esc(R) + '</b> shelf.', 'good'); } }, { wait: 2 });
    return st; },
  draw: function (r, P, Q, S) { var x0 = r.x0, sh = r.anim && r.anim.k === 'shake' ? r.anim : null, gl = r.anim && r.anim.k === 'glow' ? r.anim : null, last = r.guide && r.guide.i >= 3;
    r.objs.forEach(function (o) { if (o.id !== 'shelf') return; var dx = sh && sh.sp === o.sp && sh.t < 0.6 ? Math.sin(sh.t * 40) * 0.08 * S : 0, x = P(o.x) + dx, y = Q(o.y), on = r.placed.filter(function (p) { return p.sp === o.sp; }).length;
      ctx.fillStyle = '#5a3f28'; ctx.fillRect(x - 0.35 * S, y - 0.55 * S, 1.7 * S, 1.5 * S); ctx.fillStyle = '#3b2a1c'; ctx.fillRect(x - 0.25 * S, y - 0.45 * S, 1.5 * S, 0.62 * S);
      for (var k = 0; k < Math.min(on, 4); k++) { ctx.fillStyle = '#efe2c0'; ctx.fillRect(x - 0.18 * S + k * 0.36 * S, y - 0.4 * S, 0.28 * S, 0.52 * S); ctx.fillStyle = '#c9a45a'; ctx.fillRect(x - 0.18 * S + k * 0.36 * S, y - 0.4 * S, 0.28 * S, 0.07 * S); }
      ctx.strokeStyle = (gl && gl.sp === o.sp) ? '#fff1b8' : (last && o.sp === r.gs) ? '#f3c95a' : sh && sh.sp === o.sp && sh.t < 0.9 ? '#e7a35a' : '#c9a45a'; ctx.lineWidth = (last && o.sp === r.gs) || (gl && gl.sp === o.sp) ? 4 : 2; ctx.strokeRect(x - 0.35 * S, y - 0.55 * S, 1.7 * S, 1.5 * S);
      label(o.sp, x + 0.5 * S, y + 0.55 * S, S * 0.42, '#f4efe3', 'center', 1.6 * S); });
    (r.tiles || []).forEach(function (t) { if (t.state === 'floor') scrollIcon(P(t.x + 0.5), Q(t.y + 0.5), S, t.tok); });
    var b = r.objs[0], bx = P(b.x + 0.5), by = Q(b.y + 0.5); ctx.fillStyle = '#c99a3c'; ctx.beginPath(); ctx.moveTo(bx - 0.3 * S, by + 0.25 * S); ctx.quadraticCurveTo(bx - 0.28 * S, by - 0.35 * S, bx, by - 0.35 * S); ctx.quadraticCurveTo(bx + 0.28 * S, by - 0.35 * S, bx + 0.3 * S, by + 0.25 * S); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7a5a1d'; ctx.beginPath(); ctx.arc(bx, by + 0.3 * S, 0.07 * S, 0, 7); ctx.fill();
    /* the bookcase door: it slides up when the wall is full */
    var dy = r.open ? -Math.min(1, r.lightT == null ? 1 : r.lightT * 2) * 0.9 * S : 0, dxp = P(x0 + 14), dyp = Q(4) + dy;
    ctx.fillStyle = '#5a3f28'; ctx.fillRect(dxp, dyp, S, S); for (var s = 0; s < 3; s++) { ctx.fillStyle = ['#7a3b2a', '#2f5a6b', '#6b5a2a'][s]; ctx.fillRect(dxp + 0.12 * S + s * 0.26 * S, dyp + 0.12 * S, 0.2 * S, 0.34 * S); ctx.fillRect(dxp + 0.12 * S + s * 0.26 * S, dyp + 0.56 * S, 0.2 * S, 0.34 * S); }
    label('LIBRARY · ' + (r.placed ? r.placed.length : 0) + ' of ' + (NEED[r.kind] || 3), P(x0 + 7.5), Q(8.5), S * 0.26, '#c9bfa8');
    if (r.open) banner(P(x0 + 4), Q(0.05), S, DEFS.B.color); },
  plaqueX: 8.2, plaqueW: 4.6
};
function scrollIcon(x, y, S, txt) { var w = 1.1 * S, h = 0.5 * S; ctx.fillStyle = '#efe2c0'; ctx.fillRect(x - w / 2, y - h / 2, w, h); ctx.fillStyle = '#c9a45a'; ctx.fillRect(x - w / 2 - 0.06 * S, y - h / 2 - 0.05 * S, 0.12 * S, h + 0.1 * S); ctx.fillRect(x + w / 2 - 0.06 * S, y - h / 2 - 0.05 * S, 0.12 * S, h + 0.1 * S);
  ctx.strokeStyle = '#5b4a3c'; ctx.lineWidth = 1.5; ctx.strokeRect(x - w / 2, y - h / 2, w, h); if (txt) label(txt, x, y + 0.02 * S, h * 0.62, '#2b1d06', 'center', w - 6); }

/* ===== proof 5, Wing C new rooms: the Water Lock (RIVERBANK W1 spot items: equal fractions) =====
   The lock is cut into the parts of the bank's answer keys (fourths, sixths ...). The wheel lets in one part of water; Take back lets one out.
   The lever sends his fill, e.g. 2/4 for "1/2"; the bank judges it. Right: the boat rises and becomes the bridge to the door. */
var LK0 = 8, LK1 = 12;   /* the lock: columns 8-11, all on a phone screen */
var GL = {
  pick: function () { var i = pool('W1', riverPool('W1')); return { lv: 'W1', i: i, it: RIVERBANK.item('W1', i) }; },
  d: function (it) { return +it.it.keys[0].split('/')[1]; },
  target: function (it) { return it.it.t.replace(/^Steer to /, '').replace(/\.$/, ''); },
  ask: function (it) { return 'Fill the lock to ' + GL.target(it) + '.'; },
  sub: function (it) { return 'The lock has ' + GL.d(it) + ' equal parts. Turn the wheel. Then pull the lever.'; },
  plaque: function (r) { return GL.target(r.item) + ' full'; },
  layout: function (r) { var x0 = r.x0; for (var x = LK0; x < LK1; x++) { for (var y = 1; y < 7; y++) setT(x0 + x, y, 2); setT(x0 + x, 7, 1); } r.bridgeRow = 4;
    r.objs = [{ id: 'wheel', x: x0 + 6, y: 5, solid: true, label: 'Turn the wheel: 1 more part' }, { id: 'lever', x: x0 + 6, y: 2, solid: true, label: 'Pull the lever' }]; },
  begin: function (r) { r.n = 0; r.d = GL.d(r.item); r.wl = r.wl || 0; },
  turn: function (r, dn) { if (r.busy || r.open) return; var n = r.n + dn;
    if (n > r.d) { say('The lock is full. Take one back.', 'miss', 2200); return; } if (n < 0) return;
    r.n = n; r.drop = { t: 0.3 }; sfx('water', 0.35); guideCheck(r); },
  pull: function (r) { if (r.busy || r.open) return; if (!r.n) { say('Turn the wheel first.', 'miss', 2000); return; }
    sfx('lever', 0.5); r.anim = { k: 'pull', t: 0 }; r.busy = true; setTimeout(function () { r.busy = false; submit(r, r.n + '/' + r.d); }, 420); },
  use: function (r, o, alt) { if (r.open || r.busy) return false;
    if (alt) { GL.turn(r, -1); return true; }
    if (o && o.id === 'wheel') { GL.turn(r, 1); return true; } if (o && o.id === 'lever') { GL.pull(r); return true; } return false; },
  tap: function (r, tx, ty) { var o = r.objs.filter(function (b) { return b.x === tx && b.y === ty; })[0];
    if (o) { if (near(o)) GL.use(r, o); else walkTo(nextTo(tx, ty), function () { GL.use(r, o); }); return true; }
    var lx = tx - r.x0; if (lx >= LK0 && lx < LK1 && !r.open) { say('Use the wheel to fill the lock.', '', 1800); return true; } return false; },
  judge: function (it, s) { return RIVERBANK.judge(it.lv, it.i, s); },
  good: function (r) { r.anim = { k: 'float', t: 0 }; sfx('gate', 0.4); },
  /* the helpful miss compares his fill with the target; it does not give the answer */
  miss: function (r, j) { var rn = j.right.split('/'), mine = r.n / r.d, want = +rn[0] / +rn[1]; r.anim = { k: 'jam', t: 0 }; busyFor(r, 800);
    return 'You filled <b>' + r.n + '/' + r.d + '</b>. That is ' + (mine > want ? 'more' : 'less') + ' than <b>' + esc(GL.target(r.item)) + '</b>. ' + (mine > want ? 'Let some out.' : 'Let more in.'); },
  guide: function (r) { var it = r.item, j = RIVERBANK.judge(it.lv, it.i, ''), n = +j.right.split('/')[0];
    return [{ t: 'The lock has <b>' + r.d + ' equal parts</b>.', auto: 2.2 },
      { t: '<b>' + esc(GL.target(it)) + '</b> is the same as <b>' + j.right + '</b>.', auto: 3 },
      { t: 'Turn the wheel until <b>' + n + ' of ' + r.d + '</b> parts are full.', ok: function () { return r.n === n; }, warn: function () { return r.n > n ? 'Too much. Take one back.' : ''; } },
      { t: 'Pull the lever.', ok: function () { return false; }, warn: function () { return r.n !== n ? 'Make it ' + n + ' parts again.' : ''; } }]; },
  demo: function (r, it) { var j = RIVERBANK.judge(it.lv, it.i, ''), n = +j.right.split('/')[0], x0 = r.x0, st = [];
    st.push({ act: function () { r.n = 0; } }, { say: '<b>Watch me.</b> Fill the lock to <b>' + esc(GL.target(it)) + '</b>. It has <b>' + r.d + ' equal parts</b>.' }, { wait: 2.6 });
    st.push({ say: '<b>' + esc(GL.target(it)) + '</b> is the same as <b>' + j.right + '</b>. Watch the water.' }, { wait: 3 }, { walk: [x0 + 5.5, 5.5] });
    for (var c = 1; c <= n; c++) (function (c) { st.push({ act: function () { r.n = c; r.drop = { t: 0.3 }; sfx('water', 0.35); say(c + ' of ' + r.d + ' parts.', 'demo', 0, 'point'); } }, { wait: 0.9 }); })(c);
    st.push({ walk: [x0 + 5.5, 2.5] }, { act: function () { sfx('lever', 0.5); r.anim = { k: 'float', t: 0 }; say('<b>' + n + '/' + r.d + '</b> is the same as <b>' + esc(GL.target(it)) + '</b>. The boat rises!', 'good'); } }, { wait: 2.4 }, { act: function () { r.anim = null; } });
    return st; },
  draw: function (r, P, Q, S) { var x0 = r.x0, cx = P(x0 + LK0), cw = (LK1 - LK0) * S, top = Q(1), hh = 6 * S, bot = top + hh, d = r.d || 1;
    var fl = r.anim && r.anim.k === 'float', want = r.open ? 1 : r.n / d; r.wl = (r.wl || 0) + (want - (r.wl || 0)) * 0.12;
    ctx.fillStyle = '#2a221d'; ctx.fillRect(cx, top, cw, hh);
    var slosh = r.anim && r.anim.k === 'jam' ? Math.sin(r.anim.t * 18) * 0.12 * S * Math.max(0, 1 - r.anim.t) : 0, wy = bot - r.wl * hh;
    ctx.fillStyle = '#2f6c90'; ctx.fillRect(cx, wy + slosh, cw, bot - wy - slosh); ctx.strokeStyle = '#7fd0e0'; ctx.lineWidth = 2; ctx.beginPath(); for (var k = 0; k <= 16; k++) { var xx = cx + cw * k / 16, yy = wy + slosh + Math.sin(now * 3 + k) * 0.03 * S; if (k) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.stroke();
    ctx.strokeStyle = '#d8d2c488'; ctx.lineWidth = 1.5; for (var p = 1; p < d; p++) { var ly = bot - hh * p / d; ctx.beginPath(); ctx.moveTo(cx, ly); ctx.lineTo(cx + cw, ly); ctx.stroke(); }
    ctx.strokeStyle = '#8b7d6a'; ctx.lineWidth = 3; ctx.strokeRect(cx, top, cw, hh);
    if (r.guide) for (var c = 1; c <= r.n; c++) label(String(c), cx + 0.3 * S, bot - hh * (c - 0.5) / d, Math.min(S * 0.34, hh / d * 0.7), '#fff');
    /* the boat: on the water; when the lock is right it rises to the door row and is the bridge */
    var by = r.open ? Q(4) : wy - 0.55 * S; if (fl && !r.open) by = Math.max(Q(4), wy - 0.55 * S - Math.min(1, r.anim.t / 0.8) * (wy - 0.55 * S - Q(4)));
    by = Math.min(by, bot - 0.75 * S);
    ctx.fillStyle = '#8c6d4f'; ctx.beginPath(); ctx.moveTo(cx + 0.1 * S, by + 0.15 * S); ctx.lineTo(cx + cw - 0.1 * S, by + 0.15 * S); ctx.lineTo(cx + cw - 0.45 * S, by + 0.85 * S); ctx.lineTo(cx + 0.45 * S, by + 0.85 * S); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#3b2a1c'; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = '#a2835f'; ctx.fillRect(cx + 0.1 * S, by + 0.1 * S, cw - 0.2 * S, 0.12 * S);
    var wo = r.objs[0], wx = P(wo.x + 0.5), wyy = Q(wo.y + 0.5), ang = r.n * 0.8 + (r.drop ? r.drop.t * 3 : 0);
    ctx.strokeStyle = '#c9a45a'; ctx.lineWidth = Math.max(3, 0.09 * S); ctx.beginPath(); ctx.arc(wx, wyy, 0.38 * S, 0, 7); ctx.stroke();
    for (var s = 0; s < 4; s++) { var a = ang + s * Math.PI / 2; ctx.beginPath(); ctx.moveTo(wx, wyy); ctx.lineTo(wx + Math.cos(a) * 0.38 * S, wyy + Math.sin(a) * 0.38 * S); ctx.stroke(); }
    var lo = r.objs[1], lx = P(lo.x + 0.5), lyy = Q(lo.y + 0.7), pulled = (r.anim && (r.anim.k === 'pull' || r.anim.k === 'float')) || r.open;
    ctx.fillStyle = '#4b3a2c'; ctx.fillRect(lx - 0.25 * S, lyy, 0.5 * S, 0.18 * S); ctx.strokeStyle = '#c9a45a'; ctx.lineWidth = Math.max(3, 0.08 * S); ctx.beginPath(); ctx.moveTo(lx, lyy); ctx.lineTo(lx + (pulled ? 0.32 : -0.32) * S, lyy - 0.5 * S); ctx.stroke();
    ctx.fillStyle = '#b5483a'; ctx.beginPath(); ctx.arc(lx + (pulled ? 0.32 : -0.32) * S, lyy - 0.5 * S, 0.1 * S, 0, 7); ctx.fill();
    label(r.n + ' of ' + d + ' parts', P(x0 + 6.5), Q(4.5), S * 0.3, '#c9bfa8');
    label('WATER LOCK', P(x0 + 7.5), Q(8.5), S * 0.26, '#c9bfa8');
    if (r.open) banner(P(x0 + 4), Q(0.05), S, DEFS.C.color); },
  plaqueX: 2.1, plaqueW: 4.1
};
var NEED = { sort: 3, lock: 2, rapid: 4 };
var PLANS = { A: PLAN, B: ['demo', 'p', 'p', 'sort', 'sort', 'rapid', 'crest'], C: ['demo', 'p', 'p', 'lock', 'lock', 'rapid', 'crest'] };
/* every room asks its own machine: the new rooms (and a Chazara Hall that revisits them) use GS or GL */
function GG(r) { var m = r && (r.mode || r.kind); return m === 'sort' ? GS : m === 'lock' ? GL : G[wing.id]; }
/* 063: the Chazara Hall revisits the kind of room he missed most in this wing */
function rapidMode(r) { var k = wing.id === 'B' ? 'sort' : wing.id === 'C' ? 'lock' : null; if (!k) return 'base';
  var mk = 0, mb = 0, lvs = {}; wing.log.forEach(function (l) { if (l.first) return; if (l.room === k) { mk++; lvs[l.lv] = (lvs[l.lv] || 0) + 1; } else mb++; });
  if (mk <= mb) return 'base'; if (k === 'sort') r.slv = Object.keys(lvs).sort(function (a, b) { return lvs[b] - lvs[a]; })[0]; return k; }

/* ---------------- sound (approved library sounds only; Sound on/off; music after the first tap, quiet under speech) ---------------- */
var SND = ART.replace(/pics\/$/, 'sounds/'), soundOn = true, bufs = {}, actx = null, music = null;
/* each sound file is fetched once and decoded; every play is a cheap buffer source (Chromebook friendly) */
function audioCtx() { if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { actx = false; } } return actx || null; }
function loadBuf(f) { var c = audioCtx(); if (!c) return Promise.resolve(null); if (!bufs[f]) bufs[f] = fetch(SND + f + '.mp3').then(function (r) { return r.arrayBuffer(); }).then(function (a) { return new Promise(function (ok, no) { c.decodeAudioData(a, ok, no); }); }).catch(function () { return null; }); return bufs[f]; }
function playFile(f, vol) { if (!soundOn || !started) return; var c = audioCtx(); if (!c) return; loadBuf(f).then(function (b) { if (!b || !soundOn) return; try { var src = c.createBufferSource(), g = c.createGain(); g.gain.value = vol; src.buffer = b; src.connect(g); g.connect(c.destination); src.start(); } catch (e) {} }); }
function sfx(n, vol) { playFile('game-sfx-' + n, vol || 0.4); }
function jingle(n) { playFile('game-jingle-' + n, 0.5); }
function startMusic() { if (music || !soundOn) return; try { music = new Audio(SND + 'game-music-kingdom.mp3'); music.loop = true; music.volume = 0; var p = music.play(); if (p && p.catch) p.catch(function () {}); } catch (e) { music = null; } }
function duck() { if (!music) return; var sp = false; try { sp = voiceOK && speechSynthesis.speaking; } catch (e) {} var v = !soundOn ? 0 : sp ? 0.04 : 0.14; music.volume = Math.max(0, Math.min(1, music.volume + (v - music.volume) * 0.15)); }
function setSound(on) { soundOn = on; var b = $('bSound'); if (b) { b.textContent = on ? 'Sound on' : 'Sound off'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); }
  if (music) { if (on) { var p = music.play(); if (p && p.catch) p.catch(function () {}); } else music.pause(); } else if (on && started) startMusic(); }
var started = false; ['pointerdown', 'keydown'].forEach(function (ev) { window.addEventListener(ev, function () { if (started) return; started = true; var c = audioCtx(); if (c && c.resume) c.resume();
  ['click', 'page', 'water', 'lever', 'rise', 'crystal', 'soft-miss', 'gate', 'stone-1', 'sparkle'].forEach(function (n) { loadBuf('game-sfx-' + n); }); startMusic(); }, true); });

/* ---------------- drawing helpers ---------------- */
function label(t, x, y, size, color, align, maxW) { ctx.font = '700 ' + Math.max(11, size) + 'px system-ui,sans-serif'; ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = color || '#fff'; if (maxW) ctx.fillText(t, x, y, maxW); else ctx.fillText(t, x, y); }
function plaque(x, y, w, h, t) { ctx.fillStyle = '#2b221d'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = '#c9a45a'; ctx.lineWidth = 2; ctx.strokeRect(x + 2, y + 2, w - 4, h - 4); ctx.font = '800 ' + Math.max(12, h * 0.56) + 'px system-ui,sans-serif'; var s = Math.min(1, (w - 12) / Math.max(1, ctx.measureText(t).width)); label(t, x + w / 2, y + h / 2, Math.max(12, h * 0.56 * s), '#f3c95a'); }
function banner(x, y, S, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 0.7 * S, y); ctx.lineTo(x + 0.7 * S, y + 0.85 * S); ctx.lineTo(x + 0.35 * S, y + 0.65 * S); ctx.lineTo(x, y + 0.85 * S); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#f3c95a'; ctx.lineWidth = 1.5; ctx.stroke(); }
function drawGate(r, x, y, S) { var up = r.open ? 1 : 0; if (r.anim && r.anim.k === 'rise') up = Math.min(1, r.anim.t / 0.8); if (r.anim && r.anim.k === 'show') up = r.anim.t < 0.6 ? r.anim.t / 0.6 : r.anim.t < 1 ? 1 : Math.max(0, 1 - (r.anim.t - 1) / 0.3); if (r.anim && r.anim.k === 'jam') up = Math.sin(Math.min(1, r.anim.t / 0.9) * Math.PI) * 0.3;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, S, S); ctx.clip(); var oy = -up * S * 0.95; ctx.strokeStyle = '#2b2f33'; ctx.lineWidth = Math.max(2, S * 0.08);
  for (var i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x + i * S / 5, y + oy); ctx.lineTo(x + i * S / 5, y + S + oy); ctx.stroke(); } for (var j = 1; j < 4; j++) { ctx.beginPath(); ctx.moveTo(x, y + j * S / 4 + oy); ctx.lineTo(x + S, y + j * S / 4 + oy); ctx.stroke(); } ctx.restore(); }
function person(x, y, S, o) { var bob = Math.sin(o.step * 10) * 0.03 * S;
  ctx.fillStyle = '#00000055'; ctx.beginPath(); ctx.ellipse(x, y + 0.3 * S, 0.26 * S, 0.1 * S, 0, 0, 7); ctx.fill();
  if (o.boots) { ctx.fillStyle = '#c9a45a'; ctx.fillRect(x - 0.17 * S, y + 0.24 * S, 0.13 * S, 0.08 * S); ctx.fillRect(x + 0.04 * S, y + 0.24 * S, 0.13 * S, 0.08 * S); }
  ctx.fillStyle = o.coat; ctx.beginPath(); ctx.ellipse(x, y + 0.05 * S + bob, 0.23 * S, 0.27 * S, 0, 0, 7); ctx.fill();
  if (o.satchel) { ctx.fillStyle = '#7a5530'; ctx.fillRect(x - o.dir * 0.3 * S - 0.08 * S, y + 0.02 * S + bob, 0.16 * S, 0.18 * S); }
  ctx.fillStyle = '#e8c4a0'; ctx.beginPath(); ctx.arc(x, y - 0.27 * S + bob, 0.17 * S, 0, 7); ctx.fill();
  if (o.beard) { ctx.fillStyle = '#eeeae2'; ctx.beginPath(); ctx.ellipse(x, y - 0.14 * S + bob, 0.13 * S, 0.12 * S, 0, 0, Math.PI); ctx.fill(); }
  ctx.fillStyle = '#111'; if (o.hat) { ctx.beginPath(); ctx.ellipse(x, y - 0.4 * S + bob, 0.24 * S, 0.06 * S, 0, 0, 7); ctx.fill(); ctx.fillRect(x - 0.12 * S, y - 0.55 * S + bob, 0.24 * S, 0.15 * S); }
  else { ctx.beginPath(); ctx.arc(x, y - 0.36 * S + bob, 0.1 * S, Math.PI, 0); ctx.fill(); }
  if (o.lamp) { var lx = x + o.dir * 0.27 * S, ly = y + 0.05 * S + bob; ctx.fillStyle = '#ffd36b33'; ctx.beginPath(); ctx.arc(lx, ly, 0.22 * S, 0, 7); ctx.fill(); ctx.fillStyle = '#ffd36b'; ctx.fillRect(lx - 0.05 * S, ly - 0.06 * S, 0.1 * S, 0.13 * S); }
  (o.bag || []).forEach(function (t, i) { if (t.scroll) { scrollIcon(x, y - 0.75 * S + bob, S * 0.8, t.tok); return; } block(x + (i ? 0.35 * S : 0), y - 0.72 * S + bob - i * 0.25 * S, S * 0.8, t.tok); }); }
function drawTorch(x, y, S, lit, gold) { ctx.fillStyle = '#4b3a2c'; ctx.fillRect(x - 0.05 * S, y, 0.1 * S, 0.3 * S); if (!lit) return; var f = 0.85 + Math.sin(now * 13 + x) * 0.15; ctx.fillStyle = gold ? '#ffe28a55' : '#ff9d4a44'; ctx.beginPath(); ctx.arc(x, y - 0.02 * S, 0.3 * S * f, 0, 7); ctx.fill(); ctx.fillStyle = gold ? '#ffe28a' : '#ff9d4a'; ctx.beginPath(); ctx.ellipse(x, y - 0.04 * S, 0.07 * S, 0.14 * S * f, 0, 0, 7); ctx.fill(); }

/* ---------------- scenes ---------------- */
function buildCourt() {
  map = mkMap(1); scene = 'court'; wing = null; camX = 0; guideOff();
  ['A', 'B', 'C'].forEach(function (id) { setT(DEFS[id].col, 0, 8); });
  for (var x = 1; x < RW - 1; x++) setT(x, 6, 2);   /* the dry channel; the Rune Bridge builds the bridge at column 7 */
  setT(7, 4, 11); setT(7, 8, 10);
  map.rooms = [{ x0: 0, kind: 'court', open: true, objs: [] }];
  hero.x = 7.5; hero.y = 2.5; hero.bag = []; npc.show = false;
  courtText(); $('where').textContent = 'Courtyard'; railPad();
}
function courtText() { var n = ['A', 'B', 'C'].filter(function (i) { return stats.done[i]; }).length;
  if (n === 3) setTask('The castle is fixed!', 'Walk over the bridge to the Great Hall.');
  else { var left = ['A', 'B', 'C'].filter(function (i) { return !stats.done[i]; }); setTask('Fix the castle: ' + n + ' of 3 done.', n === 0 ? 'Pick a gate.' : 'Go to ' + left.map(function (i) { return DEFS[i].name; }).join(' or ') + '.'); }
  side(); }
function buildWing(id) {
  var d = DEFS[id], w = WINGS[id];
  if (!w || w.done) { w = WINGS[id] = { id: id, def: d, log: [], rooms: null, done: false, helps: 0 }; }
  map = mkMap(PLANS[id].length); scene = 'wing'; wing = w;
  map.rooms = PLANS[id].map(function (k, i) { return (w.rooms && w.rooms[i]) || { i: i, x0: i * RW, kind: k, open: false, started: false }; });
  w.rooms = map.rooms;
  map.rooms.forEach(function (r, i) { r.x0 = i * RW; if (i > 0) setT(r.x0, 4, 0);
    if (r.kind === 'crest') { r.objs = [{ id: 'crest', x: r.x0 + 7, y: 4, solid: true, label: 'Open the treasure chest' }]; r.open = true; }
    else { if (r.kind === 'sort' && !r.slv) r.slv = pool('SS' + r.i, function () { return S_SETS[r.i === PLANS.B.indexOf('sort') ? 0 : 1].slice(); });
      if (!(r.kind === 'rapid' && !r.mode)) GG(r).layout(r); setT(r.x0 + RW - 1, 4, 4); } });   /* a Chazara Hall is laid out when he walks in (063) */
  setT(0, 4, 9);
  hero.x = 1.5; hero.y = 4.5; hero.bag = []; camX = 0; $('where').textContent = d.name + ' · ' + d.grade + ' · ' + d.skill;
  enterRoom(map.rooms[0]);
}
function setTask(a, s) { var same = $('ask').textContent === a, sameS = $('sub').textContent === s; $('ask').textContent = a; $('sub').textContent = s; if (!same) speak(a, true); if (!sameS && s) speak(s, true); }   /* the line under the task is said too, when it changes */
function side() { var h = '', r = curRoom();
  if (scene === 'wing') { var lit = wing.rooms.filter(function (x) { return x.kind !== 'crest' && x.open; }).length; h += '<span class="goal">Rooms lit ' + lit + ' of 6</span>'; }
  if (voiceOK && scene === 'wing' && wing.id === 'B' && r && r.item && !r.open) h += '<button id="bHear">Hear it</button>';
  if (scene === 'wing' && r && NEED[r.kind] && !r.open) h += '<span class="sub">' + (r.kind === 'rapid' ? 'Chazara' : r.kind === 'sort' ? 'Scrolls' : 'Boats') + ' ' + (r.rapidDone || 0) + ' of ' + NEED[r.kind] + '</span>';
  h += '<span class="sub" title="First try, no help">Keys ' + stats.keys + '</span>';
  Object.keys(EQ).forEach(function (k) { h += '<span class="eq' + (have[k] ? ' on' : '') + '" title="' + esc(EQ[k].how) + '">' + EQ[k].name + '</span>'; });
  $('side').innerHTML = h;
  var bh = $('bHear'); if (bh) bh.onclick = function () { var q = curRoom(); if (!speak(q.item.it.word)) say('This computer cannot say the word. Look at the stone.', '', 2200); }; }
function curRoom() { return map && roomAt(hero.x); }
function enterRoom(r) {
  if (scene !== 'wing' || r.started) { roomText(r); return; }
  r.started = true;
  if (r.kind === 'crest') { roomText(r); return; }
  if (r.kind === 'rapid' && !r.mode) { r.mode = rapidMode(r); if (r.mode === 'sort' && !r.slv) r.slv = S_SETS[rnd(2)][rnd(2)]; GG(r).layout(r);
    if (r.mode !== 'base') say('Chazara: more ' + (r.mode === 'sort' ? 'scrolls' : 'water locks') + '. You can do it.', '', 3000, 'welcome'); }
  var g = GG(r), firstNew = (r.kind === 'sort' || r.kind === 'lock') && PLANS[wing.id].indexOf(r.kind) === r.i;   /* 032: a new kind of room opens with Zeidy's example */
  r.queue = r.kind === 'rapid' ? RAPID.slice() : r.kind === 'demo' ? [] : [P_ITEMS[(r.i - 1) % 4]];
  if (r.kind === 'demo' || firstNew) { r.item = g.pick('m', r); r.tries = 0; r.helped = true; g.begin(r); npc.show = true; npc.x = r.x0 + 1.5; npc.y = 2.5; npc.bag = [];
    runDemo(g.demo(r, r.item), function () { say('<b>Your turn.</b> A new one.', '', 2200, 'welcome'); nextItem(r); }); roomText(r); return; }
  nextItem(r);
}
function nextItem(r, which) { var g = GG(r); which = which || (r.kind === 'demo' ? 'm' : r.queue.shift() || 'm'); r.item = g.pick(which, r); r.which = which; r.tries = 0; r.helped = false; r.anim = null; r.guide = null; r.count = null; guideOff(); g.begin(r); roomText(r); nudged = false; railPad(); }
function roomText(r) {
  if (scene !== 'wing') return; var g = GG(r);
  if (r.kind === 'crest') setTask(wing.def.name + ': the treasure room', 'Walk to the chest and press Use.');
  else if (r.open) setTask('The door is open.', 'Go through the door.');
  else if (demo) setTask('Watch Zeidy Shlomo.', 'He shows one. Then you try.');
  else if (r.item) setTask(g.ask(r.item), r.guide ? 'Let’s do it together: follow the steps.' : g.sub(r.item));
  side(); railPad();
}
function busyFor(r, ms) { r.busy = true; setTimeout(function () { r.busy = !!r.helpPending; }, ms); }

/* ---------------- answering: the bank decides ---------------- */
function submit(r, sent) {
  if (r.open || demo) return; var g = GG(r), j = g.judge(r.item, sent); r.tries++;
  if (j.ok) {
    var first = r.tries === 1 && !r.helped; wing.log.push({ lv: r.item.lv, i: r.item.i, first: first, helped: r.helped, tries: r.tries, room: r.mode && r.mode !== 'base' ? r.mode : r.kind, guided: !!r.guide });
    if (r.guide) { guideOff(); r.guide = null; g.good(r); say('<b>You did it!</b> Now a new one on your own.', 'good', 2600, 'clap'); r.busy = true; var w = r.which;
      setTimeout(function () { r.busy = false; nextItem(r, w); }, 1500); return; }
    sfx('rise', 0.35); if (first) { sfx('crystal', 0.35); stats.keys++; streak++; if (!have[wing.def.gift]) earn(wing.def.gift); if (streak >= 3) earn('boots'); } else streak = 0;
    g.good(r); r.torch = first ? 'gold' : 'lit'; burst(r);
    var praise = first ? (streak >= 3 ? 'Right! <b>' + streak + ' in a row!</b>' : 'Right! You get a key.') : 'Right. Get it right the first time for a key.';
    if (NEED[r.kind]) { r.rapidDone = (r.rapidDone || 0) + 1;
      if (r.rapidDone < NEED[r.kind]) { say(praise + ' Next one!', 'good', 1300); r.busy = true; setTimeout(function () { r.busy = false; nextItem(r); }, 950); side(); return; } }
    say(praise + ' The room lights up!', 'good', 2600); r.busy = true; setTimeout(function () { r.busy = false; r.open = true; r.lightT = 0; roomText(r); }, 850); side(); return;
  }
  streak = 0; sfx('soft-miss', 0.4); var why = g.miss(r, j);
  if (r.guide) { say('Not yet. ' + why + ' Look at the steps.', 'miss', 0, 'point'); restartGuide(r); return; }
  if (r.tries >= 2) { say('Not yet. ' + why + ' <b>Let’s do it together.</b>', 'miss', 0, 'point'); var it = r.item; r.busy = true; r.helpPending = true;
    setTimeout(function () { r.busy = false; r.helpPending = false; if (r.item === it && !paused) teach(r); else if (r.item === it) r.wantHelp = true; }, 2600); }
  else say('Not yet. ' + why + ' <b>Try again.</b>', 'miss', 0, 'point');
}
/* Teaching on repeated errors. First time in a wing: guided steps on his item. Again (or "Show me"): Zeidy works a different item
   of the same kind first, then the guided steps on his. The item is logged as helped; a fresh item follows for him alone. */
function teach(r, showFirst) { if (!r || r.open || demo || !r.item || r.kind === 'crest' || r.guide) return; var g = GG(r);
  r.helped = true; wing.helps++; var mine = r.item;
  if (showFirst || wing.helps >= 2) { var twin = g.pick(r.which || 'm', r), tries = 0; while (twin.i === mine.i && twin.lv === mine.lv && tries++ < 5) twin = g.pick(r.which || 'm', r);
    r.item = twin; g.begin(r); npc.show = true; npc.x = hero.x; npc.y = hero.y > 2 ? hero.y - 1 : hero.y + 1; npc.bag = []; path = null;
    say('Watch me do <b>another one</b> like it.', 'demo', 0, 'welcome');
    runDemo(g.demo(r, twin), function () { r.item = mine; g.begin(r); startGuide(r); }); roomText(r); return; }
  g.begin(r); startGuide(r); }
function startGuide(r) { var g = GG(r); while (hero.bag.length) home(hero.bag.pop()); var steps = g.guide(r); r.guide = { i: 0, t: 0, steps: steps, lastWarn: '' };
  say('<b>Let’s do it together.</b> One step at a time.', 'demo', 2600, 'point'); renderGuide(r); roomText(r); }
function restartGuide(r) { var g = GG(r); setTimeout(function () { if (r.guide) { g.begin(r); startGuide(r); } }, 1300); }
function guideCheck(r) { if (!r || !r.guide) return; var s = r.guide.steps[r.guide.i]; if (!s) return;
  if (s.warn) { var w = s.warn() || ''; if (w && w !== r.guide.lastWarn) say(w, 'miss', 3200, 'point'); r.guide.lastWarn = w; }
  var moved = false; while (r.guide.steps[r.guide.i] && !r.guide.steps[r.guide.i].auto && r.guide.steps[r.guide.i].ok()) { r.guide.i++; moved = true; }
  if (moved) { renderGuide(r); fx.push({ k: 'tick', t: 0 }); } }
function renderGuide(r) { var el = $('guide'); if (!r || !r.guide) { guideOff(); return; }
  if (r.guide.saidI !== r.guide.i && r.guide.steps[r.guide.i]) { r.guide.saidI = r.guide.i; speak(plain(r.guide.steps[r.guide.i].t), true); }   /* each step is said aloud as it lights up */
  el.innerHTML = '<h3>Together, step by step</h3><ol>' + r.guide.steps.map(function (s, i) { return '<li class="' + (i < r.guide.i ? 'done' : i === r.guide.i ? 'now' : '') + '">' + s.t + '</li>'; }).join('') + '</ol>';
  el.className = 'guide on'; }
function guideOff() { $('guide').className = 'guide'; }
function burst(r) { var cx = r.x0 + (wing.id === 'A' ? 9.5 : wing.id === 'B' ? 10.5 : 13), cy = 4.5; for (var i = 0; i < 26; i++) fx.push({ k: 'spark', t: 0, x: cx, y: cy, vx: (Math.random() - 0.5) * 6, vy: (Math.random() - 0.9) * 5 }); }

/* ---------------- worked examples ---------------- */
var demo = null;
function runDemo(steps, after) { demo = { s: steps, i: 0, t: 0, after: after }; guideOff(); roomText(curRoom()); }
function endDemo() { var a = demo.after; demo = null; npc.show = false; npc.bag = []; if (a) a(); }
function stepDemo(dt) { var s = demo.s[demo.i]; if (!s) { endDemo(); return; }
  if (s.walk) { var dx = s.walk[0] - npc.x, dy = s.walk[1] - npc.y, d = Math.hypot(dx, dy), v = 5.5 * dt; if (d <= v) { npc.x = s.walk[0]; npc.y = s.walk[1]; demo.i++; } else { npc.x += dx / d * v; npc.y += dy / d * v; npc.step += dt; } return; }
  if (s.wait) { demo.t += dt; if (demo.t >= s.wait) { demo.t = 0; demo.i++; } return; }
  if (s.act) s.act(); if (s.say) say(s.say, 'demo', 0, 'point'); demo.i++; }
function skipDemo() { if (!demo) return; while (demo.i < demo.s.length) { var s = demo.s[demo.i++]; if (s.walk) { npc.x = s.walk[0]; npc.y = s.walk[1]; } if (s.act) s.act(); } endDemo(); }

/* ---------------- the rail pad (Grade 4): big steps for fingers ---------------- */
var padSig = '';
function railPad() { var el = $('rail'), r = scene === 'wing' && wing.id === 'C' ? curRoom() : null;
  if (!r || !r.item || r.open || r.kind === 'crest' || GG(r) !== GC) { el.className = 'rail'; padSig = ''; return; }
  var it = r.item.it, n = GC.n(r.item), h = GC.heroK(r), sig = [r.item.lv, r.item.i, n, h, r.anchor, r.guide ? r.guide.i : -1].join('|');
  el.className = 'rail on'; if (sig === padSig) return; padSig = sig;
  var marks = {}; it.line.marks.forEach(function (m) { marks[GC.kOf(r, m.v)] = m.label; }); var lamp = it.from ? GC.kOf(r, it.from.v) : -1, cnt = {};
  if (r.guide && r.count) { var d = r.count.kR >= r.count.k0 ? 1 : -1; for (var kk = r.count.k0 + d, c = 1; d > 0 ? kk <= r.count.kR : kk >= r.count.kR; kk += d, c++) if (h != null && (d > 0 ? h >= kk : h <= kk)) cnt[kk] = c; }
  var t = $('ticks'), html = '';
  for (var k = 0; k <= n; k++) html += '<button data-k="' + k + '" class="' + (k === lamp ? 'lamp ' : '') + (k === h ? 'here ' : '') + (k === r.anchor ? 'anchor' : '') + '" aria-label="Step ' + k + (marks[k] ? ', ' + marks[k] : '') + '"><span class="m">' + (marks[k] || (k === lamp ? '★' : '')) + '</span><span class="c">' + (cnt[k] || '') + '</span></button>';
  t.innerHTML = html;
  var bw = Math.max(46, Math.floor((t.clientWidth - 2) / (n + 1))); t.querySelectorAll('button').forEach(function (b) { b.style.minWidth = bw + 'px'; });
  $('rTitle').textContent = 'Measuring rail: ' + (n) + ' steps of ' + fracLabel(it.line.tick) + (have.sled ? ' · Rail Sled on' : '');
  if (h != null) { var hb = t.querySelector('[data-k="' + h + '"]'); if (hb) t.scrollLeft = Math.max(0, hb.offsetLeft - t.clientWidth / 2 + bw / 2); } }
$('ticks').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || paused || overlay || demo) return; var r = curRoom(); if (!r || r.open || r.busy) return; lastInput = now; var k = +b.getAttribute('data-k');
  GC.goK(r, k, function () { if (!r.open && !r.guide) GC.setAnchor(r, k); }); });
function railStep(d) { if (paused || overlay || demo) return; var r = curRoom(); if (!r || r.open || !r.item) return; lastInput = now; var h = GC.heroK(r), k = h == null ? GC.snap(r, hero.x) : Math.max(0, Math.min(GC.n(r.item), h + d)); GC.goK(r, k); }
$('rPrev').addEventListener('click', function () { railStep(-1); }); $('rNext').addEventListener('click', function () { railStep(1); });
$('rDrop').addEventListener('click', function () { var r = curRoom(); if (!r || paused || overlay || demo || r.open) return; lastInput = now; var h = GC.heroK(r); if (h == null) { say('Step onto the rail first: tap a step.', '', 2000); return; } GC.setAnchor(r, h); });
$('rPull').addEventListener('click', function () { var r = curRoom(); if (!r || paused || overlay || demo || r.open) return; lastInput = now; var o = r.objs[0]; if (near(o)) GC.pull(r); else walkTo(nextTo(o.x, o.y), function () { GC.pull(r); }); });

/* ---------------- input ---------------- */
var keys = {}, padDir = null, hold = null;
function near(o) { return Math.hypot(o.x + 0.5 - hero.x, o.y + 0.5 - hero.y) < 1.35; }
function nearObj() { var r = curRoom(); if (!r || !r.objs) return null; var b = null, bd = 1.35; r.objs.forEach(function (o) { var d = Math.hypot(o.x + 0.5 - hero.x, o.y + 0.5 - hero.y); if (d < bd) { bd = d; b = o; } }); return b; }
function act(alt, rep) { lastInput = now; nudged = false; if (overlay || paused) return; if (demo) { if (!alt && !rep) skipDemo(); return; }
  var r = curRoom(); if (!r) return; var o = nearObj();
  if (scene === 'court') { var hd = Math.hypot(7.5 - hero.x, 8.5 - hero.y); if (hd < 1.6 && !rep) hall(); return; }
  if (o && o.id === 'crest') { if (!rep) summary(); return; }
  if (r.item && !r.open) GG(r).use(r, o, alt, rep); }
function key(e, down) { var k = e.key.toLowerCase(), m = { arrowleft: 'l', a: 'l', arrowright: 'r', d: 'r', arrowup: 'u', w: 'u', arrowdown: 'd', s: 'd' }[k];
  if (m) { keys[m] = down; if (down) { path = null; lastInput = now; } e.preventDefault(); return; }
  if (!down) return;
  if (k === ' ' || k === 'enter' || k === 'e') { if (overlay) { var g = document.querySelector('#card .gold'); if (g && k !== 'e' && !e.repeat) { g.click(); e.preventDefault(); } return; } act(false, e.repeat); e.preventDefault(); }
  else if (k === 'x' || k === 'backspace') { act(true, e.repeat); e.preventDefault(); }
  else if (k === 'h') showMe(); else if (k === 'm' && !e.repeat) setSound(!soundOn); else if ((k === 'p' || k === 'escape') && !e.repeat) togglePause(); }
window.addEventListener('keydown', function (e) { key(e, true); }); window.addEventListener('keyup', function (e) { key(e, false); });
window.addEventListener('blur', function () { keys = {}; padDir = null; hold = null; });
document.querySelectorAll('.dpad button').forEach(function (b) { var d = b.getAttribute('data-d').split(',').map(Number);
  b.addEventListener('pointerdown', function (e) { e.preventDefault(); padDir = d; path = null; lastInput = now; if (b.setPointerCapture) b.setPointerCapture(e.pointerId); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (ev) { b.addEventListener(ev, function () { padDir = null; }); }); });
/* Use and Take back: a tap acts once; with the Crank Gear, holding keeps cranking */
['bUse', 'bBack'].forEach(function (id) { var b = $(id), alt = id === 'bBack';
  b.addEventListener('pointerdown', function (e) { e.preventDefault(); act(alt, false); hold = { alt: alt, t: 0.45 }; });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { b.addEventListener(ev, function () { hold = null; }); });
  b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); act(alt, e.repeat); } }); });
$('bHelp').addEventListener('click', showMe); $('bSound').addEventListener('click', function () { setSound(!soundOn); }); $('bPause').addEventListener('click', togglePause);
cv.addEventListener('pointerdown', function (e) { if (overlay || paused || demo) { if (demo) skipDemo(); return; } lastInput = now; nudged = false;
  var b = cv.getBoundingClientRect(), px = (e.clientX - b.left - OX) / (T * SC) + camX, py = (e.clientY - b.top - OY) / (T * SC), tx = Math.floor(px), ty = Math.floor(py);
  var r = roomAt(tx); if (!r) return;
  if (scene === 'wing' && r === curRoom()) { var rr = Math.max(0.5, 26 / (T * SC)), tg = targets(r), best = null, bd = rr;   /* every thing he works is at least 52 px to tap */
    tg.forEach(function (o) { var d = Math.hypot(o[0] + 0.5 - px, o[1] + 0.5 - py); if (d < bd) { bd = d; best = o; } });
    if (best && (best[0] !== tx || best[1] !== ty)) { px = best[0] + 0.5; py = best[1] + 0.5; tx = best[0]; ty = best[1]; } }
  if (scene === 'court' && ty <= 0) { var gid = ['A', 'B', 'C'].filter(function (i) { return DEFS[i].col === tx; })[0]; if (gid) { walkTo([[tx, 0]], function () { if (scene === 'court') { path = null; keys = {}; hush(); buildWing(gid); } }); return; } }   /* a tap on a gate always takes him in */
  if (scene === 'court' && tx === 7 && ty >= 7) { if (!bfs(Math.floor(hero.x), Math.floor(hero.y), [[7, 7]])) { hall(); return; } walkTo([[7, 7]], hall); return; }
  if (scene === 'wing' && r.kind === 'crest' && tx === r.x0 + 7 && ty === 4) { walkTo(nextTo(tx, ty), summary); return; }
  if (scene === 'wing' && tile(tx, ty) === 4 && r.open) { walkTo([[tx + 2, ty]]); return; }
  if (scene === 'wing' && VW < RW && r.open && r === curRoom() && px > camX + VW - 1.2 && Math.abs(py - 4.5) < 1.2) { walkTo([[r.x0 + 13, 4]]); return; }
  if (scene === 'wing' && r === curRoom() && r.item) { if (GG(r) === GA && have.gear) { var o = GA.holdable(r, tx, ty); if (o) { GA.crank(r, o.id, false); hold = { alt: false, t: 0.45, obj: o }; return; } } if (GG(r).tap(r, tx, ty, px)) return; }
  if (!solid(tx, ty)) walkTo([[tx, ty]]); else { var n = nextTo(tx, ty); if (n.length) walkTo(n); } });
cv.addEventListener('pointerup', function () { hold = null; }); cv.addEventListener('pointercancel', function () { hold = null; });
function targets(r) { var o = (r.objs || []).map(function (b) { return [b.x, b.y]; });
  if (wing && wing.id === 'A' && r.item) o.push([r.x0 + PLX, 4]);
  (r.tiles || []).forEach(function (t) { if (t.state === 'floor') o.push([t.x, t.y]); });
  if (r.kind === 'crest') o.push([r.x0 + 7, 4]); return o; }
function showMe() { if (scene !== 'wing' || paused || overlay) return; var r = curRoom(); if (r && r.item && !r.open && !demo && !r.guide) teach(r, true); }

/* ---------------- cards: title, pause, treasure, the Great Hall ---------------- */
function zbig(p) { var q = POSE[p]; return '<div class="zbig" style="background-image:url(' + ART + q[0] + '.webp);background-position:' + q[1] + '"></div>'; }
function card(html) { $('card').innerHTML = html; $('over').className = 'over on'; overlay = true; hold = null; var g = document.querySelector('#card .gold'); if (g) g.focus(); }
function closeCard() { $('over').className = 'over'; overlay = false; lastInput = now; }
function togglePause() { if (scene === 'title' || (overlay && !paused)) return; if (paused) { paused = false; closeCard(); var r = curRoom(); if (r && r.wantHelp) { r.wantHelp = false; teach(r); } return; } paused = true; keys = {}; padDir = null;
  card('<h2>Paused</h2><p>The castle waits for you.</p><div class="row"><button class="gold" id="cRes">Keep going</button>' + (scene === 'wing' ? '<button id="cOut">Back to the courtyard</button>' : '') + '</div>');
  $('cRes').onclick = togglePause; var o = $('cOut'); if (o) o.onclick = function () { paused = false; closeCard(); if (demo) skipDemo(); hush(); buildCourt(); }; }
function summary() { if (!wing) return; var L = wing.log, own = L.filter(function (x) { return !x.guided; }), first = own.filter(function (x) { return x.first; }).length, guided = L.filter(function (x) { return x.guided; }).length;
  var pct = own.length ? first / own.length : 0, st = pct >= 0.8 && !guided ? 3 : pct >= 0.5 ? 2 : 1, d = wing.def, prev = stats.crests[wing.id] || 0; wing.done = true; jingle('chapter'); stats.done[wing.id] = true; stats.crests[wing.id] = Math.max(stats.crests[wing.id] || 0, st);
  card(zbig('clap') + '<h2>' + esc(d.name) + ' is fixed!</h2><div class="stars">' + '★★★'.slice(0, st) + '<span style="opacity:.25">' + '★★★'.slice(st) + '</span></div>' +
    '<p>' + (have[d.gift] ? 'You have the <b>' + esc(EQ[d.gift].name) + '</b>.' : 'Get one right the first time to win the <b>' + esc(EQ[d.gift].name) + '</b>.') + '</p>' +
    '<p><b>' + first + ' of ' + (own.length + guided) + '</b> right the first time.' + (guided ? ' We did ' + guided + ' together.' : '') + '</p>' +
    (prev ? '<p>' + (st > prev ? '<b>New best!</b>' : 'Your best today: ' + '★★★'.slice(0, prev)) + '</p>' : '') +
    '<p>' + esc(d.grade) + ' · ' + esc(d.skill) + '</p><div class="row"><button class="gold" id="cBack">See the courtyard</button><button id="cAgain">Play this wing again</button></div>');
  $('cBack').onclick = function () { var id = wing.id; closeCard(); buildCourt(); hero.x = DEFS[id].col + 0.5; hero.y = 1.5; courtFx = { id: id, t: 0 }; say('Look! Your work ' + esc(DEFS[id].does) + '.', 'good', 3200, 'welcome'); };
  $('cAgain').onclick = function () { var id = wing.id; closeCard(); WINGS[id] = null; buildWing(id); }; }
function hall() { var miss = ['A', 'B', 'C'].filter(function (i) { return !stats.done[i]; });
  if (miss.length) { say(miss.length === 3 ? 'First fix all 3 gates.' : 'First fix ' + miss.map(function (i) { return DEFS[i].name; }).join(' and ') + '.', '', 4000, 'point'); return; }
  var all = Object.keys(WINGS).map(function (k) { return WINGS[k]; }).filter(Boolean), firsts = 0, n = 0; all.forEach(function (w) { w.log.forEach(function (l) { if (!l.guided) { n++; if (l.first) firsts++; } }); });
  card(zbig('welcome') + '<h2>The Great Hall</h2><p><b>You fixed the castle!</b></p><p>' + firsts + ' of ' + n + ' right the first time · ' + stats.keys + ' keys · ' +
    Object.keys(EQ).filter(function (k) { return have[k]; }).map(function (k) { return EQ[k].name; }).join(', ') + '</p><div class="row"><button class="gold" id="cEnd">Back to the courtyard</button></div>');
  $('cEnd').onclick = function () { closeCard(); }; stats.hall = true; jingle('summit'); }
function title() { card(zbig('lamp') + '<h2>The Castle of Keys</h2><p>The old castle is dark. Fix its 3 machines.</p><p>Light every room. Then open the Great Hall.</p><div class="row"><button class="gold" id="cGo">Start</button></div>');
  $('cGo').onclick = function () { closeCard(); scene = 'court'; buildCourt(); say('Pick a gate. Walk in.', '', 4000, 'welcome'); }; }

/* ---------------- the loop ---------------- */
var prevTile = null, last = 0, camStill = true, courtFx = null;
function update(dt) {
  if (sayT > 0) { sayT -= dt; if (sayT <= 0) hush(); }
  fx = fx.filter(function (f) { f.t += dt; if (f.k === 'spark') { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 9 * dt; } return f.t < (f.k === 'eq' ? 1.6 : 1.1); });
  if (courtFx) { courtFx.t += dt; if (courtFx.t > 3) courtFx = null; }
  if (overlay || paused) return;
  var r = curRoom();
  if (r && r.anim) { r.anim.t += dt; if (r.anim.t > 2.5) r.anim = null; }
  if (r && r.drop) { r.drop.t -= dt; if (r.drop.t <= 0) r.drop = null; }
  if (r && r.lightT != null && r.lightT < 1) r.lightT = Math.min(1, r.lightT + dt * 0.9);
  if (demo) { stepDemo(dt); return; }
  if (r && r.guide) { var s = r.guide.steps[r.guide.i]; if (s && s.auto) { r.guide.t += dt; if (r.guide.t >= s.auto) { r.guide.t = 0; r.guide.i++; renderGuide(r); guideCheck(r); } } }
  if (hold && have.gear && scene === 'wing' && wing.id === 'A') { hold.t -= dt; if (hold.t <= 0) { hold.t = 0.16; if (hold.obj) { if (near(hold.obj) && r) GA.crank(r, hold.obj.id, false); } else act(hold.alt, true); } }
  var vx = 0, vy = 0; if (keys.l) vx--; if (keys.r) vx++; if (keys.u) vy--; if (keys.d) vy++; if (padDir) { vx = padDir[0]; vy = padDir[1]; }
  var sp = speed() * dt;
  if (vx || vy) { var n = Math.hypot(vx, vy); move(vx / n * sp, vy / n * sp); if (vx) hero.dir = vx > 0 ? 1 : -1; }
  else if (path) { var p = path[0], dx = p[0] - hero.x, dy = p[1] - hero.y, d = Math.hypot(dx, dy); if (d <= sp) { hero.x = p[0]; hero.y = p[1]; path.shift(); hero.step += dt; if (!path.length) arrive(); } else { var ox = hero.x, oy = hero.y; move(dx / d * sp, dy / d * sp); if (dx) hero.dir = dx > 0 ? 1 : -1; if (Math.abs(hero.x - ox) + Math.abs(hero.y - oy) < 1e-4) path = null; } }
  var tx = Math.floor(hero.x), ty = Math.floor(hero.y), id = tx + ',' + ty;
  if (id !== prevTile) { prevTile = id; onTile(tx, ty); }
  r = curRoom();
  if (scene === 'wing' && r && !r.started) enterRoom(r);
  if (scene === 'wing' || scene === 'court') { var base = scene === 'wing' ? Math.floor(hero.x / RW) * RW : 0, cw = scene === 'wing' ? roomAt(Math.floor(hero.x)) : null, want = VW >= RW || (cw && !cw.open && cw.kind !== 'crest') ? base : Math.max(base, Math.min(base + RW - VW, hero.x - VW / 2));   /* phone: still while he works (all of the machine is in columns 0-11); it follows him to the open door */ camX += (want - camX) * Math.min(1, dt * 7); if (Math.abs(want - camX) < 0.01) camX = want; camStill = camX === want; }
  if (scene === 'wing' && wing.id === 'C' && r) { if (r.guide) guideCheck(r); railPad(); }
  if (scene === 'wing' && r && r.item && !r.open && !nudged && now - lastInput > 25) { nudged = true; say('Take your time. ' + esc(r.guide ? 'Follow the step that is lit.' : GG(r).sub(r.item)), '', 6000); }
}
function move(dx, dy) { var rad = 0.3; if (!hit(hero.x + dx, hero.y, rad)) hero.x += dx; if (!hit(hero.x, hero.y + dy, rad)) hero.y += dy; hero.step += Math.hypot(dx, dy) / 4.6; }
function onTile(tx, ty) { var k = tile(tx, ty);
  if (scene === 'court' && k === 8) { var id = ['A', 'B', 'C'].filter(function (i) { return DEFS[i].col === tx; })[0]; path = null; keys = {}; hush(); buildWing(id); return; }
  if (scene === 'court' && k === 10) { path = null; hero.y = 7.5; hall(); return; }
  if (scene === 'wing' && k === 9) { var wid = wing.id; path = null; keys = {}; buildCourt(); hero.x = DEFS[wid].col + 0.5; hero.y = 1.5; return; }
  if (scene === 'wing') { var r = roomAt(tx); if (r && r.item && GG(r).step) GG(r).step(r, tx - r.x0, ty); } }

function draw() {
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.fillStyle = '#0d0a08'; ctx.fillRect(0, 0, W, H); if (!map) return;
  var S = T * SC, P = function (x) { return OX + (x - camX) * S; }, Q = function (y) { return OY + y * S; };
  var x0 = Math.max(0, Math.floor(camX) - 1), x1 = Math.min(map.w - 1, Math.ceil(camX + VW) + 1);
  ctx.save(); ctx.beginPath(); ctx.rect(OX, OY, RW * S, RH * S); ctx.clip();
  var water = scene === 'court' && stats.done.C;
  for (var x = x0; x <= x1; x++) for (var y = 0; y < RH; y++) { var k = tile(x, y), px = P(x), py = Q(y), r = roomAt(x);
    if (k === 1) { ctx.fillStyle = '#3d332c'; ctx.fillRect(px, py, S + 0.5, S + 0.5); ctx.fillStyle = '#4c4037'; ctx.fillRect(px, py, S + 0.5, S * 0.22); ctx.strokeStyle = '#2a221d'; ctx.lineWidth = 1; ctx.strokeRect(px + 0.5, py + 0.5, S - 1, S - 1); continue; }
    if (k === 2 && water) k = 3;
    if (k === 2) { var gr = ctx.createLinearGradient(0, py, 0, py + S); gr.addColorStop(0, '#060404'); gr.addColorStop(1, '#120d0a'); ctx.fillStyle = gr; ctx.fillRect(px, py, S + 0.5, S + 0.5); if (scene === 'court') { ctx.fillStyle = '#3a2f27'; ctx.fillRect(px, py, S + 0.5, S * 0.12); } }
    else if (k === 3 || k === 7) { ctx.fillStyle = '#1d3b52'; ctx.fillRect(px, py, S + 0.5, S + 0.5); ctx.strokeStyle = '#3f6f8f'; ctx.lineWidth = 1.5; ctx.beginPath(); var wv = Math.sin(now * 2 + x + y) * 0.06 * S; ctx.moveTo(px + 0.1 * S, py + 0.5 * S + wv); ctx.quadraticCurveTo(px + 0.5 * S, py + 0.35 * S - wv, px + 0.9 * S, py + 0.5 * S + wv); ctx.stroke(); }
    else { var h = ((x * 73856093) ^ (y * 19349663)) >>> 0; ctx.fillStyle = (h % 3 === 0) ? '#6f6256' : (h % 3 === 1) ? '#695c51' : '#74675a'; ctx.fillRect(px, py, S + 0.5, S + 0.5); ctx.strokeStyle = '#584c42'; ctx.lineWidth = 1; ctx.strokeRect(px + 0.5, py + 0.5, S - 1, S - 1);
      if (scene === 'court' && !stats.done.A && h % 7 === 0) { ctx.strokeStyle = '#3e352e'; ctx.beginPath(); ctx.moveTo(px + 0.2 * S, py + 0.3 * S); ctx.lineTo(px + 0.5 * S, py + 0.55 * S); ctx.lineTo(px + 0.7 * S, py + 0.5 * S); ctx.stroke(); } }
    if (k === 8) { ctx.fillStyle = '#1a1410'; ctx.fillRect(px + 0.08 * S, py, S * 0.84, S); ctx.fillStyle = DEFS[['A', 'B', 'C'].filter(function (i) { return DEFS[i].col === x; })[0]].color; ctx.fillRect(px + 0.08 * S, py + S * 0.85, S * 0.84, S * 0.15); }
    if (k === 9) { ctx.fillStyle = '#1a1410'; ctx.fillRect(px, py + 0.08 * S, S * 0.4, S * 0.84); }
    if (k === 4 && !(r && r.open) && !(scene === 'wing' && wing.id === 'A')) { ctx.fillStyle = '#5a4434'; ctx.fillRect(px + 0.1 * S, py, S * 0.8, S); ctx.strokeStyle = '#2e2119'; ctx.strokeRect(px + 0.1 * S, py, S * 0.8, S); ctx.fillStyle = '#c9a45a'; ctx.beginPath(); ctx.arc(px + 0.3 * S, py + 0.5 * S, 0.06 * S, 0, 7); ctx.fill(); } }
  if (scene === 'court') drawCourt(P, Q, S);
  if (scene === 'wing') map.rooms.forEach(function (r) { if (r.x0 + RW < x0 || r.x0 > x1) return;
    drawTorch(P(r.x0 + 6.5), Q(0.55), S, !!r.torch || r.kind === 'crest', r.torch === 'gold'); drawTorch(P(r.x0 + 1.5), Q(0.55), S, true, false);
    if (r.kind === 'crest') drawCrest(r, P, Q, S); else if (r.started && r.item) GG(r).draw(r, P, Q, S);
    if (r.kind === 'rapid' && r.started) label('CHAZARA HALL', P(r.x0 + 1.2), Q(8.5), S * 0.28, '#c9bfa8', 'left'); });
  if (npc.show) person(P(npc.x), Q(npc.y), S, { coat: '#3a3029', beard: true, hat: true, step: npc.step, dir: 1, bag: npc.bag });
  person(P(hero.x), Q(hero.y), S, { coat: '#2f6f7a', lamp: true, step: hero.step, dir: hero.dir, bag: hero.bag, boots: have.boots, satchel: have.satchel });
  if (scene === 'wing') darkness(P, Q, S, x0, x1);
  if (scene === 'wing' && VW < RW) { var cr = curRoom(); if (cr && cr.open && cr.x0 + 14 >= camX + VW - 0.2) {   /* phone: the open door is past the edge: a gold arrow points to it */
    var ex = OX + VW * S - 0.55 * S, ey = Q(4.5), pu = 0.08 * S * Math.sin(now * 6); ctx.fillStyle = '#f3c95a'; ctx.beginPath(); ctx.moveTo(ex + 0.4 * S + pu, ey); ctx.lineTo(ex - 0.15 * S + pu, ey - 0.42 * S); ctx.lineTo(ex - 0.15 * S + pu, ey + 0.42 * S); ctx.closePath(); ctx.fill(); } }
  if (scene === 'wing') map.rooms.forEach(function (r) { if (r.started && r.item && !r.open && r.kind !== 'crest' && r.x0 + RW >= x0 && r.x0 <= x1) { var g = GG(r); plaque(P(r.x0 + g.plaqueX), Q(0.08), g.plaqueW * S, 0.82 * S, g.plaque(r)); } });
  fx.forEach(function (f) { if (f.k === 'spark') { ctx.fillStyle = 'rgba(255,226,138,' + (1 - f.t) + ')'; ctx.fillRect(P(f.x), Q(f.y), 0.09 * S, 0.09 * S); }
    if (f.k === 'slide') { ctx.strokeStyle = 'rgba(127,208,224,' + (1 - f.t) + ')'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(P(f.x), Q(RY), (0.2 + f.t) * S, 0, 7); ctx.stroke(); }
    if (f.k === 'eq') { ctx.strokeStyle = 'rgba(243,201,90,' + (1 - f.t / 1.6) + ')'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(P(hero.x), Q(hero.y), (0.3 + f.t * 1.4) * S, 0, 7); ctx.stroke(); }
    if (f.k === 'tick') { label('✓', P(hero.x), Q(hero.y - 0.9 - f.t), S * 0.45, 'rgba(155,211,106,' + (1 - f.t) + ')'); } });
  var o = scene === 'wing' && !demo && nearObj(); if (o && !overlay) { var r2 = curRoom(); if (!(r2 && r2.open && o.id !== 'crest')) { ctx.font = '700 ' + Math.max(11, S * 0.26) + 'px system-ui'; var t = 'Use: ' + o.label, tw = ctx.measureText(t).width + 12; var bx = Math.min(OX + RW * S - tw - 4, Math.max(OX + 4, P(o.x + 0.5) - tw / 2)), by = Q(o.y) - S * 0.45; ctx.fillStyle = '#1d1714e6'; ctx.fillRect(bx, by - S * 0.2, tw, S * 0.4); label(t, bx + tw / 2, by, S * 0.26, '#f3c95a'); } }
  ctx.restore();
}
/* an unlit room is dim except near his lantern and the torches; when its machine works, the light floods in */
function darkness(P, Q, S, x0, x1) { var dim = map.rooms.filter(function (r) { return r.kind !== 'crest' && r.x0 + RW >= x0 && r.x0 <= x1 && (!r.open || (r.lightT != null && r.lightT < 1)); }); if (!dim.length) return;
  dctx.setTransform(DPR, 0, 0, DPR, 0, 0); dctx.clearRect(0, 0, W, H); dctx.globalCompositeOperation = 'source-over';
  dim.forEach(function (r) { dctx.fillStyle = 'rgba(6,4,3,' + (0.55 * (r.open ? 1 - (r.lightT || 0) : 1)) + ')'; dctx.fillRect(P(r.x0), Q(0), RW * S, RH * S); });
  dctx.globalCompositeOperation = 'destination-out';
  function hole(x, y, rad) { var g = dctx.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); dctx.fillStyle = g; dctx.beginPath(); dctx.arc(x, y, rad, 0, 7); dctx.fill(); }
  hole(P(hero.x), Q(hero.y), 3.4 * S); if (npc.show) hole(P(npc.x), Q(npc.y), 2.2 * S);
  dim.forEach(function (r) { hole(P(r.x0 + 1.5), Q(0.7), 1.8 * S); if (r.torch) hole(P(r.x0 + 6.5), Q(0.7), 1.8 * S);
    (r.started && r.objs || []).forEach(function (o) { if (o.id === 'shelf' || o.id === 'wheel' || o.id === 'lever') hole(P(o.x + 0.5), Q(o.y + 0.3), 1.25 * S); }); });   /* proof 5: a lamp over each shelf, the wheel and the lever */
  dctx.globalCompositeOperation = 'source-over'; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(dk, 0, 0); ctx.restore(); }
function drawCourt(P, Q, S) {
  ['A', 'B', 'C'].forEach(function (id) { var d = DEFS[id], x = P(d.col + 0.5), w = WINGS[id], lit = w ? w.rooms ? w.rooms.filter(function (r) { return r.kind !== 'crest' && r.open; }).length : 0 : 0;
    label(d.name, x, Q(1.3), S * 0.3, '#f4efe3', 'center', S * 3.8); label(S < 34 ? d.grade : d.grade + ' · ' + d.skill, x, Q(1.68), S * 0.22, '#c9bfa8', 'center', S * 3.8);
    for (var i = 0; i < 6; i++) { ctx.fillStyle = stats.done[id] || i < lit ? '#ffd36b' : '#3a312b'; ctx.beginPath(); ctx.arc(x + (i - 2.5) * 0.22 * S, Q(2.05), 0.07 * S, 0, 7); ctx.fill(); }
    drawTorch(x - 0.75 * S, Q(0.6), S, true, !!stats.done[id]); drawTorch(x + 0.75 * S, Q(0.6), S, true, !!stats.done[id]); });
  /* the fountain: dry until the Drawbridge Tower brings the water back */
  var fxp = P(7.5), fyp = Q(4.5); ctx.fillStyle = '#4c4037'; ctx.beginPath(); ctx.arc(fxp, fyp, 0.48 * S, 0, 7); ctx.fill(); ctx.fillStyle = stats.done.C ? '#2f6c90' : '#2a221d'; ctx.beginPath(); ctx.arc(fxp, fyp, 0.36 * S, 0, 7); ctx.fill();
  if (stats.done.C) for (var j = 0; j < 6; j++) { var a = now * 3 + j, rr = 0.1 + ((now * 0.8 + j / 6) % 1) * 0.3; ctx.fillStyle = 'rgba(190,230,255,' + (1 - rr / 0.4) + ')'; ctx.beginPath(); ctx.arc(fxp + Math.cos(a) * rr * S, fyp + Math.sin(a) * rr * S - 0.1 * S, 0.05 * S, 0, 7); ctx.fill(); }
  /* the bridge over the channel: the Rune Bridge's work */
  if (stats.done.B) { ctx.fillStyle = '#9a958c'; ctx.fillRect(P(7), Q(6), S, S); ctx.strokeStyle = '#d8d2c4'; ctx.lineWidth = 2; ctx.strokeRect(P(7) + 1, Q(6) + 1, S - 2, S - 2); }
  /* the Great Hall gate: the Gate Wing's work */
  var gx = P(7), gy = Q(8); ctx.fillStyle = stats.done.A ? '#1a1410' : '#2a221d'; ctx.fillRect(gx, gy, S, S); if (!stats.done.A) drawGate({ open: false }, gx, gy, S);
  label('GREAT HALL', P(7.5), Q(7.75), S * 0.24, stats.done.A && stats.done.B && stats.done.C ? '#f3c95a' : '#8b7d6a');
  if (courtFx) { var cx = courtFx.id === 'A' ? P(7.5) : courtFx.id === 'B' ? P(7.5) : P(7.5), cy = courtFx.id === 'A' ? Q(8.5) : courtFx.id === 'B' ? Q(6.5) : Q(4.5); ctx.strokeStyle = 'rgba(243,201,90,' + (1 - courtFx.t / 3) + ')'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, (0.6 + courtFx.t) * S, 0, 7); ctx.stroke(); }
}
function drawCrest(r, P, Q, S) { var x = P(r.x0 + 7.5), y = Q(4.5), c = wing.def.color, open = wing.done;
  ctx.fillStyle = '#6b4a2a'; ctx.fillRect(x - 0.45 * S, y - 0.2 * S, 0.9 * S, 0.6 * S); ctx.strokeStyle = '#c9a45a'; ctx.lineWidth = 2; ctx.strokeRect(x - 0.45 * S, y - 0.2 * S, 0.9 * S, 0.6 * S);
  ctx.fillStyle = '#7d5833'; if (open) ctx.fillRect(x - 0.45 * S, y - 0.55 * S, 0.9 * S, 0.2 * S); else ctx.fillRect(x - 0.45 * S, y - 0.35 * S, 0.9 * S, 0.2 * S);
  ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y + 0.08 * S, 0.12 * S, 0, 7); ctx.fill();
  var lit = wing.log.filter(function (l) { return l.first; }).length; for (var i = 0; i < Math.min(12, lit); i++) drawTorch(P(r.x0 + 2 + i), Q(7.6), S * 0.7, true, true); }
var FT = [];   /* 092: the last 3000 frame times, for the QA script */
function frame(t) { if (last) { FT.push(t - last); if (FT.length > 3000) FT.shift(); } duck(); var dt = Math.min(0.05, (t - last) / 1000 || 0); last = t; now = t / 1000; if (!lastInput) lastInput = now; update(dt); draw(); requestAnimationFrame(frame); }

/* ---------------- for the private QA scripts only: read the state, never change it ---------------- */
window.CASTLE = {
  snap: function () { var r = curRoom(); return { scene: scene, wing: wing && wing.id, room: r ? r.i : null, kind: r && r.kind, mode: r && r.mode, open: !!(r && r.open), busy: !!(r && r.busy), demo: !!demo, paused: paused, overlay: overlay,
    hero: { x: hero.x, y: hero.y, bag: hero.bag.map(function (t) { return t.tok; }) }, item: r && r.item ? { lv: r.item.lv, i: r.item.i, d: r.item.d, word: r.item.it && r.item.it.word } : null,
    tries: r && r.tries, helped: !!(r && r.helped), guide: r && r.guide ? { i: r.guide.i, n: r.guide.steps.length } : null, rapidDone: r && r.rapidDone || 0, beams: r && r.beams, stones: r && r.stones, anchor: r && r.anchor,
    heroK: r && wing && wing.id === 'C' && r.item ? GC.heroK(r) : null, planks: r && r.planks ? r.planks.map(function (p) { return p && p.tok; }) : null,
    tiles: r && r.tiles ? r.tiles.map(function (t) { return { tok: t.tok, x: t.x, y: t.y, state: t.state }; }) : null, keys: stats.keys, have: Object.assign({}, have), log: wing ? wing.log.slice() : [],
    tilePx: T * SC, vw: VW, crests: Object.assign({}, stats.crests), done: Object.assign({}, stats.done), hall: !!stats.hall, x0: r ? r.x0 : 0, camStill: camStill,
    railN: r && r.item && wing && wing.id === 'C' ? GC.n(r.item) : null, line: r && r.item && r.item.it && r.item.it.line ? r.item.it.line : null, gates: r && r.item && r.item.it && r.item.it.gates ? r.item.it.gates : null, from: r && r.item && r.item.it ? r.item.it.from : null }; },
  toClient: function (x, y) { var b = cv.getBoundingClientRect(); return { x: b.left + OX + (x - camX) * T * SC, y: b.top + OY + y * T * SC }; },
  railX: function (k) { return GC.tx(curRoom(), k); }, toks: toks,
  perf: function (reset) { if (reset) { FT.length = 0; return null; } var a = FT.slice().sort(function (x, y) { return x - y; }), n = a.length, sum = a.reduce(function (s, v) { return s + v; }, 0); return { n: n, avgMs: n ? sum / n : 0, p95Ms: n ? a[Math.floor(n * 0.95)] : 0, maxMs: n ? a[n - 1] : 0, fps: n ? 1000 * n / sum : 0 }; },
  lock: function () { var r = curRoom(); return r && GG(r) === GL ? { n: r.n, d: r.d, target: GL.target(r.item), objs: r.objs } : null; },
  lib: function () { var r = curRoom(); return r && GG(r) === GS ? { slv: r.slv, shelves: r.objs.filter(function (o) { return o.id === 'shelf'; }), scroll: r.tiles && r.tiles[0], face: GS.face(r), gs: r.gs, placed: r.placed.slice(), mode: r.mode } : null; },
  sound: function () { return { on: soundOn, music: !!music, musicVol: music ? music.volume : 0 }; }
};
resize(); title(); requestAnimationFrame(frame);
})();
