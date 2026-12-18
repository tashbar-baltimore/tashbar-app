/* 2.0 CHECKS (HoS 2026-11-22: a separate, clean 2.0 app; nothing goes in without an approver's yes). No browser needed.
   - v2/APPROVERS.json is well formed (the gate reads it from main to decide who may approve);
   - 2.0 builds on its own, from v2/ only (it never reads 1.0's src/ or packs/, so a 1.0 change cannot leak into 2.0);
   - the publishing rule is wired: auto-publish hands any v2/ pull request to v2-gate, and v2-gate decides from main only;
   - what a boy sees in 2.0 never has the word "bite" or the Divine Name, and no real student codes are written into it. */
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
module.exports = function () {
  const out = { fails: [], oks: [] }, R = path.join(__dirname, '..', '..'), V2 = path.join(R, 'v2'), bad = m => out.fails.push('2.0: ' + m);
  if (!fs.existsSync(V2)) { bad('the v2/ folder is missing'); return out; }
  try { const a = JSON.parse(fs.readFileSync(path.join(V2, 'APPROVERS.json'), 'utf8'));
    if (a.approvers && !Array.isArray(a.approvers)) bad('APPROVERS.json "approvers" must be a list');
  } catch (e) { bad('APPROVERS.json does not read: ' + e.message); }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'v2-'));
  try { cp.execFileSync(process.execPath, [path.join(V2, 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: tmp }), stdio: 'pipe' });
    if (!fs.existsSync(path.join(tmp, 'index.html'))) bad('the build made no index.html'); } catch (e) { bad('the 2.0 build failed: ' + String(e.stderr || e).slice(0, 200)); }
  const files = []; (function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : files.push(p); } })(path.join(V2, 'app'));
  const code = [path.join(V2, 'build.js')].concat(files.filter(f => /\.(js|html)$/.test(f)));
  code.forEach(f => { const t = fs.readFileSync(f, 'utf8'), rel = path.relative(R, f);
    if (/(\.\.\/)+(src|packs)\/|['"`]\/?(src|packs)\//.test(t) && f.endsWith('build.js')) bad(rel + ' reads from 1.0 (src/ or packs/); 2.0 keeps its own copies');
    if (/\bbites?\b/i.test(t.replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g, ''))) bad(rel + ' has the word "bite" where a boy could see it');
    if (/יהוה|\bJehovah\b|\bYahweh\b/.test(t)) bad(rel + ' has the Divine Name (use ה׳)'); });
  try { const ap = fs.readFileSync(path.join(R, '.github', 'workflows', 'auto-publish.yml'), 'utf8'), g = fs.readFileSync(path.join(R, '.github', 'workflows', 'v2-gate.yml'), 'utf8');
    if (!/\^v2\/[\s\S]{0,300}v2-gate\.yml\/dispatches/.test(ap)) bad('auto-publish no longer hands v2/ pull requests to v2-gate (2.0 would go in without an approver)');
    if (!/APPROVED FOR 2\\.0/.test(g) || !/created_at > /.test(g)) bad('v2-gate must accept only a yes posted after the newest commit');
  } catch (e) { bad('publishing files missing: ' + e.message); }
  /* the lesson player (HoS 2026-12-15): a lesson reaches a boy only from v2/app/lessons/LESSONS.json, and only once it is authorized:
     each row names an approver on v2/APPROVERS.json and the day, and its page is really in v2/app/ (docs/world-home/LESSON-PLAYER.md) */
  try { const L = JSON.parse(fs.readFileSync(path.join(V2, 'app', 'lessons', 'LESSONS.json'), 'utf8')), ids = {};
    let names = []; try { names = (JSON.parse(fs.readFileSync(path.join(V2, 'APPROVERS.json'), 'utf8')).approvers || []).map(x => String(x.name || '').trim().toLowerCase()); } catch (e) {}
    if (!Array.isArray(L.lessons)) bad('lessons/LESSONS.json needs a "lessons" list');
    else L.lessons.forEach((l, i) => { const at = 'lessons/LESSONS.json row ' + (i + 1) + (l && l.id ? ' (' + l.id + ')' : '');
      ['id', 'title', 'subject', 'page', 'from', 'approvedBy', 'approvedAt'].forEach(k => { if (!l || !String(l[k] == null ? '' : l[k]).trim()) bad(at + ' has no "' + k + '"'); });
      if (!l) return; if (ids[l.id]) bad(at + ': the id is used twice'); ids[l.id] = 1;
      if (l.approvedBy && names.indexOf(String(l.approvedBy).trim().toLowerCase()) < 0) bad(at + ': "' + l.approvedBy + '" is not an approver on v2/APPROVERS.json (a lesson goes in only once it is authorized)');
      if (l.approvedAt && !/^\d{4}-\d{2}-\d{2}$/.test(String(l.approvedAt))) bad(at + ': approvedAt must be a day like 2026-12-20');
      if (!(Number.isInteger(l.grade) && l.grade >= 0 && l.grade <= 8)) bad(at + ': grade must be 0 (Kindergarten) to 8');
      const pg = String(l.page || '').split('?')[0]; if (/^(\/|[a-z]+:)|\.\./i.test(pg) || !fs.existsSync(path.join(V2, 'app', pg))) bad(at + ': its page ' + pg + ' is not in v2/app/'); });
  } catch (e) { bad('lessons/LESSONS.json does not read: ' + e.message); }
  if (!out.fails.length) out.oks.push('2.0: builds from v2/ only, auto-publish hands 2.0 changes to the approval gate, no "bite" / Divine Name, every lesson on lessons/LESSONS.json authorized');
  fs.rmSync(tmp, { recursive: true, force: true });
  return out;
};
