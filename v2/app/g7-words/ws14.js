/* v2/app/g7-words/ws14.js: Level 7 Word Study, Unit 14 (number roots mono, poly, multi, kilo, milli). Code WS.G7.U14.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 13 (ad becomes acc, app, att).
   New roots: mono means one (monorail); poly and multi mean many (polygon, multiply); kilo means a thousand (kilogram) and milli
   means a thousandth part (millimeter). The sort hides the root: he hears it and picks one, many, or a thousand and a thousandth. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-lab.webp', alt: 'The science lab: five jars with blank labels and a blank whiteboard',
 places: [ { x: 35, y: 5, w: 18, h: 12, top: true }, { x: 61, y: 5, w: 18, h: 12, top: true }, { x: 84, y: 5, w: 18, h: 12, top: true } ],
 at: { x: 67, y: 84, w: 16 },
 grows: { pieces: ['/pics/ws6-cut-card.webp'], size: 6, n: 12, path: [[4,96],[40,96],0] } },
cast: [ { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp' } ],
build: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
id: 'g7-ws14', skill: 'I can spell words with mono, poly, multi, kilo, milli.', builds: 'Unit 13: ad becomes acc, app, att', teams: 'mono|poly|multi|kilo|milli',
say: { monorail: 'mono + rail', monotone: 'mono + tone', monologue: 'mono + logue', monogram: 'mono + gram',
 polygon: 'poly + gon', multiply: 'multi + ply', multitude: 'multi + tude', multicolored: 'multi + col + ored',
 kilogram: 'kilo + gram', kilometer: 'kilo + me + ter', millimeter: 'milli + me + ter', milliliter: 'milli + li + ter',
 vision: 'vi + sion: zhun', technician: 'tech + ni + cian: a person', attach: 'at + tach: double t', applause: 'ap + plause: double p' },
groups: [
 { blank: 'mono', bin: 'mono: one', tap: 'mono (one)', tapSay: 'Tap the words with mono: one.', words: ['monorail', 'monotone', 'monologue', 'monogram'] },
 { blank: 'poly|multi', bin: 'poly, multi: many', tap: 'poly or multi (many)', tapSay: 'Tap the words that mean many.', words: ['polygon', 'multiply', 'multitude', 'multicolored'] },
 { blank: 'kilo|milli', bin: 'kilo, milli: a thousand, a thousandth', tap: 'kilo or milli', tapSay: 'Tap the words with kilo or milli.', words: ['kilogram', 'kilometer', 'millimeter', 'milliliter'] }
],
SENT: {
 monorail: 'We rode a train on one rail: a ___.', monotone: 'He read in a flat ___ with no feeling.', monologue: 'One boy said a long ___ in the play.', monogram: 'His initials were sewn on as a ___.',
 polygon: 'A shape with many straight sides is a ___.', multiply: 'To find three times four, you ___.', multitude: 'A ___ of people came to the wedding.', multicolored: 'The rainbow was ___.',
 kilogram: 'The bag of flour weighs one ___.', kilometer: 'We ran one ___ in the race.', millimeter: 'The ant was one ___ long.', milliliter: 'The dropper holds one ___ of water.'
},
CLUE: { monorail: 'a train that runs on one rail', polygon: 'a flat shape with many straight sides', multitude: 'a very large crowd', monologue: 'a long speech by one person', milliliter: 'a tiny amount of liquid', kilometer: 'a thousand meters' },
RHY: [ ['tone', ['monotone', 'phone'], ['town', 'monogram']], ['lie', ['multiply', 'sky'], ['multi', 'lay']], ['dude', ['multitude', 'food'], ['dud', 'multiply']] ],
warm: [ ['vision', 'Glasses help his vision.'], ['technician', 'A lab technician tests the samples.'] ],
review: [ ['attach', 'Please attach the picture to the letter.'], ['applause', 'The crowd gave loud applause.'] ],
heart: [ ['ninety', 'Zeidy is ninety years old.'], ['height', 'Measure his height.'] ],
sortSay: 'Sort by the number root.', sortHint: 'Tap 🔊. One, many, or a thousand and a thousandth?',
hook: { label: 'Number roots', title: 'One, many, a thousand.', pic: '/pics/ws6-sc-lab.webp', alt: 'The science lab: five jars with blank labels and a blank whiteboard',
 pair: [ { text: 'The scale shows one <b>kilogram</b> of flour.', pic: '/pics/kitchen-scale-with-bowl.webp', alt: 'A digital kitchen scale with a steel bowl on top' },
         { text: 'The middle shape has six straight sides: a <b>polygon</b>.', pic: '/pics/color-wheel.webp', alt: 'A color wheel: a ring of colors around a six-sided shape' } ],
 point: 'Mono is one. Poly and multi are many. Kilo is a thousand. Milli is a thousandth.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The rainbow was ___.</p>', opts: ['multicolored', 'multycolored'], right: 0, n: 'i',
 why: 'multi + colored: multi ends in i. <b>multicolored</b>.', pay: 'multicolored!' },
teach: [
 { label: 'mono', title: 'Watch me spell <em>monorail</em>.', parts: ['mono', 'rail'], notes: ['Root: <b>mono</b>, one.', 'Then <b>rail</b>.'], end: 'mono + rail: a train on one rail.' },
 { label: 'poly, multi', title: 'Now <em>polygon</em>.', parts: ['poly', 'gon'], notes: ['Root: <b>poly</b>, many.', 'Then <b>gon</b>, angles.'], end: 'poly + gon: many angles.' },
 { label: 'kilo, milli', title: 'Now <em>kilometer</em>.', parts: ['kilo', 'meter'], notes: ['Root: <b>kilo</b>, a thousand.', 'Then <b>meter</b>.'], end: 'kilo + meter: a thousand meters.' }
],
who: { kind: 'who', say: 'How do you spell "millimeter"? Who’s right?', show: '<p class="spsent">The ant was one ___ long.</p>',
 opts: [ { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp', say: 'milimeter' }, { name: 'Gavriel', pic: '/pics/ws6-cast-gavriel.webp', say: 'millimeter' } ], right: 1, c: 'millemeter',
 why: 'milli + meter: two l’s. <b>millimeter</b>.', pay: 'Gavriel spelled milli!', hint: 'The root is milli.' },
we3: { w: 'multiply', hint: 'Multi, then ply.' },
par: { who: 'Gedalya', pic: '/pics/ws6-sc-lab.webp', alt: 'The science lab: five jars with blank labels and a blank whiteboard',
 text: 'Today we baked challah. I put one kilagram of flour on the scale. I added water, one millileter at a time. I had to multaply the recipe by two. Then we walked a kilomiter to the bakery. There was a multatude of people there. We cut the dough into a shape with six sides, a polygone.',
 fix: [['kilagram', 'kilogram'], ['millileter', 'milliliter'], ['multaply', 'multiply'], ['kilomiter', 'kilometer'], ['multatude', 'multitude'], ['polygone', 'polygon']] },
oops: { say: 'Eli spelled monotone as manotone. Why is it wrong?', pic: '/pics/ws6-cast-eli.webp', alt: 'Eli',
 wrote: 'He read in a flat <b>manotone</b>.', opts: ['The root mono means one: monotone.', 'Monotone ends in tun.', 'Monotone has two n’s.'], right: 0, n: 'o',
 why: 'mono + tone: <b>monotone</b>.', pay: 'Mono means one!', w: 'monotone' },
done: { say: 'I can spell number roots!', pic: '/pics/ws6-sc-lab.webp', alt: 'The science lab: five jars with blank labels and a blank whiteboard', home: 'Find a kilogram or a milliliter on a box at home.' }
});
