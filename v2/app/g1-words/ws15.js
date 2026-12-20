/* v2/app/g1-words/ws15.js: Level 1 Word Study, Unit 15 (r-controlled vowels: ar, or). Code WS.G1.U15.
   SOURCE: Mrs. Khaver's Grade 1 spelling book, r-controlled vowels (her list was not read in full: the words are our own, same pattern):
   car star jar farm park cart for corn fork horn born sport. Our own sentences (6 words or fewer). er, ir, ur come in Level 2.
   Builds on: Unit 14 and the short a and o of Units 1 and 3. Engine: l1-unit.js (pattern mode; ar and or are one tile). */
L1U({
id: 'g1-ws15', scene: 'barn', skill: 'I can read and spell words with ar and or.', builds: 'Long i (my, night)',
game: { game: 'snowline', skill: 'WS.G1.U15' },
v: '', known: ['a', 'i', 'o', 'e', 'u'],
words: ['car', 'star', 'jar', 'farm', 'park', 'cart', 'for', 'corn', 'fork', 'horn', 'born', 'sport'],
SENT: {
 car: 'Abba has a red ___.', star: 'I see a ___ at night.', jar: 'The jam is in a ___.', farm: 'Zeidy has a ___.',
 park: 'We ran in the ___.', cart: 'Get a ___ at the shop.', for: 'This gift is ___ you.', corn: 'We ate ___ on the cob.',
 fork: 'Eat with a ___.', horn: 'The car has a ___.', born: 'A pup was ___ at Zeidy’s.', sport: 'Tag is a fun ___.'
},
pat: { test: /^[^aeiou]*(ar|or)[^aeiou]*$/,
 sort: [['ar, like car', ['car', 'star', 'scarf']], ['a, like cat', ['cat', 'cap', 'hat', 'map', 'pan', 'can', 'bag', 'jam', 'bat']]],
 findSay: 'Tap the pictures with ar.', sortSay: 'Sort: ar or a?',
 sorts: [[['or, like fork', ['torch', 'fort', 'horse']], ['o, like fox', ['fox', 'mop', 'box', 'pot', 'top', 'sock', 'lock', 'clock']], 'Sort: or or o?', 'Tap the pictures with or.']],
 near: ['ar', 'or', 'a', 'o', 'er'],
 at: function (u) { for (var k = 0; k < u.length; k++) if (u[k] === 'ar' || u[k] === 'or') return k; return -1; },
 other: ['barn', 'yard', 'harm', 'torn', 'short', 'storm', 'cord', 'dark'],
 read: ['car', 'star', 'scarf', 'torch'] },
hook: { label: 'The farm', title: 'On the <em>farm</em>', pic: '/pics/g1-barn-cover.webp', alt: 'Shmuli, Eli, Abba and Zeidy peek over a fence at a red barn with string lights',
 lines: ['Shmuli and Eli go to Zeidy’s <b>farm</b>.', 'See the red <b>barn</b>!'],
 point: ['Say <b>barn</b>: b, ar, n.', 'The a and r together say <b>ar</b>.'], key: { parts: ['b', 'ar', 'n'], at: [1] } },
warm: [['fly', 'Birds can fly.'], ['light', 'Turn on the light.']],
teach: [
 { label: 'ar', title: 'Watch me spell <em>car</em>.', pic: '/pics/kabc-pic-car.webp', parts: ['c', 'ar'],
   notes: ['First sound: <b>c</b>.', 'Then <b>ar</b>. The a and r make one new sound.'], end: 'c · ar. <b>car</b>!' },
 { label: 'star', title: 'Watch me spell <em>star</em>.', pic: '/pics/kabc-pic-star.webp', parts: ['s', 't', 'ar'],
   notes: ['First sound: <b>s</b>.', 'Next sound: <b>t</b>. The s and t: a blend.', 'Then <b>ar</b>.'], end: 's · t · ar. <b>star</b>!' },
 { label: 'or', title: 'Watch me spell <em>fork</em>.', parts: ['f', 'or', 'k'],
   notes: ['First sound: <b>f</b>.', 'Then <b>or</b>. The o and r make one new sound.', 'Last sound: <b>k</b>.'], end: 'f · or · k. <b>fork</b>!' }],
who: { kind: 'who', say: 'How do you spell "park"? Who’s right?',
 opts: [{ name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'park' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'pack' }, { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'prak' }], right: 0,
 why: 'p · ar · k. The middle sound is <b>ar</b>: <b>park</b>. (Pack has no r.)', pay: 'Shmuli heard the ar!', hint: 'Say park slowly. What is in the middle?' },
we3: 'farm',
chain: ['car', 'card', 'cord', 'cork', 'fork', 'form', 'farm'],
oops: { say: 'Eli wrote this. Tap where it went wrong.', pic: '/pics/core-f-cast-eli.webp', alt: 'Eli', wrote: 'We ate <b>con</b> on the cob.',
 marks: [{ gap: 2 }, { at: 0 }, { at: 2 }],
 why: 'c · or · n. The middle sound is <b>or</b>: <b>corn</b>.', pay: 'You heard the or!', w: 'corn' },
review: [['night', 'We sleep at night.'], ['coat', 'Zip up your coat.']],
heart: [['warm', 'The soup is warm.'], ['word', 'Read the word.']],
done: { say: 'I can spell ar and or words!', pic: '/pics/g1-barn-p8.webp', alt: 'Shmuli, Eli and Zeidy laugh in the barn beside the mother goat and her little ones',
 home: 'Find a jar, a fork or a cart. Do you hear ar or or?' }
});
