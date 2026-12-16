/* v2/app/g1-words/ws11.js: Level 1 Word Study, Unit 11 (long o and u, o_e and u_e). Code WS.G1.U11.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, long o and u (o_e, u_e) (her list was not read in full: the words are our own, same pattern):
   home bone rope nose hope note joke stone cute cube mule tube. Our own sentences (6 words or fewer).
   Builds on: Units 9-10, magic e with a and i. Engine: l1-unit.js (pattern mode). */
L1U({
id: 'g1-ws11', skill: 'I can read and spell long o and long u words with magic e.', builds: 'Long i with magic e (kite, pine)',
game: { game: 'snowline', skill: 'WS.G1.U11' },
v: 'o', known: ['a', 'i', 'o', 'e', 'u'],
words: ['home', 'bone', 'rope', 'nose', 'hope', 'note', 'joke', 'stone', 'cute', 'cube', 'mule', 'tube'],
SENT: {
 home: 'We walk ___ after school.', bone: 'The dog has a ___.', rope: 'Hold on to the ___.', nose: 'I smell with my ___.',
 hope: 'I ___ it is sunny.', note: 'Abba wrote me a ___.', joke: 'Tell me a funny ___.', stone: 'A ___ fell in the lake.',
 cute: 'The puppy is so ___.', cube: 'An ice ___ is cold.', mule: 'A ___ can carry a pack.', tube: 'Squeeze the ___ of glue.'
},
pat: { test: /^[^aeiou]+[ou][^aeiou]e$/, ls: { o: ['short o, like hop', 'long o, like cone'], u: ['short u, like cub', 'long u, like cube'] },
 sort: [['long o, like cone', ['cone', 'rope', 'phone', 'boat', 'goat', 'coat']], ['short o, like hop', ['mop', 'pot', 'top', 'box', 'fox', 'lock', 'sock', 'clock']]],
 findSay: 'Tap the pictures with long o.', sortSay: 'Sort: long o or short o?',
 near: ['t', 'p', 'm', 'n', 'd', 'k', 'l', 'b', 's'],
 other: ['hop', 'not', 'cub', 'tub', 'cut', 'rob', 'hug', 'mop'],
 read: ['cone', 'rope', 'cube', 'phone'] },
eNote: ['The e makes the vowel say its name', 'Without the e, the vowel is short'],
hook: { label: 'No nose!', title: 'The snowman has no <em>nose</em>!', pic: '/pics/g1-snow-p4.webp', alt: 'Shmuli looks puzzled beside a snowman with eyes but no nose while Eli points at its face',
 lines: ['The snowman has eyes.', 'But it has no <b>nose</b>!', 'In nose, the o says its name.', 'The e at the end is quiet: a <b>magic e</b>.'] },
warm: [['bike', 'I ride my bike.'], ['gate', 'Shut the gate, please.']],
teach: [
 { label: 'o_e', title: 'Watch me spell <em>cone</em>.', pic: '/pics/ws-w-cone.webp', parts: ['c', 'o', 'n', 'e'],
   notes: ['First sound: <b>c</b>.', 'Then <b>o</b>. Here it says its name: long o.', 'Then <b>n</b>.', 'Last, a quiet <b>e</b>. It makes the o say its name.'], end: 'c · o · n · e. <b>cone</b>! Without the e, the o is short.' },
 { label: 'rope', title: 'Watch me spell <em>rope</em>.', pic: '/pics/ws-w-rope.webp', parts: ['r', 'o', 'p', 'e'],
   notes: ['First sound: <b>r</b>.', 'Then <b>o</b>, long o.', 'Then <b>p</b>.', 'Last, the quiet <b>e</b>.'], end: 'r · o · p · e. <b>rope</b>!' },
 { label: 'u_e', title: 'Watch me spell <em>cube</em>.', pic: '/pics/px-cube.webp', parts: ['c', 'u', 'b', 'e'],
   notes: ['First sound: <b>c</b>.', 'Then <b>u</b>. Here it says its name: long u.', 'Then <b>b</b>.', 'Last, the quiet <b>e</b>.'], end: 'c · u · b · e. <b>cube</b>! Without the e, it is cub.' }],
who: { kind: 'who', say: 'How do you spell "hope"? Who’s right?',
 opts: [{ name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'hop' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'hope' }], right: 1,
 why: 'In <b>hope</b> the o says its name, so it needs the magic e. (hop has a short o.)', pay: 'Eli used the magic e!', hint: 'Does the o say its name here? Add the magic e.' },
we3: 'joke',
chain: ['cut', 'cute', 'mute', 'mule', 'mole', 'hole', 'home'],
oops: { say: 'Eli wrote this. What went wrong?', pic: '/pics/core-f-cast-eli.webp', alt: 'Eli', wrote: 'Hold on to the <b>rop</b>.',
 opts: ['rope needs a magic e for long o.', 'The first sound is wrong.', 'A sound is missing in the middle.'], right: 0,
 why: 'In <b>rope</b> the o says its name, so add the magic e: <b>rope</b>.', pay: 'You added the magic e!', w: 'rope' },
review: [['cake', 'Ima baked a cake.'], ['kite', 'Fly the kite up high.']],
heart: [['love', 'I love my family.'], ['done', 'I am done!']],
done: { say: 'I can spell long o and u words!', pic: '/pics/g1-snow-p5.webp', alt: 'Shmuli presses a round purple plum onto the snowman as a nose while Eli laughs',
 home: 'say hop and hope, cub and cube. Which one says its name?' }
});
