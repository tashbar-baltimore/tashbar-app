/* GameSwitch.js: THE SWITCH YARD, the server side of the grammar game (Games Sprint row G-E3, 2026-12-03; design docs/games/designs/G-E3.md).
   Running a train yard in the Golden City station: a word car rolls in and he throws the switch; the lever he pulls IS the job of the word,
   and the car runs down that track to join the train. The page: src/GameSwitchUI.html (the yard) on src/GameCoreUI.html (input 'choices').
   Money, mastery and evidence: src/GameCore.js.
   Items are [sentence with the *lit* word, RIGHT track, why] ; the level's op is its set of tracks (GSW_TRACKS); answer() is the right track.
   THE TWO-JOBS RULE: every car carries a short sentence and the job is the word's job in THAT sentence. Words that have two jobs out of a
   sentence (play, light, cold ...) are lit only in the Junction (J1, J2), where every car has its "why"; elsewhere a lit word always goes to the
   same track (tests/lib/gameswitch.js checks both).
   masters: none. LANG.GRAM is a BOTH unit (docs/GAME-PLAN.md section 3); for BOTH skills the lesson check decides mastery (section 8.2), so
   every answer is evidence under its line's skill and nothing here marks a lesson mastered. */
var GC_GAMES = typeof GC_GAMES === 'object' && GC_GAMES ? GC_GAMES : {};
var GSW_TRACKS = { pos2: ['Noun', 'Verb'], pos3: ['Noun', 'Verb', 'Describing'], time: ['Past', 'Present', 'Future'] };
var GSW_BANK = {
  N1: [
    ['The *dog* ran home.', 'Noun'], ['The dog *barked* at me.', 'Verb'], ['Moshe *jumped* over the box.', 'Verb'], ['My *hat* is red.', 'Noun'],
    ['We *ate* our lunch.', 'Verb'], ['The *cat* sat down.', 'Noun'], ['Dovid *kicked* the ball.', 'Verb'], ['I see a big *tree*.', 'Noun'],
    ['The baby *slept* all night.', 'Verb'], ['The *cup* is on the table.', 'Noun'], ['Avi *ran* to the bus.', 'Verb'], ['The *bus* is late.', 'Noun'],
    ['Ima *baked* a cake.', 'Verb'], ['We have a new *table*.', 'Noun'], ['The bird *sang* a song.', 'Verb'], ['Tatty *drove* the car.', 'Verb'],
    ['The *car* is clean.', 'Noun'], ['I *read* a story.', 'Verb'], ['The *pencil* is on my desk.', 'Noun'], ['Yossi *swims* every day.', 'Verb'],
    ['Look at the *moon*!', 'Noun'], ['The frog *hopped* away.', 'Verb'], ['My *coat* is blue.', 'Noun'], ['The boys *clapped* their hands.', 'Verb'],
    ['A *bee* is on the flower.', 'Noun'], ['Shmuel *opened* the gate.', 'Verb'], ['The *gate* is open.', 'Noun'], ['We *walked* to shul.', 'Verb'],
    ['The *shul* is near my house.', 'Noun'], ['Zeidy *told* a story.', 'Verb'], ['I have two *apples*.', 'Noun'], ['The kids *laughed* a lot.', 'Verb']
  ],
  N2: [
    ['My *teacher* is kind.', 'Noun'], ['The rain *splashed* on the roof.', 'Verb'], ['Chaim *builds* with blocks.', 'Verb'], ['We went to the *zoo*.', 'Noun'],
    ['The *river* is wide.', 'Noun'], ['Eli *carried* the heavy box.', 'Verb'], ['The *pilot* flew the plane.', 'Noun'], ['The plane *landed* safely.', 'Verb'],
    ['Baltimore is a big *city*.', 'Noun'], ['He *whispered* a secret.', 'Verb'], ['I lost my *mitten*.', 'Noun'], ['The puppy *chewed* my shoe.', 'Verb'],
    ['The *kitchen* smells good.', 'Noun'], ['Tzvi *drew* a picture.', 'Verb'], ['We need more *paper*.', 'Noun'], ['The ice *melted* in the sun.', 'Verb'],
    ['Our *neighbor* waved hello.', 'Noun'], ['The children *giggled*.', 'Verb'], ['A *rabbit* hid in the grass.', 'Noun'], ['Mendy *climbed* the ladder.', 'Verb'],
    ['The *ladder* is tall.', 'Noun'], ['The wind *blew* my hat off.', 'Verb'], ['I wrote a *letter* to Bubby.', 'Noun'], ['Baruch *mailed* the letter.', 'Verb'],
    ['The *farmer* grows corn.', 'Noun'], ['The farmer *grows* corn.', 'Verb'], ['An *eagle* flew high.', 'Noun'], ['The eagle *soared* over the hill.', 'Verb'],
    ['My *brother* is ten.', 'Noun'], ['We *cleaned* our room.', 'Verb'], ['The *bakery* opens at nine.', 'Noun'], ['The bakery *opens* at nine.', 'Verb']
  ],
  D1: [
    ['The *red* ball rolled away.', 'Describing'], ['I have a *big* dog.', 'Describing'], ['The soup is *hot*.', 'Describing'], ['The red *ball* rolled away.', 'Noun'],
    ['The red ball *rolled* away.', 'Verb'], ['A *tiny* ant walked by.', 'Describing'], ['My shoes are *muddy*.', 'Describing'], ['The *happy* boy smiled.', 'Describing'],
    ['The happy boy *smiled*.', 'Verb'], ['The happy *boy* smiled.', 'Noun'], ['We saw a *tall* giraffe.', 'Describing'], ['The cookie is *sweet*.', 'Describing'],
    ['Avi has a *new* coat.', 'Describing'], ['The *chilly* wind blew.', 'Describing'], ['The chilly wind *blew*.', 'Verb'], ['It was a *sunny* day.', 'Describing'],
    ['The *soft* pillow is mine.', 'Describing'], ['Dovi found a *shiny* coin.', 'Describing'], ['Dovi *found* a shiny coin.', 'Verb'], ['Dovi found a shiny *coin*.', 'Noun'],
    ['The kitten is *small*.', 'Describing'], ['The *kitten* is small.', 'Noun'], ['The room is *neat*.', 'Describing'], ['A *loud* truck went by.', 'Describing'],
    ['The *green* leaves fell.', 'Describing'], ['The green leaves *fell*.', 'Verb'], ['I like *fuzzy* socks.', 'Describing'], ['My brother is *funny*.', 'Describing'],
    ['The pizza was *yummy*.', 'Describing'], ['Moshe *painted* the fence.', 'Verb'], ['We drank *fresh* milk.', 'Describing'], ['The *fence* is white.', 'Noun']
  ],
  D2: [
    ['The *brave* firefighter helped.', 'Describing'], ['The brave *firefighter* helped.', 'Noun'], ['The brave firefighter *helped*.', 'Verb'], ['Eli wore a *plaid* shirt.', 'Describing'],
    ['The *gentle* horse ate hay.', 'Describing'], ['The gentle horse *ate* hay.', 'Verb'], ['The gentle horse ate *hay*.', 'Noun'], ['A *heavy* box fell.', 'Describing'],
    ['We *visited* the zoo.', 'Verb'], ['The *zoo* was noisy.', 'Noun'], ['The zoo was *noisy*.', 'Describing'], ['The *hungry* lion roared.', 'Describing'],
    ['The hungry lion *roared*.', 'Verb'], ['Mordy is a *careful* driver.', 'Describing'], ['Mordy is a careful *driver*.', 'Noun'], ['The bread smells *fresh*.', 'Describing'],
    ['A *curious* monkey climbed up.', 'Describing'], ['A curious *monkey* climbed up.', 'Noun'], ['The water felt *icy*.', 'Describing'], ['Shlomo *repaired* the bike.', 'Verb'],
    ['The *rusty* bike squeaked.', 'Describing'], ['The rusty bike *squeaked*.', 'Verb'], ['We heard *thunder* last night.', 'Noun'], ['The sky was *cloudy*.', 'Describing'],
    ['Pesach is a *special* time.', 'Describing'], ['We *cleaned* the whole house.', 'Verb'], ['The *whole* family came.', 'Describing'], ['Yehuda has *curly* hair.', 'Describing'],
    ['Yehuda has curly *hair*.', 'Noun'], ['The *clever* fox escaped.', 'Describing'], ['The clever fox *escaped*.', 'Verb'], ['A *bright* star twinkled.', 'Describing'],
    ['A bright star *twinkled*.', 'Verb'], ['The *giraffe* is tall.', 'Noun']
  ],
  J1: [
    ['We *play* ball at recess.', 'Verb', 'Here play is what we do.'], ['Our class put on a *play*.', 'Noun', 'Here play is a thing: a show. A play.'],
    ['Turn on the *light*.', 'Noun', 'Here light is a thing you turn on. The light.'], ['This box is very *light*.', 'Describing', 'Here light tells what the box is like: not heavy.'],
    ['We *light* the menorah.', 'Verb', 'Here light is what we do to the menorah.'], ['I like to *fish* in the lake.', 'Verb', 'Here fish is what I like to do.'],
    ['A *fish* swam by.', 'Noun', 'Here fish is the thing that swam. A fish.'], ['Can I have a *drink*?', 'Noun', 'Here drink is a thing you have. A drink.'],
    ['I *drink* milk every day.', 'Verb', 'Here drink is what I do every day.'], ['The kids *jump* rope.', 'Verb', 'Here jump is what the kids do.'],
    ['That was a high *jump*!', 'Noun', 'Here jump is a thing. A high jump.'], ['We *walk* to school.', 'Verb', 'Here walk is what we do.'],
    ['We took a long *walk*.', 'Noun', 'Here walk is a thing we took. A long walk.'], ['The *clean* towel is soft.', 'Describing', 'Here clean tells what the towel is like.'],
    ['We *clean* up after supper.', 'Verb', 'Here clean is what we do after supper.'], ['I have a *cold* today.', 'Noun', 'Here a cold is a thing you have when you sneeze.'],
    ['The water is *cold*.', 'Describing', 'Here cold tells what the water is like.'], ['The bird can *fly*.', 'Verb', 'Here fly is what the bird can do.'],
    ['A *fly* landed on the jam.', 'Noun', 'Here fly is a bug. A fly.'], ['He has a *kind* heart.', 'Describing', 'Here kind tells what his heart is like.'],
    ['What *kind* of cake is it?', 'Noun', 'Here kind means a sort: what kind.'], ['I *paint* with a brush.', 'Verb', 'Here paint is what I do with a brush.'],
    ['The *paint* is still wet.', 'Noun', 'Here paint is a thing that is wet. The paint.'], ['The road is *smooth*.', 'Describing', 'Here smooth tells what the road is like.'],
    ['Please *smooth* the blanket.', 'Verb', 'Here smooth is what you do to the blanket.'], ['We *watch* the ducks swim.', 'Verb', 'Here watch is what we do.'],
    ['Tatty wears a *watch*.', 'Noun', 'Here watch is a thing Tatty wears. A watch.'], ['The *dry* towel is warm.', 'Describing', 'Here dry tells what the towel is like.'],
    ['Hang the clothes to *dry*.', 'Verb', 'Here dry is what the clothes do.'], ['I *wave* to my friend.', 'Verb', 'Here wave is what I do.'],
    ['A big *wave* hit the beach.', 'Noun', 'Here wave is a thing that hit the beach. A wave.'], ['The room is *empty*.', 'Describing', 'Here empty tells what the room is like.'],
    ['Please *empty* the trash.', 'Verb', 'Here empty is what you do to the trash.'], ['He gave the door a *push*.', 'Noun', 'Here push is a thing he gave. A push.'],
    ['We *push* the cart.', 'Verb', 'Here push is what we do to the cart.'], ['This is a *warm* coat.', 'Describing', 'Here warm tells what the coat is like.'],
    ['Let us *warm* our hands.', 'Verb', 'Here warm is what we do to our hands.']
  ],
  J2: [
    ['The farmer will *plant* seeds.', 'Verb', 'Here plant is what the farmer will do.'], ['A *plant* needs sun.', 'Noun', 'Here plant is a thing that needs sun. A plant.'],
    ['The *quiet* library is calm.', 'Describing', 'Here quiet tells what the library is like.'], ['The baby needs *quiet*.', 'Noun', 'Here quiet is a thing the baby needs.'],
    ['The ship will *sail* at noon.', 'Verb', 'Here sail is what the ship will do.'], ['The wind filled the *sail*.', 'Noun', 'Here sail is a thing the wind filled. The sail.'],
    ['Take a *rest* now.', 'Noun', 'Here rest is a thing you take. A rest.'], ['Mordechai *rests* after work.', 'Verb', 'Here rests is what Mordechai does.'],
    ['We *answer* every question.', 'Verb', 'Here answer is what we do.'], ['I know the *answer*.', 'Noun', 'Here answer is a thing I know. The answer.'],
    ['The *round* table is new.', 'Describing', 'Here round tells what the table is like.'], ['We won the first *round*.', 'Noun', 'Here round is a part of a game. The round.'],
    ['The *open* window lets in air.', 'Describing', 'Here open tells what the window is like.'], ['Please *open* your siddur.', 'Verb', 'Here open is what you do to your siddur.'],
    ['The *last* train leaves soon.', 'Describing', 'Here last tells which train.'], ['The snow will *last* all week.', 'Verb', 'Here last is what the snow will do: stay.'],
    ['He *dreams* about flying.', 'Verb', 'Here dreams is what he does.'], ['I had a funny *dream*.', 'Noun', 'Here dream is a thing I had. A dream.'],
    ['Please *iron* the shirt.', 'Verb', 'Here iron is what you do to the shirt.'], ['We *trust* our rebbe.', 'Verb', 'Here trust is what we do.'],
    ['He earned our *trust*.', 'Noun', 'Here trust is a thing he earned.'], ['Help me *lift* this box.', 'Verb', 'Here lift is what you help me do.'],
    ['We rode the ski *lift*.', 'Noun', 'Here lift is a thing we rode. The ski lift.'], ['The *calm* lake shines.', 'Describing', 'Here calm tells what the lake is like.'],
    ['Try to *calm* the puppy.', 'Verb', 'Here calm is what you try to do.'], ['Let us *race* to the gate.', 'Verb', 'Here race is what we do.'],
    ['Who won the *race*?', 'Noun', 'Here race is a thing someone won. The race.'], ['The *slow* turtle won.', 'Describing', 'Here slow tells what the turtle is like.'],
    ['Please *slow* down near school.', 'Verb', 'Here slow is what you do.'], ['I *hope* it snows.', 'Verb', 'Here hope is what I do.'],
    ['We never lose *hope*.', 'Noun', 'Here hope is a thing we never lose.'], ['The *wet* paint shines.', 'Describing', 'Here wet tells what the paint is like.'],
    ['The rain will *wet* the grass.', 'Verb', 'Here wet is what the rain will do.'], ['Ari made a *wish*.', 'Noun', 'Here wish is a thing Ari made. A wish.'],
    ['I *wish* you a good Shabbos.', 'Verb', 'Here wish is what I do.'], ['The *iron* is hot.', 'Noun', 'Here iron is a thing that is hot. The iron.']
  ],
  T1: [
    ['Yesterday we *walked* to the park.', 'Past'], ['Every day we *walk* to school.', 'Present'], ['Tomorrow we *will walk* to shul.', 'Future'],
    ['Moshe *jumped* over the puddle.', 'Past'], ['Moshe *jumps* rope at recess.', 'Present'], ['Moshe *will jump* in the race.', 'Future'],
    ['The baby *cries* at night.', 'Present'], ['The baby *cried* last night.', 'Past'], ['The baby *will cry* if he is hungry.', 'Future'],
    ['We *played* chess after supper.', 'Past'], ['We *play* chess on Sundays.', 'Present'], ['We *will play* chess later.', 'Future'],
    ['Zeidy *visits* us every week.', 'Present'], ['Zeidy *visited* us on Chanukah.', 'Past'], ['Zeidy *will visit* us next week.', 'Future'],
    ['I *help* Ima in the kitchen.', 'Present'], ['I *helped* Ima set the table.', 'Past'], ['I *will help* Ima after school.', 'Future'],
    ['The bus *stops* at the corner.', 'Present'], ['The bus *stopped* all of a sudden.', 'Past'], ['The bus *will stop* at the shul.', 'Future'],
    ['Dovid *cleans* his room each day.', 'Present'], ['Dovid *cleaned* his room last night.', 'Past'], ['Dovid *will clean* it again soon.', 'Future'],
    ['The dogs *bark* at the mailman.', 'Present'], ['The dogs *barked* all morning.', 'Past'], ['The dogs *will bark* when he comes.', 'Future'],
    ['We *learn* Chumash every morning.', 'Present'], ['We *learned* a new pasuk today.', 'Past'], ['We *will learn* more tomorrow.', 'Future']
  ],
  T2: [
    ['Yesterday Avi *ran* home.', 'Past'], ['Avi *runs* home every day.', 'Present'], ['Avi *will run* home later.', 'Future'],
    ['We *sang* zemiros last Shabbos.', 'Past'], ['We *sing* zemiros every Shabbos.', 'Present'], ['We *will sing* at the wedding.', 'Future'],
    ['Eli *brought* his lunch.', 'Past'], ['Eli *brings* his lunch every day.', 'Present'], ['Eli *will bring* a snack tomorrow.', 'Future'],
    ['I *thought* about the question.', 'Past'], ['I *think* about it a lot.', 'Present'], ['I *will think* it over.', 'Future'],
    ['The tree *grew* very tall.', 'Past'], ['The tree *grows* in the yard.', 'Present'], ['The tree *will grow* in spring.', 'Future'],
    ['Shmuel *wrote* a letter.', 'Past'], ['Shmuel *writes* very neatly.', 'Present'], ['Shmuel *will write* a story.', 'Future'],
    ['The bell *rang* at noon.', 'Past'], ['The bell *rings* every hour.', 'Present'], ['The bell *will ring* soon.', 'Future'],
    ['We *ate* latkes on Chanukah.', 'Past'], ['We *eat* supper at six.', 'Present'], ['We *will eat* in the sukkah.', 'Future'],
    ['Tatty *bought* fresh bread.', 'Past'], ['Tatty *buys* challah every Friday.', 'Present'], ['Tatty *will buy* milk later.', 'Future'],
    ['The boys *caught* the ball.', 'Past'], ['The boys *catch* the ball well.', 'Present'], ['The boys *will catch* the train.', 'Future'],
    ['I *found* my lost glove.', 'Past'], ['The snow *fell* all night.', 'Past'], ['I *knew* the answer.', 'Past'],
    ['Mendy *swam* across the pool.', 'Past'], ['Mendy *swims* every morning.', 'Present']
  ]
};
(function () {
  function bank(id) { return function () { return GSW_BANK[id].map(function (d) { return d.slice(); }); }; }
  var L = [
    { id: 'N1', ch: 'p1', op: 'pos2', skill: 'LANG.GRAM.L01.01', name: 'Naming or doing' },
    { id: 'N2', ch: 'p1', op: 'pos2', skill: 'LANG.GRAM.L01.02', name: 'More naming and doing' },
    { id: 'D1', ch: 'p2', op: 'pos3', skill: 'LANG.GRAM.L02.02', name: 'Describing words' },
    { id: 'D2', ch: 'p2', op: 'pos3', skill: 'LANG.GRAM.L02.02', name: 'Three tracks' },
    { id: 'J1', ch: 'p3', op: 'pos3', skill: 'LANG.GRAM.L04.04', name: 'One word, two jobs' },
    { id: 'J2', ch: 'p3', op: 'pos3', skill: 'LANG.GRAM.L04.04', name: 'What job does it do?' },
    { id: 'T1', ch: 'p4', op: 'time', skill: 'LANG.GRAM.L04.06', name: 'Then, now, later' },
    { id: 'T2', ch: 'p4', op: 'time', skill: 'LANG.GRAM.L04.07', name: 'Tricky past' }
  ];
  L.forEach(function (x) { x.items = bank(x.id); });
  var OP = {}; L.forEach(function (x) { OP[x.id] = x.op; });
  GC_GAMES['switch'] = {
    id: 'switch',
    name: 'The Switch Yard',
    subj: 'Writing',   /* LANG is "Writing" on his list (src/DailyPlan.js TDL.NAMES) */
    levels: L,
    chapters: [{ id: 'p1', name: 'The Morning Line' }, { id: 'p2', name: 'The Market Line' }, { id: 'p3', name: 'The Junction' }, { id: 'p4', name: 'The Clock Line' }],
    answer: function (lv, d) { var t = GSW_TRACKS[OP[lv]]; return !t || !d || t.indexOf(d[1]) < 0 ? null : String(d[1]); },
    target: function (grade) { return grade != null && grade <= 3 ? 6000 : grade != null && grade <= 5 ? 5000 : 4000; },
    masters: {},   /* BOTH skills: evidence only (see the top of this file) */
    /* the evidence rung of each car (src/GameCore.js gcSkillOf_): a noun car is evidence for the noun lesson, a verb car for the verb
       lesson, a describing car for describing words; the Junction stays on its own rung (the job in the sentence); a past car that does not
       end in -ed is the irregular past (L04.07), every other time car is past, present and future (L04.06) */
    skillOf: function (lv, d) {
      var op = OP[lv], a = d && d[1], w = String(d && d[0] || '').replace(/^[^*]*\*([^*]+)\*.*$/, '$1').toLowerCase();
      if (op === 'time') return a === 'Past' && !/ed$/.test(w) ? 'LANG.GRAM.L04.07' : 'LANG.GRAM.L04.06';
      if (/^J/.test(lv)) return null;
      return { Noun: 'LANG.GRAM.L01.01', Verb: 'LANG.GRAM.L01.02', Describing: 'LANG.GRAM.L02.02' }[a] || null;
    },
    show: function (lv, d) { return String(d && d[0] || '').replace(/\*/g, '') + ' (' + String(d && d[0] || '').replace(/^[^*]*\*([^*]+)\*.*$/, '$1') + ')'; }   /* the gap map: the sentence and its lit word */
  };
})();
