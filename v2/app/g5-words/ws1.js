/* v2/app/g5-words/ws1.js: Grade 5 Word Study, Unit 1 (Short vowels). Code WS.G5.U01.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 1: her skill and all 20 words (jut nick tenth shrug stuff sense damp cot fling notch gush scan batch rough stump tough laugh guess lead dove); review words past dock plum.
   New rule: a short vowel is most often one vowel letter in a closed syllable (stump, batch). Some short vowels hide in other spellings:
   ou in rough and tough, au in laugh, ue in guess, ea in lead (the metal), o_e in dove (the bird). Builds on: Grade 4 Unit 1. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws1', skill: 'I can spell short vowels, even tricky ones.', builds: 'Level 4 Unit 1: short vowels', teams: 'ough|augh|ue|ea|tch|ck|sh|ng|th|ff|ss',
scene: { pic: '/pics/ws3-u01-hardware.webp', alt: 'A hardware store: a wall of empty wooden bins with blank tags above a long counter; two boys',
 /* S1-FIX 2026-12-22: library scene (art rule a) while order WS5-1 never came: each pile goes into its own bin; he spells each word on the counter; a piece is added with each first-try right answer */
 places: [{ x: 22, y: 20, w: 13, h: 15 }, { x: 45, y: 20, w: 13, h: 15 }, { x: 67, y: 20, w: 13, h: 15 }],
 at: { x: 38, y: 80, w: 50 },
 grows: { pieces: ['/pics/ws-w-stump.webp', '/pics/ws-w-wood.webp'], size: 7, n: 8, path: [[14,58],[66,58],0] } },
say: { does: 'd · oe · s (oe says short u)', rough: 'r · ou · gh (ou says short u, gh says /f/)', tough: 't · ou · gh (ou says short u, gh says /f/)', laugh: 'l · au · gh (au says short a, gh says /f/)', guess: 'g · ue · ss (u is silent, e is short)',
 lead: 'l · ea · d (ea says short e, like the metal)', dove: 'd · o · v · e (o says short u; no word ends in v)', sense: 's · e · n · s · e (the e at the end is silent)',
 happily: 'happy: y to i, + ly', unkind: 'un + kind', carefully: 'care + ful + ly' },
cue: { lead: 'the metal', dove: 'the bird' },
groups: [
 { blank: 'ou|u|o', bin: 'short u', tap: 'short u', words: ['jut', 'shrug', 'stuff', 'gush', 'stump', 'rough', 'tough', 'dove'] },
 { blank: 'au|ue|ea|a|e', bin: 'short a or e', tap: 'short a or e', words: ['tenth', 'sense', 'damp', 'scan', 'batch', 'laugh', 'guess', 'lead'] },
 { blank: 'i|o', bin: 'short i or o', tap: 'short i or o', words: ['nick', 'cot', 'fling', 'notch'] }
],
SENT: {
 jut: 'The rocks ___ out over the water.', shrug: 'Don’t just ___. Answer the question.', stuff: 'Pack your ___ for camp: shirts, socks and hats.', gush: 'Water began to ___ from the pipe.', stump: 'We sat on an old tree ___.', rough: 'The bark feels ___.', tough: 'The meat was ___ to chew.', dove: 'A white ___ landed on the roof.',
 tenth: 'Today is my ___ day of camp.', sense: 'That answer makes ___.', damp: 'My socks are still ___.', scan: 'Quickly ___ the page for the answer.', batch: 'Ima baked a ___ of cookies.', laugh: 'His joke made us ___.', guess: 'Can you ___ the number?', lead: 'A pencil has ___ inside.',
 nick: 'I got a ___ on my finger from a paper edge.', cot: 'I slept on a ___ at camp.', fling: 'Don’t ___ your coat on the floor.', notch: 'Cut a ___ in the stick.'
},
CLUE: { jut: 'to stick out', nick: 'a small cut', notch: 'a V-shaped cut', gush: 'to pour out fast', scan: 'to look over quickly', batch: 'a group made at one time', cot: 'a small folding bed', fling: 'to throw hard' },
RHY: [ ['stuff', ['rough', 'tough'], ['staff', 'dove']], ['dress', ['guess', 'mess'], ['dose', 'notch']], ['love', ['dove', 'glove'], ['live', 'stump']], ['half', ['laugh', 'calf'], ['huff', 'sense']], ['hatch', ['batch', 'scratch'], ['hitch', 'shrug']] ],
warm: [ ['happily', 'The boys played happily.'], ['unkind', 'Teasing is unkind.'] ],
review: [ ['past', 'We walked past the shul.'], ['dock', 'The boat is at the dock.'] ],
heart: [ ['said', 'Abba said yes.'], ['friend', 'He is my friend.'], ['does', 'He does his homework.'] ],
sortSay: 'Sort by the vowel sound.', sortHint: 'Say it. Listen to the vowel, not the letters.',
hook: { label: 'Firewood', title: 'Short u, two ways.', pic: '/pics/axe-splitting-wood.webp', alt: 'An axe blade pushed into a log of wood',
 pair: [ { text: 'Zeidy sat on a <b>stump</b>.', pic: '/pics/ws-w-stump.webp', alt: 'A tree stump' },
         { text: 'He split a <b>tough</b> log.', pic: '/pics/axe-splitting-wood.webp', alt: 'An axe blade pushed into a log of wood' } ],
 point: 'Stump and tough both say short u. Short u can be spelled u or ou.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">His joke made us ___.</p>', opts: ['laff', 'laugh'], right: 1, n: 'laugh',
 why: 'Short a, then /f/: <b>laugh</b>. A tricky one!', pay: 'It is au, then gh!' },
teach: [
 { label: 'short u', title: 'Watch me spell <em>stump</em>.', we: { w: 'shrug', hint: 'Short u, one letter: u.' }, parts: ['s', 't', 'u', 'm', 'p'], notes: ['/s/. Write <b>s</b>.', '/t/. Write <b>t</b>.', 'Short u. One letter: <b>u</b>.', '/m/. Write <b>m</b>.', '/p/. Write <b>p</b>.'], end: 'Most short vowels: one letter. Stump.' },
 { label: 'tricky', title: 'Now <em>tough</em>.', we: { w: 'rough', hint: 'ough, like tough.' }, parts: ['t', 'ou', 'gh'], notes: ['/t/. Write <b>t</b>.', 'Short u. Here it is <b>ou</b>.', '/f/. Here it is <b>gh</b>.'], end: 'Tough, like rough: ough.' },
 { label: 'tricky', title: 'Now <em>guess</em>.', parts: ['g', 'u', 'e', 'ss'], notes: ['/g/. Write <b>g</b>.', 'A silent <b>u</b> keeps the g hard.', 'Short e. Write <b>e</b>.', '/s/ at the end, after a short vowel. Here it is <b>ss</b>.'], end: 'Spell it g, silent u, e, ss: guess. (Bus and yes use one s.)', we: { w: 'guess', hint: 'A silent u keeps the g hard. Then e, then ss.' } }
],
who: { kind: 'who', say: 'How do you spell "batch"? Who’s right?', show: '<p class="spsent">Ima baked a ___ of cookies.</p>',
 opts: [ { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'bach' }, { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'batch' } ], right: 1, c: 'bacth',
 why: 'Short a, then /ch/: <b>tch</b>. <b>Batch</b>.', pay: 'Naftali used tch!', hint: 'Short vowel, then /ch/?' },
we3: { w: 'tenth', hint: 'Spell it: t, e, n, th.' },
par: { who: 'Yehuda', pic: '/pics/axe-splitting-wood.webp', alt: 'An axe in a log',
 text: 'On the tenth day of camp we chopped wood. The logs were ruff. I sat on a stumpp. My hands got dammp. We made a bach of cookies. I started to laff. It was a tuff day, but fun.',
 fix: [['ruff', 'rough'], ['stumpp', 'stump'], ['dammp', 'damp'], ['bach', 'batch'], ['laff', 'laugh'], ['tuff', 'tough']] },
oops: { say: 'Dovid spelled guess as gess. Why is it wrong?', pic: '/pics/core-f-cast-dovid.webp', alt: 'Dovid',
 wrote: 'Can you <b>gess</b> the number?', opts: ['Guess has a silent u after g.', 'Guess has a long e.', 'Guess ends with ce.'], right: 0, n: 'gu',
 why: 'It is g, then a silent u: <b>guess</b>, like guest.', pay: 'Silent u!', w: 'guess' },
done: { say: 'I can spell short vowels!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
