/* Builds the World 1 look samples (Game Kit plan, Phase 1) into a stand-alone folder: index.html (?look=A or ?look=B), sample.js, assets.js.
     node tools/game-kit/sample/build.js <out dir>
   Uses esbuild and three.js from tools/midbar-3d/node_modules (run "npm install" there once). Pictures from art/pics are packed in. */
'use strict';
const fs = require('fs'), path = require('path');
const HERE = __dirname, ROOT = path.join(HERE, '..', '..', '..'), NM = path.join(ROOT, 'tools', 'midbar-3d', 'node_modules');
const out = path.resolve(process.argv[2] || path.join(HERE, 'out')); fs.mkdirSync(out, { recursive: true });
require(path.join(NM, 'esbuild')).buildSync({ entryPoints: [path.join(HERE, 'src', 'sample.js')], bundle: true, minify: true, format: 'iife', target: ['chrome87', 'safari14'], legalComments: 'none',
  nodePaths: [NM], outfile: path.join(out, 'sample.js') });
const PICS = ['dash-w1-sky', 'dash-w1-far', 'dash-w1-dunes', 'dash-w1-mid', 'dash-w1-near', 'dash-props-oasis', 'dash-wall-stone', 'dash-plaques', 'dash-door-rooms', 'dash-run-ari', 'dash-path'], art = {};
PICS.forEach((b) => [b, b + '-1', b + '-2'].forEach((n) => { const f = path.join(ROOT, 'art', 'pics', n + '.webp'); if (fs.existsSync(f)) art[n] = fs.readFileSync(f).toString('base64'); }));
fs.writeFileSync(path.join(out, 'assets.js'), 'window.KIT_ASSETS=' + JSON.stringify(art) + ';\n');
const font = 'data:font/woff2;base64,' + fs.readFileSync(path.join(ROOT, 'web', 'games', 'midbar-dash', 'vendor', 'frank-ruhl-libre-hebrew-700.woff2')).toString('base64');
fs.writeFileSync(path.join(out, 'index.html'), fs.readFileSync(path.join(HERE, 'src', 'index.html'), 'utf8').replace('__FONT__', font));
console.log('samples: ' + out + ' (' + Object.keys(art).length + ' pictures)');
