root = '/home/user/tashbar-app/'
p = root + 'v2/app/g2-math/pv.js'; s = open(p).read()
anchor = "    if (it.kind === 'group') {"
kind = r"""    if (it.kind === 'atile') {   /* area: the floor is the cells in it.cells ("r,c") inside a it.rows x it.cols grid; he taps each floor square to lay a mat, then Check (n = number of floor squares) */
      var at = {}, atn = function () { return Object.keys(at).filter(function (k) { return at[k]; }).length; }, inF = {}; it.cells.forEach(function (c) { inF[c] = 1; });
      PV.show(sc, head + STAGE.say(it.say) + (it.show || '') + '<div class="agrid" id="ag" style="grid-template-columns:repeat(' + it.cols + ',1fr);max-width:' + Math.min(560, it.cols * 64) + 'px"></div><div class="runline" id="rl"></div>' +
        '<div style="text-align:right"><button class="trade" id="agk" style="font-size:22px;padding:12px 26px">Check</button></div>');
      var drawA = function () { var h = '';
        for (var r = 0; r < it.rows; r++) for (var c = 0; c < it.cols; c++) { var k = r + ',' + c; h += inF[k] ? '<button class="ac fl' + (at[k] ? ' on' : '') + '" data-at="' + k + '" aria-label="square ' + (r + 1) + ', ' + (c + 1) + '"></button>' : '<span class="ac out"></span>'; }
        $('#ag').innerHTML = h; var g = atn();
        if (!quiet) $('#rl').innerHTML = g ? g + (g === 1 ? ' square' : ' squares') + ' covered' + (g < it.n ? '' : '. All covered!') : 'Tap each square to lay a mat.';
        $$('#ag [data-at]').forEach(function (b) { b.onclick = function () { var k = b.dataset.at; at[k] = !at[k]; STAGE.tone([[460 + atn() * 25, .03, .05, 'sine']]); drawA(); }; }); };
      drawA();
      $('#agk').onclick = function () { var g = atn(); if (!g && !quiet) { PV.info('Tap the squares first.'); return; }
        it.res = g === it.n ? '' : 'You covered ' + g + ' squares. The floor has ' + it.n + '.';
        finish(g === it.n, g, $('#agk'), it.why); };
      return;
    }
"""
assert anchor in s and "it.kind === 'atile'" not in s
s = s.replace(anchor, kind + anchor, 1)
s = s.replace("      case 'group':", "      case 'atile': return it.res || '';\n      case 'group':", 1)
open(p, 'w').write(s)

c = root + 'v2/app/g2-math/pv.css'
open(c, 'a').write("""
/* area grid (kind atile) */
.agrid{display:grid;gap:0;margin:10px auto;border:0}
.ac{aspect-ratio:1;border:2px solid #b89b5e;margin:-1px;padding:0;background:#fff8e6}
.ac.fl{cursor:pointer;background:#fff;border-color:#7a5a2a}
.ac.fl:hover{background:#ffe9b0}
.ac.fl.on{background:#c9a24a;background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.25) 0 6px,transparent 6px 12px)}
.ac.out{background:transparent;border-color:transparent}
""")

t = root + 'v2/tests/g2-math-pv.js'; s = open(t).read()
a3 = "      if (ai.kind === 'group') {"
h = """      if (ai.kind === 'atile') { const cs = ai.cells.slice(0, wrong ? ai.n - 1 : ai.n); for (const k of cs) await pg.click(`[data-at="${k}"]`); await pg.click('#agk'); await pg.waitForTimeout(60); continue; }
"""
s = s.replace(a3, h + a3, 1)
open(t, 'w').write(s)
print('ok')
