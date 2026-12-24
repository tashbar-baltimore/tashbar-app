/* v2/app/reading/t0034.js: Reading Grade 6, Review Room T-0034 (version 3) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0034.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0034.L06', game: { game: 'word-tower', skill: 'RDG.RR0034.L06' } }, {
 "id": "rd-t0034",
 "rr": "T-0034",
 "version": 3,
 "skill": "I can explain why an author put a sentence or paragraph where it is, and how it fits the whole text, and prove it with the text.",
 "builds": [
  "Grade 5: READ.LIT.L06.11 Stanzas and Scenes (T-0033)",
  "Grade 4: READ.COMP.L05.16 Pick the Organizer (T-0032)"
 ],
 "grade": "6",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/w48-beacon-cast.webp",
   "alt": "Five older boys stand together in their school newsroom with a clipboard, a camera and notebooks.",
   "title": "How the Article Is Built",
   "say": "Yoni wrote an article for The Beacon about earthquakes. Every sentence and paragraph in it was put there for a reason. Find the job of each part, and how it fits the whole article.",
   "button": "Open the article"
  },
  {
   "type": "tip",
   "say": "An article is built like a house",
   "rows": [
    {
     "slot": "where",
     "say": "The opening is the front door. It invites you in, often with a story or a question."
    },
    {
     "slot": "what",
     "say": "The middle sections are the rooms. Each one holds one main idea that helps answer the big question."
    },
    {
     "slot": "glass",
     "say": "Even one sentence has a job: to give an example, to help you picture something, to plan a section, or to link back to the start."
    },
    {
     "slot": "when",
     "say": "The ending sends you on your way, often back to where it began. Always ask: what would be missing without this part?"
    }
   ],
   "button": "Let's read",
   "pic": "/pics/t2c-house-frame-and-tools.webp",
   "alt": "A small wooden frame shaped like a house, next to a hammer, pliers and work gloves on wooden boards."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 5",
   "pic": "/pics/snow-shovel-cleared-path.webp",
   "alt": "A snow shovel standing in a freshly cleared path between high snowbanks.",
   "picAfter": true,
   "text": "Snow piled high on Motzei Shabbos.\nOur steps were buried deep.\nHow would Zeidy get to shul?\nI could not fall asleep.\n\nBut Shimon woke before the sun\nand shoveled every one.",
   "ask": {
    "q": "How does stanza 2 link to stanza 1?",
    "choices": [
     "It tells more about how deep the snow was.",
     "It takes care of the worry from stanza 1.",
     "It sets the scene: when and where."
    ],
    "answer": "It takes care of the worry from stanza 1.",
    "proof": [
     "But Shimon woke before the sun",
     "and shoveled every one."
    ],
    "pickHint": "Stanza 1 ends with a question and a worry. Does stanza 2 answer it?",
    "hint": "Find the word that turns things around at the start of stanza 2. Read what Shimon does.",
    "showWhy": "Stanza 1 worries about Zeidy and the snowy steps. Stanza 2 turns it around: Shimon clears them.",
    "kind": "review: Grade 5 how stanzas link",
    "twin": {
     "text": "Scene 1: The cake slides off the plate and lands on the floor.\n\nScene 2: The boys mix a new batter together, laughing.",
     "q": "How does Scene 2 link to Scene 1?",
     "choices": [
      "It fixes the trouble from Scene 1.",
      "It tells more about the fallen cake.",
      "It shows the boys giving up on cake."
     ],
     "answer": "It fixes the trouble from Scene 1.",
     "proof": [
      "The boys mix a new batter together, laughing."
     ],
     "hint": "What went wrong in Scene 1? What do the boys do about it in Scene 2?",
     "pic": "/pics/g1-cake-p2.webp",
     "alt": "Shmuli stirs the batter hard with a wooden spoon while Abba slides a cake pan into the brick oven and Hop sniffs the air from a stool."
    }
   }
  },
  {
   "type": "watch",
   "pic": "/pics/sci-land-cracked-stone-wall.webp",
   "alt": "An old wall of pale stone blocks with a long jagged crack running across it.",
   "text": "# The Ground Is Moving\n\nYoni Kaplan's uncle in Yerushalayim sent him a strange photo: a crack running across an old stone wall. \"An earthquake did this, a long time ago,\" he wrote. Yoni brought the photo to the Beacon newsroom. \"How can solid ground just break?\" he asked.\n\nThe answer is that the ground is not one solid piece.",
   "say": "Watch me find the job of the opening of this article.",
   "demo": [
    {
     "say": "An article about earthquakes starts with a photo from Yoni's uncle. It starts with a real story, so you want to read on.",
     "mark": "Yoni Kaplan's uncle in Yerushalayim sent him a strange photo: a crack running across an old stone wall."
    },
    {
     "say": "Then a question. Questions in an opening are clues to the plan. The article will try to answer this one.",
     "mark": "\"How can solid ground just break?\" he asked."
    },
    {
     "say": "See? The very next sentence starts: The answer is. So the rest of the article is built to answer Yoni's question.",
     "mark": "The answer is that the ground is not one solid piece."
    },
    {
     "say": "So the opening's job: grab you with a story, then ask the big question. I will keep the wall in mind. It may come back.",
     "mark": "a crack running across an old stone wall.|\"How can solid ground just break?\""
    }
   ],
   "fill": {
    "slot": "open",
    "with": "photo + big question"
   }
  },
  {
   "type": "page",
   "pic": "/pics/tectonic-plates-world-map.webp",
   "alt": "A world map with the land and sea split into big colored pieces.",
   "text": "The earth's crust is broken into giant slabs called plates. They fit together like the pieces of a puzzle, and they float on the hot, slowly flowing rock of the mantle below. The plates are always moving, but very slowly: usually 2 to 10 centimeters a year. That is about as fast as your fingernails grow. A moving plate is slower than a growing blade of grass, slower than a crawling snail, and much slower than a boy walking to shul.",
   "ask": {
    "q": "Why did the author add fingernails, grass and a snail to this paragraph?",
    "choices": [
     "To give the exact speed of the plates",
     "To start a new topic about living things",
     "To help you feel how slow it is"
    ],
    "answer": "To help you feel how slow it is",
    "proof": [
     "That is about as fast as your fingernails grow.",
     "A moving plate is slower than a growing blade of grass, slower than a crawling snail, and much slower than a boy walking to shul."
    ],
    "pickHint": "Is the paragraph really about animals and plants? Or are they there to help with something hard to picture?",
    "hint": "A number like centimeters a year is hard to picture. Find where the author compares it to things you know.",
    "showWhy": "Ten centimeters a year means little to most readers. Fingernails, grass and a snail let you feel it. The exact speed is in another sentence.",
    "kind": "job of a sentence: help you picture (G6: one wrong choice is real but weaker)",
    "twin": {
     "text": "A blue whale's heart is huge. It weighs about 400 pounds. That is about as heavy as a small piano.",
     "q": "Why did the author add the piano?",
     "choices": [
      "To help you picture how heavy the heart is",
      "To show that the heart is as big as a piano",
      "To give the exact weight"
     ],
     "answer": "To help you picture how heavy the heart is",
     "proof": [
      "That is about as heavy as a small piano."
     ],
     "hint": "Is the text about music? Find where it compares the weight to something you know."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/sci-land-plates-pull-apart.webp",
   "alt": "A cut-away drawing under the ocean: two slabs of crust move apart, with arrows, and orange magma rises into the gap between them.",
   "text": "Where two plates meet, the edge is called a boundary. Plates meet in three ways.\n\nSome plates push into each other. The crust crumples and folds upward, building tall mountains. The Himalayas, the highest mountains on earth, are still being pushed up today by two plates pressing together.\n\nSome plates pull apart. In the middle of the Atlantic Ocean, two plates are slowly moving away from each other. As the gap opens, magma rises up from below, fills the gap and hardens into new crust.",
   "ask": {
    "q": "What job does the second sentence of this section do?",
    "choices": [
     "It gives the main idea of the whole article.",
     "It plans the section ahead.",
     "It names the highest mountains on earth."
    ],
    "answer": "It plans the section ahead.",
    "proof": [
     "Plates meet in three ways."
    ],
    "pickHint": "Is there a pattern in how the next paragraphs begin? Did the author tell you to expect it?",
    "hint": "First count the paragraphs that start the same way. Then look back for the sentence that warned you what was coming.",
    "showWhy": "Plates meet in three ways: so the section gives one paragraph to each way. Some push, some pull apart, and the third comes next.",
    "slot": "middle",
    "fill": "one room per idea",
    "kind": "job of a sentence: plans a section (trap: main idea of the whole)",
    "twin": {
     "text": "There are two kinds of Shabbos candles in our house. Ima's are tall white ones. Mine are short and thick.",
     "q": "What job does the first sentence do?",
     "choices": [
      "It tells you two kinds are coming.",
      "It describes Ima's tall white candles.",
      "It says whose candles are taller."
     ],
     "answer": "It tells you two kinds are coming.",
     "proof": [
      "There are two kinds of Shabbos candles in our house."
     ],
     "hint": "Which sentence has a number? What do the next sentences do with it?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/dead-sea-salt-shore.webp",
   "alt": "The Dead Sea: still turquoise water, with thick white salt on the rocks along the shore and tan hills behind.",
   "text": "Some plates slide past each other. The San Andreas Fault in California is a boundary like this. Eretz Yisroel has one too. The long valley of the Yarden and the Dead Sea lies along a boundary where two plates are slowly sliding past each other. Yoni's uncle, who sent the photo, lives in Yerushalayim, not far from it.",
   "ask": {
    "q": "California already gave an example. Why does the author add Eretz Yisroel?",
    "choices": [
     "To give an example of plates pushing up mountains",
     "To tie the example back to the man who started the story",
     "To show the San Andreas Fault runs through it"
    ],
    "answer": "To tie the example back to the man who started the story",
    "proof": [
     [
      "Eretz Yisroel has one too.",
      "The long valley of the Yarden and the Dead Sea lies along a boundary where two plates are slowly sliding past each other."
     ],
     "Yoni's uncle, who sent the photo, lives in Yerushalayim, not far from it."
    ],
    "pickHint": "One example is enough to explain an idea. So why a second one? Think about whose photo started the article.",
    "hint": "Is the second place the same edge as California's, or another one? Tap the sentence that names someone from the start of the article.",
    "showWhy": "California is far away. The author then adds an edge in Eretz Yisroel, near Yoni's uncle, who sent the photo. That links back to the opening.",
    "kind": "job of a sentence: link to the opening (traps: misread, wrong kind of edge)",
    "twin": {
     "text": "Many birds fly south in the winter. Geese from Canada fly all the way to Mexico. Some even rest at the lake behind our yeshiva.",
     "q": "Why does the author add the lake behind the yeshiva?",
     "choices": [
      "To bring the idea close to home for the reader",
      "To show that the geese live inside the yeshiva building",
      "To name where the geese start out"
     ],
     "answer": "To bring the idea close to home for the reader",
     "proof": [
      "Some even rest at the lake behind our yeshiva."
     ],
     "hint": "Find the sentence about a place the reader knows. Why would an author put it there?",
     "pic": "/pics/geese-flying-v.webp",
     "alt": "Canada geese flying across the sky in a V shape"
    },
    "proofAll": true,
    "partNote": "Yes, that is one piece. Now find the sentence that points back to the story's start."
   }
  },
  {
   "type": "page",
   "pic": "/pics/sci-land-focus-epicenter.webp",
   "alt": "A cut-away drawing of the ground: a crack runs down through the rock, and rings spread out from a star deep underground toward houses on top.",
   "text": "Plates do not always slide smoothly. Their rough edges can get stuck, while the plates keep pushing. Stress builds up in the rock, the way a bent stick stores more and more force. Then, suddenly, the rocks slip. The stored energy rushes out as seismic waves, which spread out in all directions and shake the ground, sometimes hundreds of kilometers away. That shaking is an earthquake. In 1927, an earthquake along the Yarden valley damaged buildings in Yerushalayim, maybe even the wall in Yoni's photo.",
   "ask": {
    "q": "What job does the last sentence of this paragraph do for the whole article?",
    "choices": [
     "It explains how stress builds up in rock.",
     "It takes you back to the start of the article.",
     "It just gives the date of a famous earthquake."
    ],
    "answer": "It takes you back to the start of the article.",
    "proof": [
     "In 1927, an earthquake along the Yarden valley damaged buildings in Yerushalayim, maybe even the wall in Yoni's photo."
    ],
    "pickHint": "The paragraph first explains how an earthquake happens. Then the last sentence turns to something you saw earlier. What?",
    "hint": "Read the paragraph's final sentence. Whose photo does it name? Where did you first meet that photo?",
    "showWhy": "The last sentence brings back the cracked wall from the very first paragraph. Now Yoni's question has its answer: stuck plates slipped.",
    "slot": "link",
    "fill": "1927 → Yoni's wall",
    "kind": "job of a sentence: ties back to the opening (G6: one wrong choice is real but weaker)",
    "twin": {
     "text": "Our article began with Dovi's dented bike. Bikes fall over when the kickstand sits on soft ground. Last week's rain made the yard soft, and that is how Dovi's bike went down.",
     "q": "What job does the last sentence do?",
     "choices": [
      "It links the facts back to the bike from the start.",
      "It tells how bikes fall over.",
      "It says the bike fell over on hard, dry ground in the yard."
     ],
     "answer": "It links the facts back to the bike from the start.",
     "proof": [
      "Last week's rain made the yard soft, and that is how Dovi's bike went down."
     ],
     "hint": "What did the article begin with? Find the sentence that comes back to it."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/open-sea-waves.webp",
   "alt": "The open sea with waves, stretching far away.",
   "text": "When an earthquake happens under the ocean floor, it can lift or drop a huge block of sea bottom all at once. All the water above it is pushed up too. The water races outward in giant waves called a tsunami. Out at sea, a tsunami can pass under a ship almost unnoticed. But when it reaches shallow water near the shore, it slows down and piles up into a wall of water that floods the land far inland.",
   "ask": {
    "q": "The paragraph before this one explained what an earthquake is. Why does the author put this paragraph right after it?",
    "choices": [
     "To explain how a ship can miss a tsunami",
     "To show that tsunamis come without earthquakes",
     "To show one more thing an earthquake can cause"
    ],
    "answer": "To show one more thing an earthquake can cause",
    "proof": [
     "When an earthquake happens under the ocean floor, it can lift or drop a huge block of sea bottom all at once.",
     "All the water above it is pushed up too.",
     "The water races outward in giant waves called a tsunami."
    ],
    "pickHint": "Is this paragraph still about earthquakes? Look at how its first sentence begins.",
    "hint": "Find what starts the giant waves. Then ask: what does that add to what you just learned?",
    "showWhy": "It begins with an earthquake under the ocean, then shows what it does: a tsunami. It adds one more effect of the same earthquakes.",
    "kind": "job of a paragraph: one more effect (order of paragraphs)",
    "twin": {
     "text": "Strong winds can knock down trees. They can also blow the roofs off houses, and push big waves onto the shore.",
     "q": "What job does the second sentence do?",
     "choices": [
      "It adds more things strong winds can do.",
      "It says winds only knock down trees.",
      "It repeats that strong winds knock down trees."
     ],
     "answer": "It adds more things strong winds can do.",
     "proof": [
      "They can also blow the roofs off houses, and push big waves onto the shore."
     ],
     "hint": "Find the word also. What does it tell you the sentence will do?",
     "pic": "/pics/writ-para7-sukkah-storm.webp",
     "alt": "In a night storm, Shimon and Zaidy look from the house door at the sukkah, which stands firm with its double knot tight."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/sci-land-gps-station-rock.webp",
   "alt": "A GPS station with a white dome on a metal pole, a gray box and a solar panel, bolted to dark rock.",
   "text": "How do scientists know the plates are moving right now, and not just long ago? They use GPS, the same satellites that guide cars. First they bolt a GPS station to solid rock. They record its exact spot this year. They record its spot again next year. Then they compare the two spots. The station has moved, a few centimeters, carried along on its plate.",
   "ask": {
    "q": "If the author took this paragraph out, what would the article be missing?",
    "choices": [
     "How GPS satellites guide cars",
     "Proof the ground still shifts today",
     "The main idea of the whole article"
    ],
    "answer": "Proof the ground still shifts today",
    "proof": [
     [
      "How do scientists know the plates are moving right now, and not just long ago?"
     ],
     [
      "The station has moved, a few centimeters, carried along on its plate."
     ]
    ],
    "proofAll": true,
    "partNote": "Yes, that is one piece. Now find the other: the question or the result.",
    "pickHint": "The steps are how the scientists check. But what do the steps prove? Read the question at the start and the result at the end.",
    "hint": "Find the result: what happened to the station? Then find the question it answers.",
    "showWhy": "The article said the plates are always moving. This paragraph proves it with a test: the station moved in one year. Without it, that claim has no proof.",
    "kind": "job of a paragraph: proves a claim (what would be missing; G6: one wrong choice is real but weaker)",
    "twin": {
     "text": "Ice takes up more room than water. To check, fill a cup to the top and freeze it. The next day, the ice pokes up above the rim.",
     "q": "If the author took out the last sentence, what would be missing?",
     "choices": [
      "The result that proves the first sentence",
      "How to fill a cup",
      "The step that says to freeze it"
     ],
     "answer": "The result that proves the first sentence",
     "proof": [
      "The next day, the ice pokes up above the rim."
     ],
     "hint": "What does the first sentence claim? Which sentence shows it is true?",
     "pic": "/pics/ice-cubes.webp",
     "alt": "Four clear ice cubes on a white table"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/sci-land-quake-drill-desks.webp",
   "alt": "Three boys in a classroom crouch under wooden desks, each holding a desk leg, while their rebbe kneels by the door.",
   "text": "Earthquakes cannot be stopped, but people can stay safe. If the ground starts shaking while you are indoors, drop to your hands and knees, take cover under a sturdy table, and hold on until the shaking stops. Stay away from windows. If you are outside, move to an open spot, away from buildings, walls, trees and power lines.\n\nYoni wrote his article that night. He called it \"The Ground Is Moving.\" The last line said: \"The ground under Yerushalayim has moved a little every year for thousands of years, and it is moving still.\"",
   "ask": {
    "q": "What job does the very last paragraph do?",
    "choices": [
     "It gives the rules for staying safe in an earthquake.",
     "It returns to Yoni and his answer.",
     "It tells what Yoni named his article."
    ],
    "answer": "It returns to Yoni and his answer.",
    "proof": [
     "Yoni wrote his article that night.",
     "The last line said: \"The ground under Yerushalayim has moved a little every year for thousands of years, and it is moving still.\""
    ],
    "pickHint": "Careful: the safety rules come just before it. Whose name was in the first paragraph of the article? Who comes back now?",
    "hint": "Find who is back at the end, and what his last line says about the ground today.",
    "showWhy": "The article opened with Yoni's question and ends with Yoni's own last line: the ground has moved and is moving still. The ending goes back to the start.",
    "slot": "end",
    "fill": "back to Yoni",
    "kind": "job of the ending: closes the circle (trap: the paragraph before)",
    "twin": {
     "text": "Our article began with Mendy asking why the moon changes shape. Mendy watched the moon every night for a month. On the last night, he wrote: \"It never changed at all. Only the light on it did.\"",
     "q": "What job does the last sentence do?",
     "choices": [
      "It answers Mendy's question from the start.",
      "It tells how long Mendy watched.",
      "It says the moon really does change its shape each night."
     ],
     "answer": "It answers Mendy's question from the start.",
     "proof": [
      "Only the light on it did."
     ],
     "hint": "What did Mendy ask at the start? Find the line that answers it.",
     "pic": "/pics/crescent-moon-twilight-trees.webp",
     "alt": "The moon and a few stars in the evening sky above dark trees"
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/sci-land-cracked-stone-wall.webp",
   "alt": "An old wall of pale stone blocks with a long jagged crack running across it.",
   "q": "How is the whole article built? Say it with proof.",
   "answers": [
    {
     "t": "It opens by asking, and every part after that explains",
     "ok": true
    },
    {
     "t": "It tells events in time order",
     "why": "Only one sentence gives a year. The parts go by idea: plates, edges, earthquakes, safety."
    },
    {
     "t": "It compares two countries",
     "why": "California and Eretz Yisroel are two examples of one kind of edge. No part sets two countries side by side."
    }
   ],
   "proofs": [
    {
     "t": "The answer is that the ground is not one solid piece.",
     "ok": true,
     "why": "Right after Yoni's question, the article starts answering it."
    },
    {
     "t": "Plates meet in three ways.",
     "why": "That plans one section, not the whole article."
    },
    {
     "t": "Stay away from windows.",
     "why": "That is one safety rule near the end. It does not show the plan of the whole."
    }
   ]
  },
  {
   "type": "solved",
   "say": "Blueprint complete! You found why each part is there.",
   "stamp": "Built!",
   "button": "A new article ▶",
   "pic": "/pics/lang-mech7-red-pen-proof.webp",
   "alt": "In a school newsroom, two boys bend over a page at a desk; one marks it with a red pen."
  },
  {
   "type": "case",
   "title": "New article: Buildings That Bend",
   "pic": "/pics/t2c-red-suspension-bridge-bay.webp",
   "alt": "A tall red suspension bridge across a bay, with cables hanging between its towers.",
   "unseen": true,
   "text": "Earthquakes do not kill people. Buildings do. That saying, common among engineers, sounds harsh, but it points to an important truth. When the ground shakes, a person standing in an open field may fall down, but he is rarely badly hurt. The danger comes when walls crack, floors fall and roofs come down. So for more than a hundred years, engineers have worked on one question: how can a building survive the shaking?",
   "asks": [
    {
     "q": "What job do the first two sentences do?",
     "choices": [
      "They surprise you, then the paragraph explains.",
      "They show that people in open fields are always safe.",
      "They tell what engineers have worked on for a hundred years."
     ],
     "answer": "They surprise you, then the paragraph explains.",
     "proof": [
      "Earthquakes do not kill people.",
      "Buildings do.",
      "That saying, common among engineers, sounds harsh, but it points to an important truth.",
      "When the ground shakes, a person standing in an open field may fall down, but he is rarely badly hurt.",
      "The danger comes when walls crack, floors fall and roofs come down."
     ],
     "pickHint": "Do these short sentences sound strange at first? Does the author admit that, and then explain?",
     "hint": "Find the two shortest sentences. Then find where the author says they sound harsh.",
     "showWhy": "The two short sentences surprise you. Then the paragraph explains: the danger is falling walls and roofs.",
     "slot": "open",
     "label": "Opening:",
     "icon": "where",
     "kind": "job of a sentence: hook",
     "twin": {
      "text": "Homework does not make you smart. Checking it does. Most mistakes are found only when you look back.",
      "q": "What job do the first two sentences do?",
      "choices": [
       "They surprise you with a claim the text then explains.",
       "They tell you to stop doing homework.",
       "They say that looking back finds mistakes."
      ],
      "answer": "They surprise you with a claim the text then explains.",
      "proof": [
       "Homework does not make you smart.",
       "Checking it does."
      ],
      "hint": "Find the two short sentences. Does the next sentence explain them?"
     }
    },
    {
     "q": "What job does the last sentence do for the whole article?",
     "choices": [
      "It sets up what the article will explain.",
      "It answers how a building can survive.",
      "It shows why a person in a field is safe."
     ],
     "answer": "It sets up what the article will explain.",
     "proof": [
      "So for more than a hundred years, engineers have worked on one question: how can a building survive the shaking?"
     ],
     "pickHint": "Does the paragraph answer how a building survives? Or only ask it?",
     "hint": "Find the sentence that ends with a question mark. Is the answer here, or still to come?",
     "showWhy": "It asks the question but does not answer it. That is the plan: the rest of the article gives the engineers' answer.",
     "slot": "plan",
     "label": "Last sentence:",
     "icon": "glass",
     "kind": "job of a sentence: sets up the article (G6: one wrong choice is real but weaker)",
     "twin": {
      "text": "Every spring, the storks fly back to the same nests. But how do they find their way across thousands of miles?",
      "q": "What job does the last sentence do?",
      "choices": [
       "It asks the question the article will answer.",
       "It tells where the storks live.",
       "It answers how the storks find their way back home."
      ],
      "answer": "It asks the question the article will answer.",
      "proof": [
       "But how do they find their way across thousands of miles?"
      ],
      "hint": "Does the text answer the question yet?",
      "pic": "/pics/stork-sitting-on-nest.webp",
      "alt": "A stork sitting in its big nest of sticks"
     }
    }
   ],
   "more": [
    {
     "text": "Most of a tree does not come from the soil. It comes from the air. That idea sounds impossible, but scientists have tested it many times. A leaf takes in a gas from the air called carbon dioxide. With the help of sunlight, the tree turns that gas into the wood of its trunk and branches. Only a small part of its weight comes from the soil. So how can a leaf turn a gas we cannot even see into solid wood?",
     "pic": "/pics/green-leaf-light-shining-through.webp",
     "alt": "A green leaf up close, with light shining through it.",
     "asks": [
      {
       "q": "What job do the first two sentences do?",
       "choices": [
        "They surprise you, then the paragraph explains.",
        "They show that trees do not need soil at all.",
        "They tell how a leaf turns air into wood."
       ],
       "answer": "They surprise you, then the paragraph explains.",
       "proof": [
        "Most of a tree does not come from the soil.",
        "It comes from the air.",
        "That idea sounds impossible, but scientists have tested it many times.",
        "A leaf takes in a gas from the air called carbon dioxide.",
        "With the help of sunlight, the tree turns that gas into the wood of its trunk and branches.",
        "Only a small part of its weight comes from the soil."
       ],
       "pickHint": "Do these short sentences sound strange at first? Does the author admit that, and then explain?",
       "hint": "Find the first two sentences. Then find where the author says the idea sounds impossible.",
       "slot": "open",
       "icon": "where",
       "label": "Opening:",
       "kind": "job of a sentence: hook"
      },
      {
       "q": "What job does the last sentence do for the whole article?",
       "choices": [
        "It sets up what the article will explain.",
        "It answers how a leaf makes wood.",
        "It shows why the soil matters to a tree."
       ],
       "answer": "It sets up what the article will explain.",
       "proof": [
        "So how can a leaf turn a gas we cannot even see into solid wood?"
       ],
       "pickHint": "Does the paragraph fully answer how a leaf makes wood? Or only ask it?",
       "hint": "Find the sentence that ends with a question mark. Is the answer here, or still to come?",
       "slot": "plan",
       "icon": "glass",
       "label": "Last sentence:",
       "kind": "job of a sentence: sets up the article (G6: one wrong choice is real but weaker)"
      }
     ]
    }
   ]
  },
  {
   "type": "twins"
  },
  {
   "type": "check",
   "title": "Last article. You do it alone!",
   "pic": "/pics/lungs-and-diaphragm.webp",
   "alt": "A drawing of the lungs, with the dome-shaped muscle under them.",
   "picAfter": true,
   "unseen": true,
   "text": "# The Machine That Breathed\n\nTake a deep breath. You did not have to think about it. A muscle under your lungs, called the diaphragm, pulled down, and air rushed in. Then it relaxed, and the air went out. You do this about twenty thousand times a day without ever noticing.\n\nNow imagine that the nerves telling that muscle to move have stopped working. That is what polio did to some of its patients. The virus damaged the nerves that control breathing. These patients were awake and could think clearly, but they could not pull air into their own lungs. Without help, they would die within hours.",
   "asks": [
    {
     "q": "What job does the first paragraph do?",
     "choices": [
      "It shows how easy breathing is for you.",
      "It explains what polio did to patients.",
      "It explains why polio patients need help."
     ],
     "answer": "It shows how easy breathing is for you.",
     "proof": [
      "Take a deep breath.",
      "You did not have to think about it.",
      "You do this about twenty thousand times a day without ever noticing."
     ],
     "slot": "p1",
     "label": "Paragraph 1:",
     "icon": "where",
     "kind": "job of a paragraph: opening"
    },
    {
     "q": "How does paragraph 2 build on paragraph 1?",
     "choices": [
      "It gives more facts about healthy breathing.",
      "It takes that away, to show the disease.",
      "It says the patients could not think clearly."
     ],
     "answer": "It takes that away, to show the disease.",
     "proof": [
      "Now imagine that the nerves telling that muscle to move have stopped working.",
      "That is what polio did to some of its patients."
     ],
     "slot": "p2",
     "label": "Paragraph 2:",
     "icon": "what",
     "kind": "link between paragraphs"
    },
    {
     "q": "What job does the last sentence of paragraph 2 do?",
     "choices": [
      "It just adds that the patients were awake.",
      "It tells how the patients got better in the end.",
      "It shows the danger and sets up what comes next."
     ],
     "answer": "It shows the danger and sets up what comes next.",
     "proof": [
      "Without help, they would die within hours."
     ],
     "slot": "last",
     "label": "Last sentence:",
     "icon": "glass",
     "kind": "job of a sentence: sets up the next part"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can explain how each part fits the whole!",
   "pic": "/pics/lang-use7-red-pen-cut.webp",
   "alt": "At a newsroom desk under a lamp, a boy with glasses marks a printed page with a red pen."
  }
 ],
 "next": [
  {
   "text": "Why do bagels have holes?\n\nAsk a baker, and he will give you a few answers. A ring bakes evenly, because the heat reaches the middle from both sides. Long ago, bakers carried their bagels on long sticks to sell them in the street. And a ring cooks faster in the pot of boiling water.\n\nSo the next time you bite into a bagel, look at the hole. It is there for a reason.",
   "pic": "/pics/plain-bagel.webp",
   "alt": "A plain golden-brown bagel.",
   "asks": [
    {
     "q": "What job does the first line do?",
     "choices": [
      "It gives the first answer.",
      "It asks what the article answers.",
      "It tells how bakers carried bagels."
     ],
     "answer": "It asks what the article answers.",
     "proof": [
      "Why do bagels have holes?"
     ],
     "slot": "open",
     "label": "First line:",
     "icon": "where"
    },
    {
     "q": "What job does the second paragraph do?",
     "choices": [
      "It lays out the replies to the first line.",
      "It tells the history of bakers and their sticks.",
      "It sends the reader back to the first line."
     ],
     "answer": "It lays out the replies to the first line.",
     "proof": [
      "Ask a baker, and he will give you a few answers.",
      "A ring bakes evenly, because the heat reaches the middle from both sides.",
      "Long ago, bakers carried their bagels on long sticks to sell them in the street.",
      "And a ring cooks faster in the pot of boiling water."
     ],
     "slot": "mid",
     "label": "Middle:",
     "icon": "what"
    },
    {
     "q": "What job does the last paragraph do?",
     "choices": [
      "It sends you back to the start.",
      "It adds a fourth answer.",
      "It says a ring cooks faster."
     ],
     "answer": "It sends you back to the start.",
     "proof": [
      "So the next time you bite into a bagel, look at the hole.",
      "It is there for a reason."
     ],
     "slot": "end",
     "label": "Ending:",
     "icon": "when"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0027",
   "text": "Everyone knows Dov Weiss cannot referee. Last Sunday he called me out at second base, when my foot was on the bag first. I was there. I know. Then he gave Yanky's team an extra turn, just because Yanky asked nicely. Afterward I told the whole bench that Dov needs glasses.\n\nMy little brother Shimmy was keeping score on the fence. He said Dov had called his own cousin out twice that day too. I told Shimmy that cousins don't count.\n\nShimmy said, \"You were sliding with your eyes closed. You always do.\" I did not answer him. I was busy looking for my glove.",
   "pic": "/pics/baseball-glove-on-grass.webp",
   "alt": "A baseball glove holding a ball, lying on the grass.",
   "ask": {
    "q": "What is the narrator's view of Dov?",
    "choices": [
     "Dov is a bad referee.",
     "Dov is fair to his own cousin.",
     "Dov is a fair referee who makes small mistakes"
    ],
    "answer": "Dov is a bad referee.",
    "proof": [
     "Everyone knows Dov Weiss cannot referee.",
     "Afterward I told the whole bench that Dov needs glasses."
    ],
    "hint": "Read the first sentence. How does the narrator judge Dov?",
    "pickHint": "Does the narrator like the way Dov runs the game?",
    "slot": "teller",
    "twin": {
     "text": "Everybody knows our bus driver, Mr. Fine, is the grumpiest man in Baltimore. He never smiles, and he makes us sit down the second we get on.",
     "q": "What is the narrator's view of Mr. Fine?",
     "choices": [
      "Mr. Fine is a sour, unfriendly man",
      "Mr. Fine is the narrator's favorite driver",
      "Mr. Fine is a careful driver who keeps them safe"
     ],
     "answer": "Mr. Fine is a sour, unfriendly man",
     "proof": [
      "Everybody knows our bus driver, Mr. Fine, is the grumpiest man in Baltimore."
     ],
     "hint": "Split facts from judging words. Find how the narrator judges Mr. Fine.",
     "pic": "/pics/row-of-yellow-buses.webp",
     "alt": "A long row of yellow buses parked under trees"
    }
   }
  },
  {
   "from": "T-0020",
   "text": "On Monday, Shmuel's class voted to make a newspaper for the whole school, and Shmuel was chosen to collect the stories. On Tuesday it snowed so hard that school was closed for three days. Shmuel stared out the window and told his mother the paper was ruined.\n\nOn Wednesday his little brother Ari came in with red cheeks and a wet notebook. He had interviewed the mailman, the snowplow driver and old Mr. Katz next door, who remembered the big storm of 1966. Shmuel read the notebook twice. Then he picked up the phone and called every boy in his class. \"Don't wait for school,\" he said. \"Go out and ask people about the snow.\"\n\nWhen school opened again, the paper had a new name: The Snow Day News.",
   "pic": "/pics/core-c45-p-snow.webp",
   "alt": "A quiet snowy street of rowhouses; a father shovels the steps while a boy watches from a window.",
   "ask": {
    "q": "Which episode turns the plot around?",
    "choices": [
     "Ari comes home with a notebook full of interviews.",
     "The class votes on Monday to make a newspaper for the whole school.",
     "School opens again."
    ],
    "answer": "Ari comes home with a notebook full of interviews.",
    "proof": [
     "He had interviewed the mailman, the snowplow driver",
     "On Wednesday his little brother Ari came in with red cheeks and a wet notebook."
    ],
    "hint": "Find the day something new arrives that Shmuel did not expect.",
    "pickHint": "Which event comes after 'ruined' and changes what happens next?",
    "slot": "what",
    "label": "Episode?",
    "twin": {
     "text": "On Sunday, the bake sale was planned for the shul parking lot. On Monday, rain was forecast all week, and Eliyahu almost cancelled it. On Tuesday, his neighbor Reb Feld offered his big covered porch. The sale went on, and it sold out by noon.",
     "q": "Which event turns the plot around?",
     "choices": [
      "The sale is planned for the shul parking lot",
      "Rain is forecast for the whole week",
      "Someone gives them a dry place to hold it"
     ],
     "answer": "Someone gives them a dry place to hold it",
     "proof": [
      "On Tuesday, his neighbor Reb Feld offered his big covered porch."
     ],
     "hint": "Find the day something new happens that saves the plan."
    }
   }
  },
  {
   "from": "T-0013",
   "text": "Every morning Shimmy raced up the stairs to grab the seat by the window. He piled his books on the next chair too, so he would have room to spread out. On the first day after Sukkos, a new boy named Dovi stood at the door, holding his backpack with both hands. Every chair in the room was taken except the one under Shimmy's books. Shimmy looked at the books. Then he looked at Dovi's hands, gripping the straps. He picked up the books and pushed the chair out with his foot. \"The window is good,\" he said. \"You can see the whole street.\" By the end of the week, Shimmy did not race up the stairs anymore. He waited at the door for Dovi.",
   "pic": "/pics/g7-lit-new-boy-seat.webp",
   "alt": "A classroom: a new boy with a backpack stands beside a desk while other boys look up from their seforim.",
   "ask": {
    "q": "What is Shimmy's turning point?",
    "choices": [
     "He clears the chair he was saving for himself.",
     "He gets to class before everyone.",
     "He tells Dovi that he can see the whole street."
    ],
    "answer": "He clears the chair he was saving for himself.",
    "proof": [
     "He picked up the books and pushed the chair out with his foot."
    ],
    "hint": "Find the moment Shimmy decides what to do with the chair.",
    "pickHint": "Which choice is a decision, not just something that happens every day?",
    "slot": "what",
    "twin": {
     "text": "Each recess, Pinny kept the swing for himself, all period long. One day, a small boy from Grade 2 stood watching, hands in his pockets. Pinny dragged his feet to stop. He hopped off and held the chains steady for the boy.",
     "q": "What is Pinny's turning point?",
     "choices": [
      "He gives up the spot he kept for himself.",
      "He swings every recess.",
      "He watches the boy from Grade 2."
     ],
     "answer": "He gives up the spot he kept for himself.",
     "proof": [
      "He hopped off and held the chains steady for the boy."
     ],
     "hint": "Find the moment Pinny decides what to do with the swing."
    }
   }
  }
 ]
}));
