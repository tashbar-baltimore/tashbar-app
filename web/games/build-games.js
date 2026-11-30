/* The games that live in their own folder on the site (MIDBAR-DASH prompt, PART 6): /games/<game>/.
   They are NOT part of the student page: the app opens one in a sealed frame only when a boy taps it, and the browser keeps it after that.
   files() gives every file of every game with its site path; build(out) writes them under <out>/games/.
   - kit.js is made from src/UiKit.html (the button kit), so a game's buttons are exactly the app's buttons.
   - __V__ in a game's index.html becomes the game's version (a hash of its files), so a new publish is fetched at once and an old one stays cached.
   Used by web/build.js (the site) and tests/lib/midbardash.js (the tests serve the same files). */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..', '..'), GAMES = __dirname;
function kitJs() {
  const t = fs.readFileSync(path.join(ROOT, 'src', 'UiKit.html'), 'utf8');
  const css = (/<style[^>]*>([\s\S]*?)<\/style>/.exec(t) || [])[1] || '', js = (/<script>([\s\S]*?)<\/script>/.exec(t) || [])[1] || '';
  if (!css || !js) throw new Error('src/UiKit.html: the kit style or script is missing');
  return '/* made from src/UiKit.html by web/games/build-games.js: the app\'s button kit */\n(function(){ var s=document.createElement("style"); s.id="tlk-css"; s.textContent=' + JSON.stringify(css) + '; document.head.appendChild(s); })();\n' + js;
}
function walk(dir, base, out) { for (const f of fs.readdirSync(dir)) { const p = path.join(dir, f), r = base ? base + '/' + f : f; if (fs.statSync(p).isDirectory()) walk(p, r, out); else out.push(r); } return out; }
function files() {
  const out = {};
  for (const g of fs.readdirSync(GAMES).filter(d => fs.statSync(path.join(GAMES, d)).isDirectory())) {
    const list = walk(path.join(GAMES, g), '', []), h = crypto.createHash('sha256'), kit = kitJs();
    list.sort().forEach(f => h.update(f).update(fs.readFileSync(path.join(GAMES, g, f)))); h.update(kit);
    const v = h.digest('hex').slice(0, 10);
    for (const f of list) { let b = fs.readFileSync(path.join(GAMES, g, f)); if (f === 'index.html') b = Buffer.from(b.toString('utf8').replace(/__V__/g, v)); out[g + '/' + f] = b; }
    out[g + '/kit.js'] = Buffer.from(kit);
    out[g + '/version.json'] = Buffer.from(JSON.stringify({ v }));
  }
  return out;
}
function build(out) { const F = files(); let n = 0, bytes = 0;
  for (const [p, b] of Object.entries(F)) { const to = path.join(out, 'games', p); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, b); n++; bytes += b.length; }
  return { files: n, bytes }; }
module.exports = { files, build, kitJs };
