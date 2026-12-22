#!/usr/bin/env node
/* THE DEC 28 TRACKER (core of 2.0 by Monday 2026-12-28): one row per required rung of the 2.0 ladder, what is LEFT on it, and who owns it.
   Built from the shared build (claude/v2-all) only, like ledger.js, so it never drifts from the code:
     ladder: v2/app/program/data.js (mk.py) · game half: v2/app/games/half.js · rules: program/audit.json + mistakes-baseline.json
     robot play: program/play.json · version-tied passes: program/verified.json · batches, owners, reviewers, due dates: program/batches.json
   WHAT IS LEFT, one word per rung, in this order (the first that applies):
     build            the lesson page is not in v2/app (or a Review Room lesson not yet on the shared stage)
     connect the game the lesson does not open its game half (half.js)
     fix              fails a rule (audit.py, MISTAKES baseline), has no fresh review with every score 3+, or its robot play fails
     verify           nothing known wrong, but the rules count or the robot play at 1366x768 + 390x844 was not run on THIS build
     final review     everything above passed on this build: ready for the final review (person look, fictional accounts, Chromebooks)
     PASSED           a final pass is on record for THIS build (verified.json "final": version, playable link, evidence, who)
   A PASS COUNTS ONLY FOR THE BUILD IT WAS MADE ON. Each lesson's build fingerprint = its page, every script and style the page loads,
   the shared engine (v2/app/stage/), and its own half.js line. A pass whose fingerprint still matches is kept; a changed build
   (its own files, or a shared fix) needs the check again. Nothing here is marked done without a run on record.
   Run:   node docs/v2-all/program/tracker.js                      (writes docs/v2-all/TRACKER.md)
   Record a robot replay + rules count (all lessons or G2ONLY ones), then the tracker:
          node docs/v2-all/program/tracker.js --record <commit> <play-out.json ...>
          (play-out = the JSON {fails, oks} of v2/tests/g2-math-pv.js run at <commit>; the build at <commit> is fingerprinted)
   Record a final pass:  node docs/v2-all/program/tracker.js --final <lesson key> <commit> <playable link> <evidence> <who> */
const fs = require('fs'), path = require('path'), cp = require('child_process'), crypto = require('crypto');
const R = path.join(__dirname, '..', '..', '..'), P = __dirname;
const VER = path.join(P, 'verified.json'), BAT = path.join(P, 'batches.json'), OUT = path.join(R, 'docs', 'v2-all', 'TRACKER.md');
const git = (...a) => cp.execFileSync('git', ['-C', R, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });
const readJ = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return d; } };
function load(file, name) { const w = {}; new Function('window', 'location', 'document', fs.readFileSync(path.join(R, file), 'utf8'))(w, {}, {}); return w[name]; }

/* ---------- build fingerprints ---------- */
const trees = {};   // commit -> { path: blob }
function tree(commit) {
  if (!trees[commit]) { const t = {}; for (const l of git('ls-tree', '-r', commit, '--', 'v2/app', 'review-room/lessons').split('\n')) { const m = /^\d+ blob (\w+)\t(.+)$/.exec(l); if (m) t[m[2]] = m[1]; } trees[commit] = t; }
  return trees[commit];
}
function halfAt(commit) {   // the HALF map as it was at <commit>
  const k = 'half@' + commit; if (trees[k]) return trees[k];
  const w = {}; try { new Function('window', 'location', 'document', git('show', commit + ':v2/app/games/half.js'))(w, {}, {}); } catch (e) { }
  return (trees[k] = (w.HALF && w.HALF.map) || {});
}
const depsCache = {};
function deps(key) {   // files the lesson page loads, as repo paths (read from today's page)
  if (depsCache[key]) return depsCache[key];
  const rr = /^T-\d+$/.test(key), out = [];
  if (rr) out.push('review-room/lessons/' + key + '.json');
  else {
    const html = path.join(R, 'v2', 'app', key + '.html'); out.push('v2/app/' + key + '.html');
    if (fs.existsSync(html)) for (const m of fs.readFileSync(html, 'utf8').matchAll(/(?:src|href)="([^"#?]+\.(?:js|css))"/g)) {
      const p = m[1].startsWith('/') ? path.join('v2/app', m[1]) : path.join('v2/app', path.dirname(key), m[1]);
      if (!/games\/half\.js$/.test(p)) out.push(path.normalize(p));
    }
  }
  return (depsCache[key] = out);
}
function fingerprint(key, commit) {
  const t = tree(commit), h = crypto.createHash('sha1');
  for (const f of deps(key)) h.update(f + '=' + (t[f] || 'missing') + '\n');
  if (!/^T-\d+$/.test(key)) { for (const f of Object.keys(t).filter(f => f.startsWith('v2/app/stage/')).sort()) h.update(f + '=' + t[f] + '\n');
    h.update('half=' + JSON.stringify(halfAt(commit)[key] || null)); }
  return h.digest('hex').slice(0, 12);
}

/* ---------- recording ---------- */
const argv = process.argv.slice(2), ver = readJ(VER, { note: 'Passes per lesson, each tied to the build it was made on (tracker.js). Do not edit by hand.', pages: {} });
const HEAD = git('rev-parse', '--short=9', 'HEAD').trim();
if (argv[0] === '--record') {
  const commit = git('rev-parse', '--short=9', argv[1]).trim(), seen = {}, date = new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
  for (const f of argv.slice(2)) {
    const line = fs.readFileSync(f, 'utf8').split('\n').filter(l => l.startsWith('{')).pop();
    if (!line) { console.error('tracker: no JSON result in ' + f + ' (the run did not finish); its lessons keep their old record'); continue; }
    const r = JSON.parse(line);
    for (const o of r.oks) { const m = /^G2 (\S+) reaches Done \((\d+)px/.exec(o); if (m) (seen[m[1]] = seen[m[1]] || { ok: [], fails: [] }).ok.push(m[2]); }
    for (const x of r.fails) { const m = /^2\.0 G2 Math (\S+): (.*)$/.exec(x); if (m) (seen[m[1]] = seen[m[1]] || { ok: [], fails: [] }).fails.push(m[2].slice(0, 200)); }
  }
  for (const [k, s] of Object.entries(seen)) {
    const key = k.includes('/') ? k : 'g2-math/' + k, v = ver.pages[key] = ver.pages[key] || {};
    v.play = { version: commit, fp: fingerprint(key, commit), pass: s.ok.includes('1366') && s.ok.some(w => w !== '1366') && !s.fails.length, sizes: [...new Set(s.ok)], fails: s.fails.slice(0, 3), date,
      evidence: 'v2/tests/g2-math-pv.js robot play: 1366x768 all right, 390x844 with misses (a robot play, not a person looking)' };
  }
  fs.writeFileSync(VER, JSON.stringify(ver, null, 1) + '\n'); console.log('verified.json: ' + Object.keys(seen).length + ' lessons recorded at ' + commit);
} else if (argv[0] === '--final') {
  const [key, c, link, evidence, who] = argv.slice(1); if (!who) { console.error('usage: --final <key> <commit> <playable link> <evidence> <who>'); process.exit(1); }
  const commit = git('rev-parse', '--short=9', c).trim(), v = ver.pages[key] = ver.pages[key] || {};
  v.final = { version: commit, fp: fingerprint(key, commit), link, evidence, who, date: new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC' };
  fs.writeFileSync(VER, JSON.stringify(ver, null, 1) + '\n'); console.log('final pass recorded for ' + key + ' at ' + commit);
}

/* ---------- the rows ---------- */
const PROG = load('v2/app/program/data.js', 'PROGRAM'), HALF = load('v2/app/games/half.js', 'HALF').map;
const AUD = readJ(path.join(P, 'audit.json'), {}), MBASE = readJ(path.join(P, 'mistakes-baseline.json'), {}), BATCHES = readJ(BAT, { required: [], batches: [] });
const REQ = new Set(BATCHES.required);
const GORD = g => g === 'K' ? 0 : (parseInt(g, 10) || 99);
const rows = [];
for (const s of PROG.subjects) for (const g of Object.keys(s.grades).sort((a, b) => GORD(a) - GORD(b))) for (const r of s.grades[g]) {
  const L = (r.lesson || '').split(/[?#]/)[0], rr = /Review Room (T-\d+)/.exec(r.source || '');
  const page = L && L !== '/board/' ? L.replace(/^\//, '').replace(/\.html$/, '') : '';
  const built = page && fs.existsSync(path.join(R, 'v2', 'app', page + '.html'));
  const key = built ? page : rr ? rr[1] : (page || r.code || r.skill);
  const akey = key.startsWith('g2-math/') ? key.slice(8) : key, a = AUD[akey] || AUD[key];
  const mb = MBASE[key] ? Object.keys(MBASE[key]) : [];
  const v = ver.pages[key] || {}, fpNow = built || rr ? fingerprint(key, 'HEAD') : '';
  const playOk = v.play && v.play.fp === fpNow, finalOk = v.final && v.final.fp === fpNow;
  const reviewOk = a && (a.meets || []).some(x => /independent review/.test(x));
  const ruleFails = a ? (a.fails || []).filter(x => !/independent review/.test(x)) : [];
  const h = HALF[key];
  let left, why = '';
  if (!built && !rr) { left = 'build'; why = r.plan || r.status || 'not written'; }
  else if (!built && rr) { left = 'build'; why = 'Review Room ' + rr[1] + ' is ' + (r.status || 'a review page') + '; move it onto the shared stage (a reading/ page)'; }
  else if (!h) { left = 'connect the game'; why = r.game ? 'the ladder names ' + r.game + ', the lesson does not open it' : 'no game half named'; }
  else if (ruleFails.length || mb.length) { left = 'fix'; why = [...ruleFails.slice(0, 2), ...(mb.length ? ['MISTAKES ' + mb.join(', ')] : [])].join('; '); }
  else if (!a) { left = 'verify'; why = 'rules never counted (audit.py)'; }
  else if (!reviewOk) { left = 'fix'; why = 'no fresh review with every score 3+'; }
  else if (playOk && !v.play.pass) { left = 'fix'; why = 'robot play fails on this build: ' + (v.play.fails[0] || 'did not reach Done at both sizes'); }
  else if (!playOk) { left = 'verify'; why = v.play ? 'build changed since its play pass on ' + v.play.version + ': replay at both sizes' : 'never replayed at both sizes with a version on record'; }
  else if (finalOk) { left = 'PASSED'; why = v.final.who + ', ' + v.final.date; }
  else { left = 'final review'; why = v.final ? 'final pass was on ' + v.final.version + '; the build changed since' : 'robot play passed on ' + v.play.version; }
  rows.push({ subject: s.name, grade: g, code: r.code || '', skill: (r.skill || '').replace(/\|/g, '/'), key, left, why: String(why).replace(/\|/g, '/').slice(0, 220),
    version: playOk ? v.play.version : '', link: built ? 'https://tashbar-learning-v2--board-att1d7su.web.app/' + key + '.html' : '', required: REQ.has(s.name), game: h ? h.name + (h.lv ? ' ' + h.lv : '') : '' });
}
/* each row to its batch: the first batch whose subject matches and whose grades (or keys) include it */
for (const x of rows) x.batch = BATCHES.batches.find(b => b.subject === x.subject && (!b.grades || b.grades.includes(x.grade)) && (!b.keys || new RegExp(b.keys).test(x.key))) || null;

/* ---------- write ---------- */
const ORDER = ['build', 'connect the game', 'fix', 'verify', 'final review', 'PASSED'];
const cnt = (rs, w) => rs.filter(r => r.left === w).length;
const req = rows.filter(r => r.required), md = [];
const now = new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
md.push('# 2.0 core by Monday 2026-12-28: the tracker', '',
  `Written by \`node docs/v2-all/program/tracker.js\` from the shared build \`claude/v2-all\` at **${HEAD}**, ${now}. **Do not edit by hand:** fix the source, record the run, run it again. Batches, owners, reviewers and due dates: \`program/batches.json\` (the board rows in STATUS.md say the same). A seat that changes hands resumes the batch row and its HANDOFF, never an old chat.`, '',
  '**What is left, per rung** (the first that applies): **build** (no lesson page yet) → **connect the game** (the lesson does not open its game half) → **fix** (fails a rule, a MISTAKES finding, no fresh review with every score 3+, or its robot play fails) → **verify** (nothing known wrong, but not replayed on this build) → **final review** (passed every check on this build; waits for the person look and the Chromebook run) → **PASSED** (a final pass on record for this exact build: version, playable link, evidence, who). **A pass counts only for the build it was made on:** the page, every file it loads, the shared engine and its half.js line. A shared fix sends every lesson it touches back to verify.', '',
  '**Dates:** builds by Dec 24 · every required batch at **final review by Dec 26** · Dec 27-28: fixes, replays, the end-to-end run with fictional accounts on the three Chromebooks · nothing is published without Meir\'s approval.', '',
  '## Required core: totals', '', '| Subject | Rungs | build | connect the game | fix | verify | final review | PASSED |', '|---|---|---|---|---|---|---|---|');
for (const sn of [...new Set(req.map(r => r.subject))]) { const rs = req.filter(r => r.subject === sn); md.push('| ' + sn + ' | ' + rs.length + ' | ' + ORDER.map(w => cnt(rs, w)).join(' | ') + ' |'); }
md.push('| **All required** | **' + req.length + '** | ' + ORDER.map(w => '**' + cnt(req, w) + '**').join(' | ') + ' |', '');
const out = rows.filter(r => !r.required);
md.push(`Not in the Dec 28 core (listed, never dropped; the HoS order puts them after math, word study and spelling, grammar and reading): ${[...new Set(out.map(r => r.subject))].map(sn => sn + ' (' + out.filter(r => r.subject === sn).length + ')').join(', ')}.`, '');
md.push('## Batches: owner, independent reviewer, due', '', '| Batch | Rungs | Left (build / game / fix / verify / final / PASSED) | Owner | Reviewer | Due | Board row | Next |', '|---|---|---|---|---|---|---|---|');
for (const b of BATCHES.batches) { const rs = rows.filter(r => r.batch === b); if (!rs.length && !b.nonLesson) continue;
  md.push('| ' + [b.id + ': ' + b.title, b.nonLesson ? '—' : rs.length, b.nonLesson ? b.state || '' : ORDER.map(w => cnt(rs, w)).join(' / '), b.owner, b.reviewer, b.due, b.row || '', (b.next || '').replace(/\|/g, '/')].join(' | ') + ' |'); }
const nob = req.filter(r => !r.batch); if (nob.length) md.push('', `**${nob.length} required rungs have no batch** (fix batches.json): ` + nob.slice(0, 20).map(r => r.key).join(', '));
md.push('');
md.push('## Remaining lesson IDs by batch (everything not PASSED)', '');
for (const b of BATCHES.batches.filter(b => !b.nonLesson)) { const rs = rows.filter(r => r.batch === b && r.left !== 'PASSED'); if (!rs.length) continue;
  md.push('- **' + b.id + '** ' + ORDER.filter(w => w !== 'PASSED').map(w => { const k = rs.filter(r => r.left === w).map(r => r.key.replace(/^(grammar|reading)\//, '')); return k.length ? w + ' (' + k.length + '): ' + k.join(' ') : ''; }).filter(Boolean).join(' · ')); }
md.push('');
for (const sn of [...new Set(rows.map(r => r.subject))]) {
  md.push('## ' + sn, '', '| Grade | Code | Lesson | Left | Why / evidence | Version passed | Game half | Batch |', '|---|---|---|---|---|---|---|---|');
  for (const r of rows.filter(r => r.subject === sn)) md.push('| ' + [r.grade, r.code, r.link ? `[${r.key}](${r.link})` : '`' + r.key + '`', r.left, r.why, r.version, r.game, r.batch ? r.batch.id : ''].join(' | ') + ' |');
  md.push('');
}
fs.writeFileSync(OUT, md.join('\n'));
const summary = ORDER.map(w => w + ' ' + cnt(req, w)).join(', ');
console.log(`TRACKER.md at ${HEAD}: ${req.length} required rungs: ${summary}`);
