// REV-FIX-G3-67-ALTS: every build in g3-67: accepted orders buildable from the tiles he gets (pv.js wbuild rules), removed orders rejected
const fs = require('fs'), R = process.argv[2];
const gu = fs.readFileSync(R + '/v2/app/grammar/gr-unit.js', 'utf8');
const NAMES = eval(gu.match(/NAMES *= *(\/[^\n]*?\/[a-z]*)[,;]/)[1]);
const pv = fs.readFileSync(R + '/v2/app/stage/pv.js', 'utf8');
const WTOK = eval(pv.match(/PV\.WTOK *= *(\/[^\n]*?\/[a-z]*)[,;]/)[1]);
let C; const items = [];
const mk = kind => function () { return { kind, args: [...arguments] }; };
const GR = { tap: mk('tap'), pick: mk('pick'), sort: mk('sort'), who: mk('who'),
  build: (n, say, why, extra, o) => { const it = Object.assign({ kind: 'wbuild', n, extra: extra || [], low: !NAMES.test(String(n).split(' ')[0]) }, o || {}); items.push(it); return it; } };
new Function('GR', 'GRU', fs.readFileSync(R + '/v2/app/grammar/g3-67.js', 'utf8'))(GR, c => { C = c; });
const cap = w => w.charAt(0).toUpperCase() + w.slice(1);
const removed = ['Hop yesterday hid in a boot.', 'In a boot Hop hid yesterday.', 'In the sukkah we will sing later.', 'We will later sing in the sukkah.', 'Abba will later light the candles.'];
let bad = 0;
for (const it of items) {
  const wt = String(it.n).match(WTOK), tiles = wt.slice(); if (it.low) tiles[0] = tiles[0].toLowerCase();
  const pool = tiles.concat(it.extra || []);
  const alts = (C.alt[it.n] || []).concat(C.alt2 && C.alt2[it.n] || []);
  const oks = [wt.join(' ')].concat(alts.map(a => String(a).match(WTOK).join(' ')));
  const can = s => { const w = String(s).match(WTOK); const p = pool.slice();
    for (let k = 0; k < w.length; k++) { const want = w[k]; const j = p.findIndex(t => (it.low && k === 0 ? cap(t) : t) === want); if (j < 0) return false; p.splice(j, 1); } return true; };
  for (const a of [it.n].concat(alts)) if (!can(a)) { bad++; console.log('NOT BUILDABLE from his tiles:', JSON.stringify(a), 'tiles', JSON.stringify(pool), 'low', it.low); }
  for (const r of removed) if (oks.includes((r.match(WTOK) || []).join(' '))) { bad++; console.log('REMOVED order still accepted:', r); }
  // decoys: an accepted answer that uses a decoy tile?
  for (const o of oks) for (const d of it.extra || []) if (o.split(' ').includes(d) && !wt.includes(d)) { bad++; console.log('accepted order uses a decoy', o, d); }
  console.log((it.from ? 'BIG ' : '') + JSON.stringify(it.n), '| low', it.low, '| tiles', pool.join(' '), '| accepted', oks.length);
}
console.log('builds', items.length, 'problems', bad);
