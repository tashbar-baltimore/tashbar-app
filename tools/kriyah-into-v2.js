/* The copy step (docs/kriah/INTO-2.0.md section 4, step 5): Kriyah Kingdom into Tashbar Learning 2.0, ONE copy of the code.
   Kriyah Kingdom's own source (kriah-site/public, branch claude/kriyah-system) stays the one place it is built; this copies it into
   v2/app/kriyah/ unchanged except for where its files are served in 2.0. Never edit v2/app/kriyah/ by hand: change the kingdom, then run
     node tools/kriyah-into-v2.js <path to a kriah-site folder>      (default: ./kriah-site)
   - its pictures and sounds live once in art/ (art/README.md): 'art/<file>' becomes '/pics/<file>', 'sfx/<file>' becomes '/sounds/<file>',
     and v2/app/kriyah/art.json names each file it uses, so v2/build.js copies just those from art/ (nothing is copied into v2/);
   - three.js is 2.0's own copy (v2/app/lib, the same version);
   - inside 2.0 it runs in school mode (?from=v2: store.js SchoolStore; the host is v2/app/royal/kriyah.js, the record src/V2Kriyah.js). */
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), SRC = path.resolve(process.argv[2] || path.join(R, 'kriah-site')), PUB = path.join(SRC, 'public'), OUT = path.join(R, 'v2', 'app', 'kriyah');
if (!fs.existsSync(path.join(PUB, 'store.js'))) { console.error('No kriah-site/public/store.js under ' + SRC); process.exit(1); }
if (!/SchoolStore/.test(fs.readFileSync(path.join(PUB, 'store.js'), 'utf8'))) { console.error('This kingdom has no school mode (store.js SchoolStore): take it from claude/kriyah-system'); process.exit(1); }
const { used } = require(path.join(SRC, 'tools', 'site-art.js'));   // the library files the kingdom uses (copies nothing when required)
const LIB = path.join(R, 'art'), list = [];
for (const f of [...new Set(used)].sort()) {
  if (fs.existsSync(path.join(LIB, 'pics', f))) list.push('/pics/' + f); else if (fs.existsSync(path.join(LIB, 'sounds', f))) list.push('/sounds/' + f); }
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
let n = 0;
for (const f of fs.readdirSync(PUB).sort()) {
  const p = path.join(PUB, f); if (fs.statSync(p).isDirectory() || f.startsWith('.') || f === 'config.js') continue;   // art/, sfx/, lib/: served by 2.0; config.js: no Firebase in school mode
  let t = fs.readFileSync(p, 'utf8');
  if (/\.(js|css|html|json)$/.test(f)) t = t.replace(/(['"(`])art\//g, '$1/pics/').replace(/(['"(`])sfx\//g, '$1/sounds/').replace(/\.\/lib\/three\.module\.min\.js/g, '../lib/three.module.min.js');
  fs.writeFileSync(path.join(OUT, f), t); n++;
}
fs.writeFileSync(path.join(OUT, 'config.js'), '/* Kriyah Kingdom inside 2.0: no Firebase; the 2.0 page keeps his record (src/V2Kriyah.js). */\nwindow.KRIAH_FIREBASE = null;\n');
fs.writeFileSync(path.join(OUT, 'art.json'), JSON.stringify({ note: 'made by tools/kriyah-into-v2.js: the library files Kriyah Kingdom uses (v2/build.js copies them)', files: list }, null, 1) + '\n');
fs.writeFileSync(path.join(OUT, 'README.md'), '# Kriyah Kingdom in 2.0 (a copy: never edit here)\n\nMade by `node tools/kriyah-into-v2.js` from `kriah-site/public` on branch `claude/kriyah-system`. Change the kingdom there, then run it again. Plan: `docs/kriah/INTO-2.0.md` section 4.\n');
console.log('Kriyah Kingdom copied into v2/app/kriyah: ' + n + ' files, ' + list.length + ' library files named in art.json');
