/* v2/app/g5-words/ws19.js: Grade 5 Word Study, Unit 19 (/cher/ and /zher/). Code WS.G5.U19.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 19: her skill and all 20 words (rancher searcher pressure future butcher measure pleasure mixture treasure feature pasture creature lecture gesture nature fracture moisture stretcher legislature azure); review contest desert entrance miniature disclosure.
   New rule: /cher/ at the end is usually ture (nature, future). It is cher when the base word ends in ch: ranch, rancher; search, searcher. butcher is the exception: learn it.
   /zher/ at the end is sure (treasure); pressure is sure too, said /sher/. azure is zure. Builds on: Unit 15. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws19', skill: 'I can spell the endings ture, sure and cher.', builds: 'Unit 15: “er” at the end', teams: 'ture|sure|zure|cher|tch|ea|ar|ur|oi|ss',
today: 'Spell the endings ture, sure and cher.',
scene: { pic: '/pics/ws5-u19-attic.webp', alt: 'Yehuda shines a flashlight on an old map with blank cards along a path to a treasure chest; Zeidy Benaim smiles from his chair',
 /* the piles sit on the blank signs in the picture (one per group); he spells each word on the sign at `at`; a piece is added with each first-try right answer */
 places: [{ x: 27, y: 80, w: 18, h: 14 }, { x: 54, y: 69, w: 18, h: 14 }, { x: 78, y: 57, w: 18, h: 14 }],
 at: { x: 54, y: 69, w: 56 },
 grows: { pieces: ['/pics/ws5-u19-step.webp'], size: 3.5, n: 12, path: [[22,92], [86,58], -4] } },
say: { rancher: 'ranch + er', searcher: 'search + er', butcher: 'butch · er (learn this one)', stretcher: 'stretch + er (tch)',
 future: 'fu · ture', mixture: 'mix · ture', feature: 'fea · ture', pasture: 'pas · ture', creature: 'crea · ture', lecture: 'lec · ture', gesture: 'ges · ture (g says “j”)', nature: 'na · ture', fracture: 'frac · ture', moisture: 'mois · ture', legislature: 'leg · is · la · ture',
 pressure: 'pres · sure (here sure sounds like sher)', measure: 'mea · sure (ea says short e)', pleasure: 'plea · sure (ea says short e)', treasure: 'trea · sure (ea says short e)', azure: 'a · zure',
 contest: 'con · test', desert: 'des · ert', entrance: 'en · trance', miniature: 'min · i · a · ture', disclosure: 'dis · clo · sure', picture: 'pic · ture' },
groups: [
 { blank: 'cher$', bin: 'cher', tap: 'the letters cher at the end', tapSay: 'Tap words that end in the letters cher.', words: ['rancher', 'searcher', 'butcher', 'stretcher'] },
 { blank: 'ture$', bin: 'ture', tap: 'the letters ture at the end', tapSay: 'Tap words that end in the letters ture.', words: ['future', 'mixture', 'feature', 'pasture', 'creature', 'lecture', 'gesture', 'nature', 'fracture', 'moisture', 'temperature'] },
 { blank: 'sure$', bin: 'sure', tap: 'sure at the end', tapSay: 'Tap words that end in sure.', words: ['pressure', 'measure', 'pleasure', 'treasure', 'closure'] }
],
SENT: {
 closure: 'The road ___ made us late.', temperature: 'The ___ dropped at night.',
 rancher: 'The ___ rode out to check his cows.', searcher: 'A ___ found the lost hiker.', butcher: 'We buy kosher meat from the ___.', stretcher: 'They carried him on a ___.',
 future: 'He hopes to be a rebbi in the ___.', mixture: 'Stir the cake ___ well.', feature: 'His best ___ is his smile.', pasture: 'The cows graze in the ___.', creature: 'A turtle is a slow ___.', lecture: 'The professor gave a long ___.', gesture: 'He waved: a friendly ___.', nature: 'We took a ___ walk.', fracture: 'The X-ray showed a ___ in his arm.', moisture: 'The towel soaked up the ___.', legislature: 'The state ___ makes the laws.',
 pressure: 'Check the air ___ in the tires.', measure: 'Use a ruler to ___ the line.', pleasure: 'It was a ___ to meet you.', treasure: 'The pirates buried the ___.', azure: 'The sky was a deep ___ blue.'
},
CLUE: { pasture: 'a grassy field where animals eat', gesture: 'a move of the hand that means something', azure: 'bright sky blue', legislature: 'the group that makes a state’s laws', fracture: 'a crack in a bone', moisture: 'a little wetness' },
RHY: [ ['measure', ['treasure', 'pleasure'], ['major', 'butcher']], ['creature', ['teacher', 'feature'], ['crater', 'pasture']], ['pressure', ['fresher', 'refresher'], ['prayer', 'mixture']] ],
warm: [ ['contest', 'Yossi won the contest.'], ['entrance', 'Meet me at the entrance.'] ],
review: [ ['miniature', 'He built a miniature ship.'], ['disclosure', 'Read the disclosure before you sign.'] ],
heart: [],
sortSay: 'Sort by the ending.', sortHint: 'Tap 🔊. Does it end in cher, ture or sure?',
hook: { label: 'The pasture', title: 'Two endings.', pic: '/pics/brown-white-cow-field.webp', alt: 'A brown and white cow standing in a green field',
 pair: [ { text: 'The cows eat in the <b>pasture</b>.' },
         { text: 'We found a <b>treasure</b>.' } ],
 point: 'Pasture ends with ture. Treasure ends with sure.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The cows graze in the ___.</p>', opts: ['paschur', 'pasture'], right: 1, n: 'ture',
 why: 'pas · ture: “cher” at the end is <b>ture</b>.', pay: 'pasture!' },
teach: [
 { label: 'ture', title: 'Watch me spell <em>creature</em>.', parts: ['crea', 'ture'], notes: ['First part: <b>crea</b>. The team ea says long e.', 'Last part: <b>ture</b>. It says “cher”.'], end: 'crea · ture: creature.' },
 { label: 'cher', title: 'Now <em>searcher</em>.', parts: ['sear', 'cher'], notes: ['Base word: <b>search</b>. It ends in ch.', 'Add er. The end is <b>cher</b>.'], end: 'sear · cher: searcher.' },
 { label: 'sure', title: 'Now <em>treasure</em>.', parts: ['trea', 'sure'], notes: ['First part: <b>trea</b>. The team ea says short e.', 'Last part: <b>sure</b>, like in measure.'], end: 'trea · sure: treasure.' }
],
who: { kind: 'who', say: 'How do you spell "rancher"? Who’s right?', show: '<p class="spsent">The ___ rode out to check his cows.</p>',
 opts: [ { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'rancher' }, { name: 'Dovid', pic: '/pics/core-f-cast-dovid.webp', say: 'ranture' } ], right: 0, c: 'ranchur',
 why: 'ranch + er: the base word ends in ch. <b>Rancher</b>.', pay: 'Eli found ranch!', hint: 'What is the base word?' },
we3: { w: 'nature', hint: 'Spell it: na, then ture.' },
par: { who: 'Yehuda', pic: '/pics/brown-white-cow-field.webp', alt: 'A cow in a field',
 text: 'We visited a ranch. The ranchur showed us the pastur. A strange creeture ran by. It was a plesure to see it. We took pictures of nachure. I will remember it in the fucher.',
 fix: [['ranchur', 'rancher'], ['pastur', 'pasture'], ['creeture', 'creature'], ['plesure', 'pleasure'], ['nachure', 'nature'], ['fucher', 'future']] },
oops: { say: 'Avi spelled mixture as mixcher. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'Stir the cake <b>mixcher</b> well.', opts: ['“cher” at the end is usually ture.', 'Mixture has a long i.', 'Mixture ends with sure.'], right: 0, n: 'ture',
 why: 'mix · ture: <b>mixture</b>.', pay: 'ture!', w: 'mixture' },
done: { say: 'I can spell ture, sure and cher!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
