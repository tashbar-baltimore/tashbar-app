const fs = require('fs'), D = process.argv[2] + '/v2/app/games/harbour/'; const w = {};
new Function('window', fs.readFileSync(D + 'bank.js', 'utf8'))(w); const B = w.HARBANK;
const W = ['T3', 'Q2', 'C1', 'C2', 'M1', 'M2', 'P2'];
function places(g, phone) { return [100000, 10000, 1000, 100, 10, 1].filter(p => p >= g.step && (p < 1000 || p * 2 <= g.max)).slice(phone ? -3 : -4); }
function presses(k, P) { let n = 0, r = k; for (const p of P) { n += Math.floor(r / p); r %= p; } return r ? Infinity : n; }
for (const lv of W) { const st = { n: 0, maxP: [0, 0], over20: [0, 0], unreach: [0, 0], ex: [] };
  for (let i = 0; i < 300; i++) { const it = B.item(lv, i); if (it.kind !== 'fill') continue; st.n++;
    [false, true].forEach((ph, j) => { const c = presses(it.k, places(it.g, ph)); if (c === Infinity) st.unreach[j]++; else { st.maxP[j] = Math.max(st.maxP[j], c); if (c > 20) { st.over20[j]++; if (j && st.ex.length < 2) st.ex.push(it.ans + ' (' + c + ' taps, places ' + places(it.g, ph).join('/') + ', gauge 0-' + it.g.max / 1000 + ')'); } } }); }
  console.log(lv, 'fills', st.n, '| max taps desk/phone', st.maxP.join('/'), '| >20 taps desk/phone', st.over20.join('/'), '| unreachable', st.unreach.join('/'), st.ex.length ? '| e.g. ' + st.ex.join('; ') : ''); }
