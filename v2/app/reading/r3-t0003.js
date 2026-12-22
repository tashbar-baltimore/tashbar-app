/* v2/app/reading/r3-t0003.js: Reading Review Room lesson T-0003 ("The Shabbos Street Club and the Clock Tower Mystery", Grade 3) on the shared stage.
   WRITTEN by docs/v2-all/program/rr-port.py from review-room/lessons/T-0003.json (version 6): do not edit here;
   change the Review Room file and run the port again. The maker: rr-stage.js. */
RRS({
"meta": {
"jobId": "T-0003",
"version": 6,
"status": "PREVIEW READY",
"subject": "READ",
"grade": "3",
"unit": "Grade 3 · The Clock Tower Mystery (book 1 of the Grade 3 chapter books)",
"pathPosition": "Grade 3 reading, path position 228, after READ.COMP.L04.01 Five Questions; first of the four Clock Tower lessons (ch. 1-3). Next: READ.LIT.L04.04 (ch. 4-6).",
"builder": "Claude Code session (Dec 13)",
"reviewer": "",
"lastChanged": "2026-12-18",
"from1": {
"lessonId": "READ.COMP.L04.02",
"title": "Prove It: Clock Tower",
"sourceFile": "src/CoreDataC23H1.html",
"sourceVersion": "tashbar-app main @ fe0ac77, 2026-12-13",
"seenHow": "source only; no live playthrough"
},
"playedVersion": 6,
"playedBy": "session play robot (build-kit/play-record.js): laptop 1366x768 and phone 390x844, 2+ misses on purpose",
"playedDate": "2026-12-18"
},
"skill": {
"iCan": "I can prove what I know about a story by pointing to the words in the book, and I can tell a fact the book shows from a guess.",
"buildsOn": [
"T-0001 READ.COMP.L03.05 Who, What, Where, When (Grade 2 step of the 'Prove it with the text' ladder)",
"READ.COMP.L04.01 Five Questions"
],
"ladderStep": "Ladder 'Prove it with the text' (Common Core RL.x.1), Grade 2 to Grade 8. Grade 2: T-0001 READ.COMP.L03.05, answer who, what, where and when from the story. Grade 3 (this lesson, RL.3.1): answer and point to the exact place in the text that proves it; tell a know from a think. Next, Grade 4: READ.COMP.L05.06 Prove It!",
"notThisLesson": [
"why a character acts the way he does (READ.LIT.L04.04, ch. 4-6)",
"who is telling the story (READ.LIT.L04.09)",
"the big lesson of the book (READ.LIT.L04.13)"
]
},
"book": {
"title": "The Shabbos Street Club and the Clock Tower Mystery",
"texts": [
"C23.B2.01",
"C23.B2.02",
"C23.B2.03"
],
"author": "Tashbar (original)",
"art": "Tashbar art library, g3-clock-* (made for Tashbar Baltimore with an AI image tool, owned by the school)"
},
"caseCard": {
"title": "The Case of the Tower Clock",
"slots": [
{
"id": "when",
"label": "Stops at:"
},
{
"id": "what",
"label": "Clue:"
},
{
"id": "glass",
"label": "Only when?"
}
]
},
"scenes": [
{
"type": "hook",
"pic": "/pics/g3-clock-cover.webp",
"alt": "Five boys stand in the snow in front of the shul tower clock at sunset. A black feather floats in the air.",
"title": "The Case of the Tower Clock",
"say": "The shul clock keeps stopping. Why? A good detective does not guess. He proves it. Read chapters 1 to 3.",
"button": "Open the case"
},
{
"type": "tip",
"say": "How a detective proves it",
"rows": [
{
"slot": "glass",
"say": "First pick the answer. It may use other words than the book."
},
{
"slot": "what",
"say": "Then prove it: tap the sentence that shows it is true."
},
{
"slot": "when",
"say": "Maybe and I think mean a guess. A guess is not proof."
}
],
"button": "Let's read",
"pic": "/pics/w48-notebook-clues.webp",
"alt": "A spiral notebook on a park bench with pencil sketches of footprints, a key and a little map."
},
{
"type": "page",
"title": "Quick review from Grade 2",
"text": "Moshe and Zev ran to the park. He kicked the ball over the wall. Zev said, “Oops! I kicked it too hard.”",
"ask": {
"q": "Who kicked the ball over the wall?",
"answer": "Zev",
"hint": "He points to a name. Read on: who says he kicked it?",
"showWhy": "Zev says, “I kicked it too hard.” So he is Zev.",
"kind": "review: track he"
},
"pic": "/pics/g2-draw-c3p3.webp",
"alt": "A boy in a kippah kicks a soccer ball high over a brick wall.",
"picAfter": true
},
{
"type": "watch",
"pic": "/pics/g3-clock-c1.webp",
"alt": "An older man holding a stack of books stands by a library window. Five boys look out at the tower clock.",
"text": "Shimon pointed up at the tower. “The clock says a quarter past four.” The boys played ball for ten minutes. Then Shimon looked up again. The clock still said a quarter past four.",
"say": "Watch me prove something. Avi says: the clock has stopped.",
"demo": [
{
"say": "First I find what the clock says.",
"mark": "a quarter past four."
},
{
"say": "Time went by. Did the clock change?",
"mark": "The boys played ball for ten minutes."
},
{
"say": "Ten minutes later it says the same time.",
"mark": "The clock still said a quarter past four."
},
{
"say": "So I can prove it: the clock has stopped.",
"mark": "The boys played ball for ten minutes.|The clock still said a quarter past four."
}
]
},
{
"type": "page",
"pic": "/pics/g3-clock-c1.webp",
"alt": "An older man holding a stack of books stands by a library window. Five boys look out at the tower clock in the evening light.",
"text": "“Maybe it's just slow,” said Avi. “A slow clock still moves,” said Naftali. “Watch the long hand.” The boys crowded around the window and watched. One minute went by. Then two. Then three. The long black hand did not move at all. “It's stopped,” whispered Dovid.",
"ask": {
"q": "Was Avi right that the clock is just slow?",
"choices": [
"No. It had stopped.",
"Yes. It was a little slow.",
"We can't tell. The clock might move later."
],
"answer": "No. It had stopped.",
"proof": [
"The long black hand did not move at all."
],
"pickHint": "A slow clock still moves. What did the boys see when they watched?",
"hint": "Proof is what the boys found out, not a guess. Find what they saw when they watched.",
"showWhy": "The hand did not move at all, so the clock had stopped. A slow clock still moves.",
"slot": "when",
"fill": "a quarter past four",
"kind": "pick and prove",
"twin": {
"text": "“My watch is just a little slow,” said Ari. He held it up to his ear. There was no ticking at all. The thin hand stood still on the six.",
"q": "Was Ari's watch just slow?",
"choices": [
"No. It had stopped.",
"Yes. It was a little slow.",
"We can't tell. The watch might tick later."
],
"answer": "No. It had stopped.",
"proof": [
"There was no ticking at all.",
"The thin hand stood still on the six."
],
"hint": "Find what Ari heard or saw, not what he said."
}
}
},
{
"type": "page",
"pic": "/pics/g3-clock-c1.webp",
"alt": "An older man holding a stack of books stands by a library window. Five boys look out at the tower clock in the evening light.",
"text": "“Again?” said Reb Shloime. “It stopped yesterday, too, on Shabbos. After Havdalah I climbed up and gave the hand a little push, and it started right up.” “What time did it stop yesterday?” asked Shimon. Reb Shloime thought. “A quarter past four, I think. Yes. A quarter past four.”",
"ask": {
"q": "Chaim says, “That's not an accident. That's a clue.” Why is he right?",
"choices": [
"It stopped at the same time twice.",
"Reb Shloime pushed the hand, and it started.",
"It stopped at a different time each day."
],
"answer": "It stopped at the same time twice.",
"proofAll": true,
"proof": [
[
"It stopped yesterday, too, on Shabbos."
],
[
"A quarter past four."
]
],
"pickHint": "A clue happens again. What does Reb Shloime say about yesterday?",
"hint": "You need two pieces: the day it stopped before, and the time.",
"partNote": "Good. Now find the other piece: the day or the time.",
"showWhy": "It stopped yesterday too, and at the same time. Twice is a clue.",
"kind": "pick and prove, two places",
"twin": {
"text": "Yanky's bike tire was flat on Monday. Abba pumped it up. On Tuesday it was flat again, in the same spot by the gate.",
"q": "Why is the flat tire a clue, not just bad luck?",
"choices": [
"Something keeps happening in one place.",
"Abba pumped it up.",
"It was flat only once."
],
"answer": "Something keeps happening in one place.",
"proofAll": true,
"proof": [
[
"tire was flat on Monday"
],
[
"it was flat again, in the same spot"
]
],
"hint": "Find both days it went flat.",
"partNote": "Good. Now find the other day."
}
}
},
{
"type": "page",
"pic": "/pics/g3-clock-c3.webp",
"alt": "Five boys in a clubhouse. One writes in a notebook on a bucket. Others sit by a hand-drawn map and a plate of rugelach.",
"text": "That night, the club met in the clubhouse. “What do we know?” asked Naftali. “It stops,” said Dovid. “And a push starts it again,” added Avi. Naftali tapped his pencil. “A clock that is broken stays broken,” he said. “A push should not fix it. Something is stopping this clock on purpose. Or someone.”",
"ask": {
"q": "Why is Naftali sure the clock is not just broken?",
"choices": [
"It runs again after a small help.",
"It stops at the same time every day.",
"Someone is stopping it on purpose."
],
"answer": "It runs again after a small help.",
"proof": [
[
"a push starts it again,"
],
[
"A clock that is broken stays broken,",
"A push should not fix it."
]
],
"pickHint": "What does a broken clock do? What did this clock do?",
"hint": "You need two pieces: what this clock does after a push, and what a broken clock does.",
"showWhy": "A broken clock stays broken. This one starts with a push, so it is not just broken.",
"kind": "pick and prove (reason)",
"twin": {
"text": "Moshe's bike light went dark. “It is broken,” said Eli. Moshe tapped it once. The light came on and stayed on. A broken light stays dark when you tap it.",
"q": "Why is Moshe sure the light is not broken?",
"choices": [
"It came on after one tap.",
"It went dark on the ride home.",
"Eli said it was broken."
],
"answer": "It came on after one tap.",
"proof": [
[
"The light came on and stayed on."
],
[
"A broken light stays dark when you tap it."
]
],
"hint": "You need two pieces: what this light did, and what a broken light does.",
"proofAll": true,
"partNote": "Good. Now find the other piece."
},
"proofAll": true,
"partNote": "Good. Now find the other piece: what a broken clock does, or what the push did."
}
},
{
"type": "page",
"pic": "/pics/g3-clock-c2-left.webp",
"alt": "An old man in a tool apron listens closely to big brass gears while four boys watch.",
"text": "Zeidy walked all around the frame, looking at every gear. He oiled two of them with a tiny can. Then he listened for a long time with his ear close to the gears. At last he stood up. “There is nothing wrong in here,” he said. “The gears are old, but they are strong enough.”",
"ask": {
"q": "Do the boys KNOW the gears are fine, or only THINK so?",
"choices": [
"They know. Zeidy inspected the clock and found it fine.",
"They only think so. It is only a guess about the gears.",
"They know. Zeidy oiled two of the gears."
],
"answer": "They know. Zeidy inspected the clock and found it fine.",
"proof": [
[
"looking at every gear."
],
[
"There is nothing wrong in here,"
]
],
"pickHint": "Did someone really look at the gears? What did he find?",
"hint": "A know comes from someone who looked. You need two pieces: that he looked, and what he found.",
"showWhy": "Zeidy looked at every gear and found nothing wrong. That is a know.",
"kind": "know or think",
"twin": {
"text": "“The ice is thick,” said Yossi. “I think we can skate.” Abba went to the pond. He cut a small hole. He measured the ice. “It is five inches thick,” he said. “That is safe.”",
"q": "Do the boys KNOW the ice is safe, or only THINK so?",
"choices": [
"They know. Abba measured it.",
"They only think so. Yossi guessed.",
"They know. Yossi said the ice is thick."
],
"answer": "They know. Abba measured it.",
"proof": [
"He measured the ice.",
"“It is five inches thick,” he said."
],
"hint": "A know comes from someone who checked. Find who checked."
},
"proofAll": true,
"partNote": "Good. Now find the other piece: what he looked at, or what he found."
}
},
{
"type": "page",
"pic": "/pics/g3-clock-c2.webp",
"alt": "An old man in a tool apron listens to big brass gears. By a round window, a boy holds up a long black feather. Boys watch.",
"text": "While everyone else watched Zeidy, Shimon walked to the small round window. There, on the sill, lay a feather. It was long and shiny and black. Shimon looked carefully at the long hand. Near the tip were tiny pale lines in the black paint. Three little scratches, then three more, side by side.",
"ask": {
"q": "What clue was on the sill by the little round window?",
"choices": [
"Something from a bird",
"Scratches in black paint",
"A gear from the clock"
],
"answer": "Something from a bird",
"proof": [
"There, on the sill, lay a feather."
],
"pickHint": "Where did Shimon walk? What lay on the sill?",
"hint": "Follow Shimon. Find what he saw at the window.",
"showWhy": "On the sill lay a feather. A feather comes from a bird.",
"slot": "what",
"fill": "a black feather",
"kind": "pick and prove",
"twin": {
"text": "The cookies were gone from the plate. Ari looked under the table. There lay a soft gray hair. Next to it was one small paw print.",
"q": "What clue did Ari find under the table?",
"choices": [
"Something a pet left behind",
"Something Ima left behind",
"A crumb from the cookies"
],
"answer": "Something a pet left behind",
"proof": [
"There lay a soft gray hair.",
"Next to it was one small paw print."
],
"hint": "Follow Ari. Find what he saw under the table."
}
},
"picAfter": true
},
{
"type": "page",
"pic": "/pics/g3-clock-cover.webp",
"alt": "Five boys stand in the snow in front of the shul tower clock at sunset. A black feather floats in the air.",
"text": "That afternoon, the boys sat on the shul steps, watching the tower. The sun was shining, low and golden. The glare off the clock face was so bright that they had to squint. “Four fifteen,” said Chaim. The long black hand reached the three. And there it stayed. “It stopped,” said Avi. “Again.”",
"ask": {
"q": "What was the weather like when the clock stopped this time?",
"choices": [
"Bright and sunny",
"Dim, because the sun was low",
"Gray, like the days it rained"
],
"answer": "Bright and sunny",
"proof": [
"The sun was shining, low and golden.",
"The glare off the clock face was so bright that they had to squint."
],
"pickHint": "Weather words tell about the sky and the light.",
"hint": "Find the words about the sky and the light that afternoon.",
"showWhy": "The sun was shining, and the light was so bright they squinted.",
"kind": "pick and prove",
"twin": {
"text": "The game was called off. Rain beat on the windows. Gray clouds hid the sun. The wind bent the trees in the yard.",
"q": "What was the weather like when the game was called off?",
"choices": [
"Rainy and windy",
"Bright and sunny",
"Cold and snowy"
],
"answer": "Rainy and windy",
"proof": [
"Rain beat on the windows.",
"The wind bent the trees in the yard."
],
"hint": "Find the words about the sky, the rain and the wind."
}
},
"picAfter": true
},
{
"type": "page",
"pic": "/pics/g3-clock-c3.webp",
"alt": "Five boys in a clubhouse. One writes in a notebook on a bucket. Others sit by a hand-drawn map and a plate of rugelach.",
"text": "“I think a giant moth is eating the gears,” said Dovid. “I think somebody climbs up and stops it,” said Avi. “I can cross that one out,” said Chaim. “Reb Shloime locks the tower door every night. And the clock stops in the afternoon, when the whole street can see the tower. Nobody could climb up there without being seen.”",
"ask": {
"q": "Chaim crosses out Avi's idea. What is his proof?",
"choices": [
"It stops when lots of people are watching.",
"It stops in the morning, when nobody is out.",
"Reb Shloime locks the tower door every night."
],
"answer": "It stops when lots of people are watching.",
"proof": [
"And the clock stops in the afternoon, when the whole street can see the tower.",
"Nobody could climb up there without being seen."
],
"pickHint": "When does the clock stop? Who would see a climber then?",
"hint": "Proof must fit the time the clock stops. When does it stop?",
"showWhy": "It stops in the afternoon, when the whole street sees the tower. A climber would be seen.",
"kind": "pick and prove (knock out a guess)",
"twin": {
"text": "Someone rang the bell at night. “A boy did it for fun,” said Dovi. Shmuli shook his head. “It rings at two in the morning. Every boy on this street is asleep then.”",
"q": "Shmuli crosses out Dovi's idea. What is his proof?",
"choices": [
"No boy is awake then to do it.",
"Boys are out playing at that time.",
"The bell is too high to reach."
],
"answer": "No boy is awake then to do it.",
"proof": [
"It rings at two in the morning.",
"Every boy on this street is asleep then."
],
"hint": "Proof must fit the time the bell rings. When does it ring?"
}
}
},
{
"type": "page",
"pic": "/pics/g3-clock-c3.webp",
"alt": "Five boys in a clubhouse. One writes in a notebook on a bucket. Others sit by a hand-drawn map and a plate of rugelach.",
"text": "“It did not stop last Thursday,” said Shimon. “I remember. It rained all day.” “And Friday was cloudy,” said Chaim. “Gray and cold.” “And Shabbos was sunny,” said Avi. “And Sunday. And today.” Naftali's pencil flew across the page. “Why would a clock care about the sun?” asked Dovid. Nobody had an answer.",
"ask": {
"q": "What is the same about every day the clock stopped?",
"choices": [
"It stops only on sunny days.",
"It stops every time it is a Shabbos.",
"It stops on the days when it rains."
],
"answer": "It stops only on sunny days.",
"proofAll": true,
"proof": [
[
"And Shabbos was sunny,",
"And Sunday.",
"And today."
],
[
"It did not stop last Thursday,",
"It rained all day.",
"And Friday was cloudy,",
"Gray and cold."
]
],
"pickHint": "Which days did it stop? Which days did it keep going? What was different?",
"hint": "Compare days. Find one day it stopped, and one day it did not. What was different?",
"partNote": "Good, that is one day. Now find a day that was different.",
"showWhy": "It stopped on sunny days. On the rainy and cloudy days, it did not stop.",
"slot": "glass",
"fill": "on sunny days",
"kind": "pick and prove, across days",
"twin": {
"text": "The dog barked on Monday, when the mailman came. It barked on Wednesday, when the mailman came. On Tuesday no mail came, and the dog was quiet.",
"q": "When does the dog bark?",
"choices": [
"When the mailman comes",
"On Mondays",
"All day long"
],
"answer": "When the mailman comes",
"proofAll": true,
"proof": [
[
"The dog barked on Monday, when the mailman came.",
"It barked on Wednesday, when the mailman came."
],
[
"On Tuesday no mail came, and the dog was quiet."
]
],
"hint": "Compare days. Find a day it barked, and a day it was quiet.",
"partNote": "Good. Now find a day that was different."
}
}
},
{
"type": "twins"
},
{
"type": "because",
"pic": "/pics/g3-clock-c3.webp",
"alt": "Five boys in a clubhouse. One writes in a notebook on a bucket. Others sit by a hand-drawn map and a plate of rugelach.",
"q": "Why does the clock stop? Say it with proof.",
"answers": [
{
"t": "The clock stops on sunny days",
"ok": true
},
{
"t": "The clock stops when it rains",
"why": "It rained on Thursday, and it did not stop."
},
{
"t": "A moth eats the gears",
"why": "That was only Dovid's guess. A guess is not proof."
}
],
"proofs": [
{
"t": "And Shabbos was sunny. And Sunday. And today.",
"ok": true,
"why": "Every day it stopped was sunny."
},
{
"t": "I think a giant moth is eating the gears.",
"why": "I think means a guess. A guess is not proof."
},
{
"t": "The gears are old, but they are strong enough.",
"why": "True, but it is about the gears, not the sun."
}
]
},
{
"type": "solved",
"say": "Case notes proved!",
"stamp": "Proved!",
"pic": "/pics/g3-clock-c7.webp",
"alt": "A boy in pajamas writes in his notebook in bed by a lamp. A black feather lies on the quilt."
},
{
"type": "case",
"title": "New case: The Kite in the Tree",
"pic": "/pics/core-math-geo0401-today.webp",
"alt": "Boys with backpacks walk down a street and point up at a kite in a tree.",
"text": "On the way home, Avi stopped under the big tree on the corner. “Look up,” he said. A red kite was stuck in the branches. “It must have been there since the rain last week,” said Naftali. Chaim shook his head. “I walked past here this morning, and the tree was empty.”",
"asks": [
{
"q": "Is Naftali's idea proved?",
"choices": [
"No. It is only his guess.",
"No. Chaim saw the kite fall.",
"Yes. It rained last week."
],
"answer": "No. It is only his guess.",
"proof": [
"“It must have been there since the rain last week,” said Naftali."
],
"pickHint": "Did Naftali see it happen? Look for guess words.",
"hint": "Must have is like maybe: a guess. Find his words.",
"showWhy": "Must have means he is guessing. He did not see it.",
"slot": "think",
"icon": "what",
"label": "Proved?",
"kind": "know or think",
"twin": {
"text": "The ball was on the roof. “It must have been the wind,” said Gavriel. Nobody saw how it got there. Nobody saw it fly up.",
"q": "Is Gavriel's idea proved?",
"choices": [
"No. It is only his guess.",
"No. Gavriel saw it fly up.",
"Yes. The ball is on the roof."
],
"answer": "No. It is only his guess.",
"proof": [
"“It must have been the wind,” said Gavriel.",
"Nobody saw how it got there."
],
"hint": "Must have is like maybe: a guess. Find his words."
}
},
{
"q": "What does Chaim know about the kite?",
"choices": [
"It got stuck after this morning.",
"It got stuck in last week's rain.",
"It is a red kite."
],
"answer": "It got stuck after this morning.",
"proof": [
"“I walked past here this morning, and the tree was empty.”"
],
"pickHint": "What did Chaim see this morning?",
"hint": "A know comes from what someone saw. What did Chaim see?",
"showWhy": "The tree was empty this morning, so the kite came later.",
"slot": "proof",
"icon": "glass",
"label": "Proof:",
"kind": "pick and prove",
"twin": {
"text": "“The milk must be old,” said Eli. Abba shook his head. “I bought it this morning.”",
"q": "What does Abba know about the milk?",
"choices": [
"It is new from today.",
"It is old.",
"Eli bought it."
],
"answer": "It is new from today.",
"proof": [
"“I bought it this morning.”"
],
"hint": "A know comes from what someone did or saw. What did Abba do?"
}
}
]
},
{
"type": "twins"
},
{
"type": "check",
"title": "Last case. You do it alone!",
"unseen": true,
"pic": "/pics/core-math-meas0403-today.webp",
"alt": "A grandfather and boys work in a vegetable garden on a sunny day.",
"picAfter": true,
"text": "Zeidy planted six tomato plants in the garden. On Tuesday morning, two of them were gone. Only holes were left in the dirt. “I bet a rabbit took them,” said Dovid. Shimon knelt down. Next to the holes were boot prints. A small garden shovel lay in the grass.",
"asks": [
{
"q": "Which idea is only a guess?",
"choices": [
"A rabbit took the plants.",
"Two plants were gone.",
"There were boot prints."
],
"answer": "A rabbit took the plants.",
"proof": [
"“I bet a rabbit took them,” said Dovid."
],
"slot": "idea",
"icon": "what",
"label": "Guess:",
"kind": "know or think"
},
{
"q": "Who took the plants?",
"choices": [
"A person took them, not an animal.",
"A rabbit took them.",
"A rabbit took them, because Dovid said so."
],
"answer": "A person took them, not an animal.",
"proof": [
"Next to the holes were boot prints.",
"A small garden shovel lay in the grass."
],
"slot": "clue",
"icon": "glass",
"label": "Proof:",
"kind": "pick and prove"
}
]
},
{
"type": "done",
"say": "You proved it like a real detective!",
"pic": "/pics/core-f-cast-b23.webp",
"alt": "Four boys in a garage clubhouse with a map and jars of gears. Their grandfather stands in the doorway."
}
]
});
