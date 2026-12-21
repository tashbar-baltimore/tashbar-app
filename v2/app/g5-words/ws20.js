/* v2/app/g5-words/ws20.js: Grade 5 Word Study, Unit 20 (Suffixes -ance and -ence). Code WS.G5.U20.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 20: her skill and all 20 words (distance importance balance attendance absence performance dependence substance disturbance appearance assistance ignorance brilliance ambulance residence radiance resistance reluctance persistence hesitance); review creature measure rancher vigilance inference.
   New rule: if the word you know ends in ant, use ance (distant, distance). If it ends in ent, use ence (absent, absence).
   Some action words take ance (attend, attendance; appear, appearance), but others take ence (depend, dependence); if you do not know an ant or ent word, learn the ending. balance, substance and ambulance: learn them. Builds on: Unit 17. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws20', skill: 'I can choose ance or ence.', builds: 'Unit 17: prefixes (parts added to a word)', teams: 'ance|ence|ear|or|ur|ll|ss',
today: 'Choose ance or ence at the end.',
scene: { pic: '/pics/ws5-u20-hatzalah.webp', alt: 'A volunteer shows Avrumi and Binyamin a shelf of kit bags with blank tags beside an ambulance',
 /* the piles sit on the blank signs in the picture (one per group); he spells each word on the sign at `at`; a piece is added with each first-try right answer */
 places: [{ x: 86, y: 24, w: 22, h: 16 }, { x: 20, y: 44, w: 22, h: 16 }],
 at: { x: 50, y: 90, w: 60 },
 grows: { pieces: ['/pics/ws5-u20-bag.webp'], size: 6, n: 6, path: [[22,72], [32,52], 0] } },
say: { distance: 'distant → distance', importance: 'important → importance', ignorance: 'ignorant → ignorance', brilliance: 'brilliant → brilliance', radiance: 'radiant → radiance', resistance: 'resistant → resistance', reluctance: 'reluctant → reluctance', hesitance: 'hesitant → hesitance', assistance: 'assist + ance (assistant → assistance)',
 attendance: 'attend + ance', performance: 'perform + ance', disturbance: 'disturb + ance', appearance: 'appear + ance', balance: 'bal · ance (learn it)', substance: 'sub · stance (learn it)', ambulance: 'am · bu · lance (learn it)',
 absence: 'absent → absence', dependence: 'dependent → dependence', residence: 'resident → residence', persistence: 'persistent → persistence',
 creature: 'crea · ture', measure: 'mea · sure', rancher: 'ranch + er', vigilance: 'vigilant → vigilance', inference: 'in · fer · ence (infer + ence)', science: 'sci · ence (sc says “s”)' },
groups: [
 { blank: 'ance$', bin: 'ance', tap: 'ance at the end', tapSay: 'Tap words that end in ance.', words: ['distance', 'importance', 'ignorance', 'brilliance', 'radiance', 'resistance', 'reluctance', 'hesitance', 'assistance', 'attendance', 'performance', 'disturbance', 'appearance', 'balance', 'substance', 'ambulance'] },
 { blank: 'ence$', bin: 'ence', tap: 'ence at the end', tapSay: 'Tap words that end in ence.', words: ['absence', 'dependence', 'residence', 'persistence'] }
],
SENT: {
 distance: 'The ___ to school is two miles.', importance: 'Rebbi spoke about the ___ of davening.', ignorance: 'His mistake came from ___, not from meanness.', brilliance: 'We were amazed by the ___ of the stars.', radiance: 'The ___ of the lamp lit the dark room.', resistance: 'The rusty door gave ___ when we pushed.', reluctance: 'He did not want to stop. He went to bed with ___.', hesitance: 'After a little ___, he jumped in the pool.', assistance: 'Ask for ___ if you are stuck.',
 attendance: 'Rebbi takes ___ every morning.', performance: 'The choir gave a great ___.', disturbance: 'The loud noise caused a ___.', appearance: 'Comb your hair; your ___ matters.', balance: 'Hold your arms out to keep your ___.', substance: 'Glue is a sticky ___.', ambulance: 'The ___ raced to the hospital.',
 absence: 'His ___ from class was noticed.', dependence: 'A baby has total ___ on his parents.', residence: 'The rav’s ___ is near the shul.', persistence: 'With ___, he finished the hard puzzle.'
},
CLUE: { reluctance: 'not wanting to do something', persistence: 'not giving up', residence: 'the place where someone lives', ignorance: 'not knowing', radiance: 'a bright, glowing light', dependence: 'needing someone or something' },
RHY: [ ['stance', ['dance', 'chance'], ['stand', 'absence']], ['fence', ['sense', 'tense'], ['fans', 'distance']], ['glance', ['prance', 'France'], ['glass', 'residence']] ],
warm: [ ['creature', 'A turtle is a slow creature.'], ['rancher', 'The rancher rode out.'] ],
review: [ ['vigilance', 'The guard showed great vigilance.'], ['inference', 'Make an inference from the clues.'] ],
heart: [ ['science', 'We learn science on Tuesday.'] ],
sortSay: 'Sort by the ending.', sortHint: 'Think: distant or absent? Or learn it.',
hook: { label: 'Far away', title: 'Ance or ence?', pic: '/pics/andes-mountains.webp', alt: 'Many snowy mountain peaks in a long range, seen from an airplane',
 pair: [ { text: 'We flew a long <b>distance</b>.' },
         { text: 'He waited with <b>patience</b>.' } ],
 point: 'Distant has ant, so distance has ance. Patient has ent, so patience has ence.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">We were amazed by the ___ of the stars.</p>', opts: ['brillience', 'brilliance'], right: 1, n: 'ance',
 why: 'Brilliant ends with ant, so <b>brilliance</b>.', pay: 'brilliance!' },
teach: [
 { label: 'ant', title: 'Watch me spell <em>importance</em>.', parts: ['import', 'ance'], notes: ['I know <b>important</b>. It ends with ant.', 'Take off ant. Add <b>ance</b>.'], end: 'import + ance: importance.', we: { w: 'distance', hint: 'Distant ends with ant. So ance.' } },
 { label: 'ent', title: 'Now <em>residence</em>.', parts: ['resid', 'ence'], notes: ['I know <b>resident</b>. It ends with ent.', 'So add <b>ence</b>.'], end: 'resid + ence: residence.', we: { w: 'absence', hint: 'Absent ends with ent. So ence.' } },
 { label: 'appear', title: 'Now <em>appearance</em>.', parts: ['appear', 'ance'], notes: ['Action word: <b>appear</b>.', 'Some action words take <b>ance</b>. Learn this one.'], end: 'appear + ance: appearance.', we: { w: 'attendance', hint: 'Attend + ance.' } }
],
who: { kind: 'who', say: 'How do you spell "distance"? Who’s right?', show: '<p class="spsent">The ___ to school is two miles.</p>',
 opts: [ { name: 'Chaim', pic: '/pics/core-f-cast-chaim.webp', say: 'distence' }, { name: 'Dovid', pic: '/pics/core-f-cast-dovid.webp', say: 'distance' } ], right: 1, c: 'distanse',
 why: 'Distant ends with ant, so <b>distance</b>.', pay: 'Dovid thought of distant!', hint: 'Think of distant.' },
we3: { w: 'attendance', hint: 'Attend, then ance.' },
par: { who: 'Yehuda', pic: '/pics/core-c45-cast-yehuda.webp', alt: 'Yehuda',
 text: 'An ambulence came for Zeidy. We were glad for the asistance. He lost his balence on the ice. Rebbi noted my absense from class. With persistance I caught up. I learned the importence of helping.',
 fix: [['ambulence', 'ambulance'], ['asistance', 'assistance'], ['balence', 'balance'], ['absense', 'absence'], ['persistance', 'persistence'], ['importence', 'importance']] },
oops: { say: 'Avi spelled absence as absance. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'His <b>absance</b> from class was noticed.', opts: ['Absent ends with ent, so ence.', 'Absence has a long a.', 'Absence has a double s.'], right: 0, n: 'ence',
 why: 'Absent → <b>absence</b>.', pay: 'It goes ent → ence!', w: 'absence' },
done: { say: 'I can choose ance or ence!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
