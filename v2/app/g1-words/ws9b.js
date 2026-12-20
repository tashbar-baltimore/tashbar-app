/* v2/app/g1-words/ws9b.js: Level 1 Word Study, Unit 9b (long a spelled ai, ay). Code WS.G1.U09B.
   SOURCE: Mrs. Khaver's Phonics practice 1 packet (docs/v2-all/khaver-core/sources/phonics-k1.md): "first vowel teams (ai, oo ...)".
   Words are our own, same pattern. Rules taught (checked against words that break them): two letters, a and i, say long a (rain);
   ai is never at the end of a word; at the end, long a is most often ay (day, play; not always: they). In the middle, long a can be ai (rain)
   or a magic e (cake): no rule tells them apart, so each word is learned (review g1-words-f-rev5: 'in the middle most often ai' was false).
   Builds on: Unit 9, long a with magic e. Engine: l1-unit.js (pattern mode, teams ai, ay). Every word he reads: check-read.js. */
L1U({
id: 'g1-ws9b', scene: 'sukkah', skill: 'I can read and spell long a words with ai and ay.', builds: 'Long a with magic e (cake, gate)',
game: { game: 'snowline', skill: 'WS.G1.U09B' },
v: '', known: ['a', 'i', 'o', 'e', 'u'], teams: ['ai', 'ay'],
words: ['rain', 'train', 'paint', 'nail', 'mail', 'tail', 'wait', 'day', 'play', 'tray', 'hay', 'stay'],
SENT: {
 rain: 'We got wet in the ___.', train: 'The ___ is fast.', paint: 'Eli can ___ the gate.', nail: 'Abba hit the ___.',
 mail: 'Is the ___ in the box?', tail: 'The cat has a long ___.', wait: 'Eli, ___ a bit!', day: 'It is a hot ___.',
 play: 'We ___ tag.', tray: 'Put the cups on the ___.', hay: 'Hop sat in the ___.', stay: 'Hop, ___ in the box!'
},
pat: { test: /^[^aeiou]*(ai[^aeiouy]+|ay)$/,
 /* the ai pile first, so 'tap every' has 3 right ones that change; clay dropped (review: a first grader names that card rock, cup or pot) */
 sort: [['long a in the middle: ai', ['train', 'nail', 'snail']], ['long a at the end: ay', ['hay', 'tray']]],
 findSay: 'Long a in the middle? Tap each one.', sortSay: 'Where is long a? Sort.',
 near: ['a', 'ai', 'ay', 'e', 'i', 'o', 'ee', 'oa'],
 at: function (u) { for (var k = 0; k < u.length; k++) if (u[k] === 'ai' || u[k] === 'ay') return k; return 0; },
 other: ['cap', 'ran', 'man', 'pan', 'hat', 'tap', 'cat', 'map'],
 read: ['train', 'nail', 'hay', 'tray'] },
hook: { label: 'Rain', title: 'Rain, <em>rain</em>!', pic: '/pics/g1-sukkah-p3.webp', alt: 'Shmuli, Eli and Abba run through the pouring rain with a box held over their heads, laughing, while Hop peeks out of the box',
 lines: ['The <b>rain</b> hits the box.', 'Run, Shmuli! Run, Eli!'],
 point: ['Say <b>rain</b>: r, ai, n.', 'Two letters, a and i, say <b>long a</b>.'], key: { parts: ['r', 'ai', 'n'], at: [1] } },
warm: [['cake', 'Ima made a big cake.'], { w: 'sink', pos: 2 }],
teach: [
 { label: 'ai', title: 'Watch me spell <em>train</em>.', pic: '/pics/ws-w-train.webp', parts: ['t', 'r', 'ai', 'n'],
   notes: ['First sounds: <b>t</b>, <b>r</b>.', 'Then long a, in the middle. In train, it is <b>ai</b>.', 'Last sound: <b>n</b>.'], end: 't · r · ai · n. <b>train</b>!' },
 { label: 'ay', title: 'Watch me spell <em>hay</em>.', pic: '/pics/ws-w-hay.webp', parts: ['h', 'ay'],
   notes: ['First sound: <b>h</b>.', 'Then long a, at the end. At the end, it is most often <b>ay</b>, never ai.'], end: 'h · ay. <b>hay</b>!' },
 { label: 'ai or ay', title: 'Watch me spell <em>play</em>.', parts: ['p', 'l', 'ay'],
   notes: ['First sounds: <b>p</b>, <b>l</b>.', 'Long a is at the end. So: <b>ay</b>.'], end: 'p · l · ay. <b>play</b>! At the end: ay, like play. In the middle: ai, like rain, or a magic e, like cake.' }],
who: { kind: 'who', say: 'How do you spell "tray"? Who’s right?',
 opts: [{ name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'trai' }, { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'tray' }, { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'trae' }], right: 1,
 why: 'Long a is at the end of <b>tray</b>. At the end, it is most often <b>ay</b>.', pay: 'Shmuli used ay at the end!', hint: 'Where is the long a: in the middle or at the end?' },
we3: 'mail',
chain: ['rain', 'pain', 'paid', 'maid', 'mail', 'nail', 'tail'],
oops: { say: 'Shmuli wrote this. Tap where it went wrong.', pic: '/pics/core-f-cast-shmuli.webp', alt: 'Shmuli', wrote: 'It is a hot <b>dai</b>.',
 marks: [{ at: 2 }, { at: 0 }, { gap: 3 }],
 why: 'Long a is at the end of <b>day</b>. At the end, it is most often <b>ay</b>: <b>day</b>.', pay: 'You know ay at the end!', w: 'day' },
review: [['gate', 'Shut the gate, Eli.'], ['king', 'The king has a big hat.']],
heart: [['again', 'We play again.'], ['many', 'Many trains go by.']],
done: { say: 'I can spell ai and ay!', pic: '/pics/g1-sukkah-p8.webp', alt: 'Eli laughs with his hands out as a drop of rain splashes on his kippah in the sukkah, while Abba, Shmuli and Zeidy laugh',
 home: 'Say rain and play. Is long a in the middle or at the end?' }
});
