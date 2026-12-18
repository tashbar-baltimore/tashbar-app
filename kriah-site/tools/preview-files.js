/* The HoS preview (SHIP seat): makes a folder ready for the artifact tools' publish_files and prints its file list.
   Run:  node kriah-site/tools/site-art.js && node kriah-site/tools/preview-files.js <empty folder, e.g. the scratchpad>/preview
   Then: publish_files with slug + base_version from docs/kriah/history/HANDOFF-2026-12-17.md "SHIP" (the JSON it prints is the files list; mode "replace").
   The copy saves on the device only (config.js is null), so it never touches real accounts. Nothing here is committed or served live. */
const fs = require('fs'), path = require('path');
const pub = path.join(__dirname, '../public'), dir = path.resolve(process.argv[2] || '');
if (!process.argv[2]) { console.error('give a folder: node kriah-site/tools/preview-files.js /path/to/preview'); process.exit(1); }
if (!fs.existsSync(path.join(pub, 'art'))) { console.error('run node kriah-site/tools/site-art.js first'); process.exit(1); }
fs.rmSync(dir, {recursive: true, force: true}); fs.cpSync(pub, dir, {recursive: true});
// the artifact page wants a short search line after its title; config.js stays null (device only)
const ix = path.join(dir, 'index.html');
fs.writeFileSync(ix, fs.readFileSync(ix, 'utf8').replace('<title>Kriyah Kingdom</title>', '<title>Kriyah Kingdom</title>\n<meta name="claude:search" content="A Hebrew reading game for boys, from the first Alef to reading a siddur. A boy taps his name at a royal gate, walks into a castle courtyard and reads one lesson a day while a grown-up beside him listens and taps right or what went wrong. Lands, ranks, crown jewels and a warm-up garden of games.">'));
if (/KRIAH_FIREBASE\s*=\s*\{/.test(fs.readFileSync(path.join(dir, 'config.js'), 'utf8'))) { console.error('config.js has Firebase settings: the preview must save on the device only'); process.exit(1); }
const files = []; (function walk(d) { for (const f of fs.readdirSync(d).sort()) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else files.push({as: path.relative(dir, p).split(path.sep).join('/'), path: p}); } })(dir);
if (files.length > 256) { console.error(files.length + ' files: more than one publish_files call can take (256)'); process.exit(1); }
console.log(JSON.stringify(files));
console.error(files.length + ' files ready in ' + dir);
