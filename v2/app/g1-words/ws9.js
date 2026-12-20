/* v2/app/g1-words/ws9.js: Level 1 Word Study, Unit 9 (long a, a_e). Code WS.G1.U09.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, long a (a_e) (her list was not read in full: the words are our own, same pattern):
   cake make bake gate late tape cape game name same cave wave. Our own sentences (6 words or fewer).
   Builds on: Unit 8 and the short a of Unit 1. The e at the end is quiet and makes the a say its name. Engine: l1-unit.js (pattern mode). */
L1U({
id: 'g1-ws9', scene: 'cake', skill: 'I can read and spell long a words with magic e.', builds: 'ch, tch, wh, ph (chin, match)',
game: { game: 'snowline', skill: 'WS.G1.U09' },
v: 'a', known: ['a', 'i', 'o', 'e', 'u'],
words: ['cake', 'make', 'bake', 'gate', 'late', 'tape', 'cape', 'game', 'name', 'same', 'cave', 'wave'],
SENT: {
 cake: 'Ima made a big ___.', make: 'We can ___ a cake.', bake: 'We ___ challah.', gate: 'Shut the ___, Eli.',
 late: 'Run! We are ___!', tape: 'Fix it with ___.', cape: 'The king has a red ___.', game: 'Chess is a fun ___.',
 name: 'His ___ is Shmuli.', same: 'The two hats are the ___.', cave: 'A bat is in the ___.', wave: 'I ___ to Zeidy.'
},
pat: { test: /^[^aeiou]+a[^aeiou]e$/, ls: ['short a, like cat', 'long a, like cake'],
 sort: [['long a, like cake', ['cake', 'gate', 'rake', 'cape', 'snake', 'cage']], ['short a, like cat', ['cat', 'cap', 'hat', 'map', 'pan', 'can', 'bag', 'jam', 'bat']]],
 findSay: 'Tap the pictures with long a.', sortSay: 'Sort: long a or short a?',
 near: ['t', 'p', 'm', 'n', 'd', 'g', 'l'],
 other: ['cap', 'tap', 'man', 'mad', 'can', 'hat', 'van', 'pat'],
 read: ['cake', 'gate', 'rake', 'cape', 'snake'] },
eNote: ['The e makes the a say its name', 'Without the e, the a is short'],
hook: { label: 'A cake', title: 'Shmuli made a <em>cake</em>!', pic: '/pics/g1-cake-cover.webp', alt: 'Shmuli proudly holds up a frosted cake in the bakery beside Abba in his apron',
 lines: ['It is a big <b>cake</b>.', 'Yum! Come and get some!'],
 point: ['Say <b>cake</b>: c, a, k. The a says its name: <b>long a</b>.', 'The e at the end is quiet: a <b>magic e</b>.'], key: { parts: ['c', 'a', 'k', 'e'], at: [1, 3] } },
warm: [['chip', 'I ate a chip.'], ['catch', 'Catch the ball.']],
teach: [
 { label: 'magic e', title: 'Watch me spell <em>cape</em>.', pic: '/pics/ws-w-cape.webp', parts: ['c', 'a', 'p', 'e'],
   notes: ['First sound: <b>c</b>.', 'Then <b>a</b>. Here it says its name: long a.', 'Then <b>p</b>.', 'Last, a quiet <b>e</b>. It makes the a say its name.'], end: 'c · a · p · e. <b>cape</b>! Without the e, it is cap.' },
 { label: 'cake', title: 'Watch me spell <em>cake</em>.', pic: '/pics/kabc-pic-cake.webp', parts: ['c', 'a', 'k', 'e'],
   notes: ['First sound: <b>c</b>.', 'Then <b>a</b>, long a.', 'Then <b>k</b>.', 'Last, the quiet <b>e</b>.'], end: 'c · a · k · e. <b>cake</b>!' },
 { label: 'gate', title: 'Watch me spell <em>gate</em>.', pic: '/pics/kabc-pic-gate.webp', parts: ['g', 'a', 't', 'e'],
   notes: ['First sound: <b>g</b>.', 'Then <b>a</b>, long a.', 'Then <b>t</b>.', 'Last, the quiet <b>e</b>.'], end: 'g · a · t · e. <b>gate</b>!' }],
who: { kind: 'who', say: 'How do you spell "tape"? Who’s right?',
 opts: [{ name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'tap' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'tope' }, { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'tape' }], right: 2,
 why: 'In <b>tape</b> the a says its name, so it needs the magic e. (Tap has a short a.)', pay: 'Naftali used the magic e!', hint: 'Does the a say its name here? Add the magic e.' },
we3: 'game',
chain: ['can', 'cane', 'lane', 'lake', 'make', 'made', 'mad'],
oops: { say: 'Eli wrote this. Tap where it went wrong.', pic: '/pics/core-f-cast-eli.webp', alt: 'Eli', wrote: 'Ima made a big <b>cak</b>.',
 marks: [{ gap: 3 }, { at: 0 }, { at: 1 }],
 why: 'In <b>cake</b> the a says its name, so add the magic e: <b>cake</b>.', pay: 'You added the magic e!', w: 'cake' },
review: [['cap', 'Put on your cap.'], ['chop', 'Abba will chop the wood.']],
heart: [['come', 'Come and see!'], ['some', 'I want some.']],
done: { say: 'I can read and spell long a words!', pic: '/pics/g1-cake-p8.webp', alt: 'Zeidy holds up a plate with a piece of the flat cake while he, Shmuli and Abba laugh',
 home: 'Say cap and cape, tap and tape. Which one says its name?' }
});
