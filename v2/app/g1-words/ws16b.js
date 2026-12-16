/* v2/app/g1-words/ws16b.js: Level 1 Word Study, Unit 16b (oo, as in moon and book). Code WS.G1.U16B.
   SOURCE: Mrs. Khaver's Phonics practice 1 packet (docs/v2-all/khaver-core/sources/phonics-k1.md): "first vowel teams (ai, oo ...)".
   Words are our own, same pattern. Rules taught (checked against words that break them): two letters, o and o, say one sound;
   most often the sound in moon (moon, food, pool), and in some words the sound in book (book, look, good, foot). Not every oo word
   says one of them (door, floor: not in Level 1). Builds on: Unit 16, ou ow oi oy. Engine: l1-unit.js (pattern mode, team oo). */
L1U({
id: 'g1-ws16b', skill: 'I can read and spell words with oo.', builds: 'ou, ow, oi and oy (cow, coin)',
game: { game: 'snowline', skill: 'WS.G1.U16B' },
v: '', known: ['a', 'i', 'o', 'e', 'u'], teams: ['oo'],
words: ['moon', 'spoon', 'room', 'food', 'pool', 'tooth', 'boot', 'zoo', 'book', 'look', 'good', 'foot'],
SENT: {
 moon: 'The ___ is up at night.', spoon: 'Eat it with a ___.', room: 'Hop is in my ___.', food: 'The ___ is hot.',
 pool: 'We swim in the ___.', tooth: 'Shmuli lost a ___.', boot: 'Eli has a red ___.', zoo: 'Big cats are at the ___.',
 book: 'Abba reads a ___.', look: 'Eli, ___ at the moon!', good: 'The cake is ___.', foot: 'Hop sat on my ___.'
},
pat: { test: /^[^aeiou]*oo[^aeiou]*$/,
 sort: [['oo, like moon', ['moon', 'spoon', 'tooth', 'broom']], ['long o, like cone', ['cone', 'rope', 'phone', 'boat', 'goat', 'coat']]],
 findSay: 'Tap the pictures with oo, like moon.', sortSay: 'Sort: oo like moon, or long o like cone?',
 near: ['oo', 'o', 'u', 'oa', 'ow', 'a', 'e', 'i'],
 at: function (u) { for (var k = 0; k < u.length; k++) if (u[k] === 'oo') return k; return 0; },
 other: ['mop', 'pot', 'top', 'hop', 'not', 'dog', 'cot', 'log'],
 read: ['moon', 'spoon', 'tooth', 'broom'] },
hook: { label: 'A tooth', title: 'Look! A <em>tooth</em>!', pic: '/pics/g1-tooth-p7.webp', alt: 'Eli holds up the bitten toast and points at a tiny tooth stuck in the jam while Shmuli and Abba lean in with delight',
 lines: ['A <b>tooth</b> is in the jam!', 'Shmuli lost his tooth.'],
 point: ['Say <b>tooth</b>: t, oo, th.', 'Two letters, o and o, say <b>one</b> sound.'], key: { parts: ['t', 'oo', 'th'], at: [1] } },
warm: [['rain', 'We got wet in the rain.'], { w: 'coin', pos: 1 }],
teach: [
 { label: 'oo', title: 'Watch me spell <em>moon</em>.', pic: '/pics/kabc-pic-moon.webp', parts: ['m', 'oo', 'n'],
   notes: ['First sound: <b>m</b>.', 'Then the sound in moon: <b>oo</b>. Two letters, one sound.', 'Last sound: <b>n</b>.'], end: 'm · oo · n. <b>moon</b>!' },
 { label: 'oo again', title: 'Watch me spell <em>spoon</em>.', pic: '/pics/kabc-pic-spoon.webp', parts: ['s', 'p', 'oo', 'n'],
   notes: ['First sounds: <b>s</b>, <b>p</b>.', 'Then <b>oo</b>, like moon.', 'Last sound: <b>n</b>.'], end: 's · p · oo · n. <b>spoon</b>!' },
 { label: 'oo in book', title: 'Watch me spell <em>book</em>.', pic: '/pics/t2c-worn-old-book.webp', parts: ['b', 'oo', 'k'],
   notes: ['First sound: <b>b</b>.', 'Then a short sound, like in look. It is spelled <b>oo</b> too.', 'Last sound: <b>k</b>.'], end: 'b · oo · k. <b>book</b>! oo can say the sound in moon, or the sound in book.' }],
who: { kind: 'who', say: 'How do you spell "food"? Who’s right?',
 opts: [{ name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'fud' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'fode' }, { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'food' }], right: 2,
 why: 'The sound in moon and food is spelled <b>oo</b>: <b>food</b>.', pay: 'Naftali used oo!', hint: 'Say moon, then food. Which two letters say that sound?' },
we3: 'pool',
chain: ['moon', 'noon', 'soon', 'spoon', 'spool', 'stool', 'tool'],
oops: { say: 'Eli wrote this. Tap where it went wrong.', pic: '/pics/core-f-cast-eli.webp', alt: 'Eli', wrote: 'Hop sat on my <b>fut</b>.',
 marks: [{ at: 1 }, { at: 0 }, { at: 2 }],
 why: 'Foot has the sound in book. It is spelled <b>oo</b>: <b>foot</b>.', pay: 'You found the oo!', w: 'foot' },
review: [['cow', 'The cow is in the barn.'], ['boat', 'The boat is on the lake.']],
heart: [['would', 'I would like a book.'], ['should', 'You should look.']],
done: { say: 'I can spell oo words!', pic: '/pics/g1-tooth-p3.webp', alt: 'Shmuli covers his mouth with both hands in surprise and Eli gasps while Abba, in an apron at the counter, turns around smiling',
 home: 'Say moon and book. Find a spoon and a book at home.' }
});
