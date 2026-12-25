/* v2/app/games/heist/bank.js: THE GREAT HEIST MYSTERY, the cases (adventure #9 of Meir's 20, seat ADV-HEIST, 2026-12-24).
   A reading game: the reading IS the move. Three stages, each a different reading action in a different part of the harbour:
     Stage 1 The Docks (dusk)          find the clue (RDG.L03.09, reading/r3-9; also r3-3 "read the clues"):
                                       three things on the dock, each with one line; he walks to the one that helps solve it and marks it;
                                       then he walks through the door the clue points to (some clues name the place, some make him think).
     Stage 2 The Fish Market (fog)     what I think, and the reason (RDG.L03.04, reading/r3-4):
                                       he reads three clues by lantern light, walks through the arch of what he thinks, then goes back to
                                       the clue that shows it.
     Stage 3 The Lighthouse Pier (storm) prove it with a sentence (RDG.L04.01, reading/r4-1) and what the story does not say (RDG.L04.04,
                                       reading/r4-4): a witness, a note or the log book; he taps the sentence that proves it, then picks
                                       what we can tell that it does not say.
   The story under every case: the great lamp of the lighthouse is gone on the night the ship comes home. Nobody stole it: Berel the
   dock man took it to Mendel the glass maker to fix its cracked glass, as a surprise. No one is taught to do a crime.
   Every miss line is 10 words or fewer (the game kit's limit); every right answer is the only right one (v2/tests/heist.js checks).
   HEISTBANK.deal(stage) gives one run (the teaching case first, then cases in a new order, then the stage's big case);
   HEISTBANK.judge(item, step, choice) is the only judge. */
(function () {
  'use strict';
  /* ---------- Stage 1: find the clue. clue first; no = two true things that do not help (each with why); doors: right one first ---------- */
  var S1 = [
    { id: 'key', model: true, t: 'Reb Shimon\'s brass key is gone. He left it on a crate by the water.', q: 'Where did the key go?',
      clue: { k: 'crate', line: 'Wet paw prints go from the crate to the net shed.' },
      no: [{ k: 'boat', line: 'The green boat bobs up and down.', why: 'The boat does not show where the key went.' },
           { k: 'post', line: 'A gull sits on the post and yawns.', why: 'A yawning gull does not show where it went.' }],
      doors: ['Net shed', 'Fish stall', 'Boat house'], doorWhy: 'The paw prints go to the net shed.', found: 'The cat sleeps in the net shed, on the key!' },
    { id: 'hat', t: 'The wind took Berel\'s big black hat. He looked all over the dock.', q: 'Where did the hat land?',
      clue: { k: 'post', line: 'A black hat ribbon flaps on the sail loft hook.' },
      no: [{ k: 'boat', line: 'Two boats bump softly in the water.', why: 'Boats bumping do not show where the hat is.' },
           { k: 'stone', line: 'The stone step is wet from the rain.', why: 'A wet step does not show where the hat is.' }],
      doors: ['Sail loft', 'Bakery', 'Ice house'], doorWhy: 'The ribbon is on the sail loft hook.', found: 'The hat hangs on the sail loft hook. Berel grins.' },
    { id: 'glove', t: 'Yossi lost one red glove on the way home from shul.', q: 'Where is the glove?',
      clue: { k: 'planks', line: 'A red thread is caught on a saw handle.' },
      no: [{ k: 'post', line: 'The post is cold and covered in salt.', why: 'A salty post does not show where the glove is.' },
           { k: 'boat', line: 'This boat has a bright blue sail.', why: 'A blue sail does not show where the glove is.' }],
      doors: ['Tool shed', 'Fish stall', 'Glass shop'], doorWhy: 'Saws are tools. Tools live in the tool shed.', found: 'The glove sits on the tool shed bench.' },
    { id: 'parcel', t: 'A parcel came on the morning boat. Now it is not on the dock.', q: 'Where is the parcel now?',
      clue: { k: 'crate', line: 'Cart tracks go to a stone house with cold air inside.' },
      no: [{ k: 'lantern', line: 'This lantern is very old and rusty.', why: 'An old lantern does not show where the parcel went.' },
           { k: 'stone', line: 'Two gulls fight over a fish head.', why: 'The gulls do not show where the parcel went.' }],
      doors: ['Ice house', 'Glass shop', 'Bakery'], doorWhy: 'Cold air inside means the ice house.', found: 'The parcel was in the ice house all along!' },
    { id: 'glasses', t: 'Reb Shimon\'s glasses are missing. He had them at the fish stall.', q: 'Where are his glasses?',
      clue: { k: 'boat', line: 'A gull with something shiny flies to the rope shop roof.' },
      no: [{ k: 'crate', line: 'This crate of fish smells very strong.', why: 'A smelly crate does not show where the glasses are.' },
           { k: 'planks', line: 'The planks are stacked up neatly.', why: 'Neat planks do not show where the glasses are.' }],
      doors: ['Rope shop', 'Fish stall', 'Harbour office'], doorWhy: 'The gull took something shiny to the rope shop.', found: 'A gull\'s nest is on the rope shop. The glasses are in it!' },
    { id: 'cat', t: 'The harbour cat did not come home for supper.', q: 'Where is the cat?',
      clue: { k: 'stone', line: 'Soft meowing comes from where it smells like fresh bread.' },
      no: [{ k: 'gate', line: 'The gate is painted dark green.', why: 'The gate\'s color does not show where the cat is.' },
           { k: 'lantern', line: 'Moths fly round and round the lantern.', why: 'The moths do not show where the cat is.' }],
      doors: ['Bakery', 'Net shed', 'Sail loft'], doorWhy: 'Fresh bread smell means the bakery.', found: 'The cat naps by the warm bakery oven. Smart cat.' },
    { id: 'rope', t: 'The long rope is gone from Moishy\'s boat.', q: 'Where is the rope?',
      clue: { k: 'planks', line: 'A wet trail drips from the boat to the sail loft.' },
      no: [{ k: 'post', line: 'The post has a shiny brass cap.', why: 'A brass cap does not show where the rope went.' },
           { k: 'crate', line: 'The crate is too heavy to lift.', why: 'A heavy crate does not show where the rope went.' }],
      doors: ['Sail loft', 'Tool shed', 'Ice house'], doorWhy: 'The wet trail goes to the sail loft.', found: 'The sail maker is drying the rope by his fire.' },
    { id: 'watch', t: 'The night watchman\'s lantern is gone from its hook.', q: 'Where did the lantern go?',
      clue: { k: 'gate', line: 'A warm glow shines in the window with the harbour map.' },
      no: [{ k: 'boat', line: 'The boat\'s little bell rings in the wind.', why: 'The bell does not show where the lantern went.' },
           { k: 'stone', line: 'A snail crawls slowly up the stone.', why: 'A snail does not show where the lantern went.' }],
      doors: ['Harbour office', 'Glass shop', 'Boat house'], doorWhy: 'The harbour map hangs in the harbour office.', found: 'The watchman reads a sefer by the lantern inside.' }
  ];
  var BIG1 = { id: 'lamp1', big: true, t: 'The great lamp of the lighthouse is gone! The ship comes home tonight.', q: 'Where was the lamp taken?',
    clue: { k: 'stone', line: 'Big boot prints and bits of glass lead to the glass shop.' },
    no: [{ k: 'boat', line: 'The sea is calm and dark tonight.', why: 'A calm sea does not show where the lamp went.' },
         { k: 'lantern', line: 'A gull sleeps on top of the lantern.', why: 'A sleeping gull does not show where the lamp went.' }],
    doors: ['Glass shop', 'Boat house', 'Net shed'], doorWhy: 'The boot prints and glass go to the glass shop.', found: 'The glass shop is locked. A light is on inside!' };

  /* ---------- Stage 2: what I think, and the reason. thoughts: right first (each wrong with why); clues: the one that shows it first ---------- */
  var S2 = [
    { id: 'umbrella', model: true, t: 'A big wet umbrella leans on the fish stall.', q: 'Whose umbrella is it?',
      thoughts: [{ x: 'Berel\'s' }, { x: 'Yossi\'s', why: 'Yossi got wet. Who stayed dry in the rain?' }, { x: 'Moishy\'s', why: 'The clues say nothing about Moishy and rain.' }],
      clues: [{ k: 'crate', line: 'Berel just came here in the rain. He is dry.' },
              { k: 'boat', line: 'Yossi\'s coat is soaking wet.', why: 'True. But it shows Yossi had none.' },
              { k: 'lantern', line: 'Moishy buys two fish for Shabbos.', why: 'True. But fish do not show whose umbrella.' }],
      teach: 'Dry in the rain? He had the umbrella!' },
    { id: 'smoke', t: 'The fish stall smells of smoke this morning.', q: 'What happened at the stall?',
      thoughts: [{ x: 'Fish were smoked there' }, { x: 'The stall was washed', why: 'Washing does not smell of smoke.' }, { x: 'The stall was painted', why: 'Paint smells of paint, not smoke.' }],
      clues: [{ k: 'stone', line: 'Ash and a rack of smoked fish sit by the stall.' },
              { k: 'post', line: 'The sun came up at seven.', why: 'True. But the sun does not make smoke.' },
              { k: 'gate', line: 'The stall sign is bright blue.', why: 'True. But the sign does not explain the smoke.' }] },
    { id: 'late', t: 'Moishy is late for the boat. He is always on time.', q: 'Why is Moishy late?',
      thoughts: [{ x: 'He helped someone' }, { x: 'He was sleeping', why: 'Look again. What is Moishy carrying?' }, { x: 'He forgot the boat', why: 'Look again. What is Moishy carrying?' }],
      clues: [{ k: 'crate', line: 'Moishy carries Zeidy Aron\'s heavy fish basket.' },
              { k: 'post', line: 'The boat leaves at nine.', why: 'True. But it does not show why he is late.' },
              { k: 'boat', line: 'Moishy likes the blue boat best.', why: 'True. But it does not show why he is late.' }] },
    { id: 'gulls', t: 'All the gulls sit on the net shed roof today.', q: 'Why are the gulls there?',
      thoughts: [{ x: 'Fish bits are up there' }, { x: 'The roof is new', why: 'Gulls come for food. What is on the roof?' }, { x: 'They are cold', why: 'Gulls come for food. What is on the roof?' }],
      clues: [{ k: 'planks', line: 'Berel shook his fish net out on that roof.' },
              { k: 'gate', line: 'The net shed has a red door.', why: 'True. But a red door does not bring gulls.' },
              { k: 'stone', line: 'Gulls can fly very far.', why: 'True. But it does not show why they came.' }] },
    { id: 'ice', t: 'The ice house door was left open all day.', q: 'What happened to the ice?',
      thoughts: [{ x: 'Some of it melted' }, { x: 'It grew bigger', why: 'Warm sun does not make ice grow.' }, { x: 'It turned to snow', why: 'Warm sun does not make snow.' }],
      clues: [{ k: 'lantern', line: 'The hot sun shone right in the open door.' },
              { k: 'stone', line: 'The ice house is made of stone.', why: 'True. But stone does not change the ice.' },
              { k: 'boat', line: 'Yossi has new black boots.', why: 'True. But boots do not change the ice.' }] },
    { id: 'baker', t: 'The baker\'s cart came back empty, and he is humming.', q: 'How did the baker do today?',
      thoughts: [{ x: 'He sold all his bread' }, { x: 'He lost his bread', why: 'Would he hum if he lost it? Check the coins.' }, { x: 'He did not bake', why: 'Then where did the coins come from?' }],
      clues: [{ k: 'crate', line: 'He counts a big pile of coins.' },
              { k: 'gate', line: 'The cart has two wooden wheels.', why: 'True. But wheels do not show how he did.' },
              { k: 'lantern', line: 'It is a cold, windy morning.', why: 'True. But the weather does not show how he did.' }] }
  ];
  var BIG2 = { id: 'lamp2', big: true, t: 'The great lamp is in the glass shop. Someone brought it.', q: 'Who brought the lamp here?',
    thoughts: [{ x: 'Berel' }, { x: 'Yossi', why: 'Who wears big boots? Read the clues again.' }, { x: 'Reb Shimon', why: 'Who wears big boots? Read the clues again.' }],
    clues: [{ k: 'stone', line: 'Big wet boot prints go in. They are Berel\'s size.' },
            { k: 'gate', line: 'The glass shop sells cups and jars.', why: 'True. But cups do not show who brought it.' },
            { k: 'boat', line: 'Yossi likes to fish at night.', why: 'True. But fishing does not show who brought it.' }],
    found: 'It is Berel! But why does he have the lamp?' };

  /* ---------- Stage 3: prove it with a sentence, then what it does not say. who: a library cut-out; s: numbered sentences ---------- */
  var S3 = [
    { id: 'shimon', model: true, who: 'keeper', name: 'Reb Shimon, the lighthouse keeper',
      s: ['I locked the lighthouse at six.', 'The lamp\'s glass had a long crack.', 'Berel said he knows a glass maker.', 'Then I went home for supper.'],
      q: 'Which sentence shows the lamp needed fixing?', right: 1,
      sWhy: ['True. But locking up does not show a crack.', '', 'Close! But which sentence names the problem?', 'True. But supper does not show a crack.'],
      inf: { q: 'What can we tell, but he does not say?', o: ['Berel wanted to help', 'Berel wanted the lamp for himself', 'Reb Shimon broke the lamp'],
        why: ['', 'He told about a glass maker. That is helping.', 'The crack was there. Nobody says he broke it.'] } },
    { id: 'moishy', who: 'rope', name: 'Moishy, who was coiling rope',
      s: ['I saw Berel at seven.', 'He carried something big in a blanket.', 'A big brass lamp top stuck out.', 'He walked toward the glass shop.'],
      q: 'Which sentence proves it was the lamp?', right: 2,
      sWhy: ['True. But seeing Berel does not show the lamp.', 'Big things are not always lamps. What stuck out?', '', 'True. But walking does not show it was the lamp.'],
      inf: { q: 'Why did he wrap it in a blanket?', o: ['To keep the glass safe', 'To keep it warm', 'To hide a cake'],
        why: ['', 'Lamps do not get cold. Glass can break.', 'There is no cake. It was the lamp!'] } },
    { id: 'door', who: 'note', name: 'A note on the glass shop door',
      s: ['Closed tonight for a big job.', 'Back at sunrise.', 'Please knock softly.', 'Mendel the glass maker'],
      q: 'Which sentence shows Mendel is working tonight?', right: 0,
      sWhy: ['', 'That says when he is back, not working.', 'Knocking does not show he is working.', 'That is his name only.'],
      inf: { q: 'What can we tell, but the note does not say?', o: ['The job will be done by morning', 'Mendel went on a trip', 'The shop is for sale'],
        why: ['', 'Closed for a job is not a trip.', 'He is back at sunrise. Not selling.'] } },
    { id: 'yossi', who: 'pilot', name: 'Yossi, the pilot\'s helper',
      s: ['The ship\'s horn blew far out at sea.', 'The captain needs the light to find us.', 'The waves are getting big.', 'I hope my boots stay dry.'],
      q: 'Which sentence shows why the lamp matters?', right: 1,
      sWhy: ['The horn shows the ship is near. Why the lamp?', '', 'True. But waves do not show why the lamp matters.', 'Boots do not show why the lamp matters.'],
      inf: { q: 'What can we tell, but he does not say?', o: ['The ship is waiting for the light', 'The captain is asleep', 'The ship has no horn'],
        why: ['', 'The horn blew. Someone is awake on the ship.', 'The horn blew. The ship has one.'] } },
    { id: 'log', who: 'note', name: 'The lighthouse log book',
      s: ['Six o\'clock: the lamp is cracked.', 'Seven o\'clock: Berel takes it to Mendel.', 'Eight o\'clock: new glass is cut.', 'Nine o\'clock: the lamp is almost ready.'],
      q: 'Which sentence proves Berel was helping?', right: 1,
      sWhy: ['That shows the crack, not Berel.', '', 'That shows the glass. Who took the lamp there?', 'That shows the lamp. Find Berel\'s line.'],
      inf: { q: 'What can we tell, but the log does not say?', o: ['Berel did not steal the lamp', 'Berel cut the glass himself', 'The lamp is lost'],
        why: ['', 'The log does not say Berel cut it.', 'It is almost ready. Not lost!'] } }
  ];
  var BIG3 = { id: 'berel', big: true, who: 'docker', name: 'Berel, the dock man',
    s: ['I am sorry I did not tell anyone.', 'I wanted to surprise Reb Shimon.', 'Mendel put in brand new glass.', 'We carried it back up together.'],
    q: 'Which sentence proves the lamp is fixed?', right: 2,
    sWhy: ['Sorry does not show it is fixed.', 'A surprise does not show it is fixed.', '', 'Carrying it does not show it works.'],
    inf: { q: 'What can we tell, but he does not say?', o: ['Berel meant to help', 'Berel likes to hide things', 'The lamp is still broken'],
      why: ['', 'He wanted a surprise for a friend.', 'New glass means it is fixed.'] },
    found: 'The great lamp shines! The ship comes home.' };

  /* ---------- Stage 4: put two clues together (RDG.L03.03, reading/r3-3: "two clues make you more sure"). Two clues each fit two doors;
     only one door fits both. pair: the two clues (both must be marked); no: one true line that does not help; doors: right first, each
     wrong door fits only one clue (its why says which one it misses) ---------- */
  var S4 = [
    { id: 'fishbox', model: true, t: 'A box of fresh fish was left on the dock. Where does it belong?', q: 'Which door is the fish for?',
      pair: [{ k: 'crate', line: 'The tag on the box says: keep cold!' }, { k: 'boat', line: 'The tag also says: the place by the water.' }],
      no: { k: 'post', line: 'A gull circles over the box.', why: 'The gull does not tell where it belongs.' },
      doors: ['Ice house', 'Bakery', 'Cold cellar'], doorWhy: ['', 'By the water, yes. But a bakery is hot.', 'Cold, yes. But the cellar is up the hill.'],
      teach: 'Cold AND by the water. Only one place is both.' },
    { id: 'paint', t: 'A parcel came for someone. The name tag fell off.', q: 'Who gets the parcel?',
      pair: [{ k: 'crate', line: 'The parcel smells of fresh paint.' }, { k: 'planks', line: 'Inside is a little picture of a boat.' }],
      no: { k: 'lantern', line: 'The parcel is tied with string.', why: 'String does not show who gets it.' },
      doors: ['Boat painter', 'Sail loft', 'House painter'], doorWhy: ['', 'Boats, yes. But sails are not painted.', 'Paint, yes. But he paints houses, not boats.'] },   /* REV-ADV-HEIST S2: both clues are needed */
    { id: 'whistle', t: 'Someone dropped a silver whistle on the dock.', q: 'Whose whistle is it?',
      pair: [{ k: 'post', line: 'The whistle has a tiny anchor on it.' }, { k: 'stone', line: 'It is on a long string, like a necklace.' }],
      no: { k: 'boat', line: 'The water is very calm today.', why: 'Calm water does not show whose whistle.' },
      doors: ['Harbour pilot (boats, string)', 'Boat captain (boats, belt)', 'Night watchman (string, no boats)'], doorWhy: ['', 'Boats, yes. But his whistle hangs on his belt.', 'A string, yes. But an anchor is for boats.'] },   /* REV-ADV-HEIST S2: both clues are needed */
    { id: 'boots', t: 'Big boots stand by the net shed. Nobody knows whose.', q: 'Whose boots are they?',
      pair: [{ k: 'crate', line: 'The boots smell of fish.' }, { k: 'planks', line: 'They are wet up to the top.' }],
      no: { k: 'gate', line: 'The boots are black.', why: 'Lots of boots are black. It does not help.' },
      doors: ['Fisherman', 'Fish stall man', 'Baker'], doorWhy: ['', 'Fish, yes. But he stays dry at his stall.', 'No fish and no water at a bakery.'] },
    { id: 'bread', t: 'A warm loaf was left on the bench. Who baked it?', q: 'Who baked the loaf?',
      pair: [{ k: 'lantern', line: 'It is still warm. It was baked this morning.' }, { k: 'stone', line: 'It has seeds on top, a round shape.' }],
      no: { k: 'post', line: 'A cat looks at the loaf.', why: 'The cat does not show who baked it.' },
      doors: ['Round bread bakery', 'Long bread bakery', 'Yesterday\'s bread shop'], doorWhy: ['', 'Warm, yes. But this loaf is round.', 'Round, maybe. But it is warm today.'] }
  ];
  var BIG4 = { id: 'bell', big: true, t: 'The harbour bell rang at midnight. Who rang it?', q: 'Who rang the bell?',
    pair: [{ k: 'post', line: 'There is flour on the bell rope.' }, { k: 'stone', line: 'The one who rang it wore big boots.' }],
    no: { k: 'boat', line: 'The bell is very old.', why: 'Old does not show who rang it.' },
    doors: ['Berel (big boots, helps the baker)', 'The baker (small shoes)', 'Yossi (big boots, no flour)'],
    doorWhy: ['', 'Flour, yes. But the baker wears small shoes.', 'Big boots, yes. But no flour on Yossi.'], found: 'Berel rang it to wake the town. The ship was early!' };

  var STAGES = [
    { n: 1, id: 'docks', name: 'The Docks', short: 'Find the clue', skill: 'RDG.L03.09', lesson: 'reading/r3-9', mood: 'dusk', cases: S1, big: BIG1, take: 4,
      line: 'A clue is a small fact that helps solve the mystery.', teach: 'Read each thing. Does it help find it? That is the clue.' },
    { n: 2, id: 'market', name: 'The Fish Market', short: 'What I think, and why', skill: 'RDG.L03.04', lesson: 'reading/r3-4', mood: 'fog', cases: S2, big: BIG2, take: 3,
      line: 'Read the clues. Think. Then show the clue that proves it.', teach: 'Pick what you think. Then find the clue that shows it.' },
    { n: 3, id: 'pier', name: 'The Lighthouse Pier', short: 'Prove it with a sentence', skill: 'RDG.L04.01', skill2: 'RDG.L04.04', lesson: 'reading/r4-1', mood: 'storm', cases: S3, big: BIG3, take: 3,
      line: 'Prove it! Find the one sentence that shows it.', teach: 'Read every sentence. Which one shows it? Tap that one.' },
    { n: 4, id: 'watch', name: 'The Night Watch', short: 'Two clues together', skill: 'RDG.L03.03', lesson: 'reading/r3-3', mood: 'fog', cases: S4, big: BIG4, take: 4,
      line: 'One clue fits two places. Two clues fit only one.', teach: 'Mark both clues. Then find the place that fits both.' }
  ];

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* one run of a stage: the teaching case, then `take` other cases in a new order, then the big case. The choices are shuffled
     here (the right one lands in a new place every time; v2/tests/heist.js checks it is not always first). */
  function deal(n, opt) {
    var S = STAGES[n - 1], model = S.cases.filter(function (c) { return c.model; })[0], rest = shuffle(S.cases.filter(function (c) { return !c.model; })).slice(0, opt && opt.all ? 99 : S.take);
    var list = (opt && opt.noModel ? [] : [model]).concat(rest, [S.big]);
    return list.map(function (c) {
      var it = { stage: n, id: c.id, big: !!c.big, model: !!c.model && !(opt && opt.noModel), src: c, found: c.found || '' };
      if (n === 1) { it.t = c.t; it.q = c.q; it.spots = shuffle([{ k: c.clue.k, line: c.clue.line, ok: true }].concat(c.no.map(function (x) { return { k: x.k, line: x.line, why: x.why }; })));
        it.doors = shuffle(c.doors.map(function (d, i) { return { x: d, ok: i === 0, why: i ? c.doorWhy : '' }; })); }
      if (n === 2) { it.t = c.t; it.q = c.q; it.teach = c.teach || '';
        it.spots = shuffle(c.clues.map(function (x, i) { return { k: x.k, line: x.line, ok: i === 0, why: x.why || '' }; }));
        it.doors = shuffle(c.thoughts.map(function (d, i) { return { x: d.x, ok: i === 0, why: d.why || '' }; })); }
      if (n === 4) { it.t = c.t; it.q = c.q; it.teach = c.teach || '';
        it.spots = shuffle(c.pair.map(function (x) { return { k: x.k, line: x.line, ok: true }; }).concat([{ k: c.no.k, line: c.no.line, why: c.no.why }]));
        it.doors = shuffle(c.doors.map(function (d, i) { return { x: d, ok: i === 0, why: c.doorWhy[i] || '' }; })); }
      if (n === 3) { it.who = c.who; it.name = c.name; it.s = c.s.slice(); it.q = c.q; it.right = c.right; it.sWhy = c.sWhy.slice(); it.t = c.name;
        var o = shuffle(c.inf.o.map(function (x, i) { return { x: x, ok: i === 0, why: c.inf.why[i] }; })); it.inf = { q: c.inf.q, o: o }; }
      return it;
    });
  }
  /* the only judge. step: 'spot' (stage 1 the clue; stage 2 the clue that proves it), 'door' (stage 1 the place; stage 2 the thought),
     'sent' (stage 3 the sentence), 'inf' (stage 3 what we can tell). choice: an index. Returns { ok, why }. */
  function judge(it, step, k) {
    if (step === 'spot') { var s = it.spots[k]; return s ? { ok: !!s.ok, why: s.ok ? '' : s.why } : { ok: false, why: '' }; }
    if (step === 'door') { var d = it.doors[k]; return d ? { ok: !!d.ok, why: d.ok ? '' : d.why } : { ok: false, why: '' }; }
    if (step === 'sent') return { ok: k === it.right, why: k === it.right ? '' : (it.sWhy[k] || '') };
    if (step === 'inf') { var o = it.inf.o[k]; return o ? { ok: !!o.ok, why: o.ok ? '' : o.why } : { ok: false, why: '' }; }
    return { ok: false, why: '' };
  }
  window.HEISTBANK = { stages: STAGES, deal: deal, judge: judge, all: { S1: S1.concat([BIG1]), S2: S2.concat([BIG2]), S3: S3.concat([BIG3]), S4: S4.concat([BIG4]) } };
})();
