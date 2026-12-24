/* v2/app/g7-words/ws10.js: Level 7 Word Study, Unit 10 (often mixed up: than, then, lose, loose, quiet, quite). Code WS.G7.U10.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 9 (affect, effect, accept, except).
   New rule: than compares (taller than); then tells when (first, then). Lose is an action (lose a game); loose is not tight.
   Quiet is no noise; quite means very. The sort is by meaning (action / describing word / small word: compare, next, very), like Unit 9;
   the real work is choosing the word the sentence needs. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-layout.webp', alt: 'The layout table: a big page with four blank columns',
 places: [ { x: 22, y: 34, w: 24, h: 12, top: true }, { x: 50, y: 34, w: 24, h: 12, top: true }, { x: 78, y: 34, w: 24, h: 12, top: true } ],
 at: { x: 50, y: 74, w: 40 },
 grows: { pieces: ['/pics/ws6-cut-photo.webp'], size: 6, n: 12, path: [[12,96],[88,96],0] } },
cast: [ { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp' } ],
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
todayPair: true,
id: 'g7-ws10', skill: 'I can choose than or then, lose or loose, quiet or quite.', builds: 'Unit 9: affect, effect, accept, except', teams: 'th|oo|ie|ui',
say: { lose: 'lose: one o, says looz', losing: 'losing: lose, drop the e, add ing', loosen: 'loosen: loose, make it less tight', loosened: 'loosened: made less tight',
 loose: 'loose: two o’s, says looss, not tight', looser: 'looser: less tight', quiet: 'qui · et: two parts, no noise', quieter: 'qui · et · er: with less noise',
 than: 'than: with a, to compare', then: 'then: with e, next', quite: 'quite: one part, it means very',
 memory: 'memory: memorial', popular: 'popular: popularity', effect: 'effect: a thing, the result', accept: 'accept: an action, to take' },
groups: [
 { bin: 'actions', tap: 'an action', tapSay: 'Tap the action words.', words: ['lose', 'losing', 'loosen', 'loosened'] },
 { bin: 'describing words', tap: 'a describing word', tapSay: 'Tap the describing words.', words: ['loose', 'looser', 'quiet', 'quieter'] },
 { bin: 'compare, next, very', tap: 'compare, next or very', tapSay: 'Tap the words for compare, next or very.', words: ['than', 'then', 'quite'] }
],
SENT: {
 lose: 'Hold the map so you do not ___ it.', losing: 'Our team is ___ by one point.', loosen: 'Please ___ the tight knot.', loosened: 'He ___ his tie after the wedding.',
 loose: 'My front tooth is ___.', looser: 'My new belt is ___ than my old one.', quiet: 'Be ___ in the library.', quieter: 'The room was loud. Now it is ___ than before.',
 than: 'Dovid is taller ___ Eli.', then: 'First we daven, ___ we eat.', quite: 'The test was ___ easy.'
},
CLUE: { loosen: 'to make less tight', then: 'next, after that', than: 'a word to compare two things', quite: 'very or really', losing: 'not winning', quieter: 'with less noise' },
RHY: [ ['choose', ['lose', 'shoes'], ['loose', 'chase']], ['moose', ['loose', 'juice'], ['lose', 'mouse']], ['white', ['quite', 'kite'], ['quiet', 'wit']] ],
warm: [ ['effect', 'The medicine had a good effect.'], ['accept', 'Please accept this gift.'] ],
review: [ ['memory', 'I have a good memory of that trip.'], ['popular', 'Soccer is a popular game.'] ],
heart: [ ['separate', 'Keep the meat and milk dishes separate.'], ['definitely', 'I will definitely come.'] ],
cue: { lose: 'not win, or drop it', loose: 'not tight', than: 'to compare', then: 'next', quiet: 'no noise', quite: 'very' },
sortSay: 'Sort by what each word does.', sortHint: 'An action? A describing word? Compare, next or very?',
hook: { label: 'Look-alike words', title: 'Lose or loose?', pic: '/pics/ws6-sc-layout.webp', alt: 'The layout table: a big page with four blank columns',
 pair: [ { text: 'The board is <b>loose</b>. Do not <b>lose</b> it.', pic: '/pics/wood-board-loose.webp', alt: 'A loose board on a bench with no clamp' },
         { text: 'It is <b>quiet</b> here. It is <b>quite</b> big.', pic: '/pics/library-bookshelves-lamps.webp', alt: 'Long shelves full of books in a library, with lamps hanging above' } ] },
hookb: { kind: 'pick', say: 'Which word fits?', show: '<p class="spsent">The board on the bench is ___.</p>', opts: ['lose', 'loose'], right: 1, n: 'oo',
 why: 'Not tight: <b>loose</b>, two o’s.', pay: 'loose!' },
teach: [
 { label: 'than, then', title: 'Watch me use <em>than</em>.', parts: ['th', 'a', 'n'], notes: ['<b>Than</b> compares two things: taller than.', '<b>Then</b> tells when: next.', 'To compare, spell it with a: than.'], end: 'Dovid is taller than Eli. Then we ate.', we: { w: 'then', hint: 'It tells when. Spell it with e.' } },
 { label: 'lose, loose', title: 'Now <em>lose</em> and <em>loose</em>.', parts: ['lo', 'se'], notes: ['<b>Lose</b> is an action. One o.', '<b>Loose</b> describes: not tight. Two o’s.'], end: 'Do not lose the loose button.' },
 { label: 'quiet, quite', title: 'Now <em>quiet</em> and <em>quite</em>.', parts: ['qui', 'et'], notes: ['<b>Quiet</b> describes: no noise. Two parts.', '<b>Quite</b> means very.'], end: 'The room was quite quiet.' }
],
who: { kind: 'who', say: 'Which word fits? Who’s right?', show: '<p class="spsent">First we daven, ___ we eat.</p>',
 opts: [ { name: 'Benny', pic: '/pics/ws6-cast-benny.webp', say: 'then' }, { name: 'Eli', pic: '/pics/ws6-cast-eli.webp', say: 'than' } ], right: 0, c: 'thenn',
 why: 'It tells when, next: <b>then</b>.', pay: 'Benny read the sentence!', hint: 'Does it compare, or tell when?' },
we3: { w: 'quieter', hint: 'Quiet, then er. With less noise.' },
par: { who: 'Ezra', pic: '/pics/library-bookshelves-lamps.webp', alt: 'Long shelves full of books in a library, with lamps hanging above',
 text: 'We went to the library. It was very quite. First I found a book, than I sat down. The book was bigger then my bag. My shoe lace was lose, so I tied it. I did not want to loose my place. The room got quietter at noon.',
 fix: [['quite', 'quiet'], ['than', 'then'], ['then', 'than'], ['lose', 'loose'], ['loose', 'lose'], ['quietter', 'quieter']] },
oops: { say: 'Akiva wrote then to compare. Why is it wrong?', pic: '/pics/ws6-cast-akiva.webp', alt: 'Akiva',
 wrote: 'Benny is taller <b>then</b> Eli.', opts: ['To compare, use than, spelled with a.', 'To compare, use then: bigger then.', 'Than and then mean the same.'], right: 0, n: 'a',
 why: 'To compare: <b>than</b>.', pay: 'than!', w: 'than' },
done: { say: 'I can choose than or then!', pic: '/pics/ws6-sc-layout.webp', alt: 'The layout table: a big page with four blank columns', home: 'Say one sentence with than and one with then.' }
});
