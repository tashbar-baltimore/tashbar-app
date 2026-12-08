/* THE BUILDERS' YARD (Games Sprint row G-E5, docs/games/designs/G-E5.md; src/GameYard.js).
   server(): on the real server code (server/runtime.js), no boys needed:
             - every item of every level has exactly one right answer, and it agrees with a SECOND way of working it out, done on the digits
               as text (never the same arithmetic as answer());
             - every lesson example on the design page (section 2) is an item of its level with the lesson's answer;
             - the levels are chapter 1's rungs in the ladder's order (src/Placement.js MATH_K8), one rung after another, none skipped;
             - an item that is not in its level is refused; masters lists only the four PV rungs and real levels. Returns { fails, oks }. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm');

/* the second way: digits as text */
const T = n => String(n), D = n => T(n).split('').map(Number);
const PL = ['hundreds', 'tens', 'ones'];
function second(op, d) {
  if (op === 'build') return T(d[0]);
  if (op === 'place' || op === 'join') return (T(d[0]) + T(d[1]) + T(d[2])).replace(/^0+(?=\d)/, '');
  if (op === 'which') return PL[d[1]];
  if (op === 'has') { const h = d.slice(2).filter(x => T(x).charAt(d[0]) === T(d[1])); return h.length === 1 ? T(h[0]) : 'two or none'; }
  if (op === 'stretch') return T(d[0]).split('').map((c, i) => c === '0' ? '' : c + '00'.slice(0, 2 - i)).filter(Boolean).join(' + ');
  if (op === 'hop') { const a = T(d[0]), b = T(d[1]); const i = [0, 1, 2].filter(j => a.charAt(j) !== b.charAt(j)); if (!i.length) return 'none';
    const at = i[0], up = b > a; return (up ? '+' : '-') + ['100', '10', '1'][i.length > 1 ? at + i.length - 1 : at]; }
  if (op === 'part') { const s = T(d[0]); return s.charAt(d[1]) === '0' ? '0' : s.charAt(d[1]) + '00'.slice(0, 2 - d[1]); }
  if (op === 'cmp') { const a = T(d[0]), b = T(d[1]); return a === b ? '=' : a < b ? '<' : '>'; }   /* both have 3 digits: text order is number order */
  if (op === 'order') return d.map(T).sort().join(', ');
  if (op === 'jump') {
    const s = D(d[0]), k = d[1], at = Math.abs(k) === 100 ? 0 : Math.abs(k) === 10 ? 1 : 2, up = k > 0;
    for (let i = at; i >= 0; i--) { if (up) { if (s[i] < 9) { s[i]++; break; } s[i] = 0; if (i === 0) s.unshift(1); } else { if (s[i] > 0) { s[i]--; break; } s[i] = 9; } }
    return s.join('').replace(/^0+(?=\d)/, '');
  }
  return undefined;
}
const LESSON = [
  ['B1', [627], '627'], ['B1', [305], '305'], ['B2', [5, 5, 0, 1], '550'], ['B1', [865], '865'], ['B2', [4, 0, 7, 1], '407'], ['B2', [2, 0, 9], '209'], ['B2', [3, 0, 5], '305'],
  ['B3', [384, 0], 'hundreds'], ['B3', [384, 1], 'tens'], ['B3', [384, 2], 'ones'], ['B3', [305, 1], 'tens'], ['B3', [482, 1], 'tens'],
  ['B4', [1, 0, 350, 305, 530], '305'], ['B4', [2, 2, 424, 442, 427], '442'],
  ['E1', [445], '400 + 40 + 5'], ['E1', [256], '200 + 50 + 6'], ['E1', [312], '300 + 10 + 2'], ['E1', [563], '500 + 60 + 3'], ['E1', [305], '300 + 5'],
  ['E2', [864, 1], '60'], ['E2', [522, 1], '20'], ['E2', [463, 0], '400'], ['E2', [445, 1], '40'], ['E2', [305, 1], '0'],
  ['E3', [6, 4, 7], '647'], ['E3', [3, 9, 8], '398'], ['E3', [1, 6, 5], '165'], ['E3', [7, 2, 8], '728'], ['E3', [3, 0, 8], '308'],
  ['C1', [756, 754], '>'], ['C1', [319, 391], '<'], ['C1', [507, 507], '='], ['C1', [199, 201], '<'], ['C1', [308, 380], '<'], ['C1', [482, 428], '>'],
  ['C2', [389, 893, 298, 398], '298, 389, 398, 893'],
  ['J1', [179, 10], '189'], ['J1', [228, -10], '218'], ['J1', [845, -10], '835'], ['J1', [569, -10], '559'], ['J1', [569, 10], '579'],
  ['J2', [456, 100], '556'], ['J2', [179, 100], '279'], ['J2', [613, -100], '513'], ['J2', [738, -100], '638'], ['J2', [579, 100], '679'],
  ['J3', [295, 10], '305'], ['J3', [196, 10], '206'], ['J3', [602, -10], '592'], ['J3', [179, 1], '180'], ['J3', [180, -1], '179'],
  ['J4', [179, 189], '+10'], ['J4', [845, 835], '-10'], ['J4', [613, 513], '-100'], ['J4', [738, 638], '-100'], ['J4', [569, 559], '-10']
];
const RUNGS = ['MATH.PV.L03.02', 'MATH.PV.L03.03', 'MATH.PV.L03.01', 'MATH.PV.L03.04'];

function server() {
  const fails = [], oks = [], f = m => fails.push('builders\' yard (server): ' + m);
  const rt = createRuntime({ store: { books: {}, props: {} } });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  const L = ev('GC_GAMES.yard.levels.map(function (l) { return { id: l.id, op: l.op, ch: l.ch, skill: l.skill, name: l.name, items: l.items() }; })');
  const right = (lv, d) => ev('gcRight_(GC_GAMES.yard,' + JSON.stringify(lv) + ',' + JSON.stringify(d) + ')');

  /* 1. every item: one answer, the same both ways; all answers through the server's own gcRight_ for a sample */
  let n = 0; const bad = [];
  L.forEach(l => {
    if (l.items.length < 40) bad.push(l.id + ' has only ' + l.items.length + ' items');
    const ans = ev('GC_GAMES.yard.levels.filter(function (l) { return l.id === ' + JSON.stringify(l.id) + '; })[0].items().map(function (d) { return GC_GAMES.yard.answer(' + JSON.stringify(l.id) + ', d); })');
    const seen = {};
    l.items.forEach((d, i) => {
      n++; const a = ans[i], b = second(l.op, d);
      if (a == null || T(a) !== b) bad.push(l.id + ' ' + JSON.stringify(d) + ': answer ' + a + ', worked another way ' + b);
      if (l.op === 'jump' && !(Number(a) >= 100 && Number(a) <= 999)) bad.push(l.id + ' ' + JSON.stringify(d) + ': the answer must stay 100-999');
      if (l.op === 'order' && new Set(d).size !== 4) bad.push(l.id + ' ' + JSON.stringify(d) + ': four different loads');
      if (l.op === 'order' && d.map(T).join(', ') === b) bad.push(l.id + ' ' + JSON.stringify(d) + ': already in order');
      if (l.op === 'which' && new Set(D(d[0])).size !== 3) bad.push(l.id + ' ' + JSON.stringify(d) + ': digits must differ so the place is clear');
      if (l.op === 'part' && d[0] % 100 === 0 && second('part', d) === '0') bad.push(l.id + ' ' + JSON.stringify(d) + ': nothing left to show around the missing 0');
      if (l.op === 'join' && !(d[1] + d[2])) bad.push(l.id + ' ' + JSON.stringify(d) + ': nothing to squeeze');
      if (l.op === 'place' && d[1] !== 0 && d[2] !== 0) bad.push(l.id + ' ' + JSON.stringify(d) + ': a B2 item has a 0 place');
      const k = JSON.stringify(d); if (seen[k]) bad.push(l.id + ': the same item twice ' + k); seen[k] = 1;
    });
    if (l.op === 'jump') { const J = { J1: x => D(x[0] + x[1])[0] === D(x[0])[0] && (Math.abs(x[1]) === 10 || D(x[0] + x[1])[1] === D(x[0])[1]), J2: x => Math.abs(x[1]) === 100, J3: x => Math.abs(x[1]) === 10 ? D(x[0] + x[1])[0] !== D(x[0])[0] : Math.abs(x[1]) === 1 && D(x[0] + x[1])[1] !== D(x[0])[1] }[l.id]; if (J && l.items.some(x => !J(x))) bad.push(l.id + ': an item of another jump kind'); }
  });
  if (bad.length) f(bad.slice(0, 6).join('; ') + (bad.length > 6 ? ' (+' + (bad.length - 6) + ' more)' : ''));
  else oks.push('builders\' yard: all ' + n + ' items have one answer, the same worked two ways');
  const sh = (lv, d) => ev('GC_GAMES.yard.show(' + JSON.stringify(lv) + ',' + JSON.stringify(d) + ')');
  if (sh('B2', [4, 0, 7, 1]) !== '4 hundreds and 7 ones' || sh('E2', [305, 2]) !== '305 = 300 + ?' || sh('E2', [305, 1]) !== '305 = 300 + ? + 5') f('the 0 place must go unsaid where the lesson leaves it out (got ' + [sh('B2', [4, 0, 7, 1]), sh('E2', [305, 2]), sh('E2', [305, 1])].join(' | ') + ')');
  if (L.find(l => l.id === 'B2').items.filter(d => d[3]).length < 80) f('B2 needs many items with the 0 place left unsaid');
  const hopA = L.find(l => l.id === 'J4').items.map(d => second('hop', d));
  if (['+1', '-1', '+10', '-10', '+100', '-100'].some(k => hopA.filter(x => x === k).length < 30)) f('J4 needs every jump often');
  const cmpA = L.find(l => l.id === 'C1').items.map(d => second('cmp', d)), cnt = s => cmpA.filter(x => x === s).length;
  if (cnt('=') < cmpA.length * 0.05 || cnt('<') < cmpA.length * 0.3 || cnt('>') < cmpA.length * 0.3) f('C1 needs every sign often (< ' + cnt('<') + ', > ' + cnt('>') + ', = ' + cnt('=') + ')');

  /* 2. the lesson's own examples */
  const miss = LESSON.filter(([lv, d, want]) => right(lv, d) !== want);
  if (miss.length) f('lesson examples missing or wrong: ' + miss.map(x => x[0] + ' ' + JSON.stringify(x[1]) + ' -> ' + right(x[0], x[1])).join('; '));
  else oks.push('builders\' yard: all ' + LESSON.length + ' lesson examples are items with the lesson\'s answer');

  /* 3. the ladder: levels follow chapter 1's rungs in Placement order, none skipped */
  const order = ev('MATH_K8.map(function (r) { return r[0]; })').filter(id => RUNGS.indexOf(id) >= 0);
  const seq = []; L.forEach(l => { if (seq[seq.length - 1] !== l.skill) seq.push(l.skill); });
  if (JSON.stringify(order) !== JSON.stringify(RUNGS) || JSON.stringify(seq) !== JSON.stringify(RUNGS)) f('levels must follow the ladder ' + JSON.stringify(order) + ', one rung after another (got ' + JSON.stringify(seq) + ')');
  if (L.some(l => l.name.indexOf(ev('MATH_K8.filter(function (r) { return r[0] === ' + JSON.stringify(l.skill) + '; })[0][1]') + ':') !== 0)) f('each level\'s name starts with its rung\'s name');

  /* 4. refusals and masters */
  if (right('B1', [1000]) !== null || right('J1', [199, 10]) !== null || right('C2', [101, 110, 102, 120]) !== null || right('Z9', [100]) !== null) f('an item that is not in its level must be refused');
  const M = ev('GC_GAMES.yard.masters'), ids = L.map(l => l.id);
  if (JSON.stringify(Object.keys(M).sort()) !== JSON.stringify(RUNGS.slice().sort()) || Object.keys(M).some(k => M[k].some(x => (L.find(l => l.id === x) || {}).skill !== k)) || ids.some(i => !Object.keys(M).some(k => M[k].indexOf(i) >= 0))) f('masters must map each PV rung to exactly its own levels (got ' + JSON.stringify(M) + ')');
  if (ev('GC_GAMES.yard.target(2)') !== 9000 || ev('GC_GAMES.yard.target(5)') !== 7000) f('target: 9 s to Grade 3, 7 s after');
  if (!fails.length) oks.push('builders\' yard: chapter 1 levels on the ladder in order; refusals and masters right');
  try {   /* Stretch it: a wrong choice must never add up to the number too (455 = 400 + 5 + 50 is right as well) */
    const src = require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'src', 'GameYardUI.html'), 'utf8');
    const dg = n => [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10], pa = n => dg(n).map((x, i) => x * [100, 10, 1][i]).filter(x => x);
    const body = src.slice(src.indexOf('function stretchChoices'), src.indexOf('function hopChoices'));
    const sc = new Function('dig', 'shuffle', 'parts', 'function partsText(n) { return parts(n).join(" + "); }' + body + ' return stretchChoices;')(dg, a => a, pa);
    let bad = 0, few = 0; for (let n = 100; n < 1000; n++) { const o = sc(n); if (o.length < 3) few++; o.slice(1).forEach(c => { if (c.split(' + ').reduce((t, x) => t + Number(x), 0) === n) bad++; }); }
    if (bad || few) fails.push('builders\' yard: Stretch it has ' + bad + ' wrong choices that add up to the number and ' + few + ' numbers with under 3 choices');
    else oks.push('builders\' yard: Stretch it choices for 100-999: one right, every other one adds up to something else');
  } catch (e) { fails.push('builders\' yard: could not check the Stretch it choices: ' + String(e).slice(0, 120)); }
  return { fails, oks };
}
/* page(pg): a made-up Grade 3 boy opens The Builders' Yard (src/GameYardUI.html) at 1366 and 390 px on a pretend server: the story with one gold
   button and the yard's world; then a round of every level (its own input: pegs, the slip pad, tiles, line-up), where each screen fits, has at
   most one gold button and How to do it with steps and an example; a miss shows the right load drawn place by place; the build pegs never show
   a numeral; and a whole B1 round of 20 loads ends with the gate's course and a "Next time" line. Returns { fails, oks }. */
function freshView() {
  const rt = createRuntime({ store: { books: {}, props: {} } });
  return JSON.parse(vm.runInContext('(function(){ var G = GC_GAMES.yard; G.id = "yard"; var v = gcView_(G, { lv: {}, days: {}, boss: {} }, "TEST-GY3", 3, "2026-12-08"); v.today = { cents: 0, cap: 2500, rounds: 0, ms: 0 }; return JSON.stringify(v); })()', rt.ctx));
}
async function page(pg) {
  const fails = [], oks = [], view = freshView();
  for (const vp of [{ width: 1366, height: 768 }, { width: 390, height: 844 }]) {
    await pg.setViewportSize(vp); const at = 'builders yard page ' + vp.width + 'px: ';
    const r = await pg.evaluate(async (V0) => {
      const out = { bad: [], levels: [] }, bad = m => out.bad.push(m), sleep = ms => new Promise(x => setTimeout(x, ms)), Q = s => document.querySelector(s);
      if (!window.TLGAME || !TLGAME.has('yard')) { bad('GameYardUI.html did not load (the yard game is missing)'); return out; }
      if (['MATH.PV.L03.02', 'MATH.PV.L03.03', 'MATH.PV.L03.01', 'MATH.PV.L03.04'].some(k => TLGAME.gameFor && TLGAME.gameFor(k) !== 'yard')) bad('the four Grade 2 place-value lessons must offer The Builders’ Yard on their Done screen');
      const KEEP = { st: A.st, view: A.view, tok: SRV.token, run: window.google.script.run };
      const V = JSON.parse(JSON.stringify(V0)), orig = KEEP.run;
      const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
        return (...a) => setTimeout(() => {
          if (k === 'gcMine') return okf && okf(JSON.parse(JSON.stringify(V)));
          if (k === 'gcStart') return okf && okf({ ok: true, id: 'ytest' + Math.random().toString(36).slice(2, 10) });
          if (k === 'gcSave') return okf && okf({ ok: true, paid: [], cents: 0, qualified: true, newBest: false, best: 5000, mastered: [], cur: V.cur, levels: V.levels, today: V.today, boss: {}, masteredSkills: [] });
          return orig.withSuccessHandler(okf).withFailureHandler(nof)[k](...a); }, 20); } });
      window.google.script.run = chain(null, null);
      const tap = sel => { const b = Q('#tlg ' + sel); if (!b) return false; b.click(); return true; };
      const golds = () => document.querySelectorAll('#tlg .tlk-main').length;
      const fits = (sel, what) => { const e = Q(sel); if (!e) return bad(what + ' is missing'); const b = e.getBoundingClientRect(); if (b.left < -1 || b.right > innerWidth + 1 || b.top < -1 || b.bottom > innerHeight + 1) bad(what + ' does not fit the screen (' + Math.round(b.left) + ',' + Math.round(b.top) + ' to ' + Math.round(b.right) + ',' + Math.round(b.bottom) + ')'); };
      const waitFor = async (fn, ms) => { const t = Date.now(); while (Date.now() - t < (ms || 4000)) { if (fn()) return true; await sleep(40); } return false; };
      const playing = () => TLGAME.state() && TLGAME.state().round && !TLGAME.state().round.lock && TLGAME.state().screen === 'play';
      /* answer the item on screen the way a boy does, right (or with a wrong answer) */
      const answer = (R, right) => {
        const a = String(R.item.a);
        if (R.input === 'build') { const n = right ? Number(a) : Number(a) + (Number(a) % 10 === 9 ? -1 : 1), d = [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10];
          d.forEach((x, i) => tap('[data-tlg="bd"][data-bd="' + i + '"][data-bn="' + x + '"]')); return tap('[data-tlg="bd"][data-bd="ok"]'); }
        if (R.input === 'order') { const want = right ? a.split(', ') : a.split(', ').reverse(); want.forEach(w => tap('[data-tlg="o"][data-o="' + R.order.indexOf(w) + '"]')); return true; }
        if (R.input === 'choices') { const c = right ? a : R.choices.filter(x => x !== a)[0]; return tap('[data-tlg="c"][data-c="' + R.choices.indexOf(c) + '"]'); }
        const t = right ? a : String(Number(a) + 1); t.split('').forEach(ch => tap('[data-tlg="k"][data-k="' + ch + '"]')); if (TLGAME.state().round && !TLGAME.state().round.lock) tap('[data-tlg="k"][data-k="ok"]'); return true;
      };
      const INPUT = { B1: 'build', B2: 'pad', B3: 'choices', B4: 'choices', E1: 'choices', E2: 'pad', E3: 'pad', C1: 'choices', C2: 'order', J1: 'pad', J2: 'pad', J3: 'pad', J4: 'choices' };
      try {
        SRV.token = 't'; A.st = loadStudent({ id: 'TEST-GY3', name: 'Made-up Boy' }); A.st.grade = 3; A.st.skills = {}; A.st.balance = 5; A.view = 'hub';
        V.placed = true;
        for (const lv of Object.keys(INPUT)) {
          V.cur = lv; V.levels.forEach(l => { l.state = l.id === lv ? 'working' : (Object.keys(INPUT).indexOf(l.id) < Object.keys(INPUT).indexOf(lv) ? 'mastered' : 'new'); });
          if (!TLGAME.open('yard', { from: 'test' })) { bad('TLGAME.open must open The Builders’ Yard for a Grade 3 boy (' + lv + ')'); break; }
          if (lv === 'B1') {
            if (!(await waitFor(() => Q('#tlg [data-tlg="go"]') || Q('#tlg [data-tlg="play"]')))) bad('the story opening did not show');
            if (Q('#tlg [data-tlg="go"]')) { if (!/new quarter/.test(Q('#tlg').innerText)) bad('the opening tells the yard’s story (the new quarter)'); if (golds() !== 1) bad('the opening has exactly one gold button (got ' + golds() + ')'); }
            if (!(await waitFor(() => Q('#tlg canvas'), 5000))) bad('the yard’s world (a canvas) is missing');
          }
          if (Q('#tlg [data-tlg="go"]')) tap('[data-tlg="go"]');
          if (!(await waitFor(() => Q('#tlg [data-tlg="play"]'), 4000))) { bad(lv + ': the map with its Build button did not show'); TLGAME.close(); continue; }
          if (golds() !== 1) bad(lv + ': the map has exactly one gold button (got ' + golds() + ')');
          tap('[data-tlg="play"]'); if (!(await waitFor(playing, 4000))) { bad(lv + ': the round did not start'); TLGAME.close(); continue; }
          let R = TLGAME.state().round;
          if (R.item.lv === lv && R.input !== INPUT[lv]) bad(lv + ': its answer input must be ' + INPUT[lv] + ' (got ' + R.input + ')');
          fits('#tlg .tlg-card', lv + ' question card'); fits('#tlg .tlg-pad', lv + ' answer controls');
          if (golds() > 1) bad(lv + ': the play screen has at most one gold button (got ' + golds() + ')');
          if (document.documentElement.scrollWidth > innerWidth + 1) bad(lv + ': the game makes the page scroll sideways');
          if (R.input === 'build' && /\d/.test(Q('#tlg .tlg-pad').innerText)) bad(lv + ': the build pegs must never show a numeral (got "' + Q('#tlg .tlg-pad').innerText.replace(/\s+/g, ' ').slice(0, 80) + '")');
          tap('[data-tlg="how"]'); await waitFor(() => Q('#tlg .tlg-steps'));
          if (document.querySelectorAll('#tlg .tlg-steps li').length < 2 || !Q('#tlg .tlg-ex') || Q('#tlg .tlg-ex').innerText.trim().length < 8) bad(lv + ': How to do it gives 2+ steps and a worked example');
          tap('[data-tlg="unhow"]'); await waitFor(playing);
          R = TLGAME.state().round; answer(R, false);
          if (!(await waitFor(() => Q('#tlg .tlg-why svg, #tlg .tlg-why .tly-line'), 1500))) bad(lv + ': a miss must show the right load (a picture) or the right line-up');
          await sleep(2400);
          let n = 0, guard = 0;
          while (TLGAME.state() && TLGAME.state().round && guard++ < (lv === 'B1' ? 40 : 3)) {
            if (!(await waitFor(playing, 4000))) break; R = TLGAME.state().round;
            if (!R.item.a || R.item.a === 'null') { bad(lv + ': an item with no answer ' + JSON.stringify(R.item.d)); break; }
            if (R.input === 'choices' && R.choices.indexOf(String(R.item.a)) < 0) bad(lv + ': the right tile is missing for ' + JSON.stringify(R.item.d));
            if (R.input === 'choices' && new Set(R.choices).size !== R.choices.length) bad(lv + ': two tiles are the same for ' + JSON.stringify(R.item.d));
            answer(R, true); n++; await sleep(330);
          }
          out.levels.push(lv + ':' + n);
          if (lv === 'B1') {
            if (!(await waitFor(() => /loads?|course/i.test((Q('#tlg .tlg-panel') || {}).innerText || ''), 6000))) bad('B1: the end card must name the loads sent and the gate’s course');
            else if (!/Next time:/.test(Q('#tlg .tlg-panel').innerText)) bad('B1: the end card says "Next time: ..."');
          }
          TLGAME.close(); await sleep(120);
        }
      } catch (e) { bad('crashed: ' + String(e && e.stack || e).slice(0, 300)); }
      try { TLGAME.close(); } catch (e) {}
      A.st = KEEP.st; A.view = KEEP.view; SRV.token = KEEP.tok; window.google.script.run = KEEP.run;
      return out;
    }, view);
    r.bad.forEach(m => fails.push(at + m));
    if (!r.bad.length) oks.push(at + 'every level plays with its own input (' + r.levels.join(' ') + '), one gold button, How to do it, a miss drawn place by place, no numeral on the pegs, the end card');
  }
  return { fails, oks };
}
module.exports = { server, page, view: freshView };
