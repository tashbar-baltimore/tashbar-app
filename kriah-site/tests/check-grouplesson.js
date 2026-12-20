// The rebbe's 5-minute group lesson (lesson.js) shows only what every boy in the group was taught (REVIEW 2026-12-17).
// For every lesson in the course and every kind of gap: each card can be read with KriahCourse.knownBefore(that lesson).
// Run: node kriah-site/tests/check-grouplesson.js
const C = require('../public/course.js'), L = require('../public/lesson.js'), B = require('../public/brain.js');
let bad = 0, cards = 0; const fail = m => { if (bad++ < 20) console.log('FAIL', m); };
const letters = ['א','בּ','ב','ג','ד','ה','ו','ז','ח','ט','י','כּ','כ','ל','מ','נ','ס','ע','פּ','פ','צ','ק','ר','שׁ','שׂ','תּ','ת'];
const neks = [...new Set(B.Brain({}).BANK.filter(i=>i.step==='beat').map(i=>i.neks[0]))];
const H = [{type:'TWIN',a:'ב',b:'בּ'},{type:'TWIN',a:'ב',b:'כ'},{type:'TWIN',a:'ד',b:'ר'},{type:'TWIN',a:'ה',b:'ח'},{type:'TWIN',a:'ס',b:'ם'},
  {type:'TWIN',a:'kometz',b:'pasach',nek:true},{type:'TWIN',a:'tzeirei',b:'segol',nek:true},{type:'BLEND'},{type:'ORDER'},{type:'GUESS'},{type:'FORGET'}]
  .concat(letters.map(x=>({type:'PART',item:'L:'+x})), neks.map(x=>({type:'PART',item:'N:'+x})));
for (let at = 1; at < C.SEQ.length; at++) { const KN = C.knownBefore(at);
  for (const h of H) for (const i of L.itemsFor(h, KN)) { cards++; if (i.show && !C.can(i.show, KN)) fail(`lesson ${at} (${C.SEQ[at].t}) ${JSON.stringify(h)}: ${i.show} uses something not yet taught`); } }
const early = L.itemsFor({type:'TWIN',a:'ב',b:'בּ'}, C.knownBefore(C.SEQ.findIndex(s=>s.id==='set:b1:words')));   // LADDER 2026-12-20: Beis and Veis are both read with a vowel by the first real words
if (early.length < 6) fail('a Veis/Beis group at the first real words gets at least 6 cards (got ' + early.length + ')');
if (bad) { console.log(bad + ' problems'); process.exit(1); }
console.log('ok   the group lesson shows only what was taught (' + cards + ' cards over ' + (C.SEQ.length-1) + ' lessons)');
