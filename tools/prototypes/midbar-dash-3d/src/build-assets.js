// Packs the art (copied read-only from the shared library) into assets.js as data URIs, so index.html runs from file:// with no server.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..', '..', '..'), dir = path.join(ROOT, 'art', 'pics'), out = {};   /* the shared art library, read only */
const want = ['dash-run-ari-1','dash-run-ari-2','dash-moves-ari-1','dash-moves-ari-2','dash-props-oasis-1','dash-props-oasis-2','dash-plaques-1','dash-plaques-2',
  'dash-fx-1','dash-fx-2','dash-run-dust-1','dash-run-dust-2','dash-w1-sky-1','dash-w1-sky-2','dash-w1-far-1','dash-w1-far-2','dash-w1-mid-1','dash-w1-mid-2',
  'dash-w1-dunes-1','dash-w1-dunes-2','dash-path'];
for (const n of want) out[n] = 'data:image/webp;base64,' + fs.readFileSync(path.join(dir, n + '.webp')).toString('base64');
out.font = 'data:font/woff2;base64,' + fs.readFileSync(path.join(ROOT, 'web', 'games', 'midbar-dash', 'vendor', 'frank-ruhl-libre-hebrew-700.woff2')).toString('base64');
fs.writeFileSync(path.join(__dirname, '..', 'assets.js'), 'window.HD_ART=' + JSON.stringify(out) + ';\n');
console.log('assets.js', fs.statSync(path.join(__dirname, '..', 'assets.js')).size);
