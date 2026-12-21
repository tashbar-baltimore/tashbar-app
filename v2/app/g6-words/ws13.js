/* v2/app/g6-words/ws13.js: Level 6 Word Study, Unit 13 (endings ive, ative, itive). Code WS.G6.U13.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 12 (ant, ent and ient).
   New rule: Say the family word. Ation gives ative. Ition gives itive. A whole word adds ive.
   The sort hides the ending: he hears talk? and picks ive, ative or itive. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-letters.webp', alt: 'The letters board: five blank sheets on a cork board and a letter box',
 places: [ { x: 28.6, y: 5, w: 13, h: 12, top: true }, { x: 55.3, y: 5, w: 13, h: 12, top: true }, { x: 82.5, y: 5, w: 13, h: 12, top: true } ],
 at: { x: 55.3, y: 23, w: 14 },
 grows: { pieces: ['/pics/ws6-cut-card.webp'], size: 6, n: 12, path: [[24,94],[76,94],0] } },
cast: [ { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp' } ],
build: true,
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
todayPair: true,
id: 'g6-ws13', skill: 'I can spell words with ive, ative and itive.', builds: 'Unit 12: ant, ent and ient', teams: 'ive|ative|itive',
say: { active: 'act + ive', massive: 'mass + ive', expensive: 'ex + pens + ive', attractive: 'at + tract + ive', protective: 'pro + tect + ive', effective: 'ef + fect + ive',
 creative: 'cre + ative', imaginative: 'im + ag + in + ative', informative: 'in + form + ative', cooperative: 'co + op + er + ative', decorative: 'dec + or + ative',
 positive: 'pos + itive', competitive: 'com + pet + itive', repetitive: 're + pet + itive',
 ancient: 'an + cient', excellent: 'ex + cel + lent', patient: 'pa + tient', important: 'im + port + ant' },
groups: [
 { blank: 'ive$', bin: 'ive', tap: 'just ive', tapSay: 'Tap the words spelled with just ive.', words: ['active', 'massive', 'expensive', 'attractive', 'protective', 'effective'] },
 { blank: 'ative$', bin: 'ative', tap: 'ative', tapSay: 'Tap the words spelled with ative.', words: ['creative', 'imaginative', 'informative', 'cooperative', 'decorative'] },
 { blank: 'itive$', bin: 'itive', tap: 'itive', tapSay: 'Tap the words spelled with itive.', words: ['positive', 'competitive', 'repetitive'] }
],
SENT: {
 active: 'My little brother is very ___ and never sits still.', massive: 'A ___ rock blocked the road.', expensive: 'That watch is too ___ to buy.', attractive: 'Bright colors make the window ___ to shoppers.', protective: 'Wear ___ glasses in the woodshop.', effective: 'This soap is ___ on dirty hands.',
 creative: 'He made a ___ card for Bubby.', imaginative: 'He told an ___ story about a dragon.', informative: 'The museum sign was short and ___.', cooperative: 'The team was ___ and worked together.', decorative: 'These plates are ___, not for eating.',
 positive: 'Stay ___ and try again.', competitive: 'The chess game was very ___: both boys wanted to win.', repetitive: 'The song says one line again and again. It is ___.'
},
CLUE: { creative: 'good at making up new things', massive: 'huge and heavy', expensive: 'costs a lot of money', repetitive: 'says or does the same thing again and again', protective: 'keeps you safe from harm', informative: 'teaches you facts' },
RHY: [ ['active', ['attractive', 'inactive'], ['actor', 'massive']], ['expensive', ['defensive', 'offensive'], ['expense', 'active']], ['protective', ['detective', 'effective'], ['protect', 'active']] ],
warm: [ ['ancient', 'The pyramids are very ancient.'], ['excellent', 'You did an excellent job.'] ],
review: [ ['patient', 'Be patient and wait your turn.'], ['important', 'It is important to be kind.'] ],
heart: [ ['vacuum', 'We vacuum the rug before Shabbos.'], ['cupboard', 'The cups are in the cupboard.'] ],
sortSay: 'Sort by the ending.', sortHint: 'Tap 🔊. Think of the family word.',
hook: { label: 'Endings', title: 'Ive, ative or itive?', pic: '/pics/ws6-sc-letters.webp', alt: 'The letters board: five blank sheets on a cork board and a letter box',
 pair: [ { text: '<b>Protective</b> glasses keep his eyes safe.', pic: '/pics/px-safety-glasses.webp', alt: 'Clear safety glasses' },
         { text: '<b>Active</b> boys carry the bundles.', pic: '/pics/ws6-sc-bindery.webp', alt: 'Boys carry tied bundles of newspapers' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">He told an ___ story about a dragon.</p>', opts: ['imaginitive', 'imaginative'], right: 1, n: 'imaginative',
 why: 'The family word is imagination: <b>imaginative</b>.', pay: 'imaginative!' },
teach: [
 { label: 'ive', title: 'Watch me spell <em>protective</em>.', parts: ['protect', 'ive'], notes: ['Protect is a whole word.', 'Add <b>ive</b>.'], end: 'protect + ive: protective.' },
 { label: 'ative', title: 'Now <em>informative</em>.', parts: ['inform', 'ative'], notes: ['The family word is inform<b>ation</b>.', 'Ation goes with <b>ative</b>.'], end: 'inform + ative: informative.', we: { w: 'creative', hint: 'Think of creation. Ation gives ative.' } },
 { label: 'itive', title: 'Now <em>competitive</em>.', parts: ['compet', 'itive'], notes: ['The family word is compet<b>ition</b>.', 'Ition goes with <b>itive</b>.'], end: 'compet + itive: competitive.', we: { w: 'positive', hint: 'Think of position. Ition gives itive.' } }
],
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">The long song was very ___.</p>',
 opts: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp', say: 'repetative' }, { name: 'Eli', pic: '/pics/ws6-cast-eli.webp', say: 'repetitive' } ], right: 1, c: 'repititive',
 why: 'The family word is repetition: <b>repetitive</b>.', pay: 'Eli thought of repetition!', hint: 'Think of repetition.' },
we3: { w: 'cooperative', hint: 'It is co, then oper, then ative.' },
par: { who: 'Yossi', pic: '/pics/bees-on-flower-pollen.webp', alt: 'Two honey bees on a white flower with a yellow middle',
 text: 'I read an informitive book about bees. Bees are very activ. They are protecktive of their hive. The book was not repetative. It was creitive too. I gave it a posative review.',
 fix: [['informitive', 'informative'], ['activ', 'active'], ['protecktive', 'protective'], ['repetative', 'repetitive'], ['creitive', 'creative'], ['posative', 'positive']] },
oops: { say: 'Gavriel spelled positive as posative. Why is it wrong?', pic: '/pics/ws6-cast-gavriel.webp', alt: 'Gavriel',
 wrote: 'Stay <b>posative</b> and try again.', opts: ['The family word is position: positive.', 'It ends in ative, like creative.', 'It ends in ive: posive.'], right: 0, n: 'i',
 why: 'pos + itive: <b>positive</b>.', pay: 'Ition gives itive!', w: 'positive' },
done: { say: 'I can spell ive, ative and itive words!', pic: '/pics/ws6-sc-letters.webp', alt: 'The letters board: five blank sheets on a cork board and a letter box', home: 'Find something decorative at home. Spell decorative and positive.' }
});
