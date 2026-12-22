/* v2/app/g1-words/ws6.js: Level 1 Word Study, Unit 6 (blends). Code WS.G1.U06.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, blends (her list was not read in full: the words are our own, same pattern):
   flag frog drum plum clap swim sled spin nest tent belt jump. Our own sentences (6 words or fewer).
   Builds on: Unit 5, short u. A blend is two sounds side by side; he says both. Engine: l1-unit.js (pattern mode). */
L1U({
id: 'g1-ws6', scene: 'snack', skill: 'I can hear, read and spell words with blends.', builds: 'Double endings (duck, bell)',
game: { game: 'snowline', skill: 'WS.G1.U06' },
v: '', known: ['a', 'i', 'o', 'e', 'u'],
words: ['flag', 'frog', 'drum', 'plum', 'clap', 'swim', 'sled', 'spin', 'nest', 'tent', 'belt', 'jump'],
SENT: {
 flag: 'The ___ is red.', frog: 'Hop is a ___.', drum: 'Tap the ___!', plum: 'Ima has a red ___.',
 clap: 'We ___ and hop.', swim: 'Hop can ___ in the pond.', sled: 'The ___ is fast.', spin: 'Can you ___ the top?',
 nest: 'The ___ is on a stump.', tent: 'We sat in a ___.', belt: 'Abba has a black ___.', jump: 'Hop can ___ up!'
},
pat: { test: /^(?:(?:bl|cl|fl|gl|pl|sl|br|cr|dr|fr|gr|pr|tr|sk|sm|sn|sp|st|sw)[aeiou][b-df-hj-np-tv-z]+|[b-df-hj-np-tv-z]+[aeiou](?:st|nt|lt|mp|nd|sk|lk|ft|lp|nk))$/,
 sort: [['blend first, like drum', ['drum', 'plum', 'truck', 'clock', 'flag', 'frog']], ['one sound first, like cat', ['cat', 'sun', 'pin', 'bug', 'hat', 'net', 'mop', 'cup', 'box', 'bell', 'fish', 'nut']]],
 findSay: 'Tap the pictures that start with a blend.', sortSay: 'Sort by the first sounds.',
 near: ['l', 'r', 's', 't', 'n', 'p', 'm', 'w'],
 at: function (u) { return !/[aeiou]/.test(u[0] + u[1]) ? 1 : u.length - 2; },
 other: ['clip', 'stop', 'spot', 'crab', 'grin', 'lamp', 'hand', 'milk'],
 read: ['drum', 'plum', 'flag', 'frog', 'nest', 'tent', 'belt', 'milk', 'mask'] },
hook: { label: 'Clap!', title: 'A big <em>bell</em>!', pic: '/pics/g1-ding-p1.webp', alt: 'Zeidy has a big brass bell on a wooden frame while Shmuli and Eli clap their hands',
 lines: ['Zeidy has a big bell.', 'Shmuli and Eli <b>clap</b>!'],
 point: ['Say <b>clap</b> slowly: c, l, a, p.', 'The c and l are two sounds side by side. That is a <b>blend</b>.'], key: { parts: ['c', 'l', 'a', 'p'], at: [0, 1] } },
warm: [['cup', 'I drink from a cup.'], { w: 'bed', pos: 1 }],
teach: [
 { label: 'blend', title: 'Watch me spell <em>flag</em>.', pic: '/pics/flag-in-wind.webp', parts: ['f', 'l', 'a', 'g'],
   notes: ['First sound: <b>f</b>.', 'Next sound: <b>l</b>. The f and l side by side make a <b>blend</b>.', 'Then the vowel: <b>a</b>, like apple.', 'Last sound: <b>g</b>.'], end: 'f · l · a · g. <b>flag</b>! Say both sounds of a blend.' },
 { label: 'drum', title: 'Watch me spell <em>drum</em>.', pic: '/pics/kabc-pic-drum.webp', parts: ['d', 'r', 'u', 'm'],
   notes: ['First sound: <b>d</b>.', 'Next sound: <b>r</b>. The d and r: a blend.', 'Then the vowel: <b>u</b>, like umbrella.', 'Last sound: <b>m</b>.'], end: 'd · r · u · m. <b>drum</b>!' },
 { label: 'nest', title: 'Watch me spell <em>nest</em>.', pic: '/pics/kabc-pic-nest.webp', parts: ['n', 'e', 's', 't'],
   notes: ['First sound: <b>n</b>.', 'Then the vowel: <b>e</b>, like egg.', 'Next sound: <b>s</b>.', 'Last sound: <b>t</b>. The s and t at the end: a blend too.'], end: 'n · e · s · t. <b>nest</b>! A blend can be at the end.' }],
who: { kind: 'who', say: 'How do you spell "swim"? Who’s right?',
 opts: [{ name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'sim' }, { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'swem' }, { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'swim' }], right: 2,
 why: 's · w · i · m. Two sounds before the i: <b>sw</b>. <b>swim</b>. (Sim lost the w.)', pay: 'Shmuli heard both sounds!', hint: 'Say swim slowly. How many sounds before the i?' },
we3: 'frog',
chain: ['lap', 'clap', 'clip', 'slip', 'slap', 'flap', 'flat'],
oops: { say: 'Shmuli wrote this. Tap where it went wrong.', pic: '/pics/core-f-cast-shmuli.webp', alt: 'Shmuli', wrote: 'A <b>fog</b> can jump and swim.',
 marks: [{ gap: 1 }, { at: 1 }, { at: 2 }],
 why: 'f · r · o · g. The blend has two sounds, <b>f</b> and <b>r</b>: <b>frog</b>.', pay: 'You heard the r!', w: 'frog' },
review: [['bug', 'A bug is on the leaf.'], { w: 'hut', pos: 1 }],
heart: [['you', 'Can you see it?'], ['what', 'What is that?']],
done: { say: 'I can read and spell words with blends!', pic: '/pics/g1-snack-p2.webp', alt: 'One boy holds up a big plum and the other holds a warm bun at their snack stand',
 home: 'Clap, swim, jump! Say each word slowly. Which two sounds are side by side?' }
});
