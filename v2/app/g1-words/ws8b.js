/* v2/app/g1-words/ws8b.js: Level 1 Word Study, Unit 8b (ng, nk). Code WS.G1.U08B.
   SOURCE: Mrs. Khaver's Phonics practice 1 packet (docs/v2-all/khaver-core/sources/phonics-k1.md): "-ng" after the digraphs.
   Words are our own, same pattern: one short vowel, then ng or nk.
   Rules taught (checked against words that break them): ng is two letters, one sound (ring, not rin: P.other has win, pin);
   in nk the n is heard before the k (sink, not sik: the oops and the Who's right?). Heart words: they, there.
   Builds on: Unit 8, ch tch wh ph. Engine: l1-unit.js (pattern mode). Every word he reads: check-read.js. */
L1U({
id: 'g1-ws8b', scene: 'snack', skill: 'I can hear, read and spell words that end in ng and nk.', builds: 'ch, tch, wh and ph (chin, match)',
game: { game: 'snowline', skill: 'WS.G1.U08B' },
v: '', known: ['a', 'i', 'o', 'e', 'u'],
words: ['ring', 'king', 'sing', 'long', 'hang', 'song', 'sink', 'pink', 'bunk', 'junk', 'thank', 'honk'],
SENT: {
 ring: 'Ding! The bell can ___.', king: 'The ___ has a big hat.', sing: 'We ___ with Zeidy.', long: 'The bus is ___.',
 hang: 'Eli can ___ up his hat.', song: 'Zeidy sings a ___.', sink: 'The cup is in the ___.', pink: 'The fish is ___.',
 bunk: 'Eli is in the top ___.', junk: 'The box has ___ in it.', thank: 'We ___ Abba and Ima.', honk: 'The van can ___.'
},
pat: { test: /^[^aeiou]*[aeiou](ng|nk)$/,
 sort: [['ends like sink: nk', ['sink', 'skunk', 'bunk', 'ink', 'tank']], ['ends like ring: ng', ['ring', 'swing']]],
 findSay: 'Tap the pictures that end like sink.', sortSay: 'Sort by the last sound: nk or ng?',
 near: ['n', 'm', 'g', 'k', 't', 'p', 'd', 'ck', 'ng'],
 at: function (u) { for (var k = 0; k < u.length; k++) { if (u[k] === 'ng') return k; if (u[k] === 'n' && u[k + 1] === 'k') return k; } return u.length - 1; },
 other: ['win', 'pin', 'tan', 'sick', 'rig', 'bug', 'sun', 'hop'],
 read: ['ring', 'sink', 'skunk', 'bunk'] },
hook: { label: 'The bell', title: 'Ding, <em>ding</em>!', pic: '/pics/g1-ding-p2.webp', alt: 'Shmuli and Eli race happily toward the swinging bell on its post, with Hop peeking out of a barrel',
 lines: ['The bell can <b>swing</b>.', 'Run, Shmuli! Run, Eli!'],
 point: ['Say <b>swing</b>: s, w, i, ng.', 'Two letters, n and g, say <b>one</b> sound: <b>ng</b>.'], key: { parts: ['s', 'w', 'i', 'ng'], at: [3] } },
warm: [['chin', 'Shmuli rubs his chin.'], { w: 'match', pos: 2 }],
teach: [
 { label: 'ng', title: 'Watch me spell <em>ring</em>.', pic: '/pics/ycw-ui-ring.webp', parts: ['r', 'i', 'ng'],
   notes: ['First sound: <b>r</b>.', 'Then the vowel: <b>i</b>, like igloo.', 'Last sound: ng. Two letters, one sound: <b>ng</b>.'], end: 'r · i · ng. <b>ring</b>!' },
 { label: 'nk', title: 'Watch me spell <em>sink</em>.', pic: '/pics/sink-tap-and-soap.webp', parts: ['s', 'i', 'n', 'k'],
   notes: ['First sound: <b>s</b>.', 'Then the vowel: <b>i</b>, like igloo.', 'Then <b>n</b> and <b>k</b>, close together. Do not skip the n!'], end: 's · i · n · k. <b>sink</b>!' },
 { label: 'n or ng', title: 'Watch me spell <em>wing</em>.', parts: ['w', 'i', 'ng'],
   notes: ['First sound: <b>w</b>.', 'Then the vowel: <b>i</b>, like igloo.', 'Last sound: ng. Say win, then wing. Hear the change?'], end: 'w · i · ng. <b>wing</b>! win ends in n. wing ends in ng.' }],
who: { kind: 'who', say: 'How do you spell "bunk"? Who’s right?',
 opts: [{ name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'bunk' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'buk' }, { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'bonk' }], right: 0,
 why: 'b · u · n · k. Say it slowly. You hear n before the k: <b>bunk</b>.', pay: 'Shmuli kept the n!', hint: 'Say it slowly. Do you hear n before the k?' },
we3: 'pink',
chain: ['sink', 'sank', 'tank', 'thank', 'think', 'pink', 'wink'],
oops: { say: 'Shmuli wrote this. Tap where it went wrong.', pic: '/pics/core-f-cast-shmuli.webp', alt: 'Shmuli', wrote: 'The cup is in the <b>sik</b>.',
 marks: [{ gap: 2 }, { at: 0 }, { at: 1 }],
 why: 's · i · n · k. Say it slowly. The n comes before the k: <b>sink</b>.', pay: 'You found the lost n!', w: 'sink' },
review: [['ship', 'The ship is big.'], ['bath', 'Hop is in the bath.']],
heart: [['they', 'They sing a song.'], ['there', 'There is the bell.']],
done: { say: 'I can spell ng and nk words!', pic: '/pics/g1-snack-p7.webp', alt: 'A crowd of laughing boys pet Hop and share plums and challah at the stand while Abba, Zeidy and Pita laugh along',
 home: 'Say ring, sink and song. Is the end ng or nk?' }
});
