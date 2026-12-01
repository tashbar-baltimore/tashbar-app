/* Builds MORNING EXPRESS (docs/games/morning-express-design.md) into web/games/morning-express/, served by the site at /games/morning-express/ (web/games/build-games.js).
     cd tools/midbar-3d && npm install       (once: esbuild and three.js; this game uses Midbar 3D's exact versions, one install for both)
     node tools/morning-express/build.js     bundles src/ (three.js inside) into web/games/morning-express/game.js and copies what the game needs
     node tools/morning-express/build.js --preview <dir>   also writes a stand-alone preview to <dir>/index.html: it opens from a plain file,
                                             with a pretend app that answers as a made-up boy (no real data, nothing saved)
   learn.js is COPIED from web/games/midbar-dash/ (one memory engine; tests/lib/morningexpress.js checks it stays identical); data.js is this game's line pack. */
'use strict';
const fs = require('fs'), path = require('path');
const HERE = __dirname, ROOT = path.join(HERE, '..', '..'), OUT = path.join(ROOT, 'web', 'games', 'morning-express'), DASH = path.join(ROOT, 'web', 'games', 'midbar-dash');
const MOD = path.join(ROOT, 'tools', 'midbar-3d', 'node_modules'), SHARED = ['art.js', 'audio.js'].map((f) => path.join(ROOT, 'tools', 'midbar-3d', 'src', f));
/* the fingerprint of everything that goes into game.js (this game's source, the shared Midbar 3D modules, the tool versions) */
function srcHash() { const h = require('crypto').createHash('sha256'), d = path.join(HERE, 'src'); fs.readdirSync(d).sort().forEach((f) => h.update(f).update(fs.readFileSync(path.join(d, f))));
  SHARED.forEach((f) => h.update(fs.readFileSync(f))); h.update(fs.readFileSync(path.join(ROOT, 'tools', 'midbar-3d', 'package.json'))); return h.digest('hex').slice(0, 16); }
module.exports = { srcHash };
if (require.main !== module) return;
let esbuild; try { esbuild = require(path.join(MOD, 'esbuild')); } catch (e) { console.error('Run "npm install" in tools/midbar-3d first.'); process.exit(1); }
const three = require(path.join(MOD, 'three', 'package.json')).version;

fs.mkdirSync(path.join(OUT, 'vendor'), { recursive: true });
esbuild.buildSync({ entryPoints: [path.join(HERE, 'src', 'main.js')], bundle: true, minify: true, format: 'iife', target: ['chrome87', 'safari14'], legalComments: 'none', nodePaths: [MOD],
  outfile: path.join(OUT, 'game.js'), banner: { js: '/* Morning Express, built by tools/morning-express/build.js from tools/morning-express/src (do not edit here). Includes three.js ' + three + ' (MIT, vendor/three-LICENSE.txt). src:' + srcHash() + ' */' } });
fs.copyFileSync(path.join(HERE, 'src', 'index.html'), path.join(OUT, 'index.html'));
fs.copyFileSync(path.join(HERE, 'data.js'), path.join(OUT, 'data.js'));
fs.copyFileSync(path.join(DASH, 'learn.js'), path.join(OUT, 'learn.js'));
['frank-ruhl-libre-hebrew-700.woff2', 'frank-ruhl-libre-OFL.txt'].forEach((f) => fs.copyFileSync(path.join(DASH, 'vendor', f), path.join(OUT, 'vendor', f)));
fs.writeFileSync(path.join(OUT, 'vendor', 'three-LICENSE.txt'), 'three.js ' + three + ' (https://threejs.org), bundled inside game.js.\n\n' + fs.readFileSync(path.join(MOD, 'three', 'LICENSE'), 'utf8'));
console.log('web/games/morning-express: game.js ' + Math.round(fs.statSync(path.join(OUT, 'game.js')).size / 1024) + ' KB');

const pi = process.argv.indexOf('--preview');
if (pi > 0) {
  const dir = path.resolve(process.argv[pi + 1] || path.join(HERE, 'preview')); fs.mkdirSync(path.join(dir, 'vendor'), { recursive: true });
  const kit = require(path.join(ROOT, 'web', 'games', 'build-games.js')).kitJs();
  /* the pretend app: a made-up boy starting fresh; nothing saved outside this page; English lines are not spoken */
  const fake = `(function(){ var boy={v:1,lv:{}};
  function reply(m){ m.dash=1; setTimeout(function(){ window.MX_IN(m); },0); }
  window.MX_FAKE=function(m){ if(m.t==='hello') reply({t:'init',p:boy,test:true,sound:true,reduce:/reduce/.test(location.search),focus:/calm/.test(location.search)});
    else if(m.t==='pics') m.names.forEach(function(n){ reply({t:'pic',name:n,buf:null}); });
    else if(m.t==='clips') m.names.forEach(function(n){ reply({t:'clip',name:n,buf:null}); });
    else if(m.t==='save') window.__saved=m.p; else if(m.t==='say') reply({t:'spoke',id:m.id}); }; })();`;
  let html = fs.readFileSync(path.join(OUT, 'index.html'), 'utf8').replace(/\?v=__V__/g, '').replace('<script src="kit.js"></script>', '<script src="fake.js"></script>\n<script src="kit.js"></script>');
  html = html.replace('url(vendor/frank-ruhl-libre-hebrew-700.woff2)', 'url(data:font/woff2;base64,' + fs.readFileSync(path.join(OUT, 'vendor', 'frank-ruhl-libre-hebrew-700.woff2')).toString('base64') + ')');
  fs.writeFileSync(path.join(dir, 'index.html'), html); fs.writeFileSync(path.join(dir, 'fake.js'), fake); fs.writeFileSync(path.join(dir, 'kit.js'), kit);
  ['game.js', 'data.js', 'learn.js', 'vendor/frank-ruhl-libre-OFL.txt', 'vendor/three-LICENSE.txt'].forEach((f) => fs.copyFileSync(path.join(OUT, f), path.join(dir, f)));
  console.log('preview: ' + path.join(dir, 'index.html'));
}
