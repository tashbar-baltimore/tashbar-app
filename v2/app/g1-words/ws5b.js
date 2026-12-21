/* v2/app/g1-words/ws5b.js: Level 1 Word Study, Unit 5b (double endings: ck, ff, ll, ss). Code WS.G1.U05B.
   SOURCE: Mrs. Khaver's Phonics practice 1 packet (docs/v2-all/khaver-core/sources/phonics-k1.md): after the short vowels,
   "double endings -ck, -ff, -ll, -ss", before the digraphs. Words are our own, same pattern: one short vowel, then the double ending.
   Rules taught (checked against words that break them): after one short vowel at the end of a short word, the k sound is most often ck
   (duck, back, sock; not after a long vowel: bike); f, l and s are often doubled (off, bell, kiss), not always (bus, yes, if, gas, pal:
   P.other, heard in the missing-sound question). Heart words that break the short-vowel rule: put, full (u says the sound in book).
   Builds on: Unit 5, short u. Engine: l1-unit.js (pattern mode). Every word he reads: no blends, no sh/th/ch yet (check-read.js). */
L1U({
id: 'g1-ws5b', scene: 'pita', skill: 'I can spell words that end in ck, ff, ll and ss.', builds: 'Short u words (sun, bug)',
game: { game: 'snowline', skill: 'WS.G1.U05B' },
v: '', known: ['a', 'i', 'o', 'e', 'u'],
words: ['duck', 'back', 'sock', 'kick', 'neck', 'bell', 'hill', 'yell', 'mess', 'kiss', 'off', 'cuff'],
SENT: {
 duck: 'The ___ is in the mud.', back: 'Hop is on Abba’s ___.', sock: 'Hop is in a red ___.', kick: 'I can ___ it to Eli.',
 neck: 'Pat the cat on its ___.', bell: 'Zeidy has a big ___.', hill: 'Run up the ___!', yell: 'Do not ___ at Hop.',
 mess: 'The den is a big ___.', kiss: 'We ___ the mezuzah.', off: 'Get ___ the bed, Hop!', cuff: 'His ___ has a rip.'
},
pat: { test: /^[^aeiou]*[aeiou](ck|ll|ss|ff|zz)$/,
 sort: [['ends like duck: ck', ['duck', 'lock', 'sock', 'clock', 'truck']], ['ends like bell: ll', ['bell', 'shell', 'well']]],
 findSay: 'Tap the pictures that end like duck.', sortSay: 'Sort by the last sound.',
 near: ['t', 'p', 'g', 'n', 'm', 'd', 'b', 'k', 'l', 's', 'f'],
 at: function (u) { return u.length - 1; },
 other: ['bus', 'yes', 'gas', 'if', 'pal', 'cat', 'hen', 'cup'],
 read: ['lock', 'sock', 'bell', 'duck'] },
hook: { label: 'Mud', title: 'Pita in the <em>mud</em>', pic: '/pics/g1-pita-p2.webp', alt: 'Pita the donkey rolls on her back in the mud with a big grin while Hop peeks from a bucket',
 lines: ['Pita is on its <b>back</b>!', 'Mud is on Pita’s neck.'],
 point: ['Say <b>back</b>: b, a, ck.', 'After a short vowel, the k sound at the end is most often <b>ck</b>.'], key: { parts: ['b', 'a', 'ck'], at: [2] } },
warm: [['bun', 'Eli has a hot bun.'], { w: 'cup', pos: 1 }],
teach: [
 { label: 'ck', title: 'Watch me spell <em>duck</em>.', pic: '/pics/kabc-pic-duck.webp', parts: ['d', 'u', 'ck'],
   notes: ['First sound: <b>d</b>.', 'Then the vowel: <b>u</b>, like umbrella.', 'Last sound: k. After a short vowel, write <b>ck</b>.'], end: 'd · u · ck. <b>duck</b>! Two letters, one sound: ck.' },
 { label: 'll', title: 'Watch me spell <em>bell</em>.', pic: '/pics/hand-bell.webp', parts: ['b', 'e', 'll'],
   notes: ['First sound: <b>b</b>.', 'Then the vowel: <b>e</b>, like egg.', 'Last sound: l. After a short vowel at the end, l is often doubled: <b>ll</b>.'], end: 'b · e · ll. <b>bell</b>! The two l’s say one sound.' },
 { label: 'ff, ss', title: 'Watch me spell <em>off</em>.', parts: ['o', 'ff'],
   notes: ['First the vowel: <b>o</b>, like octopus.', 'Last sound: f. At the end, f is often doubled: <b>ff</b>. So is s: kiss, mess.'], end: 'o · ff. <b>off</b>! Often, not always: bus and yes have one s.' }],
who: { kind: 'who', say: 'How do you spell "duck"? Who’s right?',
 opts: [{ name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'duck' }, { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'duk' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'dock' }], right: 0,
 why: 'd · u · ck. After a short vowel, the k sound at the end is most often <b>ck</b>: <b>duck</b>.', pay: 'Naftali used ck!', hint: 'Is the u short? Then the end is most often ck.' },
we3: 'neck',
chain: ['back', 'sack', 'sock', 'lock', 'luck', 'duck', 'tuck'],
oops: { say: 'Eli wrote this. Tap where it went wrong.', pic: '/pics/core-f-cast-eli.webp', alt: 'Eli', wrote: 'Run up the <b>hil</b>!',
 marks: [{ gap: 3 }, { at: 0 }, { at: 1 }],
 why: 'h · i · ll. After a short vowel at the end, l is often doubled: <b>hill</b>.', pay: 'You doubled the l!', w: 'hill' },
review: [['tub', 'Hop is in the tub.'], { w: 'sun', pos: 2 }],
heart: [['put', 'Put it on the mat.'], ['full', 'The cup is full.']],
done: { say: 'I can spell ck, ff, ll and ss!', pic: '/pics/g1-pita-p8.webp', alt: 'Pita eats the fig while Shmuli, covered in mud, laughs with Eli and Zeidy and Hop sits on his shoulder',
 home: 'Find a lock, a bell or a sock. Say the last sound.' }
});
