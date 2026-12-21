/* v2/app/g1-words/ws3.js: Level 1 Word Study, Unit 3 (short o). Code WS.G1.U03.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, short o (her word list was not read in full: the words are our own, same pattern):
   hop top mop pot box log hot not got dot jog nod. Our own sentences (6 words or fewer).
   Builds on: Unit 2, short i (pin, sit). Engine: l1-unit.js. */
L1U({
id: 'g1-ws3', scene: 'ship', skill: 'I can hear, read and spell short o words.', builds: 'Short i words (pin, sit)',
game: { game: 'snowline', skill: 'WS.G1.U03' },
v: 'o', known: ['a', 'i'],
words: ['hop', 'top', 'mop', 'pot', 'box', 'log', 'hot', 'not', 'got', 'dot', 'jog', 'nod'],
SENT: {
 hop: 'Hop can ___ on a log.', top: 'Hop is on ___!', mop: 'Abba got the ___.', pot: 'Ima has a big ___.',
 box: 'The hat is in the ___.', log: 'Hop sat on a ___.', hot: 'The pot is ___!', not: 'Hop is ___ on the mat.',
 got: 'Eli ___ a hat.', dot: 'Tap the big ___.', jog: 'Abba can ___ a lot.', nod: 'Zeidy did a ___.'
},
hook: { label: 'Hot!', title: 'Hot, hot, <em>hot</em>!', pic: '/pics/g1-ship-p1.webp', alt: 'Shmuli and Eli fan themselves in the yard while Abba carries a big tub of water',
 lines: ['Hop is so <b>hot</b>!', 'Abba has a fix!'],
 point: ['Say <b>hot</b> slowly: h, o, t.', 'The middle sound is <b>o</b>, like octopus.'], key: { parts: ['h', 'o', 't'], at: [1] } },
warm: [['big', 'Pita is a big donkey.'], ['sit', 'Please sit in your seat.']],
teach: [{ w: 'mop', label: 'short o', note: 'Short o, like the start of octopus.' }, { w: 'box', label: 'box' }, { w: 'pot', label: 'pot' }],
who: { kind: 'who', say: 'How do you spell "hop"? Who’s right?',
 opts: [{ name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'hup' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'hip' }, { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'hop' }], right: 2,
 why: 'h · o · p. The middle sound is <b>o</b>, like octopus. <b>hop</b>.', pay: 'Naftali heard the o!', hint: 'Say hop slowly. What is in the middle?' },
we3: 'log',
chain: ['hot', 'hop', 'top', 'tip', 'tin', 'pin', 'pan'],
oops: { say: 'Eli wrote this. Tap where it went wrong.', pic: '/pics/core-f-cast-eli.webp', alt: 'Eli', wrote: 'The hat is in the <b>bax</b>.',
 marks: [{ at: 1 }, { at: 0 }, { at: 2 }],
 why: 'b · o · x. The middle sound is <b>o</b>, like octopus: <b>box</b>.', pay: 'You heard the o!', w: 'box' },
review: [['pin', 'Abba fixed it with a pin.'], ['cap', 'Shmuli wears a blue cap.']],
heart: [['to', 'We go to shul.']],
done: { say: 'I can read and spell short o words!', pic: '/pics/g1-ship-p3.webp', alt: 'Eli points at a little red ship and a tub of water while Shmuli thinks',
 home: 'Find a pot, a mop or a top. Say it slowly: what is in the middle?' }
});
