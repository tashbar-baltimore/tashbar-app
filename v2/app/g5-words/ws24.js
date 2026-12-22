/* v2/app/g5-words/ws24.js: Grade 5 Word Study, Unit 24 (Suffixes -less and -ness). Code WS.G5.U24.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 24: her skill and all 20 words (sadness gladness needless harmless darkness fullness stillness hopeless fearless weakness bottomless foolishness fondness effortless meaningless emptiness forgiveness motionless ceaseless fierceness); review disobey mistrust preview weightlessness thoughtlessness.
   New rule: less = without (fearless); ness = the state of being (sadness). Add them to the whole base word: keep the e (hopeless, forgiveness), keep double letters (stillness, fullness).
   A consonant + y changes y to i: empty, emptiness. Builds on: Unit 21. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws24', skill: 'I can add less and ness.', builds: 'Unit 21: suffixes on a base word', teams: 'less|ness',
today: 'Add less or ness to a word.',
scene: { pic: '/pics/ws5-u24-camp.webp', alt: 'Binyamin and Yehuda sit by a campfire at a lake at dusk beside three blank wooden boards',
 /* the piles sit on the blank signs in the picture (one per group); he spells each word on the sign at `at`; a piece is added with each first-try right answer */
 places: [{ x: 83, y: 22, w: 22, h: 14 }, { x: 82, y: 62, w: 22, h: 14 }],
 at: { x: 66, y: 38, w: 50 },
 grows: { pieces: ['/pics/ws5-u24-star.webp'], size: 2.5, n: 14, path: [[4,6], [52,8], 6] } },
say: { needless: 'need + less', harmless: 'harm + less', hopeless: 'hope + less (keep the e)', fearless: 'fear + less', bottomless: 'bottom + less', effortless: 'effort + less', meaningless: 'meaning + less', motionless: 'motion + less', ceaseless: 'cease + less (keep the e)',
 sadness: 'sad + ness', gladness: 'glad + ness', darkness: 'dark + ness', fullness: 'full + ness (keep ll)', stillness: 'still + ness (keep ll)', weakness: 'weak + ness', foolishness: 'foolish + ness', fondness: 'fond + ness', emptiness: 'empty: y to i, + ness', forgiveness: 'forgive + ness (keep the e)', fierceness: 'fierce + ness (keep the e)',
 disobey: 'dis + obey', mistrust: 'mis + trust', preview: 'pre + view', weightlessness: 'weight + less + ness', thoughtlessness: 'thought + less + ness', happiness: 'happy: y to i, + ness' },
groups: [
 { blank: 'less$', bin: 'less (without)', tap: 'less at the end', tapSay: 'Tap words that end in less.', words: ['needless', 'harmless', 'hopeless', 'fearless', 'bottomless', 'effortless', 'meaningless', 'motionless', 'ceaseless'] },
 { blank: 'ness$', bin: 'ness (sad → sadness)', tap: 'ness at the end', tapSay: 'Tap words that end in ness.', words: ['sadness', 'gladness', 'darkness', 'fullness', 'stillness', 'weakness', 'foolishness', 'fondness', 'emptiness', 'forgiveness', 'fierceness'] }
],
SENT: {
 needless: 'Shouting is ___; just ask nicely.', harmless: 'This little snake is ___.', hopeless: 'Don’t give up; it is not ___.', fearless: 'The ___ boy jumped in first.', bottomless: 'The well looked ___.', effortless: 'He made the hard jump look ___.', meaningless: 'A word with no sense is ___.', motionless: 'The deer stood ___ in the field.', ceaseless: 'The ___ rain fell all week.',
 sadness: 'We felt ___ when Zeidy left.', gladness: 'Our hearts were full of ___ at the wedding.', darkness: 'The candles lit up the ___.', fullness: 'After the big meal, I felt a ___.', stillness: 'In the ___ of the night, I heard an owl.', weakness: 'After the flu, he felt ___ in his legs.', foolishness: 'It was ___ to skate on thin ice.', fondness: 'He has a ___ for animals.', emptiness: 'After the guests left, the house had an ___.', forgiveness: 'He asked his brother for ___.', fierceness: 'The lion roared with ___.'
},
CLUE: { ceaseless: 'never stopping', effortless: 'done without trying hard', fondness: 'a liking for something', motionless: 'not moving at all', needless: 'not needed', bottomless: 'so deep it has no bottom' },
RHY: [ ['sadness', ['madness', 'gladness'], ['sandals', 'fearless']], ['sickness', ['thickness', 'quickness'], ['sickly', 'fearless']], ['careless', ['hairless', 'airless'], ['carefully', 'stillness']] ],
warm: [ ['disobey', 'Never disobey your parents.'], ['mistrust', 'Don’t mistrust a good friend.'] ],
review: [ ['preview', 'We saw a preview.'], ['weightlessness', 'Astronauts feel weightlessness.'] ],
heart: [ ['thoughtlessness', 'Forgive his thoughtlessness.'], ['happiness', 'We wish you happiness.'] ],
sortSay: 'Sort by the suffix.', sortHint: 'Less means without. Sad + ness: sadness.',
hook: { label: 'The candles', title: 'Two endings: less and ness.', pic: '/pics/chanukah-menorah-candles-lit.webp', alt: 'A Chanukah menorah with candles burning in a dark room',
 pair: [ { text: 'The candles light up the <b>darkness</b>.' },
         { text: 'The baby has a <b>toothless</b> smile.' } ],
 point: 'Dark + ness = darkness. Tooth + less = toothless. Less means without.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">After the guests left, the house had an ___.</p>', opts: ['emptyness', 'emptiness'], right: 1, n: 'i',
 why: 'Empty: change y to i, add ness. <b>Emptiness</b>.', pay: 'emptiness!' },
teach: [
 { label: 'y to i', title: 'Watch me spell <em>happiness</em>.', parts: ['happi', 'ness'], notes: ['Base word: <b>happy</b>. A consonant, p, before the y.', 'Change y to <b>i</b>. Add <b>ness</b>.'], end: 'happi + ness: happiness.', we: { w: 'emptiness', hint: 'Empty: change y to i. Add ness.' } },
 { label: 'keep e', title: 'Now <em>forgiveness</em>.', parts: ['forgive', 'ness'], notes: ['Base word: <b>forgive</b>.', 'The ending ness starts with a consonant. Keep the e!'], end: 'forgive + ness: forgiveness.', we: { w: 'hopeless', hint: 'Hope + less. Keep the e.' } },
 { label: 'keep ll', title: 'Now <em>stillness</em>.', parts: ['still', 'ness'], notes: ['Base word: <b>still</b>. Two l’s.', 'Add <b>ness</b>. Two s’s too!'], end: 'still + ness: stillness.', we: { w: 'fullness', hint: 'Full + ness. Keep both l’s.' } }
],
who: { kind: 'who', say: 'How do you spell "hopeless"? Who’s right?', show: '<p class="spsent">Don’t give up; it is not ___.</p>',
 opts: [ { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'hopless' }, { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'hopeless' } ], right: 1, c: 'hopeles',
 why: 'hope + less: keep the e. <b>Hopeless</b>.', pay: 'Shmuli kept hope!', hint: 'Spell hope first.' },
we3: { w: 'fearless', hint: 'Fear, then less.' },
par: { who: 'Yehuda', pic: '/pics/chanukah-menorah-candles-lit.webp', alt: 'Candles in a dark room',
 text: 'We lit candles in the darknes. The flames were motionles. There was gladness, not sadnes. My little brother was fearles. He asked forgivness for a fight. It was a stilness I will remember.',
 fix: [['darknes', 'darkness'], ['motionles', 'motionless'], ['sadnes', 'sadness'], ['fearles', 'fearless'], ['forgivness', 'forgiveness'], ['stilness', 'stillness']] },
oops: { say: 'Avi spelled fierceness as fiercness. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'The lion roared with <b>fiercness</b>.', opts: ['fierce + ness: keep the e.', 'Fierceness has a long a.', 'Fierceness has one s.'], right: 0, n: 'e',
 why: 'fierce + ness: <b>fierceness</b>.', pay: 'Keep the e!', w: 'fierceness' },
done: { say: 'I can add less and ness!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
