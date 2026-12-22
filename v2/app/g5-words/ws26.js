/* v2/app/g5-words/ws26.js: Grade 5 Word Study, Unit 26 (Words with Latin roots). Code WS.G5.U26.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 26: her skill and all 20 words (subtraction transportation missile portable intermission committee respect transport tractor spectator attraction export inspector distract spectacle inspect mission import dismiss suspect); review telescope astronaut photograph spectacular protractor.
   New rule: a root holds the meaning and keeps its spelling: port = carry, spect = look, tract = pull, miss or mit = send.
   The sort hides the root: he hears the word, finds the root by its meaning and sound. Builds on: Unit 23. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws26', skill: 'I can spell words with the roots port, spect, tract and miss.', builds: 'Unit 23: prefixes', teams: 'port|spect|tract|miss|mitt|tion|ion',
today: 'Spell words with port, spect, tract, miss.',
scene: { pic: '/pics/ws5-u26-port.webp', alt: 'Dovid and a dock worker watch a crane lift a crate at a busy harbor',
 /* the piles sit on the blank signs in the picture (one per group); he spells each word on the sign at `at`; a piece is added with each first-try right answer */
 places: [{ x: 42, y: 22, w: 18, h: 14 }, { x: 78, y: 30, w: 16, h: 14 }, { x: 58, y: 64, w: 16, h: 14 }, { x: 90, y: 72, w: 16, h: 14 }],
 at: { x: 46, y: 90, w: 70 },
 grows: { pieces: ['/pics/ws5-u26-crate.webp'], size: 5, n: 6, path: [[66,96], [98,96], 0] } },
say: { transport: 'trans + port', transportation: 'trans + port + a + tion', portable: 'port + able', export: 'ex + port', import: 'im + port',
 respect: 're + spect', inspect: 'in + spect', inspector: 'in + spect + or', spectator: 'spect + a + tor', spectacle: 'spect + a + cle', suspect: 'su + spect',
 subtraction: 'sub + tract + ion', tractor: 'tract + or', attraction: 'at + tract + ion', distract: 'dis + tract',
 missile: 'miss + ile', mission: 'miss + ion', dismiss: 'dis + miss', intermission: 'inter + miss + ion', committee: 'com + mitt + ee',
 telescope: 'tele + scope', photograph: 'photo + graph (ph says “f”)', location: 'locate: drop e, + ion', decoration: 'decorate: drop e, + ion' },
groups: [
 { blank: 'port', bin: 'port: carry', tap: 'port (carry)', tapSay: 'Tap the words with port: carry.', words: ['transportation', 'portable', 'transport', 'export', 'import'] },
 { blank: 'spect', bin: 'spect: look', tap: 'spect (look)', tapSay: 'Tap the words with spect: look.', words: ['respect', 'spectator', 'inspector', 'spectacle', 'inspect', 'suspect'] },
 { blank: 'tract', bin: 'tract: pull', tap: 'tract (pull)', tapSay: 'Tap the words with tract: pull.', words: ['subtraction', 'tractor', 'attraction', 'distract'] },
 { blank: 'miss|mitt', bin: 'miss, mit: send', tap: 'miss or mit (send)', tapSay: 'Tap the words with miss or mit: send.', words: ['missile', 'intermission', 'committee', 'mission', 'dismiss'] }
],
SENT: {
 transportation: 'A bus is our ___ to school.', portable: 'A ___ radio is easy to carry.', transport: 'Trucks ___ food to the store.', export: 'Some farms ___ apples to other lands.', import: 'We ___ some fruit from far away.',
 respect: 'We show ___ to our parents.', spectator: 'Each ___ cheered for the team.', inspector: 'The ___ checked the new house.', spectacle: 'The fireworks were a great ___.', inspect: 'Abba will ___ the sukkah.', suspect: 'I ___ that the cake is gone.',
 subtraction: 'Ten take away four is a ___ problem.', tractor: 'The farmer drove his ___.', attraction: 'The zoo is a big ___.', distract: 'Don’t ___ your friend in class.',
 missile: 'The ___ flew high into the sky.', intermission: 'We ate a snack at ___.', committee: 'The ___ planned the dinner.', mission: 'Our ___ is to help Bubby move.', dismiss: 'Rebbi will ___ us at three.'
},
CLUE: { spectacle: 'something amazing to see', committee: 'a group that plans something', intermission: 'a break in the middle of a show', missile: 'a thing sent flying', export: 'to send goods out to another land', suspect: 'to think something is true' },
RHY: [ ['act', ['tract', 'fact'], ['track', 'miss']], ['kiss', ['miss', 'dismiss'], ['mess', 'port']], ['collect', ['inspect', 'respect'], ['inside', 'tractor']] ],
warm: [ ['location', 'We found a good location.'], ['decoration', 'We hung a decoration.'] ],
review: [ ['telescope', 'Look through the telescope.'], ['photograph', 'Take a photograph of us.'] ],
heart: [ ['science', 'We learn science in class.'], ['sword', 'The knight had a sword.'] ],
sortSay: 'Sort by the main part.', sortHint: 'Tap 🔊. Which main part do you hear?',
hook: { label: 'The train', title: 'Roots keep their spelling.', pic: '/pics/ws-w-train.webp', alt: 'A red steam train engine',
 pair: [ { text: 'Trains <b>transport</b> people.' },
         { text: 'Workers <b>inspect</b> the engine.' } ],
 point: 'Port means carry: transport. Spect means look: inspect. The root keeps its spelling. Mit can double its t: committee.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Trucks ___ food to the store.</p>', opts: ['transpore', 'transport'], right: 1, n: 'transport',
 why: 'trans + port: <b>transport</b>.', pay: 'transport!' },
teach: [
 { label: 'port', title: 'Watch me spell <em>transport</em>.', parts: ['trans', 'port'], notes: ['First part: <b>trans</b>, across.', 'Root: <b>port</b>, carry. Spell it whole.'], end: 'trans + port: transport. Carry across.' },
 { label: 'spect', title: 'Now <em>inspect</em>.', parts: ['in', 'spect'], notes: ['First part: <b>in</b>.', 'Root: <b>spect</b>, look. Spell it s, p, e, c, t.'], end: 'in + spect: inspect. Look into it.' },
 { label: 'tract', title: 'Now <em>tractor</em>.', parts: ['tract', 'or'], notes: ['Root: <b>tract</b>, pull.', 'Add <b>or</b>: a thing that does it.'], end: 'tract + or: tractor. It pulls!' }
],
who: { kind: 'who', say: 'How do you spell "spectator"? Who’s right?', show: '<p class="spsent">Each ___ cheered for the team.</p>',
 opts: [ { name: 'Dovid', pic: '/pics/core-f-cast-dovid.webp', say: 'spectator' }, { name: 'Chaim', pic: '/pics/core-f-cast-chaim.webp', say: 'specktator' } ], right: 0, c: 'spectater',
 why: 'The root is spect: no k. <b>Spectator</b>: one who looks.', pay: 'Dovid kept the root!', hint: 'Spell the root spect first.' },
we3: { w: 'attraction', hint: 'It is at, then tract, then ion.' },
par: { who: 'Yehuda', pic: '/pics/ws-w-train.webp', alt: 'A red steam train engine',
 text: 'We took a train for transportasion. We passed a big tracter on a farm. Abba let me inspeck the engine. There was an intermision for lunch. The trip was a great atraction. Every spectater smiled.',
 fix: [['transportasion', 'transportation'], ['tracter', 'tractor'], ['inspeck', 'inspect'], ['intermision', 'intermission'], ['atraction', 'attraction'], ['spectater', 'spectator']] },
oops: { say: 'Avi spelled dismiss as dismis. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'Rebbi will <b>dismis</b> us at three.', opts: ['The root is miss: keep both s’s.', 'Dismiss starts with dys.', 'Dismiss ends in e.'], right: 0, n: 's',
 why: 'dis + miss: <b>dismiss</b>.', pay: 'Keep the root whole!', w: 'dismiss' },
done: { say: 'I can spell words with Latin roots!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
