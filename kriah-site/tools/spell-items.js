/* Writes kriah-site/ITEMS-SPELLED.md: every item of every lesson spelled back letter by letter, nekudah by nekudah,
   with its sound, for the rebbe to check (PROMPT section 3). Run after any change to public/course-items.js:
   node kriah-site/tools/spell-items.js */
'use strict';
const C = require('../public/course.js'), I = require('../public/course-items.js').ITEMS, T = require('./item-check.js'), fs = require('fs');
const KIND = {beat:'beat', made:'made-up', real:'real word', row:'row', name:'letter name', pick:'point to', part:'siddur', line:'siddur line'};
let md = `# Kriyah Kingdom: every lesson item, spelled back (for the rebbe)\n\nMade by \`tools/spell-items.js\` from \`public/course-items.js\` (THE ONE SYSTEM, ITEMS seat). Ashkenazi sounds. `+
 `Each item: what he sees, how it sounds, and every letter with its dot and nekudah. "Point to" items: the grown-up asks, he points; the other letter is its look-alike.\n\n`+
 `Open questions for the rebbe (until he answers, printed-page rules): the bare ך at the end of a word (none used here); a made-up word starting with a soft ב כ פ ת (none used here); Mah Tovu's dagesh in טֹּבוּ.\n`;
let n = 0;
for(const s of C.SEQ){ const L = I[s.id]; md += `\n## ${s.i+1}. ${s.t} (\`${s.id}\`)\n`; if(!L){ md += '\nEars only: the grown-up says the words (course.js EAR).\n'; continue; }
  for(const k of ['ido','wedo','youdo','check','check2']){ if(!(L[k]||[]).length) continue; md += `\n**${({ido:'I do (the guide shows)',wedo:'We do',youdo:'You do',check:'Check',check2:'Second check'})[k]}**\n\n| He sees | Sounds | Spelled | Kind |\n|---|---|---|---|\n`;
    for(const x of L[k]){ n++; const sp = x.kind==='name' ? x.show.split(/\s+/).map(c=>T.spell(c)).join(' / ') : x.kind==='pick' ? 'answer: '+T.spell(x.answer)+' ('+x.ask+')' : T.spell(x.show);
      md += `| ${x.show.replace(/\s+/g,' · ')} | ${x.kind==='pick'?x.say:x.say}${x.mean?' ('+x.mean+')':''} | ${sp} | ${KIND[x.kind]||x.kind} |\n`; } } }
const CH = Object.assign({}, require('../public/course-items.js').CHUMASH || {}, require('../public/course-items.js').CHUMASH_NEXT || {});   // ch:4-ch:6: ready, not on the road yet
md += `\n## The Chumash land (Bereishis 1:1-19, as printed)\n\nKodesh: for the rebbe to check. A part that starts with a soft ב כ פ ת keeps the word before it, as the page has it. `+
 `Rebbe question: הָיְתָה and לָיְלָה are written with the Sheva said ("haw-y'saw", "law-y'law"), as the live chumash step reads them; the plain rule (no meteg) would close the beat ("hawy-saw"); הַלָּיְלָה (1:14) the same.\n\n`+
 `**New 12-18 (1:11-12 and 1:14-19, lists ch:4-ch:6, ready but not on the road yet; ch:4 repeats 1:13 so the days come in order): please check against a printed Ashkenazi chumash.** `+
 `They were written from the Leningrad Codex (the printed BHS text, te'amim taken off) and match it letter for letter; 1:1-10 and 1:13 already in the course match it too. Look most at: `+
 `וּלֲהַבְדִּיל (1:18: a Chataf Pasach under the Lamed, as the codex has it; is that how your chumash prints it, and is "oo-la-hav-deel" right?); `+
 `פְּרִי with its dot after עֹשֶׂה (1:11); לִמְאוֹרֹת "lim-o-ros" (1:15, Sheva quiet after the Chirik); הַמְּאֹרֹת "ham-m'o-ros" (1:16); `+
 `הַלָּיְלָה (1:14, Kometz) and הַלַּיְלָה (1:16, Pasach); הַשָּׁמָיִם (1:17, Kometz in the pause).\n`;
for(const [id, L] of Object.entries(CH)){ md += `\n### \`${id}\`\n\n| List | He sees | Sounds | Spelled | Kind |\n|---|---|---|---|---|\n`;
  for(const k of ['wedo','youdo','check','check2']) for(const x of L[k]||[]){ n++; md += `| ${k} | ${x.show} | ${x.say}${x.mean?' ('+x.mean+')':''} | ${T.spell(x.show)} | ${x.kind==='line'?'pasuk':'chumash'} |\n`; } }
const BANK = require('../public/course-items.js').BANK || {};
md += `\n## The bank (warm-ups and repair lessons)\n\nExtra items for skills that the lessons read fewer than 4 times. Each uses only what was taught by that skill's lesson.\n\n| Skill | He sees | Sounds | Spelled | Kind |\n|---|---|---|---|---|\n`;
for(const [id, xs] of Object.entries(BANK)) for(const x of xs){ n++; md += `| ${id} | ${x.show} | ${x.say}${x.mean?' ('+x.mean+')':''} | ${T.spell(x.show)} | ${KIND[x.kind]||x.kind} |\n`; }
// --check (tests/check-items.js): the rebbe's list must match the lists as they are now (REVIEW 2026-12-17: the Chumash Hall was missing from it)
if(process.argv.includes('--check')){ const cur = fs.existsSync(__dirname+'/../ITEMS-SPELLED.md') ? fs.readFileSync(__dirname+'/../ITEMS-SPELLED.md','utf8') : '';
  if(cur !== md){ console.log('FAIL ITEMS-SPELLED.md is out of date: run node kriah-site/tools/spell-items.js and commit it'); process.exit(1); } console.log('ok   ITEMS-SPELLED.md is current:', n, 'items'); }
else { fs.writeFileSync(__dirname+'/../ITEMS-SPELLED.md', md); console.log('wrote ITEMS-SPELLED.md:', n, 'items'); }
