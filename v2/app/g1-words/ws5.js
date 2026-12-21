/* v2/app/g1-words/ws5.js: Level 1 Word Study, Unit 5 (short u). Code WS.G1.U05.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, short u (her word list was not read in full: the words are our own, same pattern):
   sun bug bun cup nut tub hut cub rug mud run fun. Our own sentences (6 words or fewer).
   Builds on: Unit 4, short e (bed, pen). After this unit the sorts mix all five short vowels. Engine: l1-unit.js. */
L1U({
id: 'g1-ws5', scene: 'ship', skill: 'I can hear, read and spell short u words.', builds: 'Short e words (bed, pen)',
game: { game: 'snowline', skill: 'WS.G1.U05' },
v: 'u', known: ['a', 'i', 'o', 'e'],
words: ['sun', 'bug', 'bun', 'cup', 'nut', 'tub', 'hut', 'cub', 'rug', 'mud', 'run', 'fun'],
SENT: {
 sun: 'The ___ is hot.', bug: 'A ___ is on the rug.', bun: 'Eli has a hot ___.', cup: 'Ima has a red ___.',
 nut: 'The ___ is in a bag.', tub: 'Hop is in the ___.', hut: 'Zeidy has a ___.', cub: 'The ___ is not big.',
 rug: 'Sit on the ___.', mud: 'Hop is in the ___!', run: 'Can Pita ___?', fun: 'It is ___ to hop!'
},
hook: { label: 'Tub', title: 'Fun in the <em>tub</em>!', pic: '/pics/g1-ship-cover.webp', alt: 'Shmuli and Eli splash in a tub of water with a little red sailboat',
 lines: ['Shmuli is in the <b>tub</b>.', 'Shmuli gets wet. Eli gets wet!'],
 point: ['Say <b>tub</b> slowly: t, u, b.', 'The middle sound is <b>u</b>, like umbrella.'], key: { parts: ['t', 'u', 'b'], at: [1] } },
warm: [['bed', 'Eli jumps on his bed.'], ['ten', 'I have ten toes.']],
teach: [{ w: 'sun', label: 'short u', note: 'Short u, like the start of umbrella.' }, { w: 'bug', label: 'bug' }, { w: 'cup', label: 'cup' }],
who: { kind: 'who', say: 'How do you spell "mud"? Who’s right?',
 opts: [{ name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'mad' }, { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'mid' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'mud' }], right: 2,
 why: 'm · u · d. The middle sound is <b>u</b>, like umbrella. <b>mud</b>. (Mad has a.)', pay: 'Eli heard the u!', hint: 'Say mud slowly. What is in the middle?' },
we3: 'nut',
chain: ['sun', 'bun', 'bug', 'big', 'bag', 'bat', 'but'],
oops: { say: 'Shmuli wrote this. Tap where it went wrong.', pic: '/pics/core-f-cast-shmuli.webp', alt: 'Shmuli', wrote: 'I sip it in a <b>cap</b>.',
 marks: [{ at: 1 }, { at: 0 }, { at: 2 }],
 why: 'c · u · p. You drink from a cup. The middle sound is <b>u</b>, like umbrella: <b>cup</b>.', pay: 'You heard the u!', w: 'cup' },
review: [['net', 'Catch the bug in the net.'], ['hop', 'Hop can hop very fast.']],
heart: [['of', 'I want a cup of milk.']],
done: { say: 'I can read and spell short u words!', pic: '/pics/g1-ship-p5.webp', alt: 'Shmuli and Eli put a toy fish and a yellow duck on a little red ship in the tub',
 home: 'Find a cup, a rug or a tub. Say it slowly: what is in the middle?' }
});
