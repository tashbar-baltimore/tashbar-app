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
/* THE SCENE (WS4): the Glen Avenue shops (order WS4-1 #24). Each word goes on the sign of its ending (er, or, ar); he writes each word across the signs. */
scene: { pic: '/pics/ws4-sc-shop-row.webp', alt: 'Glen Avenue shops with four blank signs; two boys on the sidewalk',
 places: [ { x: 16, y: 24, w: 22, h: 22 }, { x: 41, y: 24, w: 22, h: 22 }, { x: 67, y: 24, w: 22, h: 22 } ],
 at: { x: 54, y: 24, w: 48 },
 grows: { pieces: ['/pics/ws-w-ladder.webp', '/pics/ws-w-collar.webp'], size: 7, n: 8, path: [[40,92],[96,92],0] } },
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' } ],
sortSay: 'Put each word on its shop sign.', sortHint: 'Most: er. A job: often or. After l: often ar.',
hook: { label: 'Glen Avenue shops', title: 'Same sound at the end.', pic: '/pics/ws4-sc-shop-row.webp', alt: 'Glen Avenue shops with four blank signs; two boys on the sidewalk',
 pair: [ { text: 'His shirt has a white <b>collar</b>.', pic: '/pics/ws-w-collar.webp', alt: 'A white shirt collar, close up' },
         { text: 'Abba climbed the <b>ladder</b>.', pic: '/pics/ws-w-ladder.webp', alt: 'A wooden ladder' } ],
 point: 'Collar and ladder end with the same sound. Collar has ar. Ladder has er. Learn each one.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The ___ checked my ears.</p>', opts: ['docter', 'doctor'], right: 1, n: 'doctor',
 why: 'Many job words end in or: <b>doctor</b>, actor. But grocer is er. Learn each by look.', pay: 'It is or, like actor!' },
teach: [
 { label: 'er', title: 'Watch me spell <em>danger</em>.', parts: ['d', 'a', 'n', 'g', 'er'], notes: ['/d/. Write <b>d</b>.', 'Long a. Write <b>a</b>.', '/n/. Write <b>n</b>.', '/j/. Here g says /j/. Write <b>g</b>.', '/er/. Most words use <b>er</b>.'], end: 'dan · ger: danger. Grocer is a job, but it uses er.', we: { w: 'winter', hint: 'Most words: er.' } },
 { label: 'or', title: 'Now <em>doctor</em>.', parts: ['d', 'o', 'c', 't', 'or'], notes: ['/d/. Write <b>d</b>.', 'Short o. Write <b>o</b>.', '/k/. Write <b>c</b>.', '/t/. Write <b>t</b>.', '/er/. A person with a job often ends in <b>or</b>.'], end: 'doc · tor: doctor. Odor and anchor use or too.', we: { w: 'actor', hint: 'A job: often or, like doctor.' } },
 { label: 'ar', title: 'Now <em>polar</em>.', parts: ['p', 'o', 'l', 'ar'], notes: ['/p/. Write <b>p</b>.', 'Long o. Write <b>o</b>.', '/l/. Write <b>l</b>.', '/er/. After l, it is often <b>ar</b>: polar, dollar.'], end: 'po · lar: polar.', we: { w: 'dollar', hint: 'After l: often ar.' } }
],
who: { kind: 'who', say: 'How do you spell "dollar"? Who’s right?', show: '<p class="spsent">I gave a ___ to tzedakah.</p>',
 opts: [ { name: 'Dovid', pic: '/pics/core-c45-cast-dovid.webp', say: 'dollar' }, { name: 'Yehuda', pic: '/pics/core-c45-cast-yehuda.webp', say: 'doller' } ], right: 0, c: 'dollor',
 why: '<b>Dollar</b> ends with ar. Picture it on a bill!', pay: 'Dovid used ar!', hint: 'It ends like polar.' },
we3: { w: 'winter', hint: 'Spell it: win, then ter.' },
par: { who: 'Avrumi', pic: '/pics/ws4-sc-shop-row.webp', alt: 'The Glen Avenue shops',
 text: 'In the wintor we went to the grocar. I paid one dollor for milk. The grocer had a doctar for a son. We saw jars in his celler. A sign said danjer by the stairs.',
 fix: [['wintor', 'winter'], ['grocar', 'grocer'], ['dollor', 'dollar'], ['doctar', 'doctor'], ['celler', 'cellar'], ['danjer', 'danger']] },
oops: { say: 'Avrumi spelled actor as acter. Why is it wrong?', pic: '/pics/core-c45-cast-avrumi.webp', alt: 'Avrumi',
 wrote: 'Who was the <b>acter</b> in the play?', opts: ['Actor ends in or, like doctor.', 'Actor ends with ar.', 'Actor has two c’s.'], right: 0, n: 'or',
 why: 'Like doctor: <b>actor</b> ends with or.', pay: 'It is or, like doctor!', w: 'actor' },
done: { say: 'I can spell er, or and ar!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
