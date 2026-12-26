const path = require('path'), fs = require('fs'), vm = require('vm'); const R = process.argv[2];
const { createRuntime } = require(R + '/server/runtime.js'); const pr = createRuntime({ store: { books: {}, props: {} } }); const L = JSON.parse(vm.runInContext('JSON.stringify(V2_LADDER)', pr.ctx));
const w = { location: { pathname: '/' } }; new Function('window', 'location', fs.readFileSync(path.join(R, 'v2/app/games/half.js'), 'utf8'))(w, w.location); const HALF = (w.HALF && w.HALF.map) || {};
const out = []; L.forEach((sub) => sub.rungs.filter((r) => r.g <= 1).forEach((r) => { const pg = String(r.p || r.k || "").replace(/^\//, '').replace(/\.html$/, ''); const h = HALF[pg]; out.push({ sub: sub.key, g: r.g, pg, game: h ? h.game + (h.page ? ' · ' + h.page : '') : '(no game)', gname: h && h.name }); }));
const by = {}; out.forEach((o) => { const k = o.game; (by[k] = by[k] || { n: 0, g: new Set(), subs: new Set(), pages: [] }); by[k].n++; by[k].g.add(o.g ? 'G1' : 'K'); by[k].subs.add(o.sub); by[k].pages.push(o.pg); });
console.log('K/G1 rungs', out.length, '| K', out.filter((o) => !o.g).length, 'G1', out.filter((o) => o.g === 1).length);
Object.entries(by).sort((a, b) => b[1].n - a[1].n).forEach(([k, v]) => console.log(String(v.n).padStart(3), [...v.g].join('+').padEnd(5), [...v.subs].join(',').padEnd(18), k, '|', v.pages.slice(0, 4).join(' ')));
fs.writeFileSync(process.argv[3], JSON.stringify(out, null, 0));
