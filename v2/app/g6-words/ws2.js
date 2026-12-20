/* v2/app/g6-words/ws2.js: Level 6 Word Study, Unit 2 (Greek roots bio, geo, logy, meter). Code WS.G6.U02.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 1 (Greek roots).
   New rule: bio = life, geo = earth, logy = the study of, meter = measure; each keeps its spelling.
   The sort hides each root and what follows it, so every card is heard, not seen. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-lab.webp', alt: 'The science lab: five jars with blank labels and a blank whiteboard',
 places: [ { x: 35, y: 5, w: 18, h: 12, top: true }, { x: 61, y: 5, w: 18, h: 12, top: true }, { x: 84, y: 5, w: 18, h: 12, top: true } ],
 at: { x: 67, y: 84, w: 16 },
 grows: { pieces: ['/pics/ws6-cut-card.webp'], size: 6, n: 12, path: [[4,96],[40,96],0] } },
cast: [ { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp' } ],
build: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
id: 'g6-ws2', skill: 'I can spell words with the Greek roots bio, geo, logy and meter.', builds: 'Unit 1: Greek roots', teams: 'bio|geo|logy|meter|ph',
say: { biology: 'bio + logy', biologist: 'bio + log + ist', antibiotic: 'anti + bi + ot + ic', biome: 'bio + me', biodegradable: 'bio + de + grad + able',
 geology: 'geo + logy', geologist: 'geo + log + ist', geography: 'geo + graph + y', geode: 'ge + ode',
 thermometer: 'thermo + meter', speedometer: 'speedo + meter', barometer: 'baro + meter', kilometer: 'kilo + meter', perimeter: 'peri + meter', diameter: 'dia + meter',
 telephone: 'tele + phone', autograph: 'auto + graph', bicycle: 'bi + cycle', century: 'cen + tu + ry' },
groups: [
 { blank: 'bio[a-z]*', bin: 'bio: life', tap: 'bio (life)', tapSay: 'Tap the words with bio: life.', words: ['biology', 'biologist', 'antibiotic', 'biome', 'biodegradable'] },
 { blank: 'geo[a-z]*', bin: 'geo: earth', tap: 'geo (earth)', tapSay: 'Tap the words with geo: earth.', words: ['geology', 'geologist', 'geography', 'geode'] },
 { blank: '[a-z]*meter', bin: 'meter: measure', tap: 'meter (measure)', tapSay: 'Tap the words with meter: measure.', words: ['thermometer', 'speedometer', 'barometer', 'kilometer', 'perimeter', 'diameter'] }
],
SENT: {
 biology: 'In ___ class, we learn about plants and animals.', biologist: 'The ___ studied the frogs in the pond.', antibiotic: 'The doctor gave Shmuli an ___ for his ear.', biome: 'A desert is a dry ___.', biodegradable: 'A paper bag is ___: it breaks down in the earth.',
 geology: 'We study rocks in ___.', geologist: 'The ___ cracked open a rock to see inside.', geography: 'In ___, we find rivers and mountains on a map.', geode: 'Inside the plain gray ___, we saw shiny crystals.',
 thermometer: 'The ___ says it is hot outside.', speedometer: 'Abba checks the ___ to drive at the right speed.', barometer: 'The ___ shows that a storm is coming.', kilometer: 'We walked one ___ to the park.', perimeter: 'We put a fence around the ___ of the yard.', diameter: 'The ___ is the line across the middle of a circle.'
},
CLUE: { barometer: 'a tool that shows the air pressure', biome: 'a big area with its own plants and animals', geode: 'a plain rock with crystals inside', perimeter: 'the distance all the way around a shape', antibiotic: 'a medicine that fights germs', biodegradable: 'able to break down in the earth' },
RHY: [ ['ecology', ['biology', 'geology'], ['biome', 'gallery']], ['heater', ['meter', 'sweeter'], ['metal', 'later']] ],
warm: [ ['telephone', 'Bubby called us on the telephone.'], ['autograph', 'The author signed his autograph.'] ],
review: [ ['bicycle', 'I ride my bicycle to the park.'], ['century', 'A century is one hundred years.'] ],
heart: [ ['ocean', 'The ocean is deep.'], ['laugh', 'The joke made us laugh.'] ],
sortSay: 'Sort by the root.', sortHint: 'Tap 🔊. Which root do you hear?',
hook: { label: 'Earth and heat', title: 'More Greek roots.', pic: '/pics/ws6-sc-lab.webp', alt: 'The science lab: five jars with blank labels and a blank whiteboard',
 pair: [ { text: '<b>Geology</b> is the study of the earth.', pic: '/pics/earth-layers-cutaway.webp', alt: 'A drawing of the earth cut open to show the inside' },
         { text: 'A <b>thermometer</b> measures heat.', pic: '/pics/core-math-num0701-today.webp', alt: 'Boys and their rebbe look at a thermometer outside' } ],
 point: 'Geo means earth. Logy means the study of. Bio means life. Meter means measure.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The ___ says it is hot outside.</p>', opts: ['thermometor', 'thermometer'], right: 1, n: 'thermometer',
 why: 'thermo + meter: <b>thermometer</b>.', pay: 'thermometer!' },
teach: [
 { label: 'bio', title: 'Watch me spell <em>biology</em>.', parts: ['bio', 'logy'], notes: ['First part: <b>bio</b>, life.', 'Root: <b>logy</b>, the study of. It ends in y.'], end: 'bio + logy: biology. The study of life.' },
 { label: 'geo', title: 'Now <em>geography</em>.', parts: ['geo', 'graphy'], notes: ['Root: <b>geo</b>, earth. It starts with g.', 'Then <b>graph</b>, write, from Unit 1, and a y.'], end: 'geo + graph + y: geography. Writing about the earth.' },
 { label: 'meter', title: 'Now <em>speedometer</em>.', parts: ['speedo', 'meter'], notes: ['First: <b>speed</b> and a joining <b>o</b>.', 'Root: <b>meter</b>, measure. It ends in er.'], end: 'speed + o + meter: speedometer. It measures speed.' }
],
who: { kind: 'who', say: 'How do you spell "geologist"? Who’s right?', show: '<p class="spsent">The ___ cracked open a rock to see inside.</p>',
 opts: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp', say: 'geologist' }, { name: 'Eli', pic: '/pics/ws6-cast-eli.webp', say: 'jeologist' } ], right: 0, c: 'geologest',
 why: 'Geo starts with g, and a person who does it ends in ist. <b>Geologist</b>.', pay: 'Akiva kept the root!', hint: 'Geo means earth. It starts with g.' },
we3: { w: 'barometer', hint: 'It is baro, then meter.' },
par: { who: 'Moshe', pic: '/pics/ws6-sc-lab.webp', alt: 'The science lab: five jars with blank labels and a blank whiteboard',
 text: 'Today we had a fun day of science. First we cracked open a jeode and saw crystals. Then a geologest told us about rocks. We read the thermometor in the yard. After lunch we had biolagy and looked at a leaf. Last, we found the diamiter of a circle. I want to be a biologyst one day.',
 fix: [['jeode', 'geode'], ['geologest', 'geologist'], ['thermometor', 'thermometer'], ['biolagy', 'biology'], ['diamiter', 'diameter'], ['biologyst', 'biologist']] },
oops: { say: 'Benny spelled kilometer as kilomiter. Why is it wrong?', pic: '/pics/ws6-cast-benny.webp', alt: 'Benny',
 wrote: 'We walked one <b>kilomiter</b> to the park.', opts: ['Kilometer starts with ch.', 'Kilometer ends in a.', 'The root is meter: spell it m, e, t, e, r.'], right: 2, n: 'e',
 why: 'kilo + meter: <b>kilometer</b>.', pay: 'Keep the root whole!', w: 'kilometer' },
done: { say: 'I can spell more Greek roots!', pic: '/pics/ws6-sc-lab.webp', alt: 'The science lab: five jars with blank labels and a blank whiteboard', home: 'Find a thermometer at home. Spell it, and two more meter words.' }
});
