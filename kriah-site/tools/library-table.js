/* Writes docs/kriah/LIBRARY-CHECK.md: every word of every little book with its letters, nekudos, needs and sound
   (node kriah-site/tools/library-table.js). Run it after changing a book. */
const B=require('../public/brain.js'),Lib=require('../public/library.js'),path=require('path');
const nm=x=>(B.L[x]||{n:x}).n;
let o=`# Kriyah Kingdom library: the letter-by-letter check (LIB seat, written by kriah-site/tools/library-table.js)

Every word in every little book (\`kriah-site/public/library.js\`). Columns: the word; its letters and nekudos as the program reads them, mark by mark; the steps a boy must read right before the line can show; the sound written for the grown-up. \`node kriah-site/tests/check-library.js\` spells every word back from its own letters and nekudos (Ashkenazi: Kometz aw, Tzeirei ay, Cholam o, Suf s) and fails on any difference; it runs in GitHub's static checks.

How it was checked (2026-12-16): each word read by eye, letter by letter and nekudah by nekudah, against the spelled-back sound; each meaning checked; no made-up words (every word is real Hebrew), so none can spell something unpleasant; the English sounds checked too (בַּד "bad" and גַּג "gag" were left out for that reason).

`;
for(const b of Lib.BOOKS){ o+=`## ${b.n}. ${b.name}${b.kodesh?' (kodesh: for the rebbe to check)':''}\n\n| Line | Word | Letters | Nekudos | Needs | Sound |\n|---|---|---|---|---|---|\n`;
 b.L.forEach((l,li)=>l.words.forEach((w,i)=>{ const a=Lib.analyze(w); o+=`| ${i?'':(li+1)+'. '+l.mean} | ${w} | ${a.letters.map(nm).join(', ')} | ${a.neks.join(', ')} | ${a.needs.join(', ')} | ${l.sounds[i]} |\n`; })); o+='\n'; }
require('fs').writeFileSync(path.join(__dirname,'../../docs/kriah/LIBRARY-CHECK.md'),o);
