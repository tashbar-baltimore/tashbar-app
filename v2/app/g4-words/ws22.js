/* v2/app/g4-words/ws22.js: Grade 4 Word Study, Unit 22 (Open syllables). Code WS.G4.U22.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 22: her skill and words (famous beside demand bison clover).
   Added (same pattern, until the full list is in): tiger, paper, robot, begin, decide, cabin, planet, river, visit. Our own sentences.
   New rule: an open syllable ends with a vowel, so the vowel says its name: ti · ger, fa · mous. With one consonant in the middle,
   try the long vowel first (ti · ger); if that is not a word, close it and make the vowel short (cab · in). be- and de- are open too (be · side).
   Builds on: Unit 21 (closed syllables). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws22', skill: 'I can spell words like tiger, part by part.', builds: 'Unit 21: words like rabbit', teams: 'ou|er|ide',
say: { music: 'mu · sic (u says its name)', pilot: 'pi · lot (i says its name)', spider: 'spi · der (i says its name)', summer: 'sum · mer', blanket: 'blan · ket', open: 'o · pen', even: 'e · ven', lemon: 'lem · on', famous: 'fa · mous (a says its name)', bison: 'bi · son (i says its name)', clover: 'clo · ver (o says its name)', tiger: 'ti · ger (i says its name)', paper: 'pa · per (a says its name)', robot: 'ro · bot (o says its name)',
 beside: 'be · side (e says its name)', demand: 'de · mand (e says its name)', begin: 'be · gin (e says its name)', decide: 'de · cide (e says its name)',
 cabin: 'cab · in (short a)', planet: 'plan · et (short a)', river: 'riv · er (short i)', visit: 'vis · it (short i)' },
groups: [
 { bin: 'long first vowel', tap: 'a long first vowel', words: ['famous', 'bison', 'clover', 'tiger', 'paper', 'robot', 'music', 'pilot', 'spider'] },
 { bin: 'short first vowel', tap: 'a short first vowel', words: ['cabin', 'planet', 'river', 'visit'] }
],
SENT: {
 music: 'We sing ___ at the Shabbos table.', pilot: 'The ___ flew the plane.', spider: 'A ___ spun a web.',
 famous: 'The Rambam is a ___ rav.', bison: 'A ___ is like a big, shaggy cow.', clover: 'The bees love the white ___.', tiger: 'A ___ has orange and black stripes.', paper: 'Write your name on the ___.', robot: 'We built a little ___ in class.',
 beside: 'Sit ___ me on the bench.', demand: 'The coach will ___ that we try hard.', begin: 'We ___ with a bracha.', decide: 'You can ___ which book to read.',
 cabin: 'We slept in a ___ at camp.', planet: 'Earth is a ___.', river: 'The ___ flows to the sea.', visit: 'We will ___ Bubby on Sunday.'
},
CLUE: { famous: 'known by many people', bison: 'a big wild animal with a hump', clover: 'a small plant with three round leaves', beside: 'next to', demand: 'to say you must have it', decide: 'to make up your mind' },
RHY: [ ['vapor', ['paper', 'caper'], ['pepper', 'river']], ['inside', ['beside', 'decide'], ['insect', 'robot']], ['over', ['clover', 'rover'], ['oven', 'visit']], ['shiver', ['river', 'liver'], ['shaver', 'famous']], ['in', ['begin', 'spin'], ['bean', 'planet']] ],
warm: [ ['summer', 'We go to camp in the summer.'], ['blanket', 'Bubby gave me a blanket.'] ],
review: [ ['caught', 'He caught the ball.'], ['cried', 'The baby cried.'] ],
heart: [ ['many', 'I have many books.'], ['any', 'Do you have any?'], ['lemon', 'A lemon is sour.'] ],
/* THE SCENE (WS4): the class zoo trip (order WS4-1 #22). Each animal word goes on the sign for a long or a short first vowel; he writes each word on the sign by the tiger. */
scene: { pic: '/pics/ws4-sc-zoo.webp', alt: 'A class trip to the zoo: Rabbi Feldman and the boys on a path, blank signs by a tiger and a bison',
 places: [ { x: 10, y: 26, w: 18, h: 22 }, { x: 45, y: 24, w: 18, h: 22 } ],
 at: { x: 74, y: 26, w: 30 },
 grows: { pieces: ['/pics/ws-w-bison.webp', '/pics/ws-w-tiger.webp', '/pics/ws-w-robot.webp', '/pics/ws-w-spider.webp'], size: 7, n: 8, path: [[52,93],[92,93],0] } },
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' } ],
sortSay: 'Put each word on its sign.', sortHint: 'Clap the first part. Long or short?',
hook: { label: 'The zoo', title: 'Ti · ger. The i says its name.', pic: '/pics/ws4-sc-zoo.webp', alt: 'A class trip to the zoo: Rabbi Feldman and the boys on a path, blank signs by a tiger and a bison',
 pair: [ { text: 'A beaver sat in the <b>clover</b>.', pic: '/pics/beaver-in-clover-meadow.webp', alt: 'A brown beaver sitting in green grass with white clover flowers' },
         { text: 'We slept in a <b>cabin</b>.', pic: '/pics/ws-w-cabin.webp', alt: 'A log cabin in the woods' } ],
 point: 'Clo · ver: the first part ends with o, so o says its name. Cab · in: it ends with b, so the a is short.' },
hookb: { kind: 'pick', say: 'Which way do you clap it?', show: '<p class="spsent">A ___ has orange and black stripes.</p>', opts: ['tig · er', 'ti · ger'], right: 1, n: 'ti',
 why: '<b>Ti · ger</b>: the i says its name, so it is long.', pay: 'Open: ti!' },
teach: [
 { label: 'open', title: 'Watch me spell <em>famous</em>.', parts: ['fa', 'mous'], notes: ['First part: <b>fa</b>. It ends with a, so a says its name.', 'Next part: <b>mous</b>. Here /us/ at the end is <b>ous</b>.'], end: 'fa · mous: famous.', we: { w: 'tiger', hint: 'ti, then ger. The i says its name.' } },
 { label: 'closed', title: 'Now <em>cabin</em>.', parts: ['cab', 'in'], notes: ['Try ca · bin. Not a word! Take the b: <b>cab</b>. Short a.', 'Next part: <b>in</b>.'], end: 'cab · in: cabin.', we: { w: 'planet', hint: 'plan, then et. Short a.' } },
 { label: 'be-', title: 'Now <em>beside</em>.', parts: ['be', 'side'], notes: ['First part: <b>be</b>. It ends with e, so e says its name.', 'Next part: <b>side</b>, with a silent e.'], end: 'be · side: beside.', we: { w: 'begin', hint: 'be, then gin. The e says its name.' } }
],
who: { kind: 'who', say: 'How do you spell "robot"? Who’s right?', show: '<p class="spsent">We built a little ___ in class.</p>',
 opts: [ { name: 'Binyamin', pic: '/pics/core-c45-cast-binyamin.webp', say: 'robbot' }, { name: 'Avrumi', pic: '/pics/core-c45-cast-avrumi.webp', say: 'robot' } ], right: 1, c: 'robut',
 why: '<b>Ro · bot</b>: the o says its name, so one b.', pay: 'Avrumi let the o say its name!', hint: 'Clap it: ro-bot.' },
we3: { w: 'paper', hint: 'Spell it: pa, then per. One p in the middle.' },
par: { who: 'Yehuda', pic: '/pics/beaver-in-clover-meadow.webp', alt: 'A beaver in a clover meadow',
 text: 'On our trip we stayed in a cabbin. We sat besied the river. I saw a beaver in the clovver. My brother drew a tigger on paper. Then we went to see a bisson. We had to decied what to see next.',
 fix: [['cabbin', 'cabin'], ['besied', 'beside'], ['clovver', 'clover'], ['tigger', 'tiger'], ['bisson', 'bison'], ['decied', 'decide']] },
oops: { say: 'Dovid spelled planet as plannet. Why is it wrong?', pic: '/pics/core-c45-cast-dovid.webp', alt: 'Dovid',
 wrote: 'Earth is a <b>plannet</b>.', opts: ['plan · et: one n closes the first part.', 'Planet ends with it.', 'Planet has a long a.'], right: 0, n: 'plan',
 why: 'plan · et needs just one n: <b>planet</b>.', pay: 'One n!', w: 'planet' },
done: { say: 'I can spell words like tiger!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
