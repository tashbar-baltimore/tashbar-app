/* v2/app/g1-words/ws2.js: Level 1 Word Study, Unit 2 (short i). Code WS.G1.U02.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, short i: pin win hit sit (miss, kiss wait for the double endings unit).
   Added (same pattern, our own): big dig fig lid him did zip tip. Her heart words here (be, ride) follow the rules, so they are left out (MISTAKES 2).
   Builds on: Unit 1, short a (cat, map). Engine: l1-unit.js. */
L1U({
id: 'g1-ws2', scene: 'pita', skill: 'I can hear, read and spell short i words.', builds: 'Short a words (cat, map)',
game: { game: 'snowline', skill: 'WS.G1.U02' },
v: 'i', known: ['a'],
words: ['pin', 'win', 'hit', 'sit', 'big', 'dig', 'fig', 'lid', 'him', 'did', 'zip', 'tip'],
SENT: {
 pin: 'Ima has a ___.', win: 'Eli can ___ it!', hit: 'Bam! Avi ___ it.', sit: 'Hop, ___ on the mat!',
 big: 'The cat is ___.', dig: 'Eli can ___ a pit.', fig: 'Eli has a ___.', lid: 'The pan has a ___.',
 him: 'Hop is sad. Pat ___!', did: 'Eli ___ it!', zip: 'Abba can ___ the bag.', tip: 'Tap the ___ of the pin.'
},
hook: { label: 'Pita', title: 'Eli has a <em>fig</em>!', pic: '/pics/g1-pita-p5.webp', alt: 'Eli holds up a purple fig while Pita the donkey looks up at it',
 lines: ['Pita is big.', 'Can Pita get it?'],
 point: ['Say <b>fig</b> slowly: f, i, g.', 'The middle sound is <b>i</b>, like igloo.'], key: { parts: ['f', 'i', 'g'], at: [1] } },
warm: [['cat', 'The cat sat on the mat.'], ['map', 'The map shows the way.']],
teach: [{ w: 'pin', label: 'short i', note: 'Short i, like the start of igloo.' }, { w: 'big', label: 'big' }, { w: 'lid', label: 'lid' }],
who: { kind: 'who', say: 'How do you spell "sit"? Who’s right?',
 opts: [{ name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'set' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'sit' }, { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'sat' }], right: 1,
 why: 's · i · t. The middle sound is <b>i</b>, like igloo. <b>sit</b>.', pay: 'Eli heard the i!', hint: 'Say sit slowly. What is in the middle?' },
we3: 'dig',
chain: ['pin', 'pit', 'sit', 'sat', 'hat', 'hit', 'hid'],
oops: { say: 'Shmuli wrote this. Tap where it went wrong.', pic: '/pics/core-f-cast-shmuli.webp', alt: 'Shmuli', wrote: 'Hop, <b>set</b> on the mat!',
 marks: [{ at: 1 }, { at: 2 }, { at: 0 }],
 why: 's · i · t. The middle sound is <b>i</b>, like igloo: <b>sit</b>.', pay: 'You heard the i!', w: 'sit' },
review: [['hat', 'Abba has a black hat.'], ['bag', 'Put the apples in the bag.']],
heart: [['was', 'Hop was on the mat.']],
done: { say: 'I can read and spell short i words!', pic: '/pics/g1-pita-cover.webp', alt: 'Pita the donkey sits in a mud puddle while Zeidy, Shmuli and Eli laugh',
 home: 'Say pin, big and sit slowly. Tap the table once for each sound.' }
});
