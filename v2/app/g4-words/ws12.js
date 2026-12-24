/* v2/app/g4-words/ws12.js: Grade 4 Word Study, Unit 12 (Silent letters). Code WS.G4.U12.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 12: her skill and words (wrinkle answer kneel thumbs doubtful).
   Added (same pattern, until the full list is in): knot, knock, knife, wrist, write, wrong, lamb, climb. Our own sentences.
   New rule: some letters are written but not heard. k before n (kneel), w before r (wrist), b after m (thumb) or before t (doubt), w after s (answer).
   Builds on: Unit 7 (digraphs). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws12', skill: 'I can spell words with silent letters.', builds: 'Unit 7: digraphs', teams: 'kn|wr|mb|bt|ee|ou|le|igh|ng',
say: { kneel: 'n · ee · l (k is silent)', knot: 'n · o · t (k is silent)', knock: 'n · o · ck (k is silent)', knife: 'n · i · f + silent e (k is silent)',
 wrinkle: 'r · i · n · k · le (w is silent)', wrist: 'r · i · s · t (w is silent)', write: 'r · i · t + silent e (w is silent)', wrong: 'r · o · ng (w is silent)',
 thumbs: 'th · u · m · s (b is silent)', lamb: 'l · a · m (b is silent)', climb: 'c · l · i · m (b is silent)', doubtful: 'd · ou · t · f · u · l (b is silent)', answer: 'a · n · s · er (w is silent)' },
groups: [
 { blank: '^kn', bin: 'kn', tap: 'kn', words: ['kneel', 'knot', 'knock', 'knife'] },
 { blank: '^wr', bin: 'wr', tap: 'wr', words: ['wrinkle', 'wrist', 'write', 'wrong'] },
 { blank: 'mb|bt|sw', bin: 'mb, bt, sw', tap: 'mb, bt or sw', words: ['thumbs', 'lamb', 'climb', 'doubtful', 'answer'] }
],
SENT: {
 kneel: 'We ___ down to plant the seeds.', knot: 'Tie a ___ in the rope.', knock: 'Please ___ before you come in.', knife: 'Cut the bread with a ___.',
 wrinkle: 'Hang up your shirt so it won’t ___.', wrist: 'Abba wears a watch on his ___.', write: 'I ___ my name on the top line.', wrong: 'Oops, I took the ___ bus!',
 thumbs: 'He gave two ___ up.', lamb: 'The little ___ stayed near its mother.', climb: 'Let’s ___ up the hill.', doubtful: 'Rain today is ___. The sky is clear.', answer: 'Raise your hand to ___.'
},
CLUE: { kneel: 'to go down on your knees', wrist: 'where your hand meets your arm', doubtful: 'not likely, not sure', lamb: 'a baby sheep', wrinkle: 'a small fold or crease', knot: 'a tie in a rope' },
RHY: [ ['hot', ['knot', 'spot'], ['hat', 'lamb']], ['sock', ['knock', 'clock'], ['sick', 'wrist']], ['time', ['climb', 'lime'], ['team', 'knot']], ['song', ['wrong', 'long'], ['sing', 'thumbs']], ['life', ['knife', 'wife'], ['leaf', 'write']] ],
warm: [ ['shirt', 'Put on a clean shirt.'], ['turn', 'It is your turn.'] ],
review: [ ['throat', 'My throat is sore.'], ['carefully', 'Carry it carefully.'] ],
heart: [ ['island', 'We sailed to a small island.'], ['listen', 'Listen to the rebbi.'], ['often', 'We often learn together.'] ],
sortSay: 'Sort by the silent letter.', sortHint: 'Tap 🔊. Which letter is silent?',
/* THE SCENE (WS4, order WS4-1 #12, arrived 2026-12-21): the sofer at his desk. He puts each word on the parchment by its silent letters and writes each word on the parchment below. What grows: the pictures of the words come in. */
scene: { pic: '/pics/ws4-sc-sofer-desk.webp', alt: 'A sofer at his slanted desk with a big blank parchment; a red-haired boy watches',
 places: [ { x: 50, y: 52, w: 17, h: 18 }, { x: 67.5, y: 52, w: 17, h: 18 }, { x: 85, y: 52, w: 17, h: 18 } ],
 at: { x: 58, y: 76, w: 40 },
 grows: { pieces: ['/pics/ws-w-knot.webp', '/pics/ws-w-knife.webp', '/pics/ws-w-lamb.webp', '/pics/ws-w-scroll.webp'], size: 7, n: 10, path: [[38, 96], [60, 96], 0] } },
today: 'Write the letter you do not hear.',
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Yehuda', pic: '/pics/ws4-pose-yehuda-think.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' } ],
hook: { label: 'The barn', title: 'Silent letters.', pic: '/pics/ws4-sc-sofer-desk.webp', alt: 'A sofer and a boy at a desk with blank parchment',
 pair: [ { text: 'Cut the bread with a <b>knife</b>.', pic: '/pics/ws-w-knife.webp', alt: 'A butter knife next to a loaf of bread' },
         { text: 'A baby sheep is a <b>lamb</b>.', pic: '/pics/ws-w-lamb.webp', alt: 'A white lamb' } ],
 point: 'In knife you do not hear the k. In lamb you do not hear the b. We still write them.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Tie a ___ in the rope.</p>', opts: ['not', 'knot'], right: 1, n: 'knot',
 why: 'A rope <b>knot</b> has a silent k. Not means no.', pay: 'Silent k!' },
teach: [
 { label: 'kn', title: 'Watch me spell <em>kneel</em>.', parts: ['kn', 'ee', 'l'], notes: ['/n/. But here it is <b>kn</b>. The k is silent.', 'Long e. Write <b>ee</b>.', '/l/. Write <b>l</b>.'], end: 'kn · ee · l: kneel.', we: { w: 'knot', hint: 'Silent k: kn.' } },
 { label: 'wr', title: 'Now <em>wrinkle</em>.', parts: ['wr', 'i', 'n', 'k', 'le'], notes: ['/r/. Here it is <b>wr</b>. The w is silent.', 'Short i. Write <b>i</b>.', '/n/. Write <b>n</b>.', '/k/. Write <b>k</b>.', '/ul/ at the end. Write <b>le</b>.'], end: 'wr · in · kle: wrinkle.', we: { w: 'wrist', hint: 'Silent w: wr.' } },
 { label: 'mb', title: 'Now <em>thumbs</em>.', parts: ['th', 'u', 'mb', 's'], notes: ['/th/. Write <b>th</b>.', 'Short u. Write <b>u</b>.', '/m/. Here it is <b>mb</b>. The b is silent.', 'More than one. Write <b>s</b>.'], end: 'th · u · mb · s: thumbs. The b in doubt and the w in answer are silent too.', we: { w: 'lamb', hint: 'Silent b at the end: mb.' } }
],
who: { kind: 'who', say: 'How do you spell "answer"? Who’s right?', show: '<p class="spsent">Raise your hand to ___.</p>',
 opts: [ { name: 'Dovid', pic: '/pics/core-c45-cast-dovid.webp', say: 'anser' }, { name: 'Binyamin', pic: '/pics/core-c45-cast-binyamin.webp', say: 'answer' } ], right: 1, c: 'answor',
 why: '<b>Answer</b> has a silent w after s.', pay: 'Binyamin kept the silent w!', hint: 'One letter is silent. Which one?' },
we3: { w: 'wrist', hint: 'Silent w, then r, i, s, t.' },
par: { who: 'Yehuda', pic: '/pics/g1-barn-p6.webp', alt: 'Two boys in the hay by a goat',
 text: 'We heard a nok at the barn door. Zeidy said a baby goat was born. We had to neel in the hay. I cut the rope with a nife. Then I hurt my rist and my thums. I took the rong path home.',
 fix: [['nok', 'knock'], ['neel', 'kneel'], ['nife', 'knife'], ['rist', 'wrist'], ['thums', 'thumbs'], ['rong', 'wrong']] },
oops: { say: 'Avrumi spelled climb as clim. Why is it wrong?', pic: '/pics/core-c45-cast-avrumi.webp', alt: 'Avrumi',
 wrote: 'Let’s <b>clim</b> up the hill.', opts: ['climb ends with a silent b after m.', 'climb ends with mm.', 'climb needs a silent e.'], right: 0, n: 'mb',
 why: 'Like lamb and thumb: silent b. <b>Climb</b>.', pay: 'Silent b after m!', w: 'climb' },
done: { say: 'I can spell words with silent letters!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
