/* v2/app/g4-words/ws16.js: Grade 4 Word Study, Unit 16 (Inflectional endings -ed, -ing). Code WS.G4.U16.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 16: her skill and words (tasted tapped ripped skipping saving).
   Added (same pattern, until the full list is in): hopping, baking, smiled, jumped, rested, melting, asked. Our own sentences.
   New rule: before ed or ing: one short vowel + one consonant? Double the consonant (tap, tapped). Silent e? Drop it (save, saving).
   Anything else? Just add (jump, jumped). Builds on: Unit 10 (suffixes). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws16', skill: 'I can add ed and ing the right way.', builds: 'Unit 10: suffixes', teams: 'ing|ed|sk|mp',
say: { tapped: 'tap + p + ed (double the p)', ripped: 'rip + p + ed (double the p)', skipping: 'skip + p + ing (double the p)', hopping: 'hop + p + ing (double the p)',
 tasted: 'taste, drop the e, + ed', saving: 'save, drop the e, + ing', baking: 'bake, drop the e, + ing', smiled: 'smile, drop the e, + ed',
 jumped: 'jump + ed', rested: 'rest + ed', melting: 'melt + ing', asked: 'ask + ed' },
groups: [
 { blank: '(?<=([a-z]))\\1(?=(?:ed|ing)$)', bin: 'double it', tap: 'a doubled letter', words: ['tapped', 'ripped', 'skipping', 'hopping'] },
 { blank: '(?=(?:ed|ing)$)', bin: 'drop the e', tap: 'a dropped e', words: ['tasted', 'saving', 'baking', 'smiled'] },
 { blank: '(?=(?:ed|ing)$)', bin: 'just add', tap: 'just added', words: ['jumped', 'rested', 'melting', 'asked'] }
],
SENT: {
 tapped: 'Someone ___ on the door.', ripped: 'My bag ___ on the fence.', skipping: 'The boys went ___ down the path.', hopping: 'The bunny was ___ in the grass.',
 tasted: 'The soup ___ great.', saving: 'I am ___ my money for a new sefer.', baking: 'We are ___ cookies for Shabbos.', smiled: 'Zeidy ___ at me.',
 jumped: 'The frog ___ into the pond.', rested: 'We ___ after the long hike.', melting: 'The snow is ___ in the sun.', asked: 'I ___ the rebbi a question.'
},
CLUE: { ripped: 'torn', tasted: 'tried a bit of food', saving: 'keeping for later', rested: 'took a break', skipping: 'moving along with a step and a bounce', tapped: 'hit softly' },
RHY: [ ['zapped', ['tapped', 'clapped'], ['taped', 'baking']], ['whipped', ['ripped', 'dripped'], ['wiped', 'smiled']], ['taking', ['baking', 'making'], ['backing', 'hopping']], ['bumped', ['jumped', 'pumped'], ['jammed', 'saving']], ['tested', ['rested', 'nested'], ['rusted', 'asked']] ],
warm: [ ['railroad', 'The train runs on the railroad.'], ['yourself', 'Did you do it yourself?'] ],
review: [ ['babies', 'The babies slept.'], ['huge', 'An elephant is huge.'] ],
heart: [ ['said', 'Abba said yes.'], ['heard', 'I heard a bird.'], ['bought', 'We bought milk.'] ],
sortSay: 'Sort by how the word changed.', sortHint: 'Tap 🔊. What changed in the base word?',
hook: { label: 'Baking', title: 'Before you add ed.', pic: '/pics/chocolate-chip-cookies.webp', alt: 'A white bowl full of chocolate chip cookies',
 pair: [ { text: 'Mendy <b>baked</b> cookies.', pic: '/pics/chocolate-chip-cookies.webp', alt: 'A white bowl full of chocolate chip cookies' },
         { text: 'The frog <b>hopped</b> away.', pic: '/pics/bullfrog.webp', alt: 'A green bullfrog sitting at the edge of a pond' } ],
 point: 'Bake ends in e: drop the e, then add ed. Hop has a short vowel and one p at the end: double the p.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The bunny was ___ in the grass.</p>', opts: ['hoping', 'hopping'], right: 1, n: 'hopping',
 why: 'Hop has a short o, so double the p: <b>hopping</b>. Hoping means wishing!', pay: 'Short vowel: double it!' },
teach: [
 { label: 'double', title: 'Watch me spell <em>skipping</em>.', parts: ['skip', 'p', 'ing'], notes: ['The base word: <b>skip</b>. Short i, one p.', 'Short vowel, then one last letter? Double it (but never x or w: fixing, snowing). Add another <b>p</b>.', 'Add <b>ing</b>.'], end: 'skip + p + ing: skipping.' },
 { label: 'drop e', title: 'Now <em>saving</em>.', parts: ['sav', 'ing'], notes: ['The base word is <b>save</b>. It ends in silent e. Drop it: <b>sav</b>.', 'Add <b>ing</b>.'], end: 'Save, drop the e: saving.' },
 { label: 'just add', title: 'Now <em>jumped</em>.', parts: ['jump', 'ed'], notes: ['The base word: <b>jump</b>. It ends in two letters that are not vowels: m, p.', 'Nothing to change. Just add <b>ed</b>.'], end: 'jump + ed: jumped.' }
],
who: { kind: 'who', say: 'How do you spell "ripped"? Who’s right?', show: '<p class="spsent">My bag ___ on the fence.</p>',
 opts: [ { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'riped' }, { name: 'Chaim', pic: '/pics/core-f-cast-chaim.webp', say: 'ripped' } ], right: 1, c: 'ript',
 why: 'Rip has a short i, so double the p: <b>ripped</b>.', pay: 'Chaim doubled the p!', hint: 'Is the i short or long?' },
we3: { w: 'smiled', hint: 'Smile, drop the e, add ed.' },
par: { who: 'Mendy', pic: '/pics/chocolate-chip-cookies.webp', alt: 'A bowl of chocolate chip cookies',
 text: 'On Friday we were bakeing cookies. I taped the pan to check it. Then I tastted one. Yossi came skiping in. He smilled at me. We are saveing some for Shabbos.',
 fix: [['bakeing', 'baking'], ['taped', 'tapped'], ['tastted', 'tasted'], ['skiping', 'skipping'], ['smilled', 'smiled'], ['saveing', 'saving']] },
oops: { say: 'Avi spelled melting as meltting. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'The snow is <b>meltting</b>.', opts: ['Melt ends in l and t. Just add ing.', 'Melt has a silent e.', 'Melting needs two l’s.'], right: 0, n: 'ing',
 why: 'In a short word, double only after one short vowel and one last letter. Melt + ing: <b>melting</b>.', pay: 'Just add!', w: 'melting' },
done: { say: 'I can add ed and ing!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
