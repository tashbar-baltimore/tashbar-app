/* v2/app/g7-words/ws10.js: Level 7 Word Study, Unit 10 (often mixed up: than, then, lose, loose, quiet, quite). Code WS.G7.U10.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 9 (affect, effect, accept, except).
   New rule: than compares (taller than); then tells when (first, then). Lose is an action (lose a game); loose is not tight.
   Quiet is no noise; quite means very. The sort is by meaning (action / describing word / small word: compare, next, very), like Unit 9;
   the real work is choosing the word the sentence needs. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
guide: '/pics/guide-m68-gavriel-talk.webp',
id: 'g7-ws10', skill: 'I can choose than or then, lose or loose.', builds: 'Unit 9: affect, effect, accept, except', teams: 'th|oo|ie|ui',
say: { lose: 'lose: one o, says looz', losing: 'losing: lose, drop the e, add ing', loosen: 'loosen: loose, make it less tight', loosened: 'loosened: made less tight',
 loose: 'loose: two o’s, says looss, not tight', looser: 'looser: less tight', quiet: 'qui · et: two parts, no noise', quieter: 'qui · et · er: with less noise',
 than: 'than: with a, to compare', then: 'then: with e, next', quite: 'quite: one part, it means very',
 memory: 'memory: memorial', popular: 'popular: popularity', effect: 'effect: a thing, the result', accept: 'accept: an action, to take' },
groups: [
 { bin: 'actions', tap: 'an action', tapSay: 'Tap the action words.', words: ['lose', 'losing', 'loosen', 'loosened'] },
 { bin: 'describing words', tap: 'a describing word', tapSay: 'Tap the describing words.', words: ['loose', 'looser', 'quiet', 'quieter'] },
 { bin: 'small words: compare, next, very', tap: 'a small word', tapSay: 'Tap the small words that mean compare, next or very.', words: ['than', 'then', 'quite'] }
],
SENT: {
 lose: 'Hold the map so you do not ___ it.', losing: 'Our team is ___ by one point.', loosen: 'Please ___ the tight knot.', loosened: 'He ___ his tie after the wedding.',
 loose: 'My front tooth is ___.', looser: 'This belt is too tight. I need it ___.', quiet: 'Be ___ in the library.', quieter: 'The room got ___ when the rebbe came in.',
 than: 'Dovid is taller ___ Eli.', then: 'First we daven, ___ we eat.', quite: 'The test was ___ easy.'
},
CLUE: { loosen: 'to make less tight', then: 'next, after that', than: 'a word to compare two things', quite: 'very or really', losing: 'not winning', quieter: 'with less noise' },
RHY: [ ['choose', ['lose', 'shoes'], ['loose', 'chase']], ['moose', ['loose', 'juice'], ['lose', 'mouse']], ['bite', ['quite', 'kite'], ['quiet', 'bit']] ],
warm: [ ['memory', 'I have a good memory of that trip.'], ['popular', 'Soccer is a popular game.'] ],
review: [ ['effect', 'The medicine had a good effect.'], ['accept', 'Please accept this gift.'] ],
heart: [ ['separate', 'Keep the meat and milk dishes separate.'], ['definitely', 'I will definitely come.'] ],
cue: { lose: 'not win, or drop it', loose: 'not tight', than: 'to compare', then: 'next', quiet: 'no noise', quite: 'very' },
sortSay: 'Sort by what each word does.', sortHint: 'Action, describing word or small word?',
hook: { label: 'Look-alike words', title: 'Lose or loose?', pic: '/pics/g1-tooth-p1.webp', alt: 'Close-up of Shmuli, eyes crossed, wiggling a loose front tooth with his finger while Eli watches; Hop peeks over the top of the bread box',
 pair: [ { text: 'His tooth is <b>loose</b>. He may <b>lose</b> it.', pic: '/pics/g1-tooth-p1.webp', alt: 'Close-up of Shmuli, eyes crossed, wiggling a loose front tooth with his finger while Eli watches; Hop peeks over the top of the bread box' },
         { text: 'It is <b>quiet</b> here. It is <b>quite</b> big.', pic: '/pics/library-bookshelves-lamps.webp', alt: 'Long shelves full of books in a library, with lamps hanging above' } ],
 point: 'Loose is not tight. Lose is not keep. Quiet is no noise. Quite is very.' },
hookb: { kind: 'pick', say: 'Which word fits?', show: '<p class="spsent">My front tooth is ___.</p>', opts: ['lose', 'loose'], right: 1, n: 'oo',
 why: 'Not tight: <b>loose</b>, two o’s.', pay: 'loose!' },
teach: [
 { label: 'than, then', title: 'Watch me use <em>than</em>.', parts: ['th', 'a', 'n'], notes: ['<b>Than</b> compares: taller than.', '<b>Then</b> with e tells when: next.', 'Compare? Use a.'], end: 'Dovid is taller than Eli. Then we ate.' },
 { label: 'lose, loose', title: 'Now <em>lose</em> and <em>loose</em>.', parts: ['lo', 'se'], notes: ['<b>Lose</b> has one o: not keep.', '<b>Loose</b> has two o’s: not tight.'], end: 'Do not lose the loose button.' },
 { label: 'quiet, quite', title: 'Now <em>quiet</em> and <em>quite</em>.', parts: ['qui', 'et'], notes: ['<b>Quiet</b> has two parts: qui, et.', '<b>Quite</b> has one part. It means very.'], end: 'The room was quite quiet.' }
],
who: { kind: 'who', say: 'Which word fits? Who’s right?', show: '<p class="spsent">First we daven, ___ we eat.</p>',
 opts: [ { name: 'Dovid', pic: '/pics/core-f-cast-dovid.webp', say: 'then' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'than' } ], right: 0, c: 'thenn',
 why: 'It tells when, next: <b>then</b>.', pay: 'Dovid read the sentence!', hint: 'Does it compare, or tell when?' },
we3: { w: 'quieter', hint: 'Quiet, then er. With less noise.' },
par: { who: 'Ezra', pic: '/pics/library-bookshelves-lamps.webp', alt: 'Long shelves full of books in a library, with lamps hanging above',
 text: 'We went to the library. It was very quite. First I found a book, than I sat down. The book was bigger then my bag. My shoe lace was lose, so I tied it. I did not want to loose my place. The room got quietter at noon.',
 fix: [['quite', 'quiet'], ['than', 'then'], ['then', 'than'], ['lose', 'loose'], ['loose', 'lose'], ['quietter', 'quieter']] },
oops: { say: 'Avi wrote then to compare. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'Dovid is taller <b>then</b> Eli.', opts: ['To compare, use than with a.', 'Than has two n’s.', 'Then starts with d.'], right: 0, n: 'a',
 why: 'To compare: <b>than</b>.', pay: 'than!', w: 'than' },
done: { say: 'I can choose than or then!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Say one sentence with than and one with then.' }
});
