/* v2/app/g1-words/ws16.js: Level 1 Word Study, Unit 16 (ou and ow as in cow; oi and oy as in coin and boy). Code WS.G1.U16.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, diphthongs ou, ow, oi, oy (her list was not read in full: the words are our own, same pattern):
   out loud shout cloud cow now down owl coin oil boy toy. Our own sentences (6 words or fewer).
   Builds on: Unit 13 (ow can say long o, like snow) and Unit 15. Engine: l1-unit.js (pattern mode; ou, ow, oi, oy are one tile; cfg.teams adds ou, oi, oy for this unit). */
L1U({
id: 'g1-ws16', skill: 'I can read and spell words with ou, ow, oi and oy.', builds: 'ar and or (car, fork)',
game: { game: 'snowline', skill: 'WS.G1.U16' },
v: '', known: ['a', 'i', 'o', 'e', 'u'], teams: ['ou', 'oi', 'oy'],
words: ['out', 'loud', 'shout', 'cloud', 'cow', 'now', 'down', 'owl', 'coin', 'oil', 'boy', 'toy'],
SENT: {
 out: 'We went ___ to play.', loud: 'The drum is very ___.', shout: 'Please do not ___ inside.', cloud: 'A gray ___ hides the sun.',
 cow: 'The ___ gives us milk.', now: 'Come here right ___.', down: 'Sit ___ on the chair.', owl: 'An ___ hoots at night.',
 coin: 'I put a ___ in tzedakah.', oil: 'Ima fries latkes in ___.', boy: 'The ___ ran to shul.', toy: 'He shared his ___ car.'
},
pat: { test: /ou|ow|oi|oy/,
 sort: [['ow, like cow', ['cow', 'owl', 'cloud', 'mouse']], ['short o, like hop', ['mop', 'pot', 'top', 'box', 'fox', 'lock', 'sock', 'clock']]],
 findSay: 'Tap the pictures with ow, like cow.', sortSay: 'Sort: ow, like cow, or short o?',
 near: ['ou', 'ow', 'oi', 'oy', 'o', 'oa'],
 at: function (u) { for (var k = 0; k < u.length; k++) if (/^(ou|ow|oi|oy)$/.test(u[k])) return k; return -1; },
 other: ['got', 'hop', 'boat', 'top', 'coat', 'rod', 'not', 'dog'],
 read: ['cow', 'owl', 'cloud', 'coin'] },
hook: { label: 'Splash!', title: 'Hop jumps on the <em>toy</em> ship!', pic: '/pics/g1-ship-p6.webp', alt: 'Hop jumps onto the tipping ship in the tub while Shmuli and Eli shout with their hands up',
 lines: ['Hop jumps on the <b>toy</b> ship.', 'Shmuli and Eli <b>shout</b>!', 'Say <b>shout</b>: sh, ou, t.', 'o and u together can say <b>ow</b>.'] },
warm: [['star', 'I see a bright star.'], ['corn', 'We ate corn on the cob.']],
teach: [
 { label: 'ou', title: 'Watch me spell <em>cloud</em>.', pic: '/pics/ws-w-cloud.webp', parts: ['c', 'l', 'ou', 'd'],
   notes: ['First sound: <b>c</b>.', 'Next sound: <b>l</b>. c and l: a blend.', 'Then <b>ou</b>. o and u can say ow.', 'Last sound: <b>d</b>.'], end: 'c · l · ou · d. <b>cloud</b>!' },
 { label: 'ow', title: 'Watch me spell <em>cow</em>.', pic: '/pics/brown-white-cow-field.webp', parts: ['c', 'ow'],
   notes: ['First sound: <b>c</b>.', 'Then <b>ow</b>. o and w can say ow too.'], end: 'c · ow. <b>cow</b>! ou and ow can say the same sound.' },
 { label: 'oi, oy', title: 'Watch me spell <em>coin</em>.', pic: '/pics/ws-w-coin.webp', parts: ['c', 'oi', 'n'],
   notes: ['First sound: <b>c</b>.', 'Then <b>oi</b>. o and i say oy.', 'Last sound: <b>n</b>.'], end: 'c · oi · n. <b>coin</b>! At the end of a word, we write <b>oy</b>: boy, toy.' }],
who: { kind: 'who', say: 'How do you spell "coin"? Who’s right?',
 opts: [{ name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'coyn' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'coin' }], right: 1,
 why: 'c · oi · n. Inside a word, oi is most common: <b>coin</b>. oy goes at the end, like boy.', pay: 'Eli used oi!', hint: 'Is the sound inside the word, or at the end?' },
we3: 'loud',
chain: ['oil', 'boil', 'coil', 'coin', 'join', 'joint', 'point'],
oops: { say: 'Shmuli wrote this. What went wrong?', pic: '/pics/core-f-cast-shmuli.webp', alt: 'Shmuli', wrote: 'The <b>boi</b> ran to shul.',
 opts: ['boy ends in oy, with a y.', 'The first sound is wrong.', 'A sound is missing here.'], right: 0,
 why: 'b · oy. At the end of a word, we write <b>oy</b>: <b>boy</b>.', pay: 'You used oy!', w: 'boy' },
review: [['fork', 'Eat with a fork.'], ['boat', 'The boat floats on the lake.']],
heart: [['could', 'I could not find it.'], ['four', 'I have four books.']],
done: { say: 'I can spell the ow and oy sounds!', pic: '/pics/g1-ship-p7.webp', alt: 'A giant splash from the tub soaks Shmuli, Eli and a surprised wet Hop, with the ship upside down in the water',
 home: 'find a coin, a toy or a cloud. Do you hear ow or oy?' }
});
