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
    C1: ['Is there a list of 3 or more?', 'Put a comma after each one but the last.', 'The last comma goes right before and.'],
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
    A2: 'Eli\'s hat, the boys\' coats', C1: 'eggs, milk, and bread', Q1: 'Avi said, "The box is gone."', U1: 'We went to town too.', U2: 'They\'re in their seats over there.',
    K1: 'After lunch, we read.', K2: 'It rained, so we stayed in.', T1: 'The Boy and the River', T2: 'Yes, we will.', X1: 'hope → hoping, hop → hopping',
    E1: 'Eli, the new clerk, sorted the mail.', F1: 'Dear Rabbi Gold,', W1: 'We returned (back) home.', W2: 'very big → huge', P1: '"Stop the—" / "If only..."', Z1: 'On Tuesday, the press ran.' };
  /* LESSON LEVELS (seat 3G2): BEGIN */
  var LHOW = {"G341": ["Does it have a doer and a verb? Then it is whole.", "Does it tell? A period. Does it ask? A question mark.", "A strong feeling, like Wow or Help? An exclamation mark."], "G343": ["Two words joined, like does not? The apostrophe takes the place of the letters left out.", "One owner, like Shmuli? Add 's.", "Only more than one, like two books? No apostrophe."], "G345": ["Said comes after his words? A comma ends them, inside the marks.", "A question keeps its ? and takes no comma.", "A strong feeling keeps its ! and takes no comma. Said stays small."], "G348": ["Find the leaning part: because, when, if, after or before.", "It comes first? A comma goes after it.", "It comes last? No comma."], "G372": ["Does Yes, No, Well, Oh, First, Next or Finally start the sentence?", "Then a comma goes right after it.", "The same word inside or at the end: no comma."], "G213": ["Is it a list of three or more?", "Put a comma after each one but the last.", "Two things with and: no comma. A date: a comma between the day and the year."], "G232": ["Are these his exact words?", "Put talking marks around them.", "His first word gets a capital. The end mark goes inside."], "G233": ["The first word gets a capital.", "Every other word gets a capital too,", "but not the small words: a, an, the, and, but, or, of, in, on, at, to, for."], "G303": ["Every sentence starts with a capital.", "I and names get a capital too.", "Tells: a period. Asks: a question mark."], "G306": ["Read how he says it.", "Said calmly: a period.", "Said fast, loud, in fear or with joy: an exclamation mark."], "G314": ["Cover the joining word: and, but, or.", "Is there a whole sentence on each side?", "Yes: a comma before it. Two names or two actions: no comma."], "G317": ["Does it name one special person, place, pet or day?", "Then it gets a capital. Two words? Both get one.", "Any one (boy, pond, dog): a small letter."], "G320": ["Read to the end.", "Asks: ?  Tells calmly: .", "Strong feeling or a strong command: !"], "G324": ["A city and its state: a comma between them.", "A letter: a comma after the greeting and after the closing.", "Lists and dates keep their commas too."], "G328": ["Does it own something? If not, no mark.", "One owner: 's. Many owners that end in s: the mark after the s.", "Many owners with no s (men): 's."], "G331": ["A comma after said or asked.", "Talking marks around his exact words. The end mark goes inside.", "A time: the hour, a colon, the minutes."], "G335": ["A short form starts with a capital.", "It ends with a period.", "Mr. and Dr. go before a name. St., Ave. and Rd. go after a street name."], "G338": ["The first word and the last word get a capital.", "Every important word gets one too.", "Small words in the middle stay small: a, an, the, and, but, or, of, in, on, at, to, for."], "G363": ["A list of actions: a comma after each but the last.", "A day of the week: a comma after it.", "A date in the middle: a comma after the year too."], "G411": ["Does it own the next word?", "One owner: 's. Many owners ending in s: just the mark. Many with no s (men): 's.", "More than one, owning nothing: no mark."], "G436": ["Yes, No or Well at the start: a comma after it.", "Talking to someone by name: a comma sets the name apart.", "A list: a comma after each thing but the last."], "G437": ["Talking marks go around his exact words. His first word gets a capital.", "Said after his words: they end with a comma (or ?) inside the marks.", "Said first: a comma after said, and the end mark inside."], "G438": ["The first word always gets a capital.", "Every big word gets a capital.", "Small words inside stay small: a, an, the, and, but, or, of, in, on, to, for, at."], "G439": ["A short form starts with a capital.", "It ends with a period.", "Mr. and Dr. go before a name. St., Ave. and Rd. go after a street name."], "G440": ["The date: the month, the day, a comma, the year.", "The greeting: Dear, a capital on each word, a comma.", "The closing: a capital on the first word only, a comma."], "G505": ["A name in the middle: a comma on each side.", "A tag question at the end (isn't it?): a comma before it.", "Wow or Oh at the start: a comma after it."], "G508": ["Cover the joining word: and, but, or.", "Is each side a whole sentence? A comma right before the joining word.", "Two actions or two names: no comma."], "G514": ["Every name gets a capital: people, places, boats, days, months.", "A name of two words: both get a capital.", "A title before a name gets a capital. Alone, it stays small."], "G635": ["Names, places, days, months and holidays: a capital.", "Rabbi before a name: a capital. Alone: small.", "Seasons and directions stay small: winter, north."]};
  var LEX = {"G341": "Where is the box? · Wow, it is bright!", "G343": "doesn't · Shmuli's book · two books", "G345": "\"We can build it,\" said Dov. · \"Can I come?\" asked Eli.", "G348": "When the bell rang, the boys ran. · The boys ran when the bell rang.", "G372": "Yes, the box is here. · We mix it first.", "G213": "beans, corn, and peas · May 4, 2026", "G232": "Abba said, \"The oven is hot.\"", "G233": "The Boy and the Goat", "G303": "Eli and I read the note.", "G306": "Please sit. · Watch out!", "G314": "The bell rang, and we ran.", "G317": "Pickle swam in Willow Pond.", "G320": "How big the bag is!", "G324": "Cleveland, Ohio · Dear Shimon,", "G328": "Avi's hat, the boys' coats, the men's hats", "G331": "Eli said, \"The bell rang.\" · 5:30", "G335": "Mr. Katz lives on Elm St.", "G338": "The Hat Hop Hid In", "G363": "On Tuesday, March 3, 2026, we met.", "G411": "Zeidy's map, the boys' notes, two maps", "G436": "Yes, we can. · Avi, look. · ink, paper, and string", "G437": "\"We need a plan,\" said Tzvi.", "G438": "A Night on the Ledge", "G439": "Dr. Katz lives on Oak Ave.", "G440": "July 9, 2026 · Dear Reb Tzvi, · Your friend,", "G505": "Thank you, Eli, for the map. · It is cold, isn't it?", "G508": "The bell rang, and the council sat down.", "G514": "Captain Turner sailed the Shoshana.", "G635": "This winter, Rabbi Gold came in Teves."};
  var LASK = {"G341": {"pick": "What is missing?"}, "G213": {"pick": "Which mark fills the gap?"}, "G232": {"pick": "What should you do with talking marks?", "multi": "Tap the first and the last word he said."}, "G233": {"multi": "Tap every word that needs a capital."}, "G306": {"pick": "Which mark ends it?"}, "G320": {"pick": "Which mark ends it?"}, "G317": {"multi": "Tap every word that needs a capital."}, "G328": {"pick": "Who owns it?"}, "G331": {"multi": "Tap the first and the last word he said."}, "G335": {"pick": "What does the short word stand for?"}, "G338": {"multi": "Tap every word that needs a capital."}, "G411": {"pick": "Which word fills the gap?"}, "G437": {"pick": "What goes right after his words?", "multi": "Tap the first and the last word he said."}, "G438": {"multi": "Tap every word that needs a capital."}, "G439": {"pick": "What does the short word stand for?"}, "G514": {"multi": "Tap every word that needs a capital."}, "G635": {"multi": "Tap every word that needs a capital."}};
  Object.keys(LHOW).forEach(function (k) { HOW[k] = LHOW[k]; EX[k] = LEX[k] || ''; });
  var LMARK = ["G341", "G345", "G348", "G372", "G213", "G303", "G314", "G324", "G331", "G363", "G436", "G440", "G505", "G508"];
  /* LESSON LEVELS: END */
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
    c5: 'Nobody took it, but where is the box now?',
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
  function ask(it) { if (LASK[it.lv] && LASK[it.lv][it.kind]) return LASK[it.lv][it.kind];
    if (it.kind === 'fix' && LMARK.indexOf(it.lv) >= 0) return 'Look at the mark after the glowing word. Stamp the right way to write it.';
    if (it.kind === 'multi' && it.lv === 'Q1') return ASK_LV.Q1m; if (it.kind === 'multi' && it.lv === 'T1') return ASK_LV.T1;
    if (it.kind === 'fix' && MARK_FIX.test(it.lv)) return 'Look at the mark after the glowing word. Stamp the right way to write it.';   /* the word is right; its mark is missing or wrong (CASE-1-FIX) */
    if (it.kind === 'pick' && it.lv === 'Q1') return (it.tiles || []).indexOf('Add talking marks') >= 0 ? 'What should you do with talking marks?' : 'Who is talking?';   /* three choices each (rule 4) */
    if (it.kind === 'pick' && it.lv === 'A2') return 'Who owns it?';
    if (it.kind === 'pick' && ASK_LV[it.lv]) return ASK_LV[it.lv]; if (it.kind === 'pick' && it.lv === 'M1') return 'Which mark ends it?'; return ASK[it.kind] || ''; }
  /* what the document says, for his ears (the blank is read as "blank") */
  function sayDoc(it) { return String(it.text).replace(/_{2,}/g, ' blank ').replace(/[“”"]/g, '').replace(/—/g, ', '); }
  function howTo(lv) { return { steps: HOW[lv] || HOW.Z1, example: EX[lv] || '' }; }
  window.CASEHELP = { esc: esc, howTo: howTo, ask: ask, sayDoc: sayDoc, STORY: STORY, CLUE: CLUE };
})();
