/* v2/app/g4-words/ws28.js: Grade 4 Word Study, Unit 28 (Prefixes and suffixes). Code WS.G4.U28.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 28: her skill and words (unchanged infrequent action interstate happily).
   Added (same pattern, until the full list is in): unkind, interview, kindly, sadly, reaction, unhappily. Our own sentences.
   New rule: find the base word, then the parts before (prefix) and after (suffix). un- not, in- not, inter- between, re- again;
   -ly how, -ion a thing or act, -ed past. Spell each part; change the base only by the rules (happy → happily). Builds on: Units 6, 10, 17.
   Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws28', skill: 'I can spell words with prefixes and suffixes.', builds: 'Unit 6: prefixes; Unit 10: suffixes; Unit 17: y to i', teams: 'ea|ie|ion',
say: { route: 'r · ou · t + silent e (a way to go)', flour: 'fl · our (for baking)', carefully: 'care + ful + ly', incorrect: 'in + correct', beautiful: 'beauty: y to i, + ful (a heart word)', different: 'dif · fer · ent', favorite: 'fa · vor · ite (a heart word)', infrequent: 'in + frequent', interstate: 'inter + state', unkind: 'un + kind', interview: 'inter + view',
 action: 'act + ion', happily: 'happy: y to i, + ly', kindly: 'kind + ly', sadly: 'sad + ly',
 unchanged: 'un + change + d (change already ends in e)', reaction: 're + act + ion', unhappily: 'un + happy: y to i, + ly', unkindly: 'un + kind + ly' },
groups: [
 { blank: '^(inter|in|un)', bin: 'prefix only', tap: 'a prefix only', words: ['infrequent', 'interstate', 'unkind', 'interview'] },
 { blank: '(ion|ly)$', bin: 'suffix only', tap: 'a suffix only', words: ['action', 'happily', 'kindly', 'sadly'] },
 { blank: '^(un|re)', bin: 'prefix and suffix', tap: 'a prefix and a suffix', tapSay: 'Tap words with a prefix and a suffix.', words: ['unchanged', 'reaction', 'unhappily', 'unkindly'] }
],
SENT: {
 infrequent: 'Snow is ___ here. It rarely snows.', interstate: 'We drove on the ___ to New York.', unkind: 'Teasing is ___.', interview: 'We will ___ the new rebbe for the paper.',
 action: 'Helping a friend is a kind ___.', happily: 'The boys played ___ together.', kindly: 'The rebbi ___ helped me.', sadly: 'He felt sad and waved ___ goodbye.',
 unchanged: 'The plan stayed ___.', reaction: 'What was your ___ to the news?', unhappily: 'He lost the game. He sat ___.', unkindly: 'Never speak ___ to others.'
},
CLUE: { infrequent: 'not often', interstate: 'a highway between states', unchanged: 'not changed', reaction: 'what you do when something happens', interview: 'to ask someone questions', action: 'something you do' },
RHY: [ ['blind', ['unkind', 'behind'], ['blend', 'action']], ['badly', ['sadly', 'madly'], ['bodily', 'interview']], ['fraction', ['action', 'traction'], ['fiction', 'kindly']], ['state', ['interstate', 'late'], ['stake', 'sadly']], ['blindly', ['kindly', 'unkindly'], ['blandly', 'happily']] ],
warm: [ ['route', 'The bus takes a long route.'], ['flour', 'We bake with flour.'] ],
review: [ ['carefully', 'Carry it carefully.'], ['incorrect', 'That answer is incorrect.'] ],
heart: [ ['beautiful', 'What a beautiful day!'], ['enough', 'We have enough chairs.'], ['favorite', 'Shabbos is my favorite day.'] ],
/* THE SCENE (WS4): the science fair (order WS4-1 #28). Each word goes on the board of the parts added to it; he writes each word on the tablecloth. */
scene: { pic: '/pics/ws4-sc-science-fair.webp', alt: 'The school science fair: Dovid holds up his project, a judge with a clipboard, three blank boards on a table',
 places: [ { x: 31, y: 50, w: 18, h: 22 }, { x: 50, y: 50, w: 18, h: 22 }, { x: 69, y: 50, w: 18, h: 22 } ],
 at: { x: 50, y: 51, w: 56 },   /* on the three boards (review 4) */
 grows: { pieces: ['/pics/ws4-cut-ribbon.webp'], size: 6, n: 8, path: [[3, 95], [24, 95], 0] } },
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' } ],
sortSay: 'Put each word on its board.', sortHint: 'Find the base word. What was added?',
build: true,   /* he builds each word from its parts on the board (review 3) */
today: 'Add a part to the front or end.',
hook: { label: 'The science fair', title: 'At the front, at the end.', pic: '/pics/ws4-sc-science-fair.webp', alt: 'The school science fair: Dovid holds up his project, a judge with a clipboard, three blank boards on a table',
 pair: [ { text: 'We drove on the <b>interstate</b>.' },
         { text: 'We sang <b>happily</b> all the way.' } ],
 point: 'Inter is a prefix: it goes at the front. Ly is a suffix: it goes at the end.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">The plan stayed ___.</p>', opts: ['unchanged', 'unchangeed'], right: 0, n: 'unchanged',
 why: 'Change ends in e, so add just d: <b>unchanged</b>.', pay: 'un + change + d!' },
teach: [
 { label: 'prefix', title: 'Watch me spell <em>infrequent</em>.', parts: ['in', 'frequent'], notes: ['Prefix <b>in</b>: not.', 'Base word: <b>frequent</b>, often.'], end: 'in + frequent: not often.', we: { w: 'unkind', hint: 'un, then kind.' } },
 { label: 'suffix', title: 'Now <em>action</em>.', parts: ['act', 'ion'], notes: ['Base word: <b>act</b>.', 'Suffix <b>ion</b>: says /shun/ here.'], end: 'act + ion: action.', we: { w: 'kindly', hint: 'kind, then ly.' } },
 { label: 'both', title: 'Now <em>unhappily</em>.', parts: ['un', 'happ', 'i', 'ly'], notes: ['Prefix <b>un</b>: not.', 'Base word: <b>happy</b>. Keep happ.', 'Change y to <b>i</b>.', 'Suffix <b>ly</b>.'], end: 'un + happy + ly: unhappily.', we: { w: 'unkindly', hint: 'un, then kind, then ly.' } }
],
who: { kind: 'who', say: 'How do you spell "interview"? Who’s right?', show: '<p class="spsent">We will ___ the new rebbe for the paper.</p>',
 opts: [ { name: 'Binyamin', pic: '/pics/core-c45-cast-binyamin.webp', say: 'interview' }, { name: 'Tzvi Hirsch', pic: '/pics/core-c45-cast-tzvi.webp', say: 'intervew' } ], right: 0, c: 'innerview',
 why: 'inter + view. Keep view whole: <b>interview</b>.', pay: 'Binyamin kept view whole!', hint: 'It is inter, plus which word?' },
we3: { w: 'sadly', hint: 'Spell it: sad, then ly.' },
par: { who: 'Binyamin', pic: '/pics/ss-hist-license-plates-highway.webp', alt: 'A boy and his father driving on a highway',
 text: 'We drove on the intrestate. Stops were infreqent. We sang happyly. My brother was not unkine to anyone. The plan stayed unchangd. My recation was a big smile.',
 fix: [['intrestate', 'interstate'], ['infreqent', 'infrequent'], ['happyly', 'happily'], ['unkine', 'unkind'], ['unchangd', 'unchanged'], ['recation', 'reaction']] },
oops: { say: 'Yehuda spelled kindly as kindley. Why is it wrong?', pic: '/pics/core-c45-cast-yehuda.webp', alt: 'Yehuda',
 wrote: 'The rebbi <b>kindley</b> helped me.', opts: ['kind + ly: just add ly.', 'Kindly changes y to i.', 'Kindly has two d’s.'], right: 0, n: 'ly',
 why: 'kind + ly: <b>kindly</b>. The suffix is ly, not ley.', pay: 'Just add ly!', w: 'kindly' },
done: { say: 'I can spell prefixes and suffixes!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
