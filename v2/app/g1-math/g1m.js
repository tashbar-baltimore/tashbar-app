/* v2/app/g1-math/g1m.js: shared pieces for the Level 1 math lessons (seat 2L0). The lessons use the stage (pv.js), the G4 helpers (g4.js)
   and the tenf kind (counters on ten frames). G1M.frames(red, blue, opt) draws still frames for the teach screens:
   opt.x = how many red are crossed out (taken away, from the end), opt.nums = write 1, 2, 3 ... in the counters. */
(function () {
  var G1M = window.G1M = {};
  G1M.frames = function (r, b, opt) {
    opt = opt || {}; b = b || 0; var n = r + b, cells = opt.cells || (n > 10 ? 20 : 10), x = opt.x || 0, out = '<div class="tf-wrap">';
    for (var f = 0; f < cells / 10; f++) {
      out += '<div class="tf-frame">';
      for (var c = f * 10; c < f * 10 + 10; c++) {
        var cls = c < r ? (c >= r - x ? 'tf-red tf-gone' : 'tf-red') : c < n ? 'tf-blue' : '';
        out += '<span class="tf-cell ' + cls + '">' + (opt.nums && c < n && !(c >= r - x && c < r) ? c + 1 : '') + '</span>';
      }
      out += '</div>';
    }
    return out + '</div>';
  };
  G1M.big = function (t) { return '<div class="num" style="text-align:center;font-size:44px">' + t.replace('?', '<span style="color:#e0452b">?</span>') + '</div>'; };
  /* a + b with counters (learn: he puts b; check: already there) */
  G1M.add = function (a, b, say, why) { return { kind: 'tenf', op: '+', a: a, b: b, n: a + b, say: say || 'Put ' + b + ' more. How many?', qsay: 'How many in all?', cue: a + ' + ' + b, short: a + ' + ' + b,
    why: why || a + ' and ' + b + ' more make <b>' + (a + b) + '</b>.' }; };
  G1M.take = function (a, b, say, why) { return { kind: 'tenf', op: '-', a: a, b: b, n: a - b, say: say || 'Take away ' + b + '. How many left?', qsay: 'How many are left?', cue: a + ' − ' + b, short: a + ' − ' + b,
    why: why || a + ' take away ' + b + ' leaves <b>' + (a - b) + '</b>.' }; };
  G1M.count = function (a, say, why) { return { kind: 'tenf', op: 'n', a: a, n: a, say: say || 'How many? Count them.', short: 'count ' + a, why: why || 'Count them: <b>' + a + '</b>.' }; };
  /* still trays of 10 and loose ones (the same pieces as the work mat), opt.lab = write 10, 20, 30 ... under each tray */
  G1M.trays = function (t, o, opt) {
    opt = opt || {}; var out = '<div class="g1-trays" style="--u:13px">';
    /* opt.rolls (Level K, review g0-math-b-rev4): each tray shows its 10 rolls, two rows of 5, so "a tray holds 10" is seen, not told */
    var TEN = opt.rolls ? '<span class="g1-rtray">' + new Array(11).join('<i class="pc-o"></i>') + '</span>' : '<i class="pc-t"></i>';
    for (var i = 0; i < t; i++) out += '<span class="g1-tray">' + TEN + (opt.lab && i < opt.lab ? '<b>' + (i + 1) * 10 + '</b>' : '') + '</span>';
    if (o) { out += '<span class="g1-ones">'; for (var k = 0; k < o; k++) out += '<i class="pc-o"></i>'; out += '</span>'; }
    return out + '</div>';
  };
  /* two groups of trays and ones with a + between them (adding tens and ones) */
  G1M.plus = function (t1, o1, t2, o2) { return '<div class="g1-sum">' + G1M.trays(t1, o1) + '<b>+</b>' + G1M.trays(t2, o2) + '</div>'; };
  G1M.rnd = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
})();
