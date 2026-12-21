/* v2/app/g4-words/ws8.js: Grade 4 Word Study, Unit 8 (Three letters together at the start). Code WS.G4.U08.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 8: her skill and words (shred script straps sprang throb shriek screw strand splashing throat).
   Added (same pattern, until the full list is in): splash (for splashing), spray, split. Our own sentences.
   New rule: three consonants together at the start, and you hear every one: scr, str, spr, spl, shr, thr (sh and th count as one sound).
   Builds on: Unit 7 (digraphs); Grade 2 Unit 10. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws8', skill: 'I can spell str, spr, scr and more.', builds: 'Unit 7: digraphs; Level 2 Unit 10: three-letter blends', teams: 'ie|ew|oa|ay',
groups: [
 { blank: 'scr|str', bin: 'scr, str', tap: 'scr or str', words: ['script', 'screw', 'straps', 'strand'] },
 { blank: 'spr|spl', bin: 'spr, spl', tap: 'spr or spl', words: ['sprang', 'spray', 'splash', 'split'] },
 { blank: 'shr|thr', bin: 'shr, thr', tap: 'shr or thr', words: ['shred', 'shriek', 'throb', 'throat'] }
],
SENT: {
 script: 'The sofer writes in a neat ___.', screw: 'Turn the ___ to hold the shelf.', straps: 'Pull the ___ of your backpack tight.', strand: 'A ___ of hair fell on his face.',
 sprang: 'The cat ___ onto the fence.', spray: 'Ima will ___ the plants with water.', splash: 'The ducks ___ in the pond.', split: 'We ___ the apple in two.',
 shred: 'Please ___ the old papers.', shriek: 'We heard a loud ___ from the owl.', throb: 'My finger began to ___ after I hit it.', throat: 'Drink tea for a sore ___.'
},
CLUE: { script: 'a kind of handwriting', strand: 'one thin thread or hair', sprang: 'jumped up fast', shriek: 'a loud, sharp scream', throb: 'to beat with pain', shred: 'to tear into strips' },
RHY: [ ['few', ['screw', 'new'], ['saw', 'throb']], ['hand', ['strand', 'band'], ['hound', 'split']], ['boat', ['throat', 'coat'], ['bat', 'shred']], ['day', ['spray', 'stay'], ['dot', 'script']], ['rang', ['sprang', 'sang'], ['ring', 'straps']] ],
warm: [ ['kitchen', 'We bake in the kitchen.'], ['reach', 'I can\u2019t reach it.'] ],
review: [ ['unlock', 'Unlock the door.'], ['whisper', 'Please whisper.'] ],
heart: [ ['straight', 'Draw a straight line.'], ['shoe', 'Tie your shoe.'], ['thought', 'I thought so.'] ],
sortSay: 'Sort by the first letters.', sortHint: 'Tap 🔊. Listen to how it starts.',
/* THE SCENE (WS4, order WS4-1 #8, arrived 2026-12-21): the park sprinkler in summer. He puts each word on the splash pad of how it starts and writes each word on the wet ground. What grows: the pictures of the words come in. */
scene: { pic: '/pics/ws4-sc-sprinkler.webp', alt: 'A park sprinkler: two boys run through the water past four round splash pads',
 places: [ { x: 13.5, y: 81, w: 23, h: 26 }, { x: 37.5, y: 81, w: 23, h: 26 }, { x: 61.5, y: 81, w: 23, h: 26 } ],
 at: { x: 50, y: 64, w: 46 },
 grows: { pieces: ['/pics/ws-w-screw.webp', '/pics/ws-w-straw.webp', '/pics/ws-w-shrub.webp', '/pics/ws-w-throne.webp'], size: 7, n: 10, path: [[38, 5], [70, 5], 0] } },
today: 'Spell the start: scr, str, spr, spl, shr, thr.',
notFix: ['stray', 'thrash'],   /* real words: never shown as a misspelling (review 5-13) */
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Yehuda', pic: '/pics/ws4-pose-yehuda-think.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' }, { name: 'Dovid', pic: '/pics/ws4-pose-dovid-cheer.webp' } ],
hook: { label: 'The river', title: 'Three letters together at the start.', pic: '/pics/ws4-sc-sprinkler.webp', alt: 'Two boys run through a park sprinkler',
 pair: [ { text: 'Sip it with a <b>straw</b>.', pic: '/pics/ws-w-straw.webp', alt: 'A glass of juice with a bendy straw' },
         { text: 'The water went <b>splash</b>!', pic: '/pics/px-splash.webp', alt: 'Drops of water falling and splashing, black and white drawing' } ],
 point: 'Str and spl are three letters with three sounds. Say them fast, together.' },
hookb: { kind: 'pick', say: 'Which word starts with three sounds?', show: '<p class="spsent">Listen to the start.</p>', opts: ['strand', 'sand'], right: 0, n: 'strand',
 why: '<b>Str</b>and: s, t, r. Three sounds.', pay: 'Str: three sounds!' },
teach: [
 { label: 'scr', title: 'Watch me spell <em>script</em>.', parts: ['s', 'c', 'r', 'i', 'p', 't'], notes: ['/s/. Write <b>s</b>.', '/k/. Write <b>c</b>.', '/r/. Write <b>r</b>. Three sounds: scr!', 'Short i. Write <b>i</b>.', '/p/. Write <b>p</b>.', '/t/. Write <b>t</b>.'], end: 'It is scr at the start: script.', we: { w: 'screw', hint: 'scr at the start.' } },
 { label: 'thr', title: 'Now <em>throat</em>.', parts: ['th', 'r', 'oa', 't'], notes: ['/th/. Write <b>th</b>.', '/r/. Write <b>r</b>. It is th + r!', 'Long o. Write <b>oa</b>.', '/t/. Write <b>t</b>.'], end: 'It is thr at the start: throat.', we: { w: 'throb', hint: 'thr at the start.' } },
 { label: 'spl', title: 'Now <em>splash</em>.', parts: ['s', 'p', 'l', 'a', 'sh'], notes: ['/s/. Write <b>s</b>.', '/p/. Write <b>p</b>.', '/l/. Write <b>l</b>. Three sounds: spl!', 'Short a. Write <b>a</b>.', '/sh/. Write <b>sh</b>.'], end: 'It is spl at the start: splash.', we: { w: 'split', hint: 'spl at the start.' } }
],
who: { kind: 'who', say: 'How do you spell "screw"? Who\u2019s right?', show: '<p class="spsent">Turn the ___ to hold the shelf.</p>',
 opts: [ { name: 'Binyamin', pic: '/pics/core-c45-cast-binyamin.webp', say: 'screw' }, { name: 'Avrumi', pic: '/pics/core-c45-cast-avrumi.webp', say: 'scew' } ], right: 0, c: 'scroo',
 why: 'Say all three: s \u00b7 c \u00b7 <b>r</b>. Then ew. <b>Screw</b>.', pay: 'Binyamin kept the r!', hint: 'Say all three sounds at the start.' },
we3: { w: 'splash', hint: 'Spell it: s, p, l, then ash.' },
par: { who: 'Yehuda', pic: '/pics/brown-rushing-river.webp', alt: 'A rushing river',
 text: 'We hiked by the river. I spang up when I saw a fish. The water made a big spash. I heard an owl shreek. My backpack staps were tight. My sore throt began to throb. I tore a sred of paper to write in my notebook.',
 fix: [['spang', 'sprang'], ['spash', 'splash'], ['shreek', 'shriek'], ['staps', 'straps'], ['throt', 'throat'], ['sred', 'shred']] },
oops: { say: 'Tzvi Hirsch spelled split as spit. Why is it wrong?', pic: '/pics/core-c45-cast-tzvi.webp', alt: 'Tzvi Hirsch',
 wrote: 'We <b>spit</b> the apple in two.', opts: ['He lost the l. Say all three: s, p, l.', 'split needs a silent e.', 'split has two t\u2019s.'], right: 0, n: 'spl',
 why: 'Say each sound: s \u00b7 p \u00b7 <b>l</b> \u00b7 i \u00b7 t: <b>split</b>.', pay: 'spl!', w: 'split' },
done: { say: 'I can spell str, spr, scr and more!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
