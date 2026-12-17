/* v2/app/games/case/help.js: THE CASE FILES 2.0, the words Reb Tzvi says. HOW (How to do it) and EX are 1.0's own lesson words (the game is
   part two of the lessons: the same steps, the same examples). STORY: each chapter's place. CLUE: the clue a chapter's test pins to the
   case board. ASK: the one line he hears for each kind of document. Nothing here knows an answer. */
(function () {
  var HOW = {
    M1: ['Read it to the end.', 'Does it tell, ask or shout?', 'Tell: a dot. Ask: ?. Shout: !'],
    M2: ['Look at the first word of each sentence.', 'Look for names, days and months.', 'Those start with a big letter.'],
    M3: ['Say each word slowly.', 'Does every word look right?', 'Silent e, ai, oa and sh are good clues.'],
    S1: ['Who is it about?', 'What did he do?', 'Both: a whole thought. One missing: not whole yet. Two thoughts with no mark: run-on.'],
    A1: ['Find two words pushed together, like do not.', 'The apostrophe goes where letters are left out.', 'do not = don\'t.'],
    A2: ['Who owns it?', 'One owner: add \'s.', 'Many owners that end in s: add only \'.', 'No apostrophe: more than one, and nobody owns anything.'],
    C1: ['Is there a list of 3 or more?', 'A comma goes after each thing in the list,', 'but not before and.'],
    Q1: ['Are these his exact words?', 'Exact words go inside talking marks: one before his first word, one after his last.', '"Said that" tells about it: no talking marks.'],
    U1: ['to: toward a place.', 'too: also, or more than enough.', 'two: the number 2.'],
    U2: ['their: belongs to them.', 'there: a place, or there is.', 'they\'re: they are. its = belongs to it; it\'s = it is.'],
    K1: ['Find the opening part before the main sentence.', 'After the opening part, put a comma.', 'After shul, we went home.'],
    K2: ['Find two whole sentences.', 'Are they joined with and, but or so?', 'Put a comma before the joining word.'],
    T1: ['A title gets a capital on its first word,', 'its last word, and every important word.', 'Small words like and, the, of stay small.'],
    T2: ['Yes, No and Well at the start get a comma after them.', 'So does a name you talk to: Eli, come here.'],
    X1: ['Does the word end in a silent e? Drop it: hope, hoping.', 'Short vowel and one last consonant? Double it: hop, hopping.', 'A y after a consonant turns into i: happy, happier.'],
    E1: ['Find the extra part.', 'Take it out: does the sentence still work?', 'Put a comma before AND after the extra part.'],
    F1: ['A letter to a rabbi or a council is formal.', 'Formal: Dear, full words, polite.', 'Friendly: Hey, kids, guys, super.', 'Seal it: Dear, the message, Sincerely, the name.'],
    W1: ['Read the sentence.', 'Which words say something it already says?', 'Those words can go.'],
    W2: ['Read the marked words.', 'Find ONE strong word that means all of them.'],
    P1: ['Cut off, or a sudden change: a dash —', 'Words left out, a pause, or a voice that trails off: dots ...'],
    Z1: ['Read it like an editor: capitals, marks, spelling, word.', 'One mistake or none.', 'No mistake? Tap Clean.']
  };
  var EX = { M1: 'Where is the box? (it asks)', M2: 'We saw Dovid on Monday.', M3: 'cake, rain, boat, ship', S1: 'The baker locked his shop. (whole)', A1: 'can not = can\'t',
    A2: 'Eli\'s hat, the boys\' coats', C1: 'eggs, milk and bread', Q1: 'Avi said, "The box is gone."', U1: 'We went to town too.', U2: 'They\'re in their seats over there.',
    K1: 'After lunch, we read.', K2: 'It rained, so we stayed in.', T1: 'The Boy and the River', T2: 'Yes, we will.', X1: 'hope → hoping, hop → hopping',
    E1: 'Eli, the new clerk, sorted the mail.', F1: 'Dear Rabbi Gold,', W1: 'We returned (back) home.', W2: 'very big → huge', P1: '"Stop the—" / "If only..."', Z1: 'On Tuesday, the press ran.' };
  var STORY = {
    c1: ['Market Street', 'The baker says the box was on its shelf at dawn. Read every sign and note on the street.'],
    c2: ['The Post Office', 'A letter came for the gabbai. Check every word of it, and every mark.'],
    c3: ['The Herald', 'Reb Tzvi\'s newspaper. A quote must show the exact words, and only those.'],
    c4: ['Town Hall', 'The council put up a notice. One comma can change what it says.'],
    c5: ['The Print Shop', 'The press prints the town\'s posters. Every title and word must be right.'],
    c6: ['The Records Room', 'Old records tell who held the key, if you read them carefully.'],
    c7: ['The Lantern Bridge', 'The last clue is a missing comma. Read the front page and close the case.']
  };
  var CLUE = {
    c1: 'The baker saw a cart with a brown box leave at dawn.',
    c2: 'The cart\'s letter went to the back door of Town Hall.',
    c3: 'Two men saw Reb Ephraim the gabbai near the cart.',
    c4: 'The box left Town Hall on purpose, to keep it safe.',
    c5: 'The whole town now knows: nothing was stolen.',
    c6: 'The Rav and the council say: open the gabbai\'s storeroom.',
    c7: 'The box is found, safe and full. Case closed!'
  };
  /* the one line for each kind of document: what his hands do */
  var ASK = {
    spot: 'Tap the word with the mistake. No mistake? Stamp Clean.',
    pick: 'Stamp the right one.',
    fix: 'The glowing word is wrong. Stamp its fix.',
    type: 'The glowing word is wrong. Build it right with the letters.',
    multi: 'Tap every word that needs fixing.',
    order: 'Seal the letter: tap its parts in order, top to bottom.'
  };
  var ASK_LV = { T1: 'Tap every word that needs a capital.', Q1m: 'Tap the first and the last word he said.', S1: 'Is it a whole thought?', W1: 'Which word can go?', W2: 'Stamp ONE strong word for the marked words.', P1: 'Which mark fills the gap?' };
  var MARK_FIX = /^(C1|K1|K2|T2|E1)$/;   /* levels whose fix documents are about a mark, not the word */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ask(it) { if (it.kind === 'multi' && it.lv === 'Q1') return ASK_LV.Q1m; if (it.kind === 'multi' && it.lv === 'T1') return ASK_LV.T1;
    if (it.kind === 'fix' && MARK_FIX.test(it.lv)) return 'Look at the mark after the glowing word. Stamp the right way to write it.';   /* the word is right; its mark is missing or wrong (CASE-1-FIX) */
    if (it.kind === 'pick' && it.lv === 'Q1') return (it.tiles || []).indexOf('Add talking marks') >= 0 ? 'What should you do with talking marks?' : 'Who is talking?';   /* three choices each (rule 4) */
    if (it.kind === 'pick' && it.lv === 'A2') return 'Who owns it?';
    if (it.kind === 'pick' && ASK_LV[it.lv]) return ASK_LV[it.lv]; if (it.kind === 'pick' && it.lv === 'M1') return 'Which mark ends it?'; return ASK[it.kind] || ''; }
  /* what the document says, for his ears (the blank is read as "blank") */
  function sayDoc(it) { return String(it.text).replace(/_{2,}/g, ' blank ').replace(/[“”"]/g, '').replace(/—/g, ', '); }
  function howTo(lv) { return { steps: HOW[lv] || HOW.Z1, example: EX[lv] || '' }; }
  window.CASEHELP = { esc: esc, howTo: howTo, ask: ask, sayDoc: sayDoc, STORY: STORY, CLUE: CLUE };
})();
