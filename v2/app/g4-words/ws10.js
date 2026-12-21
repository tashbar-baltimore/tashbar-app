/* v2/app/g4-words/ws10.js: Grade 4 Word Study, Unit 10 (Endings: ful, ness, ly). Code WS.G4.U10.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 10: her skill and words (sickly carefully spoonful illness weakness hardly wonderful darkness goodness darkest).
   Added (same pattern, until the full list is in): kindly, helpful. Our own sentences.
   New rule: a suffix goes at the end of a base word: -ly (how), -ful (full of), -ness (being), -est (the most). Spell the base word, then
   add the suffix. -ful has ONE l. Builds on: Unit 6 (prefixes). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws10', skill: 'I can spell words with endings: ful, ness, ly.', builds: 'Unit 6: prefixes',
say: { sickly: 'sick + ly', hardly: 'hard + ly', kindly: 'kind + ly', carefully: 'care + ful + ly', spoonful: 'spoon + ful', wonderful: 'wonder + ful', helpful: 'help + ful',
 illness: 'ill + ness', weakness: 'weak + ness', darkness: 'dark + ness', goodness: 'good + ness', darkest: 'dark + est' },
groups: [
 { bin: 'a thing: the ___', tap: 'an ending that names a thing', tapSay: 'Tap the words that name a thing.', words: ['illness', 'weakness', 'darkness', 'goodness', 'spoonful'] },
 { bin: 'describes: a ___ boy', tap: 'an ending that describes', tapSay: 'Tap the words that describe a thing.', words: ['sickly', 'wonderful', 'helpful', 'cheerful'] },
 { bin: 'tells how: he did it ___', tap: 'an ending that tells how', tapSay: 'Tap the words that tell how.', words: ['carefully', 'quickly', 'gladly'] }
],
SENT: {
 cheerful: 'A ___ boy smiles all day.', quickly: 'He ran home ___.', gladly: 'I will ___ help you.',
 sickly: 'The ___ plant needs more sun.', hardly: 'I could ___ see in the fog.', kindly: 'He ___ held the door for us.', carefully: 'Carry the eggs ___.',
 spoonful: 'Add a ___ of sugar.', wonderful: 'We had a ___ Shabbos.', helpful: 'Dovid is ___ at home.',
 illness: 'After his ___, Zeidy felt strong again.', weakness: 'Math was once my ___.', darkness: 'The moon lit the ___.', goodness: 'Thank Hashem for His ___.', darkest: 'This is the ___ night of the month.'
},
CLUE: { sickly: 'weak and often sick', hardly: 'almost not at all', spoonful: 'as much as a spoon holds', illness: 'being sick', wonderful: 'very, very good', darkest: 'the most dark' },
RHY: [ ['bark', ['dark', 'spark'], ['dirt', 'kind']], ['hood', ['good', 'wood'], ['head', 'help']], ['mind', ['kind', 'find'], ['mend', 'hard']], ['will', ['ill', 'hill'], ['well', 'weak']], ['spoon', ['moon', 'soon'], ['spin', 'dark']] ],
warm: [ ['morning', 'We daven in the morning.'], ['guard', 'A guard stood at the gate.'] ],
review: [ ['subway', 'We rode the subway.'], ['shriek', 'We heard a shriek.'] ],
heart: [ ['beautiful', 'What a beautiful sky!'], ['truly', 'I am truly sorry.'], ['busy', 'Abba is busy.'] ],
sortSay: 'Sort by what the ending makes.', sortHint: 'Try each word in the gap: the ___, a ___ boy, he did it ___.',
/* THE SCENE (WS4, order WS4-1 #10, arrived 2026-12-21): the chesed board in the yeshiva hall. He puts each word on the sheet of what its ending makes and writes each word on the wall under the board. What grows: the pictures of the words come in. */
scene: { pic: '/pics/ws4-sc-chesed-board.webp', alt: 'A yeshiva hall: two boys, one with a box of food, walk past a board with four blank sheets',
 places: [ { x: 34.5, y: 27, w: 10, h: 21 }, { x: 45, y: 27, w: 10, h: 21 }, { x: 56, y: 27, w: 10, h: 21 } ],
 at: { x: 56, y: 55, w: 30 },
 grows: { pieces: ['/pics/ws-w-flour.webp', '/pics/ws-w-jam.webp', '/pics/ws-w-honey.webp', '/pics/ws-w-potatoes.webp'], size: 7, n: 10, path: [[45, 88], [72, 88], 0] } },
today: 'Endings change a word.',
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Yehuda', pic: '/pics/ws4-pose-yehuda-think.webp' }, { name: 'Dovid', pic: '/pics/ws4-pose-dovid-cheer.webp' } ],
hook: { label: 'The dark night', title: 'Endings change a word.', pic: '/pics/ws4-sc-chesed-board.webp', alt: 'Two boys walk past a board with four blank sheets',
 pair: [ { text: 'The stars shone in the <b>darkness</b>.' },
         { text: 'What a <b>wonderful</b> sight!' } ],
 point: 'Ness makes a word a thing: darkness. Ful often makes a describing word: wonderful.' },
hookb: { kind: 'pick', say: 'Which word means full of wonder?', show: '<p class="spsent">-ful means full of.</p>', opts: ['wonderful', 'wondering'], right: 0, n: 'wonderful',
 why: 'wonder + <b>ful</b>: <b>wonderful</b>. One l!', pay: '-ful has one l!' },
teach: [
 { label: '-ful', title: 'Watch me spell <em>helpful</em>.', parts: ['help', 'ful'], notes: ['First the word: <b>help</b>.', 'Then the ending: <b>ful</b>. Only one l!'], end: 'help + ful: helpful. A helpful boy. One l.', we: { w: 'cheerful', hint: 'cheer + ful. One l.' } },
 { label: '-ness', title: 'Now <em>illness</em>.', parts: ['ill', 'ness'], notes: ['First the word: <b>ill</b>. Keep both l’s.', 'Then the ending: <b>ness</b>. Two s’s.'], end: 'ill + ness: illness. Ness names a thing: the illness.', we: { w: 'darkness', hint: 'dark + ness.' } },
 { label: '-ly', title: 'Now <em>carefully</em>.', parts: ['care', 'ful', 'ly'], notes: ['First the word: <b>care</b>. Keep the e.', 'Add <b>ful</b>.', 'Add <b>ly</b>. Now there are two l\u2019s: one from ful, one from ly.'], end: 'care + ful + ly: carefully. Ly tells how: he did it carefully.', we: { w: 'gladly', hint: 'glad + ly.' } }
],
who: { kind: 'who', say: 'How do you spell "spoonful"? Who\u2019s right?', show: '<p class="spsent">Add a ___ of sugar.</p>',
 opts: [ { name: 'Tzvi Hirsch', pic: '/pics/core-c45-cast-tzvi.webp', say: 'spoonfull' }, { name: 'Binyamin', pic: '/pics/core-c45-cast-binyamin.webp', say: 'spoonful' } ], right: 1, c: 'spunful',
 why: 'The ending ful has <b>one</b> l: <b>spoonful</b>.', pay: 'Binyamin knows -ful has one l!', hint: 'How many l\u2019s in the ending ful?' },
we3: { w: 'darkness', hint: 'Dark, then ness.' },
par: { who: 'Yehuda', pic: '/pics/big-dipper-and-north-star.webp', alt: 'A night sky with stars',
 text: 'It was a wonderfull night. In the darknes we could hardley see. We walked carefuly. Zeidy told us about Hashem\u2019s goodnes. Then I had a spoonfull of honey.',
 fix: [['wonderfull', 'wonderful'], ['darknes', 'darkness'], ['hardley', 'hardly'], ['carefuly', 'carefully'], ['goodnes', 'goodness'], ['spoonfull', 'spoonful']] },
oops: { say: 'Avrumi spelled helpful as helpfull. Why is it wrong?', pic: '/pics/core-c45-cast-avrumi.webp', alt: 'Avrumi',
 wrote: 'Dovid is <b>helpfull</b> at home.', opts: ['The ending ful has only one l.', 'Helpful has a silent e.', 'Helpful has two p\u2019s.'], right: 0, n: 'ful',
 why: 'help + ful: <b>helpful</b>. One l.', pay: 'One l in -ful!', w: 'helpful' },
done: { say: 'I can spell words with endings!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one. Find the first word.' }
});
