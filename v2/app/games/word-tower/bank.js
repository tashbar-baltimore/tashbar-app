/* v2/app/games/word-tower/bank.js: THE WORD TOWER (seat GAME6, PROMPT-V6 section 2 step 3.3), the reading game: the item bank and THE JUDGE.
   One level (a floor of the tower) per reading lesson, in skill order, with that lesson's own skill, people and words
   (v2/app/reading/r3-1 .. r6-5). The page never decides right or wrong: it sends TOWERBANK.judge(level, item number, what he tapped)
   and gets the verdict back.
   Item kinds:
     ['pick', text, ask, [right, wrong, wrong], why]  three lanterns; he lights the one that answers
     ['word', text, ask, [right words], why]           he aims the beam at a word in the message (any word in the list is right)
     ['line', text, ask, right sentence, why]           he aims the beam at a sentence of the message
   Two-right test (PROMPT-V6 section 4), done by hand on every item: a pick has one answer the text supports; a 'word' lists every word
   that answers (pressed AND folded both show kneaded); a 'line' has one sentence that proves it, and the others are about something
   else. Level 1 messages keep sentences to 6 words and blocks to 12; Level 3 messages keep sentences to 8 words and blocks to 20 (RULES readability), Level 4 to 30, Level 6 to 40. */
(function () {
  var L = [
    /* Reading Level 1 (r1-1..r1-3, seat RD): GAME6 2026-12-21. Every word he reads is taught by the end of Word Study Level 1 (check-read.js ok(), n = 16.5), a heart word (the, they) or a name; sentences at most 6 words, a message at most 12 words. */
    /* review GAME6-ART-2: the wrong lanterns come from the message in the wrong role, so looks alone do not find the answer */
    { id: 'R1-1', skill: 'RDG.L01.01', lesson: 'reading/r1-1', name: 'Who and what', items: [
      ['word','Dov has a big red bag.','Who has the bag? Tap the name.',['Dov'],'<b>Dov</b> has the bag. Dov is the who.'],
      ['word','Avi pets the cat. The cat naps.','What naps? Tap it.',['cat'],'The <b>cat</b> naps. The cat is the what.'],
      ['pick','Ima has a hot pot.','What does Ima have?',['a hot pot','Ima','has'],'Ima has <b>a hot pot</b>.'],
      ['word','Eli hops on the rug.','What does Eli do? Tap it.',['hops'],'Eli <b>hops</b>. That is what he does.'],
      ['pick','Dov and Eli dig. They make a pit.','Who digs?',['Dov and Eli','a pit','dig'],'<b>Dov and Eli</b> dig.'],
      ['word','The dog runs to Zeidy. He pets it.','Who does the dog run to? Tap the name.',['Zeidy'],'The dog runs to <b>Zeidy</b>.'],
      ['pick','Chaim has a kite. It is up high.','What does Chaim have?',['a kite','Chaim','up high'],'Chaim has <b>a kite</b>.'],
      ['word','Avi gets a fish. He feeds it.','What does Avi get? Tap it.',['fish'],'Avi gets a <b>fish</b>. He feeds it.']
    ] },
    { id: 'R1-2', skill: 'RDG.L01.02', lesson: 'reading/r1-2', name: 'The spot and the time', items: [
      ['word','Avi is in the yard. He digs.','What spot is Avi in? Tap it.',['yard'],'Avi is in the <b>yard</b>. That is the spot.'],
      ['pick','At night, Dov is in bed.','When is it?',['at night','in bed','at the shul'],'It is <b>at night</b>. In bed is the spot.'],
      ['word','The sun is up. Abba runs to shul.','What spot does Abba run to? Tap it.',['shul'],'Abba runs to <b>shul</b>. That is the spot.'],
      ['word','It is time for Mincha. Avi runs.','What time is it? Tap it.',['Mincha'],'It is time for <b>Mincha</b>. That is the time.'],
      ['pick','Zeidy is at home. It is lunch time.','When is it?',['lunch time','at home','night time'],'It is <b>lunch time</b>. At home is the spot.'],
      ['word','Eli naps on the deck.','What spot does Eli nap on? Tap it.',['deck'],'Eli naps on the <b>deck</b>. That is the spot.'],
      ['pick','It is dark now. Dov is at home.','What spot is Dov at?',['home','shul','the yard'],'Dov is at <b>home</b>. Dark tells the time.'],
      ['pick','The sun is up. Avi gets up.','When does Avi get up?',['when the sun is up','when the moon is up','when Ima naps'],'Avi gets up <b>when the sun is up</b>.']
    ] },
    { id: 'R1-3', skill: 'RDG.L01.03', lesson: 'reading/r1-3', name: 'Use the bank words', bank: ['pond', 'duck', 'net', 'fish'], items: [
      ['pick','Avi swims in the ___. It is wet.','Which bank word fits?',['pond','duck','net'],'Avi swims in the <b>pond</b>.'],
      ['pick','A ___ swims in the pond. It quacks.','Which bank word fits?',['duck','net','pond'],'A <b>duck</b> swims in the pond. It quacks.'],
      ['word','Avi has a net. He gets a fish!','What does Avi get? Tap the bank word.',['fish'],'He gets a <b>fish</b>.'],
      ['pick','Avi gets a fish with the ___.','Which bank word fits?',['net','duck','pond'],'Avi gets a fish with the <b>net</b>.'],
      ['pick','Avi lets the ___ swim off.','Which bank word fits?',['fish','net','pond'],'Avi lets the <b>fish</b> swim off. A net can not swim.'],
      ['word','The duck quacks at Zeidy. Zeidy grins.','What quacks at Zeidy? Tap the bank word.',['duck'],'The <b>duck</b> quacks at Zeidy.'],
      ['pick','They sit by the ___. Ducks swim in it.','Which bank word fits?',['pond','fish','net'],'They sit by the <b>pond</b>.'],
      ['pick','Avi waves to the duck. It swims off.','Tap the bank word you see.',['duck','pond','net'],'It says: Avi waves to the <b>duck</b>.']
    ] },
    /* Reading Level 1 Lesson 4 (r1-4, seat RD-BUILD 2026-12-22): first, next, last. Same words rule (rd-read.js), sentences at most 6 words, a message at most 12. */
    { id: 'R1-4', skill: 'RDG.L01.04', lesson: 'reading/r1-4', name: 'First, next, last', items: [
      ['pick','Dov digs a hole. He puts in a seed. It grows.','What comes first?',['Dov digs a hole.','He puts in a seed.','It grows.'],'First, Dov <b>digs a hole</b>. Then the seed.'],
      ['line','Eli gets up. He gets his hat. He runs to shul.','What comes last? Tap it.','He runs to shul.','Last, Eli <b>runs to shul</b>.'],
      ['line','Abba makes a cake. He bakes it. We eat it!','What comes next? Tap it.','He bakes it.','First he makes it. Next, <b>he bakes it</b>.'],
      ['pick','Nachum has rings. Men take them. The dust helps.','What comes last?',['The dust helps.','Men take them.','Nachum has rings.'],'Last, <b>the dust helps</b> the king.'],
      ['word','First, Avi gets a pail. Next, he fills it.','What does Avi do next? Tap it.',['fills'],'Next, Avi <b>fills</b> the pail.'],
      ['line','Zaidy plants a tree. It gets big. We sit in its shade.','What comes first? Tap it.','Zaidy plants a tree.','First, <b>Zaidy plants a tree</b>.'],
      ['pick','The cat naps. A dog barks. The cat runs!','What comes next?',['A dog barks.','The cat runs!','The cat naps.'],'The cat naps. Next, <b>a dog barks</b>. Last, the cat runs.'],
      ['word','First, Chaim gets a kite. Last, it is up high.','Where is the kite last? Tap it.',['up','high'],'Last, the kite is <b>up high</b>.']
    ] },
    /* Reading Level 1 Lesson 5 (r1-5, seat RD-BUILD 2026-12-22): the mitzvah in the story. Same words rule (rd-read.js). */
    { id: 'R1-5', skill: 'RDG.L01.05', lesson: 'reading/r1-5', name: 'The mitzvah they do', items: [
      ['pick','Eli is sick. Dov brings him soup.','What mitzvah does Dov do?',['bikur cholim','tzedakah','Shabbos'],'Eli is sick, and Dov comes: <b>bikur cholim</b>.'],
      ['word','Avi puts a coin in the pushka.','What does Avi put in? Tap it.',['coin'],'A <b>coin</b> in the pushka: that is tzedakah.'],
      ['line','Zaidy is sick. Chaim sits with him. They play.','What does Chaim do for Zaidy? Tap it.','Chaim sits with him.','Chaim <b>sits with him</b>: bikur cholim.'],
      ['pick','Moshe hands cash to a man in need.','What mitzvah is it?',['tzedakah','bikur cholim','Shabbos'],'Cash for a man in need: <b>tzedakah</b>.'],
      ['word','Dovid is sad. His pals come. Now he smiles.','What does Dovid do at the end? Tap it.',['smiles'],'His pals come, and he <b>smiles</b>.'],
      ['pick','Shmuli grabs the snack and runs.','Is it a mitzvah?',['no, it is not good','yes, tzedakah','yes, bikur cholim'],'To grab and run is <b>not good</b>.'],
      ['line','Dov is sick in bed. Eli brings a game. They play.','Who is sick? Tap the line that tells.','Dov is sick in bed.','<b>Dov is sick in bed.</b> Eli comes to see him.'],
      ['word','Naftali brings Eli a snack. Eli is sick.','What does Naftali bring? Tap it.',['snack'],'He brings a <b>snack</b> to a sick pal.']
    ] },
    /* Reading Level 2 Lesson 1 (r2-1, seat RD-BUILD 2026-12-22): who, what, where, when. Words taught by Level 2 spelling Unit 6 (rd-read2.py). */
    { id: 'R2-1', skill: 'RDG.L02.01', lesson: 'reading/r2-1', name: 'Who, what, where, when', items: [
      ['word','It is Erev Shabbos. Shmuli is at home.','Where is Shmuli? Tap it.',['home'],'Shmuli is at <b>home</b>. That is where.'],
      ['pick','At six, it is Shabbos. Shmuli is at home.','When is it Shabbos?',['at six','at home','at lunch'],'<b>At six</b> is when. At home is where.'],
      ['word','Dov helps Abba. They fix the bike.','Who does Dov help? Tap the name.',['Abba'],'Dov helps <b>Abba</b>.'],
      ['line','The sun sets. It is late. Eli runs to shul.','When is it? Tap the line that tells.','It is late.','<b>It is late.</b> That is when.'],
      ['pick','Avi sets the plates. Then he sits.','What does Avi set?',['the plates','a cake','his bike'],'Avi sets <b>the plates</b>.'],
      ['word','Chaim naps on the bus. It is a big bus.','Where does Chaim nap? Tap it.',['bus'],'He naps on the <b>bus</b>.'],
      ['line','Zaidy has a job. He fixes the gate. Then he rests.','What job does Zaidy do? Tap it.','He fixes the gate.','<b>He fixes the gate.</b> That is what he does.'],
      ['pick','At nine, Moshe is in bed. The home is still.','When is Moshe in bed?',['at nine','in bed','at home'],'<b>At nine</b> is when.']
    ] },
    /* Reading Level 2 Lesson 2 (r2-2, seat RD-BUILD 2026-12-22): why did he do it? Words taught by Level 2 spelling Unit 12 (rd-read2.py). */
    { id: 'R2-2', skill: 'RDG.L02.02', lesson: 'reading/r2-2', name: 'Why did he do it?', items: [
      ['word','It is hot, so Dov gets a drink.','Why does Dov get a drink? Tap the word that tells.',['hot'],'The reason: it is <b>hot</b>.'],
      ['pick','Dov has no pals in this class. Avi saves him a seat.','Why does Avi save a seat?',['Dov has no pals.','Dov has a big bag.','Avi is late.'],'The reason: <b>Dov has no pals</b> in this class.'],
      ['line','Zaidy has a cast. Chaim lifts his bag. Zaidy smiles.','Why does Chaim lift the bag? Tap the reason.','Zaidy has a cast.','<b>Zaidy has a cast.</b> He can not lift it.'],
      ['pick','The dog is wet, so Abba gets a rag.','Why does Abba get a rag?',['the dog is wet','the dog is sad','it is late'],'The reason: <b>the dog is wet</b>.'],
      ['line','Eli runs fast. It is late. He has a red hat.','Why does Eli run? Tap the reason.','It is late.','<b>It is late.</b> So he runs.'],
      ['word','“I want him to be glad,” says Avi.','Avi tells why. How does he want Dov to be? Tap it.',['glad'],'Avi wants him to be <b>glad</b>.'],
      ['pick','“I can not lift the box,” says Zaidy. Dov helps him.','Why does Dov help?',['Zaidy can not lift the box.','Dov wants to get a big snack.','The box is wet and it is hot.'],'Zaidy says: <b>“I can not lift the box.”</b>'],
      ['line','Moshe gets a hat. Eli is wet. He hands it to Eli.','Why does Moshe get a hat? Tap the reason.','Eli is wet.','<b>Eli is wet.</b> So Moshe gets him a hat.']
    ] },
    { id: 'R2-3', skill: 'RDG.L02.03', lesson: 'reading/r2-3', name: 'First, next, last', items: [   /* RD-BUILD-2A 2026-12-22 */
      ['line','Eli gets up. He puts on his hat. He runs to shul.','What does Eli do first? Tap it.','Eli gets up.','First: <b>Eli gets up.</b>'],
      ['line','Dov digs a hole. He sets a plant in it. He fills the hole.','What does Dov do last? Tap it.','He fills the hole.','Last: <b>he fills the hole.</b>'],
      ['word','Choni sleeps for 70 years. Then he gets up.','How long does Choni sleep? Tap the word that tells.',['70', 'years'],'He sleeps for <b>70 years</b>.'],
      ['pick','Zaidy gets a pot. He fills it. Then he sets it on the stove.','What does Zaidy do next, after he gets the pot?',['He fills it.','He sets it on the stove.','He gets a cup.'],'Next: <b>he fills it</b>.'],
      ['word','Avi gets a rag. Then he wets it. Last, he rubs the pot.','Which word tells the end? Tap it.',['Last'],'<b>Last</b> tells the end.'],
      ['line','A man sets a tree. Choni sleeps. A man picks a crop.','What comes next, after the man sets the tree? Tap it.','Choni sleeps.','Next: <b>Choni sleeps.</b>'],
      ['pick','First, Shmuli gets the cups. Then he gets the challah. Last, he puts a cloth on it.','What does Shmuli do last?',['He puts a cloth on it.','He gets the cups for Abba.','He gets the challah.'],'Last: <b>he puts a cloth on it</b>.'],
      ['word','When Dov gets up, he sees the sun.','Tap the word that tells when.',['When'],'<b>When</b> Dov gets up: it tells when.']
    ] },
    { id: 'R2-5', skill: 'RDG.L02.05', lesson: 'reading/r2-5', name: 'The lesson of a story', items: [   /* RD-BUILD-2A 2026-12-22 */
      ['pick','Ari has a big bag of grapes. Dov has none. Ari gives him half.','What is the lesson?',['Share with others.','Tell the truth.','Help a man in need.'],'Ari gives half: <b>share with others</b>.'],
      ['line','Gavi wants to tell. Dov says stop. Gavi helps Yossi and tells no one.','Tap what Gavi does at the end.','Gavi helps Yossi and tells no one.','At the end: <b>Gavi helps Yossi and tells no one.</b>'],
      ['word','“Stop,” says Dov. “That is lashon hara.”','What does Dov say first? Tap the word.',['Stop'],'Dov says <b>stop</b>.'],
      ['pick','Avi breaks a cup. “Did you do it?” asks Ima. “Yes,” says Avi. “I did it.”','What is the lesson?',['Tell the truth.','Share with others.','Help a man in need.'],'Avi says yes: <b>tell the truth</b>.'],
      ['line','Dov has a pet cat. Dov is a big baby. Dov sings well.','Which one is lashon hara? Tap it.','Dov is a big baby.','<b>Dov is a big baby</b> is a bad thing about him.'],
      ['word','Gavi helps Yossi. He does not tell anyone.','What does Gavi not do? Tap the word.',['tell'],'He does not <b>tell</b> anyone.'],
      ['pick','Zaidy drops his cane. Shmuli runs to get it for him.','What is the lesson?',['Help a man in need.','Share with others.','Do not say bad things about others.'],'Shmuli gets the cane: <b>help a man in need</b>.'],
      ['line','“Eli is a pest,” says Avi. Dov says stop. Avi turns red.','Which sentence is lashon hara? Tap it.','“Eli is a pest,” says Avi.','<b>Eli is a pest</b> is a bad thing about Eli.']
    ] },
    { id: 'R3-1', skill: 'RDG.L03.01', lesson: 'reading/r3-1', name: 'Who, what, where, when', items: [
      ['word', 'It is the first snow of the winter. Shmuli and Eli look out the window.', 'Tap the word that tells when.', ['winter'], 'It is the first snow of the <b>winter</b>. Winter tells the time of year.'],
      ['word', 'Eli runs into the house. He comes back with a plum.', 'What does Eli bring back? Tap it.', ['plum'], 'He comes back with a <b>plum</b>. House tells where he ran.'],
      ['word', 'Hop sits on the snowman. He is the new nose!', 'Who sits on the snowman? Tap the name.', ['Hop'], '<b>Hop</b> sits on the snowman. Hop is the who.'],
      ['pick', 'After lunch, Abba calls from the door. The boys run in.', 'When does Abba call?', ['after lunch', 'from the door', 'the boys run in'], 'When: <b>after lunch</b>. From the door tells where.'],
      ['pick', 'Shmuli and Eli come back out. They see little paw prints by the snowman.', 'Where are the paw prints?', ['by the snowman', 'in the house', 'on the window'], 'The prints are <b>by the snowman</b>.'],
      ['word', 'Shmuli and Eli jump in the deep snow. Then they make a snowman.', 'Where do they jump? Tap the word.', ['snow'], 'They jump in the deep <b>snow</b>. That tells where.'],
      ['pick', 'Eli sets a black hat on top. Shmuli adds two eyes.', 'What does Eli put on top?', ['a black hat', 'two eyes', 'a purple plum'], 'Eli sets <b>a black hat</b> on top.'],
      ['word', 'On Sunday morning, Abba makes hot cocoa. The boys drink it.', 'Tap the word that tells when.', ['Sunday', 'morning'], 'On <b>Sunday morning</b>. Both words tell when.']
    ] },
    { id: 'R3-2', skill: 'RDG.L03.02', lesson: 'reading/r3-2', name: 'Why did it happen?', items: [
      ['pick', 'Hop smells the cake. He wants a taste. Hop jumps up high!', 'Why does Hop jump?', ['He wants a taste.', 'He is afraid of the big oven.', 'He wants to go to sleep.'], 'He jumps because <b>he wants a taste</b>.'],
      ['pick', 'Hop lands on the cake. Now the cake is flat.', 'Why is the cake flat?', ['Hop lands on it.', 'The oven is much too hot.', 'Zeidy cuts it into pieces.'], 'It is flat because <b>Hop lands on it</b>.'],
      ['line', 'Shmuli makes a tall cake. It is a gift for Zeidy. Hop sits in the flour.', 'Why does Shmuli make it? Tap the sentence.', 'It is a gift for Zeidy.', 'He makes it because <b>it is a gift for Zeidy</b>.'],
      ['pick', 'The stand tips over. The gift is a mess.', 'Why is the gift a mess?', ['The stand tips over.', 'Zeidy opens the door.', 'The cream is white.'], 'It is a mess because <b>the stand tips over</b>.'],
      ['line', 'Abba puts the pan in the oven. The cake must bake a long time. Shmuli waits.', 'Why does Shmuli wait? Tap the sentence.', 'The cake must bake a long time.', 'He waits because <b>the cake must bake a long time</b>.'],
      ['pick', 'The cake is flat. Shmuli holds his head. Oh no!', 'Why does Shmuli hold his head?', ['The cake is flat.', 'He wants to wave hello to Abba.', 'He sees a bird.'], 'He holds his head because <b>the cake is flat</b>.'],
      ['word', 'Hop sits in a sack of flour. Now Hop is all white!', 'Why is Hop white? Tap the word.', ['flour'], 'He sat in <b>flour</b>. That is why he is white.'],
      ['pick', 'Abba just laughs. A flat cake is still sweet.', 'Why does Abba laugh?', ['A flat cake is still sweet.', 'Hop is hungry.', 'The oven is cold.'], 'Abba laughs because <b>a flat cake is still sweet</b>.']
    ] },
    { id: 'R3-3', skill: 'RDG.L03.03', lesson: 'reading/r3-3', name: 'Read the clues', items: [
      ['pick', 'Eli looks at the dark door. He grabs Shmuli\'s arm.', 'How does Eli feel?', ['afraid', 'sleepy', 'hungry'], 'A dark door and a grab: he is <b>afraid</b>.'],
      ['word', 'Inside, it is dark. Zeidy lifts a lamp. They hear maa, maa.', 'A goat is there. Tap the clue word.', ['maa'], '<b>Maa</b> is the sound a goat makes.'],
      ['pick', 'The baby goat is tiny. It is still wet.', 'What do the clues tell you?', ['It was just born.', 'It is very old.', 'It is very big.'], 'Tiny and still wet: <b>it was just born</b>.'],
      ['pick', 'Eli claps his hands. He laughs with Zeidy.', 'How does Eli feel now?', ['happy', 'afraid', 'tired'], 'Claps and laughs: he is <b>happy</b>.'],
      ['word', 'Shmuli\'s tummy rumbles. He runs to the table.', 'He is hungry. Tap a clue word.', ['rumbles', 'table'], 'A tummy that <b>rumbles</b> is hungry, and he runs to the <b>table</b> to eat.'],
      ['pick', 'Zeidy winks. “Come and see the barn!”', 'What does the wink tell you?', ['Zeidy has a happy surprise.', 'Zeidy is very sad.', 'The barn is empty.'], 'A wink means <b>a happy surprise</b>.'],
      ['pick', 'Shmuli wears mittens and a hat. He can see his breath.', 'What is the day like?', ['very cold', 'very hot', 'very dark'], 'You see your breath when it is <b>very cold</b>.'],
      ['word', 'The boys walk on the dirt path. Their shoes are full of mud.', 'The path is wet. Tap the clue word.', ['mud'], '<b>Mud</b> is wet dirt.']
    ] },
    { id: 'R3-4', skill: 'RDG.L03.04', lesson: 'reading/r3-4', name: 'What I think, and why', items: [
      ['pick', 'Eli folds his arms. “I want to eat in the sukkah!” he says.', 'Which reason shows Eli is upset?', ['He folds his arms.', 'He holds a big box over his head.', 'He eats his soup.'], 'Folded arms show he is <b>upset</b>.'],
      ['line', 'Abba knows the rule for rain. The boys look out. Hop sits in a boot.', 'I think Abba is wise. Tap the reason.', 'Abba knows the rule for rain.', 'The reason: <b>Abba knows the rule for rain</b>.'],
      ['pick', 'Shmuli hangs the chain. Eli holds the end.', 'They are a good team. Which reason fits?', ['They work on it together.', 'The chain is red and green.', 'It rains very hard that day.'], 'A team: <b>they work on it together</b>.'],
      ['line', 'The chain is red and green. Eli says the sukkah is the best place. It rains four days later.', 'Tap what Eli thinks.', 'Eli says the sukkah is the best place.', '<b>Best</b> is what Eli thinks. The others are facts.'],
      ['line', 'Abba and the boys run in. They hold a box over their heads. Hop hops.', 'I think they are smart. Tap the reason.', 'They hold a box over their heads.', 'Smart: <b>they hold a box over their heads</b> to stay dry.'],
      ['pick', 'A rainbow shines over the sukkah. The boys run out.', 'I think the boys are glad. Which reason is in the story?', ['They run out.', 'Rainbows are rare.', 'All boys like rain.'], 'The story says <b>they run out</b>.'],
      ['pick', 'Shmuli shares his soup with Hop. Hop licks the bowl.', 'I think Shmuli is kind. Which reason is in the story?', ['He shares his soup with Hop.', 'He wants to keep Hop.', 'Boys are always kind to pets.'], 'The story says <b>he shares his soup with Hop</b>.'],
      ['line', 'A drop lands on Eli\'s kippah. They all laugh. The soup is hot.', 'I think they are happy. Tap the reason.', 'They all laugh.', 'Happy: <b>they all laugh</b>.']
    ] },
    { id: 'R3-5', skill: 'RDG.L03.05', lesson: 'reading/r3-5', name: 'The message', items: [
      ['pick', 'Eli says, “Do not blame Hop yet. We do not know.”', 'What is the message?', ['Do not blame before you know.', 'A tooth can get stuck in jam.', 'Eli talks about Hop.'], 'The lesson for all of us: <b>do not blame before you know</b>.'],
      ['pick', 'Shmuli shares his ball with a new boy. Now they play together.', 'What is the message?', ['Sharing makes friends.', 'A ball is round and red.', 'The new boy is tall.'], 'The lesson: <b>sharing makes friends</b>.'],
      ['pick', 'Dovid works on his letters every day. At last, he writes well.', 'What is the message?', ['Keep trying, and you get better.', 'Letters have lines, and pens have ink.', 'Dovid writes his letters every day.'], 'The lesson: <b>keep trying, and you get better</b>.'],
      ['line', 'Moishe takes the big piece of cake. His brother is sad. Moishe learns to think of others.', 'Tap the line that tells the lesson.', 'Moishe learns to think of others.', 'At the end he learns: <b>think of others</b>.'],
      ['line', 'Shmuli grins. He is glad he did not blame Hop. Hop gets a pat.', 'Tap what Shmuli learns.', 'He is glad he did not blame Hop.', 'He learns: <b>he is glad he did not blame Hop</b>.'],
      ['pick', 'Avi is rude to Chaim. Later he says sorry. Chaim smiles.', 'What is the message?', ['Saying sorry can fix things.', 'Chaim smiles at the very end.', 'Avi talks to Chaim two times.'], 'The lesson: <b>saying sorry can fix things</b>.'],
      ['pick', 'Shmuli did not wait his turn. Avi was sad. Next time, Shmuli waits his turn.', 'Rafi wants to cut in line. What does the message tell him?', ['Wait your turn.', 'Go to the front.', 'Avi was sad.'], 'The message is for all of us, Rafi too: <b>wait your turn</b>.'],
      ['pick', 'Eli helps an old man with his bags. The man thanks him.', 'What is the message?', ['Helping others is good.', 'The old man has a lot of bags.', 'The man thanks Eli for it.'], 'The lesson: <b>helping others is good</b>.']
    ] },
    /* Reading Level 3 Lessons 6-9 (r3-6..r3-9, seat RD-BUILD 2026-12-22): the same stories, people and words as the lessons; sentences at most 8 words, a message at most 20. */
    { id: 'R3-6', skill: 'RDG.L03.06', lesson: 'reading/r3-6', name: 'A word from the words around it', items: [
      ['pick','They run so fast, they are out of breath.','What does out of breath mean?',['they puff and pant','they are sad and cold','they are wet'],'They ran fast, so they <b>puff and pant</b>.'],
      ['word','Pita grazes. He munches the grass.','Grazes means eats grass. Tap the clue word.',['munches'],'He <b>munches</b> the grass: that is grazing.'],
      ['pick','Shmuli is cross. He puts his hands on his hips.','What does cross mean here?',['mad','glad','sleepy'],'Hands on his hips: he is <b>mad</b>.'],
      ['line','Eli calls Zeidy. Zeidy is busy with his plants. He can not stop now.','Busy means a lot to do. Tap the clue sentence.','He can not stop now.','He <b>can not stop now</b>: he is busy.'],
      ['pick','The boys dash back. They run as fast as they can.','What does dash mean?',['run fast','walk slowly','sit down'],'As fast as they can: <b>run fast</b>.'],
      ['word','The bell is loud. Clang, clang! Hop hides.','Loud means a big sound. Tap a clue word.',['Clang','clang'],'<b>Clang, clang!</b> is a big sound.'],
      ['pick','Pita is hungry too. He wants to eat.','What does hungry mean?',['wants to eat','wants to nap','wants to run'],'He <b>wants to eat</b>: he is hungry.'],
      ['pick','Pita gets ___ carrots. One, then one more.','Which word fits?',['two','to','too'],'One and one more: <b>two</b>.']
    ] },
    { id: 'R3-7', skill: 'RDG.L03.07', lesson: 'reading/r3-7', name: 'First, next, finally', items: [
      ['pick','First, they fill the stand. Next, they sit. Finally, they eat.','What do they do finally?',['they eat','they fill the stand','they sit'],'<b>Finally</b> is the end: they eat.'],
      ['word','First, Shmuli and Eli carry an old stand to the street.','Tap the order word.',['First'],'<b>First</b> tells it is the start.'],
      ['line','Abba and Zeidy come. Zeidy calls out. Then the boys run back.','What happens after Zeidy calls out? Tap it.','Then the boys run back.','<b>Then the boys run back.</b> Then means after.'],
      ['pick','Next, they fill the stand with plums and rolls.','What do they do next?',['fill the stand','eat a plum','carry the stand to the street'],'Next, they <b>fill the stand</b>.'],
      ['line','Three boys run by. They do not stop. Shmuli and Eli are sad.','What happens first? Tap it.','Three boys run by.','First, <b>three boys run by</b>.'],
      ['word','After that, Abba and Zeidy come with Pita.','Tap an order word.',['After','that'],'<b>After that</b> tells the order.'],
      ['pick','Soon lots of boys come. Finally, the stand is empty.','Which comes last?',['the stand is empty','lots of boys come','they carry the stand'],'Finally: <b>the stand is empty</b>.'],
      ['line','Eli holds up a plum. He calls out to the boys. No one buys.','What happens last? Tap it.','No one buys.','Last, <b>no one buys</b>.']
    ] },
    { id: 'R3-8', skill: 'RDG.L03.08', lesson: 'reading/r3-8', name: 'Who is like who?', items: [
      ['pick','We are like the fish. The Torah is like the water.','In the mashal, who are we like?',['the fish','the fox','the nets'],'Abba said: we are like <b>the fish</b>.'],
      ['pick','We are like the fish. The Torah is like the water.','What is the water like?',['the Torah','the land','the fox'],'The water is like <b>the Torah</b>.'],
      ['word','A fox sees fish in a river. Come up on the land, he says.','Who calls the fish up? Tap it.',['fox'],'The <b>fox</b> calls them up.'],
      ['line','The fish say no. In the water we can live. On the land we can not.','Why do the fish stay? Tap the line.','In the water we can live.','<b>In the water we can live.</b>'],
      ['pick','Abba tells a story about a fox and fish. It is like us and the Torah.','What is a mashal?',['a story that is like something real','a long story about a fox in a river','a song about fish'],'A mashal is <b>a story that is like something real</b>.'],
      ['pick','Hop calls the toy fish up onto the ship. The ship tips!','In the mashal, who is like Hop?',['the fox','the fish','the water'],'Hop calls the fish up, like <b>the fox</b>.'],
      ['line','The fox sees fish in a river. Here you will be safe from the nets, says the fox. But the fish know better.','Tap the line where the fox tries to trick them.','Here you will be safe from the nets, says the fox.','The fox says they will be safe: <b>a trick</b>.'],
      ['pick','We stay in the Torah, even when it is hard.','What is the lesson of the mashal?',['stay in the Torah','go up on the land with the fox','swim very fast'],'Like fish in water: <b>stay in the Torah</b>.']
    ] },
    { id: 'R3-9', skill: 'RDG.L03.09', lesson: 'reading/r3-9', name: 'Find the clue', items: [
      ['pick','Hop likes to nap in warm, dark spots.','Where would Hop nap?',['in a warm, dark hat','in a cold, wet tub','on a bright, hot lamp'],'Warm and dark: <b>a hat</b>.'],
      ['word','Hop hops to the bench. The hat was on the bench.','Tap the word that is in both clues.',['bench'],'The <b>bench</b>: Hop went there, and so did the hat.'],
      ['line','Shmuli looks in the flour. Eli looks in the rolls. The hat jumps!','Tap the big clue.','The hat jumps!','<b>The hat jumps!</b> A hat can not jump by itself.'],
      ['pick','Shmuli goes to ___ a list for Abba.','Which word fits?',['write','right','ride'],'You <b>write</b> a list.'],
      ['pick','Look in your hat! You are ___, says Abba.','Which word fits?',['right','write','ride'],'You are <b>right</b>: not wrong.'],
      ['word','No Hop in the flour. No Hop in the rolls. No Hop in the pan.','Where did they look first? Tap it.',['flour'],'First, the <b>flour</b>.'],
      ['pick','Then the hat jumps up on his head.','What does the clue tell you?',['Hop is in the hat','the hat is new','Abba is cold'],'A hat jumps when <b>Hop is in it</b>.'],
      ['line','Abba lifts the hat. There is Hop, snug inside. You are right!','Tap the line that solves the mystery.','There is Hop, snug inside.','<b>There is Hop</b>: the mystery is solved.']
    ] },
    { id: 'R4-1', skill: 'RDG.L04.01', lesson: 'reading/r4-1', name: 'Prove it', items: [
      ['line', 'Reuven\'s silo was full of wheat. In the morning, half of it was gone. Reuven frowned.', 'Someone took wheat. Tap the proof.', 'In the morning, half of it was gone.', 'The proof: <b>half of it was gone</b>.'],
      ['line', 'The two men sat in the dark silo. They waited and waited. Slowly they began to doze off.', 'The men got sleepy. Tap the proof.', 'Slowly they began to doze off.', 'To <b>doze off</b> is to fall asleep.'],
      ['line', 'They heard a scratching sound. Reuven lit a candle. There were hundreds of mice!', 'Mice took the wheat. Tap the proof.', 'There were hundreds of mice!', 'The scratch was a clue. The proof: <b>there were hundreds of mice</b>.'],
      ['line', 'The people promised to mend their ways. The wells filled up again. The town was glad.', 'The water came back. Tap the proof.', 'The wells filled up again.', 'The proof: <b>the wells filled up again</b>.'],
      ['pick', 'Reuven\'s wheat was gone again. The door was still locked. Tiny paw prints were on the floor.', 'Something small took the wheat. Which proof is in the story?', ['Tiny paw prints were on the floor.', 'Mice always like to eat wheat.', 'Reuven hoped that it was not a thief.'], 'The proof is a sentence from the story: <b>tiny paw prints were on the floor</b>.'],
      ['line', 'Rabbi Pinchas summoned the mice. He listened to them. Then he spoke to the people.', 'He heard what the mice said. Tap the proof.', 'He listened to them.', 'The proof: <b>he listened to them</b>.'],
      ['pick', 'The people took maaser. The mice never came back.', 'What does the last sentence prove?', ['The promise worked.', 'The mice were very big.', 'The silo was dark and cold.'], 'The mice stayed away, so <b>the promise worked</b>.'],
      ['line', 'Every silo in town had the same plight. Winter was near. The men went home.', 'The whole town had trouble. Tap the proof.', 'Every silo in town had the same plight.', 'A <b>plight</b> is trouble, in every silo.']
    ] },
    { id: 'R4-2', skill: 'RDG.L04.02', lesson: 'reading/r4-2', name: 'Why did he do it?', items: [
      ['pick', 'The young man thought, “If he knows the money is from me, he will feel bad.” So he said he had no money.', 'Why did he say he had no money?', ['So the man would not feel ashamed.', 'He wanted to keep all his money.', 'He did not like the man at all.'], 'He did not want to <b>embarrass</b> him.'],
      ['line', 'The kind man lost all his money. He went to the young man for help. He felt ashamed to ask.', 'Why was it hard for him to ask? Tap the reason.', 'He felt ashamed to ask.', 'It was hard: <b>he felt ashamed to ask</b>.'],
      ['pick', 'A servant put on torn clothes. He sold the man a diamond for only one dinar.', 'Why did the servant wear torn clothes?', ['So he would look like a poor man.', 'Because his own clothes were old.', 'Because it was cold outside.'], 'Torn clothes: he was <b>disguised as a poor man</b>.'],
      ['pick', 'A second servant was dressed as a rich merchant. He paid one thousand dinar for the diamond!', 'Why did he pay so much?', ['To make the man rich again.', 'He really wanted a diamond.', 'He lost a bet with a friend.'], 'The young man sent him: the man was <b>rich again</b>.'],
      ['word', 'A kind, rich man took the orphan home. He gave him food, clothes and a bed.', 'Tap the word that shows his good heart.', ['kind'], 'A <b>kind</b> man: that is why he helped.'],
      ['line', 'The boy grew up. He learned a trade so he could make a living. Soon he was rich.', 'Why did he learn a trade? Tap the reason.', 'He learned a trade so he could make a living.', 'The reason: <b>so he could make a living</b>.'],
      ['pick', 'The man was rich again. He never knew who sent the servants.', 'Why did the young man keep it a secret?', ['To keep the man\'s honor.', 'He wanted a reward later.', 'He forgot to tell him.'], 'He <b>kept the man\'s honor</b>.'],
      ['word', 'The young man was glad. He helped the man who had once helped him.', 'How did the young man feel? Tap the word.', ['glad'], 'He was <b>glad</b>.']
    ] },
    { id: 'R4-3', skill: 'RDG.L04.03', lesson: 'reading/r4-3', name: 'A phrase that means more', items: [
      ['pick', 'Tonight Yehuda has butterflies in his stomach. His hands shake, and he cannot sleep.', 'What does butterflies in his stomach mean?', ['He feels nervous.', 'He ate a bug.', 'He wants a snack.'], 'Shaking hands, no sleep: he is <b>nervous</b>.'],
      ['pick', '“I am all ears,” says Abba. He sits down and looks right at Yehuda.', 'What does I am all ears mean?', ['I am ready to listen.', 'My ears are very big.', 'I cannot hear you.'], 'He sits and looks at him: <b>ready to listen</b>.'],
      ['pick', '“Let\'s hit the books,” says Abba. They read the Mishnah again and again.', 'What does hit the books mean?', ['to study hard', 'to bang on a book', 'to put the books away'], 'They read it again and again: <b>study hard</b>.'],
      ['word', '“That was a piece of cake!” says Yehuda. It is easy now.', 'Tap the word that tells what a piece of cake means.', ['easy'], 'A piece of cake: <b>easy</b>.'],
      ['pick', '“Can you lend a hand?” Ima asks Yehuda.', 'What does lend a hand mean?', ['to help', 'to give your hand away', 'to wave hello'], 'Lend a hand: <b>help</b>.'],
      ['pick', '“Please keep an eye on Moishy while I make tea.” Yehuda sits by his bed and watches him.', 'What does keep an eye on mean?', ['to watch over', 'to put your eye on him', 'to close your eyes'], 'He watches him: <b>watch over</b>.'],
      ['line', 'The siyum is over. Yehuda is on cloud nine. He smiles and smiles.', 'On cloud nine means very happy. Tap the clue.', 'He smiles and smiles.', 'The clue: <b>he smiles and smiles</b>.'],
      ['pick', 'Yehuda learns fast. He finishes the Mishnah before all the other boys. "You are on a roll!" says Abba.', 'What does on a roll mean?', ['doing very well', 'rolling on the floor', 'eating a roll'], 'He learns fast and finishes first: <b>doing very well</b>.']
    ] },
    { id: 'R4-4', skill: 'RDG.L04.04', lesson: 'reading/r4-4', name: 'Infer: what the story does not say', items: [
      ['pick', 'The street is white, and the trees are bare. Binyamin pulls on his boots and his warm hat.', 'What time of year is it?', ['winter', 'summer', 'the first day of fall'], 'Snow, bare trees, a warm hat: <b>winter</b>.'],
      ['word', 'Four boys wait at the bus stop. They stamp their feet and blow on their hands.', 'They are cold. Tap a clue word.', ['stamp', 'blow'], 'They <b>stamp</b> and <b>blow</b> on their hands: cold.'],
      ['word', 'A small boy stands by the pole. He holds a new backpack tight.', 'It is his first day. Tap the clue word.', ['new'], 'A <b>new</b> backpack: a first day.'],
      ['word', 'A small boy stands alone. His lip shakes. He looks up and down the street.', 'He is scared. Tap a clue word.', ['shakes', 'lip', 'alone'], 'Alone, and his lip <b>shakes</b>: scared.'],
      ['pick', '“I am Shaya,” he says in a tiny voice.', 'What does a tiny voice tell you?', ['He is shy.', 'He is angry.', 'He is very loud.'], 'A tiny voice: <b>shy</b>.'],
      ['pick', '“You can sit with me,” says Binyamin. Shaya\'s face lights up.', 'How does Shaya feel now?', ['happy', 'sad', 'angry'], 'His face lights up: <b>happy</b>.'],
      ['line', 'At last the bus comes. The boys cheer and climb on. Binyamin and Shaya sit together.', 'The boys are glad the bus came. Tap the proof.', 'The boys cheer and climb on.', 'They <b>cheer</b>: glad.'],
      ['pick', '“Shaya talked about Binyamin all night,” says his mother. “Thank you for your son.”', 'What can you infer?', ['Shaya was glad Binyamin was kind to him.', 'Shaya did not like the bus ride.', 'Shaya was sick all night long.'], 'He talked about him all night: <b>he was glad</b>.']
    ] },
    { id: 'R4-5', skill: 'RDG.L04.05', lesson: 'reading/r4-5', name: 'The message, with a reason', items: [
      ['pick', '“We can buy ice cream for a year!” Moshe whispers. Avrumi shakes his head. “It is not ours.”', 'What does Avrumi think?', ['The money is not theirs to keep.', 'They should buy ice cream.', 'The wallet is empty.'], 'He says <b>it is not ours</b>.'],
      ['word', 'An old man opens the door. His eyes are red, and he looks upset.', 'He was worried. Tap a clue word.', ['red', 'upset'], 'Red eyes, <b>upset</b>: worried.'],
      ['line', 'Mr. Levy gasps. He looked everywhere for the wallet. The money is for his rent.', 'Why does the wallet matter so much? Tap the reason.', 'The money is for his rent.', 'The reason: <b>the money is for his rent</b>.'],
      ['pick', '“No, thank you,” Avrumi answers. “Returning it is a mitzvah.”', 'Why does Avrumi say no to the ten dollars?', ['He gave it back for the mitzvah.', 'Ten dollars is too little.', 'He does not like Mr. Levy.'], 'He says <b>returning it is a mitzvah</b>.'],
      ['pick', 'Moshe says, “Next time I find something, I will give it back too.”', 'What did Moshe learn?', ['To give back what he finds.', 'To look for wallets in the park.', 'To buy ice cream for a year.'], 'He will <b>give it back too</b>.'],
      ['line', 'Avrumi rings the bell. He hands back the wallet. He did not take one dollar.', 'Which sentence shows he kept none of the money? Tap it.', 'He did not take one dollar.', 'He kept none: <b>he did not take one dollar</b>.'],
      ['pick', 'Avrumi and Moshe find a wallet in the park. They bring it back to Mr. Levy. He needed it for his rent.', 'What is the message?', ['Return what is lost.', 'Keep what you find.', 'Look in the park for wallets.'], 'The message: <b>return what is lost</b>.'],
      ['line', 'Moshe wants to keep the money. Avrumi says that returning it is a mitzvah. They walk to Mr. Levy\'s house.', 'The message is: return what is lost. Tap the reason.', 'Avrumi says that returning it is a mitzvah.', 'The reason: <b>returning it is a mitzvah</b>.']
    ] },
    { id: 'R4-6', skill: 'RDG.L04.06', lesson: 'reading/r4-6', name: 'The steps in order', items: [
      ['pick', 'First, a bee flies to a flower. It sips the sweet nectar with its long tongue.', 'What is the first step?', ['The bee sips nectar from a flower.', 'The bees close the cells.', 'The bees fan the honey.'], '<b>First</b>: it sips nectar.'],
      ['word', 'The bee keeps the nectar in its honey stomach. Then it flies back to the hive.', 'Tap the word that shows the next step.', ['Then'], '<b>Then</b> tells the next step.'],
      ['line', 'The house bees put the nectar into wax cells. They fan the cells with their wings. Now it is honey!', 'Tap the step that dries the nectar.', 'They fan the cells with their wings.', 'Fanning dries it: <b>they fan the cells</b>.'],
      ['pick', 'In the hive, the bee passes the nectar to a house bee, mouth to mouth.', 'What comes right after the bee flies back?', ['It passes the nectar to a house bee.', 'It sips nectar from a flower.', 'It caps the cells with wax.'], 'In the hive: <b>it passes the nectar</b>.'],
      ['word', 'Last, they close each cell with a wax cap. The honey stays good all winter.', 'Tap the word that shows this is the end.', ['Last'], '<b>Last</b> tells the end.'],
      ['line', 'The bees close each cell with wax. A bee flies to a flower. The house bees fan the cells.', 'These steps are mixed up. Tap the step that comes last.', 'The bees close each cell with wax.', 'Last: <b>a wax cap</b> on each cell. The flower is first.'],
      ['word', 'They fan the cells. The water dries up, and the nectar gets thick. Now it is honey!', 'Tap a word that tells what the nectar becomes.', ['thick', 'honey'], 'It gets <b>thick</b>: now it is <b>honey</b>.'],
      ['pick', 'Next, the bee flies back to the hive. First, it sips nectar from a flower. Last, the bees cap the cells.', 'What does the bee do right after it sips nectar?', ['It flies back to the hive.', 'It caps the cells with wax.', 'It sips more nectar.'], '<b>First</b> it sips, <b>next</b> it flies back. The order words tell the order.']
    ] },
    { id: 'R4-7', skill: 'RDG.L04.07', lesson: 'reading/r4-7', name: 'Read a biography card', items: [
      ['pick', 'Rabbi Yisrael Meir Kagan was born in 1838, in a town called Zhetel.', 'When was he born?', ['1838', '1933', '1883'], 'Born <b>1838</b>.'],
      ['word', 'Later he lived in Radin, a small town. His family had a small grocery store there.', 'Tap the town where he lived.', ['Radin'], 'He lived in <b>Radin</b>.'],
      ['pick', 'He made sure every measure was full. No one ever got less than he paid for.', 'What does this show about him?', ['He was honest in business.', 'He did not like the store.', 'He was very rich.'], 'Every measure full: <b>honest</b>.'],
      ['pick', 'When they had enough money for the day, he closed the store. He wanted the other stores to earn too.', 'What does this show about him?', ['He cared about others.', 'He was lazy.', 'He was tired of work.'], 'He let the others earn: <b>he cared</b>.'],
      ['word', 'He saw that people spoke lashon hara. So he wrote a sefer about guarding your tongue.', 'Tap the word that tells what he wrote.', ['sefer'], 'He wrote a <b>sefer</b>.'],
      ['pick', 'The sefer was called Chofetz Chaim. Soon people called him by that name too.', 'Why is he called the Chofetz Chaim?', ['It is the name of his sefer.', 'It was his father\'s name.', 'It was the name of his town.'], 'People called him by <b>his sefer\'s name</b>.'],
      ['line', 'He also wrote the Mishnah Berurah. It is a sefer of halacha. Men and boys learn it every day.', 'Tap what the Mishnah Berurah is about.', 'It is a sefer of halacha.', 'It is <b>a sefer of halacha</b>.'],
      ['pick', 'He led a yeshiva in Radin, and many boys came to learn. He died in 1933.', 'What goes on the died line of his card?', ['1933', '1838', 'Radin'], 'Died <b>1933</b>.']
    ] },
    { id: 'R4-8', skill: 'RDG.L04.08', lesson: 'reading/r4-8', name: 'Sum it up', items: [
      ['pick', 'A fire hurt the Gold family\'s house. Yehuda wanted to raise money for them.', 'What is the problem in the story?', ['The Golds need help after a fire.', 'Yehuda lost his money.', 'The lemonade is too sour.'], 'The problem: <b>the Golds need help</b>.'],
      ['line', 'Yehuda and Binyamin planned a lemonade sale. They made a big sign. They set up a table.', 'Tap the key sentence: their plan.', 'Yehuda and Binyamin planned a lemonade sale.', 'The plan: <b>a lemonade sale</b>. The sign and table are small details.'],
      ['word', 'On the day of the sale, it rained hard. No one wanted cold lemonade.', 'What went wrong? Tap the word.', ['rained'], 'It <b>rained</b> hard.'],
      ['pick', 'Yehuda did not give up. So the boys made hot cocoa instead.', 'What did the boys do about the rain?', ['They sold hot cocoa instead.', 'They went home.', 'They sold more lemonade.'], 'They made <b>hot cocoa</b>.'],
      ['line', 'Then the boys counted the money. They had fifty dollars! They gave it all to the Golds.', 'Tap the sentence that tells how much they raised.', 'They had fifty dollars!', 'They raised <b>fifty dollars</b>.'],
      ['pick', 'A fire hurt the Golds\' house. Yehuda and Binyamin sold hot cocoa in the rain. They gave fifty dollars to the Golds.', 'Which is the best summary?', ['The boys raised money for the Golds in the rain.', 'It rained hard, and the boys made hot cocoa instead.', 'The Golds had a fire in their house.'], 'The main points: <b>they raised money for the Golds, even in the rain</b>.'],
      ['line', 'The boys raised fifty dollars for the Golds. The cups were blue. The sign had a sun on it.', 'Tap the main point a summary keeps.', 'The boys raised fifty dollars for the Golds.', 'The main point: <b>they raised fifty dollars</b>. Cups and signs are small details.'],
      ['pick', 'They gave it all to the Gold family. Mr. Gold thanked them with a big smile.', 'How does the story end?', ['The boys give the money to the Golds.', 'The boys keep the money.', 'The rain never stops.'], 'They <b>give it all</b> to the Golds.']
    ] },
    { id: 'R5-1', skill: 'RDG.L05.01', lesson: 'reading/r5-1', name: 'Match each part of a mashal', items: [
      ['word', 'The king is Hashem. The blind guard is the body. The lame guard is the neshama.', 'The lame guard is like what? Tap it.', ['neshama'], 'The nimshal says: the lame guard is the <b>neshama</b>.'],
      ['pick', 'The king is Hashem. The blind guard is the body.', 'Who is the king like?', ['Hashem', 'the body', 'the guard'], 'The nimshal says: the king is <b>Hashem</b>.'],
      ['pick', 'The blind guard can walk, but he can not see. The body can walk, but it needs the neshama to lead it.', 'Who is the blind guard like?', ['the body', 'the neshama', 'the king'], 'Both can walk but need someone to lead: <b>the body</b>.'],
      ['line', 'The king came back. He put the lame guard on the blind guard. He judged them together.', 'Tap the sentence that tells how he judged them.', 'He judged them together.', 'He judged them <b>together</b>, as one.'],
      ['pick', 'A captain steers the ship. The sailors row it. The captain is the neshama. The sailors are the body.', 'Who are the sailors like?', ['the body', 'the neshama', 'the ship'], 'The nimshal says: the sailors are <b>the body</b>.'],
      ['word', 'A captain steers the ship. The sailors row it. The captain is the neshama.', 'Who is like the neshama? Tap him.', ['captain'], 'The nimshal says: the <b>captain</b> is the neshama.'],
      ['pick', 'A farmer plants seeds and waters them each day. The seeds grow into a big field. A boy who learns each day grows in Torah.', 'In the nimshal, who is like the farmer?', ['the boy', 'the seeds', 'the big field'], 'The farmer works each day, like <b>the boy</b> who learns each day.'],
      ['pick', 'A captain steers the ship. The sailors row it. Without a captain, the ship gets lost.', 'The captain is like the neshama. Why are they alike?', ['Both lead the way.', 'Both row very hard.', 'Both sit on a ship.'], 'The captain leads the ship, and the neshama leads the body: <b>both lead the way</b>.']
    ] },
    { id: 'R5-2', skill: 'RDG.L05.02', lesson: 'reading/r5-2', name: 'The halacha that solves it', items: [
      ['word', 'On Shabbos, a person may not write, even a short note.', 'Tap what a person may not do on Shabbos.', ['write'], 'A person may not <b>write</b> on Shabbos.'],
      ['pick', 'The note was in ink. Avrumi came Friday. Yehuda came on Shabbos.', 'Which halacha solves it?', ['No writing on Shabbos.', 'Wait after meat before milk.', 'Wash before eating bread.'], 'A note and Shabbos: <b>no writing on Shabbos</b>.'],
      ['pick', 'Avrumi came Friday. Yehuda came on Shabbos. No one writes on Shabbos.', 'Who wrote the note?', ['Avrumi', 'Yehuda', 'no one'], 'Yehuda came on Shabbos, so <b>Avrumi</b> wrote it on Friday.'],
      ['line', 'Chaim ate chicken ten minutes ago. Dov ate a bagel. After meat, a person waits before milk.', 'Tap the halacha that solves it.', 'After meat, a person waits before milk.', 'The halacha: <b>wait after meat before milk</b>. So Dov had the ice cream.'],
      ['pick', 'Chaim ate chicken ten minutes ago. Dov ate a bagel.', 'Who could eat the ice cream?', ['Dov', 'Chaim', 'both boys'], 'Chaim must wait after meat: <b>Dov</b>.'],
      ['word', 'A chalk picture is on the sidewalk. Dovi came on Shabbos. Eli came on Sunday.', 'Who could draw it? Tap him.', ['Eli'], 'No drawing on Shabbos, so <b>Eli</b> drew it on Sunday.'],
      ['pick', 'The note was tied with a ___ of string.', 'Which word fits?', ['knot', 'not', 'note'], 'A tie in a string: <b>knot</b>.'],
      ['pick', 'A candle was lit in the kitchen. Shimon came on Shabbos. Rafi came on Friday. No one may light a fire on Shabbos.', 'Who lit the candle?', ['Rafi', 'Shimon', 'both boys'], 'No lighting on Shabbos, so <b>Rafi</b> lit it on Friday.']
    ] },
    { id: 'R5-3', skill: 'RDG.L05.03', lesson: 'reading/r5-3', name: 'Cause and effect', items: [
      ['word', 'Because his steps were buried, Reb Mendel could not get out.', 'Tap the clue word.', ['Because'], '<b>Because</b> links the cause to the effect.'],
      ['line', 'It was a cold night. Reb Mendel could not get out. Snow buried his steps.', 'Why could he not get out? Tap the cause.', 'Snow buried his steps.', 'The cause: <b>snow buried his steps</b>. The cold night did not keep him in.'],
      ['pick', 'The steps were clear, so Reb Mendel walked to shul.', 'What is the effect?', ['He walked to shul.', 'The steps were clear.', 'It snowed all night.'], 'What happened: <b>he walked to shul</b>.'],
      ['pick', 'Reb Mendel came, so there were ten men, so Yossi said Kaddish.', 'What caused the minyan?', ['Reb Mendel came.', 'Yossi said Kaddish.', 'The sun went down.'], 'Follow it back: <b>Reb Mendel came</b>.'],
      ['word', 'The milk was left out, so it went sour.', 'Tap the word that tells the effect.', ['sour'], 'The effect: it went <b>sour</b>.'],
      ['line', 'Dovi studied each night. He knew every answer. He smiled at the test.', 'Tap the cause of knowing every answer.', 'Dovi studied each night.', 'The cause: <b>he studied each night</b>.'],
      ['pick', 'Since the path was icy, Yossi walked slowly to shul.', 'Why did Yossi walk slowly?', ['The path was icy.', 'He was late for shul.', 'He walked to shul.'], '<b>Since</b> tells the cause: <b>the path was icy</b>.'],
      ['pick', 'The snow buried the steps. So Yossi shoveled them. So Reb Mendel got to shul. So there was a minyan.', 'Follow it back. How did Yossi help make the minyan?', ['He shoveled the steps.', 'He counted to ten men.', 'He walked Reb Mendel home.'], 'Minyan, back to Reb Mendel, back to: <b>he shoveled the steps</b>.']
    ] },
    { id: 'R5-4', skill: 'RDG.L05.04', lesson: 'reading/r5-4', name: 'Compare two stories', items: [
      ['word', 'In both stories, a boy helps an old man.', 'Tap the word that tells what is the same.', ['both'], '<b>Both</b> tells what is the same.'],
      ['word', 'Reb Mendel needed a path, but Reb Zalman needed bread.', 'Tap the clue word for a difference.', ['but'], '<b>But</b>: a difference comes next.'],
      ['pick', 'Tenth Man: Tzvi Hirsch clears the snow. Last Challah: Tzvi Hirsch gives a challah.', 'What is the same?', ['the boy who helps', 'what he gives', 'the place'], 'In both: <b>the boy who helps</b>.'],
      ['pick', 'Tenth Man: Tzvi Hirsch clears the snow. Last Challah: Tzvi Hirsch gives a challah.', 'What is different?', ['what he gives', 'the boy who helps', 'that he helps'], 'Work in one, bread in the other: <b>what he gives</b>.'],
      ['line', 'Story 1 happens in the snow. Story 2 happens in a bakery. In both, a man is alone.', 'Tap the sentence that tells what is the same.', 'In both, a man is alone.', 'The same: <b>in both, a man is alone</b>.'],
      ['pick', 'Both Reb Mendel ___ Reb Zalman are old.', 'Which word fits?', ['and', 'but', 'or'], 'Both ... <b>and</b>: the same for two people.'],
      ['pick', 'Tenth Man: Tzvi Hirsch clears the snow for Reb Mendel. Last Challah: Tzvi Hirsch gives his challah to Reb Zalman.', 'The events are different. Which lesson is the same?', ['Help someone in need.', 'Clear snow in winter.', 'Always buy challah early.'], 'Snow in one, bread in the other, but the same lesson: <b>help someone in need</b>.'],
      ['line', 'In both stories, Tzvi Hirsch helps an old man. Reb Mendel needs a path, but Reb Zalman needs bread. Both men smile at the end.', 'Tap the sentence that tells a difference.', 'Reb Mendel needs a path, but Reb Zalman needs bread.', '<b>But</b> shows the difference: a path or bread.']
    ] },
    { id: 'R5-5', skill: 'RDG.L05.05', lesson: 'reading/r5-5', name: 'Steps and compare', items: [
      ['word', 'First, bees make wax. Next, they chew it.', 'Tap the order word for step 2.', ['Next'], '<b>Next</b>: step 2.'],
      ['word', 'Paper wasps build cells too. But they do not make wax.', 'Tap the word that starts a difference.', ['But'], '<b>But</b>: a difference comes next.'],
      ['line', 'Bees chew the wax soft. Bees make wax. Bees press the wax into cells.', 'Tap the step that comes first.', 'Bees make wax.', 'First: <b>bees make wax</b>. Then they chew it and press it.'],
      ['pick', 'Bees use wax, but wasps use paper.', 'What is different?', ['what they build with', 'that they build cells', 'the six sides'], 'Wax or paper: <b>what they build with</b>.'],
      ['line', 'Bees make honey. Both nests have six-sided cells. Wasps chew wood.', 'Tap the sentence that tells what is the same.', 'Both nests have six-sided cells.', '<b>Both</b>: six-sided cells.'],
      ['pick', '___ bees, wasps make no honey.', 'Which word fits?', ['Unlike', 'Like', 'First'], 'A difference: <b>unlike</b>.'],
      ['pick', 'First, wasps chew bits of wood. Next, they mix it into paper. Then they build their cells.', 'Does this text tell steps, or compare?', ['steps in order', 'same and different', 'a story problem'], 'First, next, then: <b>steps in order</b>.'],
      ['pick', 'Both bees and wasps build six-sided cells. But bees use wax. Unlike bees, wasps use paper.', 'Does this text tell steps, or compare?', ['same and different', 'steps in order', 'how bees make honey'], 'Both, but, unlike: <b>same and different</b>.']
    ] },
    { id: 'R5-6', skill: 'RDG.L05.06', lesson: 'reading/r5-6', name: 'Summarize in 5 steps', items: [
      ['word', 'Dovid wanted the sukkah to stay up.', 'Tap the word for step 2.', ['wanted'], '<b>Wanted</b>: what he wants.'],
      ['word', 'But big winds came at night.', 'Tap the word that starts the problem.', ['But'], '<b>But</b>: the problem step.'],
      ['word', 'So Dovid built a wind alarm.', 'Tap the word that starts step 4.', ['So'], '<b>So</b>: what he did about it.'],
      ['line', 'Dovid wanted the sukkah up. Then it stayed up. The walls were cloth.', 'Tap the small detail a summary leaves out.', 'The walls were cloth.', 'A summary leaves out <b>small details</b>.'],
      ['pick', 'Dovid wanted the sukkah up. So he built an alarm. Then the sukkah stayed up.', 'Which point is missing?', ['But: winds came at night.', 'So: he built an alarm.', 'Then: the sukkah stayed up.'], 'The problem is missing: <b>But</b> winds came at night.'],
      ['pick', 'Reb Zalman wanted challah. But none were left. Then he smiled.', 'Which point is missing?', ['So: Tzvi Hirsch gave his own.', 'But: none were left.', 'Somebody: Reb Zalman.'], '<b>So</b> is missing: what Tzvi Hirsch did.'],
      ['pick', 'Yehuda wanted to bake challah for Shabbos. But the oven broke. So he baked it at Zeidy\'s house. Then the family ate it on Shabbos.', 'Which is the So step?', ['He baked it at Zeidy\'s house.', 'The oven broke.', 'The family ate it on Shabbos.'], '<b>So</b>: what he did about it. He baked it at Zeidy\'s house.'],
      ['line', 'Eli wanted a seat at the siyum. The hall was full. Rafi gave Eli his seat. Eli heard every word.', 'Tap the But step: the problem.', 'The hall was full.', 'The problem: <b>the hall was full</b>.']
    ] },
    { id: 'R5-7', skill: 'RDG.L05.07', lesson: 'reading/r5-7', name: 'The message', items: [
      ['line', 'The boys slept under a ledge. A drone saw the arrow. When you are lost, stop and think.', 'Tap the message, not an event.', 'When you are lost, stop and think.', 'It teaches: <b>when you are lost, stop and think</b>.'],
      ['pick', 'Shimon is lost in a big store. He wants to run and look for Abba. Then he remembers the lesson of the hike.', 'What should Shimon do?', ['Stop and think.', 'Run and look.', 'Run out the door.'], 'The lesson of the hike: <b>stop and think</b>.'],
      ['pick', 'They stayed in one place. They built an arrow. A ranger found them.', 'What is the message?', ['Stop and think when you are lost.', 'A ranger has a dog.', 'Rain is cold.'], 'What they did teaches: <b>stop and think when you are lost</b>.'],
      ['pick', 'Avi\'s cap was red. The boys built a stone arrow on the rock. It was a camp hike.', 'Which act shows they stopped and thought?', ['They built a stone arrow.', 'Avi wore a red cap.', 'They went on a camp hike.'], 'A plan: <b>they built a stone arrow</b>.'],
      ['line', 'His cap was red. They did not run off. It rained all night.', 'Tap the act that shows the message.', 'They did not run off.', 'Calm: <b>they did not run off</b>.'],
      ['pick', 'Moishe would not share his blocks. Soon no one played with him. The next day he shared, and the boys came back.', 'What lesson does this story teach?', ['Share, and friends will come.', 'Blocks are fun to play with.', 'The boys came back the next day.'], 'The lesson: <b>share, and friends will come</b>.'],
      ['pick', 'Reb Zalman had no challah for Shabbos. Tzvi Hirsch gave him his own challah.', 'What is the message?', ['Help a neighbor in need.', 'Challah is for Shabbos.', 'Reb Zalman smiled.'], 'It teaches: <b>help a neighbor in need</b>.'],
      ['line', 'Rafi spilled the juice. He did not hide it. He told Ima, and she thanked him. Telling the truth is always right.', 'Tap the sentence that gives the message.', 'Telling the truth is always right.', 'The message is often said at the end: <b>telling the truth is always right</b>.']
    ] },
    { id: 'R6-1', skill: 'RDG.L06.01', lesson: 'reading/r6-1', name: 'Clues to a new word', items: [
      ['word', 'Tzvi Hirsch kneaded the dough. He pressed it and folded it until it was smooth and soft.', 'Kneaded means pressed and folded. Tap a clue word.', ['pressed', 'folded'], 'He <b>pressed</b> and <b>folded</b> it: that is kneading.'],
      ['pick', 'Preheat the oven before you put in the challah.', 'What does preheat mean?', ['to heat it before', 'to heat it again and again', 'to not heat it'], 'Pre means before: <b>heat it before</b>.'],
      ['pick', 'The bakery was silent. No one made a sound.', 'What does silent mean?', ['very quiet', 'very cold and dark', 'very busy'], 'No one made a sound: <b>very quiet</b>.'],
      ['word', 'The street was deserted. Nobody was outside at all.', 'Tap the clue to deserted.', ['Nobody'], '<b>Nobody</b> was outside: deserted means empty.'],
      ['pick', 'Prewash the pan, then cook in it.', 'What does prewash mean?', ['to wash it before', 'to wash it again', 'to not wash it'], 'Pre means before: <b>wash it before</b>.'],
      ['word', 'The challah came out golden, the color of honey.', 'Tap a clue to golden.', ['honey', 'color'], 'The <b>color</b> of <b>honey</b>: golden is a deep yellow.'],
      ['line', 'The bakery was frantic before Shabbos. Men rushed in and out, shouting orders. The challah smelled sweet.', 'Frantic means wild and rushed. Tap the clue sentence.', 'Men rushed in and out, shouting orders.', 'The clue is in the next sentence: <b>men rushed in and out</b>.'],
      ['pick', 'He was exhausted after the long night, so he lay down at once.', 'What does exhausted mean?', ['very tired', 'very hungry', 'very happy'], 'A long night, then he lay down: <b>very tired</b>.']
    ] },
    { id: 'R6-2', skill: 'RDG.L06.02', lesson: 'reading/r6-2', name: 'What he wants, what is in the way', items: [
      ['pick', 'Binyamin wanted to beat Zeidy at chess. But Zeidy was the best player in the shul.', 'What stands in his way?', ['Zeidy is a strong player.', 'Binyamin wants to win.', 'The game is chess.'], 'In his way: <b>Zeidy is a strong player</b>.'],
      ['pick', 'Binyamin was afraid he would lose again.', 'Is this obstacle inside him or outside him?', ['inside him', 'outside him', 'it is not an obstacle'], 'A fear is <b>inside him</b>.'],
      ['pick', 'Avrumi wanted to finish his book. Then the power went out.', 'Is this obstacle inside him or outside him?', ['outside him', 'inside him', 'it is not an obstacle'], 'The dark room is <b>outside him</b>.'],
      ['word', 'Chaim wanted to join the game, but he felt too shy to ask.', 'Tap the word that shows the inside obstacle.', ['shy'], 'He felt too <b>shy</b>: that is inside him.'],
      ['pick', 'It was impossible to read in the dark.', 'What does impossible mean?', ['not possible', 'possible again', 'possible before'], 'Im means not: <b>not possible</b>.'],
      ['pick', 'Yehuda was impatient. He kept looking at the clock.', 'What does impatient mean?', ['not patient', 'very patient', 'patient again'], 'Im means not: <b>not patient</b>.'],
      ['line', 'Yehuda wanted a seat on the bus. Every seat was taken. He stood the whole way home.', 'Tap the obstacle.', 'Every seat was taken.', 'In his way: <b>every seat was taken</b>.'],
      ['pick', 'Shimon wanted to finish his project by Friday. But his little brother kept spilling the glue. Shimon kept trying.', 'What is the story problem?', ['He wants to finish, but the glue keeps spilling.', 'His little brother wants to help with the glue.', 'Shimon wants to finish his project by Friday.'], 'A problem is what he wants and what is in his way: <b>he wants to finish, but the glue keeps spilling</b>.']
    ] },
    { id: 'R6-3', skill: 'RDG.L06.03', lesson: 'reading/r6-3', name: 'Ways to begin', items: [
      ['pick', '“Run, Avrumi, run!” called the coach from the gate.', 'Which kind of beginning is it?', ['someone talking', 'an action', 'a question'], 'The coach calls out: <b>someone talking</b>.'],
      ['pick', 'Have you ever lost something you really needed?', 'Which kind of beginning is it?', ['a question', 'an action', 'someone talking'], 'It asks the reader: <b>a question</b>.'],
      ['pick', 'Avrumi grabbed his coat and raced out the door.', 'Which kind of beginning is it?', ['an action', 'a question', 'someone talking'], 'He grabs and races: <b>an action</b>.'],
      ['pick', '“Fire drill! Everyone out!” Rabbi Katz ___ over the noise of the whole class.', 'Which word fits?', ['shouted', 'whispered', 'asked'], 'Over the noise: <b>shouted</b>.'],
      ['pick', 'Avrumi ___ the word, so no one else could hear it.', 'Which word fits?', ['whispered', 'shouted', 'yelled'], 'So no one could hear: <b>whispered</b>.'],
      ['pick', '“Where is my spelling book?” he ___ his brother.', 'Which word fits?', ['asked', 'told', 'answered'], 'It is a question: <b>asked</b>.'],
      ['line', 'The hall was quiet. Avrumi stepped up to the microphone. Would he remember the word?', 'Tap the question that pulls you in.', 'Would he remember the word?', 'The question: <b>would he remember the word?</b>'],
      ['pick', 'Avrumi was a boy who liked spelling. He lived on Elm Street. He had two older brothers.', 'This start is slow. Which new first line is an action?', ['Avrumi raced to the stage.', 'Avrumi had two older brothers.', 'Avrumi lived on Elm Street.'], 'An action pulls you in: <b>Avrumi raced to the stage</b>.']
    ] },
    { id: 'R6-4', skill: 'RDG.L06.04', lesson: 'reading/r6-4', name: 'Show, don\'t tell', items: [
      ['pick', 'Dovi had to read in front of the class. He was very nervous.', 'Which line would show it, not tell it?', ['His hands shook as he held the paper.', 'He was very, very nervous on that day.', 'He felt bad about it.'], 'You <b>see</b> his hands shake.'],
      ['pick', 'His hands shook as he held the paper.', 'What does it show?', ['He was nervous.', 'He was sleepy.', 'He was hungry.'], 'Shaking hands show <b>he was nervous</b>.'],
      ['pick', 'He left the door open. He was careless.', 'What does careless mean?', ['without care', 'full of care', 'care again'], 'Less means without: <b>without care</b>.'],
      ['pick', 'Chaim was hopeful about the game.', 'What does hopeful mean?', ['full of hope', 'without any hope at all', 'hope before'], 'Ful means full of: <b>full of hope</b>.'],
      ['word', 'Shmuli wiped his forehead and puffed. The steps were clear at last.', 'He worked hard. Tap what his body did.', ['wiped', 'puffed'], 'He <b>wiped</b> his forehead and <b>puffed</b>: you see the hard work.'],
      ['line', 'Avi tiptoed so Zeidy could sleep. He held the door for an old man. Avi was kind.', 'Tap the line that only tells.', 'Avi was kind.', '<b>Avi was kind</b> only tells. The others show it.'],
      ['pick', 'Dovid was fearless on the high bridge.', 'What does fearless mean?', ['without fear', 'full of fear', 'fear again'], 'Less means without: <b>without fear</b>.'],
      ['line', 'Avi was happy. He laughed and spun in a circle. The sun was out.', 'Tap the line that shows, not tells.', 'He laughed and spun in a circle.', 'You <b>see</b> him laugh and spin.']
    ] },
    { id: 'R6-5', skill: 'RDG.L06.05', lesson: 'reading/r6-5', name: 'Facts behind the story', items: [
      ['pick', 'Story: Shmuli sprinkled salt, and the ice melted.', 'Which fact explains it?', ['Salt water freezes at a lower temperature.', 'Salt is white and grainy.', 'Ice is very slippery.'], 'Salt water must get colder to freeze, so <b>the ice melts</b>.'],
      ['pick', 'Story: The puddle froze in the night.', 'Which fact explains it?', ['It got colder than 32 degrees.', 'Puddles are wet and very muddy after rain.', 'The night is dark.'], 'Below <b>32 degrees</b>, water turns to ice.'],
      ['line', 'Shmuli tiptoed to the stove. Water boils at 212 degrees. Zeidy smiled at the chess board.', 'Tap the true fact you can check.', 'Water boils at 212 degrees.', 'A fact you can check: <b>water boils at 212 degrees</b>.'],
      ['word', 'Sand does not melt ice. It gives shoes something rough to grip.', 'Why spread sand? Tap the word.', ['grip', 'rough'], 'Sand is <b>rough</b>, so shoes can <b>grip</b>.'],
      ['pick', 'Story: The challah dough rose high in the bowl.', 'Which fact explains it?', ['Yeast makes gas that puffs up dough.', 'Challah is for Shabbos and Yom Tov.', 'Bakers wake up early.'], 'Gas puffs it up: <b>yeast</b>.'],
      ['pick', 'The salt dissolves in the water. Soon you cannot see it.', 'What does dissolve mean?', ['to mix in until you cannot see it', 'to sink to the bottom of the cup and stay there', 'to float on top'], 'You cannot see it: <b>it mixes in</b>.'],
      ['line', 'Plain water freezes at 32 degrees. Salt water must get colder to freeze. Trucks spray the roads.', 'Tap the fact that explains why salt melts ice.', 'Salt water must get colder to freeze.', 'That is why: <b>salt water must get colder to freeze</b>.'],
      ['pick', '# Story\nShmuli breathed out, and a little cloud came from his mouth.\n# True page\nYour breath is warm and wet. In cold air, the water in it turns to tiny drops.', 'What does the true page tell you?', ['why he saw a cloud', 'where Shmuli was going', 'how Shmuli felt'], 'The facts behind the story: <b>why he saw a cloud</b>.']
    ] },
    { id: 'R6-6', skill: 'RDG.L06.06', lesson: 'reading/r6-6', name: 'Clue words', items: [
      ['word', 'Still, the siddur had vanished. It was gone, and no one knew where.', 'Tap the clue word for vanished.', ['gone'], 'It was <b>gone</b>: vanished means gone.'],
      ['pick', 'The box was crammed with hats and gloves. Not one more thing could fit.', 'What does crammed mean?', ['packed very full', 'empty', 'very old'], 'Not one more thing could fit: <b>packed very full</b>.'],
      ['pick', 'This siddur was pristine, not torn or worn at all.', 'What does pristine mean?', ['like new', 'torn', 'blue'], 'Not torn or worn: <b>like new</b>.'],
      ['line', 'Eli felt dejected. He sat on the bench with his head down. Then the bus came.', 'Dejected means sad. Tap the clue sentence that shows it best.', 'He sat on the bench with his head down.', 'His head was down: <b>sad</b>.'],
      ['word', 'The bench was sturdy. Ten boys sat on it, and it did not even creak.', 'Sturdy means strong. Tap the number that is a clue.', ['Ten'], '<b>Ten</b> boys, and no creak: strong.'],
      ['pick', 'Reb Hillel was weary. He yawned and rubbed his eyes.', 'What does weary mean?', ['tired', 'angry', 'hungry'], 'He yawned: <b>tired</b>.'],
      ['line', 'Moshe was famished. He ate three sandwiches and a bowl of soup. Then he smiled.', 'Famished means very hungry. Tap the clue sentence.', 'He ate three sandwiches and a bowl of soup.', 'He ate a lot: <b>very hungry</b>.'],
      ['pick', 'Avi was drenched after the storm. Water dripped from his hat and coat.', 'Put each meaning back in the sentence. Which one makes sense?', ['Avi was very wet after the storm.', 'Avi was very dry after the storm.', 'Avi was very happy after the storm.'], 'Water dripped from him: <b>very wet</b> makes sense.']
    ] },
    { id: 'R7-1', skill: 'RDG.L07.01', lesson: 'reading/r7-1', name: 'Port means carry', items: [
      ['pick', 'The porter lifted the boxes onto the van.', 'What does porter mean?', ['a person who carries things', 'a person who drives the big van', 'a box for heavy things'], 'He lifted the boxes: <b>a person who carries things</b>.'],
      ['pick', 'The shtender is portable. One boy can take it anywhere.', 'What does portable mean?', ['easy to carry', 'too heavy to move', 'made of glass'], 'One boy can take it anywhere: <b>easy to carry</b>.'],
      ['word', 'Ships export oranges. They carry them out to other lands.', 'Tap a clue to export.', ['out'], 'They carry them <b>out</b>: ex means out.'],
      ['pick', 'The shop imports esrogim from far away.', 'What does import mean?', ['to bring in', 'to send out', 'to grow'], 'Im means in: <b>to bring in</b>.'],
      ['word', 'The ship will export the wheat. Each family gets a portion of the bread.', 'Tap the word where port means carry.', ['export'], 'Carry out: <b>export</b>. A portion is a part.'],
      ['word', 'A van will transport the boxes across the street.', 'Tap the word that tells which way they go.', ['across'], 'Trans means <b>across</b>: carry across.'],
      ['pick', 'Zeidy hung a portrait of his father on the wall. It shows his kind face and his long beard.', 'Does port mean carry in portrait?', ['No. It is a picture of a person.', 'Yes. You carry a portrait.', 'Yes. Every port word means carry.'], 'Carry does not fit: <b>a portrait is a picture of a person</b>.'],
      ['pick', 'The king wanted to deport the Jews from Spain. He sent them away, out of the land.', 'De means away. What does deport mean?', ['to send away', 'to bring in', 'to keep safe'], 'De is away, port is carry: <b>to send away</b>.']
    ] },
    { id: 'R7-2', skill: 'RDG.L07.02', lesson: 'reading/r7-2', name: 'How a character changes', items: [
      ['word', 'Binyamin dragged his feet and sighed. He did not want to help.', 'Tap a clue that he did not want to.', ['dragged', 'sighed'], 'He <b>dragged</b> his feet and <b>sighed</b>.'],
      ['pick', 'He dropped the box with a thud.', 'What is he like here?', ['careless', 'gentle', 'thoughtful'], 'A box dropped with a thud: <b>careless</b>.'],
      ['line', 'Then he held his great-zeidy\'s old Chumash. His hands were very still. After that, he set every box down gently.', 'Tap the sentence that shows the change.', 'After that, he set every box down gently.', 'Before: a thud. After: <b>gently</b>.'],
      ['pick', 'Binyamin dropped the boxes with a thud. Then he held his great-zeidy\'s old Chumash. After that, he set every box down gently.', 'What changed how Binyamin moved the boxes?', ['the old Chumash he held', 'the boxes being too heavy', 'the loud thud'], 'He held <b>his great-zeidy\'s old Chumash</b>.'],
      ['pick', 'Shloimy tapped his foot and looked at the clock again and again.', 'Which word fits him?', ['impatient', 'careful', 'sleepy'], 'Tapping, looking at the clock: <b>impatient</b>.'],
      ['line', 'At first, Rafi was rude to the new boy. The sky grew dark. By the end, Rafi saved him a seat.', 'Tap the sentence that shows how Rafi changed.', 'By the end, Rafi saved him a seat.', 'Rude, then kind: <b>he saved him a seat</b>. The sky is not a change in Rafi.'],
      ['word', 'At first Gedalya would not share. After his friend fell, he gave him his snack.', 'Tap the word that starts the change.', ['After'], '<b>After</b> his friend fell, he shared.'],
      ['pick', 'At the start, Moishe would not lend his pens. At the end, he gave his best pen to Shimon.', 'Compare the start and the end. How did Moishe change?', ['He learned to share.', 'He lost his pens.', 'He bought a new pen.'], 'Would not lend, then gave: <b>he learned to share</b>.']
    ] },
    { id: 'R7-3', skill: 'RDG.L07.03', lesson: 'reading/r7-3', name: 'Read a play', items: [
      ['pick', 'BINYAMIN: (holding the Chumash close) I will be careful.', 'Who speaks?', ['Binyamin', 'Reb Shimon', 'Avi'], 'The name before the words: <b>BINYAMIN</b>.'],
      ['pick', 'AVI: (tugging at his sleeve) Can I help too?', 'What does Avi say aloud?', ['Can I help too?', 'tugging at his sleeve', 'AVI'], 'Only the words <b>after the brackets</b> are said.'],
      ['pick', 'REB SHIMON: (lifting the box) This one is heavy.', 'What does Reb Shimon do?', ['lifts the box', 'says it is heavy', 'reads the play'], 'The brackets tell what he does: <b>he lifts the box</b>.'],
      ['word', 'Binyamin kneels down and puts his hand under Avi\'s hand.', 'Tap what Binyamin does first.', ['kneels'], 'He <b>kneels</b> down to Avi.'],
      ['pick', 'BINYAMIN: (kneeling down) We will carry it together.', 'What does it show about him?', ['he is kind and patient', 'he is in a big hurry', 'he wants it all alone'], 'He kneels and says together: <b>kind and patient</b>.'],
      ['line', 'Reb Shimon points at the shelf. He asks who will carry the Chumash. The boys look up.', 'Tap the sentence that tells what he does with his hands.', 'Reb Shimon points at the shelf.', 'Pointing is <b>what he does</b>. Asking is what he says.'],
      ['pick', 'TZVI HIRSCH: (grinning) Binyamin, of course.', 'How does Tzvi Hirsch feel?', ['happy for his friend', 'angry at his friend', 'sleepy and bored'], '<b>Grinning</b>: he is happy for his friend.'],
      ['pick', 'AVI: (to Tzvi Hirsch) Please hand me the tape.', 'Who speaks?', ['Avi', 'Tzvi Hirsch', 'Reb Shimon'], 'The name before the words: <b>AVI</b>.']
    ] },
    { id: 'R7-4', skill: 'RDG.L07.04', lesson: 'reading/r7-4', name: 'Summarize a chapter', items: [
      ['word', 'In the morning, dark clouds rolled in. By ten, rain poured down on the tent.', 'Tap the word for the big problem.', ['rain'], 'The big point: <b>rain</b> poured down.'],
      ['pick', 'The tent began to sag. Some chairs had blue cushions.', 'Which is a small detail?', ['the blue cushions', 'the tent sagging', 'the rain coming'], '<b>Blue cushions</b> do not change the story.'],
      ['pick', 'Rain poured on the tent. The boys moved every chair into the hall. The chairs had blue cushions. The shul went on inside.', 'Which is the best summary?', ['Rain came, so the boys moved the shul inside.', 'The chairs had blue cushions on them.', 'Rain poured down on the big tent.'], 'The big points in a few words: <b>rain came, so they moved inside</b>.'],
      ['line', 'Avrumi had an idea. The boys moved every chair into the hall. They went one row at a time.', 'Tap the sentence with the big point.', 'The boys moved every chair into the hall.', 'What they did: <b>moved the chairs in</b>. One row at a time is a detail.'],
      ['pick', 'Summary: Rain came. The shul opened inside.', 'Which big point is missing?', ['the boys moved the chairs in', 'the cushions were blue', 'it was ten o\'clock'], 'It skips <b>what the boys did</b>.'],
      ['line', 'The boys set up the tent for the siyum. The tent poles were silver. Many people came to hear.', 'Tap the small detail a summary leaves out.', 'The tent poles were silver.', 'Leave out <b>small details</b> like the color of the poles.'],
      ['word', 'Moshe missed the yellow bus. His Abba drove him to school.', 'Tap the small detail word.', ['yellow'], 'The colour does not matter: <b>yellow</b>.'],
      ['pick', '# Chapter\nRain poured on the tent. The boys moved the chairs into the hall. The shul went on inside.\n# Summary\nThe boys moved the chairs, and the shul went on.', 'Check the summary. Is every big point in?', ['No, the rain is missing.', 'Yes, every point is in.', 'No, the cushions are missing.'], 'Last, check: <b>the rain is missing</b>.']
    ] },
    { id: 'R7-5', skill: 'RDG.L07.05', lesson: 'reading/r7-5', name: 'Ask your own questions', items: [
      ['pick', 'Answer: the bakery', 'Which question word fits?', ['Where', 'Who', 'When'], 'A place: <b>Where</b>.'],
      ['pick', 'Answer: Reb Shimon', 'Which question word fits?', ['Who', 'Why', 'Where'], 'A person: <b>Who</b>.'],
      ['pick', 'Answer: after Maariv', 'Which question word fits?', ['When', 'How', 'Who'], 'A time: <b>When</b>.'],
      ['pick', 'Answer: because the door was locked', 'Which question word fits?', ['Why', 'When', 'Where'], 'A reason: <b>Why</b>.'],
      ['line', 'The key was gone. Where did the key go? Reb Shimon looked in his coat.', 'Tap the sentence that is a question.', 'Where did the key go?', 'A question word and a question mark: <b>Where did the key go?</b>'],
      ['word', 'Yehuda asked where he walked. Then he ran to the bakery.', 'Tap the question word.', ['where'], '<b>where</b> asks for a place.'],
      ['pick', 'Where did the key hang?', 'Is the answer right there?', ['yes, in one line', 'no, I must think', 'no answer at all'], 'One line says it: <b>on a hook</b>.'],
      ['pick', 'Reb Shimon found the shul door open. The lock was broken. A muddy boot print was on the step.', 'Which question would a good reader ask here?', ['Who broke the lock?', 'Why is Reb Shimon a rabbi?', 'When was the shul built?'], 'The broken lock makes you wonder: <b>who broke the lock?</b>']
    ] },
    { id: 'R8-1', skill: 'RDG.L08.01', lesson: 'reading/r8-1', name: 'Theme across a long story', items: [
      ['pick', 'Pirates took four rabbanim captive at sea. But each one was freed in a new land. There, each one spread Torah.', 'Which is the theme?', ['Hashem can turn bad into good.', 'Pirates took four rabbanim.', 'Each one went to a new land.'], 'A lesson for life: <b>Hashem can turn bad into good</b>. The others are events.'],
      ['pick', 'Rav Nasan gave his seat as dayan to a stranger. The stranger was Rabbi Moshe, a great talmid chacham.', 'Which is the topic of this part?', ['the new dayan', 'A great person is humble.', 'Never give up.'], 'A topic is a word or two: <b>the new dayan</b>. A theme is a lesson.'],
      ['word', 'In Kairouan the Jews freed Rabbi Chushiel. He opened a yeshiva there.', 'Tap what he opened.', ['yeshiva'], 'Good from the bad: a <b>yeshiva</b>.'],
      ['line', 'Pirates took their ship at sea. The rabbanim were sold as slaves. Rabbi Shemaryahu led Torah in Egypt.', 'Tap the sentence with good from the bad.', 'Rabbi Shemaryahu led Torah in Egypt.', 'After the bad thing, <b>he led Torah in Egypt</b>.'],
      ['pick', 'Rav Nasan said the stranger should be dayan instead of him.', 'What does Rav Nasan teach?', ['a great person is humble', 'a dayan must always win', 'sit in the front row'], 'He gave his place: <b>humble</b>.'],
      ['pick', 'Part 1: Shimmy lost the race, so he trained every day. Part 2: Shimmy got a hard math test. He kept trying until he got it.', 'The theme is: do not give up. Where does it show?', ['in both parts', 'only in Part 1', 'only in Part 2'], 'A theme shows <b>in many parts</b>: here, in both.'],
      ['word', 'Shimmy lost the race. He trained every day. Next year he won.', 'Tap the word that shows the lesson.', ['trained'], 'He <b>trained</b>: keep trying.'],
      ['pick', 'The theme is captives.', 'What is wrong?', ['captives is a topic, not a lesson', 'captives is spelled wrong', 'it needs one more word'], 'A theme is <b>a lesson</b>, not a topic.']
    ] },
    { id: 'R8-2', skill: 'RDG.L08.02', lesson: 'reading/r8-2', name: 'Explain a quote', items: [
      ['pick', 'The king asked how rich he was. Don Yitzchak wrote a small sum. He said, “This is what I gave to tzedakah.”', 'Which words did Don Yitzchak say?', ['This is what I gave to tzedakah.', 'The king asked him how rich he was.', 'He wrote a small sum.'], 'Quote marks hold his <b>exact words</b>.'],
      ['pick', 'This is what I gave to tzedakah. Only that is truly mine.', 'In "Only that is truly mine," what does the word "that" point to?', ['what he gave to tzedakah', 'his big house', 'the king\u2019s gold'], '<b>That</b> = what he gave to tzedakah.'],
      ['pick', '“My houses and gold can be taken,” said Don Yitzchak. “But the tzedakah I gave is mine forever.”', 'What does he say no one can take?', ['the tzedakah he gave', 'his houses and his gold', 'the king\u2019s riches'], 'Tzedakah given is <b>his forever</b>.'],
      ['word', 'Don Yitzchak left his houses, his fields and his gold behind. His mitzvos went with him.', 'Tap what went with him.', ['mitzvos'], 'His <b>mitzvos</b> went with him.'],
      ['line', 'The king grew angry. He saw Don Yitzchak was not hiding anything. He was counting a different kind of riches.', 'Tap why he wrote a small sum.', 'He was counting a different kind of riches.', 'He counted <b>a different kind of riches</b>.'],
      ['pick', 'In 1492, the king told the Jews to leave Spain. Don Yitzchak said to him, “My riches go with me.”', 'Who said it, and to whom?', ['Don Yitzchak, to the king', 'the king, to Don Yitzchak', 'the Jews, to the king'], 'First: <b>Don Yitzchak said it to the king</b>.'],
      ['pick', 'A job done well is its own prize.', 'What does it mean?', ['doing it well is the reward', 'you get money for jobs', 'jobs are never fun'], 'In plain words: <b>doing it well is the reward</b>.'],
      ['pick', 'Don Yitzchak said only his tzedakah was truly his. In 1492 he had to leave Spain. He lost his houses and gold, but not his mitzvos.', 'Why does his quote matter?', ['It came true when he left Spain.', 'He said it to a king in a palace.', 'It is short and easy to say.'], 'It <b>came true</b> when he left Spain.']
    ] },
    { id: 'R8-3', skill: 'RDG.L08.03', lesson: 'reading/r8-3', name: 'History through a novel', items: [
      ['pick', 'Yosef is a boy the author made up. He lives in Spain in 1492, when the Jews really had to leave.', 'What in it is real history?', ['the Jews had to leave Spain', 'a boy named Yosef', 'what Yosef thinks and feels'], 'Real history with a made-up boy: <b>the Jews had to leave Spain</b>.'],
      ['word', 'Toledo, Spain, in the summer of 1492. Yosef was twelve.', 'Tap the year.', ['1492'], 'When: <b>1492</b>.'],
      ['pick', 'Yosef hid the Gemara under the bread.', 'Real history, or made up?', ['made up by the author', 'real history', 'the history book says so'], 'Yosef is the author\u2019s: <b>made up</b>.'],
      ['pick', 'Jews could not take gold or silver.', 'Real history, or made up?', ['real history', 'made up by the author', 'only Yosef did it'], 'The history book says so: <b>real</b>.'],
      ['line', 'Yosef wrapped the Gemara. Sultan Bayezid welcomed the Jews. Yosef climbed aboard.', 'Tap the sentence that is real history.', 'Sultan Bayezid welcomed the Jews.', 'The Sultan is in the history book: <b>real</b>.'],
      ['pick', 'In the novel, Yosef sails to Turkey in 1492. You want to know if Jews really went there.', 'Where should you check?', ['in a history book', 'in the same novel', 'in another story about Yosef'], 'Check it <b>in a history book</b>, a nonfiction book.'],
      ['word', 'New York, in the winter of 1905. Shmuel sold apples.', 'Tap the season.', ['winter'], 'When: the <b>winter</b> of 1905.'],
      ['pick', 'The history book says 1492. The novel tells how Yosef cried as he left his home and his shul.', 'What does the novel give you that the history book does not?', ['how it felt to leave', 'the year it happened', 'the name of the king'], 'A novel lets you <b>feel what it was like</b>.']
    ] },
    { id: 'R8-4', skill: 'RDG.L08.04', lesson: 'reading/r8-4', name: 'Nonfiction and story', items: [
      ['pick', '# Nonfiction\nA sofer must use a quill and special ink.\n# Story\nAbba\'s hand shook. He was afraid to make a mistake.', 'What does the nonfiction part give?', ['a true fact about writing', 'how Abba felt', 'what Abba was afraid of'], 'Nonfiction gives <b>true facts</b>.'],
      ['pick', '# Nonfiction\nA Sefer Torah takes about a year to write. Each letter is written by hand.\n# Story\nAbba finished the last letter. Tears filled his eyes.', 'What does the story part show that the facts do not?', ['how Abba felt at the end', 'how long a Torah takes', 'that letters are by hand'], 'A story shows <b>people and how they feel</b>.'],
      ['word', 'Every letter must stand alone. No letter may touch another one.', 'Tap what no letter may do.', ['touch'], 'No letter may <b>touch</b> another.'],
      ['word', 'Suddenly Abba stopped. A tiny drop of ink had spread. He held his breath.', 'Tap the word that shows he was worried.', ['held'], 'He <b>held</b> his breath.'],
      /* review 2026-12-22: both texts are in the message now (before, he was asked about a text he never saw) */
      ['pick', '# Nonfiction\nA Sefer Torah has 304,805 letters. A sofer writes with a quill and ink.\n# Story\nAbba dipped his quill in ink. He smiled at the new letter.', 'Where does it tell how many letters?', ['only in the nonfiction', 'only in the story', 'in both'], 'The count is <b>only in the nonfiction</b>.'],
      ['pick', '# Nonfiction\nA Sefer Torah has 304,805 letters. A sofer writes with a quill and ink.\n# Story\nAbba dipped his quill in ink. Then he wrote the first word.', 'Where does it tell about a quill and ink?', ['in both', 'only in the nonfiction', 'only in the story'], 'Quill and ink: <b>in both</b>.'],
      ['line', '# Nonfiction\nA sofer writes with a quill. Writing a Torah takes about a year.\n# Story\nAbba dipped his quill. Abba smiled.', 'Tap the sentence that tells a feeling.', 'Abba smiled.', 'Feelings are <b>only in the story</b>.'],
      ['pick', '# Nonfiction\nOne wrong letter makes a Sefer Torah not kosher.\n# Story\nAbba stopped and stared at one letter. He did not breathe.', 'Why was Abba so careful?', ['One wrong letter makes it not kosher.', 'The ink was wet, and he did not want a smudge.', 'He liked to stare at letters.'], 'The facts explain the story: <b>one wrong letter makes it not kosher</b>.']
    ] },
    { id: 'R8-5', skill: 'RDG.L08.05', lesson: 'reading/r8-5', name: 'Check-round skills', items: [
      ['pick', 'The sofer checks each mezuzah. He reads it slowly, letter by letter. It takes him ten minutes.', 'Read the question first. How long does the check take?', ['ten minutes', 'one letter', 'a long time'], 'The question asks how long: <b>ten minutes</b>.'],
      ['word', 'The sofer read every word slowly. One letter had cracked in two.', 'Read again. Tap what the letter did.', ['cracked'], 'It had <b>cracked</b> in two.'],
      ['pick', 'The text says: He read every word slowly.', 'Which choice is surely wrong?', ['he read it very fast', 'he read every word', 'he read slowly'], 'Fast is <b>the opposite</b> of slowly.'],
      ['pick', 'Moshe ran to shul in the rain. He was late for Mincha.', 'Which choice is surely wrong?', ['Moshe walked slowly to shul.', 'Moshe was late for Mincha.', 'It was raining when Moshe ran.'], 'He ran, so slowly is <b>the opposite</b>.'],
      ['line', 'Binyamin carried each mezuzah in a soft cloth bag. Abba held the step stool. Binyamin put the new one on the right side.', 'Tap the line that tells where it went.', 'Binyamin put the new one on the right side.', 'Where: <b>on the right side</b> of the door.'],
      ['pick', 'The sofer was meticulous. He checked every letter two times, and he never rushed.', 'What does meticulous mean?', ['careful', 'in a rush', 'sleepy'], 'Every letter two times, never rushed: <b>careful</b>.'],
      ['word', 'A cracked letter in a mezuzah cannot be fixed. The family bought a new one.', 'Tap the word that answers: fixed or not?', ['cannot'], 'It <b>cannot</b> be fixed.'],
      ['pick', 'Eli packed his lunch after he packed his tefillin. Then he ran to the bus.', 'Read it again. What did Eli pack first?', ['his tefillin', 'his lunch', 'his bus pass'], 'After he packed his tefillin: <b>his tefillin</b> came first.']
    ] }
  ];
  L = L.concat(window.TOWER_RR || []);   /* RD-CORE 2026-12-22: one floor per Review Room lesson (rr-bank.js, made by docs/v2-all/program/rr2tower.js) */
  var BY = {};
  L.forEach(function (l, n) { l.n = n; BY[l.id] = l; });
  /* a message split into its sentences (for 'line') and its words (for 'word'); the page shows exactly these */
  /* review GAME6-ART-3: on a miss, each Level 1 message says its own reason, plainly and without the answer (item [5]) */
  var HINT = {
    'R1-1': ['Who means a person. Tap a name.', 'What means a thing. Find the thing that naps.', 'What means a thing. Find the thing Ima has.', 'Find the word that tells what Eli does.',
      'Who means people. Find the boys who dig.', 'Who means a person. Find the name the dog runs to.', 'What means a thing. Find the thing Chaim has.', 'What means a thing. Find the thing Avi gets.'],
    'R1-2': ['A spot means a place. Find the place Avi is in.', 'When means a time. Find the time words, not the place.', 'A spot means a place. Find the place Abba runs to.', 'When means a time. Find the time word.',
      'When means a time. Find the time words, not the place.', 'A spot means a place. Find the place Eli naps on.', 'A spot means a place. Find the place Dov is at.', 'Read the first sentence. It tells when.'],
    'R1-3': ['Can you swim in it? Try each word in the blank.', 'What can quack? Try each word in the blank.', 'Avi has a net. What does he get with it?', 'What can get a fish? Try each word in the blank.',
      'What can swim? Try each word in the blank.', 'Find the bank word that quacks.', 'Ducks swim in it. Try each word in the blank.', 'Look for a bank word in the message.'],
    'R1-4': ['First means the start. Which one starts it?', 'Last means the end. Tap the end.', 'Next comes right after first.', 'Last means the end. Which one ends it?',
      'Find what Avi does when he has the pail.', 'First means the start. Tap the start.', 'Next comes right after first.', 'Find the end. Where is the kite then?'],
    'R1-5': ['Who is sick? Which mitzvah is it to come to him?', 'Find the thing Avi puts in the pushka.', 'Find what Chaim does with Zaidy.', 'Cash for a man in need has a name. Which one?',
      'Find what Dovid does when his pals come.', 'Is it kind to grab and run?', 'Find the line with the word sick.', 'Find the thing Naftali brings.']
  };
  Object.keys(HINT).forEach(function (id) { var l = BY[id]; if (l) HINT[id].forEach(function (h, i) { if (l.items[i]) l.items[i][5] = h; }); });
  /* sentences, one paragraph at a time ("# heading" with no period is not a sentence; "Mr. Levy" stays whole) */
  function lines(t) { return String(t).replace(/\b(Mr|Mrs|Ms|Dr)\./g, '$1\u0001').split(/\n+/).reduce(function (a, p) { return a.concat(p.match(/[^.!?]+[.!?]+/g) || []); }, [])
    .map(function (s) { return s.trim().replace(/\u0001/g, '.'); }); }
  function norm(w) { return String(w).toLowerCase().replace(/[^a-z0-9']/g, ''); }   /* digits count: "70" (review 2) */
  window.TOWERBANK = {
    levels: L,
    by: BY,
    lines: lines,
    norm: norm,
    /* THE JUDGE: the page sends what he tapped (a lantern's words, a word, or a sentence) and gets { ok, right, why } */
    /* the clue step of a pick message (d[6]): is this the sentence that shows it? */
    clue: function (lv, i, chosen) { var l = BY[lv], d = l && l.items[i]; return { ok: !!(d && d[6]) && String(chosen).trim() === d[6], right: d && d[6] || '' }; },
    judge: function (lv, i, chosen) {
      var l = BY[lv], d = l && l.items[i]; if (!d) return { ok: false, right: '', why: '' };
      var ok = d[0] === 'pick' ? chosen === d[3][0] : d[0] === 'word' ? d[3].some(function (w) { return norm(w) === norm(chosen); }) : String(chosen).trim() === d[3];
      return { ok: ok, right: d[0] === 'pick' ? d[3][0] : d[0] === 'word' ? d[3].join(' / ') : d[3], why: String(d[4] || '').replace(/(^|<b>|: )\^\s*/g, '$1').replace(/,\s*$/, '.'), hint: d[5] || '' };
    }
  };
})();
