/* v2/app/games/royal-quest/bank.js: ROYAL QUEST, the reading bank (seat ADV-ROYAL-QUEST, 2026-12-25; GAMES-2-REBUILD.md adventure #10).
   The skills of Reading Level 4 (v2/app/reading/r4-*.js), as the lessons teach them:
     THE GATE OF PROOF   r4-1 (RDG.L04.01) "I can prove my answer with a sentence from the story." Every choice is a sentence of the
                         story; many are true, and only one SHOWS the answer (the others are look-alikes: true, but they do not show it).
     THE ROAD OF REASONS r4-2 (RDG.L04.02) "I can find why a person in the story does something." and r4-4 (RDG.L04.04) "I can tell what
                         the story does not say, from its clues." Each wrong road is a look-alike: a detail the story says that is not the
                         reason, or a guess the story gives no clue for; each has its own line that sends him back to the clue.
     THE MILL OF STEPS   r4-6 (RDG.L04.06) "I can tell the steps of a process in order." Order-word texts (first, then, next, last), and
                         before / after texts whose word order is NOT the time order (the look-alike: the step named first in the words).
   Every story is our own, written for this game, Level 4 words, sentences of 10 words or fewer, at most 45 words a story.
   window.ROYALBANK = { realms, realm(id), deal(id), again(it), judge(it, a), howTo(it), watch(it), shown(it), all } */
(function () {
  'use strict';
  var shuffle = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };

  /* ---------- 1. THE GATE OF PROOF: s = the story's sentences, c = what the proof must show, p = the sentence that shows it ---------- */
  var GATE = [
    { id: 'g1', s: ["Shmuel was the gatekeeper's son.", 'Every morning he swept the stone steps.', 'One day a cart lost a wheel at the gate.', 'Shmuel ran for the tools and fixed it fast.'], c: 'Shmuel helped when trouble came', p: 3 },
    { id: 'g2', s: ['Old Reb Gershon carried water up the tower.', 'One day Ari took the buckets and climbed for him.', 'The tower had two hundred steps.', "Reb Gershon's knees hurt that day."], c: 'Ari was kind to Reb Gershon', p: 1 },
    { id: 'g3', s: ['Yossi gave back a coin he did not earn.', 'He sold apples from a green cart.', 'A man had paid him one coin too many.', 'The man smiled and thanked him.'], c: 'Yossi was honest', p: 0 },
    { id: 'g4', s: ['Dovid stood on a crate to reach the rope.', 'He wanted to ring the great bell.', 'The rope hung high above his head.', 'Soon the whole city heard the bell.'], c: 'Dovid used something to reach the rope', p: 0 },
    { id: 'g5', s: ['Snow fell on the castle all night.', "Mendel's father had bread for the king.", "The cart's wheels sank deep in the snow.", 'So they pulled the bread there on a sled.'], c: 'they found another way to bring the bread', p: 3 },
    { id: 'g6', s: ['The king made a feast for the town.', "Chaim's job was to fill the cups.", 'He carried a heavy jug to every table.', 'Not one drop spilled on the white cloths.'], c: 'Chaim was careful', p: 3 },
    { id: 'g7', s: ["Naftali kept the king's horses.", 'One night the wind banged a door.', 'He found the gate open and shut it tight.', 'Then he went back to bed.'], c: 'Naftali stopped the horses from getting out', p: 2 },
    { id: 'g8', s: ['The bridge to the castle was very old.', 'Pinchas saw a crack in one board.', 'He tied a red rag on it for the guards.', 'The guards fixed the board before dark.'], c: 'Pinchas warned the guards', p: 2 },
    { id: 'g9', s: ['Akiva walked every road before he drew it.', "He drew the king's maps.", 'He used a fine pen and black ink.', 'His maps never sent anyone the wrong way.'], c: 'Akiva checked the land himself', p: 0 },
    { id: 'g10', s: ['The well in the square went dry.', 'Leibel took the men up the hill path.', 'He knew a spring was there.', 'By evening, fresh water ran into town.'], c: 'Leibel showed the men where to go', p: 1 },
    { id: 'g11', s: ['Eli was the youngest guard at the gate.', 'A little boy came in crying.', 'Eli asked him where he lived.', 'Then Eli walked him all the way home.'], c: 'Eli did more than his job to help the boy', p: 3 },
    { id: 'g12', s: ["The king's clock stopped one Friday.", 'Boruch climbed the tower and wound it.', 'Everyone needed to know when Shabbos came.', 'By sunset the clock was right again.'], c: 'Boruch fixed the clock himself', p: 1 }
  ];

  /* ---------- 2. THE ROAD OF REASONS: o[0] is right; each wrong road has its own line (why) back to the clue (s[clue]) ---------- */
  var ROAD = [
    { id: 'r1', k: 'why', s: ['Yehuda got up before the sun.', 'He filled a big jug with water.', "The road to his uncle's farm was long and hot."], q: 'Why did Yehuda fill a big jug with water?', clue: 2,
      o: [{ t: 'The road would be long and hot.' }, { t: 'He got up before the sun.', why: 'The story says that, but it is not why he took water. Find what the road was like.' }, { t: 'His uncle had no well.', why: 'The story never says that. Find the clue about the road.' }] },
    { id: 'r2', k: 'why', s: ["Tzvi's little brother was afraid of the dark.", 'Tzvi lit a small lamp by his bed.', 'Soon his brother fell asleep.'], q: 'Why did Tzvi light the lamp?', clue: 0,
      o: [{ t: 'His brother was afraid of the dark.' }, { t: 'His brother fell asleep.', why: 'That happened after the lamp was lit. Find what was wrong before.' }, { t: 'Tzvi wanted to read.', why: 'The story never says Tzvi wanted to read. Find the clue about his brother.' }] },
    { id: 'r3', k: 'why', s: ["The baker's oven was very hot.", 'Moshe put on thick gloves.', 'He pulled out the bread and let it cool.'], q: 'Why did Moshe put on thick gloves?', clue: 0,
      o: [{ t: 'The oven was very hot.' }, { t: 'The bread had to cool.', why: 'The story says that, but cool bread does not need gloves. Find what was hot.' }, { t: 'His hands were cold.', why: 'The story never says his hands were cold. Find the clue about the oven.' }] },
    { id: 'r4', k: 'why', s: ['Ezra saw dark clouds over the hills.', 'He brought the sheep into the barn early.', 'That night it rained hard.'], q: 'Why did Ezra bring the sheep in early?', clue: 0,
      o: [{ t: 'He saw dark clouds coming.' }, { t: 'It rained hard that night.', why: 'The rain came later. Ezra did not know yet. Find what he saw.' }, { t: 'The sheep were hungry.', why: 'The story never says they were hungry. Find what Ezra saw.' }] },
    { id: 'r5', k: 'why', s: ["Menachem's shoes had a big hole.", 'He saved his coins all month.', 'At last he went to the shoemaker.'], q: 'Why did Menachem save his coins?', clue: 0,
      o: [{ t: 'His shoes had a big hole.' }, { t: 'He went to the shoemaker.', why: 'That is where he went, not why he saved. Find what was wrong.' }, { t: 'He wanted a new hat.', why: 'The story never talks about a hat. Find the clue about his shoes.' }] },
    { id: 'r6', k: 'why', s: ["The king's guests were coming at noon.", 'Gershon swept the hall and set the tables.', 'He put flowers by every chair.'], q: 'Why did Gershon set the tables?', clue: 0,
      o: [{ t: 'Guests were coming at noon.' }, { t: 'He put flowers by every chair.', why: 'He did that too, but it is not the reason. Find who was coming.' }, { t: 'He was hungry.', why: 'The story never says he was hungry. Find who was coming.' }] },
    { id: 'r7', k: 'infer', s: ["Ari's kite flew higher than all the others.", 'He held the string tight and laughed.', 'He did not want to go home.'], q: 'The story does not say it. How did Ari feel?', clue: 1,
      o: [{ t: 'Happy' }, { t: 'Afraid', why: 'A boy who is afraid does not laugh. Look at what Ari did.' }, { t: 'Tired', why: 'No clue says he was tired. He did not even want to go home.' }] },
    { id: 'r8', k: 'infer', s: ['Chaim came in from outside.', 'His coat was soaking wet.', 'Water dripped from his hat onto the floor.'], q: 'The story does not say it. What was the weather?', clue: 1,
      o: [{ t: 'It was raining.' }, { t: 'It was very hot.', why: 'A hot day does not make a coat soaking wet. Look at his coat.' }, { t: 'It was windy.', why: 'No clue in the story is about wind. Find what made him wet.' }] },
    { id: 'r9', k: 'infer', s: ["The miller's door was locked.", 'No smoke came from his chimney.', 'His cart was gone from the yard.'], q: 'The story does not say it. What can you tell?', clue: 2,
      o: [{ t: 'The miller was not home.' }, { t: 'The miller was asleep inside.', why: 'His cart was gone too. Those clues say he went out.' }, { t: 'The mill was broken.', why: 'No clue says the mill was broken. Look at the door, the smoke and the cart.' }] },
    { id: 'r10', k: 'infer', s: ['Yossi looked at the empty plate.', 'Only crumbs were left.', 'He smiled and patted his belly.'], q: 'The story does not say it. What can you tell?', clue: 2,
      o: [{ t: 'Yossi ate the food and liked it.' }, { t: 'Yossi was still hungry.', why: 'He smiled and patted his belly. Those are clues he was full.' }, { t: 'Yossi baked the food.', why: 'No clue says he baked it. Look at what he did.' }] },
    { id: 'r11', k: 'infer', s: ['Dovid held the letter with shaking hands.', 'He read it twice.', 'Then he sat down hard on the step.'], q: 'The story does not say it. What can you tell?', clue: 0,
      o: [{ t: 'The letter gave him a shock.' }, { t: 'Dovid was bored.', why: 'Shaking hands are not a clue for bored. Look at his hands.' }, { t: 'Dovid could not read.', why: 'He read it twice. That clue says he can read.' }] },
    { id: 'r12', k: 'infer', s: ['The guard yawned again and again.', 'His eyes kept closing.', 'He leaned on the wall to stay up.'], q: 'The story does not say it. How did the guard feel?', clue: 1,
      o: [{ t: 'Sleepy' }, { t: 'Angry', why: 'Yawning and closing eyes are clues for sleepy, not angry.' }, { t: 'Hungry', why: 'No clue in the story is about food. Look at his eyes.' }] }
  ];

  /* ---------- 3. THE MILL OF STEPS: st = the steps in TIME order; w = the order they are first named in the words (before / after texts) ---------- */
  var MILL = [
    { id: 'm1', k: 'order', s: ['Reb Hillel makes flour at the mill.', 'First, he pours wheat into the top.', 'Next, the big stones grind it.', 'Then the flour falls into a sack.', 'Last, he ties the sack shut.'], st: ['Pour in the wheat', 'The stones grind it', 'Flour falls in a sack', 'Tie the sack shut'] },
    { id: 'm2', k: 'order', s: ['Zalman the baker makes challah.', 'First, he mixes flour, water and yeast.', 'Then he lets the dough rise.', 'Next, he braids it.', 'Last, he bakes it in the oven.'], st: ['Mix the dough', 'Let it rise', 'Braid it', 'Bake it'] },
    { id: 'm3', k: 'order', s: ['First, the candle maker melts the wax.', 'Next, he hangs a string in a mold.', 'Then he pours in the hot wax.', 'When it is cool, he pulls the candle out.'], st: ['Melt the wax', 'Hang a string', 'Pour in the wax', 'Pull the candle out'] },
    { id: 'm4', k: 'order', s: ['Here is how to send a letter to the king.', 'First, write it neatly.', 'Then fold it in three.', 'Next, press the wax seal on it.', 'Last, give it to the rider.'], st: ['Write the letter', 'Fold it in three', 'Press the seal', 'Give it to the rider'] },
    { id: 'm5', k: 'order', s: ['Avrohom plants a tree.', 'First, he digs a deep hole.', 'Then he sets the tree in it.', 'Next, he fills the hole with dirt.', 'Last, he waters it well.'], st: ['Dig a hole', 'Set the tree in', 'Fill it with dirt', 'Water it'] },
    { id: 'm6', k: 'order', s: ['The guards fix a cracked board.', 'First, they pull out the old nails.', 'Then they lift out the board.', 'Next, they lay a new one.', 'Last, they hammer it down.'], st: ['Pull out the nails', 'Lift out the board', 'Lay a new board', 'Hammer it down'] },
    { id: 'm7', k: 'before', s: ['Before Moshe grinds the wheat, he washes it.', 'He grinds it after it dries in the sun.', 'Then he sifts the flour.'], st: ['Wash the wheat', 'Dry it in the sun', 'Grind it', 'Sift the flour'], w: [2, 0, 1, 3] },
    { id: 'm8', k: 'before', s: ['The rider saddles his horse after he brushes it.', 'Before he brushes it, he gives it water.', 'When the saddle is on, he rides off.'], st: ['Give it water', 'Brush the horse', 'Put on the saddle', 'Ride off'], w: [2, 1, 0, 3] },
    { id: 'm9', k: 'before', s: ['Shmuel locks the gate after he counts the sheep.', 'He counts them when they come home.', 'After the gate is locked, he lights the lamp.'], st: ['The sheep come home', 'Count the sheep', 'Lock the gate', 'Light the lamp'], w: [2, 1, 0, 3] },
    { id: 'm10', k: 'before', s: ['Ari paints the door after he sands it.', 'Before he sands it, he takes off the handle.', 'When the paint is dry, he puts the handle back.'], st: ['Take off the handle', 'Sand the door', 'Paint the door', 'Put the handle back'], w: [2, 1, 0, 3] },
    { id: 'm11', k: 'before', s: ['Pinchas ties down the bread after he loads it.', 'Before he loads it, he sweeps the cart.', 'When all is tied, he drives to the castle.'], st: ['Sweep the cart', 'Load the bread', 'Tie it down', 'Drive to the castle'], w: [2, 1, 0, 3] },
    { id: 'm12', k: 'before', s: ['Leibel serves the soup after he heats it.', 'He heats it once the carrots are cut.', 'Before he cuts them, he washes them.'], st: ['Wash the carrots', 'Cut the carrots', 'Heat the soup', 'Serve the soup'], w: [3, 2, 1, 0] }
  ];

  var REALMS = [
    { id: 'gate', name: 'The Gate of Proof', goal: 'Walk through the gateway with the proof.', skill: 'RDG.L04.01', bank: GATE, plan: ['proof', 'proof', 'proof', 'proof', 'proof'], model: 'proof', together: 'proof' },
    { id: 'road', name: 'The Road of Reasons', goal: 'Take the road the clues point to.', skill: 'RDG.L04.02 + RDG.L04.04', bank: ROAD, plan: ['why', 'infer', 'why', 'infer', 'why'], model: 'why', together: 'infer' },
    { id: 'mill', name: 'The Mill of Steps', goal: 'Load the cart in the order things happen.', skill: 'RDG.L04.06', bank: MILL, plan: ['order', 'before', 'order', 'before', 'before'], model: 'order', together: 'before' }
  ];
  function realm(id) { return REALMS.filter(function (r) { return r.id === id; })[0] || REALMS[0]; }
  var kindOf = function (m, x) { return m === 'gate' ? 'proof' : x.k; };

  /* one item from a story: its choices shuffled (the gate keeps the story's own order: the choices ARE the sentences) */
  function make(m, x) {
    var it = { m: m, id: x.id, k: kindOf(m, x), s: x.s.slice() };
    if (m === 'gate') { it.input = 'pick'; it.c = x.c; it.q = 'Which sentence proves that ' + x.c + '?'; it.opts = x.s.map(function (t, i) { return { t: t, i: i }; }); it.ans = x.p; }
    if (m === 'road') { it.input = 'pick'; it.q = x.q; it.clue = x.clue; var o = shuffle(x.o.map(function (c, i) { return { t: c.t, why: c.why, ok: i === 0 }; })); it.opts = o; it.ans = o.map(function (c) { return c.ok; }).indexOf(true); }
    if (m === 'mill') { it.input = 'order'; it.q = 'Load the cart in the order things happen.'; it.steps = x.st.slice(); it.w = x.w ? x.w.slice() : [0, 1, 2, 3];
      it.crates = shuffle([0, 1, 2, 3]).map(function (r, j) { return { r: r, t: x.st[r], L: 'ABCD'[j] }; }); it.ans = 0; it.placed = 0; }
    it.say = it.q; return it;
  }
  function deal(id) {
    var R = realm(id), used = {}, pick = function (k) { var pool = R.bank.filter(function (x) { return kindOf(R.id, x) === k && !used[x.id]; }); if (!pool.length) pool = R.bank.filter(function (x) { return kindOf(R.id, x) === k; }); var x = pool[Math.floor(Math.random() * pool.length)]; used[x.id] = 1; return make(R.id, x); };
    var model = pick(R.model), together = pick(R.together), items = R.plan.map(pick);
    model.model = true; together.coach = true; return { model: model, together: together, items: items, used: used };
  }
  /* a fresh story of the same kind, not the one he missed */
  function again(it, used) { var R = realm(it.m), pool = R.bank.filter(function (x) { return kindOf(R.id, x) === it.k && x.id !== it.id && !(used && used[x.id]); });
    if (!pool.length) pool = R.bank.filter(function (x) { return kindOf(R.id, x) === it.k && x.id !== it.id; });
    var x = pool[Math.floor(Math.random() * pool.length)]; if (used) used[x.id] = 1; return make(R.id, x); }

  /* a = the choice (gate / road), or the crate's step number r (mill, judged against it.placed: how many are already loaded) */
  function judge(it, a) {
    if (it.m === 'gate') return a === it.ans ? { ok: true } : { ok: false, slip: 'noproof', why: 'That sentence is in the story, but it does not show that ' + it.c + '. Find the one that does.' };
    if (it.m === 'road') { var o = it.opts[a]; return o && o.ok ? { ok: true } : { ok: false, slip: it.k + '-' + (o && /never|No clue/.test(o.why) ? 'nosay' : 'detail'), why: o ? o.why : '' }; }
    var n = it.placed; if (a === n) return { ok: true };
    var nextInWords = it.w.filter(function (r) { return r >= n; })[0];
    if (it.k === 'before' && a === nextInWords) return { ok: false, slip: 'words', why: '"' + it.steps[a] + '" is named early in the words, but it does not happen first. Look for before and after.' };
    return { ok: false, slip: 'skip', why: n ? 'Not yet. What happens right after "' + it.steps[n - 1] + '"?' : 'Not yet. What happens first of all?' };
  }
  function howTo(it) {
    if (it.m === 'gate') return ['Read the question. The sentence must show that ' + it.c + '.', 'Read each sentence. Ask: does this one show it?', 'Many sentences are true. Pick the one that shows it.'];
    if (it.k === 'why') return ['Read the question: why did he do it?', 'Find the sentence that tells what made him do it.', 'Skip a road that the story says but is not the reason, and a road the story never says.'];
    if (it.k === 'infer') return ['The story does not say it, so look for clues.', 'What did he do? What did he see or feel?', 'Take the road the clues point to.'];
    if (it.k === 'order') return ['Find the order words: first, then, next, last.', 'Load the step that happens first.', 'Then ask: what happens right after that?'];
    return ['Before and after change the order.', '"A after B" means B happens first.', 'Load what happens first in time, not first in the words.'];
  }
  function watch(it) {
    if (it.m === 'gate') return ['The guard asks: which sentence proves that ' + it.c + '?', 'Sentence ' + (it.ans + 1) + ' shows it: "' + it.s[it.ans] + '"', 'The other sentences are true, but they do not show it. I pick sentence ' + (it.ans + 1) + '.'];
    if (it.m === 'road') return ['The question: ' + it.q, 'The clue: "' + it.s[it.clue] + '"', 'So I take the road: ' + it.opts[it.ans].t];
    return [it.k === 'order' ? 'I look for the order words: first, then, next, last.' : 'I look for before and after.', 'In time: ' + it.steps.join(', then ') + '.', 'I load the crates in that order.'];
  }
  function shown(it) {
    if (it.m === 'gate') return 'Sentence ' + (it.ans + 1) + ' shows it: "' + it.s[it.ans] + '"';
    if (it.m === 'road') return 'The clue "' + it.s[it.clue] + '" points to: ' + it.opts[it.ans].t;
    return 'In time: ' + it.steps.join(' \u2192 ') + '.';
  }
  window.ROYALBANK = { realms: REALMS, realm: realm, deal: deal, again: again, judge: judge, howTo: howTo, watch: watch, shown: shown, all: { gate: GATE, road: ROAD, mill: MILL } };
})();
