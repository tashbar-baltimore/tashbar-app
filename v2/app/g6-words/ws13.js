/* v2/app/g6-words/ws13.js: Level 6 Word Study, Unit 13 (endings ive, ative, itive). Code WS.G6.U13.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 12 (ant, ent and ient).
   New rule: listen to the family word. Information gives informative (ation, ative); competition gives competitive (ition, itive);
   a whole word like protect just adds ive.
   The sort hides the ending: he hears talk? and picks ive, ative or itive. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
id: 'g6-ws13', skill: 'I can spell words with ive, ative and itive.', builds: 'Unit 12: ant, ent and ient', teams: 'ive|ative|itive',
say: { active: 'act + ive', massive: 'mass + ive', expensive: 'ex + pens + ive', attractive: 'at + tract + ive', protective: 'pro + tect + ive', effective: 'ef + fect + ive',
 talkative: 'talk + ative', imaginative: 'im + ag + in + ative', informative: 'in + form + ative', cooperative: 'co + op + er + ative', decorative: 'dec + or + ative',
 positive: 'pos + itive', sensitive: 'sens + itive', competitive: 'com + pet + itive', repetitive: 're + pet + itive',
 ancient: 'an + cient', excellent: 'ex + cel + lent', patient: 'pa + tient', important: 'im + port + ant' },
groups: [
 { blank: 'ive$', bin: 'ive', tap: 'just ive', tapSay: 'Tap the words spelled with just ive.', words: ['active', 'massive', 'expensive', 'attractive', 'protective', 'effective'] },
 { blank: 'ative$', bin: 'ative', tap: 'ative', tapSay: 'Tap the words spelled with ative.', words: ['talkative', 'imaginative', 'informative', 'cooperative', 'decorative'] },
 { blank: 'itive$', bin: 'itive', tap: 'itive', tapSay: 'Tap the words spelled with itive.', words: ['positive', 'sensitive', 'competitive', 'repetitive'] }
],
SENT: {
 active: 'My little brother is very ___ and never sits still.', massive: 'A ___ rock blocked the road.', expensive: 'That watch is too ___ to buy.', attractive: 'The store has an ___ window display.', protective: 'Wear ___ glasses in the woodshop.', effective: 'This soap is ___ on dirty hands.',
 talkative: 'The ___ boy never stops talking.', imaginative: 'He told an ___ story about a dragon.', informative: 'The museum sign was short and ___.', cooperative: 'The team was ___ and worked together.', decorative: 'The ___ lights hung in the sukkah.',
 positive: 'Stay ___ and try again.', sensitive: 'My teeth are ___ to cold water.', competitive: 'The chess game was very ___.', repetitive: 'The long song was very ___.'
},
CLUE: { talkative: 'likes to talk a lot', massive: 'huge and heavy', expensive: 'costs a lot of money', repetitive: 'says or does the same thing again and again', protective: 'keeps you safe from harm', informative: 'teaches you facts' },
RHY: [ ['active', ['attractive', 'inactive'], ['actor', 'massive']], ['expensive', ['defensive', 'offensive'], ['expense', 'massive']], ['protective', ['detective', 'effective'], ['protect', 'active']] ],
warm: [ ['ancient', 'The pyramids are very ancient.'], ['excellent', 'You did an excellent job.'] ],
review: [ ['patient', 'Be patient and wait your turn.'], ['important', 'It is important to be kind.'] ],
heart: [ ['vacuum', 'We vacuum the rug before Shabbos.'], ['cupboard', 'The cups are in the cupboard.'] ],
sortSay: 'Sort by the ending.', sortHint: 'Tap 🔊. Think of the tion word. Then pick ive, ative or itive.',
hook: { label: 'Endings', title: 'Ive, ative or itive?', pic: '/pics/core-w13-bookresponse-today.webp', alt: 'A boy gives a thumbs up as he tells his friends about a book',
 pair: [ { text: 'He gives the book a <b>positive</b> review.', pic: '/pics/core-w13-bookresponse-today.webp', alt: 'A boy gives a thumbs up as he tells his friends about a book' },
         { text: 'An <b>active</b> boy climbs the ladder.', pic: '/pics/core-t-cover-e45.webp', alt: 'A boy on a rolling library ladder reaches for a book' } ],
 point: 'Listen to the family word. Ation gives ative. Ition gives itive.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The ___ boy never stops talking.</p>', opts: ['talkitive', 'talkative'], right: 1, n: 'talkative',
 why: 'talk + ative: <b>talkative</b>.', pay: 'talkative!' },
teach: [
 { label: 'ive', title: 'Watch me spell <em>protective</em>.', parts: ['protect', 'ive'], notes: ['Protect is a whole word.', 'Add <b>ive</b>.'], end: 'protect + ive: protective.' },
 { label: 'ative', title: 'Now <em>informative</em>.', parts: ['inform', 'ative'], notes: ['The family word is inform<b>ation</b>.', 'Ation goes with <b>ative</b>.'], end: 'inform + ative: informative.' },
 { label: 'itive', title: 'Now <em>competitive</em>.', parts: ['compet', 'itive'], notes: ['The family word is compet<b>ition</b>.', 'Ition goes with <b>itive</b>.'], end: 'compet + itive: competitive.' }
],
who: { kind: 'who', say: 'How do you spell "sensitive"? Who’s right?', show: '<p class="spsent">My teeth are ___ to cold water.</p>',
 opts: [ { name: 'Avi', pic: '/pics/core-f-cast-avi.webp', say: 'sensative' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'sensitive' } ], right: 1, c: 'sensetive',
 why: 'sens + itive: <b>sensitive</b>, like positive.', pay: 'Eli wrote itive!', hint: 'It ends like positive.' },
we3: { w: 'imaginative', hint: 'It is imagin, then ative.' },
par: { who: 'Yossi', pic: '/pics/core-w13-bookresponse-today.webp', alt: 'A boy gives a thumbs up as he tells his friends about a book',
 text: 'I read an informitive book about bees. Bees are very activ. They are protecktive of their hive. The book was not repetative. It was imaginitive too. I gave it a posative review.',
 fix: [['informitive', 'informative'], ['activ', 'active'], ['protecktive', 'protective'], ['repetative', 'repetitive'], ['imaginitive', 'imaginative'], ['posative', 'positive']] },
oops: { say: 'Naftali spelled positive as posative. Why is it wrong?', pic: '/pics/core-f-cast-naftali.webp', alt: 'Naftali',
 wrote: 'Stay <b>posative</b> and try again.', opts: ['The family word is position: positive.', 'Positive starts with b.', 'Positive ends in a v.'], right: 0, n: 'i',
 why: 'pos + itive: <b>positive</b>.', pay: 'Ition gives itive!', w: 'positive' },
done: { say: 'I can spell ive, ative and itive words!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Find something decorative at home. Spell decorative and positive.' }
});
