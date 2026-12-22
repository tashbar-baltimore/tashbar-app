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
  const played = !pl ? '—' : pl.both ? 'yes (robot, ' + pl.date + ')' : 'FAILS: ' + (pl.fails[0] || 'did not reach Done at ' + (pl.sizes.length ? 'one size' : 'either size'));
  let next = '';
  if (!built.startsWith('yes')) next = built === 'planned' ? 'build the lesson' : 'write and build the lesson';
  else if (!a && rr) next = 'move onto the shared stage (a reading/ page), then the rules check';
  else if (!a) next = 'run the rules check (audit.py)';
  else if (a && (!a.ok || mb.length)) next = 'fix the rules it fails';
  else if (!h && /^(Math|Word Study)/.test(s.name)) next = 'wire its game half (half.js)';
  else if (pl && !pl.both) next = 'fix the play test';
  else if (!pl && L && L !== '/board/') next = 'play it at both sizes';
  else next = 'a person looks at 1366 and phone size';
  const seat = (SEATS[s.name] || {})[g] || (SEATS[s.name] || {})['*'] || 'no seat yet';
  return { subject: s.name, grade: g, key, code: r.code || '', skill: (r.skill || '').replace(/\|/g, '/'), lesson: L === '/board/' && rr ? rr[1] : (L || r.plan || ''), built, rules, review, game, pics, played, next, seat };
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
    '| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |', '|---|---|---|---|---|---|---|---|---|---|---|');
  for (const r of rs) md.push('| ' + [r.code, r.skill, r.lesson ? '`' + r.lesson + '`' : '', r.built, r.rules, r.review, r.game, r.pics, r.played, r.next, r.seat].join(' | ') + ' |');
  md.push('');
}
fs.writeFileSync(OUT, md.join('\n'));
/* rows as data for the core tracker (program/tracker.js) */
fs.writeFileSync(path.join(__dirname, 'ledger.json'), JSON.stringify(rows.flatMap(([, , rs]) => rs), null, 0) + '\n');
console.log('LEDGER.md: ' + tot(2) + ' rungs, ' + tot(3) + ' built, ' + tot(4) + ' meet the rules, ' + tot(6) + ' with a game half, ' + tot(8) + ' played at both sizes');
