#!/usr/bin/env node
/* THE CORE TRACKER (Meir 2026-12-22: "Finish the full Tashbar 2.0 core by Monday, Dec. 28 ... For every required unit mark what's left:
   build, connect the game, fix, or verify. Keep valid passes on unchanged builds. Give each unfinished batch one owner, one independent
   reviewer, and a due date. When a seat changes, the next builder resumes the board row, not the old chat.")
   Reads only what the project records, so it cannot drift from the build:
     - program/ledger.json   one row per rung (written by program/ledger.js from the ladder, half.js, audit.json, mistakes-baseline, play.json)
     - program/core-plan.json  which subjects and grades are required, seats (owner + session), reviewers, due dates
     - program/passes.json     every pass on record: { "<lesson key>": [ { kind, version, date, by, link, evidence } ] }
     - git                     each lesson's exact VERSION = the last commit that touched its own files (or its unit's shared maker),
                               and the stage version = the last commit in v2/app/stage
   A pass counts only while the lesson's version is the one it was given on ("Keep valid passes on unchanged builds"); a pass on an
   older version is listed as STALE and the lesson goes back to VERIFY. A robot play (play.json) counts only if neither the lesson nor
   the stage changed after the commit it was played on.
   Writes docs/v2-all/TRACKER.md.  Run: node docs/v2-all/program/ledger.js && node docs/v2-all/program/tracker.js
   Record a pass:  node docs/v2-all/program/tracker.js --pass <kind> <by> <link> <evidence> <key> [<key> ...]
     kind: verify (a person looked at 1366x768 and phone size on the link) | review (fresh independent review, file in evidence)
           | e2e (end-to-end on a Chromebook with a fictional account). The version is filled in from git, never typed. */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const P = __dirname, R = path.join(P, '..', '..', '..'), APP = path.join(R, 'v2', 'app');
const rows = JSON.parse(fs.readFileSync(path.join(P, 'ledger.json'), 'utf8'));
const plan = JSON.parse(fs.readFileSync(path.join(P, 'core-plan.json'), 'utf8'));
const PASSF = path.join(P, 'passes.json');
const passes = fs.existsSync(PASSF) ? JSON.parse(fs.readFileSync(PASSF, 'utf8')) : {};
const playAll = (function () { try { return JSON.parse(fs.readFileSync(path.join(P, 'play.json'), 'utf8')).pages; } catch (e) { return {}; } })();
const git = a => { try { return cp.execFileSync('git', a, { cwd: R, encoding: 'utf8', maxBuffer: 1 << 28 }).trim(); } catch (e) { return ''; } };

/* ---- versions: one git log over v2/app, newest first; file -> first (newest) commit that touched it ---- */
const HEAD = git(['rev-parse', '--short=9', 'HEAD']);
const fileVer = {}, order = {}; let n = 0;
for (const blk of git(['log', '--format=@%h', '--name-only', '--', 'v2/app']).split('\n@')) {
  const lines = blk.replace(/^@/, '').split('\n').filter(Boolean); const c = lines.shift(); if (!c) continue; order[c] = n++;
  for (const f of lines) if (!(f in fileVer)) fileVer[f] = c;
}
const shallow = fs.existsSync(path.join(R, '.git', 'shallow')) || /true/.test(git(['rev-parse', '--is-shallow-repository']));
const newest = cs => cs.filter(Boolean).sort((a, b) => order[a] - order[b])[0] || '';
const isNewer = (a, b) => a && b && order[a] != null && order[b] != null ? order[a] < order[b] : a !== b;   /* a newer than b */
const stageVer = newest(Object.entries(fileVer).filter(([f]) => f.startsWith('v2/app/stage/')).map(([, c]) => c));
const stems = new Set(rows.map(r => (r.lesson || '').replace(/^\//, '').replace(/\.html$/, '')).filter(Boolean));
function versionOf(r) {
  const stem = (r.lesson || '').replace(/^\//, '').replace(/\.html$/, ''); if (!stem || !/\.html$/.test(r.lesson || '')) return '';
  const dir = path.dirname(stem), base = path.basename(stem), own = [], shared = [];
  for (const f of Object.keys(fileVer)) {
    if (!f.startsWith('v2/app/' + (dir === '.' ? '' : dir + '/'))) continue;
    const rel = f.slice(7), b = path.basename(rel).replace(/\.[^.]+$/, '');
    if (path.dirname(rel) !== dir) { if (rel.startsWith(stem + '/')) own.push(fileVer[f]); continue; }
    if (b === base) own.push(fileVer[f]);
    else if (/\.js$/.test(rel) && !stems.has(path.join(dir, b))) shared.push(fileVer[f]);   /* the unit's maker (gr-unit.js, ws-unit.js, g1m.js ...) */
  }
  return newest(own.concat(shared));
}

/* ---- --pass: record a pass on the current version ---- */
const argv = process.argv.slice(2);
if (argv[0] === '--pass') {
  const [, kind, by, link, evidence, ...keys] = argv;
  if (!/^(verify|review|e2e)$/.test(kind || '') || !by || !link || !evidence || !keys.length) { console.error('usage: --pass verify|review|e2e <by> <link> <evidence> <key> ...'); process.exit(1); }
  for (const k of keys) { const r = rows.find(x => x.key === k); if (!r) { console.error('no rung with key ' + k); process.exit(1); }
    const v = versionOf(r); if (!v) { console.error(k + ': no version (lesson not built)'); process.exit(1); }
    (passes[k] = passes[k] || []).push({ kind, version: v, stage: stageVer, date: new Date().toISOString().slice(0, 16) + 'Z', by, link, evidence }); }
  fs.writeFileSync(PASSF, JSON.stringify(passes, null, 1) + '\n'); console.log('recorded ' + kind + ' for ' + keys.length + ' lesson(s)');
}

/* ---- each required rung: what is left ---- */
const req = plan.required, isReq = r => (req[r.subject] || []).includes(r.grade);
function ownerOf(r) {
  for (const o of plan.owners) if (o.subject === r.subject && o.grades.includes(r.grade)) {
    for (const [seat, ls] of Object.entries(o.lessons || {})) if (ls.includes(r.key)) return { seat, reviewer: o.reviewer };
    return { seat: o.seat, reviewer: o.reviewer };
  }
  return { seat: 'NO OWNER', reviewer: 'NO REVIEWER' };
}
const out = [];
for (const r of rows.filter(isReq)) {
  const v = versionOf(r), left = [], why = [];
  const built = /^yes/.test(r.built) && !/Review Room/.test(r.built);
  if (!/^yes/.test(r.built)) { left.push('BUILD'); why.push(r.built === 'planned' ? 'planned, not built' : 'not built'); }
  else if (!built) { left.push('BUILD'); why.push('Review Room only: not on the shared stage yet'); }
  if (built && !/^yes/.test(r.game)) { left.push('CONNECT GAME'); why.push(r.game === 'none' ? 'no game half in half.js' : r.game); }
  if (built && /^FAILS/.test(r.rules)) { left.push('FIX'); why.push('rules: ' + r.rules.replace(/\s*\(mistakes-baseline\.json\)/, '')); }
  const pl = playAll[r.key];
  let robot = 'none';
  if (pl) { const stale = isNewer(v, pl.commit) || isNewer(stageVer, pl.commit); robot = stale ? 'STALE (played at ' + pl.commit + ')' : pl.both ? 'pass at ' + pl.commit : 'FAILS at ' + pl.commit; }
  if (built && /^FAILS/.test(robot)) { if (!left.includes('FIX')) left.push('FIX'); why.push('robot play: ' + ((pl.fails || [])[0] || 'did not reach Done').slice(0, 90)); }
  const ps = (passes[r.key] || []), valid = ps.filter(p => p.version === v), stale = ps.filter(p => p.version !== v);
  const has = k => valid.some(p => p.kind === k);
  if (built && !left.includes('FIX')) {
    const need = [];
    if (r.rules === '—') need.push('rules check never run');
    if (!/^pass/.test(robot)) need.push('robot play at both sizes on this version');
    if (!/^yes/.test(r.review) && !has('review')) need.push('fresh review');
    if (!has('verify')) need.push('a person looks at 1366 and phone size on the look link');
    if (need.length) { left.push('VERIFY'); why.push(need.join('; ')); }
  }
  const o = ownerOf(r);
  out.push(Object.assign({}, r, { version: v, robot, left, why: why.join(' | '), valid, stale, seat: o.seat, reviewer: o.reviewer, done: !left.length }));
}

/* ---- batches: subject, grade, first thing left; one owner, one reviewer, one due date ---- */
const STEP = ['BUILD', 'CONNECT GAME', 'FIX', 'VERIFY'];
const batches = {};
for (const x of out.filter(x => !x.done)) {
  const step = STEP.find(s => x.left.includes(s)), id = [x.subject, x.grade, step, x.seat].join(' · ');
  (batches[id] = batches[id] || { subject: x.subject, grade: x.grade, step, seat: x.seat, reviewer: x.reviewer, due: plan.dates[step], rows: [] }).rows.push(x);
}
const sess = s => plan.seats[s] ? s + ' (' + plan.seats[s] + ')' : s;
const GO = g => g === 'K' ? 0 : +g;
const blist = Object.values(batches).sort((a, b) => a.subject.localeCompare(b.subject) || GO(a.grade) - GO(b.grade) || STEP.indexOf(a.step) - STEP.indexOf(b.step));
const doneN = out.filter(x => x.done).length;
const count = s => out.filter(x => x.left[0] === s).length;
const md = [];
const now = new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
md.push('# 2.0 CORE TRACKER: everything left before Monday ' + plan.deadline, '',
  'Written by `node docs/v2-all/program/tracker.js` at ' + now + ' from build **' + HEAD + '** of `claude/v2-all` (stage version ' + stageVer + ')' + (shallow ? '; git history is shallow, so a version older than the history shows as the oldest commit fetched' : '') + '. **Do not edit by hand:** owners, reviewers and dates live in `program/core-plan.json`; passes in `program/passes.json` (recorded with `--pass`, which stamps the version from git).', '',
  '**What counts as done:** built on the shared stage, its game half wired, every rule met (LESSON-STAGE section 0 and MISTAKES), a robot play at both sizes on this version, a fresh independent review on record, and a person who looked at 1366x768 and phone size on the look link, recorded as a `verify` pass with the exact version, the link and the evidence. A pass on an older version is kept on the record but marked STALE and does not count. **Nothing here is published:** going live needs Meir\'s approval.', '',
  '**Dates:** ' + Object.entries(plan.dates).map(([k, v]) => k + ' ' + v).join(' · '), '',
  '**Seat changes:** change the seat\'s session in `core-plan.json`; the next builder starts at the batch row below (its lesson IDs and what is left), not from the old chat.', '',
  '## Summary', '',
  '| Required rungs | Done (verified on this version) | BUILD | CONNECT GAME | FIX | VERIFY |', '|---|---|---|---|---|---|',
  '| ' + out.length + ' | ' + doneN + ' | ' + count('BUILD') + ' | ' + count('CONNECT GAME') + ' | ' + count('FIX') + ' | ' + count('VERIFY') + ' |', '');
md.push('| Subject | Grade | Rungs | Done | BUILD | CONNECT GAME | FIX | VERIFY |', '|---|---|---|---|---|---|---|---|');
const sg = {};
for (const x of out) { const k = x.subject + '|' + x.grade; const s = sg[k] = sg[k] || { n: 0, done: 0, BUILD: 0, 'CONNECT GAME': 0, FIX: 0, VERIFY: 0 }; s.n++; if (x.done) s.done++; else s[x.left[0]]++; }
for (const [k, s] of Object.entries(sg)) { const [sub, g] = k.split('|'); md.push('| ' + [sub, g, s.n, s.done, s.BUILD, s['CONNECT GAME'], s.FIX, s.VERIFY].join(' | ') + ' |'); }
md.push('', '## Batches: one owner, one independent reviewer, one due date', '',
  '| Batch | Owner (seat, session) | Reviewer (did not build it) | Due | Lessons | What is left |', '|---|---|---|---|---|---|');
for (const b of blist) {
  const ids = b.rows.map(x => x.key || x.code).join(', ');
  const whyc = {}; b.rows.forEach(x => x.why.split(' | ').forEach(w => { const k = w.replace(/\d+/g, '#').slice(0, 80); whyc[k] = (whyc[k] || 0) + 1; }));
  md.push('| ' + [b.subject + ' ' + b.grade + ': **' + b.step + '** (' + b.rows.length + ')', sess(b.seat), sess(b.reviewer), b.due, ids, Object.entries(whyc).sort((a, c) => c[1] - a[1]).slice(0, 3).map(([k, v]) => v + '× ' + k).join('; ')].join(' | ') + ' |');
}
const vp = out.flatMap(x => x.valid.map(p => [x.key, p]));
md.push('', '## Verified passes on the current version', '', vp.length ? '| Lesson | Kind | Version | By | Link | Evidence | When |\n|---|---|---|---|---|---|---|\n' + vp.map(([k, p]) => '| ' + [k, p.kind, p.version, p.by, p.link, p.evidence, p.date].join(' | ') + ' |').join('\n') : 'None recorded yet on this version.', '');
const sp = out.filter(x => x.stale.length);
if (sp.length) md.push('## Stale passes (the lesson changed after the pass; it must be verified again)', '', sp.map(x => '- ' + x.key + ': ' + x.stale.map(p => p.kind + ' at ' + p.version + ' (now ' + x.version + ')').join(', ')).join('\n'), '');
md.push('## Not in the Monday core (listed, never dropped)', '');
for (const [k, v] of Object.entries(plan.notRequired)) md.push('- **' + k + '**: ' + v + (rows.some(r => r.subject === k) ? ' (' + rows.filter(r => r.subject === k).length + ' rung(s) on the ladder)' : ''));
md.push('', '## Every required lesson', '', '| Lesson | Code | Version | Left | Why | Robot | Owner |', '|---|---|---|---|---|---|---|');
for (const x of out) md.push('| ' + [x.key || '(' + x.skill.slice(0, 40) + ')', x.code, x.version || '—', x.done ? 'DONE' : x.left.join(', '), x.why.replace(/\|/g, '/').slice(0, 200), x.robot, x.seat].join(' | ') + ' |');
fs.writeFileSync(path.join(R, 'docs', 'v2-all', 'TRACKER.md'), md.join('\n') + '\n');
fs.writeFileSync(path.join(P, 'tracker.json'), JSON.stringify({ build: HEAD, stage: stageVer, at: now, rows: out.map(x => ({ key: x.key, code: x.code, subject: x.subject, grade: x.grade, version: x.version, left: x.left, why: x.why, robot: x.robot, seat: x.seat, reviewer: x.reviewer })) }) + '\n');
console.log('TRACKER.md: ' + out.length + ' required rungs at ' + HEAD + ': done ' + doneN + ', BUILD ' + count('BUILD') + ', CONNECT GAME ' + count('CONNECT GAME') + ', FIX ' + count('FIX') + ', VERIFY ' + count('VERIFY') + '; ' + blist.length + ' batches');
