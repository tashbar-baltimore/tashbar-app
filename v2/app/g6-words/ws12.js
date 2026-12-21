/* v2/app/g6-words/ws12.js: Level 6 Word Study, Unit 12 (endings ant, ent, ient). Code WS.G6.U12.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 11 (ous, ious and eous).
   New rule: ant and ent sound the same, so think of the family word: importance gives important, difference gives different.
   The shent sound at the end is spelled tient or cient (patient, ancient).
   The sort hides the ending: he hears dist? and picks ant, ent or ient. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-cafe.webp', alt: 'The bake-sale cafe: a chalkboard with blank lines, cookies and muffins',
 places: [ { x: 45, y: 5, w: 12, h: 12, top: true }, { x: 58.5, y: 5, w: 12, h: 12, top: true }, { x: 72, y: 5, w: 12, h: 12, top: true } ],
 at: { x: 58.5, y: 24, w: 24 },
 grows: { pieces: ['/pics/ws6-cut-card.webp'], size: 6, n: 12, path: [[18,94],[84,94],0] } },
cast: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp' } ],
build: true,
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
todayPair: true,
id: 'g6-ws12', skill: 'I can spell words with ant, ent and ient.', builds: 'Unit 11: ous, ious and eous', teams: 'ant|ent|ient|tient|cient',
say: { important: 'im + port + ant', distant: 'dis + tant', elegant: 'el + e + gant', brilliant: 'bril + li + ant', abundant: 'a + bun + dant', assistant: 'as + sis + tant',
 different: 'dif + fer + ent', absent: 'ab + sent', excellent: 'ex + cel + lent', confident: 'con + fi + dent', innocent: 'in + no + cent', present: 'pres + ent',
 patient: 'pa + tient (shent)', ancient: 'an + cient (shent)', quotient: 'quo + tient (shent)', efficient: 'ef + fi + cient (shent)',
 collide: 'col + lide', compound: 'com + pound', curious: 'cur + i + ous', courageous: 'cour + age + ous' },
groups: [
 { blank: 'ant$', bin: 'ant', tap: 'ant', tapSay: 'Tap the words spelled with ant.', words: ['important', 'distant', 'elegant', 'brilliant', 'abundant', 'assistant'] },
 { blank: 'ent$', bin: 'ent', tap: 'ent', tapSay: 'Tap the words spelled with ent.', words: ['different', 'absent', 'excellent', 'confident', 'innocent', 'present'] },
 { blank: 'ient$', bin: 'ient', tap: 'ient', tapSay: 'Tap the words spelled with ient.', words: ['patient', 'ancient', 'efficient', 'quotient'] }
],
SENT: {
 important: 'It is ___ to wash before we eat bread.', distant: 'We saw a ___ ship far out at sea.', elegant: 'Zeidy wore an ___ new suit to the wedding.', brilliant: 'The diamond was so ___ that it sparkled.', abundant: 'We had an ___ crop of apples.', assistant: 'The doctor’s ___ took my temperature.',
 different: 'Each snowflake is ___.', absent: 'Two boys were ___ from school today.', excellent: 'You did an ___ job!', confident: 'He felt ___ before the race.', innocent: 'He was ___: he did not break it.', present: 'Every boy was ___ for davening; no one stayed home.',
 patient: 'Be ___ and wait your turn.', ancient: 'The pyramids are very ___.', efficient: 'A dishwasher is fast and ___.', quotient: 'In 12 ÷ 3 = 4, the ___ is 4.'
},
CLUE: { brilliant: 'very bright or very smart', ancient: 'very, very old', absent: 'not in class today', innocent: 'did nothing wrong', quotient: 'the answer to a division problem', distant: 'far away' },
RHY: [ ['plant', ['slant', 'grant'], ['plane', 'print']], ['tent', ['went', 'spent'], ['want', 'tint']], ['distant', ['assistant', 'resistant'], ['absent', 'elegant']] ],
warm: [ ['curious', 'The curious boy asked many questions.'], ['courageous', 'The courageous firefighter ran in.'] ],
review: [ ['collide', 'Two carts can collide.'], ['compound', 'Sunflower is a compound word.'] ],
heart: [ ['calendar', 'Mark the date on the calendar.'], ['knowledge', 'Learning Torah gives us knowledge.'] ],
sortSay: 'Sort by the ending.', sortHint: 'Tap 🔊. Think of the family word. Then pick ant, ent or ient.',
hook: { label: 'Endings', title: 'Ant, ent or ient?', pic: '/pics/ws6-sc-cafe.webp', alt: 'The bake-sale cafe: a chalkboard with blank lines, cookies and muffins',
 pair: [ { text: 'Ships sailed to <b>distant</b> lands.', pic: '/pics/core-map-explorer-sea-routes.webp', alt: 'A map of the ocean with sailing ships on dotted routes' },
         { text: 'Benny waits his turn. He is <b>patient</b>.', pic: '/pics/ws6-cast-benny.webp', alt: 'Benny, holding a book, waits calmly' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Each snowflake is ___.</p>', opts: ['differant', 'different'], right: 1, n: 'different',
 why: 'The family word is difference: <b>different</b>.', pay: 'different!' },
teach: [
 { label: 'ant', title: 'Watch me spell <em>important</em>.', parts: ['import', 'ant'], notes: ['The family word is import<b>ance</b>.', 'Ance goes with <b>ant</b>.'], end: 'import + ant: important.' },
 { label: 'ent', title: 'Now <em>different</em>.', parts: ['differ', 'ent'], notes: ['The family word is differ<b>ence</b>.', 'Ence goes with <b>ent</b>.'], end: 'differ + ent: different.' },
 { label: 'ient', title: 'Now <em>patient</em> and <em>ancient</em>.', parts: ['pa', 'tient'], notes: ['Say it: pay-shent.', 'Write shent as <b>tient</b>. Some words use <b>cient</b>.'], end: 'pa + tient: patient. an + cient: ancient.', we: { w: 'ancient', hint: 'Like efficient: shent is cient.' } }
],
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">You did an ___ job!</p>',
 opts: [ { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp', say: 'excellent' }, { name: 'Eli', pic: '/pics/ws6-cast-eli.webp', say: 'excellant' } ], right: 0, c: 'exelent',
 why: 'The family word is excellence: <b>excellent</b> ends in ent.', pay: 'Yoni thought of excellence!', hint: 'Think of excellence.' },
we3: { w: 'efficient', hint: 'It is ef, then fi, then cient.' },
par: { who: 'Shimon', pic: '/pics/core-map-explorer-sea-routes.webp', alt: 'A world map of the Atlantic Ocean with sailing ships following four colored dotted routes from Europe',
 text: 'Long ago, ships sailed to distent lands. The trip was very importent. The sailors had to be pashent for many weeks. Each day at sea was diffrent. The captain was confadent. He did an excelent job.',
 fix: [['distent', 'distant'], ['importent', 'important'], ['pashent', 'patient'], ['diffrent', 'different'], ['confadent', 'confident'], ['excelent', 'excellent']] },
oops: { say: 'Eli spelled ancient as anshent. Why is it wrong?', pic: '/pics/ws6-cast-eli.webp', alt: 'Eli',
 wrote: 'The pyramids are very <b>anshent</b>.', opts: ['The shent sound is spelled cient here: ancient.', 'The ending is ent: ancent.', 'The ending is ant: anciant.'], right: 0, n: 'ci',
 why: 'an + cient: <b>ancient</b>.', pay: 'Cient says shent!', w: 'ancient' },
done: { say: 'I can spell ant, ent and ient words!', pic: '/pics/ws6-sc-cafe.webp', alt: 'The bake-sale cafe: a chalkboard with blank lines, cookies and muffins', home: 'Find something ancient or important at home. Spell both words.' }
});
