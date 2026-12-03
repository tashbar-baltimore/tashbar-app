/* GameCase.js: THE CASE FILES, the server side of the mechanics-and-usage game (Games Sprint row G-E4, 2026-12-03; design docs/games/designs/G-E4.md).
   A calm investigation in the valley town of Lanternford: every clue is a real note, sign or letter, and a clue can be trusted only once it is
   set right. Each item is ONE document and ONE answer. Money, mastery and evidence: src/GameCore.js.
   Items are arrays of strings; d[0] is the kind and says where the answer is (answer()):
     spot [shown, fixed, why]                he taps the word that holds the mistake (the pen fixes it), or "Clean": the answer is the index of the
                                             one word that differs between shown and fixed (words split on single spaces), or 'ok' when they match
     type [shown, fixed, why]                the wrong word glows and he types it right: the answer is the fixed word without its outer marks
     fix  [shown, fixed, wrong|wrong, why]   the wrong word glows and he picks the fix: the answer is the fixed word, as it stands
     pick [shown, RIGHT, wrong|wrong, why]   he stamps or picks one (an end mark, a stamp): the answer is RIGHT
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
    ['pick', 'Who saw the box', '?', '.', 'Who asks. An asking sentence ends with ?'],
    ['pick', 'The baker opens his shop at dawn', '.', '?', 'It tells something. A telling sentence ends with a period.'],
    ['pick', 'Did you see a man with a cart', '?', '.', 'Did asks. An asking sentence ends with ?'],
    ['pick', 'Reb Tzvi has a big case file', '.', '?', 'It tells something. A telling sentence ends with a period.'],
    ['pick', 'Can you read this note', '?', '.', 'Can you asks. An asking sentence ends with ?'],
    ['pick', 'The note is on the door', '.', '?', 'It tells something. A telling sentence ends with a period.'],
    ['pick', 'What a long line at the bakery', '!', '?', 'What a ... shows strong feeling. It ends with !'],
    ['pick', 'What a big pile of challos', '!', '?', 'What a ... shows strong feeling. It ends with !'],
    ['pick', 'Is the shop open today', '?', '.', 'Is asks. An asking sentence ends with ?'],
    ['pick', 'Eli found a key by the gate', '.', '?', 'It tells something. A telling sentence ends with a period.'],
    ['pick', 'Why is the shelf empty', '?', '.', 'Why asks. An asking sentence ends with ?'],
    ['pick', 'When did the box go missing', '?', '.', 'When asks. An asking sentence ends with ?'],
    ['pick', 'Avi will help us look', '.', '?', 'It tells something. A telling sentence ends with a period.'],
    ['pick', 'Will Avi help us look', '?', '.', 'Will Avi ... asks. An asking sentence ends with ?'],
    ['pick', 'The post office is next to the shul', '.', '?', 'It tells something. A telling sentence ends with a period.'],
    ['pick', 'Do the families need food for Pesach', '?', '.', 'Do asks. An asking sentence ends with ?'],
    ['spot', 'Where is the box. It is not here.', 'Where is the box? It is not here.', 'Where asks, so that sentence needs ?'],
    ['spot', 'The shop is open? Come in.', 'The shop is open. Come in.', 'The shop is open tells. It needs a period.'],
    ['spot', 'Did you see Eli? He has the note.', 'Did you see Eli? He has the note.', 'Both marks are right. Clean!'],
    ['spot', 'I saw a cart at dawn. Who was it.', 'I saw a cart at dawn. Who was it?', 'Who asks, so that sentence needs ?'],
    ['spot', 'Can you help me. The box is gone.', 'Can you help me? The box is gone.', 'Can you asks, so that sentence needs ?'],
    ['spot', 'The bell rang at noon. Did you hear it?', 'The bell rang at noon. Did you hear it?', 'Both marks are right. Clean!'],
    ['spot', 'What a mess the shelf is! Who did this.', 'What a mess the shelf is! Who did this?', 'Who asks, so that sentence needs ?'],
    ['spot', 'Moshe ran to the market? He was late.', 'Moshe ran to the market. He was late.', 'Moshe ran to the market tells. It needs a period.'],
    ['spot', 'Is the baker here? I have a note.', 'Is the baker here? I have a note.', 'Both marks are right. Clean!'],
    ['spot', 'We need eggs and flour. Is the shop open.', 'We need eggs and flour. Is the shop open?', 'Is the shop open asks, so it needs ?'],
    ['spot', 'Where did Reb Ephraim go? Nobody knows.', 'Where did Reb Ephraim go? Nobody knows.', 'Both marks are right. Clean!'],
    ['spot', 'Look at this note. It is from the baker?', 'Look at this note. It is from the baker.', 'It is from the baker tells. It needs a period.'],
    ['spot', 'Who has the key. Ask the gabbai.', 'Who has the key? Ask the gabbai.', 'Who asks, so that sentence needs ?'],
    ['spot', 'The cart had a big box. It was brown.', 'The cart had a big box. It was brown.', 'Both marks are right. Clean!']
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
    ['type', 'The snow came in january.', 'The snow came in January.', 'January is a month. Months start with a big letter.']
  ],
  /* M3 Pattern Speller (LANG.MECH.L02.03): short vowels, ck, sh, ch, tch, silent e, vowel teams (ai, ay, ee, ea, oa, oo), igh, ar, or.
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
    ['spot', 'The star was bryte.', 'The star was bright.', 'Bright has igh: b-r-i-g-h-t.'],
    ['spot', 'Can you see the ship?', 'Can you see the ship?', 'Every word is spelled right. Clean!'],
    ['spot', 'Please shut the gayt.', 'Please shut the gate.', 'Gate has a silent e: g-a-t-e.'],
    ['spot', 'The chikken ate the corn.', 'The chicken ate the corn.', 'Chicken has ck: c-h-i-c-k-e-n.'],
    ['spot', 'Ari can spel his name.', 'Ari can spell his name.', 'Spell ends with ll: s-p-e-l-l.'],
    ['spot', 'The farm has a big barn.', 'The farm has a big barn.', 'Every word is spelled right. Clean!'],
    ['type', 'I lyke my new hat.', 'I like my new hat.', 'Like has a silent e: l-i-k-e.'],
    ['type', 'Shut the dor.', 'Shut the door.', 'Door has oo: d-o-o-r.'],
    ['type', 'A big fishe swam by.', 'A big fish swam by.', 'Fish ends with sh. No e: f-i-s-h.'],
    ['type', 'We ride the trayn.', 'We ride the train.', 'In the middle of a word, the long a sound is ai: t-r-a-i-n.'],
    ['type', 'Look at the mune.', 'Look at the moon.', 'Moon has oo: m-o-o-n.'],
    ['type', 'My hat is blak.', 'My hat is black.', 'Black ends with ck: b-l-a-c-k.'],
    ['type', 'Dovid has a new bik.', 'Dovid has a new bike.', 'Bike has a silent e: b-i-k-e.'],
    ['type', 'The boat is on the laik.', 'The boat is on the lake.', 'Lake has a silent e: l-a-k-e.'],
    ['type', 'Mendel ate a peech.', 'Mendel ate a peach.', 'Peach has ea: p-e-a-c-h.'],
    ['type', 'Can you cacth the ball?', 'Can you catch the ball?', 'Catch has tch: c-a-t-c-h.'],
    ['type', 'We sat on the gras.', 'We sat on the grass.', 'Grass ends with ss: g-r-a-s-s.'],
    ['type', 'I like to sleap.', 'I like to sleep.', 'Sleep has ee: s-l-e-e-p.']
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
    { id: 'M1', ch: 'c1', op: 'case', skill: 'LANG.MECH.L02.01', name: 'Asking or telling: the end mark' },
    { id: 'M2', ch: 'c1', op: 'case', skill: 'LANG.MECH.L02.02', name: 'Big letters for names, days and months' },
    { id: 'M3', ch: 'c1', op: 'case', skill: 'LANG.MECH.L02.03', name: 'Fix the spelling' }
  ];
  L.forEach(function (x) { x.items = bank(x.id); });
  GC_GAMES['case'] = {
    id: 'case',
    name: 'The Case Files',
    levels: L,
    chapters: [{ id: 'c1', name: 'Market Street' }],
    answer: function (lv, d) { return GCF_BANK[lv] ? gcfAnswer_(d) : null; },
    target: function (grade) { return grade != null && grade <= 3 ? 7000 : grade != null && grade <= 5 ? 6000 : 5000; },
    show: function (lv, d) { return d && d[1] != null ? String(d[1]) : ''; },
    masters: { 'LANG.MECH.L02.01': ['M1'], 'LANG.MECH.L02.02': ['M2'], 'LANG.MECH.L02.03': ['M3'] }
  };
})();
