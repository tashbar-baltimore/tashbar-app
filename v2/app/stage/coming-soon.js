/* v2/app/stage/coming-soon.js (seat BLEND): writes v2/app/stage/COMING-SOON.md, the built lessons whose game half says "Coming soon"
   because their game has no line for the skill yet. Run: node v2/app/stage/coming-soon.js (after mk.py). Not loaded by any page. */
const fs = require('fs'), path = require('path'), APP = path.join(__dirname, '..');
const w = { location: { pathname: '/' } }; new Function('window', 'location', fs.readFileSync(path.join(APP, 'games', 'half.js'), 'utf8'))(w, w.location);
const p = {}; new Function('window', fs.readFileSync(path.join(APP, 'stage', 'plan.js'), 'utf8'))(p);
const P = p.HALF_PLAN, M = w.HALF.map, by = {};
Object.keys(P).sort().forEach(k => { if (M[k] || P[k].game === 'none' || !fs.existsSync(path.join(APP, k + '.html'))) return; (by[P[k].game] = by[P[k].game] || []).push('| ' + k + ' | ' + P[k].skill + ' |'); });
const nm = { yard: 'The Builders’ Yard (seat 2G)', 'switch-yard': 'The Switch Yard (seat 3G)', case: 'The Case Files (seat 3G2)', 'sky-bridges': 'The Sky Bridges (seat 2G2)', snowline: 'Snowline (seat 1G)' };
let o = '# Built lessons whose game half says "Coming soon" (seat BLEND; made by `node v2/app/stage/coming-soon.js`)\n\nEach lesson below is built and passes its check, then shows its game’s picture and "Coming soon", because the game has no line for its skill yet. These are each game seat’s next lines. When a line is added (its `skill` or `also` names the code), `node v2/tests/half.js` fails until the lesson is added to HALF.map in `v2/app/games/half.js`. The test prints the up-to-date counts on every run ("Coming soon, <game>").\n';
Object.keys(by).forEach(g => { o += '\n## ' + (nm[g] || g) + ': ' + by[g].length + '\n\n| Lesson | Skill code |\n|---|---|\n' + by[g].join('\n') + '\n'; });
fs.writeFileSync(path.join(APP, 'stage', 'COMING-SOON.md'), o); console.log('COMING-SOON.md:', Object.keys(by).map(g => g + ' ' + by[g].length).join(', '));
