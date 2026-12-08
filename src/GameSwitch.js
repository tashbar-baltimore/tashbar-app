/* GameSwitch.js: THE SWITCH YARD, the server side of the grammar game (Games Sprint row G-E3, 2026-12-03; design docs/games/designs/G-E3.md).
   Running a train yard in the Golden City station: a word car rolls in and he throws the switch; the lever he pulls IS the job of the word,
   and the car runs down that track to join the train. The page: src/GameSwitchUI.html (the yard) on src/GameCoreUI.html (input 'choices').
   Money, mastery and evidence: src/GameCore.js.
   THE LADDER (master prompt 2.0, Part 1 items 3-4): the levels are the LANG.GRAM rungs in the ladder's teaching order, one rung per level (or two
   levels for one rung), each named for its rung; a level uses only its own rung and the rungs before it; every answer is evidence under its
   level's rung. Two rungs are taught only (no sort): L03.04 Myself, Himself and L03.06 Best Describer (docs/games/designs/G-E3.md).
   Items are [sentence with the *lit* word, RIGHT track, why] ; the level's op is its set of tracks (GSW_TRACKS); answer() is the right track.
   THE TWO-JOBS RULE: every car carries a short sentence and the job is the word's job in THAT sentence. Words that have two jobs out of a
   sentence (play, light, cold ...) are lit only in the Junction (J1, J2), where every car has its "why"; elsewhere a lit word always goes to the
   same track (tests/lib/gameswitch.js checks both).
   masters: none. LANG.GRAM is a BOTH unit (docs/GAME-PLAN.md section 3); for BOTH skills the lesson check decides mastery (section 8.2), so
   every answer is evidence under its line's skill and nothing here marks a lesson mastered. */
var GC_GAMES = typeof GC_GAMES === 'object' && GC_GAMES ? GC_GAMES : {};
var GSW_TRACKS = { ppt: ['Person', 'Place', 'Thing'], pos2: ['Noun', 'Verb'], num: ['One', 'Many'], pos3: ['Noun', 'Verb', 'Describing'], time: ['Past', 'Present', 'Future'],
  grp: ['One thing', 'Group'], adv: ['What kind', 'How'], abs: ['Thing', 'Idea'], fix: ['Right', 'Mistake'], pos4: ['Noun', 'Verb', 'Describing', 'Adverb'] };
/* PAIR lines: the two levers are the car's own two words (is or are; soft or softly), always in the same order: the one-group verb or the
   describing word on the first lever, the many verb or the -ly word on the second. Items: [sentence with _ (and a lit noun), RIGHT word, why, other word] */
var GSW_PAIR = { agr: 1, form: 1, find: 1 };
var GSW_BANK = {
  F1: [
    ['Yesterday we *went* to the zoo.', 'Right', 'Went is the past of go.'], ['Yesterday we *goed* to the zoo.', 'Mistake', 'Goed is a mistake. The past of go is went.'],
    ['I *saw* a rainbow.', 'Right', 'Saw is the past of see.'], ['I *seed* a rainbow.', 'Mistake', 'Seed is a mistake. The past of see is saw.'],
    ['Ima *told* a story.', 'Right', 'Told is the past of tell.'], ['Ima *telled* a story.', 'Mistake', 'Telled is a mistake. The past of tell is told.'],
    ['Dovi *came* home late.', 'Right', 'Came is the past of come.'], ['Dovi *comed* home late.', 'Mistake', 'Comed is a mistake. The past of come is came.'],
    ['Tatty *gave* me a book.', 'Right', 'Gave is the past of give.'], ['Tatty *gived* me a book.', 'Mistake', 'Gived is a mistake. The past of give is gave.'],
    ['We *sat* in the sukkah.', 'Right', 'Sat is the past of sit.'], ['We *sitted* in the sukkah.', 'Mistake', 'Sitted is a mistake. The past of sit is sat.'],
    ['Avi *made* a card.', 'Right', 'Made is the past of make.'], ['Avi *maked* a card.', 'Mistake', 'Maked is a mistake. The past of make is made.'],
    ['He *took* the bus.', 'Right', 'Took is the past of take.'], ['He *taked* the bus.', 'Mistake', 'Taked is a mistake. The past of take is took.'],
    ['Moshe *said* thank you.', 'Right', 'Said is the past of say.'], ['Moshe *sayed* thank you.', 'Mistake', 'Sayed is a mistake. The past of say is said.'],
    ['Avi *ran* home fast.', 'Right', 'Ran is the past of run.'], ['Avi *runned* home fast.', 'Mistake', 'Runned is a mistake. The past of run is ran.'],
    ['We *ate* our lunch.', 'Right', 'Ate is the past of eat.'], ['We *eated* our lunch.', 'Mistake', 'Eated is a mistake. The past of eat is ate.'],
    ['I *had* a good day.', 'Right', 'Had is the past of have.'], ['I *haved* a good day.', 'Mistake', 'Haved is a mistake. The past of have is had.']
  ],
  F2: [
    ['We *sang* zemiros last Shabbos.', 'Right', 'Sang is the past of sing.'], ['We *singed* zemiros last Shabbos.', 'Mistake', 'Singed is a mistake. The past of sing is sang.'],
    ['Eli *brought* his lunch.', 'Right', 'Brought is the past of bring.'], ['Eli *bringed* his lunch.', 'Mistake', 'Bringed is a mistake. The past of bring is brought.'],
    ['I *thought* about the question.', 'Right', 'Thought is the past of think.'], ['I *thinked* about the question.', 'Mistake', 'Thinked is a mistake. The past of think is thought.'],
    ['The tree *grew* very tall.', 'Right', 'Grew is the past of grow.'], ['The tree *growed* very tall.', 'Mistake', 'Growed is a mistake. The past of grow is grew.'],
    ['Shmuel *wrote* a letter.', 'Right', 'Wrote is the past of write.'], ['Shmuel *writed* a letter.', 'Mistake', 'Writed is a mistake. The past of write is wrote.'],
    ['The bell *rang* at noon.', 'Right', 'Rang is the past of ring.'], ['The bell *ringed* at noon.', 'Mistake', 'Ringed is a mistake. The past of ring is rang.'],
    ['Tatty *bought* fresh bread.', 'Right', 'Bought is the past of buy.'], ['Tatty *buyed* fresh bread.', 'Mistake', 'Buyed is a mistake. The past of buy is bought.'],
    ['The boys *caught* the ball.', 'Right', 'Caught is the past of catch.'], ['The boys *catched* the ball.', 'Mistake', 'Catched is a mistake. The past of catch is caught.'],
    ['I *found* my lost glove.', 'Right', 'Found is the past of find.'], ['I *finded* my lost glove.', 'Mistake', 'Finded is a mistake. The past of find is found.'],
    ['The snow *fell* all night.', 'Right', 'Fell is the past of fall.'], ['The snow *falled* all night.', 'Mistake', 'Falled is a mistake. The past of fall is fell.'],
    ['I *knew* the answer.', 'Right', 'Knew is the past of know.'], ['I *knowed* the answer.', 'Mistake', 'Knowed is a mistake. The past of know is knew.'],
    ['Mendy *swam* across the pool.', 'Right', 'Swam is the past of swim.'], ['Mendy *swimmed* across the pool.', 'Mistake', 'Swimmed is a mistake. The past of swim is swam.']
  ],
  N1: [
    ['My *teacher* is kind.', 'Person'], ['The *baker* made bread.', 'Person'], ['The *doctor* helped me.', 'Person'], ['*Zeidy* told a story.', 'Person'],
    ['My *brother* is ten.', 'Person'], ['The *farmer* has cows.', 'Person'], ['The *pilot* waved.', 'Person'], ['Our *rebbe* smiled.', 'Person'],
    ['Our *neighbor* is nice.', 'Person'], ['The *mailman* came early.', 'Person'],
    ['We went to the *zoo*.', 'Place'], ['The *kitchen* is warm.', 'Place'], ['I walk to *school*.', 'Place'], ['The *shul* is near.', 'Place'],
    ['We swim at the *beach*.', 'Place'], ['We shop at the *market*.', 'Place'], ['The *library* is quiet.', 'Place'], ['We live in a *city*.', 'Place'],
    ['The cows are on the *farm*.', 'Place'], ['We rode to the *airport*.', 'Place'],
    ['My *hat* is red.', 'Thing'], ['I have a *pencil*.', 'Thing'], ['The *cup* is full.', 'Thing'], ['Look at the *moon*!', 'Thing'],
    ['I lost my *mitten*.', 'Thing'], ['The *apple* is sweet.', 'Thing'], ['We have a new *table*.', 'Thing'], ['The *bus* is late.', 'Thing'],
    ['This *coat* is warm.', 'Thing'], ['I found a *coin*.', 'Thing']
  ],
  P1: [
    ['I have a *dog*.', 'One'], ['A *box* is on the bed.', 'One'], ['The *cat* is asleep.', 'One'], ['I ate one *peach*.', 'One'], ['A *bus* went by.', 'One'],
    ['Moshe has a *dish*.', 'One'], ['I see a *fox*.', 'One'], ['One *bird* sang.', 'One'], ['Take a *cup*.', 'One'], ['A *bench* is in the park.', 'One'],
    ['Here is a *glass*.', 'One'], ['He has a new *hat*.', 'One'], ['I need a *brush*.', 'One'], ['Our *class* is big.', 'One'], ['One *lunch* is left.', 'One'],
    ['I have two *dogs*.', 'Many'], ['The *boxes* are heavy.', 'Many'], ['Three *cats* are asleep.', 'Many'], ['We ate *peaches*.', 'Many'], ['Two *buses* went by.', 'Many'],
    ['Ima washed the *dishes*.', 'Many'], ['I see four *foxes*.', 'Many'], ['The *birds* sang.', 'Many'], ['Take two *cups*.', 'Many'], ['The *benches* are wet.', 'Many'],
    ['The *glasses* are clean.', 'Many'], ['The boys have *hats*.', 'Many'], ['We need *brushes*.', 'Many'], ['All the *classes* went.', 'Many'], ['Two *lunches* are left.', 'Many']
  ],
  P2: [
    ['A *mouse* ran by.', 'One'], ['Two *mice* ran by.', 'Many'], ['My *foot* is cold.', 'One'], ['My *feet* are cold.', 'Many'], ['One *child* sang.', 'One'], ['The *children* sang.', 'Many'],
    ['A *goose* flew over us.', 'One'], ['The *geese* flew over us.', 'Many'], ['I lost a *tooth*.', 'One'], ['Brush your *teeth*.', 'Many'], ['A *man* waved.', 'One'], ['The *men* waved.', 'Many'],
    ['An *ox* pulled the cart.', 'One'], ['Two *oxen* pulled the cart.', 'Many'], ['A *leaf* fell.', 'One'], ['The *leaves* fell.', 'Many'], ['I cut a *loaf*.', 'One'], ['We baked two *loaves*.', 'Many'],
    ['A *wolf* howled.', 'One'], ['The *wolves* howled.', 'Many'], ['Use a *knife*.', 'One'], ['The *knives* are sharp.', 'Many'], ['One *person* came.', 'One'], ['Many *people* came.', 'Many']
  ],
  G1: [
    ['A *flock* of birds flew by.', 'Group'], ['A *bird* sat on the fence.', 'One thing'], ['Our *team* won the game.', 'Group'], ['A *herd* of cows ate.', 'Group'],
    ['The *cow* ate grass.', 'One thing'], ['A *swarm* of bees buzzed.', 'Group'], ['A *bee* buzzed by.', 'One thing'], ['A *pack* of wolves howled.', 'Group'],
    ['The *wolf* howled.', 'One thing'], ['We ate a *bunch* of grapes.', 'Group'], ['I ate one *grape*.', 'One thing'], ['A *school* of fish swam by.', 'Group'],
    ['A *shark* swam by.', 'One thing'], ['My *family* came to visit.', 'Group'], ['My *cousin* came to visit.', 'One thing'], ['A *fleet* of ships sailed.', 'Group'],
    ['A *boat* sailed away.', 'One thing'], ['The *crew* fixed the boat.', 'Group'], ['The *captain* fixed the boat.', 'One thing'], ['He carried a *bundle* of sticks.', 'Group'],
    ['He carried a *stick*.', 'One thing'], ['The *band* played music.', 'Group'], ['The *drummer* played music.', 'One thing'], ['A *litter* of puppies slept.', 'Group'],
    ['A *puppy* slept.', 'One thing']
  ],
  A1: [
    ['The *silent* boy read.', 'What kind'], ['The boy read *silently*.', 'How'], ['Avi is a *quick* runner.', 'What kind'], ['Avi ran *quickly*.', 'How'],
    ['The *careful* driver stopped.', 'What kind'], ['He drove *carefully*.', 'How'], ['It was a *loud* bell.', 'What kind'], ['The bell rang *loudly*.', 'How'],
    ['The *happy* kids played.', 'What kind'], ['The kids played *happily*.', 'How'], ['A *gentle* wind blew.', 'What kind'], ['The wind blew *gently*.', 'How'],
    ['He wrote a *neat* list.', 'What kind'], ['He wrote *neatly*.', 'How'], ['The *sleepy* cat yawned.', 'What kind'], ['The cat yawned *sleepily*.', 'How'],
    ['The *brave* boy jumped.', 'What kind'], ['The boy jumped *bravely*.', 'How'], ['A *soft* song played.', 'What kind'], ['Tzvi sang *softly*.', 'How'],
    ['The *polite* boy said thanks.', 'What kind'], ['He asked *politely*.', 'How'], ['The *sudden* storm came.', 'What kind'], ['The storm came *suddenly*.', 'How'],
    ['A *proud* father smiled.', 'What kind'], ['He smiled *proudly*.', 'How'], ['The *busy* bees worked.', 'What kind'], ['The bees worked *busily*.', 'How']
  ],
  T2: [
    ['Yesterday we *went* to the zoo.', 'Past'], ['We *go* to shul every day.', 'Present'], ['We *will go* to the park.', 'Future'],
    ['I *saw* a rainbow.', 'Past'], ['I *see* my friend every day.', 'Present'], ['I *will see* Zeidy soon.', 'Future'],
    ['Ima *told* us a story.', 'Past'], ['Ima *tells* a story each night.', 'Present'], ['Ima *will tell* us more.', 'Future'],
    ['Dovi *came* home late.', 'Past'], ['Dovi *comes* home at five.', 'Present'], ['Dovi *will come* home soon.', 'Future'],
    ['Tatty *gave* me a book.', 'Past'], ['Tatty *gives* tzedakah every day.', 'Present'], ['Tatty *will give* me a hug.', 'Future'],
    ['We *sat* in the sukkah.', 'Past'], ['We *sit* at the table.', 'Present'], ['We *will sit* in the front.', 'Future'],
    ['Avi *made* a card.', 'Past'], ['Avi *makes* his bed every day.', 'Present'], ['Avi *will make* a cake.', 'Future'],
    ['He *took* the bus.', 'Past'], ['He *takes* the bus to school.', 'Present'], ['He *will take* the train.', 'Future'],
    ['Moshe *said* thank you.', 'Past'], ['Moshe *says* good morning.', 'Present'], ['Moshe *will say* the bracha.', 'Future'],
    ['I *had* a good day.', 'Past'], ['Avi *ran* home.', 'Past'], ['We *ate* lunch.', 'Past']
  ],
  G2: [
    ['Our *team* _ ready.', 'is', 'Team is one group, so: team is.', 'are'], ['The *players* _ ready.', 'are', 'Players means more than one, so: players are.', 'is'],
    ['The *choir* _ singing.', 'is', 'Choir is one group, so: choir is.', 'are'], ['The *singers* _ singing.', 'are', 'Singers means more than one, so: singers are.', 'is'],
    ['The *class* _ quiet.', 'is', 'Class is one group, so: class is.', 'are'], ['The *boys* _ quiet.', 'are', 'Boys means more than one, so: boys are.', 'is'],
    ['The *family* _ at the table.', 'is', 'Family is one group, so: family is.', 'are'], ['My *cousins* _ at the table.', 'are', 'Cousins means more than one, so: cousins are.', 'is'],
    ['The *flock* _ in the field.', 'was', 'Flock is one group, so: flock was.', 'were'], ['The *birds* _ in the field.', 'were', 'Birds means more than one, so: birds were.', 'was'],
    ['The *crowd* _ loud.', 'was', 'Crowd is one group, so: crowd was.', 'were'], ['The *fans* _ loud.', 'were', 'Fans means more than one, so: fans were.', 'was'],
    ['The *herd* _ hungry.', 'was', 'Herd is one group, so: herd was.', 'were'], ['The *cows* _ hungry.', 'were', 'Cows means more than one, so: cows were.', 'was'],
    ['The *band* _ a new song.', 'has', 'Band is one group, so: band has.', 'have'], ['The *drummers* _ a new song.', 'have', 'Drummers means more than one, so: drummers have.', 'has'],
    ['Our *class* _ a pet fish.', 'has', 'Class is one group, so: class has.', 'have'], ['The *boys* _ a pet fish.', 'have', 'Boys means more than one, so: boys have.', 'has'],
    ['The *crew* _ a big boat.', 'has', 'Crew is one group, so: crew has.', 'have'], ['The *sailors* _ a big boat.', 'have', 'Sailors means more than one, so: sailors have.', 'has'],
    ['The *pack* _ a leader.', 'has', 'Pack is one group, so: pack has.', 'have'], ['The *wolves* _ a leader.', 'have', 'Wolves means more than one, so: wolves have.', 'has']
  ],
  A2: [
    ['Tzvi sang _.', 'softly', 'Softly tells how: Tzvi sang softly.', 'soft'], ['A _ song played.', 'soft', 'Soft tells what kind of song.', 'softly'],
    ['Eli stacked the chairs _.', 'neatly', 'Neatly tells how: Eli stacked the chairs neatly.', 'neat'], ['He made a _ pile.', 'neat', 'Neat tells what kind of pile.', 'neatly'],
    ['The _ dog barked.', 'noisy', 'Noisy tells what kind of dog.', 'noisily'], ['The kids played _.', 'noisily', 'Noisily tells how: The kids played noisily.', 'noisy'],
    ['He spoke _.', 'quietly', 'Quietly tells how: He spoke quietly.', 'quiet'], ['It was a _ room.', 'quiet', 'Quiet tells what kind of room.', 'quietly'],
    ['Avi ran _.', 'quickly', 'Quickly tells how: Avi ran quickly.', 'quick'], ['Avi is a _ runner.', 'quick', 'Quick tells what kind of runner.', 'quickly'],
    ['Close the door _.', 'gently', 'Gently tells how: Close the door gently.', 'gentle'], ['A _ wind blew.', 'gentle', 'Gentle tells what kind of wind.', 'gently'],
    ['The boys worked _.', 'happily', 'Happily tells how: The boys worked happily.', 'happy'], ['The _ boys worked.', 'happy', 'Happy tells what kind of boys.', 'happily'],
    ['He drove _.', 'carefully', 'Carefully tells how: He drove carefully.', 'careful'], ['He is a _ driver.', 'careful', 'Careful tells what kind of driver.', 'carefully'],
    ['Moshe answered _.', 'politely', 'Politely tells how: Moshe answered politely.', 'polite'], ['Moshe is a _ boy.', 'polite', 'Polite tells what kind of boy.', 'politely'],
    ['The bell rang _.', 'loudly', 'Loudly tells how: The bell rang loudly.', 'loud'], ['It was a _ bell.', 'loud', 'Loud tells what kind of bell.', 'loudly'],
    ['The baby slept _.', 'peacefully', 'Peacefully tells how: The baby slept peacefully.', 'peaceful'], ['It was a _ night.', 'peaceful', 'Peaceful tells what kind of night.', 'peacefully']
  ],
  J3: [
    ['Chaim works *hard*.', 'Adverb', 'Here hard tells how Chaim works.'], ['The *hard* test was long.', 'Describing', 'Here hard tells what the test was like.'],
    ['Avi runs *fast*.', 'Adverb', 'Here fast tells how Avi runs.'], ['He has a *fast* bike.', 'Describing', 'Here fast tells what the bike is like.'],
    ['We came *early*.', 'Adverb', 'Here early tells when we came.'], ['We took the *early* bus.', 'Describing', 'Here early tells which bus.'],
    ['The bus came *late*.', 'Adverb', 'Here late tells when the bus came.'], ['We had a *late* supper.', 'Describing', 'Here late tells which supper.'],
    ['Please come *inside*.', 'Adverb', 'Here inside tells where to come.'], ['The *inside* of the box is red.', 'Noun', 'Here inside is a thing: the inside.'],
    ['Turn *left* at the shul.', 'Adverb', 'Here left tells where to turn.'], ['Raise your *left* hand.', 'Describing', 'Here left tells which hand.'],
    ['He jumped *high*.', 'Adverb', 'Here high tells how he jumped.'], ['The wall is *high*.', 'Describing', 'Here high tells what the wall is like.'],
    ['Eli reads *well*.', 'Adverb', 'Here well tells how Eli reads.'], ['The *well* is deep.', 'Noun', 'Here well is a thing that holds water.'],
    ['We *swim* in the lake.', 'Verb', 'Here swim is what we do.'], ['We went for a *swim*.', 'Noun', 'Here swim is a thing we went for.'],
    ['It will *rain* soon.', 'Verb', 'Here rain is what the sky will do.'], ['The *rain* stopped.', 'Noun', 'Here rain is a thing that stopped.'],
    ['Tatty *drives* slowly.', 'Verb', 'Here drives is what Tatty does.'], ['Tatty drives *slowly*.', 'Adverb', 'Here slowly tells how Tatty drives.'],
    ['I *answered* quickly.', 'Verb', 'Here answered is what I did.'], ['I answered *quickly*.', 'Adverb', 'Here quickly tells how I answered.'],
    ['The *quick* fox ran.', 'Describing', 'Here quick tells what the fox is like.'], ['Zeidy lives *nearby*.', 'Adverb', 'Here nearby tells where Zeidy lives.'],
    ['We *fixed* the clock.', 'Verb', 'Here fixed is what we did.'], ['The *clock* ticks.', 'Noun', 'Here clock is a thing that ticks.'],
    ['The bird sang *sweetly*.', 'Adverb', 'Here sweetly tells how the bird sang.'], ['The *tall* boy waved.', 'Describing', 'Here tall tells what the boy is like.']
  ],
  B1: [
    ['*Kindness* makes friends.', 'Idea'], ['He showed great *courage*.', 'Idea'], ['We felt great *joy*.', 'Idea'], ['Always tell the *truth*.', 'Idea'],
    ['He has a lot of *patience*.', 'Idea'], ['*Honesty* is important.', 'Idea'], ['Our *friendship* is strong.', 'Idea'], ['Pesach is a time of *freedom*.', 'Idea'],
    ['Shabbos brings *peace*.', 'Idea'], ['He showed *bravery*.', 'Idea'], ['Shlomo HaMelech had great *wisdom*.', 'Idea'], ['I felt *sadness* when he left.', 'Idea'],
    ['He felt *pride* in his work.', 'Idea'], ['Their *happiness* filled the room.', 'Idea'],
    ['The *table* is long.', 'Thing'], ['He lifted the *stone*.', 'Thing'], ['I ate a *sandwich*.', 'Thing'], ['The *window* is open.', 'Thing'],
    ['My *backpack* is heavy.', 'Thing'], ['The *chair* is broken.', 'Thing'], ['I wrote with a *pencil*.', 'Thing'], ['The *lamp* is bright.', 'Thing'],
    ['He found a *shell*.', 'Thing'], ['We built a *tower*.', 'Thing'], ['Tatty bought a *ladder*.', 'Thing'], ['The *kettle* is hot.', 'Thing'],
    ['I wear a *sweater*.', 'Thing'], ['He opened the *gate*.', 'Thing']
  ],
  T3: [
    ['The baby *cried* for Ima.', 'Past'], ['The baby *cries* for Ima.', 'Present'], ['The baby *will cry* for Ima.', 'Future'],
    ['Shmuel *carried* the box.', 'Past'], ['Shmuel *carries* the box.', 'Present'], ['Shmuel *will carry* the box.', 'Future'],
    ['The frog *hopped* away.', 'Past'], ['The frog *hops* away.', 'Present'], ['The frog *will hop* away.', 'Future'],
    ['We *planned* a trip.', 'Past'], ['We *plan* a trip.', 'Present'], ['We *will plan* a trip.', 'Future'],
    ['The kids *hurried* home.', 'Past'], ['The kids *hurry* home.', 'Present'], ['The kids *will hurry* home.', 'Future'],
    ['Eli *tried* his best.', 'Past'], ['Eli *tries* his best.', 'Present'], ['Eli *will try* his best.', 'Future'],
    ['The car *stopped* at the light.', 'Past'], ['The car *stops* at the light.', 'Present'], ['The car *will stop* at the light.', 'Future'],
    ['Mendy *studied* for the test.', 'Past'], ['Mendy *studies* for the test.', 'Present'], ['Mendy *will study* for the test.', 'Future'],
    ['Ari *dropped* his pen.', 'Past'], ['Ari *drops* his pen.', 'Present'], ['Ari *will drop* the ball.', 'Future'],
    ['The bird *flew* south.', 'Past'], ['The bird *flies* south.', 'Present'], ['The bird *will fly* south.', 'Future']
  ],
  N2: [
    ['The *dog* ran home.', 'Noun'], ['The dog *barked* at me.', 'Verb'], ['Moshe *jumped* over the box.', 'Verb'], ['My *hat* is red.', 'Noun'],
    ['We *ate* our lunch.', 'Verb'], ['The *cat* sat down.', 'Noun'], ['Dovid *kicked* the ball.', 'Verb'], ['I see a big *tree*.', 'Noun'],
    ['The baby *slept* all night.', 'Verb'], ['The *cup* is on the table.', 'Noun'], ['Avi *ran* to the bus.', 'Verb'], ['The *bus* is late.', 'Noun'],
    ['Ima *baked* a cake.', 'Verb'], ['We have a new *table*.', 'Noun'], ['The bird *sang* a song.', 'Verb'], ['Tatty *drove* the car.', 'Verb'],
    ['The *car* is clean.', 'Noun'], ['I *read* a story.', 'Verb'], ['The *pencil* is on my desk.', 'Noun'], ['Yossi *swims* every day.', 'Verb'],
    ['Look at the *moon*!', 'Noun'], ['The frog *hopped* away.', 'Verb'], ['My *coat* is blue.', 'Noun'], ['The boys *clapped* their hands.', 'Verb'],
    ['A *bee* is on the flower.', 'Noun'], ['Shmuel *opened* the gate.', 'Verb'], ['The *gate* is open.', 'Noun'], ['We *walked* to shul.', 'Verb'],
    ['The *shul* is near my house.', 'Noun'], ['Zeidy *told* a story.', 'Verb'], ['I have two *apples*.', 'Noun'], ['The kids *laughed* a lot.', 'Verb']
  ],
  N4: [   /* FIND IT (review 1 of gate 2: the lesson's check asks "which word is the action?"): two words of the sentence are the levers, in
     sentence order; he pulls the action word. Items: [sentence, the action word, why, the other word (a naming word)] */
    ["The baby slept in the crib.", "slept", "slept is the action. It tells what the baby did.", "baby"],
    ["Moshe kicked the ball.", "kicked", "kicked is the action. It tells what Moshe did.", "ball"],
    ["The frog jumped into the pond.", "jumped", "jumped is the action. It tells what the frog did.", "frog"],
    ["Ima baked a cake.", "baked", "baked is the action. It tells what Ima did.", "cake"],
    ["The bird sang a song.", "sang", "sang is the action. It tells what the bird did.", "bird"],
    ["Dovid opened the door.", "opened", "opened is the action. It tells what Dovid did.", "door"],
    ["The children laughed together.", "laughed", "laughed is the action. It tells what the children did.", "children"],
    ["We ate our lunch.", "ate", "ate is the action. It tells what we did.", "lunch"],
    ["The cat chased a mouse.", "chased", "chased is the action. It tells what the cat did.", "cat"],
    ["Tatty drove the car.", "drove", "drove is the action. It tells what Tatty did.", "car"],
    ["The rabbit hid under the bush.", "hid", "hid is the action. It tells what the rabbit did.", "rabbit"],
    ["Shmuel found his shoe.", "found", "found is the action. It tells what Shmuel did.", "shoe"],
    ["The horse galloped across the field.", "galloped", "galloped is the action. It tells what the horse did.", "horse"],
    ["Zeidy told a story.", "told", "told is the action. It tells what Zeidy did.", "story"],
    ["The ice melted in the sun.", "melted", "melted is the action. It tells what the ice did.", "ice"],
    ["Eli carried the bag.", "carried", "carried is the action. It tells what Eli did.", "bag"],
    ["The goose swam in the lake.", "swam", "swam is the action. It tells what the goose did.", "goose"],
    ["Avi climbed the tree.", "climbed", "climbed is the action. It tells what Avi did.", "tree"],
    ["The boys clapped their hands.", "clapped", "clapped is the action. It tells what the boys did.", "boys"],
    ["Chaim built a tower.", "built", "built is the action. It tells what Chaim did.", "tower"],
    ["The bee buzzed by my ear.", "buzzed", "buzzed is the action. It tells what the bee did.", "bee"],
    ["Yossi washed the dishes.", "washed", "washed is the action. It tells what Yossi did.", "dishes"],
    ["The puppy chewed my sock.", "chewed", "chewed is the action. It tells what the puppy did.", "puppy"],
    ["We planted seeds.", "planted", "planted is the action. It tells what we did.", "seeds"],
    ["The wind blew the leaves.", "blew", "blew is the action. It tells what the wind did.", "wind"],
    ["Mendy drank his milk.", "drank", "drank is the action. It tells what Mendy did.", "milk"],
    ["The lion roared loudly.", "roared", "roared is the action. It tells what the lion did.", "lion"],
    ["Baruch mailed a letter.", "mailed", "mailed is the action. It tells what Baruch did.", "letter"],
    ["The owl hooted at night.", "hooted", "hooted is the action. It tells what the owl did.", "owl"],
    ["Tzvi hugged his brother.", "hugged", "hugged is the action. It tells what Tzvi did.", "brother"],
    ["The kitten napped on the rug.", "napped", "napped is the action. It tells what the kitten did.", "kitten"],
    ["Reuven caught the ball.", "caught", "caught is the action. It tells what Reuven did.", "ball"]
  ],
  N3: [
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
  T4: [
    ['We *sang* zemiros last Shabbos.', 'Past'], ['We *sing* zemiros every Shabbos.', 'Present'], ['We *will sing* at the wedding.', 'Future'],
    ['Eli *brought* his lunch.', 'Past'], ['Eli *brings* his lunch every day.', 'Present'], ['Eli *will bring* a snack tomorrow.', 'Future'],
    ['I *thought* about the question.', 'Past'], ['I *think* about it a lot.', 'Present'], ['I *will think* it over.', 'Future'],
    ['The tree *grew* very tall.', 'Past'], ['The tree *grows* in the yard.', 'Present'], ['The tree *will grow* in spring.', 'Future'],
    ['Shmuel *wrote* a letter.', 'Past'], ['Shmuel *writes* very neatly.', 'Present'], ['Shmuel *will write* a story.', 'Future'],
    ['The bell *rang* at noon.', 'Past'], ['The bell *rings* every hour.', 'Present'], ['The bell *will ring* soon.', 'Future'],
    ['Tatty *bought* fresh bread.', 'Past'], ['Tatty *buys* challah every Friday.', 'Present'], ['Tatty *will buy* milk later.', 'Future'],
    ['The boys *caught* the ball.', 'Past'], ['The boys *catch* the ball well.', 'Present'], ['The boys *will catch* the train.', 'Future'],
    ['I *found* my lost glove.', 'Past'], ['The snow *fell* all night.', 'Past'], ['I *knew* the answer.', 'Past'],
    ['Mendy *swam* across the pool.', 'Past'], ['Mendy *swims* every morning.', 'Present']
  ]
};
(function () {
  function bank(id) { return function () { return GSW_BANK[id].map(function (d) { return d.slice(); }); }; }
  var L = [   /* the LANG.GRAM rungs in the ladder's teaching order (the GRAM lane of src/SkillFlowData.js); each level drills ONE rung and is named for it */
    { id: 'N1', ch: 'p1', op: 'ppt', skill: 'LANG.GRAM.L01.01', name: 'Naming Words' },
    { id: 'N2', ch: 'p1', op: 'pos2', skill: 'LANG.GRAM.L01.02', name: 'Action Words 1' },
    { id: 'N3', ch: 'p1', op: 'pos2', skill: 'LANG.GRAM.L01.02', name: 'Action Words 2' },
    { id: 'N4', ch: 'p1', op: 'find', skill: 'LANG.GRAM.L01.02', name: 'Action Words 3' },
    { id: 'P1', ch: 'p1', op: 'num', skill: 'LANG.GRAM.L02.01', name: 'One or Many' },
    { id: 'D1', ch: 'p2', op: 'pos3', skill: 'LANG.GRAM.L02.02', name: 'Describing Words 1' },
    { id: 'D2', ch: 'p2', op: 'pos3', skill: 'LANG.GRAM.L02.02', name: 'Describing Words 2' },
    { id: 'T1', ch: 'p2', op: 'time', skill: 'LANG.GRAM.L02.03', name: 'Then and Now' },
    { id: 'P2', ch: 'p3', op: 'num', skill: 'LANG.GRAM.L03.01', name: 'Irregular Plurals' },
    { id: 'G1', ch: 'p3', op: 'grp', skill: 'LANG.GRAM.L03.03', name: 'A Flock of Words 1' },
    { id: 'G2', ch: 'p3', op: 'agr', skill: 'LANG.GRAM.L03.03', name: 'A Flock of Words 2' },
    { id: 'A1', ch: 'p3', op: 'adv', skill: 'LANG.GRAM.L03.05', name: 'How Did He Do It? 1' },
    { id: 'A2', ch: 'p3', op: 'form', skill: 'LANG.GRAM.L03.05', name: 'How Did He Do It? 2' },
    { id: 'T2', ch: 'p3', op: 'time', skill: 'LANG.GRAM.L03.02', name: 'Irregular Past 1' },
    { id: 'F1', ch: 'p3', op: 'fix', skill: 'LANG.GRAM.L03.02', name: 'Irregular Past 2' },
    { id: 'J1', ch: 'p4', op: 'pos3', skill: 'LANG.GRAM.L04.04', name: 'What Job Does It Do? 1' },
    { id: 'J2', ch: 'p4', op: 'pos3', skill: 'LANG.GRAM.L04.04', name: 'What Job Does It Do? 2' },
    { id: 'J3', ch: 'p4', op: 'pos4', skill: 'LANG.GRAM.L04.04', name: 'What Job Does It Do? 3' },
    { id: 'B1', ch: 'p4', op: 'abs', skill: 'LANG.GRAM.L04.05', name: 'Kindness and Courage' },
    { id: 'T3', ch: 'p5', op: 'time', skill: 'LANG.GRAM.L04.06', name: 'Walked, Walk, Will Walk' },
    { id: 'T4', ch: 'p5', op: 'time', skill: 'LANG.GRAM.L04.07', name: 'Sang, Brought, Thought 1' },
    { id: 'F2', ch: 'p5', op: 'fix', skill: 'LANG.GRAM.L04.07', name: 'Sang, Brought, Thought 2' }
  ];
  L.forEach(function (x) { x.items = bank(x.id); });
  var OP = {}; L.forEach(function (x) { OP[x.id] = x.op; });
  GC_GAMES['switch'] = {
    id: 'switch',
    name: 'The Switch Yard',
    subj: 'Writing',   /* LANG is "Writing" on his list (src/DailyPlan.js TDL.NAMES) */
    levels: L,
    chapters: [{ id: 'p1', name: 'The Morning Line' }, { id: 'p2', name: 'The Market Line' }, { id: 'p3', name: 'The Freight Line' }, { id: 'p4', name: 'The Junction' }, { id: 'p5', name: 'The Clock Line' }],
    answer: function (lv, d) { if (!d) return null; if (GSW_PAIR[OP[lv]]) return d[1] && d[3] && d[1] !== d[3] ? String(d[1]) : null; var t = GSW_TRACKS[OP[lv]]; return !t || t.indexOf(d[1]) < 0 ? null : String(d[1]); },
    target: function (grade) { return grade != null && grade <= 3 ? 6000 : grade != null && grade <= 5 ? 5000 : 4000; },
    masters: {},   /* BOTH skills: evidence only (see the top of this file) */
    show: function (lv, d) { var s0 = String(d && d[0] || ''); return s0.replace(/\*/g, '') + ' (' + (/\*/.test(s0) ? s0.replace(/^[^*]*\*([^*]+)\*.*$/, '$1') : String(d && d[1] || '')) + ')'; }   /* the gap map: the sentence and its lit word */
  };
})();
