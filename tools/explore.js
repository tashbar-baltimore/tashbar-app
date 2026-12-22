/* The Explorer's data (HoS 2026-12-02: "a one-stop shop ... everything should be able to be previewed and seen ... a new employee,
   a new volunteer can see what's happening here ... and add a niche, add a category, work on a category").
   Reads THIS repository and writes one JSON file the page web/site/index.html draws from: the skill ladder (every skill, its topic,
   grade, what it teaches and whether its lesson is built), the programs (2.0 and Keser pieces and where each stands), the boys'
   places and the staff tools, and the team's key documents. Nothing here is student data.
   Run: node tools/explore.js OUT_FILE   (web/build.js runs it into web/dist/explore/data.json). */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const REPO = 'https://github.com/tashbar-baltimore/tashbar-app';

function skills() {
  const s = rd('src/SkillFlowData.js'), D = JSON.parse(eval(s.slice(s.indexOf('=') + 1).trim().replace(/;\s*$/, '')));
  return Object.keys(D).filter(k => k !== 'built').map(k => { const F = D[k];
    return { key: k, title: F.title, from: F.from, to: F.to, lanes: (F.lanes || []).map(l => ({ id: l.id, name: l.name, about: l.about || '' })),
      nodes: F.nodes.map(n => ({ id: n.id, lane: n.lane, g: n.g || '', L: n.L, name: n.name || '', obj: n.obj || '', std: n.std || '', d: n.depth || '' })) }; });
}
/* a markdown table: the rows under the first header line that starts with `first` */
function table(file, first, raw) {
  const lines = rd(file).split('\n'), i = lines.findIndex(l => l.startsWith('| ' + first)); if (i < 0) return [];
  const out = []; for (let j = i + 2; j < lines.length && lines[j].startsWith('|'); j++) {
    const c = lines[j].split('|').slice(1, -1).map(x => raw ? x.trim() : x.trim().replace(/\*\*/g, '').replace(/`/g, ''));
    if (c.length && c[0]) out.push(c); }
  return out;
}
function cut(t, n) { t = String(t || ''); return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : t; }
function programs() {
  const v2 = table('v2/FEATURES.md', 'Piece of 1.0').map(c => ({ name: c[0], status: c[2] || '', note: cut(c[3], 220) }));
  const ks = table('keser/FEATURES.md', 'Piece').map(c => ({ name: c[0], status: c[2] || '', note: cut(c[3], 220) }));
  return { v2, keser: ks };
}
function staffTools() {
  const t = rd('src/StaffPortal.html'), a = t.indexOf('var TOOLS=['), b = t.indexOf('var SECT=', a); if (a < 0 || b < 0) return [];
  const out = []; const re = /^ \['([a-z]+)','([^']*)','([^']*)','((?:[^'\\]|\\.)*)','([^']*)','([^']*)'\]/gm; let m;
  const body = t.slice(a, b); while ((m = re.exec(body))) out.push({ sec: m[1], grp: m[2], name: m[3].replace(/\\u2019|’/g, '’'), what: m[4].replace(/\\'/g, "'"), who: m[5] });
  return out;
}
/* the rules in force: the headline boxes at the top of CLAUDE.md ("> **GAMES SPRINT IS ON (...)** ...") */
function rules() {
  return rd('CLAUDE.md').split('\n').filter(l => /^> \*\*/.test(l)).map(l => { const m = /^> \*\*(.+?)\*\*\s*(.*)$/.exec(l); if (!m) return null;
    const head = m[1], i = head.indexOf(' ('), title = (i > 0 ? head.slice(0, i) : head).replace(/\.$/, ''), when = (/\((?:HoS )?(\d{4}-\d\d-\d\d)/.exec(head) || [])[1] || '';
    const say = (/"([^"]+)"/.exec(head) || [])[1] || '';
    return { title: title.charAt(0) + title.slice(1).toLowerCase(), when, say: cut(say, 200), text: cut(m[2].replace(/`/g, '').replace(/\*\*/g, ''), 420) }; }).filter(Boolean);
}
/* game or lesson: the unit-by-unit sort in docs/GAME-PLAN.md section 3 */
function sort() {
  if (!fs.existsSync(path.join(ROOT, 'docs/GAME-PLAN.md'))) return [];
  const lines = rd('docs/GAME-PLAN.md').split('\n'), out = []; let area = '', on = false;
  lines.forEach(l => { if (/^## 3\./.test(l)) { on = true; return; } if (/^## [^3]/.test(l) && on) on = false; if (!on) return;
    const h = /^### (.+)/.exec(l); if (h) { area = h[1].replace(/\s*\(.*\)$/, ''); return; }
    if (!l.startsWith('| ') || /^\| Unit|^\|---/.test(l)) return; const c = l.split('|').slice(1, -1).map(x => x.trim().replace(/\*\*/g, '').replace(/`/g, ''));
    if (c.length >= 3) out.push({ area, unit: c[0], codes: (c[0].match(/\b[A-Z]{2,5}(?:\.(?:[A-Z]{2,6}|\*))+/g) || []), sort: c[1], game: cut(c[2], 200), lesson: cut(c[3] || '', 160) }); });
  return out;
}
/* the games: docs/games/BOARD.md, one row per game */
function games() {
  if (!fs.existsSync(path.join(ROOT, 'docs/games/BOARD.md'))) return [];
  return table('docs/games/BOARD.md', 'Row', true).map(c => { const raw = c[1] || '', m = /^([^:(]+?)(?:\s*\(|:|$)/.exec(raw.replace(/\*\*/g, ''));
    const bolds = (raw.match(/\*\*([^*]+)\*\*/g) || []).map(b => b.replace(/\*\*/g, '').replace(/^and\s+/, '').replace(/^E\d+\s+/, '').trim()), bold = bolds.length ? bolds.join(' and ') : '';
    let nm = (bold || (m && m[1]) || c[0]).trim(), plain = raw.replace(/\*\*/g, '');
    const g1 = /^The game core and (.+)$/.exec(nm); let what1 = '';
    if (g1) { nm = g1[1]; const pm = new RegExp(nm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\(([^)]+)\\)').exec(plain); what1 = pm ? pm[1].charAt(0).toUpperCase() + pm[1].slice(1) + ', on the new game core (placement, rounds, stars, bests, pay set by the server).' : ''; }
    return { row: c[0], name: nm, what: what1 || cut(plain.replace(/^[^:]+:\s*/, '').replace(/^"[^"]*"\)?:?\s*/, ''), 260), skills: cut(c[2], 120), status: c[4] || '', prs: (c[6] || '').replace(/[^#0-9 ,()a-z-]/gi, '').trim() }; });
}
const DOCS = [
  ['Start here', 'CLAUDE.md', 'What this is and how everyone works'], ['Start here', 'CONTRIBUTING.md', 'The rules'],
  ['Start here', 'docs/ONBOARDING.md', 'Getting started'], ['Start here', 'docs/ONE-DOOR.md', 'One home for everything'],
  ['Teaching', 'docs/lesson-redesign/DESIGN.md', 'How a lesson is shaped'], ['Teaching', 'docs/lesson-redesign/PROMPTS.md', 'The master prompt for lessons'],
  ['Teaching', 'docs/lesson-redesign/BOARD.md', 'Who is building which unit'], ['Teaching', 'docs/HOW-TO-WRITE-A-LESSON.md', 'Write a lesson'],
  ['Games', 'docs/GAME-PLAN.md', 'The game plan: strong lessons, then games'], ['Games', 'docs/games/BOARD.md', 'Who is building which game'],
  ['Games', 'docs/games/PROMPTS.md', 'The games prompt for builders'], ['Games', 'docs/games/CORE-API.md', 'The shared game core'],
  ['Teaching', 'docs/VISUAL-SUPPORT.md', 'Pictures a boy builds as he reads'], ['Look and feel', 'docs/BUTTON-SYSTEM.md', 'The button system'],
  ['Look and feel', 'docs/HANDOFF-PICS.md', 'Picture rules'], ['Look and feel', 'art/CATALOG.md', 'Every picture, sound and model'],
  ['Programs', 'v2/README.md', 'Tashbar Learning 2.0'], ['Programs', 'keser/README.md', 'Keser Girls'],
  ['Programs', 'docs/one-door/STUDENT-FEATURES.md', 'Every boys’ feature'], ['Programs', 'docs/one-door/STAFF-FEATURES.md', 'Every staff feature']
].filter(d => fs.existsSync(path.join(ROOT, d[1]))).map(d => ({ grp: d[0], name: d[2], url: REPO + '/blob/main/' + d[1] }));

function build(outFile) {
  const data = { built: new Date().toISOString(), repo: REPO, skills: skills(), programs: programs(), tools: staffTools(), docs: DOCS, rules: rules(), sort: sort(), games: games() };
  if (outFile) { fs.mkdirSync(path.dirname(outFile), { recursive: true }); fs.writeFileSync(outFile, JSON.stringify(data)); }
  return data;
}
module.exports = { build };
if (require.main === module) { const d = build(process.argv[2]); console.log('explore data: ' + d.skills.reduce((a, s) => a + s.nodes.length, 0) + ' skills, ' + d.tools.length + ' places and tools, ' + d.games.length + ' games, ' + d.sort.length + ' units sorted, ' + d.rules.length + ' rules, ' + d.programs.v2.length + ' + ' + d.programs.keser.length + ' program pieces'); }
