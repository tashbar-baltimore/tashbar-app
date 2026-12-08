/* THE SKY GARDEN (Games row G-E7; docs/games/designs/G-E7.md section 7; src/GameGarden.js, src/GameGardenUI.html).
   server(): on the real server code (server/runtime.js), for every registered level (gate 2: A2 Shadow Clocks only):
     (a) every item's answer, re-derived by a second, independent function (the sun's real geometry: the station's angle on the tilted
         arc gives the sun's direction; the shadow points away from it, h / tan(elevation) long), equals answer() on the server and on the page;
     (b) the lesson's own right answers (read live from packs/ScienceMore.html: practice[] p1-p7 and check[] c1-c3) are the game's answers
         through the stored map (the lesson's words -> the game's outcome ids);
     (c) every world item has 2-9 targets, all different, exactly one of them right;
     (d) every practice and check item of the rung's lesson is mapped to at least one game item (`from`), except the 32 excused by id
         (design section 1e); every `from` names a real lesson item;
     (e) no level uses a later rung (each level's skill is its own rung, in ladder order);
     (f) every why line (missSay), for EVERY wrong pick, is 4 words or fewer and at most 2.0 s by TLVoice's estimate (words x 0.42 s + 0.3 s),
         and answers that pick: a wrong side says the shadow goes away from the sun, too short a shadow says lower sun, SET longest/shortest name it;
     (g) every spoken line (question, story) is 6 words or fewer, with the full text on the card; every SET item has 3-5 notches and starts on
         a notch that is not the answer;
     (h) no bank string has a Kodesh word outside the section 15 list, and no Divine Name;
     plus: masters is empty (SCI is BOTH), the server refuses an item that is not in its level, every target is a named model part, and
     every item has a How to do it box with steps. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');
const { createRuntime } = require(path.join(ROOT, 'server', 'runtime.js'));
const words = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
const est = s => Math.max(0.8, words(s) * 0.42 + 0.3);   /* TLVoice's own estimate (src/GameKitPlay.html) */
/* the 32 items the design page excuses by id (section 1e / 10): Torah and calendar (8), safety behaviour (8), Round 2 write/proof/edit (8), review items of rungs not earlier in the game (8) */
const EXCUSED = ['A3.p4', 'A3.p6', 'A9.c3', 'B3.p2', 'B6.p6', 'B9.p5', 'C10.p5', 'D5.p1',
  'B6.p1', 'B6.c3', 'C1.p5', 'C4.p5', 'C12.p4', 'E6.p4', 'E6.c3', 'E10.p3',
  'C1.play2', 'C2.play2', 'C3.play4', 'D5.play4', 'C1.play3', 'C4.play1', 'D4.play1', 'E5.play2',
  'E8.review', 'F1.review', 'F9.review', 'G12.review', 'G1.review', 'G5.review', 'G6.review', 'G8.review'];
/* the section 15 Kodesh list (the only Kodesh words a bank string may hold) and the words a scan looks for */
const KODESH_OK = ['tefillah', 'daven', 'shacharis', 'mincha', 'maariv', 'modeh ani', 'motzaei shabbos', 'havdalah', 'shabbos', 'rosh chodesh', 'pesach', 'sukkos', 'shavuos', 'challah',
  'yamim tovim', 'purim', 'nissan', 'tishrei', 'sivan', 'adar', "chodesh ha'aviv", 'yom tov', 'kesil', 'bracha', "ha'etz", "ha'adamah", 'etz', 'adamah', 'pri', 'eretz yisrael', 'yerushalayim', 'niflaos haborei'];
const KODESH_SCAN = KODESH_OK.concat(['hashem', 'torah', 'pasuk', 'pesukim', 'rosh hashanah', "tu b'shvat", 'erev shabbos', 'lag baomer', 'elul', 'adar sheni', 'borei', 'kiddush', 'mitzvah', 'brachos', 'rebbe', 'tehillim', 'chumash', 'rashi', 'halacha', 'yom kippur', 'chanukah']);
const DIVINE = /[י][ה][ו][ה]|\bG-?d\b|\bGod\b|\bLord\b|\bElohim\b/;

/* (a) the second function: the sun's real geometry, written apart from the game's tables */
const ANG = { early: 18, am: 50, noon: 90, pm: 130, late: 162 }, TILT = 25, R = 6.8, CY = 1.0, CZ = -4.0;   /* the arc: radius, the height of its feet, its middle pushed south */
function geo(n, h) {
  if (!(n in ANG)) return { kind: 'none' };
  const a = ANG[n] * Math.PI / 180, t = TILT * Math.PI / 180, up = Math.sin(a), sx = -Math.cos(a) * R, sy = CY + up * Math.cos(t) * R, sz = CZ - up * Math.sin(t) * R;   /* the sun's place, seen from the stick's foot */
  const elev = Math.atan2(sy, Math.hypot(sx, sz)), len = (h || 1) / Math.tan(elev), dx = -sx;   /* the shadow points away from the sun; +x is west */
  const ratio = len / (h || 1), size = ratio >= 2.5 ? 'long' : ratio > 1 ? 'mid' : 'short';
  if (size === 'short') return { kind: 'short', ratio };
  return { kind: size + '-' + (dx > 0 ? 'w' : 'e'), ratio };
}
const BLOCKS2 = { tree: 1, fence: 1, boy: 1, cart: 1, window: 0, air: 0 };   /* light passes through glass and air; not through wood, leaves or a boy */
function second(d) {
  if (d.k === 'pr') return geo(d.sun, 2).kind;
  if (d.k === 'sp') return 'away';
  if (d.k === 'st') { const r = d.notches.map(n => ({ n, g: geo(n, 2) }));
    const pick = d.want === 'longest' ? r.filter(x => x.g.ratio === Math.max(...r.map(y => y.g.ratio))) : d.want === 'shortest' ? r.filter(x => x.g.ratio === Math.min(...r.map(y => y.g.ratio))) : r.filter(x => x.g.kind === d.want);
    return pick.length === 1 ? pick[0].n : null; }
  if (d.k === 'sl') { const g = geo(d.sun, 2); return g.kind === 'short' ? 'short' : /^long/.test(g.kind) ? 'long' : null; }
  if (d.k === 'sb') return BLOCKS2[d.ob] ? 'shadow' : 'light';
  return null;
}

function lessonBank(id) {   /* the rung's live practice[] and check[] (packs/ScienceMore.html) */
  const src = fs.readFileSync(path.join(ROOT, 'tools', 'game-garden', 'lesson-kinds.js'), 'utf8');
  const fn = src.slice(src.indexOf('function objsAt'), src.indexOf('const fs='));
  const objsAt = vm.runInNewContext('(' + fn.replace(/^function objsAt/, 'function') + ')', { RegExp, JSON, Function });
  const SM = fs.readFileSync(path.join(ROOT, 'packs', 'ScienceMore.html'), 'utf8');
  return objsAt(SM, id).map(z => z.o).find(z => z && z.practice && z.check);
}
function uiText() {   /* the page's text functions, read in node (src/GameGardenUI.html returns before the world when there is no document) */
  const t = fs.readFileSync(path.join(ROOT, 'src', 'GameGardenUI.html'), 'utf8').replace(/^\s*<script>/, '').replace(/<\/script>\s*$/, '');
  const w = { TLGAME: { register: () => {} } }; w.window = w;
  vm.runInNewContext(t, { window: w, TLGAME: w.TLGAME, Math, JSON, String, Object, Array });
  const T = w.TLGARDEN_TEXT;
  return { T, reg: T && { missSay: it => T.why(it.d, it.pick), howTo: it => T.howTo(it.d), order: it => T.order(it.d), skills: [] } };
}

function server() {
  const fails = [], oks = [], f = m => fails.push('sky garden: ' + m);
  const rt = createRuntime({ store: { books: {}, props: {} } });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  const G = ev('(function () { var G = GC_GAMES.garden; return { levels: G.levels.map(function (l) { var it = l.items(); return { id: l.id, ch: l.ch, skill: l.skill, items: it, ans: it.map(function (d) { return gcRight_(G, l.id, d); }) }; }), masters: G.masters, chapters: G.chapters }; })()');
  const { T, reg } = uiText();
  if (!T || !reg) { f('the page text did not load (TLGARDEN_TEXT / TLGAME.register)'); return { fails, oks }; }
  if (Object.keys(G.masters || {}).length) f('masters must be empty (SCI is BOTH: evidence only)');
  { const ui = fs.readFileSync(path.join(ROOT, 'src', 'GameGardenUI.html'), 'utf8'); if (!/skills: \[\]/.test(ui)) f('register.skills must be empty like the server\'s masters'); if (/\/\//.test(ui)) f('src/GameGardenUI.html has a double slash (HtmlService rule)'); }
  /* the server refuses an item that is not in its level */
  if (ev('gcRight_(GC_GAMES.garden, "A2", { k: "pr", ob: "post", sun: "noon", opts: ["short", "long-w"], from: ["c1"] })') !== null) f('the server gives an answer for an item that is not in A2');
  /* (e) ladder: each level's skill is a SCI rung, in SCI_K8 order */
  const ladder = ev('(function () { plCore_(); return SCI_K8.map(function (x) { return x[0]; }); })()');
  let at = -1; G.levels.forEach(l => { const i = ladder.indexOf(l.skill); if (i < 0) f(l.id + ': ' + l.skill + ' is not a SCI rung'); if (i < at) f(l.id + ' comes before an earlier rung'); at = Math.max(at, i); });
  let n = 0, nWorld = 0;
  const LESSON = { A2: 'SCI.SKY.L03.02' };
  G.levels.forEach(l => {
    if (l.items.length < 24) f(l.id + ' has ' + l.items.length + ' items (at least 24, design section 8)');
    const seen = {};
    l.items.forEach((d, i) => {
      n++; const key = JSON.stringify(d), a = l.ans[i];
      if (seen[key]) f(l.id + ' item twice: ' + key); seen[key] = 1;
      if (a == null || a === '') { f(l.id + ' no answer: ' + key); return; }
      const page = T.answer(l.id, d); if (String(page) !== String(a)) f(l.id + ' the page says ' + page + ', the server ' + a + ': ' + key);
      if (d.k !== 'sq') { const b = second(d); if (String(b) !== String(a)) f('(a) ' + l.id + ' the geometry says ' + b + ', answer() ' + a + ': ' + key); }
      else if (a !== T.TILES[d.from[0]].join(', ')) f('(a) ' + l.id + ' sequence answer is not the lesson\'s order: ' + key);
      /* (c) targets */
      if (d.k !== 'sq') { nWorld++; const tg = T.targets(d), vs = tg.map(t => t.v);
        if (tg.length < 2 || tg.length > 9) f('(c) ' + key + ' has ' + tg.length + ' targets (2-9)');
        if (new Set(vs).size !== vs.length) f('(c) ' + key + ' has two targets the same');
        if (vs.filter(v => v === a).length !== 1) f('(c) ' + key + ' does not have exactly one right target');
        if (tg.some(t => !t.name)) f('(c) ' + key + ' has a target with no name');
        const parts = T.parts(d); if (parts.length !== tg.length || parts.some(p => !/^(ghost-shadow|spot|sun-station|bin):/.test(p))) f(key + ': every target must be a named part of the model'); }
      else { const sh = reg.order({ d }); if (sh.join(', ') === a) f(key + ': the order tiles are laid out already in the right order'); if (sh.length > 4) f(key + ': more than 4 tiles to tap'); }
      /* (g) SET */
      if (d.k === 'st') { if (d.notches.length < 3 || d.notches.length > 5) f('(g) ' + key + ' has ' + d.notches.length + ' notches (3-5)'); if (d.start === a || d.notches.indexOf(d.start) < 0) f('(g) ' + key + ' starts on the answer or off the dial'); }
      /* (f) why line; (g) spoken line; How to do it */
      const why = reg.missSay({ d, a }), sp = T.speak(d), card = T.card(d), how = reg.howTo({ d });
      const picks = d.k === 'sq' ? [''] : T.targets(d).map(t => t.v).filter(v => v !== a);
      picks.forEach(p => { const w = reg.missSay({ d, a, pick: p }), pk = key + ' (picked ' + p + ')';
        if (!w || words(w) > 4 || est(w) > 2.0) f('(f) why line "' + w + '" (' + words(w) + ' words, ' + est(w).toFixed(2) + ' s; at most 4 words and 2.0 s): ' + pk);
        if (d.k === 'pr') { const sa = T.sideOf(a), sp2 = T.sideOf(p);
          if (a === 'none' && w !== T.WHY.none) f('(f) a hidden sun must say "No sun, no shadow.": ' + pk);
          else if (a !== 'none' && p === 'none' && w !== T.WHY.out) f('(f) "no shadow" picked in the sun must say "' + T.WHY.out + '": ' + pk);
          else if (sa && sp2 && sa !== sp2 && w !== T.WHY.side) f('(f) the wrong side must say "' + T.WHY.side + '", not "' + w + '": ' + pk);
          else if (p === 'short' && T.LEN[a] === 2 && w !== T.WHY.lower) f('(f) short picked at mid-morning or mid-afternoon must say "' + T.WHY.lower + '": ' + pk);
          else if (a === 'short' && p !== 'none' && w !== T.WHY.short) f('(f) a midday miss must say "' + T.WHY.short + '": ' + pk); }
        if (d.k === 'st' && d.want === 'longest' && w !== T.WHY.longest) f('(f) SET longest must say "' + T.WHY.longest + '": ' + pk);
        if (d.k === 'st' && d.want === 'shortest' && w !== T.WHY.shortest) f('(f) SET shortest must say "' + T.WHY.shortest + '": ' + pk);
        if (d.k === 'sp' && w !== T.WHY.spot) f('(f) the dark spot must say "' + T.WHY.spot + '": ' + pk); });
      if ((card.match(/stick's/g) || []).length > 1 || /the stick's (west|east)/.test(card)) f(key + ': garbled card "' + card + '"');
      if (!sp || words(sp) > 6) f('(g) spoken line "' + sp + '" (' + words(sp) + ' words; at most 6): ' + key);
      if (!card || card.length < sp.length) f(key + ': the card must carry the full question');
      if (!how || !how.steps || how.steps.length < 2) f(key + ': no How to do it steps');
      /* (h) Kodesh words and the Divine Name in every string the boy sees or hears */
      const strings = [why, sp, card, (how.steps || []).join(' '), how.example || ''].concat(d.k !== 'sq' ? T.targets(d).map(t => t.name) : T.TILES[d.from[0]]);
      strings.forEach(s => { const low = ' ' + String(s).toLowerCase().replace(/[^a-z' ]/g, ' ') + ' ';
        KODESH_SCAN.forEach(kw => { if (low.indexOf(' ' + kw + ' ') >= 0 && KODESH_OK.indexOf(kw) < 0) f('(h) "' + kw + '" is not on the Kodesh list: ' + s); });
        if (DIVINE.test(s)) f('(h) a Divine Name in: ' + s); });
    });
    /* (b) and (d): the lesson's own items and answers */
    const L = lessonBank(LESSON[l.id]); if (!L) { f(l.id + ': its lesson bank was not found in packs/ScienceMore.html'); return; }
    const ref = []; L.practice.forEach((x, i) => ref.push(['p' + (i + 1), x])); L.check.forEach((x, i) => ref.push(['c' + (i + 1), x]));
    const froms = {}; l.items.forEach(d => (d.from || []).forEach(r => { froms[r] = (froms[r] || 0) + 1; }));
    Object.keys(froms).forEach(r => { if (!ref.some(x => x[0] === r)) f('(d) ' + l.id + ' names lesson item ' + r + ', which does not exist'); });
    ref.forEach(([r]) => { if (!froms[r] && EXCUSED.indexOf(l.id + '.' + r) < 0) f('(d) ' + l.id + ' lesson item ' + r + ' has no game item'); });
    const byFrom = r => l.items.filter(d => (d.from || []).indexOf(r) >= 0);
    const SUN_OF = { 'early morning': 'early', noon: 'noon', 'late evening': 'late', 'sun low in the east': 'early', 'sun high in the sky': 'noon', 'no sun at all': 'none', midday: 'noon', lunchtime: 'noon' };
    const SH_OF = { 'long, toward the west': 'long-w', 'short, under the stick': 'short', 'long, toward the east': 'long-e', 'long shadow': ['long-w', 'long-e'], 'short shadow': 'short', 'no shadow': 'none' };
    const OB_OF = { 'a tree': 'tree', 'a fence': 'fence', 'a boy standing up': 'boy', 'a clear glass window': 'window', 'the open air': 'air', 'a wooden fence': 'fence', 'a parked car': 'cart', 'a clear window': 'window', 'clean air': 'air' };
    ref.forEach(([r, x]) => {
      if (x.t === 'pairs') x.pairs.forEach(([c, e]) => { const s = SUN_OF[c], want = [].concat(SH_OF[e]); const its = byFrom(r).filter(d => d.k === 'pr' && d.sun === s);
        if (!its.length) f('(b) ' + r + ' "' + c + ' -> ' + e + '": no PREDICT item with the sun at ' + s); its.forEach(d => { if (want.indexOf(T.answer(l.id, d)) < 0) f('(b) ' + r + ' "' + c + '" gives ' + T.answer(l.id, d) + ', the lesson says ' + e); }); });
      if (x.t === 'sort' && r === 'p2') x.items.forEach(it => { const s = SUN_OF[it.label], want = it.bin === 'L' ? 'long' : 'short', its = byFrom(r).filter(d => d.k === 'sl' && d.sun === s);
        if (!its.length) f('(b) ' + r + ' "' + it.label + '": no SORT item'); its.forEach(d => { if (T.answer(l.id, d) !== want) f('(b) ' + r + ' "' + it.label + '" gives ' + T.answer(l.id, d) + ', the lesson says ' + want); }); });
      if (x.t === 'sort' && r === 'p7') x.items.forEach(it => { const ob = OB_OF[it.label], want = it.bin === 'S' ? 'shadow' : 'light', its = byFrom(r).filter(d => d.k === 'sb' && d.ob === ob);
        if (!its.length) f('(b) ' + r + ' "' + it.label + '": no SORT item'); its.forEach(d => { if (T.answer(l.id, d) !== want) f('(b) ' + r + ' "' + it.label + '": ' + T.answer(l.id, d) + ' vs ' + want); }); });
      if (x.t === 'spotall' && r === 'p4') x.cells.forEach(cl => { const ob = OB_OF[cl.label], want = cl.ok ? 'shadow' : 'light', its = byFrom(r).filter(d => d.k === 'sb' && d.ob === ob);
        if (!its.length) f('(b) ' + r + ' "' + cl.label + '": no SORT item'); its.forEach(d => { if (T.answer(l.id, d) !== want) f('(b) ' + r + ' "' + cl.label + '": ' + T.answer(l.id, d) + ' vs ' + want); }); });
      if (x.t === 'spotall' && r === 'p5') { if (!byFrom(r).every(d => d.k === 'sp' && T.answer(l.id, d) === 'away')) f('(b) p5: the dark spot falls behind the thing, away from the light'); }
      if (x.t === 'order') { const its = byFrom(r).filter(d => d.k === 'sq'); if (!its.length) f('(b) ' + r + ': no SEQUENCE item'); its.forEach(d => { if (T.answer(l.id, d) !== x.tiles.join(', ')) f('(b) ' + r + ': the order is not the lesson\'s tiles'); }); }
      if (!x.t && x.o) { const rightW = x.o[0], its = byFrom(r); const ok = its.some(d => d.k === 'pr' && (rightW === 'short' ? T.answer(l.id, d) === 'short' : /^long/.test(T.answer(l.id, d))));
        if (!ok) f('(b) ' + r + ' "' + x.q + '" (' + rightW + '): no PREDICT item gives that answer'); }
    });
  });
  /* (g) the story's spoken lines */
  (T.story || []).forEach(s => { if (words(s) > 6) f('(g) story line "' + s + '" is over 6 words'); });
  if (!fails.length) oks.push('sky garden: ' + n + ' items in ' + G.levels.length + ' level(s) (' + G.levels.map(l => l.id).join(', ') + '), each answer re-derived from the sun\'s geometry and equal on the server and the page; ' + nWorld + ' world items with 2-9 named model targets and one right; every lesson practice and check item mapped; why lines 4 words / 2.0 s; spoken lines 6 words; SET 3-5 notches off the answer; Kodesh list kept; masters empty');
  return { fails, oks };
}
module.exports = { server };
if (require.main === module) { const r = server(); r.fails.forEach(x => console.log('FAIL', x)); r.oks.forEach(x => console.log('ok', x)); process.exit(r.fails.length ? 1 : 0); }
