// PROOF (PROMPT seat 4, B7 step 2): one door, one ladder. Nothing a child had is lost, and no old door is left.
// 1. Every row of docs/kriah/ONE-LADDER.md names a new home, and every piece of code that home names (`placePage()`, `S.sys.mix`,
//    `room('library')`, `['race','One-minute race']`, a file) really exists in kriah-site/public.
// 2. The old practice door is gone: no "Extra practice" anywhere in the site, no route to it.
// 3. The grown-up page has no second door to a Warm-up Garden game (Catch, Build, Which picture?, the listening game, the race, Trace it):
//    each lives in the Garden only, and every Garden game has its handler in app.js.
//   node kriah-site/tests/check-onedoor.js
const fs = require('fs'), path = require('path');
const pub = path.join(__dirname, '../public'), ladder = path.join(__dirname, '../../docs/kriah/ONE-LADDER.md');
let bad = 0; const ok = (c, m) => { if (!c || process.env.VERBOSE) console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; };
const js = fs.readdirSync(pub).filter(f => f.endsWith('.js')), all = js.map(f => fs.readFileSync(path.join(pub, f), 'utf8')).join('\n');
const app = fs.readFileSync(path.join(pub, 'app.js'), 'utf8'), gate = fs.readFileSync(path.join(pub, 'gate.js'), 'utf8');

// 1. ONE-LADDER: every row has a home, and the code it names exists
const rows = fs.readFileSync(ladder, 'utf8').split('\n').filter(l => /^\|/.test(l)).slice(2).map(l => l.split('|').slice(1, -1).map(c => c.trim()));
ok(rows.length >= 15, `ONE-LADDER has its rows (${rows.length})`);
let names = 0;
rows.forEach(([old, , home, state]) => {
  ok(home && home.length > 8 && state, `"${old.slice(0, 50)}": has a new home and a state`);
  (home.match(/`[^`]+`/g) || []).map(t => t.slice(1, -1)).forEach(t => {
    let found;
    if (/\.(js|md|html|css)$/.test(t)) found = fs.existsSync(path.join(pub, t)) || fs.existsSync(path.join(__dirname, '../..', t));
    else if (/^\[/.test(t)) found = all.includes(t.slice(1, -1));                       // a literal piece of code, e.g. the Garden dock entry
    else if (/:/.test(t)) found = all.includes(t.split(/[<:]/)[0] + ':');                 // an id family, e.g. ch:0, PS:<pasuk>, check:chumash
    else { const n = t.replace(/\(.*$/, '').split('.').pop(); found = new RegExp('\\b' + n + '\\b').test(all); }   // fix(), S.sys.mix, room('library')
    names++; ok(found, `"${old.slice(0, 40)}": its home \`${t}\` exists in the site`);
  });
});
ok(names >= 10, `the homes name real code (${names} names checked)`);

// 2. the old practice door is gone
ok(!/Extra practice/i.test(all.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, '')), 'no "Extra practice" door or line left in the site');
ok(!/data-go="(practice|extra|today)"[^>]*>\s*(Today's practice|Extra)/i.test(all), 'no button opens the old practice');

// 3. the grown-up page: no second door to a Garden game; every Garden game has its handler
const home = (app.match(/<button class="gold" data-go="lesson">Today's lesson<\/button>[^`]*`/) || [''])[0];
ok(home, "the grown-up page's buttons are found (Today's lesson, gold)");
const GAMES = ['catch', 'build', 'pegs', 'listen', 'race', 'trace'];
GAMES.forEach(g => ok(!new RegExp(`data-go="${g}"`).test(home), `the grown-up page has no second door to the Garden's ${g}`));
const dock = (gate.match(/aria-label="Games">\$\{\[([^\n]*?)\]\.map/) || gate.match(/const GAMES = \[([^\n]*?)\];/) || [, ''])[1];   // the plaques, or (HOS-1218-14) the ring's list
GAMES.forEach(g => ok(dock.includes(`['${g}',`), `the Warm-up Garden has ${g}`));
const onGo = (app.match(/Gate\.garden\(\{[^\n]*?onGo:g=>\{([^\n]*)/) || [, ''])[1];
GAMES.filter(g => g !== 'pegs').forEach(g => ok(onGo.includes(`g==='${g}'`), `the Garden's ${g} has its handler in app.js`));
ok(/else pegsPage\(\)/.test(onGo), "the Garden's Which picture? has its handler in app.js");

// HOS-1218-5 (icons stay still): an animation name is defined once. A second @keyframes with the same name silently replaces the
// first everywhere (the breathing lantern's 0.7-1.15 once made the General grow and shrink).
{ const css = fs.readFileSync(path.join(pub, 'site.css'), 'utf8') + '\n' + all, seen = {}, twice = [];
  for (const m of css.matchAll(/@keyframes\s+([\w-]+)/g)) { if (seen[m[1]]) twice.push(m[1]); seen[m[1]] = 1; }
  ok(!twice.length, 'every animation name is defined once (' + (twice.join(', ') || Object.keys(seen).length + ' names') + ')'); }

console.log(bad ? bad + ' FAILED' : 'one door, one ladder: every old feature has its home, no old door left');
process.exit(bad ? 1 : 0);
