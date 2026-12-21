/* v2/app/g4-words/ws23.js: Grade 4 Word Study, Unit 23 (Vowel team syllables). Code WS.G4.U23.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 23: her skill and words (brain trainer reveal afloat speed staircase oatmeal increase croak sleeve).
   Added (same pattern, until the full list is in): paint, coach, toast. Our own sentences.
   New rule: two vowels that work as a team stay in the same syllable: train · er, re · veal, a · float. Never split a team.
   oatmeal has two teams (oa, ea), so it is taught on its own, not sorted. Builds on: Unit 22 (open syllables). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws23', skill: 'I can spell words with vowel teams.', builds: 'Unit 22: open syllables', teams: 'ai|ee|ea|oa|er|ve|se|st',
say: { tiger: 'ti · ger', beside: 'be · side', foggy: 'fog · gy', trainer: 'train · er (ai stays together)', staircase: 'stair · case (ai stays together)', reveal: 're · veal (ea stays together)', increase: 'in · crease (ea stays together)', afloat: 'a · float (oa stays together)', oatmeal: 'oat · meal (oa and ea)', sleeve: 'sl · ee · v · e' },
groups: [
 { blank: 'ai', bin: 'ai', tap: 'ai', words: ['brain', 'trainer', 'staircase', 'paint'] },
 { blank: 'ee|ea', bin: 'ee, ea', tap: 'ee or ea', words: ['reveal', 'speed', 'increase', 'sleeve'] },
 { blank: 'oa', bin: 'oa', tap: 'oa', words: ['afloat', 'croak', 'coach', 'toast'] }
],
SENT: {
 brain: 'Your ___ helps you think.', trainer: 'The ___ helped me run faster.', staircase: 'Walk up the ___ slowly.', paint: 'We will ___ the sukkah walls.',
 reveal: 'Don’t ___ the surprise!', speed: 'Slow down! Don’t ___.', increase: 'Practice will ___ your skill.', sleeve: 'I rolled up my ___.',
 afloat: 'The raft stayed ___ on the lake.', croak: 'Frogs ___ at night.', coach: 'Our ___ blew the whistle.', toast: 'I like jam on my ___.'
},
CLUE: { reveal: 'to show something hidden', increase: 'to make bigger', afloat: 'resting on top of water', croak: 'the low sound a frog makes', trainer: 'a person who helps you get stronger', staircase: 'a set of stairs' },
RHY: [ ['rain', ['brain', 'train'], ['ran', 'speed']], ['seed', ['speed', 'need'], ['said', 'coach']], ['oak', ['croak', 'soak'], ['ache', 'paint']], ['meal', ['reveal', 'real'], ['mile', 'toast']], ['boast', ['toast', 'coast'], ['best', 'brain']] ],
warm: [ ['tiger', 'A tiger has stripes.'], ['beside', 'Sit beside me.'] ],
review: [ ['foggy', 'It was foggy.'], ['laws', 'The Torah has laws.'] ],
heart: [ ['build', 'We build a sukkah.'], ['great', 'What a great day!'], ['break', 'Don’t break the cup.'] ],
/* THE SCENE (WS4): the lake trip (order WS4-1 #23). Words sort to the dock and the boat by their two vowels side by side; he writes each word on the water. */
scene: { pic: '/pics/ws4-sc-lake.webp', alt: 'Two boys in life jackets on a dock at the lake; a rowboat and a frog on a log',
 places: [ { x: 42, y: 85, w: 22, h: 22 }, { x: 66, y: 85, w: 22, h: 22 }, { x: 59, y: 36, w: 22, h: 22 } ],
 at: { x: 58, y: 58, w: 48 },
 grows: { pieces: ['/pics/ws-w-staircase.webp', '/pics/ws-w-sleeve.webp', '/pics/ws-w-toast.webp'], size: 7, n: 8, path: [[78,72],[97,72],0] } },
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' } ],
sortSay: 'Put each word in its place.', sortHint: 'Tap 🔊. Long a, long e or long o?',
today: 'Two vowels can make one sound.',
hook: { label: 'The lake', title: 'A team stays together.', pic: '/pics/ws4-sc-lake.webp', alt: 'Two boys in life jackets on a dock at the lake; a rowboat and a frog on a log',
 pair: [ { text: 'A leaf stayed <b>afloat</b>.', pic: '/pics/leaf-floating.webp', alt: 'A brown leaf on still water' },
         { text: 'I ate a sweet <b>raisin</b>.', pic: '/pics/ws-w-raisin.webp', alt: 'A small pile of raisins next to a bunch of grapes' } ],
 point: 'A · float: oa stays in one part. Rai · sin: ai stays in one part.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Practice will ___ your skill.</p>', opts: ['increase', 'increse'], right: 0, n: 'increase',
 why: 'in · crease: long e is the team <b>ea</b>.', pay: 'It is ea, a team!' },
teach: [
 { label: 'ai', title: 'Watch me spell <em>trainer</em>.', parts: ['tr', 'ai', 'n', 'er'], notes: ['/tr/. Write <b>tr</b>.', 'Long a. The team <b>ai</b>.', '/n/. Write <b>n</b>.', '/er/. Write <b>er</b>.'], end: 'train · er: trainer.', we: { w: 'paint', hint: 'Long a: ai.' } },
 { label: 'ea', title: 'Now <em>reveal</em>.', parts: ['r', 'e', 'v', 'ea', 'l'], notes: ['/r/. Write <b>r</b>.', 'First part: <b>re</b>. The e says its name. Write <b>e</b>.', '/v/. Write <b>v</b>.', 'Long e again. The team <b>ea</b>.', '/l/. Write <b>l</b>.'], end: 're · veal: reveal.', we: { w: 'increase', hint: 'in, then crease. Long e: ea.' } },
 { label: 'oa', title: 'Now <em>oatmeal</em>.', parts: ['oa', 't', 'm', 'ea', 'l'], notes: ['Long o. The team <b>oa</b>.', '/t/. Write <b>t</b>.', '/m/. Write <b>m</b>.', 'Long e. The team <b>ea</b>.', '/l/. Write <b>l</b>.'], end: 'oat · meal: two teams!', we: { w: 'toast', hint: 'Long o: oa.' } }
],
who: { kind: 'who', say: 'How do you spell "sleeve"? Who’s right?', show: '<p class="spsent">I rolled up my ___.</p>',
 opts: [ { name: 'Yehuda', pic: '/pics/core-c45-cast-yehuda.webp', say: 'sleeve' }, { name: 'Tzvi Hirsch', pic: '/pics/core-c45-cast-tzvi.webp', say: 'sleve' } ], right: 0, c: 'sleave',
 why: 'Long e is the team <b>ee</b>. A word can’t end in v, so add e: <b>sleeve</b>.', pay: 'Yehuda used ee!', hint: 'Which team says long e here?' },
we3: { w: 'coach', hint: 'Spell it: c, then oa, then ch.' },
par: { who: 'Tzvi Hirsch', pic: '/pics/bullfrog.webp', alt: 'A bullfrog by a pond',
 text: 'Our coch took us to the pond. I ate otemeal first. We walked down a stone stercase. A frog began to croke. My leaf stayed aflote. My brane was full of new ideas.',
 fix: [['coch', 'coach'], ['otemeal', 'oatmeal'], ['stercase', 'staircase'], ['croke', 'croak'], ['aflote', 'afloat'], ['brane', 'brain']] },
oops: { say: 'Binyamin spelled speed as sped. Why is it wrong?', pic: '/pics/core-c45-cast-binyamin.webp', alt: 'Binyamin',
 wrote: 'Slow down! Don’t <b>sped</b>.', opts: ['Long e is spelled ee in this word.', 'Speed has ea.', 'Speed ends with e.'], right: 0, n: 'ee',
 why: 'One e is short (sped). Here long e is spelled ee: <b>speed</b>.', pay: 'It is ee for long e!', w: 'speed' },
done: { say: 'I can spell vowel teams!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
