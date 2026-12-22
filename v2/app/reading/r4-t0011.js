/* v2/app/reading/r4-t0011.js: Reading Review Room lesson T-0011 ("Binyamin's Hardest Game", Grade 4) on the shared stage.
   WRITTEN by docs/v2-all/program/rr-port.py from review-room/lessons/T-0011.json (version 6): do not edit here;
   change the Review Room file and run the port again. The maker: rr-stage.js. */
RRS({
"meta": {
"jobId": "T-0011",
"version": 6,
"status": "PREVIEW READY",
"subject": "READ",
"grade": "4",
"unit": "4.3 Story builders (characters, plot, theme)",
"pathPosition": "after READ.LIT.L05.05 (motive), before READ.COMP.L05.14 Signal Words",
"builder": "Claude Code session (Dec 13)",
"reviewer": "",
"lastChanged": "2026-12-14",
"from1": {
"lessonId": "READ.LIT.L05.06",
"title": "What Did He Learn?",
"sourceFile": "src/CoreDataC455.html (LESSONS and TEACH)",
"sourceVersion": "tashbar-app origin/main @ fe0ac77, 2026-12-13",
"seenHow": "source only; no live playthrough"
},
"playedVersion": 6,
"playedBy": "session play robot (build-kit/play-record.js): laptop 1366x768 and phone 390x844, 2+ misses on purpose",
"playedDate": "2026-12-18"
},
"skill": {
"iCan": "I can find the lesson a story teaches by seeing what the character learns, and I can prove it with the story's words.",
"buildsOn": [
"G3 T-0010 READ.LIT.L04.01 Moral of the Story (central message)",
"READ.LIT.L05.04 Trait Detective and READ.LIT.L05.05 motive (what a character is like, and why he acts)",
"Strand 1, Prove it with the text (pick and prove)"
],
"ladder": {
"skill": "The lesson of the story: main idea, summary, theme (Common Core RL.x.2)",
"steps": [
"G2 T-0009 READ.LIT.L03.01 Retell It: beginning, middle, end and the lesson (RL.2.2)",
"G3 T-0010 READ.LIT.L04.01 Moral of the Story: the central message and the details that show it (RL.3.2)",
"G4 T-0011 READ.LIT.L05.06 What Did He Learn?: theme from details, and a short summary (RL.4.2)",
"G5 T-0012 READ.LIT.L06.05 Summary with a Theme: theme from how a character meets a challenge; summary that ends with the theme (RL.5.2)",
"G6 T-0013 READ.LIT.L07.01 Plot and Theme (RL.6.2)",
"G7 T-0014 READ.LIT.L08.01 Theme Tracker (RL.7.2)",
"G8 T-0015 READ.LIT.L09.13 What It Means to Me (RL.8.2)"
]
},
"ladderStep": "Grade 4 step of 'The lesson of the story' (RL.4.2). Grade 3 (T-0010) finds the story's message. Grade 4 (this lesson) finds the theme from details: what the character is like at the start, how he changes, what he learns, said as a lesson for everyone, and proves each step. Grade 5 (T-0012) summarizes a whole story and ends the summary with its theme.",
"notThisLesson": [
"writing a summary (Grade 5, T-0012)",
"more than one theme in one story",
"theme in poems and plays"
]
},
"book": {
"title": "Binyamin's Hardest Game",
"texts": [
"C45.FL4.07"
],
"also": [
"The Friday Tray and The Sukkah Lantern: short Glen Avenue stories from the 1.0 lesson files (src/CoreDataC454.html, src/CoreDataC455.html), shortened to fit one page"
],
"author": "Tashbar (original)",
"art": "Tashbar art library (C45 picture orders, made for Tashbar Baltimore with an AI image tool, owned by the school)",
"note": "The whole story is read, in the book's own words, over six pages."
},
"caseCard": {
"title": "What did Binyamin learn?",
"slots": [
{
"id": "who",
"label": "At the start",
"icon": "who"
},
{
"id": "what",
"label": "How he changes",
"icon": "what"
},
{
"id": "glass",
"label": "The lesson",
"icon": "glass"
}
]
},
"scenes": [
{
"type": "hook",
"pic": "/pics/core-c45-p-chess.webp",
"alt": "A boy in a kippah leans over a chessboard in the kitchen. His white-bearded grandfather watches, thinking.",
"title": "Binyamin's Hardest Game",
"say": "Binyamin hates to lose. Tonight Zeidy will not go easy on him. Read the whole story and find the lesson Binyamin learns, a lesson you can keep too.",
"button": "Open the story"
},
{
"type": "page",
"title": "Quick review from Grade 3",
"pic": "/pics/g7-lit-bus-wallet.webp",
"alt": "Inside a city bus, a boy in a kippah looks down at a brown wallet on the steps by the open door.",
"picAfter": true,
"text": "Shlomo saw a wallet on the bus steps. Nobody saw him pick it up. He could have kept the money. Instead, he called the number inside. The owner thanked him again and again.",
"ask": {
"q": "Which moral fits this story?",
"choices": [
"Be honest, even when nobody is watching.",
"Be kind to people on the bus.",
"Thank people again and again when they help."
],
"answer": "Be honest, even when nobody is watching.",
"proof": [
"Instead, he called the number inside."
],
"pickHint": "A moral is a lesson for everyone. What hard choice did Shlomo make?",
"hint": "Nobody saw him. Find what he did instead of keeping the money.",
"showWhy": "He could have kept it, and nobody would know. He called the owner. That is honesty when nobody is watching.",
"kind": "review: moral of the story (Grade 3, T-0010)"
}
},
{
"type": "tip",
"say": "How to find the lesson of a story",
"rows": [
{
"slot": "what",
"say": "Problem: what goes wrong, or what is hard for him?"
},
{
"slot": "who",
"say": "Change: what does he do or think differently by the end?"
},
{
"slot": "glass",
"say": "Lesson: say what he learned as a lesson for everyone. A full sentence, with no names."
},
{
"slot": "when",
"say": "Careful: one word is only the topic. One thing that happens is only an event. Neither is the lesson."
}
],
"button": "Show me",
"pic": "/pics/t2c-ornate-key-dark-cloth.webp",
"alt": "An old ornate key on a chain, lying on a dark worn surface."
},
{
"type": "watch",
"pic": "/pics/core-c45-p-bakery.webp",
"alt": "Friday morning in a busy kosher bakery. A father in an apron braids dough while boys help at the counter.",
"text": "Tzvi Hirsch always hurried. One busy Friday, his sneaker caught on a box in his father's bakery. A whole tray of challos rolled across the floor.\n\nNobody had seen. He could hide them under the table. Instead, he walked straight to his father. “Abba, I dropped a whole tray. I was rushing.”\n\nMr. Gold nodded and showed him how to braid new ones. “Challos I can bake again,” he said. “A son who tells the truth, I cannot buy.”",
"say": "Watch me find the lesson of a short story.",
"demo": [
{
"say": "First, the problem. What goes wrong?",
"mark": "A whole tray of challos rolled across the floor."
},
{
"say": "Then his choice. He could hide them. What does he do instead?",
"mark": "he walked straight to his father."
},
{
"say": "What does he learn? Listen to his father.",
"mark": "“A son who tells the truth, I cannot buy.”"
},
{
"say": "Now I say it for everyone, with no names: telling the truth is worth more than anything you could lose.",
"mark": "he walked straight to his father.|“A son who tells the truth, I cannot buy.”"
}
],
"fill": {
"slot": "demo",
"with": "Truth beats hiding it"
}
},
{
"type": "page",
"pic": "/pics/core-c45-p-chess.webp",
"alt": "A boy in a kippah leans over a chessboard in the kitchen. His white-bearded grandfather watches, thinking.",
"text": "Binyamin Yusupov did not like to lose. Not at chess, not at punchball, not at anything.\n\nSo when Zeidy Yusupov set up the chessboard on Motzei Shabbos and said, “Tonight, I will not go easy on you,” Binyamin sat up straight and cracked his knuckles.",
"ask": {
"q": "What kind of boy is Binyamin when the story begins?",
"choices": [
"A boy who does not care who wins",
"A boy who badly wants to win",
"A boy who is a little afraid of his Zeidy"
],
"answer": "A boy who badly wants to win",
"proof": [
"did not like to lose",
"cracked his knuckles"
],
"pickHint": "Read the first two sentences again. How does he feel about losing?",
"hint": "Find what the story says about losing, or what Binyamin does with his hands before the game.",
"slot": "who",
"fill": "Hates to lose",
"twin": {
"text": "Gavriel always had to be first. First in line, first out the door, first to finish his work. When Rebbi said, “Let's race to the gate,” Gavriel tied his shoes tight.",
"q": "What kind of boy is Gavriel?",
"choices": [
"A boy who must beat everyone",
"A boy who does not like races",
"A boy who is slow and careful"
],
"answer": "A boy who must beat everyone",
"proof": [
"Gavriel always had to be first.",
"Gavriel tied his shoes tight."
],
"hint": "What does the story say he always needs? What does he do before the race?"
}
}
},
{
"type": "page",
"pic": "/pics/t2c-chess-game-wooden-pieces.webp",
"alt": "Wooden chess pieces stand on a board in the middle of a game.",
"text": "The game started well. Binyamin moved his knight. Zeidy moved a pawn. Binyamin took one of Zeidy's bishops, and he could not stop smiling. He was sure, completely sure, that tonight would be the night he finally won.",
"ask": {
"q": "What has Binyamin so happy in the middle of the game?",
"choices": [
"Zeidy is going easy on him after all",
"He is ahead and expects to win",
"He moved his knight before Zeidy did"
],
"answer": "He is ahead and expects to win",
"proof": [
"took one of Zeidy's bishops",
"sure, completely sure"
],
"pickHint": "Read what happens to one of Zeidy's pieces.",
"hint": "Find what Binyamin takes from Zeidy, or how sure he is.",
"twin": {
"text": "Yehuda's team scored three goals in a row. He grinned at his friends and pumped his fist. “We've got this one for sure!” he shouted.",
"q": "What has Yehuda so happy in the middle of the game?",
"choices": [
"His team is ahead, and he expects to win",
"His friends told him a funny joke",
"The game is over, and he can rest"
],
"answer": "His team is ahead, and he expects to win",
"proof": [
"Yehuda's team scored three goals in a row.",
"We've got this one for sure!"
],
"hint": "Find what his team did, and what he shouts about how the game will end."
}
}
},
{
"type": "page",
"pic": "/pics/t2c-chess-king-knocked-over.webp",
"alt": "A black chess king lies on its side beside standing white pieces.",
"text": "But then Zeidy moved his queen, very quietly, all the way across the board.\n\n“Check,” said Zeidy.\n\nBinyamin stared. He moved his king. Zeidy moved his rook.\n\n“Check,” said Zeidy again, softly.\n\nBinyamin's face grew hot. His hands felt cold. He looked at every square on the board. There was nowhere left to go.\n\n“Checkmate,” said Zeidy.",
"ask": {
"q": "How does Binyamin feel when the game ends?",
"choices": [
"Angry at Zeidy for playing so hard",
"Upset and embarrassed",
"Calm and glad the game is over"
],
"answer": "Upset and embarrassed",
"proof": [
"face grew hot",
"His hands felt cold"
],
"pickHint": "Look at his face and his hands. When does your face get hot?",
"hint": "Find what happens to his face, or to his hands.",
"twin": {
"text": "The rebbe read out the answer. It was not the one Dovi had written. Dovi's ears turned red, and he slid lower in his seat.",
"q": "How does Dovi feel when he hears the answer?",
"choices": [
"Ashamed of his mistake",
"Annoyed at the rebbe",
"Pleased that his answer was read out"
],
"answer": "Ashamed of his mistake",
"proof": [
"Dovi's ears turned red, and he slid lower in his seat."
],
"hint": "Look at his ears, and at how he sits. When does that happen to you?"
}
}
},
{
"type": "page",
"pic": "/pics/core-c45-p-chess.webp",
"alt": "A boy in a kippah leans over a chessboard in the kitchen. His white-bearded grandfather watches, thinking.",
"text": "Binyamin wanted to sweep the pieces off the table. He wanted to say, “That's not fair!” He wanted to run to his room and close the door.\n\nInstead, he took a long, slow breath. He counted to five in his head, the way his rebbe had taught him.\n\nThen he did something very hard. He looked up and said, “That was a good move, Zeidy. How did you see it?”",
"ask": {
"q": "Binyamin feels like sweeping the pieces off the table. What does he do?",
"choices": [
"He stays calm and asks Zeidy how he won",
"He runs to his room and closes the door",
"He tells Zeidy the game was not fair"
],
"answer": "He stays calm and asks Zeidy how he won",
"proof": [
"took a long, slow breath",
"How did you see it?"
],
"proofAll": true,
"partNote": "That shows he stays calm. Now find what he asks Zeidy.",
"pickHint": "He wants to do three things. Read on: what does he really do?",
"hint": "Find what he does with his breath, and what he asks Zeidy.",
"slot": "what",
"fill": "Stays calm and asks why",
"twin": {
"text": "Avi's little brother knocked over his block tower. Avi wanted to yell. Instead, he took a deep breath. Then he said, “Want to help me build it bigger?”",
"q": "Avi feels like yelling. What does he do?",
"choices": [
"He calms down and invites his brother to build",
"He yells at his brother to leave his room",
"He builds the tower again all by himself"
],
"answer": "He calms down and invites his brother to build",
"proof": [
"he took a deep breath",
"Want to help me build it bigger?"
],
"proofAll": true,
"partNote": "That shows he calms down. Now find what he asks his brother.",
"hint": "Find what he does with his breath, and what he asks his brother."
}
}
},
{
"type": "page",
"pic": "/pics/chess-pieces-on-board.webp",
"alt": "Chess pieces standing on a chessboard: a king, a queen and a knight.",
"text": "Zeidy's eyes lit up. He set the pieces back, exactly where they had been, and showed Binyamin how the queen had been sneaking closer, move by move, while Binyamin was busy being happy about the bishop.\n\n“You see?” said Zeidy. “When you win, you learn a little. When you lose, and you ask why, you learn a lot.”",
"ask": {
"q": "Why did Binyamin really lose the game?",
"choices": [
"Zeidy moved when Binyamin was not looking",
"Binyamin played too slowly",
"His bishop made him forget the queen"
],
"answer": "His bishop made him forget the queen",
"proof": [
"busy being happy about the bishop"
],
"pickHint": "Zeidy plays the game again for him. What was the queen doing, and what was Binyamin doing?",
"hint": "Find what Binyamin was busy doing while the queen sneaked closer.",
"twin": {
"text": "Shaya's team lost the relay race. Afterward, the coach showed him why. While Shaya waved to his friends in the stands, the runner behind him raced past.",
"q": "Why did Shaya's team really lose?",
"choices": [
"He looked away, and someone passed him",
"The coach picked the wrong runners",
"Shaya's shoe came untied"
],
"answer": "He looked away, and someone passed him",
"proof": [
"While Shaya waved to his friends in the stands, the runner behind him raced past."
],
"hint": "Find what Shaya was doing while the other runner came close."
}
}
},
{
"type": "page",
"pic": "/pics/t2c-almonds-white-bowl.webp",
"alt": "A white bowl full of almonds, with more almonds on the table.",
"text": "“When you lose, and you ask why, you learn a lot,” Zeidy had said.\n\nBinyamin nodded. Then he set up the board again.\n\nZeidy laughed his big, warm laugh and pushed the plate of almonds across the table.\n\n“One more game,” said Binyamin. “And this time, Zeidy, I'm watching your queen.”",
"ask": {
"q": "What lesson does Binyamin's story teach everyone?",
"choices": [
"Losing can teach you a lot, if you ask what went wrong.",
"Winning teaches you more than losing ever can.",
"Staying calm after a loss is all you need to do."
],
"answer": "Losing can teach you a lot, if you ask what went wrong.",
"proof": [
[
"When you lose, and you ask why, you learn a lot"
],
[
"set up the board again",
"I'm watching your queen"
]
],
"pickHint": "A lesson is for everyone, with no names. Some choices are only near the lesson. Which one does the whole story prove?",
"hint": "You need two pieces: what Zeidy says about losing, and what Binyamin does next.",
"slot": "glass",
"fill": "Losing teaches, if you ask why",
"twin": {
"text": "Mendy burned the first batch of cookies. He did not throw out the recipe. He asked Bubby what went wrong. The next batch came out golden.",
"q": "What lesson does Mendy's story teach everyone?",
"choices": [
"Mistakes can teach you, if you look for the reason.",
"A good recipe keeps every batch from burning.",
"Asking an older person always fixes a problem."
],
"answer": "Mistakes can teach you, if you look for the reason.",
"proof": [
[
"He asked Bubby what went wrong."
],
[
"The next batch came out golden."
]
],
"hint": "You need two pieces: what he did after the mistake, and how it ended.",
"proofAll": true,
"partNote": "Good. Now find the other piece."
},
"proofAll": true,
"partNote": "Good. Now find the other piece."
}
},
{
"type": "twins"
},
{
"type": "because",
"pic": "/pics/chess-pieces-on-board.webp",
"alt": "Chess pieces standing on a chessboard: a king, a queen and a knight.",
"q": "What does Binyamin learn from losing? Say it with proof.",
"answers": [
{
"t": "Asking why you lost helps you play better",
"ok": true
},
{
"t": "Zeidy will always win, so there is no use trying",
"why": "Binyamin sets up the board for one more game."
},
{
"t": "Taking Zeidy's bishop was the smartest move",
"why": "The bishop is what made him miss the queen."
}
],
"proofs": [
{
"t": "When you lose, and you ask why, you learn a lot.",
"ok": true,
"why": "Zeidy says it, and Binyamin does it."
},
{
"t": "Binyamin took one of Zeidy's bishops, and he could not stop smiling.",
"why": "That is from before he lost. It shows no lesson yet."
},
{
"t": "He looked at every square on the board.",
"why": "That shows he was stuck, not what he learned."
}
]
},
{
"type": "solved",
"say": "Lesson found!",
"stamp": "Lesson found!",
"pic": "/pics/core-c45-cast-binyamin.webp",
"alt": "Binyamin Yusupov, a boy in a kippah and a green jacket, holding a small chessboard."
},
{
"type": "case",
"title": "New story: The Sukkah Lantern",
"pic": "/pics/core-c45-p-sukkah.webp",
"alt": "At night, a boy holds up a white sukkah wall while a man fixes the frame on a ladder. A lantern stands on the table.",
"text": "Ezra wanted to build the sukkah lantern all by himself. “Do you want me to hold the sides?” asked his big brother Pinchas. “No, thank you,” said Ezra. “I can do it alone.”\n\nEvery time he taped one corner, another corner fell down. After an hour, the lantern was still flat.\n\nFinally, Ezra went outside. “Pinchas, can you hold the corners while I tape them?”\n\nWith four hands instead of two, the lantern stood up in five minutes. “Next year,” said Ezra, “let's build two.”",
"asks": [
{
"q": "What goes wrong for Ezra?",
"choices": [
"Pinchas will not let him help with the lantern",
"On his own, it keeps falling apart",
"He has no paper or tape"
],
"answer": "On his own, it keeps falling apart",
"proof": [
"another corner fell down",
"the lantern was still flat"
],
"pickHint": "Read what happens every time he tapes a corner.",
"hint": "Find what happens to the corners, or how the lantern looks after an hour.",
"slot": "prob",
"label": "Problem",
"icon": "what",
"twin": {
"text": "Shimon tried to carry the long table by himself. One end bumped the wall. The other end scraped the floor. After ten minutes, the table was still in the hall.",
"q": "What goes wrong for Shimon?",
"choices": [
"By himself, he cannot get it moved",
"Someone took his table away",
"The table is too short for the room"
],
"answer": "By himself, he cannot get it moved",
"proof": [
"One end bumped the wall.",
"The other end scraped the floor.",
"After ten minutes, the table was still in the hall."
],
"hint": "Read what happens to each end of the table, and where it is at the end."
}
},
{
"q": "How is Ezra different at the end?",
"choices": [
"He gives up and leaves the lantern flat",
"He gets angry at Pinchas",
"He lets his brother help him"
],
"answer": "He lets his brother help him",
"proof": [
"can you hold the corners while I tape them?"
],
"pickHint": "At the start he says no to help. What does he say near the end?",
"hint": "Find what Ezra asks Pinchas when he goes outside.",
"slot": "change",
"label": "Change",
"icon": "who",
"twin": {
"text": "At first, Leibel said, “I don't need a map. I know the way.” After three wrong turns, he stopped. He pulled out the map and asked Abba to help him read it.",
"q": "How is Leibel different at the end?",
"choices": [
"He is ready to use help now",
"He still says he knows the way",
"He gives up and goes home"
],
"answer": "He is ready to use help now",
"proof": [
"He pulled out the map and asked Abba to help him read it."
],
"hint": "At the start he says no to the map. What does he do after the wrong turns?"
}
},
{
"q": "What lesson does the story teach everyone?",
"choices": [
"Some jobs go better when you let others help.",
"Trying alone for a long time always works in the end.",
"Never ask your brother for help, even when you are stuck."
],
"answer": "Some jobs go better when you let others help.",
"proof": [
[
"Every time he taped one corner, another corner fell down."
],
[
"With four hands instead of two, the lantern stood up in five minutes."
]
],
"pickHint": "A lesson is for everyone. Some choices are only near the lesson. Which one does the whole story prove?",
"hint": "You need two pieces: what went wrong alone, and what changed with help.",
"slot": "lesson",
"label": "Lesson",
"icon": "glass",
"twin": {
"text": "Dov and Meir each tried to lift the heavy box. Neither could do it alone. Together, they carried it up the stairs in one trip.",
"q": "What lesson does the story teach everyone?",
"choices": [
"Hard jobs get easier when people work as a team.",
"Strong boys can do any job alone if they try again.",
"Always do your own work alone."
],
"answer": "Hard jobs get easier when people work as a team.",
"proof": [
[
"Neither could do it alone."
],
[
"Together, they carried it up the stairs in one trip."
]
],
"hint": "You need two pieces: what they could not do alone, and what happened together.",
"proofAll": true,
"partNote": "Good. Now find the other piece."
},
"proofAll": true,
"partNote": "Good. Now find the other piece."
}
]
},
{
"type": "twins"
},
{
"type": "check",
"title": "Last story. You do it alone!",
"pic": "/pics/core-c45-p-spell.webp",
"alt": "A school spelling bee on a stage: two boys stand at microphones while the class watches.",
"picAfter": true,
"unseen": true,
"text": "Yaakov was sure he could spell any word, so he never studied. In the last round of the spelling bee, only he and Shloime were left. Yaakov missed “rhythm.” His face turned red. Shloime spelled his word and won the trophy.\n\nThat night, Yaakov sat down with the word list. He studied a little every day. At the next spelling bee, he spelled every word and came in first.",
"asks": [
{
"q": "What does Yaakov learn from missing the word?",
"choices": [
"Feeling sure is not the same as being ready.",
"He is a worse speller than Shloime.",
"He should skip the next spelling bee."
],
"answer": "Feeling sure is not the same as being ready.",
"proofAll": true,
"proof": [
[
"Yaakov missed “rhythm.”"
],
[
"That night, Yaakov sat down with the word list.",
"He studied a little every day."
]
],
"slot": "learn",
"label": "What he learns",
"icon": "what"
},
{
"q": "What lesson does this story teach everyone?",
"choices": [
"Even when you feel sure, you must get ready.",
"Studying is only worth it if you win.",
"Missing a single word means you should stop trying."
],
"answer": "Even when you feel sure, you must get ready.",
"proofAll": true,
"proof": [
[
"Yaakov was sure he could spell any word, so he never studied."
],
[
"He studied a little every day.",
"At the next spelling bee, he spelled every word and came in first."
]
],
"slot": "lesson",
"label": "The lesson",
"icon": "glass"
}
]
},
{
"type": "done",
"say": "You can find the lesson of a story!",
"pic": "/pics/core-c45-b1-ch7.webp",
"alt": "The boys of the Glen Avenue crew lean close over a pencil drawing of an esrog."
}
]
});
