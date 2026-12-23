/* v2/app/g5-words/ws16.js: Grade 5 Word Study, Unit 16 (Final /ul/ and /un/). Code WS.G5.U16.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 16: her skill and all 20 words (slogan woolen listen heron frighten lengthen captain mountain sandal signal global bushel marvel barrel practical pretzel fable chuckle angle nozzle); review scissors pillar governor dungeon salmon.
   New rule: the soft ending /un/ can be spelled en, an, on or ain; /ul/ can be al, el or le. You cannot hear which, so look at the word and learn it.
   Helpers: a verb made from a noun often adds en (fright, frighten; length, lengthen). Builds on: Units 14-15. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws16', skill: 'I can spell the endings en, an, on, ain, al, el, le.', builds: 'Units 14-15: le, al, el and er, or, ar endings', teams: 'oo|ou|ai|ng|gth|sh|ck|tz|zz',
today: 'Spell the endings: en, an, al, el, le.',
scene: { pic: '/pics/ws5-u16-trail.webp', alt: 'Binyamin and Tzvi hike up a mountain trail past blank wooden trail markers',
 /* the piles sit on the blank signs in the picture (one per group); he spells each word on the sign at `at`; a piece is added with each first-try right answer */
 places: [{ x: 16, y: 74, w: 22, h: 14 }, { x: 72, y: 68, w: 20, h: 14 }, { x: 64, y: 22, w: 20, h: 14 }, { x: 90, y: 24, w: 18, h: 14 }],
 at: { x: 24, y: 74, w: 40 },
 grows: { pieces: ['/pics/ws5-u16-flag.webp', '/pics/ws-w-heron.webp', '/pics/ws-w-mountain.webp'], size: 5, n: 10, path: [[30,92], [86,20], -6] } },
say: { woolen: 'wool · en (ends with en)', listen: 'lis · ten (silent t; ends with en)', frighten: 'fright + en (igh)', lengthen: 'length + en',
 slogan: 'slo · gan (ends with an)', heron: 'her · on (ends with on)', captain: 'cap · tain (ends with ain)', mountain: 'moun · tain (ends with ain)',
 sandal: 'san · dal (ends with al)', signal: 'sig · nal (g is heard here; ends with al)', global: 'glo · bal (ends with al)', practical: 'prac · ti · cal (ends with al)', bushel: 'bush · el (ends with el)', marvel: 'mar · vel (ends with el)', barrel: 'bar · rel (ends with el)', pretzel: 'pret · zel (ends with el)',
 fable: 'fa · ble (ends with le)', chuckle: 'chuck · le (ck, then le)', angle: 'an · gle (ends with le)', nozzle: 'noz · zle (ends with le)',
 scissors: 'scis · sors (sc says “s”, ss says “z”)', pillar: 'pil · lar', governor: 'gov · er · nor', dungeon: 'dun · geon (geon says “jun”)', salmon: 'sal · mon (silent l)', often: 'of · ten (the t is often silent)' },
groups: [
 { blank: 'en$', bin: 'en', tap: 'en at the end', tapSay: 'Tap words that end in en.', words: ['woolen', 'listen', 'frighten', 'lengthen'] },
 { blank: 'ain$|an$|on$', bin: 'an, on, ain', tap: 'an, on or ain at the end', tapSay: 'Tap words that end in an, on, ain.', words: ['slogan', 'heron', 'captain', 'mountain'] },
 { blank: 'al$|el$', bin: 'al or el', tap: 'al or el at the end', tapSay: 'Tap words that end in al or el.', words: ['sandal', 'signal', 'global', 'practical', 'bushel', 'marvel', 'barrel', 'pretzel'] },
 { blank: 'le$', bin: 'le', tap: 'le at the end', tapSay: 'Tap words that end in le.', words: ['fable', 'chuckle', 'angle', 'nozzle'] }
],
SENT: {
 woolen: 'He wore a warm ___ hat.', listen: 'Please ___ when Rebbi speaks.', frighten: 'Loud thunder can ___ a baby.', lengthen: 'The tailor will ___ his pants.',
 slogan: 'Our team made up a new ___.', heron: 'A tall ___ stood in the pond.', captain: 'The ___ steered the ship.', mountain: 'We climbed to the top of the ___.',
 sandal: 'He lost one ___ on the hike.', signal: 'The coach gave a ___ to start.', global: 'The whole world shares this ___ problem.', practical: 'Boots are ___ for the snow.', bushel: 'We picked a ___ of apples.', marvel: 'We ___ at the size of the whale.', barrel: 'The rain filled the ___.', pretzel: 'He ate a salty ___.',
 fable: 'The ___ ended with a lesson.', chuckle: 'The joke made Zeidy ___.', angle: 'A right ___ is a square corner.', nozzle: 'Point the hose ___ at the plants.'
},
CLUE: { slogan: 'a short saying a team or group uses', global: 'having to do with the whole world', bushel: 'a unit for measuring fruit or grain', marvel: 'to be amazed', practical: 'useful and sensible', heron: 'a tall bird that wades in water' },
RHY: [ ['angle', ['tangle', 'dangle'], ['handle', 'barrel']], ['frighten', ['brighten', 'tighten'], ['fright', 'heron']], ['chuckle', ['buckle', 'knuckle'], ['chicken', 'sandal']], ['fable', ['table', 'cable'], ['fabric', 'signal']] ],
warm: [ ['scissors', 'Cut it with scissors.'], ['pillar', 'A tall pillar holds the roof.'] ],
review: [ ['governor', 'The governor leads the state.'], ['dungeon', 'The prisoner sat in a dark dungeon.'] ],
heart: [ ['salmon', 'We ate salmon for supper.'], ['often', 'We often go to the park.'] ],
sortSay: 'Sort by how the ending is spelled.', sortHint: 'They sound alike. Look at the last letters of the word.',
hook: { label: 'The mountains', title: 'Soft endings.', pic: '/pics/blue-ridge-mountains.webp', alt: 'Rows of tree-covered mountains, one behind another, under a cloudy sky',
 pair: [ { text: 'We climbed a <b>mountain</b>.', pic: '/pics/ws-w-mountain.webp', alt: 'A tall mountain with snow on top' },
         { text: 'The horse has a <b>saddle</b>.', pic: '/pics/ws-w-saddle.webp', alt: 'A leather horse saddle' } ],
 point: 'Moun · tain ends with “un”, spelled ain. Sad · dle ends with “ul”, spelled le. Look, and learn each ending.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">We climbed to the top of the ___.</p>', opts: ['mountin', 'mountain'], right: 1, n: 'ain',
 why: 'moun · tain: the end is spelled <b>ain</b>.', pay: 'mountain!' },
teach: [
 { label: 'en', title: 'Watch me spell <em>listen</em>.', parts: ['lis', 'ten'], notes: ['First part: <b>lis</b>.', 'Next: <b>ten</b>. The t is silent!'], end: 'lis · ten: listen.' },
 { label: 'ain', title: 'Now <em>captain</em>.', we: { w: 'mountain', hint: 'The end is ain, like captain.' }, parts: ['cap', 'tain'], notes: ['First part: <b>cap</b>.', 'Next: <b>tain</b>. “un” spelled ain.'], end: 'cap · tain: captain.' },
 { label: 'el', title: 'Now <em>pretzel</em>.', we: { w: 'bushel', hint: 'el at the end, like pretzel.' }, parts: ['pret', 'zel'], notes: ['First part: <b>pret</b>.', 'Next: <b>zel</b>. “ul” spelled el.'], end: 'pret · zel: pretzel.' }
],
who: { kind: 'who', say: 'How do you spell "signal"? Who’s right?', show: '<p class="spsent">The coach gave a ___ to start.</p>',
 opts: [ { name: 'Avi', pic: '/pics/core-f-cast-avi.webp', say: 'signle' }, { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'signal' } ], right: 1, c: 'signel',
 why: 'sig · nal: this one ends with al. <b>Signal</b>.', pay: 'Naftali used al!', hint: 'Think of sign + al.' },
we3: { w: 'lengthen', hint: 'Length, then en.' },
par: { who: 'Yehuda', pic: '/pics/blue-ridge-mountains.webp', alt: 'Rows of mountains',
 text: 'We hiked up a mountin. The captin led the way. We saw a gray herron by a lake. I ate a pretsel. Then my sandle broke. We sat down to lissen to the wind.',
 fix: [['mountin', 'mountain'], ['captin', 'captain'], ['herron', 'heron'], ['pretsel', 'pretzel'], ['sandle', 'sandal'], ['lissen', 'listen']] },
oops: { say: 'Avi spelled listen as lisen. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'Please <b>lisen</b> when Rebbi speaks.', opts: ['Listen has a silent t.', 'Listen ends with in.', 'Listen has a double s.'], right: 0, n: 't',
 why: 'lis · ten: a silent t. <b>Listen</b>.', pay: 'Silent t!', w: 'listen' },
done: { say: 'I can spell en, an, al, el, le!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
