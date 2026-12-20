/* v2/app/g6-words/ws3.js: Level 6 Word Study, Unit 3 (Latin roots dict, scribe and script). Code WS.G6.U03.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 1 (graph: write).
   New rule: dict = say; scribe and script = write. A doing word often has scribe (describe); its thing word has script (description).
   The sort hides each root and what follows it: de? can be describe or description, so he must hear it. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-print.webp', alt: 'The print room: a type case, a press, and three blank plaques on the wall',
 places: [ { x: 55, y: 5, w: 16, h: 12, top: true }, { x: 73, y: 5, w: 16, h: 12, top: true }, { x: 90, y: 5, w: 16, h: 12, top: true } ],
 at: { x: 48, y: 85, w: 36 },
 grows: { pieces: ['/pics/ws6-cut-type.webp'], size: 6, n: 12, path: [[30,60],[70,60],0] } },
cast: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp' } ],
build: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
id: 'g6-ws3', skill: 'I can spell words with the Latin roots dict, scribe and script.', builds: 'Unit 1: Greek roots (graph: write)', teams: 'dict|scribe|script|tion|ion',
say: { predict: 'pre + dict', dictionary: 'dict + ion + ary', contradict: 'contra + dict', verdict: 'ver + dict', dictate: 'dict + ate',
 describe: 'de + scribe', prescribe: 'pre + scribe', subscribe: 'sub + scribe', transcribe: 'tran + scribe', inscribe: 'in + scribe',
 description: 'de + script + ion', prescription: 'pre + script + ion', subscription: 'sub + script + ion', manuscript: 'manu + script', inscription: 'in + script + ion',
 geography: 'geo + graph + y', thermometer: 'thermo + meter', respect: 're + spect', subtraction: 'sub + tract + ion' },
groups: [
 { blank: 'dict[a-z]*', bin: 'dict: say', tap: 'dict (say)', tapSay: 'Tap the words with dict: say.', words: ['predict', 'dictionary', 'contradict', 'verdict', 'dictate'] },
 { blank: 'scribe', bin: 'scribe: to write', tap: 'scribe (to write)', tapSay: 'Tap the words with scribe: to write.', words: ['describe', 'prescribe', 'subscribe', 'transcribe', 'inscribe'] },
 { blank: 'script[a-z]*', bin: 'script: a writing', tap: 'script (a writing)', tapSay: 'Tap the words with script: a writing.', words: ['description', 'prescription', 'subscription', 'manuscript', 'inscription'] }
],
SENT: {
 predict: 'Can you ___ who will win the game?', dictionary: 'Look up the word in the ___.', contradict: 'The two stories ___ each other.', verdict: 'The judge read the ___ to the court.', dictate: 'Rebbi will ___ the words, and we will write them.',
 describe: 'Can you ___ the new shul?', prescribe: 'Only a doctor can ___ this medicine.', subscribe: 'We ___ to a magazine for kids.', transcribe: 'He will ___ the speech, word for word.', inscribe: 'The jeweler will ___ my name on the back of the watch.',
 description: 'Write a ___ of your room.', prescription: 'Abba took the ___ to the drugstore.', subscription: 'Our ___ brings a new magazine each month.', manuscript: 'The old ___ was written by hand.', inscription: 'The ___ on the stone was hard to read.'
},
CLUE: { verdict: 'what a judge decides at the end', manuscript: 'a book or paper written by hand', transcribe: 'to write down what you hear, word for word', contradict: 'to say the opposite', inscription: 'words cut into stone or metal', dictionary: 'a book of words and what they mean' },
RHY: [ ['tribe', ['describe', 'prescribe'], ['trip', 'script']], ['kicked', ['predict', 'licked'], ['kid', 'script']], ['clipped', ['script', 'dipped'], ['clip', 'scribe']] ],
warm: [ ['geography', 'We find rivers on a map in geography.'], ['thermometer', 'The thermometer says it is hot.'] ],
review: [ ['respect', 'We show respect to our parents.'], ['subtraction', 'Ten take away four is subtraction.'] ],
heart: [ ['guard', 'A guard stood at the gate.'], ['foreign', 'He speaks a foreign language.'] ],
sortSay: 'Sort by the root.', sortHint: 'Tap 🔊. Do you hear dict, scribe or script?',
hook: { label: 'Say it, write it', title: 'One root, two spellings.', pic: '/pics/ws6-sc-print.webp', alt: 'The print room: a type case, a press, and three blank plaques on the wall',
 pair: [ { text: 'Yoni will <b>describe</b> the game.', pic: '/pics/ws6-cast-yoni.webp', alt: 'Yoni writes on his notepad' },
         { text: 'Gavriel read his <b>description</b> of the game.', pic: '/pics/ws6-cast-gavriel.webp', alt: 'Gavriel holds his clipboard' } ],
 point: 'Scribe and script both mean write. A doing word often has scribe: describe. Its thing word has script: description.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Look up the word in the ___.</p>', opts: ['dicshonary', 'dictionary'], right: 1, n: 'dictionary',
 why: 'dict + ion + ary: <b>dictionary</b>.', pay: 'dictionary!' },
teach: [
 { label: 'dict', title: 'Watch me spell <em>predict</em>.', parts: ['pre', 'dict'], notes: ['First part: <b>pre</b>, before.', 'Root: <b>dict</b>, say. It ends in ct.'], end: 'pre + dict: predict. Say it before it happens.' },
 { label: 'scribe', title: 'Now <em>describe</em>.', parts: ['de', 'scribe'], notes: ['First part: <b>de</b>.', 'Root: <b>scribe</b>, to write. It ends in a silent e.'], end: 'de + scribe: describe. Write or tell what it is like.' },
 { label: 'script', title: 'Now <em>description</em>.', parts: ['de', 'script', 'ion'], notes: ['First part: <b>de</b>.', 'Root: <b>script</b>. A thing word uses script.', 'Ending: <b>ion</b>. Now it is a thing.'], end: 'de + script + ion: description.' }
],
who: { kind: 'who', say: 'How do you spell "prescription"? Who’s right?', show: '<p class="spsent">Abba took the ___ to the drugstore.</p>',
 opts: [ { name: 'Gavriel', pic: '/pics/ws6-cast-gavriel.webp', say: 'perscription' }, { name: 'Benny', pic: '/pics/ws6-cast-benny.webp', say: 'prescription' } ], right: 1, c: 'prescribtion',
 why: 'Pre comes first, and the thing word has script. <b>Prescription</b>.', pay: 'Benny used script!', hint: 'The thing word has script.' },
we3: { w: 'manuscript', hint: 'It is manu, then script.' },
par: { who: 'Shimon', pic: '/pics/ws6-sc-print.webp', alt: 'The print room: a type case, a press, and three blank plaques on the wall',
 text: 'Rebbi asked us to discribe our trip. I wrote a long descripsion of the park. I copied the inscripsion on an old stone there. I could not spell one word, so I looked in the dicshonary. Tomorrow Rebbi will dictait new words. Can you predikt what we will write?',
 fix: [['discribe', 'describe'], ['descripsion', 'description'], ['inscripsion', 'inscription'], ['dicshonary', 'dictionary'], ['dictait', 'dictate'], ['predikt', 'predict']] },
oops: { say: 'Eli spelled subscribe as subscrib. Why is it wrong?', pic: '/pics/ws6-cast-eli.webp', alt: 'Eli',
 wrote: 'We <b>subscrib</b> to a magazine for kids.', opts: ['The root is scribe: it ends in a silent e.', 'Subscribe starts with sup.', 'Subscribe has a k in it.'], right: 0, n: 'e',
 why: 'sub + scribe: <b>subscribe</b>.', pay: 'Keep the root whole!', w: 'subscribe' },
done: { say: 'I can spell dict, scribe and script words!', pic: '/pics/ws6-sc-print.webp', alt: 'The print room: a type case, a press, and three blank plaques on the wall', home: 'Describe your room in 3 sentences. Then spell describe and description.' }
});
