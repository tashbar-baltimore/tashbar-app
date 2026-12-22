/* v2/app/g5-words/ws15.js: Grade 5 Word Study, Unit 15 (r-controlled vowel syllables). Code WS.G5.U15.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 15: her skill and all 20 words (perform gentler scissors founder director danger saucer labor margin error crater pillar splendor peddler professor shatter governor vapor equator fonder); review terrible legal journal refrigerator remainder.
   New rule: a vowel + r stays together in one syllable (per · form, mar · gin). At the end, /er/ can be er, or or ar: listen and learn which. Many "who does it" words end in or (director, governor).
   Sorted by the ending. perform is spelled in the "We do" step, scissors in the "Oops" step and margin (ar in the first part) as a heart word, not sorted. Builds on: Unit 13. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws15', skill: 'I can spell the end sound er three ways: er, or, ar.', builds: 'Unit 13: vowel teams in one syllable; Unit 5: every “er” spelling', teams: 'er|or|ar|au|ou|ss',
today: 'Spell words that end in er, or, ar.',
scene: { pic: '/pics/ws5-u15-hall.webp', alt: 'Avrumi and Yehuda look up at old portraits in a museum hall, each with a blank brass nameplate',
 /* the piles sit on the blank signs in the picture (one per group); he spells each word on the sign at `at`; a piece is added with each first-try right answer */
 places: [{ x: 58, y: 68, w: 16, h: 12 }, { x: 76, y: 68, w: 16, h: 12 }, { x: 92, y: 68, w: 14, h: 12 }],
 at: { x: 66, y: 62, w: 50 },
 grows: { pieces: ['/pics/ws5-u15-lamp.webp'], size: 7, n: 4, path: [[41,6], [90,6], 0] } },
say: { gentler: 'gen · tler (ends with er)', founder: 'foun · der (ends with er)', danger: 'dan · ger (long a; ends with er)', saucer: 'sau · cer (au; c says “s”; ends with er)', crater: 'cra · ter (ends with er)', peddler: 'ped · dler (ends with er)', shatter: 'shat · ter (ends with er)', fonder: 'fon · der (ends with er)',
 director: 'di · rec · tor (ends with or)', labor: 'la · bor (ends with or)', error: 'er · ror (ends with or)', splendor: 'splen · dor (ends with or)', professor: 'pro · fes · sor (ends with or)', governor: 'gov · er · nor (ends with or)', vapor: 'va · por (ends with or)', equator: 'e · qua · tor (ends with or)',
 pillar: 'pil · lar (ends with ar)', margin: 'mar · gin (ar)', perform: 'per · form (er, then or)', scissors: 'scis · sors (sc says “s”, ss says “z”, or says “er”)',
 terrible: 'ter · ri · ble', legal: 'le · gal', journal: 'jour · nal', refrigerator: 're · frig · er · a · tor (ends with or)', remainder: 're · main · der (ends with er)', calendar: 'cal · en · dar (ends with ar)' },
groups: [
 { blank: 'er$', bin: 'ends with er', tap: 'er at the end', tapSay: 'Tap words that end in er.', words: ['gentler', 'founder', 'danger', 'saucer', 'crater', 'peddler', 'shatter', 'fonder'] },
 { blank: 'or$', bin: 'ends with or', tap: 'or at the end', tapSay: 'Tap words that end in or.', words: ['director', 'labor', 'error', 'splendor', 'professor', 'governor', 'vapor', 'equator'] },
 { blank: 'ar$', bin: 'ends with ar', tap: 'ar at the end', tapSay: 'Tap words that end in ar.', words: ['pillar', 'calendar', 'cellar', 'collar', 'dollar'] }
],
SENT: {
 cellar: 'We keep jars in the ___.', collar: 'Fix the ___ of your shirt.', dollar: 'The pen costs one ___.',
 gentler: 'Be ___ with the baby.', founder: 'He was the ___ of our yeshiva.', danger: 'A red flag means ___.', saucer: 'Put the cup on a ___.', crater: 'The moon has a deep ___.', peddler: 'The ___ sold pots from his cart.', shatter: 'Glass can ___ if you drop it.', fonder: 'He grew ___ of his new school.',
 director: 'The camp ___ blew the whistle.', labor: 'Building the sukkah took hours of ___.', error: 'Find the ___ and fix it.', splendor: 'The palace shone with ___.', professor: 'The ___ taught at the college.', governor: 'The ___ leads the state.', vapor: 'Steam is water ___.', equator: 'It is hot near the ___.',
 pillar: 'A tall ___ holds up the roof.', calendar: 'Check the ___ for the date.', margin: 'Write your name in the ___.', perform: 'The boys will ___ a play.', scissors: 'Cut the paper with ___.'
},
CLUE: { labor: 'hard work', splendor: 'great beauty that shines', vapor: 'water as a gas, like steam', equator: 'the line around the middle of the earth', peddler: 'someone who sells things from a cart', margin: 'the empty edge of a page' },
RHY: [ ['danger', ['ranger', 'stranger'], ['dinner', 'pillar']], ['shatter', ['matter', 'batter'], ['shutter', 'vapor']], ['labor', ['neighbor', 'saber'], ['ladder', 'margin']], ['crater', ['later', 'waiter'], ['crate', 'error']] ],
warm: [ ['journal', 'I write in my journal.'], ['legal', 'Is it legal to fish here?'] ],
review: [ ['terrible', 'The storm was terrible.'], ['remainder', 'Eat the remainder tomorrow.'] ],
heart: [ ['island', 'We sailed to an island.'], ['ocean', 'The ocean is deep.'] ],
sortSay: 'Sort by how “er” is spelled.', sortHint: 'They sound the same. People who do a job often end in or.',
hook: { label: 'The moon', title: 'Same sound at the end.', pic: '/pics/full-moon.jpg', alt: 'The full moon, with its dark and light patches',
 pair: [ { text: 'Look at the <b>crater</b>.', pic: '/pics/ws-w-crater.webp', alt: 'A deep crater on the moon' },
         { text: 'The roof stands on a <b>pillar</b>.', pic: '/pics/ws-w-pillar.webp', alt: 'A tall stone pillar holding up a roof' } ],
 point: 'Crater ends with er. Pillar ends with ar. Both end with “er”, so learn each one.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The moon has a deep ___.</p>', opts: ['crator', 'crater'], right: 1, n: 'er',
 why: 'cra · ter: this one ends with <b>er</b>.', pay: 'crater!' },
teach: [
 { label: 'or', title: 'Watch me spell <em>governor</em>.', parts: ['gov', 'er', 'nor'], notes: ['First part: <b>gov</b>. Short u sound.', 'Next: <b>er</b>.', 'Last: <b>nor</b>. Most job words like this end in or.'], end: 'gov · er · nor: governor.' },
 { label: 'ar', title: 'Now <em>pillar</em>.', parts: ['pil', 'lar'], notes: ['First part: <b>pil</b>. Short i.', 'Last part: <b>lar</b>. This one ends with ar.'], end: 'pil · lar: pillar.' },
 { label: 'er', title: 'Now <em>shatter</em>.', parts: ['shat', 'ter'], notes: ['First part: <b>shat</b>. Short a.', 'Last part: <b>ter</b>. Most “er” endings are er.'], end: 'shat · ter: shatter.' }
],
who: { kind: 'who', say: 'How do you spell "director"? Who’s right?', show: '<p class="spsent">The camp ___ blew the whistle.</p>',
 opts: [ { name: 'Chaim', pic: '/pics/core-f-cast-chaim.webp', say: 'director' }, { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'directer' } ], right: 0, c: 'directar',
 why: 'Many job words end in or: <b>director</b>. Not all: founder. Learn each one.', pay: 'Chaim used or!', hint: 'Think of governor and professor.' },
we3: { w: 'perform', hint: 'Spell it: per, then form.' },
par: { who: 'Yehuda', pic: '/pics/full-moon.jpg', alt: 'The full moon',
 text: 'We read about the moon. It has a deep crator. Our profesor showed us a globe. He found the equater on it. I made an eror in my notes. I fixed it in the margen. Then he boiled water, and we saw vaper rise.',
 fix: [['crator', 'crater'], ['profesor', 'professor'], ['equater', 'equator'], ['eror', 'error'], ['margen', 'margin'], ['vaper', 'vapor']] },
oops: { say: 'Avi spelled scissors as scissers. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'Cut the paper with <b>scissers</b>.', opts: ['The end says “er” but is spelled or: scissors.', 'Scissors ends with er, like danger.', 'Scissors ends with ar, like pillar.'], right: 0, n: 'or',
 why: 'The end says “er”, spelled <b>or</b>: <b>scissors</b>. (And sc says “s”.)', pay: 'or!', w: 'scissors' },
done: { say: 'I can spell er, or and ar endings!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
