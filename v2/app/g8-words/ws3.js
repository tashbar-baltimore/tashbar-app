/* v2/app/g8-words/ws3.js: Level 8 Word Study, Unit 3 (Greek roots phys, astr, cycl). Code WS.G8.U03.
   SOURCE: seat WS6 (session_01T5wrckMiz7NRSEWdjMijBZ), the Level 8 skill list (docs/v2-all/pieces/words-678.md); builds on Unit 2.
   New roots: phys means nature or the body (physics, physical), astr and aster mean star (astronaut, asteroid), cycl means circle
   or wheel (bicycle). Greek spellings: ph says f, y says short i or long i. Engine: ../g2-words/ws-unit.js. Scene: P8, the rooftop telescope (WS6-2); the scene, its places and the page are in. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-rooftop.webp', alt: 'The rooftop at night: a telescope, the moon, and a chalkboard with four empty circles',
 places: [ { x: 20, y: 2, w: 16, h: 10, top: true }, { x: 44, y: 2, w: 16, h: 10, top: true }, { x: 88, y: 2, w: 16, h: 10, top: true } ],
 at: { x: 87, y: 55, w: 20 },
 grows: { pieces: ['/pics/ws6-cut-card.webp'], size: 6, n: 12, path: [[6,93],[70,93],0] } },
shufPicks: true,
build: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
cast: [ { name: 'Benny', pic: '/pics/ws6-cast-benny.webp' } ],
todayPair: true,
id: 'g8-ws3', skill: 'I can spell words with the Greek roots phys, astr and cycl.', builds: 'Unit 2: grad, gress, sequ and secu', teams: 'phys|astr|aster|cycl',
say: { physical: 'phys + i + cal: the body', physics: 'phys + ics: how nature works', physicist: 'phys + i + cist', physician: 'phys + ician: a doctor',
 astronaut: 'astr + o + naut: star sailor', astronomy: 'astr + o + nomy', asteroid: 'aster + oid: like a star', disaster: 'dis + aster: a bad star',
 bicycle: 'bi + cycl + e: two wheels', recycle: 're + cycl + e: around again', cyclone: 'cycl + one: a circle of wind', encyclopedia: 'en + cycl + o + pedia',
 progress: 'pro + gress', sequence: 'se + quence', microscope: 'micro + scope', thermometer: 'ther + mom + e + ter' },
groups: [
 { blank: '^phys', bin: 'phys: body', tap: 'phys', tapSay: 'Tap the words with phys.', words: ['physical', 'physics', 'physicist', 'physician'] },
 { blank: 'aste?r', bin: 'astr, aster: star', tap: 'astr or aster', tapSay: 'Tap the words with astr or aster.', words: ['astronaut', 'astronomy', 'asteroid', 'disaster'] },
 { blank: 'cycl', bin: 'cycl: circle', tap: 'cycl', tapSay: 'Tap the words with cycl.', words: ['bicycle', 'recycle', 'cyclone', 'encyclopedia'] }
],
SENT: {
 physical: 'Running is good ___ exercise.', physics: 'In ___ class we learned why a ball falls.', physicist: 'A ___ studies light, heat and motion.', physician: 'The ___ checked my heart.',
 astronaut: 'The ___ walked on the moon.', astronomy: 'In ___ we learn the names of the stars.', asteroid: 'An ___ is a big rock that flies through space.', disaster: 'The flood was a ___ for the town.',
 bicycle: 'He rides his ___ to school.', recycle: 'We ___ old newspapers.', cyclone: 'The ___ spun its winds around and around.', encyclopedia: 'Look up Mars in the ___.'
},
CLUE: { physicist: 'a scientist who studies physics', astronomy: 'the study of stars and planets', asteroid: 'a rock flying in space', cyclone: 'a storm with winds that spin in a circle', encyclopedia: 'a big book of facts on many topics', physical: 'having to do with the body' },
RHY: [ ['cycle', ['recycle', 'motorcycle'], ['circle', 'cyclone']], ['master', ['disaster', 'faster'], ['mister', 'asteroid']], ['zone', ['cyclone', 'phone'], ['zoom', 'cycle']] ],
warm: [ ['progress', 'The chart shows our progress.'], ['sequence', 'Put the pictures in the right sequence.'] ],
review: [ ['microscope', 'We saw cells under the microscope.'], ['thermometer', 'The thermometer showed it was hot.'] ],
heart: [ ['island', 'We sailed to a small island.'], ['colonel', 'The colonel led the soldiers.'] ],
sortSay: 'Sort by the root.', sortHint: 'Tap 🔊. Phys, astr or aster, or cycl?',
hook: { label: 'Roots phys, astr, cycl', title: 'Nature, stars, circles.', pic: '/pics/ws6-sc-rooftop.webp', alt: 'The rooftop at night: a telescope, the moon, and a chalkboard with four empty circles',
 pair: [ { text: 'An <b>astronaut</b> on the moon.', pic: '/pics/astronaut-on-the-moon.webp', alt: 'An astronaut in a white space suit standing on the gray surface of the Moon' },
         { text: 'A <b>bicycle</b> has two wheels.', pic: '/pics/bicycle-at-rack.webp', alt: 'A bicycle with orange wheels parked at a metal bike rack' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">In ___ class we learned why a ball falls.</p>', opts: ['fysics', 'physics'], right: 1, n: 'ph',
 why: 'A Greek root: f is spelled ph. <b>physics</b>.', pay: 'physics!' },
teach: [
 { label: 'phys', title: 'Watch me spell <em>physical</em>.', parts: ['phys', 'i', 'cal'], notes: ['The root <b>phys</b>: nature, the body.', 'f is ph. The short i is y.'], end: 'phys + i + cal: physical.', we: { w: 'physics', hint: 'Like physical: phys, then ics.' } },
 { label: 'astr', title: 'Now <em>astronaut</em>.', parts: ['astr', 'o', 'naut'], notes: ['The root <b>astr</b> means star.', 'Then <b>o</b>. Naut means sailor.'], end: 'astr + o + naut: astronaut.', we: { w: 'asteroid', hint: 'Star can be aster: aster, then oid.' } },
 { label: 'cycl', title: 'Now <em>bicycle</em>.', parts: ['bi', 'cycl', 'e'], notes: ['<b>Bi</b> means two.', 'The root <b>cycl</b> means circle, wheel.'], end: 'bi + cycl + e: bicycle.', we: { w: 'recycle', hint: 'Like bicycle: re, cycl, then e.' } }
],
reteach: { way: 'One picture for each root', teach: [
 { title: 'Star: <em>asteroid</em>.', parts: ['aster', 'oid'], notes: ['Star is <b>aster</b>.', 'A rock that shines like a star.'], end: 'Star: astr, aster.' },
 { title: 'Circle: <em>recycle</em>.', parts: ['re', 'cycl', 'e'], notes: ['The paper goes around again.', 'Circle is <b>cycl</b>, with y.'], end: 'Circle: cycl.' } ] },
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">We ___ old newspapers.</p>',
 opts: [ { name: 'Gavriel', pic: '/pics/ws6-cast-gavriel.webp', say: 'recycle' }, { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp', say: 'resycle' } ], right: 0, c: 'recicle',
 why: 'The root cycl: c, y, c, l. <b>recycle</b>.', pay: 'Gavriel kept cycl!', hint: 'The root is cycl.' },
we3: { w: 'astronomy', hint: 'Astr, o, then nomy.' },
par: { who: 'Benny', pic: '/pics/ws6-sc-rooftop.webp', alt: 'The rooftop at night: a telescope, the moon, and a chalkboard with four empty circles',
 text: 'Last night we went up to the roof with Mr. Gross. We looked through the telescope. He told us about astronimy. We saw where an asteriod once flew. He showed us a picture of an astronot. Gavriel looked it up in the encyclapedia. Mr. Gross is a fisics teacher. Next we will recicle the old star charts.',
 fix: [['astronimy', 'astronomy'], ['asteriod', 'asteroid'], ['astronot', 'astronaut'], ['encyclapedia', 'encyclopedia'], ['fisics', 'physics'], ['recicle', 'recycle']] },
oops: { say: 'Akiva spelled physical as fisical. Why is it wrong?', pic: '/pics/ws6-cast-akiva.webp', alt: 'Akiva',
 wrote: 'Running is good <b>fisical</b> exercise.', opts: ['The Greek root phys: f is ph, and i is y.', 'The root is fis: f is f.', 'The root is phis: i is i.'], right: 0, n: 'phys',
 why: 'phys + i + cal: <b>physical</b>.', pay: 'The root phys!', w: 'physical' },
done: { say: 'I can spell phys, astr and cycl words!', pic: '/pics/ws6-sc-rooftop.webp', alt: 'The rooftop at night: a telescope, the moon, and a chalkboard with four empty circles', home: 'Find something at home you can recycle. Spell recycle.' }
});
