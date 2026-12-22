/* v2/app/g1-words/ws8c.js: Level 1 Word Study, Unit 8c (the less common letters: x, qu, zz). Code WS.G1.U08C.
   SOURCE: Mrs. Khaver's Phonics practice 1 packet (docs/v2-all/khaver-core/sources/phonics-k1.md): after -ng, "the less common letters
   j, v, w, x, y, z, -zz, qu". j, v, w, y and z at the start of a word were read from Unit 1 on (jam, van, wet, yes, zip); this unit
   teaches the three that work differently. Rules taught (checked against words that break them): x says two sounds, k and s (box, six);
   q always comes with u, and qu says k and w (quit, quiz); after one short vowel at the end, z is most often doubled (buzz, fizz; not quiz).
   Builds on: Unit 8b, ng and nk. Engine: l1-unit.js (pattern mode, team qu). Every word he reads: check-read.js. */
L1U({
id: 'g1-ws8c', scene: 'ship', skill: 'I can read and spell words with x, qu and zz.', builds: 'ng and nk (ring, sink)',
game: { game: 'snowline', skill: 'WS.G1.U08C' },
v: '', known: ['a', 'i', 'o', 'e', 'u'], teams: ['qu'],
words: ['box', 'fox', 'six', 'mix', 'fix', 'wax', 'quit', 'quiz', 'quick', 'quack', 'buzz', 'fizz'],
SENT: {
 box: 'Hop is in the ___.', fox: 'The ___ ran to the den.', six: 'I am ___.', mix: 'Eli, ___ it up!',
 fix: 'Abba can ___ the van.', wax: 'The ___ is hot.', quit: 'Do not ___, Eli!', quiz: 'We had a math ___.',
 quick: 'Run! Be ___!', quack: 'The duck can ___.', buzz: 'The bugs ___.', fizz: 'The pop can ___.'
},
pat: { test: /^(qu[aeiou][^aeiou]*|[^aeiou]*[aeiou](x|zz))$/,
 sort: [['ends like box: x', ['box', 'fox', 'ox']], ['ends like duck: ck', ['duck', 'lock', 'sock', 'clock', 'truck']]],
 findSay: 'Tap the pictures that end like box.', sortSay: 'Sort by the last sound: x or ck?',
 near: ['x', 'k', 's', 'ck', 'z', 'zz', 'qu', 'c', 'w'],
 at: function (u) { for (var k = 0; k < u.length; k++) if (/^(x|qu|zz)$/.test(u[k])) return k; return 0; },
 other: ['bus', 'kit', 'wit', 'sock', 'rock', 'kick', 'his', 'yes'],
 read: ['box', 'fox', 'duck', 'lock'] },
hook: { label: 'The box', title: 'A <em>box</em>!', pic: '/pics/g1-hop-p5.webp', alt: 'Shmuli and his friend Dov open a box of rugelach while Abba searches his pockets behind them',
 lines: ['Shmuli and Dov got a <b>box</b>.', 'Quick, Dov! Get a bit!'],
 point: ['Say <b>box</b>: b, o, x.', 'The x says two sounds: <b>k</b> and <b>s</b>.'], key: { parts: ['b', 'o', 'x'], at: [2] } },
warm: [['ring', 'Ding! The bell can ring.'], { w: 'sink', pos: 2 }],
teach: [
 { label: 'x', title: 'Watch me spell <em>fox</em>.', pic: '/pics/ws-w-fox.webp', parts: ['f', 'o', 'x'],
   notes: ['First sound: <b>f</b>.', 'Then the vowel: <b>o</b>, like octopus.', 'Last: k and s. One letter says both: <b>x</b>.'], end: 'f · o · x. <b>fox</b>! Not focks: just x.' },
 { label: 'qu', title: 'Watch me spell <em>quit</em>.', parts: ['qu', 'i', 't'],
   notes: ['First: k and w. We write <b>qu</b>. The q always has a u.', 'Then the vowel: <b>i</b>, like igloo.', 'Last sound: <b>t</b>.'], end: 'qu · i · t. <b>quit</b>!' },
 { label: 'zz', title: 'Watch me spell <em>buzz</em>.', parts: ['b', 'u', 'zz'],
   notes: ['First sound: <b>b</b>.', 'Then the vowel: <b>u</b>, like umbrella.', 'Last sound: z. After a short vowel at the end, z is most often doubled: <b>zz</b>.'], end: 'b · u · zz. <b>buzz</b>! Like bell and kiss.' }],
who: { kind: 'who', say: 'How do you spell "six"? Who’s right?',
 opts: [{ name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'siks' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'six' }, { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'sicks' }], right: 1,
 why: 'k and s at the end of <b>six</b>: one letter, <b>x</b>. <b>six</b>.', pay: 'Eli used x!', hint: 'Which one letter says k and s?' },
we3: 'quiz',
chain: ['fox', 'box', 'bog', 'big', 'wig', 'wit', 'quit'],
oops: { say: 'Eli wrote this. Tap where it went wrong.', pic: '/pics/core-f-cast-eli.webp', alt: 'Eli', wrote: 'Run! Be <b>qick</b>!',
 marks: [{ gap: 1 }, { at: 2 }, { at: 3 }],
 why: 'The q always has a u: <b>qu</b>. <b>quick</b>.', pay: 'You gave the q its u!', w: 'quick' },
review: [['sink', 'The cup is in the sink.'], ['chop', 'Abba can chop the log.']],
heart: [['once', 'Once, Hop hid.'], ['does', 'Does Hop hop?']],
done: { say: 'I can spell x, qu and zz!', pic: '/pics/g1-ship-p4.webp', alt: 'The little red ship zooms across the water in the tub while Shmuli and Eli cheer',
 home: 'Say box, quit and buzz. Which letters make the sound?' }
});
