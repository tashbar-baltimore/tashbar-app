/* Builds the Switch Yard gate 2 sample (board row G-E3) into a folder you serve as the site root:
     node tools/game-switch/sample/build.js <out dir>      then, for example: npx http-server <out dir>   and open /index.html
   It uses the kit exactly as the app does: src/UiKit.html (buttons, sounds), src/GameKitStage.html (the world), src/GameKitPlay.html
   (the voice), three.js from web/vendor/three, the guide picture and sounds from the shared art library. Nothing is downloaded. */
'use strict';
const fs = require('fs'), path = require('path');
const HERE = __dirname, ROOT = path.join(HERE, '..', '..', '..');
const out = path.resolve(process.argv[2] || path.join(HERE, 'out'));
['', 'vendor/three', 'pics', 'sounds'].forEach((d) => fs.mkdirSync(path.join(out, d), { recursive: true }));
const kit = ['UiKit', 'GameKitStage', 'GameKitPlay'].map((f) => fs.readFileSync(path.join(ROOT, 'src', f + '.html'), 'utf8')).join('\n');
fs.writeFileSync(path.join(out, 'index.html'), fs.readFileSync(path.join(HERE, 'src', 'index.html'), 'utf8').replace('__KIT__', () => kit));
fs.copyFileSync(path.join(HERE, 'src', 'yard.js'), path.join(out, 'yard.js'));
fs.copyFileSync(path.join(ROOT, 'web', 'vendor', 'three', 'three.module.min.js'), path.join(out, 'vendor', 'three', 'three.module.min.js'));
fs.readdirSync(path.join(ROOT, 'art', 'pics')).filter((f) => /^game-(tex-|guide-flat|sky-|far-|e3-)/.test(f)).forEach((f) => fs.copyFileSync(path.join(ROOT, 'art', 'pics', f), path.join(out, 'pics', f)));   /* the painted set the kit loads from /pics/ */
fs.readdirSync(path.join(ROOT, 'art', 'sounds')).filter((f) => /^(sfx-|game-music-play)/.test(f)).forEach((f) => fs.copyFileSync(path.join(ROOT, 'art', 'sounds', f), path.join(out, 'sounds', f)));
console.log('Switch Yard sample: ' + out);
