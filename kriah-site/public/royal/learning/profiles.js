/* Royal Journey, lane B: MADE-UP learners only (never a real child). Each has a synthetic key, what he knows (by the engine's
   own skill ids) and how he answers, so placement, teaching and repair can be checked against the exact ladder.
   - novice4:    4 years old, reads nothing yet
   - novice11:   11, reads nothing yet (an older new reader: same start, no babyish recap)
   - remedial12: 12, reads the letters and Kometz/Pasach, but mixes Beis/Kaf and Daled/Reish (hidden look-alike gaps), nothing past lesson 23
   - returning:  7, was in the middle of chapter 1 yesterday (a saved journey), and has an old 1.0 record (for the dry-run migration)
   - fluent12:   12, reads everything the sampled ladder asks (must not get a babyish recap) */
(function(root){
'use strict';
const CO = () => root.KriahCourse || (typeof require === 'function' ? require('../../course.js') : null);
function knows(p, item){ const C = CO(), ids = [...C.skillsOf(item.show, item.kind, item.answer)].concat(item.skill ? [item.skill] : []);
  if(!ids.length) return false; return ids.every(id => { if((p.gaps || []).includes(id)) return false; const t = C.teachOf(id); return t >= 0 && t < p.upTo; }); }
const P = {
  novice4:    {key: 'synth-novice-4',    age: 4,  label: 'New reader, age 4 (made up)',          upTo: 0},
  remedial12: {key: 'synth-remedial-12', age: 12, label: 'Older reader who mixes letters, age 12 (made up)', upTo: 24, gaps: ['L:כּ', 'L:ר']},
  returning:  {key: 'synth-returning-7', age: 7,  label: 'Returning reader, age 7 (made up)',    upTo: 1,
    legacy1: {course: {at: 1}, sys: {r: {'L:א': [[20440, 1, 0, 'l'], [20441, 1, 0, 'l'], [20442, 1, 0, 'w']], 'L:בּ': [[20440, 0, 0, 'l'], [20441, 1, 1, 'l']], 'L:ג': [[20442, 1, 0, 'k']]}}}},
  novice11:   {key: 'synth-novice-11',   age: 11, label: 'Older new reader, reads nothing yet (made up)', upTo: 0},
  twin10:     {key: 'synth-twin-10',     age: 10, label: 'Reads lessons 0-11, one slip on a look-alike at the lamp (made up)', upTo: 12},
  fluent12:   {key: 'synth-fluent-12',   age: 12, label: 'Fluent older reader, age 12 (made up)', upTo: 1e9},
  /* more made-up older readers for the placement acceptance (academic.test.js) */
  letters7:   {key: 'synth-letters-7',   age: 7,  label: 'Knows every letter, no nekudos yet (made up)', upTo: 22},
  mid9:       {key: 'synth-mid-9',       age: 9,  label: 'Kometz and Pasach, mixes Daled and Reish (made up)', upTo: 30, gaps: ['L:ר']},
  nek10:      {key: 'synth-nek-10',      age: 10, label: 'Reads to Sheva, mixes up Segol (made up)', upTo: 47, gaps: ['N:segol']},
  sheva13:    {key: 'synth-sheva-13',    age: 13, label: 'Every nekudah, stops at Sheva (made up)', upTo: 45},
  rule11:     {key: 'synth-rule-11',     age: 11, label: 'Reads to the later reading rules (made up)', upTo: 72},
  rule12:     {key: 'synth-rule-12',     age: 12, label: 'Reads far, never learned the helper Yud (made up)', upTo: 80, gaps: ['RU:yud']}
};
Object.keys(P).forEach(k => { P[k].id = k; P[k].answers = item => knows(P[k], item); });
if(typeof module !== 'undefined' && module.exports) module.exports = P; else root.RoyalProfiles = P;
})(typeof self !== 'undefined' ? self : this);
