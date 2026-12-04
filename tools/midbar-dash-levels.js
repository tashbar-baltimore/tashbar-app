/* Midbar Dash on the game core (row G-K3): writes the game's levels, items and rule answers from web/games/midbar-dash/data.js into
   src/GameDash.js (between the LEVELS markers), so the server checks the same levels the boy plays. tests/lib/midbardash.js fails when it is stale.
   Run: node tools/midbar-dash-levels.js        (check only: node tools/midbar-dash-levels.js --check) */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), FILE = path.join(ROOT, 'src', 'GameDash.js');
function build() {
  const f = path.join(ROOT, 'web', 'games', 'midbar-dash', 'data.js'); delete require.cache[require.resolve(f)]; const D = require(f);
  const lv = [], bin = {}, show = {};
  D.worlds.forEach(w => w.levels.forEach(l => {
    /* a review level practises the rungs of the levels it reviews: it is named for the last of them (the ladder never goes past it) */
    const skill = l.review ? w.levels.filter(x => l.from.indexOf(x.id) >= 0).map(x => x.step).sort((a, b) => D.steps.indexOf(a) - D.steps.indexOf(b)).pop() : l.step;
    /* the items a run on this level may ask: its own and every earlier rung's (the game's own rule, learn.js reachable) */
    const items = D.order.filter(id => D.steps.indexOf(D.items[id].step) <= D.steps.indexOf(skill));
    if (!items.length) throw new Error(l.id + ' has no items');
    lv.push([l.id, l.title, w.id, skill]);
  }));
  D.order.forEach(id => { const it = D.items[id]; if (it.kind === 'rule') bin[id] = it.bin; show[id] = String(it.he || it.name || id).slice(0, 40); });
  return { lv, ladder: D.steps, order: D.order, steps: D.order.map(id => D.steps.indexOf(D.items[id].step)), bin, show, ready: D.clipsReady, chapters: D.worlds.map(w => [w.id, w.name]) };
}
function text() { return '/* LEVELS (made by tools/midbar-dash-levels.js from web/games/midbar-dash/data.js; do not edit by hand) */\nvar DASH_LV = ' + JSON.stringify(build()) + ';\n/* LEVELS END */'; }
function fresh() { const s = fs.readFileSync(FILE, 'utf8'), a = s.indexOf('/* LEVELS ('), b = s.indexOf('/* LEVELS END */'); return a >= 0 && b > a ? s.slice(0, a) + text() + s.slice(b + '/* LEVELS END */'.length) : null; }
/* the app door (src/MidbarDash.html) gets the same level list, for the "Practice game" door on a kriyah lesson's Done screen */
const DOOR = path.join(ROOT, 'src', 'MidbarDash.html');
function freshDoor() { const s = fs.readFileSync(DOOR, 'utf8'), A0 = '/* DASH LEVELS */', B0 = '/* DASH LEVELS END */', a = s.indexOf(A0), b = s.indexOf(B0);
  return a >= 0 && b > a ? s.slice(0, a) + A0 + 'window.TL_DASH_LV=' + JSON.stringify(build().lv) + ';' + s.slice(b) : null; }
module.exports = { build, fresh, freshDoor, FILE, DOOR };
if (require.main === module) {
  const out = fresh(), door = freshDoor(); if (out == null || door == null) { console.log('src/GameDash.js or src/MidbarDash.html has no LEVELS markers'); process.exit(1); }
  if (process.argv.includes('--check')) { const ok = out === fs.readFileSync(FILE, 'utf8') && door === fs.readFileSync(DOOR, 'utf8'); console.log(ok ? 'up to date' : 'STALE: run node tools/midbar-dash-levels.js'); process.exit(ok ? 0 : 1); }
  fs.writeFileSync(FILE, out); fs.writeFileSync(DOOR, door); console.log('wrote src/GameDash.js and src/MidbarDash.html');
}
