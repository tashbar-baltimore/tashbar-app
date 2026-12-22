/* v2/app/reading/r6-t0007.js: Reading Review Room lesson T-0007 ("The Beacon and the Locked Archive, chapter 1: The Key on the Red String", Grade 6) on the shared stage.
   WRITTEN by docs/v2-all/program/rr-port.py from review-room/lessons/T-0007.json (version 6): do not edit here;
   change the Review Room file and run the port again. The maker: rr-stage.js. */
RRS({
"meta": {
"jobId": "T-0007",
"version": 6,
"status": "PREVIEW READY",
"subject": "READ",
"grade": "6",
"unit": "6.1 Prove It",
"pathPosition": "First Grade 6 reading lesson on the 1.0 path (order 391), just before READ.LIT.L07.30 Archive 1",
"builder": "Claude Code session (Dec 13)",
"reviewer": "",
"lastChanged": "2026-12-14",
"from1": {
"lessonId": "READ.COMP.L07.01",
"title": "Show Me the Proof",
"sourceFile": "src/U_G6_READ_COMP.html",
"sourceVersion": "tashbar-app origin/main @ fe0ac77, 2026-12-13",
"seenHow": "source only; no live playthrough"
},
"playedVersion": 6,
"playedBy": "session play robot (build-kit/play-record.js): laptop 1366x768 and phone 390x844, 2+ misses on purpose",
"playedDate": "2026-12-15"
},
"skill": {
"iCan": "I can prove what a text says outright and what I infer from it, by citing the exact words that show it.",
"buildsOn": [
"Grade 5: READ.COMP.L06.06 Quote to Prove It (T-0004)",
"Grade 4: READ.COMP.L05.06 Prove It! (T-0006)",
"Grade 3: READ.COMP.L04.02 Prove It: Clock Tower (T-0003)",
"Grade 2: READ.COMP.L03.05 Who, What, Where, When (T-0001)"
],
"ladderStep": "'Prove it with the text' ladder (RL.x.1). G2 T-0001: find who, what, where, when in the words. G3 T-0003: prove what you know with a sentence. G4 T-0006: tap the sentence that proves an answer. G5 T-0004: quote exact words, even for an inference. G6 T-0007 (this): cite evidence for what is said outright AND for what is inferred, and tell which is which. G7 T-0005: several pieces of evidence; is it enough? G8 T-0008: spot evidence that is true but does not prove the claim.",
"notThisLesson": [
"judging whether evidence is enough (Grade 7, READ.COMP.L08.14)",
"writing a full claim-and-evidence paragraph (writing strand)",
"solving the archive mystery (READ.LIT.L07.31 to .33)"
]
},
"book": {
"title": "The Beacon and the Locked Archive, chapter 1: The Key on the Red String",
"texts": [
"C68.W1.01"
],
"author": "Tashbar (original)",
"art": "Tashbar art library (made for Tashbar Baltimore, owned by the school)"
},
"caseCard": {
"title": "Case file: the locked archive",
"slots": [
{
"id": "key",
"label": "Clue",
"icon": "what"
},
{
"id": "path",
"label": "The path shows",
"icon": "where"
},
{
"id": "missing",
"label": "Missing",
"icon": "glass"
}
]
},
"scenes": [
{
"type": "hook",
"pic": "/pics/read-lit-c68-key-red-string.webp",
"alt": "An old rabbi lays a brass key on a faded red string on a table as five boys lean in to look.",
"title": "The Locked Archive",
"say": "A room locked for over fifty years. A key on a red string. A drawer that should be full. You are on the school newspaper team. Every claim in the case file needs proof from the text.",
"button": "Open the case file"
},
{
"type": "tip",
"say": "How a reporter proves a claim",
"rows": [
{
"slot": "what",
"say": "Said outright: the text says it in plain words. Your proof is that sentence."
},
{
"slot": "glass",
"say": "Inferred: the text never says it, but it shows it. Your proof is the clue that points to it."
},
{
"slot": "who",
"say": "Good proof uses the text's exact words, so anyone can check it. \"I just know\" is not proof."
}
],
"button": "Start reading",
"pic": "/pics/read-lit-c68-proved-guessed-board.webp",
"alt": "Five boys in a small newsroom talk over a whiteboard split into two halves. One holds up a marker."
},
{
"type": "page",
"title": "Quick review from Grade 5",
"pic": "/pics/baseball-glove-on-grass.webp",
"text": "Shaya came in with a wet glove under his arm. Mud covered his sneakers. He went straight to wash up for supper.",
"ask": {
"q": "Where has Shaya been?",
"choices": [
"Outside, playing ball",
"In his room, learning",
"At the store with Abba, shopping"
],
"answer": "Outside, playing ball",
"proof": [
"Shaya came in with a wet glove under his arm.",
"Mud covered his sneakers."
],
"pickHint": "Nobody says where he was. What does he bring in with him?",
"hint": "Find what he carries and what is on his shoes. Where do you get those?",
"showWhy": "A wet glove and muddy sneakers come from playing ball outside.",
"kind": "review: quote to prove it (Grade 5)"
},
"alt": "A baseball glove holding a ball, lying on the grass.",
"picAfter": true
},
{
"type": "watch",
"pic": "/pics/read-lit-c68-key-red-string.webp",
"alt": "An old rabbi lays a brass key on a faded red string on a table as five boys lean in to look.",
"text": "The newsroom of The Beacon was really a supply closet with a window. It had one long table, five chairs that did not match, a whiteboard that never fully erased, and a printer that worked only when Gavriel Shirazi spoke to it kindly. Akiva Feldman, the editor, called it \"the office.\"\n\nEveryone else called it \"the closet.\"\n\nOn the first Tuesday in December, Rabbi Rosen, the menahel, knocked on the open door. He had never come to the closet before. The five boys stood up so fast that Eli Mizrahi's chair fell over.\n\n\"Sit, sit,\"\n\nRabbi Rosen said, smiling. He held up a brass key tied to a faded red string.\n\n\"Do you know what year this yeshiva opened?\"\n\n\"Nineteen fifty-one,\" said Akiva at once.",
"src": "C68.W1.01 p1",
"say": "Watch me prove two claims: one the text says outright, and one it only shows.",
"demo": [
{
"say": "Claim 1: the Beacon's newsroom is not a real office. The text says so outright. My proof is these exact words.",
"mark": "was really a supply closet with a window."
},
{
"say": "Claim 2: the boys were caught off guard by the menahel's visit. The text never says so. What shows it?",
"mark": "He had never come to the closet before."
},
{
"say": "They jumped up so fast that a chair fell over. That is my proof for an inference: a clue, not a statement.",
"mark": "The five boys stood up so fast that Eli Mizrahi's chair fell over."
},
{
"say": "And the key goes in my case file. It is the first clue of the case.",
"mark": "brass key tied to a faded red string."
}
],
"fill": {
"slot": "key",
"with": "an old brass key on a red string"
}
},
{
"type": "page",
"pic": "/pics/read-lit-c68-opening-day-1951.webp",
"alt": "An old black-and-white photograph: a rabbi holds up a key on a string among rows of boys in caps.",
"text": "\"Very good. This year we are seventy-five years old. At the Melava Malka in six weeks, I want every family to take home a special issue of The Beacon. I want the whole story of how this yeshiva began.\"\n\nHe laid the key on the table.\n\n\"Everything about our first years is in the archive room in the basement. It has been locked since before any of you were born.\"\n\nYoni Kaplan, who wrote the interviews, leaned forward.\n\n\"Who started the yeshiva, Rebbe?\"\n\n\"Rabbi Aharon Brandt. He came to Baltimore with almost nothing and opened a school in two rented rooms over a bakery.\"\n\nRabbi Rosen turned to go, then stopped.\n\n\"Two rules. Mr. Gross goes down with you the first time. And you treat those papers as if they were your own grandfather's letters.\"",
"src": "C68.W1.01 p2",
"ask": {
"q": "What job does Rabbi Rosen give the boys?",
"choices": [
"Clean out the old basement in time for the Melava Malka",
"Tell how the yeshiva got started, for a special issue",
"Write about the Melava Malka party itself"
],
"answer": "Tell how the yeshiva got started, for a special issue",
"proof": [
"I want the whole story of how this yeshiva began."
],
"pickHint": "This one is said outright. Read what Rabbi Rosen says he wants.",
"hint": "Find the sentence where he says \"I want.\" That is your proof.",
"kind": "said outright",
"twin": {
"text": "Rabbi Stern stopped by the art room. “For the Chanukah party, I want a banner as long as the whole hallway,” he said. Then he left the paint on the table.",
"q": "What job does Rabbi Stern give the boys?",
"choices": [
"Make one huge sign for the celebration",
"Paint the whole hallway before Chanukah",
"Clean the paint off the art table"
],
"answer": "Make one huge sign for the celebration",
"proof": [
"For the Chanukah party, I want a banner as long as the whole hallway"
],
"hint": "This one is said outright. Find the sentence where he says what he wants."
}
}
},
{
"type": "page",
"pic": "/pics/w48-beacon-cast.webp",
"alt": "Five older boys in kippot stand together in their school newsroom with a clipboard, a camera and notebooks.",
"text": "The minute he left, Eli grabbed the key.\n\n\"A locked room nobody has opened in years. This is going to be the best issue we ever printed.\"\n\n\"It is going to be the most careful issue we ever printed,\" said Akiva, and took the key back. After Minchah, Mr. Gross, their adviser, led them down the back stairs. They passed the open door of the beis medrash, where old Reb Feivel Brandt sat by the window with a Gemara, the way he did almost every afternoon. He was eighty-eight, thin as a pencil, and he always had a pocketful of peppermints for the boys.",
"src": "C68.W1.01 p3",
"ask": {
"q": "How do Eli and Akiva see the job differently?",
"choices": [
"Eli is thrilled; Akiva wants it done with great care",
"Eli wants to be careful; Akiva wants to hurry",
"Both boys are thrilled to open the room"
],
"answer": "Eli is thrilled; Akiva wants it done with great care",
"proof": [
[
"The minute he left, Eli grabbed the key",
"This is going to be the best issue we ever printed"
],
[
"It is going to be the most careful issue we ever printed"
]
],
"pickHint": "Compare what Eli says about the issue with what Akiva says right after.",
"hint": "You need one piece for Eli and one for Akiva. Find what each says.",
"kind": "inferred: two characters",
"twin": {
"text": "“A whole day at the zoo!” Moshe cheered, and ran for the bus. Dani stayed behind and counted the lunches twice. “Twenty-two boys, twenty-two lunches,” he said.",
"q": "How do Moshe and Dani see the trip differently?",
"choices": [
"Moshe is thrilled; Dani wants it planned with care",
"Moshe wants to be careful; Dani wants to hurry",
"Moshe and Dani are both thrilled"
],
"answer": "Moshe is thrilled; Dani wants it planned with care",
"proof": [
[
"Moshe cheered, and ran for the bus"
],
[
"Dani stayed behind and counted the lunches twice"
]
],
"hint": "You need one piece for Moshe and one for Dani. Find what each does.",
"proofAll": true,
"partNote": "Good. Now find the other boy."
},
"proofAll": true,
"partNote": "Good. Now find the other boy's words."
}
},
{
"type": "page",
"pic": "/pics/t2c-white-mints.webp",
"alt": "A pile of small white candies.",
"text": "\"You are the new one,\"\n\nReb Feivel said to Benny Okafor-Levine, and he pressed a peppermint into Benny's hand.\n\n\"Welcome. A new boy should not walk down dark stairs without something sweet.\"\n\nBenny, who had moved to Baltimore only in September, said thank you and put it in his pocket. It was the first time an old man in this building had spoken to him by name. Well, almost by name.",
"src": "C68.W1.01 p4",
"ask": {
"q": "How does Benny feel when Reb Feivel talks to him?",
"choices": [
"Seen and welcomed in a new place",
"Embarrassed that everyone in the building knows he is new",
"Annoyed that an old man stopped him"
],
"answer": "Seen and welcomed in a new place",
"proof": [
[
"Welcome.",
"A new boy should not walk down dark stairs without something sweet."
],
[
"It was the first time an old man in this building had spoken to him by name"
]
],
"pickHint": "The text never names his feeling. What had never happened to Benny here before?",
"hint": "You need two pieces: Reb Feivel's words to Benny, and what had never happened to Benny before.",
"kind": "inferred: feeling",
"twin": {
"text": "Rebbe called on Shimi for the first time all week. “Shimi, you read that pasuk beautifully,” he said. Shimi sat up very straight for the rest of the shiur.",
"q": "How does Shimi feel when Rebbe praises him?",
"choices": [
"Proud that Rebbe noticed him",
"Embarrassed in front of the whole class",
"Annoyed that Rebbe called on him"
],
"answer": "Proud that Rebbe noticed him",
"proof": [
"Shimi sat up very straight for the rest of the shiur."
],
"hint": "The text never names his feeling. Watch how he sits afterward."
},
"proofAll": true,
"partNote": "Good. Now find the other piece: what Reb Feivel says, or what had never happened before."
}
},
{
"type": "page",
"pic": "/pics/t2c-wooden-door-brass-key.webp",
"alt": "A brass key in the lock of an old wooden door.",
"text": "The basement smelled of cold stone and old paper. At the end of the hall was a wooden door with a brass lock, darker than the wall around it. Mr. Gross turned the key. The lock was stiff, and he had to use both hands. The door groaned open. Gavriel's flashlight swept the room. There were shelves of boxes, a long wooden table, one chair by a high window, and a tall gray metal cabinet with four drawers. Everything wore a gray coat of dust, thick enough to write your name in. Eli stepped in first.\n\n\"Nobody has touched this place in fifty years.\"",
"src": "C68.W1.01 p5",
"ask": {
"q": "What shows that nobody has cleaned this room in a long time?",
"answer": "Everything wore a gray coat of dust",
"also": [
"thick enough to write your name in"
],
"hint": "Look at how the room looks in the flashlight. What covers everything?",
"kind": "evidence for a claim",
"twin": {
"text": "The old shed had not been opened since Zeidy moved away. Spider webs hung across every corner. The tools on the wall were red with rust.",
"q": "What shows that nobody has used the tools in a long time?",
"answer": "The tools on the wall were red with rust",
"also": [
"Spider webs hung across every corner"
],
"hint": "Look at the tools. What happens to metal left alone for years?"
}
}
},
{
"type": "page",
"pic": "/pics/read-lit-c68-archive-plan.webp",
"alt": "A drawing of the archive room from above: dust everywhere, a clean path from the door to a metal cabinet and on to a chair by the window.",
"text": "Gavriel did not answer. He was looking at the floor. Then he crouched down and held the flashlight low, so the light ran along the ground instead of down onto it.\n\n\"Look,\" he said quietly. In the low light, every bump in the dust threw a tiny shadow. The floor was gray from wall to wall, except for one strip. A clean path, about as wide as a man's shoes, ran from the door straight to the tall cabinet, and from the cabinet to the chair by the window. On that strip, the dust was thin, almost gone, as if someone had walked it many times.\n\n\"Maybe the custodian swept,\" said Eli.\n\n\"Then why did he sweep only a path?\" said Gavriel.",
"src": "C68.W1.01 p6",
"ask": {
"q": "What has been going on in this room that nobody knew about?",
"choices": [
"Someone secretly keeps coming in the same way",
"The custodian swept the whole floor last week",
"Someone walked the path once, long ago"
],
"answer": "Someone secretly keeps coming in the same way",
"proof": [
"as if someone had walked it many times",
"A clean path, about as wide as a man's shoes, ran from the door straight to the tall cabinet"
],
"pickHint": "Gavriel asks why only a path is clean. What makes a path like that?",
"hint": "Find the clean strip in the dust. Which words show what made it?",
"slot": "path",
"fill": "someone keeps walking in: door, cabinet, chair",
"clue": true,
"kind": "inferred: setting clue",
"twin": {
"text": "Fresh snow covered the yard. A line of small footprints went from the back step to the bird feeder and back again, over and over. The feeder was full of seeds.",
"q": "What has someone been doing out there?",
"choices": [
"Making many trips to care for the birds",
"Shoveling the whole yard clean",
"Building a snowman by the fence"
],
"answer": "Making many trips to care for the birds",
"proof": [
"A line of small footprints went from the back step to the bird feeder and back again, over and over."
],
"hint": "Why is there only one line of tracks? What makes a path like that?"
}
},
"picAfter": true
},
{
"type": "page",
"pic": "/pics/two-black-drawers-brass-handles.webp",
"alt": "Two dark drawers with brass handles and empty label holders.",
"text": "Akiva did not say anything. He walked carefully beside the path, not on it, to the cabinet. Each drawer had a small paper label in old, neat handwriting: 1956–1960, 1961–1965, 1966–1970. The top drawer said 1951–1955. He pulled it open. It was empty. Not a folder, not a page, not a paper clip. The bottom of the drawer was clean and bare. The drawers below it were full and dusty.\n\n\"The first five years,\"\n\nYoni whispered.\n\n\"The exact years Rabbi Rosen wants.\"\n\nMr. Gross frowned and looked at the lock on the door, then at the path in the dust.\n\n\"This room has been locked for years,\" he said slowly.\n\n\"And as far as I know, the only key is the one in your hand.\"",
"src": "C68.W1.01 p7",
"ask": {
"q": "Why is the empty drawer such bad news for the newspaper?",
"choices": [
"It shows all the old papers are gone from the cabinet",
"It held the very years they need for the special issue",
"It means the room was not really locked for years"
],
"answer": "It held the very years they need for the special issue",
"proof": [
[
"The top drawer said 1951–1955"
],
[
"The exact years Rabbi Rosen wants"
]
],
"pickHint": "Look at the label on the empty drawer. Then think back to the job.",
"hint": "You need two pieces: the label on the empty drawer, and what Yoni whispers about the job.",
"slot": "missing",
"fill": "every paper from 1951 to 1955",
"kind": "inferred: connect two pages",
"twin": {
"text": "Coach said the team needed a ball for Sunday's big game. Nosson opened the closet. The bins of jump ropes and cones were full. The ball bin was empty.",
"q": "Why is the empty bin such bad news?",
"choices": [
"It held the one thing they need for the game",
"It shows someone emptied every bin",
"It means they can still play with the cones"
],
"answer": "It held the one thing they need for the game",
"proof": [
[
"The ball bin was empty"
],
[
"Coach said the team needed a ball for Sunday's big game"
]
],
"hint": "You need two pieces: which bin is empty, and what Coach said they need.",
"proofAll": true,
"partNote": "Good. Now find the other piece."
},
"proofAll": true,
"partNote": "Good. Now find the other piece: the label, or what Rabbi Rosen wants."
}
},
{
"type": "page",
"pic": "/pics/t2c-old-chair-dusty-window.webp",
"alt": "An old wooden chair by a high window in a dusty stone room.",
"text": "Benny had wandered to the chair by the window. The seat of the chair was clean too. On the floor beside it, half hidden under the table, was a small twist of clear paper. He picked it up. It crinkled, and a sharp, cool smell rose from it, a smell he knew from twenty minutes before. He put his hand in his pocket and felt the peppermint Reb Feivel had given him. Then he looked at the wrapper again. It was the same kind.",
"src": "C68.W1.01 p8",
"ask": {
"q": "What does Benny notice about the wrapper?",
"choices": [
"It matches the candy Reb Feivel gave him",
"It smells like the cold stone of the basement",
"Benny dropped it himself on the way in"
],
"answer": "It matches the candy Reb Feivel gave him",
"proof": [
[
"a smell he knew from twenty minutes before"
],
[
"It was the same kind"
]
],
"pickHint": "What is in Benny's pocket? Why does he feel it?",
"hint": "You need two pieces: the smell he knew, and the sentence after he compares the two.",
"kind": "said outright, after a clue",
"twin": {
"text": "Under the bench, Efraim found a short yellow pencil, chewed at the end. He looked at Hillel's desk. Every pencil in Hillel's cup was chewed the same way.",
"q": "What does Efraim notice about the pencil?",
"choices": [
"It matches the ones on Hillel's desk",
"It is different from the pencils on Hillel's desk",
"It was chewed by Efraim himself"
],
"answer": "It matches the ones on Hillel's desk",
"proof": [
[
"Under the bench, Efraim found a short yellow pencil, chewed at the end"
],
[
"Every pencil in Hillel's cup was chewed the same way"
]
],
"hint": "You need two pieces: the pencil he found, and the pencils in Hillel's cup.",
"proofAll": true,
"partNote": "Good. Now find the other piece."
},
"proofAll": true,
"partNote": "Good. Now find the other piece."
}
},
{
"type": "page",
"pic": "/pics/w48-beacon-cast.webp",
"alt": "Five older boys in kippot stand together in their school newsroom with a clipboard, a camera and notebooks.",
"text": "Benny opened his mouth to say so. Then he closed it. He was the new boy. He had been here three months. And he was not ready to tell four boys he barely knew that he had a clue nobody else had seen. So he put the wrapper in his other pocket, and he said nothing at all.",
"src": "C68.W1.01 p9",
"ask": {
"q": "Why does Benny keep his clue to himself?",
"choices": [
"Rabbi Rosen told the boys to treat the papers with great care",
"He is new and does not feel sure enough to speak up yet",
"He thinks the wrapper is only trash"
],
"answer": "He is new and does not feel sure enough to speak up yet",
"proof": [
"He was the new boy.",
"not ready to tell four boys he barely knew"
],
"pickHint": "The text gives his reasons right after he closes his mouth. Read them.",
"hint": "Find a reason the text gives about Benny being new.",
"kind": "inferred: motive",
"twin": {
"text": "Yitzy knew the answer to Rebbe's question. He raised his hand halfway, then put it down. It was only his second day, and he did not want to be wrong in front of everyone.",
"q": "Why does Yitzy keep the answer to himself?",
"choices": [
"He is new and afraid of a mistake",
"He wants to save the answer for the test",
"He does not know the answer at all"
],
"answer": "He is new and afraid of a mistake",
"proof": [
"It was only his second day",
"he did not want to be wrong in front of everyone"
],
"hint": "The text gives his reasons right after his hand goes down. Read them."
}
}
},
{
"type": "twins"
},
{
"type": "because",
"pic": "/pics/read-lit-c68-archive-plan.webp",
"alt": "A drawing of the archive room from above: dust everywhere, a clean path from the door to the cabinet and the chair.",
"q": "Who has been coming into the locked archive? Say it with proof.",
"answers": [
{
"t": "Most likely old Reb Feivel Brandt",
"ok": true
},
{
"t": "Mr. Gross, who brought them down",
"why": "He was as surprised as the boys. He said the room had been locked for years."
},
{
"t": "Nobody: the custodian swept a path",
"why": "Gavriel asks why only a path is clean."
}
],
"proofs": [
{
"t": "Then he looked at the wrapper again. It was the same kind.",
"ok": true,
"why": "The wrapper matches Reb Feivel's peppermints."
},
{
"t": "Everything wore a gray coat of dust, thick enough to write your name in.",
"why": "Dust shows nobody cleaned. It does not show who came."
},
{
"t": "\"Maybe the custodian swept,\" said Eli.",
"why": "Eli only guesses. Gavriel shows the guess does not fit."
}
]
},
{
"type": "solved",
"say": "Case file, chapter 1",
"pic": "/pics/read-lit-c68-archive-plan.webp",
"alt": "A drawing of the archive room from above: dust everywhere, a clean path from the door to the cabinet and the chair."
},
{
"type": "case",
"title": "New case: the siddur in the box",
"pic": "/pics/read-comp-lost-siddur.webp",
"alt": "In a shul lobby an older man with a white beard lifts a dark blue siddur out of a lost-and-found box for a happy boy.",
"unseen": true,
"text": "Every Friday, Yehuda checked the lost-and-found box in the shul lobby. This week, under three gloves and a single sock, he found a dark blue siddur. Its corners were soft and rounded, and the pages for Minchah were gray at the edges. A thin ribbon marked the page for Tefillas HaDerech, the prayer for people going on a trip. Inside the cover, in faded pencil, someone had written two letters: M.K. Yehuda carried it to Reb Moshe, the gabbai. Reb Moshe turned it over slowly and smiled.\n\n\"Whoever owns this,\" he said, \"is going to be very glad on Sunday.\"",
"asks": [
{
"q": "What does the siddur show about its owner?",
"choices": [
"He bought it only a week ago",
"He has used it for years",
"He hardly ever opened it at all"
],
"answer": "He has used it for years",
"proof": [
"Its corners were soft and rounded",
"the pages for Minchah were gray at the edges"
],
"pickHint": "Look at how worn the siddur is. New books do not look like this.",
"hint": "Find the words about the corners or the pages. That is your clue.",
"slot": "used",
"label": "How he used it",
"icon": "what",
"kind": "inferred: object clue",
"twin": {
"text": "Under a bench in shul, Ari found an old tefillin bag. Its velvet was thin and faded. The zipper pull was worn smooth from many hands.",
"q": "What does the bag show about its owner?",
"choices": [
"He has used it for many years",
"He bought it last week",
"He hardly ever takes it out"
],
"answer": "He has used it for many years",
"proof": [
"Its velvet was thin and faded.",
"The zipper pull was worn smooth from many hands."
],
"hint": "Look at how worn the bag is. New bags do not look like this."
}
},
{
"q": "What was the owner most likely getting ready to do?",
"choices": [
"Daven Minchah, like every day",
"Move to a new shul",
"Set out on a journey"
],
"answer": "Set out on a journey",
"proof": [
"A thin ribbon marked the page for Tefillas HaDerech, the prayer for people going on a trip."
],
"pickHint": "Which page did he mark? What does the text say it is for?",
"hint": "Find the marked page. What does the text say that prayer is for?",
"slot": "plan",
"label": "His plans",
"icon": "when",
"kind": "inferred: background knowledge + clue",
"twin": {
"text": "In the hall, Zalmy found Abba's suitcase open on the floor. On top lay his Shabbos suit and his tallis bag. A paper with a hotel address was tucked in the pocket.",
"q": "What is Abba most likely getting ready to do?",
"choices": [
"Go away for Shabbos",
"Give his suit to a gemach",
"Clean out the hall closet"
],
"answer": "Go away for Shabbos",
"proof": [
"A paper with a hotel address was tucked in the pocket."
],
"hint": "Look at what is packed, and at the paper in the pocket. Where is he going?"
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
"pic": "/pics/read-comp-silver-cups.webp",
"alt": "A row of shining engraved silver cups on a wooden shelf in a sunlit shul, the aron kodesh behind.",
"picAfter": true,
"unseen": true,
"text": "The silver becher had stood on the shelf by the aron kodesh for as long as anyone could remember. On Sunday it was gone. On the shelf was a small clean circle where it had stood. Mr. Lowy, who cleaned the shul, said he had not touched it. On Monday morning the becher was back, shining brighter than the cups beside it, with a soft cloth folded under it. A note in shaky handwriting leaned against it: \"Seventy years. It deserved a good polish. Y.S.\"\n\nNobody in the shul had the initials Y.S. except old Reb Yisroel Stern. He had given the becher the year the shul opened.",
"asks": [
{
"q": "Why did the becher disappear for a day?",
"choices": [
"Someone took it to sell it for money",
"Someone took it to make it shine",
"Mr. Lowy moved it to dust the shelf"
],
"answer": "Someone took it to make it shine",
"proof": [
"It deserved a good polish.",
"shining brighter than the cups beside it"
],
"slot": "why",
"label": "Why it left",
"icon": "what",
"kind": "inferred, independent"
},
{
"q": "Who most likely took it?",
"choices": [
"Mr. Lowy, who cleans the shul",
"A stranger from outside the shul",
"The man who gave it to the shul"
],
"answer": "The man who gave it to the shul",
"proof": [
[
"It deserved a good polish. Y.S."
],
[
"Nobody in the shul had the initials Y.S. except old Reb Yisroel Stern",
"He had given the becher the year the shul opened."
]
],
"slot": "who",
"label": "Who took it",
"icon": "who",
"kind": "inferred from two clues, independent",
"proofAll": true,
"partNote": "Good. Now find the other piece."
},
{
"q": "Which one does the story say right out?",
"choices": [
"Mr. Lowy said he did not touch the becher.",
"Reb Yisroel wanted the becher to look its best.",
"Reb Yisroel took the becher without asking."
],
"answer": "Mr. Lowy said he did not touch the becher.",
"proof": [
"Mr. Lowy, who cleaned the shul, said he had not touched it."
],
"slot": "out",
"label": "Said outright",
"icon": "glass",
"kind": "outright, independent"
}
]
},
{
"type": "done",
"say": "Every claim, proved from the text. Good reporting!",
"pic": "/pics/read-lit-c68-boiler-room-tea.webp",
"alt": "In a boiler room, a boy hands a cup of tea to the laughing custodian, who holds up a ring of keys."
}
]
});
