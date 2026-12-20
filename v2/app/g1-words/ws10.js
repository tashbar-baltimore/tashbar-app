/* v2/app/g1-words/ws10.js: Level 1 Word Study, Unit 10 (long i, i_e). Code WS.G1.U10.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, long i (i_e) (her list was not read in full: the words are our own, same pattern):
   kite bike like hike time lime pine line nine ride hide five. Our own sentences (6 words or fewer).
   Builds on: Unit 9, long a with magic e. Engine: l1-unit.js (pattern mode). */
L1U({
id: 'g1-ws10', scene: 'snow', skill: 'I can read and spell long i words with magic e.', builds: 'Long a with magic e (cake, gate)',
game: { game: 'snowline', skill: 'WS.G1.U10' },
v: 'i', known: ['a', 'i', 'o', 'e', 'u'],
words: ['kite', 'bike', 'like', 'hike', 'time', 'lime', 'pine', 'line', 'nine', 'ride', 'hide', 'five'],
SENT: {
 kite: 'The ___ is up!', bike: 'I ride my ___.', like: 'I ___ cake.', hike: 'We ___ up the hill.',
 time: 'It is ___ to go.', lime: 'Ima cut a ___.', pine: 'A ___ has sap.', line: 'Stand in ___.',
 nine: 'I have ___ pens.', ride: 'We ___ a bike.', hide: 'Hop can ___ in the grass.', five: 'Shmuli is ___.'
},
pat: { test: /^[^aeiou]+i[^aeiou]e$/, ls: ['short i, like pin', 'long i, like kite'],
 sort: [['long i, like kite', ['kite', 'pipe', 'ice', 'bike']], ['short i, like pin', ['pin', 'fish', 'chicks', 'ink']]],
 findSay: 'Tap the pictures with long i.', sortSay: 'Sort: long i or short i?',
 near: ['t', 'p', 'm', 'n', 'd', 'k', 'l'],
 other: ['pin', 'kit', 'hid', 'rid', 'fin', 'bit', 'dim', 'rip'],
 read: ['kite', 'pipe', 'bike', 'slide', 'dime'] },
eNote: ['The e makes the i say its name', 'Without the e, the i is short'],
hook: { label: 'Dive!', title: 'Time to <em>dive</em>!', pic: '/pics/g1-snow-p2.webp', alt: 'Shmuli and Eli in sweaters, mittens and hats leap joyfully into deep fresh snow',
 lines: ['Shmuli and Eli <b>dive</b> in!'],
 point: ['Say <b>dive</b>: d, i, v. The i says its name: <b>long i</b>.', 'The e at the end is quiet: a <b>magic e</b>.'], key: { parts: ['d', 'i', 'v', 'e'], at: [1, 3] } },
warm: [['cake', 'Ima baked a cake.'], ['gate', 'Shut the gate, please.']],
teach: [
 { label: 'magic e', title: 'Watch me spell <em>pine</em>.', parts: ['p', 'i', 'n', 'e'],
   notes: ['First sound: <b>p</b>.', 'Then <b>i</b>. Here it says its name: long i.', 'Then <b>n</b>.', 'Last, a quiet <b>e</b>. It makes the i say its name.'], end: 'p · i · n · e. <b>pine</b>! Without the e, it is pin.' },
 { label: 'kite', title: 'Watch me spell <em>kite</em>.', pic: '/pics/kabc-pic-kite.webp', parts: ['k', 'i', 't', 'e'],
   notes: ['First sound: <b>k</b>.', 'Then <b>i</b>, long i.', 'Then <b>t</b>.', 'Last, the quiet <b>e</b>.'], end: 'k · i · t · e. <b>kite</b>!' },
 { label: 'pipe', title: 'Watch me spell <em>pipe</em>.', pic: '/pics/ws-w-pipe.webp', parts: ['p', 'i', 'p', 'e'],
   notes: ['First sound: <b>p</b>.', 'Then <b>i</b>, long i.', 'Then <b>p</b>.', 'Last, the quiet <b>e</b>.'], end: 'p · i · p · e. <b>pipe</b>!' }],
who: { kind: 'who', say: 'How do you spell "pine"? Who’s right?',
 opts: [{ name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'pin' }, { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'pane' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'pine' }], right: 2,
 why: 'In <b>pine</b> the i says its name, so it needs the magic e. (Pin has a short i.)', pay: 'Eli used the magic e!', hint: 'Does the i say its name here? Add the magic e.' },
we3: 'time',
chain: ['pin', 'pine', 'line', 'lime', 'time', 'tide', 'ride'],
oops: { say: 'Shmuli wrote this. Tap where it went wrong.', pic: '/pics/core-f-cast-shmuli.webp', alt: 'Shmuli', wrote: 'I ride my <b>bik</b>.',
 marks: [{ gap: 3 }, { at: 0 }, { at: 1 }],
 why: 'In <b>bike</b> the i says its name, so add the magic e: <b>bike</b>.', pay: 'You added the magic e!', w: 'bike' },
review: [['cape', 'The king has a red cape.'], ['pin', 'I lost a pin.']],
heart: [['have', 'I have a kite.'], ['give', 'Give me the ball.']],
done: { say: 'I can read and spell long i words!', pic: '/pics/g1-snow-cover.webp', alt: 'Shmuli and Eli stand proudly beside a snowman with a black hat, carrot nose and red scarf',
 home: 'Say pin and pine, kit and kite. Which one says its name?' }
});
