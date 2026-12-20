/* Kriyah Kingdom: the ONE list of Hebrew lines the rebbe records (seat RECORDINGS, FIX-PROMPT 2026-12-20).
   Built from the course itself (course.js, course-items.js, pegs.js), so it never goes stale: every line the General says
   that holds Hebrew (a letter or nekudah name, a Hebrew sound, a Hebrew word) and so stays silent until it is recorded.
   The words are EXACTLY what the app says (quest.js), so a recording switches on by itself once its file is in:
     art/sounds/kk-say-<id>.mp3   (mono, trimmed)  ->  node kriah-site/tools/rebbe-list.js --rec   (writes REC in say.js)
   Run:  node kriah-site/tools/rebbe-list.js          writes kriah-site/REBBE-LIST.md and REBBE-LIST.csv
         node kriah-site/tools/rebbe-list.js --check  fails if the list is out of date (tests/check-voice.js runs it)
         node kriah-site/tools/rebbe-list.js --rec    puts every recorded line (file in art/sounds/) into REC in say.js
   Ids are lasting: the same words always get the same id (a short hash), whatever lesson they first appear in. */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const SITE = path.join(__dirname, '..'), ROOT = path.join(SITE, '..');
global.self = global;
const C = require(path.join(SITE, 'public/course.js')); self.KriahCourse = C;
self.KriahItems = require(path.join(SITE, 'public/course-items.js'));
require(path.join(SITE, 'public/pegs.js')); require(path.join(SITE, 'public/say.js'));
const P = self.KriahPegs, S = self.KKSay;
const HEB = /[\u0590-\u05FF]/;
const silent = t => S.machineOk(t) === null;   // the machine voice will not say it: it waits for the rebbe
const idOf = (kind, t) => kind + '-' + crypto.createHash('sha1').update(t).digest('hex').slice(0, 8);

// quest.js, word for word (meet line 293, twins 310, model 316/323, word picture 218)
const meetLine = m => { const p = m.kind==='let' ? P.letters[m.t] : m.kind==='nek' ? P.neks[m.t] : null;
  return m.line ? m.line + ' Say it 3 times!' : p && p.line ? p.line + ' Say it 3 times!' : m.hint ? m.hint + '. Say it 3 times!' : `This is ${m.name}. Say it 3 times!`; };
const twinLine = m => m.twins && m.twins.length ? (m.same ? 'Two ways, one sound! ' : 'Look-alikes! ') + m.twins[0][2] : null;
const bigOf = it => { const w = it.show||''; const len = w.replace(/[^א-ת]/g,'').length; return it.ear ? 'ear' : len>9 ? 'line' : len>4 ? 'word' : ''; };
function listenLine(it){ if(it.ear) return null;
  if(!it.parts || (it.parts.length===1 && !/\s/.test(it.parts[0]))) return `Listen: ${it.say}!`;
  const parts = it.parts, line = bigOf(it)==='line' || parts.some(x=>/\s/.test(x));
  const ps = line || !it.partsSay || it.partsSay.some(x=>HEB.test(x)) ? (line ? String(it.say).split(/\s+/) : (it.partsSay||parts)) : it.partsSay;
  const quiet = !line && ps[0]==='(quiet)';
  return line ? `Listen: ${it.say}.` : quiet ? `Quiet letter! Just: ${it.say}!` : `Listen: ${ps.join(' … ')} … ${it.say}!`; }

const rows = [], seen = new Map();
const FLAG = new Set(['meet','twin','listen']);   // quest.js says these with heb=true: always silent until recorded
function add(part, kind, lesson, words, how){ if(!words) return; words = String(words).replace(/\s+/g,' ').trim(); if(!FLAG.has(kind) && !silent(words)) return;
  if(seen.has(words)) return; const r = {id: idOf(kind, words), part, kind, lesson, words, how}; seen.set(words, r); rows.push(r); }

// Part 1: what every boy meets first (names, memory pictures, look-alikes, lesson openings, lands); Part 2: the sounds in I do, lesson by lesson
C.LANDS.forEach((L, u) => add(1, 'land', 'land ' + (u+1), L.line, 'The land\'s line in the courtyard.'));
C.SEQ.forEach((s, i) => {
  const L = C.lesson(i, {}, 0); if(!L) return; const n = `${i+1} ${s.id}`;
  add(1, 'title', n, s.t, 'The lesson\'s name.');
  add(1, 'hook', n, s.hook, 'Said when the lesson opens.');
  (L.meet||[]).forEach(m => { if(!m.twinOnly) add(1, 'meet', n, meetLine(m), 'Memory picture: say it slowly, then "Say it 3 times!"'); add(1, 'twin', n, twinLine(m), 'Look-alikes, on the side-by-side card.'); });
  ['ido','wedo','youdo','words','check'].forEach(ph => (L[ph]||[]).forEach(it => { if(it.real && it.mean && C.wordPic && C.wordPic(it)) add(1, 'mean', n, `${it.mean}!`, 'Said when his word\'s picture shows.'); }));
  (L.ido||[]).forEach(it => add(2, 'listen', n, listenLine(it), 'I do: read it slowly, beat by beat, then whole.'));
});

// Part 3 (last, only if there is time): a tap on a lamp in the room (quest.js line 99) names its skill; the lamp glows meanwhile
C.SEQ.forEach((s, i) => (s.teaches||[]).forEach(id => { const n0 = C.skillName(id), nm = HEB.test(n0) ? 'This line' : n0, n = `${i+1} ${s.id}`;
  [`${nm}: yours for good!`, `${nm}: read it to light it!`, `${nm}: coming soon!`].forEach(t => add(3, 'lamp', n, t, 'A tap on a lamp in the room.')); }));

const csvq = v => '"' + String(v).replace(/"/g, '""') + '"';
const csv = 'id,part,kind,first lesson,words,how\n' + rows.map(r => [r.id, r.part, r.kind, r.lesson, r.words, r.how].map(csvq).join(',')).join('\n') + '\n';
const md = ['# The rebbe\'s recording list (Kriyah Kingdom; made by `kriah-site/tools/rebbe-list.js`, do not edit by hand)', '',
  `Every line the General says that holds Hebrew: ${rows.length} lines (part 1: ${rows.filter(r=>r.part===1).length}, part 2: ${rows.filter(r=>r.part===2).length}, part 3: ${rows.filter(r=>r.part===3).length}), from the ${C.SEQ.length}-lesson course.`,
  'Until a line is recorded, the machine stays silent, the Hebrew glows on the card and the grown-up beside him reads it (the card says so).',
  'Record each line exactly as written: one warm, slow voice, a short pause before and after. One file per line, named `kk-say-<id>.mp3`.',
  'Part 1 first (what every boy hears in his first lessons and every look-alike), then part 2 in lesson order (the first lands first); part 3 (the room lamps) last, only if there is time.',
  'When files come in: put them (mono, trimmed) in `art/sounds/` with catalog rows, run `node kriah-site/tools/rebbe-list.js --rec`, then `node kriah-site/tests/check-voice.js`.', '',
  ...[1, 2, 3].flatMap(pt => [`## Part ${pt}${pt===1 ? ': names, memory pictures, look-alikes, openings, lands' : pt===2 ? ': the sounds in "I do", lesson by lesson' : ': the room lamps (last, only if there is time)'}`, '',
    '| id | first lesson | words | how |', '|---|---|---|---|',
    ...rows.filter(r => r.part===pt).map(r => `| ${r.id} | ${r.lesson} | ${r.words.replace(/\|/g,'\\|')} | ${r.how} |`), ''])].join('\n');

const arg = process.argv[2] || '';
const F = {md: path.join(SITE, 'REBBE-LIST.md'), csv: path.join(SITE, 'REBBE-LIST.csv')};
if(arg === '--check'){ const old = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
  if(old(F.md) !== md || old(F.csv) !== csv){ console.log('rebbe-list: REBBE-LIST.md/.csv are out of date with the course. Run: node kriah-site/tools/rebbe-list.js'); process.exit(1); }
  console.log(`rebbe-list: up to date (${rows.length} lines)`); }
else if(arg === '--rec'){ const dir = path.join(ROOT, 'art/sounds'), have = new Set(fs.existsSync(dir) ? fs.readdirSync(dir) : []);
  const f = path.join(SITE, 'public/say.js'), src = fs.readFileSync(f, 'utf8'), m = src.match(/const REC = (\{[\s\S]*?\});/);
  const rec = m ? Function('return ' + m[1])() : {}; let added = 0;
  rows.forEach(r => { if(have.has(`kk-say-${r.id}.mp3`) && rec[r.id] !== r.words){ rec[r.id] = r.words; added++; } });
  const body = Object.keys(rec).length ? '{\n' + Object.entries(rec).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`).join('\n') + '\n}' : '{}';
  fs.writeFileSync(f, src.replace(/const REC = \{[\s\S]*?\};/, `const REC = ${body};`)); console.log(`rebbe-list: ${added} recorded lines switched on in say.js (REC has ${Object.keys(rec).length})`); }
else { fs.writeFileSync(F.md, md); fs.writeFileSync(F.csv, csv); console.log(`rebbe-list: wrote ${rows.length} lines (REBBE-LIST.md, REBBE-LIST.csv)`); }
