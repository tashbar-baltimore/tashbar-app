/* v2/app/g1-words/ws2.js: Level 1 Word Study, Unit 2 (short i). Code WS.G1.U02.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, short i: pin win hit sit (miss, kiss wait for the double endings unit).
   Added (same pattern, our own): big dig fig lid him did zip tip. Her heart words here (be, ride) follow the rules, so they are left out (MISTAKES 2).
   Builds on: Unit 1, short a (cat, map). Engine: l1-unit.js. */
L1U({
id: 'g1-ws2', skill: 'I can hear, read and spell short i words.', builds: 'Short a words (cat, map)',
game: { game: 'snowline', skill: 'WS.G1.U02' },
v: 'i', known: ['a'],
words: ['pin', 'win', 'hit', 'sit', 'big', 'dig', 'fig', 'lid', 'him', 'did', 'zip', 'tip'],
SENT: {
 pin: 'Abba fixed it with a ___.', win: 'We hope our team will ___.', hit: 'Eli ___ the ball far.', sit: 'Please ___ in your seat.',
 big: 'Pita is a ___ donkey.', dig: 'Dogs like to ___ holes.', fig: 'Eli has a purple ___.', lid: 'Put the ___ on the pot.',
 him: 'We ran after ___.', did: 'I ___ my homework.', zip: '___ up your coat.', tip: 'The ___ of my pencil broke.'
},
hook: { label: 'Pita wants it', title: 'Pita wants the <em>fig</em>!', pic: '/pics/g1-pita-p5.webp', alt: 'Eli holds up a purple fig while Pita the donkey looks up at it',
 lines: ['Eli has a <b>fig</b>.', 'Pita the donkey wants it.', 'Say <b>fig</b> slowly: f, i, g.', 'The middle sound is <b>i</b>, like igloo.'] },
warm: [['cat', 'The cat sat on the mat.'], ['map', 'The map shows the way.']],
teach: [{ w: 'pin', label: 'short i', note: 'Short i, like the start of igloo.' }, { w: 'big', label: 'big' }, { w: 'lid', label: 'lid' }],
who: { kind: 'who', say: 'How do you spell "sit"? Who’s right?',
 opts: [{ name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'sit' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'set' }], right: 0,
 why: 's · i · t. The middle sound is <b>i</b>, like igloo. <b>sit</b>.', pay: 'Shmuli heard the i!', hint: 'Say sit slowly. What is in the middle?' },
we3: 'dig',
chain: ['pin', 'pit', 'sit', 'sat', 'hat', 'hit', 'hid'],
oops: { say: 'Shmuli wrote this. What went wrong?', pic: '/pics/core-f-cast-shmuli.webp', alt: 'Shmuli', wrote: 'Please <b>set</b> in your seat.',
 opts: ['The middle sound is i, not e.', 'The last sound is wrong.', 'The first sound is wrong.'], right: 0,
 why: 's · i · t. The middle sound is <b>i</b>, like igloo: <b>sit</b>.', pay: 'You heard the i!', w: 'sit' },
review: [['hat', 'Abba has a black hat.'], ['bag', 'Put the apples in the bag.']],
heart: [['was', 'Hop was on the mat.']],
done: { say: 'I can read and spell short i words!', pic: '/pics/g1-pita-cover.webp', alt: 'Pita the donkey sits in a mud puddle while Zeidy, Shmuli and Eli laugh',
 home: 'say pin, big and sit slowly. Tap the table once for each sound.' }
});
