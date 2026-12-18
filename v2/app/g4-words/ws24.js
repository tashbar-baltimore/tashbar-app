/* v2/app/g4-words/ws24.js: Grade 4 Word Study, Unit 24 (r-controlled syllables: er, or, ar at the end). Code WS.G4.U24.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 24: her skill and words (grocer polar odor danger anchor).
   Added (same pattern, until the full list is in): ladder, winter, doctor, actor, dollar, collar, cellar. Our own sentences.
   New rule: at the end of a long word, /er/ can be spelled er, or or ar. er is most common; or often means a person who does (actor);
   learn the ar words by look (dollar, polar). Builds on: Unit 11 (er, ir, ur). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws24', skill: 'I can spell er, or and ar at the end.', builds: 'Unit 11: er, ir and ur', teams: 'er|or|ar|ch|oll|ell',
say: { paper: 'pa · per', blossom: 'blos · som', sugar: 'sug · ar', color: 'col · or', answer: 'an · swer (w is silent)', grocer: 'gro · cer (c says /s/)', danger: 'dan · ger (g says /j/; a says its name)', ladder: 'lad · der', winter: 'win · ter',
 odor: 'o · dor', anchor: 'an · chor (ch says /k/)', doctor: 'doc · tor', actor: 'ac · tor',
 polar: 'po · lar', dollar: 'dol · lar', collar: 'col · lar', cellar: 'cel · lar' },
groups: [
 { blank: 'er$', bin: '-er', tap: 'er at the end', words: ['grocer', 'danger', 'ladder', 'winter'] },
 { blank: 'or$', bin: '-or', tap: 'or at the end', words: ['odor', 'anchor', 'doctor', 'actor'] },
 { blank: 'ar$', bin: '-ar', tap: 'ar at the end', words: ['polar', 'dollar', 'collar', 'cellar'] }
],
SENT: {
 grocer: 'The ___ sold us fresh apples.', danger: 'A red sign means ___.', ladder: 'Abba climbed the ___ to the roof.', winter: 'It snows in the ___.',
 odor: 'The old fish had a bad ___.', anchor: 'The ship dropped its ___.', doctor: 'The ___ checked my ears.', actor: 'Who was the ___ in the play?',
 polar: 'A ___ bear lives in the cold north.', dollar: 'I gave a ___ to tzedakah.', collar: 'Fold your shirt ___ down.', cellar: 'We keep jars in the ___.'
},
CLUE: { grocer: 'a person who sells food', odor: 'a smell', anchor: 'a heavy hook that holds a ship still', polar: 'near the North or South Pole', cellar: 'a room under the house', collar: 'the part of a shirt around your neck' },
RHY: [ ['stranger', ['danger', 'ranger'], ['dinner', 'actor']], ['factor', ['actor', 'tractor'], ['fact', 'cellar']], ['holler', ['dollar', 'collar'], ['hollow', 'winter']], ['madder', ['ladder', 'adder'], ['meadow', 'odor']], ['printer', ['winter', 'splinter'], ['print', 'polar']] ],
warm: [ ['croak', 'Frogs croak at night.'], ['speed', 'Don’t speed!'] ],
review: [ ['paper', 'Write on the paper.'], ['blossom', 'The trees blossom.'] ],
heart: [ ['sugar', 'Add some sugar.'], ['color', 'What color is it?'], ['answer', 'I know the answer.'] ],
sortSay: 'Sort by how the word ends.', sortHint: 'Picture it: er, or or ar?',
hook: { label: 'The store', title: 'Same sound at the end.', pic: '/pics/core-math-alg0702-today.webp', alt: 'Two boys in a grocery aisle compare a small and a big box of cereal',
 pair: [ { text: 'His shirt has a white <b>collar</b>.', pic: '/pics/ws-w-collar.webp', alt: 'A white shirt collar, close up' },
         { text: 'Abba climbed the <b>ladder</b>.', pic: '/pics/ws-w-ladder.webp', alt: 'A wooden ladder' } ],
 point: 'Collar and ladder end with the same sound. Collar has ar. Ladder has er. Learn each one.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The ___ checked my ears.</p>', opts: ['docter', 'doctor'], right: 1, n: 'doctor',
 why: 'Many job words end in or: <b>doctor</b>, actor. But grocer is er. Learn each by look.', pay: 'It is or, like actor!' },
teach: [
 { label: 'er', title: 'Watch me spell <em>danger</em>.', parts: ['d', 'a', 'n', 'g', 'er'], notes: ['/d/. Write <b>d</b>.', 'Long a. Write <b>a</b>.', '/n/. Write <b>n</b>.', '/j/. Here g says /j/. Write <b>g</b>.', '/er/. Most words use <b>er</b>.'], end: 'dan · ger: danger.' },
 { label: 'or', title: 'Now <em>anchor</em>.', parts: ['a', 'n', 'ch', 'or'], notes: ['Short a. Write <b>a</b>.', '/n/. Write <b>n</b>.', '/k/. Here it is <b>ch</b>.', '/er/. Here it is <b>or</b>, like odor.'], end: 'an · chor: anchor.' },
 { label: 'ar', title: 'Now <em>polar</em>.', parts: ['p', 'o', 'l', 'ar'], notes: ['/p/. Write <b>p</b>.', 'Long o, an open part. Write <b>o</b>.', '/l/. Write <b>l</b>.', '/er/. Here it is <b>ar</b>. Learn it by look.'], end: 'po · lar: polar.' }
],
who: { kind: 'who', say: 'How do you spell "dollar"? Who’s right?', show: '<p class="spsent">I gave a ___ to tzedakah.</p>',
 opts: [ { name: 'Dovid', pic: '/pics/core-f-cast-dovid.webp', say: 'dollar' }, { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'doller' } ], right: 0, c: 'dollor',
 why: '<b>Dollar</b> ends with ar. Picture it on a bill!', pay: 'Dovid used ar!', hint: 'It ends like polar.' },
we3: { w: 'winter', hint: 'Spell it: win, then ter.' },
par: { who: 'Eli', pic: '/pics/core-math-alg0702-today.webp', alt: 'Two boys in a grocery aisle',
 text: 'In the wintor we went to the grocar. I paid one dollor for milk. The grocer had a doctar for a son. We saw jars in his celler. A sign said danjer by the stairs.',
 fix: [['wintor', 'winter'], ['grocar', 'grocer'], ['dollor', 'dollar'], ['doctar', 'doctor'], ['celler', 'cellar'], ['danjer', 'danger']] },
oops: { say: 'Naftali spelled actor as acter. Why is it wrong?', pic: '/pics/core-f-cast-naftali.webp', alt: 'Naftali',
 wrote: 'Who was the <b>acter</b> in the play?', opts: ['Actor ends in or, like doctor.', 'Actor ends with ar.', 'Actor has two c’s.'], right: 0, n: 'or',
 why: 'Like doctor: <b>actor</b> ends with or.', pay: 'It is or, like doctor!', w: 'actor' },
done: { say: 'I can spell er, or and ar!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
