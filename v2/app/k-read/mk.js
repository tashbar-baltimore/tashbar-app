/* v2/app/k-read/mk.js: writes the Kindergarten reading rungs K-R1 .. K-R20 (docs/v2-all/K1-MOVE.md 2.3) from the table below.
   Run: node v2/app/k-read/mk.js   (each rN.js + rN.html; the maker is kr-unit.js). Edit the table, not the written files.
   No spoken line names a letter on its own (the voice would say its name): letters are shown, sounds are said by a key picture. */
const fs = require('fs'), path = require('path');
const R = [
  { n: 1, kind: 'order', scene: 'snow', g: [1, 'train'], skill: 'I can read pictures from left to right.', today: 'Today: we read from <em>left to right</em>.', builds: 'Listening to a story', home: 'Point to the words in a book as Abba reads: left to right.', say: 'I read from left to right!' },
  { n: 2, kind: 'rhyme', scene: 'hop', g: [1, 'rhyme'], skill: 'I can hear words that rhyme.', today: 'Today: words that <em>rhyme</em>.', builds: 'K-R1: left to right', warm: 'order', home: 'Say a word that rhymes with cat.', say: 'I can hear rhymes!' },
  { n: 3, kind: 'claps', scene: 'barn', g: [1, 'clap'], skill: 'I can clap the parts of a word.', today: 'Today: <em>clap</em> the parts of a word.', builds: 'K-R2: rhymes', warm: 'rhyme', home: 'Clap your name. How many claps?', say: 'I can clap the parts!' },
  { n: 4, kind: 'first', scene: 'snack', g: [1, 'sort'], skill: 'I can hear the first sound of a word.', today: 'Today: listen to the <em>start</em> of a word.', builds: 'K-R3: claps', warm: 'claps', home: 'Find something at home that starts like sun.', say: 'I can hear the first sound!' },
  { n: 5, kind: 'letter', L: 's', known: [], scene: 'ship', g: [2, 's-meet'], skill: 'I can find the letter for the start of sun.', builds: 'K-R4: the first sound', warm: 'start:s', home: 'Find 3 things that start like sun.' },
  { n: 6, kind: 'letter', L: 'a', known: ['s'], scene: 'cake', g: [2, 'a-meet'], skill: 'I can find the letter for the start of apple.', builds: 'K-R5: the letter for sun', warm: 'letter:s', home: 'Find 2 things that start like apple.' },
  { n: 7, kind: 'letter', L: 't', known: ['s', 'a'], scene: 'snow', g: [2, 't-meet'], skill: 'I can find the letter for the start of tent.', builds: 'K-R6: the letter for apple', warm: 'letter:a', home: 'Find 3 things that start like tent.' },
  { n: 8, kind: 'letter', L: 'p', known: ['s', 'a', 't'], scene: 'pita', g: [2, 'p-meet'], skill: 'I can find the letter for the start of pot.', builds: 'K-R7: the letter for tent', warm: 'letter:t', home: 'Find 3 things that start like pot.' },
  { n: 9, kind: 'blend', known: ['s', 'a', 't', 'p'], words: ['at', 'sat', 'pat', 'tap', 'sap'], scene: 'sukkah', g: [2, 'slide'], skill: 'I can put sounds together to read a word.', today: 'Today: put the sounds <em>together</em>.', builds: 'K-R5 to K-R8: four letters', warm: 'letter:p', home: 'Say sat slowly, then fast.', say: 'I can put sounds together!' },
  { n: 10, kind: 'letter', L: 'i', known: ['s', 'a', 't', 'p'], words: ['sat', 'pat', 'tap', 'sap'], scene: 'tooth', g: [3, 'i-meet'], skill: 'I can find the letter for the start of igloo.', builds: 'K-R9: putting sounds together', warm: 'build', home: 'Find something that starts like igloo.' },
  { n: 11, kind: 'letter', L: 'n', known: ['s', 'a', 't', 'p', 'i'], scene: 'ding', g: [3, 'n-meet'], skill: 'I can find the letter for the start of nest.', builds: 'K-R10: the letter for igloo', warm: 'letter:i', home: 'Find 2 things that start like nest.' },
  { n: 12, kind: 'letter', L: 'm', known: ['s', 'a', 't', 'p', 'i', 'n'], scene: 'snack', g: [3, 'm-meet'], skill: 'I can find the letter for the start of moon.', builds: 'K-R11: the letter for nest', warm: 'letter:n', home: 'Find 3 things that start like moon.' },
  { n: 13, kind: 'letter', L: 'd', known: ['s', 'a', 't', 'p', 'i', 'n', 'm'], scene: 'hop', g: [3, 'd-meet'], skill: 'I can find the letter for the start of duck.', builds: 'K-R12: the letter for moon', warm: 'letter:m', home: 'Find 3 things that start like duck.' },
  { n: 14, kind: 'boxes', known: ['s', 'a', 't', 'p', 'i', 'n', 'm', 'd'], words: ['mat', 'sit', 'pin', 'tin', 'nap', 'man', 'map', 'dip', 'sad', 'mad', 'pad', 'tip', 'sip', 'dad'], scene: 'reads', g: [3, 'boxes'], skill: 'I can hear each sound in a word.', today: 'Today: every <em>sound</em> in a word.', builds: 'K-R13: the letter for duck', warm: 'letter:d', home: 'Say mat slowly. Hold up a finger for each sound.', say: 'I can hear every sound!' },
  { n: 15, kind: 'review', known: ['s', 'a', 't', 'p', 'i', 'n', 'm', 'd'], words: ['sat', 'pin', 'tap', 'man', 'dip', 'sad', 'map', 'tin'], scene: 'barn', g: ['ra', 'opener'], skill: 'I can read and build words with 8 letters.', today: 'Today: all our <em>letters</em>.', builds: 'K-R14: every sound in a word', warm: 'build', home: 'Build a word with your letters and read it to Abba.', say: 'I know 8 letters!' },
  { n: 16, kind: 'letter', L: 'g', known: ['s', 'a', 't', 'p', 'i', 'n', 'm', 'd'], words: ['sat', 'pin', 'tap', 'man', 'dip', 'sad', 'map', 'tin'], scene: 'ship', g: [4, 'g-hunt'], skill: 'I can find the letter for the start of goat.', builds: 'K-R15: review of 8 letters', warm: 'build', home: 'Find 2 things that start like goat.' },
  { n: 17, kind: 'letter', L: 'o', known: ['s', 'a', 't', 'p', 'i', 'n', 'm', 'd', 'g'], scene: 'cake', g: [4, 'o-hunt'], skill: 'I can find the letter for the start of octopus.', builds: 'K-R16: the letter for goat', warm: 'letter:g', home: 'Find something that starts like octopus.' },
  { n: 18, kind: 'letter', L: 'c', known: ['s', 'a', 't', 'p', 'i', 'n', 'm', 'd', 'g', 'o'], scene: 'sukkah', g: [4, 'c-hunt'], skill: 'I can find the letter for the start of cat.', builds: 'K-R17: the letter for octopus', warm: 'letter:o', home: 'Find 3 things that start like cat.' },
  { n: 19, kind: 'letter', L: 'k', known: ['s', 'a', 't', 'p', 'i', 'n', 'm', 'd', 'g', 'o', 'c'], scene: 'pita', g: [4, 'k-hunt'], skill: 'I can find the letter for the start of kite.', builds: 'K-R18: the letter for cat', warm: 'letter:c', home: 'Find something that starts like kite.' },
  { n: 20, kind: 'letter', L: 'e', known: ['s', 'a', 't', 'p', 'i', 'n', 'm', 'd', 'g', 'o', 'c', 'k'], scene: 'tooth', g: [4, 'e-hunt'], skill: 'I can find the letter for the start of egg.', builds: 'K-R19: the letter for kite', warm: 'letter:k', home: 'Find something that starts like egg.' }
];
const WARM = { order: '__KR.order()', rhyme: '__KR.rhymeSort()', claps: '__KR.claps()', build: '__KR.build()' };
const warmOf = w => !w ? '' : WARM[w] ? WARM[w] : w.startsWith('start:') ? `__KR.two('${w.slice(6)}')` : `__KR.hearSort('${w.slice(7)}')`;
const out = path.join(__dirname);
R.forEach(r => {
  const id = 'k-r' + r.n, today = r.today || 'Today: a <em>new letter</em>.', todayPic = r.L ? `['${r.L}', '${{ s: 'sun', a: 'apple', t: 'tent', p: 'pot', i: 'igloo', n: 'nest', m: 'moon', d: 'duck', g: 'goat', o: 'octopus', c: 'cat', k: 'kite', e: 'egg' }[r.L]}']` : 'null';
  const js = `/* v2/app/k-read/r${r.n}.js: Kindergarten reading, rung K-R${r.n} (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   ${r.skill} Builds on: ${r.builds}. Game half: K ABC ${r.g[0] === 'ra' ? 'Review A' : 'Unit ' + r.g[0]}, ${r.g[1]}. Maker: kr-unit.js. */
KRU({
id: 'k-r${r.n}', rung: 'K-R${r.n}', kind: '${r.kind}', scene: '${r.scene}', skill: ${JSON.stringify(r.skill)}, builds: ${JSON.stringify(r.builds)},
game: { game: 'k-abc', skill: 'WS.GK.R${String(r.n).padStart(2, '0')}' },
${r.L ? `L: '${r.L}', ` : ''}known: ${JSON.stringify(r.known || [])},${r.words ? ` words: ${JSON.stringify(r.words)},` : ''}
today: ${JSON.stringify(today)}, todayPic: ${todayPic},
${r.warm ? `warm: function () { return ${warmOf(r.warm)}; },\n` : ''}done: { say: ${JSON.stringify(r.say || 'I know a new letter!')}, home: ${JSON.stringify(r.home)} }
});
`;
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Kindergarten Reading · K-R${r.n}</title>
<link rel="stylesheet" href="../lib/fonts/andika.css"><link rel="stylesheet" href="../stage/stage.css"><link rel="stylesheet" href="../stage/pv.css">
</head><body>
<div id="app"></div>
<script src="../stage/stage.js"></script><script src="../stage/pv.js"></script><script src="../games/half.js"></script><script src="kr-unit.js"></script><script src="r${r.n}.js"></script>
</body></html>
`;
  fs.writeFileSync(path.join(out, 'r' + r.n + '.js'), js); fs.writeFileSync(path.join(out, 'r' + r.n + '.html'), html);
});
const gname = r => r.g[0] === 'ra' ? 'Review Day' : /-meet$/.test(r.g[1]) ? 'Meet the letter' : /-hunt$/.test(r.g[1]) ? 'Sound Hunt' : ({ opener: 'Ears On!', train: 'The Picture Train', rhyme: 'Rhyme Pond', clap: 'Drum Hill', sort: 'Sound Garden', slide: 'The Word Slide', boxes: 'Sound Boxes' })[r.g[1]];
/* the game halves, for games/half.js (printed, pasted there by hand once) */
if (process.argv[2] === 'map') R.forEach(r => console.log(`    'k-read/r${r.n}': { game: 'k-abc', page: '/k-abc/play.html?u=${r.g[0]}&g=${r.g[1]}', name: 'K ABC: ${gname(r)}', skill: 'WS.GK.R${String(r.n).padStart(2, '0')}', does: ${JSON.stringify(r.skill.replace(/^I can /, '').replace(/\.$/, ''))} },`));
console.log('wrote', R.length, 'rungs');
