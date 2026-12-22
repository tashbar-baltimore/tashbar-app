// The road to the Chumash Hall (journey.js): every gate's carved words are readable with what the course has taught by the end
// of that land, and a letter gate's seal uses letters that land teaches. Run: node kriah-site/tests/journey.test.js
global.window = global; global.document = {}; require('../public/course-items.js'); const C = require('../public/course.js'); global.KriahCourse = C;
require('../public/journey.js'); const J = window.KKJourney; let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if(!c) bad++; };
ok(J.GATES.length === C.LANDS.length, 'one gate for each land (' + J.GATES.length + ')');
J.GATES.forEach((G, u) => { const ls = C.SEQ.filter(s => s.u === u), K = C.knownAfter(ls[ls.length - 1].i), mine = new Set(ls.flatMap(s => s.n || []));
  const ws = (G.seal || [G.word]).map(C.nfc);
  ok(ws.every(w => G.seal ? K.has(w) : C.can(w, K)), C.LANDS[u].name + ': ' + ws.join(' ') + ' is readable at the end of the land');
  if(G.seal) ok(ws.every(w => mine.has(w)), C.LANDS[u].name + ': each seal letter is taught in this land');
  else ok(!!G.mean && !!G.say, C.LANDS[u].name + ': the word has its meaning and how to say it'); });
const S = {course:{at:0}}; ok(J.due(S, 1) === null, 'a new boy at the first lesson: no gate due');
const i1 = C.SEQ.find(s => s.u === 1).i; S.course.at = i1; ok(J.due(S, 1) === 0, 'he reaches the second land: the first gate is due');
S.journey.tried[0] = 1; ok(J.due(S, 1) === null && J.due(S, 2) === 0, 'a Not yet waits for another day');
S.journey.open.push(0); ok(J.due(S, 2) === null, 'an opened gate stays open');
const P = {course:{at:C.SEQ.find(s => s.u === 3).i}}; J.where(P); ok(J.due(P, 1) === null, 'a boy placed in a later land: the gates behind him are not asked');
console.log(bad ? bad + ' FAIL' : 'journey: all passed'); process.exitCode = bad ? 1 : 0;
