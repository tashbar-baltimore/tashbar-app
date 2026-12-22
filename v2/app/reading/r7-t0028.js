/* v2/app/reading/r7-t0028.js: Reading Review Room lesson T-0028 ("Zeidy's House", Grade 7) on the shared stage.
   WRITTEN by docs/v2-all/program/rr-port.py from review-room/lessons/T-0028.json (version 6): do not edit here;
   change the Review Room file and run the port again. The maker: rr-stage.js. */
RRS({
"meta": {
"jobId": "T-0028",
"version": 6,
"status": "PREVIEW READY",
"subject": "READ",
"grade": "7",
"unit": "Grade 7 · Whose View?",
"pathPosition": "Grade 7 reading; 1.0 READ.LIT.L08.02 Whose View? (unit C68.U75)",
"builder": "Claude Code session (Dec 14)",
"reviewer": "",
"lastChanged": "2026-12-15",
"from1": {
"lessonId": "READ.LIT.L08.02",
"title": "Whose View? (Contrast how two characters see the same thing)",
"sourceFile": "src/CoreDataC68H1.html (UP['READ.LIT.L08.02'], unit C68.U75)",
"sourceVersion": "tashbar-app main @ fe0ac77, 2026-12-14",
"seenHow": "source only; no live playthrough"
},
"playedVersion": 6,
"playedBy": "session play robot (build-kit/play-record.js): laptop 1366x768 and phone 390x844, 2+ misses on purpose",
"playedDate": "2026-12-18"
},
"skill": {
"iCan": "I can tell how an author builds and contrasts the points of view of different characters, prove each view with their words, thoughts and actions, and tell what the reader knows that a character does not.",
"buildsOn": [
"Strand 4 'Point of view and the author', Grade 6: T-0027 How the Author Builds a Narrator",
"Strand 3 'Characters, setting and plot', Grade 7: T-0021"
],
"ladderStep": "Ladder 'Point of view and the author' (Common Core RL.x.6), Grade 2 to Grade 8: G2 T-0023 (new); G3 T-0024 (new); G4 T-0025 Who's Telling?; G5 T-0026 The Narrator's View; G6 T-0027 (new) How the Author Builds a Narrator; G7 T-0028 Whose View?; G8 T-0029 Dramatic Irony. This lesson (RL.7.6): the author sets two views side by side on the same event, and lets the reader know more than either character.",
"notThisLesson": [
"using that gap to build suspense or humor (dramatic irony, T-0029, Grade 8)",
"how an author sets his own view apart from others in an article (READ.COMP.L08.10)"
]
},
"book": {
"title": "Zeidy's House",
"texts": [
"original"
],
"source": "original",
"author": "Tashbar (original, written for this lesson)",
"art": "Tashbar art library pictures that fit the scenes loosely; new pictures are on order"
},
"caseCard": {
"title": "Two Views",
"slots": [
{
"id": "v1",
"label": "One sees:"
},
{
"id": "v2",
"label": "Other sees:"
},
{
"id": "gap",
"label": "Only we know:"
}
]
},
"scenes": [
{
"type": "hook",
"pic": "/pics/neighborhood-rowhouses.webp",
"alt": "A row of brick houses joined together along a Baltimore street.",
"title": "Zeidy's House",
"say": "Zeidy is selling his house. Two brothers see the same sign and feel two different things. The author takes turns inside each brother's head. Prove each view, and find what only you, the reader, know.",
"button": "Open the story"
},
{
"type": "tip",
"say": "How to read two points of view",
"rows": [
{
"slot": "v1",
"say": "Find whose head you are in. Here each part starts with a name. Prove his view with his thoughts, words and actions."
},
{
"slot": "v2",
"say": "Put the other view beside it: the same event, a different way of seeing it. The author contrasts them on purpose."
},
{
"slot": "gap",
"say": "Ask: what do I know that this character does not? The author often lets the reader see more than anyone in the story."
}
],
"button": "Let's read",
"pic": "/pics/t2c-two-doors-one-stoop.webp",
"alt": "Two front doors side by side, one red and one white, above the same stone steps."
},
{
"type": "page",
"title": "Quick review from Grade 6",
"pic": "/pics/empty-classroom-desks.webp",
"picAfter": true,
"alt": "An empty classroom with rows of desks.",
"text": "I was sure the new boy, Hillel, was a show off. He raised his hand for every single question. Then at recess I saw him kneel down and tie a first grader's shoes. Maybe I had judged him too fast.",
"ask": {
"q": "How does the narrator's view of Hillel change?",
"choices": [
"He starts to see Hillel as kind, not a show off.",
"He still thinks Hillel raises his hand far too much.",
"He thinks Hillel should not help the first grader."
],
"answer": "He starts to see Hillel as kind, not a show off.",
"proof": [
"Maybe I had judged him too fast."
],
"pickHint": "A narrator's view can change. Compare his first line with his last.",
"hint": "Find the moment he sees Hillel do something new. What does he think after that?",
"showWhy": "At first he calls Hillel a show off. After he sees Hillel help, he says he judged too fast.",
"kind": "review: how an author builds a narrator's view (Grade 6)"
}
},
{
"type": "watch",
"pic": "/pics/t2c-rowhouses-with-porches.webp",
"alt": "A row of painted rowhouses with porches and small front yards.",
"text": "NACHUM\n\nThe sign went up on Zeidy's lawn on a Sunday: FOR SALE, in red letters, tilted a little to the left. Nachum saw it from the car window and felt something drop inside him, like a stone into the harbor. He had learned to ride a bike on this street. He had learned Havdalah in that dining room, standing on a chair so he could reach the candle. Now strangers would walk through it with their shoes on and talk about the kitchen.\n\n\"It's only a house,\" his mother said. Nachum thought that people always said \"only\" about things that were not only anything.",
"say": "Watch me read a point of view. This part is told from inside Nachum's head.",
"demo": [
{
"say": "The name at the top tells us whose head we are in. Then the author gives us a feeling we can only know from inside him.",
"mark": "felt something drop inside him, like a stone into the harbor."
},
{
"say": "Why does he feel that? The author gives his memories. To Nachum, the house is the place he grew up.",
"mark": "He had learned to ride a bike on this street.|He had learned Havdalah in that dining room,"
},
{
"say": "Last, his own thought about his mother's words. That is his view in one line: the house is not 'only a house.'",
"mark": "Nachum thought that people always said \"only\" about things that were not only anything."
}
],
"fill": {
"slot": "v1",
"with": "Nachum: a loss"
}
},
{
"type": "page",
"pic": "/pics/lang-sent-walk-to-bubby.webp",
"alt": "A grandfather waits on the steps of a brick rowhouse as a boy walks toward him.",
"text": "SHUEY\n\nShuey saw the sign too, and he thought it looked official and important, like something in a newspaper. Zeidy was moving to an apartment two blocks from them. Two blocks! That meant Zeidy for Shabbos lunch every week, Zeidy at every siyum, Zeidy walking him to shul on the dark winter mornings. Shuey ran up the porch steps two at a time.\n\n\"Zeidy, can I help pack? I'm a professional. I packed for camp myself.\"\n\nZeidy laughed. \"A professional. Good. There is an attic full of work for a professional.\"\n\nBehind him, Shuey heard Nachum close the car door very slowly, as if it weighed a ton.",
"ask": {
"q": "How does Shuey see Zeidy's sale, compared with Nachum?",
"choices": [
"As good news, because Zeidy will live close by.",
"As a sad loss of the house, the same way Nachum sees it.",
"As a chance to show off his packing skills"
],
"answer": "As good news, because Zeidy will live close by.",
"proof": [
"That meant Zeidy for Shabbos lunch every week,"
],
"hint": "Find what Shuey thinks the move will mean for him, week after week.",
"pickHint": "Shuey runs up the steps two at a time. Is he sad?",
"twin": {
"text": "The family next door was moving to Lakewood. Gedalya sat on the steps and watched his best friend carry boxes to the truck. Now he had no one to walk to cheder with. His little brother Yanky ran over with a grin. \"Now they will give us their old basketball hoop!\"",
"q": "How does Yanky see the move, compared with Gedalya?",
"choices": [
"As good news, since he will get something from it",
"As a sad loss, the same way Gedalya sees it",
"As a reason to stay friends with the boy next door"
],
"answer": "As good news, since he will get something from it",
"proof": [
"His little brother Yanky ran over with a grin.",
"Now they will give us their old basketball hoop!"
],
"hint": "Look at Yanky's face and his words. What does he think the move will mean for him?"
}
}
},
{
"type": "page",
"pic": "/pics/g7-lit-attic-stairs.webp",
"alt": "A boy at the top of dark attic stairs shines a flashlight on old trunks and books.",
"text": "NACHUM\n\nThe attic smelled of dust and old cedar. Shuey was already ripping tape off a roll with a horrible screech, writing KEEP and GIVE AWAY on boxes in giant marker letters. To Nachum, every object up there was a door into another year. The sukkah boards with the paint worn off. The wooden bench Zeidy had built for the Pesach dishes. A broken lamp that had once stood by Bubby's chair.\n\nShuey held up the lamp. \"Give away?\"\n\n\"Put it down,\" Nachum said, too sharply.\n\nShuey's face fell. He put it down.",
"ask": {
"q": "Why does Nachum snap at his brother over the lamp?",
"choices": [
"To him it is a piece of Bubby, not junk.",
"Shuey's tape is making a horrible screech in the attic.",
"Shuey is writing KEEP and GIVE AWAY in giant letters."
],
"answer": "To him it is a piece of Bubby, not junk.",
"proof": [
"every object up there was a door into another year.",
"A broken lamp that had once stood by Bubby's chair."
],
"hint": "We are inside Nachum's head again. What does each old thing in the attic mean to him?",
"pickHint": "Shuey sees a broken lamp. What does Nachum see?",
"twin": {
"text": "Aunt Rivka was clearing out her old kitchen. Shmuli found a chipped blue cup and dropped it into the trash bag. His cousin Tzvi pulled it right back out. To Tzvi, that cup was every Shabbos morning of cocoa at Aunt Rivka's table.",
"q": "Why does Tzvi pull the cup out of the trash?",
"choices": [
"It holds years of happy times for him",
"He wants a cup for cocoa right now",
"It is the nicest cup in Aunt Rivka's kitchen"
],
"answer": "It holds years of happy times for him",
"proof": [
"To Tzvi, that cup was every Shabbos morning of cocoa at Aunt Rivka's table."
],
"hint": "Find what the cup means to Tzvi, not what it looks like."
}
}
},
{
"type": "page",
"pic": "/pics/brown-cardboard-box.webp",
"alt": "A stack of cardboard boxes with lids.",
"text": "SHUEY\n\nShuey did not understand his brother. It was a broken lamp. It didn't even have a plug. He went down the attic stairs and sat on the bottom step with his chin on his knees. He had wanted to help. Helping was the whole point.\n\nZeidy found him there. He sat down beside him, slowly, because of his knee. \"Your brother is not angry at you,\" he said.\n\n\"He's angry at something.\"\n\n\"Yes,\" said Zeidy. \"At the calendar. Nobody can win against the calendar. Not even a professional.\"",
"ask": {
"q": "In this part, why is Shuey hurt?",
"choices": [
"He was trying to help, and Nachum snapped at him.",
"He is upset that Zeidy is selling the house.",
"Zeidy is angry at him for picking up Bubby's old lamp."
],
"answer": "He was trying to help, and Nachum snapped at him.",
"proof": [
"Helping was the whole point."
],
"hint": "We are inside Shuey's head now. What did Shuey want to do in the attic?",
"pickHint": "The same moment, seen by Shuey. What did he want?",
"twin": {
"text": "Moshe spent all morning baking a cake for his father's birthday. When his father came home, he frowned at the flour on the floor. \"Who made this mess in my kitchen?\" he asked. Moshe went to his room and shut the door. He had only wanted to make Abba happy.",
"q": "Why is Moshe hurt?",
"choices": [
"His kind surprise was met with a frown",
"He is tired from baking all morning",
"He is sad that he made a mess on the floor"
],
"answer": "His kind surprise was met with a frown",
"proof": [
"He had only wanted to make Abba happy."
],
"hint": "We are inside Moshe's head. What did he hope would happen?"
}
}
},
{
"type": "page",
"pic": "/pics/g7-lit-attic-stairs.webp",
"alt": "A dark attic with old trunks and books, lit by a flashlight.",
"text": "ZEIDY\n\nThat night, after the boys went home, Zeidy climbed back up to the attic alone. He found the lamp where Nachum had put it down, very carefully, on top of the Pesach bench. He sat on the bench for a long time.\n\nHe had not told the boys why he was really selling. The stairs had become hard for him, yes. But there was a second reason. A young couple from shul, with a baby and very little money, needed a house near the shul. Zeidy had set the price low enough that they could afford it. He had not told anyone. A chesed that is announced, he believed, is already half spent.",
"ask": {
"q": "What does the reader learn here that neither brother knows?",
"choices": [
"Zeidy is quietly helping a poor young couple buy a home.",
"Zeidy put Bubby's lamp on the Pesach bench to give it away.",
"Zeidy is moving to an apartment far from the boys."
],
"answer": "Zeidy is quietly helping a poor young couple buy a home.",
"proof": [
"Zeidy had set the price low enough that they could afford it.",
"He had not told the boys why he was really selling."
],
"hint": "This part is inside Zeidy's head. Find the second reason he has told no one.",
"pickHint": "Zeidy keeps a secret. Is it about the lamp, or about who will live in the house?",
"twin": {
"text": "Levi and Dov thought the bakery closed early on Fridays because Mr. Stern was lazy. After they left, Mr. Stern packed the last loaves into a box. He drove them to the hospital kitchen, as he did every Friday. He never told anyone.",
"q": "What does the reader learn that the boys do not know?",
"choices": [
"The baker closes early to bring bread to the hospital",
"The baker closes early because he is lazy",
"The bakery is closing for good very soon"
],
"answer": "The baker closes early to bring bread to the hospital",
"proof": [
"He drove them to the hospital kitchen, as he did every Friday."
],
"hint": "Read what happens after the boys are gone. What do they never see?"
}
}
},
{
"type": "page",
"pic": "/pics/neighborhood-rowhouses.webp",
"alt": "A row of brick houses joined together along a Baltimore street.",
"text": "NACHUM AND SHUEY\n\nOn moving day, the young couple came to see the house. The husband held the baby. His wife stood in the dining room and cried a little, and said it was exactly the house she had always hoped for.\n\nNachum watched her. Something in his chest let go. A house that held memories, he thought, could hold some more.\n\nHe went up to the attic and brought down Bubby's lamp. \"It needs a plug,\" he told Shuey. \"Think a professional could fix it?\"\n\nShuey grinned. They fixed it together. It stands in Zeidy's new apartment now, by the window, two blocks away.",
"ask": {
"q": "By the end, how has Nachum's view of the sale changed?",
"choices": [
"He sees that another family can be happy there too.",
"He is still upset with Shuey over Bubby's broken lamp.",
"He wishes the young couple had picked another house."
],
"answer": "He sees that another family can be happy there too.",
"proof": [
"A house that held memories, he thought, could hold some more."
],
"hint": "Find Nachum's thought as he watches the young family in the dining room.",
"pickHint": "Does Nachum stop loving the house, or see something new about it?",
"twin": {
"text": "Eli did not like his new school at first. The halls were too big, and he knew nobody. Then a boy named Shaya saved him a seat at lunch. By Chanukah, Eli thought a big school just meant more room for friends.",
"q": "By the end, how has Eli's view of the school changed?",
"choices": [
"He now sees its size as a good thing",
"He still thinks it is too big and lonely",
"He wants to go back to his old school"
],
"answer": "He now sees its size as a good thing",
"proof": [
"By Chanukah, Eli thought a big school just meant more room for friends."
],
"hint": "Find Eli's thought at the end. Compare it with how he felt at the start."
}
}
},
{
"type": "twins"
},
{
"type": "because",
"pic": "/pics/g7-lit-attic-stairs.webp",
"alt": "A boy at the top of dark attic stairs shines a flashlight on old trunks and books.",
"q": "How does Nachum see Zeidy's sale? Say it with proof.",
"answers": [
{
"t": "As losing a place that holds years of his memories",
"ok": true
},
{
"t": "As good news, since Zeidy will live close by",
"why": "That is Shuey's view. Nachum feels something drop inside him."
},
{
"t": "As a chance to help Zeidy pack the attic",
"why": "That is what Shuey wants. Nachum snaps when Shuey wants to give the lamp away."
}
],
"proofs": [
{
"t": "To Nachum, every object up there was a door into another year.",
"ok": true,
"why": "Each old thing takes him back to a year he lived there."
},
{
"t": "That meant Zeidy for Shabbos lunch every week,",
"why": "That is Shuey's thought about the move, not Nachum's."
},
{
"t": "The attic smelled of dust and old cedar.",
"why": "That tells how the attic smells, not how Nachum feels."
}
]
},
{
"type": "solved",
"say": "You set the two views side by side!",
"stamp": "Both views!",
"button": "A new story ▶",
"pic": "/pics/t2c-old-floor-lamp-orange.webp",
"alt": "An old floor lamp with an orange shade by a worn wall."
},
{
"type": "case",
"title": "New story: The Late Bus",
"pic": "/pics/row-of-yellow-buses.webp",
"alt": "A row of yellow buses parked in a lot.",
"text": "The bus to the Chesed Day was forty minutes late. Yehuda sat on the curb and checked his watch every thirty seconds. They would miss the opening. They would miss the breakfast. Probably the buses were always late on purpose.\n\nNext to him, Pinchas pulled his small Gemara out of his coat and opened it on his knees. \"Forty extra minutes,\" he said happily. \"Do you know how much you can learn in forty minutes?\"\n\nYehuda did not want to know. He wanted the bus. When it finally came around the corner, Pinchas looked almost disappointed. He closed his Gemara at the end of the sugya, not one line sooner.",
"asks": [
{
"q": "How does Yehuda see the wait?",
"choices": [
"As wasted time that will make them miss things.",
"As a chance to learn some Gemara, the same as Pinchas.",
"As a punishment, because the buses are always late on purpose"
],
"answer": "As wasted time that will make them miss things.",
"proof": [
"They would miss the opening."
],
"hint": "We are with Yehuda first. What does he keep thinking about?",
"pickHint": "He checks his watch every thirty seconds. Happy or upset?",
"slot": "v1",
"twin": {
"text": "The rain started just as the boys reached the park. Shimon stamped his foot. \"Now the whole game is ruined!\" His brother Akiva pulled on his boots and ran for the biggest puddle.",
"q": "How does Shimon see the rain?",
"choices": [
"As something that spoils their plans",
"As a chance to splash in puddles",
"As good weather for a ball game"
],
"answer": "As something that spoils their plans",
"proof": [
"Shimon stamped his foot.",
"Now the whole game is ruined!"
],
"hint": "Look at what Shimon does and says when the rain starts."
}
},
{
"q": "Which detail shows that Pinchas truly sees the wait as a gift?",
"choices": [
"He seems a little sorry when the bus finally comes.",
"He checks his watch every thirty seconds on the curb.",
"He says the bus was late on purpose."
],
"answer": "He seems a little sorry when the bus finally comes.",
"proof": [
"Pinchas looked almost disappointed."
],
"hint": "Look at the very end. How does Pinchas look when the bus arrives?",
"pickHint": "Someone who loves the extra time feels how when it ends?",
"slot": "v2",
"twin": {
"text": "Dovid's flight home was three hours late. Most people grumbled at the desk. Dovid opened the sefer he had brought and read. When they finally called his flight, he asked his father, \"Can't we wait just one more page?\"",
"q": "Which detail shows that Dovid truly enjoys the wait?",
"choices": [
"He wishes the wait could last a bit longer",
"His flight home is three hours late",
"Other people grumble at the desk"
],
"answer": "He wishes the wait could last a bit longer",
"proof": [
"Can't we wait just one more page?"
],
"hint": "Look at the end. What does he say when the wait is over?"
}
}
]
},
{
"type": "twins"
},
{
"type": "check",
"title": "Last story. You do it alone!",
"unseen": true,
"pic": "/pics/shabbos-candles-glass.webp",
"alt": "Shabbos candles burning in glass holders.",
"picAfter": true,
"text": "Mendy and his father were both up before dawn on Erev Shabbos, and both were thinking about the cholent. Mendy thought it was the best smell in the world, the smell that meant Shabbos was coming. He crept into the kitchen to sneak a spoonful.\n\nHis father, upstairs, was thinking about the same pot with a frown. Last night he had noticed the flame under it was too high. He had turned it down, but now he wondered whether it was still burning.\n\nMendy lifted the lid. The beans on top were perfect. He did not know that his father was already hurrying down the stairs, ready to rescue a cholent that did not need rescuing.",
"asks": [
{
"q": "How does Mendy feel about the cholent?",
"choices": [
"Happy, because he loves the smell.",
"Worried, because it may be burned.",
"Annoyed, because he is up so early."
],
"answer": "Happy, because he loves the smell.",
"proof": [
"Mendy thought it was the best smell in the world,"
],
"slot": "v1",
"label": "Mendy sees?"
},
{
"q": "What is his father's view of the same pot?",
"choices": [
"He is afraid it is burning.",
"He thinks it smells wonderful.",
"He forgot about it."
],
"answer": "He is afraid it is burning.",
"proof": [
"now he wondered whether it was still burning."
],
"slot": "v2",
"label": "Father sees?"
},
{
"q": "What does the reader know that the father does not?",
"choices": [
"The pot is fine, so his hurry is for nothing.",
"Mendy knows the flame is too high.",
"The pot is burning on the bottom."
],
"answer": "The pot is fine, so his hurry is for nothing.",
"proof": [
"The beans on top were perfect.",
"He did not know that his father was already hurrying down the stairs, ready to rescue a cholent that did not need rescuing."
],
"slot": "gap",
"label": "We know?"
}
]
},
{
"type": "done",
"say": "You can set two characters' views side by side, prove each one, and see what the reader knows that they do not!",
"pic": "/pics/g7-gram-park-drinks.webp",
"alt": "On a park bench, a grandfather with a white beard and kippah hands cold drinks to three boys after a ball game."
}
]
});
