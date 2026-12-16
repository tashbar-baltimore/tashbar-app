/* v2/app/g1-words/ws6.js: Level 1 Word Study, Unit 6 (blends). Code WS.G1.U06.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, blends (her list was not read in full: the words are our own, same pattern):
   flag frog drum plum clap swim sled spin nest tent belt jump. Our own sentences (6 words or fewer).
   Builds on: Unit 5, short u. A blend is two sounds side by side; he says both. Engine: l1-unit.js (pattern mode). */
L1U({
id: 'g1-ws6', skill: 'I can hear, read and spell words with blends.', builds: 'Short u words (sun, bug)',
game: { game: 'snowline', skill: 'WS.G1.U06' },
v: '', known: ['a', 'i', 'o', 'e', 'u'],
words: ['flag', 'frog', 'drum', 'plum', 'clap', 'swim', 'sled', 'spin', 'nest', 'tent', 'belt', 'jump'],
SENT: {
 flag: 'The ___ waves in the wind.', frog: 'A green ___ can hop.', drum: 'Tap the ___ with a stick.', plum: 'Eli ate a sweet ___.',
 clap: 'We ___ our hands.', swim: 'Fish ___ in the pond.', sled: 'We ride the ___ in snow.', spin: 'Watch the top ___!',
 nest: 'The bird sat on its ___.', tent: 'We slept in a ___.', belt: 'Abba has a black ___.', jump: 'Can you ___ up high?'
},
pat: { test: /^(?:(?:bl|cl|fl|gl|pl|sl|br|cr|dr|fr|gr|pr|tr|sk|sm|sn|sp|st|sw)[aeiou][b-df-hj-np-tv-z]+|[b-df-hj-np-tv-z]+[aeiou](?:st|nt|lt|mp|nd|sk|lk|ft|lp|nk))$/,
 sort: [['blend first: dr, fl', ['drum', 'plum', 'truck', 'clock', 'flag', 'frog']], ['one sound first: d, f', ['cat', 'sun', 'pin', 'bug', 'hat', 'net', 'mop', 'cup', 'box', 'bell', 'fish', 'nut']]],
 findSay: 'Tap the pictures that start with a blend.', sortSay: 'Sort by the first sounds.',
 near: ['l', 'r', 's', 't', 'n', 'p', 'm', 'w'],
 at: function (u) { return !/[aeiou]/.test(u[0] + u[1]) ? 1 : u.length - 2; },
 other: ['clip', 'stop', 'spot', 'crab', 'grin', 'lamp', 'hand', 'milk'],
 read: ['drum', 'plum', 'flag', 'frog', 'nest', 'tent', 'belt', 'milk', 'mask'] },
hook: { label: 'Clap!', title: 'Shmuli and Eli <em>clap</em>!', pic: '/pics/g1-ding-p1.webp', alt: 'Zeidy hangs a big brass bell on a wooden frame while Shmuli and Eli clap their hands',
 lines: ['Zeidy hangs a big bell.', 'Shmuli and Eli <b>clap</b>!', 'Say <b>clap</b> slowly: c, l, a, p.', 'c and l are two sounds side by side. That is a <b>blend</b>.'] },
warm: [['cup', 'I drink from a cup.'], { w: 'bed', pos: 1 }],
teach: [
 { label: 'blend', title: 'Watch me spell <em>flag</em>.', pic: '/pics/flag-in-wind.webp', parts: ['f', 'l', 'a', 'g'],
   notes: ['First sound: <b>f</b>.', 'Next sound: <b>l</b>. f and l side by side make a <b>blend</b>.', 'Then the vowel: <b>a</b>, like apple.', 'Last sound: <b>g</b>.'], end: 'f · l · a · g. <b>flag</b>! Say both sounds of a blend.' },
 { label: 'drum', title: 'Watch me spell <em>drum</em>.', pic: '/pics/kabc-pic-drum.webp', parts: ['d', 'r', 'u', 'm'],
   notes: ['First sound: <b>d</b>.', 'Next sound: <b>r</b>. d and r: a blend.', 'Then the vowel: <b>u</b>, like umbrella.', 'Last sound: <b>m</b>.'], end: 'd · r · u · m. <b>drum</b>!' },
 { label: 'nest', title: 'Watch me spell <em>nest</em>.', pic: '/pics/kabc-pic-nest.webp', parts: ['n', 'e', 's', 't'],
   notes: ['First sound: <b>n</b>.', 'Then the vowel: <b>e</b>, like egg.', 'Next sound: <b>s</b>.', 'Last sound: <b>t</b>. s and t at the end: a blend too.'], end: 'n · e · s · t. <b>nest</b>! A blend can be at the end.' }],
who: { kind: 'who', say: 'How do you spell "swim"? Who’s right?',
 opts: [{ name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'swim' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'sim' }], right: 0,
 why: 's · w · i · m. Two sounds before the i: <b>sw</b>. <b>swim</b>. (sim lost the w.)', pay: 'Shmuli heard both sounds!', hint: 'Say swim slowly. How many sounds before the i?' },
we3: 'frog',
chain: ['lap', 'clap', 'clip', 'slip', 'slap', 'flap', 'flat'],
oops: { say: 'Shmuli wrote this. What went wrong?', pic: '/pics/core-f-cast-shmuli.webp', alt: 'Shmuli', wrote: 'A green <b>fog</b> can hop.',
 opts: ['A sound is missing: f, r, o, g.', 'The vowel sound is wrong.', 'The last sound is wrong.'], right: 0,
 why: 'f · r · o · g. The blend has two sounds, <b>f</b> and <b>r</b>: <b>frog</b>.', pay: 'You heard the r!', w: 'frog' },
review: [['bug', 'A bug is on the leaf.'], { w: 'hut', pos: 1 }],
heart: [['you', 'Can you see it?'], ['what', 'What is that?']],
done: { say: 'I can read and spell words with blends!', pic: '/pics/g1-snack-p2.webp', alt: 'One boy holds up a big plum and the other holds a warm bun at their snack stand',
 home: 'clap, swim, jump! Say each word slowly. Which two sounds are side by side?' }
});
