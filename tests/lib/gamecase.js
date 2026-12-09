/* THE CASE FILES (Games Sprint row G-E4, docs/games/designs/G-E4.md; src/GameCase.js).
   server(): on the real server code with MADE-UP boys only:
             - every document has one right answer, worked out from the shown and the fixed document: exactly one word differs (or none, for a
               Clean spot document); a pick's right answer is not among its wrong tiles; the server refuses a document that is not in its level;
             - the rung rule (B11): levels run in the ladder's order (src/Placement.js LANG_K8), each level's skill is a real rung, and chapter 1
               uses no comma, apostrophe or quotation mark (those are later rungs);
             - every round can be Clean or not: at least 1 in 5 of a level's spot documents is Clean, and at least 1 in 5 has a mistake;
             - Grade 2-3 documents: sentences of 8 words or fewer; every document 12 words or fewer;
             - a spelling mistake is never a real word (checked against every word in the app's lesson files and a list of near misses);
             - masters names only GAME rungs (LANG.MECH, LANG.USE), each with its own levels;
             - a Grade 1 boy is refused; 20 right answers pay $4.00 (20 x 10c + 2 x $1); placement pays nothing; a wrong answer pays nothing.
   Returns { fails, oks }. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm'), fs = require('fs'), path = require('path');
const NEAR_REAL = ['bred', 'cote', 'gait', 'gat', 'rode', 'kit', 'tale', 'sum', 'reed', 'hie', 'thro', 'nite', 'tin', 'bat', 'mat', 'tank', 'chop', 'cast', 'mane', 'plane', 'sheer', 'stair', 'rain', 'pain', 'ate', 'dor', 'laik'];

const SUFFIX_REAL = ['stoping', 'planed', 'siting', 'hoped', 'taped', 'moped', 'griped', 'filed', 'pined', 'robed', 'scraped', 'diner', 'later', 'biter', 'hater', 'pinning', 'hopping', 'tapping', 'planning', 'dinning', 'scrapped', 'staring', 'starring', 'caned', 'canned', 'wining', 'winning', 'coper', 'cuter', 'rider', 'tiling', 'toping', 'lopping', 'loping'];

function words() {
  const set = new Set(), dir = path.join(__dirname, '..', '..', 'src');
  fs.readdirSync(dir).filter(f => /^(CoreData|OneBiteData|U_)/.test(f)).forEach(f => {
    (fs.readFileSync(path.join(dir, f), 'utf8').toLowerCase().match(/[a-z]+/g) || []).forEach(w => set.add(w));
  });
  return set;
}

function server() {
  const fails = [], oks = [], f = m => fails.push('case files (server): ' + m), BOOK = 'SELFTEST_GCF1';
  const store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } };
  const rt = createRuntime({ store });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  const res = (fn, ...a) => { try { return rt.call(fn, a); } catch (e) { return { error: String(e && e.message || e) }; } };

  /* 1. every document has one right answer */
  const L = ev('GC_GAMES["case"].levels.map(function (l) { return { id: l.id, ch: l.ch, skill: l.skill, items: l.items() }; })');
  const ladder = ev('LANG_K8.map(function (r) { return r[0]; })');
  const real = words(); NEAR_REAL.forEach(w => real.add(w));
  let n = 0, lastAt = -1;
  L.forEach(l => {
    const at = ladder.indexOf(l.skill);
    if (at < 0) f(l.id + ': ' + l.skill + ' is not a rung on the language ladder');
    else if (at < lastAt) f(l.id + ': ' + l.skill + ' comes before the level ahead of it on the ladder (B11)');
    else lastAt = at;
    if (l.items.length < 20) f(l.id + ' has only ' + l.items.length + ' documents (a round needs 20)');
    let spots = 0, clean = 0; const seen = {};
    l.items.forEach(d => {
      n++; const key = JSON.stringify(d), right = ev('gcRight_(GC_GAMES["case"],' + JSON.stringify(l.id) + ',' + key + ')'), tag = l.id + ' "' + d[1] + '"';
      if (seen[key]) f(tag + ' is in the level twice'); seen[key] = 1;
      if (right == null || right === '') { f(tag + ' has no right answer'); return; }
      const why = d[0] === 'pick' || d[0] === 'fix' ? d[4] : d[3];
      if (!why || why.length < 10) f(tag + ' has no "why" line for a miss');
      if (d[0] === 'order') {   /* the seal (F1): the parts of a formal letter, given in their right order; he taps them in that order */
        const parts = String(d[2] || '').split('|');
        if (l.id !== 'F1') f(tag + ': only F1 seals letters');
        if (parts.length < 2 || parts.length > 4) f(tag + ': a seal has 2-4 parts (the core order input)');
        if (new Set(parts).size !== parts.length) f(tag + ': two parts are the same, so the order is not one answer');
        parts.forEach(x => { if (!x || x.split(' ').length > 12) f(tag + ': every part has 1-12 words'); });
        if (!/^Dear .+,$/.test(parts[0])) f(tag + ': a formal letter opens with Dear and the name, with a comma');
        if (!/^(Sincerely|Respectfully),/.test(parts[parts.length - 1]) && !/^(Sincerely|Respectfully),$/.test(parts[parts.length - 2] || '')) f(tag + ': a formal letter closes with Sincerely or Respectfully, then the name');
        if (parts.slice(1, -1).some(x => /^(Dear|Sincerely|Respectfully)\b/.test(x) && x !== parts[parts.length - 2])) f(tag + ': only one greeting and one closing');
        if (String(right) !== parts.join(', ')) f(tag + ': wrong key ' + right);
        return;
      }
      const docs = d[0] === 'pick' ? [d[1]] : [d[1], d[2]];
      docs.forEach(t => {
        if (t.split(' ').length > 12) f(tag + ': a document has 12 words or fewer');
        if (/[,"“”]/.test(t) && (l.ch === 'c1' || l.ch === 'c2')) f(tag + ': chapters 1-2 use no comma or quotation mark (later rungs)');
        if (/["“”]/.test(t) && l.id === 'C1') f(tag + ': no talking marks before the talking-marks rung (Q1)');
        if (/[—()]/.test(t) && ['c1', 'c2', 'c3', 'c4', 'c5'].indexOf(l.ch) >= 0) f(tag + ': no dashes or brackets before the extra-info rung (E1)');
        if (/, and /.test(t) && l.ch !== 'c4' && !/^[KTEFWPZ]/.test(l.id)) f(tag + ': the comma before "and" in a list is never tested (the lessons allow both ways)');
        if (/['’]/.test(t) && (l.ch === 'c1' || l.id === 'S1')) f(tag + ': no apostrophe before the apostrophe rung (A1)');
        if (l.ch === 'c1' || l.ch === 'c2') {
          t.split(/[.?!]\s*/).forEach(s => { if (s.split(' ').filter(Boolean).length > 8) f(tag + ': a Grade 2-3 sentence has 8 words or fewer'); });
        }
      });
      if (d[0] === 'pick') {
        const wrong = String(d[3] || '').split('|');
        if (!d[3] || wrong.indexOf(d[2]) >= 0) f(tag + ': the right tile must not also be a wrong tile');
        return;
      }
      if (d[0] === 'multi') {
        const a2 = d[1].split(' '), b2 = d[2].split(' ');
        if (l.id === 'Q1') {
          const at = a2.map((w, i) => w !== b2[i] ? i : -1).filter(i => i >= 0);
          if (a2.length !== b2.length || /"/.test(d[1]) || at.length !== 2 || at[1] <= at[0] || b2[at[0]] !== '"' + a2[at[0]] || !/"$/.test(b2[at[1]]) || b2[at[1]].replace(/"$/, '').replace(/,$/, '') !== a2[at[1]].replace(/,$/, '')) f(tag + ': a talking-marks document only adds the opening and closing marks');
        } else if (a2.length !== b2.length || a2.some((w, i) => w !== b2[i] && w.toLowerCase() !== b2[i].toLowerCase())) f(tag + ': a multi document only changes capitals');
        if (String(right) !== a2.map((w, i) => w !== b2[i] ? i : -1).filter(i => i >= 0).join(',')) f(tag + ': wrong key ' + right);
        return;
      }
      const a = d[1].split(' '), b = d[2].split(' ');
      if (a.length !== b.length) { f(tag + ': shown and fixed must have the same words'); return; }
      const diff = a.map((w, i) => w === b[i] ? -1 : i).filter(i => i >= 0);
      if (diff.length > 1) f(tag + ': more than one word differs');
      if (d[0] === 'spot') { spots++; if (!diff.length) clean++; if (String(right) !== (diff.length ? String(diff[0]) : 'ok')) f(tag + ': wrong key ' + right); }
      else if (!diff.length) f(tag + ': a ' + d[0] + ' document must have a mistake');
      if (d[0] === 'fix') { const wrong = String(d[3] || '').split('|'); if (!d[3] || wrong.indexOf(right) >= 0) f(tag + ': the right fix must not also be a wrong tile'); }
      if ((l.id === 'M3' || l.id === 'X1') && diff.length) {
        const bad = a[diff[0]].toLowerCase().replace(/[^a-z]/g, '');
        /* M3: never a word found anywhere in the lessons. X1: the suffix lessons show these very misspellings as wrong examples, so X1 is
           checked against the real words a suffix slip can make instead (stoping, planed, siting, ...) */
        if (l.id === 'M3' ? real.has(bad) : SUFFIX_REAL.indexOf(bad) >= 0) f(tag + ': the misspelling "' + bad + '" is a real word');
      }
    });
    if (spots && (clean / spots < 0.2 || clean / spots > 0.5)) f(l.id + ': ' + clean + ' of ' + spots + ' spot documents are Clean (between 1 in 5 and 1 in 2)');
  });
  if (ev('gcRight_(GC_GAMES["case"], "M1", ["pick", "Where is the box", ".", "?", "made up"])') !== null || ev('gcRight_(GC_GAMES["case"], "M2", ' + JSON.stringify(L[0].items[0]) + ')') !== null) f('a document that is not in its level must be refused');
  const M = ev('GC_GAMES["case"].masters'), ids = L.map(l => l.id);
  Object.keys(M).forEach(sk => {
    if (!/^LANG\.(MECH|USE)\./.test(sk)) f('masters names ' + sk + ', which is not a GAME rung');
    M[sk].forEach(id => { const l = L.find(x => x.id === id); if (!l || l.skill !== sk) f('masters: ' + id + ' is not a level of ' + sk); });
  });
  L.forEach(l => { if (/^LANG\.(MECH|USE)\./.test(l.skill) && !(M[l.skill] || []).includes(l.id)) f(l.id + ' (a GAME rung) must be in masters'); });

  /* 2. made-up boys: K-1 refused, a Grade 5 boy sees every level; 20 right answers pay $4.00, a wrong one pays nothing */
  const TABLES = ev('TABLES'), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(t => { bk.tabs['TL ' + t] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + t); });
  res('msBootstrap');
  const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', rt.ctx);
  const boys = [['TESTGCF01', 'Made-up Boy F', '7531', 'grade 5'], ['TESTGCF02', 'Made-up Boy G', '7532', 'grade 1']];
  const roster = bk.tabs.MS_Roster.rows; boys.forEach((b, i) => { const row = roster[0].map(() => ''); row[0] = b[0]; row[1] = b[1]; row[5] = 'gcfsalt' + i; row[6] = H('gcfsalt' + i, b[2]); row[7] = true; row[8] = b[3]; roster.push(row); });
  const A = res('msSignInFast', '7531'), B = res('msSignInFast', '7532');
  if (!A || !A.token || !B || !B.token) return { fails: fails.concat('case files (server): the made-up boys could not sign in'), oks };
  const SID = 'TESTGCF01';
  vm.runInContext('gcDay_ = function () { return "2026-12-03"; }', rt.ctx);
  const k1 = res('gcMine', B.token, 'TESTGCF02', 'case'); if (!k1 || k1.ok !== false || k1.why !== 'k1') f('a Grade 1 boy must be refused');
  const m0 = res('gcMine', A.token, SID, 'case');
  if (!m0 || !m0.ok || m0.cur !== L[0].id || (m0.levels || []).length !== L.length) f('a new Grade 5 boy starts at ' + L[0].id + ' and sees every level (got ' + JSON.stringify(m0 && { cur: m0.cur, e: m0.error, w: m0.why }) + ')');
  let NOW = Date.parse('2026-12-03T15:00:00Z'); vm.runInContext('gcNow_ = function () { return globalThis.__gcNow; };', rt.ctx);
  const tick = ms => { NOW += ms; vm.runInContext('globalThis.__gcNow = ' + NOW, rt.ctx); }; tick(0);
  const start = () => { const r = res('gcStart', A.token, SID, 'case'); tick(600000); return r && r.id; };
  const cents = () => ev("moneyRowsFor_('" + SID + "')").filter(r => /^gc:/.test(r.key)).reduce((a, r) => a + r.cents, 0);
  const key = (id, d) => ev('gcRight_(GC_GAMES["case"],' + JSON.stringify(id) + ',' + JSON.stringify(d) + ')');
  const round = (id, k, wrongAt) => { const I = L.find(l => l.id === id).items, a = []; for (let i = 0; i < k; i++) { const d = I[i % I.length]; a.push({ lv: id, d, g: wrongAt && wrongAt.indexOf(i) >= 0 ? 'zz' : key(id, d), ms: 3500 }); } return { id: start(), mode: 'play', lv: id, answers: a }; };
  const r1 = res('gcSave', A.token, SID, 'case', round(L[0].id, 20));
  if (!r1 || !r1.ok || r1.cents !== 400) f('20 right answers pay exactly $4.00 (got ' + JSON.stringify(r1 && { c: r1.cents, e: r1.error, w: r1.why }) + ')');
  const before = cents(), r2 = res('gcSave', A.token, SID, 'case', round(L[0].id, 12, [3, 8]));
  if (!r2 || r2.cents !== 100 || cents() - before !== 100) f('12 answers with 2 wrong pay exactly $1.00 (got ' + JSON.stringify(r2 && (r2.cents != null ? r2.cents : r2.error || r2.why)) + ')');
  if (!fails.length) oks.push('case files (server): ' + n + ' documents in ' + L.length + ' levels, each with one right answer worked out from the shown and fixed document; levels in ladder order; Clean documents in every level; no misspelling is a real word');
  return { fails, oks };
}
/* the page: a made-up Grade 5 boy, the server faked from the REAL server's view of a new boy */
function freshView() {
  const store = { books: {}, props: {} }, rt = createRuntime({ store });
  return JSON.parse(vm.runInContext('(function(){ var G = GC_GAMES["case"]; G.id = "case"; var v = gcView_(G, { lv: {}, days: {}, boss: {} }, "TEST-GF9", 5, "2026-12-03"); v.today = { cents: 0, cap: 2500, rounds: 0, ms: 0 }; return JSON.stringify(v); })()', rt.ctx));
}
async function page(pg) {
  const fails = [], oks = [], view = freshView();
  for (const vp of [{ width: 1366, height: 768 }, { width: 390, height: 844 }]) {
    await pg.setViewportSize(vp); const at = 'case files page ' + vp.width + 'px: ';
    const r = await pg.evaluate(async (V0) => {
      const out = { bad: [], saves: [], kinds: {} }, bad = m => out.bad.push(m), sleep = ms => new Promise(x => setTimeout(x, ms)), Q = s => document.querySelector(s);
      if (!window.TLGAME || !TLGAME.has('case')) { bad('GameCaseUI.html did not load (the case game is missing)'); return out; }
      if (!TLGAME.gameFor || TLGAME.gameFor('LANG.MECH.L04.01') !== 'case' || TLGAME.gameFor('LANG.USE.L05.01') !== 'case') bad('the Done-screen door of the editing lessons opens The Case Files through the core');
      const KEEP = { st: A.st, view: A.view, tok: SRV.token, run: window.google.script.run };
      const V = JSON.parse(JSON.stringify(V0)), orig = KEEP.run;
      const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
        return (...a) => setTimeout(() => {
          if (k === 'gcMine') return okf && okf(JSON.parse(JSON.stringify(V)));
          if (k === 'gcStart') return okf && okf({ ok: true, id: 'rtest' + Math.random().toString(36).slice(2, 10) });
          if (k === 'gcSave') { const R0 = a[3]; out.saves.push(R0);
            if (R0.mode === 'place') { V.placed = true; V.cur = 'M1'; return okf && okf({ ok: true, paid: [], cents: 0, placedNow: [], cur: 'M1', levels: V.levels, today: V.today, boss: {}, masteredSkills: [] }); }
            return okf && okf({ ok: true, paid: [{ why: 'right answer', cents: 200 }], cents: 200, qualified: true, newBest: false, best: 4000, mastered: [], cur: 'M1', levels: V.levels, today: V.today, boss: {}, masteredSkills: [], balance: 20 });
          }
          return orig.withSuccessHandler(okf).withFailureHandler(nof)[k](...a); }, 20); } });
      window.google.script.run = chain(null, null);
      const tap = sel => { const b = Q('#tlg ' + sel); if (!b) return false; b.click(); return true; };
      const golds = () => document.querySelectorAll('#tlg .tlk-main').length;
      const waitFor = async (fn, ms) => { const t = Date.now(); while (Date.now() - t < (ms || 4000)) { if (fn()) return true; await sleep(40); } return false; };
      /* answer the item on screen, right or wrong, with the input the page chose */
      const give = (R, right) => {
        const a = String(R.item.a); out.kinds[R.input] = 1;
        if (R.input === 'spot') { const n = R.spot.length, w = a === 'ok' ? '0' : (a === '0' ? '1' : 'ok'); return tap('[data-tlg="s"][data-s="' + (right ? a : w) + '"]'); }
        if (R.input === 'multi') { (right ? a.split(',') : [String((Number(a.split(',')[0]) + 1) % R.spot.length)]).forEach(i => tap('[data-tlg="m"][data-m="' + i + '"]')); return tap('[data-tlg="m"][data-m="ok"]'); }
        if (R.input === 'blocks') {
          if (!right) { tap('[data-tlg="b"][data-b="0"]'); return tap('[data-tlg="b"][data-b="ok"]'); }
          for (const ch of a.split('')) { const i = R.blocks.indexOf(ch); if (i < 0) { bad('blocks: no block for "' + ch + '" in ' + a); return false; } tap('[data-tlg="b"][data-b="' + i + '"]'); }
          return tap('[data-tlg="b"][data-b="ok"]');
        }
        if (R.input === 'order') {   /* the seal: the parts in their right order (right), or as the tiles stand (never the right order) */
          const want = String(R.item.d[2]).split('|'), seq = right ? want.map(x => R.order.indexOf(x)) : R.order.map((x, i) => i);
          if (seq.some(i => i < 0)) { bad('order: a part is missing from the tiles for ' + JSON.stringify(R.item.d)); return false; }
          if (!right && R.order.join('|') === want.join('|')) bad('order: the tiles must never stand in the right order');
          seq.forEach(i => tap('[data-tlg="o"][data-o="' + i + '"]')); return true;
        }
        if (R.input === 'choices') { const i = right ? R.choices.indexOf(a) : R.choices.findIndex(c => c !== a); if (right && i < 0) bad('the right tile is missing for ' + JSON.stringify(R.item.d)); return tap('[data-tlg="c"][data-c="' + i + '"]'); }
        bad('unknown input ' + R.input); return false;
      };
      try {
        SRV.token = 't'; A.st = loadStudent({ id: 'TEST-GF9', name: 'Made-up Boy' }); A.st.grade = 5; A.st.skills = {}; A.st.balance = 12; A.view = 'hub';
        /* 1. the story, one gold button, the world */
        if (!TLGAME.open('case', { from: 'test' })) bad('TLGAME.open must open The Case Files for a Grade 5 boy');
        if (!(await waitFor(() => Q('#tlg .tlg-panel h2') && /Case Files/.test(Q('#tlg .tlg-panel').innerText) && Q('#tlg [data-tlg="go"]')))) bad('the story opening did not show');
        else { if (!/Reb Tzvi/.test(Q('#tlg .tlg-panel').innerText)) bad('the opening tells Reb Tzvi\'s story'); if (golds() !== 1) bad('the opening has exactly one gold button (got ' + golds() + ')'); }
        if (!(await waitFor(() => Q('#tlg canvas')))) bad('the world (a canvas) is missing');   /* the kit adds it once three.js has loaded */
        TLGAME.close(); await sleep(100);
        /* 2. a round on Market Street: How to do it, one miss (the right answer, the fixed line and why), then 20 clues */
        V.placed = true; V.cur = 'M1';
        TLGAME.open('case', { from: 'test' }); await waitFor(() => Q('#tlg [data-tlg="play"]'));
        if (/stone|bridges/i.test(((Q('#tlg .tlg-panel') || {}).innerText || '').replace(/The Lantern Bridge/g, ''))) bad('the map must not talk about the Sky Bridges\' bridges or stones (its own Lantern Bridge is fine)');
        if (!/Reb Tzvi: Market Street/i.test((Q('#tlg .tlg-panel') || {}).innerText || '') || !/Cases closed: 0 of 21/.test(Q('#tlg .tlg-panel').innerText)) bad('the map shows Reb Tzvi\'s moment for Market Street and the cases closed');
        tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
        if (document.documentElement.scrollWidth > innerWidth + 1) bad('the game makes the page scroll sideways');
        if (golds() > 1) bad('the play screen has at most one gold button');
        tap('[data-tlg="how"]'); await waitFor(() => Q('#tlg .tlg-steps'));
        if (document.querySelectorAll('#tlg .tlg-steps li').length < 2 || !Q('#tlg .tlg-ex')) bad('How to do it gives steps and an example');
        tap('[data-tlg="unhow"]'); await waitFor(() => TLGAME.state().screen === 'play');
        let R = TLGAME.state().round; give(R, false);
        if (!(await waitFor(() => Q('#tlg .tlg-why div'), 1500))) bad('a miss must show why');
        else if (/undefined|NaN/.test(Q('#tlg .tlg-why').innerText)) bad('the why box is broken');
        await sleep(2400);
        let guard = 0;
        while (TLGAME.state() && TLGAME.state().round && guard++ < 60) { await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock && TLGAME.state().screen === 'play'); R = TLGAME.state().round; if (!R) break; give(R, true); await sleep(60); }
        if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'end', 6000))) bad('the round must end with its end card after 20 clues');
        const play = out.saves.find(x => x.mode === 'play');
        if (!play || play.answers.length !== 21 || play.answers.filter(x => x.g === x.d && false).length) bad('the round sends 21 answers (1 miss, 20 right) (got ' + JSON.stringify(play && play.answers.length) + ')');
        const end = (Q('#tlg .tlg-panel') || {}).innerText || ''; out.end = end.replace(/\s+/g, ' ').slice(0, 260);
        if (!/\$2\.00/.test(end) || /stone|bridges/i.test(end)) bad('the end card shows the server\'s money in the game\'s words (got "' + out.end + '")');
        TLGAME.close(); await sleep(100);
        /* 3. every level plays: its card draws, How to do it and why work, a right answer counts (the staff preview opens every level) */
        if (innerWidth > 1000) {
          const P = JSON.parse(JSON.stringify(V0)); P.levels.forEach(l => { l.state = 'open'; }); P.placed = true; P.preview = true; P.cur = 'M1';
          window.google.script.run = new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => ({ withFailureHandler: () => ({ gcPreview: () => setTimeout(() => f(JSON.parse(JSON.stringify(P))), 20) }) }); return () => window.google.script.run; } });
          for (const l of V0.levels) {
            TLGAME.open('case', { from: 'test', preview: 'staff' }); await waitFor(() => Q('#tlg [data-tlg="old"][data-lv="' + l.id + '"]'));
            tap('[data-tlg="old"][data-lv="' + l.id + '"]'); if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'play'))) { bad('preview: ' + l.id + ' did not play'); TLGAME.close(); await sleep(100); continue; }
            for (let i = 0; i < 6; i++) {
              await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock && TLGAME.state().screen === 'play'); R = TLGAME.state().round; if (!R) break;
              const card = (Q('#tlg .tlg-card') || {}).innerText || '';
              if (!(Q('#tlg .tlg-tag') || {}).textContent || /undefined|NaN|null|\{in\}|___/.test(card)) bad(l.id + ': the card is broken (' + card.replace(/\s+/g, ' ').slice(0, 120) + ')');
              document.querySelectorAll('#tlg .tlg-keys .tlk').forEach(b => { if (b.scrollWidth > b.clientWidth + 2) bad(l.id + ': the words on the key "' + b.textContent.trim() + '" run past its edge'); });   /* big keys (48 px) must fit their words */
              if (i === 0) { tap('[data-tlg="how"]'); await waitFor(() => Q('#tlg .tlg-steps')); if (!Q('#tlg .tlg-ex') || /undefined|NaN/.test(Q('#tlg .tlg-panel').innerText)) bad(l.id + ': How to do it is broken'); tap('[data-tlg="unhow"]'); await waitFor(() => TLGAME.state().screen === 'play'); R = TLGAME.state().round; }
              const n0 = R.answers.length; give(R, i !== 1);
              if (i === 1) { await waitFor(() => Q('#tlg .tlg-why div'), 1500); if (!Q('#tlg .tlg-why div') || /undefined|NaN/.test(Q('#tlg .tlg-why').innerText)) bad(l.id + ': the why box is broken'); await sleep(2300); }
              else { await sleep(120); if (!R.answers[n0] || !R.answers[n0].ok) bad(l.id + ': a right answer did not count (' + JSON.stringify(R.item.d).slice(0, 100) + ', ' + R.input + ')'); }
            }
            TLGAME.close(); await sleep(120);
          }
          /* 3b. the seal (F1, the core's order input): the parts never stand in the right order; a miss shows the letter in order with its why;
             the right order counts. Played until a seal comes up, so the check never depends on the draw. */
          TLGAME.open('case', { from: 'test', preview: 'staff' }); await waitFor(() => Q('#tlg [data-tlg="old"][data-lv="F1"]'));
          tap('[data-tlg="old"][data-lv="F1"]');
          if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'play'))) bad('preview: F1 did not play');
          else {
            let seals = 0, g3 = 0;
            while (seals < 2 && g3++ < 80) {
              await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock && TLGAME.state().screen === 'play'); R = TLGAME.state().round; if (!R) break;
              if (R.input !== 'order') { give(R, true); await sleep(120); continue; }
              const tiles = [...document.querySelectorAll('#tlg [data-tlg="o"]:not([data-o="del"])')].map(b => b.innerText.trim());
              if (tiles.length !== R.order.length || tiles.length < 2 || tiles.length > 4) bad('the seal shows its ' + R.order.length + ' parts as tiles (got ' + tiles.length + ')');
              if (!/in order/i.test((Q('#tlg .tlg-tag') || {}).textContent || '')) bad('the seal asks him to tap the parts in order');
              const n0 = R.answers.length; give(R, seals === 1); seals++;
              if (seals === 1) {
                await waitFor(() => Q('#tlg .tlg-why div'), 1500);
                const wy = (Q('#tlg .tlg-why') || {}).innerText || '';
                if (!/^Dear /.test(wy.trim()) || !/(Sincerely|Respectfully)/.test(wy) || !/name/.test(wy)) bad('a missed seal shows the letter in order and its why (got "' + wy.replace(/\s+/g, ' ').slice(0, 120) + '")');
                await sleep(2300);
              } else { await sleep(150); if (!R.answers[n0] || !R.answers[n0].ok) bad('a seal in the right order did not count (' + JSON.stringify(R.item.d).slice(0, 100) + ')'); else out.kinds.order = 1; }
            }
            if (seals < 2) bad('F1 never dealt a seal in 80 documents');
          }
          TLGAME.close(); await sleep(120);
          /* 4. the story moment (gate 3): chapter 1's test, won, pins Reb Tzvi's clue on the end card */
          TLGAME.open('case', { from: 'test', preview: 'staff' }); await waitFor(() => Q('#tlg [data-tlg="boss"][data-ch="c1"]'));
          if (!tap('[data-tlg="boss"][data-ch="c1"]') || !(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'play'))) bad('preview: the chapter 1 test did not play');
          else {
            let g2 = 0;
            while (TLGAME.state() && TLGAME.state().round && g2++ < 60) { await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock && TLGAME.state().screen === 'play'); R = TLGAME.state().round; if (!R) break; give(R, true); await sleep(60); }
            if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'end', 6000))) bad('the chapter 1 test must end with its end card');
            else if (!/Reb Tzvi pins a new clue: The baker saw a cart/.test((Q('#tlg .tlg-panel') || {}).innerText || '')) bad('a won chapter 1 test pins Reb Tzvi\'s clue on the end card (got "' + ((Q('#tlg .tlg-panel') || {}).innerText || '').replace(/\s+/g, ' ').slice(0, 200) + '")');
          }
          TLGAME.close(); await sleep(120);
          window.google.script.run = chain(null, null);
        }
      } catch (e) { bad('crashed: ' + String(e && e.stack || e).slice(0, 300)); }
      try { TLGAME.close(); } catch (e) {}
      A.st = KEEP.st; A.view = KEEP.view; SRV.token = KEEP.tok; window.google.script.run = KEEP.run;
      return out;
    }, view);
    r.bad.forEach(m => fails.push(at + m));
    if (!r.bad.length) oks.push(at + 'story with Reb Tzvi, one gold button, a Market Street round (How to do it, a miss with why, 20 clues), the end card; ' + (vp.width > 1000 ? 'every level plays (' + Object.keys(r.kinds).sort().join(', ') + '); chapter 1 test pins its clue' : ''));
  }
  return { fails, oks };
}

module.exports = { server, page };
