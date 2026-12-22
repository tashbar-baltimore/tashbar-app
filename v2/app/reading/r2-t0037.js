/* v2/app/reading/r2-t0037.js: Reading Review Room lesson T-0037 ("Rain on the Sukkah: a story and a poem", Grade 2) on the shared stage.
   WRITTEN by docs/v2-all/program/rr-port.py from review-room/lessons/T-0037.json (version 7): do not edit here;
   change the Review Room file and run the port again. The maker: rr-stage.js. */
RRS({
"meta": {
"jobId": "T-0037",
"version": 7,
"status": "PREVIEW READY",
"subject": "READ",
"grade": "2",
"unit": "Grade 2 · Story Detectives",
"pathPosition": "Grade 2 reading, after READ.LIT.L03.01 Retell It (T-0009). New lesson: 1.0 has no Grade 2 lesson that compares two versions of a story.",
"builder": "Claude Code session (Dec 14)",
"reviewer": "",
"lastChanged": "2026-12-18",
"from1": {
"lessonId": "(none)",
"title": "New for 2.0: fills a gap",
"seenHow": "1.0 has no lesson for this skill in this grade"
},
"whyV2": "Outside audit upgrade: Grade 2 decodable text (at most 20 words a page, 8 a sentence), twins, because scene, review page.",
"playedVersion": 7,
"playedBy": "session play robot (build-kit/play-record.js): laptop 1366x768 and phone 390x844, 2+ misses on purpose",
"playedDate": "2026-12-18"
},
"skill": {
"iCan": "I can put two stories about the same thing side by side and tell what is the same and what is different, and prove it with the words.",
"buildsOn": [
"G2 T-0009 READ.LIT.L03.01 Retell It (beginning, middle, end)",
"G2 T-0001 Who, What, Where, When (prove it with the text)"
],
"ladder": {
"skill": "Comparing texts and arguments (Common Core RL/RI.x.9, RI.x.6, RI.x.8)",
"steps": [
"G2 T-0037 New: two versions of one story, side by side (RL.2.9)",
"G3 T-0038 New: the most important points and key details of two texts on one topic (RI.3.9)",
"G4 T-0039 READ.COMP.L05.23 Two Accounts, One Event: firsthand and secondhand (RI.4.6)",
"G5 T-0040 READ.COMP.L06.14 One Event, Many Accounts (RI.5.6)",
"G6 T-0041 READ.COMP.L07.04 Claim Spotter (RI.6.8)",
"G7 T-0042 READ.COMP.L08.01 Side by Side (RI.7.9)",
"G8 T-0043 READ.COMP.L09.19 Check a Claim (RI.8.8)"
]
},
"ladderStep": "Grade 2 step of 'Comparing texts' (RL.2.9). Grade 2 (this lesson) compares two tellings of one small event: who is in each, what happens, how each ends. Grade 3 (T-0038) compares the most important points and key details of two nonfiction texts on one topic.",
"notThisLesson": [
"stories from different cultures (a later Grade 2 lesson)",
"rhyme and rhythm in a poem (RL.2.4)"
]
},
"book": {
"title": "Rain on the Sukkah: a story and a poem",
"texts": [
"F.G1.08 Rain on the Sukkah (story)",
"F.PO.01 Rain on the Sukkah (poem)"
],
"author": "Tashbar (original)",
"art": "Tashbar art library, g1-sukkah-* (made for Tashbar Baltimore with an AI image tool, owned by the school)",
"note": "Both texts are read whole, in their own words. The little story is a Grade 1 book, so a Grade 2 boy reads it easily and can spend his effort on comparing."
},
"caseCard": {
"title": "Side by side",
"slots": [
{
"id": "same",
"label": "Same",
"icon": "glass"
},
{
"id": "story",
"label": "Story only",
"icon": "who"
},
{
"id": "poem",
"label": "Poem only",
"icon": "what"
}
]
},
"scenes": [
{
"type": "hook",
"pic": "/pics/g1-sukkah-cover.webp",
"alt": "Shmuli and Eli share an umbrella in the rain outside a sukkah with a paper chain.",
"title": "Two Rain Stories",
"say": "One story and one poem tell about rain on the sukkah. Read both. What is the same? What is different?",
"button": "Open the story"
},
{
"type": "tip",
"say": "How to put two stories side by side",
"rows": [
{
"slot": "glass",
"say": "Same: what happens in both? Look for the same problem or the same ending."
},
{
"slot": "who",
"say": "Different: who is in each one? What does one tell that the other does not?"
},
{
"slot": "what",
"say": "Prove it: tap the words in the story, then in the poem."
}
],
"button": "Show me",
"pic": "/pics/t2c-red-and-green-apples-bowl.webp",
"alt": "Red and green apples in and beside a wooden bowl on a striped cloth."
},
{
"type": "page",
"title": "Quick review from Grade 1",
"pic": "/pics/g1-hop-p3.webp",
"alt": "Shmuli bends over and looks puzzled at an empty round mat while Abba in his hat and coat looks on.",
"picAfter": true,
"text": "Hop's mat was empty. Shmuli bent down. “Where is Hop?” he said.",
"ask": {
"q": "How does Shmuli feel?",
"choices": [
"He can't find Hop.",
"He is glad to see Hop.",
"He is tired, so he bends down."
],
"answer": "He can't find Hop.",
"proof": [
"Hop's mat was empty.",
"“Where is Hop?” he said."
],
"pickHint": "What does Shmuli ask? What does that tell you?",
"hint": "Find what Shmuli says. Does he know where his pet is?",
"showWhy": "The mat was empty. Shmuli asks where Hop is. He can't find him.",
"kind": "review (Grade 1): how a character feels"
}
},
{
"type": "watch",
"pic": "/pics/diamond-kite-in-sky.webp",
"alt": "A diamond-shaped kite flying high in a blue sky.",
"text": "Story: The kite got stuck. Abba got it down.\n\nPoem: Up high the kite hung.\nZeidy came. Down it swung!",
"say": "Watch me put a story and a poem side by side.",
"demo": [
{
"say": "Same: in both, the kite is stuck up high.",
"mark": "The kite got stuck.|Up high the kite hung."
},
{
"say": "Different: in the story, Abba gets it down. In the poem, Zeidy does.",
"mark": "Abba got it down.|Zeidy came."
},
{
"say": "Different: the poem rhymes. Hung and swung! Now you try, with rain on the sukkah!",
"mark": "Up high the kite hung.|Down it swung!"
}
]
},
{
"type": "page",
"pic": "/pics/g1-sukkah-p1.webp",
"alt": "Shmuli and Eli hold up a long green and red paper chain at a kitchen table.",
"picAfter": true,
"text": "# The Story\n\nIt is Sukkos. Shmuli and Eli made a chain. They hang it in the sukkah.",
"ask": {
"q": "Who made the chain in the story?",
"answer": "Shmuli and Eli",
"hint": "Find the names of the boys in the story.",
"showWhy": "The story says Shmuli and Eli made a chain.",
"twin": {
"text": "Dov and Ari made a card. It was for Zeidy. He liked it a lot.",
"q": "Who made the card?",
"answer": "Dov and Ari",
"hint": "Find the names of the boys in the story."
}
}
},
{
"type": "page",
"pic": "/pics/g1-sukkah-yard-bg.webp",
"alt": "An autumn backyard with a wooden sukkah frame, reed walls and an open roof.",
"text": "Then the rain came. Drip, drip, drip!\n\n“We must wait,” said Abba. Eli did not like it.",
"ask": {
"q": "What is the problem in the story?",
"choices": [
"They must stop till it is dry.",
"Eli does not like the rain.",
"They hang the chain in the sukkah."
],
"answer": "They must stop till it is dry.",
"proof": [
"Then the rain came.",
"“We must wait,” said Abba."
],
"pickHint": "What comes down from the sky? What does Abba say to do?",
"hint": "Find what came. Then find what Abba tells them.",
"showWhy": "The rain came, and Abba said to wait. Eli not liking it is true, but it is not the problem.",
"twin": {
"text": "Mendy got his bike. Then the snow came. “Not now,” said Abba.",
"q": "What is the problem in the story?",
"choices": [
"He can't go for a ride yet.",
"Mendy can't find his bike.",
"Abba wants to ride in the snow."
],
"answer": "He can't go for a ride yet.",
"proof": [
"Then the snow came.",
"“Not now,” said Abba."
],
"hint": "What came down? What did Abba say?",
"proofAll": true,
"partNote": "Good. Now find what Abba says."
},
"proofAll": true,
"partNote": "Good. Now find what Abba says to do."
}
},
{
"type": "page",
"pic": "/pics/g1-sukkah-p6.webp",
"alt": "Shmuli and Eli run out of the house and point up at a rainbow over the sukkah.",
"picAfter": true,
"text": "Shmuli and Eli wait and wait.\n\nAt last, no rain! A rainbow!",
"ask": {
"q": "What do they see when the rain stops?",
"answer": "A rainbow!",
"hint": "Find what comes after the rain is gone.",
"showWhy": "At last, no rain! Then they see a rainbow.",
"twin": {
"text": "Tzvi looked up at night. The clouds went by. At last, the moon!",
"q": "What does Tzvi see when the clouds go by?",
"answer": "the moon!",
"hint": "Find what comes after the clouds are gone."
}
}
},
{
"type": "page",
"pic": "/pics/g1-sukkah-p8.webp",
"alt": "Eli laughs with his hands out as a drop of rain splashes on his head in the sukkah.",
"text": "They ate in the sukkah. Drip! A drop fell on Eli.\n\nEli said, “I like rain!”",
"ask": {
"q": "At the very end, how does Eli feel about rain?",
"choices": [
"He likes it now.",
"He is upset that it fell on him.",
"He hopes the drip will stop."
],
"answer": "He likes it now.",
"proof": [
"Eli said, “I like rain!”"
],
"pickHint": "Before, Eli did not like it. What does he say now?",
"hint": "Find what Eli says when the drop falls on him.",
"showWhy": "Eli says he likes rain. Before, he did not. Now he does.",
"slot": "story",
"fill": "Eli likes the rain",
"twin": {
"text": "Meir did not like the dark. Then Abba lit a lamp. Meir said, “The dark is fine now!”",
"q": "At the end, how does Meir feel about the dark?",
"choices": [
"He is okay with it now.",
"He still does not like it.",
"He wants Abba to put out the lamp."
],
"answer": "He is okay with it now.",
"proof": [
"Meir said, “The dark is fine now!”"
],
"hint": "Before, Meir did not like it. What does he say at the end?"
}
},
"picAfter": true
},
{
"type": "page",
"pic": "/pics/g1-sukkah-yard-bg.webp",
"alt": "An autumn backyard with a wooden sukkah frame, reed walls and an open roof.",
"text": "# The Poem\n\nTap, tap on the sukkah roof.\nThe rain comes down.\nNaftali looks up.\nAvi starts to frown.",
"ask": {
"q": "How does Avi feel about the rain?",
"choices": [
"He does not like it.",
"He likes the rain a lot.",
"He looks up at it."
],
"answer": "He does not like it.",
"proof": [
"Avi starts to frown."
],
"pickHint": "Find Avi in the poem. What does his face do?",
"hint": "A frown is a face. What does that face show?",
"showWhy": "Avi starts to frown. A frown shows he is not happy. Naftali is the one who looks up.",
"twin": {
"text": "Snow fell on the yard. Moshe ran out. Yehuda gave a frown.",
"q": "How does Yehuda feel about the snow?",
"choices": [
"He is not happy.",
"He runs out like Moshe.",
"He is glad it came."
],
"answer": "He is not happy.",
"proof": [
"Yehuda gave a frown."
],
"hint": "Find Yehuda. What does his face show?"
}
}
},
{
"type": "page",
"pic": "/pics/g1-sukkah-yard-bg.webp",
"alt": "An autumn backyard with a wooden sukkah frame, reed walls and an open roof.",
"text": "“My hat will get wet!”\nAvi starts to cry.\n\nChaim holds a cloth.\nThe hat stays dry.",
"ask": {
"q": "Why does Chaim hold a cloth?",
"choices": [
"to keep the hat dry",
"to hide the hat from Avi",
"to wipe off the wet hat"
],
"answer": "to keep the hat dry",
"proof": [
[
"“My hat will get wet!”"
],
[
"Chaim holds a cloth."
]
],
"proofAll": true,
"partNote": "Good. Now find what Chaim does.",
"pickHint": "What is Avi upset about? How can a cloth help?",
"hint": "Find what Avi says. Then find what Chaim does.",
"showWhy": "Avi says the hat will get wet. So Chaim holds a cloth over it.",
"twin": {
"text": "“My book will get wet!” said Leib. Tuvia held his coat over it.",
"q": "Why does Tuvia hold his coat over the book?",
"choices": [
"to keep the book dry",
"because his coat is wet",
"to wipe off the wet book"
],
"answer": "to keep the book dry",
"proof": [
[
"“My book will get wet!”"
],
[
"Tuvia held his coat over it."
]
],
"proofAll": true,
"partNote": "Good. Now find what Tuvia does.",
"hint": "Find what Leib says. Then find what Tuvia does."
}
}
},
{
"type": "page",
"pic": "/pics/raindrops-on-branch.webp",
"alt": "Drops of rain hang on a green leafy branch.",
"text": "Drip, drip from the top.\nWe sing the song we know.\n\nDovid sits and sings.\nHe sees the raindrops go."
},
{
"type": "page",
"pic": "/pics/sunbeams-through-parting-clouds.webp",
"alt": "Sunbeams shine down through parting clouds above dark trees.",
"text": "Out comes the sun, so warm.\nIt shines on every chair.\n\nThe Club sings once more\nwith sunshine everywhere!"
},
{
"type": "page",
"pic": "/pics/raindrops-on-window-glass.webp",
"alt": "Raindrops running down a window on a rainy day.",
"text": "Story: Then the rain came. Eli did not like it.\n\nPoem: The rain comes down.\nAvi starts to frown.",
"ask": {
"q": "What is the SAME in the story and the poem?",
"choices": [
"In both, rain is falling.",
"In both, Eli is very upset.",
"In both, Avi starts to frown."
],
"answer": "In both, rain is falling.",
"proof": [
[
"Then the rain came."
],
[
"The rain comes down."
]
],
"proofAll": true,
"partNote": "Good. Now find it in the other one.",
"pickHint": "Eli is only in the story. Avi is only in the poem. What is in both?",
"hint": "Look in both parts for what comes down from the sky.",
"showWhy": "The story says the rain came. The poem says it comes down. In both, rain is falling.",
"slot": "same",
"fill": "Rain on the sukkah",
"twin": {
"text": "Story: A cat ran up a tree. Kalman came.\n\nPoem: Up the tree the cat did go.\nYaakov called below.",
"q": "What is the SAME in the story and the poem?",
"choices": [
"In both, a cat is up high.",
"In both, Kalman comes.",
"In both, Yaakov calls."
],
"answer": "In both, a cat is up high.",
"proof": [
[
"A cat ran up a tree."
],
[
"Up the tree the cat did go."
]
],
"proofAll": true,
"partNote": "Good. Now find it in the other one.",
"hint": "Kalman is only in the story. Yaakov is only in the poem. What is in both?"
}
}
},
{
"type": "page",
"pic": "/pics/sunbeams-through-parting-clouds.webp",
"alt": "Sunbeams shine down through parting clouds above dark trees.",
"picAfter": true,
"text": "Story: Eli said, “I like rain!”\n\nPoem: The Club sings once more\nwith sunshine everywhere!",
"ask": {
"q": "What does the poem tell that the story does not?",
"choices": [
"Friends sing when the sun comes out.",
"Eli says that he likes the rain now.",
"Eli sings when the sun comes out."
],
"answer": "Friends sing when the sun comes out.",
"proof": [
"The Club sings once more"
],
"pickHint": "Eli is in the story. Who is in the poem? What do they do?",
"hint": "Read only the poem part. Who sings there?",
"showWhy": "Only the poem has the club singing in the sun. Eli is in the story, not the poem.",
"slot": "poem",
"fill": "The club sings in the sun",
"twin": {
"text": "Story: Ezra said, “I like snow!”\n\nPoem: The boys slide and sing\nin the snow.",
"q": "What does the poem tell that the story does not?",
"choices": [
"A group slides and sings.",
"Ezra says he likes the snow.",
"Ezra sings in the snow."
],
"answer": "A group slides and sings.",
"proof": [
"The boys slide and sing"
],
"hint": "Ezra is in the story. Who is in the poem? What do they do?"
}
}
},
{
"type": "page",
"pic": "/pics/g1-sukkah-yard-bg.webp",
"alt": "An autumn backyard with a wooden sukkah frame, reed walls and an open roof.",
"text": "Story: Drip! A drop fell on Eli.\n\nPoem: Out comes the sun, so warm.\nIt shines on every chair.",
"ask": {
"q": "How are the two endings different?",
"choices": [
"The story ends wet. The poem ends sunny.",
"The story ends sunny. The poem ends wet.",
"The story ends wet. The poem ends wet too."
],
"answer": "The story ends wet. The poem ends sunny.",
"proof": [
[
"A drop fell on Eli."
],
[
"Out comes the sun, so warm."
]
],
"proofAll": true,
"partNote": "Yes! Now find how the other one ends.",
"pickHint": "Read the end of each one. Is it rain, or sun?",
"hint": "Find the rain in the story part. Then find the sun in the poem part.",
"showWhy": "The story ends with a drop on Eli. The poem ends with the sun out.",
"twin": {
"text": "Story: The kite fell down.\n\nPoem: Up the kite flew,\nhigh in the blue.",
"q": "How are the two endings different?",
"choices": [
"In the story it falls. In the poem it flies.",
"In the story it flies. In the poem it falls.",
"In the story it falls. In the poem it falls too."
],
"answer": "In the story it falls. In the poem it flies.",
"proof": [
[
"The kite fell down."
],
[
"Up the kite flew,"
]
],
"proofAll": true,
"partNote": "Yes! Now find how the other one ends.",
"hint": "Read the end of each one. Does the kite go up, or down?"
}
}
},
{
"type": "twins"
},
{
"type": "because",
"pic": "/pics/g1-sukkah-p3.webp",
"alt": "Shmuli, Eli and Abba run through the pouring rain with a box of decorations over their heads.",
"q": "What is the same in the story and the poem? Say it with proof.",
"answers": [
{
"t": "In both, rain falls on the sukkah",
"ok": true
},
{
"t": "In both, Eli likes the rain",
"why": "Eli is only in the story. The poem has the Shabbos Street Club."
},
{
"t": "In both, they see a rainbow",
"why": "Only the story has a rainbow. The poem has the sun."
}
],
"proofs": [
{
"t": "Then the rain came. The rain comes down.",
"ok": true,
"why": "The story has rain, and the poem has rain too. So the same thing is in both."
},
{
"t": "Avi starts to frown.",
"why": "Avi is only in the poem."
},
{
"t": "At last, no rain! A rainbow!",
"why": "That is the rainbow. It is only in the story."
}
]
},
{
"type": "solved",
"say": "Two rain stories, side by side!",
"stamp": "Compared!",
"button": "Two new stories ▶",
"pic": "/pics/g1-sukkah-p7.webp",
"alt": "Abba, Shmuli, Eli and Zeidy eat soup and challah together in the sukkah."
},
{
"type": "case",
"title": "New: two stories of a lost mitten",
"pic": "/pics/kabc-pic-mitten.webp",
"alt": "A red knitted winter mitten.",
"text": "Story 1: Yossi lost his mitten. His dog found it.\n\nStory 2: Yossi lost his mitten. Abba found it.",
"asks": [
{
"q": "What is the same in both stories?",
"choices": [
"In both, Yossi loses his mitten.",
"In both, the dog finds it.",
"Abba finds it in both stories."
],
"answer": "In both, Yossi loses his mitten.",
"proof": [
"Yossi lost his mitten."
],
"pickHint": "Which one is in Story 1 AND in Story 2?",
"hint": "Find how each story starts. Are the starts the same?",
"showWhy": "Both stories start the same way: Yossi lost his mitten.",
"slot": "same",
"label": "Same",
"icon": "glass",
"twin": {
"text": "Story 1: Tuvia lost his hat. Zeidy found it.\n\nStory 2: Tuvia lost his hat. His cat found it.",
"q": "What is the same in both stories?",
"choices": [
"In both, Tuvia loses his hat.",
"In both, Zeidy finds it.",
"His cat finds it in both stories."
],
"answer": "In both, Tuvia loses his hat.",
"proof": [
"Tuvia lost his hat."
],
"hint": "Find how each story starts. Are the starts the same?"
}
},
{
"q": "What is different in the two stories?",
"choices": [
"who finds the mitten",
"who loses the mitten",
"what Yossi lost"
],
"answer": "who finds the mitten",
"proof": [
[
"His dog found it."
],
[
"Abba found it."
]
],
"proofAll": true,
"partNote": "Good. Now find who finds it in the other story.",
"pickHint": "Read the end of each story. Is it the same?",
"hint": "Find how Story 1 ends. Then find how Story 2 ends.",
"showWhy": "In Story 1 the dog finds it. In Story 2 Abba does.",
"slot": "diff",
"label": "Different",
"icon": "what",
"twin": {
"text": "Story 1: Shalom found a shell. He gave it to Abba.\n\nStory 2: Shalom found a shell. He kept it.",
"q": "What is different in the two stories?",
"choices": [
"what he did with the shell",
"what Shalom found",
"the boy who found it"
],
"answer": "what he did with the shell",
"proof": [
[
"He gave it to Abba."
],
[
"He kept it."
]
],
"proofAll": true,
"partNote": "Good. Now find what he does in the other story.",
"hint": "Read the end of each story. Is it the same?"
}
}
]
},
{
"type": "twins"
},
{
"type": "check",
"title": "Two more stories. You do it alone!",
"pic": "/pics/challah-on-shabbos-tray.webp",
"alt": "A big braided challah on a silver challah tray.",
"picAfter": true,
"unseen": true,
"text": "Story 1: Avi and Abba baked challah. It was big.\n\nStory 2: Avi and Abba baked challah. It was flat!",
"asks": [
{
"q": "What is the same in both stories?",
"choices": [
"Both times, Avi bakes with Abba.",
"Both times, the challah is big.",
"Both times, Abba bakes alone."
],
"answer": "Both times, Avi bakes with Abba.",
"proof": [
"Avi and Abba baked challah."
],
"slot": "same",
"label": "Same",
"icon": "glass"
},
{
"q": "What is different in the two stories?",
"choices": [
"what kind of bread Avi baked",
"how the challah came out",
"who helped Avi to bake it"
],
"answer": "how the challah came out",
"proof": [
[
"It was big."
],
[
"It was flat!"
]
],
"proofAll": true,
"slot": "diff",
"label": "Different",
"icon": "what"
}
]
},
{
"type": "done",
"say": "You can put two stories side by side!",
"pic": "/pics/core-f-cast-b23.webp",
"alt": "The four boys of the Shabbos Street Club and their grandfather in their clubhouse."
}
]
});
