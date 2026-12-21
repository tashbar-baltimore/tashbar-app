/* v2/app/g4-words/ws17.js: Grade 4 Word Study, Unit 17 (Inflectional endings: y to i). Code WS.G4.U17.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 17: her skill and words (funnier replied easily merrier prettily).
   Added (same pattern, until the full list is in): happier, tiniest, cried, carried, tried, happily, busily. Our own sentences.
   New rule: a word ends in a consonant + y? Change y to i before er, est, ed or ly (funny, funnier). Keep the y before ing (crying),
   and after a vowel (played). Builds on: Unit 14 (babies) and Unit 16 (ed, ing). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws17', skill: 'I can change y to i before an ending.', builds: 'Unit 14: plurals with ies; Unit 16: ed and ing', teams: 'ie|er|est|ed|ly|ea|nn|rr|pp',
say: { funniest: 'funny: y to i, + est', skipping: 'skip + p + ing', saving: 'save, drop the e, + ing', says: 's · ay · s (ay sounds like e here: a heart word)', funnier: 'funny: y to i, + er', merrier: 'merry: y to i, + er', happier: 'happy: y to i, + er', tiniest: 'tiny: y to i, + est',
 replied: 'reply: y to i, + ed', cried: 'cry: y to i, + ed', carried: 'carry: y to i, + ed', tried: 'try: y to i, + ed',
 easily: 'easy: y to i, + ly', prettily: 'pretty: y to i, + ly', happily: 'happy: y to i, + ly', busily: 'busy: y to i, + ly' },
groups: [
 { blank: 'i(er|est)$', bin: '+ er, est', tap: 'er or est', tapSay: 'Tap the words that compare.', reSay: 'Look. The y turned to i, then er or est.', reLit: 'i(?=(er|est)$)', reTry: 'Change y to i, then add the ending, like #.', words: ['funnier', 'merrier', 'happier', 'tiniest'] },
 { blank: 'ied$', bin: '+ ed', tap: 'ed', tapSay: 'Tap the words for what was done.', reSay: 'Look. The y turned to i, then ed.', reLit: 'ied$', reTry: 'Change y to i, then add ed, like #.', words: ['replied', 'cried', 'carried', 'tried'] },
 { blank: 'ily$', bin: '+ ly', tap: 'ly', tapSay: 'Tap the words that tell how.', reSay: 'Look. The y turned to i, then ly.', reLit: 'ily$', reTry: 'Change y to i, then add ly, like #.', words: ['easily', 'prettily', 'happily', 'busily'] }
],
SENT: {
 crying: 'The baby is ___ again.',
 funnier: 'His second joke was ___ than the first.', merrier: 'The seudah was ___ than last year.', happier: 'I feel ___ after a nap.', tiniest: 'This is the ___ shell I ever saw.',
 replied: 'He ___ to my letter.', cried: 'The baby ___ all night.', carried: 'Abba ___ the heavy box.', tried: 'I ___ my best.',
 easily: 'He won the race ___.', prettily: 'The table was set ___ for Yom Tov.', happily: 'The boys sang ___.', busily: 'The bees worked ___.'
},
CLUE: { merrier: 'more happy and full of fun', replied: 'answered', busily: 'in a busy way', tiniest: 'the smallest of all', easily: 'with no trouble', prettily: 'in a pretty way' },
RHY: [ ['side', ['cried', 'replied'], ['sad', 'easily']], ['fried', ['tried', 'dried'], ['fed', 'merrier']], ['sunnier', ['funnier', 'runnier'], ['sooner', 'carried']], ['shiniest', ['tiniest', 'whiniest'], ['shortest', 'happily']], ['hurried', ['worried', 'scurried'], ['hurt', 'busily']] ],
warm: [ ['skipping', 'We went skipping home.'], ['saving', 'I am saving my money.'] ],
review: [ ['hobbies', 'His hobbies are fun.'], ['knock', 'Knock on the door.'] ],
heart: [ ['friend', 'My friend helped me.'], ['buy', 'We buy challah on Friday.'], ['says', 'Ima says it is time.'] ],
/* THE SCENE (WS4): the Purim seudah (order WS4-1 #17). Each word goes into the mishloach manos basket of its ending; he writes each
   word on the tablecloth; baskets of mishloach manos fill the table. */
scene: { pic: '/pics/ws4-sc-purim-seudah.webp', alt: 'The Purim seudah: Abba and the boys in costumes at the table, four empty baskets in front',
 places: [ { x: 16, y: 74, w: 22, h: 22 }, { x: 39, y: 74, w: 22, h: 22 }, { x: 61, y: 74, w: 22, h: 22 } ],
 at: { x: 50, y: 84, w: 60 },
 grows: { pieces: ['/pics/ws-w-basket.webp'], size: 7, n: 6, path: [[76, 66], [96, 66], 0] } },
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' } ],
sortSay: 'Hear each word. Put it in its basket.', sortHint: 'Tap 🔊. Which ending do you hear?',
hook: { label: 'The Purim seudah', title: 'When y turns to i.', pic: '/pics/ws4-sc-purim-seudah.webp', alt: 'Abba and the boys in costumes at the Purim seudah',
 pair: [ { text: 'We sang <b>happily</b>.' },
         { text: 'It was the <b>funniest</b> joke.' } ],
 point: 'Happy and funny end in y, with no vowel before it. Change the y to i, then add the ending (not before ing).' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">He ___ to my letter.</p>', opts: ['replyed', 'replied'], right: 1, n: 'replied',
 why: 'Reply ends in l + y. Change y to i, add ed: <b>replied</b>.', pay: 'y to i!' },
teach: [
 { label: 'er', title: 'Watch me spell <em>funnier</em>.', parts: ['funn', 'i', 'er'], notes: ['The base word is <b>funny</b>. Before the y is n, not a vowel.', 'So change y to <b>i</b>.', 'Add <b>er</b>.'], end: 'Funny → funnier.' },
 { label: 'ed', title: 'Now <em>replied</em>.', parts: ['repl', 'i', 'ed'], notes: ['The base word is <b>reply</b>. Before the y is l, not a vowel.', 'Change y to <b>i</b>.', 'Add <b>ed</b>.'], end: 'Reply → replied.' },
 { label: 'ly', title: 'Now <em>easily</em>.', parts: ['eas', 'i', 'ly'], notes: ['The base word is <b>easy</b>. Before the y is s, not a vowel.', 'Change y to <b>i</b>.', 'Add <b>ly</b>.'], end: 'Easy → easily. Before ing, keep the y: crying.' }
],
who: { kind: 'who', say: 'How do you spell "carried"? Who’s right?', show: '<p class="spsent">Abba ___ the heavy box.</p>',
 opts: [ { name: 'Avrumi', pic: '/pics/core-c45-cast-avrumi.webp', say: 'carried' }, { name: 'Dovid', pic: '/pics/core-c45-cast-dovid.webp', say: 'carryed' } ], right: 0, c: 'caried',
 why: 'Carry: r + y, so y to i: <b>carried</b>.', pay: 'Avrumi changed y to i!', hint: 'What comes before the y?' },
we3: { w: 'happier', hint: 'Happy: change y to i, add er.' },
par: { who: 'Tzvi Hirsch', pic: '/pics/ws4-sc-purim-seudah.webp', alt: 'The Purim seudah',
 text: 'At the seudah we sang happyer songs than ever. My little brother cryed when his mask fell. Abba carryed the big challah. I tryed on a hat with a feather. Avrumi told the funnyest joke. We cleaned up easyly together.',
 fix: [['easyly', 'easily'], ['cryed', 'cried'], ['carryed', 'carried'], ['tryed', 'tried'], ['funnyest', 'funniest'], ['happyer', 'happier']] },
oops: { say: 'Tzvi Hirsch spelled crying as criing. Why is it wrong?', pic: '/pics/core-c45-cast-tzvi.webp', alt: 'Tzvi Hirsch',
 wrote: 'The baby is <b>criing</b>.', opts: ['Keep the y before ing.', 'Cry changes y to e.', 'Crying has two r’s.'], right: 0, n: 'ing',
 why: 'Before ing, the y stays: <b>crying</b>.', pay: 'Keep y before ing!', w: 'crying' },
done: { say: 'I can change y to i!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
