/* v2/app/g1-words/ws1.js: Level 1 Word Study, Unit 1 (short a). Code WS.G1.U01.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, short a: man cat hat mat ran can. Added (same pattern, our own): map cap pan bag jam sat.
   Her heart words for this unit (up, down) are left out: "up" follows the rules (MISTAKES 2) and both use vowels not taught yet.
   Her CVC packet order: the picture, first sound, middle sound, last sound, then the whole word. Our own sentences (6 words or fewer).
   Builds on: Kindergarten ABC (the sound of each letter). Engine: l1-unit.js. */
L1U({
id: 'g1-ws1', skill: 'I can hear, read and spell short a words.', builds: 'The ABC sounds (Kindergarten)',
game: { game: 'snowline', skill: 'WS.G1.U01' },
v: 'a', known: [],
words: ['cat', 'hat', 'mat', 'man', 'ran', 'can', 'map', 'cap', 'pan', 'bag', 'jam', 'sat'],
SENT: {
 cat: 'The ___ sat on the mat.', hat: 'Abba has a black ___.', mat: 'Wipe your feet on the ___.', man: 'The ___ drives the bus.',
 ran: 'Eli ___ to the swing.', can: 'I ___ help you.', map: 'The ___ shows the way.', cap: 'Shmuli wears a blue ___.',
 pan: 'Put the eggs in the ___.', bag: 'Put the apples in the ___.', jam: 'I like ___ on my bread.', sat: 'Eli ___ down to eat.'
},
hook: { label: 'Where is Hop?', title: 'Hop is not on his <em>mat</em>!', pic: '/pics/g1-hop-p3.webp', alt: 'Shmuli looks at an empty round mat while Abba watches',
 lines: ['Hop sat on this <b>mat</b>.', 'Now he is gone!', 'Say <b>mat</b> slowly: m, a, t.', 'The middle sound is <b>a</b>, like apple.'] },
warm: [{ w: 'sun', pos: 0 }, { w: 'dog', pos: 2 }],
teach: [{ w: 'cat', label: 'short a', note: 'Short a, like the start of apple.' }, { w: 'map', label: 'map' }, { w: 'bag', label: 'bag' }],
who: { kind: 'who', say: 'How do you spell "map"? Who’s right?',
 opts: [{ name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'mop' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'map' }], right: 1,
 why: 'm · a · p. The middle sound is <b>a</b>, like apple. <b>map</b>.', pay: 'Eli heard the a!', hint: 'Say map slowly. What is in the middle?' },
we3: 'cap',
chain: ['cat', 'hat', 'mat', 'map', 'cap', 'can', 'man'],
oops: { say: 'Eli wrote this. What went wrong?', pic: '/pics/core-f-cast-eli.webp', alt: 'Eli', wrote: 'I like <b>jom</b> on my bread.',
 opts: ['The middle sound is a, not o.', 'The first sound is wrong.', 'He needs one more letter.'], right: 0,
 why: 'j · a · m. The middle sound is <b>a</b>, like apple: <b>jam</b>.', pay: 'You heard the a!', w: 'jam' },
review: [{ w: 'bug', pos: 0 }, { w: 'net', pos: 2 }],
heart: [['the', 'The cat sat.']],
done: { say: 'I can read and spell short a words!', pic: '/pics/g1-hop-cover.webp', alt: 'Shmuli laughs as he holds up Hop the bunny',
 home: 'find 3 things with short a, like a cap or a bag. Say each one slowly.' }
});
