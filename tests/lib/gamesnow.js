/* SNOWLINE (Games Sprint row G-E2, docs/games/designs/G-E2.md; src/GameSnow.js).
   server(): on the real server code:
     - the levels are the reading ladder's sound rungs (READ.PA, READ.PHON, READ.LV) in READ_K8 order, none skipped between the first and last;
     - every level has 20+ items, no item twice, every item has three different gates and the server's answer is the first gate;
     - every item kind's answer is checked by its own rule (design section 8): sounds and key words, the middle vowel, the sounds join into the
       word, sound counts and first / middle / last letters, no two gates that sound alike, made-up words are not real words and rhyme,
       sentence endings share one base word, a swapped sound makes the right word, a split joins back into the word, syllable counts;
     - the core's own check (gcRight_) gives the same answer and refuses an item that is not in its level;
     - the game is registered in GC_GAMES exactly when its page exists (it becomes a boy's Reading line by itself), the page's skills are the
       server's, and it has its island in My Kingdom.
   page(pg): a made-up Grade 3 boy opens Snowline at 1366 and 390 px: the story, placement, the map, a round of gate tiles (the voice says
     every gate first; a miss shows the right gate and the sounds under its letters; How to do it), 20 poles end the run; then one level of
     every item kind draws its tag, gates, How to do it and why. Returns { fails, oks }. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm'), fs = require('fs'), path = require('path');

/* pairs that sound the same: never two gates of one item */
const HOMO = [['knot', 'not'], ['knew', 'new'], ['knew', 'gnu'], ['write', 'right'], ['write', 'rite'], ['right', 'rite'], ['wrap', 'rap'], ['cent', 'sent'], ['cent', 'scent'],
  ['meat', 'meet'], ['road', 'rode'], ['sea', 'see'], ['blue', 'blew'], ['high', 'hi'], ['night', 'knight'], ['know', 'no'], ['pie', 'pi'], ['flu', 'flew'],
  ['tail', 'tale'], ['sail', 'sale'], ['rain', 'reign'], ['feet', 'feat'], ['son', 'sun'], ['hair', 'hare'], ['herd', 'heard'], ['fur', 'fir'], ['tea', 'tee'],
  ['sew', 'so'], ['sow', 'so'], ['sew', 'sow'], ['horse', 'hoarse'], ['ring', 'wring'], ['hole', 'whole'], ['pair', 'pear'], ['bear', 'bare'], ['plane', 'plain'],
  ['toe', 'tow'], ['read', 'reed'], ['main', 'mane'], ['pail', 'pale'], ['made', 'maid'], ['cell', 'sell'], ['sight', 'site'], ['sight', 'cite'], ['gym', 'jim'],
  ['wait', 'weight'], ['two', 'to'], ['two', 'too'], ['phase', 'phaze'], ['hair', 'hare'], ['pair', 'pear'], ['pear', 'pare'], ['stair', 'stare'], ['fair', 'fare'], ['bear', 'bare'], ['wear', 'where'], ['here', 'hear'], ['oar', 'or'], ['crews', 'cruise'], ['brews', 'bruise'], ['knob', 'nob'], ['wrest', 'rest'], ['wreck', 'rec'], ['phase', 'faze'], ['gate', 'gait'], ['gopher', 'gofer'], ['profit', 'prophet'], ['wring', 'ring'], ['rap', 'wrap'], ['cereal', 'serial'], ['knit', 'nit'], ['knee', 'nee'], ['nose', 'knows'], ['lamb', 'lam'], ['crew', 'crue'], ['few', 'phew'], ['buy', 'by'], ['bye', 'buy'],
  ['tie', 'thai'], ['wood', 'would'], ['hear', 'here'], ['flour', 'flower'], ['mail', 'male'], ['peace', 'piece'], ['week', 'weak'], ['eight', 'ate'], ['seed', 'cede']];
const SAME = {}; HOMO.forEach(([a, b]) => { SAME[a + '|' + b] = SAME[b + '|' + a] = 1; });
/* syllables of the words in "which word has n parts" items (counted by hand) */
const SYL = { basketball: 3, basket: 2, ball: 1, pencil: 2, pen: 1, banana: 3, candy: 2, cat: 1, school: 1, teacher: 2, computer: 3, dog: 1, rabbit: 2,
  sunset: 2, sun: 1, butterfly: 3, butter: 2, fly: 1, caterpillar: 4, pillar: 2, tomato: 3, tree: 1, table: 2, watermelon: 4, water: 2, melon: 2, wet: 1, mug: 1,
  elephant: 3, egg: 1, elbow: 2 };
/* long or short vowel, and the two oo sounds (checked by hand) */
const LS = { cake: 'long', cap: 'short', kite: 'long', kit: 'short', hope: 'long', hop: 'short', cube: 'long', cub: 'short', bike: 'long', big: 'short', rain: 'long',
  ran: 'short', feet: 'long', fed: 'short', boat: 'long', bat: 'short', tube: 'long', tub: 'short', pine: 'long', pin: 'short', note: 'long', not: 'short' };
const OO = { moon: 'moon', food: 'moon', spoon: 'moon', cool: 'moon', pool: 'moon', noon: 'moon', boot: 'moon', zoo: 'moon', tooth: 'moon', bloom: 'moon', school: 'moon',
  book: 'book', foot: 'book', look: 'book', wood: 'book', hook: 'book', cook: 'book', good: 'book', wool: 'book', stood: 'book', shook: 'book', hood: 'book' };
/* real words that are not gates of a read item here, so a made-up word or a wrong spelling may never be one of them */
const REAL = ['hat', 'rib', 'hot', 'cup', 'hem', 'sit', 'net', 'dog', 'map', 'fish', 'zit', 'chap', 'chug', 'shot', 'job', 'jot', 'mob', 'fat', 'fit', 'met', 'van', 'vim',
  'lop', 'lap', 'sic', 'doc', 'pic', 'roc', 'dec', 'tac', 'mise', 'pas', 'les', 'dol', 'fil', 'buss', 'fuss', 'sell', 'of', 'tale', 'male', 'rode', 'sloe', 'bole', 'cote',
  'fete', 'teem', 'sweat', 'feat', 'bern', 'tern', 'fir', 'doges', 'hates', 'belles', 'pennes', 'cone', 'pointe', 'bate', 'kik', 'dis', 'thro', 'gro', 'sho', 'cro', 'slo',
  'sno', 'blo', 'bote', 'gote', 'sope', 'kash', 'fud', 'chock', 'mush', 'bash', 'shin', 'thin', 'tick',
  'nite', 'lite', 'brite', 'thicc', 'foto', 'gofer', 'mach', 'stich', 'doge', 'sal', 'hal', 'bal', 'chare', 'siting', 'wining', 'bated', 'dropt', 'slipt', 'wrapt', 'clapt', 'stopt', 'flys', 'phon', 'beech', 'flour', 'grind', 'planed', 'hoping', 'hopping', 'ridding', 'tapping', 'shinning', 'bawl'];
const VOW = /[aeiou]/;
/* sound rungs between the first and last level that the design page leaves out, with the reason (docs/games/designs/G-E2.md section 1) */
const LEFT = { 'READ.PHON.L02.47': 'hear a sentence and write it: writing stays a lesson' };

function server() {
  const fails = [], oks = [], f = m => fails.push('snowline (server): ' + m);
  const rt = createRuntime({ store: { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: 'SELFTEST_GS1' } } });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));

  if (ev('typeof GS_SNOW') !== 'object') return { fails: ['snowline (server): GS_SNOW is missing (src/GameSnow.js)'], oks };
  const page = fs.existsSync(path.join(__dirname, '..', '..', 'src', 'GameSnowUI.html'));
  if (!page && ev('!!GC_GAMES.snow')) f('GC_GAMES.snow is registered but src/GameSnowUI.html does not exist: boys would get a game with no page on their list');
  if (page) {
    const ui = fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'GameSnowUI.html'), 'utf8'), m = /var SKILLS = (\[[^\]]*\])/.exec(ui);
    if (!ev('!!GC_GAMES.snow')) f('src/GameSnowUI.html exists, so GC_GAMES.snow must be registered');
    const ms = Object.keys(ev('GS_SNOW.masters')).sort(), ps = m ? JSON.parse(m[1].replace(/'/g, '"')).sort() : [];
    if (JSON.stringify(ms) !== JSON.stringify(ps)) f('the page\'s SKILLS must be the same as GS_SNOW.masters (Done-screen door and review): page ' + ps.length + ', server ' + ms.length);
    if (ev('GK_REGIONS.filter(function (r) { return r.id === "echo"; })[0].games').indexOf('snow') < 0) f('Snowline must light its own island in My Kingdom (GK_REGIONS echo)');
  }

  /* 1. ladder order, none skipped */
  const L = ev('GS_SNOW.levels.map(function (l) { return { id: l.id, ch: l.ch, op: l.op, skill: l.skill, items: l.items() }; })');
  const ladder = ev('READ_K8.map(function (r) { return r[0]; })');
  const pos = L.map(l => ladder.indexOf(l.skill));
  L.forEach((l, i) => { if (pos[i] < 0) f(l.id + ': ' + l.skill + ' is not a rung of READ_K8'); });
  for (let i = 1; i < pos.length; i++) if (pos[i] < pos[i - 1]) f(L[i].id + ' (' + L[i].skill + ') comes before ' + L[i - 1].id + ' on the ladder');
  const lo = Math.min(...pos), hi = Math.max(...pos), have = new Set(L.map(l => l.skill));
  ladder.slice(lo, hi + 1).filter(id => /^READ\.(PA|PHON|LV)\./.test(id) && !have.has(id) && !LEFT[id]).forEach(id => f('rung ' + id + ' is skipped (between the first and last level)'));
  const M = ev('GS_SNOW.masters');
  L.forEach(l => { if (!(M[l.skill] || []).includes(l.id)) f(l.id + ' does not master its rung ' + l.skill); });
  const chs = ev('GS_SNOW.chapters.map(function (c) { return c.id; })');
  let lastCh = -1; L.forEach(l => { const c = chs.indexOf(l.ch); if (c < 0) f(l.id + ': unknown chapter ' + l.ch); if (c < lastCh) f(l.id + ': chapters out of order'); lastCh = c; });
  if (!fails.length) oks.push('snowline: ' + L.length + ' levels are the sound rungs ' + L[0].skill + ' to ' + L[L.length - 1].skill + ' in ladder order, none skipped');

  /* 2. every item */
  const AT = ev('GS_AT'), real = new Set(), K = Object.keys(AT);
  L.forEach(l => l.items.forEach(d => { if (d[0] === 'read') d.slice(1, 4).forEach(w => real.add(w)); if (d[0] === 'spell') real.add(d[1]); }));
  REAL.forEach(w => real.add(w));
  ev('(GC_GAMES.__snowtest = GS_SNOW, true)');
  let n = 0;
  L.forEach(l => {
    const seen = {};
    if (l.items.length < 20) f(l.id + ' has only ' + l.items.length + ' items (a round needs 20)');
    l.items.forEach(d => {
      n++; const key = JSON.stringify(d), bad = m => f(l.id + ' ' + key + ': ' + m);
      if (seen[key]) bad('the same item twice'); seen[key] = 1;
      if (!K.includes(d[0])) return bad('unknown kind');
      if (d[0] !== l.op && !(l.op === 'read' && /^(non|cloze)$/.test(d[0]))) bad('a ' + d[0] + ' item in a ' + l.op + ' level');
      const g = ev('gsGates_(' + key + ')'), right = g[0], want = { ls: 2, oo: 2, oc: 2 }[d[0]] || 3;
      if (g.length !== want || g.some(x => typeof x !== 'string' || !x.trim()) || new Set(g).size !== want) return bad('needs ' + want + ' different gates');
      if (d.some(x => typeof x !== 'string' || !x)) bad('an empty field');
      if (ev('GS_SNOW.answer(' + JSON.stringify(l.id) + ',' + key + ')') !== right) bad('the answer is not the first gate');
      if (ev('gcRight_(GC_GAMES.__snowtest,' + JSON.stringify(l.id) + ',' + key + ')') !== right) bad('the core\'s check disagrees');
      for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) if (SAME[g[i] + '|' + g[j]]) bad(g[i] + ' and ' + g[j] + ' sound the same');
      const w = d[1], kind = d[0];
      if (/^(read|non|spell)$/.test(kind) && g.some(x => !/^[a-z]+$/.test(x))) bad('a gate is not one plain word');
      if (kind === 'non') { g.forEach(x => { if (real.has(x)) bad(x + ' is a real word'); }); const rime = right.slice(right.search(VOW)); if (!d[4] || !d[4].endsWith(rime) || d[4] === right) bad('the rhyme word ' + d[4] + ' does not rhyme with ' + right); }
      if (kind === 'spell') g.slice(1).forEach(x => { if (real.has(x)) bad('the wrong spelling ' + x + ' is a real word'); });
      if (kind === 'swap') { const [a, b] = d[2].split('>'); if (!a || !b || w.indexOf(a) < 0 || w.replace(a, b) !== right) bad(w + ' with ' + d[2] + ' does not make ' + right); }
      if (kind === 'chop') { const c = w.replace(/sh|ch|th|wh|ck|ng/g, '#').length; if (String(c) !== right) bad(w + ' has ' + c + ' sounds, not ' + right); }
      if (kind === 'oc' && right !== (/[aeiouy]$/.test(w) ? 'open' : 'closed')) bad(w + ' is ' + (/[aeiouy]$/.test(w) ? 'open' : 'closed') + ', not ' + right);
      if (kind === 'adde' && right !== w + 'e') bad(right + ' is not ' + w + ' + e');
      if (kind === 'cloze') { if (w.split('_').length !== 2) bad('a sentence needs exactly one _'); if (g.some(x => x.slice(0, 3) !== right.slice(0, 3))) bad('all gates must be the same base word'); }
      if (kind === 'ls' && (LS[w] == null || LS[w] !== right)) bad(w + ': long or short not in the hand-checked table, or different');
      if (kind === 'oo' && (w.indexOf('oo') < 0 || OO[w] !== right)) bad(w + ': its oo sound is not ' + right + ' in the hand-checked table');
      if (kind === 'ed') {
        const base = w.replace(/ed$/, ''), last = base.replace(/(.)\1$/, '$1').replace(/e$/, '');
        const say = /[td]$/.test(base) ? 'id' : /(p|k|s|x|f|sh|ch|ck)$/.test(last) ? 't' : 'd';
        if (!/ed$/.test(w) || say !== right) bad(w + ' says ' + say + ' at the end, not ' + right);
      }
      if (kind === 'split') {
        if (/^#\d$/.test(w)) { const nb = +w.slice(1); g.forEach((x, i) => { if (SYL[x] == null) bad('no beat count for ' + x); else if ((SYL[x] === nb) !== (i === 0)) bad(x + ' has ' + SYL[x] + ' beats'); }); }
        else g.forEach(x => { if (x.split('-').length !== 2 || x.replace('-', '') !== w) bad(x + ' does not split ' + w); });
      }
    });
  });
  /* an item that is not in its level is refused */
  if (ev('gcRight_(GC_GAMES.__snowtest, "F1", ["read","hop","hip","hot"])') !== null) f('the core accepts an item from another level');
  ev('(delete GC_GAMES.__snowtest, true)');
  if (!fails.length) oks.push('snowline: all ' + n + ' items have one right gate, checked by their kind\'s rule');
  return { fails, oks };
}

/* the page: a made-up Grade 3 boy, the server faked from the REAL server's view of a new boy */
function freshView() {
  const rt = createRuntime({ store: { books: {}, props: {} } });
  return JSON.parse(vm.runInContext('(function(){ var G = GC_GAMES.snow; G.id = "snow"; var v = gcView_(G, { lv: {}, days: {}, boss: {} }, "TEST-GS9", 3, "2026-12-03"); v.today = { cents: 0, cap: 2500, rounds: 0, ms: 0 }; return JSON.stringify(v); })()', rt.ctx));
}
async function page(pg) {
  const fails = [], oks = [], view = freshView();
  for (const vp of [{ width: 1366, height: 768 }, { width: 390, height: 844 }]) {
    await pg.setViewportSize(vp); const at = 'snowline page ' + vp.width + 'px: ';
    const r = await pg.evaluate(async (V0) => {
      const out = { bad: [], saves: [], gaps: [], said: [], kinds: {} }, bad = m => out.bad.push(m), sleep = ms => new Promise(x => setTimeout(x, ms)), Q = s => document.querySelector(s);
      if (!window.TLGAME || !TLGAME.has('snow')) { bad('GameSnowUI.html did not load (the snow game is missing)'); return out; }
      if (!TLGAME.gameFor || TLGAME.gameFor('READ.PHON.L02.06') !== 'snow' || TLGAME.gameFor('READ.PHON.L02.47') === 'snow' || !TLGAME.practises('READ.LV.L02.04')) bad('the Done-screen door and review of the sound lessons must lead to Snowline (and not the writing rung READ.PHON.L02.47)');
      const KEEP = { st: A.st, view: A.view, tok: SRV.token, run: window.google.script.run, tw: window.TLWorld };
      const V = JSON.parse(JSON.stringify(V0)), orig = KEEP.run, first = V.levels[0].id, second = V.levels[1].id;
      const setState = (id, s) => { V.levels.forEach(l => { if (l.id === id) l.state = s; }); };
      window.TLWorld = Object.assign({}, KEEP.tw || {}, { say: (a, t) => { out.said.push(String(t)); } });
      const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
        return (...a) => setTimeout(() => {
          if (k === 'gcMine') return okf && okf(JSON.parse(JSON.stringify(V)));
          if (k === 'gcStart') return okf && okf({ ok: true, id: 'rtest' + Math.random().toString(36).slice(2, 10) });
          if (k === 'gcSave') { const R0 = a[3]; out.saves.push(R0);
            if (R0.mode === 'place') { setState(first, 'placed'); V.cur = second; V.placed = true; return okf && okf({ ok: true, paid: [], cents: 0, placedNow: [first], cur: second, levels: V.levels, today: V.today, boss: {}, masteredSkills: [] }); }
            const right = R0.answers.filter(x => x.ok).length; V.today.cents += right * 10;
            return okf && okf({ ok: true, paid: [{ why: 'right answer', cents: right * 10 }], cents: right * 10, qualified: true, newBest: false, best: 3000, mastered: [], built: R0.lv, cur: second, levels: V.levels, today: V.today, boss: {}, masteredSkills: [] });
          }
          return orig.withSuccessHandler(okf).withFailureHandler(nof)[k](...a); }, 20); } });
      window.google.script.run = chain(null, null);
      const tap = sel => { const b = Q('#tlg ' + sel); if (!b) return false; b.click(); return true; };
      const pick = (word) => { const R = TLGAME.state().round, i = (R.world || []).map(x => x.v).indexOf(String(word)); return tap('[data-tlg="wt"][data-wt="' + i + '"]'); };   /* the gates are the answer (WORLD input); the off-screen keys land the same way a tap on a gate does */
      const W = R => (R.world || []).map(x => x.v), wrongOf = R => W(R).filter(c => c !== String(R.item.a))[0];
      const golds = () => document.querySelectorAll('#tlg .tlk-main').length;
      const waitFor = async (fn, ms) => { const t = Date.now(); while (Date.now() - t < (ms || 4000)) { if (fn()) return true; await sleep(40); } return false; };
      const ready = () => waitFor(() => TLGAME.state() && TLGAME.state().round && !TLGAME.state().round.lock && TLGAME.state().screen === 'play');
      const hidden = it => { const k = it.d[0]; return (k === 'read' || k === 'non' || k === 'spell') && (Q('#tlg .tlg-q') || {}).innerText && new RegExp('\\b' + it.d[1] + '\\b', 'i').test(Q('#tlg .tlg-q').innerText.replace(/\n.*$/s, '')); };
      try {
        SRV.token = 't'; A.st = loadStudent({ id: 'TEST-GS9', name: 'Made-up Boy' }); A.st.grade = 3; A.st.skills = {}; A.st.balance = 12; A.view = 'hub';
        /* 1. the story, one gold button, the slope */
        if (!TLGAME.open('snow', { from: 'test' })) bad('TLGAME.open must open Snowline for a Grade 3 boy');
        if (!(await waitFor(() => Q('#tlg .tlg-panel h2') && /Pinewood Hollow/.test(Q('#tlg .tlg-panel').innerText) && Q('#tlg [data-tlg="go"]')))) bad('the story opening did not show');
        if (golds() !== 1) bad('the opening has exactly one gold button (got ' + golds() + ')');
        if (!Q('#tlg canvas')) bad('the slope (a canvas) is missing');
        /* 2. placement: the first run right, the next wrong */
        tap('[data-tlg="go"]'); await waitFor(() => TLGAME.state() && TLGAME.state().round);
        for (let i = 0; i < 4; i++) { await ready(); const R = TLGAME.state().round; if (!R) break; await sleep(300); pick(R.item.lv === first ? R.item.a : wrongOf(R)); }
        if (!(await waitFor(() => Q('#tlg [data-tlg="play"]'), 6000))) bad('after placement the map with its play button must show');
        const mapTxt = Q('#tlg .tlg-panel').innerText;
        if (!/First Tracks/.test(mapTxt) || /\bstones?\b|\bbridges?\b/i.test(mapTxt)) bad('the map names the slope and its goal in ski words (got "' + mapTxt.replace(/\s+/g, ' ').slice(0, 200) + '")');
        if (golds() !== 1) bad('the map has exactly one gold button (got ' + golds() + ')');
        /* 3. a round: the voice leads every gate, gate tiles, How to do it, one miss (the right gate and the sounds), then 20 poles */
        tap('[data-tlg="play"]'); await ready();
        let R = TLGAME.state().round;
        if (!out.said.length) bad('the voice must say the first gate as it comes (it is a listening game)');
        if (W(R).length < 2 || W(R).length > 3 || Q('#tlg [data-tlg="k"]') || Q('#tlg [data-tlg="c"]')) bad('a gate shows 2 or 3 gates in the world (WORLD input), no tiles and no number pad');
        if (hidden(R.item)) bad('a listening gate must not print the word he has to find');
        if (document.documentElement.scrollWidth > innerWidth + 1) bad('the game makes the page scroll sideways');
        tap('[data-tlg="how"]'); await waitFor(() => Q('#tlg .tlg-steps'));
        if (document.querySelectorAll('#tlg .tlg-steps li').length < 2 || !Q('#tlg .tlg-ex')) bad('How to do it gives steps and an example');
        tap('[data-tlg="unhow"]'); await ready();
        R = TLGAME.state().round; const missed = R.item; pick(wrongOf(R));
        if (!(await waitFor(() => Q('#tlg .tlg-why div'), 1500))) bad('a miss must show the right gate and why');
        else if (/undefined|NaN/.test(Q('#tlg .tlg-why').innerText) || !Q('#tlg .tlg-c-right')) bad('a miss marks the right gate and shows why (got "' + Q('#tlg .tlg-why').innerText + '")');
        await sleep(2400);
        let guard = 0, seenMiss = 0, last = 0;
        while (TLGAME.state() && TLGAME.state().round && guard++ < 60) {
          if (!(await ready())) break; R = TLGAME.state().round; if (!R) break;
          if (last) out.gaps.push(performance.now() - last);
          if (JSON.stringify(R.item.d) === JSON.stringify(missed.d)) seenMiss++;
          if (W(R).indexOf(String(R.item.a)) < 0) bad('the right gate is missing for ' + JSON.stringify(R.item.d));
          if (hidden(R.item)) bad('a listening gate prints its word: ' + JSON.stringify(R.item.d));
          pick(R.item.a); last = performance.now(); await sleep(60);
        }
        if (!seenMiss) bad('a missed gate must come back in the round');
        if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'end', 6000))) bad('the run must end with its end card after 20 poles');
        const end = (Q('#tlg .tlg-panel') || {}).innerText || ''; out.end = end.replace(/\s+/g, ' ').slice(0, 260);
        if (!/Run marked/.test(end) || /bridge|stone/i.test(end)) bad('the end card says the run is marked, in ski words (got "' + out.end + '")');
        if (golds() !== 1) bad('the end card has exactly one gold button');
        tap('[data-tlg="close"]'); await sleep(100); if (Q('#tlg')) bad('Close must close the game');
        /* 4. every kind of gate draws its tag, How to do it and why (one run of every kind, in the staff preview) */
        if (innerWidth > 1000) {
          const P = JSON.parse(JSON.stringify(V0)); P.levels.forEach(l => { l.state = 'open'; }); P.placed = true; P.preview = true; P.cur = first;
          window.google.script.run = new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => ({ withFailureHandler: () => ({ gcPreview: () => setTimeout(() => f(JSON.parse(JSON.stringify(P))), 20) }) }); return () => window.google.script.run; } });
          for (const id of ['A1', 'A2', 'A3', 'A4', 'B4', 'D3', 'G2', 'G3', 'G4', 'G6', 'H3', 'J1']) {
            TLGAME.open('snow', { from: 'test', preview: 'staff' }); await waitFor(() => Q('#tlg [data-tlg="old"]'));
            tap('[data-tlg="old"][data-lv="' + id + '"]'); if (!(await ready())) { bad('preview: run ' + id + ' did not play'); TLGAME.close(); await sleep(150); continue; }
            R = TLGAME.state().round; out.kinds[R.item.d[0]] = 1;
            if (!(Q('#tlg .tlg-tag') || {}).textContent || /undefined|NaN/.test(Q('#tlg .tlg-card').innerText)) bad('run ' + id + ': the gate needs its tag and no broken words');
            tap('[data-tlg="how"]'); await waitFor(() => Q('#tlg .tlg-steps')); if (!Q('#tlg .tlg-ex') || /undefined|NaN/.test(Q('#tlg .tlg-panel').innerText)) bad('run ' + id + ': How to do it is broken'); tap('[data-tlg="unhow"]'); await ready();
            R = TLGAME.state().round; pick(wrongOf(R)); await waitFor(() => Q('#tlg .tlg-why div'), 1500);
            if (!Q('#tlg .tlg-why div') || /undefined|NaN/.test(Q('#tlg .tlg-why').innerText)) bad('run ' + id + ': the why is broken');
            TLGAME.close(); await sleep(150);
          }
          if (Object.keys(out.kinds).length < 10) bad('the preview should meet at least 10 kinds of gate (met ' + Object.keys(out.kinds).join(', ') + ')');
          window.google.script.run = chain(null, null);
        }
      } catch (e) { bad('crashed: ' + String(e && e.stack || e).slice(0, 300)); }
      try { TLGAME.close(); } catch (e) {}
      A.st = KEEP.st; A.view = KEEP.view; SRV.token = KEEP.tok; window.google.script.run = KEEP.run; window.TLWorld = KEEP.tw;
      return out;
    }, view);
    r.bad.forEach(m => fails.push(at + m));
    const g = r.gaps.slice().sort((a, b) => a - b), med = g.length ? g[Math.floor(g.length / 2)] : 0;
    if (g.length && med > 1000) fails.push(at + 'the game takes ' + Math.round(med) + ' ms between gates; with 4 seconds of listening that is under 12 answers a minute');
    if (!r.bad.length) oks.push(at + 'story, placement, the slope map, a run of gate tiles (the voice leads, a miss shows the sounds, How to do it, the gate comes back), 20 poles mark the run' + (Object.keys(r.kinds).length ? '; kinds ' + Object.keys(r.kinds).join(', ') : '') + '; ' + Math.round(med) + ' ms between gates');
  }
  return { fails, oks };
}

module.exports = { server, page, __fresh: freshView };
if (require.main === module) { const r = server(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0); }
