/* v2/app/g1-words/ws4.js: Level 1 Word Study, Unit 4 (short e). Code WS.G1.U04.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, short e (her word list was not read in full: the words are our own, same pattern):
   bed red net pet wet jet ten hen pen leg web get. Our own sentences (6 words or fewer).
   Builds on: Unit 3, short o (hop, dog). Engine: l1-unit.js. */
L1U({
id: 'g1-ws4', scene: 'reads', skill: 'I can hear, read and spell short e words.', builds: 'Short o words (hop, dog)',
game: { game: 'snowline', skill: 'WS.G1.U04' },
v: 'e', known: ['a', 'i', 'o'],
words: ['bed', 'red', 'net', 'pet', 'wet', 'jet', 'ten', 'hen', 'pen', 'leg', 'web', 'get'],
SENT: {
 bed: 'Eli is in ___.', red: 'Abba has a ___ cap.', net: 'Hop is in the ___!', pet: 'Can I ___ the cat?',
 wet: 'The mop is ___.', jet: 'The ___ is big.', ten: 'Eli has ___ pens.', hen: 'The ___ sat in a pen.',
 pen: 'Avi has a red ___.', leg: 'Hop hit his ___.', web: 'Hop is on a ___!', get: 'Can I ___ a fig?'
},
hook: { label: 'Bed', title: 'Eli on the <em>bed</em>', pic: '/pics/g1-reads-p1.webp', alt: 'Eli in pajamas jumps on his bed and laughs',
 lines: ['Eli hops on his <b>bed</b>.', 'He hops a lot!'],
 point: ['Say <b>bed</b> slowly: b, e, d.', 'The middle sound is <b>e</b>, like egg.'], key: { parts: ['b', 'e', 'd'], at: [1] } },
warm: [['hot', 'The sun is very hot.'], ['dog', 'The dog wags its tail.']],
teach: [{ w: 'net', label: 'short e', note: 'Short e, like the start of egg.' }, { w: 'bed', label: 'bed' }, { w: 'pen', label: 'pen' }],
who: { kind: 'who', say: 'How do you spell "pen"? Who’s right?',
 opts: [{ name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'pin' }, { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'pen' }, { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'pan' }], right: 1,
 why: 'p · e · n. The middle sound is <b>e</b>, like egg. <b>pen</b>. (Pin has i.)', pay: 'Shmuli heard the e!', hint: 'Say pen slowly. Is it e or i?' },
we3: 'web',
chain: ['bed', 'red', 'rod', 'nod', 'not', 'net', 'pet'],
oops: { say: 'Eli wrote this. Tap where it went wrong.', pic: '/pics/core-f-cast-eli.webp', alt: 'Eli', wrote: 'Eli is in <b>bid</b>.',
 marks: [{ at: 1 }, { at: 0 }, { at: 2 }],
 why: 'b · e · d. The middle sound is <b>e</b>, like egg: <b>bed</b>.', pay: 'You heard the e!', w: 'bed' },
review: [['mop', 'Abba will mop the floor.'], ['fig', 'Eli has a purple fig.']],
heart: [['said', 'Abba said to come in.']],
done: { say: 'I can read and spell short e words!', pic: '/pics/g1-reads-cover.webp', alt: 'Shmuli and Eli in pajamas share a picture book in bed',
 home: 'Say bed, ten and pen slowly. Which sound is in the middle?' }
});
