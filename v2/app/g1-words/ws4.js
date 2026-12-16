/* v2/app/g1-words/ws4.js: Level 1 Word Study, Unit 4 (short e). Code WS.G1.U04.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, short e (her word list was not read in full: the words are our own, same pattern):
   bed red net pet wet jet ten hen pen leg web get. Our own sentences (6 words or fewer).
   Builds on: Unit 3, short o (hop, dog). Engine: l1-unit.js. */
L1U({
id: 'g1-ws4', skill: 'I can hear, read and spell short e words.', builds: 'Short o words (hop, dog)',
game: { game: 'snowline', skill: 'WS.G1.U04' },
v: 'e', known: ['a', 'i', 'o'],
words: ['bed', 'red', 'net', 'pet', 'wet', 'jet', 'ten', 'hen', 'pen', 'leg', 'web', 'get'],
SENT: {
 bed: 'Eli jumps on his ___.', red: 'The fire truck is ___.', net: 'Catch the bug in the ___.', pet: 'A bunny is a good ___.',
 wet: 'The rain made us ___.', jet: 'The ___ flew in the sky.', ten: 'I have ___ toes.', hen: 'The ___ sat on her eggs.',
 pen: 'Write your name with a ___.', leg: 'Stand on one ___.', web: 'The spider made a ___.', get: 'Go ___ your coat.'
},
hook: { label: 'Bedtime', title: 'Eli jumps on his <em>bed</em>!', pic: '/pics/g1-reads-p1.webp', alt: 'Eli in pajamas jumps on his bed and laughs',
 lines: ['Eli is on his <b>bed</b>.', 'He jumps and jumps!', 'Say <b>bed</b> slowly: b, e, d.', 'The middle sound is <b>e</b>, like egg.'] },
warm: [['hot', 'The sun is very hot.'], ['dog', 'The dog wags its tail.']],
teach: [{ w: 'net', label: 'short e', note: 'Short e, like the start of egg.' }, { w: 'bed', label: 'bed' }, { w: 'pen', label: 'pen' }],
who: { kind: 'who', say: 'How do you spell "pen"? Who’s right?',
 opts: [{ name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'pen' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'pin' }], right: 0,
 why: 'p · e · n. The middle sound is <b>e</b>, like egg. <b>pen</b>. (pin has i.)', pay: 'Shmuli heard the e!', hint: 'Say pen slowly. Is it e or i?' },
we3: 'web',
chain: ['bed', 'red', 'rod', 'nod', 'not', 'net', 'pet'],
oops: { say: 'Eli wrote this. What went wrong?', pic: '/pics/core-f-cast-eli.webp', alt: 'Eli', wrote: 'Write your name with a <b>pin</b>.',
 opts: ['The middle sound is e, not i.', 'The first sound is wrong.', 'The last sound is wrong.'], right: 0,
 why: 'p · e · n. A pen writes. The middle sound is <b>e</b>, like egg: <b>pen</b>.', pay: 'You heard the e!', w: 'pen' },
review: [['mop', 'Abba will mop the floor.'], ['fig', 'Eli has a purple fig.']],
heart: [['said', 'Abba said to come in.']],
done: { say: 'I can read and spell short e words!', pic: '/pics/g1-reads-cover.webp', alt: 'Shmuli and Eli in pajamas share a picture book in bed',
 home: 'say bed, ten and pen slowly. Which sound is in the middle?' }
});
