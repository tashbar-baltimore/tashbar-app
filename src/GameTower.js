/* GameTower.js: THE WORD TOWER, the server side of the word game (Games Sprint row G-E1W, 2026-12-03; design docs/games/designs/G-E1W.md).
   A lock-and-key puzzle: the Tower's great clock stopped and every door locked itself. Each level is one door; each item is one lock, and the
   ONE right word is the key that turns it. The page: src/GameTowerUI.html (the world) on src/GameCoreUI.html (the core, input 'choices').
   Money, mastery and evidence: src/GameCore.js.
   Items are arrays of strings; the level's op is the kind of lock and says where the right word is (answer()):
     gap  [sentence with _, RIGHT, wrong, wrong, tip]            snap words and spelling: the word that fills the gap
     part [meaning, base word, RIGHT part, wrong, wrong, side]   word parts: the prefix (side pre) or suffix (side suf) that makes the meaning
     clue [sentence with *word*, RIGHT meaning, wrong x3, clue]  clue words: what the starred word means, from the clue words
     twin [word, same|opp, RIGHT, wrong x3]                       twin lock (same meaning) or mirror lock (opposite)
     root [word, root, RIGHT meaning, wrong x3]                   what the root means
     rootw [meaning, RIGHT word, wrong x3, root]                  which word has a root with this meaning (R3, made from R1 and R2)
   Every wrong word was checked to NOT fit (a wrong key never makes a true, sensible sentence or meaning).
   masters: only the GAME skills this game really teaches (docs/GAME-PLAN.md section 3: READ.VOC and READ.PHON are GAME units). Snap words
   (READ.FLU, BOTH), spelling (choosing a spelling is not the lesson's reading skill) and the Grade 7-8 clue words are evidence only. */
var GC_GAMES = typeof GC_GAMES === 'object' && GC_GAMES ? GC_GAMES : {};
var GT_BANK = {
  T1: [
    ['The dog _ very big.', 'was', 'saw', 'as', ''],
    ['Moshe _ good morning to his rebbe.', 'said', 'sad', 'side', ''],
    ['I have a cup _ milk.', 'of', 'off', 'if', ''],
    ['Please turn _ the light.', 'off', 'of', 'if', ''],
    ['This gift is _ you.', 'for', 'four', 'far', ''],
    ['I got a letter _ my zeidy.', 'from', 'form', 'farm', ''],
    ['_ are three boys in the room.', 'There', 'Three', 'Their', ''],
    ['_ is my hat?', 'Where', 'Were', 'Wear', ''],
    ['_ is your name?', 'What', 'Want', 'Wait', ''],
    ['_ will we go home?', 'When', 'Went', 'Want', ''],
    ['First we wash, _ we eat.', 'then', 'than', 'them', ''],
    ['_ like to play ball.', 'They', 'Then', 'The', ''],
    ['Do you _ to come with me?', 'want', 'went', 'what', ''],
    ['Yesterday we _ to the park.', 'went', 'want', 'when', ''],
    ['The boys _ happy.', 'were', 'where', 'wear', ''],
    ['Can you _ to my house?', 'come', 'came', 'some', ''],
    ['May I have _ water?', 'some', 'same', 'come', ''],
    ['I have _ big brother.', 'one', 'own', 'on', ''],
    ['I have _ hands.', 'two', 'to', 'too', ''],
    ['I want to come _!', 'too', 'to', 'two', ''],
    ['We walked _ the store.', 'to', 'too', 'two', ''],
    ['_ is at the door?', 'Who', 'How', 'Why', ''],
    ['Put on _ coat.', 'your', 'you', 'yore', ''],
    ['I _ a new book.', 'have', 'has', 'hove', '']
  ],
  T2: [
    ['Thank you _ much!', 'very', 'every', 'vary', ''],
    ['I eat breakfast _ day.', 'every', 'very', 'ever', ''],
    ['He _ his homework.', 'does', 'goes', 'dose', ''],
    ['Moshe is my best _.', 'friend', 'fried', 'find', ''],
    ['I like apples _ they are sweet.', 'because', 'became', 'beside', ''],
    ['Wash your hands _ you eat.', 'before', 'belong', 'behind', ''],
    ['We waited _ the bus came.', 'until', 'under', 'into', ''],
    ['The boys sat _ the tree.', 'under', 'until', 'unto', ''],
    ['I _ you are right.', 'think', 'thank', 'thing', ''],
    ['_ you for the gift!', 'Thank', 'Think', 'Thing', ''],
    ['Shmuel _ a letter to his zeidy.', 'wrote', 'write', 'wrong', ''],
    ['I _ how to ride a bike.', 'know', 'now', 'own', ''],
    ['We are going home _.', 'now', 'know', 'own', ''],
    ['_ boy has a book.', 'Each', 'Eat', 'Reach', ''],
    ['The bag is _ heavy for me.', 'too', 'two', 'to', ''],
    ['Please read it _.', 'again', 'agree', 'against', ''],
    ['I have _ friends.', 'many', 'may', 'any', ''],
    ['Do you have _ pencils?', 'any', 'and', 'an', ''],
    ['The cup is _ the table.', 'on', 'no', 'one', ''],
    ['_ coat is this?', 'Whose', 'Who', 'Those', ''],
    ['The door was _, so we went in.', 'open', 'over', 'oven', ''],
    ['Tzvi _ the ball to me.', 'threw', 'through', 'three', ''],
    ['We walked _ the door.', 'through', 'threw', 'though', ''],
    ['Please be _ in shul.', 'quiet', 'quite', 'quit', '']
  ],
  L1: [
    ['Look, the frog is _ over the log!', 'hopping', 'hoping', 'hopeing', 'Hop has a short vowel, so double the p before -ing.'],
    ['I am _ for a sunny day.', 'hoping', 'hopping', 'hopeing', 'Hope ends in e, so drop the e before -ing.'],
    ['Avi is _ a card.', 'making', 'makeing', 'makking', 'Make ends in e, so drop the e before -ing.'],
    ['The boys are _ in the race.', 'running', 'runing', 'runeing', 'Run has a short vowel, so double the n before -ing.'],
    ['We _ the game at five.', 'stopped', 'stoped', 'stopd', 'Stop has a short vowel, so double the p before -ed.'],
    ['Ima _ a cake.', 'baked', 'bakked', 'bakeed', 'Bake ends in e, so just add d.'],
    ['The baby _ all night.', 'cried', 'cryed', 'cride', 'Cry ends in a consonant and y: change y to i, then add -ed.'],
    ['There are two _ on the shelf.', 'boxes', 'boxs', 'boxxes', 'Words that end in x get -es.'],
    ['Ten _ ran in the field.', 'ponies', 'ponys', 'ponyes', 'Pony ends in a consonant and y: change y to i, then add -es.'],
    ['It is _ today than yesterday.', 'hotter', 'hoter', 'hottor', 'Hot has a short vowel, so double the t before -er.'],
    ['He smiled _.', 'happily', 'happyly', 'hapily', 'Happy ends in y: change y to i, then add -ly.'],
    ['We are _ the car.', 'washing', 'washeing', 'wasshing', 'Wash does not end in one vowel and one consonant, so just add -ing.'],
    ['He _ at the joke.', 'smiled', 'smilled', 'smileed', 'Smile ends in e, so just add d.'],
    ['The dog is _ its tail.', 'wagging', 'waging', 'wageing', 'Wag has a short vowel, so double the g before -ing.'],
    ['Two _ sat on the bench.', 'men', 'mans', 'mens', 'One man, two men. No s.'],
    ['The _ played in the snow.', 'children', 'childs', 'childrens', 'One child, many children.'],
    ['Brush your _.', 'teeth', 'tooths', 'teeths', 'One tooth, many teeth.'],
    ['I see three _ on the farm.', 'sheep', 'sheeps', 'sheepes', 'One sheep, three sheep. It stays the same.'],
    ['The cat chased two _.', 'mice', 'mouses', 'mices', 'One mouse, two mice.'],
    ['We _ our hands.', 'clapped', 'claped', 'clappd', 'Clap has a short vowel, so double the p before -ed.'],
    ['He is _ down the hill.', 'sliding', 'slideing', 'slidding', 'Slide ends in e, so drop the e before -ing.'],
    ['There are many _ in the shul.', 'benches', 'benchs', 'benchies', 'Words that end in ch get -es.'],
    ['Shmuel _ the box.', 'carried', 'carryed', 'caried', 'Carry ends in a consonant and y: change y to i, then add -ed.'],
    ['The _ fell off the tree.', 'leaves', 'leafs', 'leavs', 'One leaf, many leaves: change f to v, then add -es.']
  ],
  L2: [
    ['Cut the bread with a _.', 'knife', 'nife', 'knif', 'Knife has a silent k at the start and a silent e at the end.'],
    ['Please _ your name on the page.', 'write', 'wrigt', 'wite', 'Write has a silent w: wr sounds like r.'],
    ['Tie a _ in the rope.', 'knot', 'not', 'nott', 'Knot has a silent k: kn sounds like n.'],
    ['Baltimore is a big _.', 'city', 'sity', 'citty', 'c before i sounds like s.'],
    ['A baby sheep is a _.', 'lamb', 'lam', 'lamm', 'Lamb has a silent b at the end.'],
    ['He hurt his _ on the door.', 'thumb', 'thum', 'thumm', 'Thumb has a silent b at the end.'],
    ['We _ up the hill.', 'climb', 'clime', 'clim', 'Climb has a silent b at the end.'],
    ['_ to the rebbe!', 'Listen', 'Lisen', 'Lissen', 'Listen has a silent t.'],
    ['The king lived in a _.', 'castle', 'casle', 'cassel', 'Castle has a silent t.'],
    ['We waited one _.', 'hour', 'our', 'howr', 'Hour has a silent h.'],
    ['I fell and hurt my _.', 'knee', 'nee', 'kne', 'Knee has a silent k.'],
    ['Draw a _ around the answer.', 'circle', 'sircle', 'circel', 'c before i sounds like s. It ends with le.'],
    ['The pond froze into _.', 'ice', 'ise', 'ics', 'c before e sounds like s.'],
    ['Wash your _ and hands.', 'face', 'fase', 'facce', 'c before e sounds like s.'],
    ['Turn to the next _.', 'page', 'paje', 'pagge', 'g before e sounds like j.'],
    ['The bird is in its _.', 'cage', 'caje', 'kage', 'g before e sounds like j.'],
    ['We walked over the _.', 'bridge', 'brige', 'bridj', 'After a short vowel, the j sound is spelled dge.'],
    ['The _ said he was right.', 'judge', 'juge', 'judj', 'After a short vowel, the j sound is spelled dge.'],
    ['Cut the cake in _.', 'half', 'haf', 'hafl', 'Half has a silent l.'],
    ['Let us _ about it.', 'talk', 'tok', 'tawk', 'Talk has a silent l: al sounds like aw.'],
    ['We _ to school.', 'walk', 'wok', 'wawk', 'Walk has a silent l: al sounds like aw.'],
    ['Do you _ the answer?', 'know', 'no', 'kno', 'Know has a silent k.'],
    ['Stop at the red _.', 'sign', 'sine', 'sighn', 'Sign has a silent g.'],
    ['Tell the truth. Be _.', 'honest', 'onest', 'honnest', 'Honest has a silent h.']
  ],
  P1: [
    ['not happy', 'happy', 'un-', 're-', 'mis-', 'pre'], ['paint again', 'paint', 're-', 'un-', 'pre-', 'pre'], ['not kind', 'kind', 'un-', 're-', 'mis-', 'pre'],
    ['tie again', 'tie', 're-', 'un-', 'pre-', 'pre'], ['open the lock', 'lock', 'un-', 're-', 'mis-', 'pre'], ['fill again', 'fill', 're-', 'un-', 'mis-', 'pre'],
    ['not safe', 'safe', 'un-', 're-', 'mis-', 'pre'], ['read again', 'read', 're-', 'un-', 'mis-', 'pre'], ['not fair', 'fair', 'un-', 're-', 'mis-', 'pre'],
    ['pack again', 'pack', 're-', 'un-', 'pre-', 'pre'], ['take the things out of the bag', 'pack', 'un-', 're-', 'pre-', 'pre'], ['not clear', 'clear', 'un-', 're-', 'mis-', 'pre'],
    ['build again', 'build', 're-', 'un-', 'mis-', 'pre'], ['not lucky', 'lucky', 'un-', 're-', 'mis-', 'pre'], ['tell again', 'tell', 're-', 'un-', 'mis-', 'pre'],
    ['take off the cover', 'cover', 'un-', 're-', 'pre-', 'pre'], ['not done', 'done', 'un-', 're-', 'mis-', 'pre'], ['heat again', 'heat', 're-', 'un-', 'pre-', 'pre'],
    ['take the paper off', 'wrap', 'un-', 're-', 'pre-', 'pre'], ['write again', 'write', 're-', 'un-', 'mis-', 'pre'], ['not sure', 'sure', 'un-', 're-', 'mis-', 'pre'],
    ['play again', 'play', 're-', 'un-', 'pre-', 'pre'], ['not tidy', 'tidy', 'un-', 're-', 'mis-', 'pre'], ['use again', 'use', 're-', 'un-', 'mis-', 'pre']
  ],
  P2: [
    ['not agree', 'agree', 'dis-', 'mis-', 'pre-', 'pre'], ['spell wrong', 'spell', 'mis-', 'dis-', 'pre-', 'pre'], ['heat before', 'heat', 'pre-', 'dis-', 'mis-', 'pre'],
    ['not like', 'like', 'dis-', 'pre-', 'mis-', 'pre'], ['understand wrong', 'understand', 'mis-', 'dis-', 'pre-', 'pre'], ['not honest', 'honest', 'dis-', 'mis-', 'pre-', 'pre'],
    ['the school for little ones, before kindergarten', 'school', 'pre-', 'dis-', 'mis-', 'pre'], ['with no stops', 'stop', 'non-', 'over-', 'mis-', 'pre'], ['a true book, not made up', 'fiction', 'non-', 'over-', 'pre-', 'pre'],
    ['put in the wrong place and lose', 'place', 'mis-', 'pre-', 'non-', 'pre'], ['not obey', 'obey', 'dis-', 'mis-', 'pre-', 'pre'], ['eat too much', 'eat', 'over-', 'mis-', 'pre-', 'pre'],
    ['sleep too long', 'sleep', 'over-', 'mis-', 'pre-', 'pre'], ['pay before', 'pay', 'pre-', 'mis-', 'over-', 'pre'], ['go out of sight', 'appear', 'dis-', 'mis-', 'pre-', 'pre'],
    ['behave badly', 'behave', 'mis-', 'dis-', 'pre-', 'pre'], ['take apart what was joined', 'connect', 'dis-', 'mis-', 'pre-', 'pre'], ['see before', 'view', 'pre-', 'dis-', 'mis-', 'pre'],
    ['silly talk that makes no sense', 'sense', 'non-', 'over-', 'pre-', 'pre'], ['cook too long', 'cook', 'over-', 'pre-', 'mis-', 'pre'], ['lead the wrong way', 'lead', 'mis-', 'dis-', 'pre-', 'pre'],
    ['not trust', 'trust', 'dis-', 'pre-', 'over-', 'pre'], ['count wrong', 'count', 'mis-', 'pre-', 'non-', 'pre'], ['not loyal', 'loyal', 'dis-', 'mis-', 'pre-', 'pre']
  ],
  P3: [
    ['full of help', 'help', '-ful', '-less', '-er', 'suf'], ['without help', 'help', '-less', '-ful', '-er', 'suf'], ['a person who teaches', 'teach', '-er', '-ful', '-ly', 'suf'],
    ['in a slow way', 'slow', '-ly', '-er', '-ness', 'suf'], ['can be washed', 'wash', '-able', '-less', '-ful', 'suf'], ['when it is all dark', 'dark', '-ness', '-ly', '-er', 'suf'],
    ['full of joy', 'joy', '-ful', '-less', '-ness', 'suf'], ['without a home', 'home', '-less', '-ful', '-er', 'suf'], ['a person who builds', 'build', '-er', '-able', '-ly', 'suf'],
    ['in a quick way', 'quick', '-ly', '-ness', '-ful', 'suf'], ['can be read', 'read', '-able', '-er', '-less', 'suf'], ['when you feel sad', 'sad', '-ness', '-ly', '-ful', 'suf'],
    ['full of care', 'care', '-ful', '-less', '-er', 'suf'], ['without care', 'care', '-less', '-ful', '-able', 'suf'], ['a person who farms', 'farm', '-er', '-ful', '-ly', 'suf'],
    ['in a loud way', 'loud', '-ly', '-er', '-ness', 'suf'], ['can be fixed', 'fix', '-able', '-er', '-less', 'suf'], ['without fear', 'fear', '-less', '-ful', '-able', 'suf'],
    ['full of fear', 'fear', '-ful', '-less', '-ly', 'suf'], ['being kind to others', 'kind', '-ness', '-er', '-ful', 'suf'], ['a person who paints', 'paint', '-er', '-ful', '-able', 'suf'],
    ['in a soft way', 'soft', '-ly', '-er', '-ful', 'suf'], ['can be broken', 'break', '-able', '-less', '-er', 'suf'], ['without an end', 'end', '-less', '-ful', '-er', 'suf']
  ],
  V1: [
    ['The path was so *narrow* that only one boy could pass.', 'not wide', 'very long', 'very old', 'full of mud', 'only one boy could pass'],
    ['Dovid was *furious* when his tower fell. He stamped his foot.', 'very angry', 'very happy', 'very tired', 'very hungry', 'He stamped his foot'],
    ['The soup was *scalding*, so Avi waited for it to cool.', 'very hot', 'very cold', 'very sweet', 'very thick', 'waited for it to cool'],
    ['The puppy was *timid* and hid behind the chair.', 'shy and scared', 'loud and wild', 'big and strong', 'fast and happy', 'hid behind the chair'],
    ['After the long hike, the boys were *exhausted* and fell asleep.', 'very tired', 'very angry', 'very wet', 'very hungry', 'fell asleep'],
    ['The elephant was *enormous*, bigger than a truck.', 'very big', 'very old', 'very gray', 'very slow', 'bigger than a truck'],
    ['Mendy *peered* through the window to see who was there.', 'looked closely', 'knocked hard', 'yawned', 'ran fast', 'to see who was there'],
    ['The room was *spotless*. Not one crumb was on the floor.', 'very clean', 'very dark', 'very big', 'very messy', 'Not one crumb'],
    ['The old bread was *stale* and hard to chew.', 'old and dry', 'fresh and soft', 'sweet', 'warm', 'hard to chew'],
    ['Yaakov *sprinted* to catch the bus before it left.', 'ran very fast', 'walked slowly', 'sat down', 'fell asleep', 'to catch the bus'],
    ['The lake was *calm*. Not one wave moved.', 'still and quiet', 'deep and cold', 'loud and rough', 'dirty', 'Not one wave moved'],
    ['The test was *simple*, so everyone finished fast.', 'easy', 'hard', 'long', 'boring', 'everyone finished fast'],
    ['Chaim was *eager* to open his new book. He could not wait!', 'excited and ready', 'sad and slow', 'afraid', 'bored', 'He could not wait'],
    ['We heard a *faint* sound, so soft we could hardly hear it.', 'very quiet', 'very loud', 'very sweet', 'very fast', 'so soft we could hardly hear it'],
    ['The *damp* towel had not dried all the way.', 'a little wet', 'very dry', 'very warm', 'brand new', 'had not dried all the way'],
    ['Reuven *gripped* the rope tightly so he would not fall.', 'held hard', 'let go', 'cut', 'threw', 'tightly so he would not fall'],
    ['The baby was *drowsy* and soon closed his eyes.', 'sleepy', 'hungry', 'noisy', 'angry', 'closed his eyes'],
    ['The sky grew *gloomy*, dark and gray before the rain.', 'dark and sad-looking', 'bright and sunny', 'blue and clear', 'hot', 'dark and gray'],
    ['Tzvi was *grateful* and said thank you twice.', 'thankful', 'angry', 'sleepy', 'jealous', 'said thank you'],
    ['The kitten was *fragile*, so we held it very gently.', 'easy to hurt', 'very heavy', 'very loud', 'very fast', 'held it very gently'],
    ['The boys *gathered* around the table to hear the story.', 'came together', 'ran away', 'fell down', 'got lost', 'around the table'],
    ['The road was *slippery* with ice, and Ari almost fell.', 'easy to slide on', 'dry and rough', 'very wide', 'very steep', 'almost fell'],
    ['The cookies *vanished*. The plate was empty in a minute.', 'were gone', 'were burned', 'were cold', 'were small', 'The plate was empty'],
    ['Shmuel *repaired* the broken chair with glue and nails.', 'fixed', 'broke', 'painted', 'sold', 'glue and nails']
  ],
  V2: [
    ['The *ancient* scroll was thousands of years old.', 'very old', 'very long', 'very new', 'very rare', 'thousands of years old'],
    ['Moshe was *reluctant* to jump in. He waited a long time.', 'not wanting to', 'very eager', 'very fast', 'very proud', 'He waited a long time'],
    ['The map was *accurate*. Every street was in the right place.', 'correct', 'colorful', 'torn', 'large', 'in the right place'],
    ['The noise was *constant*. It never stopped all night.', 'going on all the time', 'very soft', 'sudden', 'far away', 'never stopped'],
    ['The rebbe gave a *brief* talk, just two minutes long.', 'short', 'long', 'loud', 'sad', 'just two minutes'],
    ['Yosef was *cautious* and looked both ways twice before crossing.', 'careful', 'careless', 'late', 'lazy', 'looked both ways twice'],
    ['The plant *flourished* in the sun and grew tall and green.', 'grew well', 'dried up', 'fell over', 'was cut', 'grew tall and green'],
    ['The wall was *sturdy*. Even the storm could not knock it down.', 'strong', 'thin', 'new', 'painted', 'could not knock it down'],
    ['The boys were *jubilant* when their team won.', 'full of joy', 'very sad', 'very tired', 'worried', 'when their team won'],
    ['The water was *murky*. We could not see the bottom.', 'cloudy and dark', 'clear', 'very cold', 'very warm', 'could not see the bottom'],
    ['The hikers were *famished* after a day with no food.', 'very hungry', 'very full', 'very lost', 'very wet', 'no food'],
    ['Eli made a *pledge* to help daily, and kept his word.', 'a promise', 'a joke', 'a mistake', 'a question', 'kept his word'],
    ['The desert is *arid*. It hardly ever rains there.', 'very dry', 'very wet', 'very cold', 'very green', 'It hardly ever rains'],
    ['The two brothers *resemble* each other. People mix them up.', 'look alike', 'argue', 'help', 'live far apart', 'People mix them up'],
    ['The puzzle was so *complex* that it took us all day.', 'hard, with many parts', 'easy', 'small', 'new', 'took us all day'],
    ['Avraham *hesitated* at the door, not sure if he should knock.', 'paused, unsure', 'ran in', 'shouted', 'left fast', 'not sure if he should knock'],
    ['The fire *destroyed* the barn. Nothing was left.', 'ruined completely', 'cleaned', 'built', 'painted', 'Nothing was left'],
    ['The guide *assisted* the lost boys and showed them the way.', 'helped', 'scolded', 'followed', 'ignored', 'showed them the way'],
    ['The baker had *abundant* flour, sacks and sacks of it.', 'more than enough', 'too little', 'old', 'costly', 'sacks and sacks'],
    ['The noise was *unbearable*. We had to cover our ears.', 'too hard to stand', 'pleasant', 'soft', 'far away', 'cover our ears'],
    ['The road was *steep*, so we climbed slowly.', 'going up sharply', 'flat', 'wide', 'smooth', 'climbed slowly'],
    ['The answer was *obvious*. Everyone saw it right away.', 'easy to see', 'hidden', 'wrong', 'long', 'Everyone saw it right away'],
    ['The boys *cooperated*, each one doing his part of the job.', 'worked together', 'fought', 'quit', 'rested', 'each one doing his part'],
    ['The storm was *fierce*, with strong winds that bent the trees.', 'wild and strong', 'gentle', 'short', 'warm', 'bent the trees']
  ],
  V3: [
    ['The scientist was *meticulous*, checking every number three times.', 'very careful about details', 'very fast', 'forgetful', 'famous', 'checking every number three times'],
    ['His excuse was *plausible*. It could easily be true.', 'believable', 'silly', 'long', 'rude', 'It could easily be true'],
    ['The rain was *incessant*. It did not stop for a week.', 'never stopping', 'light', 'warm', 'sudden', 'did not stop for a week'],
    ['The rule was *controversial*: half loved it and half did not.', 'causing disagreement', 'very popular', 'very old', 'easy to follow', 'half loved it and half did not'],
    ['The old coin was *authentic*, not a copy.', 'real', 'fake', 'shiny', 'cheap', 'not a copy'],
    ['He gave a *candid* answer, saying exactly what he thought.', 'honest and open', 'shy', 'false', 'angry', 'exactly what he thought'],
    ['The two plans are *compatible*. We can do both at once.', 'able to work together', 'opposite', 'too costly', 'boring', 'We can do both at once'],
    ['The storm left the town *desolate*, empty and bare.', 'empty and lonely', 'crowded', 'colorful', 'noisy', 'empty and bare'],
    ['His help was *indispensable*. We could not finish without him.', 'absolutely needed', 'not needed', 'too late', 'surprising', 'could not finish without him'],
    ['Food is *scarce* in winter, so the deer grow thin.', 'hard to find', 'plentiful', 'tasty', 'fresh', 'the deer grow thin'],
    ['The speaker was *eloquent*, and his words moved everyone.', 'speaking well and clearly', 'very quiet', 'boring', 'nervous', 'his words moved everyone'],
    ['The boy was *diligent*, studying every night until he knew it all.', 'hard-working', 'lazy', 'lucky', 'noisy', 'studying every night'],
    ['The bridge is *temporary*. A stronger one will be built next year.', 'lasting a short time', 'very strong', 'very old', 'beautiful', 'A stronger one will be built'],
    ['The two stories had a *subtle* difference that few readers noticed.', 'small and hard to notice', 'huge', 'funny', 'loud', 'few readers noticed'],
    ['The team was *resilient*, bouncing back after every loss.', 'able to recover', 'easy to beat', 'proud', 'tired', 'bouncing back'],
    ['The judge must be *impartial* and treat both sides the same.', 'fair, not taking sides', 'late', 'kind', 'quick', 'treat both sides the same'],
    ['The instructions were *ambiguous*. We could read them two ways.', 'unclear, with more than one meaning', 'short', 'clear', 'wrong', 'read them two ways'],
    ['His room was in *disarray*: clothes and books everywhere.', 'a mess', 'perfect order', 'darkness', 'silence', 'clothes and books everywhere'],
    ['Yehuda was *apprehensive* about the test and could not sleep.', 'worried', 'confident', 'bored', 'lazy', 'could not sleep'],
    ['The king was *benevolent*, always helping the poor.', 'kind and generous', 'cruel', 'strict', 'old', 'always helping the poor'],
    ['The trip cost was *exorbitant*, far more than we could pay.', 'much too high', 'very low', 'fair', 'free', 'far more than we could pay'],
    ['He *procrastinated*, leaving his work until the last night.', 'put off doing it', 'finished early', 'asked for help', 'did it twice', 'until the last night'],
    ['The facts *corroborate* his story. They show he told the truth.', 'support', 'disprove', 'hide', 'change', 'They show he told the truth'],
    ['The hikers *persevered*, climbing on even when it was hard.', 'kept going', 'gave up', 'got lost', 'rested', 'climbing on even when it was hard']
  ],
  S1: [
    ['big', 'same', 'large', 'small', 'loud', 'soft'], ['happy', 'same', 'glad', 'sad', 'tall', 'quick'], ['fast', 'same', 'quick', 'slow', 'loud', 'wet'],
    ['begin', 'same', 'start', 'end', 'sleep', 'carry'], ['shut', 'same', 'close', 'open', 'push', 'hide'], ['tiny', 'same', 'small', 'huge', 'soft', 'old'],
    ['smart', 'same', 'clever', 'foolish', 'tall', 'kind'], ['angry', 'same', 'mad', 'calm', 'late', 'soft'], ['tired', 'same', 'sleepy', 'awake', 'hungry', 'tall'],
    ['afraid', 'same', 'scared', 'brave', 'tired', 'quiet'], ['mend', 'same', 'fix', 'break', 'paint', 'wash'], ['tidy', 'same', 'neat', 'messy', 'tall', 'quick'],
    ['shout', 'same', 'yell', 'whisper', 'sing', 'listen'], ['quiet', 'same', 'silent', 'noisy', 'slow', 'dark'], ['below', 'same', 'under', 'above', 'near', 'after'],
    ['finish', 'same', 'end', 'start', 'try', 'wait'], ['correct', 'same', 'right', 'wrong', 'fast', 'neat'], ['easy', 'same', 'simple', 'hard', 'long', 'loud'],
    ['grin', 'same', 'smile', 'frown', 'wink', 'cry'], ['rich', 'same', 'wealthy', 'poor', 'busy', 'strong'], ['damp', 'same', 'wet', 'dry', 'cold', 'dark'],
    ['sick', 'same', 'ill', 'well', 'sad', 'old'], ['center', 'same', 'middle', 'edge', 'top', 'corner'], ['cold', 'same', 'chilly', 'hot', 'wet', 'dark']
  ],
  S2: [
    ['hot', 'opp', 'cold', 'warm', 'wet', 'loud'], ['up', 'opp', 'down', 'above', 'out', 'high'], ['early', 'opp', 'late', 'soon', 'fast', 'first'],
    ['full', 'opp', 'empty', 'filled', 'heavy', 'big'], ['buy', 'opp', 'sell', 'get', 'pay', 'take'], ['remember', 'opp', 'forget', 'recall', 'learn', 'know'],
    ['strong', 'opp', 'weak', 'powerful', 'tall', 'fast'], ['enter', 'opp', 'exit', 'come in', 'stop', 'open'], ['laugh', 'opp', 'cry', 'giggle', 'sing', 'talk'],
    ['arrive', 'opp', 'leave', 'come', 'wait', 'stay'], ['above', 'opp', 'below', 'over', 'beside', 'near'], ['friend', 'opp', 'enemy', 'pal', 'brother', 'neighbor'],
    ['ask', 'opp', 'answer', 'question', 'wish', 'say'], ['wide', 'opp', 'narrow', 'broad', 'long', 'deep'], ['win', 'opp', 'lose', 'beat', 'play', 'try'],
    ['give', 'opp', 'take', 'hand', 'send', 'show'], ['noisy', 'opp', 'quiet', 'loud', 'busy', 'happy'], ['brave', 'opp', 'afraid', 'bold', 'strong', 'kind'],
    ['always', 'opp', 'never', 'forever', 'often', 'soon'], ['push', 'opp', 'pull', 'shove', 'lift', 'drop'], ['simple', 'opp', 'complicated', 'easy', 'plain', 'small'],
    ['smooth', 'opp', 'rough', 'silky', 'flat', 'shiny'], ['sunrise', 'opp', 'sunset', 'dawn', 'noon', 'morning'], ['float', 'opp', 'sink', 'drift', 'swim', 'fly']
  ],
  S3: [
    ['generous', 'same', 'giving', 'selfish', 'careful', 'proud'], ['generous', 'opp', 'selfish', 'giving', 'honest', 'quiet'], ['ancient', 'opp', 'modern', 'old', 'famous', 'broken'],
    ['brief', 'same', 'short', 'long', 'loud', 'clear'], ['victory', 'opp', 'defeat', 'win', 'battle', 'team'], ['gigantic', 'same', 'huge', 'tiny', 'heavy', 'strange'],
    ['permanent', 'opp', 'temporary', 'lasting', 'strong', 'useful'], ['courage', 'same', 'bravery', 'fear', 'pride', 'speed'], ['expand', 'opp', 'shrink', 'grow', 'move', 'fill'],
    ['wealthy', 'opp', 'poor', 'rich', 'busy', 'famous'], ['purchase', 'same', 'buy', 'sell', 'find', 'hold'], ['accept', 'opp', 'refuse', 'take', 'enjoy', 'share'],
    ['vacant', 'same', 'empty', 'full', 'dirty', 'new'], ['visible', 'opp', 'hidden', 'seen', 'bright', 'near'], ['scarce', 'opp', 'plentiful', 'rare', 'cheap', 'fresh'],
    ['assist', 'same', 'help', 'hinder', 'follow', 'teach'], ['timid', 'opp', 'bold', 'shy', 'calm', 'small'], ['hazard', 'same', 'danger', 'safety', 'puzzle', 'reward'],
    ['maximum', 'opp', 'minimum', 'most', 'middle', 'total'], ['conceal', 'same', 'hide', 'reveal', 'find', 'paint'], ['conceal', 'opp', 'reveal', 'hide', 'cover', 'lose'],
    ['humble', 'opp', 'proud', 'modest', 'kind', 'quiet'], ['inquire', 'same', 'ask', 'answer', 'argue', 'shout'], ['narrow', 'opp', 'wide', 'thin', 'tall', 'wet'],
    ['rapid', 'same', 'fast', 'slow', 'sharp', 'strong']
  ],
  R1: [
    ['telephone', 'tele', 'far', 'hear', 'carry', 'life'], ['television', 'tele', 'far', 'build', 'small', 'heat'], ['audience', 'aud', 'hear', 'see', 'carry', 'earth'],
    ['audio', 'aud', 'hear', 'write', 'life', 'heat'], ['vision', 'vis', 'see', 'hear', 'build', 'small'], ['visible', 'vis', 'see', 'carry', 'sound', 'far'],
    ['transport', 'port', 'carry', 'see', 'life', 'light'], ['portable', 'port', 'carry', 'hear', 'write', 'heat'], ['microphone', 'phon', 'sound', 'light', 'earth', 'build'],
    ['headphones', 'phon', 'sound', 'carry', 'see', 'life'], ['biology', 'bio', 'life', 'earth', 'sound', 'far'], ['biography', 'bio', 'life', 'light', 'carry', 'small'],
    ['geography', 'geo', 'earth', 'life', 'hear', 'heat'], ['autograph', 'graph', 'write', 'see', 'carry', 'earth'], ['paragraph', 'graph', 'write', 'build', 'light', 'hear'],
    ['structure', 'struct', 'build', 'carry', 'sound', 'see'], ['construct', 'struct', 'build', 'carry', 'life', 'far'], ['microscope', 'micro', 'small', 'far', 'heat', 'write'],
    ['photograph', 'photo', 'light', 'sound', 'earth', 'build'], ['thermometer', 'therm', 'heat', 'life', 'carry', 'small'], ['thermos', 'therm', 'heat', 'see', 'write', 'far'],
    ['import', 'port', 'carry', 'write', 'light', 'hear'], ['telescope', 'tele', 'far', 'small', 'life', 'sound'], ['geology', 'geo', 'earth', 'sound', 'carry', 'see']
  ],
  R2: [
    ['erupt', 'rupt', 'break', 'say', 'pull', 'send'], ['interrupt', 'rupt', 'break', 'look', 'believe', 'time'], ['predict', 'dict', 'say', 'throw', 'hand', 'water'],
    ['dictionary', 'dict', 'say', 'break', 'foot', 'pull'], ['inspect', 'spect', 'look', 'send', 'break', 'self'], ['spectator', 'spect', 'look', 'throw', 'water', 'say'],
    ['project', 'ject', 'throw', 'pull', 'believe', 'foot'], ['reject', 'ject', 'throw', 'look', 'time', 'hand'], ['tractor', 'tract', 'pull', 'say', 'send', 'water'],
    ['subtract', 'tract', 'pull', 'throw', 'look', 'self'], ['transmit', 'mit', 'send', 'break', 'foot', 'believe'], ['mission', 'miss', 'send', 'pull', 'say', 'time'],
    ['incredible', 'cred', 'believe', 'break', 'water', 'throw'], ['credit', 'cred', 'believe', 'look', 'pull', 'hand'], ['chronological', 'chron', 'time', 'send', 'foot', 'say'],
    ['chronic', 'chron', 'time', 'throw', 'hand', 'look'], ['describe', 'scrib', 'write', 'break', 'pull', 'water'], ['manuscript', 'script', 'write', 'send', 'believe', 'foot'],
    ['pedal', 'ped', 'foot', 'hand', 'time', 'say'], ['manual', 'manu', 'hand', 'foot', 'break', 'look'], ['aquarium', 'aqua', 'water', 'time', 'throw', 'self'],
    ['automatic', 'auto', 'self', 'water', 'pull', 'foot'], ['perimeter', 'meter', 'measure', 'say', 'send', 'hand'], ['autobiography', 'auto', 'self', 'time', 'break', 'foot']
  ]
};
/* R3, the reverse root lock: "Which word has a root that means far?" Made from R1 and R2: the right word is the root's own word, and the
   three wrong keys are words from the bank with NO root of that meaning in them (checked against every root in the bank).
   [meaning, RIGHT word, wrong x3, root] */
GT_BANK.R3 = (function () {
  var all = GT_BANK.R1.concat(GT_BANK.R2), roots = { scope: 'look' }, out = [], seen = {}, NEAR = { look: 'see', sound: 'hear' };   /* see and look, sound and hear: too close to be a wrong key */
  function nm(m) { return NEAR[m] || m; }
  all.forEach(function (d) { roots[d[1]] = d[2]; });
  function means(w) { var m = {}; Object.keys(roots).forEach(function (r) { if (w.toLowerCase().indexOf(r) >= 0) m[nm(roots[r])] = 1; }); return m; }
  all.forEach(function (d, i) {
    if (seen[d[1]]) return; seen[d[1]] = 1;
    var pool = all.filter(function (e) { return !means(e[0])[nm(d[2])]; }).map(function (e) { return e[0]; }), pick = [];
    for (var k = 0; pick.length < 3 && k < pool.length * 3; k++) { var w = pool[(i * 7 + k * 5 + 3) % pool.length]; if (pick.indexOf(w) < 0) pick.push(w); }
    out.push([d[2], d[0], pick[0], pick[1], pick[2], d[1]]);
  });
  return out;
})();
(function () {
  var AT = { gap: 1, part: 2, clue: 1, twin: 2, root: 2, rootw: 1 };
  function bank(id) { return function () { return GT_BANK[id].map(function (d) { return d.slice(); }); }; }
  var L = [
    { id: 'T1', ch: 't1', op: 'gap', skill: 'READ.FLU.L02.01', name: 'Snap words 1' },
    { id: 'T2', ch: 't1', op: 'gap', skill: 'READ.FLU.L02.01', name: 'Snap words 2' },
    { id: 'L1', ch: 't2', op: 'gap', skill: 'READ.PHON.L02.04', name: 'Word endings' },
    { id: 'L2', ch: 't2', op: 'gap', skill: 'READ.PHON.L03.03', name: 'Silent letters, soft c and g' },
    { id: 'P1', ch: 't3', op: 'part', skill: 'READ.VOC.L03.01', name: 'un- and re-' },
    { id: 'P2', ch: 't3', op: 'part', skill: 'READ.PHON.L04.01', name: 'dis-, mis-, pre-, non-, over-' },
    { id: 'P3', ch: 't3', op: 'part', skill: 'READ.PHON.L04.01', name: '-ful, -less, -er, -ly, -able, -ness' },
    { id: 'V1', ch: 't4', op: 'clue', skill: 'READ.VOC.L04.01', name: 'Clue words 1' },
    { id: 'V2', ch: 't4', op: 'clue', skill: 'READ.VOC.L04.01', name: 'Clue words 2' },
    { id: 'V3', ch: 't4', op: 'clue', skill: 'READ.VOC.L08.02', name: 'Clue words 3' },
    { id: 'S1', ch: 't5', op: 'twin', skill: 'READ.VOC.L05.01', name: 'Same meaning' },
    { id: 'S2', ch: 't5', op: 'twin', skill: 'READ.VOC.L05.01', name: 'Opposites' },
    { id: 'S3', ch: 't5', op: 'twin', skill: 'READ.VOC.L05.01', name: 'Same or opposite' },
    { id: 'R1', ch: 't6', op: 'root', skill: 'READ.VOC.L06.01', name: 'Roots 1' },
    { id: 'R2', ch: 't6', op: 'root', skill: 'READ.VOC.L06.01', name: 'Roots 2' },
    { id: 'R3', ch: 't6', op: 'rootw', skill: 'READ.VOC.L06.01', name: 'Find the root' }
  ];
  L.forEach(function (x) { x.items = bank(x.id); });
  var OP = {}; L.forEach(function (x) { OP[x.id] = x.op; });
  GC_GAMES.tower = {
    id: 'tower',
    name: 'The Word Tower',
    levels: L,
    chapters: [
      { id: 't1', name: 'The Gate Hall' }, { id: 't2', name: 'The Scribe’s Room' }, { id: 't3', name: 'The Workshop' },
      { id: 't4', name: 'The Reading Room' }, { id: 't5', name: 'The Hall of Mirrors' }, { id: 't6', name: 'The Clock Room' }
    ],
    answer: function (lv, d) { var k = AT[OP[lv]]; return k == null || !d || d[k] == null ? null : String(d[k]); },
    /* THE GAME DUEL (row G-E8, docs/games/designs/G-E8.md): the question in plain words and the item's own wrong words (each was checked not
       to fit when the item was made); the Arena adds the right word from answer() and shuffles */
    duel: function (lv, d) {
      var op = OP[lv];
      if (op === 'gap') return { q: d[0].replace('_', '___'), o: d.slice(2, 4) };
      if (op === 'part') return { q: 'Make a word that means “' + d[0] + '”: ' + (d[5] === 'suf' ? d[1] + ' + ___' : '___ + ' + d[1]), o: d.slice(3, 5) };
      /* clue words (V1-V3) stay out of duels for now (review 2026-12-08): the right meaning is the single longest choice in 42-83% of their
         items, so a boy could win by length. They join when their wrong meanings match the right one's length (tests/lib/gameduel.js) */
      if (op === 'clue') return null;
      if (op === 'twin') return { q: 'Which word means ' + (d[1] === 'same' ? 'the same as' : 'the opposite of') + ' “' + d[0] + '”?', o: d.slice(3, 6) };
      if (op === 'root') return { q: 'In “' + d[0] + '”, what does the root “' + d[1] + '” mean?', o: d.slice(3, 6) };
      if (op === 'rootw') return { q: 'Which word has a root that means “' + d[0] + '”?', o: d.slice(2, 5) };
      return null;
    },
    target: function (grade) { return grade != null && grade <= 3 ? 6000 : grade != null && grade <= 5 ? 5000 : 4500; },
    masters: { 'READ.VOC.L03.01': ['P1'], 'READ.PHON.L04.01': ['P1', 'P2', 'P3'], 'READ.VOC.L04.01': ['V1', 'V2'], 'READ.VOC.L05.01': ['S1', 'S2', 'S3'], 'READ.VOC.L06.01': ['R1', 'R2', 'R3'] }
  };
})();
