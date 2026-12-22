/* v2/app/reading/r2-t0023.js: Reading Review Room lesson T-0023 ("The Robot Rabbit", Grade 2) on the shared stage.
   WRITTEN by docs/v2-all/program/rr-port.py from review-room/lessons/T-0023.json (version 5): do not edit here;
   change the Review Room file and run the port again. The maker: rr-stage.js. */
RRS({
"meta": {
"jobId": "T-0023",
"version": 5,
"status": "PREVIEW READY",
"subject": "READ",
"grade": "2",
"unit": "Grade 2 · Story Detectives",
"pathPosition": "New for 2.0. Suggested place: Grade 2 reading, after READ.LIT.L03.01 Retell It (T-0009), before the Grade 2 character lessons.",
"builder": "Claude Code session (Dec 14)",
"reviewer": "",
"lastChanged": "2026-12-15",
"from1": {
"lessonId": "(none)",
"title": "New for 2.0: fills a gap",
"seenHow": "1.0 has no lesson for this skill in this grade"
},
"playedVersion": 5,
"playedBy": "session play robot (build-kit/play-record.js): laptop 1366x768 and phone 390x844, 2+ misses on purpose",
"playedDate": "2026-12-15"
},
"skill": {
"iCan": "I can tell how different characters see the same thing, from what each one says and does.",
"buildsOn": [
"T-0001 READ.COMP.L03.05 Who, What, Where, When",
"T-0009 READ.LIT.L03.01 Retell It"
],
"ladderStep": "Ladder 'Point of view and the author' (Common Core RL.x.6), Grades 2 to 8. Grade 2 (this lesson, RL.2.6): notice how characters see the same event in different ways (the read-aloud voices part is left out: no audio). Next, Grade 3: T-0024 Whose View? Mine or Theirs (tell my own view from the narrator's and the characters'). Then G4 T-0025 Who's Telling?, G5 T-0026 The Narrator's View, G6 T-0027 (new), G7 T-0028 Whose View?, G8 T-0029 Dramatic Irony.",
"notThisLesson": [
"reading each character's lines in a different voice (RL.2.6 read-aloud part; needs audio)",
"first person and third person narrators (Grade 4, T-0025)"
]
},
"book": {
"title": "The Robot Rabbit",
"texts": [
"F.G2.05.1",
"F.G2.05.2",
"F.G2.05.3"
],
"author": "Tashbar (original)",
"art": "Tashbar art library, g2-robot-* (made for Tashbar Baltimore with an AI image tool, owned by the school)"
},
"caseCard": {
"title": "How they see it",
"slots": [
{
"id": "abba",
"icon": "who",
"label": "Abba:"
},
{
"id": "shmuli",
"icon": "who",
"label": "Shmuli:"
},
{
"id": "dov",
"icon": "who",
"label": "Dov:"
},
{
"id": "rabbi",
"icon": "who",
"label": "Rabbi Gold:"
}
]
},
"scenes": [
{
"type": "hook",
"pic": "/pics/g2-robot-cover.webp",
"alt": "In a bright classroom Shmuli holds a basket with a homemade tin-can robot rabbit. The real rabbit Hop peeks out beside it. Dov and the class grin.",
"title": "Same thing, different eyes",
"say": "Shmuli wants to bring Hop to show and tell. Four people see it four ways. How does each see it?",
"button": "Open the book"
},
{
"type": "tip",
"say": "How to tell how someone sees it",
"rows": [
{
"slot": "who",
"say": "Find who it is. Look for “said Abba” or “said Dov.”"
},
{
"slot": "what",
"say": "Read what he says. His words show how he sees it."
},
{
"slot": "glass",
"say": "Look at what he does: a smile, a sad face, big eyes (shocked). That shows it too."
}
],
"button": "Show me",
"pic": "/pics/eyeglasses-wooden-frame.webp",
"alt": "A pair of eyeglasses on a wooden table."
},
{
"type": "page",
"title": "Quick review from Grade 1",
"pic": "/pics/g1-hop-p3.webp",
"alt": "Shmuli looks puzzled at an empty round mat while Abba, in his hat and coat, looks on.",
"text": "Hop's mat was empty. “Where is Hop?” said Shmuli. “I will help you look,” said Abba.",
"ask": {
"q": "Who says he will help look for Hop?",
"answer": "Abba",
"hint": "Two people talk. Find the name right after the words about helping.",
"showWhy": "“I will help you look,” said Abba. So Abba says it.",
"kind": "review (Grade 1): who is talking"
},
"picAfter": true
},
{
"type": "watch",
"pic": "/pics/raindrops-on-branch.webp",
"alt": "Drops of rain hang on a green leafy branch.",
"text": "It began to rain. “Oh no,” said Avi. “No ball game.” Naftali smiled. “Good! My plant gets a drink.”",
"say": "Watch me. Two boys see the same rain. Do they see it the same way?",
"demo": [
{
"say": "First, what happens? It rains. Both boys see the same rain.",
"mark": "It began to rain."
},
{
"say": "Avi says “Oh no” and “No ball game.” Avi sees the rain as bad news.",
"mark": "“Oh no,” said Avi.|No ball game."
},
{
"say": "Naftali smiles. His plant gets a drink. Naftali sees the rain as good news.",
"mark": "Naftali smiled.|My plant gets a drink."
},
{
"say": "Same rain, two ways to see it. Now you try, with a whole book!",
"mark": "It began to rain."
}
]
},
{
"type": "page",
"pic": "/pics/g2-robot-c1p1.webp",
"alt": "In a warm classroom Rabbi Gold tells the boys about show and tell. Shmuli lights up, thinking of his rabbit Hop.",
"text": "Rabbi Gold had big news. “Bring something fun for show and tell!” Shmuli had just the thing. Hop!",
"ask": {
"q": "How does Shmuli feel about show and tell?",
"choices": [
"He is glad. He knows what to bring.",
"He is sad. He has nothing to bring.",
"He thinks show and tell is not fun."
],
"answer": "He is glad. He knows what to bring.",
"proof": [
"Shmuli had just the thing."
],
"pickHint": "Read the end of the page. Does Shmuli have something to bring?",
"hint": "Find the words that show Shmuli already has a plan.",
"showWhy": "Shmuli had just the thing: Hop! He knows what to bring, so he is glad.",
"twin": {
"text": "Rebbe said, “Bring a leaf to class!” Gavi had just the one. A big red leaf!",
"q": "How does Gavi feel about bringing a leaf?",
"choices": [
"He is glad. He has one to bring.",
"He is sad. He has no leaf.",
"He thinks leaves are not fun."
],
"answer": "He is glad. He has one to bring.",
"proof": [
"Gavi had just the one."
],
"hint": "Find the words that show Gavi already has a leaf."
}
},
"picAfter": true
},
{
"type": "page",
"pic": "/pics/g2-robot-c1p2.webp",
"alt": "At the kitchen table Abba kindly shakes his head. Shmuli is sad. Hop looks up from a chair.",
"text": "“Oh, no,” said Abba. “No pets in class. Hop has to stay home.” Shmuli's smile went away.",
"ask": {
"q": "How does Abba see Shmuli's plan?",
"choices": [
"A rabbit does not go in school.",
"Hop would love to come to class.",
"Shmuli's plan makes Abba smile a lot."
],
"answer": "A rabbit does not go in school.",
"proof": [
"No pets in class.",
"Hop has to stay home."
],
"pickHint": "Read what Abba says. Is he happy with the plan?",
"hint": "Find Abba's words. What does he say about pets?",
"showWhy": "Abba says no pets in class. Hop has to stay home. Shmuli's smile went away.",
"slot": "abba",
"fill": "No pets in class",
"twin": {
"text": "Moshe wanted to bring his ball to shul. “No balls in shul,” said Zeidy. “It stays here.”",
"q": "How does Zeidy see Moshe's plan?",
"choices": [
"A ball is for outside, not here.",
"A ball is fun to bring to shul.",
"Zeidy is glad to see the ball."
],
"answer": "A ball is for outside, not here.",
"proof": [
"No balls in shul,",
"It stays here."
],
"hint": "Find Zeidy's words. Is he happy with the plan?"
}
},
"picAfter": true
},
{
"type": "page",
"pic": "/pics/g2-robot-c1p3.webp",
"alt": "In his backyard Dov tapes a cardboard-box rocket. Shmuli walks over looking glum.",
"text": "Dov was making a box rocket. Shmuli came by. “I can't bring Hop,” said Shmuli. “What can I do?”",
"ask": {
"q": "How does Shmuli see the trouble now?",
"choices": [
"He is stuck. He has no plan.",
"He wants to make a rocket like Dov.",
"He is happy that Hop can't come."
],
"answer": "He is stuck. He has no plan.",
"proof": [
"What can I do?"
],
"pickHint": "Shmuli asks Dov a question. What does his question show?",
"hint": "Find the question Shmuli asks. It shows how he feels.",
"showWhy": "Shmuli asks what he can do. He does not know. He is stuck.",
"slot": "shmuli",
"fill": "Sad and stuck",
"twin": {
"text": "Ezra had a test. His pen broke. “My pen broke,” said Ezra. “What can I do?”",
"q": "How does Ezra see the trouble?",
"choices": [
"He is stuck. He has no plan.",
"He has a new pen to use.",
"He is happy to have a test."
],
"answer": "He is stuck. He has no plan.",
"proof": [
"What can I do?"
],
"hint": "Find the question Ezra asks. What does it show?"
}
},
"picAfter": true
},
{
"type": "page",
"pic": "/pics/g2-robot-c1p4.webp",
"alt": "Dov looks out of his box rocket and Shmuli kneels with a big idea. Both are excited.",
"text": "Dov looked at his rocket. Then he looked at Shmuli. “Let's make a robot,” he said. “A robot rabbit!”",
"ask": {
"q": "Shmuli is stuck with a big trouble. How does Dov see it?",
"choices": [
"As a thing they can fix.",
"As a sad day for his rocket.",
"As a time to fly his rocket."
],
"answer": "As a thing they can fix.",
"proof": [
"“Let's make a robot,” he said.",
"A robot rabbit!"
],
"pickHint": "Is Dov stuck like Shmuli? What does he want to do?",
"hint": "Find Dov's idea. What does he say they should make?",
"showWhy": "Dov has an idea right away: a robot rabbit. He sees a way to fix it.",
"slot": "dov",
"fill": "We can fix it!",
"twin": {
"text": "Ezra's pen broke. Gedalya looked in his bag. “Use my pencil,” he said. “I have two!”",
"q": "Ezra is stuck. How does Gedalya see it?",
"choices": [
"As a thing he can fix.",
"As a broken pen to throw out.",
"As a reason to keep his pencils."
],
"answer": "As a thing he can fix.",
"proof": [
"“Use my pencil,” he said."
],
"hint": "Find Gedalya's idea. What does he say Ezra can use?"
}
},
"picAfter": true
},
{
"type": "page",
"pic": "/pics/g2-robot-c2p1.webp",
"alt": "At a table with a basket, two paper cups, a tin can and tape, Dov sketches a plan while Shmuli and Hop watch.",
"text": "They got a basket and two cups. They got a can and tape. Dov drew a plan."
},
{
"type": "page",
"pic": "/pics/g2-robot-c2p1.webp",
"alt": "At a table with a basket, two paper cups, a tin can and tape, Dov sketches a plan while Shmuli and Hop watch.",
"text": "The can was the body. The cups were long rabbit ears."
},
{
"type": "page",
"pic": "/pics/g2-robot-c2p2.webp",
"alt": "The boys build Robo-Hop: a tin-can body, paper-cup ears, one of them brown, and a pink nose. Hop watches.",
"text": "One cup was brown, just like Hop's ear. They made a pink nose.",
"ask": {
"q": "Why do you think the boys make one ear brown?",
"choices": [
"To look like the real Hop.",
"So it looks like Dov's rocket.",
"So the robot looks different from Hop."
],
"answer": "To look like the real Hop.",
"proof": [
"One cup was brown, just like Hop's ear."
],
"pickHint": "Who is the robot made to look like?",
"hint": "Find the words that say what the brown cup is like.",
"showWhy": "Hop has a brown ear. So a brown cup makes the robot look like Hop.",
"twin": {
"text": "Yitzy drew his cat Mitzi. He made one paw white. Mitzi has a white paw too.",
"q": "Why do you think Yitzy makes one paw white?",
"choices": [
"To look like the real Mitzi.",
"So it looks different from Mitzi.",
"So it looks like a dog."
],
"answer": "To look like the real Mitzi.",
"proof": [
"Mitzi has a white paw too."
],
"hint": "Find what the real cat looks like."
}
}
},
{
"type": "page",
"pic": "/pics/g2-robot-c2p3.webp",
"alt": "Dov sticks a big red button on Robo-Hop's back. Shmuli and Hop grin.",
"text": "Dov put a button on his back. “Press it, and he will hop,” he said. The boys began to grin."
},
{
"type": "page",
"pic": "/pics/g2-robot-c2p4.webp",
"alt": "The boys set up Robo-Hop by the basket. The real Hop creeps in to hide.",
"text": "“He needs a name,” said Shmuli. “Robo-Hop!” said Dov. Hop hid in the basket. No one saw him.",
"ask": {
"q": "Who knows that the real Hop is in the basket?",
"choices": [
"No one. Only we know.",
"Dov knows. He made the robot.",
"Shmuli knows. It is his rabbit."
],
"answer": "No one. Only we know.",
"proof": [
"No one saw him."
],
"pickHint": "Read the last two sentences. Did the boys see Hop?",
"hint": "Find the words that tell who saw Hop.",
"showWhy": "No one saw Hop hide. The boys do not know. Only we, the readers, know.",
"twin": {
"text": "Mitzi hid under the bed. Yitzy and Chaim looked and looked. No one saw her.",
"q": "Which boy knows where Mitzi is?",
"choices": [
"No boy. Only we know.",
"Yitzy knows. He saw her hide.",
"Chaim knows. He looked there."
],
"answer": "No boy. Only we know.",
"proof": [
"No one saw her."
],
"hint": "Find the words that tell who saw Mitzi."
}
},
"picAfter": true
},
{
"type": "page",
"pic": "/pics/g2-robot-c3p1.webp",
"alt": "In class Shmuli proudly holds up the basket with Robo-Hop. Dov and the boys watch. Rabbi Gold looks on.",
"text": "Shmuli held up the basket. “This is Robo-Hop,” he said. “He is a robot rabbit.” No one made a sound.",
"ask": {
"q": "How does the class take Robo-Hop at first?",
"choices": [
"They are very quiet.",
"They are scared of the robot.",
"They clap for Robo-Hop."
],
"answer": "They are very quiet.",
"proof": [
"No one made a sound."
],
"pickHint": "Are the boys loud or quiet? Look at the last sentence.",
"hint": "Find the words that tell what the class did. Is there any sound?",
"showWhy": "No one made a sound. They did not laugh or clap yet.",
"twin": {
"text": "Rebbe held up a big shell. “This is from the sea,” he said. The boys did not make a sound.",
"q": "How do the boys take the shell at first?",
"choices": [
"They are very quiet.",
"They are scared of the shell.",
"They clap for the shell."
],
"answer": "They are very quiet.",
"proof": [
"The boys did not make a sound."
],
"hint": "Find the words that tell what the boys did. Are they loud or quiet?"
}
}
},
{
"type": "page",
"pic": "/pics/g2-robot-c3p2.webp",
"alt": "Shmuli presses the red button and the basket shakes. Dov points. Rabbi Gold's eyes go big.",
"text": "Shmuli pressed the button. Nothing! The basket began to shake. “He can hop!” said Dov. Rabbi Gold's eyes got big.",
"ask": {
"q": "The basket shakes. How do Dov and Rabbi Gold see it?",
"choices": [
"Dov is glad. The rebbe is shocked.",
"Both know the real Hop is inside it now.",
"Dov is scared. The rebbe is angry."
],
"answer": "Dov is glad. The rebbe is shocked.",
"proof": [
"“He can hop!” said Dov.",
"Rabbi Gold's eyes got big."
],
"proofAll": true,
"partNote": "Good! That shows one of them. Now find the other one.",
"pickHint": "Read what Dov says. Then look at Rabbi Gold's eyes.",
"hint": "Find two things: what Dov says, and what happens to Rabbi Gold's eyes.",
"showWhy": "Dov says the robot can hop. Big eyes show Rabbi Gold is shocked.",
"twin": {
"text": "The lamp went on. “I did it!” said Tzvi. Zeidy's eyes got big.",
"q": "The lamp goes on. How do Tzvi and Zeidy see it?",
"choices": [
"The boy is proud. Zeidy is shocked.",
"Both of them are sad.",
"Tzvi is scared. Zeidy is mad."
],
"answer": "The boy is proud. Zeidy is shocked.",
"proof": [
"“I did it!” said Tzvi.",
"Zeidy's eyes got big."
],
"proofAll": true,
"partNote": "Good! That shows one of them. Now find the other one.",
"hint": "Find two things: what Tzvi says, and what Zeidy's eyes do."
}
},
"picAfter": true
},
{
"type": "page",
"pic": "/pics/g2-robot-c3p3.webp",
"alt": "The real Hop leaps out of the basket. Robo-Hop tips over on the rug. Shmuli and the class gasp and smile.",
"text": "Out of the basket hopped the real Hop! Robo-Hop fell. Clank! “Hop!” said Shmuli. “You came to class!”",
"ask": {
"q": "Was Dov right about why the basket shook?",
"choices": [
"No. Hop made it shake.",
"Yes. The robot really did hop.",
"No. Dov shook it."
],
"answer": "No. Hop made it shake.",
"proof": [
"Out of the basket hopped the real Hop!"
],
"pickHint": "Who came out? What did Robo-Hop do?",
"hint": "Find the words that tell who hopped out.",
"showWhy": "The real Hop came out of the basket. The robot just fell. So Dov was not right.",
"twin": {
"text": "Levi said, “My robot can talk!” Then Yanky came out from behind it. “Hello!” said Yanky.",
"q": "Was Levi right that his robot can talk?",
"choices": [
"No. Yanky did the talking.",
"Yes. The robot said hello.",
"No. Levi said hello."
],
"answer": "No. Yanky did the talking.",
"proof": [
"Then Yanky came out from behind it.",
"“Hello!” said Yanky."
],
"hint": "Find who came out, and who said hello."
}
},
"picAfter": true
},
{
"type": "page",
"pic": "/pics/g2-robot-c3p4.webp",
"alt": "The boys clap. Rabbi Gold smiles and holds Hop. Shmuli hugs Robo-Hop.",
"text": "The boys clapped. Rabbi Gold smiled. “Hop can stay for the day,” he said. “But next time, bring the robot!”",
"ask": {
"q": "How does Rabbi Gold see it at the end?",
"choices": [
"Hop may come for a day, just this once.",
"He is angry, so he sends Hop home at once.",
"He wants Hop in class every single day."
],
"answer": "Hop may come for a day, just this once.",
"proof": [
"“Hop can stay for the day,”",
"next time, bring the robot!"
],
"proofAll": true,
"partNote": "Yes! Rabbi Gold says two things. Find the other one.",
"pickHint": "Rabbi Gold says two things. What about today? What about next time?",
"hint": "Find what he says about today, and what he says about next time.",
"showWhy": "Hop may stay today. Next time, bring the robot. So Hop may come just this once.",
"slot": "rabbi",
"fill": "OK today, not again",
"twin": {
"text": "Pinchas brought his dog to school. Rebbe smiled. “He can stay today,” he said. “But next time, he stays home!”",
"q": "How does Rebbe see it at the end?",
"choices": [
"The dog may stay for a day, just this once.",
"He is angry and sends the dog out.",
"He wants the dog in class every day."
],
"answer": "The dog may stay for a day, just this once.",
"proof": [
"He can stay today,",
"But next time, he stays home!"
],
"proofAll": true,
"partNote": "Yes! Rebbe says two things. Find the other one.",
"hint": "Find what Rebbe says about today, and about next time."
}
},
"picAfter": true
},
{
"type": "twins"
},
{
"type": "because",
"pic": "/pics/g2-robot-c1p4.webp",
"alt": "Dov looks out of his box rocket and Shmuli kneels with a big idea. Both are excited.",
"q": "How does Dov see Shmuli's trouble? Say it with proof.",
"answers": [
{
"t": "Dov sees a way to fix it",
"ok": true
},
{
"t": "Dov sees no way out",
"why": "Dov has an idea right away: a robot rabbit."
},
{
"t": "Dov thinks Hop must come",
"why": "Dov makes a robot, so the real Hop can stay home."
}
],
"proofs": [
{
"t": "“Let's make a robot,” he said.",
"ok": true,
"why": "Dov has a plan to fix it."
},
{
"t": "“What can I do?”",
"why": "Shmuli said that. He is the one who is stuck."
},
{
"t": "No pets in class.",
"why": "Abba said that. It shows how Abba sees it."
}
]
},
{
"type": "solved",
"say": "Your card is done! Four people, four ways to see it.",
"stamp": "Seen!",
"button": "A new story ▶",
"pic": "/pics/g2-robot-cover.webp",
"alt": "Shmuli holds a basket with a tin-can robot rabbit. The real rabbit Hop peeks out beside it."
},
{
"type": "case",
"title": "New story: Snow Day",
"pic": "/pics/core-c45-p-snow.webp",
"alt": "A quiet snowy street of rowhouses. A father shovels snowy steps while a boy watches from a window.",
"text": "It snowed all night. “We can make a snowman!” said Yanky. Abba sighed. “I must dig out the steps.”",
"asks": [
{
"q": "How does Yanky see all the snow?",
"choices": [
"As a fun day to play.",
"As a job for Abba to do.",
"As a time to dig the steps."
],
"answer": "As a fun day to play.",
"proof": [
"“We can make a snowman!” said Yanky."
],
"pickHint": "What does Yanky want to do in the snow?",
"hint": "Find Yanky's words.",
"slot": "yanky",
"icon": "who",
"label": "Yanky:",
"showWhy": "Yanky wants to make a snowman. He sees the snow as fun.",
"twin": {
"text": "It was a hot day. “Let's swim!” said Gavi. Abba wiped his head. “I must cut the grass.”",
"q": "How does Gavi see the hot day?",
"choices": [
"As a fun day to play.",
"As a job for Abba to do.",
"As a time to cut the grass."
],
"answer": "As a fun day to play.",
"proof": [
"“Let's swim!” said Gavi."
],
"hint": "Find Gavi's words. What does he want to do?"
}
},
{
"q": "How does Abba see the same snow?",
"choices": [
"As hard work to do.",
"As a fun day to play.",
"As a time to make a snowman."
],
"answer": "As hard work to do.",
"proof": [
"Abba sighed.",
"I must dig out the steps."
],
"pickHint": "What sound does Abba make? What does he say he must do?",
"hint": "Find Abba's words after Yanky talks.",
"slot": "abba2",
"icon": "who",
"label": "Abba:",
"showWhy": "Abba sighed. He must dig out the steps. He sees the snow as work.",
"twin": {
"text": "It rained all day. “I can jump in puddles!” said Shimmy. Zeidy frowned. “I must mop the mud.”",
"q": "How does Zeidy see the rain?",
"choices": [
"As hard work to do.",
"As a fun day to play.",
"As a time to jump in puddles."
],
"answer": "As hard work to do.",
"proof": [
"Zeidy frowned.",
"I must mop the mud."
],
"hint": "Find what Zeidy's face does, and what he says.",
"proofAll": true,
"partNote": "Good. Now find what Zeidy says he must do."
},
"proofAll": true,
"partNote": "Good. Now find what Abba says he must do."
}
],
"picAfter": true
},
{
"type": "twins"
},
{
"type": "check",
"title": "Last story. You do it alone!",
"unseen": true,
"pic": "/pics/chick-hatching-egg.webp",
"alt": "A baby chick coming out of a brown egg.",
"picAfter": true,
"text": "“The egg will never hatch,” said Moshe. He turned away. Ari listened. Tap, tap! “It will hatch soon!” said Ari.",
"asks": [
{
"q": "How does Moshe see the egg?",
"choices": [
"He thinks nothing will happen.",
"He thinks it will hatch soon.",
"He thinks the chick is tapping."
],
"answer": "He thinks nothing will happen.",
"proof": [
"“The egg will never hatch,” said Moshe."
],
"slot": "moshe",
"icon": "who",
"label": "Moshe:"
},
{
"q": "How does Ari see it?",
"choices": [
"He thinks a chick is coming.",
"He thinks the egg is empty inside.",
"He thinks Moshe is right about it."
],
"answer": "He thinks a chick is coming.",
"proof": [
"“It will hatch soon!” said Ari."
],
"slot": "ari",
"icon": "who",
"label": "Ari:"
},
{
"q": "What does Moshe do that shows how he sees the egg?",
"choices": [
"He looks away from it.",
"He listens to it closely.",
"He sits close and waits."
],
"answer": "He looks away from it.",
"proof": [
"He turned away."
],
"slot": "moshe2",
"icon": "what",
"label": "Moshe does:"
}
]
},
{
"type": "done",
"say": "You can tell how different people see the same thing!",
"pic": "/pics/g2-camp-cover.webp",
"alt": "Shmuli, Eli and Dov lie in a glowing tent with cupcakes. Hop the rabbit sits at the door."
}
]
});
