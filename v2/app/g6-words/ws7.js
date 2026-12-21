/* v2/app/g6-words/ws7.js: Level 6 Word Study, Unit 7 (Latin roots vert, vers and pend). Code WS.G6.U07.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 6 (Latin roots).
   New rule: vert and vers = turn; pend = hang. Each keeps its spelling. The sort hides each root and what follows it:
   con? can be convert or conversation, in? invert or independent, so he must hear it. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-bindery.webp', alt: 'The bindery: bundles of papers with blank tags and a cork board',
 places: [ { x: 64, y: 2, w: 12.5, h: 12, top: true }, { x: 77.5, y: 2, w: 12.5, h: 12, top: true }, { x: 91, y: 2, w: 12.5, h: 12, top: true } ],
 at: { x: 53, y: 62, w: 18 },
 grows: { pieces: ['/pics/ws6-cut-paper.webp'], size: 6, n: 12, path: [[4,97],[40,97],0] } },
cast: [ { name: 'Benny', pic: '/pics/ws6-cast-benny.webp' } ],
build: true,
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
todayPair: true,
id: 'g6-ws7', skill: 'I can spell words with the Latin roots vert, vers and pend.', builds: 'Unit 6: Latin roots ject, duct and duce', teams: 'vert|vers|pend|tion|ion',
say: { convert: 'con + vert', invert: 'in + vert', vertical: 'vert + i + cal', divert: 'di + vert', advertise: 'ad + vert + ise',
 reverse: 're + vers + e', universe: 'uni + vers + e', version: 'vers + ion', anniversary: 'anni + vers + ary', conversation: 'con + vers + a + tion',
 depend: 'de + pend', pendulum: 'pend + u + lum', suspend: 'sus + pend', independent: 'in + de + pend + ent',
 project: 'pro + ject', produce: 'pro + duce', visible: 'vis + ible', geography: 'geo + graph + y' },
groups: [
 { blank: 'vert', bin: 'vert: turn', tap: 'vert (turn)', tapSay: 'Tap the words spelled with vert.', words: ['convert', 'invert', 'vertical', 'divert', 'advertise'] },
 { blank: 'vers', bin: 'vers: turn', tap: 'vers (turn)', tapSay: 'Tap the words spelled with vers.', words: ['reverse', 'universe', 'version', 'anniversary', 'conversation'] },
 { blank: 'pend', bin: 'pend: hang', tap: 'pend (hang)', tapSay: 'Tap the words with pend. Pend means hang.', words: ['depend', 'pendulum', 'suspend', 'independent'] }
],
SENT: {
 convert: 'We can ___ inches to feet.', invert: 'Please ___ the cup on the rack so it can dry.', vertical: 'A tall pole stands in a ___ line.', divert: 'The police had to ___ the cars around the crash.', advertise: 'The store will ___ its sale in the paper.',
 reverse: 'Abba put the car in ___ to back out.', universe: 'Hashem created the whole ___.', version: 'This is a new ___ of the old song.', anniversary: 'Bubby and Zeidy had their 50th ___.', conversation: 'I had a long ___ with my friend.',
 depend: 'You can ___ on me to help.', pendulum: 'The ___ of the old clock swung back and forth.', suspend: 'They will ___ the lamp from the ceiling.', independent: 'He is ___: he can do it on his own.'
},
CLUE: { pendulum: 'a weight that swings in a tall clock', universe: 'everything in space', anniversary: 'the same date each year that something happened', vertical: 'straight up and down', invert: 'to turn upside down', suspend: 'to hang from above' },
RHY: [ ['hurt', ['convert', 'invert'], ['heart', 'version']], ['purse', ['reverse', 'verse'], ['pass', 'depend']], ['friend', ['depend', 'suspend'], ['fried', 'vertical']] ],
warm: [ ['project', 'Our science project is about magnets.'], ['produce', 'Our garden will produce tomatoes.'] ],
review: [ ['visible', 'The stars are visible tonight.'], ['geography', 'We find rivers on a map in geography.'] ],
heart: [ ['beautiful', 'The sky is beautiful tonight.'], ['enough', 'We have enough chairs.'] ],
sortSay: 'Sort by the root.', sortHint: 'Tap 🔊. Do you hear vert, vers or pend?',
hook: { label: 'Turn and hang', title: 'Roots that move.', pic: '/pics/ws6-sc-bindery.webp', alt: 'The bindery: bundles of papers with blank tags and a cork board',
 pair: [ { text: 'The lamp is <b>suspended</b> from the ceiling.', pic: '/pics/ws6-sc-print.webp', alt: 'A lamp hangs over the boys in the print room' },
         { text: 'The stars turn in the <b>universe</b>.', pic: '/pics/milky-way-night-sky.webp', alt: 'A night sky full of stars' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Abba put the car in ___ to back out.</p>', opts: ['reverce', 'reverse'], right: 1, n: 'reverse',
 why: 're + verse: <b>reverse</b>.', pay: 'reverse!' },
teach: [
 { label: 'vert', title: 'Watch me spell <em>convert</em>.', parts: ['con', 'vert'], notes: ['First part: <b>con</b>, with.', 'Root: <b>vert</b>, turn. It ends in t.'], end: 'con + vert: convert. Turn it into something new.', we: { w: 'invert', hint: 'Like convert: in, then vert.' } },
 { label: 'vers', title: 'Now <em>reverse</em>.', parts: ['re', 'verse'], notes: ['First part: <b>re</b>, back.', 'Root: <b>vers</b>, turn, then a silent e.'], end: 're + verse: reverse. Turn back.', we: { w: 'universe', hint: 'Like reverse: uni, then verse.' } },
 { label: 'pend', title: 'Now <em>suspend</em>.', parts: ['sus', 'pend'], notes: ['First part: <b>sus</b>, under.', 'Root: <b>pend</b>, hang. It ends in d.'], end: 'sus + pend: suspend. Hang it up.', we: { w: 'depend', hint: 'Like suspend: de, then pend.' } }
],
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">Bubby and Zeidy had their 50th ___.</p>',
 opts: [ { name: 'Gavriel', pic: '/pics/ws6-cast-gavriel.webp', say: 'aniversary' }, { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp', say: 'anniversary' } ], right: 1, c: 'anniversery',
 why: 'anni + vers + ary: two n’s, then the root vers. <b>Anniversary</b>.', pay: 'Yoni found the root!', hint: 'Anni has two n’s.' },
we3: { w: 'pendulum', hint: 'It is pend, then u, then lum.' },
par: { who: 'Shloime', pic: '/pics/round-wall-clock-white.webp', alt: 'A round wall clock with a white face, the numbers 1 to 12, and black hands',
 text: 'For Bubby and Zeidy’s aniversary, we made a clock. Its pendelum swings back and forth. Zeidy hung it so it stands vertikal. We had a long conversashun at dinner. Zeidy said, “I depened on you boys.” We sang a new verzion of an old song.',
 fix: [['aniversary', 'anniversary'], ['pendelum', 'pendulum'], ['vertikal', 'vertical'], ['conversashun', 'conversation'], ['depened', 'depend'], ['verzion', 'version']] },
oops: { say: 'Akiva spelled universe as univers. Why is it wrong?', pic: '/pics/ws6-cast-akiva.webp', alt: 'Akiva',
 wrote: 'Hashem created the whole <b>univers</b>.', opts: ['At the end of a word, vers is spelled verse.', 'Vers needs a double s: universs.', 'The root is vert: univert.'], right: 0, n: 'e',
 why: 'uni + verse: <b>universe</b>.', pay: 'Keep the root whole!', w: 'universe' },
done: { say: 'I can spell vert, vers and pend words!', pic: '/pics/ws6-sc-bindery.webp', alt: 'The bindery: bundles of papers with blank tags and a cork board', home: 'Find something vertical and something that hangs. Spell vertical and suspend.' }
});
