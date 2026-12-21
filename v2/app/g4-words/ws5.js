/* v2/app/g4-words/ws5.js: Grade 4 Word Study, Unit 5 (Long o). Code WS.G4.U05.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 5: her skill and words (bolt flow quote chose groan mold mows mole sole load).
   Added (same pattern, until the full list is in): coach, most, scroll. Our own sentences.
   New rule: long o can be o_e (chose), oa (load), ow (flow), and o alone before two consonants (bolt, mold, most).
   Builds on: Unit 4 (long i). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws5', skill: 'I can spell long o many ways.', builds: 'Unit 4: long i many ways; Level 2 Unit 13: long o', teams: 'oa|ow|qu',
groups: [
 { blank: 'o(?<k>[^aeiou]+)e$', bin: 'o_e', tap: 'o and silent e', words: ['quote', 'chose', 'mole', 'sole'] },
 { blank: 'oa|ow', bin: 'oa, ow', tap: 'oa or ow', words: ['groan', 'load', 'coach', 'flow', 'mows'] },
 { blank: 'o(?=[^aeiou]{2})', bin: 'o alone', tap: 'o alone', words: ['bolt', 'mold', 'most', 'scroll'] }
],
SENT: {
 quote: 'Rebbi wrote a ___ from Pirkei Avos on the board.', chose: 'Dovid ___ the red pen.', mole: 'A ___ digs tunnels under the grass.', sole: 'The ___ of my shoe has a hole.',
 groan: 'The boys let out a ___ when it rained.', load: 'Help me ___ the van for the trip.', coach: 'Our ___ taught us to throw.', flow: 'Rivers ___ down to the sea.', mows: 'Abba ___ the lawn on Sunday.',
 bolt: 'Lock the door with the ___.', mold: 'Throw out bread with ___ on it.', most: 'Avrumi read the ___ pages.', scroll: 'The Megillah is a ___.'
},
CLUE: { quote: 'words you copy from someone', sole: 'the bottom of a shoe', groan: 'a low, unhappy sound', mold: 'a fuzzy growth on old food', bolt: 'a metal bar that locks a door', scroll: 'a long rolled-up page' },
RHY: [ ['roll', ['scroll', 'stroll'], ['rule', 'rail']], ['road', ['load', 'toad'], ['rod', 'coach']], ['grow', ['flow', 'snow'], ['grew', 'bolt']], ['note', ['quote', 'boat'], ['net', 'most']], ['hole', ['mole', 'sole'], ['hall', 'mold']] ],
warm: [ ['bright', 'The sun is bright.'], ['reply', 'Write a reply.'] ],
review: [ ['money', 'Put money in the box.'], ['slate', 'The roof is slate.'] ],
heart: [ ['though', 'It rained, though.'], ['sew', 'Ima can sew a button.'], ['both', 'Both boys came.'] ],
sortSay: 'Sort by the long o spelling.', sortHint: 'Tap 🔊. Is it o_e, oa, ow, or o alone?',
/* THE SCENE (WS4, order WS4-1 #5, arrived 2026-12-21): moving day on Glen Avenue. He puts each word on the truck shelf of its long o spelling and writes each word on the big box by the ramp. What grows: the pictures of the words come in. */
scene: { pic: '/pics/ws4-sc-moving-truck.webp', alt: 'Moving day: two boys carry a box to a truck with three empty shelves',
 places: [ { x: 77, y: 14, w: 26, h: 12 }, { x: 77, y: 30, w: 26, h: 12 }, { x: 77, y: 44, w: 26, h: 11 } ],
 at: { x: 74, y: 77, w: 22 },
 grows: { pieces: ['/pics/ws-w-mole.webp', '/pics/ws-w-scroll.webp', '/pics/ws-w-cone.webp', '/pics/ws-w-coat.webp', '/pics/ws-w-rope.webp'], size: 7, n: 10, path: [[18, 95], [55, 95], 0] } },
today: 'Long o has many spellings.',
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Yehuda', pic: '/pics/ws4-pose-yehuda-think.webp' }, { name: 'Binyamin', pic: '/pics/core-c45-cast-binyamin.webp' } ],
hook: { label: 'Snow peak', title: 'Long o, many ways.', pic: '/pics/ws4-sc-moving-truck.webp', alt: 'Two boys carry a box to a moving truck',
 pair: [ { text: 'Abba wore a warm <b>coat</b>.', pic: '/pics/ws-w-coat.webp', alt: 'A boy\'s warm winter coat on a hanger' },
         { text: 'A <b>cone</b> sat in the road.', pic: '/pics/ws-w-cone.webp', alt: 'An orange traffic cone' } ],
 point: 'Coat and cone both say long o. Long o can be spelled oa, ow or o_e.' },
hookb: { kind: 'pick', say: 'Which word says long o?', show: '<p class="spsent">Long o says its name: o, like <b>go</b>.</p>', opts: ['bolt', 'blot'], right: 0, n: 'bolt',
 why: '<b>Bolt</b>: o alone before l and t says long o.', pay: 'The letter o before lt says long o!' },
teach: [
 { label: 'oa', title: 'Watch me spell <em>groan</em>.', parts: ['g', 'r', 'oa', 'n'], notes: ['/g/. Write <b>g</b>.', '/r/. Write <b>r</b>.', 'Long o in the middle. Here it is <b>oa</b>.', '/n/. Write <b>n</b>.'], end: 'The oa is often in the middle: groan, load, coach.', we: { w: 'coach', hint: 'Long o in the middle: oa.' } },
 { label: 'ow', title: 'Now <em>flow</em>.', parts: ['f', 'l', 'ow'], notes: ['/f/. Write <b>f</b>.', '/l/. Write <b>l</b>.', 'Long o at the end. Here it is <b>ow</b>.'], end: 'The ow is often at the end: flow, mows.', we: { w: 'mows', hint: 'ow, then s, like flow.' } },
 { label: 'o + ld', title: 'Now <em>mold</em>.', parts: ['m', 'o', 'l', 'd'], notes: ['/m/. Write <b>m</b>.', 'Long o, all alone. Write <b>o</b>.', '/l/. Write <b>l</b>.', '/d/. Write <b>d</b>.'], end: 'The letter o before ld and lt says long o: mold, bolt. Most and post do too.', we: { w: 'bolt', hint: 'o before lt says long o.' } },
 { label: 'o_e', title: 'Now <em>mole</em>.', parts: ['m', 'o', 'l', 'e'], notes: ['/m/. Write <b>m</b>.', 'Long o. Write <b>o</b>.', '/l/. Write <b>l</b>.', 'Add a silent <b>e</b>. It makes o say its name.'], end: 'o, then l, then silent e: mole.', we: { w: 'sole', hint: 'o, then l, then silent e.' } }
],
who: { kind: 'who', say: 'How do you spell "load"? Who’s right?', show: '<p class="spsent">Help me ___ the van for the trip.</p>',
 opts: [ { name: 'Tzvi Hirsch', pic: '/pics/core-c45-cast-tzvi.webp', say: 'load' }, { name: 'Dovid', pic: '/pics/core-c45-cast-dovid.webp', say: 'lowd' } ], right: 0, c: 'loed',
 why: 'In load, long o in the middle is <b>oa</b>: <b>load</b>.', pay: 'Tzvi Hirsch put oa in the middle!', hint: 'Long o in the middle of the word.' },
we3: { w: 'coach', hint: 'Spell it: oa, then ch.' },
par: { who: 'Yehuda', pic: '/pics/alaska-snowy-mountain-forest.webp', alt: 'A snowy mountain',
 text: 'Our coche took us on a trip. We had to lowd the van. The river did not flo because of the ice. I chos a seat by the window. The sowl of my boot got wet. Then mowst of us were cold!',
 fix: [['coche', 'coach'], ['lowd', 'load'], ['flo', 'flow'], ['chos', 'chose'], ['sowl', 'sole'], ['mowst', 'most']] },
oops: { say: 'Binyamin spelled bolt as boalt. Why is it wrong?', pic: '/pics/core-c45-cast-binyamin.webp', alt: 'Binyamin',
 wrote: 'Lock the door with the <b>boalt</b>.', opts: ['o before lt says long o by itself.', 'bolt needs a silent e.', 'bolt is spelled with ow.'], right: 0, n: 'o',
 why: 'It is o alone before lt: <b>bolt</b>.', pay: 'It is o alone!', w: 'bolt' },
done: { say: 'I can spell long o many ways!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
