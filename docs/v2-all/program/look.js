#!/usr/bin/env node
/* THE PERSON LOOK RECORD (MONDAY 2026-12-22, "Person looks → MON": 768 lessons in VERIFY (look) and no place to record a look, so none could reach DONE).
   One record per look in program/looks.json. A look counts only when it has all of:
     - the lesson key (as in audit.json), the commit it looked at (the lesson's own files must still match it: passes.py marks it stale if not),
     - the look link it played, both sizes (1366x768 and a phone size),
     - the reviewer's session, never the builder's,
     - scores 1-5 (no score below 3; 'feel' and 'words' at least 4, CLAUDE.md "Khan Academy level" and "plain words"),
     - the teaching gate: 'pass' (he is taught with a visible example, a guided try and a fresh proof of his own).
   Add a look:
     node docs/v2-all/program/look.js add --lesson g2-math/add1 --link https://... --sizes 1366x768,390x844 \
       --reviewer session_xxx --builder session_yyy --scores feel=4,words=4,teach=4,game=4 --teaching pass [--commit <sha>] [--note "..."]
   (--commit defaults to HEAD. Several lessons at once: --lesson a,b,c, one record each.)
   Check the file: node docs/v2-all/program/look.js check    Then: python3 docs/v2-all/program/passes.py && node docs/v2-all/program/ledger.js */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const F = path.join(__dirname, 'looks.json'), REPO = path.resolve(__dirname, '..', '..', '..');
const AUD = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'audit.json'), 'utf8')); } catch (e) { return {}; } })();
const NF = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'needs-fix.json'), 'utf8')); } catch (e) { return {}; } })();   // lessons an independent replay sent back (Dot 2026-12-23)
const load = () => { try { return JSON.parse(fs.readFileSync(F, 'utf8')); } catch (e) { return { note: '', looks: [] }; } };

/* why a record does not count (empty list: it counts, if its files are unchanged) */
function problems(x) {
  const p = [], sc = x.scores || {}, vals = Object.values(sc).map(Number);
  if (!x.lesson || !(x.lesson in AUD || x.lesson.replace(/^g2-math\//, '') in AUD)) p.push('lesson not in audit.json: ' + x.lesson);
  if (!/^[0-9a-f]{7,40}$/.test(x.commit || '')) p.push('no commit');
  if (!/^https?:\/\//.test(x.link || '')) p.push('no look link');
  const sz = x.sizes || [];
  if (!sz.some(s => /^1366x768$/.test(s)) || !sz.some(s => { const m = /^(\d+)x(\d+)$/.exec(s); return m && +m[1] <= 430; })) p.push('not both sizes (1366x768 and a phone size)');
  if (!/^session_\w+$/.test(x.reviewer || '')) p.push('no reviewer session');
  if (!x.builder) p.push('no builder named');
  else if (x.reviewer === x.builder) p.push('the reviewer is the builder');
  if (!vals.length || vals.some(v => !(v >= 1 && v <= 5))) p.push('no scores 1-5');
  else if (vals.some(v => v < 3)) p.push('a score below 3');
  if (vals.length && (!(+sc.feel >= 4) || !(+sc.words >= 4))) p.push('feel and words must be scored, at least 4');
  if (x.teaching !== 'pass') p.push('teaching gate not passed');
  const nf = (NF.lessons || {})[x.lesson]; if (nf && !(String(x.date || '') > nf.date)) p.push('NEEDS FIX: an independent replay found defects on ' + nf.date.slice(0, 10) + ' (needs-fix.json); a new look after the fix is needed');
  return p;
}

module.exports = { problems, load };
if (require.main !== module) return;
function arg(a, n) { const i = a.indexOf('--' + n); return i >= 0 ? a[i + 1] : undefined; }
const cmd = process.argv[2], a = process.argv.slice(3);
if (cmd === 'add') {
  const db = load(), commit = arg(a, 'commit') || cp.execSync('git -C "' + REPO + '" rev-parse --short=9 HEAD').toString().trim();
  const scores = {}; String(arg(a, 'scores') || '').split(',').filter(Boolean).forEach(kv => { const [k, v] = kv.split('='); scores[k.trim()] = Number(v); });
  let bad = 0;
  for (const lesson of String(arg(a, 'lesson') || '').split(',').filter(Boolean)) {
    const x = { lesson, commit, link: arg(a, 'link') || '', sizes: String(arg(a, 'sizes') || '').split(',').filter(Boolean), reviewer: arg(a, 'reviewer') || '', builder: arg(a, 'builder') || '',
      scores, teaching: arg(a, 'teaching') || '', date: new Date().toISOString().slice(0, 16) + 'Z', note: arg(a, 'note') || '' };
    const p = problems(x); if (p.length) { bad++; console.log('NOT ADDED ' + lesson + ': ' + p.join('; ')); continue; }
    db.looks.push(x); console.log('added ' + lesson + ' at ' + commit);
  }
  fs.writeFileSync(F, JSON.stringify(db, null, 1) + '\n'); process.exit(bad ? 1 : 0);
} else if (cmd === 'check') {
  const db = load(); let bad = 0; db.looks.forEach((x, i) => { const p = problems(x); if (p.length) { bad++; console.log('look ' + i + ' ' + x.lesson + ': ' + p.join('; ')); } });
  console.log('looks.json: ' + db.looks.length + ' looks, ' + (db.looks.length - bad) + ' complete'); process.exit(bad ? 1 : 0);
} else { console.log('use: look.js add ... | look.js check (see the top of this file)'); }
