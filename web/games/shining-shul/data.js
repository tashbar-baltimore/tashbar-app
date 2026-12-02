/* THE SHINING SHUL (docs/games/shining-shul-design.md, "Counted"): THE MORNING PACK. Data only, no drawing.
   Read by the memory engine (learn.js, copied unchanged from web/games/midbar-dash/) as window.MD_DATA, and by the game and its tests.
   Each morning (a world) is a list of beats, in order:
     whisper  - Shimmy (the mentor) whispers what is coming (never the answer)
     choice   - a moment in shul: the right action and two wrong ones boys really choose (docs/games/shining-shul-minhagim.md rows)
     practice - an Amen practised in the empty shul with Shimmy: the Amen button glows when the bracha ends; not recorded (meet before ask)
     count    - the gabbai counts the men; at ten, davening begins
     amen     - the chazzan says a bracha, word by word; he answers Amen when it ends (not in the middle, not silent)
     big      - the big moment of the morning
   Every recorded beat is one item (evidence row DAV.SHUL.<world>.<item>).
   Never the Divine Name: ה׳ and אלקים only (tests/lib/shiningshul.js checks). Kodesh is reviewed by a rebbe after it is live. */
(function (root) {
  'use strict';
  var OPEN = 'בָּרוּךְ אַתָּה ה׳ אֱלֹקֵינוּ מֶלֶךְ הָעוֹלָם';   /* the opening of every bracha; the chazzan's recording says the Name, the screen never writes it */
  /* the six brachos of Birchos Hashachar in World 1 (the six in the rebbe's recording list, in siddur order; the ones between are not asked) */
  var BRACHOS = [
    { id: 'b1', end: 'אֲשֶׁר נָתַן לַשֶּׂכְוִי בִינָה לְהַבְחִין בֵּין יוֹם וּבֵין לָיְלָה' },
    { id: 'b2', end: 'פּוֹקֵחַ עִוְרִים' },
    { id: 'b3', end: 'מַלְבִּישׁ עֲרֻמִּים' },
    { id: 'b4', end: 'מַתִּיר אֲסוּרִים' },
    { id: 'b5', end: 'זוֹקֵף כְּפוּפִים' },
    { id: 'b6', end: 'הַנּוֹתֵן לַיָּעֵף כֹּחַ' }
  ];
  /* the parts of Shacharis, for the "You are here" strip (names only: page numbers differ between printings of a Siddur Ashkenaz) */
  var PARTS = [
    { id: 'bh', name: 'Birchos Hashachar' }, { id: 'pz', name: "Pesukei D'zimra" }, { id: 'sh', name: 'Shema' },
    { id: 'se', name: 'Shemoneh Esrei' }, { id: 'ta', name: 'Tachanun' }, { id: 'al', name: 'Aleinu' }
  ];

  /* World 1, morning 1: coming in with Shimmy, the siddur, the order of davening, Birchos Hashachar and Amen.
     First in the empty shul with Shimmy (practice), then with the minyan. Every English line is 12 words or fewer. */
  function amen(b, n) { return { kind: 'amen', item: b.id, he: OPEN + ' ' + b.end, end: b.end, n: n, clip: 'shul-w1-' + b.id }; }
  var W1 = [
    { kind: 'whisper', place: 'door', light: 0, say: 'Here we are! Shul is Hashem\'s house.' },
    { kind: 'choice', item: 'door', row: 1, ask: 'You are at the shul door. What do you do?',
      right: ['🚶', 'Walk in calmly and quietly'], wrong: [['🏃', 'Run inside past the men'], ['📣', 'Call out to your friend']],
      how: 'We walk into shul calmly and quietly.', yes: 'Calm and quiet. Like a guest of the King!' },
    { kind: 'whisper', place: 'shelf', say: 'First, every man takes a siddur.' },
    { kind: 'choice', item: 'siddur', row: 2, ask: 'You take a siddur from the shelf. How?',
      right: ['📖', 'Take it with care, right side up'], wrong: [['🤾', 'Toss it onto the bench'], ['🔻', 'Put it down open, face down']],
      how: 'A siddur is holy. Hold it with care.', yes: 'Gently. A siddur holds our tefillos.' },
    { kind: 'whisper', place: 'seat', say: 'Davening has six big parts. Look at the top.' },
    { kind: 'choice', item: 'order', row: 0, ask: 'Davening is starting. Which part comes first?',
      right: ['🌅', 'Birchos Hashachar'], wrong: [['🧍', 'Shemoneh Esrei'], ['🙇', 'Aleinu']],
      how: 'We start with Birchos Hashachar, the morning brachos.', yes: 'Right! The morning brachos come first.' },
    { kind: 'whisper', place: 'seat', say: 'Let\'s practise Amen while the shul is still empty.' },
    { kind: 'practice', item: 'b1', he: OPEN + ' ' + BRACHOS[0].end, end: BRACHOS[0].end,
      ask: 'Watch the words. Tap Amen when the bracha ends.', yes: 'That\'s it! Amen means: Yes, it is true!' },
    { kind: 'whisper', place: 'bench', say: 'Uh oh. A siddur just slid off the bench.' },
    { kind: 'choice', item: 'fall', row: 3, ask: 'The siddur is on the floor. What do you do?',
      right: ['💛', 'Pick it up and kiss it'], wrong: [['🚫', 'Leave it on the floor'], ['⏳', 'Pick it up after davening']],
      how: 'If a siddur falls, pick it up and kiss it.', yes: 'We kiss it to show we love it.' },
    { kind: 'count', from: 7, say: 'Almost a minyan! We need one more man.' },
    { kind: 'whisper', place: 'minyan', light: 1, say: 'Listen to the chazzan. Wait for each bracha to end.' },
    { kind: 'whisper', place: 'minyan', say: 'We will answer six of the morning brachos together.' },
    amen(BRACHOS[0], 1),
    { kind: 'whisper', place: 'minyan', say: 'Now the chazzan skips ahead a few brachos.' },
    amen(BRACHOS[1], 2), amen(BRACHOS[2], 3),
    { kind: 'whisper', place: 'friend', say: 'Psst! Your friend Dovi leans over to talk.' },
    { kind: 'choice', item: 'quiet', row: 5, ask: 'Dovi whispers a joke during davening. What do you do?',
      right: ['🤫', 'Smile and point to the siddur'], wrong: [['💬', 'Whisper back to him'], ['😂', 'Tell him a joke too']],
      how: 'During davening, we talk only to Hashem.', yes: 'Dovi grins and finds his place.' },
    amen(BRACHOS[3], 4), amen(BRACHOS[4], 5), amen(BRACHOS[5], 6),
    { kind: 'big', say: 'The first window lights up with the morning!' }
  ];
  /* the line of heart for this morning's parts (one line each) */
  var HEART = { bh: 'Each bracha thanks Hashem for a gift of the morning.', amen: 'Amen means: Yes! It is true, and I believe it.' };
  /* How to do it for Amen (rows 4 and 27 of the action list) */
  var AMEN = { early: 'Wait for the end of the bracha, then say Amen.', none: 'Every bracha needs an Amen. Answer when it ends.' };

  var items = {}, order = [], worlds = [{ id: 'W1', name: 'Morning 1', part: 'bh', goal: 'Come in right, and answer Amen.', levels: [] }];
  var lvItems = [];
  W1.forEach(function (b) {
    if (b.kind === 'choice' || b.kind === 'amen') { var id = 'W1.' + b.item; b.id = id;
      items[id] = { id: id, kind: b.kind, he: b.kind === 'amen' ? b.end : b.right[1], step: 'W1', how: b.kind === 'amen' ? AMEN.early : b.how };
      order.push(id); lvItems.push(id); }
  });
  worlds[0].levels.push({ id: 'W1.1', world: 'W1', title: 'Coming in, and Amen', step: 'W1', items: lvItems, beats: W1, part: 'bh' });
  function level(id) { for (var i = 0; i < worlds.length; i++) for (var j = 0; j < worlds[i].levels.length; j++) if (worlds[i].levels[j].id === id) return worlds[i].levels[j]; return null; }
  /* the gabbai counts the men with a pasuk of ten words, one word a man (we do not count Jews by number) */
  var COUNT = 'הוֹשִׁיעָה אֶת עַמֶּךָ וּבָרֵךְ אֶת נַחֲלָתֶךָ וּרְעֵם וְנַשְּׂאֵם עַד הָעוֹלָם';
  var D = { game: 'shining-shul', count: COUNT, items: items, order: order, worlds: worlds, level: level, steps: ['W1'], parts: PARTS, heart: HEART, amen: AMEN, open: OPEN,
    looks: [], twins: function () { return false; }, spot: {}, days: 30,
    art: { 'ss-shul-dawn': 1, 'ss-shul-sun': 1, 'ss-chazzan': 1, 'ss-fx': 1 } };
  root.MD_DATA = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : this);
