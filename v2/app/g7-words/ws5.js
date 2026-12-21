/* v2/app/g7-words/ws5.js: Level 7 Word Study, Unit 5 (Greek roots therm: heat; hydr: water; path: feeling). Code WS.G7.U05.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 4 (chron, auto, micro and photo).
   New roots: therm means heat (thermometer); hydr means water (hydrant); path means feeling (sympathy).
   The sort hides the root: he hears the word and picks heat, water or feeling. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-boiler.webp', alt: 'The boiler room: four blank gauges, a red valve and the custodian',
 places: [ { x: 52, y: 5, w: 14, h: 12, top: true }, { x: 69, y: 5, w: 14, h: 12, top: true }, { x: 90, y: 5, w: 14, h: 12, top: true } ],
 at: { x: 22, y: 13, w: 18 },
 grows: { pieces: ['/pics/ws6-cut-card.webp'], size: 6, n: 12, path: [[4,96],[60,96],0] } },
cast: [ { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp' } ],
build: true,
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
todayPair: true,
id: 'g7-ws5', skill: 'I can spell words with therm, hydr and path.', builds: 'Unit 4: chron, auto, micro and photo', teams: 'therm|hydr|path|th|ph',
say: { thermometer: 'therm + o + meter', thermos: 'therm + os', thermostat: 'therm + o + stat', thermal: 'therm + al',
 hydrant: 'hydr + ant', hydrate: 'hydr + ate', dehydrated: 'de + hydr + at + ed', hydrogen: 'hydr + o + gen',
 sympathy: 'sym + path + y', empathy: 'em + path + y', sympathetic: 'sym + path + et + ic', apathy: 'a + path + y',
 capture: 'cap + ture', accept: 'ac + cept', microscope: 'micro + scope', photograph: 'photo + graph' },
groups: [
 { blank: 'therm', bin: 'therm: heat', tap: 'therm (heat)', tapSay: 'Tap the words with therm. Therm means heat.', words: ['thermometer', 'thermos', 'thermostat', 'thermal'] },
 { blank: 'hydr', bin: 'hydr: water', tap: 'hydr (water)', tapSay: 'Tap the words with hydr. Hydr means water.', words: ['hydrant', 'hydrate', 'dehydrated', 'hydrogen'] },
 { blank: 'path', bin: 'path: feeling', tap: 'path (feeling)', tapSay: 'Tap the words with path. Path means feeling.', words: ['sympathy', 'empathy', 'sympathetic', 'apathy'] }
],
SENT: {
 thermometer: 'Put the ___ under his tongue to check for a fever.', thermos: 'Abba keeps hot tea in a ___.', thermostat: 'Turn up the ___ to warm the house.', thermal: 'Wear ___ socks in the snow.',
 hydrant: 'The firefighters used the fire ___.', hydrate: 'Drink water to ___ your body.', dehydrated: 'After the long run, he felt ___.', hydrogen: 'Water is made of ___ and oxygen.',
 sympathy: 'We sent a card of ___ to the sad family.', empathy: 'With ___, you feel what your friend feels.', sympathetic: 'The rebbe was kind and ___.', apathy: 'Not caring at all is called ___.'
},
CLUE: { thermostat: 'it controls the heat in a house', hydrant: 'firefighters get water from it', dehydrated: 'needing water badly', apathy: 'not caring at all', empathy: 'feeling what someone else feels', thermos: 'a bottle that keeps drinks hot' },
RHY: [ ['late', ['hydrate', 'plate'], ['lot', 'thermos']], ['hat', ['thermostat', 'cat'], ['hot', 'hydrant']], ['athletic', ['sympathetic', 'pathetic'], ['athlete', 'apathy']] ],
warm: [ ['microscope', 'We saw cells under the microscope.'], ['photograph', 'Zeidy has an old photograph.'] ],
review: [ ['capture', 'The bear tried to capture a fish.'], ['accept', 'Please accept this gift.'] ],
heart: [ ['thorough', 'He did a thorough job.'], ['villain', 'The villain in the story ran away.'] ],
sortSay: 'Sort by the root.', sortHint: 'Tap 🔊. Heat, water or feeling?',
hook: { label: 'Greek roots', title: 'Heat, water, feeling.', pic: '/pics/ws6-sc-boiler.webp', alt: 'The boiler room: four blank gauges, a red valve and the custodian',
 pair: [ { text: 'A cold drink keeps you <b>hydrated</b>.', pic: '/pics/cold-glass-drops.webp', alt: 'A cold glass with lemon slices, with little drops on the outside' },
         { text: 'Dovid is sick. His friends feel <b>sympathy</b>.', pic: '/pics/rd-l1-sick-dovid.webp', alt: 'Dovid sits in bed while two friends visit with a game and cookies' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Turn up the ___ to warm the house.</p>', opts: ['thurmostat', 'thermostat'], right: 1, n: 'thermostat',
 why: 'therm + o + stat: therm means heat. <b>thermostat</b>.', pay: 'thermostat!' },
teach: [
 { label: 'therm', title: 'Watch me spell <em>thermometer</em>.', parts: ['therm', 'o', 'meter'], notes: ['Root: <b>therm</b>, heat.', 'Then the letter <b>o</b>.', 'Then <b>meter</b>, measure.'], end: 'therm + o + meter: thermometer. It measures heat.' },
 { label: 'hydr', title: 'Now <em>hydrant</em>.', parts: ['hydr', 'ant'], notes: ['Root: <b>hydr</b>, water.', 'Then <b>ant</b>.'], end: 'hydr + ant: hydrant. It gives water.' },
 { label: 'path', title: 'Now <em>sympathy</em>.', parts: ['sym', 'path', 'y'], notes: ['Prefix: <b>sym</b>, with.', 'Root: <b>path</b>, feeling.', 'Then <b>y</b>.'], end: 'sym + path + y: sympathy. Feeling with someone.' }
],
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">With ___, you feel what your friend feels.</p>',
 opts: [ { name: 'Eli', pic: '/pics/ws6-cast-eli.webp', say: 'empathee' }, { name: 'Benny', pic: '/pics/ws6-cast-benny.webp', say: 'empathy' } ], right: 1, c: 'empethy',
 why: 'em + path + y: path means feeling. <b>empathy</b>.', pay: 'Benny used path!', hint: 'The root is path.' },
we3: { w: 'dehydrated', hint: 'It is de, then hydr, then ated.' },
par: { who: 'Shloimy', pic: '/pics/thermometer.webp', alt: 'An old wall thermometer with numbers on its scale',
 text: 'It was a hot day at camp. The thermomiter showed it was very hot. I felt dehidrated. I needed to hidrate. I drank from my thermus. Then the counselor opened the fire hydrent so we could cool off. He was very simpathetic.',
 fix: [['thermomiter', 'thermometer'], ['dehidrated', 'dehydrated'], ['hidrate', 'hydrate'], ['thermus', 'thermos'], ['hydrent', 'hydrant'], ['simpathetic', 'sympathetic']] },
oops: { say: 'Akiva spelled thermos as thurmos. Why is it wrong?', pic: '/pics/ws6-cast-akiva.webp', alt: 'Akiva',
 wrote: 'Abba keeps hot tea in a <b>thurmos</b>.', opts: ['The root therm is spelled with er: thermos.', 'The root is thurm, like hurt.', 'The root is hydr: hydrmos.'], right: 0, n: 'e',
 why: 'therm + os: <b>thermos</b>.', pay: 'Therm means heat!', w: 'thermos' },
done: { say: 'I can spell therm, hydr and path words!', pic: '/pics/ws6-sc-boiler.webp', alt: 'The boiler room: four blank gauges, a red valve and the custodian', home: 'Find a thermometer or a thermos. Spell both words.' }
});
