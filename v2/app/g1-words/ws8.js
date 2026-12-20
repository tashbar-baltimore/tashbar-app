/* v2/app/g1-words/ws8.js: Level 1 Word Study, Unit 8 (digraphs ch, tch, wh, ph). Code WS.G1.U08.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, digraphs ch, tch, wh, ph (her list was not read in full: the words are our own, same pattern):
   chip chin chop chat much rich catch match patch whip when graph. Our own sentences (6 words or fewer).
   Builds on: Unit 7, sh and th. Rule: after a short vowel, ch at the end is spelled tch (a few words, much and rich, use ch). Engine: l1-unit.js (pattern mode). */
L1U({
id: 'g1-ws8', scene: 'ding', skill: 'I can hear, read and spell words with ch, tch, wh and ph.', builds: 'sh and th (ship, thin)',
game: { game: 'snowline', skill: 'WS.G1.U08' },
v: '', known: ['a', 'i', 'o', 'e', 'u'],
words: ['chip', 'chin', 'chop', 'chat', 'much', 'rich', 'catch', 'match', 'patch', 'whip', 'when', 'graph'],
SENT: {
 chip: 'The cup has a ___.', chin: 'Shmuli rubs his ___.', chop: 'Abba can ___ the log.', chat: 'Ima and Abba ___.',
 much: 'It is so ___ fun!', rich: 'The man is ___.', catch: 'Can you ___ it?', match: 'The socks ___.',
 patch: 'The ___ is on his pants.', whip: 'Ima can ___ it fast.', when: 'Abba, ___ is lunch?', graph: 'Avi has a ___ in math.'
},
pat: { test: /^(?=.*(?:ch|wh|ph))[^aeiou]*[aeiou][^aeiou]*$/,
 sort: [['ch, like chips', ['chips', 'match', 'chess', 'chicks']], ['sh, like fish', ['shell', 'fish', 'shoe', 'sheep']]],
 findSay: 'Tap the pictures with ch.', sortSay: 'Sort: ch or sh?',
 near: ['ch', 'sh', 'th', 'tch', 'wh', 'ph', 'w', 'f', 'c', 'h', 't'],
 at: function (u) { for (var k = 0; k < u.length; k++) if (/^(ch|tch|wh|ph)$/.test(u[k])) return k; return 0; },
 other: ['chest', 'bench', 'pitch', 'ditch', 'which', 'chimp', 'chug', 'lunch'],
 read: ['chips', 'match'],
 odd: { much: 'The word much is one of the few words with ch after a short vowel.', rich: 'The word rich is one of the few words with ch after a short vowel.' } },
hook: { label: 'His chin', title: 'Shmuli and his <em>chin</em>', pic: '/pics/g1-cake-p3.webp', alt: 'Shmuli rests his chin on his hands and looks at a tall frosted cake on a stand',
 lines: ['Shmuli rests his <b>chin</b> on his hands.'],
 point: ['Listen to the start of <b>chin</b>: ch.', 'Two letters, c and h, say <b>one</b> sound.'], key: { parts: ['ch', 'i', 'n'], at: [0] } },
warm: [['fish', 'A fish can swim.'], ['thin', 'The stick is thin.']],
teach: [
 { label: 'ch', title: 'Watch me spell <em>chin</em>.', parts: ['ch', 'i', 'n'],
   notes: ['First sound: <b>ch</b>. Two letters, one sound.', 'Middle sound: <b>i</b>, like igloo.', 'Last sound: <b>n</b>.'], end: 'ch · i · n. <b>chin</b>!' },
 { label: 'tch', title: 'Watch me spell <em>match</em>.', pic: '/pics/t2c-hand-lit-match.webp', parts: ['m', 'a', 'tch'],
   notes: ['First sound: <b>m</b>.', 'Middle sound: <b>a</b>, like apple. A short vowel.', 'Last sound: ch. After a short vowel, it is most often spelled <b>tch</b>.'], end: 'm · a · tch. <b>match</b>! (A few words use ch: much, rich, such, which.)' },
 { label: 'wh, ph', title: 'Watch me spell <em>whip</em>.', parts: ['wh', 'i', 'p'],
   notes: ['First sound: <b>wh</b>. It says w.', 'Middle sound: <b>i</b>, like igloo.', 'Last sound: <b>p</b>.'], end: 'wh · i · p. <b>whip</b>! And <b>ph</b> says f, like in graph.' }],
who: { kind: 'who', say: 'How do you spell "catch"? Who’s right?',
 opts: [{ name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'cach' }, { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'catch' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'cath' }], right: 1,
 why: 'c · a · tch. After the short a, ch is spelled <b>tch</b>: <b>catch</b>.', pay: 'Naftali used tch!', hint: 'Is the a short? Then the end is most often tch.' },
we3: 'chop',
chain: ['chin', 'chip', 'whip', 'ship', 'shop', 'chop', 'chomp'],
oops: { say: 'Shmuli wrote this. Tap where it went wrong.', pic: '/pics/core-f-cast-shmuli.webp', alt: 'Shmuli', wrote: 'Can you <b>cach</b> it?',
 marks: [{ gap: 2 }, { at: 0 }, { at: 1 }],
 why: 'c · a · tch. After a short vowel, the ch sound at the end is most often <b>tch</b>: <b>catch</b>, match. A few words, like much and rich, use ch.', pay: 'You know the tch rule!', w: 'catch' },
review: [['ship', 'The ship sails on the sea.'], ['bath', 'Moshe takes a bath.']],
heart: [['one', 'I have one hat.'], ['two', 'I have two hats.']],
done: { say: 'I can spell ch, tch, wh, ph words!', pic: '/pics/g1-ding-p8.webp', alt: 'Abba, Zeidy, Shmuli and Eli laugh at a table with challah, apples and carrots while Pita tugs the bell rope',
 home: 'Say chin, match and whip. Which two letters make the first or last sound?' }
});
