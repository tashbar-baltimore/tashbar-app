#!/usr/bin/env node
/* THE COVERAGE LEDGER (CONTINUE-PROMPT section 5): one row per subject, grade and rung of the 2.0 ladder, and the work comes from its gaps.
   Reads only what the project already records, so it never drifts from the code:
     - the ladder and each rung's rules check: v2/app/program/data.js (written by mk.py from program.json + audit.json)
     - the game half: v2/app/games/half.js (HALF.map, the one list of lesson -> game level)
     - Review Rooms reading lessons: review-room/lessons/T-xxxx.json
     - the play test at both sizes: docs/v2-all/program/play.json (written by --play below)
   Writes docs/v2-all/LEDGER.md.
   Run:   node docs/v2-all/program/ledger.js
   Play:  run v2/tests/g2-math-pv.js (all lessons, 1366x768 and 390x844) with a runner that prints JSON {fails, oks}, then
          node docs/v2-all/program/ledger.js --play <commit> out1.json [out2.json ...]   (merges into play.json, then writes the ledger) */
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..', '..', '..');
const PLAY = path.join(__dirname, 'play.json');
/* lessons the MISTAKES test (mistakes.js: S1 the easy way, W1 plain words, M3* answers found by looks) still excuses: they do NOT
   meet the rules, whatever audit.py says (coordinator QA 2026-12-21: 111 of 193 math lessons were shown "meets" while failing S1) */
const MBASE = (function () { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'mistakes-baseline.json'), 'utf8')); } catch (e) { return {}; } })();
const OUT = path.join(R, 'docs', 'v2-all', 'LEDGER.md');

function load(file, name) { const w = {}; new Function('window', 'location', 'document', fs.readFileSync(path.join(R, file), 'utf8'))(w, {}, {}); return w[name]; }

/* --play: merge play-test outputs (one JSON {fails, oks} per file) into play.json */
const argv = process.argv.slice(2);
if (argv[0] === '--play') {
  const commit = argv[1], play = fs.existsSync(PLAY) ? JSON.parse(fs.readFileSync(PLAY, 'utf8')) : { pages: {} };
  const seen = {};
  for (const f of argv.slice(2)) {
    const txt = fs.readFileSync(f, 'utf8'), line = txt.split('\n').filter(l => l.startsWith('{')).pop();
    if (!line) { console.error('ledger: no JSON result in ' + f + ' (the run did not finish); its pages keep their old result'); continue; }
    const r = JSON.parse(line);
    for (const o of r.oks) { const m = /^G2 (\S+) reaches Done \((\d+)px/.exec(o); if (m) { (seen[m[1]] = seen[m[1]] || { ok: [], fails: [] }).ok.push(m[2]); } }
    for (const x of r.fails) { const m = /^2\.0 G2 Math (\S+): (.*)$/.exec(x); if (m) (seen[m[1]] = seen[m[1]] || { ok: [], fails: [] }).fails.push(m[2].slice(0, 160)); }
  }
  const date = new Date().toISOString().slice(0, 10);
  for (const [p, s] of Object.entries(seen)) play.pages[p] = { both: s.ok.includes('1366') && s.ok.some(w => w !== '1366') && !s.fails.length, sizes: [...new Set(s.ok)], fails: s.fails.slice(0, 3), nfails: s.fails.length, commit, date };
  play.note = 'Robot play (v2/tests/g2-math-pv.js): 1366x768 all right, 390x844 with misses. A robot play is not a person looking.';
  fs.writeFileSync(PLAY, JSON.stringify(play, null, 1) + '\n');
  console.log('play.json: ' + Object.keys(seen).length + ' pages merged');
}

const P = load('v2/app/program/data.js', 'PROGRAM');
const HALF = load('v2/app/games/half.js', 'HALF').map;
const play = fs.existsSync(PLAY) ? JSON.parse(fs.readFileSync(PLAY, 'utf8')).pages : {};
for (const k of Object.keys(play)) if (k.indexOf('/') < 0 && !play['g2-math/' + k]) play['g2-math/' + k] = play[k];   /* the robot names Grade 2 pages without their folder */
const cp = require('child_process'), HEAD = cp.execSync('git rev-parse --short HEAD', { cwd: R }).toString().trim();
const BATCH = JSON.parse(fs.readFileSync(path.join(__dirname, 'batches.json'), 'utf8'));
/* A PASS IS KEPT ONLY ON AN UNCHANGED BUILD: the page, every file it loads (its <script src> and stylesheets, the stage engine
   and its server.js), unchanged from the pass commit to HEAD. games/half.js is shared by every lesson: only the lesson's own line counts. */
const changedSince = {}, halfAt = {};
function changed(commit) { if (changedSince[commit]) return changedSince[commit];
  let out = null; try { out = new Set(cp.execSync('git diff --name-only ' + commit + ' HEAD -- v2/app', { cwd: R, stdio: ['ignore', 'pipe', 'ignore'] }).toString().split('\n').filter(Boolean)); } catch (e) { out = null; }
  return (changedSince[commit] = out); }
function halfLine(commit, key) { if (!(commit in halfAt)) { try { const w = { location: { pathname: '/' } }; new Function('window', 'location', cp.execSync('git show ' + commit + ':v2/app/games/half.js', { cwd: R, stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26 }).toString())(w, w.location); halfAt[commit] = w.HALF.map; } catch (e) { halfAt[commit] = null; } }
  return halfAt[commit] ? JSON.stringify(halfAt[commit][key] || null) : null; }
function deps(key) { const html = path.join(R, 'v2', 'app', key + '.html'); if (!fs.existsSync(html)) return [];
  const dir = path.dirname(html), src = fs.readFileSync(html, 'utf8'), out = ['v2/app/' + key + '.html', 'v2/app/stage/server.js'];
  for (const m of src.matchAll(/(?:src|href)="([^"#?]+\.(?:js|css))"/g)) { const f = path.relative(R, path.resolve(dir, m[1].startsWith('/') ? path.join(R, 'v2', 'app', m[1]) : m[1])); out.push(f); }
  return [...new Set(out)]; }
function stale(key, pl) { const ch = changed(pl.commit); if (!ch) return 'pass commit ' + pl.commit + ' not found';
  const hit = deps(key).filter(f => ch.has(f) && !/games\/half\.js$/.test(f));
  if (deps(key).some(f => /games\/half\.js$/.test(f)) && ch.has('v2/app/games/half.js') && halfLine(pl.commit, key) !== JSON.stringify(HALF[key] || null)) hit.push('its game line in half.js');
  return hit.length ? 'changed since the pass at ' + pl.commit + ': ' + hit.slice(0, 3).map(f => f.replace('v2/app/', '')).join(', ') + (hit.length > 3 ? ' +' + (hit.length - 3) : '') : ''; }

const SEATS = {   // who holds each subject and grade now (docs/v2-all/STATUS.md sections F and H); '' = no seat yet
  'Math': { K: 'L-K1', 1: 'L-K1', 2: 'L-23', 3: 'L-23', 4: 'L-45', 5: 'L-45', 6: 'L-68', 7: 'L-68', 8: 'L-68' },
  'Word Study and Spelling': { K: 'WS1', 1: 'WS1', 2: 'WS2', 3: 'WS3', 4: 'WS4', 5: 'WS5', 6: 'WS6', 7: 'WS6', 8: 'WS6' },
  'Reading comprehension': { '*': 'A8/J3 (Review Rooms)' },
};
const ORDER = ['Math', 'Word Study and Spelling', 'Grammar, capitals and punctuation', 'Reading comprehension'];
const GORD = g => g === 'K' ? 0 : (parseInt(g, 10) || 99);
const subjects = P.subjects.slice().sort((a, b) => ((ORDER.indexOf(a.name) + 1) || 9) - ((ORDER.indexOf(b.name) + 1) || 9));

function row(s, g, r) {
  const L = (r.lesson || '').split(/[?#]/)[0];
  const key = L.replace(/^\//, '').replace(/\.html$/, '');
  const rr = /Review Room (T-\d+)/.exec(r.source || '');
  let built = 'no';
  if (L && L !== '/board/' && fs.existsSync(path.join(R, 'v2', 'app', L.replace(/\/$/, '/index.html')))) built = 'yes';
  else if (rr && fs.existsSync(path.join(R, 'review-room', 'lessons', rr[1] + '.json'))) built = 'yes (Review Room ' + rr[1] + ')';
  else if (r.plan) built = 'planned';
  const a = r.audit;
  const has = (list, re) => (list || []).some(x => re.test(x));
  const mb = MBASE[key] ? Object.keys(MBASE[key]) : [];
  const rules = !a ? '—' : !a.ok ? 'FAILS ' + a.fails.length + ': ' + a.fails.slice(0, 3).join('; ') : mb.length ? 'FAILS MISTAKES ' + mb.join(', ') + ' (mistakes-baseline.json)' : 'meets';
  const review = !a ? '—' : has(a.meets, /independent review/) ? 'yes, none below 3' : has(a.fails, /independent review/) ? 'missing or below 3' : '—';
  const pics = !a ? '—' : has(a.fails, /picture/) ? 'no' : has(a.meets, /picture on every screen/) ? 'yes' : '—';
  const h = HALF[key];
  const game = h ? 'yes: ' + h.name + (h.lv ? ' ' + h.lv : '') : r.game ? 'named, not wired: ' + r.game : 'none';
  const pl = play[key];
  const st = pl && L && L !== '/board/' ? stale(key, pl) : '';
  const played = !pl ? '—' : st ? 'STALE (' + st + ')' : pl.both ? 'yes (robot, ' + pl.commit + ', ' + pl.date + ')' : 'FAILS: ' + (pl.fails[0] || 'did not reach Done at ' + (pl.sizes.length ? 'one size' : 'either size'));
  let next = '';
  if (!built.startsWith('yes')) next = built === 'planned' ? 'build the lesson' : 'write and build the lesson';
  else if (!a && rr) next = 'move onto the shared stage (a reading/ page), then the rules check';
  else if (!a) next = 'run the rules check (audit.py)';
  else if (a && (!a.ok || mb.length)) next = 'fix the rules it fails';
  else if (!h && /^(Math|Word Study)/.test(s.name)) next = 'wire its game half (half.js)';
  else if (pl && !pl.both && !st) next = 'fix the play test';
  else if (st) next = 'play it again (the build changed)';
  else if (!pl && L && L !== '/board/') next = 'play it at both sizes';
  else next = 'a person looks at 1366 and phone size';
  const seat = (SEATS[s.name] || {})[g] || (SEATS[s.name] || {})['*'] || 'no seat yet';
  /* ONE ACTION per rung (Monday core, 2026-12-22): BUILD, then FIX, then CONNECT GAME, then VERIFY; PASS = every column holds on this build */
  const isBuilt = built.startsWith('yes');
  const needGame = !h && /^(Math|Word Study|Grammar|Reading)/.test(s.name);
  let action = !isBuilt ? 'BUILD' : ((a && (!a.ok || mb.length)) || (pl && !pl.both && !st)) ? 'FIX' : needGame ? 'CONNECT GAME' : (!a || !pl || st) ? 'VERIFY' : 'PASS (robot)';
  if (!a && rr) action = 'BUILD';   /* a Review Room file is not a 2.0 page until it is on the stage */
  const id = L === '/board/' && rr ? rr[1] : key;
  let batch = null;
  for (const b of BATCH.batches) { if (b.only && b.only !== action) continue;
    if ((b.pages || []).some(p => id.startsWith(p)) || (b.codes || []).some(c => (r.code || '').startsWith(c)) || (b.subject === s.name && (b.grades || []).indexOf(String(g)) >= 0)) { batch = b; break; } }
  return { id, batch, action, why: next, code: r.code || '', skill: (r.skill || '').replace(/\|/g, '/'), lesson: L === '/board/' && rr ? rr[1] : (L || r.plan || ''), built, rules, review, game, pics, played, next, seat };
}

const rows = [], sum = [];
for (const s of subjects) for (const g of Object.keys(s.grades).sort((a, b) => GORD(a) - GORD(b))) {
  const rs = s.grades[g].map(r => row(s, g, r)); rows.push([s.name, g, rs]);
  const c = f => rs.filter(f).length;
  sum.push([s.name, g, rs.length, c(r => r.built.startsWith('yes')), c(r => r.rules === 'meets'), c(r => r.review.startsWith('yes')), c(r => r.game.startsWith('yes')), c(r => r.pics === 'yes'), c(r => r.played.startsWith('yes')), rs[0] ? rs[0].seat : '']);
}
const tot = i => sum.reduce((n, x) => n + x[i], 0);
const md = [];
md.push('# 2.0 coverage ledger', '',
  'Written by `node docs/v2-all/program/ledger.js` from the code itself (CONTINUE-PROMPT section 5). **Do not edit by hand:** fix the source and run it again. Work comes from its gaps.', '',
  'Where each column comes from: **Built** = the lesson page is in `v2/app` (or its Review Room file); **Rules** = LESSON-STAGE section 0 as counted by `program/audit.py` (— = never counted), and not excused in `program/mistakes-baseline.json` (an excused MISTAKES finding such as S1 is a fail); **Review** = a fresh review on record with no score below 3 (from the same count); **Game half** = a line in `v2/app/games/half.js` (\"named, not wired\" = the ladder names a game but the lesson does not open it); **Pictures** = a picture on every screen, all from the art library; **Played** = the robot play test (`v2/tests/g2-math-pv.js`) reached Done at 1366x768 (all right) and 390x844 (with misses). A robot play is **not** a person looking: every row still needs a person to look at both sizes, and no column here records that yet.', '',
  'Seats are from STATUS.md (sections F, H). Grammar, Writing, Science, History and Financial literacy have no seat yet: Grammar is next after Word Study (STATUS, top).', '',
  '## Totals', '', '| Subject | Grade | Rungs | Built | Rules met | Review ok | Game half | Pictures | Played both sizes | Seat |', '|---|---|---|---|---|---|---|---|---|---|');
for (const x of sum) md.push('| ' + x.join(' | ') + ' |');
md.push('| **All** | | **' + tot(2) + '** | **' + tot(3) + '** | **' + tot(4) + '** | **' + tot(5) + '** | **' + tot(6) + '** | **' + tot(7) + '** | **' + tot(8) + '** | |', '');
const gaps = {}; for (const [, , rs] of rows) for (const r of rs) gaps[r.next] = (gaps[r.next] || 0) + 1;
md.push('## The gaps, by next step', '', '| Next step | Rungs |', '|---|---|');
for (const [k, v] of Object.entries(gaps).sort((a, b) => b[1] - a[1])) md.push('| ' + k + ' | ' + v + ' |');
md.push('');
for (const [sn, g, rs] of rows) {
  md.push('## ' + sn + ', ' + (g === 'K' ? 'Kindergarten' : /^\d$/.test(g) ? 'Grade ' + g : 'Grades ' + g), '',
    '| Code | Skill | Lesson | Action | Built | Rules | Review | Game half | Pictures | Played | Next step | Batch |', '|---|---|---|---|---|---|---|---|---|---|---|---|');
  for (const r of rs) md.push('| ' + [r.code, r.skill, r.lesson ? '`' + r.lesson + '`' : '', '**' + r.action + '**', r.built, r.rules, r.review, r.game, r.pics, r.played, r.next, r.batch ? r.batch.id : 'NO BATCH'].join(' | ') + ' |');
  md.push('');
}
fs.writeFileSync(OUT, md.join('\n'));
/* BATCHES.md: the Monday core, one row per batch, what is left in it by action, and its lesson IDs */
const ACTS = ['BUILD', 'FIX', 'CONNECT GAME', 'VERIFY', 'PASS (robot)'], bm = [], byB = {}, outCore = [];
for (const [sn, g, rs] of rows) for (const r of rs) {
  if (BATCH.required.indexOf(sn) < 0) { outCore.push([sn, g, r]); continue; }
  const k = r.batch ? r.batch.id : 'NO BATCH'; (byB[k] = byB[k] || []).push(r); }
bm.push('# The Monday core: batches (2.0, due 2026-12-28)', '', 'Written by `node docs/v2-all/program/ledger.js` at ' + HEAD + ' from the code, `program/batches.json` (owners, reviewers, due dates) and `program/play.json` (robot passes). **Do not edit by hand.** A seat change is made in batches.json; the next builder resumes the batch row on STATUS.md section Z, not an old chat.', '',
  '**Actions:** BUILD = no 2.0 page yet (or still a Review Room file) · FIX = fails a rule (audit or a MISTAKES finding) or fails the robot play · CONNECT GAME = no game half in half.js · VERIFY = meets the rules, needs a robot play on this build (none yet, or the page or a file it loads changed since its pass) · PASS (robot) = every column holds on an unchanged build. **PASS (robot) is not done:** each still needs the fresh review on the version a student sees and the person look on the Chromebooks (2026-12-27/28).', '',
  '| Batch | What | Owner | Independent reviewer | Due | Rungs | ' + ACTS.join(' | ') + ' |', '|---|---|---|---|---|---|' + ACTS.map(() => '---').join('|') + '|');
const bl = BATCH.batches.concat([{ id: 'NO BATCH', what: 'rungs no batch claims (give each an owner)', owner: '', reviewer: '', due: '' }]);
for (const b of bl) { const rs = byB[b.id] || []; if (!rs.length && b.id === 'NO BATCH') continue;
  bm.push('| ' + [b.id, b.what, b.owner, b.reviewer, b.due, rs.length].concat(ACTS.map(a => rs.filter(r => r.action === a).length)).join(' | ') + ' |'); }
const all = Object.values(byB).flat(); bm.push('| **All required** | | | | | **' + all.length + '** | ' + ACTS.map(a => '**' + all.filter(r => r.action === a).length + '**').join(' | ') + ' |', '');
bm.push('## Remaining lesson IDs, by batch and action', '');
for (const b of bl) { const rs = (byB[b.id] || []).filter(r => r.action !== 'PASS (robot)'); if (!rs.length) continue;
  bm.push('### ' + b.id + (b.owner ? ' (owner ' + b.owner + '; due ' + b.due + ')' : ''), '');
  for (const a of ACTS.slice(0, 4)) { const x = rs.filter(r => r.action === a); if (x.length) bm.push('- **' + a + '** (' + x.length + '): ' + x.map(r => r.id || r.code || r.skill).join(', ')); }
  bm.push(''); }
bm.push('## Not in the Monday core (listed, not dropped)', '', '| Subject | Grade | Skill | Why |', '|---|---|---|---|');
for (const [sn, g, r] of outCore) bm.push('| ' + sn + ' | ' + g + ' | ' + r.skill + ' | ' + (BATCH.not_in_core[sn] || 'not in batches.json required list') + ' |');
fs.writeFileSync(path.join(R, 'docs', 'v2-all', 'BATCHES.md'), bm.join('\n') + '\n');
console.log('BATCHES.md: ' + all.length + ' required rungs: ' + ACTS.map(a => a + ' ' + all.filter(r => r.action === a).length).join(', '));
console.log('LEDGER.md: ' + tot(2) + ' rungs, ' + tot(3) + ' built, ' + tot(4) + ' meet the rules, ' + tot(6) + ' with a game half, ' + tot(8) + ' played at both sizes');
