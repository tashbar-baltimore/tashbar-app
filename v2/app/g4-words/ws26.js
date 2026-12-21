/* v2/app/g4-words/ws26.js: Grade 4 Word Study, Unit 26 (/ən/ at the end: en, in, on). Code WS.G4.U26.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 26: her skill and words (shaken widen robin penguin wagon).
   Added (same pattern, until the full list is in): frozen, golden, raisin, cousin, lemon, dragon. Our own sentences.
   New rule: the quiet /ən/ at the end can be en, in or on. A word made from another word usually takes en (shake → shaken,
   wide → widen, gold → golden). Names of things with in or on are learned by look (robin, wagon). Builds on: Unit 24 (er, or, ar endings).
   Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws26', skill: 'I can spell the quiet ending: en, in, on.', builds: 'Unit 24: er, or and ar at the end', teams: 'ui|ai|ou|en|in|on',
say: { shaken: 'sha · ken (from shake)', widen: 'wi · den (from wide)', frozen: 'fro · zen (from freeze)', golden: 'gold · en (from gold)',
 robin: 'rob · in', penguin: 'pen · guin (u says /w/)', raisin: 'rai · sin (s says /z/)', cousin: 'cous · in (ou says short u; s says /z/)',
 wagon: 'wag · on', lemon: 'lem · on', dragon: 'drag · on', welcome: 'wel · come', table: 'ta · ble', marble: 'mar · ble', anchor: 'an · chor',
 open: 'o · pen', seven: 'sev · en', chicken: 'chick · en', kitchen: 'kitch · en' },
groups: [
 { blank: 'en$', bin: '-en', tap: 'en at the end', words: ['shaken', 'widen', 'frozen', 'golden'] },
 { blank: 'in$', bin: '-in', tap: 'in at the end', words: ['robin', 'penguin', 'raisin', 'cousin'] },
 { blank: 'on$', bin: '-on', tap: 'on at the end', words: ['wagon', 'lemon', 'dragon'] }
],
SENT: {
 shaken: 'The bottle was ___ before we opened it.', widen: 'The workers will ___ the road.', frozen: 'The pond was ___ solid.', golden: 'The challah came out ___ brown.',
 robin: 'A ___ has an orange chest.', penguin: 'A ___ cannot fly, but it can swim.', raisin: 'A ___ is a dried grape.', cousin: 'My ___ came for Shabbos.',
 wagon: 'Pull the ___ up the hill.', lemon: 'A ___ tastes sour.', dragon: 'The story had a ___ in it.'
},
CLUE: { widen: 'to make wider', shaken: 'moved hard back and forth', raisin: 'a dried grape', robin: 'a bird with an orange chest', golden: 'the color of gold', penguin: 'a black and white bird that swims' },
RHY: [ ['taken', ['shaken', 'waken'], ['token', 'robin']], ['spoken', ['token', 'broken'], ['spoke', 'wagon']], ['hidden', ['ridden', 'forbidden'], ['hide', 'lemon']], ['kitten', ['mitten', 'written'], ['kite', 'raisin']], ['button', ['mutton', 'glutton'], ['bitten', 'penguin']] ],
warm: [ ['table', 'Set the table.'], ['marble', 'He rolled a marble.'] ],
review: [ ['anchor', 'Drop the anchor.'], ['welcome', 'Welcome, guests!'] ],
heart: [ ['once', 'I went there once.'], ['seven', 'There are seven days.'], ['two', 'I have two brothers.'] ],
/* THE SCENE (WS4): the frozen pond (order WS4-1 #26). Each word slides to the ice circle of its quiet ending; he writes each word on the ice. */
scene: { pic: '/pics/ws4-sc-frozen-pond.webp', alt: 'Two boys skate on a frozen pond in winter; a robin on a branch, a red wagon on the bank, four smooth circles on the ice',
 places: [ { x: 12, y: 79, w: 22, h: 22 }, { x: 37, y: 79, w: 22, h: 22 }, { x: 62, y: 79, w: 22, h: 22 } ],
 at: { x: 50, y: 55, w: 52 },
 grows: { pieces: ['/pics/ws-w-robin.webp', '/pics/ws-w-penguin.webp', '/pics/ws-w-raisin.webp', '/pics/ws-w-wagon.webp'], size: 7, n: 8, path: [[64,40],[95,40],0] } },
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' } ],
sortSay: 'Put each word on the ice.', sortHint: 'Made from another word? en. Else: in like robin, on like wagon.',
hook: { label: 'The frozen pond', title: 'Spell the end: en, in or on.', pic: '/pics/ws4-sc-frozen-pond.webp', alt: 'Two boys skate on a frozen pond in winter; a robin on a branch, a red wagon on the bank, four smooth circles on the ice',
 pair: [ { text: 'A <b>robin</b> sat on the fence.', pic: '/pics/ws-w-robin.webp', alt: 'A robin on a branch' },
         { text: 'Ima cut a <b>lemon</b>.', pic: '/pics/ws-w-lemon.webp', alt: 'A yellow lemon' } ],
 point: 'Robin and lemon end with the same quiet sound. Robin has in. Lemon has on. Look, and learn each one.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The pond was ___ solid.</p>', opts: ['frozin', 'frozen'], right: 1, n: 'frozen',
 why: 'Frozen comes from freeze. Made from a word: <b>en</b>.', pay: 'It ends in en, from freeze!' },
teach: [
 { label: 'en', title: 'Watch me spell <em>widen</em>.', parts: ['wid', 'en'], notes: ['The base word is <b>wide</b>. Drop the e: <b>wid</b>.', 'Add <b>en</b>. It means to make wide.'], end: 'wide + en: widen.', we: { w: 'golden', hint: 'gold + en.' } },
 { label: 'in', title: 'Now <em>robin</em>.', parts: ['rob', 'in'], notes: ['First part: <b>rob</b>. Short o.', 'Then <b>in</b>. Learn this one: robin, like the bird on the branch.'], end: 'rob · in: robin. Penguin, cousin and raisin use in too.', we: { w: 'penguin', hint: 'pen, then guin. In, like robin.' } },
 { label: 'on', title: 'Now <em>wagon</em>.', parts: ['wag', 'on'], notes: ['First part: <b>wag</b>. Short a.', 'Then <b>on</b>. Learn this one: wagon, like the red wagon.'], end: 'wag · on: wagon. Lemon and dragon use on too.', we: { w: 'lemon', hint: 'lem, then on.' } }
],
who: { kind: 'who', say: 'How do you spell "golden"? Who’s right?', show: '<p class="spsent">The challah came out ___ brown.</p>',
 opts: [ { name: 'Yehuda', pic: '/pics/core-c45-cast-yehuda.webp', say: 'golden' }, { name: 'Avrumi', pic: '/pics/core-c45-cast-avrumi.webp', say: 'goldin' } ], right: 0, c: 'goldun',
 why: 'Golden comes from gold. Made from a word: <b>en</b>.', pay: 'Yehuda used en!', hint: 'What word is it made from?' },
we3: { w: 'lemon', hint: 'Spell it: lem, then on.' },
par: { who: 'Dovid', pic: '/pics/emperor-penguins-group.webp', alt: 'Penguins on the snow',
 text: 'My cousen and I read about the South Pole. A pengin can swim in frozin water. We ate a raisen snack. Then we pulled my wagin. I saw a robbin in a tree.',
 fix: [['cousen', 'cousin'], ['pengin', 'penguin'], ['frozin', 'frozen'], ['raisen', 'raisin'], ['wagin', 'wagon'], ['robbin', 'robin']] },
oops: { say: 'Tzvi Hirsch spelled shaken as shakin. Why is it wrong?', pic: '/pics/core-c45-cast-tzvi.webp', alt: 'Tzvi Hirsch',
 wrote: 'The bottle was <b>shakin</b>.', opts: ['Shaken comes from shake, so it ends in en.', 'Shaken ends with on.', 'Shaken has two k’s.'], right: 0, n: 'en',
 why: 'Made from shake: <b>shaken</b>.', pay: 'It ends in en, from shake!', w: 'shaken' },
done: { say: 'I can spell en, in and on!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
