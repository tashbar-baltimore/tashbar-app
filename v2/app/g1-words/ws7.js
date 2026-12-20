/* v2/app/g1-words/ws7.js: Level 1 Word Study, Unit 7 (digraphs sh, th). Code WS.G1.U07.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, digraphs th, sh (her list was not read in full: the words are our own, same pattern):
   ship shop shut fish wish dish cash thin then bath math moth. Our own sentences (6 words or fewer).
   Builds on: Unit 6, blends. A digraph is two letters that say ONE sound (a blend says two). Engine: l1-unit.js (pattern mode). */
L1U({
id: 'g1-ws7', scene: 'tooth', skill: 'I can hear, read and spell words with sh and th.', builds: 'Blends (flag, drum)',
game: { game: 'snowline', skill: 'WS.G1.U07' },
v: '', known: ['a', 'i', 'o', 'e', 'u'],
words: ['ship', 'shop', 'shut', 'fish', 'wish', 'dish', 'cash', 'thin', 'then', 'bath', 'math', 'moth'],
SENT: {
 ship: 'Hop sat on a ___!', shop: 'Ima went to the ___.', shut: 'Eli, ___ the lid.', fish: 'A ___ can swim.',
 wish: 'I ___ I had a sled.', dish: 'Set the ___ on the mat.', cash: 'Abba has ___ in his bag.', thin: 'The stick is ___.',
 then: 'Hop hops, ___ he swims.', bath: 'Hop is in the ___!', math: 'We did ___ in class.', moth: 'A ___ is on the lamp.'
},
pat: { test: /^(?=.*(?:sh|th))[^aeiou]*[aeiou][^aeiou]*$/,
 sort: [['sh, like fish', ['shell', 'fish', 'shoe', 'shelf']], ['s, like sun', ['sun', 'sock', 'nest', 'mask', 'snake']]],
 findSay: 'Tap the pictures with sh.', sortSay: 'Sort: sh or s?',
 near: ['sh', 'th', 's', 't', 'h', 'f'],
 at: function (u) { for (var k = 0; k < u.length; k++) if (u[k] === 'sh' || u[k] === 'th') return k; return 0; },
 other: ['shed', 'shot', 'rash', 'path', 'with', 'them', 'cloth', 'brush'],
 read: ['fish', 'trash', 'moth'] },
hook: { label: 'A gap', title: 'Shmuli has a <em>gap</em>!', pic: '/pics/g1-tooth-p8.webp', alt: 'Shmuli grins with a gap in his front teeth and holds up a tiny tooth while Eli and Abba laugh',
 lines: ['<b>Then</b> he grins with the gap!'],
 point: ['Listen to the start of then: <b>th</b>.', 'Two letters, t and h, say <b>one</b> new sound.'], key: { parts: ['th', 'e', 'n'], at: [0] } },
warm: [['frog', 'A frog can hop.'], ['nest', 'A bird sits in its nest.']],
teach: [
 { label: 'sh', title: 'Watch me spell <em>ship</em>.', parts: ['sh', 'i', 'p'],
   notes: ['First sound: <b>sh</b>. Two letters, one sound. Shhh!', 'Middle sound: <b>i</b>, like igloo.', 'Last sound: <b>p</b>.'], end: 'sh · i · p. <b>ship</b>! The s and h say one sound: sh.' },
 { label: 'th', title: 'Watch me spell <em>thin</em>.', parts: ['th', 'i', 'n'],
   notes: ['First sound: <b>th</b>. Put your tongue out a little. Two letters, one sound.', 'Middle sound: <b>i</b>, like igloo.', 'Last sound: <b>n</b>.'], end: 'th · i · n. <b>thin</b>! The th can be soft, like thin, or buzzy, like then.' },
 { label: 'fish', title: 'Watch me spell <em>fish</em>.', pic: '/pics/kabc-pic-fish.webp', parts: ['f', 'i', 'sh'],
   notes: ['First sound: <b>f</b>.', 'Middle sound: <b>i</b>, like igloo.', 'Last sound: <b>sh</b>. Two letters for one sound.'], end: 'f · i · sh. <b>fish</b>! The sh can be at the end too.' }],
who: { kind: 'who', say: 'How do you spell "ship"? Who’s right?',
 opts: [{ name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'ship' }, { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'sip' }, { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'shap' }], right: 0,
 why: 'sh · i · p. The first sound is <b>sh</b>, two letters: <b>ship</b>. (Sip starts with s.)', pay: 'Eli heard the sh!', hint: 'Say ship. Is the first sound s or sh?' },
we3: 'bath',
chain: ['path', 'bath', 'math', 'mash', 'cash', 'dash', 'dish'],
oops: { say: 'Eli wrote this. Tap where it went wrong.', pic: '/pics/core-f-cast-eli.webp', alt: 'Eli', wrote: 'A <b>fis</b> swims in the pond.',
 marks: [{ at: 2 }, { at: 0 }, { at: 1 }],
 why: 'f · i · sh. The last sound is <b>sh</b>, two letters: <b>fish</b>.', pay: 'You heard the sh!', w: 'fish' },
review: [['drum', 'Tap the drum.'], ['swim', 'Fish swim in the pond.']],
heart: [['are', 'We are here.'], ['were', 'We were at home.']],
done: { say: 'I can spell sh and th words!', pic: '/pics/g1-tooth-cover.webp', alt: 'Shmuli grins at the table showing a gap in his front teeth while Eli looks amazed',
 home: 'Look for sh and th at home: a dish, a bath, a shoe. Say each one slowly.' }
});
