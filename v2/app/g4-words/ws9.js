/* v2/app/g4-words/ws9.js: Grade 4 Word Study, Unit 9 (r-controlled vowels /\u00e4r/ and /\u00f4r/). Code WS.G4.U09.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 9: her skill and words (dart argue charge fort worn guard spark carpet morning stormy).
   Added (same pattern, until the full list is in): torch, horn. Our own sentences.
   New rule: when r comes after a vowel, the r changes the sound: ar says /\u00e4r/ (car), or says /\u00f4r/ (for). guard has a silent u.
   Builds on: Unit 8 (blends). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws9', skill: 'I can spell words with ar and or.', builds: 'Unit 8: three-letter blends', teams: 'ar|or|ue',
say: { guard: 'g \u00b7 (silent u) \u00b7 ar \u00b7 d', charge: 'ch \u00b7 ar \u00b7 ge (ge says /j/)', argue: 'ar \u00b7 g \u00b7 ue' },
groups: [
 { blank: 'ar', bin: 'ar', tap: 'ar', words: ['dart', 'spark', 'charge', 'guard', 'argue', 'carpet'] },
 { blank: 'or', bin: 'or', tap: 'or', words: ['fort', 'worn', 'torch', 'horn', 'morning', 'stormy'] }
],
SENT: {
 dart: 'The fish can ___ under a rock.', spark: 'A ___ flew from the fire.', charge: 'The store did not ___ us for the bag.', guard: 'A ___ stood at the gate.',
 fort: 'We built a ___ out of snow.', worn: 'My old shoes are ___ out.', torch: 'He held a ___ in the dark cave.', horn: 'We heard the shofar, a ram\u2019s ___.',
 argue: 'Brothers should not ___.', carpet: 'The new ___ in shul is red.', morning: 'We daven Shacharis in the ___.', stormy: 'It was a ___ night.'
},
CLUE: { dart: 'to move very fast', worn: 'used a lot and old', guard: 'a person who keeps watch', fort: 'a strong building for safety', argue: 'to fight with words', torch: 'a light you carry' },
RHY: [ ['cart', ['dart', 'start'], ['cut', 'horn']], ['park', ['spark', 'dark'], ['perk', 'worn']], ['corn', ['horn', 'worn'], ['car', 'dart']], ['short', ['fort', 'sport'], ['shirt', 'guard']], ['porch', ['torch', 'scorch'], ['patch', 'spark']] ],
warm: [ ['throat', 'Drink tea for a sore throat.'], ['splash', 'The ducks splash.'] ],
review: [ ['kitchen', 'We bake in the kitchen.'], ['incorrect', 'That answer is incorrect.'] ],
heart: [ ['heart', 'I love you with all my heart.'], ['warm', 'Wear a warm coat.'], ['word', 'Spell the word.'] ],
sortSay: 'Sort by the vowel and r.', sortHint: 'Listen: car or for?',
/* THE SCENE (WS4, order WS4-1 #9, arrived 2026-12-21): the snow fort. He puts each word on the snow block of ar or or and writes each word on the bottom row of blocks. What grows: the pictures of the words come in. */
scene: { pic: '/pics/ws4-sc-snow-fort.webp', alt: 'A snow fort: two boys lean on a wall of six blank snow blocks; a flashlight and a shofar on top',
 places: [ { x: 30, y: 52, w: 18, h: 20 }, { x: 70.5, y: 52, w: 19, h: 20 } ],
 at: { x: 50, y: 76, w: 56 },
 grows: { pieces: ['/pics/ws-w-fort.webp', '/pics/ws-w-torch.webp', '/pics/ws-w-horn.webp', '/pics/ws-w-carpet.webp'], size: 7, n: 10, path: [[25, 8], [60, 8], 0] } },
today: 'Spell ar and or.',
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Binyamin', pic: '/pics/core-c45-cast-binyamin.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' } ],
hook: { label: 'Stormy morning', title: 'The r changes the vowel.', pic: '/pics/ws4-sc-snow-fort.webp', alt: 'Two boys by a snow fort with blank snow blocks',
 pair: [ { text: 'A shofar is a ram’s <b>horn</b>.', pic: '/pics/ws-w-horn.webp', alt: 'A curved ram\'s horn shofar' },
         { text: 'We sat on a soft <b>carpet</b>.', pic: '/pics/ws-w-carpet.webp', alt: 'A rolled-out red patterned carpet, plain pattern' } ],
 point: 'Horn has or. Carpet has ar. The r changes the sound of the vowel before it.' },
hookb: { kind: 'pick', say: 'Which word has ar, like car?', show: '<p class="spsent">The letters ar say /\u00e4r/, like car.</p>', opts: ['spark', 'sport'], right: 0, n: 'spark',
 why: '<b>Spark</b>: sp \u00b7 ar \u00b7 k.', pay: 'It is ar, like car!' },
teach: [
 { label: 'ar', title: 'Watch me spell <em>carpet</em>.', parts: ['c', 'ar', 'p', 'e', 't'], notes: ['/k/. Write <b>c</b>.', '/\u00e4r/, like car. Write <b>ar</b>.', '/p/. Write <b>p</b>.', 'A quick e. Write <b>e</b>.', '/t/. Write <b>t</b>.'], end: 'car + pet: carpet.', we: { w: 'spark', hint: 's, p, then ar, then k.' } },
 { label: 'or', title: 'Now <em>torch</em>.', parts: ['t', 'or', 'ch'], notes: ['/t/. Write <b>t</b>.', '/\u00f4r/, like for. Write <b>or</b>.', '/ch/ after r. Write just <b>ch</b>.'], end: 'It is or, then ch: torch.', we: { w: 'horn', hint: 'h, then or, then n.' } },
 { label: 'guard', title: 'Now <em>guard</em>.', parts: ['g', 'u', 'ar', 'd'], notes: ['/g/. Write <b>g</b>.', 'A silent <b>u</b>. You don\u2019t hear it!', '/\u00e4r/. Write <b>ar</b>.', '/d/. Write <b>d</b>.'], end: 'Spell it g, silent u, ar, d: guard.', we: { w: 'charge', hint: 'ch, then ar, then ge.' } }
],
who: { kind: 'who', say: 'How do you spell "morning"? Who\u2019s right?', show: '<p class="spsent">We daven Shacharis in the ___.</p>',
 opts: [ { name: 'Dovid', pic: '/pics/core-c45-cast-dovid.webp', say: 'moring' }, { name: 'Yehuda', pic: '/pics/core-c45-cast-yehuda.webp', say: 'morning' } ], right: 1, c: 'morrning',
 why: 'Say it in parts: <b>morn</b> \u00b7 <b>ing</b>. Don\u2019t lose the n! <b>Morning</b>.', pay: 'Yehuda kept morn!', hint: 'Clap it: morn-ing.' },
we3: { w: 'fort', hint: 'Spell it: f, then or, then t.' },
par: { who: 'Avrumi', pic: '/pics/core-c45-b2-ch3.webp', alt: 'Two boys in the rain',
 text: 'One stormie morning we hiked to an old fourt. A gard let us in. I held a tortch. My boots were worne out. My brother and I did not argew at all.',
 fix: [['stormie', 'stormy'], ['fourt', 'fort'], ['gard', 'guard'], ['tortch', 'torch'], ['worne', 'worn'], ['argew', 'argue']] },
oops: { say: 'Avrumi spelled spark as spork. Why is it wrong?', pic: '/pics/core-c45-cast-avrumi.webp', alt: 'Avrumi',
 wrote: 'A <b>spork</b> flew from the fire.', opts: ['It says /\u00e4r/, like car: ar.', 'spark has or, like for.', 'spark needs a silent e.'], right: 0, n: 'ar',
 why: 'Say the parts: sp \u00b7 ar \u00b7 k: <b>spark</b>, like park.', pay: 'It is ar, like car!', w: 'spark' },
done: { say: 'I can spell ar and or words!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
