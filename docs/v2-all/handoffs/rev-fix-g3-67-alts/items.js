// the lesson's own build items, as the lesson file writes them (n, decoys) + its alt list
const fs = require('fs'), R = process.argv[2], f = process.argv[3]; let C; const items = [];
const mk = () => function () { return {}; };
const GR = new Proxy({}, { get: (t, k) => k === 'build' ? (n, say, why, extra, o) => { const it = { n, extra: extra || [] }; items.push(it); return it; } : mk() });
new Function('GR', 'GRU', fs.readFileSync(R + '/v2/app/grammar/' + f + '.js', 'utf8'))(GR, c => { C = c; });
const u = [...new Map(items.map(i => [i.n, i])).values()].map(i => Object.assign(i, { alt: [].concat(C.alt && C.alt[i.n] || [], C.alt2 && C.alt2[i.n] || []) }));
console.log(JSON.stringify(u));
