/* v2/app/g4-words/ws13.js: Grade 4 Word Study, Unit 13 (Soft c and g). Code WS.G4.U13.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 13: her skill and words (center circus ounce badge wedge).
   Added (same pattern, until the full list is in): city, face, page, cage, huge, stage, bridge, judge. Our own sentences.
   New rule: c says /s/ before e, i or y (center, city). g often says /j/ before e (page). Right after a short vowel, /j/ is spelled dge (badge, wedge).
   Builds on: Unit 7 (tch after a short vowel, the same idea). Engine: ../g2-words/ws-unit.js. */
WSU({ pics: { badge: null },   /* here a badge is a prize pin, not the police star in PIC */
id: 'g4-ws13', skill: 'I can spell words with soft c and soft g.', builds: 'Unit 7: tch after a short vowel; Level 2 Unit 8: soft c and soft g', teams: 'dge|er|ir|ou',
say: { page: 'p \u00b7 a \u00b7 ge (g says /j/, silent e makes a say its name)', cage: 'c \u00b7 a \u00b7 ge (g says /j/, silent e makes a say its name)', stage: 's \u00b7 t \u00b7 a \u00b7 ge (g says /j/, silent e makes a say its name)', huge: 'h \u00b7 u \u00b7 ge (g says /j/, silent e makes u say its name)', circus: 'c (says /s/) · ir · c (says /k/) · u · s', center: 'c (says /s/) · e · n · t · er', city: 'c (says /s/) · i · t · y', ounce: 'ou · n · ce (c says /s/)', face: 'f · a · ce (c says /s/, silent e makes a say its name)' },
groups: [
 { blank: 'c(?=[eiy])', bin: 'soft c', tap: 'c that says /s/', words: ['center', 'circus', 'city', 'ounce', 'face'] },
 { blank: 'ge$', bin: 'ge', tap: 'ge, no d before it', tapSay: 'Tap words with ge and no d.', words: ['page', 'cage', 'huge', 'stage'] },
 { blank: 'dge', bin: 'dge', tap: 'dge', words: ['badge', 'wedge', 'bridge', 'judge'] }
],
SENT: {
 center: 'Put the vase in the ___ of the table.', circus: 'The juggler at the ___ threw ten balls!', city: 'Baltimore is a big ___.', ounce: 'Add one ___ of cheese.', face: 'Wash your ___ and hands.',
 page: 'Turn to the next ___.', cage: 'The bird sings in its ___.', huge: 'An elephant is ___.', stage: 'The boys sang on the ___.',
 badge: 'The rebbi gave me a gold ___.', wedge: 'Cut the cheese into a ___.', bridge: 'We walked over the ___.', judge: 'A ___ decides who is right.'
},
CLUE: { ounce: 'a small amount of weight', wedge: 'a piece shaped like a triangle', judge: 'a person who decides who is right', center: 'the middle', huge: 'very, very big', badge: 'a pin you wear for a prize' },
RHY: [ ['race', ['face', 'place'], ['rice', 'cage']], ['page', ['cage', 'stage'], ['pig', 'face']], ['ridge', ['bridge', 'fridge'], ['bread', 'huge']], ['pity', ['city', 'gritty'], ['petty', 'judge']], ['ledge', ['wedge', 'hedge'], ['log', 'ounce']] ],
warm: [ ['kneel', 'We kneel to plant seeds.'], ['answer', 'Raise your hand to answer.'] ],
review: [ ['first', 'Who will be first?'], ['stretch', 'Stretch before you run.'] ],
heart: [ ['once', 'I went there once.'], ['change', 'I need change for a dollar.'], ['since', 'I waited since lunch.'] ],
sortSay: 'Sort by soft c, ge or dge.', sortHint: 'Does c say /s/? Is it a short vowel, then dge?',
/* THE SCENE (WS4, order WS4-1 #13, arrived 2026-12-21): the Purim play stage. He puts each word on the costume tag of its spelling and writes each word on the bridge. What grows: the pictures of the words come in. */
scene: { pic: '/pics/ws4-sc-purim-stage.webp', alt: 'A Purim play stage: two boys peek from the curtain at four costumes with blank tags and a crown',
 places: [ { x: 26.4, y: 46, w: 12, h: 24 }, { x: 40.5, y: 46, w: 12, h: 24 }, { x: 54.6, y: 46, w: 12, h: 24 } ],
 at: { x: 79, y: 44, w: 36 },
 grows: { pieces: ['/pics/ws-w-cage.webp', '/pics/ws-w-badge.webp', '/pics/ws-w-wedge.webp', '/pics/ws-w-bridge.webp'], size: 7, n: 10, path: [[20, 96], [58, 96], 0] } },
today: 'Spell c that says /s/, ge and dge.',
notFix: ['cadge'],   /* a real word: never shown as a misspelling (review 5-13) */
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Yehuda', pic: '/pics/ws4-pose-yehuda-think.webp' }, { name: 'Binyamin', pic: '/pics/core-c45-cast-binyamin.webp' }, { name: 'Dovid', pic: '/pics/ws4-pose-dovid-cheer.webp' } ],
hook: { label: 'The badge', title: 'Two ways to end with /j/.', pic: '/pics/ws4-sc-purim-stage.webp', alt: 'Two boys peek at costumes on a Purim stage',
 pair: [ { text: 'A bird sits in a <b>cage</b>.', pic: '/pics/ws-w-cage.webp', alt: 'An empty round birdcage' },
         { text: 'Yehuda got a gold <b>badge</b>.' } ],
 point: 'Both end with /j/. Right after a short vowel, use dge: badge. After a long vowel, use ge: cage.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The rebbi gave me a gold ___.</p>', opts: ['bage', 'badge'], right: 1, n: 'badge',
 why: 'Short a, then /j/: <b>dge</b>. <b>Badge</b>.', pay: 'Short vowel, then dge!' },
teach: [
 { label: 'soft c', title: 'Watch me spell <em>center</em>.', parts: ['c', 'e', 'n', 't', 'er'], notes: ['/s/. Here it is <b>c</b>. A c that says /s/ is a soft c.', 'Short e. Write <b>e</b>.', '/n/. Write <b>n</b>.', '/t/. Write <b>t</b>.', '/er/. Write <b>er</b>.'], end: 'The letter c before e says /s/: center.', we: { w: 'city', hint: 'c before i says /s/.' } },
 { label: 'dge', title: 'Now <em>wedge</em>.', parts: ['w', 'e', 'dge'], notes: ['/w/. Write <b>w</b>.', 'Short e. Write <b>e</b>.', '/j/ right after a short vowel. Usually <b>dge</b>.'], end: 'Short vowel, then dge: wedge.', we: { w: 'badge', hint: 'Short a, then dge.' } },
 { label: 'ge', title: 'Now <em>stage</em>.', parts: ['s', 't', 'a', 'ge'], notes: ['/s/. Write <b>s</b>.', '/t/. Write <b>t</b>.', 'Long a. Write <b>a</b>.', '/j/ after a long vowel. Write <b>ge</b>. The e also makes a say its name.'], end: 'Long vowel, then ge: stage.', we: { w: 'cage', hint: 'Long a, then ge.' } }
],
who: { kind: 'who', say: 'How do you spell "bridge"? Who’s right?', show: '<p class="spsent">We walked over the ___.</p>',
 opts: [ { name: 'Avrumi', pic: '/pics/core-c45-cast-avrumi.webp', say: 'bridge' }, { name: 'Tzvi Hirsch', pic: '/pics/core-c45-cast-tzvi.webp', say: 'brige' } ], right: 0, c: 'bridj',
 why: 'Short i, then /j/: <b>dge</b>. <b>Bridge</b>.', pay: 'Avrumi used dge!', hint: 'Is the vowel before /j/ short?' },
we3: { w: 'city', hint: 'Spell it: c says /s/ before i.' },
par: { who: 'Yehuda', pic: '/pics/g2-badge-c1p1.webp', alt: 'A rebbi pins a badge on a boy',
 text: 'Today I got a gold baj in class. The rebbi stood in the senter of the room. I had a hugge smile on my fase. I read a whole paje by myself. Then we walked over the brige to go home.',
 fix: [['baj', 'badge'], ['senter', 'center'], ['hugge', 'huge'], ['fase', 'face'], ['paje', 'page'], ['brige', 'bridge']] },
oops: { say: 'Binyamin spelled cage as caje. Why is it wrong?', pic: '/pics/core-c45-cast-binyamin.webp', alt: 'Binyamin',
 wrote: 'The bird sings in its <b>caje</b>.', opts: ['The a is long, so ge.', 'Cage has a k.', 'Cage ends with a j.'], right: 0, n: 'ge',
 why: 'We never end a word with j. After a long a, write ge: <b>cage</b>.', pay: 'Long vowel, then ge!', w: 'cage' },
done: { say: 'I can spell soft c and soft g!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
