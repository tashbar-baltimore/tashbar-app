/* v2/app/g1-words/ws1.js: Level 1 Word Study, Unit 1 (short a). Code WS.G1.U01.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, short a: man cat hat mat ran can. Added (same pattern, our own): map cap pan bag jam sat.
   Her heart words for this unit (up, down) are left out: "up" follows the rules (MISTAKES 2) and both use vowels not taught yet.
   Her CVC packet order: the picture, first sound, middle sound, last sound, then the whole word. Our own sentences (6 words or fewer).
   Builds on: Kindergarten ABC (the sound of each letter). Engine: l1-unit.js. */
L1U({
id: 'g1-ws1', scene: 'hop', skill: 'I can hear, read and spell short a words.', builds: 'The ABC sounds (Kindergarten)',
game: { game: 'snowline', skill: 'WS.G1.U01' },
v: 'a', known: [],
words: ['cat', 'hat', 'mat', 'man', 'ran', 'can', 'map', 'cap', 'pan', 'bag', 'jam', 'sat'],
SENT: {
 cat: 'A ___ ran at Hop!', hat: 'Abba has a tan ___.', mat: 'Hop sat on the ___.', man: 'The ___ has a van.',
 ran: 'Eli ___ to Abba.', can: 'Eli ___ pat the cat.', map: 'Abba has a ___.', cap: 'Shmuli has a ___ on.',
 pan: 'Ima has jam in a ___.', bag: 'The cat sat in a ___.', jam: 'Abba had ___ at Zeidy’s.', sat: 'Hop ___ on a hat!'
},
hook: { label: 'Hop!', title: 'Hop ran!', pic: '/pics/g1-hop-p3.webp', alt: 'Shmuli looks at an empty round mat while Abba watches',
 lines: ['Hop sat on the <b>mat</b>.', 'Can Shmuli tag Hop?'],
 point: ['Say <b>mat</b> slowly: m, a, t.', 'The middle sound is <b>a</b>, like apple.'], key: { parts: ['m', 'a', 't'], at: [1] } },
warm: [{ w: 'sun', pos: 0 }, { w: 'cat', pos: 2 }],
teach: [{ w: 'cat', label: 'short a', note: 'Short a, like the start of apple.' }, { w: 'map', label: 'map' }, { w: 'bag', label: 'bag' }],
who: { kind: 'who', say: 'How do you spell "map"? Who’s right?',
 opts: [{ name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'map' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'mop' }, { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'mep' }], right: 0,
 why: 'm · a · p. The middle sound is <b>a</b>, like apple. <b>map</b>.', pay: 'Shmuli heard the a!', hint: 'Say map slowly. What is in the middle?' },
we3: 'cap',
chain: ['cat', 'hat', 'mat', 'map', 'cap', 'can', 'man'],
oops: { say: 'Eli wrote this. Tap where it went wrong.', pic: '/pics/core-f-cast-eli.webp', alt: 'Eli', wrote: 'I had <b>jom</b> at Zeidy’s.',
 marks: [{ at: 1 }, { at: 0 }, { at: 2 }],
 why: 'j · a · m. The middle sound is <b>a</b>, like apple: <b>jam</b>.', pay: 'You heard the a!', w: 'jam' },
review: [{ w: 'bug', pos: 0 }, { w: 'net', pos: 2 }],
heart: [['the', 'The cat sat.']],
done: { say: 'I can read and spell short a words!', pic: '/pics/g1-hop-cover.webp', alt: 'Shmuli laughs as he holds up Hop the bunny',
 home: 'Find 3 things with short a, like a cap or a bag. Say each one slowly.' }
});
