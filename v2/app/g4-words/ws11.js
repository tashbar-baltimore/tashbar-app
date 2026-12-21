/* v2/app/g4-words/ws11.js: Grade 4 Word Study, Unit 11 (r-controlled er, ir, ur). Code WS.G4.U11.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 11: her skill and words (herb worse shirt curl turkey).
   Added (same pattern, until the full list is in): fern, clerk, perch, first, bird, dirt, turn, nurse, purple. Our own sentences.
   New rule: er, ir and ur all say /er/. No rule tells which one, so we learn each word by its look; after w, or also says /er/ (worse).
   Builds on: Unit 9 (ar and or). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws11', skill: 'I can spell words with er, ir and ur.', builds: 'Unit 9: ar and or', teams: 'er|ir|ur|or|ey|le|ea',
say: { clerk: 'c \u00b7 l \u00b7 er \u00b7 k', worse: 'w · or (here or says /er/: learn it by heart) · s · e' },
groups: [
 { blank: 'er', bin: 'er', tap: 'er', words: ['herb', 'fern', 'clerk', 'perch'] },
 { blank: 'ir', bin: 'ir', tap: 'ir', words: ['shirt', 'first', 'bird', 'dirt'] },
 { blank: 'ur', bin: 'ur', tap: 'ur', words: ['curl', 'turkey', 'turn', 'nurse', 'purple'] }
],
SENT: {
 herb: 'Mint is an ___ that smells fresh.', fern: 'A green ___ grows in the shade.', clerk: 'The ___ put our milk in a bag.', perch: 'The bird sat on its ___, a little bar.',
 shirt: 'Put on a clean white ___ for Shabbos.', first: 'Who is number one? Who is ___?', bird: 'A little ___ sang outside.', dirt: 'Wipe the ___ off your shoes.',
 curl: 'The cat likes to ___ up on the rug.', turkey: 'We had ___ for the Shabbos meal.', turn: 'It is your ___ to read.', nurse: 'The ___ checked my arm.', purple: 'Grapes can be ___ or green.'
},
CLUE: { herb: 'a plant used to give food taste', perch: 'a bar where a bird sits', clerk: 'a worker at a store counter', fern: 'a plant with soft, feathery leaves', curl: 'to roll up into a ball', first: 'number one in line' },
RHY: [ ['shirt', ['dirt', 'hurt'], ['short', 'fern']], ['burn', ['turn', 'fern'], ['barn', 'herb']], ['word', ['bird', 'third'], ['ward', 'curl']], ['purse', ['nurse', 'worse'], ['pass', 'perch']], ['girl', ['curl', 'swirl'], ['goal', 'first']] ],
warm: [ ['carpet', 'Wipe your feet on the carpet.'], ['morning', 'We daven in the morning.'] ],
review: [ ['wonderful', 'What a wonderful day!'], ['kitchen', 'Bring it to the kitchen.'] ],
heart: [ ['worse', 'The rain got worse.'], ['word', 'Read the first word.'], ['work', 'I finished my work.'] ],
sortSay: 'Sort by er, ir or ur.', sortHint: 'Tap 🔊. How does it look: er, ir or ur?',
/* THE SCENE (WS4, order WS4-1 #11, arrived 2026-12-21): Zeidy's garden. He puts each word in the pot of its spelling (er, ir, ur) and writes each word above the fern. What grows: the pictures of the words come in. */
scene: { pic: '/pics/ws4-sc-zeidy-garden.webp', alt: 'A garden: a boy and his grandfather kneel by three clay pots of soil',
 places: [ { x: 27, y: 74, w: 22, h: 24 }, { x: 52, y: 74, w: 22, h: 24 }, { x: 78, y: 74, w: 22, h: 24 } ],
 at: { x: 80, y: 32, w: 30 },
 grows: { pieces: ['/pics/ws-w-fern.webp', '/pics/ws-w-shirt.webp', '/pics/ws-w-bird.webp', '/pics/ws-w-turkey.webp'], size: 7, n: 10, path: [[62, 7], [96, 7], 0] } },
today: 'One sound: er, ir or ur.',
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Yehuda', pic: '/pics/ws4-pose-yehuda-think.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' }, { name: 'Dovid', pic: '/pics/ws4-pose-dovid-cheer.webp' } ],
hook: { label: 'The garden', title: 'One sound, three spellings.', pic: '/pics/ws4-sc-zeidy-garden.webp', alt: 'A boy and his grandfather by three clay pots',
 pair: [ { text: 'A <b>fern</b> grows in the shade.', pic: '/pics/ws-w-fern.webp', alt: 'A green fern' },
         { text: 'He got dirt on his <b>shirt</b>.', pic: '/pics/ws-w-shirt.webp', alt: 'A boy\'s white button shirt' } ],
 point: 'Fern has er. Shirt has ir. Both say /er/, so learn which one each word uses.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">A little ___ sang outside.</p>', opts: ['bird', 'burd'], right: 0, n: 'bird',
 why: '<b>Bird</b> is spelled with ir. Picture it!', pay: 'Bird, with ir!' },
teach: [
 { label: 'er', title: 'Watch me spell <em>fern</em>.', parts: ['f', 'er', 'n'], notes: ['/f/. Write <b>f</b>.', '/er/. In fern it is <b>er</b>.', '/n/. Write <b>n</b>.'], end: 'Fern: f, er, n.', we: { w: 'perch', hint: 'er, like fern.' } },
 { label: 'ir', title: 'Now <em>shirt</em>.', parts: ['sh', 'ir', 't'], notes: ['/sh/. Write <b>sh</b>.', '/er/. In shirt it is <b>ir</b>.', '/t/. Write <b>t</b>.'], end: 'Shirt: sh, ir, t.', we: { w: 'first', hint: 'ir, like shirt.' } },
 { label: 'ur', title: 'Now <em>turkey</em>.', parts: ['t', 'ur', 'k', 'ey'], notes: ['/t/. Write <b>t</b>.', '/er/. In turkey it is <b>ur</b>.', '/k/. Write <b>k</b>.', 'Long e at the end. Write <b>ey</b>.'], end: 'tur · key: turkey.', we: { w: 'nurse', hint: 'ur, like turkey.' } }
],
who: { kind: 'who', say: 'How do you spell "nurse"? Who’s right?', show: '<p class="spsent">The ___ checked my arm.</p>',
 opts: [ { name: 'Binyamin', pic: '/pics/core-c45-cast-binyamin.webp', say: 'nerse' }, { name: 'Avrumi', pic: '/pics/core-c45-cast-avrumi.webp', say: 'nurse' } ], right: 1, c: 'nirse',
 why: '<b>Nurse</b> has ur, like turn and curl.', pay: 'Avrumi used ur!', hint: 'Think of purse. Same ending!' },
we3: { w: 'dirt', hint: 'Spell it: d, then ir, then t.' },
par: { who: 'Dovid', pic: '/pics/compost-bin-food-scraps.webp', alt: 'A wooden garden bin of scraps',
 text: 'I was ferst in the garden today. I got durt on my shurt. A berd sat on the fence. I cut a fresh hurb for Ima. Then I took a tirn with the hose.',
 fix: [['ferst', 'first'], ['durt', 'dirt'], ['shurt', 'shirt'], ['berd', 'bird'], ['hurb', 'herb'], ['tirn', 'turn']] },
oops: { say: 'Tzvi Hirsch spelled curl as cirl. Why is it wrong?', pic: '/pics/core-c45-cast-tzvi.webp', alt: 'Tzvi Hirsch',
 wrote: 'The cat likes to <b>cirl</b> up.', opts: ['curl is spelled with ur.', 'curl is spelled with er.', 'curl needs a silent e.'], right: 0, n: 'ur',
 why: '/er/ in curl is <b>ur</b>: <b>curl</b>, like turn.', pay: 'It is ur, like turn!', w: 'curl' },
done: { say: 'I can spell er, ir and ur words!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
