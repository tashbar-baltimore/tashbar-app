/* v2/app/g8-words/ws4.js: Level 8 Word Study, Unit 4 (the words in test directions). Code WS.G8.U04.
   SOURCE: seat WS6 (session_01T5wrckMiz7NRSEWdjMijBZ), the Level 8 skill list (docs/v2-all/pieces/words-678.md); builds on Unit 3.
   The words he meets in every test direction, sorted by their ending: ize (summarize), ate (evaluate), ify (identify). Each one says
   what to do; every sentence tells what you do, so only one word fits. Analyze (yze) and evidence are the heart words.
   Scene: P1, the newsroom assignment board (WS6-2); the scene, its places and the page are in.
   Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-headline.webp', alt: 'The newsroom: five blank headline strips on a cork board',
 places: [ { x: 52, y: 5, w: 14, h: 12, top: true }, { x: 67, y: 5, w: 14, h: 12, top: true }, { x: 82, y: 5, w: 14, h: 12, top: true } ],
 at: { x: 64, y: 20, w: 28 },
 grows: { pieces: ['/pics/ws6-cut-paper.webp'], size: 6, n: 12, path: [[8,93],[55,93],0] } },
build: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
cast: [ { name: 'Eli', pic: '/pics/ws6-cast-eli.webp' } ],
id: 'g8-ws4', skill: 'I can spell the words in test directions.', builds: 'Unit 3: phys, astr and cycl', teams: 'ize|ate|ify',
say: { summarize: 'sum + ma + rize', organize: 'or + gan + ize', emphasize: 'em + pha + size', categorize: 'cat + e + go + rize',
 evaluate: 'e + val + u + ate', demonstrate: 'dem + on + strate', illustrate: 'il + lus + trate', indicate: 'in + di + cate',
 identify: 'i + den + ti + fy', justify: 'jus + ti + fy', clarify: 'clar + i + fy', classify: 'clas + si + fy',
 astronaut: 'as + tro + naut', recycle: 're + cy + cle', consecutive: 'con + sec + u + tive', graduate: 'grad + u + ate' },
groups: [
 { blank: 'ize$', bin: 'ends in ize', tap: 'ize', tapSay: 'Tap the words that end in ize.', words: ['summarize', 'organize', 'emphasize', 'categorize'] },
 { blank: 'ate$', bin: 'ends in ate', tap: 'ate', tapSay: 'Tap the words that end in ate.', words: ['evaluate', 'demonstrate', 'illustrate', 'indicate'] },
 { blank: 'ify$', bin: 'ends in ify', tap: 'ify', tapSay: 'Tap the words that end in ify.', words: ['identify', 'justify', 'clarify', 'classify'] }
],
SENT: {
 summarize: 'To ___ is to tell the main idea in a few words.', organize: 'To ___ your notes is to put them in good order.', emphasize: 'To ___ a word is to make it stand out.', categorize: 'To ___ is to put things into groups.',
 evaluate: 'To ___ is to judge how good something is.', demonstrate: 'To ___ is to show how it works.', illustrate: 'To ___ is to show it with a picture or an example.', indicate: 'To ___ is to point it out.',
 identify: 'To ___ is to find and name it.', justify: 'To ___ your answer is to give a good reason for it.', clarify: 'To ___ is to make it clear.', classify: 'To ___ animals is to sort them by kind.'
},
CLUE: { summarize: 'to tell the main idea in a few words', evaluate: 'to judge how good it is', identify: 'to find and name', justify: 'to give a reason', clarify: 'to make clear', emphasize: 'to make it stand out' },
RHY: [ ['why', ['identify', 'justify'], ['ideal', 'jest']], ['eyes', ['summarize', 'organize'], ['summer', 'organ']], ['late', ['indicate', 'illustrate'], ['index', 'let']] ],
warm: [ ['astronaut', 'The astronaut walked on the moon.'], ['recycle', 'We recycle old newspapers.'] ],
review: [ ['consecutive', 'We won five consecutive games.'], ['graduate', 'My brother will graduate in June.'] ],
heart: [ ['analyze', 'Analyze the chart: look at each part.'], ['evidence', 'Use evidence from the story.'] ],
sortSay: 'Sort by the ending.', sortHint: 'Tap 🔊. Does it end in ize, ate or ify?',
hook: { label: 'Test directions', title: 'Read it. Do it.', pic: '/pics/ws6-sc-headline.webp', alt: 'The newsroom: five blank headline strips on a cork board',
 pair: [ { text: '<b>Summarize</b> the story in two lines.', pic: '/pics/notebook-and-pen.webp', alt: 'A spiral notebook with lined paper and a fountain pen on a wooden desk' },
         { text: '<b>Identify</b> the parts of the microscope.', pic: '/pics/microscope-parts-wide.webp', alt: 'A school microscope with two eyepieces, lenses and a flat black stage' } ],
 point: 'Each word tells you what to do. Spell its ending: ize, ate or ify.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">To ___ is to find and name it.</p>', opts: ['identafy', 'identify'], right: 1, n: 'ify',
 why: 'It ends in ify. <b>identify</b>.', pay: 'identify!' },
teach: [
 { label: 'ize', title: 'Watch me spell <em>summarize</em>.', parts: ['sum', 'ma', 'rize'], notes: ['Sum means the whole.', 'The ending is <b>ize</b>.'], end: 'sum + ma + rize: summarize.' },
 { label: 'ate', title: 'Now <em>evaluate</em>.', parts: ['e', 'val', 'u', 'ate'], notes: ['Inside is <b>value</b>: how good it is.', 'The ending is <b>ate</b>.'], end: 'e + val + u + ate: evaluate.' },
 { label: 'ify', title: 'Now <em>clarify</em>.', parts: ['clar', 'i', 'fy'], notes: ['Inside is <b>clear</b>.', 'The ending is <b>ify</b>: make it clear.'], end: 'clar + i + fy: clarify.' }
],
reteach: { way: 'Do it once, then spell it', teach: [
 { title: 'Do it: <em>summarize</em>.', parts: ['sum', 'ma', 'rize'], notes: ['Three lines: "It rained. The game stopped. We went home."', 'In one line: "Rain stopped the game." You summarized.'], end: 'summarize: ize.' },
 { title: 'Do it: <em>classify</em>.', parts: ['clas', 'si', 'fy'], notes: ['Dog, robin, cat, eagle.', 'Birds: robin, eagle. Animals with fur: dog, cat. You classified.'], end: 'classify: ify.' } ] },
who: { kind: 'who', say: 'How do you spell "demonstrate"? Who\u2019s right?', show: '<p class="spsent">To ___ is to show how it works.</p>',
 opts: [ { name: 'Benny', pic: '/pics/ws6-cast-benny.webp', say: 'demonstrait' }, { name: 'Gavriel', pic: '/pics/ws6-cast-gavriel.webp', say: 'demonstrate' } ], right: 1, c: 'demenstrate',
 why: 'It ends in ate. <b>demonstrate</b>.', pay: 'Gavriel wrote ate!', hint: 'It ends in ate.' },
we3: { w: 'categorize', hint: 'Cat, e, go, then rize.' },
par: { who: 'Eli', pic: '/pics/ws6-sc-headline.webp', alt: 'The newsroom: five blank headline strips on a cork board',
 text: 'Mr. Gross gave us a long assignment. First, sumarize the article. Next, identafy the main idea. Then evaluat the facts. Last, justafy your answer. He said to organise our notes. He will demonstrait how to do it on Monday.',
 fix: [['sumarize', 'summarize'], ['identafy', 'identify'], ['evaluat', 'evaluate'], ['justafy', 'justify'], ['organise', 'organize'], ['demonstrait', 'demonstrate']] },
oops: { say: 'Yoni spelled clarify as clarafy. Why is it wrong?', pic: '/pics/ws6-cast-yoni.webp', alt: 'Yoni',
 wrote: 'Please <b>clarafy</b> the question.', opts: ['Inside is clear: clar, then ify.', 'Clarify ends in ate.', 'Clarify starts with k.'], right: 0, n: 'ify',
 why: 'clar + i + fy: <b>clarify</b>.', pay: 'Clear: clar + ify!', w: 'clarify' },
done: { say: 'I can spell the words in test directions!', pic: '/pics/ws6-sc-headline.webp', alt: 'The newsroom: five blank headline strips on a cork board', home: 'Read the directions on a page of homework. Find one of these words.' }
});
