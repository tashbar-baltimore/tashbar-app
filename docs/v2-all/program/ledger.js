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

/* PASS VALIDITY (CORE-28, 2026-12-22): a robot pass counts only for the build it ran on. A pass at commit C stays valid while
   none of the lesson's own files (its .html and every local script/style it loads: the shared stage, half.js, its maker) changed
   between C and HEAD; otherwise it is STALE and the lesson goes back to "verify". So a shared fix makes every lesson that loads it
   "verify" again, and an untouched lesson keeps its pass. */
const { execSync } = require('child_process');
const HEAD = (() => { try { return execSync('git rev-parse --short=9 HEAD', { cwd: R }).toString().trim(); } catch (e) { return '?'; } })();
const changedSince = {};
function changed(c) {
  if (!(c in changedSince)) { try { changedSince[c] = new Set(execSync('git diff --name-only ' + c + ' HEAD', { cwd: R, maxBuffer: 1 << 26 }).toString().split('\n').filter(Boolean)); } catch (e) { changedSince[c] = null; } }
  return changedSince[c];
}
function deps(L) {
  const f = path.join(R, 'v2', 'app', L), out = ['v2/app' + L];
  if (!fs.existsSync(f)) return out;
  const html = fs.readFileSync(f, 'utf8'), dir = path.posix.dirname('v2/app' + L);
  for (const m of html.matchAll(/(?:src|href)="([^"#?:]+\.(?:js|css))"/g)) out.push(path.posix.normalize(m[1].startsWith('/') ? 'v2/app' + m[1] : dir + '/' + m[1]));
  return out;
}
const halfCache = {};
function halfAt(c) {
  if (!(c in halfCache)) { try { const w = {}; new Function('window', 'location', 'document', execSync('git show ' + c + ':v2/app/games/half.js', { cwd: R, maxBuffer: 1 << 26 }).toString())(w, {}, {}); halfCache[c] = w.HALF.map; } catch (e) { halfCache[c] = {}; } }
  return halfCache[c];
}
function passState(L, pl) {
  if (!pl || !pl.both) return null;
  const ch = changed(pl.commit);
  if (!ch) return { ok: false, why: 'pass commit ' + pl.commit + ' not found' };
  const key = L.replace(/^\//, '').replace(/\.html$/, '');
  /* half.js is the one shared lesson -> game list that every seat edits: it changes this lesson only if this lesson's own line changed */
  const hit = deps(L).filter(d => ch.has(d) && !(d === 'v2/app/games/half.js' && JSON.stringify(halfAt(pl.commit)[key] || null) === JSON.stringify(HALF[key] || null)));
  return hit.length ? { ok: false, why: hit.slice(0, 2).join(', ') + (hit.length > 2 ? ' +' + (hit.length - 2) : '') + ' changed since ' + pl.commit } : { ok: true };
}
const CORE = ['Math', 'Word Study and Spelling', 'Grammar, capitals and punctuation', 'Reading comprehension'];
const BATCH = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'batches.json'), 'utf8')); } catch (e) { return { batches: {} }; } })();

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
  const ps = L && L !== '/board/' ? passState(L, pl) : null;
  const played = !pl ? '—' : pl.both ? (ps && !ps.ok ? 'STALE: ' + ps.why : 'yes (robot, ' + pl.commit + ', ' + pl.date + ')') : 'FAILS: ' + (pl.fails[0] || 'did not reach Done at ' + (pl.sizes.length ? 'one size' : 'either size'));
  let next = '';
  if (!built.startsWith('yes')) next = built === 'planned' ? 'build the lesson' : 'write and build the lesson';
  else if (!a && rr) next = 'move onto the shared stage (a reading/ page), then the rules check';
  else if (!a) next = 'run the rules check (audit.py)';
  else if (a && (!a.ok || mb.length)) next = 'fix the rules it fails';
  else if (!h && /^(Math|Word Study)/.test(s.name)) next = 'wire its game half (half.js)';
  else if (pl && !pl.both) next = 'fix the play test';
  else if (!pl && L && L !== '/board/') next = 'play it at both sizes';
  else next = 'a person looks at 1366 and phone size';
  /* what is LEFT, one word (CORE-28): BUILD, FIX, CONNECT GAME, VERIFY, or VERIFIED (robot pass valid on this build; a person still looks on Dec 27-28) */
  let left;
  if (!built.startsWith('yes')) left = 'BUILD';
  else if (!a || !a.ok || mb.length) left = 'FIX';
  else if (!h && CORE.includes(s.name)) left = 'CONNECT GAME';
  else if (!pl || !pl.both || (ps && !ps.ok)) left = 'VERIFY';
  else left = 'VERIFIED';
  if (left === 'VERIFY' && ps && !ps.ok) next = 'replay it: its pass is stale (' + ps.why + ')';
  const seat = (SEATS[s.name] || {})[g] || (SEATS[s.name] || {})['*'] || 'no seat yet';
  return { left, code: r.code || '', skill: (r.skill || '').replace(/\|/g, '/'), lesson: L === '/board/' && rr ? rr[1] : (L || r.plan || ''), built, rules, review, game, pics, played, next, seat };
}

const rows = [], sum = [];
for (const s of subjects) for (const g of Object.keys(s.grades).sort((a, b) => GORD(a) - GORD(b))) {
  const rs = s.grades[g].map(r => row(s, g, r)); rows.push([s.name, g, rs]);
  const c = f => rs.filter(f).length;
  sum.push([s.name, g, rs.length, c(r => r.built.startsWith('yes')), c(r => r.rules === 'meets'), c(r => r.review.startsWith('yes')), c(r => r.game.startsWith('yes')), c(r => r.pics === 'yes'), c(r => r.played.startsWith('yes')), rs[0] ? rs[0].seat : '']);
}
/* THE CORE-28 TRACKER (HoS via Meir 2026-12-22: "Finish the full Tashbar 2.0 core by Monday, Dec. 28"): one batch per core subject
   and grade; what is left in it; its one owner, one independent reviewer and due date (program/batches.json, kept by hand: when a
   seat changes, change the owner there and the next builder resumes this row, not the old chat). */
function core28() {
  const o = [], LEFTS = ['BUILD', 'FIX', 'CONNECT GAME', 'VERIFY', 'VERIFIED'];
  o.push('## CORE-28: what is left for Monday, Dec. 28 (regenerated at ' + HEAD + ', ' + new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC)', '',
    '**Dates:** every batch READY FOR FINAL REVIEW by **Sat Dec 26** (built, rules met, game connected, robot pass valid on its build, fresh review none below 3, 0 wrong). **Dec 27-28:** fixes, replays, and the end-to-end test with fictional accounts on the three Chromebooks. Nothing is published without Meir\'s approval (the 2.0 gate).', '',
    '**Left** (one word per lesson): **BUILD** = no lesson page yet · **FIX** = fails a rule (or was never counted, or is excused only by the MISTAKES baseline) · **CONNECT GAME** = no game half in `half.js` · **VERIFY** = no robot pass on this exact build (never played, failed, or **stale**: a file it loads changed since the pass) · **VERIFIED** = rules met, game connected, a robot pass valid on this build. VERIFIED is a robot pass, not a person\'s look: every lesson still gets the person look on Dec 27-28.', '',
    '**Pass validity:** a pass is kept while none of the lesson\'s own files changed since the commit it ran on (`passState` in ledger.js). A shared fix (stage.js, pv.js, half.js) makes every lesson that loads it VERIFY again; replay those, do not rebuild them.', '',
    '**Seat change:** the owner below is the seat. A new builder taking a seat writes "taken over from <session> at <time>" in `batches.json` and STATUS.md, and resumes this row (its Left list), never the old chat.', '',
    '| Batch | Rungs | BUILD | FIX | CONNECT GAME | VERIFY | VERIFIED | Owner | Independent reviewer | Due (ready for final review) |', '|---|---|---|---|---|---|---|---|---|---|');
  const rest = [];
  for (const [sn, g, rs] of rows) {
    if (!CORE.includes(sn)) continue;
    const id = sn.split(/[ ,]/)[0].toUpperCase() + '-' + g, b = BATCH.batches[id] || {};
    const c = k => rs.filter(r => r.left === k).length, open = rs.filter(r => r.left !== 'VERIFIED');
    o.push('| ' + [id, rs.length, ...LEFTS.map(c), open.length ? (b.owner || '**NO OWNER**') : 'done (robot)', open.length ? (b.reviewer || '**NO REVIEWER**') : (b.reviewer || ''), open.length ? (b.due || BATCH.due || '') : ''].join(' | ') + ' |');
    if (open.length) rest.push('- **' + id + '** (' + open.length + '): ' + LEFTS.slice(0, 4).map(k => { const l = open.filter(r => r.left === k).map(r => r.lesson ? r.lesson.replace(/^\//, '').replace(/\.html$/, '') : (r.code || r.skill)); return l.length ? k + ' ' + l.join(', ') : ''; }).filter(Boolean).join(' · '));
  }
  const all = rows.filter(x => CORE.includes(x[0])).flatMap(x => x[2]);
  o.push('| **Core** | **' + all.length + '** | ' + LEFTS.map(k => '**' + all.filter(r => r.left === k).length + '**').join(' | ') + ' | | | |', '');
  o.push('### Remaining lesson IDs, by batch', '', ...rest, '');
  const other = rows.filter(x => !CORE.includes(x[0]));
  if (other.length) o.push('### Not in the Dec. 28 core (listed so nothing is dropped silently)', '', 'HOS QUESTION (open): the core is Math, Word Study and Spelling, Grammar and Reading comprehension (CLAUDE.md decision 4). These rungs are kept on the ladder and are not part of Monday unless Meir says so: ' + other.map(([sn, g, rs]) => sn + ' ' + g + ' (' + rs.length + ')').join(', ') + '.', '');
  return o;
}
const tot = i => sum.reduce((n, x) => n + x[i], 0);
const md = [];
md.push('# 2.0 coverage ledger', '',
  'Written by `node docs/v2-all/program/ledger.js` from the code itself (CONTINUE-PROMPT section 5). **Do not edit by hand:** fix the source and run it again. Work comes from its gaps.', '',
  'Where each column comes from: **Built** = the lesson page is in `v2/app` (or its Review Room file); **Rules** = LESSON-STAGE section 0 as counted by `program/audit.py` (— = never counted), and not excused in `program/mistakes-baseline.json` (an excused MISTAKES finding such as S1 is a fail); **Review** = a fresh review on record with no score below 3 (from the same count); **Game half** = a line in `v2/app/games/half.js` (\"named, not wired\" = the ladder names a game but the lesson does not open it); **Pictures** = a picture on every screen, all from the art library; **Played** = the robot play test (`v2/tests/g2-math-pv.js`) reached Done at 1366x768 (all right) and 390x844 (with misses). A robot play is **not** a person looking: every row still needs a person to look at both sizes, and no column here records that yet.', '',
  'Seats are from STATUS.md (sections F, H). Grammar, Writing, Science, History and Financial literacy have no seat yet: Grammar is next after Word Study (STATUS, top).', '',
  ...core28(), '## Totals', '', '| Subject | Grade | Rungs | Built | Rules met | Review ok | Game half | Pictures | Played both sizes | Seat |', '|---|---|---|---|---|---|---|---|---|---|');
for (const x of sum) md.push('| ' + x.join(' | ') + ' |');
md.push('| **All** | | **' + tot(2) + '** | **' + tot(3) + '** | **' + tot(4) + '** | **' + tot(5) + '** | **' + tot(6) + '** | **' + tot(7) + '** | **' + tot(8) + '** | |', '');
const gaps = {}; for (const [, , rs] of rows) for (const r of rs) gaps[r.next] = (gaps[r.next] || 0) + 1;
md.push('## The gaps, by next step', '', '| Next step | Rungs |', '|---|---|');
for (const [k, v] of Object.entries(gaps).sort((a, b) => b[1] - a[1])) md.push('| ' + k + ' | ' + v + ' |');
md.push('');
for (const [sn, g, rs] of rows) {
  md.push('## ' + sn + ', ' + (g === 'K' ? 'Kindergarten' : /^\d$/.test(g) ? 'Grade ' + g : 'Grades ' + g), '',
    '| Left | Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |', '|---|---|---|---|---|---|---|---|---|---|---|---|');
  for (const r of rs) md.push('| ' + [r.left === 'VERIFIED' ? r.left : '**' + r.left + '**', r.code, r.skill, r.lesson ? '`' + r.lesson + '`' : '', r.built, r.rules, r.review, r.game, r.pics, r.played, r.next, r.seat].join(' | ') + ' |');
  md.push('');
}
fs.writeFileSync(OUT, md.join('\n'));
console.log('LEDGER.md: ' + tot(2) + ' rungs, ' + tot(3) + ' built, ' + tot(4) + ' meet the rules, ' + tot(6) + ' with a game half, ' + tot(8) + ' played at both sizes');
