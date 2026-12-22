/* v2/app/g1-words/ws13.js: Level 1 Word Study, Unit 13 (long o: o, oa, ow). Code WS.G1.U13.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, long o (o, oa, ow) (her list was not read in full: the words are our own, same pattern):
   go no so boat goat coat road soap snow grow show slow. Our own sentences (6 words or fewer). No ow words that say "ow" (cow, now) yet.
   Builds on: Unit 12 (two letters for one long vowel). Engine: l1-unit.js (pattern mode; oa and ow are one tile). */
L1U({
id: 'g1-ws13', scene: 'snow', skill: 'I can read and spell long o words with o, oa and ow.', builds: 'Long e (bee, leaf)',
game: { game: 'snowline', skill: 'WS.G1.U13' },
v: 'o', known: ['a', 'i', 'o', 'e', 'u'],
words: ['go', 'no', 'so', 'boat', 'goat', 'coat', 'road', 'soap', 'snow', 'grow', 'show', 'slow'],
SENT: {
 go: 'Let us ___ home.', no: 'I said ___, thank you.', so: 'I am ___ glad!', boat: 'The ___ floats on the lake.',
 goat: 'A ___ eats grass.', coat: 'Zip up the ___.', road: 'A bus is on the ___.', soap: 'Wash with ___.',
 snow: 'We slide in the ___.', grow: 'Plants ___ in the sun.', show: 'Can you ___ me?', slow: 'The goat is ___.'
},
pat: { test: /oa|ow|^[^aeiou]+o$/, isLong: /oa|ow|^[^aeiou]+o$|o[^aeiou]e$/, ls: ['short o, like hop', 'long o, like boat'],
 sort: [['long o, like boat', ['boat', 'goat', 'coat', 'phone', 'cone', 'rope']], ['short o, like hop', ['mop', 'pot', 'top', 'box', 'fox', 'lock', 'sock', 'clock']]],
 findSay: 'Tap the pictures with long o.', sortSay: 'Sort: long o or short o?',
 near: ['t', 'p', 'm', 'n', 'd', 's', 'l', 'g'],
 other: ['hop', 'pot', 'not', 'got', 'mop', 'rob', 'dot', 'sock'],
 read: ['boat', 'goat', 'coat', 'toast'] },
hook: { label: 'Snow!', title: 'Hop and the <em>snow</em>', pic: '/pics/g1-snow-p1.webp', alt: 'Snow falls outside a window while Shmuli and Eli press their hands to the glass',
 lines: ['Hop sees <b>snow</b>!', 'It is on his nose.'],
 point: ['Say <b>snow</b>: s, n, ow.', 'Here o and w say <b>long o</b>.'], key: { parts: ['s', 'n', 'ow'], at: [2] } },
warm: [['tree', 'A bird is in the tree.'], ['eat', 'We eat lunch at noon.']],
teach: [
 { label: 'o', title: 'Watch me spell <em>go</em>.', parts: ['g', 'o'],
   notes: ['First sound: <b>g</b>.', 'Then <b>o</b>. In go, no and so, o says its name.'], end: 'g · o. <b>go</b>! Also no and so.' },
 { label: 'oa', title: 'Watch me spell <em>boat</em>.', pic: '/pics/kabc-pic-boat.webp', parts: ['b', 'oa', 't'],
   notes: ['First sound: <b>b</b>.', 'Then <b>oa</b>. The o and a say long o.', 'Last sound: <b>t</b>.'], end: 'b · oa · t. <b>boat</b>!' },
 { label: 'ow', title: 'Watch me spell <em>snow</em>.', parts: ['s', 'n', 'ow'],
   notes: ['First sound: <b>s</b>.', 'Next sound: <b>n</b>. The s and n: a blend.', 'Then <b>ow</b>. Here o and w say long o.'], end: 's · n · ow. <b>snow</b>! At the end, long o is often ow.' }],
who: { kind: 'who', say: 'How do you spell "coat"? Who’s right?',
 opts: [{ name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'coat' }, { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'cot' }, { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'cat' }], right: 0,
 why: 'c · oa · t. The o says its name: <b>coat</b>. (Cot has a short o.)', pay: 'Eli heard the long o!', hint: 'Does the o say its name?' },
we3: 'soap',
chain: ['got', 'goat', 'boat', 'coat', 'cot', 'hot', 'hop'],
oops: { say: 'Eli wrote this. Tap where it went wrong.', pic: '/pics/core-f-cast-eli.webp', alt: 'Eli', wrote: 'The bus is on the <b>rod</b>.',
 marks: [{ at: 1 }, { at: 0 }, { at: 2 }],
 why: 'r · oa · d. The o says its name: <b>road</b>.', pay: 'You fixed the long o!', w: 'road' },
review: [['feet', 'I have two feet.'], ['leaf', 'A leaf fell from the tree.']],
heart: [['do', 'What do you want?'], ['who', 'Who is at the door?']],
done: { say: 'I can read and spell long o words!', pic: '/pics/g1-snow-p6.webp', alt: 'Abba in the doorway holds out two warm coats as Shmuli and Eli run toward him',
 home: 'Find a coat, soap or a bowl. Say it: do you hear long o?' }
});
