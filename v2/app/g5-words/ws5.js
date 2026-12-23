/* v2/app/g5-words/ws5.js: Grade 5 Word Study, Unit 5 (r-controlled /ûr/: er, ir, ur, or, ear). Code WS.G5.U05.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 5: her skill and all 20 words (word nerve squirt verse surf lurk work stern spurts lurch blurt thirst spur learning shirt midterm return squirm swerve yearns); review aboard barge scarce.
   New rule: /ûr/ (her) is er, ir or ur; no rule tells which, so learn each by look. After w it is often or (word, work). ear says /ûr/ in learn and yearn.
   Builds on: Grade 4 Unit 11. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws5', skill: 'I can spell every /er/ spelling.', builds: 'Level 4 Unit 11: er, ir and ur', teams: 'ear|er|ir|ur|or|ve|ch|sh|st|ng|qu',
scene: { pic: '/pics/ws4-sc-sprinkler.webp', alt: 'A park sprinkler: two boys run through the water past four round splash pads',
 /* S1-FIX 2026-12-22: library scene (art rule a) while order WS5-1 never came: each /er/ spelling has its own splash pad; he spells each word over the wet ground; a piece is added with each first-try right answer */
 places: [{ x: 13.5, y: 81, w: 23, h: 26 }, { x: 37.5, y: 81, w: 23, h: 26 }, { x: 61.5, y: 81, w: 23, h: 26 }, { x: 85.5, y: 81, w: 23, h: 26 }],
 at: { x: 50, y: 64, w: 46 },
 grows: { pieces: ['/pics/ws-w-shirt.webp', '/pics/ws-w-surf.webp'], size: 7, n: 8, path: [[38,5],[70,5],0] } },
say: { were: 'w · ere (said /wer/)', heart: 'h · ear · t (ear says /ar/ here)', source: 's · our · ce (our says /or/)', journey: 'jour · ney (our says /er/)', earth: 'ear · th (ear says /er/)', word: 'w · or · d (after w, or says /er/)', work: 'w · or · k (after w, or says /er/)', learning: 'l · ear · n · ing (ear says /er/)', yearns: 'y · ear · n · s (ear says /er/)',
 midterm: 'mid · term', return: 're · turn', nerve: 'n · er · v · e (no word ends in v)', verse: 'v · er · s · e', swerve: 's · w · er · v · e (no word ends in v)',
 aboard: 'a · board (oar says /or/)', barge: 'b · ar · ge (g says /j/)', scarce: 's · c · ar · ce (said /skairs/)' },
groups: [
 { blank: 'er', bin: 'er', tap: 'er', tapSay: 'Tap words where /er/ is spelled er.', words: ['nerve', 'verse', 'stern', 'midterm', 'swerve'] },
 { blank: 'ir', bin: 'ir', tap: 'ir', tapSay: 'Tap words where /er/ is spelled ir.', words: ['squirt', 'thirst', 'shirt', 'squirm'] },
 { blank: 'ur', bin: 'ur', tap: 'ur', tapSay: 'Tap words where /er/ is spelled ur.', words: ['surf', 'lurk', 'spurts', 'lurch', 'blurt', 'spur', 'return'] },
 { blank: 'ear|or', bin: 'or, ear', tap: 'or or ear', tapSay: 'Tap words with /er/ spelled or, ear.', words: ['word', 'work', 'learning', 'yearns'] }
],
cue: { 'surf': 'ocean waves' },
SENT: {
 nerve: 'A ___ in my tooth hurt.', verse: 'We sang the first ___ of the song.', stern: 'The rebbi gave a ___ look.', midterm: 'We studied hard for the ___ test.', swerve: 'The bike had to ___ around the rock.',
 squirt: 'Don’t ___ water at your brother!', thirst: 'Cold water will quench your ___.', shirt: 'Tuck in your ___.', squirm: 'Try not to ___ in your seat.',
 surf: 'The ___ crashed onto the sand.', lurk: 'A cat may ___ behind the fence.', spurts: 'The water came out in ___.', lurch: 'The bus gave a sudden ___.', blurt: 'Raise your hand. Don’t ___ out the answer.', spur: 'The rider used a ___ on his boot.', return: 'Please ___ the book to the library.',
 word: 'Say each ___ clearly.', work: 'Abba goes to ___ every day.', learning: 'We love ___ Torah.', yearns: 'He ___ to see his grandfather.'
},
CLUE: { stern: 'strict and serious', lurk: 'to hide and wait', lurch: 'a sudden jerk', blurt: 'to say without thinking', yearns: 'wants very much', squirm: 'to wiggle', spurts: 'short bursts', swerve: 'to turn suddenly' },
RHY: [ ['burst', ['thirst', 'first'], ['best', 'surf']], ['dirt', ['shirt', 'blurt'], ['dart', 'nerve']], ['perk', ['lurk', 'work'], ['park', 'spur']], ['curve', ['nerve', 'swerve'], ['carve', 'word']], ['worm', ['squirm', 'term'], ['warm', 'verse']] ],
warm: [ ['heart', 'Learn it by heart.'], ['source', 'Find the source.'] ],
review: [ ['aboard', 'All aboard!'], ['barge', 'A barge carried coal.'] ],
heart: [ ['were', 'We were at shul.'], ['journey', 'The journey was long.'], ['iron', 'The iron gate is heavy.'] ],
sortSay: 'Sort by the spelling of /er/.', sortHint: 'Picture the word. After w? Try or.',
hook: { label: 'The beach', title: 'Many spellings of /er/.', pic: '/pics/boat-on-tidal-flat.webp', alt: 'A wooden boat resting on the wet sand at the edge of the sea',
 pair: [ { text: 'The <b>surf</b> rolled in.', pic: '/pics/ws-w-surf.webp', alt: 'Ocean waves breaking on a beach' },
         { text: 'A <b>fern</b> grows in the shade.', pic: '/pics/ws-w-fern.webp', alt: 'A green fern' } ],
 point: 'Surf has ur. Fern has er. Both say /er/, so learn which one each word uses.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Say each ___ clearly.</p>', opts: ['werd', 'word'], right: 1, n: 'word',
 why: 'After w, /er/ is often <b>or</b>: <b>word</b>, work.', pay: 'It is or after w!' },
teach: [
 { label: 'ur', title: 'Watch me spell <em>return</em>.', parts: ['r', 'e', 't', 'ur', 'n'], notes: ['/r/. Write <b>r</b>.', 'Open part, re. Write <b>e</b>.', '/t/. Write <b>t</b>.', '/er/. In turn it is <b>ur</b>.', '/n/. Write <b>n</b>.'], end: 're + turn: return.' },
 { label: 'er', title: 'Now <em>swerve</em>.', parts: ['s', 'w', 'er', 'v', 'e'], notes: ['/s/. Write <b>s</b>.', '/w/. Write <b>w</b>.', '/er/. Here it is <b>er</b>.', '/v/. Write <b>v</b>.', 'No word ends in v. Add <b>e</b>.'], end: 'Swerve, like nerve.' },
 { label: 'ear', title: 'Now <em>learning</em>.', parts: ['l', 'ear', 'n', 'ing'], notes: ['/l/. Write <b>l</b>.', '/er/. Here it is <b>ear</b>.', '/n/. Write <b>n</b>.', 'Add <b>ing</b>.'], end: 'learn + ing: learning.', we: { w: 'yearns', hint: 'ear, like learning.' } },
 { label: 'or after w', title: 'Now <em>word</em>.', parts: ['w', 'or', 'd'], notes: ['/w/. Write <b>w</b>.', '/er/ right after w? Often <b>or</b>.', '/d/. Write <b>d</b>.'], end: 'After w, /er/ is often or: w · or · d, word.', we: { w: 'work', hint: 'After w, /er/ is or, like word.' } }
],
who: { kind: 'who', say: 'How do you spell "thirst"? Who’s right?', show: '<p class="spsent">Cold water will quench your ___.</p>',
 opts: [ { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'thurst' }, { name: 'Avi', pic: '/pics/core-f-cast-avi.webp', say: 'thirst' } ], right: 1, c: 'therst',
 why: '<b>Thirst</b> has ir, like first.', pay: 'Avi used ir!', hint: 'Think of first.' },
we3: { w: 'stern', hint: 'Spell it: s, t, er, n.' },
par: { who: 'Chaim', pic: '/pics/boat-on-tidal-flat.webp', alt: 'A boat on wet sand by the sea',
 text: 'At the beach the serf was strong. My shurt got wet. I felt a big thurst. I tried not to blirt out my wish to swim. We waited for the boat to retern. I wrote one werd in the sand.',
 fix: [['serf', 'surf'], ['shurt', 'shirt'], ['thurst', 'thirst'], ['blirt', 'blurt'], ['retern', 'return'], ['werd', 'word']] },
oops: { say: 'Eli spelled work as werk. Why is it wrong?', pic: '/pics/core-f-cast-eli.webp', alt: 'Eli',
 wrote: 'I finished my <b>werk</b>.', opts: ['After w, /er/ is often or.', 'Work has ir.', 'Work ends with ck.'], right: 0, n: 'or',
 why: 'Like word and worm: <b>work</b>.', pay: 'It is or after w!', w: 'work' },
done: { say: 'I can spell every /er/ spelling!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
