/* v2/app/g6-words/ws10.js: Level 6 Word Study, Unit 10 (prefixes con, com, col, cor: with, together). Code WS.G6.U10.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 8 (in changes to im, il, ir).
   New rule: con means with or together, and it changes like in: com before b, m or p; col before l; cor before r; con before the other letters. So collect and correct have a double letter.
   The sort hides the prefix: he reads ?lect and picks col by the rule. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-layout.webp', alt: 'The layout table: a big page with four blank columns',
 places: [ { x: 19, y: 58, w: 19, h: 12, top: true }, { x: 39.5, y: 58, w: 19, h: 12, top: true }, { x: 60.5, y: 58, w: 19, h: 12, top: true }, { x: 81, y: 58, w: 19, h: 12, top: true } ],
 at: { x: 50, y: 74, w: 40 },
 grows: { pieces: ['/pics/ws6-cut-photo.webp'], size: 6, n: 12, path: [[12,96],[88,96],0] } },
cast: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp' } ],
build: true,
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
todayPair: true,
id: 'g6-ws10', skill: 'I can spell words with con, com, col and cor.', builds: 'Unit 8: in, im, il and ir', teams: 'con|com|col|cor|tion',
say: { concert: 'con + cert', contain: 'con + tain', confirm: 'con + firm', connect: 'con + nect (two n’s)',
 combine: 'com + bine', compare: 'com + pare', community: 'com + mun + i + ty', companion: 'com + pan + ion', compound: 'com + pound',
 collect: 'col + lect (two l’s)', collapse: 'col + lapse', collide: 'col + lide', colleague: 'col + league',
 correct: 'cor + rect (two r’s)', correspond: 'cor + re + spond', corrode: 'cor + rode',
 supermarket: 'super + market', semicircle: 'semi + circle', illegal: 'il + legal', incomplete: 'in + complete' },
groups: [
 { blank: '^con', bin: 'con', tap: 'con', tapSay: 'Tap the words that start with con.', words: ['concert', 'contain', 'confirm', 'connect'] },
 { blank: '^com', bin: 'com', tap: 'com', tapSay: 'Tap the words that start with com.', words: ['combine', 'compare', 'community', 'companion', 'compound'] },
 { blank: '^col', bin: 'col', tap: 'col', tapSay: 'Tap the words that start with col.', words: ['collect', 'collapse', 'collide', 'colleague'] },
 { blank: '^cor', bin: 'cor', tap: 'cor', tapSay: 'Tap the words that start with cor.', words: ['correct', 'correspond', 'corrode'] }
],
SENT: {
 concert: 'We went to a Jewish music ___.', contain: 'These boxes ___ books for the library.', confirm: 'Please call to ___ that you are coming.', connect: 'Use the wire to ___ the two parts.',
 combine: 'Now ___ the flour and the eggs in a bowl.', compare: 'Let’s ___ the two maps. Which one is bigger?', community: 'Our ___ helps every family in need.', companion: 'On the long trip, my brother was a good ___.', compound: 'Sunflower is a ___ word.',
 collect: 'I ___ stamps from many lands.', collapse: 'The old shed may ___ in the storm.', collide: 'Two carts can ___ if no one looks.', colleague: 'Abba ate lunch with a ___ from work.',
 correct: 'Circle the ___ answer.', correspond: 'I ___ with my cousin by letter.', corrode: 'Salt water can ___ metal.'
},
CLUE: { corrode: 'to wear metal away slowly, like rust', colleague: 'a person you work with', compound: 'a word made of two words', collide: 'to crash into each other', community: 'the people who live in one place', correspond: 'to write letters back and forth' },
RHY: [ ['slide', ['collide', 'wide'], ['slid', 'correct']], ['road', ['corrode', 'code'], ['rod', 'combine']], ['fine', ['combine', 'line'], ['fin', 'connect']] ],
warm: [ ['illegal', 'It is illegal to drive through a red light.'], ['incomplete', 'My homework is incomplete.'] ],
review: [ ['supermarket', 'We buy food at the supermarket.'], ['semicircle', 'We sat in a semicircle.'] ],
heart: [ ['tongue', 'Do not stick out your tongue.'], ['debt', 'He paid back his debt.'] ],
sortSay: 'Sort by the first part.', sortHint: 'Look at the next letter. Then pick con, com, col or cor.',
hook: { label: 'Together', title: 'Con can change to com, col or cor.', pic: '/pics/ws6-sc-layout.webp', alt: 'The layout table: a big page with four blank columns',
 pair: [ { text: 'A red string will <b>connect</b> the cards.', pic: '/pics/ws6-sc-archive.webp', alt: 'A red string links blank cards on a cork board' },
         { text: 'The boys <b>compare</b> the photos.', pic: '/pics/ws6-sc-photowall.webp', alt: 'Boys look at a wall of school photos' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">I ___ stamps from many lands.</p>', opts: ['colect', 'collect'], right: 1, n: 'collect',
 why: 'col + lect: two l’s. <b>collect</b>.', pay: 'collect!' },
teach: [
 { label: 'com', title: 'Watch me spell <em>compare</em>.', parts: ['com', 'pare'], notes: ['The next letter is <b>p</b>.', 'Before p, write <b>com</b>.', 'Before <b>b</b> or <b>m</b>, write com too: combine.', 'Other letters get <b>con</b>: concert.'], end: 'com + pare: compare.' },
 { label: 'col', title: 'Now <em>collide</em>.', parts: ['col', 'lide'], notes: ['The next letter is <b>l</b>.', 'Before l, write <b>col</b>. Keep both l’s.'], end: 'col + lide: collide.' },
 { label: 'cor', title: 'Now <em>correct</em>.', parts: ['cor', 'rect'], notes: ['The next letter is <b>r</b>.', 'Before r, write <b>cor</b>. Keep both r’s.'], end: 'cor + rect: correct.' }
],
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">Our ___ helps every family in need.</p>',
 opts: [ { name: 'Gavriel', pic: '/pics/ws6-cast-gavriel.webp', say: 'community' }, { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp', say: 'comunity' } ], right: 0, c: 'conmunity',
 why: 'The next letter is m, so com: com + mun + i + ty. <b>Community</b>, two m’s.', pay: 'Gavriel used the rule!', hint: 'Before m, write com.' },
we3: { w: 'correspond', hint: 'It is cor, then respond.' },
par: { who: 'Tzvi', pic: '/pics/cucumbers-growing-on-soil.webp', alt: 'Green cucumbers growing on a plant in the garden',
 text: 'Our comunity has a garden. We colect seeds each fall. My brother is a great companyon for the work. We conbine the dirt and the seeds. Then we compair the tall plants. Zeidy says everything we did was corect.',
 fix: [['comunity', 'community'], ['colect', 'collect'], ['companyon', 'companion'], ['conbine', 'combine'], ['compair', 'compare'], ['corect', 'correct']] },
oops: { say: 'Eli spelled collapse as colapse. Why is it wrong?', pic: '/pics/ws6-cast-eli.webp', alt: 'Eli',
 wrote: 'The old shed may <b>colapse</b> in the storm.', opts: ['Collapse is col + lapse: keep both l’s.', 'Before l, write con: conlapse.', 'Col has one l, so write colapse.'], right: 0, n: 'l',
 why: 'col + lapse: <b>collapse</b>.', pay: 'Both l’s stay!', w: 'collapse' },
done: { say: 'I can spell con, com, col and cor!', pic: '/pics/ws6-sc-layout.webp', alt: 'The layout table: a big page with four blank columns', home: 'Find something to collect at home. Spell collect and correct.' }
});
