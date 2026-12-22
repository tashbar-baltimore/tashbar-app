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
/* VERSION STAMPS (Monday plan 2026-12-22: "keep valid passes on unchanged builds"): a pass counts only for the build it was made on.
   One git log gives the newest commit time of every file; a lesson's own build = its page and its same-name script (+ Review Room file).
   A robot play, a fresh review or a person's pass made BEFORE the lesson's own files last changed is void ("verify again"). */
const cp = require('child_process');
const git = a => { try { return cp.execFileSync('git', ['-C', R].concat(a), { encoding: 'utf8', maxBuffer: 1 << 28 }); } catch (e) { return ''; } };
const FT = {}; { let t = 0; for (const l of git(['log', '--since=2026-11-01', '--format=@%ct', '--name-only', '--', 'v2/app', 'review-room/lessons', 'docs/v2-gallery/reviews']).split('\n')) { if (l[0] === '@') t = +l.slice(1); else if (l && !(l in FT)) FT[l] = t; } }
const CT = {}; const ctime = c => c in CT ? CT[c] : (CT[c] = +(git(['show', '-s', '--format=%ct', c]).trim() || 0));
const HEAD = git(['rev-parse', '--short', 'HEAD']).trim();
function ownT(key, rr) { const f = ['v2/app/' + key + '.html', 'v2/app/' + key + '.js']; if (rr) f.push('review-room/lessons/' + rr + '.json'); return Math.max(0, ...f.map(x => FT[x] || 0)); }
/* the newest review file naming each lesson (the same names audit.py reads: "lessons" map, "id", "scores" map) */
const REVT = {}; { const dir = path.join(R, 'docs', 'v2-gallery', 'reviews');
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json'))) { let d; try { d = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch (e) { continue; }
    const t = FT['docs/v2-gallery/reviews/' + f] || 0, keys = [];
    if (d.lessons && typeof d.lessons === 'object' && !Array.isArray(d.lessons)) keys.push(...Object.keys(d.lessons)); else if (d.id) keys.push(d.id);
    if (d.scores && typeof d.scores === 'object') for (const k of Object.keys(d.scores)) keys.push(/^g\d-\d+$/.test(k) ? 'grammar/' + k : /^r\d-\d+$/.test(k) ? 'reading/' + k : k);
    for (const k of keys) if (!REVT[k] || REVT[k].t < t) REVT[k] = { t, file: f }; } }
const revOf = key => [key, key.replace('/', '-'), 'g2-' + key, key.split('/').pop()].map(k => REVT[k]).filter(Boolean).sort((a, b) => b.t - a.t)[0];
/* a person's pass (the last step): docs/v2-all/program/passes.json { "<page>": { commit, link, evidence, by, date } }, void if the page changed after its commit */
const PASSES = (function () { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'passes.json'), 'utf8')).pages || {}; } catch (e) { return {}; } })();
/* every unfinished rung belongs to one batch: one owner, one independent reviewer, one due date (docs/v2-all/program/batches.json) */
const BATCHES = JSON.parse(fs.readFileSync(path.join(__dirname, 'batches.json'), 'utf8'));
const batchOf = (sn, g, key, code) => BATCHES.batches.find(b => b.subject === sn && b.grades.includes(g) && (!b.match || new RegExp(b.match).test(key + ' ' + code)));
const CORE = BATCHES.core;   /* the Monday core: the subjects every rung of which must be finished */
const stamp = { kept: 0, voidPlay: 0, voidRev: 0 };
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
  const pl = play[key] || play[key.replace(/^g2-math\//, '')];   /* Level 2 math is played under its bare name (add1) */
  const own = ownT(key, rr && rr[1]);
  const stalePlay = pl && pl.both && pl.commit && ctime(pl.commit) < own;
  if (stalePlay) stamp.voidPlay++; else if (pl && pl.both) stamp.kept++;
  const played = !pl ? '—' : stalePlay ? 'VOID: changed after its play at ' + pl.commit : pl.both ? 'yes (robot at ' + pl.commit + ', ' + pl.date + ')' : 'FAILS: ' + (pl.fails[0] || 'did not reach Done at ' + (pl.sizes.length ? 'one size' : 'either size'));
  const rv = revOf(key), staleRev = review.startsWith('yes') && rv && rv.t < own;
  if (staleRev) stamp.voidRev++;
  const ps = PASSES[key], personOk = ps && ps.commit && ctime(ps.commit) >= own;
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
  /* WHAT IS LEFT, in the four Monday words (build, connect game, fix, verify); the first is the one to do now */
  const left = [];
  if (!built.startsWith('yes') || (!a && rr)) left.push('build');
  else {
    if ((a && (!a.ok && a.fails.some(f => !/independent review/.test(f)))) || mb.length || (pl && !pl.both)) left.push('fix');
    if (!h) left.push('connect game');
    const v = [];
    if (!a) v.push('rules check'); if (!review.startsWith('yes') || staleRev) v.push(staleRev ? 'fresh review (changed after ' + rv.file + ')' : 'fresh review');
    if (!pl || !pl.both || stalePlay) v.push('robot play'); if (!personOk) v.push('person pass at 1366 + phone');
    if (v.length) left.push('verify: ' + v.join(', '));
  }
  const b = CORE.includes(s.name) ? batchOf(s.name, g, key, r.code || '') : null;
  return { key: L === '/board/' && rr ? rr[1] : key || r.plan || r.code || '', left: left.length ? left.join(' + ') : 'done (person pass at ' + ps.commit + ')', batch: b ? b.id : CORE.includes(s.name) ? 'NO BATCH' : 'not in the Monday core', code: r.code || '', skill: (r.skill || '').replace(/\|/g, '/'), lesson: L === '/board/' && rr ? rr[1] : (L || r.plan || ''), built, rules, review, game, pics, played, next, seat };
}

const rows = [], sum = [];
for (const s of subjects) for (const g of Object.keys(s.grades).sort((a, b) => GORD(a) - GORD(b))) {
  const rs = s.grades[g].map(r => row(s, g, r)); rows.push([s.name, g, rs]);
  for (const r of rs) r.subject = s.name, r.grade = g;
  const c = f => rs.filter(f).length;
  sum.push([s.name, g, rs.length, c(r => r.built.startsWith('yes')), c(r => r.rules === 'meets'), c(r => r.review.startsWith('yes')), c(r => r.game.startsWith('yes')), c(r => r.pics === 'yes'), c(r => r.played.startsWith('yes')), rs[0] ? rs[0].seat : '']);
}
function board() {
  const all = rows.flatMap(x => x[2]), out = [], by = {};
  for (const r of all) if (r.batch !== 'not in the Monday core' && !r.left.startsWith('done')) (by[r.batch] = by[r.batch] || []).push(r);
  const first = r => r.left.split(' + ')[0].replace(/:.*/, '');
  out.push('## Monday board (finish the 2.0 core by 2026-12-28)', '',
    'Generated at `' + HEAD + '` on ' + new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC. **Left** is the first of: build, connect game, fix, verify. A pass counts only for the build it was made on: ' + stamp.kept + ' robot plays kept (lesson unchanged since), ' + stamp.voidPlay + ' voided by a later change to the lesson, ' + stamp.voidRev + ' fresh reviews older than the lesson\'s last change. "Done" needs a person pass in `program/passes.json` (exact commit, playable link, evidence) made on the current build; ' + Object.keys(PASSES).length + ' recorded so far.', '',
    'Dates (Meir 2026-12-22): every batch ready for final review by **2026-12-26**; 2026-12-27/28 fixes, replays and the end-to-end test with fictional accounts on the three Chromebooks. When a seat changes, the next builder resumes the batch row here and its handoff file, not the old chat.', '',
    '| Batch | Owner | Reviewer (independent) | Due | Build | Connect game | Fix | Verify | Lessons left |', '|---|---|---|---|---|---|---|---|---|');
  const bs = BATCHES.batches.concat([{ id: 'NO BATCH', owner: '**none: give it a batch**', reviewer: '', due: '' }]);
  for (const b of bs) { const rs = by[b.id]; if (!rs) continue; const n = k => rs.filter(r => first(r) === k).length;
    out.push('| ' + [b.id + (b.what ? ': ' + b.what : ''), b.owner, b.reviewer, b.due, n('build'), n('connect game'), n('fix'), n('verify'), rs.map(r => r.key).join(', ')].join(' | ') + ' |'); }
  const done = BATCHES.batches.filter(b => !by[b.id]).map(b => b.id);
  out.push('', 'Batches with nothing left: ' + (done.join(', ') || 'none') + '.', '');
  const off = all.filter(r => r.batch === 'not in the Monday core');
  out.push('**Not in the Monday core (' + off.length + ' rungs, listed, not dropped):** ' + [...new Set(off.map(r => r.subject + ' ' + r.grade))].join('; ') + '. ' + BATCHES.offCoreNote, '');
  return out;
}
const tot = i => sum.reduce((n, x) => n + x[i], 0);
const md = [];
md.push('# 2.0 coverage ledger', '',
  'Written by `node docs/v2-all/program/ledger.js` from the code itself (CONTINUE-PROMPT section 5). **Do not edit by hand:** fix the source and run it again. Work comes from its gaps.', '',
  'Where each column comes from: **Built** = the lesson page is in `v2/app` (or its Review Room file); **Rules** = LESSON-STAGE section 0 as counted by `program/audit.py` (— = never counted), and not excused in `program/mistakes-baseline.json` (an excused MISTAKES finding such as S1 is a fail); **Review** = a fresh review on record with no score below 3 (from the same count); **Game half** = a line in `v2/app/games/half.js` (\"named, not wired\" = the ladder names a game but the lesson does not open it); **Pictures** = a picture on every screen, all from the art library; **Played** = the robot play test (`v2/tests/g2-math-pv.js`) reached Done at 1366x768 (all right) and 390x844 (with misses). A robot play is **not** a person looking: every row still needs a person to look at both sizes, and no column here records that yet.', '',
  'Seats are from STATUS.md (sections F, H). Grammar, Writing, Science, History and Financial literacy have no seat yet: Grammar is next after Word Study (STATUS, top).', '',
  ...board(), '## Totals', '', '| Subject | Grade | Rungs | Built | Rules met | Review ok | Game half | Pictures | Played both sizes | Seat |', '|---|---|---|---|---|---|---|---|---|---|');
for (const x of sum) md.push('| ' + x.join(' | ') + ' |');
md.push('| **All** | | **' + tot(2) + '** | **' + tot(3) + '** | **' + tot(4) + '** | **' + tot(5) + '** | **' + tot(6) + '** | **' + tot(7) + '** | **' + tot(8) + '** | |', '');
const gaps = {}; for (const [, , rs] of rows) for (const r of rs) { const k = r.left.split(' + ')[0].replace(/:.*/, ''); gaps[k] = (gaps[k] || 0) + 1; }
md.push('## The gaps, by next step', '', '| Next step | Rungs |', '|---|---|');
for (const [k, v] of Object.entries(gaps).sort((a, b) => b[1] - a[1])) md.push('| ' + k + ' | ' + v + ' |');
md.push('');
for (const [sn, g, rs] of rows) {
  md.push('## ' + sn + ', ' + (g === 'K' ? 'Kindergarten' : /^\d$/.test(g) ? 'Grade ' + g : 'Grades ' + g), '',
    '| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Left | Batch |', '|---|---|---|---|---|---|---|---|---|---|---|');
  for (const r of rs) md.push('| ' + [r.code, r.skill, r.lesson ? '`' + r.lesson + '`' : '', r.built, r.rules, r.review, r.game, r.pics, r.played, r.left, r.batch].join(' | ') + ' |');
  md.push('');
}
fs.writeFileSync(OUT, md.join('\n'));
console.log('LEDGER.md: ' + tot(2) + ' rungs, ' + tot(3) + ' built, ' + tot(4) + ' meet the rules, ' + tot(6) + ' with a game half, ' + tot(8) + ' played at both sizes');
