/* FIX-SLICE-GAPS proof: v2bNext_ / v2bMoveUp_ path over the two div6b rungs, on the real server code (made-up boy, no tables written) */
const path = require('path'), vm = require('vm'), ROOT = process.cwd(), R = path.join(ROOT, 'server') + '/';
const { createRuntime } = require(R + 'runtime.js');
for (const grades of ['5,6,7', '']) {
  const rt = createRuntime({ store: { books: {}, props: { V2B_TEST_BOYS: 'V2B9999', V2B_TEST_GRADES: grades } } }), ev = x => vm.runInContext(x, rt.ctx);
  const out = ev(`(function () {
    var S = V2_LADDER.filter(function (s) { return s.key === 'MATH'; })[0], o = [];
    function boy(k, done) { return { id: 'V2B9999', levels: { MATH: k }, done: done || [] }; }
    function nx(b) { var n = v2bNext_(b, S); return n.lesson ? n.lesson.id + ' @' + S.rungs[n.rung].k + ' (G' + S.rungs[n.rung].g + ')' : n.why; }
    o.push('G5 boy at div6a, has not done div6b -> after div6a: ' + nx(boy('/g5-math/div6b.html#2')));
    o.push('G5 boy at div6b#2, already did div6b in G4 -> ' + nx(boy('/g5-math/div6b.html#2', ['g5-math-div6b'])));
    o.push('G4 boy at div6b -> ' + nx(boy('/g5-math/div6b.html')));
    /* the move up after his pass, as v2bPassedPage_ does it (first row for the page), without writing a table */
    var b = boy('/g5-math/div6b.html#2'), L = v2bApproved_(b).filter(function (x) { return x.page === 'g5-math/div6b.html'; })[0], n = v2bNext_(b, S);
    o.push('pass at div6b#2: page row ' + L.id + ' ' + L.rung + '; his next is ' + (n.lesson && n.lesson.id) + ' -> same id: ' + (n.lesson && n.lesson.id === L.id) + '; moves to ' + S.rungs[n.rung + 1].k);
    return o.join('\\n'); })()`);
  console.log('V2B_TEST_GRADES="' + grades + '"\n' + out);
}
