/* v2/app/g7-words/ws4.js: Level 7 Word Study, Unit 4 (Greek roots chron: time; auto: self; micro: small; photo: light). Code WS.G7.U04.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 3 (voc, cap and cept) and Level 6 Unit 1 (graph, phon, scope).
   New roots: chron means time (ch says k); auto means self; micro means small; photo means light (ph says f).
   The sort hides the root: ?graph can be autograph or photograph, so he must hear it. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-photowall.webp', alt: 'The photo wall: six school photos with blank caption plates',
 places: [ { x: 40, y: 5, w: 15, h: 12, top: true }, { x: 56, y: 5, w: 15, h: 12, top: true }, { x: 72, y: 5, w: 15, h: 12, top: true }, { x: 88, y: 5, w: 15, h: 12, top: true } ],
 at: { x: 62, y: 57, w: 16 },
 grows: { pieces: ['/pics/ws6-cut-photo.webp'], size: 6, n: 12, path: [[40,93],[90,93],0] } },
cast: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp' } ],
build: true,
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
todayPair: true,
id: 'g7-ws4', skill: 'I can spell words with chron, auto, micro and photo.', builds: 'Unit 3: voc, cap and cept', teams: 'chron|auto|micro|photo|ph|ch',
say: { chronicle: 'chron + i + cle', chronic: 'chron + ic', synchronize: 'syn + chron + ize', chronological: 'chron + o + log + i + cal',
 automatic: 'auto + mat + ic', autograph: 'auto + graph', automobile: 'auto + mo + bile', autobiography: 'auto + bi + og + ra + phy',
 microscope: 'micro + scope', microphone: 'micro + phone', microwave: 'micro + wave', microbe: 'micro + be',
 photograph: 'photo + graph', photocopy: 'photo + cop + y', photographer: 'pho + tog + ra + pher', photosynthesis: 'photo + syn + the + sis',
 proceed: 'pro + ceed', access: 'ac + cess', capable: 'cap + a + ble', concept: 'con + cept' },
groups: [
 { blank: 'chron', bin: 'chron: time', tap: 'chron (time)', tapSay: 'Tap the words with chron. Chron means time.', words: ['chronicle', 'chronic', 'synchronize', 'chronological'] },
 { blank: 'auto', bin: 'auto: self', tap: 'auto (self)', tapSay: 'Tap the words with auto. Auto means self.', words: ['automatic', 'autograph', 'automobile', 'autobiography'] },
 { blank: 'micro', bin: 'micro: small', tap: 'micro (small)', tapSay: 'Tap the words with micro. Micro means small.', words: ['microscope', 'microphone', 'microwave', 'microbe'] },
 { blank: 'photo', bin: 'photo: light', tap: 'photo (light)', tapSay: 'Tap the words with photo. Photo means light.', words: ['photograph', 'photocopy', 'photographer', 'photosynthesis'] }
],
SENT: {
 chronicle: 'The old book is a ___ of our town.', chronic: 'He has a ___ cough that does not go away.', synchronize: 'Let us ___ our watches.', chronological: 'Put the events in ___ order.',
 automatic: 'The door is ___: it opens by itself.', autograph: 'The author signed his ___ in my book.', automobile: 'An ___ is a car.', autobiography: 'He wrote his ___ about his own life.',
 microscope: 'We saw cells under the ___.', microphone: 'Speak into the ___.', microwave: 'Heat the soup in the ___.', microbe: 'A ___ is too small to see.',
 photograph: 'Zeidy has an old ___ of his father.', photocopy: 'Make a ___ of the page.', photographer: 'The ___ took our class picture.', photosynthesis: 'Plants make food by ___.'
},
CLUE: { synchronize: 'to make things happen at the same time', autobiography: 'the story of your own life, written by you', microbe: 'a living thing too small to see', photosynthesis: 'how plants use light to make food', chronic: 'lasting a long time', automatic: 'it works by itself' },
RHY: [ ['rope', ['microscope', 'telescope'], ['ripe', 'stop']], ['wave', ['microwave', 'cave'], ['wove', 'automatic']], ['phone', ['microphone', 'telephone'], ['fun', 'photo']] ],
warm: [ ['capable', 'He is capable of hard math.'], ['concept', 'Fractions are a hard concept.'] ],
review: [ ['proceed', 'Please proceed to the next room.'], ['access', 'You need a key to get access.'] ],
heart: [ ['schedule', 'Check the class schedule.'], ['soldier', 'The soldier stood guard.'] ],
sortSay: 'Sort by the root.', sortHint: 'Tap 🔊. Time, self, small or light?',
hook: { label: 'Greek roots', title: 'Four Greek roots.', pic: '/pics/ws6-sc-photowall.webp', alt: 'The photo wall: six school photos with blank caption plates',
 pair: [ { text: 'Under a <b>microscope</b>, we see tiny cells.', pic: '/pics/blood-cells-in-vessel.webp', alt: 'A drawing of the inside of a blood vessel with many tiny cells floating in it' },
         { text: 'An old <b>photograph</b> of a boy on a bike.', pic: '/pics/boy-on-bicycle.webp', alt: 'An old black and white photo of a smiling boy in a cap sitting on a bicycle' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The author signed his ___ in my book.</p>', opts: ['ottograph', 'autograph'], right: 1, n: 'autograph',
 why: 'auto + graph: auto means self. <b>autograph</b>.', pay: 'autograph!' },
teach: [
 { label: 'chron', title: 'Watch me spell <em>chronological</em>.', parts: ['chron', 'o', 'logical'], notes: ['Root: <b>chron</b>, time. Ch says k.', 'Then the letter <b>o</b>.', 'Then <b>logical</b>.'], end: 'chron + o + logical: chronological. In time order.' },
 { label: 'auto', title: 'Now <em>automatic</em>.', parts: ['auto', 'matic'], notes: ['Root: <b>auto</b>, self.', 'Then <b>matic</b>.'], end: 'auto + matic: automatic. It works by itself.' },
 { label: 'micro', title: 'Now <em>microscope</em>.', parts: ['micro', 'scope'], notes: ['Root: <b>micro</b>, small.', 'Then <b>scope</b>: look.'], end: 'micro + scope: microscope. It lets you look at small things.' }
],
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">Make a ___ of the page.</p>',
 opts: [ { name: 'Gavriel', pic: '/pics/ws6-cast-gavriel.webp', say: 'photocopy' }, { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp', say: 'fotocopy' } ], right: 0, c: 'photocoppy',
 why: 'Photo starts with ph: <b>photocopy</b>.', pay: 'Gavriel wrote ph!', hint: 'Photo is spelled with ph.' },
we3: { w: 'synchronize', hint: 'It is syn, then chron, then ize.' },
par: { who: 'Dani', pic: '/pics/classic-microscope.webp', alt: 'A black and silver microscope on a wooden table',
 text: 'In science we used a microskope. We looked at a tiny mikrobe. Our teacher used a microfone so we could hear. Then we took a fotograph of the cells. We wrote our notes in cronological order. Nothing was automatik. We did it all by hand.',
 fix: [['microskope', 'microscope'], ['mikrobe', 'microbe'], ['microfone', 'microphone'], ['fotograph', 'photograph'], ['cronological', 'chronological'], ['automatik', 'automatic']] },
oops: { say: 'Yoni spelled chronic as cronic. Why is it wrong?', pic: '/pics/ws6-cast-yoni.webp', alt: 'Yoni',
 wrote: 'He has a <b>cronic</b> cough.', opts: ['The root chron has an h: chronic.', 'The root is cron, with no h.', 'The root is kron, with a k.'], right: 0, n: 'h',
 why: 'chron + ic: <b>chronic</b>.', pay: 'Ch says k!', w: 'chronic' },
done: { say: 'I can spell chron, auto, micro, photo!', pic: '/pics/ws6-sc-photowall.webp', alt: 'The photo wall: six school photos with blank caption plates', home: 'Find a photograph at home. Spell photograph and microwave.' }
});
