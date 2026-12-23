/* v2/app/grammar/g4-32.js: Grammar Level 4, Lesson 32: Negatives, no double negatives (GRAM.L04.31). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - A no-word makes a sentence say no: not (and n't: didn't, can't, don't), never, no, nobody, nothing, nowhere, none.
   - One sentence, one no-word. With a second one, change it to an any-word (anything, anybody, anywhere, any), or take one out.
   Every sentence with two no-words in the lesson has one verb; a sentence with two parts and a no-word in each is split into
   two sentences, so "one sentence, one no-word" is always true here.
   Left out on purpose: hardly, barely, scarcely (no-words in meaning); "not un-" and "can't not" (two no-words that make a yes);
   "no one" as a choice next to "nobody" only where it is wrong.
   Every build with a leftover tile that makes another right sentence (Dovid told nobody) has it in alt.
   Builds on: Level 4, Lesson 31: adverbs that compare.
   Engine: gr-unit.js. Story: Book B1, The Missing Esrog (after recess the silver box is empty). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who;
var FIT = 'Which word fits?';
var NW = 'Which word is the no-word?';
var TN = 'Tap the 2 no-words.';
var FX = 'Build it. Use one no-word.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-32', code: 'GRAM.L04.31',
  skill: 'I can use one no-word in a sentence.',
  builds: 'Level 4, Lesson 31: adverbs that compare',
  game: { game: 'switch-yard', skill: 'GRAM.L04.31' },
  alt: {},
  photos: [['/pics/core-c45-b1-ch1-empty.webp', 'After recess, the silver box is open and empty'], ['/pics/core-c45-b1-ch2-list.webp', 'Boys whisper over a hidden notebook'], ['/pics/core-c45-b1-ch5.webp', 'Rabbi Feldman stands by his desk beside the silver esrog box']],
  hook: { label: 'No-words', title: 'Did <em>anybody</em> see it?',
    pic: '/pics/core-c45-b1-ch1-empty.webp', alt: 'After recess, the silver box is open and empty',
    pair: [{ text: 'Nobody saw the esrog.' }, { text: 'We didn\'t see <b>anything</b>.' }], point: 'Each sentence has just <b>one</b> no-word.',
    lines: ['Nobody saw the esrog.', 'We didn\'t see <b>anything</b>.', 'Today: one no-word in a sentence.'] },
  hookb: P(NW, '<b>Nobody saw the esrog.</b>', ['Nobody', 'saw', 'esrog'], 0, '<b>Nobody</b> says no.', { pay: 'Nobody!' }),
  warm: [
    P(FIT, '<b>Dovid ran ___ than Tzvi.</b>', ['fast', 'faster', 'fastest'], 1, 'Two boys: <b>faster</b> than.'),
    P(FIT, '<b>Of all the boys, Avrumi worked the ___.</b>', ['more carefully', 'carefullest', 'most carefully'], 2, 'Of all: <b>most carefully</b>.')
  ],
  teach: [
    { label: 'no-words', title: 'No-words say <em>no</em>.', text: 'Nobody saw the esrog.',
      steps: [['<b>Nobody</b> is a no-word.', [0], 'hB'], ['No-words: not, never, no, none, nobody, nothing, nowhere.', []]],
      end: 'A no-word makes the sentence say no.' },
    { label: 'n\'t', title: '<em>N\'t</em> means not.', text: 'We didn\'t find anything.',
      steps: [['<b>Didn\'t</b> is did + not. It is the no-word.', [1], 'hB'], ['<b>Anything</b> is not a no-word.', [3], 'hA']],
      end: 'Didn\'t, can\'t and don\'t each have a no-word: not.' },
    { label: 'just one', title: 'Just <em>one</em> no-word.', text: 'We found nothing.',
      steps: [['<b>Nothing</b> is the one no-word.', [2], 'hB'], ['Not: We didn\'t find nothing. That has two no-words.', []], ['Any-words: any, anything, anybody, anywhere. They are not no-words.', []]],
      end: 'Two no-words is a mistake. Keep one. Change the other to an any-word.' }
  ],
  we: [
    P(NW, '<b>Yehuda never found the box.</b>', ['Yehuda', 'never', 'found'], 1, '<b>Never</b> says no.', { hint: 'Which word says no?' }),
    T('Nobody opened the box. Nothing was inside.', ['Nobody', 'Nothing'], TN, '<b>Nobody</b> and <b>Nothing</b> say no.'),
    P(FIT, '<b>Dovid did not find ___ clues.</b>', ['any', 'no', 'none'], 0, 'Not is the no-word, so: <b>any</b>.', { hint: 'Not is already the no-word.' }),
    W('Who is right?', '<b>We didn\'t see ___.</b> Which word fits?', ['Avrumi', 'nobody'], ['Yehuda', 'anybody'], 1, 'Didn\'t is the no-word, so: <b>anybody</b>.', { c: ['Binyamin', 'no one'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: find the no-word', 'Level 2: just one', 'Level 3: fix it'],
  L1: [
    P(NW, '<b>The box was not on the desk.</b>', ['box', 'not', 'desk'], 1, '<b>Not</b> says no.'),
    T('Nobody heard a sound. The rebbe never left the room.', ['Nobody', 'never'], TN, '<b>Nobody</b> and <b>never</b> say no.'),
    P(NW, '<b>Dovid found nothing upstairs.</b>', ['Dovid', 'nothing', 'upstairs'], 1, '<b>Nothing</b> says no.'),
    T('We can\'t find it. There is no esrog here.', ['can\'t', 'no'], TN, '<b>Can\'t</b> and <b>no</b> say no.'),
    P(NW, '<b>Nobody left the room.</b>', ['Nobody', 'left', 'room'], 0, '<b>Nobody</b> says no.'),
    T('Yehuda never saw the box. Nosson didn\'t see it.', ['never', 'didn\'t'], TN, '<b>Never</b> and <b>didn\'t</b> say no.')
  ],
  L2: [
    P(FIT, '<b>Avrumi didn\'t eat ___ cake.</b>', ['any', 'no', 'none'], 0, 'Didn\'t is the no-word, so: <b>any</b>.'),
    P(FIT, '<b>There was ___ in the box.</b>', ['nothing', 'anything', 'not'], 0, 'One no-word: <b>nothing</b>.'),
    P(FIT, '<b>Nobody ___ the esrog.</b>', ['saw', 'didn\'t see', 'never saw'], 0, 'Nobody is the no-word, so: <b>saw</b>.'),
    P(FIT, '<b>We ___ found anything.</b>', ['never', 'ever', 'not'], 0, 'One no-word: <b>never</b>.'),
    P('Which one is right?', '', ['I don\'t have none.', 'I don\'t have any.', 'I don\'t have no.'], 1, 'One no-word: <b>I don\'t have any.</b>'),
    P(FIT, '<b>Binyamin can\'t go ___.</b>', ['anywhere', 'nowhere', 'no place'], 0, 'Can\'t is the no-word, so: <b>anywhere</b>.'),
    P(FIT, '<b>Dovid wanted cake, but there was ___ left.</b>', ['any', 'none', 'no'], 1, 'One no-word: <b>none</b> left.'),
    P(FIT, '<b>There is ___ esrog in the box.</b>', ['no', 'any', 'none'], 0, 'One no-word: <b>no</b> esrog.')
  ],
  L3: [
    B('We did not find anything.', FX, 'Not is the no-word: <b>anything</b>.', ['nothing'], { show: S('Fix it: We did not find nothing.') }),
    B('Nobody saw the box.', FX, 'Nobody is the no-word: <b>saw</b>.', ['didn\'t'], { show: S('Fix it: Nobody didn\'t see the box.') }),
    B('Dovid never told anybody.', FX, 'Never is the no-word: <b>anybody</b>.', ['nobody'], { show: S('Fix it: Dovid never told nobody.'), alt: ['Dovid told nobody.'] }),
    B('There is nothing in the box.', FX, 'One no-word: <b>nothing</b>.', ['not'], { show: S('Fix it: There is not nothing in the box.') }),
    B('I don\'t have any.', FX, 'Don\'t is the no-word: <b>any</b>.', ['none'], { show: S('Fix it: I don\'t have none.'), alt: ['I have none.'] }),
    B('Yehuda can\'t find it anywhere.', FX, 'Can\'t is the no-word: <b>anywhere</b>.', ['nowhere'], { show: S('Fix it: Yehuda can\'t find it nowhere.'), alt: ['Yehuda can\'t find it.'] })
  ],
  big: { label: 'Fix the clue list', pic: '/pics/core-c45-b1-ch2-list.webp', alt: 'Boys whisper over a hidden notebook',
    lines: ['<b>Nosson\'s clue list:</b>', 'Yehuda didn\'t see nothing. The box was not empty at nine. We can\'t find it nowhere.'],
    steps: [
      T('Yehuda didn\'t see nothing. The box was not empty at nine. We can\'t find it nowhere.', ['didn\'t', 'nothing', 'not', 'can\'t', 'nowhere'], 'Tap every no-word.', 'Five no-words. Lines 1 and 3 have two each.', { pay: 'All five!' }),
      B('Yehuda didn\'t see anything.', 'Fix line 1. Use one no-word.', 'Didn\'t is the no-word: <b>anything</b>.', ['nothing'], { from: 'Yehuda didn\'t see nothing.', to: '*', alt: ['Yehuda didn\'t see.'] }),
      B('We can\'t find it anywhere.', 'Fix line 3. Use one no-word.', 'Can\'t is the no-word: <b>anywhere</b>.', ['nowhere'], { from: 'We can\'t find it nowhere.', to: '*', alt: ['We can\'t find it.'] }),
      B('Nobody saw the esrog.', 'Add a line. Start with nobody.', 'One no-word: <b>Nobody saw the esrog.</b>', ['didn\'t'], { to: '*', show: S('___ saw the esrog. (no one at all)') }),
      B('We never gave up.', 'Add a line. Use never.', 'One no-word: <b>never</b>.', ['ever'], { to: '*', show: S('We ___ gave up. (not ever)') })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>We didn\'t find nothing.</b>',
    opts: ['Two no-words. Use anything.', 'Use nobody, not nothing.', 'Nothing is wrong with it.'], right: 0,
    why: 'One no-word: <b>We didn\'t find anything.</b>', pay: 'Just one!',
    fix: B('We didn\'t find anything.', 'Fix it. Build it.', 'Didn\'t is the no-word: <b>anything</b>.', ['nothing']) },
  mixed: [
    P(FIT, '<b>Nosson ran ___ than Dovid.</b>', ['fast', 'faster', 'fastest'], 1, 'Two boys: <b>faster</b> than.'),
    P('Which word tells when?', '<b>We will look tomorrow.</b>', ['look', 'will', 'tomorrow'], 2, '<b>Tomorrow</b> tells when.'),
    P(FIT, '<b>This clue is ___ than that one.</b>', ['good', 'better', 'best'], 1, 'Two clues: <b>better</b>.')
  ],
  check: [
    P(NW, '<b>The box was never empty.</b>', ['box', 'never', 'empty'], 1, '<b>Never</b> says no.'),
    T('Nobody came. Nothing was left.', ['Nobody', 'Nothing'], TN, '<b>Nobody</b> and <b>Nothing</b> say no.'),
    P(FIT, '<b>Tzvi didn\'t take ___ cake.</b>', ['any', 'no', 'none'], 0, 'Didn\'t is the no-word, so: <b>any</b>.'),
    P(FIT, '<b>There is ___ cake on the plate.</b>', ['no', 'any', 'none'], 0, 'One no-word: <b>no</b> cake.'),
    P(FIT, '<b>Nobody ___ the bell.</b>', ['heard', 'didn\'t hear', 'never heard'], 0, 'Nobody is the no-word, so: <b>heard</b>.'),
    W('Who is right?', '<b>I can\'t see ___.</b> Which word fits?', ['Dovid', 'nothing'], ['Yehuda', 'anything'], 1, 'Can\'t is the no-word, so: <b>anything</b>.', { c: ['Avrumi', 'none'] }),
    B('We didn\'t hear anything.', FX, 'Didn\'t is the no-word: <b>anything</b>.', ['nothing'], { show: S('Fix it: We didn\'t hear nothing.'), alt: ['We didn\'t hear.'] }),
    B('Avrumi never said anything.', FX, 'Never is the no-word: <b>anything</b>.', ['nothing'], { show: S('Fix it: Avrumi never said nothing.'), alt: ['Avrumi said nothing.'] }),
    P(FIT, '<b>We looked for clues, but we found ___.</b>', ['any', 'none', 'no'], 1, 'One no-word: <b>none</b>.'),
    P('Which one is right?', '', ['We don\'t need none.', 'We don\'t need any.', 'We don\'t need no.'], 1, 'One no-word: <b>We don\'t need any.</b>'),
    T('Yehuda didn\'t look. Dovid never looked.', ['didn\'t', 'never'], TN, '<b>Didn\'t</b> and <b>never</b> say no.'),
    B('Binyamin can\'t go anywhere.', FX, 'Can\'t is the no-word: <b>anywhere</b>.', ['nowhere'], { show: S('Fix it: Binyamin can\'t go nowhere.'), alt: ['Binyamin can\'t go.'] })
  ],
  done: { say: 'I can use one no-word!', pic: '/pics/core-c45-b1-ch5.webp', alt: 'Rabbi Feldman stands by his desk beside the silver esrog box',
    made: 'Nosson\'s clue list, fixed', home: 'Say three sentences. Use one no-word in each.' }
});
