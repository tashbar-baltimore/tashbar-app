/* v2/app/g4-words/ws18.js: Grade 4 Word Study, Unit 18 (/ü/ as in moon, /ů/ as in book). Code WS.G4.U18.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 18: her skill and words (mood stew tutor suits crook).
   Added (same pattern, until the full list is in): food, cool, tooth, grew, wood, good, foot. Our own sentences.
   New rule: /ü/ (moon) is spelled oo, ew, u or ui (mood, stew, tutor, suits). oo can also say /ů/ (book): crook, wood.
   Her unit also names /ū/ (cute); her text copy shows no /ū/ word, so it waits for her full list. Builds on: Unit 5 (long o). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws18', skill: 'I can spell the oo sounds in moon and book.', builds: 'Unit 5: long o many ways', teams: 'oo|ew|ui|or|th',
say: { suit: 's · ui (says /oo/) · t', tutor: 't · u (says /oo/) · t · or', suits: 's · ui (says /oo/) · t · s', crook: 'c · r · oo (as in book) · k', wood: 'w · oo (as in book) · d', good: 'g · oo (as in book) · d', foot: 'f · oo (as in book) · t' },
groups: [
 { blank: 'oo', bin: 'oo, like moon', tap: 'oo like moon', tapSay: 'Tap the words with oo, like moon.', reSay: 'Look. This oo sounds like moon.', reTry: 'It sounds like moon, like #.', words: ['mood', 'food', 'cool', 'tooth'] },
 { blank: 'ew|ui|u', bin: 'ew, u, ui', tap: 'ew, u or ui', tapSay: 'Tap the words with ew, u or ui.', reSay: 'Look. The moon sound, spelled another way.', reTry: 'Not oo. It is ew, u or ui.', words: ['stew', 'grew', 'tutor', 'suits'] },
 { blank: 'oo', bin: 'oo, like book', tap: 'oo like book', tapSay: 'Tap the words with oo, like book.', reSay: 'Look. This oo sounds like book.', reTry: 'It sounds like book, like #.', words: ['crook', 'wood', 'good', 'foot'] }
],
SENT: {
 mood: 'Zeidy is in a happy ___ today.', food: 'We brought ___ to the sukkah.', cool: 'The fall air is ___.', tooth: 'My front ___ is loose.',
 stew: 'Ima made a hot ___ for dinner.', grew: 'The plant ___ tall.', tutor: 'My ___ helps me with math.', suits: 'Abba and Zeidy wear dark ___ on Shabbos.',
 crook: 'The shepherd held a long ___.', wood: 'The sukkah is made of ___.', good: 'That was a ___ game.', foot: 'I put my sock on my ___.'
},
CLUE: { mood: 'how you feel', tutor: 'a teacher who helps one boy', crook: 'a shepherd’s stick with a hook', stew: 'a thick, hot soup', suits: 'matching jackets and pants', grew: 'got bigger' },
RHY: [ ['food', ['mood', 'rude'], ['made', 'foot']], ['few', ['stew', 'grew'], ['fun', 'cool']], ['look', ['crook', 'book'], ['luck', 'tooth']], ['hood', ['wood', 'good'], ['hid', 'mood']], ['pool', ['cool', 'tool'], ['pull', 'suits']] ],
warm: [ ['funnier', 'That joke was funnier.'], ['replied', 'He replied to me.'] ],
review: [ ['tapped', 'He tapped the drum.'], ['circus', 'We saw a circus.'] ],
heart: [ ['could', 'I could see it.'], ['would', 'Would you like some?'], ['shoe', 'Tie your shoe.'] ],
/* THE SCENE (WS4): the campout cook pots in the woods (order WS4-1 #18). Moon words go in one pot, book words in the other, and the
   ew, u, ui words on the woodpile; he writes each word on the ground by the fire; the pictures of his words gather there. */
scene: { pic: '/pics/ws4-sc-woods-stew.webp', alt: 'Two boys cook stew in two pots over a fire in the woods, a woodpile beside them',
 places: [ { x: 33, y: 47, w: 22, h: 22 }, { x: 52, y: 47, w: 22, h: 22 }, { x: 80, y: 66, w: 26, h: 22 } ],
 at: { x: 50, y: 85, w: 56 },
 grows: { pieces: ['/pics/ws-w-wood.webp'], size: 7, n: 8, path: [[66, 92], [96, 92], 0] } },
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' } ],
sortSay: 'Put each word in its place.', sortHint: 'Tap 🔊. Moon or book?',
hook: { label: 'Stew in the woods', title: 'Two sounds of oo.', pic: '/pics/ws4-sc-woods-stew.webp', alt: 'Two boys cook stew in two pots in the woods',
 pair: [ { text: 'The <b>moon</b> is bright.', pic: '/pics/full-moon.jpg', alt: 'The full moon' },
         { text: 'Dovid cut the <b>wood</b>.', pic: '/pics/ws-w-wood.webp', alt: 'A stack of cut firewood' } ],
 point: 'Moon and wood both have oo. Say moon. Say wood. The oo sounds different.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Ima made a hot ___ for dinner.</p>', opts: ['stew', 'stoo'], right: 0, n: 'stew',
 why: 'At the end of a word, /oo/ is often <b>ew</b>: <b>stew</b>.', pay: 'It is ew at the end!' },
teach: [
 { label: 'oo', title: 'Watch me spell <em>mood</em>.', parts: ['m', 'oo', 'd'], notes: ['/m/. Write <b>m</b>.', '/oo/ like moon. Write <b>oo</b>.', '/d/. Write <b>d</b>.'], end: 'Mood: m, oo, d.' },
 { label: 'ew', title: 'Now <em>stew</em>.', we: { w: 'grew', hint: 'ew at the end, like stew.' }, parts: ['s', 't', 'ew'], notes: ['/s/. Write <b>s</b>.', '/t/. Write <b>t</b>.', '/oo/ at the very end. Here it is <b>ew</b>.'], end: 'The ew is often at the end: stew.' },
 { label: 'book oo', title: 'Now <em>crook</em>.', parts: ['c', 'r', 'oo', 'k'], notes: ['/k/. Write <b>c</b>.', '/r/. Write <b>r</b>.', 'A short /oo/, like book. It is still <b>oo</b>.', '/k/. Write <b>k</b>.'], end: 'Crook, like book: oo.' }
],
who: { kind: 'who', say: 'How do you spell "suits"? Who’s right?', show: '<p class="spsent">Abba wears dark ___ on Shabbos.</p>',
 opts: [ { name: 'Tzvi Hirsch', pic: '/pics/core-c45-cast-tzvi.webp', say: 'soots' }, { name: 'Binyamin', pic: '/pics/core-c45-cast-binyamin.webp', say: 'suits' } ], right: 1, c: 'sutes',
 why: '<b>Suits</b> spells /oo/ with ui, like fruit.', pay: 'Binyamin used ui!', hint: 'Think of fruit.' },
we3: { w: 'grew', hint: 'Spell it: g, r, then ew at the end.' },
par: { who: 'Dovid', pic: '/pics/ws4-sc-woods-stew.webp', alt: 'The boys cook stew in the woods',
 text: 'We camped in the woods. We made stoo with lots of fud. My tuter came too. He wore a dark sute. The pot hung from a stick of wud. Everyone was in a good mude.',
 fix: [['stoo', 'stew'], ['fud', 'food'], ['tuter', 'tutor'], ['sute', 'suit'], ['wud', 'wood'], ['mude', 'mood']] },
oops: { say: 'Yehuda spelled grew as groo. Why is it wrong?', pic: '/pics/core-c45-cast-yehuda.webp', alt: 'Yehuda',
 wrote: 'The plant <b>groo</b> tall.', opts: ['Grew ends with ew, like stew.', 'Grew ends with ue.', 'Grew has a silent e.'], right: 0, n: 'ew',
 why: 'Like stew and few: <b>grew</b>.', pay: 'It is ew, like stew!', w: 'grew' },
done: { say: 'I can spell oo, ew and ui!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
