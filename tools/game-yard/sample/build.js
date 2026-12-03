/* Builds The Builders' Yard gate-2 sample (Games G-E5) into a stand-alone folder: index.html, assets.js (the library sounds), yard.js.
     cd tools/game-yard && npm install   (once)
     node tools/game-yard/sample/build.js <out dir>     then open <out dir>/index.html (?auto=1, ?flat=1, ?calm=1)
   The button kit (src/UiKit.html) is packed in as it is, so every button is the kit's. Nothing here is served to boys. */
'use strict';
const fs = require('fs'), path = require('path');
const HERE = __dirname, ROOT = path.join(HERE, '..', '..', '..'), NM = path.join(HERE, '..', 'node_modules');
const out = path.resolve(process.argv[2] || path.join(HERE, 'out')); fs.mkdirSync(out, { recursive: true });
require(path.join(NM, 'esbuild')).buildSync({ entryPoints: [path.join(HERE, 'src', 'yard.js')], bundle: true, minify: true, format: 'iife', target: ['chrome87', 'safari14'], legalComments: 'none', nodePaths: [NM], outfile: path.join(out, 'yard.js') });
const SOUNDS = ['game-sfx-stone-1', 'game-sfx-stone-2', 'game-sfx-stone-3', 'game-sfx-rise', 'game-sfx-soft-miss', 'game-sfx-sparkle', 'game-jingle-start'], snd = {};
SOUNDS.forEach((n) => { const f = path.join(ROOT, 'art', 'sounds', n + '.mp3'); if (fs.existsSync(f)) snd[n] = fs.readFileSync(f).toString('base64'); });
fs.writeFileSync(path.join(out, 'assets.js'), 'window.YARD_SOUNDS=' + JSON.stringify(snd) + ';\n');
const kit = fs.readFileSync(path.join(ROOT, 'src', 'UiKit.html'), 'utf8');
fs.writeFileSync(path.join(out, 'index.html'), fs.readFileSync(path.join(HERE, 'src', 'index.html'), 'utf8').replace('__UIKIT__', () => kit));
console.log('yard sample: ' + out + ' (' + Object.keys(snd).length + ' sounds)');
