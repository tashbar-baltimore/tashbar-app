/* tools/v2-ladder.js: writes src/V2Ladder.js, the 2.0 ladders and the approved lesson list the school server uses to sign up
   a new 2.0 boy and to give him his own work (src/V2Boys.js; HoS 2026-12-20, docs/v2-all/pieces/signup.md).
   Run it on the one-spot branch (claude/v2-all), where the 2.0 program and LESSONS.json live:
     node tools/v2-ladder.js            (writes src/V2Ladder.js)
     node tools/v2-ladder.js --check    (exit 1 if src/V2Ladder.js is not what this would write)
     LESSONS=<file> node tools/v2-ladder.js   (the approved list from another LESSONS.json: for a server pull request to main, use main's,
                                               so the server never gives a lesson that is not on the live 2.0 list; no file = no lessons)
   Sources (never edited here):
   - v2/app/program/data.js        the 2.0 program: each subject's skills, grade by grade (made from docs/v2-all/program/program.json)
   - v2/app/index.html MATH_ROOMS  the teaching order and unit names of Grade 2 and 3 Math (My Learning -> Math)
   - v2/app/lessons/LESSONS.json   the lessons an approver authorized (only these are ever given to a boy) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'src', 'V2Ladder.js');
const SUBJ = [['MATH', 'Math', 'Math'], ['WORDS', 'Word study and spelling', 'Word Study and Spelling'],
  ['GRAMMAR', 'Grammar', 'Grammar, capitals and punctuation'], ['READING', 'Reading comprehension', 'Reading comprehension']];
const decode = s => String(s || '').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const slug = s => decode(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
const gradeOf = g => (g === 'K' ? 0 : /^\d$/.test(g) ? Number(g) : null);

function program() { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'v2/app/program/data.js'), 'utf8'), ctx); return ctx.window.PROGRAM; }
function mathRooms() {   /* [grade, unit, page] in the order My Learning shows them */
  const src = fs.readFileSync(path.join(ROOT, 'v2/app/index.html'), 'utf8'), i = src.indexOf('const MATH_ROOMS = '); if (i < 0) return [];
  let j = src.indexOf('[', i), d = 0, k = j, q = null;
  for (; k < src.length; k++) { const c = src[k]; if (q) { if (c === '\\') k++; else if (c === q) q = null; continue; } if (c === "'" || c === '"') q = c; else if (c === '[') d++; else if (c === ']' && --d === 0) break; }
  const R = vm.runInNewContext('(' + src.slice(j, k + 1) + ')'), out = [];
  R.forEach(G => { const g = Number((/Grade (\d)/.exec(G[0]) || [])[1]); (G[2] || []).forEach(U => (U[2] || []).forEach(L => { if (L[6]) out.push([g, decode(U[0]), L[6]]); })); });
  return out;
}
function build() {
  const P = program(), MR = mathRooms(), subjects = [];
  for (const [key, name, src] of SUBJ) {
    const S = P.subjects.find(s => s.name === src); if (!S) throw new Error('no subject ' + src + ' in the 2.0 program');
    const rungs = [], seen = {};
    const grades = Object.keys(S.grades).filter(g => gradeOf(g) != null).sort((a, b) => gradeOf(a) - gradeOf(b));
    for (const g0 of grades) {
      const g = gradeOf(g0); let list = S.grades[g0].filter(x => x && x.skill && !/^\(/.test(String(x.skill).trim()));
      const order = key === 'MATH' ? MR.filter(m => m[0] === g) : [];
      if (order.length) {   /* My Learning's units first, in its order; any other lesson of that grade after them */
        const byPage = {}; list.forEach(x => { if (x.lesson) byPage[x.lesson] = x; });
        const first = order.filter(m => byPage[m[2]]).map(m => Object.assign({}, byPage[m[2]], { unit: m[1] }));
        const used = {}; first.forEach(x => { used[x.lesson] = 1; });
        list = first.concat(list.filter(x => !used[x.lesson]));
      }
      for (const x of list) {
        const page = /^\/[a-z0-9-]+\/[a-z0-9-]+\.html$/.test(x.lesson || '') ? x.lesson : '';
        let k = page || (x.code ? key + '.' + x.code : key + '.G' + g + '.' + slug(x.skill));
        if (seen[k]) { let n = 2; while (seen[k + '#' + n]) n++; k += '#' + n; } seen[k] = 1;
        const s0 = decode(x.skill), r = { k, g, s: s0.charAt(0).toUpperCase() + s0.slice(1) }; if (x.unit) r.u = x.unit; if (page) r.p = page; rungs.push(r);
      }
    }
    subjects.push({ key, name, rungs });
  }
  const LF = process.env.LESSONS || path.join(ROOT, 'v2/app/lessons/LESSONS.json'), lessons = [];
  const LJ = fs.existsSync(LF) ? JSON.parse(fs.readFileSync(LF, 'utf8')) : { lessons: [] };
  for (const l of LJ.lessons || []) {
    if (!l || !l.id || !l.page || !l.approvedBy) continue;
    const key = (SUBJ.find(s => s[1].toLowerCase() === String(l.subject).toLowerCase() || s[0] === String(l.subject).toUpperCase() || s[2] === l.subject) || [])[0];
    const sub = subjects.find(s => s.key === key), rungs = sub ? sub.rungs.filter(r => r.p === '/' + l.page) : [];
    if (!rungs.length) { console.log('note: ' + l.id + ' (' + l.page + ') is on no 2.0 ladder; left out'); continue; }
    rungs.forEach(rung => lessons.push({ id: l.id, title: decode(l.title), subject: key, page: l.page, rung: rung.k, game: l.game || '', gameRung: l.rung || '', approvedBy: l.approvedBy, approvedAt: l.approvedAt || '' }));
  }
  /* FIX-SLICE-GAPS: a page that sits on two rungs (the program repeats it, its key ends '#2': g5-math/div6b G4 and G5, reading/t0044) gets one row
     per rung with the SAME id, so a boy who finished it on the first rung passes over the second (done[id]), a boy who starts past the first
     rung still gets it, and a cut by rung grade (V2B_TEST_GRADES) keeps the rung in that grade. Its pay and its pass stay one per page (V2Money). */
  /* the release candidate (tools/v2-candidate.js, COORD 2026-12-24): its ready rows (ledger DONE, not approved) as V2_CANDIDATE, given only to the
     made-up test accounts the school server names (V2B_TEST_BOYS, src/V2Boys.js). No CANDIDATE.json = none. */
  const CF = path.join(ROOT, 'v2/app/lessons/CANDIDATE.json'), candidate = [];
  const CJ = fs.existsSync(CF) ? JSON.parse(fs.readFileSync(CF, 'utf8')) : { lessons: [] };
  for (const l of CJ.lessons || []) {
    if (!l || l.status !== 'ready' || lessons.some(x => x.id === l.id)) continue;
    const key = (SUBJ.find(s => s[1].toLowerCase() === String(l.subject).toLowerCase() || s[0] === String(l.subject).toUpperCase() || s[2] === l.subject) || [])[0];
    const sub = subjects.find(s => s.key === key), rungs = sub ? sub.rungs.filter(r => r.p === '/' + l.page) : [];
    if (!rungs.length) { console.log('note: candidate ' + l.id + ' (' + l.page + ') is on no 2.0 ladder; left out'); continue; }
    rungs.forEach(rung => candidate.push({ id: l.id, title: decode(l.title), subject: key, page: l.page, rung: rung.k, game: l.game || '', gameRung: l.rung || '', approvedBy: 'TEST ONLY', approvedAt: '' }));
  }
  return { subjects, lessons, candidate, src: CJ.src || '' };
}
function text(d) {
  return '/* src/V2Ladder.js: MADE BY tools/v2-ladder.js FROM THE 2.0 PROGRAM AND v2/app/lessons/LESSONS.json. Never edit by hand: change the sources, run the tool.\n' +
    '   The ladders a new 2.0 boy is placed on (one rung = one skill, in teaching order) and the approved lessons (src/V2Boys.js). */\n' +
    'var V2_LADDER = ' + JSON.stringify(d.subjects.map(s => ({ key: s.key, name: s.name, rungs: s.rungs }))) + ';\n' +
    'var V2_APPROVED = ' + JSON.stringify(d.lessons, null, 1) + ';\n' +
    '/* the release candidate (CANDIDATE.json' + (d.src ? ', board ' + d.src.slice(0, 9) : '') + '): only for the test accounts in V2B_TEST_BOYS */\n' +
    'var V2_CANDIDATE = ' + JSON.stringify(d.candidate) + ';\n';
}
if (require.main === module) {
  const t = text(build());
  if (process.argv.includes('--check')) { const ok = fs.existsSync(OUT) && fs.readFileSync(OUT, 'utf8') === t; console.log(ok ? 'src/V2Ladder.js is current' : 'src/V2Ladder.js is NOT current: run node tools/v2-ladder.js'); process.exit(ok ? 0 : 1); }
  fs.writeFileSync(OUT, t); const d = build();
  /* the preview's made-up school (v2/app/demo.js, ?demo) reads the same ladders, so the look link shows the real words */
  const LP = path.join(ROOT, 'v2/app/lessons/LADDER.json'); if (fs.existsSync(path.dirname(LP))) fs.writeFileSync(LP, JSON.stringify({ note: 'Made by tools/v2-ladder.js for the preview only (v2/app/demo.js). The school server has its own copy: src/V2Ladder.js.', subjects: d.subjects }) + '\n'); console.log('wrote src/V2Ladder.js: ' + d.subjects.map(s => s.name + ' ' + s.rungs.length).join(', ') + '; approved lessons ' + d.lessons.length);
}
module.exports = { build, text };
