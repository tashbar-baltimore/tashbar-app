/* v2/app/g4-words/ws2.js: Grade 4 Word Study, Unit 2 (Long a). Code WS.G4.U02.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 2: her skill and words (major rail pale slate eight clay drain face ache they).
   Added (same pattern, until the full list is in): tray, paint, weigh, obey, gate. Our own sentences.
   New rule: long a has many spellings: a_e (face), ai (rail), ay (clay), eigh (eight), ey (they), and a alone at the end of a syllable (ma-jor).
   Builds on: Unit 1 (short vowels); Grade 2 long a. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws2', say: { ache: 'a · ch (here ch says /k/) + silent e (it makes a say its name)' }, skill: 'I can spell long a six ways.', builds: 'Unit 1: short vowels; Level 2 Unit 11: long a', teams: 'eigh|ai|ay|ey',
groups: [
 { blank: 'a(?<k>[^aeiou]+)e$', bin: 'a_e', tap: 'a and silent e', words: ['pale', 'slate', 'face', 'ache', 'gate'] },
 { blank: 'ai|ay', bin: 'ai, ay', tap: 'ai or ay', words: ['rail', 'drain', 'paint', 'clay', 'tray'] },
 { blank: 'eigh|ey$|a(?=j)', bin: 'eigh, ey, a', tap: 'eigh, ey, or a', words: ['eight', 'weigh', 'they', 'obey', 'major'] }
],
cue: { 'eight': 'a number', 'gate': 'in a fence', 'pale': 'not bright', 'weigh': 'on a scale' },
SENT: {
 pale: 'He looked ___ when he was sick.', slate: 'The roof is made of gray ___.', face: 'Wash your ___ and hands.', ache: 'My legs ___ after the long hike.', gate: 'Close the ___ so the dog stays in.',
 rail: 'Hold the ___ on the stairs.', drain: 'The water went down the ___.', paint: 'We will ___ the fence white.', clay: 'Yosef made a cup from ___.', tray: 'Ima put the challah on a ___.',
 eight: 'Chanukah has ___ nights.', weigh: 'Let’s ___ the apples on the scale.', they: 'The boys said ___ would help.', obey: 'We ___ the rules of the game.', major: 'Pesach is a ___ Yom Tov.'
},
CLUE: { slate: 'a flat gray stone', ache: 'a dull pain', drain: 'a pipe that takes water away', weigh: 'to find how heavy something is', obey: 'to do what you are told', major: 'big and important', rail: 'a bar you hold on to', pale: 'light in color, not bright' },
RHY: [ ['tail', ['rail', 'mail'], ['real', 'reef']], ['play', ['clay', 'tray'], ['plate', 'pail']], ['date', ['slate', 'gate'], ['dot', 'face']], ['main', ['drain', 'chain'], ['dream', 'pale']], ['race', ['face', 'place'], ['rice', 'ache']] ],
warm: [ ['build', 'Let’s build a sukkah.'], ['gym', 'We play ball in the gym.'] ],
review: [ ['wealth', 'Torah is worth more than wealth.'], ['shelf', 'Put it on the shelf.'] ],
heart: [ ['great', 'What a great day!'], ['straight', 'Stand up straight.'], ['break', 'Don’t break the cup.'] ],
sortSay: 'Sort by the long a spelling.', sortHint: 'Tap 🔊. Is it a_e, ai, ay, eigh, ey or just a?',
/* THE SCENE (WS4, order WS4-1 #2, arrived 2026-12-21): the yeshiva office. He puts each word in the top cubby of its long a spelling and writes each word on the brass plates of the bottom row. What grows: the pictures of the words come in. */
scene: { pic: '/pics/ws4-sc-mail-cubbies.webp', alt: 'A yeshiva office: a rebbe with envelopes and a boy by six empty mail cubbies',
 places: [ { x: 50.5, y: 22, w: 17, h: 22 }, { x: 69.5, y: 22, w: 17, h: 22 }, { x: 88, y: 22, w: 17, h: 22 } ],
 at: { x: 69, y: 50, w: 52 },
 grows: { pieces: ['/pics/ws-w-gate.webp', '/pics/ws-w-rail.webp', '/pics/ws-w-clay.webp', '/pics/ws-w-tray.webp'], size: 7, n: 10, path: [[34, 92], [58, 92], 0] } },
today: 'Long a has many spellings.',
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Binyamin', pic: '/pics/core-c45-cast-binyamin.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' }, { name: 'Dovid', pic: '/pics/ws4-pose-dovid-cheer.webp' } ],
hook: { label: 'Eight cars', title: 'Long a, many ways.', pic: '/pics/ws4-sc-mail-cubbies.webp', alt: 'A rebbe and a boy by six empty mail cubbies',
 pair: [ { text: 'The train had <b>eight</b> cars.', pic: '/pics/ws-w-train.webp', alt: 'A red steam train engine' },
         { text: 'Hold on to the <b>rail</b>.', pic: '/pics/ws-w-rail.webp', alt: 'A wooden stair rail along a few steps' } ],
 point: 'Eight and rail both say long a. Long a can be spelled eigh, ai, ay or a_e.' },
hookb: { kind: 'pick', say: 'Which word says long a?', show: '<p class="spsent">Long a says its name: a, like <b>day</b>.</p>', opts: ['they', 'then'], right: 0, n: 'they',
 why: '<b>They</b>: th · ey. Here ey says long a.', pay: 'The team ey can say long a!' },
teach: [
 { label: 'a_e', title: 'Watch me spell <em>gate</em>.', parts: ['g', 'a', 't', 'e'], notes: ['/g/. Write <b>g</b>.', 'Long a. Write <b>a</b>.', '/t/. Write <b>t</b>.', 'Add a silent <b>e</b>. It makes a say its name.'], end: 'a, then t, then silent e: gate.', we: { w: 'slate', hint: 'a, then silent e at the end.' } },
 { label: 'ai', title: 'Now <em>drain</em>.', parts: ['d', 'r', 'ai', 'n'], notes: ['/d/. Write <b>d</b>.', '/r/. Write <b>r</b>.', 'Long a in the middle. Here it is <b>ai</b>.', '/n/. Write <b>n</b>.'], end: 'The team ai is often in the middle of a word: drain.', we: { w: 'paint', hint: 'Long a in the middle: ai.' } },
 { label: 'ay', title: 'Now <em>clay</em>.', parts: ['c', 'l', 'ay'], notes: ['/k/. Write <b>c</b>.', '/l/. Write <b>l</b>.', 'Long a at the end. Here it is <b>ay</b>.'], end: 'The ay is often at the end of a word: clay.', we: { w: 'tray', hint: 'Long a at the end: ay.' } },
 { label: 'eigh', title: 'Now <em>eight</em>.', parts: ['eigh', 't'], notes: ['Long a, spelled <b>eigh</b>. Four letters, one sound!', '/t/. Write <b>t</b>.'], end: 'eigh says long a: eight, weigh. So does ey: they. In ma-jor, just a.', we: { w: 'weigh', hint: 'Long a here is eigh, like eight.' } }
],
who: { kind: 'who', say: 'How do you spell "tray"? Who’s right?', show: '<p class="spsent">Ima put the challah on a ___.</p>',
 opts: [ { name: 'Avrumi', pic: '/pics/core-c45-cast-avrumi.webp', say: 'trai' }, { name: 'Yehuda', pic: '/pics/core-c45-cast-yehuda.webp', say: 'tray' } ], right: 1, c: 'trae',
 why: 'In tray, long a is at the <b>end</b>, so it is ay: <b>tray</b>.', pay: 'Yehuda put ay at the end!', hint: 'Where is the long a? At the end.' },
we3: { w: 'paint', hint: 'Here long a in the middle is ai.' },
par: { who: 'Tzvi Hirsch', pic: '/pics/b-and-o-steam-locomotive.webp', alt: 'An old steam train',
 text: 'We went to see an old trayn. It had aight cars. I held the rayl and climbed up. My face was paile with fear, but thay said it was safe. Abba helped me waigh a big bag of coal.',
 fix: [['trayn', 'train'], ['aight', 'eight'], ['rayl', 'rail'], ['paile', 'pale'], ['thay', 'they'], ['waigh', 'weigh']] },
oops: { say: 'Binyamin spelled clay as clai. Why is it wrong?', pic: '/pics/core-c45-cast-binyamin.webp', alt: 'Binyamin',
 wrote: 'Yosef made a cup from <b>clai</b>.', opts: ['ai almost never ends a word. Here it is ay.', 'clay needs a silent e.', 'clay is spelled with eigh.'], right: 0, n: 'ay',
 why: 'The team ai almost never ends a word. <b>Clay</b> ends with ay.', pay: 'It is ay at the end!', w: 'clay' },
done: { say: 'I can spell long a six ways!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one. Say which long a spelling it has.' }
});
