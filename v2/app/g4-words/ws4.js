/* v2/app/g4-words/ws4.js: Grade 4 Word Study, Unit 4 (Long i). Code WS.G4.U04.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 4: her skill and words (climb height drive pride pry).
   Added (same pattern, until the full list is in): smile, prize, bright, flight, sight, shy, reply, child, wild. Our own sentences.
   New rule: long i can be i_e (drive), igh (bright), y at the end (pry), i alone before two consonants (climb, child), and eigh (height).
   Builds on: Unit 3 (long e). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws4', skill: 'I can spell long i many ways.', builds: 'Unit 3: long e many ways; Level 2 Unit 12: long i', teams: 'eigh|igh|mb',
groups: [
 { blank: 'i(?<k>[^aeiou]+)e$', bin: 'i_e', tap: 'i and silent e', words: ['drive', 'pride', 'smile', 'prize'] },
 { blank: 'eigh|igh', bin: 'igh, eigh', tap: 'igh or eigh', words: ['bright', 'flight', 'sight', 'height'] },
 { blank: 'y$|i(?=[^aeiou]{2})', bin: 'y, i', tap: 'y or i alone', words: ['pry', 'shy', 'reply', 'climb', 'child', 'wild'] }
],
cue: { 'sight': 'what you see' },
SENT: {
 drive: 'Abba will ___ us to shul.', pride: 'He felt ___ in his neat work.', smile: 'A ___ makes a friend happy.', prize: 'Moshe won a ___ for his Chumash.',
 bright: 'The sun is very ___ today.', flight: 'Our ___ to Eretz Yisrael left at night.', sight: 'The sea was a lovely ___.', height: 'Measure the ___ of the door.',
 pry: 'Use a stick to ___ the lid open.', shy: 'The new boy was ___ at first.', reply: 'Write a ___ to the letter.', climb: 'We ___ the hill to see the view.', child: 'A small ___ held Abba’s hand.', wild: 'A ___ fox ran in the woods.'
},
CLUE: { pride: 'a good feeling about what you did', flight: 'a trip in a plane', height: 'how tall something is', pry: 'to force open', reply: 'an answer', shy: 'quiet with new people' },
RHY: [ ['night', ['bright', 'flight'], ['net', 'smile']], ['ride', ['pride', 'wide'], ['red', 'drive']], ['dry', ['pry', 'shy'], ['day', 'child']], ['while', ['smile', 'mile'], ['mill', 'wild']], ['size', ['prize', 'eyes'], ['sits', 'sight']] ],
warm: [ ['peach', 'Abba cut a ripe peach.'], ['honey', 'Dip the apple in honey.'] ],
review: [ ['eight', 'Chanukah has eight nights.'], ['concrete', 'The sidewalk is concrete.'] ],
heart: [ ['eye', 'Close one eye.'], ['buy', 'Let’s buy bread.'], ['island', 'We sailed to an island.'] ],
sortSay: 'Sort by the long i spelling.', sortHint: 'Tap 🔊. Is it i_e, igh, eigh, y, or i alone?',
/* THE SCENE (WS4, order WS4-1 #4, arrived 2026-12-21): the park in autumn. He puts each word on the kite tail of its long i spelling and writes each word on the grass. What grows: the pictures of the words come in. */
scene: { pic: '/pics/ws4-sc-kites-park.webp', alt: 'An autumn park: two boys fly kites; four kites have long blank tails',
 places: [ { x: 55, y: 24, w: 14, h: 12 }, { x: 71, y: 26, w: 14, h: 12 }, { x: 91, y: 26, w: 14, h: 12 } ],
 at: { x: 58, y: 80, w: 36 },
 grows: { pieces: ['/pics/ws-w-light.webp', '/pics/ws-w-knife.webp', '/pics/ws-w-pipe.webp', '/pics/ws-w-mice.webp'], size: 7, n: 10, path: [[40, 94], [78, 94], 0] } },
today: 'Long i has many spellings.',
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' }, { name: 'Dovid', pic: '/pics/ws4-pose-dovid-cheer.webp' } ],
hook: { label: 'Up high', title: 'Long i, many ways.', pic: '/pics/ws4-sc-kites-park.webp', alt: 'Two boys fly kites in an autumn park',
 pair: [ { text: 'The <b>light</b> is on.', pic: '/pics/ws-w-light.webp', alt: 'A glowing table lamp' },
         { text: 'The kite flew to a great <b>height</b>.', pic: '/pics/diamond-kite-in-sky.webp', alt: 'A striped kite with a long tail high in the sky' } ],
 point: 'Light and height both say long i. Long i can be spelled igh, eigh, i_e or y.' },
hookb: { kind: 'pick', say: 'Which word says long i?', show: '<p class="spsent">Long i says its name: i, like <b>kite</b>.</p>', opts: ['flight', 'flit'], right: 0, n: 'flight',
 why: '<b>Flight</b>: f · l · igh · t. The letters igh say long i.', pay: 'The letters igh say long i!' },
teach: [
 { label: 'i_e', title: 'Watch me spell <em>smile</em>.', parts: ['s', 'm', 'i', 'l', 'e'], notes: ['/s/. Write <b>s</b>.', '/m/. Write <b>m</b>.', 'Long i. Write <b>i</b>.', '/l/. Write <b>l</b>.', 'Add a silent <b>e</b>. It makes i say its name.'], end: 'i, then l, then silent e: smile.', we: { w: 'prize', hint: 'i, then z, then silent e.' } },
 { label: 'igh', title: 'Now <em>bright</em>.', parts: ['b', 'r', 'igh', 't'], notes: ['/b/. Write <b>b</b>.', '/r/. Write <b>r</b>.', 'Long i. Write <b>igh</b>. The g and h are quiet.', '/t/. Write <b>t</b>.'], end: 'Long i, then t: often igh. Bright, flight, sight. Height is eight with h.', we: { w: 'flight', hint: 'igh before t, like bright.' } },
 { label: 'y', title: 'Now <em>reply</em>.', parts: ['r', 'e', 'p', 'l', 'y'], notes: ['/r/. Write <b>r</b>.', 'A quick, soft e. Write <b>e</b>.', '/p/. Write <b>p</b>.', '/l/. Write <b>l</b>.', 'Long i at the end. Here it is <b>y</b>.'], end: 'The y at the end can say long i: reply, shy, pry.', we: { w: 'shy', hint: 'Long i at the end: y.' } },
 { label: 'i + mb', title: 'Now <em>climb</em>.', parts: ['c', 'l', 'i', 'mb'], notes: ['/k/. Write <b>c</b>.', '/l/. Write <b>l</b>.', 'Long i, all alone. Write <b>i</b>.', '/m/, with a quiet b. Write <b>mb</b>.'], end: 'Just i says long i here: climb, child, wild.', we: { w: 'child', hint: 'Just i: ch, i, l, d.' } }
],
who: { kind: 'who', say: 'How do you spell "height"? Who’s right?', show: '<p class="spsent">Measure the ___ of the door.</p>',
 opts: [ { name: 'Yehuda', pic: '/pics/core-c45-cast-yehuda.webp', say: 'hight' }, { name: 'Binyamin', pic: '/pics/core-c45-cast-binyamin.webp', say: 'height' } ], right: 1, c: 'hite',
 why: 'Height is h + eight, with long i: <b>height</b>.', pay: 'Binyamin remembered eigh!', hint: 'It is spelled like eight, plus h.' },
we3: { w: 'smile', hint: 'Spell it: i, then silent e at the end.' },
par: { who: 'Avrumi', pic: '/pics/diamond-kite-in-sky.webp', alt: 'A kite in the sky',
 text: 'We went to climm a big hill. The sun was brite. My little brother was shi, but he held my hand. At the top we saw a wyld deer. What a sigt! I could not stop my smyle.',
 fix: [['climm', 'climb'], ['brite', 'bright'], ['shi', 'shy'], ['wyld', 'wild'], ['sigt', 'sight'], ['smyle', 'smile']] },
oops: { say: 'Tzvi Hirsch spelled flight as flite. Why is it wrong?', pic: '/pics/core-c45-cast-tzvi.webp', alt: 'Tzvi Hirsch',
 wrote: 'Our <b>flite</b> left at night.', opts: ['Long i before t is often igh.', 'Flight ends in y.', 'Flight has a short i.'], right: 0, n: 'igh',
 why: 'Like night and bright: <b>flight</b>.', pay: 'Long i before t: often igh!', w: 'flight' },
done: { say: 'I can spell long i many ways!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
