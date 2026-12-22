/* v2/app/g5-words/ws22.js: Grade 5 Word Study, Unit 22 (Homophones). Code WS.G5.U22.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 22: her skill and all 20 words (sweet suite pray prey poll pole waste waist manor manner pier peer currant current presence presents council counsel stationery stationary); review eruption forgetful allergic kernel colonel.
   New rule: homophones sound the same but have different spellings and meanings. The sentence tells you which spelling to use.
   Memory helps: stationEry has e for envelope; stationAry has a for stAy. The sort is by meaning (person or animal / thing or place / action, idea or describing word; current is left out: it can be a thing or a flow); the real work is choosing the spelling from the sentence, the clue and the paragraph. Builds on: Grade 4 Unit 27. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws22', skill: 'I can pick the right spelling for words that sound the same.', builds: 'Level 4 Unit 27: homophones', teams: 'ee|ui|ay|ey|ai|ie|ou|er|or|ar|ll',
today: 'Same sound, two spellings. Pick by meaning.',
scene: { pic: '/pics/ws5-u22-seaside.webp', alt: 'Yehuda and Avrumi walk through a seaside town with a pier, a manor, a train and a sweet shop, each with a blank tag',
 /* the piles sit on the blank signs in the picture (one per group); he spells each word on the sign at `at`; a piece is added with each first-try right answer */
 places: [{ x: 14, y: 44, w: 18, h: 14 }, { x: 74, y: 28, w: 18, h: 14 }, { x: 86, y: 74, w: 18, h: 14 }],
 at: { x: 58, y: 12, w: 52 },
 grows: { pieces: ['/pics/ws5-u22-gull.webp'], size: 5, n: 8, path: [[8,30], [45,22], -4] } },
say: { sweet: 'sweet: a taste, like sugar', suite: 'suite: a set of rooms (ui says “wee”)', pray: 'pray: talk to Hashem', prey: 'prey: an animal that is hunted', poll: 'poll: a vote (two l’s)', pole: 'pole: a long stick (o, silent e)', waste: 'waste: to use up for nothing', waist: 'waist: the middle of your body (ai)',
 manor: 'man · or: a big house', manner: 'man · ner: a way of acting', pier: 'pier: a walkway over water (ie)', peer: 'peer: someone your age (ee)', currant: 'cur · rant: a small dried fruit', current: 'cur · rent: water or air that flows',
 presence: 'pres · ence: being there', presents: 'pres · ents: gifts', council: 'coun · cil: a group that decides', counsel: 'coun · sel: advice', stationery: 'sta · tion · er · y: paper (e for envelope)', stationary: 'sta · tion · ar · y: not moving (a for stay)',
 eruption: 'erupt + ion', forgetful: 'forget + ful', allergic: 'al · ler · gic', kernel: 'ker · nel: a seed of corn', colonel: 'col · o · nel: an army officer (Says kernel!)' },
groups: [
 { bin: 'people or an animal', tap: 'people or an animal', tapSay: 'Tap words for people or an animal.', words: ['prey', 'peer', 'council'] },
 { bin: 'a thing or place', tap: 'a thing or a place', tapSay: 'Tap words for a thing or place.', words: ['suite', 'pole', 'waist', 'manor', 'pier', 'currant', 'presents', 'stationery'] },
 { bin: 'not a thing', tap: 'not a thing (what you do, how it is)', tapSay: 'Tap words that are not a thing.', words: ['pray', 'waste', 'manner', 'presence', 'counsel', 'poll', 'sweet', 'stationary'] }
],
SENT: {
 sweet: 'The cake tasted very ___.', suite: 'The family stayed in a hotel ___.', pray: 'We ___ three times a day.', prey: 'The owl swooped down on its ___.', poll: 'The class took a ___ to pick a trip.', pole: 'The flag waved on a tall ___.', waste: 'Don’t ___ food.', waist: 'He tied a belt around his ___.',
 manor: 'The rich lord lived in a ___.', manner: 'He spoke in a polite ___.', pier: 'The boat was tied to the ___.', peer: 'He helped a ___ in his class.', currant: 'Bubby baked a ___ bun.', current: 'The river ___ was strong.',
 presence: 'We felt the rav’s ___ in the room.', presents: 'He got many ___ for his bar mitzvah.', council: 'The city ___ voted on the new park.', counsel: 'Zeidy gave me wise ___.', stationery: 'He wrote a letter on nice ___.', stationary: 'The gym bike is ___; it doesn’t move.'
},
CLUE: { suite: 'a set of rooms in a hotel', prey: 'an animal that is hunted', poll: 'a vote to see what people think', manor: 'a big house on a large estate', peer: 'someone your own age', counsel: 'advice', stationary: 'not moving', stationery: 'paper and envelopes for letters' },
RHY: [ ['pole', ['goal', 'hole'], ['pale', 'pier']], ['peer', ['steer', 'cheer'], ['pair', 'waste']], ['waist', ['taste', 'paste'], ['west', 'sweet']], ['pray', ['sleigh', 'weigh'], ['pry', 'manor']] ],
warm: [ ['eruption', 'The volcano had an eruption.'], ['forgetful', 'Zeidy is forgetful.'] ],
review: [ ['allergic', 'He is allergic to nuts.'], ['kernel', 'A corn kernel popped.'] ],
heart: [ ['colonel', 'The colonel led the army.'] ],
/* the sorts become sentence picks between the two spellings (review 4: a meaning sort is done by reading the cue) */
twins: { prey: ['pray', 'prae'], peer: ['pier', 'peir'], council: ['counsel', 'councel'], suite: ['sweet', 'suete'], pole: ['poll', 'pol'], waist: ['waste', 'wayst'], manor: ['manner', 'maner'], pier: ['peer', 'peir'], currant: ['current', 'curant'], presents: ['presence', 'presense'], stationery: ['stationary', 'stashunery'], pray: ['prey', 'prai'], waste: ['waist', 'wayst'], manner: ['manor', 'maner'], presence: ['presents', 'presense'], counsel: ['council', 'councel'], poll: ['pole', 'pol'], sweet: ['suite', 'sweete'], stationary: ['stationery', 'stashunary'] },
cue: { peer: 'a boy your age', prey: 'an animal that is hunted', council: 'a group that leads a town', suite: 'a set of rooms', pole: 'a long stick', waist: 'the middle of your body', manor: 'a big house', pier: 'a dock at the sea', currant: 'a small dried fruit', presents: 'gifts', stationery: 'paper and envelopes', pray: 'to daven', waste: 'to use up for nothing', manner: 'the way you act', presence: 'being there', counsel: 'advice', poll: 'to ask many people', sweet: 'tastes like sugar', stationary: 'not moving' },
sortSay: 'Sort by what each word means.', sortHint: 'Think of its meaning. The spelling tells you which one.',
hook: { label: 'The bakery', title: 'Same sound, two words.', pic: '/pics/bakery-bread-shelves.webp', alt: 'Shelves of fresh bread and cakes in a bakery',
 pair: [ { text: 'The cake tastes <b>sweet</b>.' },
         { text: 'We slept in a hotel <b>suite</b>.' } ],
 point: 'Sweet and suite sound the same. The meaning tells you the spelling.' },
hookb: { kind: 'pick', say: 'Which word fits?', show: '<p class="spsent">The cake tasted very ___.</p>', opts: ['suite', 'sweet'], right: 1, n: 'ee',
 why: 'A taste: <b>sweet</b>. A suite is rooms.', pay: 'sweet!' },
teach: [
 { label: 'stationery', title: 'Watch me spell <em>stationery</em>.', parts: ['station', 'er', 'y'], notes: ['Paper and envelopes.', 'Think <b>e</b> for envelope: er.', 'Then <b>y</b>.'], end: 'Stationery: paper.' },
 { label: 'stationary', title: 'Now <em>stationary</em>.', parts: ['station', 'ar', 'y'], notes: ['Not moving.', 'Think <b>a</b> for stay: ar.', 'Then <b>y</b>.'], end: 'Stationary: stays still.' },
 { label: 'council', title: 'Now <em>council</em>.', parts: ['coun', 'cil'], notes: ['A group that decides.', 'It ends with <b>cil</b>. Counsel, with sel, is advice.'], end: 'coun · cil: council.' }
],
who: { kind: 'who', say: 'Which spelling fits? Who’s right?', show: '<p class="spsent">He tied a belt around his ___.</p>',
 opts: [ { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'waist' }, { name: 'Avi', pic: '/pics/core-f-cast-avi.webp', say: 'waste' } ], right: 0, c: 'wayst',
 why: 'The middle of your body: <b>waist</b>.', pay: 'Naftali read the sentence!', hint: 'Is it a body part?' },
we3: { w: 'current', hint: 'Spell it: cur, then rent: flowing water.' },
par: { who: 'Yehuda', pic: '/pics/bakery-bread-shelves.webp', alt: 'A bakery',
 text: 'Abba spoke to the city counsel. He asked people not to waist water. Then we walked on the peer by the lake. A hawk caught its pray. I wrote about it on new stationary. Later I ate a suite plum.',
 fix: [['counsel', 'council'], ['waist', 'waste'], ['peer', 'pier'], ['pray', 'prey'], ['stationary', 'stationery'], ['suite', 'sweet']] },
oops: { say: 'Avi wrote presents for being there. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'We felt the rav’s <b>presents</b> in the room.', opts: ['Presents are gifts. Being there is presence.', 'Presence has a long e.', 'Presence ends with ants.'], right: 0, n: 'ence',
 why: 'Being there: <b>presence</b>.', pay: 'presence!', w: 'presence' },
done: { say: 'I pick the spelling by its meaning!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
