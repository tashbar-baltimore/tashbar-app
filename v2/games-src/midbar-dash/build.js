/* MIDBAR DASH in 2.0 (HoS 2026-12-15: "Start rebuilding the midbar dash"; "our best games should be rebuilt in 2.0").
   Source here (v2/games-src/midbar-dash/), built game in v2/app/games/midbar-dash/ (the 2.0 site serves it at /games/midbar-dash/).
     cd v2/games-src/midbar-dash && npm install --ignore-scripts     (once: esbuild and three.js, exact versions in package.json)
     node v2/games-src/midbar-dash/build.js                         bundles src/ (three.js inside) and writes the game folder
   Brought from 1.0's Midbar Dash 3D (branch claude/stoic-cerf-jtr3ys, tools/midbar-3d/) on 2026-12-15: src/ unchanged on day one;
   engine/data.js and engine/learn.js are the one learning engine (content and spacing), engine/vendor/ the Hebrew font (OFL).
   The 2.0 page (index.html) is the game's host: it opens play.html in a sealed frame and answers it as 1.0's door did
   (init, pics from /pics/, clips from /sounds/, say, save). For now a made-up preview boy: nothing is saved, no money. */
'use strict';
const fs = require('fs'), path = require('path');
const HERE = __dirname, ROOT = path.join(HERE, '..', '..', '..'), OUT = path.join(ROOT, 'v2', 'app', 'games', 'midbar-dash');
let esbuild; try { esbuild = require(path.join(HERE, 'node_modules', 'esbuild')); } catch (e) { console.error('Run "npm install --ignore-scripts" in v2/games-src/midbar-dash first.'); process.exit(1); }
const three = require(path.join(HERE, 'node_modules', 'three', 'package.json')).version;
fs.mkdirSync(path.join(OUT, 'vendor'), { recursive: true });
esbuild.buildSync({ entryPoints: [path.join(HERE, 'src', 'main.js')], bundle: true, minify: true, format: 'iife', target: ['chrome87', 'safari14'], legalComments: 'none',
  outfile: path.join(OUT, 'game.js'), banner: { js: '/* Midbar Dash (2.0), built by v2/games-src/midbar-dash/build.js (do not edit here). Includes three.js ' + three + ' (MIT, vendor/three-LICENSE.txt). */' } });
['data.js', 'learn.js'].forEach((f) => fs.copyFileSync(path.join(HERE, 'engine', f), path.join(OUT, f)));
['frank-ruhl-libre-hebrew-700.woff2', 'frank-ruhl-libre-OFL.txt'].forEach((f) => fs.copyFileSync(path.join(HERE, 'engine', 'vendor', f), path.join(OUT, 'vendor', f)));
/* Andika, the round a and g (RULES 13), from the shared stage's fonts */
['andika-latin-400-normal.woff2', 'andika-latin-700-normal.woff2', 'ANDIKA-OFL.txt'].forEach((f) => fs.copyFileSync(path.join(ROOT, 'v2', 'app', 'lib', 'fonts', f), path.join(OUT, 'vendor', f)));
fs.writeFileSync(path.join(OUT, 'vendor', 'three-LICENSE.txt'), 'three.js ' + three + ' (https://threejs.org), bundled inside game.js.\n\n' + fs.readFileSync(path.join(HERE, 'node_modules', 'three', 'LICENSE'), 'utf8'));
/* the button kit, from the one kit (src/UiKit.html), so the game's buttons are the app's buttons */
const t = fs.readFileSync(path.join(ROOT, 'src', 'UiKit.html'), 'utf8'), css = (/<style[^>]*>([\s\S]*?)<\/style>/.exec(t) || [])[1], js = (/<script>([\s\S]*?)<\/script>/.exec(t) || [])[1];
if (!css || !js) throw new Error('src/UiKit.html: the kit style or script is missing');
fs.writeFileSync(path.join(OUT, 'kit.js'), '/* made from src/UiKit.html by v2/games-src/midbar-dash/build.js: the button kit */\n(function(){ var s=document.createElement("style"); s.id="tlk-css"; s.textContent=' + JSON.stringify(css) + '; document.head.appendChild(s); })();\n' + js);
/* the game page (sealed frame) */
fs.writeFileSync(path.join(OUT, 'play.html'), fs.readFileSync(path.join(HERE, 'src', 'index.html'), 'utf8').replace(/\?v=__V__/g, ''));
/* every library picture the game can ask for, written out as /pics/<file> so the 2.0 build copies each one from art/ */
const D = require(path.join(OUT, 'data.js')), pics = [];
Object.keys(D.art).filter((b) => /^game-tex-|^dash-treasure|^dash-(run|turn|act|moves|ride|camel|plaques|door-rooms|zeidy|stars|w\d|path|bridge-path|props|great-gate|open-w|gazelle-run|hawk-fly)/.test(b) && !/^dash-w\db-|-near$|-sky-noon/.test(b))
  .forEach((b) => (D.art[b] === 1 ? [b] : Array.from({ length: D.art[b] }, (_, i) => b + '-' + (i + 1))).forEach((x) => { if (fs.existsSync(path.join(ROOT, 'art', 'pics', x + '.webp'))) pics.push(x); }));
fs.writeFileSync(path.join(OUT, 'pics.js'), '/* made by build.js: the pictures this game uses (from the shared art library) */\nwindow.MD_PICS={\n' + pics.map((x) => JSON.stringify(x) + ':"/pics/' + x + '.webp"').join(',\n') + '\n};\n');
console.log('v2/app/games/midbar-dash: game.js ' + Math.round(fs.statSync(path.join(OUT, 'game.js')).size / 1024) + ' KB, ' + pics.length + ' pictures');
