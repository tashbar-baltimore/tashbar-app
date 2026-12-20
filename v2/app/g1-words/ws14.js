/* v2/app/g1-words/ws14.js: Level 1 Word Study, Unit 14 (long i: i, y, igh). Code WS.G1.U14.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, long i (i, y, igh) (her list was not read in full: the words are our own, same pattern):
   my fly cry dry sky try high night light right might tight. Our own sentences (6 words or fewer). Left out: hi (high), by (buy, bye).
   Builds on: Unit 13 (more than one spelling of a long vowel) and Unit 10 (i_e). Engine: l1-unit.js (pattern mode; igh is one tile). */
L1U({
id: 'g1-ws14', scene: 'sukkah', skill: 'I can read and spell long i words with y and igh.', builds: 'Long o (boat, snow)',
game: { game: 'snowline', skill: 'WS.G1.U14' },
v: 'i', known: ['a', 'i', 'o', 'e', 'u'],
words: ['my', 'fly', 'cry', 'dry', 'sky', 'try', 'high', 'night', 'light', 'right', 'might', 'tight'],
SENT: {
 my: 'This is ___ hat.', fly: 'Hop can not ___.', cry: 'Did the cub ___?', dry: 'The sun will ___ the mat.',
 sky: 'The sun is in the ___.', try: 'Let me ___ it.', high: 'The kite is up ___.', night: 'We sleep at ___.',
 light: 'Shut off the ___.', right: 'That is ___!', might: 'It ___ snow.', tight: 'My hat is ___.'
},
pat: { test: /igh|^[^aeiou]+y$/, isLong: /igh|y$|i[^aeiou]e$/, ls: ['short i, like pin', 'long i, like kite'],
 sort: [['long i, like kite', ['kite', 'pipe', 'ice', 'bike', 'spider', 'light']], ['short i, like pin', ['pin', 'fish', 'chicks', 'ink']]],
 findSay: 'Tap the pictures with long i.', sortSay: 'Sort: long i or short i?',
 near: ['t', 'n', 'l', 'r', 'f', 's', 'k', 'd'],
 other: ['pin', 'kit', 'hid', 'rid', 'fin', 'bit', 'dim', 'rip'],
 read: ['light', 'kite', 'bike', 'pipe'] },
hook: { label: 'A light', title: 'It is <em>night</em>.', pic: '/pics/g1-barn-p5.webp', alt: 'Eli holds on to Shmuli in the dark barn as Zeidy lifts a lantern',
 lines: ['Hop can not see!', 'Zeidy has a <b>light</b>.'],
 point: ['Say <b>light</b>: l, igh, t.', 'Three letters, i, g, h, say <b>long i</b>.'], key: { parts: ['l', 'igh', 't'], at: [1] } },
warm: [['goat', 'A goat eats grass.'], ['go', 'Let us go outside.']],
teach: [
 { label: 'y', title: 'Watch me spell <em>my</em>.', parts: ['m', 'y'],
   notes: ['First sound: <b>m</b>.', 'Then <b>y</b>. In my, fly and sky, y says long i.'], end: 'm · y. <b>my</b>! Also fly and sky.' },
 { label: 'igh', title: 'Watch me spell <em>night</em>.', parts: ['n', 'igh', 't'],
   notes: ['First sound: <b>n</b>.', 'Then <b>igh</b>. Three letters say long i.', 'Last sound: <b>t</b>.'], end: 'n · igh · t. <b>night</b>!' },
 { label: 'light', title: 'Watch me spell <em>light</em>.', pic: '/pics/px-light.webp', parts: ['l', 'igh', 't'],
   notes: ['First sound: <b>l</b>.', 'Then <b>igh</b>, long i.', 'Last sound: <b>t</b>.'], end: 'l · igh · t. <b>light</b>!' }],
who: { kind: 'who', say: 'How do you spell "night"? Who’s right?',
 opts: [{ name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'nit' }, { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'night' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'net' }], right: 1,
 why: 'n · igh · t. The i says its name, spelled <b>igh</b>: <b>night</b>.', pay: 'Naftali used igh!', hint: 'Does the i say its name?' },
we3: 'sky',
chain: ['fit', 'fight', 'light', 'might', 'night', 'right', 'bright'],
oops: { say: 'Shmuli wrote this. Tap where it went wrong.', pic: '/pics/core-f-cast-shmuli.webp', alt: 'Shmuli', wrote: 'A bee can <b>fli</b>.',
 marks: [{ at: 2 }, { at: 0 }, { at: 1 }],
 why: 'f · l · y. Here long i is spelled <b>y</b>: <b>fly</b>.', pay: 'You used the y!', w: 'fly' },
review: [['boat', 'The boat floats on the lake.'], ['snow', 'We play in the snow.']],
heart: [['eye', 'Close one eye.'], ['buy', 'We buy milk at the store.']],
done: { say: 'I can read and spell long i words!', pic: '/pics/g1-barn-p1.webp', alt: 'Zeidy ties a string of lights to a tree beside a picnic table',
 home: 'Look at the sky at night. Say sky, night and light slowly.' }
});
