/* v2/app/reading/r4-t0046.js: Reading Review Room lesson T-0046 ("Three Grade 4 poems: If I Could Fly, Bridges, Campfire Night", Grade 4) on the shared stage.
   WRITTEN by docs/v2-all/program/rr-port.py from review-room/lessons/T-0046.json (version 4): do not edit here;
   change the Review Room file and run the port again. The maker: rr-stage.js. */
RRS({
"meta": {
"jobId": "T-0046",
"version": 4,
"status": "PREVIEW READY",
"subject": "READ",
"grade": "4",
"unit": "Grade 4 · Reading Vocabulary",
"pathPosition": "Grade 4 reading, path position 309, READ.VOC.L05.06, after READ.VOC.L05.05 Dictionary Pro.",
"builder": "Claude Code session (Dec 14)",
"reviewer": "",
"lastChanged": "2026-12-15",
"from1": {
"lessonId": "READ.VOC.L05.06",
"title": "As Brave as a Lion",
"sourceFile": "src/U_G4_READ_VOC.html (also src/CoreDataG8.html)",
"sourceVersion": "tashbar-app main @ fe0ac77, 2026-12-13",
"seenHow": "source only; no live playthrough"
},
"playedVersion": 4,
"playedBy": "session play robot (build-kit/play-record.js): laptop 1366x768 and phone 390x844, 2+ misses on purpose",
"playedDate": "2026-12-15"
},
"skill": {
"iCan": "I can tell a simile (like or as) from a metaphor (says one thing is another) and from plain words, and explain what each one means with proof from the text.",
"buildsOn": [
"T-0045 READ.VOC.L04.03 Literal or Not (Grade 3 step of this ladder)",
"T-0044 Clue Spotter (Grade 2: clues around a word)"
],
"ladderStep": "Ladder 'Words and language' (word meaning in context, figurative language, tone; Common Core RL.x.4, L.x.4-5), Grades 2 to 8. Grade 2: T-0044 Clue Spotter. Grade 3: T-0045 Literal or Not. Grade 4 (this lesson, L.4.5a and RL.4.4): explain similes and metaphors in context. Next, Grade 5: T-0047 figurative language in a story (RL.5.4). Then G6 T-0048, G7 T-0049, G8 T-0050.",
"notThisLesson": [
"idioms, adages and proverbs (READ.VOC.L05.07 Idioms and Sayings)",
"writing his own metaphors (1.0's edit step; see open)",
"rhyme and rhythm in poems (RL.4.5)"
]
},
"book": {
"title": "Three Grade 4 poems: If I Could Fly, Bridges, Campfire Night",
"texts": [
"C45.FL4.17",
"C45.FL4.19",
"C45.FL4.14"
],
"author": "Tashbar (original)",
"art": "No pictures were made for these poems. Library photos and school-made pictures stand in; see pictures.orders."
},
"caseCard": {
"title": "Picture-words file",
"slots": [
{
"id": "torch",
"icon": "when",
"label": "golden torch:"
},
{
"id": "fishing",
"icon": "what",
"label": "fishing line:"
},
{
"id": "dance",
"icon": "who",
"label": "flames dance:"
}
]
},
"scenes": [
{
"type": "hook",
"pic": "/pics/bonfire-by-lake.webp",
"alt": "A big bonfire burning at night beside a lake.",
"title": "Picture words: like, as, is",
"say": "Poets paint pictures with words. A simile compares with like or as. A metaphor says one thing IS another. Read three poems and find what the picture words mean.",
"button": "Open the poems"
},
{
"type": "tip",
"say": "How to read picture words",
"rows": [
{
"slot": "what",
"say": "Find two different things. Is one compared to the other?"
},
{
"slot": "glass",
"say": "Like or as: a simile. Says one thing is the other: a metaphor. Nothing compared: plain words."
},
{
"slot": "who",
"say": "Ask what the two things share. That is what it means. Prove it with the poem."
},
{
"slot": "who",
"say": "A thing that acts like a person (a friend, a dancer) is picture words too. Ask what it really does."
}
],
"button": "Show me",
"pic": "/pics/t2c-brush-painting-colors.webp",
"alt": "A paintbrush spreading pink, purple and orange paint on paper."
},
{
"type": "page",
"title": "Quick review from Grade 3",
"pic": "/pics/empty-classroom-desks.webp",
"alt": "An empty classroom with rows of desks and chairs facing the board.",
"picAfter": true,
"text": "In class, Avi had a frog in his throat. He coughed and could not talk. He drank some water.",
"ask": {
"q": "Avi had a frog in his throat. What does that mean?",
"choices": [
"His voice was rough.",
"A real frog was in his mouth.",
"He did not want to talk."
],
"answer": "His voice was rough.",
"proof": [
"He coughed and could not talk."
],
"pickHint": "Could a real frog fit in there? Read the next sentence.",
"hint": "Find what Avi could not do.",
"showWhy": "He coughed and could not talk. A frog in his throat means his voice was rough.",
"kind": "review: literal or nonliteral words (Grade 3)"
}
},
{
"type": "watch",
"pic": "/pics/challah-on-shabbos-tray.webp",
"alt": "A big braided challah with sesame seeds on a silver challah tray.",
"text": "It was Erev Shabbos. Avrumi ran like the wind to the bakery. The fresh challah was as soft as a pillow. At home, the kitchen was a beehive. Everyone rushed to get ready.",
"say": "Watch me find the picture words and what they mean.",
"demo": [
{
"say": "Like! Avrumi ran like the wind. A simile. He did not turn into wind. He ran very fast.",
"mark": "ran like the wind"
},
{
"say": "As soft as a pillow: as compares. Another simile. The challah was very soft.",
"mark": "as soft as a pillow."
},
{
"say": "No like, no as. It says the kitchen WAS a beehive. That is a metaphor.",
"mark": "the kitchen was a beehive."
},
{
"say": "What do a beehive and the kitchen share? The clue: everyone rushed. Both are very busy.",
"mark": "Everyone rushed to get ready."
}
]
},
{
"type": "page",
"pic": "/pics/first-airplane-flight-1903.webp",
"alt": "An old black and white photo of the first airplane in the air over sand, with a man running beside it.",
"text": "If I Could Fly\n\nIf I could fly like Orville flew,\nabove the sand, above the blue,\nI’d climb up high on wings of white\nand see my street from such a height!\n\nI’d see the rooftops, row by row,\nthe shul, the park, the cars below,\nthe bakery where Tzvi Hirsch stands,\nwith challah dough on both his hands.",
"ask": {
"q": "If I could fly like Orville flew. Which kind of picture words is that?",
"choices": [
"a simile",
"a metaphor",
"plain words"
],
"answer": "a simile",
"proof": [
"If I could fly like Orville flew,"
],
"pickHint": "Look for the word like or as.",
"hint": "Tap the first line. Is the boy compared to someone, with like or as?",
"twin": {
"text": "Up on the hill, Yechiel stood still.\nHe ran down like a deer,\nand leaped the log, and leaped the stream.",
"q": "He ran down like a deer. What does that tell you?",
"choices": [
"He ran fast and lightly.",
"He ran slowly and heavily.",
"He stopped to rest on the hill."
],
"answer": "He ran fast and lightly.",
"proof": [
"and leaped the log, and leaped the stream."
],
"hint": "Like is the clue. Read what he leaped over."
}
}
},
{
"type": "page",
"pic": "/pics/small-plane-among-clouds.webp",
"alt": "A small plane flying among big white clouds.",
"text": "I’d wave to Zeidy on his porch.\nI’d see the sun, a golden torch.\nIt lights the sky and burns so bright,\nand warms my face with golden light.\nI’d fly so high, I’d fly so far,\nI’d almost touch the evening star.",
"ask": {
"q": "The boy calls the sun a golden torch. What does that picture tell you?",
"choices": [
"It shines strongly and is hot, like a flame.",
"It is made of real gold.",
"It glows softly, like the evening star."
],
"answer": "It shines strongly and is hot, like a flame.",
"proof": [
"It lights the sky and burns so bright,"
],
"pickHint": "A torch gives light. Read the next line to see what the sun does.",
"hint": "Tap the line that tells what the sun does in the sky.",
"slot": "torch",
"fill": "bright, burning",
"twin": {
"text": "Rain fell all night on the camp.\nIn the morning, the field was a sponge.\nOur boots sank in with every step.",
"q": "The poem calls the field a sponge. What does that picture tell you?",
"choices": [
"It was soaked and soft.",
"It was a real sponge.",
"It was dry and hard."
],
"answer": "It was soaked and soft.",
"proof": [
"In the morning, the field was a sponge.",
"Our boots sank in with every step."
],
"hint": "What does a sponge do with water? Read what the boots did."
}
}
},
{
"type": "page",
"pic": "/pics/flag-in-wind.webp",
"alt": "A flag on a tall pole, blowing hard in the wind.",
"text": "But wait! The wind is pushing hard.\nI’m wobbling over Shloimy’s yard!\nToo fast! Too low! Look out! Watch out!\nI hear the neighbors start to shout!\n\nI’d better land, and land with care,\nlike Orville, gently, through the air.\nAnd when my feet are on the ground,\nI’ll smile, and tell how I flew around.",
"ask": {
"q": "I hear the neighbors start to shout! Is that a simile, a metaphor, or plain words?",
"choices": [
"Plain words: nothing is compared, it just happens.",
"A simile: it uses like.",
"A metaphor: it says the neighbors are something else."
],
"answer": "Plain words: nothing is compared, it just happens.",
"proof": [
"I hear the neighbors start to shout!",
"I’m wobbling over Shloimy’s yard!"
],
"pickHint": "Is anything compared? Do neighbors really shout?",
"hint": "Tap the line about the neighbors. Look for like, as, or one thing called another.",
"twin": {
"text": "The rain is falling on the roof.\nThe gutter fills and starts to drip.",
"q": "The rain is falling on the roof. Is that a simile, a metaphor, or plain words?",
"choices": [
"Plain words: this really happens.",
"A simile: it uses like.",
"A metaphor: it calls the rain something else."
],
"answer": "Plain words: this really happens.",
"proof": [
"The rain is falling on the roof."
],
"hint": "Read just that line. Is anything compared, or does it really happen?"
}
}
},
{
"type": "page",
"pic": "/pics/read-flu-three-bridges.webp",
"alt": "A boy walks a log across a stream with his arms out; behind him are an old stone arch bridge and a long bridge hung from towers.",
"text": "Bridges\n\nA log across a little stream\nis just a bridge, a simple beam.\nDovid walks it, arms out wide,\nand hops down on the other side.\n\nA stone bridge bends in one round arch.\nThe heavy stones press in and march.\nEach stone leans hard against its friend,\nso none can fall from end to end.",
"ask": {
"q": "The poem calls the next stone a friend. What does that show?",
"choices": [
"They lean on one another and stay up.",
"The stones talk and play together.",
"The stones fall into the stream."
],
"answer": "They lean on one another and stay up.",
"proof": [
"Each stone leans hard against its friend, so none can fall from end to end."
],
"pickHint": "What do friends do for each other? Read what the stones do.",
"hint": "Tap the lines about the stone and its friend.",
"twin": {
"text": "In the storm, the tall pine stood guard over the little tree.\nIts thick branches took the wind,\nso the little tree stayed safe.",
"q": "The poem says the tall pine stood guard. What does that show?",
"choices": [
"It protected the small one.",
"It was a soldier standing in the storm.",
"It fell on the little tree."
],
"answer": "It protected the small one.",
"proof": [
"Its thick branches took the wind, so the little tree stayed safe."
],
"hint": "What does a guard do? Read what the pine’s branches did."
}
}
},
{
"type": "page",
"pic": "/pics/t2c-bay-bridge-sunset.webp",
"alt": "A long bridge over wide water at sunset, its road hung from cables between tall towers.",
"text": "But look! Across the Chesapeake,\na bridge so long it makes you speak\nin whispers: cables, long and fine,\nthat swing like giant fishing line.\n\nThe road hangs down from cables strong,\nheld up by towers, high and long.\nAvrumi counts the miles roll by:\n“Four miles of bridge, up in the sky!”\n\nA beam, an arch, a hanging road:\neach bridge was made to hold a load.\nAnd every bridge, from stream to bay,\nhelps someone get across today.",
"ask": {
"q": "They swing like giant fishing line. What does that tell you?",
"choices": [
"They are long and thin, and they sway.",
"They are made of real fishing line.",
"They are strong and hold up the road."
],
"answer": "They are long and thin, and they sway.",
"proof": [
"that swing like giant fishing line.",
"cables, long and fine,"
],
"pickHint": "Like is the clue: a simile. How does fishing line look, and how does it move?",
"hint": "Tap the words with like.",
"slot": "fishing",
"fill": "thin, swaying",
"twin": {
"text": "Up the hill the bikers climbed,\nin a line as long as a train.\nTwenty bikes, then twenty more,\nwound up the path in the rain.",
"q": "Their line was as long as a train. What does that tell you?",
"choices": [
"Many bikes rode one behind another.",
"They rode on a real train.",
"Only two bikes went up the hill."
],
"answer": "Many bikes rode one behind another.",
"proof": [
"Twenty bikes, then twenty more, wound up the path in the rain."
],
"hint": "As is the clue: a simile. How do train cars look on a track?"
}
}
},
{
"type": "page",
"pic": "/pics/read-flu-campfire-niggun.webp",
"alt": "Boys in kippahs sit around a campfire by a lake at night.",
"text": "Campfire Night\n\nThe sun goes down behind the hill.\nThe lake is dark, the air is still.\nWe gather wood, both thick and thin,\nand build our fire. Then we begin.\n\nA crackle, then a pop, a spark!\nThe flames leap up against the dark.\nThey dance in orange, red and gold,\nand chase away the evening cold.\n\nReb Akiva tells a story, slow,\nof camp, and rain, so long ago,\nwhen all the tents blew down one night\nand everyone was fine by light.",
"ask": {
"q": "The flames dance in orange, red and gold. Can flames really dance?",
"choices": [
"No. It shows they leap up and move.",
"Yes. The flames dance with the boys.",
"No. It shows the fire is orange, red and gold."
],
"answer": "No. It shows they leap up and move.",
"proof": [
"The flames leap up against the dark."
],
"pickHint": "Fire has no feet. Read the line just before dance. What do the flames do?",
"hint": "Tap the line that shows how the flames move.",
"slot": "dance",
"fill": "leap and sway",
"twin": {
"text": "The wind came in through the open door.\nThe papers danced across the floor.\nThey spun and slid from wall to wall.",
"q": "The papers danced. Can papers really dance?",
"choices": [
"No. They blew and spun around.",
"Yes. The papers danced with the wind.",
"No. They stayed flat on the desk."
],
"answer": "No. They blew and spun around.",
"proof": [
"They spun and slid from wall to wall."
],
"hint": "Papers have no feet. Read the next line. What do the papers do?"
}
}
},
{
"type": "page",
"pic": "/pics/crescent-moon-twilight-trees.webp",
"alt": "The moon and a few stars in the evening sky above dark, still trees.",
"text": "We sing a niggun, soft and low,\nthat rises with the embers’ glow.\nIt floats above the sleepy trees,\nand drifts across the lake with ease.\nNot one leaf moves. The night is still.\n\nAt last the fire is ash and gray.\nWe walk to bunks along the way,\nour flashlights wobbling, one by one,\nand sleep, and dream of morning sun.",
"ask": {
"q": "It floats above the sleepy trees. Can trees really be sleepy?",
"choices": [
"No. The trees are quiet at night.",
"Yes. The trees go to sleep when the boys do.",
"No. The trees are swaying in the wind."
],
"answer": "No. The trees are quiet at night.",
"proof": [
"The night is still.",
"Not one leaf moves."
],
"pickHint": "Trees cannot sleep. Read the new lines. Is anything moving?",
"hint": "Tap the line that says whether anything is moving.",
"twin": {
"text": "The snow came down on Shabbos night.\nThe tired street lay still and white.\nNo car went by, no boy, no sound.",
"q": "The poem calls the street tired. Can a street really be tired?",
"choices": [
"No. It was quiet, with nothing moving.",
"Yes. The street was worn out from a long day.",
"No. It was busy with cars and boys."
],
"answer": "No. It was quiet, with nothing moving.",
"proof": [
"No car went by, no boy, no sound."
],
"hint": "Streets cannot sleep. Read what is going on in the street."
}
}
},
{
"type": "twins"
},
{
"type": "because",
"pic": "/pics/read-flu-three-bridges.webp",
"alt": "A boy walks a log across a stream with his arms out; behind him are an old stone arch bridge and a long bridge hung from towers.",
"q": "The poem calls the next stone a friend. What does that mean? Say it with proof.",
"answers": [
{
"t": "The stones keep each other from falling",
"ok": true
},
{
"t": "The stones talk and play together",
"why": "Stones cannot talk. Friend is a picture word."
},
{
"t": "The stones fall into the stream",
"why": "The poem says none can fall."
}
],
"proofs": [
{
"t": "Each stone leans hard against its friend, so none can fall from end to end.",
"ok": true,
"why": "Each stone leans on the next, so the arch stays up."
},
{
"t": "A stone bridge bends in one round arch.",
"why": "That tells the shape, not what the stones do for each other."
},
{
"t": "Dovid walks it, arms out wide, and hops down on the other side.",
"why": "That is the log bridge, not the stones."
}
]
},
{
"type": "solved",
"say": "You found the picture words and what they mean!",
"stamp": "Pictures found!",
"pic": "/pics/t2c-bay-bridge-sunset.webp",
"alt": "A long bridge over wide water at sunset, its road hung from cables between tall towers."
},
{
"type": "case",
"title": "New story: The long hike",
"pic": "/pics/forest-hiking-path-leaves.webp",
"alt": "A hiking path covered in fallen leaves, winding through a forest.",
"text": "After the long hike, Dovid’s legs were jelly. They could not hold him up. He sat down on a rock by the trail. His brother came back from the stream. His hands were as cold as ice.",
"asks": [
{
"q": "Dovid’s legs were jelly. What does that mean?",
"choices": [
"tired and weak",
"hurt by a fall",
"strong from the long hike"
],
"answer": "tired and weak",
"proof": [
"They could not hold him up."
],
"pickHint": "Can legs turn into jelly? How does jelly hold up? Read the next line.",
"hint": "Tap what Dovid’s legs could not do.",
"slot": "jelly",
"icon": "what",
"label": "legs were jelly:",
"twin": {
"text": "After the long day, Eitan’s bed was a cloud. He sank into it and fell asleep at once.",
"q": "His bed was a cloud. What does that mean?",
"choices": [
"soft and comfy",
"high in the sky",
"It was too hot to sleep in."
],
"answer": "soft and comfy",
"proof": [
"He sank into it and fell asleep at once."
],
"hint": "How would a cloud feel? Read what Eitan did."
}
},
{
"q": "Which kind of picture words is as cold as ice?",
"choices": [
"a simile",
"a metaphor",
"plain words"
],
"answer": "a simile",
"proof": [
"as cold as ice."
],
"pickHint": "Look for like or as.",
"hint": "Tap the words that compare his hands to something.",
"slot": "kind",
"icon": "glass",
"label": "as cold as ice:",
"twin": {
"text": "The new puppy's fur was as soft as silk. Reuven held it close.",
"q": "Which kind of picture words is as soft as silk?",
"choices": [
"a simile",
"a metaphor",
"plain words"
],
"answer": "a simile",
"proof": [
"The new puppy's fur was as soft as silk."
],
"hint": "Look for like or as in that line."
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
"pic": "/pics/core-c45-p-snow.webp",
"alt": "A quiet snowy street of rowhouses where a father shovels snow.",
"picAfter": true,
"text": "All day the snow fell on Shabbos Street. The cars were gone under it. By night, the street was a white blanket. Inside, the soup was as hot as fire. Zeidy blew on every spoonful.",
"asks": [
{
"q": "The street was a white blanket. What does that mean?",
"choices": [
"Snow covered it all.",
"A blanket was left outside.",
"It was warm and soft."
],
"answer": "Snow covered it all.",
"proof": [
[
"All day the snow fell on Shabbos Street."
],
[
"The cars were gone under it."
]
],
"slot": "blanket",
"icon": "what",
"label": "white blanket:",
"proofAll": true
},
{
"q": "Which kind is a white blanket?",
"choices": [
"a metaphor",
"a simile",
"plain words"
],
"answer": "a metaphor",
"proof": [
"the street was a white blanket."
],
"slot": "kind1",
"icon": "glass",
"label": "kind:"
},
{
"q": "The soup was as hot as fire. What does it tell you?",
"choices": [
"The soup was very hot.",
"The soup was burning on the stove.",
"The soup was cold."
],
"answer": "The soup was very hot.",
"proof": [
"Zeidy blew on every spoonful."
],
"slot": "kind2",
"icon": "who",
"label": "hot as fire:"
},
{
"q": "Which kind is “Zeidy blew on every spoonful”?",
"choices": [
"plain words",
"a simile",
"a metaphor"
],
"answer": "plain words",
"proof": [
"Zeidy blew on every spoonful."
],
"slot": "spoon",
"icon": "who",
"label": "blew on soup:"
}
]
},
{
"type": "done",
"say": "You can spot a simile and a metaphor, and say what each one means!",
"pic": "/pics/core-c45-b2-ch10.webp",
"alt": "Boys sit around a campfire at night by a cabin, listening and smiling."
}
]
});
