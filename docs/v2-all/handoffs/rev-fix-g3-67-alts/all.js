// every grammar lesson: accepted orders (alt/alt2) that cannot be built from the tiles he gets (pv.js wbuild: low lowers tile 0, line capitalizes word 0 only when low)
const fs = require('fs'), path = require('path'), R = process.argv[2], D = R + '/v2/app/grammar';
const gu = fs.readFileSync(D + '/gr-unit.js', 'utf8');
const NAMES = eval(gu.match(/NAMES *= *(\/[^\n]*?\/[a-z]*)[,;]/)[1]);
const WTOK = eval(fs.readFileSync(R + '/v2/app/stage/pv.js', 'utf8').match(/PV\.WTOK *= *(\/[^\n]*?\/[a-z]*)[,;]/)[1]);
const cap = w => w.charAt(0).toUpperCase() + w.slice(1);
let total = 0, dead = 0, files = 0; const out = [];
for (const f of fs.readdirSync(D).filter(f => /^g\d-\d+\.js$/.test(f))) {
  let C = null; const items = [];
  const anyf = new Proxy({}, { get: (t, k) => k === 'build' ? ((n, say, why, extra, o) => { const it = Object.assign({ n, extra: extra || [], low: !NAMES.test(String(n).split(' ')[0]) }, o || {}); items.push(it); return it; }) : function () { return {}; } });
  try { new Function('GR', 'GRU', 'PV', 'STAGE', fs.readFileSync(path.join(D, f), 'utf8'))(anyf, c => { C = c; }, {}, {}); } catch (e) { out.push(f + ' LOAD ' + e.message.slice(0, 60)); continue; }
  if (!C) continue; files++;
  for (const it of items) {
    const alts = [].concat(C.alt && C.alt[it.n] || [], C.alt2 && C.alt2[it.n] || [], it.alt || []);
    const wt = String(it.n).match(WTOK); if (!wt) continue; const tiles = wt.slice(); if (it.low) tiles[0] = tiles[0].toLowerCase();
    const pool = tiles.concat(it.extra || []);
    const can = s => { const w = String(s).match(WTOK) || []; const p = pool.slice();
      for (let k = 0; k < w.length; k++) { const j = p.findIndex(t => (it.low && k === 0 ? cap(t) : t) === w[k]); if (j < 0) return false; p.splice(j, 1); } return p.length >= 0; };
    for (const a of alts) { total++; if (!can(a)) { dead++; out.push(f.replace('.js', '') + ': ' + JSON.stringify(it.n) + ' -> ' + JSON.stringify(a)); } }
  }
}
console.log(out.join('\n')); console.log('lessons', files, 'accepted orders', total, 'cannot be built', dead);
