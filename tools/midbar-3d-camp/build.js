// Builds the stand-alone camp demo: node build.js <outdir>
// Packs the library pictures (art/pics, read only) as data URIs into camp-art.js, bundles three.js + the camp into camp-demo.js, writes index.html.
// Needs esbuild and three@0.160 resolvable (npm install here, or NODE_PATH pointing at a node_modules that has them).
const fs = require('fs'), path = require('path');
const esbuild = require('esbuild');
const ROOT = path.join(__dirname, '..', '..'), PICS = path.join(ROOT, 'art', 'pics');
const out = path.resolve(process.argv[2] || path.join(__dirname, 'dist'));
fs.mkdirSync(out, { recursive: true });
const names = ['dash-props-camp-1', 'dash-props-camp-2', 'dash-props-oasis-1', 'dash-props-oasis-2', 'dash-treasure-2', 'dash-fx-1', 'dash-fx-2',
  'dash-w1-sky-1', 'dash-w1-sky-2', 'dash-w6-sky-1', 'dash-w6-sky-2', 'dash-w1-far-1', 'dash-w1-far-2', 'dash-w1-dunes-1', 'dash-w1-dunes-2',
  ...['ari', 'yehuda', 'mendel', 'tzvi'].flatMap((r) => [`dash-run-${r}-1`, `dash-run-${r}-2`, `dash-moves-${r}-1`, `dash-moves-${r}-2`])];
const art = {}; for (const n of names) { const f = path.join(PICS, n + '.webp'); if (fs.existsSync(f)) art[n] = 'data:image/webp;base64,' + fs.readFileSync(f).toString('base64'); else console.warn('missing', n); }
fs.writeFileSync(path.join(out, 'camp-art.js'), 'window.CAMP_ART_DATA=' + JSON.stringify(art) + ';\n');
esbuild.buildSync({ entryPoints: [path.join(__dirname, 'src', 'demo.js')], bundle: true, minify: true, format: 'iife', outfile: path.join(out, 'camp-demo.js'), nodePaths: (process.env.NODE_PATH || '').split(path.delimiter).filter(Boolean) });
fs.copyFileSync(path.join(__dirname, 'demo.html'), path.join(out, 'index.html'));
for (const f of ['camp-art.js', 'camp-demo.js']) console.log(f, (fs.statSync(path.join(out, f)).size / 1024).toFixed(0) + ' KB');
