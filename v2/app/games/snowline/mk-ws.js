/* v2/app/games/snowline/mk-ws.js: makes ws-bank.js, SNOWLINE'S WORD STUDY LEVELS (launch seat 1G, HoS 2026-12-16: "one type of game for a
   whole set of skills ... they build off each other ... each game complements the skills").
   One level per Word Study unit (v2/app/g2-words/wsN.js, Mrs. Khaver's Grade 2 book), in unit order, same skill code as the lesson.
   Every item comes from that unit's own lists, never typed here: its words (read: the voice says it, he skis the gate that says it; the two
   other gates are the closest real words from this and earlier units), its sound groups (sort: which sound or team?), its sentences (fit:
   which word fits?) and her rhymes (rhyme). The level's rule is the lesson's own words (sortHint) and its example the lesson's own (teach).
   Earlier units come back in every run (game.js pickRun). Run: node v2/app/games/snowline/mk-ws.js   (writes ws-bank.js next to it)
   BLOCK: items an answer-key review found two right gates for; they are left out. */
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, 'ws-bank.js');
const CH = (n) => 'c' + Math.min(8, Math.ceil(n / 4));   /* 4 units a slope: units 1-4 slope 1 ... units 29-30 slope 8 */
const BLOCK = {   /* 'WS3:fit:word' -> reason (answer-key review 1, 2026-12-16) */
  'WS1:fit:six': 'bad also fits', 'WS4:fit:cape': 'cap also fits', 'WS9:fit:catch': 'bring also fits', 'WS10:fit:shred': 'scrape and split also fit',
  'WS14:fit:leaf': 'bee also fits', 'WS12:fit:cry': 'lie also fits', 'WS10:fit:scratch': 'decoy reads oddly',
  'WS11:rhyme:hay': 'weigh also rhymes', 'WS12:rhyme:cry': 'tie also rhymes', 'WS12:rhyme:tie': 'try also rhymes', 'WS13:rhyme:grow': 'toe also rhymes',
  'WS6:rhyme:box': 'its word is sox', 'WS14:sort:we': 'we is plain e, no gate for it',
  'WS1:fit:if': 'reads oddly after the cold sentence (review 2)', 'WS4:fit:cap': 'cape nearly fits (review 2)', 'WS14:fit:we': 'starts the sentence: the gate would need a capital (review 2)',
  /* Level 4 answer-key check (seat 1G, 2026-12-16): a second gate also fits the sentence */
  'G4U10:fit:sickly': 'darkest also fits', 'G4U10:fit:helpful': 'hardly also fits', 'G4U11:fit:turkey': 'bird nearly fits', 'G4U12:fit:kneel': 'climb also fits',
  'G4U16:fit:ripped': 'rested also fits', 'G4U16:fit:smiled': 'jumped also fits', 'G4U17:fit:crying': 'carried also fits', 'G4U25:fit:apple': 'candle also fits',
  'G4U28:fit:sadly': 'unhappily also fits', 'G4U28:fit:happily': 'unhappily also fits',
  'G5U1:fit:shrug': 'scan also fits', 'G5U6:fit:scrawny': 'stout also fits', 'G5U7:fit:liberties': 'beliefs also fits', 'G5U8:fit:deserved': 'accepted also fits',
  'G5U14:fit:royal': 'noble also fits', 'G5U20:fit:persistence': 'assistance also fits'
};
const NOTWORD = { sox: 'not the usual spelling of socks', joe: 'a name, not a word' };   /* never a gate, never asked */
/* the skill code of each unit is the one the lesson seat wrote in the skill map (docs/v2-all/program/program.json): one code joins both halves */
const PROG = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', '..', '..', 'docs', 'v2-all', 'program', 'program.json'), 'utf8'));
const WSG = PROG.subjects.find((x) => /^Word Study/.test(x.name)).grades;
const codeOf = (g, n) => { const rows = WSG[String(g)] || [], r = rows.find((x) => x.lesson === '/g' + g + '-words/ws' + n + '.html') || rows[n - 1]; if (!r || !r.code) throw new Error('g' + g + ' ws' + n + ': no skill code in program.json'); return r.code; };
/* the mountains: Level 2 (ids WS1...), Level 4 (ids G4U1...), Level 5 (ids G5U1...): one level per unit of that level's Word Study book */
const GRADES = [2, 4, 5], units = [];
/* only units the skill map lists with a lesson page (a draft unit joins when its lesson is listed; run this again then) */
const listed = (g, n) => g === 2 || (WSG[String(g)] || []).some((x) => x.lesson === '/g' + g + '-words/ws' + n + '.html');
GRADES.forEach((g) => { const dir = path.join(__dirname, '..', '..', 'g' + g + '-words');
  for (let n = 1; n <= 40; n++) {
    const f = path.join(dir, 'ws' + n + '.js'); if (!fs.existsSync(f) || !listed(g, n)) continue;
    let U = null; const WSU = (u) => { U = u; }; new Function('WSU', fs.readFileSync(f, 'utf8'))(WSU); units.push({ g, n, U });
  } });
/* words that sound the same are never two gates of one "which gate says it?" (review rule: no two read gates sound the same) */
const HOMO = [['medal','metal','meddle'],['desert','dessert'],['pedal','peddle'],['there','their','they\u2019re'],['your','you\u2019re'],['its','it\u2019s'],['wheel','we\u2019ll'],['heed','he\u2019d'],['weave','we\u2019ve'],['aisle','I\u2019ll'],['to','too','two'],['there','their'],['knew','new'],['know','no'],['right','write'],['hear','here'],['see','sea'],['son','sun'],['won','one'],['eight','ate'],['for','four'],['by','buy'],['blue','blew'],['road','rode','rowed'],['meet','meat'],['week','weak'],['pair','pear'],['plane','plain'],['tail','tale'],['mail','male'],['sail','sale'],['wait','weight'],['way','weigh'],['hole','whole'],['flour','flower'],['peace','piece'],['break','brake'],['steal','steel'],['bear','bare'],['dear','deer'],['hair','hare'],['made','maid'],['night','knight'],['not','knot'],['wood','would'],['threw','through'],['cent','scent','sent'],['nose','knows'],['rain','reign','rein'],['sore','soar'],['stair','stare'],['toe','tow'],['waste','waist'],['wear','where','ware'],['which','witch'],['weather','whether'],['ant','aunt'],['berry','bury'],['board','bored'],['cell','sell'],['chews','choose'],['feat','feet'],['flea','flee'],['grown','groan'],['heal','heel'],['hour','our'],['knead','need'],['loan','lone'],['missed','mist'],['pail','pale'],['pain','pane'],['passed','past'],['peak','peek'],['poor','pour'],['real','reel'],['role','roll'],['scene','seen'],['seam','seem'],['sew','so','sow'],['stake','steak'],['tide','tied'],['whine','wine'],['sight','site'],['dew','due','do'],['die','dye'],['fair','fare'],['hall','haul'],['high','hi'],['inn','in'],['mane','main'],['pause','paws'],['rap','wrap'],['sole','soul'],['some','sum'],['tea','tee'],['throne','thrown'],['ring','wring'],['be','bee'],['beet','beat'],['creak','creek'],['flew','flu'],['great','grate'],['heard','herd'],['lie','lye'],['oar','or','ore'],['plum','plumb'],['rays','raise'],['read','reed'],['red','read'],['rose','rows'],['side','sighed'],['tense','tents'],['wail','whale'],['we','wee'],['ball','bawl'],['course','coarse'],['guessed','guest'],['pedal','peddle'],['medal','meddle'],['bread','bred'],['days','daze'],['close','clothes'],['gate','gait'],['higher','hire'],['morning','mourning'],['prays','praise'],['rung','wrung'],['mussel','muscle'],['vain','vane','vein'],['wade','weighed'],['bolder','boulder'],['wheel','weal'],['allowed','aloud'],['ceiling','sealing'],['cereal','serial'],['cheap','cheep'],['chili','chilly'],['hay','hey'],['hymn','him'],['isle','aisle'],['jeans','genes'],['pole','poll'],['seas','sees','seize'],['tacks','tax'],['tow','toe'],['urn','earn'],['yoke','yolk'],['lead','led'],['loot','lute'],['moose','mousse'],['nun','none'],['pact','packed'],['root','route'],['rote','wrote'],['sweet','suite'],['wax','whacks'],['bald','bawled'],['band','banned'],['find','fined'],['mind','mined'],['tide','tied'],['patience','patients'],['prince','prints'],['presence','presents'],['guessed','guest']];
const SAME = {}; HOMO.forEach((g) => g.forEach((w) => { SAME[w] = (SAME[w] || []).concat(g.filter((x) => x !== w)); }));
const clean = (w) => { const t = String(w).trim().replace(/'/g, '\u2019');   /* plain words, and contractions with their apostrophe (Level 5 Unit 9: doesn’t, I’ve) */
  const x = /^[a-z]+$/i.test(t) || /^[a-z]+\u2019[a-z]+$/i.test(t) ? (/^I(\u2019|$)/.test(t) ? 'I' + t.slice(1).toLowerCase() : t.toLowerCase()) : ''; return NOTWORD[x] ? '' : x; };
const gate = (t) => String(t).replace(/, | or /g, '/');   /* a sound group on a ski gate: sh, ch or tch -> sh/ch/tch */
function dist(a, b) {   /* edit distance, with a bonus for the same first and last letters */
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i].concat(Array(n).fill(0)));
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n] - (a[0] === b[0] ? 0.5 : 0) - (a[m - 1] === b[n - 1] ? 0.3 : 0);
}
function nearest(w, pool, k) { return pool.filter((x) => x !== w && !(SAME[w] || []).includes(x)).map((x) => [dist(w, x), x]).sort((p, q) => p[0] - q[0] || (p[1] < q[1] ? -1 : 1)).slice(0, k).map((p) => p[1]); }
const rows = [], SEEN = {};
units.forEach(({ g, n, U }) => {
  const seen = SEEN[g] = SEEN[g] || [];   /* the closest words come from this unit and the earlier units of the same book */
  const id = g === 2 ? 'WS' + n : 'G' + g + 'U' + n, words = [], groupOf = {};
  U.groups.forEach((g) => g.words.forEach((w) => { w = clean(w); if (w && words.indexOf(w) < 0) { words.push(w); groupOf[w] = gate(g.tap); } }));
  const rhy = []; (U.RHY || []).forEach((r) => [r[0]].concat(r[1] || []).forEach((x) => { x = clean(x); if (x && words.indexOf(x) < 0 && rhy.indexOf(x) < 0) rhy.push(x); }));   /* her rhyme words (fill, rag) */
  const extra = (U.review || []).concat(U.heart || []).map((x) => clean(x[0])).concat(rhy).filter((w, k, a) => w && words.indexOf(w) < 0 && a.indexOf(w) === k);
  extra.forEach((w) => seen.push(w)); words.forEach((w) => seen.push(w));
  const pool = Array.from(new Set(seen)), items = [], skip = (k, w) => BLOCK[id + ':' + k + ':' + w];
  /* read: every word of the unit (and its review and heart words) */
  words.concat(extra).forEach((w) => { if (skip('read', w)) return; const dd = nearest(w, pool, 2); if (dd.length === 2) items.push(['read', w].concat(dd)); });
  /* sort: which sound or team? (the lesson's own group names) */
  const taps = U.groups.map((g) => gate(g.tap));
  if (taps.length >= 2) words.forEach((w) => { if (skip('sort', w)) return; items.push(['sort', w, groupOf[w]].concat(taps.filter((t) => t !== groupOf[w]))); });
  /* fit: her sentences; the other gates are words of the unit from the other groups */
  Object.keys(U.SENT || {}).forEach((w0) => { const w = clean(w0), s = String(U.SENT[w0]); if (!w || skip('fit', w) || s.indexOf('___') < 0) return;
    const other = words.filter((x) => x !== w && groupOf[x] !== groupOf[w]), dd = nearest(w, other.length >= 2 ? other : words, 2);
    if (dd.length === 2) items.push(['fit', s.replace('___', '_'), w].concat(dd)); });
  /* rhyme: her rhymes (a word, the rhymes, the words that do not) */
  (U.RHY || []).forEach((r) => { const rt = clean(r[1][0]), wr = (r[2] || []).map(clean).slice(0, 2); if (!rt || !clean(r[0]) || wr.length < 2 || skip('rhyme', rt)) return; items.push(['rhyme', clean(r[0]), rt].concat(wr)); });
  const EX = g !== 2 ? {} : { 1: 'Short a: cat. Short i: sit.', 3: 'gr is an r-blend: grab. st is an s-blend: stop. fl is an l-blend: flag.' };   /* review 2: the lesson's first example did not help him sort */
  const ex = EX[n] || (U.teach && U.teach[0] ? String(U.teach[0].end).replace(/<[^>]+>/g, '') : '');
  /* a contraction's two long words, from her sentence's hint: doesn’t → does not (help shows doesn’t = does + not) */
  const long = {}; Object.keys(U.SENT || {}).forEach((w0) => { const w = clean(w0), m = /\(([a-z]+ [a-z]+)\)\s*$/i.exec(String(U.SENT[w0])); if (w && w.indexOf('\u2019') > 0 && m) long[w] = m[1]; });
  const LONGX = { 'won\u2019t': 'will not', 'aren\u2019t': 'are not', 'can\u2019t': 'can not', 'I\u2019m': 'I am', 'it\u2019s': 'it is' };   /* review words with no sentence */
  words.concat(extra).forEach((w) => { if (!long[w] && LONGX[w]) long[w] = LONGX[w]; });
  rows.push({ id, g, n, ch: CH(n), skill: codeOf(g, n), lesson: 'g' + g + '-words/ws' + n, name: String(U.skill).replace(/^I can spell /, '').replace(/^words with /, '').replace(/\.$/, ''),
    rule: String(U.sortHint || '').replace(/<[^>]+>/g, ''), ...(Object.keys(long).length ? { long } : {}), sortSay: String(U.sortSay || 'Which sound?'), example: ex, items });
});
const out = '/* made by mk-ws.js from v2/app/g2-words/wsN.js and g4-words/wsN.js (do not edit by hand): Snowline\'s Word Study levels, one per unit, in unit order */\nwindow.SNOW_WS = ' + JSON.stringify(rows) + ';\n';
fs.writeFileSync(OUT, out);
console.log('ws-bank.js: ' + rows.length + ' levels, ' + rows.reduce((a, r) => a + r.items.length, 0) + ' items (' + rows.map((r) => r.id + ' ' + r.items.length).join(', ') + ')');
