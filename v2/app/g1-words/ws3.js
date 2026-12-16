/* v2/app/g1-words/ws3.js: Level 1 Word Study, Unit 3 (short o). Code WS.G1.U03.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, short o (her word list was not read in full: the words are our own, same pattern):
   hop top mop pot dog log hot not got dot jog nod. Our own sentences (6 words or fewer).
   Builds on: Unit 2, short i (pin, sit). Engine: l1-unit.js. */
L1U({
id: 'g1-ws3', skill: 'I can hear, read and spell short o words.', builds: 'Short i words (pin, sit)',
game: { game: 'snowline', skill: 'WS.G1.U03' },
v: 'o', known: ['a', 'i'],
words: ['hop', 'top', 'mop', 'pot', 'dog', 'log', 'hot', 'not', 'got', 'dot', 'jog', 'nod'],
SENT: {
 hop: 'Hop can ___ very fast.', top: 'Spin the ___ on the floor.', mop: 'Abba will ___ the floor.', pot: 'The soup is in the ___.',
 dog: 'The ___ wags its tail.', log: 'We sat on a ___.', hot: 'The sun is very ___.', not: 'I am ___ tired yet.',
 got: 'Eli ___ a new sefer.', dot: 'Put a ___ on the i.', jog: 'Abba likes to ___ outside.', nod: '___ your head for yes.'
},
hook: { label: 'A hot day', title: 'It is so <em>hot</em>!', pic: '/pics/g1-ship-p1.webp', alt: 'Shmuli and Eli fan themselves in the yard while Abba carries a big tub of water',
 lines: ['It is a <b>hot</b> day.', 'Abba brings a big tub.', 'Say <b>hot</b> slowly: h, o, t.', 'The middle sound is <b>o</b>, like octopus.'] },
warm: [['big', 'Pita is a big donkey.'], ['sit', 'Please sit in your seat.']],
teach: [{ w: 'mop', label: 'short o', note: 'Short o, like the start of octopus.' }, { w: 'dog', label: 'dog' }, { w: 'pot', label: 'pot' }],
who: { kind: 'who', say: 'How do you spell "hop"? Who’s right?',
 opts: [{ name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'hup' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'hop' }], right: 1,
 why: 'h · o · p. The middle sound is <b>o</b>, like octopus. <b>hop</b>.', pay: 'Eli heard the o!', hint: 'Say hop slowly. What is in the middle?' },
we3: 'log',
chain: ['hot', 'hop', 'top', 'tip', 'tin', 'pin', 'pan'],
oops: { say: 'Eli wrote this. What went wrong?', pic: '/pics/core-f-cast-eli.webp', alt: 'Eli', wrote: 'The <b>dag</b> wags its tail.',
 opts: ['The middle sound is o, not a.', 'The first sound is wrong.', 'The last sound is wrong.'], right: 0,
 why: 'd · o · g. The middle sound is <b>o</b>, like octopus: <b>dog</b>.', pay: 'You heard the o!', w: 'dog' },
review: [['pin', 'Abba fixed it with a pin.'], ['cap', 'Shmuli wears a blue cap.']],
heart: [['to', 'We go to shul.']],
done: { say: 'I can read and spell short o words!', pic: '/pics/g1-ship-p3.webp', alt: 'Eli points at a little red ship and a tub of water while Shmuli thinks',
 home: 'find a pot, a mop or a top. Say it slowly: what is in the middle?' }
});
