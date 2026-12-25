#!/usr/bin/env node
/* THE MONDAY CORE TRACKER (finish 2026-12-28). Writes docs/v2-all/CORE.md from the shared build, never by hand.
   For every required rung (core subjects in core-batches.json) it says what is left, in this order:
     build         the lesson page is not built (or is still only a Review Room file: move it onto the shared stage)
     fix           built, but it fails a rule (audit.py, or still excused in mistakes-baseline.json) or the robot play
     connect game  built and meets the rules, but has no game half in v2/app/games/half.js
     verify        everything is there, but its pass is not on this build: never played, or its own files, its game
                   level or the shared engine changed since the play that passed (a pass counts only for the version it was run on)
     PASS (kept)   rules met, fresh review none below 3, game half, robot played at 1366 and 390 on a build whose files
                   are unchanged since: it waits only for the final look (Dec 27-28, three Chromebooks, fictional accounts)
   A pass is KEPT, not re-run, when nothing it depends on changed: the lesson's own .js/.html, its line in half.js, and the
   shared engine v2/app/stage/. Owners, reviewers and due dates come from core-batches.json (one line per subject and grade).
   Run: node docs/v2-all/program/core.js        (after ledger.js / a play run; it reads the same files) */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const R = path.join(__dirname, '..', '..', '..');
const read = f => fs.readFileSync(path.join(R, f), 'utf8');
const B = JSON.parse(read('docs/v2-all/program/core-batches.json'));
const MBASE = JSON.parse(read('docs/v2-all/program/mistakes-baseline.json'));
const PLAY = fs.existsSync(path.join(__dirname, 'play.json')) ? JSON.parse(read('docs/v2-all/program/play.json')).pages : {};
function load(src, name) { const w = {}; new Function('window', 'location', 'document', src)(w, { pathname: '/' }, {}); return w[name]; }
const P = load(read('v2/app/program/data.js'), 'PROGRAM');
const HALF = load(read('v2/app/games/half.js'), 'HALF').map;
const git = a => { try { return cp.execFileSync('git', a, { cwd: R, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch (e) { return null; } };
const HEAD = git(['rev-parse', '--short=9', 'HEAD']);
const oldHalf = {}, engineSame = {}, ownSame = {};
function halfAt(c) { if (!(c in oldHalf)) { const s = git(['show', c + ':v2/app/games/half.js']); try { oldHalf[c] = s ? load(s, 'HALF').map : null; } catch (e) { oldHalf[c] = null; } } return oldHalf[c]; }
function unchanged(c, files) { return git(['diff', '--quiet', c, 'HEAD', '--'].concat(files)) !== null; }
/* a stage file no lesson loads (only a lab/ page or a game in games/ — the lesson play never loads those — or only another such file; or a .md note) cannot change a lesson: it does not stale passes.
   Other kinds of stage file (pictures, sounds) always count. LOOK-M3 seat 2026-12-23: a lab-only proof's two new stage files had staled all 772. */
const STAGE_USED = (() => { const all = (git(['ls-files', 'v2/app']) || '').split('\n').filter(f => /\.(html|js)$/.test(f));
  const txt = {}; all.forEach(f => { try { txt[f] = fs.readFileSync(path.join(R, f), 'utf8'); } catch (e) { txt[f] = ''; } });
  const stage = (git(['ls-files', 'v2/app/stage']) || '').split('\n').filter(f => f && !/\.md$/.test(f)), used = new Set(stage.filter(f => !/\.(html|js|css)$/.test(f)));
  const loaders = f => !/^v2\/app\/(lab|games)\//.test(f) && (!f.startsWith('v2/app/stage/') || used.has(f));
  let grew = true; while (grew) { grew = false; stage.forEach(s => { if (used.has(s)) return; const b = path.basename(s);
    if (all.some(f => f !== s && loaders(f) && txt[f].indexOf(b) >= 0)) { used.add(s); grew = true; } }); }
  return used; })();
function engine(c) { if (!(c in engineSame)) { const ch = (git(['diff', '--name-only', c, 'HEAD', '--', 'v2/app/stage']) || '').split('\n').filter(Boolean);
  engineSame[c] = !ch.some(f => STAGE_USED.has(f) || !fs.existsSync(path.join(R, f))); } return engineSame[c]; }

const GORD = g => g === 'K' ? 0 : (parseInt(g, 10) || 99);
const rows = [];
for (const s of P.subjects) for (const g of Object.keys(s.grades).sort((a, b) => GORD(a) - GORD(b))) {
  const core = B.core.includes(s.name);
  for (const r of s.grades[g]) {
    const L = (r.lesson || '').split(/[?#]/)[0], key = L.replace(/^\//, '').replace(/\.html$/, '');
    const rr = /Review Room (T-\d+)/.exec(r.source || '');
    const built = L && L !== '/board/' && fs.existsSync(path.join(R, 'v2', 'app', L.replace(/\/$/, '/index.html')));
    const a = r.audit, mb = MBASE[key] ? Object.keys(MBASE[key]) : [];
    const review = a && (a.meets || []).some(x => /independent review/.test(x));
    const h = HALF[key], pl = [PLAY[key], PLAY[key.replace(/^g2-math\//, '')]].filter(Boolean).sort((a, b) => String(b.date).localeCompare(String(a.date)) || (a.both === b.both ? 0 : a.both ? -1 : 1))[0];   /* the newer record when both names exist */   /* Grade 2 math plays are keyed without g2-math/ (mk.py) */
    const id = built ? key : rr ? rr[1] + ' (Review Room)' : (r.code || r.plan || r.skill);
    let left, why = '', version = '';
    if (!built) { left = 'build'; why = rr ? 'Review Room only: move it onto the shared stage (a reading/ page)' : r.plan ? 'planned: ' + r.plan : 'not written yet'; }
    else if (!a) { left = 'verify'; why = 'rules never counted (audit.py)'; }
    else if (!a.ok || mb.length) { left = 'fix'; why = !a.ok ? a.fails.slice(0, 2).join('; ').slice(0, 160) : 'MISTAKES ' + mb.join(', '); }
    else if (pl && !pl.both) { left = 'fix'; why = 'robot play: ' + (pl.fails[0] || 'did not reach Done at both sizes').slice(0, 140); }
    else if (!h) { left = 'connect game'; why = r.game ? 'named, not wired: ' + r.game : 'no game half'; }
    else if (!review) { left = 'verify'; why = 'no fresh review none below 3'; }
    else if (!pl) { left = 'verify'; why = 'never played by the robot at both sizes'; }
    else {
      const c = pl.commit, own = ['v2/app/' + key + '.js', 'v2/app/' + key + '.html'].filter(f => fs.existsSync(path.join(R, f)));
      const oh = halfAt(c), hs = !oh || JSON.stringify(oh[key]) === JSON.stringify(h);
      const os = unchanged(c, own), es = engine(c);
      if (os && hs && es) { left = 'PASS (kept)'; version = c; why = 'robot ' + pl.date + ' at ' + c + '; waits for the final look'; }
      else { left = 'verify'; version = c; why = 'passed at ' + c + ' but changed since: ' + [!os && 'its own files', !hs && 'its game level', !es && 'the shared engine'].filter(Boolean).join(', '); }
    }
    rows.push({ subj: s.name, grade: g, core, code: r.code || '', id, left, why, version, game: h ? h.name + (h.lv ? ' ' + h.lv : '') : '' });
  }
}

const ORDER = ['build', 'fix', 'connect game', 'verify', 'PASS (kept)'];
const core = rows.filter(r => r.core), md = [];
const n = (list, k) => list.filter(r => r.left === k).length;
md.push('# The Monday core: what is left (finish 2026-12-28)', '',
  'Written by `node docs/v2-all/program/core.js` from the shared build `claude/v2-all` at **' + HEAD + '** (' + new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC). **Do not edit by hand:** fix the lesson, run the checks, run it again. Owners and reviewers: `program/core-batches.json` (change a seat there; the next builder resumes the row, not the old chat).', '',
  '**What each word means.** build = not built yet · fix = fails a rule or the robot play · connect game = no game half · verify = its pass is not on this build (never played, or it, its game level or the shared engine changed since) · **PASS (kept)** = rules met, fresh review none below 3, game half, robot play at 1366 and 390 on a build unchanged since: waits only for the final look. A robot pass is evidence, not the final yes: nothing is called done before the end-to-end run on the three Chromebooks with fictional accounts, and nothing goes live without Meir\'s approval.', '',
  '**Dates.** Build, fix and connect game by ' + B.due.build + ' · every batch ready for final review by ' + B.due['final review'] + ' · Dec 27 fixes and replays · Dec 28 end to end on the three Chromebooks.', '',
  '## Totals (required subjects)', '', '| Subject | Grade | Rungs | build | fix | connect game | verify | PASS (kept) | Owner | Reviewer | Due |', '|---|---|---|---|---|---|---|---|---|---|---|');
const groups = [];
for (const r of core) { const k = r.subj + '|' + r.grade; let gr = groups.find(x => x.k === k); if (!gr) groups.push(gr = { k, subj: r.subj, grade: r.grade, rows: [] }); gr.rows.push(r); }
groups.sort((x, y) => B.core.indexOf(x.subj) - B.core.indexOf(y.subj) || GORD(x.grade) - GORD(y.grade));
for (const gr of groups) {
  const b = B.batches[gr.k] || { owner: 'NO OWNER', reviewer: 'NO REVIEWER' }, open = gr.rows.some(r => r.left !== 'PASS (kept)');
  const due = !open ? 'final look ' + B.due['end to end on the three Chromebooks'] : gr.rows.some(r => r.left !== 'verify' && r.left !== 'PASS (kept)') ? B.due.build + ' (review ' + B.due['final review'] + ')' : B.due.verify;
  md.push('| ' + [gr.subj, gr.grade, gr.rows.length].concat(ORDER.map(k => n(gr.rows, k) || '')).concat([b.owner, b.reviewer, due]).join(' | ') + ' |');
}
md.push('| **All** | | **' + core.length + '** | ' + ORDER.map(k => '**' + n(core, k) + '**').join(' | ') + ' | | | |', '');
md.push('## Not in the Monday core (listed, not dropped)', '', '| Subject | Rungs | Why |', '|---|---|---|');
for (const [s, why] of Object.entries(B.not_core)) md.push('| ' + s + ' | ' + rows.filter(r => r.subj === s).length + ' | ' + why + '. HOS QUESTION: confirm it is not needed for Monday. |');
md.push('');
for (const gr of groups) {
  const left = gr.rows.filter(r => r.left !== 'PASS (kept)'), kept = gr.rows.filter(r => r.left === 'PASS (kept)');
  md.push('## ' + gr.subj + ', ' + (gr.grade === 'K' ? 'Kindergarten' : 'Grade ' + gr.grade) + ' (' + left.length + ' left, ' + kept.length + ' passes kept)', '');
  if (left.length) { md.push('| Lesson | Code | Left | Why | Game half |', '|---|---|---|---|---|');
    for (const r of left.sort((a, b) => ORDER.indexOf(a.left) - ORDER.indexOf(b.left))) md.push('| `' + r.id + '` | ' + r.code + ' | **' + r.left + '** | ' + r.why.replace(/\|/g, '/') + ' | ' + r.game + ' |'); md.push(''); }
  if (kept.length) md.push('Passes kept (version): ' + kept.map(r => '`' + r.id + '` (' + r.version + ')').join(', '), '');
}
fs.writeFileSync(path.join(R, 'docs', 'v2-all', 'CORE.md'), md.join('\n'));
console.log('CORE.md at ' + HEAD + ': ' + core.length + ' required rungs; ' + ORDER.map(k => k + ' ' + n(core, k)).join(', '));
