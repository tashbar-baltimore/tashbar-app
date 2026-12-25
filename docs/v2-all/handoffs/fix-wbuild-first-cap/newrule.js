// FIX-WBUILD-FIRST-CAP check over every grammar lesson: with the new pv.js rule (capF), which accepted orders still cannot be built from the
// tiles, and does any decoy now make a right line (a capitals decoy at the front that the new capital would hide)?
const fs = require('fs'), path = require('path'), R = process.argv[2], RULE = process.argv[3] || 'new', D = R + '/v2/app/grammar';
const NAMES = eval(fs.readFileSync(D + '/gr-unit.js', 'utf8').match(/NAMES *= *(\/[^\n]*?\/[a-z]*)[,;]/)[1]);
const WTOK = /[A-Za-z0-9'\u2019]+|[.?!,]/g, cap = w => w.charAt(0).toUpperCase() + w.slice(1);
let dead = 0, capOnly = 0, weak = 0, total = 0, items = 0; const lines = [];
for (const f of fs.readdirSync(D).filter(f => /^g\d-\d+\.js$/.test(f))) {
  let C = null; const its = [];
  const GR = new Proxy({}, { get: (t, k) => k === 'build' ? (n, s, w, extra, o) => { const it = Object.assign({ n, extra: extra || [], low: !NAMES.test(String(n).split(' ')[0]) }, o || {}); its.push(it); return it; } : function () { return {}; } });
  try { new Function('GR', 'GRU', 'PV', 'STAGE', fs.readFileSync(path.join(D, f), 'utf8'))(GR, c => { C = c; }, {}, {}); } catch (e) { continue; }
  for (const it of its) { items++;
    const alts = [].concat(C && C.alt && C.alt[it.n] || [], C && C.alt2 && C.alt2[it.n] || [], it.alt || []);
    const wt = String(it.n).match(WTOK); const oks = [wt.join(' ')].concat(alts.map(a => String(a).match(WTOK).join(' ')));
    const capF = RULE === 'old' ? it.low : (it.low || oks.some(o => o.split(' ')[0] !== wt[0]));
    const tiles = wt.slice(); if (it.low) tiles[0] = tiles[0].toLowerCase(); const real = tiles.length, pool = tiles.concat(it.extra);
    const first = (t, k) => capF && !k ? cap(t) : t;
    // can an ok be built? (search: greedy with backtracking over equal displays)
    const build = (o) => { const w = o.split(' '); const used = new Array(pool.length).fill(false); const usesX = [];
      const rec = (k, x) => { if (k === w.length) { usesX.push(x); return true; } let any = false; for (let i = 0; i < pool.length; i++) if (!used[i] && first(pool[i], k) === w[k]) { used[i] = true; if (rec(k + 1, x || i >= real)) any = true; used[i] = false; if (any && !x) return true; } return any; };
      rec(0, false); return usesX; };
    for (const o of oks.slice(1)) { total++; const u = build(o); if (!u.length) { dead++; lines.push('DEAD ' + f + ' ' + JSON.stringify(o)); } }
    for (const o of oks) { const u = build(o); if (u.some(x => x)) { weak++; lines.push('DECOY MAKES IT RIGHT ' + f + ' ' + JSON.stringify(it.n) + ' via ' + JSON.stringify(o) + ' decoys ' + JSON.stringify(it.extra)); } }
  } }
fs.writeFileSync('/tmp/claude-0/s/181680722616/scratchpad/g367/decoy-' + RULE + '.txt', lines.filter(l => l.startsWith('DECOY')).join('\n'));
console.log('rule', RULE, 'builds', items, 'accepted orders', total, 'cannot be built', dead, 'decoy makes a right line', weak);
fs.writeFileSync('/tmp/claude-0/s/181680722616/scratchpad/g367/dead-' + RULE + '.txt', lines.filter(l => l.startsWith('DEAD')).join('\n'));
