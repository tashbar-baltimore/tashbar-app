/* tools/v2-candidate.js: builds the 2.0 Chromebook release candidate from one exact commit of the board (claude/v2-all)
   (Meir 2026-12-24 00:14 ET, MONDAY.md top: "the complete core ... for the actual 2.0 app ... fixes continue in place in the same candidate").
   Run it on the candidate branch (main + Give Work + the honest finish), from the repository root:
     node tools/v2-candidate.js --src <board commit> --rows <ledger rows.json>
   where the rows come from the board at the same commit:  LEDGER_JSON=rows.json node docs/v2-all/program/ledger.js
   What it does, and nothing else:
   1. ADD-ONLY SYNC of v2/ and art/ from that commit: every file there is written here when it differs; nothing here is deleted
      (main has its own files the board does not: Kriyah and Royal art, screenshots). No lesson is copied by hand.
      Kept as they are here: v2/app/lessons/LESSONS.json (the approved list: production gives only these) and art/CATALOG.md rows
      that the board does not have (the board's rows come first, then main's own, so every library file keeps its row).
   2. v2/app/lessons/CANDIDATE.json: one row per required rung of the ledger, in ladder order, each with its status:
        approved = on LESSONS.json (live for every 2.0 boy, as now)
        ready    = ledger DONE (rules, robot at both sizes and an independent person's look all hold on these exact files): open ONLY
                   to the made-up test accounts the school server names (V2B_TEST_BOYS, src/V2Boys.js)
        gated    = not DONE yet (why says what is missing): nobody gets it
      and the exact versions it was built from (src commit, the candidate's own commit is the git commit that holds this file).
   Then run: node tools/v2-ladder.js   (writes src/V2Ladder.js with V2_APPROVED from LESSONS.json and V2_CANDIDATE from the ready rows) */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : ''; };
const git = (...a) => cp.execFileSync('git', a, { cwd: ROOT, maxBuffer: 1 << 30 }).toString();
const SRC = git('rev-parse', arg('--src') || 'origin/claude/v2-all').trim(), ROWS = arg('--rows');
if (!ROWS || !fs.existsSync(ROWS)) { console.error('--rows <file>: run LEDGER_JSON=<file> node docs/v2-all/program/ledger.js on the board at ' + SRC.slice(0, 9)); process.exit(2); }
/* what the sync brings from the board: the 2.0 app, the shared art, and the board's checker programs and the two documents its tests read (game-mistakes, mistakes, tworight, outage, the rebuild rules) */
const SYNC = ['v2', 'art', 'docs/v2-all/program', 'docs/v2-all/OUTAGE.md', 'docs/v2-all/GAMES-2-REBUILD.md'];
const KEEP = new Set(['v2/app/lessons/LESSONS.json', 'art/CATALOG.md', 'art/README.md']);
/* main's own documents (the 2.0 workshop rules and prompts) are kept as main has them: the candidate carries the app, not the board's notes */
const keep = f => KEEP.has(f) || (/\.md$/i.test(f) && !/^v2\/app\//.test(f) && fs.existsSync(path.join(ROOT, f)));

/* 1. the add-only sync */
const list = git('ls-tree', '-r', '--full-tree', SRC, '--', ...SYNC).split('\n').filter(Boolean).map(l => { const m = /^\d+ blob ([0-9a-f]+)\t(.+)$/.exec(l); return m && { sha: m[1], f: m[2] }; }).filter(Boolean);
/* A file this branch changed itself (Give Work, the honest finish, Cedar Peak: its committed copy differs from main's) is MERGED, never
   overwritten: base = main's copy, ours = this branch's committed copy, theirs = the board's. A conflict stops the build (nothing is guessed). */
/* base: the board commit this candidate was last synced from (CANDIDATE.json src, as committed here), so a later sync brings only the board's new
   changes and keeps every change made here since; the first sync uses main */
const lastSrc = (() => { try { return JSON.parse(git('show', 'HEAD:v2/app/lessons/CANDIDATE.json')).src || ''; } catch (e) { return ''; } })();
const BASE = git('rev-parse', arg('--base') || lastSrc || 'origin/main').trim();
const tree = ref => { const m = new Map(); git('ls-tree', '-r', '--full-tree', ref, '--', ...SYNC).split('\n').forEach(l => { const x = /^\d+ blob ([0-9a-f]+)\t(.+)$/.exec(l); if (x) m.set(x[2], x[1]); }); return m; };
const TREES = { HEAD: tree('HEAD'), [BASE]: tree(BASE) }, blob = (ref, f) => TREES[ref].get(f) || '';
const cat = sha => cp.execFileSync('git', ['cat-file', 'blob', sha], { cwd: ROOT, maxBuffer: 1 << 30 });
/* where both sides changed the same lines, the candidate's side is kept ONLY for these files, each with its reason; any other conflict stops the build */
const OURS = {};
/* where both only ADDED lines in the same place and both are needed, keep both (each with its reason) */
const UNION = { 'v2/app/games/cedar-peak/peak.css': 'the candidate\'s end-card Cup (1430fb8d1) and G-SKI\'s CEDAR-PEAK-2 controls (fa88dcc5f) are both new rules at the end of the file' };   /* none: the first sync's one clash (v2/app/index.html: the board's lesson player vs the honest finish) was merged by hand, see CANDIDATE.md */
const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'v2cand-'));
let wrote = 0, same = 0, merged = 0; const changed = [], conflicts = [];
for (const { sha, f } of list) {
  if (keep(f)) continue;
  const here = path.join(ROOT, f), ours = blob('HEAD', f), base = blob(BASE, f);
  if (ours && base && ours !== base && ours !== sha) {
    const o = path.join(tmp, 'o'), b = path.join(tmp, 'b'), t = path.join(tmp, 't'); fs.writeFileSync(o, cat(ours)); fs.writeFileSync(b, cat(base)); fs.writeFileSync(t, cat(sha));
    let res, n = 0; try { res = cp.execFileSync('git', ['merge-file', '-p'].concat(OURS[f] ? ['--ours'] : UNION[f] ? ['--union'] : []).concat(['-L', 'candidate', '-L', 'main', '-L', 'board', o, b, t]), { maxBuffer: 1 << 30 }); }
    catch (e) { if (e.status > 0 && e.stdout) { res = e.stdout; n = e.status; } else throw e; }
    if (n) { conflicts.push(f + ' (' + n + ')'); continue; }
    if (fs.existsSync(here) && fs.readFileSync(here).equals(res)) { same++; continue; }
    fs.writeFileSync(here, res); merged++; changed.push(f); if (UNION[f]) console.log('merged ' + f + ': both kept: ' + UNION[f]); if (OURS[f]) console.log('merged ' + f + ': where both changed the same lines, the candidate\'s side is kept: ' + OURS[f]); continue;
  }
  if (fs.existsSync(here) && git('hash-object', here).trim() === sha) { same++; continue; }
  fs.mkdirSync(path.dirname(here), { recursive: true }); fs.writeFileSync(here, cat(sha)); wrote++; changed.push(f);
}
if (conflicts.length) { console.error('STOP: these files changed here and on the board in the same lines; merge them by hand first: ' + conflicts.join(', ')); process.exit(4); }
/* main's live decisions the board does not have yet, put back after every sync (each anchor must be found once, or the build stops) */
const PATCHES = [
  { f: 'v2/app/index.html', why: 'NO_MONEY (main #1533): the jar stays hidden and nothing is paid until the 2.0 money server (src/V2Money.js) is live', edits: [
    ["const API = '__V2_API_URL__';\n", "const API = '__V2_API_URL__';\n/* Money (main #1533): the 2.0 money server (src/V2Money.js) is not live yet, so the jar and balance stay hidden and nothing is paid. When it goes live, its 2.0 pull request turns this switch off. */\nconst NO_MONEY = true;\n"],
    [" let money = null; try { const L = await call('msLoad',", " let money = null; if (!NO_MONEY) try { const L = await call('msLoad',"],
    ["const setMoney = v => { if (typeof v !== 'number') return;", "const setMoney = v => { if (NO_MONEY || typeof v !== 'number') return;"],
    [" const m = $('#money'); if (typeof b.money === 'number') {", " const m = $('#money'); if (!NO_MONEY && typeof b.money === 'number') {"],
    [" const hh = h && h.id === 'bank' && boy && boy.crew ? ", " const hh = h && h.id === 'bank' && boy && boy.crew && !NO_MONEY ? "]] }];
for (const P of PATCHES) {
  const fp = path.join(ROOT, P.f); let t = fs.readFileSync(fp, 'utf8');
  if (/const NO_MONEY = true;/.test(t) && P.f === 'v2/app/index.html') continue;
  for (const [a, b] of P.edits) { const n = t.split(a).length - 1; if (n !== 1) { console.error('PATCH ' + P.f + ': anchor found ' + n + ' times: ' + a.slice(0, 70)); process.exit(3); } t = t.replace(a, () => b); }
  fs.writeFileSync(fp, t); console.log('patched ' + P.f + ': ' + P.why);
}
/* the art catalog: the board's rows, then the rows only main has (one row per library file, never twice) */
const keyOf = l => { const m = /^\|\s*([^|]+?)\s*\|/.exec(l); return m && m[1] !== 'id' && !/^:?-+:?$/.test(m[1]) ? m[1] : null; };   /* a row's id (its first cell) */
const boardCat = git('show', SRC + ':art/CATALOG.md'), hereCat = fs.readFileSync(path.join(ROOT, 'art/CATALOG.md'), 'utf8');
const have = new Set(boardCat.split('\n').map(keyOf).filter(Boolean));
const extra = hereCat.split('\n').filter(l => { const k = keyOf(l); return k && !have.has(k); });
fs.writeFileSync(path.join(ROOT, 'art/CATALOG.md'), boardCat.replace(/\n*$/, '\n') + (extra.length ? extra.join('\n') + '\n' : ''));

/* 2. CANDIDATE.json */
const approved = JSON.parse(fs.readFileSync(path.join(ROOT, 'v2/app/lessons/LESSONS.json'), 'utf8')).lessons || [];
const AP = new Set(approved.map(l => l.id));
const SUBJ = { 'Math': 'Math', 'Word Study and Spelling': 'Word study and spelling', 'Grammar, capitals and punctuation': 'Grammar', 'Reading comprehension': 'Reading comprehension' };
const titleOf = page => { try { const h = fs.readFileSync(path.join(ROOT, 'v2/app', page), 'utf8'), m = /<title>([^<]*)<\/title>/i.exec(h); return m ? m[1].replace(/\s*[·|–—-]\s*Tashbar.*$/i, '').trim() : ''; } catch (e) { return ''; } };
const rows = JSON.parse(fs.readFileSync(ROWS, 'utf8')), out = [], missing = [], twice = [];
for (const r of rows) {
  const page = r.id + '.html', id = r.id.replace(/\//g, '-'), title = titleOf(page) || r.skill;
  if (out.some(x => x.id === id)) { twice.push(id); continue; }   /* a lesson on two rungs of the ladder: one row, its first rung */
  if (!fs.existsSync(path.join(ROOT, 'v2/app', page))) missing.push(page);
  const status = AP.has(id) ? 'approved' : r.mon === 'DONE' ? 'ready' : 'gated';
  out.push({ id, title, skill: r.skill, subject: SUBJ[r.subject] || r.subject, grade: r.grade === 'K' ? 0 : Number(r.grade), page, rung: (r.game && r.game.skill) || r.code,
    game: r.game ? r.game.game : '', status, why: status === 'gated' ? r.mon : '' });
}
const count = s => out.filter(x => x.status === s).length;
const doc = { note: 'Made by tools/v2-candidate.js. The 2.0 Chromebook release candidate: approved = live for every 2.0 boy (LESSONS.json); ready = ledger DONE, open only to the made-up test accounts the school server names (V2B_TEST_BOYS); gated = not yet DONE, open to nobody. Never edit by hand.',
  src: SRC, built: new Date().toISOString(), counts: { all: out.length, approved: count('approved'), ready: count('ready'), gated: count('gated') }, lessons: out };
fs.writeFileSync(path.join(ROOT, 'v2/app/lessons/CANDIDATE.json'), JSON.stringify(doc, null, 1) + '\n');
/* docs/v2-candidate/ROWS.md: all required ledger rows, one line each, reconciled with CANDIDATE.json (a lesson on two rungs is one candidate row) */
{ const st = new Map(out.map(x => [x.id, x.status])), C = { approved: 0, ready: 0, gated: 0 }, md = [];
  const T = {}; rows.forEach(r => { const id = r.id.replace(/\//g, '-'), k = r.subject + ' | ' + r.grade, t = T[k] || (T[k] = { approved: 0, ready: 0, gated: 0, rows: 0 }); t.rows++; t[st.get(id)]++; C[st.get(id)]++; });
  md.push('# The 776 required rungs, reconciled (made by tools/v2-candidate.js from board ' + SRC.slice(0, 9) + '; never edit by hand)', '',
    'Ledger rows: **' + rows.length + '** (required rungs). Candidate lessons: **' + out.length + '** (' + twice.length + ' lessons sit on two rungs: ' + twice.join(', ') + '). By rung: approved ' + C.approved + ', ready ' + C.ready + ', gated ' + C.gated + ' = ' + (C.approved + C.ready + C.gated) + '.', '',
    '| Subject | Grade | Rungs | Approved (live) | Ready (test accounts) | Gated |', '|---|---|---|---|---|---|');
  Object.keys(T).forEach(k => { const t = T[k]; md.push('| ' + k + ' | ' + t.rows + ' | ' + t.approved + ' | ' + t.ready + ' | ' + t.gated + ' |'); });
  md.push('', '## Every rung not yet DONE in the ledger (what is missing)', '', '| Lesson | Status here | Ledger | Missing |', '|---|---|---|---|');
  rows.filter(r => r.mon !== 'DONE').forEach(r => md.push('| ' + r.id + ' | ' + st.get(r.id.replace(/\//g, '-')) + ' | ' + r.mon + ' | ' + String(r.why || '').replace(/\|/g, '/') + ' |'));
  md.push('', '## All rungs', '', '| Subject | Grade | Rung | Lesson | Status | Game |', '|---|---|---|---|---|---|');
  rows.forEach(r => md.push('| ' + r.subject + ' | ' + r.grade + ' | ' + r.code + ' | ' + r.id + ' | ' + st.get(r.id.replace(/\//g, '-')) + ' | ' + (r.game ? r.game.name : '') + ' |'));
  fs.mkdirSync(path.join(ROOT, 'docs/v2-candidate'), { recursive: true }); fs.writeFileSync(path.join(ROOT, 'docs/v2-candidate/ROWS.md'), md.join('\n') + '\n'); }
console.log('candidate from ' + SRC.slice(0, 9) + ' (base ' + BASE.slice(0, 9) + '): wrote ' + wrote + ' files, merged ' + merged + ', ' + same + ' already the same; art catalog: board rows + ' + extra.length + ' main-only rows; CANDIDATE.json ' + JSON.stringify(doc.counts) +
  (twice.length ? '; on two rungs (one row each): ' + twice.join(', ') : '') + (missing.length ? '; MISSING PAGES: ' + missing.join(', ') : ''));
if (process.env.CHANGED) fs.writeFileSync(process.env.CHANGED, changed.join('\n') + '\n');
