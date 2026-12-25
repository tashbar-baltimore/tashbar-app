/* 2.0 TEST: Snowline 2.0 (v2/app/games/snowline/), the phonics game, played as a made-up boy.
   1. The bank (and its WHY): the Word Study levels first, one per built unit of v2/app/g2-words in unit order with the unit's skill code
      (ws-bank.js, made by mk-ws.js: it must be current), and nothing else; 400+ items, every item's key is one of its gates, no two gates alike, 2-3 gates,
      every item has a prompt, a WHY and a "How to do it" (the lesson's words).
   2. The page: builds v2/, plays the opening and one run of 20 gates at 1366x768 with 2 misses on purpose and the first 4 gates at
      390x844. Checks: no page errors; the judge decides (the page never holds the key); a miss shows the WHY card and the gate comes
      back; the run ends on the end card; one pay (preview) per first-try right gate; nothing wider than the screen.
   Run alone: node v2/tests/snowline.js  (or require it with a Playwright browser, like the other v2/tests). Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
/* FIX-SNOWLINE-R5 (run 5 shard 19): the miss card skis on by itself after 3.5 s (game.js). On a slow runner that can happen
   between seeing the card and the click; a click on the hidden button then waited 30 s. Click it for real while the card is up;
   if the card has already moved on by itself that is the game's own way on, not a fail. A card still up that cannot be clicked fails. */
async function clickCard(pg, sel) {
  try { await pg.click(sel, { timeout: 4000 }); return true; }
  catch (e) { if (await pg.evaluate(() => { const w = document.querySelector('#why'); return !!(w && !w.hidden && w.querySelector('#skion')); })) throw e; return false; }
}
/* the miss card is up, or it was up and has moved on by itself (the next gate has started: seq moved on, the card's own markup is still in #why) */
async function missCard(pg, seq0) {
  await pg.waitForFunction(q => { const w = document.querySelector('#why'); return !!(w && w.querySelector('#skion') && (!w.hidden || window.__snow.state().seq !== q)); }, seq0, { timeout: 30000 }).catch(async e => { const st = await pg.evaluate(q => { const w = document.querySelector('#why'), s = window.__snow.state(); return { why: w ? (w.hidden ? 'hidden: ' : 'up: ') + w.textContent.slice(0, 80) : 'none', seqMoved: s.seq !== q, armed: s.armed, run: !!s.R }; }, seq0).catch(() => ({})); throw new Error('no miss card after a planned miss in 30 s: ' + JSON.stringify(st)); });
}
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, D = path.join(R, 'v2', 'app', 'games', 'snowline');
  /* ---------- 1. the bank ---------- */
  const win = {}; const run = f => new Function('window', fs.readFileSync(path.join(D, f), 'utf8'))(win);
  const before = fs.readFileSync(path.join(D, 'ws-bank.js'), 'utf8'); cp.execFileSync('node', [path.join(D, 'mk-ws.js')]);
  if (fs.readFileSync(path.join(D, 'ws-bank.js'), 'utf8') !== before) out.fails.push('Snowline: ws-bank.js was not current with the Word Study units (now remade: commit it)');
  run('ws-bank.js'); run('bank.js'); run('help.js'); const B = win.SNOWBANK, H = win.SNOWHELP;
  const ids = B.levels.map(l => l.id).join(' ');
  const units = fs.readdirSync(path.join(R, 'v2', 'app', 'g2-words')).filter(f => /^ws\d+\.js$/.test(f)).map(f => +f.match(/\d+/)[0]).sort((a, b) => a - b);
  const wsl = B.levels.filter(l => /^WS\d+$/.test(l.id));
  if (wsl.map(l => l.id).join(' ') !== units.map(n => 'WS' + n).join(' ')) out.fails.push('Snowline: Word Study levels ' + wsl.map(l => l.id).join(' ') + ' do not follow the units ' + units.join(' '));
  wsl.forEach((l, k) => { if (l.n !== k) out.fails.push(l.id + ' is not before the Grade 3 rungs'); if (l.skill !== 'WS.G2.U' + String(l.id.slice(2)).padStart(2, '0')) out.fails.push(l.id + ' skill code ' + l.skill + ' is not the map code');
    if (!fs.existsSync(path.join(R, 'v2', 'app', l.lesson + '.html'))) out.fails.push(l.id + ' has no lesson page ' + l.lesson);
    ['read', 'sort', 'fit', 'rhyme'].forEach(k2 => { if (!l.items.some(d => d[0] === k2 || (k2 === 'sort' && (d[0] === 'find' || d[0] === 'spell')))) out.fails.push(l.id + ' has no ' + k2 + ' items'); });
    /* RULES 12: never two gates; a find (a two-pile sort turned around) has three different words, and its two wrong words are sorted into another pile by the unit */
    l.items.forEach((d, i) => { if ((d[0] === 'sort' || d[0] === 'find') && new Set(d.slice(2, 5)).size < 3) out.fails.push(l.id + '#' + i + ' ' + d[0] + ' has fewer than 3 gates'); }); });
  if (B.levels.length !== wsl.length) out.fails.push('Snowline bank: ' + B.levels.length + ' levels, want ' + wsl.length + ' (one per Word Study unit)');
  /* J4 review 1: a sort or find gate label he can read at speed: no '//' and at most 12 letters (Level 5 had '/ar//as in car') */
  (win.SNOW_WS || []).forEach((r) => r.items.forEach((d, i) => { if (d[0] === 'sort') d.slice(2).forEach((x) => { if (/\/\//.test(x) || x.length > 12) out.fails.push('Snowline ' + r.id + '#' + i + ': gate label "' + x + '" is broken or too long to read (LABEL in mk-ws.js)'); }); }));
  let n = 0, bad = [];
  /* J4 review 2: How to do it for a vowel sort never names one vowel (G1U3 cat got 'Short o, like octopus'); and no spoken prompt reads an emoji */
  for (const G of [1, 2, 4, 5, 6, 7, 8]) { const wv = {}; ['ws-bank.js', 'bank.js', 'help.js'].forEach(f => new Function('window', 'location', 'localStorage', fs.readFileSync(path.join(D, f), 'utf8'))(wv, { search: '?m=' + G }, { getItem() { return null; }, setItem() {} }));
    let bv = 0, be = 0, ex = '';
    wv.SNOWBANK.levels.forEach(l => l.items.forEach((d, i) => { const it = wv.SNOWBANK.item(l.id, i), a = wv.SNOWBANK.judge(l.id, i, '').right;
      { const H = wv.SNOWHELP, said = [H.prompt(it).say, H.howTo(it).steps.join(' '), H.missSay(it, a)].map(H.spoken).join(' ');   /* J4 review 3: every spoken line, as game.js says it (SP) */
        if (/[\u{1F300}-\u{1FAFF}]|\/[a-z]+\//iu.test(said)) { be++; ex = ex || l.id + '#' + i + ' says ' + said; } }
      if (d[0] === 'find' && /^(short|long) [aeiou]$/.test(d[1])) { const hf = JSON.stringify(wv.SNOWHELP.howTo(it)).toLowerCase() + ' ' + String(wv.SNOWHELP.remember(it, a)).toLowerCase();   /* J4 review 3: finds too (G1U2 short a said 'Short i, like igloo') */
        'aeiou'.split('').filter(v => d[1] !== 'short ' + v).forEach(v => { if (new RegExp('short ' + v + '\\b').test(hf)) { bv++; ex = ex || l.id + '#' + i + ' find ' + d[1] + ': How to do it names short ' + v; } }); }
      if (d[0] !== 'sort') return; const h = JSON.stringify(wv.SNOWHELP.howTo(it)).toLowerCase();
      it.gates.filter(g => g !== a && /^(short|long) [aeiou]$/.test(g)).forEach(g => { if (h.indexOf(g + ',') >= 0 || h.indexOf(g + ' ') >= 0 && h.indexOf(g + ':') < 0) { bv++; ex = ex || l.id + '#' + i + ' ' + d[1] + ': How to do it names ' + g; } }); }));
    if (bv || be) out.fails.push('Snowline mountain ' + G + ': ' + bv + ' How to do it lines name a wrong vowel, ' + be + ' spoken lines read an emoji or a /sound/, e.g. ' + ex);
    else out.oks.push('Snowline mountain ' + G + ': no How to do it names a wrong vowel; no spoken emoji'); }
  /* J4 review 4: How to do it from the question card never names the right gate (instruction words like 'word', 'pick' aside), a blanked sort
     never prints its hidden word, and a sound-alike sort is never blanked (weigh / way, pair / pear) */
  for (const G of [1, 2, 4, 5, 6, 7, 8]) { const wv = {}; ['ws-bank.js', 'bank.js', 'help.js'].forEach(f => new Function('window', 'location', 'localStorage', fs.readFileSync(path.join(D, f), 'utf8'))(wv, { search: '?m=' + G }, { getItem() { return null; }, setItem() {} }));
    const INSTR = ['word', 'pick', 'ski', 'gate', 'gates', 'that', 'each', 'one', 'say', 'right', 'the', 'find'], esc2 = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    let nk = 0, ex = '';
    wv.SNOWBANK.levels.forEach(l => l.items.forEach((d, i) => { const it = wv.SNOWBANK.item(l.id, i), k = wv.SNOWBANK.judge(l.id, i, '').right; if (!k) return;
      const h = wv.SNOWHELP.howTo(it, k), t = h.steps.join(' ') + ' ' + h.example, blank = d[0] === 'sort' && /sl-blank/.test(wv.SNOWHELP.prompt(it).html);
      const hid = [k].concat(blank ? [d[1]] : []).filter(w => INSTR.indexOf(String(w).toLowerCase()) < 0);
      /* review 5: a step that names the key next to 2 or more of the other gates lists the choices ('Is it a_e, ai, ay?'), so it stays; never on a read item, never the hidden word */
      const on = (w, x) => new RegExp('(^|[^a-z])' + esc2(String(w)) + '($|[^a-z])', 'i').test(x), oth = [];
      (it.gates || []).forEach(g => { if (String(g) !== String(k)) String(g).split(/[\/,]\s*|\s+\(/).forEach(p => { p = p.replace(/\)$/, '').replace(/^-|-$/g, '').trim(); if (p && p !== String(k)) oth.push(p); }); });
      const ur = d[0] === 'sort' && !/mean/i.test(((wv.SNOW_WS || []).find(w => w.id === l.id) || {}).sortSay || '') ? String(wv.SNOWHELP.rule(it) || '') : null;   /* review 6: a sort's unit rule naming another gate teaches the choice */
      const badStep = x => !(ur && (String(x) === ur || String(x) === ur.replace(/^Look for /, 'Think: is it ').replace(/Which one did you see\?/, 'Which one do you picture?').replace(/^(Think: is it .*)\.$/, '$1?')) && oth.some(g => on(g, x))) && ( hid.slice(hid[0] === k ? 1 : 0).some(w => w !== k && on(w, x)) || (hid.indexOf(k) >= 0 && on(k, x) && (d[0] === 'read' || oth.filter(g => on(g, x)).length < 2)));
      if (h.steps.concat([h.example || '']).some(badStep)) { nk++; ex = ex || l.id + '#' + i + ' ' + k + ': ' + t; } }));
    const SAME = { 2: [['WS11', 28], ['WS11', 30], ['WS13', 28], ['WS14', 21], ['WS18', 25], ['WS18', 27], ['WS20', 20], ['WS20', 21], ['WS20', 22], ['WS20', 23], ['WS20', 25], ['WS20', 26]] }[G] || [];
    const sb = SAME.filter(([l, i]) => wv.SNOWBANK.levels.some(x => x.id === l) && /sl-blank/.test(wv.SNOWHELP.prompt(wv.SNOWBANK.item(l, i)).html)).map(x => x.join('#'));
    if (nk || sb.length) out.fails.push('Snowline mountain ' + G + ': ' + nk + ' How to do it give the answer before he skis (' + ex + '); sound-alike sorts blanked: ' + sb.join(' '));
    else out.oks.push('Snowline mountain ' + G + ': How to do it never gives the answer first; no sound-alike sort is blanked'); }
  B.levels.forEach((l, k) => {
    if (l.n !== k) bad.push(l.id + ' out of order');
    l.items.forEach((d, i) => { n++; const it = B.item(l.id, i), a = B.judge(l.id, i, '').right;
      if (it.gates.indexOf(a) < 0) bad.push(l.id + '#' + i + ' key not on a gate');
      if (new Set(it.gates).size !== it.gates.length || it.gates.length < 2 || it.gates.length > 3) bad.push(l.id + '#' + i + ' gates ' + it.gates.join('/'));
      if (!B.judge(l.id, i, a).ok || B.judge(l.id, i, it.gates.find(g => g !== a)).ok) bad.push(l.id + '#' + i + ' judge');
      const p = H.prompt(it), h = H.howTo(it); if (!p.say || !p.html || typeof H.why(it, a) !== 'string' || !H.remember(it, a) || !H.missSay(it, a) || !h.steps.length) bad.push(l.id + '#' + i + ' help');
      if ('right' in it || 'key' in it) bad.push(l.id + '#' + i + ' the screen item holds the key'); });
  });
  /* the WHY teaches the lesson's rule: chop's sound line matches its key; L3 keeps the y after a vowel; a sound line only where it is sure */
  B.levels.forEach(l => l.items.forEach((d, i) => { const it = B.item(l.id, i), a = B.judge(l.id, i, '').right;
    if (it.kind === 'chop' && /·/.test(H.why(it, a)) && H.sounds(it.word).filter(x => x !== '(e)').length !== Number(a)) bad.push(l.id + '#' + i + ' chop sound line does not match ' + a);
    if (/^(read|spell)$/.test(it.kind) && /·/.test(H.why(it, a)) && !H.safe(a, l.id)) bad.push(l.id + '#' + i + ' sound line on a word the splitter is not sure of'); }));
  /* the Level 4 and Level 5 mountains (?m=4 or a lesson's ?skill=WS.G4...): one level per unit the skill map lists with a lesson, in order, the map's code, every item sound */
  const WSG = JSON.parse(fs.readFileSync(path.join(R, 'docs', 'v2-all', 'program', 'program.json'), 'utf8')).subjects.find(x => /^Word Study/.test(x.name)).grades;
  /* units the maker gives no sort on purpose (mk-ws.js NOSORT: every card said two ways with no sentence) */
  const NOSORT = new Function('return ' + /const NOSORT = (\{[^}]*\});/.exec(fs.readFileSync(path.join(D, 'mk-ws.js'), 'utf8'))[1])();
  const NOFIT = new Function('return ' + /const NOFIT = (\{[^}]*\});/.exec(fs.readFileSync(path.join(D, 'mk-ws.js'), 'utf8'))[1])();
  for (const G of [1, 4, 5, 6, 7, 8]) { const w4 = {}; ['ws-bank.js', 'bank.js'].forEach(f => new Function('window', 'location', 'localStorage', fs.readFileSync(path.join(D, f), 'utf8'))(w4, { search: '?skill=WS.G' + G + '.U03' }, { getItem() { return null; }, setItem() {} }));
    const B4 = w4.SNOWBANK, u4 = Object.keys(WSG).sort((a, b) => a - b).reduce((a, k) => a.concat(WSG[k] || []), []).filter(r => r.lesson && r.lesson.indexOf('/g' + G + '-words/') === 0 && /ws\d+[bc]?\.html$/.test(r.lesson))   /* reading lessons in a words folder (g1-words/parts.html, ends.html) are not Snowline units */.map(r => r.lesson.match(/ws(\d+[bc]?)\.html$/)[1].toUpperCase());   /* wherever the map lists them (Unit 16b sits after Level 2, Unit 1; 1G 2026-12-18) */   /* the skill map's order: Level 1 has packet units 5b, 8b, 8c, 9b, 16b between the numbered ones */
    /* Grade 1 reading rungs on the mountain (G1R22 two-part words, G1R23 endings; WS1-CONNEC 2026-12-22): after the units, code WS.G1.R<n>, their own kinds */
    const RL = B4.levels.filter(l => /^G\dR\d+$/.test(l.id)), RK = { G1R22: ['read', 'split'], G1R23: ['read', 'cloze'] };
    RL.forEach(l => { if (l.skill !== 'WS.G' + G + '.R' + l.id.slice(3) || !RK[l.id] || RK[l.id].some(k2 => !l.items.some(d => d[0] === k2)) || B4.levels.indexOf(l) < B4.levels.length - RL.length) out.fails.push('Snowline ' + l.id + ': code, kinds or place'); });
    if (B4.mountain !== G || !u4.length || B4.levels.filter(l => RL.indexOf(l) < 0).map(l => l.id).join(' ') !== u4.map(n => 'G' + G + 'U' + n).join(' ')) out.fails.push('Snowline Level ' + G + ': levels ' + B4.levels.map(l => l.id).join(' ') + ' do not follow the units');
    let n4 = 0; const bad4 = [];
    B4.levels.forEach(l => { if (RL.indexOf(l) < 0 && l.skill !== 'WS.G' + G + '.U' + String(l.id.slice(3)).replace(/^\d+/, d => d.padStart(2, '0'))) bad4.push(l.id + ' code ' + l.skill); if (!fs.existsSync(path.join(R, 'v2', 'app', l.lesson + '.html'))) bad4.push(l.id + ' no lesson page');
      (RL.indexOf(l) >= 0 ? [] : G === 1 ? ['read', 'fit'] : ['read', 'sort', 'fit', 'rhyme']).filter(k2 => !(k2 === 'sort' && NOSORT[l.id]) && !(k2 === 'fit' && NOFIT[l.id])).forEach(k2 => { if (!l.items.some(d => d[0] === k2 || (k2 === 'sort' && (d[0] === 'find' || d[0] === 'spell')))) bad4.push(l.id + ' has no ' + k2); });   /* Level 1: Unit 1 has one vowel (no sort); some units have one rhyme family */
      if (G === 1 && RL.indexOf(l) < 0 && !l.items.some(d => d[0] === 'sort' || d[0] === 'find' || d[0] === 'rhyme')) bad4.push(l.id + ' has neither sort nor rhyme');
      l.items.forEach((d, i) => { n4++; const it = B4.item(l.id, i), a = B4.judge(l.id, i, '').right;
        if (it.gates.indexOf(a) < 0 || new Set(it.gates).size !== it.gates.length || it.gates.length < 2) bad4.push(l.id + '#' + i + ' gates');
        const p = H.prompt(it); if (!p.say || !H.remember(it, a) || !H.missSay(it, a) || !H.howTo(it).steps.length) bad4.push(l.id + '#' + i + ' help'); }); });
    if (bad4.length) out.fails.push('Snowline Level ' + G + ': ' + bad4.length + ' problems, e.g. ' + bad4.slice(0, 5).join('; ')); else out.oks.push('Snowline Level ' + G + ' mountain: ' + B4.levels.length + ' levels in unit order, ' + n4 + ' items, every key on a gate, help for every item'); }
  /* WS7 send-back (F4): one key for one kind of mistake (sort: the pile he took for the pile it is; read: the sound or part he swapped), and the game posts it and teaches again on the second */
  { const w6 = {}; ['ws-bank.js', 'bank.js', 'help.js'].forEach(f => new Function('window', 'location', 'localStorage', fs.readFileSync(path.join(D, f), 'utf8'))(w6, { search: '?m=4' }, { getItem() { return null; }, setItem() {} }));
    const B6 = w6.SNOWBANK, H6 = w6.SNOWHELP, src = fs.readFileSync(path.join(D, 'game.js'), 'utf8'); let sorts = 0, same = 0, bad6 = [];
    B6.levels.forEach(l => { const seen = {}; l.items.forEach((d, i) => { if (d[0] !== 'sort') return; const it = B6.item(l.id, i), a = B6.judge(l.id, i, '').right, c = it.gates.find(g => g !== a); it.chosen = c; const k = H6.mistake(it, a); sorts++; if (!k || k.indexOf(l.id + ':') !== 0) bad6.push(l.id + '#' + i); if (seen[k]) same++; seen[k] = 1; }); });
    if (bad6.length || !same || !/half: 'reteach'/.test(src) || /relearn[^\n]*backToLesson/.test(src) || !/The same mistake again/.test(src) || !/function comeback/.test(src)) out.fails.push('Snowline send-back: mistake keys ' + bad6.slice(0, 3).join(' ') + ', repeats ' + same + ', half-teach/teach card/comeback in game.js');
    else out.oks.push('Snowline send-back: ' + sorts + ' Level 4 sorts keyed by the pile mixed up (' + same + ' repeats share a key); game.js asks the lesson to teach it again (half reteach, never half-done), teaches again, brings units back at 2 and 4 weeks'); }
  if (B.level('L3') && !/Keep the y/.test(H.howTo(B.item('L3', 0)).steps.join(' '))) bad.push('L3 How to do it never says to keep the y after a vowel');
  if (n < 400) out.fails.push('Snowline bank: only ' + n + ' items (want 400+)');
  if (bad.length) out.fails.push('Snowline bank: ' + bad.length + ' problems, e.g. ' + bad.slice(0, 5).join('; ')); else out.oks.push('Snowline bank: ' + B.levels.length + ' levels in order (' + wsl.length + ' Word Study units first), ' + n + ' items, every key on a gate, help for every item');
  if (!browser) return out;
  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2snow-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Snowline: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary' };
  async function play(w, h, gates, miss, wait) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    const tag = w + 'x' + h;
    try {
      await pg.goto('http://v2.test/games/snowline/index.html'); await pg.waitForFunction(() => window.__snow && document.querySelector('#go'), null, { timeout: 30000 });
      await pg.click('#go');
      /* GDIR change 2: a first Start plays the story in three painted scenes (GKIT.opening) with no kit warnings; Skip goes on to the slope */
      await pg.waitForSelector('.gk-skip', { timeout: 8000 }).catch(() => {});
      const op = await pg.evaluate(() => ({ st: window.GKIT && window.GKIT.state.opening, warn: window.GKIT ? window.GKIT.warnings.slice() : ['no GKIT'] }));
      if (!op.st || op.st.of !== 3) out.fails.push('Snowline ' + tag + ': a first Start shows no 3-scene story (GKIT.opening)');
      else if (op.warn.length) out.fails.push('Snowline ' + tag + ': game kit warnings: ' + op.warn.join(' | '));
      else out.oks.push('Snowline ' + tag + ': a first Start plays the 3-scene painted story, no kit warnings');
      await pg.click('.gk-skip').catch(() => {});
      await pg.waitForFunction(() => window.__snow.state().R, null, { timeout: 15000 });
      await pg.evaluate(() => window.__snow.W.speed(40));
      let missed = 0, moreN = 0, paidN = 0, rightN = 0, sawWhy = false, sawRem = false, openedHow = false, sawAgain = false, keyOnPage = false, howNext = false, sawSled = false, sawTwist = '';
      for (let g = 0; g < gates; g++) {
        await pg.waitForFunction(() => { const s = window.__snow.state(); return !s.R || (s.armed && window.__snow.W.gatesUp()); }, null, { timeout: 60000 });
        if (await pg.evaluate(() => { const s = window.__snow.state(); return !!(s.R && s.R.stretch && !s.R.stretch.done && window.__snow.W.stats().sled); })) sawSled = true;
        sawTwist = sawTwist || await pg.evaluate(() => { const R = window.__snow.state().R; return R && R.twist ? R.twist.kind : ''; });
        const s = await pg.evaluate(() => { const s = window.__snow.state(); return { R: !!s.R, cur: s.cur, again: /Again/.test(document.querySelector('.sl-qt small') ? document.querySelector('.sl-qt small').textContent : ''), more: /One more like it/.test(document.querySelector('.sl-qt small') ? document.querySelector('.sl-qt small').textContent : '') }; });
        if (!s.R) break;
        if (g === 0) {   /* GDIR change 9: the slope plays the recorded loop (GKIT.music), and every sound the game names is in the build */
          const mu = await pg.evaluate(() => window.GKIT && window.GKIT.state.music);
          const src = fs.readFileSync(path.join(dist, 'games', 'snowline', 'game.js'), 'utf8'), named = [...new Set(src.match(/\/sounds\/[\w-]+\.mp3/g) || [])], gone = named.filter(n => !fs.existsSync(path.join(dist, n.slice(1))));
          if (mu !== 'game-music-play' && mu !== 'game-music-boss') out.fails.push('Snowline ' + tag + ': no recorded music on the slope (GKIT.music: ' + mu + ')');
          else if (named.length < 10 || gone.length) out.fails.push('Snowline ' + tag + ': sounds missing from the build: ' + (gone.join(', ') || 'only ' + named.length + ' named'));
          else out.oks.push('Snowline ' + tag + ': the slope plays ' + mu + '; all ' + named.length + ' recorded sounds are in the build');
        }
        if (howNext) {   /* SNOW-GDIR-1 review: after a miss and Ski on, How to do it at the next gate explains that gate, not the missed one */
          howNext = false; await pg.click('#how'); await pg.waitForTimeout(250);
          const old = await pg.evaluate(() => !!document.querySelector('#why .sl-rem'));
          if (old) out.fails.push('Snowline ' + tag + ': How to do it at the gate after a miss still explains the missed gate');
          else out.oks.push('Snowline ' + tag + ': How to do it at the gate after a miss explains the new gate');
          await pg.click('#gotit').catch(() => {});
        }
        /* the final stretch runs on the world's clock (re-review: on a slow screen the sled must slow with him), and stops while paused */
        if (!play.raceChecked && await pg.evaluate(() => { const R = window.__snow.state().R; return !!(R.stretch && !R.stretch.done); })) { play.raceChecked = 1;
          const rc = await pg.evaluate(() => new Promise(res => { const S = window.__snow, st = S.state().R.stretch, real = S.W.clock, held = real(); S.W.clock = () => held; const t0 = st.t;   /* the world clock held still, the page still running: the sled must wait */
            setTimeout(() => { const still = st.t - t0; S.W.clock = real;
              setTimeout(() => { const t1 = st.t, c1 = S.W.clock(); setTimeout(() => res({ still, dt: st.t - t1, dc: (S.W.clock() - c1) * 1000 }), 900); }, 250); }, 500); }));
          if (rc.still > 40 || Math.abs(rc.dt - rc.dc) > Math.max(80, rc.dc * 0.15)) out.fails.push('Snowline ' + tag + ': the race clock does not follow the world clock ' + JSON.stringify(rc));
          else out.oks.push('Snowline ' + tag + ': the final stretch runs on the world clock (held clock, sled waits; a slow screen slows both)'); }
        if (s.again) sawAgain = true;
        keyOnPage = keyOnPage || await pg.evaluate(() => JSON.stringify(window.__snow.state().cur).indexOf('right') >= 0);
        const words = await pg.evaluate(() => window.__snow.W.stats().gates), right = B.judge(s.cur.lv, s.cur.i, '').right;
        let lane = words.indexOf(right); const m = !s.again && !s.more && miss.indexOf(g) >= 0; if (s.more) moreN++; if (!s.again && !m) paidN++;   /* review 5: a new gate with the same rule is a real gate: it pays */ if (m) { lane = (lane + 1) % words.length; missed++; } else rightN++;
        const seq0 = await pg.evaluate(() => window.__snow.state().seq);
        if (wait && g === 0) {   /* he does not choose for 40 s: the skier waits in front of the gates, they never go away */
          await pg.waitForTimeout(40000);
          if (!await pg.evaluate(() => window.__snow.W.gatesUp())) out.fails.push('Snowline ' + tag + ': the gates went away while he waited (the run would freeze)');
        }
        let steered = false;
        if (g === 1 && await pg.evaluate(() => !!window.__snow.W.free)) {   /* the real move: hold an arrow until his line is on the gate, then Space */
          for (let k = 0; k < 40; k++) { const at = await pg.evaluate(() => window.__snow.W.lineLane()); if (at === lane) break; const key = at > lane ? 'ArrowLeft' : 'ArrowRight';
            await pg.keyboard.down(key); await pg.waitForTimeout(140); await pg.keyboard.up(key); await pg.waitForTimeout(120); }
          await pg.waitForTimeout(500);
          steered = await pg.evaluate(() => window.__snow.W.lineLane()); if (steered === lane) { await pg.keyboard.press('Space'); out.oks.push('Snowline ' + tag + ': steered with the arrow keys onto gate ' + (lane + 1) + ' and pushed on with Space'); steered = true; }
          else { out.fails.push('Snowline ' + tag + ': holding the arrows never brought his line onto gate ' + (lane + 1)); steered = false; }
        }
        if (!steered) await pg.keyboard.press(String(lane + 1));
        /* G-SNOW GAME LOOP FIRST: a number steers his line to that gate and pushes on; the answer is taken where his skis cross the gate line */
        if (await pg.evaluate(() => !!window.__snow.W.free)) {
          let crossed = false;
          for (let k = 0; k < 2 && !crossed; k++) { try { await pg.waitForFunction(q => { const s = window.__snow.state(); return !window.__snow.W.gatesUp() || s.seq !== q; }, seq0, { timeout: 15000 }); crossed = true; } catch (e) { await pg.keyboard.press(String(lane + 1)); } }
          if (!crossed) out.fails.push('Snowline ' + tag + ': gate ' + g + ': pushed on, but he never crossed the gate line');
          else if (await pg.evaluate(l => window.__snow.W.stats().chosen !== l && window.__snow.W.stats().chosen !== -1, lane)) out.fails.push('Snowline ' + tag + ': gate ' + g + ': steered to gate ' + (lane + 1) + ' but crossed another');
        }
        if (wait && !m && (g === 2 || g === 3)) {   /* a snow mound behind the gate: gate 2 he skis into it (a bump), gate 3 he steers around it */
          const r = await pg.evaluate(steer => new Promise(res => { const S = window.__snow, R0 = S.state().R, n0 = (R0.bumps || 0) + (R0.dodges || 0), o = S.W.mound();
            if (!o) return res('no mound'); const t0 = performance.now();
            (function tick() { const R = S.state().R; if (steer && !tick.done && S.W.steer(o.x > 0 ? -1 : 1)) tick.done = 1;
              if ((R.bumps || 0) + (R.dodges || 0) > n0) return res(R.dodges ? 'dodge' : 'bump'); if (performance.now() - t0 > 20000) return res('never reached'); requestAnimationFrame(tick); })(); }), g === 3);
          if (r !== (g === 3 ? 'dodge' : 'bump')) out.fails.push('Snowline ' + tag + ': snow mound at gate ' + g + ': ' + r + ', want ' + (g === 3 ? 'dodge' : 'bump'));
          else out.oks.push('Snowline ' + tag + ': snow mound at gate ' + g + ' ' + (g === 3 ? 'steered around' : 'bumped (costs speed, not money)'));
        }
        if (m && wait) {   /* G6 found it: "How to do it" opened over the miss card, then the card moved on by itself: the slope stayed paused with no button */
          await missCard(pg, seq0); sawWhy = sawWhy || /You skied/.test(await pg.textContent('#why')); if (!(await clickCard(pg, '#mhow'))) { howNext = true; continue; } openedHow = true;   /* the miss card's own button: on a phone the question's button is under the card */ await pg.waitForTimeout(400); sawRem = sawRem || /Remember/.test(await pg.textContent('#why')); await pg.waitForTimeout(6100);
          const st = await pg.evaluate(() => ({ p: window.__snow.W.isPaused(), h: document.querySelector('#why').hidden }));
          if (st.p && st.h) out.fails.push('Snowline ' + tag + ': How to do it over the miss card leaves the slope frozen with no button');
          else { out.oks.push('Snowline ' + tag + ': How to do it over the miss card never freezes the slope'); if (!st.h) await pg.click('#gotit').catch(() => {}); }
        } else if (m) { await missCard(pg, seq0); sawWhy = sawWhy || /You skied/.test(await pg.textContent('#why')); await clickCard(pg, '#skion'); howNext = true; }
        else await pg.waitForFunction(q => !window.__snow.state().R || window.__snow.state().seq !== q, seq0, { timeout: 30000 });
      }
      const wide = await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
      if (wide) out.fails.push('Snowline ' + tag + ': wider than the screen');
      if (keyOnPage) out.fails.push('Snowline ' + tag + ': the item on the page holds its key');
      if (miss.length && !sawWhy) out.fails.push('Snowline ' + tag + ': no miss card with "You skied" and the right gate after a miss');
      if (openedHow && !sawRem) out.fails.push('Snowline ' + tag + ': How to do it after a miss does not show the sounds and "Remember" (GDIR 1)');
      if (gates >= 40) {
        /* a marked slope is SHOWN first (GKIT.payoff: the village, Reb Nosson and the sled, the stars), then the run card */
        await pg.waitForSelector('.gk-payok', { timeout: 120000 }).catch(() => {});
        const pay = await pg.evaluate(() => window.GKIT && window.GKIT.state.payoff);
        if (!pay || !/reach|sled|marked|in:/i.test(pay.line || '')) out.fails.push('Snowline ' + tag + ': a marked slope shows no payoff scene (GKIT.payoff)');
        else { out.oks.push('Snowline ' + tag + ': a marked slope shows the payoff scene (' + pay.stars + ' stars)'); await pg.click('.gk-payok').catch(() => {}); }
        await pg.waitForSelector('.sl-endcard', { timeout: 120000 }).catch(() => {});
        if (!await pg.$('.sl-endcard')) out.fails.push('Snowline ' + tag + ': the run did not reach its end card');
        else if (!await pg.$('.sl-chal')) out.fails.push('Snowline ' + tag + ': the end card does not name the slope challenge');
        else if (!/sled/.test(await pg.textContent('.sl-endcard'))) out.fails.push('Snowline ' + tag + ': no final stretch (the race against the sled) on the end card');
        else out.oks.push('Snowline ' + tag + ': end card names the slope challenge and the final stretch against the sled');
        if (!sawTwist) out.fails.push('Snowline ' + tag + ': no mid-run twist (J4 review 1: crystal gates, whiteout or rush at gate 9)'); else out.oks.push('Snowline ' + tag + ': the mid-run twist came (' + sawTwist + ')');
        if (!sawSled) out.fails.push('Snowline ' + tag + ': the sled is not seen in the world in the final stretch (GDIR change 4)');
        else out.oks.push('Snowline ' + tag + ': the sled races beside him in the final stretch');
        if (miss.length && !sawAgain) out.fails.push('Snowline ' + tag + ': a missed gate never came back');
        const st = await pg.evaluate(() => window.__snow.state().stage);
        if (st.firstTry !== paidN) out.fails.push('Snowline ' + tag + ': paid ' + st.firstTry + ' first-try gates, want ' + paidN);   /* every first-try right gate he skied (the race ends the run, so a lost race leaves gates unskied) */
      }
      if (errs.length) out.fails.push('Snowline ' + tag + ': page errors: ' + errs.slice(0, 3).join(' | '));
      else out.oks.push('Snowline ' + tag + ': played ' + (rightN + missed) + ' gates (' + missed + ' missed on purpose), no errors');
    } catch (e) { out.fails.push('Snowline ' + tag + ': ' + String(e).slice(0, 200)); }
    await ctx.close();
  }
  await play(1366, 768, 40, [2, 9]);
  await play(390, 844, 5, [1], true);
  return out;
};
if (require.main === module) (async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const r = await module.exports(b); await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0);
})();
