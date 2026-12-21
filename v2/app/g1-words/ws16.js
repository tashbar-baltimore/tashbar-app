/* v2/app/g1-words/ws16.js: Level 1 Word Study, Unit 16 (ou and ow as in cow; oi and oy as in coin and boy). Code WS.G1.U16.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, diphthongs ou, ow, oi, oy (her list was not read in full: the words are our own, same pattern):
   out loud shout cloud cow now down owl coin oil boy toy. Our own sentences (6 words or fewer).
   Builds on: Unit 13 (ow can say long o, like snow) and Unit 15. Engine: l1-unit.js (pattern mode; ou, ow, oi, oy are one tile; cfg.teams adds ou, oi, oy for this unit). */
L1U({
id: 'g1-ws16', scene: 'ship', skill: 'I can read and spell words with ou, ow, oi and oy.', builds: 'ar and or (car, fork)',
game: { game: 'snowline', skill: 'WS.G1.U16' },
v: '', known: ['a', 'i', 'o', 'e', 'u'], teams: ['ou', 'oi', 'oy'],
words: ['out', 'loud', 'shout', 'cloud', 'cow', 'now', 'down', 'owl', 'coin', 'oil', 'boy', 'toy'],
SENT: {
 out: 'Let the cat ___.', loud: 'The drum is ___.', shout: 'Do not ___ in shul.', cloud: 'A ___ is in the sky.',
 cow: 'The ___ is on the farm.', now: 'Come in ___!', down: 'Sit ___ on the mat.', owl: 'An ___ can see at night.',
 coin: 'I gave a ___ for tzedakah.', oil: 'We fill the lamp with ___.', boy: 'That ___ is my pal.', toy: 'The ___ is on the rug.'
},
pat: { test: /ou|ow|oi|oy/,
 sort: [['ow, like cow', ['cow', 'owl', 'cloud', 'mouse']], ['short o, like hop', ['mop', 'pot', 'top', 'box', 'fox', 'lock', 'sock', 'clock']]],
 findSay: 'Tap the pictures with ow, like cow.', sortSay: 'Sort: ow, like cow, or short o?',
 near: ['ou', 'ow', 'oi', 'oy', 'o', 'oa'],
 at: function (u) { for (var k = 0; k < u.length; k++) if (/^(ou|ow|oi|oy)$/.test(u[k])) return k; return -1; },
 other: ['got', 'hop', 'boat', 'top', 'coat', 'rod', 'not', 'box'],
 read: ['cow', 'owl', 'cloud', 'coin'] },
hook: { label: 'Splash!', title: 'Oh no, Hop!', pic: '/pics/g1-ship-p6.webp', alt: 'Hop jumps onto the tipping ship in the tub while Shmuli and Eli shout with their hands up',
 lines: ['Hop jumps on the <b>toy</b> ship.', 'Shmuli and Eli <b>shout</b>!'],
 point: ['Say <b>shout</b>: sh, ou, t.', 'The o and u together can say <b>ow</b>.'], key: { parts: ['sh', 'ou', 't'], at: [1] } },
warm: [['star', 'I see a bright star.'], ['corn', 'We ate corn on the cob.']],
teach: [
 { label: 'ou', title: 'Watch me spell <em>cloud</em>.', pic: '/pics/ws-w-cloud.webp', parts: ['c', 'l', 'ou', 'd'],
   notes: ['First sound: <b>c</b>.', 'Next sound: <b>l</b>. The c and l: a blend.', 'Then <b>ou</b>. The o and u can say ow.', 'Last sound: <b>d</b>.'], end: 'c · l · ou · d. <b>cloud</b>!' },
 { label: 'ow', title: 'Watch me spell <em>cow</em>.', pic: '/pics/brown-white-cow-field.webp', parts: ['c', 'ow'],
   notes: ['First sound: <b>c</b>.', 'Then <b>ow</b>. The o and w can say ow too.'], end: 'c · ow. <b>cow</b>! The ou and ow can say the same sound.' },
 { label: 'oi, oy', title: 'Watch me spell <em>coin</em>.', pic: '/pics/ws-w-coin.webp', parts: ['c', 'oi', 'n'],
   notes: ['First sound: <b>c</b>.', 'Then <b>oi</b>. The o and i say oy.', 'Last sound: <b>n</b>.'], end: 'c · oi · n. <b>coin</b>! At the end of a word, we write <b>oy</b>: boy, toy.' }],
who: { kind: 'who', say: 'How do you spell "coin"? Who’s right?',
 opts: [{ name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'coyn' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'coin' }, { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'con' }], right: 1,
 why: 'c · oi · n. Inside a word, oi is most common: <b>coin</b>. The oy goes at the end, like boy.', pay: 'Eli used oi!', hint: 'Is the sound inside the word, or at the end?' },
we3: 'loud',
chain: ['oil', 'boil', 'coil', 'coin', 'join', 'joint', 'point'],
oops: { say: 'Shmuli wrote this. Tap where it went wrong.', pic: '/pics/core-f-cast-shmuli.webp', alt: 'Shmuli', wrote: 'The <b>boi</b> ran to shul.',
 marks: [{ at: 2 }, { at: 0 }, { at: 1 }],
 why: 'b · oy. At the end of a word, we write <b>oy</b>: <b>boy</b>.', pay: 'You used oy!', w: 'boy' },
review: [['fork', 'Eat with a fork.'], ['boat', 'The boat floats on the lake.']],
heart: [['could', 'I could not find it.'], ['four', 'I have four books.']],
done: { say: 'I can spell the ow and oy sounds!', pic: '/pics/g1-ship-p7.webp', alt: 'A giant splash from the tub soaks Shmuli, Eli and a surprised wet Hop, with the ship upside down in the water',
 home: 'Find a coin, a toy or a cloud. Do you hear ow or oy?' }
});
