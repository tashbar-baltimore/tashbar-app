/* v2/app/g1-words/ws12.js: Level 1 Word Study, Unit 12 (long e: e, ee, ea). Code WS.G1.U12.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, long e (e, ee, ea) (her list was not read in full: the words are our own, same pattern):
   me he we see bee tree feet seed eat team leaf peach. Our own sentences (6 words or fewer). Left out: be (bee), sea (see), read (two ways).
   Builds on: Unit 11 (a vowel that says its name). Engine: l1-unit.js (pattern mode; ee and ea are one tile). */
L1U({
id: 'g1-ws12', scene: 'ding', skill: 'I can read and spell long e words with e, ee and ea.', builds: 'Long o and u with magic e (cone, cube)',
game: { game: 'snowline', skill: 'WS.G1.U12' },
v: 'e', known: ['a', 'i', 'o', 'e', 'u'],
words: ['me', 'he', 'we', 'see', 'bee', 'tree', 'feet', 'seed', 'eat', 'team', 'leaf', 'peach'],
SENT: {
 me: 'Give it to ___.', he: 'Eli said ___ is six.', we: 'Can ___ go?', see: 'I can ___ a bee.',
 bee: 'A ___ can sting.', tree: 'The cat is up a ___.', feet: 'I have two ___.', seed: 'Plant a ___.',
 eat: 'We ___ lunch at ten.', team: 'We are on the same ___.', leaf: 'A green ___ fell.', peach: 'I ate a sweet ___.'
},
pat: { test: /ee|ea|^[^aeiou]+e$/, isLong: /ee|ea|^[^aeiou]+e$/, ls: ['short e, like bed', 'long e, like bee'],
 sort: [['long e, like bee', ['bee', 'tree', 'sheep', 'leaf', 'peach', 'eagle']], ['short e, like bed', ['net', 'bell', 'tent', 'nest', 'belt', 'shell']]],
 findSay: 'Tap the pictures with long e.', sortSay: 'Sort: long e or short e?',
 near: ['t', 'p', 'm', 'n', 'd', 's', 'l', 'b'],
 other: ['bed', 'pet', 'men', 'red', 'ten', 'wet', 'leg', 'net'],
 read: ['bee', 'tree', 'sheep', 'leaf', 'peach'] },
hook: { label: 'Ding!', title: 'Pita and the <em>bell</em>', pic: '/pics/g1-ding-p7.webp', alt: 'Eli points and laughs as Pita the donkey pulls the bell rope with her teeth',
 lines: ['Pita tugs the rope with its <b>teeth</b>.', 'Ding! The bell rings.'],
 point: ['Say <b>teeth</b>: t, ee, th.', 'The two e’s say <b>long e</b>, its name.'], key: { parts: ['t', 'ee', 'th'], at: [1] } },
warm: [['cube', 'An ice cube is cold.'], ['home', 'We walk home after school.']],
teach: [
 { label: 'e', title: 'Watch me spell <em>me</em>.', parts: ['m', 'e'],
   notes: ['First sound: <b>m</b>.', 'Then <b>e</b>. In me, he and we, e says its name.'], end: 'm · e. <b>me</b>! Also he and we.' },
 { label: 'ee', title: 'Watch me spell <em>bee</em>.', pic: '/pics/kabc-pic-bee.webp', parts: ['b', 'ee'],
   notes: ['First sound: <b>b</b>.', 'Then <b>ee</b>. Two e’s say long e.'], end: 'b · ee. <b>bee</b>!' },
 { label: 'ea', title: 'Watch me spell <em>leaf</em>.', pic: '/pics/px-leaf.webp', parts: ['l', 'ea', 'f'],
   notes: ['First sound: <b>l</b>.', 'Then <b>ea</b>. Here e and a say long e too.', 'Last sound: <b>f</b>.'], end: 'l · ea · f. <b>leaf</b>! The ee and ea can both say long e.' }],
who: { kind: 'who', say: 'How do you spell "seed"? Who’s right?',
 opts: [{ name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'sed' }, { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'sid' }, { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'seed' }], right: 2,
 why: 's · ee · d. Long e in the middle: <b>ee</b>. <b>seed</b>. (Sed has a short e.)', pay: 'Shmuli heard the long e!', hint: 'Does the e say its name?' },
we3: 'tree',
chain: ['met', 'meet', 'feet', 'feed', 'seed', 'see', 'bee'],
oops: { say: 'Shmuli wrote this. Tap where it went wrong.', pic: '/pics/core-f-cast-shmuli.webp', alt: 'Shmuli', wrote: 'I have two <b>fet</b>.',
 marks: [{ at: 1 }, { at: 0 }, { at: 2 }],
 why: 'f · ee · t. The e says its name: <b>feet</b>.', pay: 'You fixed the long e!', w: 'feet' },
review: [['rope', 'Hold on to the rope.'], ['cute', 'The puppy is so cute.']],
heart: [['been', 'I have been sick.'], ['great', 'That is a great idea!']],
done: { say: 'I can read and spell long e words!', pic: '/pics/g1-ding-cover.webp', alt: 'Shmuli and Eli run across a green meadow toward a big brass bell on a post',
 home: 'Find something green, a tree or your feet. Say it: do you hear long e?' }
});
