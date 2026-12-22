/* v2/app/g4-words/ws7.js: Grade 4 Word Study, Unit 7 (Digraphs). Code WS.G4.U07.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 7: her skill and words (thirty choose pitcher snatch whirl width touch kitchen stretching bring).
   Added (same pattern, until the full list is in): stretch (for stretching), chair, reach, whisper. Our own sentences.
   New rule: two letters, one sound: th, wh, ng, ch. After a short vowel, /ch/ is spelled tch (kitchen, snatch); after a long vowel, two
   vowels or a consonant it is ch (reach, choose). Builds on: Unit 6 (prefixes); Grade 2 digraphs. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws7', skill: 'I can spell th, wh, ng, ch and tch.', builds: 'Level 2 Unit 9: ch, tch, sh, th, ph, ng and wh', teams: 'oo|ou|ea|ir|ai|er',
groups: [
 { blank: 'th|wh|ng', bin: 'th, wh, ng', tap: 'th, wh or ng', words: ['thirty', 'width', 'whirl', 'whisper', 'bring'] },
 { blank: 'ch', bin: 'ch', tap: 'ch (no t)', words: ['choose', 'chair', 'touch', 'reach'] },
 { blank: 'tch', bin: 'tch', tap: 'tch', words: ['pitcher', 'snatch', 'kitchen', 'stretch'] }
],
SENT: {
 thirty: 'A month has about ___ days.', width: 'Measure the ___ of the table.', whirl: 'The leaves ___ in the wind.', whisper: 'Please ___ in the library.', bring: 'Please ___ your Chumash to class.',
 choose: 'You may ___ one prize.', chair: 'Sit down on the ___.', touch: 'Don\u2019t ___ the hot pot!', reach: 'I can\u2019t ___ the top shelf.',
 pitcher: 'Ima filled the ___ with juice.', snatch: 'Don\u2019t ___ the ball from him.', kitchen: 'We bake challah in the ___.', stretch: 'Let\u2019s ___ before we run.'
},
CLUE: { width: 'how wide something is', whirl: 'to spin fast', pitcher: 'a jug for pouring', snatch: 'to grab fast', whisper: 'to talk very softly', thirty: 'the number 30' },
RHY: [ ['catch', ['snatch', 'match'], ['much', 'bring']], ['sing', ['bring', 'ring'], ['sang', 'touch']], ['hair', ['chair', 'pair'], ['her', 'width']], ['teach', ['reach', 'peach'], ['torch', 'thirty']], ['much', ['touch', 'such'], ['match', 'whirl']] ],
warm: [ ['unlock', 'Abba will unlock the shul.'], ['refill', 'Refill my cup, please.'] ],
review: [ ['scratch', 'The cat can scratch you.'], ['sheet', 'Take a clean sheet.'] ],
heart: [ ['which', 'Which one is yours?'], ['enough', 'We have enough food.'], ['laugh', 'That joke made me laugh.'] ],
sortSay: 'Sort by the letters that make one sound.', sortHint: 'One short vowel letter, then /ch/? Usually tch.',
/* THE SCENE (WS4, order WS4-1 #7, arrived 2026-12-21): the bakery kitchen on Friday. He puts each word on the recipe card of its spelling and writes each word on the table. What grows: the pictures of the words come in. */
scene: { pic: '/pics/ws4-sc-bakery-kitchen.webp', alt: 'A bakery kitchen: a baker and a boy in an apron by a board with four blank recipe cards',
 places: [ { x: 62, y: 17, w: 18, h: 20 }, { x: 82.5, y: 17, w: 18, h: 20 }, { x: 62, y: 40, w: 18, h: 20 } ],
 at: { x: 58, y: 82, w: 40 },
 grows: { pieces: ['/pics/ws-w-chair.webp', '/pics/ws-w-pitcher.webp', '/pics/ws-w-kitchen.webp', '/pics/ws-w-kettle.webp'], size: 7, n: 10, path: [[3, 96], [30, 96], 0] } },
today: 'Spell th, wh, ng, ch and tch.',
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Binyamin', pic: '/pics/core-c45-cast-binyamin.webp' }, { name: 'Dovid', pic: '/pics/ws4-pose-dovid-cheer.webp' } ],
hook: { label: 'Challah day', title: 'Two ways to spell /ch/.', pic: '/pics/ws4-sc-bakery-kitchen.webp', alt: 'A baker and a boy in a bakery kitchen',
 pair: [ { text: 'Avrumi baked in the <b>kitchen</b>.', pic: '/pics/ws-w-kitchen.webp', alt: 'A cozy kitchen with a stove and table, no people' },
         { text: 'The <b>torch</b> is bright.', pic: '/pics/ws-w-torch.webp', alt: 'A burning wooden torch' } ],
 point: 'Right after a short vowel, /ch/ is often tch: kitchen. After a letter like r, it is ch: torch.' },
hookb: { kind: 'pick', say: 'Which word ends with tch?', show: '<p class="spsent">We often write tch right after a short vowel.</p>', opts: ['snatch', 'reach'], right: 0, n: 'snatch',
 why: '<b>Snatch</b>: short a, then tch.', pay: 'Short vowel, then tch!' },
teach: [
 { label: 'tch', title: 'Watch me spell <em>kitchen</em>.', parts: ['k', 'i', 'tch', 'e', 'n'], notes: ['/k/. Write <b>k</b>.', 'Short i. Write <b>i</b>.', '/ch/ right after a short vowel. Usually <b>tch</b>.', 'Then e. Write <b>e</b>.', '/n/. Write <b>n</b>.'], end: 'Short vowel, then tch: kitchen.', we: { w: 'snatch', hint: 'Short a, then tch.' } },
 { label: 'ch', title: 'Now <em>reach</em>.', parts: ['r', 'ea', 'ch'], notes: ['/r/. Write <b>r</b>.', 'Long e. Write <b>ea</b>.', '/ch/ after ea. Write just <b>ch</b>.'], end: 'After a long vowel, or two vowel letters like ea or ou, just ch: reach, touch.', we: { w: 'choose', hint: 'ch at the start. No t.' } },
 { label: 'wh, th', title: 'Now <em>width</em>.', parts: ['w', 'i', 'd', 'th'], notes: ['/w/. Write <b>w</b>.', 'Short i. Write <b>i</b>.', '/d/. Write <b>d</b>. Don\u2019t skip it!', '/th/. Two letters, one sound. Write <b>th</b>.'], end: 'Spell it w, i, d, th: width. Don\u2019t skip the d!', we: { w: 'thirty', hint: 'Start with th.' } }
],
who: { kind: 'who', say: 'How do you spell "pitcher"? Who\u2019s right?', show: '<p class="spsent">Ima filled the ___ with juice.</p>',
 opts: [ { name: 'Yehuda', pic: '/pics/core-c45-cast-yehuda.webp', say: 'picher' }, { name: 'Tzvi Hirsch', pic: '/pics/core-c45-cast-tzvi.webp', say: 'pitcher' } ], right: 1, c: 'pitchur',
 why: 'Short i, then /ch/: <b>tch</b>. <b>Pitcher</b>.', pay: 'Tzvi Hirsch used tch!', hint: 'Is the vowel before /ch/ short?' },
we3: { w: 'choose', hint: 'Spell it: ch, then oo, then s and silent e.' },
par: { who: 'Avrumi', pic: '/pics/core-math-meas0404-today.webp', alt: 'A boy kneads challah dough',
 text: 'On Friday I bake in the kichen. I bring a big picher of water. I reech for the flour. I strech the dough. Zeidy says, \u201cDon\u2019t tuch the oven!\u201d We make thurty rolls.',
 fix: [['kichen', 'kitchen'], ['picher', 'pitcher'], ['reech', 'reach'], ['strech', 'stretch'], ['tuch', 'touch'], ['thurty', 'thirty']] },
oops: { say: 'Dovid spelled reach as reatch. Why is it wrong?', pic: '/pics/core-c45-cast-dovid.webp', alt: 'Dovid',
 wrote: 'I can\u2019t <b>reatch</b> the top shelf.', opts: ['After a long vowel, /ch/ is just ch.', 'Reach is spelled with ee.', 'Reach ends with sh.'], right: 0, n: 'ch',
 why: 'The team ea is a long vowel, so just ch: <b>reach</b>.', pay: 'Long vowel, then ch!', w: 'reach' },
done: { say: 'I spell th, wh, ng, ch, tch!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
