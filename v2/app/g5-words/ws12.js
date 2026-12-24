/* v2/app/g5-words/ws12.js: Grade 5 Word Study, Unit 12 (Open syllables: vowel next to vowel, V/V). Code WS.G5.U12.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 12: her skill and all 20 words (video poet riot piano diary radio ideas ruin diet patriot fluid rodeo cruel genuine casual trial fuel meteor diameter meander); review recent closet minus situation variety.
   New rule: when two vowels sit side by side but each says its own sound, split between them: ri · ot, po · et. They are not a team.
   Sorted by the vowel pair. Builds on: Unit 11 (open syllables). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws12', skill: 'I can split two vowels that are not a team.', builds: 'Unit 11: open syllables', teams: 'er|or|y',
scene: { pic: '/pics/ws3-u06-music.webp', alt: 'The music room at night: hook rails, two music stands, a moon in the round window and a blank sign; two boys',
 /* S1-FIX 2026-12-22: library scene (art rule a) while order WS5-1 never came: each vowel-pair pile hangs on the hook rail; he spells each word on the open wall by the music stands; a piece is added with each first-try right answer */
 places: [{ x: 46, y: 23, w: 11, h: 14 }, { x: 58.5, y: 23, w: 11, h: 14 }, { x: 71, y: 23, w: 11, h: 14 }],
 at: { x: 52, y: 52, w: 40 },
 grows: { pieces: ['/pics/ws-w-radio.webp', '/pics/ws-w-piano.webp'], size: 7, n: 8, path: [[10,90],[60,90],0] } },
say: { video: 'vid · e · o', ideas: 'i · de · as', rodeo: 'ro · de · o', meteor: 'me · te · or', meander: 'me · an · der', poet: 'po · et',
 riot: 'ri · ot', diary: 'di · a · ry', diet: 'di · et', trial: 'tri · al', piano: 'pi · an · o', radio: 'ra · di · o', patriot: 'pa · tri · ot', diameter: 'di · am · e · ter',
 fluid: 'flu · id', ruin: 'ru · in', cruel: 'cru · el', genuine: 'gen · u · ine (ine says /in/)', casual: 'cas · u · al (s says /zh/)', fuel: 'fu · el',
 recent: 're · cent', closet: 'clos · et', minus: 'mi · nus', situation: 'sit · u · a · tion', variety: 'va · ri · e · ty', create: 'cre · ate', lion: 'li · on' },
groups: [
 { blank: 'ia|io|ie', bin: 'ia, io, ie', tap: 'ia, io or ie', tapSay: 'Tap words with ia, io or ie.', words: ['riot', 'diary', 'diet', 'trial', 'piano', 'radio', 'patriot', 'diameter'] },
 { blank: 'ea|eo|oe', bin: 'ea, eo, oe', tap: 'ea, eo or oe', tapSay: 'Tap words with ea, eo or oe.', words: ['video', 'ideas', 'rodeo', 'meteor', 'meander', 'poet'] },
 { blank: 'ui|ue|ua', bin: 'ui, ue, ua', tap: 'ui, ue or ua', tapSay: 'Tap words with ui, ue or ua.', words: ['fluid', 'ruin', 'cruel', 'genuine', 'casual', 'fuel'] }
],
SENT: {
 riot: 'The angry crowd started a ___.', diary: 'He writes in his ___ every night.', diet: 'Fruit is part of a healthy ___.', trial: 'The judge began the ___.', piano: 'Moshe plays the ___ at the simcha.', radio: 'Tatty heard the news on the ___.', patriot: 'A ___ loves his country.', diameter: 'The ___ goes across the middle of a circle.',
 video: 'We watched a ___ about bees.', ideas: 'Write down all your ___.', rodeo: 'Cowboys ride horses at a ___.', meteor: 'A shooting star is also called a ___.', meander: 'The stream seems to ___ through the field.', poet: 'Dovid HaMelech was a great ___.',
 fluid: 'Water is a ___.', ruin: 'Rain will ___ the picnic.', cruel: 'It is ___ to tease a cat.', genuine: 'This ring is real, ___ gold.', casual: 'Wear ___ clothes on the trip.', fuel: 'The truck needs more ___.'
},
CLUE: { patriot: 'someone who loves his country', meander: 'to wander, winding back and forth', fluid: 'something that flows, like water', genuine: 'real, not fake', diameter: 'a line across a circle through its center', casual: 'relaxed, not fancy' },
RHY: [ ['riot', ['quiet', 'diet'], ['ride', 'fluid']], ['trial', ['dial', 'vial'], ['trail', 'meteor']], ['fuel', ['jewel', 'duel'], ['fool', 'piano']] ],
warm: [ ['recent', 'This is my most recent test.'], ['closet', 'Hang your coat in the closet.'] ],
review: [ ['minus', 'Nine minus four is five.'], ['situation', 'Stay calm in a hard situation.'] ],
heart: [ ['ocean', 'The ocean is deep.'], ['sugar', 'Tea with sugar, please.'], ['island', 'We sailed to an island.'] ],
sortSay: 'Sort by the two vowels side by side.', sortHint: 'Find the two vowels side by side.',
hook: { label: 'The radio', title: 'Split the two vowels.', pic: '/pics/core-c45-b2-ch8-wide.webp', alt: 'A ranger arrives with his radio while a search dog greets a boy',
 pair: [ { text: 'The ranger spoke on his <b>radio</b>.', pic: '/pics/ws-w-radio.webp', alt: 'An old wooden radio' },
         { text: 'Zeidy plays the <b>piano</b>.', pic: '/pics/ws-w-piano.webp', alt: 'A black piano' } ],
 point: 'Ra · di · o and pi · an · o: two vowels sit side by side, but each says its own sound. Split them.' },
hookb: { kind: 'pick', say: 'Which way do you clap it?', show: '<p class="spsent">The angry crowd started a ___.</p>', opts: ['riot (one part)', 'ri · ot'], right: 1, n: 'io',
 why: '<b>Ri · ot</b>: i says its name, then o says its own sound.', pay: 'ri · ot!' },
teach: [
 { label: 'i + o', title: 'Watch me spell <em>patriot</em>.', we: { w: 'riot', hint: 'i and o in two parts, like patriot.' }, parts: ['pa', 'tri', 'ot'], notes: ['First part: <b>pa</b>. Open, long a.', 'Next: <b>tri</b>. Here i says /ee/.', 'Last: <b>ot</b>. The o starts its own part.'], end: 'pa · tri · ot: patriot.' },
 { label: 'e + o', title: 'Now <em>meteor</em>.', we: { w: 'rodeo', hint: 'e and o in two parts, like meteor.' }, parts: ['me', 'te', 'or'], notes: ['<b>me</b>: long e.', '<b>te</b>: long e again.', '<b>or</b>: the o starts its own part.'], end: 'me · te · or: meteor.' },
 { label: 'u + e: cruel', title: 'Now <em>cruel</em>.', we: { w: 'fuel', hint: 'u and e in two parts, like cruel.' }, parts: ['cru', 'el'], notes: ['<b>cru</b>: u says /oo/.', '<b>el</b>: the e says its own sound.'], end: 'cru · el: cruel.' }
],
who: { kind: 'who', say: 'How do you spell "diet"? Who’s right?', show: '<p class="spsent">Fruit is part of a healthy ___.</p>',
 opts: [ { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'dyet' }, { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'diet' } ], right: 1, c: 'diat',
 why: 'di · et: two vowels, two parts. <b>Diet</b>.', pay: 'Shmuli split the vowels!', hint: 'Clap it: di-et.' },
we3: { w: 'piano', hint: 'Spell it: pi, then an, then o.' },
par: { who: 'Yehuda', pic: '/pics/core-c45-b2-ch8-wide.webp', alt: 'A ranger with his radio',
 text: 'Last night I wrote in my diery. We saw a metior in the sky. Then we watched a vidio. Zeidy played the piana. It was a ginuine treat. The cold did not ruen it.',
 fix: [['diery', 'diary'], ['metior', 'meteor'], ['vidio', 'video'], ['piana', 'piano'], ['ginuine', 'genuine'], ['ruen', 'ruin']] },
oops: { say: 'Avi spelled fuel as fule. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'The truck needs more <b>fule</b>.', opts: ['fu · el: two parts, u then e.', 'Fuel has a silent e.', 'Fuel ends with ul.'], right: 0, n: 'ue',
 why: 'fu · el: <b>fuel</b>.', pay: 'It is u, then e!', w: 'fuel' },
done: { say: 'I can split two vowels!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
