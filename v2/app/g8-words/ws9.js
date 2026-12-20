/* v2/app/g8-words/ws9.js: Level 8 Word Study, Unit 9 (endings ary, ery, ory). Code WS.G8.U09.
   SOURCE: seat WS6 (session_01T5wrckMiz7NRSEWdjMijBZ), the Level 8 skill list (docs/v2-all/pieces/words-678.md); builds on Unit 8.
   The three endings sound almost the same. The way to know: ery is a whole word + ery (bake, bakery); for ary and ory a family word
   lets you hear the vowel (library, librarian; memory, memorial). Scene: P4, the archive card drawers (WS6-2); at and places are set
   when ws6-sc-archive arrives, then the page ws9.html is added. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-archive.webp', alt: 'The archive: two boys with flashlights by a cork board with four blank cards',
 places: [ { x: 65, y: 5, w: 13, h: 12, top: true }, { x: 79, y: 5, w: 13, h: 12, top: true }, { x: 93, y: 5, w: 13, h: 12, top: true } ],
 at: { x: 50, y: 90, w: 30 },
 grows: { pieces: ['/pics/ws6-cut-card.webp'], size: 6, n: 12, path: [[26,94],[74,94],0] } },
build: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
cast: [ { name: 'Gavriel', pic: '/pics/ws6-cast-gavriel.webp' } ],
id: 'g8-ws9', skill: 'I can spell words that end in ary, ery and ory.', builds: 'Unit 8: silent letters by their family words', teams: 'ary|ery|ory',
say: { library: 'li + brar + y: say librarian', dictionary: 'dic + tion + ar + y: like library', secretary: 'sec + re + tar + y: say secretarial', ordinary: 'or + di + nar + y', vocabulary: 'vo + cab + u + lar + y',
 bakery: 'bake + ry: bake + ery', bravery: 'brave + ry: brave + ery', scenery: 'scene + ry: scene + ery', machinery: 'ma + chine + ry: machine + ery', stationery: 'sta + tion + er + y: paper',
 history: 'his + to + ry: say historian', laboratory: 'lab + or + a + to + ry: say labor', factory: 'fac + to + ry: say factor', memory: 'mem + o + ry: say memorial', territory: 'ter + ri + to + ry: say territorial',
 column: 'col + umn', soften: 'sof + ten', chemistry: 'chem + is + try', baguette: 'ba + guette' },
groups: [
 { blank: 'ary$', bin: 'ary', tap: 'ary', tapSay: 'Tap the words that end in ary.', words: ['library', 'dictionary', 'secretary', 'ordinary', 'vocabulary'] },
 { blank: 'ery$', bin: 'ery: a word + ery', tap: 'ery', tapSay: 'Tap the words that end in ery.', words: ['bakery', 'bravery', 'scenery', 'machinery', 'stationery'] },
 { blank: 'ory$', bin: 'ory', tap: 'ory', tapSay: 'Tap the words that end in ory.', words: ['history', 'laboratory', 'factory', 'memory', 'territory'] }
],
SENT: {
 library: 'We borrow books from the ___.', dictionary: 'Look up the word in the ___.', secretary: 'The school ___ answers the phone.', ordinary: 'It was an ___ day: nothing special happened.', vocabulary: 'Reading builds your ___.',
 bakery: 'We buy challah at the ___.', bravery: 'The firefighter got a medal for his ___.', scenery: 'The ___ on the mountain trip was beautiful.', machinery: 'The factory is full of loud ___.', stationery: 'Bubby writes letters on pretty ___.',
 history: 'In ___ class we learn about long ago.', laboratory: 'The scientist works in a ___.', factory: 'Cars are made in a ___.', memory: 'I have a happy ___ of that trip.', territory: 'The wolf guards its ___.'
},
CLUE: { secretary: 'a person who runs an office', ordinary: 'plain, not special', scenery: 'what you see outside: hills, trees, sky', stationery: 'paper for writing letters', laboratory: 'a room where scientists work', territory: 'land that belongs to someone' },
RHY: [ ['scenery', ['machinery', 'greenery'], ['scenic', 'machine']], ['bake', ['make', 'lake'], ['bakery', 'back']] ],
warm: [ ['column', 'Yoni writes a sports column.'], ['soften', 'Butter will soften if you leave it out.'] ],
review: [ ['chemistry', 'In chemistry class we mixed two liquids.'], ['baguette', 'A baguette is a long loaf of bread.'] ],
heart: [ ['cemetery', 'Zeidy visits the cemetery before Rosh Hashanah.'], ['stationary', 'A parked car is stationary: it does not move.'] ],
sortSay: 'Sort by the ending.', sortHint: 'Tap 🔊. Ary, ery or ory? Say the family word.',
hook: { label: 'ary, ery, ory', title: 'Three endings. One trick.', pic: '/pics/ws6-sc-archive.webp', alt: 'The archive: two boys with flashlights by a cork board with four blank cards',
 pair: [ { text: 'A <b>library</b>. Say librarian: you hear ar.', pic: '/pics/library-bookshelves-lamps.webp', alt: 'Long shelves full of books in a library, with lamps hanging above' },
         { text: 'A <b>bakery</b>. Bake + ery.', pic: '/pics/bakery-bread-shelves.webp', alt: 'Wooden bakery shelves full of fresh loaves and rolls' } ],
 point: 'Ery: a whole word + ery. Ary and ory: say a family word to hear the vowel.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The scientist works in a ___.</p>', opts: ['laboratory', 'laboratary'], right: 0, n: 'ory',
 why: 'Say labor: you hear or. <b>laboratory</b>.', pay: 'laboratory!' },
teach: [
 { label: 'ary', title: 'Watch me spell <em>library</em>.', parts: ['li', 'brar', 'y'], notes: ['Say <b>librarian</b>.', 'You hear ar: library ends in <b>ary</b>.'], end: 'li + brar + y: library.' },
 { label: 'ery', title: 'Now <em>bravery</em>.', parts: ['brave', 'ry'], notes: ['Inside is a whole word: <b>brave</b>.', 'A whole word + <b>ery</b>.'], end: 'brave + ery: bravery.' },
 { label: 'ory', title: 'Now <em>memory</em>.', parts: ['mem', 'o', 'ry'], notes: ['Say <b>memorial</b>.', 'You hear or: memory ends in <b>ory</b>.'], end: 'mem + o + ry: memory.' }
],
reteach: { way: 'Family word first', teach: [
 { title: 'Is there a whole word?', parts: ['scene', 'ry'], notes: ['Scenery: inside is scene.', 'A whole word + <b>ery</b>.'], end: 'A whole word inside: ery.' },
 { title: 'No whole word? Say the family word.', parts: ['his', 'to', 'ry'], notes: ['History: say historian.', 'You hear or: <b>ory</b>.'], end: 'Hear or: ory. Hear ar: ary.' } ] },
who: { kind: 'who', say: 'How do you spell "factory"? Who\u2019s right?', show: '<p class="spsent">Cars are made in a ___.</p>',
 opts: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp', say: 'factory' }, { name: 'Eli', pic: '/pics/ws6-cast-eli.webp', say: 'factery' } ], right: 0, c: 'factary',
 why: 'Say factor: you hear or. <b>factory</b>.', pay: 'Akiva heard or!', hint: 'Say factor.' },
we3: { w: 'vocabulary', hint: 'Vo, cab, u, then lary.' },
par: { who: 'Gavriel', pic: '/pics/ws6-sc-archive.webp', alt: 'The archive: two boys with flashlights by a cork board with four blank cards',
 text: 'We found an old box in the school archive. Inside was a card about the histery of our school. It was first a bakary. Then it was a factery. One card told of the bravary of a fireman. Another card was a memery of the first class. We will put the cards in the librery.',
 fix: [['histery', 'history'], ['bakary', 'bakery'], ['factery', 'factory'], ['bravary', 'bravery'], ['memery', 'memory'], ['librery', 'library']] },
oops: { say: 'Yoni spelled dictionary as dictionery. Why is it wrong?', pic: '/pics/ws6-cast-yoni.webp', alt: 'Yoni',
 wrote: 'Look up the word in the <b>dictionery</b>.', opts: ['There is no whole word + ery. Like library, it ends in ary.', 'Dictionary ends in ory.', 'Dictionary starts with k.'], right: 0, n: 'ary',
 why: 'dic + tion + ar + y: <b>dictionary</b>.', pay: 'ary!', w: 'dictionary' },
done: { say: 'I can spell ary, ery and ory words!', pic: '/pics/ws6-sc-archive.webp', alt: 'The archive: two boys with flashlights by a cork board with four blank cards', home: 'Name a bakery, a library and a factory near you. Spell each one.' }
});
