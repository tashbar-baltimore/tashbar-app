/* v2/app/g7-words/ws7.js: Level 7 Word Study, Unit 7 (word families: the vowel changes its sound, not its spelling). Code WS.G7.U07.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 6 (silent letters in word families).
   New rule: in a longer family word, a long vowel often turns short, but the letter stays: nation, national; compete, competition;
   define, definition. Say the short word to know the letter.
   The sort hides the vowel that changes; he thinks of the short family word and picks a, e or i. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-archive.webp', alt: 'The archive: two boys with flashlights by a cork board with four blank cards',
 places: [ { x: 65, y: 5, w: 13, h: 12, top: true }, { x: 79, y: 5, w: 13, h: 12, top: true }, { x: 93, y: 5, w: 13, h: 12, top: true } ],
 at: { x: 50, y: 90, w: 30 },
 grows: { pieces: ['/pics/ws6-cut-card.webp'], size: 6, n: 12, path: [[26,94],[74,94],0] } },
cast: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp' } ],
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
todayPair: true,
id: 'g7-ws7', skill: 'I can spell a vowel that changes in a family.', builds: 'Unit 6: silent letters in word families', teams: 'tion|sion|al|ity',
say: { national: 'national: nation', sanity: 'sanity: sane', natural: 'natural: nature', gratitude: 'gratitude: grateful',
 competition: 'competition: compete', athletic: 'athletic: athlete', serenity: 'serenity: serene',
 definition: 'definition: define', decision: 'decision: decide', wisdom: 'wisdom: wise', criminal: 'criminal: crime',
 thermos: 'therm + os', sympathy: 'sym + path + y', sign: 'sign: silent g (signal)', autumn: 'autumn: silent n (autumnal)' },
groups: [
 { blank: '(?<=^(n|s|gr))a', bin: 'a: nation', tap: 'a (nation, sane)', tapSay: 'Tap the words that keep the a of nation, sane or nature.', words: ['national', 'sanity', 'natural', 'gratitude'] },
 { blank: '(?<=^(comp|athl|ser))e', bin: 'e: compete', tap: 'e (compete, athlete)', tapSay: 'Tap the words that keep the e of compete, athlete or serene.', words: ['competition', 'athletic', 'serenity'] },
 { blank: '(?<=^(def|dec|w|cr))i', bin: 'i: define', tap: 'i (define, wise)', tapSay: 'Tap the words that keep the i of define, decide or wise.', words: ['definition', 'decision', 'wisdom', 'criminal'] }
],
SENT: {
 national: 'We sang the ___ anthem.', sanity: 'The doctor said his ___ was fine: his mind was clear and healthy.', natural: 'Honey is a ___ food.', gratitude: 'He showed his ___ by saying thank you.',
 competition: 'Our team won the ___.', athletic: 'Moshe is fast and ___.', serenity: 'There was ___ by the still lake: all calm and quiet.',
 definition: 'Look up the ___ of the word.', decision: 'It was hard to make that ___.', wisdom: 'Shlomo HaMelech was famous for his ___.', criminal: 'The police caught the ___.'
},
CLUE: { sanity: 'a clear, healthy mind', gratitude: 'being thankful', serenity: 'a calm, quiet feeling', definition: 'what a word means', wisdom: 'being very wise', criminal: 'a person who did a crime' },
RHY: [ ['nation', ['station', 'creation'], ['nature', 'national']], ['decision', ['vision', 'precision'], ['decide', 'decimal']], ['wise', ['prize', 'size'], ['wisdom', 'wish']] ],
warm: [ ['sign', 'Stop at the red sign.'], ['autumn', 'Leaves fall in the autumn.'] ],
review: [ ['thermos', 'Abba keeps hot tea in a thermos.'], ['sympathy', 'We felt sympathy for the boy who lost his dog.'] ],
heart: [ ['league', 'Our team is in a league.'], ['vehicle', 'A bus is a big vehicle.'] ],
sortSay: 'Sort by the vowel.', sortHint: 'Say the short family word: nation, compete, define.',
hook: { label: 'Word families', title: 'The sound changes. The letter stays.', pic: '/pics/ws6-sc-archive.webp', alt: 'The archive: two boys with flashlights by a cork board with four blank cards',
 pair: [ { text: 'The boys <b>compete</b> on this field.', pic: '/pics/baseball-home-plate-chalk-lines.webp', alt: 'Home plate on a ball field, with white chalk lines on the dirt' },
         { text: 'Today is the debate <b>competition</b>.', pic: '/pics/ws6-sc-debate.webp', alt: 'Two podiums on a stage, with judges in front' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Look up the ___ of the word.</p>', opts: ['defenition', 'definition'], right: 1, n: 'i',
 why: 'Think of define: it has an i. <b>definition</b>.', pay: 'definition!' },
teach: [
 { label: 'a', title: 'Watch me spell <em>national</em>.', parts: ['n', 'a', 'tional'], notes: ['Say the short word: <b>nation</b>.', 'Nation has a long <b>a</b>.', 'National keeps the <b>a</b>.'], end: 'nation, national: the a stays.' },
 { label: 'e', title: 'Now <em>competition</em>.', parts: ['comp', 'e', 'tition'], notes: ['Say <b>compete</b>: a long e.', 'Competition keeps the <b>e</b>.', 'Then <b>tition</b>.'], end: 'compete, competition: the e stays.' },
 { label: 'i', title: 'Now <em>definition</em>.', parts: ['def', 'i', 'nition'], notes: ['Say <b>define</b>: a long i.', 'Definition keeps the <b>i</b>.', 'Then <b>nition</b>.'], end: 'define, definition: the i stays.' }
],
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">It was hard to make that ___.</p>',
 opts: [ { name: 'Eli', pic: '/pics/ws6-cast-eli.webp', say: 'decision' }, { name: 'Benny', pic: '/pics/ws6-cast-benny.webp', say: 'desision' } ], right: 0, c: 'decishun',
 why: 'Think of decide: d, e, c, i. <b>decision</b>.', pay: 'Eli thought of decide!', hint: 'Think of decide.' },
we3: { w: 'athletic', hint: 'Think of athlete. Then add ic.' },
par: { who: 'Yaakov', pic: '/pics/baseball-home-plate-chalk-lines.webp', alt: 'Home plate on a ball field, with white chalk lines on the dirt',
 text: 'Our team was in a big compitition. Every boy was athlatic and fast. Benny has a natral swing. The coach gave a clear defenition of each rule. His desision was fair. We felt real gratatude to him.',
 fix: [['compitition', 'competition'], ['athlatic', 'athletic'], ['natral', 'natural'], ['defenition', 'definition'], ['desision', 'decision'], ['gratatude', 'gratitude']] },
oops: { say: 'Yoni spelled criminal as cruminal. Why is it wrong?', pic: '/pics/ws6-cast-yoni.webp', alt: 'Yoni',
 wrote: 'The police caught the <b>cruminal</b>.', opts: ['Think of crime: it has an i. criminal.', 'Think of cruel: it has a u.', 'Think of crumb: it has a u.'], right: 0, n: 'i',
 why: 'crime, criminal: the i stays. <b>criminal</b>.', pay: 'The i stays!', w: 'criminal' },
done: { say: 'I can spell vowels that change!', pic: '/pics/ws6-sc-archive.webp', alt: 'The archive: two boys with flashlights by a cork board with four blank cards', home: 'Say wise and wisdom. Spell both. Which letter stays?' }
});
