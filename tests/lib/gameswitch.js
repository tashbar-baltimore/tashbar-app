/* THE SWITCH YARD (Games Sprint row G-E3, docs/games/designs/G-E3.md; src/GameSwitch.js, src/GameSwitchUI.html).
   server(): on the real server code with MADE-UP boys only:
             - every car of every line has exactly one right track, on the line's tracks; one lit word in a sentence of 8 words or fewer; no
               car twice; every track of a line has 4+ cars; the two-jobs rule (a word with two jobs is lit only in the Junction, where every
               car has its why; elsewhere a lit word always goes to the same track); the server refuses a car that is not in its line;
             - masters is empty (LANG.GRAM is a BOTH unit: the lesson decides mastery); the game lights its own island in My Kingdom;
             - a Grade 1 boy is refused; a Grade 5 boy starts at the first line with a 5 second goal;
             - placement places the lines he knows and pays nothing; 20 right cars pay exactly $4.00 (20 x 10c + 2 x $1); 12 cars with 2
               wrong pay exactly $1.00; the day's games money never passes $25; two strong days master the LINE but never a lesson;
               every answer is an evidence row under its line's skill.
   page(pg):  a made-up Grade 5 boy opens The Switch Yard at 1366 and 390 px: the story, placement, the station on his map, a round with
             the levers (always in the same order; a miss shows the right track and why, How to do it), 20 cars fill the train, the end
             card says what is next; every kind of car (three tracks, two jobs, time tracks) draws; the flat yard works; the time the game
             takes between cars lets a boy reach 12+ answers a minute. Returns { fails, oks }. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm'), fs = require('fs'), path = require('path');
const TRACKS = { ppt: ['Person', 'Place', 'Thing'], pos2: ['Noun', 'Verb'], num: ['One', 'Many'], pos3: ['Noun', 'Verb', 'Describing'], time: ['Past', 'Present', 'Future'],
  grp: ['One thing', 'Group'], adv: ['What kind', 'How'], abs: ['Thing', 'Idea'], fix: ['Right', 'Mistake'], pos4: ['Noun', 'Verb', 'Describing', 'Adverb'] };
/* PAIR lines: the levers are the car's own two words, always in the same order: one-group verb or describing word first, many verb or -ly word second */
const PAIR = { agr: d => { const o = ['is', 'was', 'has'], m = ['are', 'were', 'have'], k = o.indexOf(d[1]) >= 0 ? o.indexOf(d[1]) : m.indexOf(d[1]); return k < 0 ? null : [o[k], m[k]]; },
  find: d => { const ws = String(d[0]).toLowerCase().replace(/[.,!?*]/g, '').split(/\s+/), i = ws.indexOf(String(d[1]).toLowerCase()), j = ws.indexOf(String(d[3]).toLowerCase()); return i < 0 || j < 0 || i === j ? null : i < j ? [d[1], d[3]] : [d[3], d[1]]; },
  form: d => { const ly = [d[1], d[3]].filter(x => /ly$/.test(x)); return ly.length === 1 ? [d[1], d[3]].filter(x => !/ly$/.test(x)).concat(ly) : null; } };
/* rungs between the game's first and last that are taught only (not a sort), as the design page says */
const TAUGHT_ONLY = ['LANG.GRAM.L03.04', 'LANG.GRAM.L03.06'];
/* common words with two jobs out of a sentence (noun and verb, or describing word and verb): lit only in the Junction (J1, J2) */
const TWO_JOBS = ('play run jump walk light fish drink paint watch wave push kick help hope dream rest race plant sail answer lift wish cold clean ' +
  'dry kind round open last empty warm slow smooth calm wet fly cry park rain snow smell cook call love hug step climb swim sleep nap hop skip fall ' +
  'ride turn check mail book store bike star dance cut hit water tie fix trust quiet sharp fast hurt rock train ship bark sign land show ' +
  'ring sound well fair right left back point mark top place face hand head time work cover cross dress drop fire stamp track switch').split(' ');

function server() {
  const fails = [], oks = [], f = m => fails.push('switch yard (server): ' + m), BOOK = 'SELFTEST_GSW1';
  const store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } };
  const rt = createRuntime({ store });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  const res = (fn, ...a) => { try { return rt.call(fn, a); } catch (e) { return { error: String(e && e.message || e) }; } };

  /* 1. every car has one right track, on the line's tracks; the two-jobs rule */
  const L = ev('GC_GAMES["switch"].levels.map(function (l) { return { id: l.id, name: l.name, op: l.op, ch: l.ch, skill: l.skill, items: l.items() }; })');
  let n = 0; const bad = [], same = {};
  L.forEach(l => {
    const seen = {}, per = {}, pair = PAIR[l.op], tr = pair ? null : TRACKS[l.op], junction = /^J/.test(l.id);
    if (pair) { const sides = [0, 0]; l.items.forEach(d => { const ring = pair(d), k = /^(agr|form|find)$/.test(l.op) && ring ? ring.indexOf(d[1]) : -1;
        if (!ring || ring.indexOf(d[3]) < 0 || d[1] === d[3]) bad.push(l.id + ' ' + JSON.stringify(d) + ': the two words must be a real pair (is/are, was/were, has/have; a word and its -ly)'); else sides[k]++;
        if (l.op === 'find') { if (/[_*]/.test(d[0])) bad.push(l.id + ' ' + JSON.stringify(d) + ': a find-it car is a plain sentence (no gap, nothing lit)');
          if (!/ed$|^(ate|sang|drove|hid|found|told|swam|built|blew|drank|caught|ran|sat|saw|went|slept)$/.test(d[1]) || /ed$/.test(d[3]) || /^(is|are|was|were)$/.test(d[3])) bad.push(l.id + ' ' + JSON.stringify(d) + ': the action word is a past verb and the other word a naming word');
          if (String(d[0]).toLowerCase().split(/\s+/).filter(w => /^(is|are|was|were|has|have)[.!?]?$/.test(w)).length) bad.push(l.id + ' ' + JSON.stringify(d) + ': no second verb in a find-it sentence'); }
        else if (String(d[0]).split('_').length !== 2) bad.push(l.id + ' ' + JSON.stringify(d) + ': exactly one gap _');
        if (l.op === 'agr' && !/\*[^*]+\*/.test(d[0])) bad.push(l.id + ' ' + JSON.stringify(d) + ': the subject noun is lit');
        if (l.op === 'form' && ring && d[1] === ring[1] && !/^[a-z]+ly tells how/i.test(d[2])) bad.push(l.id + ' ' + JSON.stringify(d) + ': an -ly answer says it tells how');
        if (!d[2] || d[2].toLowerCase().indexOf(String(d[1]).toLowerCase()) < 0) bad.push(l.id + ' ' + JSON.stringify(d) + ': the why names the right word');
        const right = ev('gcRight_(GC_GAMES["switch"],' + JSON.stringify(l.id) + ',' + JSON.stringify(d) + ')'); if (right !== d[1]) bad.push(l.id + ' ' + JSON.stringify(d) + ': the server\'s word is ' + right);
        if (String(d[0]).replace(/\*/g, '').split(/\s+/).length > 8) bad.push(l.id + ': 8 words at most');
        n++; });
      if (sides[0] < 4 || sides[1] < 4) bad.push(l.id + ': each lever must be right at least 4 times (got ' + sides.join(', ') + ')');
      if (l.items.length < 20) bad.push(l.id + ' has only ' + l.items.length + ' cars'); return; }
    if (!tr) bad.push(l.id + ': unknown tracks ' + l.op);
    if (l.items.length < 20) bad.push(l.id + ' has only ' + l.items.length + ' cars (a round needs 20)');
    if (!/^LANG\.GRAM\.L0\d\.0\d$/.test(l.skill)) bad.push(l.id + ': the skill must be a LANG.GRAM rung (got ' + l.skill + ')');
    l.items.forEach(d => {
      n++; const key = JSON.stringify(d), right = ev('gcRight_(GC_GAMES["switch"],' + JSON.stringify(l.id) + ',' + key + ')');
      const m = /^[^*]*\*([^*]+)\*[^*]*$/.exec(d[0] || ''), w = m ? m[1].toLowerCase() : '', words = String(d[0]).replace(/\*/g, '').split(/\s+/).length;
      if (right !== d[1] || !tr || tr.indexOf(right) < 0) bad.push(l.id + ' ' + key + ': the server\'s track is ' + right);
      if (!m) bad.push(l.id + ' ' + key + ': exactly one lit *word* in the sentence');
      if (words > 8) bad.push(l.id + ' ' + key + ': ' + words + ' words (8 at most)');
      if (seen[key]) bad.push(l.id + ': the same car twice'); seen[key] = 1;
      per[d[1]] = (per[d[1]] || 0) + 1;
      if (junction && !(d[2] && d[2].indexOf(m ? m[1] : '#') >= 0)) bad.push(l.id + ' ' + key + ': a Junction car needs its why, naming the word');
      if (!junction && d[1] === 'Describing' && w.length > 4 && /ed$/.test(w)) bad.push(l.id + ' ' + key + ': an -ed describing word belongs only in the Junction');
      if (/^(is|are|was|were|am|be)$/.test(w)) bad.push(l.id + ' ' + key + ': never light a linking verb');
      if (l.op === 'fix' && !(d[2] && d[2].toLowerCase().indexOf(w) === 0)) bad.push(l.id + ' ' + key + ': a right-or-mistake car needs its why, naming the word');
      if (l.op !== 'time' && l.op !== 'fix' && !junction && TWO_JOBS.indexOf(w) >= 0) bad.push(l.id + ' ' + key + ': "' + w + '" has two jobs; it belongs only in the Junction');
      if (l.op === 'time' && d[1] === 'Future' && !/^will /.test(w)) bad.push(l.id + ' ' + key + ': a Future car lights will + verb');
      if (l.op === 'time' && d[1] !== 'Future' && /\bwill\b/.test(w)) bad.push(l.id + ' ' + key + ': will means Future');
      if (!junction) { const k = l.op.replace(/^pos\d$/, 'pos') + ':' + w; if (same[k] && same[k] !== d[1]) bad.push(l.id + ' ' + key + ': "' + w + '" goes to ' + same[k] + ' in another line'); same[k] = d[1]; }
    });
    (tr || []).forEach(t => { if ((per[t] || 0) < 4) bad.push(l.id + ': the ' + t + ' track has only ' + (per[t] || 0) + ' cars (4 at least)'); });
  });
  if (bad.length) f(bad.slice(0, 8).join('; '));
  /* THE LADDER (master prompt 2.0, B11): every level is a real LANG.GRAM rung, in the ladder's teaching order (the GRAM lane), none skipped
     but the taught-only ones, each level's name is its rung's name, and every answer is evidence under its level's rung */
  { const sf = JSON.parse(vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'SkillFlowData.js'), 'utf8') + ';SF_DATA_JSON'));
    const edges = [], names = {}; (function walk(o) { if (Array.isArray(o)) { if (o.length === 3 && o[2] === 'lane' && /^LANG\.GRAM\./.test(o[0])) edges.push(o); else o.forEach(walk); } else if (o && typeof o === 'object') { if (o.id && /^LANG\.GRAM\./.test(o.id) && o.name) names[o.id] = o.name; Object.values(o).forEach(walk); } })(sf);
    const next = {}, has = {}; edges.forEach(e => { next[e[0]] = e[1]; has[e[1]] = 1; }); let cur = Object.keys(next).find(k => !has[k]); const lane = []; while (cur && lane.length < 80) { lane.push(cur); cur = next[cur]; }
    const idx = L.map(l => lane.indexOf(l.skill));
    if (idx.some(i => i < 0)) f('every level must be a rung of the LANG.GRAM ladder (got ' + L.filter((l, i) => idx[i] < 0).map(l => l.id + ' ' + l.skill).join(', ') + ')');
    else {
      if (idx.some((v, i) => i && v < idx[i - 1])) f('the levels must follow the ladder order: ' + L.map(l => l.skill).join(', '));
      const used = new Set(L.map(l => l.skill)), miss = lane.slice(idx[0], idx[idx.length - 1] + 1).filter(k => !used.has(k) && TAUGHT_ONLY.indexOf(k) < 0);
      if (miss.length) f('no rung may be skipped between the first and last level: ' + miss.join(', '));
      const nb = L.filter(l => names[l.skill] && l.name.replace(/ \d$/, '') !== names[l.skill]); if (nb.length) f('each level is named for its rung: ' + nb.map(l => l.id + ' "' + l.name + '" is ' + names[l.skill]).join('; '));
    }
    const skb = []; L.forEach(l => l.items.slice(0, 3).forEach(d => { const k = ev('gcSkillOf_(GC_GAMES["switch"], GC_GAMES["switch"].levels.filter(function (x) { return x.id === ' + JSON.stringify(l.id) + '; })[0], ' + JSON.stringify(d) + ')'); if (k !== l.skill) skb.push(l.id + ' -> ' + k); }));
    if (skb.length) f('every answer is evidence under its level\'s one rung: ' + skb.slice(0, 4).join('; ')); }
  if (n < 250) f('The Switch Yard should have every line full (got ' + n + ' cars)');
  if (ev('gcRight_(GC_GAMES["switch"], "N1", ["The *dog* ran away.", "Noun"])') !== null || ev('gcRight_(GC_GAMES["switch"], "N1", ' + JSON.stringify(L.find(l => l.id === 'D1').items[0]) + ')') !== null) f('a car that is not in its line must be refused');
  if (Object.keys(ev('GC_GAMES["switch"].masters')).length) f('masters must stay empty: LANG.GRAM is a BOTH unit, the lesson check decides mastery');
  if (ev('GK_REGIONS.filter(function (r) { return r.id === "market"; })[0].games').indexOf('switch') < 0) f('The Switch Yard must light its own island in My Kingdom');

  /* 2. boys: K-1 refused, a Grade 5 boy starts at N1 */
  const TABLES = ev('TABLES'), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(t => { bk.tabs['TL ' + t] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + t); });
  res('msBootstrap');
  const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', rt.ctx);
  const boys = [['TESTSW01', 'Made-up Boy F', '7531', 'grade 5'], ['TESTSW02', 'Made-up Boy G', '7532', 'grade 1']];
  const roster = bk.tabs.MS_Roster.rows; boys.forEach((b, i) => { const row = roster[0].map(() => ''); row[0] = b[0]; row[1] = b[1]; row[5] = 'swsalt' + i; row[6] = H('swsalt' + i, b[2]); row[7] = true; row[8] = b[3]; roster.push(row); });
  const A = res('msSignInFast', '7531'), B = res('msSignInFast', '7532');
  if (!A || !A.token || !B || !B.token) return { fails: fails.concat('switch yard (server): the made-up boys could not sign in'), oks };
  const SID = 'TESTSW01', setDay = d => vm.runInContext('gcDay_ = function () { return ' + JSON.stringify(d) + '; }', rt.ctx);
  const gcCents = day => ev("moneyRowsFor_('" + SID + "')").filter(r => /^gc:/.test(r.key) && (!day || r.key.indexOf(':' + day + ':') > 0)).reduce((a, r) => a + r.cents, 0);
  setDay('2026-12-03');
  const k1 = res('gcMine', B.token, 'TESTSW02', 'switch'); if (!k1 || k1.ok !== false || k1.why !== 'k1') f('a Grade 1 boy must be refused');
  const m0 = res('gcMine', A.token, SID, 'switch');
  if (!m0 || !m0.ok || m0.cur !== 'N1' || m0.placed || m0.levels.length !== 22 || m0.target !== 5000 || (m0.chapters || []).length !== 5) f('a new Grade 5 boy: cur N1, not placed, 22 lines on 5 platforms, a 5 second goal (got ' + JSON.stringify(m0 && { cur: m0.cur, n: m0.levels && m0.levels.length, t: m0.target, e: m0.error }) + ')');
  let NOW = Date.parse('2026-12-03T15:00:00Z'); vm.runInContext('gcNow_ = function () { return globalThis.__gcNow; };', rt.ctx);
  const tick = ms => { NOW += ms; vm.runInContext('globalThis.__gcNow = ' + NOW, rt.ctx); }; tick(0);
  const start = () => { const r = res('gcStart', A.token, SID, 'switch'); tick(600000); return r && r.id; };
  const items = id => L.find(l => l.id === id).items, trOf = id => TRACKS[L.find(l => l.id === id).op];
  const ans = (id, d, ms, wrong) => ({ lv: id, d, g: wrong ? trOf(id).filter(t => t !== d[1])[0] : d[1], ms });
  /* 3. placement: N1, N2 right at speed, N3 missed -> placed 2 lines, cur N3, no money */
  const place = [];
  ['N1', 'N2'].forEach(id => place.push(ans(id, items(id)[1], 2500), ans(id, items(id)[2], 3000)));
  place.push(ans('N3', items('N3')[3], 2500, true), ans('N3', items('N3')[4], 2500, true));
  const p = res('gcSave', A.token, SID, 'switch', { id: start(), mode: 'place', answers: place });
  if (!p || !p.ok || p.cur !== 'N3' || (p.placedNow || []).length !== 2 || p.cents !== 0 || gcCents() !== 0) f('placement must place N1 and N2, move him to N3 and pay nothing (got ' + JSON.stringify(p && { cur: p.cur, pl: p.placedNow, c: p.cents, e: p.error, w: p.why }) + ')');
  /* 4. 20 right cars on N3: exactly $4.00, opens the next line */
  const round = (id, k, ms, wrongAt) => { const I = items(id), a = []; for (let i = 0; i < k; i++) a.push(ans(id, I[i % I.length], ms, wrongAt && wrongAt.indexOf(i) >= 0)); return { id: start(), mode: 'play', lv: id, answers: a }; };
  const r1 = res('gcSave', A.token, SID, 'switch', round('N3', 20, 3000));
  if (!r1 || !r1.ok || r1.cents !== 400 || r1.built !== 'N3' || r1.cur !== 'N4') f('20 right cars pay exactly $4.00 and open the next line (got ' + JSON.stringify(r1 && { c: r1.cents, b: r1.built, cur: r1.cur, e: r1.error, w: r1.why }) + ')');
  /* 5. a wrong track pays nothing: 12 cars, 2 wrong -> 10 x 10c, no streak dollar */
  const before = gcCents(), r2 = res('gcSave', A.token, SID, 'switch', round('P1', 12, 3000, [3, 8]));
  if (!r2 || r2.cents !== 100 || gcCents() - before !== 100) f('12 cars with 2 wrong pay exactly $1.00 (10 right x 10c, no run of 10) (got ' + JSON.stringify(r2 && (r2.cents != null ? r2.cents : r2.error || r2.why)) + ')');
  /* 6. the day's cap: round after round on his line never passes $25 */
  for (let i = 0; i < 8; i++) res('gcSave', A.token, SID, 'switch', round('P1', 20, 3000));
  if (gcCents('2026-12-03') !== 2500) f('games money for a day stops at exactly $25.00 (got ' + gcCents('2026-12-03') + ' cents)');
  /* 7. a second strong day on N3 masters the line, and never a lesson (BOTH) */
  setDay('2026-12-04'); const r3 = res('gcSave', A.token, SID, 'switch', round('N3', 20, 3000));
  if (!r3 || !(r3.mastered || []).includes('N3') || (r3.masteredSkills || []).length) f('two strong days master the line N3 but never mark a lesson mastered (got ' + JSON.stringify(r3 && { m: r3.mastered, s: r3.masteredSkills, e: r3.error }) + ')');
  /* 8. evidence rows under the skill, phase game */
  const evRows = bk.tabs.MS_Evidence ? bk.tabs.MS_Evidence.rows.filter(r => r[1] === SID && r[3] === 'game') : [];
  if (evRows.length < 60 || !evRows.some(r => r[2] === 'LANG.GRAM.L02.01') || !evRows.some(r => r[2] === 'LANG.GRAM.L01.01') || !evRows.some(r => r[2] === 'LANG.GRAM.L01.02')) f('every answer is an evidence row under its line\'s skill (got ' + evRows.length + ')');
  if (ev('GC_GAMES["switch"].show("J1", ["We *play* ball at recess.", "Verb", "x"])') !== 'We play ball at recess. (play)') f('the gap map shows the sentence and its lit word');
  if (!fails.length) oks.push('switch yard (server): ' + n + ' cars on 22 lines, one LANG.GRAM rung each in ladder order, each with one right track, the two-jobs rule kept; placement pays nothing; 20 cars pay $4.00; wrong tracks pay nothing; the day stops at $25; two strong days master a line, never a lesson (BOTH); evidence under each skill');
  return { fails, oks };
}

/* the page: a made-up Grade 5 boy, the server faked from the REAL server's view of a new boy */
function freshView() {
  const store = { books: {}, props: {} }, rt = createRuntime({ store });
  return JSON.parse(vm.runInContext('(function(){ var G = GC_GAMES["switch"]; G.id = "switch"; var v = gcView_(G, { lv: {}, days: {}, boss: {} }, "TEST-SW9", 5, "2026-12-03"); v.today = { cents: 0, cap: 2500, rounds: 0, ms: 0 }; return JSON.stringify(v); })()', rt.ctx));
}
async function page(pg) {
  const fails = [], oks = [], view = freshView();
  for (const vp of [{ width: 1366, height: 768 }, { width: 390, height: 844 }]) {
    await pg.setViewportSize(vp); const at = 'switch yard page ' + vp.width + 'px: ';
    const r = await pg.evaluate(async (V0) => {
      const out = { bad: [], saves: [], gaps: [] }, bad = m => out.bad.push(m), sleep = ms => new Promise(x => setTimeout(x, ms)), Q = s => document.querySelector(s);
      if (!window.TLGAME || !TLGAME.has('switch')) { bad('GameSwitchUI.html did not load (the switch yard game is missing)'); return out; }
      const KEEP = { st: A.st, view: A.view, tok: SRV.token, run: window.google.script.run };
      const V = JSON.parse(JSON.stringify(V0)), orig = KEEP.run;
      const setState = (id, s) => { V.levels.forEach(l => { if (l.id === id) l.state = s; }); };
      const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
        return (...a) => setTimeout(() => {
          if (k === 'gcMine') return okf && okf(JSON.parse(JSON.stringify(V)));
          if (k === 'gcStart') return okf && okf({ ok: true, id: 'rtest' + Math.random().toString(36).slice(2, 10) });
          if (k === 'gcSave') { const R0 = a[3]; out.saves.push(R0);
            if (R0.mode === 'place') { setState('N1', 'placed'); V.cur = 'N2'; V.placed = true; return okf && okf({ ok: true, paid: [], cents: 0, placedNow: ['N1'], cur: 'N2', levels: V.levels, today: V.today, boss: {}, masteredSkills: [] }); }
            const right = R0.answers.filter(x => x.g === x.d[1]).length; V.today.cents += right * 10;
            return okf && okf({ ok: true, paid: [{ why: 'right answer', cents: right * 10 }], cents: right * 10, qualified: true, newBest: false, best: 3000, mastered: [], built: R0.lv, cur: 'D1', levels: V.levels, today: V.today, boss: {}, masteredSkills: [], balance: 20 });
          }
          return orig.withSuccessHandler(okf).withFailureHandler(nof)[k](...a); }, 20); } });
      window.google.script.run = chain(null, null);
      const tap = sel => { const b = Q('#tlg ' + sel); if (!b) return false; b.click(); return true; };
      const pickTrack = (t) => { const R = TLGAME.state().round, i = R.choices.indexOf(String(t)); return tap('[data-tlg="c"][data-c="' + i + '"]'); };
      const wrongOf = R => R.choices.filter(c => c !== String(R.item.a))[0];
      const golds = () => document.querySelectorAll('#tlg .tlk-main').length;
      const fits = (sel, what) => { const e = Q(sel); if (!e) return bad(what + ' is missing'); const b = e.getBoundingClientRect(); if (b.left < -1 || b.right > innerWidth + 1 || b.top < -1 || b.bottom > innerHeight + 1) bad(what + ' does not fit the screen (' + Math.round(b.left) + ',' + Math.round(b.top) + ',' + Math.round(b.right) + ',' + Math.round(b.bottom) + ')'); };
      const tilesFit = () => [...document.querySelectorAll('#tlg [data-tlg="c"]')].forEach(b => { if (b.scrollWidth > b.clientWidth + 2) bad('the lever "' + b.textContent + '" is cut off'); });
      const waitFor = async (fn, ms) => { const t = Date.now(); while (Date.now() - t < (ms || 4000)) { if (fn()) return true; await sleep(40); } return false; };
      try {
        SRV.token = 't'; A.st = loadStudent({ id: 'TEST-SW9', name: 'Made-up Boy' }); A.st.grade = 5; A.st.skills = {}; A.st.balance = 12; A.view = 'hub';
        try { localStorage.removeItem('tlg-switch-seen-TEST-SW9'); } catch (e) {}
        /* 1. the story, one gold button, the yard */
        if (!TLGAME.open('switch', { from: 'test' })) bad('TLGAME.open must open The Switch Yard for a Grade 5 boy');
        if (!(await waitFor(() => Q('#tlg .tlg-panel h2') && /Switch Yard/.test(Q('#tlg .tlg-panel').innerText) && Q('#tlg [data-tlg="go"]')))) bad('the story opening did not show');
        if (!/Find my line/.test(Q('#tlg [data-tlg="go"]').textContent)) bad('the opening button says "Find my line"');
        if (golds() !== 1) bad('the opening has exactly one gold button (got ' + golds() + ')');
        if (!Q('#tlg canvas')) bad('the yard (a canvas) is missing');
        /* 2. placement: N1 right twice, then N2 wrong twice -> his yard starts at N2 */
        tap('[data-tlg="go"]'); await waitFor(() => TLGAME.state() && TLGAME.state().round);
        for (let i = 0; i < 4; i++) { await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock && TLGAME.state().screen === 'play'); const R = TLGAME.state().round; if (!R) break; await sleep(480); pickTrack(R.item.lv === 'N1' ? R.item.a : wrongOf(R)); await sleep(R.item.lv === 'N1' ? 400 : 2400); }
        if (!(await waitFor(() => Q('#tlg [data-tlg="play"]'), 6000))) bad('after placement the map with its Open button must show');
        const pl = out.saves.find(x => x.mode === 'place'); if (!pl || pl.answers.length !== 4) bad('placement must save its 4 answers (got ' + JSON.stringify(pl && pl.answers.length) + ')');
        /* 3. the map: the station, Reb Yona's moment, the goal, the lines running, one gold button, no bridge or door words */
        const mapTxt = Q('#tlg .tlg-panel').innerText;
        if (!Q('#tlg svg.sw-station')) bad('the map must show the station');
        if (!/Reb Yona/.test(mapTxt) || !/Goal:/.test(mapTxt) || !/Lines running for good: 0 of 22/.test(mapTxt)) bad('the map shows Reb Yona\'s moment, the platform\'s goal and the lines running (got "' + mapTxt.replace(/\s+/g, ' ').slice(0, 200) + '")');
        if (/bridge|stone|\bdoor\b|\block\b/i.test(mapTxt)) bad('the map must not talk about bridges, stones, doors or locks');
        if (!/^Open: Action Words 1/.test(Q('#tlg [data-tlg="play"]').textContent.trim())) bad('the map must offer the next line, Action Words 1');
        if (golds() !== 1) bad('the map has exactly one gold button (got ' + golds() + ')');
        /* 4. a round: the levers, How to do it, one miss (the right track and why), then 20 cars */
        tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
        fits('#tlg .tlg-keys', 'the levers'); fits('#tlg .tlg-card', 'the car card'); tilesFit();
        { const kb = Q('#tlg .tlg-keys').getBoundingClientRect(), cb = Q('#tlg .tlg-card').getBoundingClientRect(); if (kb.left < cb.right - 1 && kb.top < cb.bottom - 1 && kb.bottom > cb.top + 1) bad('the levers cover the car card'); }
        if (Q('#tlg [data-tlg="k"]')) bad('no number pad in the yard');
        if (golds() > 1) bad('the play screen has at most one gold button');
        if (document.documentElement.scrollWidth > innerWidth + 1) bad('the game makes the page scroll sideways');
        tap('[data-tlg="how"]'); await waitFor(() => Q('#tlg .tlg-steps'));
        if (document.querySelectorAll('#tlg .tlg-steps li').length < 2 || !Q('#tlg .tlg-ex') || !/ track\./.test(Q('#tlg .tlg-ex').innerText)) bad('How to do it gives steps and a worked car from the same line');
        tap('[data-tlg="unhow"]'); await waitFor(() => TLGAME.state().screen === 'play' && Q('#tlg .tlg-keys'));
        let R = TLGAME.state().round; const missed = R.item; pickTrack(wrongOf(R));
        if (!(await waitFor(() => Q('#tlg .tlg-why div'), 1500))) bad('a miss must show the right track and why');
        else { const big = (Q('#tlg #tlg-in') || {}).textContent; if (big !== String(missed.a) || !Q('#tlg .tlg-c-right') || !/track/.test(Q('#tlg .tlg-why').innerText) || /undefined|NaN/.test(Q('#tlg .tlg-why').innerText)) bad('a miss puts the right track in the card, marks its lever, and says why (got "' + big + '")'); }
        await sleep(2400);
        let guard = 0, seenMiss = 0, last = 0;
        while (TLGAME.state() && TLGAME.state().round && guard++ < 60) {
          await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock && TLGAME.state().screen === 'play'); R = TLGAME.state().round; if (!R) break;
          if (last) out.gaps.push(performance.now() - last);
          if (JSON.stringify(R.item.d) === JSON.stringify(missed.d)) seenMiss++;
          const rop = (TLGAME.state().view.levels.find(l => l.id === R.lv) || {}).op, PO = { pos2: 2, pos3: 3, pos4: 4 }, iop = PO[R.item.op] && PO[rop] > PO[R.item.op] ? rop : R.item.op;
          if ((rop === 'time') !== (R.item.op === 'time')) bad('a time car and a word car never mix in one round (round ' + R.lv + ', car ' + R.item.lv + ')');
          const want = R.item.op === 'find' ? (() => { const ws = String(R.item.d[0]).toLowerCase().replace(/[.,!?]/g, '').split(/\s+/); return R.choices.slice().sort((x, y) => ws.indexOf(x.toLowerCase()) - ws.indexOf(y.toLowerCase())).join(); })() : R.item.op === 'agr' || R.item.op === 'form' ? R.choices.slice().sort((a, b) => (/^(are|were|have)$|ly$/.test(a) ? 1 : 0) - (/^(are|were|have)$|ly$/.test(b) ? 1 : 0)).join() : { pos4: 'Noun,Verb,Describing,Adverb', fix: 'Right,Mistake', ppt: 'Person,Place,Thing', pos2: 'Noun,Verb', num: 'One,Many', pos3: 'Noun,Verb,Describing', time: 'Past,Present,Future', grp: 'One thing,Group', adv: 'What kind,How', abs: 'Thing,Idea' }[iop];
          if (R.choices.join() !== want) bad('the levers must always be ' + want + ', in that order (got ' + R.choices.join() + ')');
          pickTrack(R.item.a); last = performance.now(); await sleep(60);
        }
        if (!seenMiss) bad('a missed car must come back in the round');
        if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'end', 6000))) bad('the round must end with its end card after 20 cars');
        const play = out.saves.find(x => x.mode === 'play');
        if (!play || play.answers.length !== 21) bad('the round sends 21 answers (1 miss, 20 right) to the server (got ' + JSON.stringify(play && play.answers.length) + ')');
        const end = (Q('#tlg .tlg-panel') || {}).innerText || ''; out.end = end.replace(/\s+/g, ' ').slice(0, 260);
        if (!/\$2\.00/.test(end) || !/★/.test(end) || !/Next time:/.test(end) || !/train left/.test(end) || /bridge|stone|\bdoor\b/i.test(end)) bad('the end card shows the stars, the server\'s money, the train and "Next time" (got "' + out.end + '")');
        if (golds() !== 1) bad('the end card has exactly one gold button');
        tap('[data-tlg="close"]'); await sleep(100); if (Q('#tlg')) bad('Close must close the game');
        /* 5. every kind of car draws, with its tag, its levers, How to do it and why (one line of each kind) */
        if (innerWidth > 1000) {
          const P = JSON.parse(JSON.stringify(V0)); P.levels.forEach(l => { l.state = 'open'; }); P.placed = true; P.preview = true; P.cur = 'N1';
          window.google.script.run = new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => ({ withFailureHandler: () => ({ gcPreview: () => setTimeout(() => f(JSON.parse(JSON.stringify(P))), 20) }) }); return () => window.google.script.run; } });
          TLGAME.open('switch', { from: 'test', preview: 'staff' }); await waitFor(() => Q('#tlg [data-tlg="old"]'));
          /* the Junction's twin cars: after a right car, often the same word in a new sentence on another track, tagged Twin car */
          tap('[data-tlg="old"][data-lv="J1"]'); await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'play');
          { let tw = 0, prev = null; for (let i = 0; i < 18; i++) { await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock && TLGAME.state().screen === 'play'); const Rt = TLGAME.state().round; if (!Rt) break;
              if (Rt.item.follow) { const lw = d => /\*([^*]+)\*/.exec(d[0])[1].toLowerCase(); if (!prev || lw(prev.d) !== lw(Rt.item.d) || prev.d[1] === Rt.item.d[1] || !/^Twin car/.test((Q('#tlg .tlg-tag') || {}).textContent || '')) bad('a twin car must be the same word, on another track, tagged Twin car'); else tw++; }
              prev = Rt.item; pickTrack(Rt.item.a); await sleep(330); }
            if (!tw) bad('the Junction must send twin cars'); }
          TLGAME.close(); await sleep(150); TLGAME.open('switch', { from: 'test', preview: 'staff' }); await waitFor(() => Q('#tlg [data-tlg="old"]'));
          for (const id of ['N1', 'D2', 'P2', 'G1', 'G2', 'A1', 'A2', 'T2', 'F1', 'J2', 'J3', 'B1', 'T4', 'F2']) {
            tap('[data-tlg="old"][data-lv="' + id + '"]'); if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'play'))) { bad('preview: line ' + id + ' did not play'); continue; }
            R = TLGAME.state().round; const tag = (Q('#tlg .tlg-tag') || {}).textContent || '';
            if (!tag || !Q('#tlg #tlg-in') || (id !== 'A2' && !Q('#tlg .tlg-q mark'))) bad('line ' + id + ': the car needs its tag, its lit word and its answer place');
            { const nl = { pos4: 4, agr: 2, find: 2, form: 2, fix: 2, ppt: 3, pos3: 3, time: 3, num: 2, grp: 2, adv: 2, abs: 2 }[(TLGAME.state().view.levels.find(l => l.id === id) || {}).op]; if (document.querySelectorAll('#tlg [data-tlg="c"]').length !== nl) bad('line ' + id + ': ' + nl + ' levers'); } tilesFit();
            tap('[data-tlg="how"]'); await waitFor(() => Q('#tlg .tlg-steps')); if (!Q('#tlg .tlg-ex') || /undefined|NaN/.test(Q('#tlg .tlg-panel').innerText)) bad('line ' + id + ': How to do it is broken'); tap('[data-tlg="unhow"]'); await waitFor(() => Q('#tlg .tlg-keys'));
            pickTrack(wrongOf(R)); await waitFor(() => Q('#tlg .tlg-why div'), 1500);
            { const pk = (Q('#tlg .tlg-typed') || {}).textContent || ''; if (!(/^(G2|A2)$/.test(id) ? /^You picked/ : /^You sent it to/).test(pk)) bad('line ' + id + ': a miss says ' + (/^(G2|A2)$/.test(id) ? '"You picked"' : '"You sent it to"') + ' (got "' + pk + '")'); }
            if (!Q('#tlg .tlg-why div') || /undefined|NaN/.test(Q('#tlg .tlg-why').innerText) || (id.charAt(0) === 'J' && !/^Here /.test(Q('#tlg .tlg-why div').innerText))) bad('line ' + id + ': the picture of why is broken');
            await sleep(2300); TLGAME.close(); await sleep(150); TLGAME.open('switch', { from: 'test', preview: 'staff' }); await waitFor(() => Q('#tlg [data-tlg="old"]'));
          }
          TLGAME.close(); await sleep(100); window.google.script.run = chain(null, null);
          /* 6. the flat yard (reduce motion) draws and plays */
          document.body.classList.add('tl-reduce');
          TLGAME.open('switch', { from: 'test' }); await waitFor(() => Q('#tlg [data-tlg="play"]'));
          tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
          R = TLGAME.state().round; pickTrack(R.item.a); await sleep(400);
          if (!Q('#tlg canvas') || !TLGAME.state() || TLGAME.state().round.answers.length !== 1) bad('the flat yard must draw and take a car');
          TLGAME.close(); await sleep(150); document.body.classList.remove('tl-reduce');
        }
        /* 7. the Done-screen door: the core offers this game after a covered lesson */
        if (V0.levels.some(l => TLGAME.gameFor(l.skill) !== 'switch') || TLGAME.gameFor('LANG.GRAM.L08.01') === 'switch' || TLGAME.gameFor('LANG.GRAM.L03.04') === 'switch') bad('the Done-screen door must offer The Switch Yard after every rung it practises, and only those');
      } catch (e) { bad('crashed: ' + String(e && e.stack || e).slice(0, 300)); }
      try { TLGAME.close(); } catch (e) {}
      A.st = KEEP.st; A.view = KEEP.view; SRV.token = KEEP.tok; window.google.script.run = KEEP.run;
      return out;
    }, view);
    r.bad.forEach(m => fails.push(at + m));
    const g = r.gaps.slice().sort((a, b) => a - b), med = g.length ? g[Math.floor(g.length / 2)] : 0;
    if (g.length && med > 1000) fails.push(at + 'the game takes ' + Math.round(med) + ' ms between cars; with 4 seconds of reading that is under 12 answers a minute');
    if (!r.bad.length) oks.push(at + 'story, placement, the station map with Reb Yona, a round of levers in fixed order (miss and why, How to do it, the car comes back), 20 cars fill the train, Next time; every kind of car; the flat yard; the Done-screen door; ' + Math.round(med) + ' ms between cars');
  }
  return { fails, oks };
}

module.exports = { server, page };
