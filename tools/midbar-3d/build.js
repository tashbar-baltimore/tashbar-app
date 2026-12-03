/* Builds MIDBAR DASH 3D (docs/games/midbar-3d.md) into web/games/midbar-3d/, which the site serves at /games/midbar-3d/ (web/games/build-games.js).
     cd tools/midbar-3d && npm install      (once: esbuild and three.js, exact versions in package.json)
     node tools/midbar-3d/build.js          bundles src/ (three.js inside) into web/games/midbar-3d/game.js and copies everything the game needs
     node tools/midbar-3d/build.js --preview <dir>   also writes a stand-alone preview to <dir>/index.html: it opens from a plain file, with the
                                            library pictures packed in and a pretend app that answers as a made-up boy (no real data, nothing saved)
   data.js and learn.js are COPIED from web/games/midbar-dash/ (one learning engine; tests/lib/midbar3d.js checks they stay identical). */
'use strict';
const fs = require('fs'), path = require('path');
const HERE = __dirname, ROOT = path.join(HERE, '..', '..'), OUT = path.join(ROOT, 'web', 'games', 'midbar-3d'), DASH = path.join(ROOT, 'web', 'games', 'midbar-dash');
/* the source's fingerprint goes into game.js, so the tests know the built copy is up to date (tests/lib/midbar3d.js srcHash) */
function srcHash() { const h = require('crypto').createHash('sha256'), d = path.join(HERE, 'src'); fs.readdirSync(d).sort().forEach((f) => h.update(f).update(fs.readFileSync(path.join(d, f)))); h.update(fs.readFileSync(path.join(HERE, 'package.json'))); return h.digest('hex').slice(0, 16); }
module.exports = { srcHash };
if (require.main !== module) return;
let esbuild; try { esbuild = require(path.join(HERE, 'node_modules', 'esbuild')); } catch (e) { console.error('Run "npm install" in tools/midbar-3d first.'); process.exit(1); }
const three = require(path.join(HERE, 'node_modules', 'three', 'package.json')).version;

fs.mkdirSync(path.join(OUT, 'vendor'), { recursive: true });
esbuild.buildSync({ entryPoints: [path.join(HERE, 'src', 'main.js')], bundle: true, minify: true, format: 'iife', target: ['chrome87', 'safari14'], legalComments: 'none',
  outfile: path.join(OUT, 'game.js'), banner: { js: '/* Midbar Dash 3D, built by tools/midbar-3d/build.js from tools/midbar-3d/src (do not edit here). Includes three.js ' + three + ' (MIT, vendor/three-LICENSE.txt). src:' + srcHash() + ' */' } });
fs.copyFileSync(path.join(HERE, 'src', 'index.html'), path.join(OUT, 'index.html'));
['data.js', 'learn.js'].forEach((f) => fs.copyFileSync(path.join(DASH, f), path.join(OUT, f)));
['frank-ruhl-libre-hebrew-700.woff2', 'frank-ruhl-libre-OFL.txt'].forEach((f) => fs.copyFileSync(path.join(DASH, 'vendor', f), path.join(OUT, 'vendor', f)));
fs.writeFileSync(path.join(OUT, 'vendor', 'three-LICENSE.txt'), 'three.js ' + three + ' (https://threejs.org), bundled inside game.js.\n\n' + fs.readFileSync(path.join(HERE, 'node_modules', 'three', 'LICENSE'), 'utf8'));
console.log('web/games/midbar-3d: game.js ' + Math.round(fs.statSync(path.join(OUT, 'game.js')).size / 1024) + ' KB');

const pi = process.argv.indexOf('--preview');
if (pi > 0) {
  const dir = path.resolve(process.argv[pi + 1] || path.join(HERE, 'preview')); fs.mkdirSync(path.join(dir, 'vendor'), { recursive: true });
  const kit = require(path.join(ROOT, 'web', 'games', 'build-games.js')).kitJs(), D = require(path.join(OUT, 'data.js'));
  /* every library picture the 3D game can ask for */
  const want = Object.keys(D.art).filter((b) => /^dash-(run|moves|ride|camel|plaques|door-rooms|zeidy|stars|w\d|path|bridge-path|props|great-gate|open-w|fx|treasure|palace|chest-sheet|fortress-story|wall-(stone|red|wood)|gazelle|critters|birds|hawk)/.test(b) && !/^dash-w\db-(near|sky)|-near$|-sky-noon/.test(b)), art = {};
  want.forEach((b) => { const n = D.art[b] === 1 ? [b] : Array.from({ length: D.art[b] }, (_, i) => b + '-' + (i + 1)); n.forEach((x) => { const f = path.join(ROOT, 'art', 'pics', x + '.webp'); if (fs.existsSync(f)) art[x] = fs.readFileSync(f).toString('base64'); }); });
  /* the sounds a boy hears: the rebbe's recorded clips for every world that is ready, and the shared sound library the game uses (art/sounds) */
  const snd = {}, names = [].concat.apply([], D.worlds.filter((w) => D.clipsReady[w.id]).map((w) => D.clipsFor(w.id)));
  const lib = /'(sfx-[a-z0-9-]+)'/g, au = fs.readFileSync(path.join(HERE, 'src', 'audio.js'), 'utf8'); let m; while ((m = lib.exec(au))) names.push(m[1]);
  names.forEach((n) => { const f = path.join(ROOT, 'art', 'sounds', n + '.mp3'); if (!snd[n] && fs.existsSync(f)) snd[n] = fs.readFileSync(f).toString('base64'); });
  fs.writeFileSync(path.join(dir, 'assets.js'), 'window.MD3_ASSETS=' + JSON.stringify(art) + ';\nwindow.MD3_SOUNDS=' + JSON.stringify(snd) + ';\n');
  /* the pretend app: a made-up boy with every level open; pictures from assets.js; saves kept only in this page */
  const fake = `(function(){ var boy={v:1,pl:1,rn:'ari',r0:'ari',lv:{}}; window.MD_DATA_PREVIEW=1;
  function reply(m){ m.dash=1; window.postMessage(m,'*'); }
  function buf(b64){ var s=atob(b64),u=new Uint8Array(s.length); for(var i=0;i<s.length;i++) u[i]=s.charCodeAt(i); return u.buffer; }
  window.MD3_FAKE=function(m){ if(m.t==='hello'){ var D=window.MD_DATA; D.worlds.forEach(function(w){ w.levels.forEach(function(l){ boy.lv[l.id]=4; }); }); reply({t:'init',p:boy,test:true,sound:true,reduce:/reduce/.test(location.search),focus:false,grade:'3',mastered:[]}); }
    else if(m.t==='pics'){ m.names.forEach(function(n){ var a=window.MD3_ASSETS[n]; setTimeout(function(){ reply({t:'pic',name:n,buf:a?buf(a):null}); },0); }); }
    else if(m.t==='clips'){ m.names.forEach(function(n){ var a=(window.MD3_SOUNDS||{})[n]; setTimeout(function(){ reply({t:'clip',name:n,buf:a?buf(a):null}); },0); }); }
    else if(m.t==='save'){ window.__saved=m.p; } else if(m.t==='say'){ setTimeout(function(){ reply({t:'spoke',id:m.id}); },600); } }; })();`;
  let html = fs.readFileSync(path.join(OUT, 'index.html'), 'utf8').replace(/\?v=__V__/g, '').replace('<script src="kit.js"></script>', '<script src="assets.js"></script>\n<script src="fake.js"></script>\n<script src="kit.js"></script>');
  html = html.replace('url(vendor/frank-ruhl-libre-hebrew-700.woff2)', 'url(data:font/woff2;base64,' + fs.readFileSync(path.join(OUT, 'vendor', 'frank-ruhl-libre-hebrew-700.woff2')).toString('base64') + ')');   /* a plain file cannot load a font file */
  fs.writeFileSync(path.join(dir, 'index.html'), html); fs.writeFileSync(path.join(dir, 'fake.js'), fake); fs.writeFileSync(path.join(dir, 'kit.js'), kit);
  ['game.js', 'data.js', 'learn.js', 'vendor/frank-ruhl-libre-hebrew-700.woff2', 'vendor/frank-ruhl-libre-OFL.txt', 'vendor/three-LICENSE.txt'].forEach((f) => fs.copyFileSync(path.join(OUT, f), path.join(dir, f)));
  console.log('preview: ' + path.join(dir, 'index.html') + ' (' + Object.keys(art).length + ' pictures, ' + Object.keys(snd).length + ' sounds, ' + Math.round(fs.statSync(path.join(dir, 'assets.js')).size / 1048576) + ' MB)');
}
