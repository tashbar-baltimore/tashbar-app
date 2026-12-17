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
for(const s of C.SEQ){ const L = I[s.id]; md += `\n## ${s.i+1}. ${s.t} (\`${s.id}\`)\n`;
  for(const k of ['ido','wedo','youdo','check','check2']){ if(!(L[k]||[]).length) continue; md += `\n**${({ido:'I do (the guide shows)',wedo:'We do',youdo:'You do',check:'Check',check2:'Second check'})[k]}**\n\n| He sees | Sounds | Spelled | Kind |\n|---|---|---|---|\n`;
    for(const x of L[k]){ n++; const sp = x.kind==='name' ? x.show.split(/\s+/).map(c=>T.spell(c)).join(' / ') : x.kind==='pick' ? 'answer: '+T.spell(x.answer)+' ('+x.ask+')' : T.spell(x.show);
      md += `| ${x.show.replace(/\s+/g,' · ')} | ${x.kind==='pick'?x.say:x.say}${x.mean?' ('+x.mean+')':''} | ${sp} | ${KIND[x.kind]||x.kind} |\n`; } } }
const BANK = require('../public/course-items.js').BANK || {};
md += `\n## The bank (warm-ups and repair lessons)\n\nExtra items for skills that the lessons read fewer than 4 times. Each uses only what was taught by that skill's lesson.\n\n| Skill | He sees | Sounds | Spelled | Kind |\n|---|---|---|---|---|\n`;
for(const [id, xs] of Object.entries(BANK)) for(const x of xs){ n++; md += `| ${id} | ${x.show} | ${x.say}${x.mean?' ('+x.mean+')':''} | ${T.spell(x.show)} | ${KIND[x.kind]||x.kind} |\n`; }
fs.writeFileSync(__dirname+'/../ITEMS-SPELLED.md', md); console.log('wrote ITEMS-SPELLED.md:', n, 'items');
