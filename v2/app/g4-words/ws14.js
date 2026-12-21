/* v2/app/g4-words/ws14.js: Grade 4 Word Study, Unit 14 (More than one: s, es, ies). Code WS.G4.U14.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 14: her skill and words (clams dresses hobbies enemies mistakes mints parents engines babies supplies).
   Added (same pattern, until the full list is in): boxes, benches, wishes. Our own sentences.
   New rule: most words add s. Words ending in s, x, ch or sh add es (dresses, boxes). A word ending in a consonant and y changes y to i and adds es (babies).
   Builds on: Unit 10 (suffixes). Engine: ../g2-words/ws-unit.js. */
WSU({ pics: { badge: null },   /* here a badge is a prize pin, not the police star in PIC */
id: 'g4-ws14', skill: 'I can spell words for more than one: s, es, ies.', builds: 'Unit 10: endings', teams: 'ss|ch|sh|ar|ie',
say: { hobbies: 'hobby: change y to i, add es', enemies: 'enemy: change y to i, add es', babies: 'baby: change y to i, add es', supplies: 'supply: change y to i, add es',
 dresses: 'dress + es', boxes: 'box + es', benches: 'bench + es', wishes: 'wish + es', mistakes: 'mistake + s', engines: 'engine + s' },
groups: [
 { blank: 's$', bin: 'just s', tap: 'just s added', words: ['clams', 'mints', 'parents', 'mistakes', 'engines'] },
 { blank: 'es$', bin: 'just es', tap: 'just es added', words: ['dresses', 'boxes', 'benches', 'wishes'] },
 { blank: 'ies$', bin: 'y to i, add es', tap: 'y changed to i', words: ['hobbies', 'enemies', 'babies', 'supplies'] }
],
SENT: {
 clams: 'The ___ hid in their shells.', mints: 'Zeidy keeps ___ in his pocket.', parents: 'My ___ came to the school play.', mistakes: 'Fix your ___ and try again.', engines: 'The fire ___ raced down the street.',
 dresses: 'Ima hung two new ___ in the closet.', boxes: 'We packed our books in ___.', benches: 'Sit on the ___ in the park.', wishes: 'We sent good ___ to the chosson.',
 hobbies: 'His ___ are chess and baseball.', enemies: 'The two kings were ___.', babies: 'The ___ slept in the nursery.', supplies: 'Bring your school ___ on Monday.'
},
CLUE: { enemies: 'people who fight against you', hobbies: 'things you like to do for fun', supplies: 'things you need to use', clams: 'sea animals in two shells', engines: 'machines that make things go', parents: 'a mother and a father' },
RHY: [ ['hints', ['mints', 'prints'], ['hands', 'boxes']], ['mixes', ['fixes', 'sixes'], ['boxes', 'clams']], ['lambs', ['clams', 'jams'], ['limbs', 'mints']], ['lies', ['supplies', 'flies'], ['lays', 'wishes']], ['fishes', ['wishes', 'dishes'], ['washes', 'babies']] ],
warm: [ ['badge', 'I got a badge.'], ['center', 'Stand in the center.'] ],
review: [ ['wrinkle', 'Don’t wrinkle your shirt.'], ['herb', 'Mint is an herb.'] ],
heart: [ ['children', 'The children played outside.'], ['people', 'Many people came.'], ['mice', 'The mice ran away.'] ],
sortSay: 'Sort by how you make more than one.', sortHint: 'Think of just one. How does it end?',
/* THE SCENE (WS4, order WS4-1 #14, arrived 2026-12-21): the bakery van. He puts each word on the stack of boxes of how it makes more than one and writes each word on the sidewalk. What grows: the pictures of the words come in. */
scene: { pic: '/pics/ws4-sc-delivery-van.webp', alt: 'A bakery van: a boy carries a white box to three stacks of white boxes on the sidewalk',
 places: [ { x: 15, y: 79, w: 19, h: 28 }, { x: 39, y: 79, w: 19, h: 28 }, { x: 62, y: 79, w: 19, h: 28 } ],
 at: { x: 86, y: 74, w: 24 },
 grows: { pieces: ['/pics/ws-w-box.webp', '/pics/ws-w-keys.webp', '/pics/ws-w-mice.webp', '/pics/ws-w-potatoes.webp'], size: 7, n: 10, path: [[3, 15], [26, 15], 0] } },
today: 'More than one: s, es or ies.',
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Binyamin', pic: '/pics/core-c45-cast-binyamin.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' } ],
hook: { label: 'Supplies', title: 'More than one.', pic: '/pics/ws4-sc-delivery-van.webp', alt: 'A boy carries a box from a bakery van',
 pair: [ { text: 'Binyamin has two <b>boxes</b>.' },
         { text: 'Ima cut two <b>lemons</b>.' } ],
 point: 'Box ends in x, so add es: boxes. Lemon just adds s: lemons.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">We packed our books in ___.</p>', opts: ['boxs', 'boxes'], right: 1, n: 'boxes',
 why: 'Box ends in x, so add <b>es</b>: <b>boxes</b>.', pay: 'It ends in x, so add es!' },
teach: [
 { label: 's', title: 'Watch me spell <em>parents</em>.', parts: ['parent', 's'], notes: ['One: <b>parent</b>.', 'More than one? Just add <b>s</b>.'], end: 'parent + s: parents.', we: { w: 'mints', hint: 'mint + s.' } },
 { label: 'es', title: 'Now <em>dresses</em>.', parts: ['dress', 'es'], notes: ['One: <b>dress</b>. It ends in s.', 'After s, x, ch or sh, add <b>es</b>. You hear an extra beat.'], end: 'dress + es: dresses.', we: { w: 'boxes', hint: 'box + es.' } },
 { label: 'ies', title: 'Now <em>babies</em>.', parts: ['bab', 'i', 'es'], notes: ['One: <b>baby</b>. Before y there is b, not a vowel.', 'So change y to <b>i</b>.', 'Then add <b>es</b>.'], end: 'Baby → babies.', we: { w: 'hobbies', hint: 'Hobby: change y to i, add es.' } }
],
who: { kind: 'who', say: 'How do you spell "hobbies"? Who’s right?', show: '<p class="spsent">His ___ are chess and baseball.</p>',
 opts: [ { name: 'Yehuda', pic: '/pics/core-c45-cast-yehuda.webp', say: 'hobbys' }, { name: 'Dovid', pic: '/pics/core-c45-cast-dovid.webp', say: 'hobbies' } ], right: 1, c: 'hobbyes',
 why: 'Hobby ends in b + y. Change y to i, add es: <b>hobbies</b>.', pay: 'Dovid changed y to i!', hint: 'What comes before the y?' },
we3: { w: 'benches', hint: 'Bench ends in ch, so add es.' },
par: { who: 'Binyamin', pic: '/pics/blue-school-backpack.webp', alt: 'A blue school backpack full of supplies',
 text: 'My parentes helped me pack my school supplys. I put my crayons in two boxs. I took some mintes for the bus. I sat on the benchs at the bus stop. I made no mistaks today.',
 fix: [['parentes', 'parents'], ['supplys', 'supplies'], ['boxs', 'boxes'], ['mintes', 'mints'], ['benchs', 'benches'], ['mistaks', 'mistakes']] },
oops: { say: 'Tzvi Hirsch spelled wishes as wishs. Why is it wrong?', pic: '/pics/core-c45-cast-tzvi.webp', alt: 'Tzvi Hirsch',
 wrote: 'We sent good <b>wishs</b>.', opts: ['Wish ends in sh, so add es.', 'Wish changes y to i.', 'Wishes ends with ss.'], right: 0, n: 'es',
 why: 'After sh, add <b>es</b>: <b>wishes</b>.', pay: 'It ends in sh, so add es!', w: 'wishes' },
done: { say: 'I can spell more than one!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
