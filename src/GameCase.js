/* GameCase.js: THE CASE FILES, the server side of the mechanics-and-usage game (Games Sprint row G-E4, 2026-12-03; design docs/games/designs/G-E4.md).
   A calm investigation in the valley town of Lanternford: every clue is a real note, sign or letter, and a clue can be trusted only once it is
   set right. Each item is ONE document and ONE answer. Money, mastery and evidence: src/GameCore.js.
   Items are arrays of strings; d[0] is the kind and says where the answer is (answer()):
     spot [shown, fixed, why]                he taps the word that holds the mistake (the pen fixes it), or "Clean": the answer is the index of the
                                             one word that differs between shown and fixed (words split on single spaces), or 'ok' when they match
     type [shown, fixed, why]                the wrong word glows and he types it right: the answer is the fixed word without its outer marks
     fix  [shown, fixed, wrong|wrong, why]   the wrong word glows and he picks the fix: the answer is the fixed word, as it stands
     pick [shown, RIGHT, wrong|wrong, why]   he stamps or picks one (an end mark, a stamp): the answer is RIGHT
     multi [shown, fixed, why]               he taps every word that needs a capital (the headline press): the answer is the index of every word
                                             that differs, in order, joined by commas ("0,1,4")
   The key is never typed by hand for spot, type and fix: it is worked out from the shown and the fixed document, so it cannot drift.
   tests/lib/gamecase.js checks every item (one word differs, never a misspelling that is a real word, the level uses no later rung).
   Each level uses only its own rung and the rungs before it (B11): Chapter 1 has no commas, apostrophes or quotation marks at all.
   masters: LANG.MECH and LANG.USE are GAME units (docs/GAME-PLAN.md section 3); LANG.SENT (BOTH) is evidence only. */
var GC_GAMES = typeof GC_GAMES === 'object' && GC_GAMES ? GC_GAMES : {};
var GCF_BANK = {
  /* M1 Asking or Telling (LANG.MECH.L02.01): the right end mark. pick = which mark ends it; spot = a two-sentence note, tap the sentence with
     the wrong mark, or Clean. A "!" item is always a "What a ..." sentence, and "." is never offered beside "!". */
  M1: [
    ['pick', 'Where is the box', '?', '.', 'It asks something. An asking sentence ends with ?'],
    ['pick', 'The box was on the shelf', '.', '?', 'It tells something. A telling sentence ends with a period.'],
    ['pick', 'Who saw the box', '?', '.', 'It starts with Who, so it asks. Asking ends with ?'],
    ['pick', 'The baker opens his shop at dawn', '.', '?', 'It tells something. A telling sentence ends with a period.'],
    ['pick', 'Did you see a man with a cart', '?', '.', 'It starts with Did, so it asks. Asking ends with ?'],
    ['pick', 'Reb Tzvi has a big case file', '.', '?', 'It tells something. A telling sentence ends with a period.'],
    ['pick', 'Can you read this note', '?', '.', 'It starts with Can you, so it asks. Asking ends with ?'],
    ['pick', 'The note is on the door', '.', '?', 'It tells something. A telling sentence ends with a period.'],
    ['pick', 'What a long line at the bakery', '!', '?', 'What a ... shows strong feeling. It ends with !'],
    ['pick', 'What a big pile of challos', '!', '?', 'What a ... shows strong feeling. It ends with !'],
    ['pick', 'Is the shop open today', '?', '.', 'It starts with Is, so it asks. Asking ends with ?'],
    ['pick', 'Eli found a key by the gate', '.', '?', 'It tells something. A telling sentence ends with a period.'],
    ['pick', 'Why is the shelf empty', '?', '.', 'It starts with Why, so it asks. Asking ends with ?'],
    ['pick', 'When did the box go missing', '?', '.', 'It starts with When, so it asks. Asking ends with ?'],
    ['pick', 'Avi will help us look', '.', '?', 'It tells something. A telling sentence ends with a period.'],
    ['pick', 'Will Avi help us look', '?', '.', 'It starts with Will Avi, so it asks. Asking ends with ?'],
    ['pick', 'The post office is next to the shul', '.', '?', 'It tells something. A telling sentence ends with a period.'],
    ['pick', 'Do the families need food for Pesach', '?', '.', 'It starts with Do, so it asks. Asking ends with ?'],
    ['spot', 'Where is the box. It is not here.', 'Where is the box? It is not here.', 'It starts with Where. It asks, so it ends with ?'],
    ['spot', 'The shop is open? Come in.', 'The shop is open. Come in.', 'The shop is open tells. It needs a period.'],
    ['spot', 'Did you see Eli? He has the note.', 'Did you see Eli? He has the note.', 'Both marks are right. Clean!'],
    ['spot', 'I saw a cart at dawn. Who was it.', 'I saw a cart at dawn. Who was it?', 'It starts with Who. It asks, so it ends with ?'],
    ['spot', 'Can you help me. The box is gone.', 'Can you help me? The box is gone.', 'Can you help me? It asks, so it ends with ?'],
    ['spot', 'The bell rang at noon. Did you hear it?', 'The bell rang at noon. Did you hear it?', 'Both marks are right. Clean!'],
    ['spot', 'What a mess the shelf is! Who did this.', 'What a mess the shelf is! Who did this?', 'It starts with Who. It asks, so it ends with ?'],
    ['spot', 'Moshe ran to the market? He was late.', 'Moshe ran to the market. He was late.', 'Moshe ran to the market tells. It needs a period.'],
    ['spot', 'Is the baker here? I have a note.', 'Is the baker here? I have a note.', 'Both marks are right. Clean!'],
    ['spot', 'We need eggs and flour. Is the shop open.', 'We need eggs and flour. Is the shop open?', 'Is the shop open? It asks, so it ends with ?'],
    ['spot', 'Where did Reb Ephraim go? Nobody knows.', 'Where did Reb Ephraim go? Nobody knows.', 'Both marks are right. Clean!'],
    ['spot', 'Look at this note. It is from the baker?', 'Look at this note. It is from the baker.', 'It is from the baker tells. It needs a period.'],
    ['spot', 'Who has the key. Ask the gabbai.', 'Who has the key? Ask the gabbai.', 'It starts with Who. It asks, so it ends with ?'],
    ['spot', 'The cart had a big box. It was brown.', 'The cart had a big box. It was brown.', 'Both marks are right. Clean!'],
    ['pick', 'What time is it', '?', '.', 'It starts with What, so it asks. Asking ends with ?'],
    ['pick', 'The cart is by the gate', '.', '?', 'It tells something. A telling sentence ends with a period.'],
    ['pick', 'What a cold wind on the hill', '!', '?', 'What a ... shows strong feeling. It ends with !'],
    ['spot', 'Who rang the bell. It was Dov.', 'Who rang the bell? It was Dov.', 'It starts with Who. It asks, so it ends with ?'],
    ['spot', 'The shop is shut. Come back soon.', 'The shop is shut. Come back soon.', 'Both marks are right. Clean!'],
    ['spot', 'Is Avi at home. His hat is here.', 'Is Avi at home? His hat is here.', 'It starts with Is. It asks, so it ends with ?'],
    ['spot', 'The milk is cold? Put it away.', 'The milk is cold. Put it away.', 'The milk is cold tells. It needs a period.'],
    ['spot', 'Where is my coat? It was here.', 'Where is my coat? It was here.', 'Both marks are right. Clean!']
  ],
  /* M2 Proper Names (LANG.MECH.L02.02): names of people, days and months start with a big letter. */
  M2: [
    ['spot', 'We saw dovid at the market.', 'We saw Dovid at the market.', 'Dovid is a name. A name starts with a big letter.'],
    ['spot', 'The baker bakes challah on friday.', 'The baker bakes challah on Friday.', 'Friday is a day. Days start with a big letter.'],
    ['spot', 'Pesach is in april this year.', 'Pesach is in April this year.', 'April is a month. Months start with a big letter.'],
    ['spot', 'My friend Chaim lives near the post office.', 'My friend Chaim lives near the post office.', 'Chaim has his big letter. Clean!'],
    ['spot', 'Reb tzvi reads the paper every day.', 'Reb Tzvi reads the paper every day.', 'Tzvi is a name. A name starts with a big letter.'],
    ['spot', 'On monday the box was gone.', 'On Monday the box was gone.', 'Monday is a day. Days start with a big letter.'],
    ['spot', 'Ask yosef about the note.', 'Ask Yosef about the note.', 'Yosef is a name. A name starts with a big letter.'],
    ['spot', 'Shmuel and Ari walked to the bakery.', 'Shmuel and Ari walked to the bakery.', 'Both names have big letters. Clean!'],
    ['spot', 'The fair is in june.', 'The fair is in June.', 'June is a month. Months start with a big letter.'],
    ['spot', 'We have a test on Tuesday.', 'We have a test on Tuesday.', 'Tuesday has its big letter. Clean!'],
    ['spot', 'The note came from mendel.', 'The note came from Mendel.', 'Mendel is a name. A name starts with a big letter.'],
    ['spot', 'In december the river is cold.', 'In December the river is cold.', 'December is a month. Months start with a big letter.'],
    ['spot', 'Every thursday we visit Zeidy.', 'Every Thursday we visit Zeidy.', 'Thursday is a day. Days start with a big letter.'],
    ['spot', 'The gabbai is Reb Ephraim.', 'The gabbai is Reb Ephraim.', 'Ephraim has his big letter. Clean!'],
    ['spot', 'My brother akiva found a key.', 'My brother Akiva found a key.', 'Akiva is a name. A name starts with a big letter.'],
    ['spot', 'Pesach comes after Purim.', 'Pesach comes after Purim.', 'Both have big letters. Clean!'],
    ['spot', 'Binyamin and nosson ran to the gate.', 'Binyamin and Nosson ran to the gate.', 'Nosson is a name. A name starts with a big letter.'],
    ['spot', 'We met on Sunday at the shop.', 'We met on Sunday at the shop.', 'Sunday has its big letter. Clean!'],
    ['type', 'Elchanan comes on monday.', 'Elchanan comes on Monday.', 'Monday is a day. Days start with a big letter.'],
    ['type', 'My birthday is in may.', 'My birthday is in May.', 'May is a month here. Months start with a big letter.'],
    ['type', 'Ask reuven to help.', 'Ask Reuven to help.', 'Reuven is a name. A name starts with a big letter.'],
    ['type', 'The fair ends on wednesday.', 'The fair ends on Wednesday.', 'Wednesday is a day. Days start with a big letter.'],
    ['type', 'We went to Zeidy in july.', 'We went to Zeidy in July.', 'July is a month. Months start with a big letter.'],
    ['type', 'I gave the note to baruch.', 'I gave the note to Baruch.', 'Baruch is a name. A name starts with a big letter.'],
    ['type', 'School starts in september.', 'School starts in September.', 'September is a month. Months start with a big letter.'],
    ['type', 'On friday we clean the house.', 'On Friday we clean the house.', 'Friday is a day. Days start with a big letter.'],
    ['type', 'Simcha lives next to hillel.', 'Simcha lives next to Hillel.', 'Hillel is a name. A name starts with a big letter.'],
    ['type', 'The snow came in january.', 'The snow came in January.', 'January is a month. Months start with a big letter.'],
    ['spot', 'Yaakov sat next to me.', 'Yaakov sat next to me.', 'Yaakov has his big letter. Clean!'],
    ['spot', 'The rain came on sunday.', 'The rain came on Sunday.', 'Sunday is a day. Days start with a big letter.'],
    ['spot', 'We baked with zalman.', 'We baked with Zalman.', 'Zalman is a name. A name starts with a big letter.'],
    ['spot', 'Sukkos is in the fall.', 'Sukkos is in the fall.', 'Sukkos has its big letter. Clean!'],
    ['spot', 'The leaves fell in october.', 'The leaves fell in October.', 'October is a month. Months start with a big letter.'],
    ['spot', 'Pinchas and Dov ran home.', 'Pinchas and Dov ran home.', 'Both names have big letters. Clean!'],
    ['spot', 'The note was for gedalia.', 'The note was for Gedalia.', 'Gedalia is a name. A name starts with a big letter.'],
    ['spot', 'It was hot in august.', 'It was hot in August.', 'August is a month. Months start with a big letter.'],
    ['type', 'Meet me on tuesday.', 'Meet me on Tuesday.', 'Tuesday is a day. Days start with a big letter.'],
    ['type', 'I sat with naftali.', 'I sat with Naftali.', 'Naftali is a name. A name starts with a big letter.'],
    ['type', 'The cold came in february.', 'The cold came in February.', 'February is a month. Months start with a big letter.'],
    ['type', 'We will help yehuda.', 'We will help Yehuda.', 'Yehuda is a name. A name starts with a big letter.']
  ],
  /* M3 Pattern Speller (LANG.MECH.L02.03): only the patterns taught by then: short vowels, ck, sh, ch, ee, ea, ai, ay, oa and the silent e
     (oo and igh are Grade 3 rungs; tch, ll and ss are not taught yet).
     Every misspelling here is NOT a real word (tests/lib/gamecase.js keeps a list of real words it must never be). */
  M3: [
    ['spot', 'The baker sold a big caik.', 'The baker sold a big cake.', 'Cake has a silent e at the end: c-a-k-e.'],
    ['spot', 'A fich swam in the river.', 'A fish swam in the river.', 'Fish ends with sh: f-i-s-h.'],
    ['spot', 'We saw a green boat.', 'We saw a green boat.', 'Every word is spelled right. Clean!'],
    ['spot', 'The trane was late today.', 'The train was late today.', 'Train has ai in the middle: t-r-a-i-n.'],
    ['spot', 'Eli ate his lunsh at noon.', 'Eli ate his lunch at noon.', 'Lunch ends with ch: l-u-n-c-h.'],
    ['spot', 'The sheap ate the grass.', 'The sheep ate the grass.', 'Sheep has ee: s-h-e-e-p.'],
    ['spot', 'It began to rane.', 'It began to rain.', 'Rain has ai: r-a-i-n.'],
    ['spot', 'A duk sat by the pond.', 'A duck sat by the pond.', 'Duck ends with ck: d-u-c-k.'],
    ['spot', 'Moshe has a red kite.', 'Moshe has a red kite.', 'Every word is spelled right. Clean!'],
    ['spot', 'We will pley ball.', 'We will play ball.', 'At the end of a word, the long a sound is ay: p-l-a-y.'],
    ['spot', 'The streat was wet.', 'The street was wet.', 'Street has ee: s-t-r-e-e-t.'],
    ['spot', 'A frog sat on a log.', 'A frog sat on a log.', 'Every word is spelled right. Clean!'],
    ['spot', 'Shut the gaet.', 'Shut the gate.', 'Gate has a silent e: g-a-t-e.'],
    ['spot', 'Can you see the ship?', 'Can you see the ship?', 'Every word is spelled right. Clean!'],
    ['spot', 'Please shut the gayt.', 'Please shut the gate.', 'Gate has a silent e: g-a-t-e.'],
    ['spot', 'The chikken ate the corn.', 'The chicken ate the corn.', 'Chicken has ck: c-h-i-c-k-e-n.'],
    ['spot', 'Ari put the dich on the shelf.', 'Ari put the dish on the shelf.', 'Dish ends with sh: d-i-s-h.'],
    ['spot', 'The farm has a big barn.', 'The farm has a big barn.', 'Every word is spelled right. Clean!'],
    ['type', 'I lyke my new hat.', 'I like my new hat.', 'Like has a silent e: l-i-k-e.'],
    ['type', 'We sail the boet.', 'We sail the boat.', 'Boat has oa: b-o-a-t.'],
    ['type', 'A big fishe swam by.', 'A big fish swam by.', 'Fish ends with sh. No e: f-i-s-h.'],
    ['type', 'We ride the trayn.', 'We ride the train.', 'In the middle of a word, the long a sound is ai: t-r-a-i-n.'],
    ['type', 'The sope is on the sink.', 'The soap is on the sink.', 'Soap has oa: s-o-a-p.'],
    ['type', 'My hat is blak.', 'My hat is black.', 'Black ends with ck: b-l-a-c-k.'],
    ['type', 'Dovid has a new bik.', 'Dovid has a new bike.', 'Bike has a silent e: b-i-k-e.'],
    ['type', 'The boat is on the layk.', 'The boat is on the lake.', 'Lake has a silent e: l-a-k-e.'],
    ['type', 'Mendel ate a peech.', 'Mendel ate a peach.', 'Peach has ea: p-e-a-c-h.'],
    ['type', 'Dovid has a new chane.', 'Dovid has a new chain.', 'Chain has ai: c-h-a-i-n.'],
    ['spot', 'Eli has a new coet.', 'Eli has a new coat.', 'Coat has oa: c-o-a-t.'],
    ['type', 'I like to sleap.', 'I like to sleep.', 'Sleep has ee: s-l-e-e-p.'],
    ['spot', 'The soap is in the dish.', 'The soap is in the dish.', 'Every word is spelled right. Clean!'],
    ['spot', 'We ate a good meel.', 'We ate a good meal.', 'Meal has ea: m-e-a-l.'],
    ['spot', 'The goat ate the haye.', 'The goat ate the hay.', 'At the end of a word, the long a sound is ay: h-a-y.'],
    ['spot', 'Dov rode his bike home.', 'Dov rode his bike home.', 'Every word is spelled right. Clean!'],
    ['spot', 'Shmuel has a new jaket.', 'Shmuel has a new jacket.', 'Jacket has ck: j-a-c-k-e-t.'],
    ['spot', 'Please clene the table.', 'Please clean the table.', 'Clean has ea: c-l-e-a-n.'],
    ['type', 'The ship is at the dok.', 'The ship is at the dock.', 'Dock ends with ck: d-o-c-k.'],
    ['type', 'Wash your fase.', 'Wash your face.', 'Face has a silent e: f-a-c-e.'],
    ['type', 'The rowd is wet.', 'The road is wet.', 'Road has oa: r-o-a-d.'],
    ['type', 'Sit on the bensh.', 'Sit on the bench.', 'Bench ends with ch: b-e-n-c-h.']
  ],
  /* S1 Whole Thought (LANG.SENT.L03.01, BOTH: evidence only): the pigeonholes. whole = a whole thought; notyet = a part (no who or no doing);
     runon = two whole thoughts run together with no mark between them. No apostrophes yet (the next rung). */
  S1: [
    ['pick', 'The baker locked his shop.', 'Whole thought', 'Not whole yet|Run-on', 'It says who (the baker) and what he did (locked his shop). A whole thought.'],
    ['pick', 'Reb Tzvi read the letter twice.', 'Whole thought', 'Not whole yet|Run-on', 'It says who (Reb Tzvi) and what he did. A whole thought.'],
    ['pick', 'The mail cart left at noon.', 'Whole thought', 'Not whole yet|Run-on', 'It says what (the mail cart) and what it did. A whole thought.'],
    ['pick', 'Two boys waited by the post office.', 'Whole thought', 'Not whole yet|Run-on', 'It says who (two boys) and what they did. A whole thought.'],
    ['pick', 'The box was not on the shelf.', 'Whole thought', 'Not whole yet|Run-on', 'It says what (the box) and tells about it. A whole thought.'],
    ['pick', 'Ari found a key.', 'Whole thought', 'Not whole yet|Run-on', 'It says who (Ari) and what he did. A whole thought.'],
    ['pick', 'The postman sorted every letter.', 'Whole thought', 'Not whole yet|Run-on', 'It says who (the postman) and what he did. A whole thought.'],
    ['pick', 'Under the big table.', 'Not whole yet', 'Whole thought|Run-on', 'Who? Did what? It does not say. Not yet a whole thought.'],
    ['pick', 'Ran down the street.', 'Not whole yet', 'Whole thought|Run-on', 'Who ran? It does not say. Not yet a whole thought.'],
    ['pick', 'The man with the brown cart.', 'Not whole yet', 'Whole thought|Run-on', 'What did the man do? It does not say. Not yet a whole thought.'],
    ['pick', 'Because the box was gone.', 'Not whole yet', 'Whole thought|Run-on', 'Because ... what happened? It does not finish. Not yet a whole thought.'],
    ['pick', 'After the bell rang.', 'Not whole yet', 'Whole thought|Run-on', 'After the bell rang ... what happened? It does not finish. Not yet a whole thought.'],
    ['pick', 'A letter for the gabbai.', 'Not whole yet', 'Whole thought|Run-on', 'What about the letter? It does not say. Not yet a whole thought.'],
    ['pick', 'Walked to the post office.', 'Not whole yet', 'Whole thought|Run-on', 'Who walked? It does not say. Not yet a whole thought.'],
    ['pick', 'The bell rang we ran inside.', 'Run-on', 'Whole thought|Not whole yet', 'Two thoughts: the bell rang. We ran inside. They need a mark between them.'],
    ['pick', 'Eli saw the cart it was brown.', 'Run-on', 'Whole thought|Not whole yet', 'Two thoughts: Eli saw the cart. It was brown. They need a mark between them.'],
    ['pick', 'The shop was shut we went home.', 'Run-on', 'Whole thought|Not whole yet', 'Two thoughts: the shop was shut. We went home. They need a mark between them.'],
    ['pick', 'I read the note it was short.', 'Run-on', 'Whole thought|Not whole yet', 'Two thoughts: I read the note. It was short. They need a mark between them.'],
    ['pick', 'The postman came he had a letter.', 'Run-on', 'Whole thought|Not whole yet', 'Two thoughts: the postman came. He had a letter. They need a mark between them.'],
    ['pick', 'We looked everywhere the box was gone.', 'Run-on', 'Whole thought|Not whole yet', 'Two thoughts: we looked everywhere. The box was gone. They need a mark between them.'],
    ['pick', 'It was cold we wore our coats.', 'Run-on', 'Whole thought|Not whole yet', 'Two thoughts: it was cold. We wore our coats. They need a mark between them.']
  ],
  /* A1 Apostrophe Basics, contractions (LANG.MECH.L03.01): the apostrophe takes the place of the missing letter. */
  A1: [
    ['fix', 'The box isnt on the shelf.', "The box isn't on the shelf.", "is'nt|isnt'", 'is not: the o goes, and the apostrophe takes its place: isn\'t.'],
    ['fix', 'We cant find the key.', "We can't find the key.", "ca'nt|cant'", 'can not: the n and o go, and the apostrophe takes their place: can\'t.'],
    ['fix', 'I dont see the cart.', "I don't see the cart.", "do'nt|dont'", 'do not: the o goes, and the apostrophe takes its place: don\'t.'],
    ['fix', 'Eli didnt hear the bell.', "Eli didn't hear the bell.", "did'nt|didnt'", 'did not: the o goes, and the apostrophe takes its place: didn\'t.'],
    ['fix', 'The shop wasnt open today.', "The shop wasn't open today.", "was'nt|wasnt'", 'was not: the o goes, and the apostrophe takes its place: wasn\'t.'],
    ['fix', 'Thats the brown cart!', "That's the brown cart!", "Tha'ts|Thats'", 'that is: the i goes, and the apostrophe takes its place: that\'s.'],
    ['fix', 'Im going to the post office.', "I'm going to the post office.", "Im'|I'am", 'I am: the a goes, and the apostrophe takes its place: I\'m.'],
    ['fix', 'The postman hasnt come yet.', "The postman hasn't come yet.", "has'nt|hasnt'", 'has not: the o goes, and the apostrophe takes its place: hasn\'t.'],
    ['fix', 'Reb Tzvi couldnt find the note.', "Reb Tzvi couldn't find the note.", "could'nt|couldnt'", 'could not: the o goes, and the apostrophe takes its place: couldn\'t.'],
    ['fix', 'Lets go to the market.', "Let's go to the market.", "Le'ts|Lets'", 'let us: the u goes, and the apostrophe takes its place: let\'s.'],
    ['type', 'We dont have the key.', "We don't have the key.", 'do not: the apostrophe takes the place of the o: don\'t.'],
    ['type', 'The bell didnt ring.', "The bell didn't ring.", 'did not: the apostrophe takes the place of the o: didn\'t.'],
    ['type', 'I cant open the door.', "I can't open the door.", 'can not: the apostrophe takes the place of n and o: can\'t.'],
    ['type', 'The cart isnt here.', "The cart isn't here.", 'is not: the apostrophe takes the place of the o: isn\'t.'],
    ['type', 'Hes at the bakery.', "He's at the bakery.", 'he is: the apostrophe takes the place of the i: he\'s.'],
    ['type', 'The note wasnt signed.', "The note wasn't signed.", 'was not: the apostrophe takes the place of the o: wasn\'t.'],
    ['type', 'They havent seen the box.', "They haven't seen the box.", 'have not: the apostrophe takes the place of the o: haven\'t.'],
    ['type', 'Shmuel doesnt know.', "Shmuel doesn't know.", 'does not: the apostrophe takes the place of the o: doesn\'t.'],
    ['spot', "We can't find the box.", "We can't find the box.", 'The apostrophe is in its place. Clean!'],
    ['spot', "The postman didn't come.", "The postman didn't come.", 'The apostrophe is in its place. Clean!'],
    ['spot', 'The shop isnt open.', "The shop isn't open.", 'is not squeezes into isn\'t. It needs the apostrophe.'],
    ['spot', "Don't lose the letter.", "Don't lose the letter.", 'The apostrophe is in its place. Clean!'],
    ['spot', 'The cart wasnt there.', "The cart wasn't there.", 'was not squeezes into wasn\'t. It needs the apostrophe.'],
    ['spot', 'Eli doesnt have the key.', "Eli doesn't have the key.", 'does not squeezes into doesn\'t. It needs the apostrophe.'],
    ['spot', 'We havent sent it.', "We haven't sent it.", 'have not squeezes into haven\'t. It needs the apostrophe.'],
    ['spot', "I'm at the post office.", "I'm at the post office.", 'The apostrophe is in its place. Clean!']
  ],
  /* A2 Apostrophe Basics, whose is it? (LANG.MECH.L03.01): one owner 's; more than one owner that ends in s: s'. Every sentence says how
     many owners (a name, or two, three, both), so only one way is right. */
  A2: [
    ['fix', 'Reb Kalmans cart was brown.', "Reb Kalman's cart was brown.", "Kalmans'|Kalmans", 'One owner, Reb Kalman: add \'s.'],
    ['fix', 'Avis hat fell in the river.', "Avi's hat fell in the river.", "Avis'|Avis", 'One owner, Avi: add \'s.'],
    ['fix', 'The postmans bag was full.', "The postman's bag was full.", "postmans'|postmans", 'One owner, the postman: add \'s.'],
    ['fix', 'Both boys bikes were by the gate.', "Both boys' bikes were by the gate.", "boy's|boys's", 'Both boys own them: more than one, ending in s. Add only the apostrophe: boys\'.'],
    ['fix', 'The three brothers room was clean.', "The three brothers' room was clean.", "brother's|brothers's", 'Three brothers own it: more than one, ending in s. Add only the apostrophe: brothers\'.'],
    ['fix', 'Eli read Reb Tzvis letter.', "Eli read Reb Tzvi's letter.", "Tzvis'|Tzvis", 'One owner, Reb Tzvi: add \'s.'],
    ['fix', 'Moshes coat is on the hook.', "Moshe's coat is on the hook.", "Moshes'|Moshes", 'One owner, Moshe: add \'s.'],
    ['fix', 'The two birds nest was high.', "The two birds' nest was high.", "bird's|birds's", 'Two birds own it: more than one, ending in s. Add only the apostrophe: birds\'.'],
    ['fix', 'The two teams captains met.', "The two teams' captains met.", "team's|teams's", 'Two teams: more than one, ending in s. Add only the apostrophe: teams\'.'],
    ['pick', "The boy's coat was wet.", 'One owner', 'Many owners', "boy's: the apostrophe comes before the s. One owner."],
    ['pick', "The boys' coats were wet.", 'Many owners', 'One owner', "boys': the apostrophe comes after the s. More than one owner."],
    ['pick', "Reb Ephraim's key was lost.", 'One owner', 'Many owners', "Ephraim's: the apostrophe comes before the s. One owner."],
    ['pick', "The bakers' carts were in a row.", 'Many owners', 'One owner', "bakers': the apostrophe comes after the s. More than one owner."],
    ['pick', "The baker's cart was brown.", 'One owner', 'Many owners', "baker's: the apostrophe comes before the s. One owner."],
    ['pick', "The three brothers' room was neat.", 'Many owners', 'One owner', "brothers': the apostrophe comes after the s. More than one owner."],
    ['pick', "Avi's note was short.", 'One owner', 'Many owners', "Avi's: the apostrophe comes before the s. One owner."],
    ['pick', "The two teams' flags were blue.", 'Many owners', 'One owner', "teams': the apostrophe comes after the s. More than one owner."],
    ['type', 'Eli found Shmuels key.', "Eli found Shmuel's key.", 'One owner, Shmuel: add \'s: Shmuel\'s.'],
    ['type', 'Reb Ephraims note was short.', "Reb Ephraim's note was short.", 'One owner, Reb Ephraim: add \'s: Ephraim\'s.'],
    ['type', 'The two boys bikes were wet.', "The two boys' bikes were wet.", 'Two boys: more than one, ending in s. Add only the apostrophe: boys\'.'],
    ['type', 'Yosefs letter came today.', "Yosef's letter came today.", 'One owner, Yosef: add \'s: Yosef\'s.'],
    ['type', 'Reb Tzvis desk was neat.', "Reb Tzvi's desk was neat.", 'One owner, Reb Tzvi: add \'s: Tzvi\'s.'],
    ['type', 'The four horses cart was big.', "The four horses' cart was big.", 'Four horses: more than one, ending in s. Add only the apostrophe: horses\'.']
  ],
  /* C1 Capital Check (LANG.MECH.L04.01): capitals, end marks and commas in a list, all together. The comma before "and" in a list is never
     tested (the lessons allow both ways): every list here has no comma before "and", and no item hinges on it. */
  C1: [
    ['spot', 'We bought apples pears and plums at the market.', 'We bought apples, pears and plums at the market.', 'Apples, pears and plums is a list. A comma goes after apples.'],
    ['spot', 'The baker sells challah, rolls and cake.', 'The baker sells challah, rolls and cake.', 'The list has its comma, and every capital and mark is right. Clean!'],
    ['spot', 'On tuesday the post office opened late.', 'On Tuesday the post office opened late.', 'Tuesday is a day. It starts with a capital.'],
    ['spot', 'Did Reb Tzvi print the story.', 'Did Reb Tzvi print the story?', 'It starts with Did, so it asks. Asking ends with ?'],
    ['spot', 'Pack the pens, the ink and the paper.', 'Pack the pens, the ink and the paper.', 'The list has its comma. Clean!'],
    ['spot', 'Eli, Avi and moshe saw the cart.', 'Eli, Avi and Moshe saw the cart.', 'Moshe is a name. It starts with a capital.'],
    ['spot', 'The cart had boxes bags and a barrel.', 'The cart had boxes, bags and a barrel.', 'Boxes, bags and a barrel is a list. A comma goes after boxes.'],
    ['spot', 'In march the river rises.', 'In March the river rises.', 'March is a month here. It starts with a capital.'],
    ['spot', 'Who left the note on the desk.', 'Who left the note on the desk?', 'It starts with Who, so it asks. Asking ends with ?'],
    ['spot', 'The paper comes out on Monday, Wednesday and Friday.', 'The paper comes out on Monday, Wednesday and Friday.', 'Capitals for the days, a comma in the list. Clean!'],
    ['spot', 'We need red, blue and green ink.', 'We need red, blue and green ink.', 'The list has its comma. Clean!'],
    ['spot', 'Dovid packed bread cheese and milk.', 'Dovid packed bread, cheese and milk.', 'Bread, cheese and milk is a list. A comma goes after bread.'],
    ['spot', 'Yosef was born in november.', 'Yosef was born in November.', 'November is a month. It starts with a capital.'],
    ['spot', 'Mendel brought nails, rope and a hammer.', 'Mendel brought nails, rope and a hammer.', 'The list has its comma. Clean!'],
    ['spot', 'Shmuel saw the cart. it was brown.', 'Shmuel saw the cart. It was brown.', 'A new sentence starts with a capital: It.'],
    ['spot', 'The box held coins notes and a list.', 'The box held coins, notes and a list.', 'Coins, notes and a list is a list. A comma goes after coins.'],
    ['spot', 'Is the press ready for the morning paper?', 'Is the press ready for the morning paper?', 'Capitals and the ? are right. Clean!'],
    ['spot', 'the Herald comes out every morning.', 'The Herald comes out every morning.', 'A sentence starts with a capital: The.'],
    ['fix', 'We sold eggs milk and butter.', 'We sold eggs, milk and butter.', 'eggs.|eggs!', 'Eggs, milk and butter is a list. A comma goes after eggs.'],
    ['fix', 'Where did the cart go.', 'Where did the cart go?', 'go!|go,', 'It starts with Where, so it asks. Asking ends with ?'],
    ['fix', 'The note listed ink paper and pens.', 'The note listed ink, paper and pens.', 'ink.|ink?', 'Ink, paper and pens is a list. A comma goes after ink.'],
    ['fix', 'What a busy morning at the Herald.', 'What a busy morning at the Herald!', 'Herald?|Herald,', 'What a ... shows strong feeling. It ends with !'],
    ['fix', 'Can you read this witness note.', 'Can you read this witness note?', 'note!|note,', 'It starts with Can you, so it asks. Asking ends with ?'],
    ['type', 'Reb Tzvi prints the paper on thursday.', 'Reb Tzvi prints the paper on Thursday.', 'Thursday is a day. It starts with a capital.'],
    ['type', 'The witness was avi.', 'The witness was Avi.', 'Avi is a name. It starts with a capital.'],
    ['type', 'In october the leaves fall.', 'In October the leaves fall.', 'October is a month. It starts with a capital.'],
    ['type', 'my brother found the note.', 'My brother found the note.', 'A sentence starts with a capital: My.']
  ],
  /* Q1 Talking Marks (LANG.MECH.L04.02): quotation marks go around the exact words someone says. A spot document misses ONE mark; a pick asks
     whether a sentence needs talking marks (only exact words do; "said that ..." does not) or who is talking. */
  Q1: [
    ['spot', 'Avi said, "The box is gone.', 'Avi said, "The box is gone."', 'His words end after gone. The closing talking mark goes there.'],
    ['spot', 'Eli asked, Where is the cart?"', 'Eli asked, "Where is the cart?"', 'His words start at Where. The opening talking mark goes there.'],
    ['spot', '"We saw it at dawn," said the baker.', '"We saw it at dawn," said the baker.', 'Both talking marks are around his exact words. Clean!'],
    ['spot', 'The postman said, "I have a letter.', 'The postman said, "I have a letter."', 'His words end after letter. The closing talking mark goes there.'],
    ['spot', 'Reb Tzvi said, "Print it tonight."', 'Reb Tzvi said, "Print it tonight."', 'Both talking marks are around his exact words. Clean!'],
    ['spot', '"Look at the cart, said Moshe.', '"Look at the cart," said Moshe.', 'His words end after cart. The closing talking mark goes there.'],
    ['spot', 'Shmuel asked, "Who wrote this note?"', 'Shmuel asked, "Who wrote this note?"', 'Both talking marks are around his exact words. Clean!'],
    ['spot', 'Ari said, Meet me at the bridge."', 'Ari said, "Meet me at the bridge."', 'His words start at Meet. The opening talking mark goes there.'],
    ['spot', '"The box was heavy," said the baker.', '"The box was heavy," said the baker.', 'Both talking marks are around his exact words. Clean!'],
    ['spot', 'Yosef said, "I saw Reb Ephraim.', 'Yosef said, "I saw Reb Ephraim."', 'His words end after Ephraim. The closing talking mark goes there.'],
    ['spot', '"It is late, said Reb Tzvi.', '"It is late," said Reb Tzvi.', 'His words end after late. The closing talking mark goes there.'],
    ['spot', 'Dovid asked, "Is the press ready?"', 'Dovid asked, "Is the press ready?"', 'Both talking marks are around his exact words. Clean!'],
    ['spot', 'The baker said, The cart left early."', 'The baker said, "The cart left early."', 'His words start at The cart. The opening talking mark goes there.'],
    ['spot', 'Mendel said, "We need more ink.', 'Mendel said, "We need more ink."', 'His words end after ink. The closing talking mark goes there.'],
    ['multi', 'Avi said, The box is gone.', 'Avi said, \"The box is gone.\"', 'His words start at The and end after gone. The talking marks go around them.'],
    ['multi', 'Eli asked, Where is the cart?', 'Eli asked, \"Where is the cart?\"', 'His words start at Where and end after cart. The talking marks go around them.'],
    ['multi', 'The baker said, I saw a cart at dawn.', 'The baker said, \"I saw a cart at dawn.\"', 'His words start at I and end after dawn. The talking marks go around them.'],
    ['multi', 'Reb Tzvi said, Print it tonight.', 'Reb Tzvi said, \"Print it tonight.\"', 'His words start at Print and end after tonight. The talking marks go around them.'],
    ['multi', 'Shmuel asked, Who wrote this note?', 'Shmuel asked, \"Who wrote this note?\"', 'His words start at Who and end after note. The talking marks go around them.'],
    ['multi', 'Moshe said, Look by the river.', 'Moshe said, \"Look by the river.\"', 'His words start at Look and end after river. The talking marks go around them.'],
    ['multi', 'Ari said, Meet me at the bridge.', 'Ari said, \"Meet me at the bridge.\"', 'His words start at Meet and end after bridge. The talking marks go around them.'],
    ['multi', 'Dovid asked, Is the press ready?', 'Dovid asked, \"Is the press ready?\"', 'His words start at Is and end after ready. The talking marks go around them.'],
    ['pick', 'Avi said that the box was gone.', 'No', 'Yes', 'Said that ... tells what he said, not his exact words. No talking marks.'],
    ['pick', 'Avi said, The box is gone.', 'Yes', 'No', 'The box is gone are his exact words. They need talking marks.'],
    ['pick', 'Eli asked where the cart went.', 'No', 'Yes', 'This tells what he asked, not his exact words. No talking marks.'],
    ['pick', 'Eli asked, Where did the cart go?', 'Yes', 'No', 'Where did the cart go are his exact words. They need talking marks.'],
    ['pick', 'The baker told us he saw a cart.', 'No', 'Yes', 'This tells what he said, not his exact words. No talking marks.'],
    ['pick', 'The baker said, I saw a cart.', 'Yes', 'No', 'I saw a cart are his exact words. They need talking marks.'],
    ['pick', 'Moshe said we should look by the river.', 'No', 'Yes', 'This tells what he said, not his exact words. No talking marks.'],
    ['pick', 'Moshe said, Look by the river.', 'Yes', 'No', 'Look by the river are his exact words. They need talking marks.'],
    ['pick', '"The cart is brown," Avi told Eli.', 'Avi', 'Eli', 'Avi told Eli: Avi is the one talking.'],
    ['pick', '"Bring the ink," Reb Tzvi told Shmuel.', 'Reb Tzvi', 'Shmuel', 'Reb Tzvi told Shmuel: Reb Tzvi is the one talking.'],
    ['pick', 'Yosef asked Dovid, "Did you see it?"', 'Yosef', 'Dovid', 'Yosef asked Dovid: Yosef is the one talking.'],
    ['pick', '"I found the key," Ari told the baker.', 'Ari', 'the baker', 'Ari told the baker: Ari is the one talking.']
  ],
  /* U1 Mix-Up Words: to, too, two (LANG.USE.L05.01). to = toward; too = also or more than enough; two = 2. */
  U1: [
    ['pick', 'We walked ___ Town Hall.', 'to', 'too|two', 'Toward Town Hall: to.'],
    ['pick', 'The box was ___ heavy for one man.', 'too', 'to|two', 'More than one man can lift: too heavy.'],
    ['pick', 'The clerk had ___ keys.', 'two', 'to|too', 'The number 2: two.'],
    ['pick', 'Eli wants to come ___.', 'too', 'to|two', 'Also: too.'],
    ['pick', 'Give the note ___ the clerk.', 'to', 'too|two', 'Toward the clerk: to.'],
    ['pick', '___ men carried the box.', 'Two', 'To|Too', 'The number 2: Two.'],
    ['pick', 'The notice was ___ long to read.', 'too', 'to|two', 'More than enough: too long.'],
    ['pick', 'We waited ___ hours.', 'two', 'to|too', 'The number 2: two.'],
    ['pick', 'Send the letter ___ the Rav.', 'to', 'too|two', 'Toward the Rav: to.'],
    ['pick', 'I saw the cart ___.', 'too', 'to|two', 'Also: too.'],
    ['spot', 'The clerk went too the office.', 'The clerk went to the office.', 'Toward the office: to.'],
    ['spot', 'We found two keys on the desk.', 'We found two keys on the desk.', 'Two keys: the number 2. Clean!'],
    ['spot', 'The stairs were to steep.', 'The stairs were too steep.', 'More than enough: too steep.'],
    ['spot', 'Avi came to the meeting too.', 'Avi came to the meeting too.', 'To the meeting, and too = also. Clean!'],
    ['spot', 'There were to boxes in the hall.', 'There were two boxes in the hall.', 'The number 2: two boxes.'],
    ['spot', 'The box is too big to carry.', 'The box is too big to carry.', 'Too big, to carry. Clean!'],
    ['spot', 'Bring the note two the clerk.', 'Bring the note to the clerk.', 'Toward the clerk: to.'],
    ['spot', 'It was to late to ask.', 'It was too late to ask.', 'More than enough: too late.'],
    ['type', 'We had to many notes.', 'We had too many notes.', 'More than enough: too many.'],
    ['type', 'The two men walked too the door.', 'The two men walked to the door.', 'Toward the door: to.'],
    ['type', 'He bought to rolls.', 'He bought two rolls.', 'The number 2: two rolls.']
  ],
  /* U2 Mix-Up Words: their / there / they're, your / you're, its / it's (LANG.USE.L05.01). The apostrophe words are two words squeezed:
     they're = they are, you're = you are, it's = it is. */
  U2: [
    ['pick', '___ coats are on the hooks.', 'Their', "There|They're", 'The coats belong to them: Their.'],
    ['pick', 'Put the box over ___.', 'there', "their|they're", 'A place: there.'],
    ['pick', '___ late for the meeting.', "They're", 'Their|There', "They are late: They're."],
    ['pick', 'Is this ___ hat?', 'your', "you're", 'The hat belongs to you: your.'],
    ['pick', '___ right about the cart.', "You're", 'Your', "You are right: You're."],
    ['pick', 'The cart lost ___ wheel.', 'its', "it's", 'The wheel belongs to the cart: its. No apostrophe.'],
    ['pick', '___ cold in the hall.', "It's", 'Its', "It is cold: It's."],
    ['pick', 'The clerks left ___ pens on the desk.', 'their', "there|they're", 'The pens belong to them: their.'],
    ['pick', '___ is a note on the door.', 'There', "Their|They're", 'There is ...: There.'],
    ['spot', 'The boys left there coats in the hall.', 'The boys left their coats in the hall.', 'The coats belong to them: their.'],
    ['spot', 'Their going to the meeting.', "They're going to the meeting.", "They are going: They're."],
    ['spot', "You're late for the meeting.", "You're late for the meeting.", "You are late: You're. Clean!"],
    ['spot', "Is this you're key?", 'Is this your key?', 'The key belongs to you: your.'],
    ['spot', 'The town hall opened its doors.', 'The town hall opened its doors.', 'The doors belong to the hall: its. Clean!'],
    ['spot', "It's time to read the notice.", "It's time to read the notice.", "It is time: It's. Clean!"],
    ['spot', "The cart lost it's wheel.", 'The cart lost its wheel.', 'The wheel belongs to the cart: its. No apostrophe.'],
    ['spot', 'Put the letters over their.', 'Put the letters over there.', 'A place: there.'],
    ['spot', 'Your going to find it.', "You're going to find it.", "You are going: You're."],
    ['spot', "They're waiting at the door.", "They're waiting at the door.", "They are waiting: They're. Clean!"],
    ['fix', 'Its a long walk to Town Hall.', "It's a long walk to Town Hall.", "Its'|Its,", "It is a long walk: It's."],
    ['fix', "The clerks put they're names on the list.", 'The clerks put their names on the list.', "there|they'r", 'The names belong to them: their.'],
    ['fix', "Is that you're letter?", 'Is that your letter?', "yours|you'r", 'The letter belongs to you: your.'],
    ['type', 'Their coming at noon.', "They're coming at noon.", "They are coming: They're."],
    ['type', 'Your right about the box.', "You're right about the box.", "You are right: You're."],
    ['type', "The old cart lost it's wheel.", 'The old cart lost its wheel.', 'The wheel belongs to the cart: its. No apostrophe.']
  ],
  /* K1 Comma Rules, opening words (LANG.MECH.L05.01): a comma after the opening words, before the main part. (Yes, no and names come later.) */
  K1: [
    ['spot', 'After shul we went to Town Hall.', 'After shul, we went to Town Hall.', 'After shul is the opening. A comma goes after it.'],
    ['spot', 'In the morning, the clerk opens the hall.', 'In the morning, the clerk opens the hall.', 'The comma is after the opening words. Clean!'],
    ['spot', 'When the bell rang we ran inside.', 'When the bell rang, we ran inside.', 'When the bell rang is the opening. A comma goes after it.'],
    ['spot', 'Before Pesach the families need food.', 'Before Pesach, the families need food.', 'Before Pesach is the opening. A comma goes after it.'],
    ['spot', 'After the meeting, Reb Tzvi wrote the story.', 'After the meeting, Reb Tzvi wrote the story.', 'The comma is after the opening words. Clean!'],
    ['spot', 'Last night someone moved the box.', 'Last night, someone moved the box.', 'Last night is the opening. A comma goes after it.'],
    ['spot', 'Because the hall was locked we waited outside.', 'Because the hall was locked, we waited outside.', 'Because the hall was locked is the opening. A comma goes after it.'],
    ['spot', 'At noon, the clerk read the notice.', 'At noon, the clerk read the notice.', 'The comma is after the opening words. Clean!'],
    ['spot', 'If you see the cart tell the baker.', 'If you see the cart, tell the baker.', 'If you see the cart is the opening. A comma goes after it.'],
    ['spot', 'Later that day the clerk found a note.', 'Later that day, the clerk found a note.', 'Later that day is the opening. A comma goes after it.'],
    ['spot', 'While we waited, the clerk read the list.', 'While we waited, the clerk read the list.', 'The comma is after the opening words. Clean!'],
    ['spot', 'After Maariv we walked home.', 'After Maariv, we walked home.', 'After Maariv is the opening. A comma goes after it.'],
    ['spot', 'The clerk, read the notice.', 'The clerk read the notice.', 'The clerk is not an opening: it is who did it. No comma.'],
    ['spot', 'On Sunday, the hall is shut.', 'On Sunday, the hall is shut.', 'The comma is after the opening words. Clean!'],
    ['fix', 'After lunch we met the clerk.', 'After lunch, we met the clerk.', 'lunch.|lunch!', 'After lunch is the opening. A comma goes after it.'],
    ['fix', 'When the doors opened we went in.', 'When the doors opened, we went in.', 'opened.|opened!', 'When the doors opened is the opening. A comma goes after it.'],
    ['fix', 'Before the meeting Avi read the list.', 'Before the meeting, Avi read the list.', 'meeting.|meeting?', 'Before the meeting is the opening. A comma goes after it.'],
    ['fix', 'As we walked home we saw the cart.', 'As we walked home, we saw the cart.', 'home.|home!', 'As we walked home is the opening. A comma goes after it.'],
    ['fix', 'Early this morning the bell rang.', 'Early this morning, the bell rang.', 'morning.|morning?', 'Early this morning is the opening. A comma goes after it.'],
    ['fix', 'Since the box was gone we asked the clerk.', 'Since the box was gone, we asked the clerk.', 'gone.|gone!', 'Since the box was gone is the opening. A comma goes after it.']
  ],
  /* K2 Comma Rules, joined sentences (LANG.MECH.L05.01): two whole sentences joined with and, but or so get a comma before the joining word.
     One sentence with two doings (stood up and opened) gets no comma. */
  K2: [
    ['spot', 'The hall was locked so we waited.', 'The hall was locked, so we waited.', 'Two sentences joined with so. A comma goes before so.'],
    ['spot', 'The clerk looked everywhere, but the box was gone.', 'The clerk looked everywhere, but the box was gone.', 'Two sentences joined with but, with a comma. Clean!'],
    ['spot', 'Eli knocked on the door but nobody came.', 'Eli knocked on the door, but nobody came.', 'Two sentences joined with but. A comma goes before but.'],
    ['spot', 'The notice was long, so Avi read it twice.', 'The notice was long, so Avi read it twice.', 'Two sentences joined with so, with a comma. Clean!'],
    ['spot', 'The bell rang and the meeting began.', 'The bell rang, and the meeting began.', 'Two sentences joined with and. A comma goes before and.'],
    ['spot', 'We looked in the office, and we found a note.', 'We looked in the office, and we found a note.', 'Two sentences joined with and, with a comma. Clean!'],
    ['spot', 'The box was heavy so two men carried it.', 'The box was heavy, so two men carried it.', 'Two sentences joined with so. A comma goes before so.'],
    ['spot', 'The clerk was busy but he helped us.', 'The clerk was busy, but he helped us.', 'Two sentences joined with but. A comma goes before but.'],
    ['spot', 'Reb Tzvi asked a question, and the clerk answered.', 'Reb Tzvi asked a question, and the clerk answered.', 'Two sentences joined with and, with a comma. Clean!'],
    ['spot', 'It was late so we went home.', 'It was late, so we went home.', 'Two sentences joined with so. A comma goes before so.'],
    ['spot', 'The clerk stood up and opened the door.', 'The clerk stood up and opened the door.', 'One sentence: the clerk did two things. No comma. Clean!'],
    ['spot', 'The clerk stood up, and opened the door.', 'The clerk stood up and opened the door.', 'One sentence: the clerk did two things. No comma before and.'],
    ['spot', 'Avi read the list, and found the name.', 'Avi read the list and found the name.', 'One sentence: Avi did two things. No comma before and.'],
    ['spot', 'Avi read the list and found the name.', 'Avi read the list and found the name.', 'One sentence: Avi did two things. No comma. Clean!'],
    ['fix', 'The door was open so we went in.', 'The door was open, so we went in.', 'open.|open!', 'Two sentences joined with so. A comma goes before so.'],
    ['fix', 'We called out but nobody answered.', 'We called out, but nobody answered.', 'out.|out?', 'Two sentences joined with but. A comma goes before but.'],
    ['fix', 'The clerk smiled and we sat down.', 'The clerk smiled, and we sat down.', 'smiled.|smiled!', 'Two sentences joined with and. A comma goes before and.'],
    ['fix', 'The cart was gone but the tracks were there.', 'The cart was gone, but the tracks were there.', 'gone.|gone!', 'Two sentences joined with but. A comma goes before but.'],
    ['fix', 'The note was short so Eli read it fast.', 'The note was short, so Eli read it fast.', 'short.|short!', 'Two sentences joined with so. A comma goes before so.'],
    ['fix', 'Reb Tzvi waved and the clerk waved back.', 'Reb Tzvi waved, and the clerk waved back.', 'waved.|waved!', 'Two sentences joined with and. A comma goes before and.']
  ],
  /* T1 Title Style, titles (LANG.MECH.L06.01): in a title, the first and last words and every important word get a capital; the small words
     a, an, the, and, of, in, on, to, for, at stay small unless they come first. multi = tap every word that needs a capital (the answer is
     every word that differs, in order). Only titles whose small words are on that list, so there is one right answer. */
  T1: [
    ['multi', 'the boy and the river', 'The Boy and the River', 'First word, and the important words Boy and River. And, the stay small.'],
    ['multi', 'a letter to my zeidy', 'A Letter to My Zeidy', 'First word, and the important words Letter, My and Zeidy. To stays small.'],
    ['multi', 'the secret of the old bridge', 'The Secret of the Old Bridge', 'First word, and Secret, Old and Bridge. Of, the stay small.'],
    ['multi', 'lost in the snow', 'Lost in the Snow', 'First word, and the last word Snow. In, the stay small.'],
    ['multi', 'the story of a brave boy', 'The Story of a Brave Boy', 'First word, and Story, Brave and Boy. Of, a stay small.'],
    ['multi', 'a day at the market', 'A Day at the Market', 'First word, and Day and Market. At, the stay small.'],
    ['multi', 'the key in the cart', 'The Key in the Cart', 'First word, and Key and Cart. In, the stay small.'],
    ['multi', 'night of the long walk', 'Night of the Long Walk', 'First word, and Long and Walk. Of, the stay small.'],
    ['multi', 'how the river was saved', 'How the River Was Saved', 'First word, and River, Was and Saved (doing words are important). The stays small.'],
    ['multi', 'a boat for the baker', 'A Boat for the Baker', 'First word, and Boat and Baker. For, the stay small.'],
    ['multi', 'the mystery at lanternford', 'The Mystery at Lanternford', 'First word, and Mystery and Lanternford. At stays small.'],
    ['spot', 'Eli read the book The Lost key.', 'Eli read the book The Lost Key.', 'Key is the last word of the title. It gets a capital.'],
    ['spot', 'Avi read The Secret of the Garden.', 'Avi read The Secret of the Garden.', 'Capitals on the important words, of and the small. Clean!'],
    ['spot', 'Dovid read The Boy In the Boat.', 'Dovid read The Boy in the Boat.', 'In is a small word inside the title. It stays small.'],
    ['spot', 'Moshe wrote a story called The Long night.', 'Moshe wrote a story called The Long Night.', 'Night is the last word of the title. It gets a capital.'],
    ['spot', 'We read The House on the Hill.', 'We read The House on the Hill.', 'Capitals on the important words, on and the small. Clean!'],
    ['spot', 'Ari read A Walk To the River.', 'Ari read A Walk to the River.', 'To is a small word inside the title. It stays small.'],
    ['spot', 'Shmuel likes the book the Brave Builder.', 'Shmuel likes the book The Brave Builder.', 'The is the first word of the title. The first word gets a capital.'],
    ['spot', 'Our play was called The Gift of Bread.', 'Our play was called The Gift of Bread.', 'Capitals on the important words, of small. Clean!'],
    ['spot', 'Yosef read Tales Of the Mountain.', 'Yosef read Tales of the Mountain.', 'Of is a small word inside the title. It stays small.'],
    ['type', 'Eli read The Old mill.', 'Eli read The Old Mill.', 'Mill is the last word of the title. It gets a capital.'],
    ['type', 'We read Boats of the north.', 'We read Boats of the North.', 'North is the last word of the title. It gets a capital.'],
    ['type', 'Avi wrote The Day the bell Rang.', 'Avi wrote The Day the Bell Rang.', 'Bell is an important word. It gets a capital.']
  ],
  /* T2 Title Style, addresses and commas with yes, no and names (LANG.MECH.L06.01): a comma after yes or no at the start, a comma to set off
     the name of the one we talk to, and a comma between the street and the town. */
  T2: [
    ['spot', 'Yes the clerk saw the cart.', 'Yes, the clerk saw the cart.', 'Yes starts the sentence. A comma goes after it.'],
    ['spot', 'No, the box was not stolen.', 'No, the box was not stolen.', 'The comma is after No. Clean!'],
    ['spot', 'Avi please bring the ink.', 'Avi, please bring the ink.', 'We talk to Avi. A comma sets his name off.'],
    ['spot', 'Thank you, Reb Tzvi.', 'Thank you, Reb Tzvi.', 'The comma sets off the name of the one we talk to. Clean!'],
    ['spot', 'Come here Eli.', 'Come here, Eli.', 'We talk to Eli. A comma goes before his name.'],
    ['spot', 'No we did not find it.', 'No, we did not find it.', 'No starts the sentence. A comma goes after it.'],
    ['spot', 'The Herald is at 12 Mill Road, Lanternford.', 'The Herald is at 12 Mill Road, Lanternford.', 'A comma between the street and the town. Clean!'],
    ['spot', 'Send it to 4 River Street Lanternford.', 'Send it to 4 River Street, Lanternford.', 'A comma goes between the street and the town.'],
    ['spot', 'Yes, Moshe, the press is ready.', 'Yes, Moshe, the press is ready.', 'A comma after Yes, and commas around the name. Clean!'],
    ['spot', 'Mendel did you see the note?', 'Mendel, did you see the note?', 'We talk to Mendel. A comma sets his name off.'],
    ['spot', 'The shul is at 9 Bridge Road, Lanternford.', 'The shul is at 9 Bridge Road, Lanternford.', 'A comma between the street and the town. Clean!'],
    ['fix', 'Yes we will print it tonight.', 'Yes, we will print it tonight.', 'Yes.|Yes!', 'Yes starts the sentence. A comma goes after it.'],
    ['fix', 'Dovid come see this.', 'Dovid, come see this.', 'Dovid.|Dovid?', 'We talk to Dovid. A comma sets his name off.'],
    ['fix', 'We live at 7 Hill Road Lanternford.', 'We live at 7 Hill Road, Lanternford.', 'Road.|Road!', 'A comma goes between the street and the town.'],
    ['fix', 'Thank you Shmuel.', 'Thank you, Shmuel.', 'you.|you!', 'We talk to Shmuel. A comma goes before his name.'],
    ['fix', 'No the cart is not here.', 'No, the cart is not here.', 'No.|No!', 'No starts the sentence. A comma goes after it.'],
    ['fix', 'Ari where is the key?', 'Ari, where is the key?', 'Ari.|Ari!', 'We talk to Ari. A comma sets his name off.'],
    ['fix', 'Good morning Reb Ephraim.', 'Good morning, Reb Ephraim.', 'morning.|morning!', 'We talk to Reb Ephraim. A comma goes before his name.'],
    ['fix', 'Mail it to 3 Lake Road Lanternford.', 'Mail it to 3 Lake Road, Lanternford.', 'Road.|Road!', 'A comma goes between the street and the town.'],
    ['fix', 'Yes the gabbai has the key.', 'Yes, the gabbai has the key.', 'Yes.|Yes!', 'Yes starts the sentence. A comma goes after it.']
  ],
  /* X1 Suffix Spelling (LANG.MECH.L06.02): drop the silent e before -ing (hope, hoping); double the last letter after one short vowel (run,
     running); change y to i before -ed, -er, -est (cry, cried). Every misspelling is checked not to be a real word. */
  X1: [
    ['type', 'We were hopeing for news.', 'We were hoping for news.', 'Hope ends in a silent e. Drop the e, then add -ing: hoping.'],
    ['type', 'The boys were runing to the bridge.', 'The boys were running to the bridge.', 'Run has one short vowel and ends in one consonant. Double the n: running.'],
    ['type', 'Eli cryed when he fell.', 'Eli cried when he fell.', 'Cry ends in y. Change y to i, then add -ed: cried.'],
    ['type', 'The clerk was makeing a list.', 'The clerk was making a list.', 'Make ends in a silent e. Drop the e: making.'],
    ['type', 'We went shoping for Pesach.', 'We went shopping for Pesach.', 'Shop has one short vowel. Double the p: shopping.'],
    ['type', 'It was the bigest box in the hall.', 'It was the biggest box in the hall.', 'Big has one short vowel. Double the g: biggest.'],
    ['type', 'The families were happyer after Pesach.', 'The families were happier after Pesach.', 'Happy ends in y. Change y to i: happier.'],
    ['type', 'He tryed to lift the box.', 'He tried to lift the box.', 'Try ends in y. Change y to i: tried.'],
    ['type', 'We were writeing the story.', 'We were writing the story.', 'Write ends in a silent e. Drop the e: writing.'],
    ['type', 'The cart was stoped by the gate.', 'The cart was stopped by the gate.', 'Stop has one short vowel. Double the p: stopped.'],
    ['type', 'The town was busyer than ever.', 'The town was busier than ever.', 'Busy ends in y. Change y to i: busier.'],
    ['type', 'Reb Tzvi was smileing.', 'Reb Tzvi was smiling.', 'Smile ends in a silent e. Drop the e: smiling.'],
    ['spot', 'The boys were hopping over the puddles.', 'The boys were hopping over the puddles.', 'Hop doubles the p: hopping. Clean!'],
    ['spot', 'Everyone was hopeing for good news.', 'Everyone was hoping for good news.', 'Hope drops its silent e: hoping.'],
    ['spot', 'The clerk carried the box.', 'The clerk carried the box.', 'Carry changes y to i: carried. Clean!'],
    ['spot', 'Eli was getting the ink.', 'Eli was getting the ink.', 'Get doubles the t: getting. Clean!'],
    ['spot', 'The cart was the heavyest in town.', 'The cart was the heaviest in town.', 'Heavy changes y to i: heaviest.'],
    ['spot', 'The baker was baking challah.', 'The baker was baking challah.', 'Bake drops its silent e: baking. Clean!'],
    ['spot', 'The clerk sliped on the step.', 'The clerk slipped on the step.', 'Slip has one short vowel. Double the p: slipped.'],
    ['spot', 'Avi was writting a note.', 'Avi was writing a note.', 'Write drops its silent e and does not double: writing.'],
    ['spot', 'The families were happiest on Pesach.', 'The families were happiest on Pesach.', 'Happy changes y to i: happiest. Clean!'],
    ['spot', 'The men studyed late at night.', 'The men studied late at night.', 'Study changes y to i: studied.'],
    ['fix', 'The clerk was useing a pen.', 'The clerk was using a pen.', 'ussing|usinng', 'Use drops its silent e: using.'],
    ['fix', 'He hurryed to the bridge.', 'He hurried to the bridge.', 'hurrid|hurryd', 'Hurry changes y to i: hurried.'],
    ['fix', 'The boy was swiming in the lake.', 'The boy was swimming in the lake.', 'swimmming|swimeing', 'Swim has one short vowel. Double the m: swimming.']
  ],
  /* E1 Extra Info (LANG.MECH.L07.01): extra information that could be taken out is set off on BOTH sides, with commas, brackets or dashes.
     A spot document misses the closing mark; a pick asks which part is the extra one. Every extra part here names one person or thing that is
     already named (so it is always extra, never needed to say which one). */
  E1: [
    ['spot', 'Reb Tzvi, the editor of the Herald wrote the story.', 'Reb Tzvi, the editor of the Herald, wrote the story.', 'The extra part, the editor of the Herald, needs a comma at its end too.'],
    ['spot', 'Reb Ephraim, our gabbai, keeps the keys.', 'Reb Ephraim, our gabbai, keeps the keys.', 'The extra part has a comma on both sides. Clean!'],
    ['spot', 'The box (a brown wooden box was gone.', 'The box (a brown wooden box) was gone.', 'A bracket opens the extra part, so a bracket must close it.'],
    ['spot', 'Lanternford, a town by the river is quiet at night.', 'Lanternford, a town by the river, is quiet at night.', 'The extra part, a town by the river, needs a comma at its end too.'],
    ['spot', 'The clerk — a tall, quiet man — read the notice.', 'The clerk — a tall, quiet man — read the notice.', 'The extra part has a dash on both sides. Clean!'],
    ["spot", "Mendel, the baker's son carried the box.", "Mendel, the baker's son, carried the box.", "The extra part, the baker's son, needs a comma at its end too."],
    ['spot', 'The Herald (our town paper) comes out every morning.', 'The Herald (our town paper) comes out every morning.', 'The extra part has a bracket on both sides. Clean!'],
    ['spot', 'Reb Kalman, the baker, opened early.', 'Reb Kalman, the baker, opened early.', 'The extra part has a comma on both sides. Clean!'],
    ['spot', 'Our shul, the oldest in town needs a new roof.', 'Our shul, the oldest in town, needs a new roof.', 'The extra part, the oldest in town, needs a comma at its end too.'],
    ['spot', 'The river (it is very cold flows past the hall.', 'The river (it is very cold) flows past the hall.', 'A bracket opens the extra part, so a bracket must close it.'],
    ['spot', 'Dovid, our best runner, ran to the bridge.', 'Dovid, our best runner, ran to the bridge.', 'The extra part has a comma on both sides. Clean!'],
    ['spot', 'Rabbi Stern, our new rebbe teaches Gemara.', 'Rabbi Stern, our new rebbe, teaches Gemara.', 'The extra part, our new rebbe, needs a comma at its end too.'],
    ['fix', 'Eli, the new clerk sorted the letters.', 'Eli, the new clerk, sorted the letters.', 'clerk.|clerk)', 'A comma opens the extra part, so a comma must close it.'],
    ['fix', 'The cart (a gift from the town was old.', 'The cart (a gift from the town) was old.', 'town,|town.', 'A bracket opens the extra part, so a bracket must close it.'],
    ['fix', 'Moshe, the oldest boy led the way.', 'Moshe, the oldest boy, led the way.', 'boy.|boy)', 'A comma opens the extra part, so a comma must close it.'],
    ['fix', 'The bridge (built long ago is made of stone.', 'The bridge (built long ago) is made of stone.', 'ago,|ago.', 'A bracket opens the extra part, so a bracket must close it.'],
    ['pick', 'Rabbi Stern, our new rebbe, teaches Gemara.', 'our new rebbe', 'Rabbi Stern|teaches Gemara', 'Take out our new rebbe and the sentence still works: it is the extra part.'],
    ['pick', 'Reb Kalman, the baker, opened early.', 'the baker', 'Reb Kalman|opened early', 'Take out the baker and the sentence still works: it is the extra part.'],
    ['pick', 'The Herald (our town paper) comes out every morning.', 'our town paper', 'The Herald|comes out every morning', 'Take out our town paper and the sentence still works: it is the extra part.'],
    ['pick', 'Dovid, our best runner, ran to the bridge.', 'our best runner', 'Dovid|ran to the bridge', 'Take out our best runner and the sentence still works: it is the extra part.'],
    ['pick', 'The clerk — a tall, quiet man — read the notice.', 'a tall, quiet man', 'The clerk|read the notice', 'Take out a tall, quiet man and the sentence still works: it is the extra part.'],
    ['pick', 'Reb Ephraim, our gabbai, keeps the keys.', 'our gabbai', 'Reb Ephraim|keeps the keys', 'Take out our gabbai and the sentence still works: it is the extra part.']
  ],
  /* F1 Formal Voice (LANG.USE.L07.01): a letter to the Rav or the town council uses formal words; a note to a friend may be friendly. He swaps
     the one friendly word that does not fit a formal letter, stamps a line formal or friendly, or seals a letter (its parts in order). He never writes a sentence of his own. */
  F1: [
    ['spot', 'Hey Rabbi Gold,', 'Dear Rabbi Gold,', 'A formal letter opens with Dear, not Hey.'],
    ['spot', 'We are super grateful for your help.', 'We are very grateful for your help.', 'Super is a friendly word. A formal letter says very.'],
    ['spot', 'We received your letter on Monday.', 'We received your letter on Monday.', 'Every word fits a formal letter. Clean!'],
    ['spot', 'The meeting was awesome.', 'The meeting was excellent.', 'Awesome is a friendly word. A formal letter says excellent.'],
    ['spot', 'The guys helped carry the boxes.', 'The men helped carry the boxes.', 'Guys is a friendly word. A formal letter says men.'],
    ['spot', 'Dear members of the council,', 'Dear members of the council,', 'A formal letter opens with Dear. Clean!'],
    ['spot', 'We got your letter on Monday.', 'We received your letter on Monday.', 'Got is a friendly word. A formal letter says received.'],
    ['spot', 'The box was totally safe.', 'The box was completely safe.', 'Totally is a friendly word. A formal letter says completely.'],
    ['spot', 'Yeah, the town agrees.', 'Yes, the town agrees.', 'Yeah is a friendly word. A formal letter says Yes.'],
    ['spot', 'Sincerely, Reb Tzvi', 'Sincerely, Reb Tzvi', 'A formal letter closes with Sincerely. Clean!'],
    ['spot', 'Bye, Reb Tzvi', 'Sincerely, Reb Tzvi', 'A formal letter closes with Sincerely, not Bye.'],
    ['spot', 'We are grateful for your help.', 'We are grateful for your help.', 'Every word fits a formal letter. Clean!'],
    ['fix', 'The kids carried the boxes.', 'The children carried the boxes.', 'guys|kiddos', 'Kids is friendly. A formal letter says children.'],
    ['fix', 'We got your note on Sunday.', 'We received your note on Sunday.', 'grabbed|snagged', 'Got is friendly. A formal letter says received.'],
    ['fix', 'The plan is awesome.', 'The plan is excellent.', 'cool.|super.', 'Awesome is friendly. A formal letter says excellent.'],
    ['fix', 'The storeroom was super clean.', 'The storeroom was very clean.', 'mega|crazy', 'Super is friendly. A formal letter says very.'],
    ['pick', 'Dear Rabbi Gold, we thank you for your letter.', 'Formal', 'Friendly', 'Dear, and polite full words: formal.'],
    ['pick', 'Hi Avi! Guess what happened today!', 'Friendly', 'Formal', 'Hi and Guess what: a friendly note.'],
    ['pick', 'The council will meet on Tuesday at noon.', 'Formal', 'Friendly', 'Plain, polite, exact: formal.'],
    ['pick', "You won't believe this, but the box is back!", 'Friendly', 'Formal', "You won't believe this: a friendly note."],
    ['pick', 'We respectfully ask the council for its help.', 'Formal', 'Friendly', 'Respectfully ask: formal.'],
    ['pick', "Thanks so much, you're the best!", 'Friendly', 'Formal', "Thanks so much, you're the best: a friendly note."],
    /* the seal: he taps the parts of a formal letter in order (greeting, message, closing, name); the parts are given, he never writes one */
    ['order', 'Seal the letter to the Rav.', 'Dear Rabbi Gold,|We respectfully ask for the storeroom key.|Sincerely,|Reb Tzvi', 'Dear and the name come first. Then the message, then Sincerely, and the name last.'],
    ['order', 'Seal the letter to the council.', 'Dear members of the council,|We request a meeting on Tuesday.|Respectfully,|Reb Tzvi', 'Dear and the name come first. Then the message, then Respectfully, and the name last.'],
    ['order', 'Seal the letter to the clerk.', 'Dear Mr. Weiss,|Please send us the records from last year.|Sincerely, Reb Tzvi', 'Dear and the name come first. Then the message. Sincerely and the name close it.'],
    ['order', 'Seal the letter to the principal.', 'Dear Rabbi Adler,|Our class would like to visit the Herald.|Sincerely,|Avi and Dov', 'Dear and the name come first. Then the message, then Sincerely, and the names last.'],
    ['order', 'Seal the letter to the gabbai.', 'Dear Reb Ephraim,|We thank you for keeping the box safe.|Respectfully, the town council', 'Dear and the name come first. Then the message. Respectfully and the name close it.'],
    ['order', 'Seal the letter to the printer.', 'Dear Mr. Katz,|We received your bill on Monday.|Sincerely,|Reb Tzvi', 'Dear and the name come first. Then the message, then Sincerely, and the name last.']
  ],
  /* W1 Cut the Clutter, the wasted word (LANG.USE.L08.01): pick the word or words that say nothing new (the rest of the sentence already says
     it). Only sentences where exactly one part can go. */
  W1: [
    ['pick', 'We returned back to the hall.', 'back', 'returned|hall', 'Returned already means went back. Back can go.'],
    ['pick', 'Reb Tzvi repeated the story again.', 'again', 'repeated|story', 'Repeated already means told again. Again can go.'],
    ['pick', 'At 6 a.m. in the morning the bell rang.', 'in the morning', 'At 6 a.m.|the bell rang', '6 a.m. is already the morning. In the morning can go.'],
    ['pick', 'The two twins found the key.', 'two', 'twins|key', 'Twins are always two. Two can go.'],
    ['pick', 'We all gathered together in the hall.', 'together', 'gathered|hall', 'Gathered already means came together. Together can go.'],
    ['pick', 'Avi nodded his head.', 'his head', 'Avi|nodded', 'You can only nod your head. His head can go.'],
    ['pick', 'The cart was red in color.', 'in color', 'red|cart', 'Red is already a color. In color can go.'],
    ['pick', 'Eli thought to himself about the box.', 'to himself', 'thought|box', 'Thinking is always to yourself. To himself can go.'],
    ['pick', 'The past history of the town is long.', 'past', 'history|town', 'History is always in the past. Past can go.'],
    ['pick', 'Mendel climbed up the ladder.', 'up', 'climbed|ladder', 'Climbing a ladder is going up. Up can go.'],
    ['pick', 'The bridge is very unique.', 'very', 'bridge|unique', 'Unique means the only one. Very can go.'],
    ['pick', 'Shmuel whispered quietly.', 'quietly', 'Shmuel|whispered', 'A whisper is always quiet. Quietly can go.'],
    ['pick', 'Shmuel shrugged his shoulders.', 'his shoulders', 'Shmuel|shrugged', 'You can only shrug your shoulders. His shoulders can go.'],
    ['pick', 'Moshe rose up from his chair.', 'up', 'rose|chair', 'Rose already means went up. Up can go.'],
    ['pick', 'The clerk circled around the hall.', 'around', 'circled|hall', 'Circled already means went around. Around can go.'],
    ['pick', 'The free gift was a new pen.', 'free', 'gift|pen', 'A gift is always free. Free can go.'],
    ['pick', 'Dov combined the notes together.', 'together', 'combined|notes', 'Combined already means put together. Together can go.'],
    ['pick', 'The box was square in shape.', 'in shape', 'square|box', 'Square is already a shape. In shape can go.'],
    ['pick', 'We will plan ahead for Pesach.', 'ahead', 'plan|Pesach', 'Planning is always ahead. Ahead can go.'],
    ['pick', 'Avi first began the search at noon.', 'first', 'began|noon', 'Began already means did it first. First can go.']
  ],
  /* W2 Cut the Clutter, one strong word (LANG.USE.L08.01): one strong word for a weak phrase (d[5] is the phrase the page lights up). */
  W2: [
    ['pick', 'Avi ran very fast to the bridge.', 'sprinted', 'strolled|stopped', 'Ran very fast in one strong word: sprinted.', 'ran very fast'],
    ['pick', 'The clerk spoke very quietly.', 'whispered', 'shouted|asked', 'Spoke very quietly in one strong word: whispered.', 'spoke very quietly'],
    ['pick', 'The box was very big.', 'huge', 'tiny|heavy', 'Very big in one strong word: huge.', 'very big'],
    ['pick', 'The note was very short.', 'brief', 'long|lost', 'Very short in one strong word: brief.', 'very short'],
    ['pick', 'We were very tired.', 'exhausted', 'awake|bored', 'Very tired in one strong word: exhausted.', 'very tired'],
    ['pick', 'The hall was very cold.', 'freezing', 'warm|empty', 'Very cold in one strong word: freezing.', 'very cold'],
    ['pick', 'The baker was very happy.', 'delighted', 'upset|busy', 'Very happy in one strong word: delighted.', 'very happy'],
    ['pick', 'The storm was very bad.', 'terrible', 'mild|short', 'Very bad in one strong word: terrible.', 'very bad'],
    ['pick', 'The press was very loud.', 'deafening', 'silent|small', 'Very loud in one strong word: deafening.', 'very loud'],
    ['pick', 'The clue was very important.', 'vital', 'useless|small', 'Very important in one strong word: vital.', 'very important'],
    ['pick', 'The river was very wide.', 'vast', 'narrow|still', 'Very wide in one strong word: vast.', 'very wide'],
    ['pick', 'The boys were very hungry.', 'starving', 'full|late', 'Very hungry in one strong word: starving.', 'very hungry'],
    ['pick', 'The street was very busy.', 'crowded', 'empty|quiet', 'Very busy in one strong word: crowded.', 'very busy'],
    ['pick', 'The room was very dirty.', 'filthy', 'spotless|small', 'Very dirty in one strong word: filthy.', 'very dirty'],
    ['pick', 'Avi was very scared.', 'terrified', 'calm|brave', 'Very scared in one strong word: terrified.', 'very scared'],
    ['pick', 'The clerk was very angry.', 'furious', 'pleased|calm', 'Very angry in one strong word: furious.', 'very angry'],
    ['pick', 'The answer was very clear.', 'obvious', 'hidden|wrong', 'Very clear in one strong word: obvious.', 'very clear'],
    ['pick', 'The lamp was very bright.', 'dazzling', 'dim|old', 'Very bright in one strong word: dazzling.', 'very bright'],
    ['pick', 'The cart was very old.', 'ancient', 'new|shiny', 'Very old in one strong word: ancient.', 'very old'],
    ['pick', 'Eli looked very carefully at the note.', 'studied', 'glanced at|skipped', 'Looked very carefully at in one strong word: studied.', 'looked very carefully at']
  ],
  /* P1 Punctuation Pro (LANG.MECH.L09.01): a dash shows a sudden break (he is cut off, a thought changes); dots (an ellipsis) show words left
     out, or a voice that trails off or pauses. Every item says which one is happening, so only one mark fits. */
  P1: [
    ['pick', 'Words were left out: "We searched the hall ___ and found nothing."', '...', '—', 'Words left out: dots.'],
    ['pick', 'Avi trailed off: "I think the box is ___"', '...', '—', 'His voice trails off: dots.'],
    ['pick', 'Moshe was cut off: "The cart went to ___"', '—', '...', 'He is cut off: a dash.'],
    ['pick', 'A sudden break: The box was gone ___ no, it was there!', '—', '...', 'A sudden break: a dash.'],
    ['pick', 'Eli paused to think: "Well ___ maybe it was Reb Ephraim."', '...', '—', 'A pause to think: dots.'],
    ['pick', 'The clerk was cut off: "Please wait ___"', '—', '...', 'He is cut off: a dash.'],
    ['pick', 'Words were left out: "The town ___ needs your help."', '...', '—', 'Words left out: dots.'],
    ['pick', 'Changed thought: We should look in ___ wait, the bell!', '—', '...', 'A sudden change of thought: a dash.'],
    ['pick', 'His voice trailed off: "If only we knew ___"', '...', '—', 'His voice trails off: dots.'],
    ['pick', 'The editor was cut off: "Stop the ___"', '—', '...', 'He is cut off: a dash.'],
    ['spot', 'Avi trailed off: "I think it was..."', 'Avi trailed off: "I think it was..."', 'A voice that trails off ends with dots. Clean!'],
    ['spot', 'Avi trailed off: "I think it was—"', 'Avi trailed off: "I think it was..."', 'A voice that trails off ends with dots, not a dash.'],
    ['spot', 'Moshe was cut off: "Look at the—"', 'Moshe was cut off: "Look at the—"', 'Cut off: a dash. Clean!'],
    ['spot', 'Moshe was cut off: "Look at the..."', 'Moshe was cut off: "Look at the—"', 'Cut off is a sudden break: a dash, not dots.'],
    ['spot', 'Eli paused: "Well... maybe."', 'Eli paused: "Well... maybe."', 'A pause: dots. Clean!'],
    ['spot', 'The clerk trailed off: "If only we—"', 'The clerk trailed off: "If only we..."', 'A voice that trails off ends with dots, not a dash.'],
    ['pick', 'Dov was cut off: "Give me the ___"', '—', '...', 'He is cut off: a dash.'],
    ['pick', 'Words were left out: "Reb Tzvi said ___ the box is safe."', '...', '—', 'Words left out: dots.'],
    ['spot', 'The baker paused: "Hmm... let me see."', 'The baker paused: "Hmm... let me see."', 'A pause: dots. Clean!'],
    ['spot', 'Dov was cut off: "Give me..."', 'Dov was cut off: "Give me—"', 'Cut off is a sudden break: a dash, not dots.']
  ],
  /* Z1 Editor's Eye (LANG.USE.L09.01): the front page, one line at a time: any mistake from every earlier rung (and the grammar rungs a boy
     passes before this one on the ladder: tense, agreement). One mistake or none per line. */
  Z1: [
    ['spot', 'Yesterday Dov runs to the store and bought milk.', 'Yesterday Dov ran to the store and bought milk.', 'Yesterday and bought say the past. Runs must be ran.'],
    ['spot', 'We recieved a letter from the council.', 'We received a letter from the council.', 'I before e, except after c: received.'],
    ["spot", "The town's paper — the Herald — comes out daily.", "The town's paper — the Herald — comes out daily.", 'Apostrophe, dashes and spelling are right. Clean!'],
    ['spot', 'Reb Ephraim, our gabbai moved the box.', 'Reb Ephraim, our gabbai, moved the box.', 'The extra part, our gabbai, needs a comma at its end too.'],
    ['spot', 'Their was no thief in Lanternford.', 'There was no thief in Lanternford.', 'There was ...: There.'],
    ['spot', 'The families were happyer than ever.', 'The families were happier than ever.', 'Happy changes y to i: happier.'],
    ['spot', 'On tuesday the press ran all night.', 'On Tuesday the press ran all night.', 'Tuesday is a day. It starts with a capital.'],
    ['spot', 'Everyone thanked Reb Ephraim, and the families had food.', 'Everyone thanked Reb Ephraim, and the families had food.', 'Two sentences joined with and, with a comma. Clean!'],
    ['spot', 'The box was safe the whole time.', 'The box was safe the whole time.', 'Every word and mark is right. Clean!'],
    ['spot', 'The boys was proud of the front page.', 'The boys were proud of the front page.', 'The boys is more than one: were.'],
    ['spot', 'When the long meeting ended the clerk read the letter.', 'When the long meeting ended, the clerk read the letter.', 'When the long meeting ended is the opening. A comma goes after it.'],
    ['spot', '"We found it!" said the baker.', '"We found it!" said the baker.', 'Talking marks around his exact words. Clean!'],
    ["spot", "The town will never forget it's missing box.", 'The town will never forget its missing box.', 'The box belongs to the town: its. No apostrophe.'],
    ['spot', 'Who moved the box. Now we know.', 'Who moved the box? Now we know.', 'It starts with Who, so it asks. Asking ends with ?'],
    ['spot', 'Reb Tzvi printed the story, and the town read it.', 'Reb Tzvi printed the story, and the town read it.', 'Two sentences joined with and, with a comma. Clean!'],
    ['spot', 'The clerk sorted the letters, the notes and the bills.', 'The clerk sorted the letters, the notes and the bills.', 'The list has its comma. Clean!'],
    ['type', 'The bell was ringging at dawn.', 'The bell was ringing at dawn.', 'Ring ends in two consonants. Do not double: ringing.'],
    ["type", "We recieved the council's letter.", "We received the council's letter.", 'I before e, except after c: received.'],
    ['type', 'The town realy needed good news.', 'The town really needed good news.', 'Real + ly keeps both l: really.'],
    ['fix', 'The presses was ready at dawn.', 'The presses were ready at dawn.', 'is|be', 'The presses is more than one: were.'],
    ['fix', 'Last night the clerk finds the key.', 'Last night the clerk found the key.', 'finded|finding', 'Last night is the past: found.']
  ]
};
function gcfWords_(s) { return String(s == null ? '' : s).split(' '); }
/* The one word that differs between the shown and the fixed document: its index, -1 when they match, null when it is not exactly one word. */
function gcfDiff_(a, b) {
  var x = gcfWords_(a), y = gcfWords_(b), at = -1;
  if (x.length !== y.length) return null;
  for (var i = 0; i < x.length; i++) if (x[i] !== y[i]) { if (at >= 0) return null; at = i; }
  return at;
}
function gcfCore_(w) { return String(w).replace(/^["“(]+/, '').replace(/[.,!?;:"”)]+$/, ''); }
function gcfAnswer_(d) {
  if (!d || !d.length) return null;
  var k = d[0], at;
  if (k === 'pick') return d[1] == null ? null : String(d[2]);
  /* order (the seal in F1): the parts in their right order, joined as the core's order input sends them */
  if (k === 'order') { var parts = String(d[2] == null ? '' : d[2]).split('|'); return parts.length >= 2 && parts.length <= 4 && parts.every(function (x) { return x; }) ? parts.join(', ') : null; }
  if (k === 'multi') {
    var x = gcfWords_(d[1]), y = gcfWords_(d[2]), at2 = [];
    if (x.length !== y.length) return null;
    for (var j = 0; j < x.length; j++) if (x[j] !== y[j]) at2.push(j);
    return at2.length ? at2.join(',') : null;
  }
  if (k === 'spot' || k === 'type' || k === 'fix') {
    at = gcfDiff_(d[1], d[2]);
    if (at == null) return null;
    if (k === 'spot') return at < 0 ? 'ok' : String(at);
    if (at < 0) return null;
    var w = gcfWords_(d[2])[at];
    return k === 'type' ? gcfCore_(w) : w;
  }
  return null;
}
(function () {
  function bank(id) { return function () { return GCF_BANK[id].map(function (d) { return d.slice(); }); }; }
  var L = [
    { id: 'M1', ch: 'c1', op: 'case', skill: 'LANG.MECH.L02.01', name: 'Asking or telling: end marks' },
    { id: 'M2', ch: 'c1', op: 'case', skill: 'LANG.MECH.L02.02', name: 'Capitals: names, days, months' },
    { id: 'M3', ch: 'c1', op: 'case', skill: 'LANG.MECH.L02.03', name: 'Fix the spelling' },
    { id: 'S1', ch: 'c2', op: 'case', skill: 'LANG.SENT.L03.01', name: 'Whole thought or not yet?' },
    { id: 'A1', ch: 'c2', op: 'case', skill: 'LANG.MECH.L03.01', name: 'Squeeze it: the apostrophe' },
    { id: 'A2', ch: 'c2', op: 'case', skill: 'LANG.MECH.L03.01', name: 'Whose is it? The apostrophe' },
    { id: 'C1', ch: 'c3', op: 'case', skill: 'LANG.MECH.L04.01', name: 'Capitals, end marks, lists' },
    { id: 'Q1', ch: 'c3', op: 'case', skill: 'LANG.MECH.L04.02', name: 'Talking marks: who said what?' },
    { id: 'U1', ch: 'c4', op: 'case', skill: 'LANG.USE.L05.01', name: 'to, too, two' },
    { id: 'U2', ch: 'c4', op: 'case', skill: 'LANG.USE.L05.01', name: "their, there, they're; your, you're; its, it's" },
    { id: 'K1', ch: 'c4', op: 'case', skill: 'LANG.MECH.L05.01', name: 'Commas after opening words' },
    { id: 'K2', ch: 'c4', op: 'case', skill: 'LANG.MECH.L05.01', name: 'Commas in joined sentences' },
    { id: 'T1', ch: 'c5', op: 'case', skill: 'LANG.MECH.L06.01', name: 'Capitals in titles' },
    { id: 'T2', ch: 'c5', op: 'case', skill: 'LANG.MECH.L06.01', name: 'Commas in addresses and names' },
    { id: 'X1', ch: 'c5', op: 'case', skill: 'LANG.MECH.L06.02', name: 'Spelling with endings' },
    { id: 'E1', ch: 'c6', op: 'case', skill: 'LANG.MECH.L07.01', name: 'Commas, brackets, dashes' },
    { id: 'F1', ch: 'c6', op: 'case', skill: 'LANG.USE.L07.01', name: 'Formal or friendly?' },
    { id: 'W1', ch: 'c7', op: 'case', skill: 'LANG.USE.L08.01', name: 'Cut the wasted words' },
    { id: 'W2', ch: 'c7', op: 'case', skill: 'LANG.USE.L08.01', name: 'One strong word' },
    { id: 'P1', ch: 'c7', op: 'case', skill: 'LANG.MECH.L09.01', name: 'Dashes and dots' },
    { id: 'Z1', ch: 'c7', op: 'case', skill: 'LANG.USE.L09.01', name: "Editor's eye: the front page" }
  ];
  L.forEach(function (x) { x.items = bank(x.id); });
  GC_GAMES['case'] = {
    id: 'case',
    name: 'The Case Files',
    levels: L,
    chapters: [{ id: 'c1', name: 'Market Street' }, { id: 'c2', name: 'The Post Office' }, { id: 'c3', name: 'The Herald' }, { id: 'c4', name: 'Town Hall' }, { id: 'c5', name: 'The Print Shop' }, { id: 'c6', name: 'The Records Room' }, { id: 'c7', name: 'The Lantern Bridge' }],
    answer: function (lv, d) { return GCF_BANK[lv] ? gcfAnswer_(d) : null; },
    target: function () { return 5000; },   /* 5 s a document at every grade: 12 a minute (B1) */
    show: function (lv, d) { return d && d[1] != null ? String(d[1]) : ''; },
    masters: { 'LANG.MECH.L02.01': ['M1'], 'LANG.MECH.L02.02': ['M2'], 'LANG.MECH.L02.03': ['M3'], 'LANG.MECH.L03.01': ['A1', 'A2'], 'LANG.MECH.L04.01': ['C1'], 'LANG.MECH.L04.02': ['Q1'], 'LANG.USE.L05.01': ['U1', 'U2'], 'LANG.MECH.L05.01': ['K1', 'K2'], 'LANG.MECH.L06.01': ['T1', 'T2'], 'LANG.MECH.L06.02': ['X1'], 'LANG.MECH.L07.01': ['E1'], 'LANG.USE.L07.01': ['F1'], 'LANG.USE.L08.01': ['W1', 'W2'], 'LANG.MECH.L09.01': ['P1'], 'LANG.USE.L09.01': ['Z1'] }
  };
})();
