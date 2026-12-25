/* v2/app/lab/castle-puzzle/castle.js: THE CASTLE OF KEYS, private proof 1 (seat G-CASTLE-PUZZLE, GAMES-2-REBUILD.md Dec24 22:18 ET,
   "Castle Rescue / Puzzle Adventure"). A top-down castle: he walks through connected rooms and works the machinery with the skill.
   The skill IS the move, and the banks judge every answer (the page never decides right or wrong):
     The Gate Wing (Grade 1)       YARDBANK A2 tens and ones (review K2 teens, A1 one more / ten more): crank beams of ten and
                                   single stones onto the gate lift, then step on the plate; the lift raises the portcullis only
                                   when it holds the number.
     The Rune Bridge (Grade 2)     SNOWBANK WS22 oi / oy (review WS21 ou / ow) spelling items: carry sound blocks onto the bridge,
                                   one block per sound, left to right; the bridge holds only when it spells the word.
     The Drawbridge Tower (Gr. 4)  RIVERBANK W4 add and take away fractions (review W1 equal fractions), the 'spot' items: walk the
                                   marked rail, drop the anchor at the number, pull the lever; the drawbridge reaches only from there.
   Each wing: a worked example by the Steward, then his own turn, four puzzle rooms, a fast chazara hall, and the crest room.
   A miss says what he did and how to fix it; a second miss (or "Show me") shows the whole way and then gives him a NEW one, so
   help never counts as mastery. Nothing moves or counts while he is idle or paused. No server, no money, no saving. */
(function () {
'use strict';
var T = 48, RW = 15, RH = 9;
function $(id) { return document.getElementById(id); }
var cv = $('cv'), ctx = cv.getContext('2d');
var W = 0, H = 0, DPR = 1, SC = 1, OX = 0, OY = 0, VC = 15;
function resize() {
  var r = cv.getBoundingClientRect(); DPR = Math.min(window.devicePixelRatio || 1, 2); W = r.width; H = r.height;
  cv.width = Math.max(1, Math.round(W * DPR)); cv.height = Math.max(1, Math.round(H * DPR));
  SC = Math.min(W / (RW * T), H / (RH * T));
  VC = W / (T * SC); OX = VC >= RW ? (W - RW * T * SC) / 2 : 0; OY = (H - RH * T * SC) / 2;
}
window.addEventListener('resize', resize);
function rnd(n) { return Math.floor(Math.random() * n); }
function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

/* ---------------- talking ---------------- */
var sayT = 0;
function say(html, cls, ms) { var e = $('say'); e.innerHTML = html; e.className = 'say on' + (cls ? ' ' + cls : ''); sayT = ms || 0; }
function hush() { $('say').className = 'say'; sayT = 0; }
var voiceOK = false;
function checkVoice() { try { voiceOK = !!(window.speechSynthesis && speechSynthesis.getVoices().length); } catch (e) { voiceOK = false; } }
checkVoice(); try { if (window.speechSynthesis) speechSynthesis.onvoiceschanged = checkVoice; } catch (e) {}
function speak(t) { if (!voiceOK) return false; try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.rate = 0.85; speechSynthesis.speak(u); return true; } catch (e) { return false; } }

/* ---------------- the banks: item pools ---------------- */
function range(n) { var o = []; for (var i = 0; i < n; i++) o.push(i); return o; }
var POOL = {};
function pool(key, make) { if (!POOL[key]) POOL[key] = { all: make(), left: [] }; var p = POOL[key]; if (!p.left.length) p.left = shuffle(p.all.slice()); return p.left.pop(); }
function yardPool(lv, keep) { return function () { var l = YARDBANK.level(lv); return range(l.count).filter(function (i) { return keep(YARDBANK.item(lv, i).d); }); }; }
function snowPool(lv) { return function () { var L = SNOWBANK.level(lv); return range(L.items.length).filter(function (i) { return L.items[i][0] === 'spell'; }); }; }
function riverPool(lv) { return function () { var L = RIVERBANK.level(lv); return range(L.items.length).filter(function (i) { return L.items[i].kind === 'spot'; }); }; }

/* ---------------- the map ---------------- */
/* tiles: 0 floor, 1 wall, 2 chasm, 3 water, 4 door (shut until its room is solved), 5 plate, 7 drawbridge, 8 arch (courtyard), 9 way back */
var map = null, hero = { x: 7.5, y: 6.5, dir: 1, carry: null, step: 0 }, npc = { show: false, x: 0, y: 0, carry: null, step: 0 };
var scene = 'title', wing = null, camX = 0, paused = false, overlay = true, lastInput = 0, nudged = false, now = 0;
var stats = { keys: 0, crests: {} };
function mkMap(nRooms) { var w = nRooms * RW, t = new Uint8Array(w * RH); for (var x = 0; x < w; x++) for (var y = 0; y < RH; y++) { var lx = x % RW; t[y * w + x] = (lx === 0 || lx === RW - 1 || y === 0 || y === RH - 1) ? 1 : 0; } return { w: w, h: RH, t: t, rooms: [] }; }
function tile(x, y) { if (!map || x < 0 || y < 0 || x >= map.w || y >= map.h) return 1; return map.t[y * map.w + x]; }
function setT(x, y, v) { map.t[y * map.w + x] = v; }
function roomAt(x) { return map.rooms[Math.floor(x / RW)] || null; }
function solid(x, y) {
  var k = tile(x, y), r = roomAt(x);
  if (k === 2) return !(r && r.open && r.bridgeRow === y);
  if (k === 1 || k === 3) return true;
  if (k === 4) return !(r && r.open);
  if (k === 7) return !(r && r.open);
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

/* ---------------- the wings ---------------- */
var PLAN = ['demo', 'p', 'p', 'p', 'p', 'rapid', 'crest'];
var DEFS = {
  A: { id: 'A', name: 'The Gate Wing', grade: 'Grade 1', skill: 'Tens and ones', col: 3, color: '#d9a441', mainKind: 'main', items: { demo: 'm', p: ['m', 'r', 'm', 'm'], rapid: ['r', 'm', 'r', 'm'] } },
  B: { id: 'B', name: 'The Rune Bridge', grade: 'Grade 2', skill: 'Spell oi and oy', col: 7, color: '#7fb6d9', items: { demo: 'm', p: ['m', 'r', 'm', 'm'], rapid: ['r', 'm', 'r', 'm'] } },
  C: { id: 'C', name: 'The Drawbridge Tower', grade: 'Grade 4', skill: 'Fractions on a line', col: 11, color: '#9bd36a', items: { demo: 'm', p: ['m', 'r', 'm', 'm'], rapid: ['r', 'm', 'r', 'm'] } }
};
var WINGS = {};

/* ===== Wing A: the gate lift (YARDBANK) ===== */
var GA = {
  hint: 'Tens crank: one beam of 10. Ones crank: one stone. Then step on the gold plate.',
  pick: function (which) {
    if (which === 'm') { var i = pool('A2', yardPool('A2', function (d) { return d.length === 1 && d[0] >= 21; })); return { lv: 'A2', i: i, d: YARDBANK.item('A2', i).d }; }
    if (rnd(2)) { var k = pool('K2', yardPool('K2', function (d) { return d.length === 1; })); return { lv: 'K2', i: k, d: YARDBANK.item('K2', k).d }; }
    var j = pool('A1', yardPool('A1', function (d) { return d[0] >= 12 && d[0] <= 99 && (d[1] === 1 || d[1] === 10); })); return { lv: 'A1', i: j, d: YARDBANK.item('A1', j).d };
  },
  jump: function (it) { return it.d.length > 1 && it.lv === 'A1'; },
  goal: function (it) { return it.d[0] + (GA.jump(it) ? it.d[1] : 0); },   /* for the Steward's worked example only; the judge decides */
  ask: function (it) { return GA.jump(it) ? 'The lift holds ' + it.d[0] + '. Make it ' + it.d[1] + ' more.' : 'Load the lift with ' + it.d[0] + '.'; },
  sub: function (it) { return GA.jump(it) ? (it.d[1] === 10 ? 'Ten more: think which crank.' : 'One more: think which crank.') + ' Then step on the plate.' : GA.hint; },
  layout: function (r) { var x0 = r.x0; setT(x0 + 12, 4, 5); setT(x0 + RW - 1, 4, 4);
    r.objs = [{ id: 'tens', x: x0 + 3, y: 2, solid: true, label: 'Turn the tens crank' }, { id: 'ones', x: x0 + 3, y: 6, solid: true, label: 'Turn the ones crank' }];
    r.block = function (lx, y) { return lx >= 8 && lx <= 10 && y >= 3 && y <= 5; }; },
  begin: function (r) { r.beams = 0; r.stones = 0; if (GA.jump(r.item)) { r.beams = Math.floor(r.item.d[0] / 10); r.stones = r.item.d[0] % 10; } r.base = [r.beams, r.stones]; },
  crank: function (r, id, alt) { if (r.busy) return;
    if (id === 'tens') { if (alt) { if (r.beams > 0) r.beams--; } else if (r.beams < 15) r.beams++; }
    else { if (alt) { if (r.stones > 0) r.stones--; } else if (r.stones < 19) r.stones++; }
    r.drop = { k: id, t: 0.35 }; },
  onPlate: function (r) { return Math.floor(hero.x) === r.x0 + 12 && Math.floor(hero.y) === 4; },
  use: function (r, o, alt) { if (!alt && GA.onPlate(r)) { GA.step(r, 12, 4); return true; } if (o && (o.id === 'tens' || o.id === 'ones')) { GA.crank(r, o.id, alt); return true; } return false; },
  tap: function (r, tx, ty) { var lx = tx - r.x0;
    var o = r.objs.filter(function (b) { return b.x === tx && b.y === ty; })[0];
    if (o) { if (near(o)) GA.crank(r, o.id, false); else walkTo(nextTo(o.x, o.y), function () { GA.crank(r, o.id, false); }); return true; }
    if (lx === 12 && ty === 4) { if (GA.onPlate(r)) GA.step(r, 12, 4); else walkTo([[tx, ty]]); return true; }
    return false; },
  step: function (r, lx, y) { if (lx === 12 && y === 4 && !r.open && !r.busy && !demo) { if (!r.beams && !r.stones) say('Load the lift first: turn a crank.', 'miss', 2200); else submit(r, String(r.beams * 10 + r.stones)); } },
  judge: function (it, s) { return YARDBANK.judge(it.lv, it.i, s); },
  good: function (r) { r.anim = { k: 'rise', t: 0 }; },
  miss: function (r, j) { r.anim = { k: 'jam', t: 0 }; r.busy = true; setTimeout(function () { r.busy = !!r.helpPending; }, 900); var t = r.beams * 10 + r.stones, it = r.item;
    var s = 'Your lift holds <b>' + r.beams + ' ten' + (r.beams === 1 ? '' : 's') + ' and ' + r.stones + ' one' + (r.stones === 1 ? '' : 's') + '</b>. That is ' + t + '. ';
    if (GA.jump(it)) s += it.d[1] === 10 ? '10 more means one more <b>beam</b>. The stones stay the same.' : '1 more means one more <b>stone</b>.';
    else s += 'In <b>' + it.d[0] + '</b>, the first digit says how many beams of ten. The last digit says how many stones.';
    return s; },
  demo: function (r, it) { var g = GA.goal(it), b = Math.floor(g / 10), s = g % 10, x0 = r.x0, st = [], jump = GA.jump(it);
    st.push({ act: function () { GA.begin(r); } });
    if (jump) { st.push({ say: '<b>Watch me.</b> The lift holds ' + it.d[0] + '. ' + (it.d[1] === 10 ? 'Ten more is one more beam.' : 'One more is one more stone.') });
      var tens = it.d[1] === 10; st.push({ walk: [x0 + 4.5, 4.5] }, { walk: [x0 + 4.5, tens ? 2.5 : 6.5] }, { wait: 0.3 }, { act: function () { GA.crank(r, tens ? 'tens' : 'ones', false); } }, { wait: 0.5 });
      st.push({ say: (tens ? 'One more beam: ' : 'One more stone: ') + '<b>' + g + '</b>.' }); }
    else { st.push({ say: '<b>Watch me.</b> ' + g + ' is <b>' + b + ' tens</b> and <b>' + s + ' ones</b>.' }, { walk: [x0 + 4.5, 4.5] }, { walk: [x0 + 4.5, 2.5] });
      for (var i = 1; i <= b; i++) (function (i) { st.push({ act: function () { GA.crank(r, 'tens', false); say('<b>' + i + '0</b>' + (i === b ? ': ' + b + ' tens.' : '')); } }, { wait: 0.32 }); })(i);
      st.push({ walk: [x0 + 4.5, 6.5] });
      for (var k = 1; k <= s; k++) (function (k) { st.push({ act: function () { GA.crank(r, 'ones', false); say('<b>' + (b * 10 + k) + '</b>' + (k === s ? ': ' + b + ' tens and ' + s + ' ones.' : '')); } }, { wait: 0.32 }); })(k); }
    st.push({ walk: [x0 + 6.5, 6.5] }, { walk: [x0 + 12.5, 6.5] }, { walk: [x0 + 12.5, 4.5] }, { act: function () { r.anim = { k: 'show', t: 0 }; say('The lift holds <b>' + g + '</b>. The gate goes up.', 'good'); } }, { wait: 1.4 });
    return st; },
  draw: function (r, P, Q, S) {
    var x0 = r.x0, lx = P(x0 + 8), ly = Q(3), lw = 3 * S, lh = 3 * S, sink = 0;
    if (r.anim && (r.anim.k === 'rise' || r.anim.k === 'show')) sink = Math.min(1, r.anim.t / 0.8) * 0.12 * S;
    if (r.open && (!r.anim || r.anim.k !== 'show')) sink = 0.12 * S;
    /* the lift: a pit with chains and a stone platform */
    ctx.fillStyle = '#1b1512'; ctx.fillRect(lx, ly, lw, lh);
    ctx.fillStyle = '#6b5a4b'; ctx.fillRect(lx + 0.1 * S, ly + 0.1 * S + sink, lw - 0.2 * S, lh - 0.2 * S);
    ctx.strokeStyle = '#a58c6f'; ctx.lineWidth = Math.max(1, S * 0.04); ctx.strokeRect(lx + 0.1 * S, ly + 0.1 * S + sink, lw - 0.2 * S, lh - 0.2 * S);
    ctx.strokeStyle = '#8f8a84'; ctx.setLineDash([S * 0.08, S * 0.06]); [[0.15, 0.15], [2.85, 0.15]].forEach(function (c) { ctx.beginPath(); ctx.moveTo(lx + c[0] * S, ly); ctx.lineTo(lx + c[0] * S, ly - 0.6 * S); ctx.stroke(); }); ctx.setLineDash([]);
    /* beams: rods of ten little blocks, in one row; stones: two rows of up to ten, a gap after five */
    var bw = Math.min(0.17 * S, (lw - 0.4 * S) / Math.max(10, r.beams || 1)), bx = lx + 0.25 * S, by = ly + 0.25 * S + sink, cell = 1.3 * S / 10;
    for (var i = 0; i < (r.beams || 0); i++) { var fresh = r.drop && r.drop.k === 'tens' && i === r.beams - 1 ? (r.drop.t / 0.35) * 0.5 * S : 0;
      for (var c = 0; c < 10; c++) { ctx.fillStyle = c % 2 ? '#d9a441' : '#e8b955'; ctx.fillRect(bx + i * (bw + 0.03 * S), by + c * cell - fresh, bw, cell - 1); }
      ctx.strokeStyle = '#7a5a1d'; ctx.lineWidth = 1; ctx.strokeRect(bx + i * (bw + 0.03 * S), by - fresh, bw, cell * 10 - 1); }
    var ss = Math.min(0.2 * S, (lw - 0.6 * S) / 11), sy0 = ly + 1.85 * S + sink;
    for (var k = 0; k < (r.stones || 0); k++) { var row = Math.floor(k / 10), col = k % 10, fr = r.drop && r.drop.k === 'ones' && k === r.stones - 1 ? (r.drop.t / 0.35) * 0.5 * S : 0;
      var sx = lx + 0.25 * S + col * (ss + 0.04 * S) + (col >= 5 ? 0.12 * S : 0), sy = sy0 + row * (ss + 0.06 * S) - fr;
      ctx.fillStyle = '#b9c3cc'; ctx.fillRect(sx, sy, ss, ss); ctx.strokeStyle = '#59636c'; ctx.strokeRect(sx, sy, ss, ss); }
    /* the cranks */
    r.objs.forEach(function (o) { var cx = P(o.x + 0.5), cy = Q(o.y + 0.5), sp = (o.id === 'tens' ? 1 : -1) * (r.drop && r.drop.k === o.id ? r.drop.t * 9 : 0);
      ctx.fillStyle = '#3c312a'; ctx.beginPath(); ctx.arc(cx, cy, 0.42 * S, 0, 7); ctx.fill(); ctx.strokeStyle = '#a58c6f'; ctx.lineWidth = Math.max(2, S * 0.07); ctx.stroke();
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(sp); ctx.beginPath(); for (var a = 0; a < 4; a++) { ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a * Math.PI / 2) * 0.36 * S, Math.sin(a * Math.PI / 2) * 0.36 * S); } ctx.stroke(); ctx.restore();
      if (o.id === 'tens') { for (var c2 = 0; c2 < 5; c2++) { ctx.fillStyle = c2 % 2 ? '#d9a441' : '#e8b955'; ctx.fillRect(P(o.x + 1.05), Q(o.y + 0.1) + c2 * 0.16 * S, 0.14 * S, 0.15 * S); } label('10', P(o.x - 0.05), Q(o.y + 0.5), S * 0.3, '#f3c95a', 'right'); }
      else { ctx.fillStyle = '#b9c3cc'; ctx.fillRect(P(o.x + 1.05), Q(o.y + 0.38), 0.22 * S, 0.22 * S); label('1', P(o.x - 0.05), Q(o.y + 0.5), S * 0.3, '#dfe6ec', 'right'); } });
    /* the plate */
    ctx.fillStyle = r.open ? '#6f7d4a' : '#b8902f'; ctx.fillRect(P(x0 + 12) + 0.12 * S, Q(4) + 0.12 * S, 0.76 * S, 0.76 * S);
    /* the plaque over the gate: his number */
    if (r.item && !r.open) { var txt = GA.jump(r.item) ? '+' + r.item.d[1] : String(r.item.d[0]); plaque(P(x0 + 12.2), Q(0.08), 2.6 * S, 0.82 * S, txt); }
    drawGate(r, P(x0 + RW - 1), Q(4), S);
  }
};

/* ===== Wing B: the rune bridge (SNOWBANK) ===== */
var GR = ['tch', 'igh', 'sh', 'ch', 'th', 'wh', 'ph', 'ck', 'ng', 'nk', 'ou', 'ow', 'aw', 'oi', 'oy', 'oe', 'oa', 'ai', 'ay', 'ee', 'ea', 'ew', 'ue'];
function toks(w) { var o = [], i = 0; while (i < w.length) { var g = null; for (var k = 0; k < GR.length; k++) if (w.substr(i, GR[k].length) === GR[k]) { g = GR[k]; break; } if (!g) g = w[i]; o.push(g); i += g.length; } return o; }
var SPOTS = [[2, 2], [4, 1], [6, 2], [2, 6], [4, 7], [6, 6], [5, 4], [3, 4], [6, 4], [4, 3]];
var GB = {
  hint: 'Carry one block for each sound to the bridge, first sound first. Use picks up and puts down.',
  pick: function (which) { var lv = which === 'm' ? 'WS22' : 'WS21', i = pool(lv, snowPool(lv)); return { lv: lv, i: i, it: SNOWBANK.item(lv, i) }; },
  ask: function (it) { return voiceOK ? 'Build the word you hear.' : 'Build the word on the stone.'; },
  sub: function (it) { return voiceOK ? 'Ring the bell (or press Hear it) to hear it again. ' + GB.hint : 'Look at it well: it hides when you lift a block. ' + GB.hint; },
  layout: function (r) { var x0 = r.x0; for (var x = 8; x <= 12; x++) for (var y = 1; y < RH - 1; y++) setT(x0 + x, y, 2);
    r.objs = [{ id: 'bell', x: x0 + 1, y: 1, solid: true, label: 'Ring the bell to hear the word' }]; r.bridgeRow = 4; },
  begin: function (r) { var it = r.item.it, right = toks(it.word), set = {}, tiles = []; r.k = right.length; r.planks = []; for (var p = 0; p < r.k; p++) r.planks.push(null);
    var all = []; right.forEach(function (g) { all.push(g); }); it.gates.forEach(function (gw) { toks(gw).forEach(function (g) { if (right.indexOf(g) < 0 && !set[g]) { set[g] = 1; all.push(g); } }); });
    var spots = shuffle(SPOTS.slice()); r.tiles = all.map(function (g, i) { return { tok: g, x: r.x0 + spots[i][0], y: spots[i][1], home: [r.x0 + spots[i][0], spots[i][1]], state: 'floor' }; });
    r.showWord = !voiceOK; hero.carry = null; if (voiceOK) setTimeout(function () { if (r.item && r.item.it === it) speak(it.word); }, 450); },
  edge: function (who) { var lx = who.x - map.rooms[Math.floor(who.x / RW)].x0; return lx > 6.6 && lx < 8.05 && Math.abs(who.y - 4.5) < 1.3; },
  place: function (r, who) { var t = who.carry, n = r.planks.indexOf(null); if (!t || n < 0) return false; r.planks[n] = t; t.state = 'plank'; who.carry = null; r.drop = { n: n, t: 0.3 };
    if (r.planks.indexOf(null) < 0 && who === hero) { r.busy = true; setTimeout(function () { r.busy = false; if (!r.open && r.planks.indexOf(null) < 0) submit(r, r.planks.map(function (p) { return p.tok; }).join('')); }, 420); } return true; },
  take: function (r, who, t) { t.state = 'hand'; who.carry = t; if (who === hero && r.showWord) { r.showWord = false; } },
  use: function (r, o, alt) {
    if (o && o.id === 'bell') { if (!speak(r.item.it.word)) say('The bell is quiet on this computer. The word is on the stone.', '', 2000); return true; }
    if (r.busy || r.open) return false;
    if (alt) { if (!hero.carry && GB.edge(hero)) { for (var n = r.k - 1; n >= 0; n--) if (r.planks[n]) { var t = r.planks[n]; r.planks[n] = null; GB.take(r, hero, t); return true; } } if (hero.carry) { GB.drop(r); return true; } return false; }
    if (hero.carry) { if (GB.edge(hero)) return GB.place(r, hero); GB.drop(r); return true; }
    var best = null, bd = 1.05; r.tiles.forEach(function (t) { if (t.state !== 'floor') return; var d = Math.hypot(t.x + 0.5 - hero.x, t.y + 0.5 - hero.y); if (d < bd) { bd = d; best = t; } });
    if (best) { GB.take(r, hero, best); return true; } return false; },
  drop: function (r) { var t = hero.carry, tx = Math.floor(hero.x), ty = Math.floor(hero.y); if (!t) return;
    if (r.tiles.some(function (o) { return o.state === 'floor' && o.x === tx && o.y === ty; })) { tx = t.home[0]; ty = t.home[1]; }
    t.x = tx; t.y = ty; t.state = 'floor'; hero.carry = null; },
  tap: function (r, tx, ty) { var lx = tx - r.x0;
    if (lx === 1 && ty === 1) { walkTo(nextTo(tx, ty), function () { GB.use(r, r.objs[0]); }); return true; }
    var t = r.tiles.filter(function (o) { return o.state === 'floor' && o.x === tx && o.y === ty; })[0];
    if (t && !r.busy && !r.open) { if (hero.carry) { walkTo([[tx, ty]], function () { GB.drop(r); }); return true; }
      walkTo([[tx, ty]], function () { if (t.state === 'floor' && !hero.carry) GB.take(r, hero, t); }); return true; }
    if (lx >= 8 && lx <= 12 && !r.open && hero.carry) { walkTo([[r.x0 + 7, 4]], function () { GB.place(r, hero); }); return true; }
    return false; },
  judge: function (it, s) { return SNOWBANK.judge(it.lv, it.i, s); },
  good: function (r) { r.anim = { k: 'glow', t: 0 }; },
  miss: function (r, j) { var right = toks(j.right), built = r.planks.map(function (p) { return p ? p.tok : '?'; }), L = SNOWBANK.level(r.item.lv);
    var bad = []; built.forEach(function (g, i) { if (g !== right[i]) bad.push(i); });
    r.anim = { k: 'crack', t: 0, bad: bad };
    r.busy = true; setTimeout(function () { r.busy = !!r.helpPending; bad.forEach(function (i) { var t = r.planks[i]; if (t) { t.state = 'floor'; t.x = t.home[0]; t.y = t.home[1]; r.planks[i] = null; } }); }, 700);
    return 'You built <b>' + built.join('‑') + '</b>. The red block' + (bad.length > 1 ? 's do' : ' does') + ' not spell that sound. <b>' + esc(L.rule) + '</b> ' + esc(L.example || ''); },
  demo: function (r, it) { var right = toks(SNOWBANK.judge(it.lv, it.i, '').right), st = [], x0 = r.x0;
    st.push({ act: function () { r.planks.forEach(function (t, i) { if (t) { t.state = 'floor'; t.x = t.home[0]; t.y = t.home[1]; r.planks[i] = null; } }); if (hero.carry) GB.drop(r); r.showWord = true; } });
    st.push({ say: '<b>Watch me.</b> <b>' + esc(it.word) + '</b>: ' + right.length + ' sounds, so ' + right.length + ' blocks.' });
    var used = [];
    right.forEach(function (g, n) { var t = null; r.tiles.forEach(function (o) { if (!t && o.tok === g && used.indexOf(o) < 0) t = o; }); used.push(t);
      st.push({ walk: [t.home[0] + 0.5, t.home[1] + 0.5] }, { act: function () { t.x = t.home[0]; t.y = t.home[1]; GB.take(r, npc, t); say('Sound ' + (n + 1) + ': <b>' + g + '</b>' + (g.length > 1 ? ' (two letters, one sound)' : '')); } }, { walk: [x0 + 7.4, 4.5] }, { act: function () { GB.place(r, npc); } }); });
    st.push({ act: function () { r.anim = { k: 'glow', t: 0 }; say('<b>' + right.join('‑') + '</b> spells <b>' + esc(it.word) + '</b>. ' + esc(SNOWBANK.level(it.lv).rule), 'good'); } }, { wait: 1.8 });
    return st; },
  draw: function (r, P, Q, S) { var x0 = r.x0, cx = P(x0 + 8), cw = 5 * S, py = Q(4) + 0.08 * S, ph = 0.84 * S;
    /* the planks, k of them across the chasm */
    if (r.planks) { var pw = cw / r.k;
      r.planks.forEach(function (t, i) { var x = cx + i * pw;
        if (!t) { ctx.strokeStyle = '#6d5d4c88'; ctx.setLineDash([4, 4]); ctx.strokeRect(x + 3, py + 3, pw - 6, ph - 6); ctx.setLineDash([]); return; }
        var bad = r.anim && r.anim.k === 'crack' && r.anim.bad.indexOf(i) >= 0, fall = bad ? Math.max(0, r.anim.t - 0.35) * 2.2 * S : 0, lift = r.drop && r.drop.n === i ? r.drop.t * S : 0;
        var glow = (r.anim && r.anim.k === 'glow') || r.open;
        ctx.globalAlpha = bad ? Math.max(0, 1 - Math.max(0, r.anim.t - 0.35) * 2.5) : 1;
        ctx.fillStyle = bad ? '#b5483a' : glow ? '#e6c56b' : '#8c6d4f'; ctx.fillRect(x + 2, py + fall - lift, pw - 4, ph);
        ctx.strokeStyle = glow ? '#fff1b8' : '#3b2a1c'; ctx.lineWidth = 2; ctx.strokeRect(x + 2, py + fall - lift, pw - 4, ph);
        label(t.tok, x + pw / 2, py + ph / 2 + fall - lift, Math.min(ph * 0.55, pw * 0.42), bad ? '#fff' : '#1f150c'); ctx.globalAlpha = 1; }); }
    /* the blocks on the floor */
    (r.tiles || []).forEach(function (t) { if (t.state !== 'floor') return; block(P(t.x + 0.5), Q(t.y + 0.5), S, t.tok); });
    /* the bell */
    var b = r.objs[0], bx = P(b.x + 0.5), by = Q(b.y + 0.5); ctx.fillStyle = '#c99a3c'; ctx.beginPath(); ctx.moveTo(bx - 0.3 * S, by + 0.25 * S); ctx.quadraticCurveTo(bx - 0.28 * S, by - 0.35 * S, bx, by - 0.35 * S); ctx.quadraticCurveTo(bx + 0.28 * S, by - 0.35 * S, bx + 0.3 * S, by + 0.25 * S); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7a5a1d'; ctx.beginPath(); ctx.arc(bx, by + 0.3 * S, 0.07 * S, 0, 7); ctx.fill();
    /* the rune stone: the word, only when this computer cannot say it, until he lifts his first block */
    if (r.item && !r.open) plaque(P(x0 + 8.4), Q(0.08), 4.2 * S, 0.82 * S, r.showWord ? r.item.it.word : (voiceOK ? '♪  listen' : '…'));
  }
};
function block(x, y, S, tok) { var s = 0.7 * S; ctx.fillStyle = '#9a7a58'; ctx.fillRect(x - s / 2, y - s / 2, s, s); ctx.fillStyle = '#b48f68'; ctx.fillRect(x - s / 2, y - s / 2, s, s * 0.18); ctx.strokeStyle = '#3b2a1c'; ctx.lineWidth = 2; ctx.strokeRect(x - s / 2, y - s / 2, s, s); label(tok, x, y + s * 0.06, s * 0.5, '#1f150c'); }

/* ===== Wing C: the drawbridge (RIVERBANK) ===== */
var RX0 = 1.5, RX1 = 11.5, RY = 6.5;
function fracLabel(v) { if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v)); var q = Math.round(1 / v); return Math.abs(1 / q - v) < 1e-9 ? '1/' + q : String(+v.toFixed(3)); }
var GC = {
  hint: 'Walk along the rail and press Use to drop the anchor. Then pull the lever.',
  pick: function (which) { var lv = which === 'm' ? 'W4' : 'W1', i = pool(lv, riverPool(lv)); return { lv: lv, i: i, it: RIVERBANK.item(lv, i) }; },
  ask: function (it) { return it.it.t.replace(/^Steer to /, 'Set the anchor at '); },
  sub: function (it) { return (it.it.from ? 'The lamp on the rail marks ' + it.it.from.label + '. ' : '') + GC.hint; },
  n: function (it) { var L = it.it.line; return Math.round((L.hi - L.lo) / L.tick); },
  tx: function (r, k) { return r.x0 + RX0 + (RX1 - RX0) * k / GC.n(r.item); },
  snap: function (r, x) { var n = GC.n(r.item), k = Math.round((x - r.x0 - RX0) / (RX1 - RX0) * n); return Math.max(0, Math.min(n, k)); },
  val: function (r, k) { var L = r.item.it.line; return L.lo + k * L.tick; },
  key: function (r, k) { var v = GC.val(r, k), g = r.item.it.gates.filter(function (g) { return Math.abs(g.v - v) < 1e-7; })[0]; return g ? g.key : 'at ' + v.toFixed(5); },
  layout: function (r) { var x0 = r.x0; for (var y = 1; y < RH - 1; y++) { setT(x0 + 12, y, 3); setT(x0 + 13, y, 3); } setT(x0 + 12, 4, 7); setT(x0 + 13, 4, 7);
    r.objs = [{ id: 'lever', x: x0 + 11, y: 2, solid: true, label: 'Pull the lever' }]; },
  begin: function (r) { r.anchor = null; r.bridge = 0; },
  onRail: function (who) { var r = roomAt(who.x), lx = who.x - r.x0; return Math.abs(who.y - RY) < 0.6 && lx > RX0 - 0.45 && lx < RX1 + 0.45; },
  setAnchor: function (r, k) { r.anchor = k; r.drop = { t: 0.3 }; },
  use: function (r, o, alt) { if (r.open || r.busy) return false;
    if (alt) { if (r.anchor != null) { r.anchor = null; return true; } return false; }
    if (o && o.id === 'lever') { if (r.anchor == null) { say('Drop the anchor on the rail first.', 'miss', 2000); return true; } r.anim = { k: 'pull', t: 0 }; r.busy = true; setTimeout(function () { r.busy = false; submit(r, GC.key(r, r.anchor)); }, 380); return true; }
    if (GC.onRail(hero)) { GC.setAnchor(r, GC.snap(r, hero.x)); return true; }
    return false; },
  tap: function (r, tx, ty, px) { var lx = tx - r.x0;
    if (lx === 11 && ty === 2) { walkTo(nextTo(tx, ty), function () { GC.use(r, r.objs[0]); }); return true; }
    if (ty === 6 && lx >= 1 && lx <= 11 && !r.open) { var k = GC.snap(r, px); walkTo([[Math.floor(GC.tx(r, k)), 6]], function () { if (!r.open) GC.setAnchor(r, k); }, [GC.tx(r, k), RY]); return true; }
    return false; },
  judge: function (it, s) { return RIVERBANK.judge(it.lv, it.i, s); },
  good: function (r) { r.anim = { k: 'lower', t: 0 }; },
  miss: function (r, j) { var right = r.item.it.gates.filter(function (g) { return g.key === j.right; })[0], v = GC.val(r, r.anchor);
    r.anim = { k: 'short', t: 0, far: right && v > right.v }; r.busy = true; setTimeout(function () { r.busy = !!r.helpPending; }, 1200);
    var dir = right ? (v > right.v ? 'The anchor is <b>too far</b> along.' : 'The anchor is <b>not far enough</b> along.') : '';
    return dir + ' Each step on the rail is <b>' + fracLabel(r.item.it.line.tick) + '</b>. ' + (j.slip ? esc(j.why || '') : 'Count the steps again.'); },   /* a known slip gets its own line; the full working (which names the answer) waits for the Steward */
  demo: function (r, it) { var j = RIVERBANK.judge(it.lv, it.i, ''), g = it.it.gates.filter(function (x) { return x.key === j.right; })[0], L = it.it.line, n = GC.n(it), x0 = r.x0, st = [];
    var kR = Math.round((g.v - L.lo) / L.tick), k0 = it.it.from ? Math.round((it.it.from.v - L.lo) / L.tick) : 0, dir = kR >= k0 ? 1 : -1;
    st.push({ act: function () { r.anchor = null; } }, { say: '<b>Watch me.</b> Each step on the rail is <b>' + fracLabel(L.tick) + '</b>. I start at ' + (it.it.from ? 'the lamp, ' + it.it.from.label : fracLabel(L.lo)) + '.' }, { walk: [GC.tx(r, k0), RY] }, { wait: 0.5 });
    for (var k = k0 + dir, c = 1; dir > 0 ? k <= kR : k >= kR; k += dir, c++) (function (k, c) { st.push({ walk: [GC.tx(r, k), RY] }, { act: function () { say('Step ' + c + (it.it.from ? (dir > 0 ? ' on' : ' back') : '') + '.'); } }, { wait: 0.18 }); })(k, c);
    st.push({ act: function () { GC.setAnchor(r, kR); say('Here: <b>' + esc(g.label) + '</b>. ' + esc(j.rule || ''), 'good'); } }, { wait: 0.9 }, { walk: [x0 + 10.5, RY] }, { walk: [x0 + 10.5, 2.5] }, { act: function () { r.anim = { k: 'show', t: 0 }; } }, { wait: 1.6 }, { act: function () { r.anim = null; } });
    return st; },
  draw: function (r, P, Q, S) { var x0 = r.x0, it = r.item && r.item.it;
    /* the rail */
    ctx.fillStyle = '#3a312b'; ctx.fillRect(P(x0 + RX0 - 0.35), Q(RY - 0.22), (RX1 - RX0 + 0.7) * S, 0.44 * S);
    ctx.strokeStyle = '#c9b48f'; ctx.lineWidth = Math.max(2, S * 0.05); ctx.beginPath(); ctx.moveTo(P(x0 + RX0), Q(RY)); ctx.lineTo(P(x0 + RX1), Q(RY)); ctx.stroke();
    if (it) { var n = GC.n(r.item);
      for (var k = 0; k <= n; k++) { var x = P(GC.tx(r, k)); ctx.beginPath(); ctx.moveTo(x, Q(RY - 0.2)); ctx.lineTo(x, Q(RY + 0.2)); ctx.stroke(); }
      it.line.marks.forEach(function (m) { var kk = Math.round((m.v - it.line.lo) / it.line.tick); label(m.label, P(GC.tx(r, kk)), Q(RY + 0.55), S * 0.34, '#f4efe3'); });
      if (it.from) { var fk = Math.round((it.from.v - it.line.lo) / it.line.tick), fx = P(GC.tx(r, fk)); ctx.fillStyle = '#ffd36b'; ctx.beginPath(); ctx.arc(fx, Q(RY - 0.45), 0.13 * S, 0, 7); ctx.fill(); ctx.fillStyle = '#ffd36b33'; ctx.beginPath(); ctx.arc(fx, Q(RY - 0.45), 0.3 * S, 0, 7); ctx.fill(); label(it.from.label, fx, Q(RY - 0.85), S * 0.3, '#ffd36b'); }
      if (r.anchor == null && GC.onRail(hero) && roomAt(hero.x) === r && !r.open) { var hk = GC.snap(r, hero.x); ctx.strokeStyle = '#f3c95a88'; ctx.beginPath(); ctx.arc(P(GC.tx(r, hk)), Q(RY), 0.2 * S, 0, 7); ctx.stroke(); }
      if (r.anchor != null) { var ax = P(GC.tx(r, r.anchor)), ay = Q(RY) - (r.drop ? r.drop.t * S : 0); ctx.fillStyle = '#9aa4ad'; ctx.beginPath(); ctx.moveTo(ax, ay - 0.28 * S); ctx.lineTo(ax + 0.2 * S, ay + 0.12 * S); ctx.lineTo(ax - 0.2 * S, ay + 0.12 * S); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#2b2f33'; ctx.lineWidth = 2; ctx.stroke();
        ctx.strokeStyle = '#8f8a84'; ctx.setLineDash([S * 0.08, S * 0.06]); ctx.beginPath(); ctx.moveTo(ax, ay - 0.28 * S); ctx.quadraticCurveTo(P(x0 + 11.5), Q(1.2), P(x0 + 12), Q(3.9)); ctx.stroke(); ctx.setLineDash([]); } }
    /* the lever */
    var o = r.objs[0], lx = P(o.x + 0.5), ly = Q(o.y + 0.75), ang = r.anim && (r.anim.k === 'pull' || r.anim.k === 'show') ? 0.9 : r.open ? 0.9 : -0.6;
    ctx.fillStyle = '#3c312a'; ctx.fillRect(lx - 0.3 * S, ly - 0.1 * S, 0.6 * S, 0.25 * S); ctx.strokeStyle = '#a58c6f'; ctx.lineWidth = Math.max(3, S * 0.09); ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + Math.sin(ang) * 0.6 * S, ly - Math.cos(ang) * 0.6 * S); ctx.stroke();
    ctx.fillStyle = '#d9a441'; ctx.beginPath(); ctx.arc(lx + Math.sin(ang) * 0.6 * S, ly - Math.cos(ang) * 0.6 * S, 0.12 * S, 0, 7); ctx.fill();
    /* the drawbridge: hinged at the far bank; lowered = 1 */
    var b = r.open ? 1 : 0; if (r.anim) { var t = r.anim.t; if (r.anim.k === 'lower') b = Math.min(1, t / 0.9); else if (r.anim.k === 'show') b = t < 0.8 ? t / 0.8 : t < 1.2 ? 1 : Math.max(0, 1 - (t - 1.2) / 0.4); else if (r.anim.k === 'short') b = t < 0.6 ? (t / 0.6) * (r.anim.far ? 1.15 : 0.62) : Math.max(0, (r.anim.far ? 1.15 : 0.62) * (1 - (t - 0.6) / 0.6)); }
    var hx = P(x0 + 14), len = 2 * S * Math.min(1, b), y = Q(4) + 0.1 * S;
    ctx.fillStyle = b >= 1 ? '#8c6d4f' : '#7a5f45'; ctx.fillRect(hx - len, y, len, 0.8 * S); ctx.strokeStyle = '#3b2a1c'; ctx.lineWidth = 2; ctx.strokeRect(hx - len, y, len, 0.8 * S);
    for (var p = 1; p < 4; p++) { ctx.beginPath(); ctx.moveTo(hx - len * p / 4, y); ctx.lineTo(hx - len * p / 4, y + 0.8 * S); ctx.stroke(); }
    if (b < 1) { ctx.fillStyle = '#5b4a3c'; ctx.fillRect(hx - 0.15 * S, Q(3.2), 0.3 * S, 2.6 * S * (1 - Math.min(1, b)) + 0.2 * S); }
    if (r.anim && r.anim.k === 'short' && r.anim.far && r.anim.t > 0.4 && r.anim.t < 0.9) { ctx.fillStyle = '#ffffff55'; ctx.beginPath(); ctx.arc(P(x0 + 11.6), Q(4.5), 0.35 * S, 0, 7); ctx.fill(); }
    if (r.item && !r.open) plaque(P(x0 + 3), Q(0.08), 7 * S, 0.82 * S, GC.ask(r.item).replace(/^Set the anchor at /, '').replace(/\.$/, ''));
  }
};
var G = { A: GA, B: GB, C: GC };

/* ---------------- shared pieces of the world ---------------- */
function label(t, x, y, size, color, align) { ctx.font = '700 ' + Math.max(11, size) + 'px system-ui,sans-serif'; ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = color || '#fff'; ctx.fillText(t, x, y); }
function plaque(x, y, w, h, t) { ctx.fillStyle = '#2b221d'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = '#c9a45a'; ctx.lineWidth = 2; ctx.strokeRect(x + 2, y + 2, w - 4, h - 4); ctx.font = '800 ' + Math.max(12, h * 0.56) + 'px system-ui,sans-serif'; var s = Math.min(1, (w - 12) / Math.max(1, ctx.measureText(t).width)); label(t, x + w / 2, y + h / 2, Math.max(12, h * 0.56 * s), '#f3c95a'); }
function drawGate(r, x, y, S) { var up = r.open ? 1 : 0; if (r.anim && r.anim.k === 'rise') up = Math.min(1, r.anim.t / 0.8); if (r.anim && r.anim.k === 'show') up = r.anim.t < 0.6 ? r.anim.t / 0.6 : r.anim.t < 1 ? 1 : Math.max(0, 1 - (r.anim.t - 1) / 0.3); if (r.anim && r.anim.k === 'jam') up = Math.sin(Math.min(1, r.anim.t / 0.9) * Math.PI) * 0.3;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, S, S); ctx.clip(); var oy = -up * S * 0.95; ctx.strokeStyle = '#2b2f33'; ctx.lineWidth = Math.max(2, S * 0.08);
  for (var i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x + i * S / 5, y + oy); ctx.lineTo(x + i * S / 5, y + S + oy); ctx.stroke(); } for (var j = 1; j < 4; j++) { ctx.beginPath(); ctx.moveTo(x, y + j * S / 4 + oy); ctx.lineTo(x + S, y + j * S / 4 + oy); ctx.stroke(); } ctx.restore(); }
function person(x, y, S, o) { var bob = Math.sin(o.step * 10) * 0.03 * S;
  ctx.fillStyle = '#00000055'; ctx.beginPath(); ctx.ellipse(x, y + 0.3 * S, 0.26 * S, 0.1 * S, 0, 0, 7); ctx.fill();
  ctx.fillStyle = o.coat; ctx.beginPath(); ctx.ellipse(x, y + 0.05 * S + bob, 0.23 * S, 0.27 * S, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#e8c4a0'; ctx.beginPath(); ctx.arc(x, y - 0.27 * S + bob, 0.17 * S, 0, 7); ctx.fill();
  if (o.beard) { ctx.fillStyle = '#d8d4cc'; ctx.beginPath(); ctx.ellipse(x, y - 0.16 * S + bob, 0.12 * S, 0.1 * S, 0, 0, Math.PI); ctx.fill(); }
  ctx.fillStyle = '#111'; if (o.hat) { ctx.fillRect(x - 0.2 * S, y - 0.43 * S + bob, 0.4 * S, 0.05 * S); ctx.fillRect(x - 0.12 * S, y - 0.56 * S + bob, 0.24 * S, 0.14 * S); }
  else { ctx.beginPath(); ctx.arc(x, y - 0.36 * S + bob, 0.1 * S, Math.PI, 0); ctx.fill(); }
  if (o.lamp) { var lx = x + o.dir * 0.27 * S, ly = y + 0.05 * S + bob; ctx.fillStyle = '#ffd36b33'; ctx.beginPath(); ctx.arc(lx, ly, 0.22 * S, 0, 7); ctx.fill(); ctx.fillStyle = '#ffd36b'; ctx.fillRect(lx - 0.05 * S, ly - 0.06 * S, 0.1 * S, 0.13 * S); }
  if (o.carry) block(x, y - 0.72 * S + bob, S * 0.8, o.carry.tok); }
function drawTorch(x, y, S, lit, gold) { ctx.fillStyle = '#4b3a2c'; ctx.fillRect(x - 0.05 * S, y, 0.1 * S, 0.3 * S); if (!lit) return; var f = 0.85 + Math.sin(now * 13 + x) * 0.15; ctx.fillStyle = gold ? '#ffe28a55' : '#ff9d4a44'; ctx.beginPath(); ctx.arc(x, y - 0.02 * S, 0.3 * S * f, 0, 7); ctx.fill(); ctx.fillStyle = gold ? '#ffe28a' : '#ff9d4a'; ctx.beginPath(); ctx.ellipse(x, y - 0.04 * S, 0.07 * S, 0.14 * S * f, 0, 0, 7); ctx.fill(); }

/* ---------------- scenes ---------------- */
function buildCourt() {
  map = mkMap(1); scene = 'court'; wing = null; camX = 0;
  ['A', 'B', 'C'].forEach(function (id) { setT(DEFS[id].col, 0, 8); });
  map.rooms = [{ x0: 0, kind: 'court', open: true, objs: [] }];
  hero.x = 7.5; hero.y = 6.5; hero.carry = null; npc.show = false;
  setTask('Walk to a gate.', 'Each gate opens a different part of the castle. Walk with the arrow keys or WASD, or tap where to go.');
  $('where').textContent = 'Courtyard'; side();
}
function buildWing(id) {
  var d = DEFS[id], w = WINGS[id];
  if (!w || w.done) { w = WINGS[id] = { id: id, def: d, log: [], rooms: null, rapidN: 0, done: false }; }
  map = mkMap(PLAN.length); scene = 'wing'; wing = w;
  map.rooms = PLAN.map(function (k, i) { var old = w.rooms && w.rooms[i]; var r = old || { i: i, x0: i * RW, kind: k, open: false, started: false }; return r; });
  w.rooms = map.rooms;
  map.rooms.forEach(function (r, i) { r.x0 = i * RW; if (i > 0) setT(r.x0, 4, 0); if (i < PLAN.length - 1) setT(r.x0 + RW - 1, 4, 4); if (r.kind === 'crest') { r.objs = [{ id: 'crest', x: r.x0 + 7, y: 4, solid: true, label: 'Look at the crest' }]; r.open = true; }
    else G[id].layout(r); if (i < PLAN.length - 1 && r.kind !== 'crest') setT(r.x0 + RW - 1, 4, 4); });
  if (id === 'B') map.rooms.forEach(function (r) { if (r.kind !== 'crest') setT(r.x0 + RW - 1, 4, r.i < PLAN.length - 1 ? 4 : 1); });
  setT(0, 4, 9);
  hero.x = 1.5; hero.y = 4.5; hero.carry = null; camX = 0; $('where').textContent = d.name + ' · ' + d.grade + ' · ' + d.skill;
  enterRoom(map.rooms[0]);
}
function setTask(a, s) { $('ask').textContent = a; $('sub').textContent = s; }
function side() { var h = ''; if (voiceOK && scene === 'wing' && wing.id === 'B' && curRoom() && curRoom().item && !curRoom().open) h += '<button id="bHear">Hear it</button>';
  if (scene === 'wing' && curRoom() && curRoom().kind === 'rapid' && !curRoom().open) h += '<span class="sub">Chazara ' + (curRoom().rapidDone || 0) + ' of 4</span>';
  h += '<span class="sub" title="First try, no help">Keys ' + stats.keys + '</span>'; $('side').innerHTML = h;
  var bh = $('bHear'); if (bh) bh.onclick = function () { var r = curRoom(); if (!speak(r.item.it.word)) say('This computer cannot say the word. Look at the stone.', '', 2200); }; }
function curRoom() { return map && roomAt(hero.x); }
function enterRoom(r) {
  if (scene !== 'wing' || r.started) { roomText(r); return; }
  r.started = true;
  if (r.kind === 'crest') { roomText(r); return; }
  var it = wing.def.items, g = G[wing.id];
  r.queue = r.kind === 'demo' ? ['m'] : r.kind === 'rapid' ? it.rapid.slice() : [it.p[(r.i - 1) % 4]];
  if (r.kind === 'demo') { r.item = g.pick('m'); r.tries = 0; r.helped = true; g.begin(r); npc.show = true; npc.x = r.x0 + 1.5; npc.y = 2.5; npc.carry = null;
    runDemo(g.demo(r, r.item), function () { say('<b>Your turn.</b> A new one.', '', 2200); nextItem(r); }); roomText(r); return; }
  nextItem(r);
}
function nextItem(r) { var g = G[wing.id], which = r.kind === 'demo' ? 'm' : r.queue.shift() || 'm'; r.item = g.pick(which); r.tries = 0; r.helped = false; r.anim = null; g.begin(r); roomText(r); nudged = false; }
function roomText(r) {
  if (scene !== 'wing') return; var g = G[wing.id];
  if (r.kind === 'crest') setTask(wing.def.name + ': the crest room', 'Walk to the crest and press Use.');
  else if (r.open) setTask('The way is open.', 'Go on through to the next room.');
  else if (demo) setTask('Watch the Steward.', 'He shows one. Then it is your turn. (Use skips.)');
  else if (r.item) setTask(g.ask(r.item), g.sub(r.item));
  side();
}

/* ---------------- answering: the bank decides ---------------- */
function submit(r, sent) {
  if (r.open || demo) return; var g = G[wing.id], j = g.judge(r.item, sent); r.tries++;
  if (j.ok) {
    var first = r.tries === 1 && !r.helped; wing.log.push({ lv: r.item.lv, i: r.item.i, first: first, helped: r.helped, tries: r.tries, room: r.kind });
    if (first) { stats.keys++; wing.streak = (wing.streak || 0) + 1; } else wing.streak = 0;
    g.good(r); r.torch = first ? 'gold' : 'lit';
    var praise = first ? (wing.streak >= 3 ? 'Right, first try. <b>' + wing.streak + ' in a row!</b>' : 'Right, first try. You earned a key.') : 'Right. Next time, first try for a key.';
    if (r.kind === 'rapid') { r.rapidDone = (r.rapidDone || 0) + 1;
      if (r.rapidDone < 4) { say(praise + ' Next one!', 'good', 1300); r.busy = true; setTimeout(function () { r.busy = false; nextItem(r); }, 950); side(); return; } }
    say(praise + ' The way is open.', 'good', 2600); r.busy = true; setTimeout(function () { r.busy = false; r.open = true; roomText(r); }, 850); side(); return;
  }
  wing.streak = 0; var why = g.miss(r, j);
  if (r.tries >= 2) { say('Not yet. ' + why + ' <b>Watch the Steward show this one.</b>', 'miss'); var it = r.item; r.busy = true; r.helpPending = true; setTimeout(function () { r.busy = false; r.helpPending = false; if (r.item === it && !paused) helpDemo(r); else if (r.item === it) r.wantHelp = true; }, 2600); }
  else say('Not yet. ' + why + ' <b>Try again.</b>', 'miss');
}
/* help: the whole way on THIS item, which then counts as helped; then a fresh one of the same kind for him to do alone */
function helpDemo(r) { if (!r || r.open || demo || !r.item || r.kind === 'crest') return; var g = G[wing.id], it = r.item;
  r.helped = true; wing.log.push({ lv: it.lv, i: it.i, first: false, helped: true, tries: r.tries, room: r.kind, shown: true });
  g.begin(r); npc.show = true; npc.x = hero.x; npc.y = hero.y - 1 > 0.8 ? hero.y - 1 : hero.y + 1; npc.carry = null; hero.carry = null; path = null;
  var which = r.kind === 'rapid' ? 'm' : r.kind === 'demo' ? 'm' : DEFS[wing.id].items.p[(r.i - 1) % 4];
  runDemo(g.demo(r, it), function () { say('<b>Now you try a new one.</b>', '', 2400); r.queue.unshift(which); nextItem(r); });
  roomText(r); }

/* ---------------- the Steward's worked examples ---------------- */
var demo = null;
function runDemo(steps, after) { demo = { s: steps, i: 0, t: 0, after: after }; roomText(curRoom()); }
function endDemo() { var a = demo.after; demo = null; npc.show = false; npc.carry = null; if (a) a(); }
function stepDemo(dt) { var s = demo.s[demo.i]; if (!s) { endDemo(); return; }
  if (s.walk) { var dx = s.walk[0] - npc.x, dy = s.walk[1] - npc.y, d = Math.hypot(dx, dy), v = 5.5 * dt; if (d <= v) { npc.x = s.walk[0]; npc.y = s.walk[1]; demo.i++; } else { npc.x += dx / d * v; npc.y += dy / d * v; npc.step += dt; } return; }
  if (s.wait) { demo.t += dt; if (demo.t >= s.wait) { demo.t = 0; demo.i++; } return; }
  if (s.act) s.act(); if (s.say) say(s.say, 'demo'); demo.i++; }
function skipDemo() { if (!demo) return; while (demo.i < demo.s.length) { var s = demo.s[demo.i++]; if (s.walk) { npc.x = s.walk[0]; npc.y = s.walk[1]; } if (s.act) s.act(); } endDemo(); }

/* ---------------- input ---------------- */
var keys = {}, padDir = null;
function near(o) { return Math.hypot(o.x + 0.5 - hero.x, o.y + 0.5 - hero.y) < 1.35; }
function nearObj() { var r = curRoom(); if (!r || !r.objs) return null; var b = null, bd = 1.35; r.objs.forEach(function (o) { var d = Math.hypot(o.x + 0.5 - hero.x, o.y + 0.5 - hero.y); if (d < bd) { bd = d; b = o; } }); return b; }
function act(alt) { lastInput = now; nudged = false; if (overlay) return; if (paused) return; if (demo) { if (!alt) skipDemo(); return; }
  var r = curRoom(); if (!r) return; var o = nearObj();
  if (scene === 'wing' && o && o.id === 'crest') { summary(); return; }
  if (scene === 'wing' && r.item && !r.open) G[wing.id].use(r, o, alt); }
function key(e, down) { var k = e.key.toLowerCase(), m = { arrowleft: 'l', a: 'l', arrowright: 'r', d: 'r', arrowup: 'u', w: 'u', arrowdown: 'd', s: 'd' }[k];
  if (m) { keys[m] = down; if (down) { path = null; lastInput = now; } e.preventDefault(); return; }
  if (!down) return;
  if (k === ' ' || k === 'enter' || k === 'e') { if (overlay) { var g = document.querySelector('#card .gold'); if (g && k !== 'e') { g.click(); e.preventDefault(); } return; } act(false); e.preventDefault(); }
  else if (k === 'x' || k === 'backspace') { act(true); e.preventDefault(); }
  else if (k === 'h') showMe(); else if (k === 'p' || k === 'escape') togglePause(); }
window.addEventListener('keydown', function (e) { key(e, true); }); window.addEventListener('keyup', function (e) { key(e, false); });
window.addEventListener('blur', function () { keys = {}; padDir = null; });
document.querySelectorAll('.dpad button').forEach(function (b) { var d = b.getAttribute('data-d').split(',').map(Number);
  b.addEventListener('pointerdown', function (e) { e.preventDefault(); padDir = d; path = null; lastInput = now; b.setPointerCapture && b.setPointerCapture(e.pointerId); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (ev) { b.addEventListener(ev, function () { padDir = null; }); }); });
$('bUse').addEventListener('click', function () { act(false); }); $('bBack').addEventListener('click', function () { act(true); });
$('bHelp').addEventListener('click', showMe); $('bPause').addEventListener('click', togglePause);
cv.addEventListener('pointerdown', function (e) { if (overlay || paused || demo) { if (demo) skipDemo(); return; } lastInput = now; nudged = false;
  var b = cv.getBoundingClientRect(), px = (e.clientX - b.left - OX) / (T * SC) + camX, py = (e.clientY - b.top - OY) / (T * SC), tx = Math.floor(px), ty = Math.floor(py);
  var r = roomAt(tx); if (!r) return;
  if (scene === 'wing' && r.kind === 'crest' && tx === r.x0 + 7 && ty === 4) { walkTo(nextTo(tx, ty), summary); return; }
  if (scene === 'wing' && tile(tx, ty) === 4 && r.open) { walkTo([[tx + 2, ty]]); return; }   /* an open door: through it, into the next room */
  if (scene === 'wing' && r === curRoom() && r.item && G[wing.id].tap(r, tx, ty, px)) return;
  if (!solid(tx, ty)) walkTo([[tx, ty]]); else { var n = nextTo(tx, ty); if (n.length) walkTo(n); } });
function showMe() { if (scene !== 'wing' || paused || overlay) return; var r = curRoom(); if (r && r.item && !r.open && !demo) helpDemo(r); }

/* ---------------- overlays: title, pause, summary ---------------- */
function card(html) { $('card').innerHTML = html; $('over').className = 'over on'; overlay = true; var g = document.querySelector('#card .gold'); if (g) g.focus(); }
function closeCard() { $('over').className = 'over'; overlay = false; lastInput = now; }
function togglePause() { if (scene === 'title') return; if (paused) { paused = false; closeCard(); var r = curRoom(); if (r && r.wantHelp) { r.wantHelp = false; helpDemo(r); } return; } if (overlay) return; paused = true; keys = {}; padDir = null;
  card('<h2>Paused</h2><p>Nothing moves and nothing counts while the castle waits.</p><div class="row"><button class="gold" id="cRes">Keep going</button>' + (scene === 'wing' ? '<button id="cOut">Back to the courtyard</button>' : '') + '</div>');
  $('cRes').onclick = togglePause; var o = $('cOut'); if (o) o.onclick = function () { paused = false; closeCard(); if (demo) skipDemo(); hush(); buildCourt(); }; }
function summary() { if (!wing) return; var L = wing.log, items = L.filter(function (x) { return !x.shown; }), first = items.filter(function (x) { return x.first; }).length, shown = L.filter(function (x) { return x.shown; }).length;
  var pct = items.length ? first / items.length : 0, st = pct >= 0.8 && !shown ? 3 : pct >= 0.5 ? 2 : 1;   /* three stars only with no help */ wing.done = true; stats.crests[wing.id] = Math.max(stats.crests[wing.id] || 0, st);
  card('<h2>' + esc(wing.def.name) + ': restored</h2><div class="stars">' + '★★★'.slice(0, st) + '<span style="opacity:.25">' + '★★★'.slice(st) + '</span></div>' +
    '<p><b>' + first + ' of ' + items.length + '</b> right on the first try with no help.</p>' + (shown ? '<p>The Steward showed you ' + shown + '. Those do not count as mastered.</p>' : '') +
    '<p>' + esc(wing.def.grade) + ' · ' + esc(wing.def.skill) + '</p><div class="row"><button class="gold" id="cBack">Back to the courtyard</button><button id="cAgain">Play this wing again</button></div>');
  $('cBack').onclick = function () { closeCard(); buildCourt(); }; $('cAgain').onclick = function () { var id = wing.id; closeCard(); WINGS[id] = null; buildWing(id); }; }
function title() { card('<h2>The Castle of Keys</h2><p>The old castle is locked. Its gates open only for someone who can work the machines: a lift, a bridge of sound blocks, a drawbridge on a measuring rail.</p><p>Pick a wing in the courtyard. The Steward shows the first one. Then it is yours.</p><div class="row"><button class="gold" id="cGo">Start</button></div>');
  $('cGo').onclick = function () { closeCard(); scene = 'court'; buildCourt(); }; }

/* ---------------- the loop ---------------- */
var prevTile = null, last = 0, camStill = true;
function update(dt) {
  if (sayT > 0) { sayT -= dt; if (sayT <= 0) hush(); }
  if (overlay || paused) return;
  var r = curRoom();
  if (r && r.anim) { r.anim.t += dt; if (r.anim.t > 2.5) r.anim = null; }
  if (r && r.drop) { r.drop.t -= dt; if (r.drop.t <= 0) r.drop = null; }
  if (demo) { stepDemo(dt); return; }
  var vx = 0, vy = 0; if (keys.l) vx--; if (keys.r) vx++; if (keys.u) vy--; if (keys.d) vy++; if (padDir) { vx = padDir[0]; vy = padDir[1]; }
  var sp = 4.6 * dt;
  if (vx || vy) { var n = Math.hypot(vx, vy); move(vx / n * sp, vy / n * sp); if (vx) hero.dir = vx > 0 ? 1 : -1; }
  else if (path) { var p = path[0], dx = p[0] - hero.x, dy = p[1] - hero.y, d = Math.hypot(dx, dy); if (d <= sp) { hero.x = p[0]; hero.y = p[1]; path.shift(); hero.step += dt; if (!path.length) arrive(); } else { var ox = hero.x, oy = hero.y; move(dx / d * sp, dy / d * sp); if (dx) hero.dir = dx > 0 ? 1 : -1; if (Math.abs(hero.x - ox) + Math.abs(hero.y - oy) < 1e-4) path = null; } }
  var tx = Math.floor(hero.x), ty = Math.floor(hero.y), id = tx + ',' + ty;
  if (id !== prevTile) { prevTile = id; onTile(tx, ty); }
  r = curRoom();
  if (scene === 'wing' && r && !r.started) enterRoom(r);
  if (scene === 'wing' || VC < RW) { var rx = Math.floor(hero.x / RW) * RW, want = VC >= RW ? rx : Math.max(rx, Math.min(rx + RW - VC, hero.x - VC / 2)); camX += (want - camX) * Math.min(1, dt * 7); if (Math.abs(want - camX) < 0.01) camX = want; camStill = camX === want; }
  if (scene === 'wing' && r && r.item && !r.open && !nudged && now - lastInput > 25) { nudged = true; say('Take your time. ' + esc(G[wing.id].sub(r.item)), '', 6000); }
}
function move(dx, dy) { var rad = 0.3; if (!hit(hero.x + dx, hero.y, rad)) hero.x += dx; if (!hit(hero.x, hero.y + dy, rad)) hero.y += dy; hero.step += Math.hypot(dx, dy) / 4.6; }
function onTile(tx, ty) { var k = tile(tx, ty);
  if (scene === 'court' && k === 8) { var id = ['A', 'B', 'C'].filter(function (i) { return DEFS[i].col === tx; })[0]; path = null; keys = {}; buildWing(id); return; }
  if (scene === 'wing' && k === 9) { var wid = wing.id; path = null; keys = {}; buildCourt(); hero.x = DEFS[wid].col + 0.5; hero.y = 1.5; return; }
  if (scene === 'wing') { var r = roomAt(tx); if (r && r.item && G[wing.id].step) G[wing.id].step(r, tx - r.x0, ty); } }

function draw() {
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.fillStyle = '#0d0a08'; ctx.fillRect(0, 0, W, H); if (!map) return;
  var S = T * SC, P = function (x) { return OX + (x - camX) * S; }, Q = function (y) { return OY + y * S; };
  var x0 = Math.max(0, Math.floor(camX) - 1), x1 = Math.min(map.w - 1, Math.ceil(camX + RW) + 1);
  ctx.save(); ctx.beginPath(); ctx.rect(OX, OY, Math.min(VC, RW) * S, RH * S); ctx.clip();
  for (var x = x0; x <= x1; x++) for (var y = 0; y < RH; y++) { var k = tile(x, y), px = P(x), py = Q(y), r = roomAt(x);
    if (k === 1) { ctx.fillStyle = '#3d332c'; ctx.fillRect(px, py, S + 0.5, S + 0.5); ctx.fillStyle = '#4c4037'; ctx.fillRect(px, py, S + 0.5, S * 0.22); ctx.strokeStyle = '#2a221d'; ctx.lineWidth = 1; ctx.strokeRect(px + 0.5, py + 0.5, S - 1, S - 1); continue; }
    if (k === 2) { var gr = ctx.createLinearGradient(0, py, 0, py + S); gr.addColorStop(0, '#060404'); gr.addColorStop(1, '#120d0a'); ctx.fillStyle = gr; ctx.fillRect(px, py, S + 0.5, S + 0.5); continue; }
    if (k === 3 || k === 7) { ctx.fillStyle = '#1d3b52'; ctx.fillRect(px, py, S + 0.5, S + 0.5); ctx.strokeStyle = '#3f6f8f'; ctx.lineWidth = 1.5; ctx.beginPath(); var wv = Math.sin(now * 2 + x + y) * 0.06 * S; ctx.moveTo(px + 0.1 * S, py + 0.5 * S + wv); ctx.quadraticCurveTo(px + 0.5 * S, py + 0.35 * S - wv, px + 0.9 * S, py + 0.5 * S + wv); ctx.stroke(); continue; }
    var h = ((x * 73856093) ^ (y * 19349663)) >>> 0; ctx.fillStyle = (h % 3 === 0) ? '#6f6256' : (h % 3 === 1) ? '#695c51' : '#74675a'; ctx.fillRect(px, py, S + 0.5, S + 0.5); ctx.strokeStyle = '#584c42'; ctx.lineWidth = 1; ctx.strokeRect(px + 0.5, py + 0.5, S - 1, S - 1);
    if (k === 8) { ctx.fillStyle = '#1a1410'; ctx.fillRect(px + 0.08 * S, py, S * 0.84, S); ctx.fillStyle = DEFS[['A', 'B', 'C'].filter(function (i) { return DEFS[i].col === x; })[0]].color; ctx.fillRect(px + 0.08 * S, py + S * 0.85, S * 0.84, S * 0.15); }
    if (k === 9) { ctx.fillStyle = '#1a1410'; ctx.fillRect(px, py + 0.08 * S, S * 0.4, S * 0.84); }
    if (k === 4 && !(r && r.open) && !(scene === 'wing' && wing.id === 'A')) { ctx.fillStyle = '#5a4434'; ctx.fillRect(px + 0.1 * S, py, S * 0.8, S); ctx.strokeStyle = '#2e2119'; ctx.strokeRect(px + 0.1 * S, py, S * 0.8, S); ctx.fillStyle = '#c9a45a'; ctx.beginPath(); ctx.arc(px + 0.3 * S, py + 0.5 * S, 0.06 * S, 0, 7); ctx.fill(); } }
  if (scene === 'court') drawCourt(P, Q, S);
  if (scene === 'wing') map.rooms.forEach(function (r) { if (r.x0 + RW < x0 || r.x0 > x1) return;
    drawTorch(P(r.x0 + 6.5), Q(0.55), S, !!r.torch || r.kind === 'crest', r.torch === 'gold'); drawTorch(P(r.x0 + 1.5), Q(0.55), S, true, false);
    if (r.kind === 'crest') drawCrest(r, P, Q, S); else if (r.started && r.item) G[wing.id].draw(r, P, Q, S);
    if (r.kind === 'rapid' && r.started) label('CHAZARA HALL', P(r.x0 + 1.2), Q(8.5), S * 0.28, '#c9bfa8', 'left'); });
  if (npc.show) person(P(npc.x), Q(npc.y), S, { coat: '#5a4636', beard: true, hat: true, step: npc.step, dir: 1, carry: npc.carry });
  person(P(hero.x), Q(hero.y), S, { coat: '#2f6f7a', lamp: true, step: hero.step, dir: hero.dir, carry: hero.carry });
  ctx.restore();
  var o = scene === 'wing' && !demo && nearObj(); if (o && !overlay) { var r2 = curRoom(); if (!(r2 && r2.open && o.id !== 'crest')) { ctx.font = '700 ' + Math.max(11, S * 0.26) + 'px system-ui'; var t = 'Use: ' + o.label, tw = ctx.measureText(t).width + 12; var bx = Math.min(W - tw - 4, Math.max(4, P(o.x + 0.5) - tw / 2)), by = Q(o.y) - S * 0.45; ctx.fillStyle = '#1d1714e6'; ctx.fillRect(bx, by - S * 0.2, tw, S * 0.4); label(t, bx + tw / 2, by, S * 0.26, '#f3c95a'); } }
}
function drawCourt(P, Q, S) { ['A', 'B', 'C'].forEach(function (id) { var d = DEFS[id], x = P(d.col + 0.5);
    label(d.name, x, Q(1.3), S * 0.3, '#f4efe3'); label(d.grade + ' · ' + d.skill, x, Q(1.68), S * 0.22, '#c9bfa8');
    if (stats.crests[id]) { label('★★★'.slice(0, stats.crests[id]), x, Q(2.1), S * 0.3, '#f3c95a'); }
    drawTorch(x - 0.75 * S, Q(0.6), S, true, !!stats.crests[id]); drawTorch(x + 0.75 * S, Q(0.6), S, true, !!stats.crests[id]); });
  /* the banner: one crest per restored wing */
  var bx = P(5.5), by = Q(7.2); ctx.fillStyle = '#5b2a2a'; ctx.fillRect(bx, by, 4 * S, 0.9 * S); ['A', 'B', 'C'].forEach(function (id, i) { var cx = bx + (0.7 + i * 1.3) * S, cy = by + 0.45 * S; ctx.strokeStyle = '#c9a45a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 0.3 * S, 0, 7); ctx.stroke(); if (stats.crests[id]) { ctx.fillStyle = DEFS[id].color; ctx.beginPath(); ctx.arc(cx, cy, 0.25 * S, 0, 7); ctx.fill(); } }); }
function drawCrest(r, P, Q, S) { var x = P(r.x0 + 7.5), y = Q(4.5), c = wing.def.color; ctx.fillStyle = '#3c312a'; ctx.fillRect(x - 0.45 * S, y - 0.1 * S, 0.9 * S, 0.6 * S);
  ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - 0.35 * S, y - 0.75 * S); ctx.lineTo(x + 0.35 * S, y - 0.75 * S); ctx.lineTo(x + 0.35 * S, y - 0.25 * S); ctx.quadraticCurveTo(x, y + 0.05 * S, x - 0.35 * S, y - 0.25 * S); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#f3c95a'; ctx.lineWidth = 2; ctx.stroke();
  var lit = wing.log.filter(function (l) { return l.first; }).length; for (var i = 0; i < Math.min(12, lit); i++) drawTorch(P(r.x0 + 2 + i), Q(7.6), S * 0.7, true, true); }
function frame(t) { var dt = Math.min(0.05, (t - last) / 1000 || 0); last = t; now = t / 1000; if (!lastInput) lastInput = now; update(dt); draw(); requestAnimationFrame(frame); }

/* ---------------- for the private QA scripts only: read the state, never change it ---------------- */
window.CASTLE = {
  snap: function () { var r = curRoom(); return { scene: scene, wing: wing && wing.id, room: r ? r.i : null, kind: r && r.kind, open: !!(r && r.open), busy: !!(r && r.busy), demo: !!demo, paused: paused, overlay: overlay,
    hero: { x: hero.x, y: hero.y, carry: hero.carry && hero.carry.tok }, item: r && r.item ? { lv: r.item.lv, i: r.item.i, d: r.item.d, word: r.item.it && r.item.it.word, t: r.item.it && r.item.it.t } : null,
    tries: r && r.tries, helped: !!(r && r.helped), rapidDone: r && r.rapidDone || 0, beams: r && r.beams, stones: r && r.stones, anchor: r && r.anchor, planks: r && r.planks ? r.planks.map(function (p) { return p && p.tok; }) : null,
    tiles: r && r.tiles ? r.tiles.map(function (t) { return { tok: t.tok, x: t.x, y: t.y, state: t.state }; }) : null, keys: stats.keys, log: wing ? wing.log.slice() : [], crests: Object.assign({}, stats.crests), x0: r ? r.x0 : 0, camStill: camStill,
    railN: r && r.item && wing && wing.id === 'C' ? GC.n(r.item) : null, line: r && r.item && r.item.it && r.item.it.line ? r.item.it.line : null, gates: r && r.item && r.item.it && r.item.it.gates ? r.item.it.gates : null, from: r && r.item && r.item.it ? r.item.it.from : null }; },
  toClient: function (x, y) { var b = cv.getBoundingClientRect(); return { x: b.left + OX + (x - camX) * T * SC, y: b.top + OY + y * T * SC }; },
  railX: function (k) { var r = curRoom(); return GC.tx(r, k); }
};
resize(); title(); requestAnimationFrame(frame);
})();
