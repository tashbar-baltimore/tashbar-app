/* v2/app/reading/t0042.js: Reading Grade 7, Review Room T-0042 (version 6) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0042.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0042.L07', game: { game: 'word-tower', skill: 'RDG.RR0042.L07' } }, {
 "id": "rd-t0042",
 "rr": "T-0042",
 "version": 6,
 "skill": "I can show how two authors who write about the same topic shape it differently: what each puts in front, what each one's words show, and how each tells the same fact.",
 "builds": [
  "G6 T-0041 Claim Spotter (backed and not backed)",
  "READ.COMP.L07.03 Author's Build (how one author builds a text)"
 ],
 "grade": "7",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/core-map-chesapeake-bay.webp",
   "alt": "A painted bird's-eye map of a wide bay with many rivers flowing in, marshes, boats and a harbor town, opening to the ocean.",
   "title": "Two Authors, One Crab",
   "say": "One bay, one crab, two authors. One writes about the animal. One writes about the man who catches it. They share facts. Do they give you the same picture?",
   "button": "Read side by side"
  },
  {
   "type": "tip",
   "say": "How to put two authors side by side",
   "rows": [
    {
     "slot": "glass",
     "say": "Shared facts: find facts that both texts tell."
    },
    {
     "slot": "what",
     "say": "Focus: what does each author follow and put in front?"
    },
    {
     "slot": "who",
     "say": "Words: strong words show how the author feels. A plain fact shows no feeling."
    },
    {
     "slot": "when",
     "say": "Shaping: the same fact can be chosen, placed and worded to make a different point. Check how each one ends, too."
    }
   ],
   "button": "Show me",
   "pic": "/pics/g7-res-source-cards.webp",
   "alt": "Three source cards in a row on a library table, with a teacher and two boys."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 6",
   "pic": "/pics/w48-best-evidence.webp",
   "alt": "Two boys sort evidence cards: a folder with a chart on one side, a crumpled flyer on the other.",
   "text": "Shmuel wrote: Our yeshiva should start Sunday basketball. Last summer, 40 boys signed up for the summer league. Basketball is the best sport ever invented.",
   "ask": {
    "q": "Which claim has nothing behind it?",
    "choices": [
     "No other game comes close.",
     "Many boys would come.",
     "The yeshiva should start a league."
    ],
    "answer": "No other game comes close.",
    "proof": [
     "Basketball is the best sport ever invented."
    ],
    "review": true,
    "pickHint": "Forty sign-ups is a number you could check. Which line is only his feeling?",
    "hint": "Find the line that no fact could prove.",
    "showWhy": "'Best sport ever' is a feeling, with nothing behind it. Today: two authors can share facts and still give two different pictures.",
    "kind": "review: backed or not (G6)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/w48-beehive.webp",
   "alt": "Two boys watch a beekeeper hold up a frame of honeycomb in a blossoming apple orchard.",
   "text": "Text 1, a science book: A honey bee visits up to 100 flowers on one trip. It carries pollen from flower to flower, and that helps fruit grow. A bee stings mostly to protect its hive.\n\nText 2, a beekeeper's diary: I lift each frame slowly. Three stings this week, and my hand is still puffy. But when the honey runs gold into the jar, every sting is worth it.",
   "say": "Watch me put two authors side by side.",
   "demo": [
    {
     "say": "Shared facts first: both texts tell about bees and stings.",
     "mark": "A bee stings mostly to protect its hive.|Three stings this week,"
    },
    {
     "say": "Focus: the science book follows the bee. The diary follows the man who keeps bees.",
     "mark": "A honey bee visits up to 100 flowers on one trip.|I lift each frame slowly."
    },
    {
     "say": "Words: '100 flowers' is a plain fact. 'Every sting is worth it' shows how he feels.",
     "mark": "every sting is worth it."
    },
    {
     "say": "One fact, two shapes: the book explains why bees sting. The diary shows stings as part of a job he loves.",
     "mark": "A bee stings mostly to protect its hive.|Three stings this week, and my hand is still puffy."
    },
    {
     "say": "Same topic does not mean the same picture. Now you try, with two real articles about the Chesapeake Bay!",
     "mark": "A honey bee|I lift each frame"
    }
   ]
  },
  {
   "type": "page",
   "title": "Author 1: the blue crab",
   "pic": "/pics/chesapeake-bay-from-space.webp",
   "alt": "A satellite photo of a big bay with land around it.",
   "text": "From “The Blue Crab,” an article.\n\nIf the Chesapeake Bay had a mascot, it would be the blue crab. Its picture is on T-shirts, road signs and restaurant menus all over Maryland. Yet many people who see its picture every day know very little about the real animal and its remarkable life.\n\nIts scientific name is Callinectes sapidus. The first part, Callinectes, comes from Greek words that mean “beautiful swimmer.” The name fits. But the last pair of its legs is special. Those legs are flat, like the paddles of a canoe. A blue crab can turn them like little propellers and swim quickly, even sideways, through the water. Many crabs can only crawl. The blue crab is a true swimmer.",
   "ask": {
    "q": "How does this author want you to see the blue crab?",
    "choices": [
     "As an amazing animal most people do not really know",
     "As a famous mascot that makes Maryland proud",
     "As a food found on menus all over Maryland"
    ],
    "answer": "As an amazing animal most people do not really know",
    "proof": [
     "Yet many people who see its picture every day know very little about the real animal and its remarkable life.",
     "The blue crab is a true swimmer."
    ],
    "pickHint": "The mascot is only how he starts. What does he turn to after the word “Yet”?",
    "hint": "Find a strong word that praises the crab itself.",
    "showWhy": "He opens with the mascot, then turns: people know little about the real animal. Words like remarkable and true swimmer show wonder.",
    "slot": "a",
    "fill": "wonder at the animal",
    "kind": "author's focus and feeling (trap: the opening hook)",
    "twin": {
     "text": "From a nature guide: Most people see the gray squirrel as a pest at the bird feeder. Few know it plants thousands of trees. It buries nuts and forgets many of them.",
     "q": "How does this writer want you to see the squirrel?",
     "choices": [
      "As a secret forest helper",
      "As a pest at the bird feeder",
      "As an animal with a poor memory"
     ],
     "answer": "As a secret forest helper",
     "proof": [
      "Few know it plants thousands of trees."
     ],
     "hint": "The pest is how most people see it. What does the writer turn to?"
    }
   }
  },
  {
   "type": "page",
   "title": "Author 2: the waterman",
   "pic": "/pics/coiled-rope-on-boards.webp",
   "alt": "A long rope coiled up on wooden boards.",
   "text": "From “A Waterman's Year,” an article.\n\nOn the Chesapeake Bay, a person who makes his living catching crabs, oysters and fish is called a waterman. Some families on the bay have worked the water for more than two hundred years, with sons learning from fathers and grandfathers. A waterman's day usually starts long before sunrise. By first light, his boat is already out on the water.\n\nThe crab pot is a wire cage shaped like a cube. Crabs crawl in through funnels to reach the bait and cannot find their way out. A waterman may set hundreds of pots, each marked by a colored float. He hauls them up one by one, empties them, rebaits them and drops them back. It is hot, wet, heavy work, done over and over until the boat is full or the day's limit is reached.",
   "ask": {
    "q": "What does this author follow?",
    "choices": [
     "The man himself and his hard job",
     "How a crab finds its food in the bay",
     "The rules on how much he may catch"
    ],
    "answer": "The man himself and his hard job",
    "proof": [
     "It is hot, wet, heavy work, done over and over until the boat is full or the day's limit is reached.",
     "He hauls them up one by one, empties them, rebaits them and drops them back.",
     "A waterman's day usually starts long before sunrise.",
     "Some families on the bay have worked the water for more than two hundred years, with sons learning from fathers and grandfathers.",
     "By first light, his boat is already out on the water.",
     "A waterman may set hundreds of pots, each marked by a colored float."
    ],
    "pickHint": "Bait and a limit are mentioned. But who is doing things in most sentences?",
    "hint": "Find a sentence that tells what the waterman does.",
    "showWhy": "Most sentences follow the man: up before sunrise, hauling pots, heavy work. The crab is only what he catches.",
    "slot": "b",
    "fill": "the man's hard work",
    "kind": "author's focus (traps: true details that are not the focus)",
    "twin": {
     "text": "From a farmer's diary: Up at four to milk the cows. By noon my back aches from hauling hay. The cows never take a day off, so neither do I.",
     "q": "What does this writer follow?",
     "choices": [
      "His own long day of work",
      "The cows, which never take a day off",
      "The hay he must haul by noon"
     ],
     "answer": "His own long day of work",
     "proof": [
      "By noon my back aches from hauling hay.",
      "Up at four to milk the cows.",
      "The cows never take a day off, so neither do I."
     ],
     "hint": "Who is doing things in each sentence?"
    }
   }
  },
  {
   "type": "page",
   "title": "Words that show feeling",
   "pic": "/pics/core-c45-b5-ch2.webp",
   "alt": "Boys and men ride a workboat through steep waves past a lighthouse on iron legs.",
   "text": "The crab article:\n\n“Yet many people who see its picture every day know very little about the real animal and its remarkable life.” “The blue crab is a true swimmer.”\n\nThe waterman piece:\n\n“Winter oystering can be bitter. Spray freezes on the deck, and wind cuts through even the warmest coat. A sudden storm can turn the bay dangerous in minutes.”",
   "ask": {
    "q": "What do the strong words show about each author?",
    "choices": [
     "Wonder in one; a hard job in the other.",
     "Both warn that the bay can be dangerous.",
     "One loves crabs; the other dislikes the bay."
    ],
    "answer": "Wonder in one; a hard job in the other.",
    "proof": [
     [
      "Yet many people who see its picture every day know very little about the real animal and its remarkable life.",
      "The blue crab is a true swimmer."
     ],
     [
      "Winter oystering can be bitter.",
      "Spray freezes on the deck, and wind cuts through even the warmest coat.",
      "A sudden storm can turn the bay dangerous in minutes."
     ]
    ],
    "proofAll": true,
    "partNote": "Yes, that is one author's words. Now find strong words from the other one.",
    "pickHint": "Only one of them writes about danger. Does the waterman piece say he dislikes the bay?",
    "hint": "Find one strong word in each text: one of praise, one of hardship.",
    "showWhy": "Remarkable and true swimmer show wonder at the crab. Bitter, freezes and dangerous show how hard the job is, not that he dislikes it.",
    "kind": "word choice shows feeling (proofAll)",
    "twin": {
     "text": "A weather report: Snow, 8 inches, on Tuesday. A boy's diary: The whole world turned to sugar overnight, and we sledded till our toes went numb.",
     "q": "What do the words show about each writer?",
     "choices": [
      "One gives plain facts; one shows joy.",
      "Both are excited about the snow.",
      "One warns of danger; one shows joy."
     ],
     "answer": "One gives plain facts; one shows joy.",
     "proof": [
      [
       "Snow, 8 inches, on Tuesday."
      ],
      [
       "The whole world turned to sugar overnight, and we sledded till our toes went numb."
      ]
     ],
     "proofAll": true,
     "partNote": "Now find the other writer's line.",
     "hint": "Which line is only numbers? Which one paints a picture?"
    }
   }
  },
  {
   "type": "page",
   "title": "One fact, shaped two ways",
   "pic": "/pics/w48-check-source.webp",
   "alt": "A boy compares two open books and a printed page with a magnifying glass while a friend looks on.",
   "text": "The crab article:\n\n“Every winter, while crabs are buried in the mud, researchers pull small dredges across the bottom at about 1,500 spots and count them. The count helps Maryland and Virginia decide how many crabs watermen may take, especially how many females, so enough remain to lay eggs.”\n\nThe waterman piece:\n\n“The work has changed a great deal. Wooden sailboats gave way to diesel engines. Radios, depth finders and GPS now help watermen find their way. Maryland sets limits on how many crabs and oysters may be taken and requires each waterman to hold a license.”",
   "ask": {
    "q": "Both tell about limits on the catch. How does each author shape that fact?",
    "choices": [
     "The article tells why there are limits. The waterman only lists them.",
     "The waterman tells why there are limits. The article only lists them.",
     "Neither one tells why there are limits."
    ],
    "answer": "The article tells why there are limits. The waterman only lists them.",
    "proof": [
     [
      "The count helps Maryland and Virginia decide how many crabs watermen may take, especially how many females, so enough remain to lay eggs."
     ],
     [
      "Maryland sets limits on how many crabs and oysters may be taken and requires each waterman to hold a license."
     ]
    ],
    "proofAll": true,
    "partNote": "Yes, that is how one author tells it. Now find how the other one tells it.",
    "pickHint": "Does the waterman piece give any reason for the limits? Read what sits next to them.",
    "hint": "Find the limits in each text. Is there a reason, or a list of changes?",
    "showWhy": "The article tells the reason: enough females remain to lay eggs. The waterman piece lists limits with engines and GPS, as one more change in his job. Same fact, two points.",
    "slot": "shape",
    "fill": "limits: why vs. one more change",
    "kind": "same fact shaped two ways (proofAll)",
    "twin": {
     "text": "A park sign: Fishing is limited to five fish a day, so the lake stays full. A fisherman's diary: Five fish and I had to stop, right when they were biting.",
     "q": "Both tell about the five-fish limit. How does each writer shape it?",
     "choices": [
      "The sign gives the reason; the diary shows a bother.",
      "The sign and the diary both say it keeps the lake full.",
      "The sign shows a bother; the diary gives the reason."
     ],
     "answer": "The sign gives the reason; the diary shows a bother.",
     "proof": [
      [
       "Fishing is limited to five fish a day, so the lake stays full."
      ],
      [
       "Five fish and I had to stop, right when they were biting."
      ]
     ],
     "proofAll": true,
     "partNote": "Now find how the other writer tells it.",
     "hint": "Find the limit in each text. What comes with it?"
    }
   }
  },
  {
   "type": "page",
   "title": "How each one ends",
   "pic": "/pics/t2c-bay-pier-calm-morning.webp",
   "alt": "A long wooden pier reaching into a calm bay in the early morning.",
   "text": "How the crab article ends:\n\n“There is even something to learn from the crab's molting. To grow, it must leave behind a shell that has become too small. Growing is not always comfortable, but the crab does it again and again. In its own quiet way, the blue crab is a reminder that every creature in the bay has its place and its purpose.”\n\nHow the waterman piece ends:\n\n“Yet on any summer morning, before the sun is up, engines still rumble to life in harbors around the bay. A waterman might say, 'The water's in my blood. I can't imagine doing anything else.'”",
   "ask": {
    "q": "What does each author leave you with at the end?",
    "choices": [
     "What the crab teaches; a man's love for his work",
     "A warning about crabs; a waterman's wish to quit",
     "More facts on molting; more facts on boats"
    ],
    "answer": "What the crab teaches; a man's love for his work",
    "proof": [
     [
      "In its own quiet way, the blue crab is a reminder that every creature in the bay has its place and its purpose.",
      "Growing is not always comfortable, but the crab does it again and again.",
      "There is even something to learn from the crab's molting."
     ],
     [
      "I can't imagine doing anything else.",
      "A waterman might say, 'The water's in my blood."
     ]
    ],
    "proofAll": true,
    "partNote": "Yes, that is one ending. Now find what the other ending leaves you with.",
    "pickHint": "Does the waterman want to quit? Read his very last words.",
    "hint": "Find the last idea in each text. Is it a fact, a lesson or a feeling?",
    "showWhy": "The article ends with a lesson: growing is hard, but the crab keeps growing. The waterman piece ends with his love: the water is in his blood. Endings show what each author cares about most.",
    "slot": "end",
    "fill": "a lesson; a love",
    "kind": "how each author ends (proofAll; trap: the opposite feeling)",
    "twin": {
     "text": "A news story ends: The race raised $40,000 for the hospital. A runner's diary ends: At mile 25 my legs quit, but I heard my father cheering, and I ran the last mile.",
     "q": "What does each writer leave you with?",
     "choices": [
      "The news story: one runner's will to finish; the diary: the money raised",
      "The news story: the money raised; the diary: one runner's will to finish",
      "The news story: the money raised; the diary: a runner who quit at mile 25"
     ],
     "answer": "The news story: the money raised; the diary: one runner's will to finish",
     "proof": [
      [
       "The race raised $40,000 for the hospital."
      ],
      [
       "At mile 25 my legs quit, but I heard my father cheering, and I ran the last mile."
      ]
     ],
     "proofAll": true,
     "partNote": "Now find how the other one ends.",
     "hint": "Find the last line of each. Is it a number or a feeling?"
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/w48-g7u1-opener.webp",
   "alt": "A friendly school debate: two boys at small podiums while a teacher judges and classmates watch.",
   "q": "Dovid says: “Both texts are about crabs, so they say the same thing.” Is he right? Pick your answer. Then pick the line that proves it.",
   "answers": [
    {
     "t": "No: same topic, but each puts something else in front",
     "ok": true
    },
    {
     "t": "Yes: same topic means same message",
     "why": "Same topic is not the same picture. Each author chose a different focus."
    },
    {
     "t": "No: the two texts disagree about the facts",
     "why": "They share facts. They do not argue about them."
    }
   ],
   "proofs": [
    {
     "t": "It is hot, wet, heavy work, done over and over until the boat is full or the day's limit is reached.",
     "ok": true,
     "why": "The waterman piece puts the man's hard work in front. The article puts the animal in front."
    },
    {
     "t": "On the Chesapeake Bay, a person who makes his living catching crabs, oysters and fish is called a waterman.",
     "why": "It names the job, but it does not show what he puts in front the way his hard work does."
    },
    {
     "t": "Its picture is on T-shirts, road signs and restaurant menus all over Maryland.",
     "why": "That is only how the article opens, before it turns to the real animal."
    }
   ]
  },
  {
   "type": "solved",
   "say": "Two authors, two pictures of one crab!",
   "stamp": "Compared!",
   "button": "A new case ▶",
   "pic": "/pics/core-map-chesapeake-bay.webp",
   "alt": "A painted bird's-eye map of a wide bay with many rivers flowing in, marshes, boats and a harbor town, opening to the ocean."
  },
  {
   "type": "case",
   "title": "New case: The oyster, two ways",
   "pic": "/pics/boat-on-tidal-flat.webp",
   "alt": "A wooden boat resting on the wet sand at the edge of the sea.",
   "text": "Text A, from “Oyster Reefs: The Bay's Water Filter”: An oyster does not look like much. It is a lumpy gray shell that sits on the bottom of the bay and never moves. Yet this quiet creature does one of the most important jobs in the Chesapeake. It cleans the water. A single adult oyster can filter up to about 50 gallons of water a day. That is more than a bathtub full.\n\nText B, from “A Waterman's Year”: When the water turns cold, the crabs bury themselves in the mud, and oyster season begins. Standing at the edge of a rocking boat, the waterman opens the tongs, closes them on the bottom and pulls up a load of oysters and shell. Then he sorts them by hand, throwing back any that are too small.",
   "asks": [
    {
     "q": "What does each author put in front?",
     "choices": [
      "Text A: what the oyster does; Text B: the man's work",
      "Text A: the oyster's gray shell; Text B: the start of oyster season",
      "Text A: a bathtub of water; Text B: crabs in the mud"
     ],
     "answer": "Text A: what the oyster does; Text B: the man's work",
     "proof": [
      [
       "It cleans the water.",
       "Yet this quiet creature does one of the most important jobs in the Chesapeake.",
       "A single adult oyster can filter up to about 50 gallons of water a day."
      ],
      [
       "Standing at the edge of a rocking boat, the waterman opens the tongs, closes them on the bottom and pulls up a load of oysters and shell.",
       "Then he sorts them by hand, throwing back any that are too small."
      ]
     ],
     "proofAll": true,
     "partNote": "Yes, that is one author. Now find the other one's focus.",
     "pickHint": "Who or what is doing things in Text A? Who is doing things in Text B?",
     "hint": "Find one sentence about the oyster's work, and one about the man's.",
     "showWhy": "Text A follows the oyster and its job, cleaning water. Text B follows the man at work. Same animal, two focuses.",
     "slot": "focus",
     "label": "Focus:",
     "icon": "what",
     "kind": "focus of each author (proofAll)",
     "twin": {
      "text": "Text A, from a science page: A honeybee visits up to 100 flowers on one trip. It carries nectar home in a special stomach. Back in the hive, other bees fan the nectar with their wings until it turns into honey.\n\nText B, from a farmer's diary: Before sunrise I pull on my veil and gloves. I lift each frame from the hive slowly, so the bees stay calm. By noon my arms ache, but the jars on my shelf are full.",
      "q": "What does each author put in front?",
      "choices": [
       "Text A: the farmer's work; Text B: what bees do",
       "Text A: the bees' wings; Text B: the full jars",
       "Text A: what bees do; Text B: the farmer's work"
      ],
      "answer": "Text A: what bees do; Text B: the farmer's work",
      "proof": [
       [
        "Back in the hive, other bees fan the nectar with their wings until it turns into honey.",
        "A honeybee visits up to 100 flowers on one trip.",
        "It carries nectar home in a special stomach."
       ],
       [
        "I lift each frame from the hive slowly, so the bees stay calm.",
        "Before sunrise I pull on my veil and gloves.",
        "By noon my arms ache, but the jars on my shelf are full."
       ]
      ],
      "proofAll": true,
      "partNote": "Yes, that is one text. Now find the other one's focus.",
      "hint": "Text A comes first. Who is doing things in Text A, and who in Text B?"
     }
    },
    {
     "q": "How does Text A's author make a plain shell seem important?",
     "choices": [
      "He makes it sound dull, then shows its big job.",
      "He compares it to a crab to show its speed.",
      "He shows how hard it is for a waterman to catch one."
     ],
     "answer": "He makes it sound dull, then shows its big job.",
     "proof": [
      [
       "An oyster does not look like much.",
       "It is a lumpy gray shell that sits on the bottom of the bay and never moves."
      ],
      [
       "Yet this quiet creature does one of the most important jobs in the Chesapeake."
      ]
     ],
     "pickHint": "Watch for the turn. Which word flips the picture?",
     "hint": "Find how he first describes it. Then find the word where the picture turns.",
     "showWhy": "First a lumpy gray shell that never moves. Then “Yet”: one of the most important jobs in the bay. The turn makes you care.",
     "slot": "shape",
     "label": "Shaped by:",
     "icon": "glass",
     "kind": "how the author shapes the topic (structure)",
     "twin": {
      "text": "Text A, from “The Mighty Earthworm”: An earthworm is not much to look at. It is a thin, pink tube with no eyes and no legs. Yet this small creature keeps whole farms alive. As it tunnels, it lets air and water into the soil. Its droppings feed the plants.\n\nText B, from a gardener's notes: After a rain, I find worms on the path. I carry them back to the beds.",
      "q": "How does Text A's author make a plain worm seem important?",
      "choices": [
       "He tells how a gardener carries worms to safety.",
       "He makes it sound dull, then shows its big job.",
       "He says it has no eyes, so it must be weak."
      ],
      "answer": "He makes it sound dull, then shows its big job.",
      "proof": [
       [
        "An earthworm is not much to look at.",
        "It is a thin, pink tube with no eyes and no legs."
       ],
       [
        "Yet this small creature keeps whole farms alive."
       ]
      ],
      "hint": "The gardener is Text B. In Text A, find how he first describes it, then the word where the picture flips.",
      "proofAll": true
     },
     "proofAll": true
    },
    {
     "q": "Which detail did Text A's author choose to amaze you?",
     "choices": [
      "A single shell can clean a tub's worth each day.",
      "Small oysters get thrown back into the water by hand.",
      "The man works standing on a rocking boat."
     ],
     "answer": "A single shell can clean a tub's worth each day.",
     "proof": [
      "A single adult oyster can filter up to about 50 gallons of water a day.",
      "That is more than a bathtub full."
     ],
     "pickHint": "The rocking boat is Text B's. Which number in Text A is meant to surprise you?",
     "hint": "Find a number, and what the author compares it to.",
     "showWhy": "Fifty gallons is hard to picture, so the author compares it to a bathtub. He chose that detail to show the oyster's big job.",
     "slot": "words",
     "label": "Chosen detail:",
     "icon": "who",
     "kind": "a detail chosen for effect",
     "twin": {
      "text": "Text A, from a science page: The ruby-throated hummingbird visits Maryland each summer. It drinks nectar from flowers. Its heart can beat more than 1,000 times a minute. That is about fifteen times faster than yours.\n\nText B, from a boy's notebook: I hung a feeder by the kitchen window. Each morning I fill it with sugar water and wait.",
      "q": "Which detail did Text A's author choose to amaze you?",
      "choices": [
       "It visits Maryland each summer to drink nectar.",
       "Its heart races far ahead of your own pulse.",
       "A boy fills a feeder with sugar water."
      ],
      "answer": "Its heart races far ahead of your own pulse.",
      "proof": [
       "That is about fifteen times faster than yours.",
       "Its heart can beat more than 1,000 times a minute."
      ],
      "hint": "The feeder is Text B. Look for a big number in Text A, and what it is set beside."
     }
    }
   ]
  },
  {
   "type": "check",
   "title": "Two new texts. You do it alone!",
   "unseen": true,
   "pic": "/pics/core-c45-b5-cover.webp",
   "picAfter": true,
   "alt": "A lighthouse on iron legs stands in a stormy bay at night.",
   "text": "A history book: Thomas Point Shoal Light stands in the bay near Annapolis. It was built in 1875. It is a six-sided wooden cottage on iron legs. It is the last one of its kind in the bay still standing in its first spot. Today the light runs by itself, and no keeper lives there.\n\nA keeper's memory (made up for this lesson): For three weeks at a time, I lived in that little house over the water. In a storm, the whole cottage shook, and ice piled against the legs. I polished the lens every morning until it shone. When my boat came to take me home, I always looked back at my light.",
   "asks": [
    {
     "q": "What does each author follow?",
     "choices": [
      "The building's story; one man's days in it",
      "Why no keeper lives there now; one bad storm",
      "How the light works; how to polish glass"
     ],
     "answer": "The building's story; one man's days in it",
     "proof": [
      [
       "It was built in 1875.",
       "Today the light runs by itself, and no keeper lives there.",
       "It is the last one of its kind in the bay still standing in its first spot.",
       "Thomas Point Shoal Light stands in the bay near Annapolis.",
       "It is a six-sided wooden cottage on iron legs."
      ],
      [
       "For three weeks at a time, I lived in that little house over the water.",
       "I polished the lens every morning until it shone.",
       "In a storm, the whole cottage shook, and ice piled against the legs.",
       "When my boat came to take me home, I always looked back at my light."
      ]
     ],
     "proofAll": true,
     "slot": "focus",
     "label": "Focus:",
     "icon": "what"
    },
    {
     "q": "Which line shows the second writer's love for the place?",
     "choices": [
      "He kept turning back to see it as he left.",
      "The cottage shook in storms.",
      "He stayed three weeks at a time out on the water."
     ],
     "answer": "He kept turning back to see it as he left.",
     "proof": [
      "When my boat came to take me home, I always looked back at my light."
     ],
     "slot": "words",
     "label": "Feeling:",
     "icon": "who"
    },
    {
     "q": "Which fact do both writers give?",
     "choices": [
      "It was a small home on legs in the bay.",
      "It was built in 1875.",
      "Ice piled up against its legs in a storm."
     ],
     "answer": "It was a small home on legs in the bay.",
     "proof": [
      [
       "It is a six-sided wooden cottage on iron legs."
      ],
      [
       "In a storm, the whole cottage shook, and ice piled against the legs.",
       "For three weeks at a time, I lived in that little house over the water."
      ]
     ],
     "proofAll": true,
     "slot": "same",
     "label": "Shared:",
     "icon": "glass"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can show how two authors shape the same topic!",
   "pic": "/pics/w48-close-case.webp",
   "alt": "A boy finishes a short speech to his class, one hand open, while classmates listen."
  }
 ],
 "next": [
  {
   "text": "A history book: In September 1814, British ships fired on Fort McHenry for about twenty-five hours. The fort did not fall. The next morning, a huge flag, thirty by forty-two feet, flew over its walls.\n\nA soldier's letter (made up for this lesson): All night the shells screamed over our heads. We could do nothing but wait in the rain. When dawn came and our flag was still up, the men cheered until their voices gave out.",
   "pic": "/pics/fort-mchenry-flag.webp",
   "alt": "The American flag flies over the brick walls of Fort McHenry in Baltimore.",
   "asks": [
    {
     "q": "What does each author follow?",
     "choices": [
      "The facts of the attack; one soldier's night",
      "The size of the flag; the rain that night",
      "The British ships' guns; the men's lost voices"
     ],
     "answer": "The facts of the attack; one soldier's night",
     "proof": [
      [
       "In September 1814, British ships fired on Fort McHenry for about twenty-five hours.",
       "The fort did not fall.",
       "The next morning, a huge flag, thirty by forty-two feet, flew over its walls."
      ],
      [
       "All night the shells screamed over our heads.",
       "We could do nothing but wait in the rain.",
       "When dawn came and our flag was still up, the men cheered until their voices gave out."
      ]
     ],
     "proofAll": true,
     "slot": "focus",
     "label": "Focus:",
     "icon": "what"
    },
    {
     "q": "Which words show the second writer's feeling?",
     "choices": [
      "Joy so big it wore out their throats",
      "Ships fired for about twenty-five hours",
      "The flag was thirty by forty-two feet"
     ],
     "answer": "Joy so big it wore out their throats",
     "proof": [
      "When dawn came and our flag was still up, the men cheered until their voices gave out."
     ],
     "slot": "words",
     "label": "Feeling:",
     "icon": "who"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0035",
   "text": "More than two thousand years ago, the Roman general Julius Caesar had a problem every leader has faced. He needed to send orders to his officers far away. A messenger could be captured. If an enemy read Caesar's plans, a whole army could be lost.\n\nCaesar's answer was simple. He wrote his secret letters with every letter of the alphabet moved three places down. A became D. B became E. A secret way of writing like this is called a cipher.\n\nBut a cipher that shifts every letter by the same amount has a serious weakness. There are only twenty-five possible shifts. An enemy with patience could simply try them all: shift by one, shift by two, shift by three, until a real word appeared.",
   "pic": "/pics/s-u08-roman-stone-road.webp",
   "alt": "An old stone road crosses green hills, with a stone arch bridge over a stream.",
   "ask": {
    "q": "Paragraph 1 tells Caesar's problem. What job does paragraph 2 do?",
    "choices": [
     "It tells how the messenger was captured.",
     "It shows how he solved it.",
     "It shows the weak spot in his plan."
    ],
    "answer": "It shows how he solved it.",
    "proof": [
     "Caesar's answer was simple.",
     "He wrote his secret letters with every letter of the alphabet moved three places down."
    ],
    "pickHint": "Paragraph 1 ends in danger. Does paragraph 2 add more danger, or deal with it?",
    "hint": "Find the sentence that turns from the problem to what Caesar did.",
    "showWhy": "Paragraph 1 gives the danger: stolen plans. Paragraph 2 gives Caesar's fix: move every letter three places.",
    "slot": "p2",
    "label": "Paragraph 2:",
    "icon": "what",
    "kind": "job of a section: the solution (trap: the next paragraph's job)",
    "twin": {
     "text": "Every morning, the boys' bikes blocked the yeshiva door. So the menahel built a bike rack by the fence.",
     "q": "What job does the second sentence do?",
     "choices": [
      "It shows how the trouble was solved.",
      "It shows the bikes still block the door.",
      "It says the bikes were left by the door."
     ],
     "answer": "It shows how the trouble was solved.",
     "proof": [
      "So the menahel built a bike rack by the fence."
     ],
     "hint": "What was the trouble? What did the menahel do about it?"
    }
   }
  },
  {
   "from": "T-0028",
   "text": "The bus to the Chesed Day was forty minutes late. Yehuda sat on the curb and checked his watch every thirty seconds. They would miss the opening. They would miss the breakfast. Probably the buses were always late on purpose.\n\nNext to him, Pinchas pulled his small Gemara out of his coat and opened it on his knees. \"Forty extra minutes,\" he said happily. \"Do you know how much you can learn in forty minutes?\"\n\nYehuda did not want to know. He wanted the bus. When it finally came around the corner, Pinchas looked almost disappointed. He closed his Gemara at the end of the sugya, not one line sooner.",
   "pic": "/pics/row-of-yellow-buses.webp",
   "alt": "A row of yellow buses parked in a lot.",
   "ask": {
    "q": "How does Yehuda see the wait?",
    "choices": [
     "As wasted time that will make them miss things.",
     "As a chance to learn some Gemara, the same as Pinchas.",
     "As a fun break, the same as Pinchas"
    ],
    "answer": "As wasted time that will make them miss things.",
    "proof": [
     "They would miss the opening.",
     "They would miss the breakfast.",
     "Yehuda sat on the curb and checked his watch every thirty seconds."
    ],
    "hint": "We are with Yehuda first. What does he keep thinking about?",
    "pickHint": "How often does he look at the time? Happy or upset?",
    "slot": "v1",
    "twin": {
     "text": "The rain started just as the boys reached the park. Shimon stamped his foot. \"Now the whole game is ruined!\" His brother Akiva pulled on his boots and ran for the biggest puddle.",
     "q": "How does Shimon see the rain?",
     "choices": [
      "As something that spoils their plans",
      "As a chance to splash in puddles",
      "As good weather for playing a ball game"
     ],
     "answer": "As something that spoils their plans",
     "proof": [
      "Shimon stamped his foot.",
      "Now the whole game is ruined!"
     ],
     "hint": "Look at what Shimon does and says when the rain starts."
    }
   }
  },
  {
   "from": "T-0021",
   "text": "The summer storm knocked out the power on Friday afternoon, two hours before Shabbos. The fridge went quiet. The oven, with the chicken half cooked, went cold. Out on the avenue the traffic lights were dark, and the cars crept through the rain.\n\nMendy's father looked at the clock, then at the sky, then at the chicken. \"We can't finish it here,\" he said. \"But the Golds have a gas stove.\" So Mendy carried the pan three blocks on foot, with a dish towel over it, while the rain came down.\n\nThat Shabbos, both families ate together by candlelight, because it was easier to keep one lit house than two dark ones. Mendy said it was the best Shabbos of the summer.",
   "pic": "/pics/core-math-frac0405-today.webp",
   "alt": "Two boys at a Shabbos table with candles and challah, each holding a piece of kugel.",
   "ask": {
    "q": "Which part of the setting creates the problem?",
    "choices": [
     "The power goes out before Shabbos.",
     "The Golds' stove is three blocks away.",
     "Mendy's family has no chicken to cook."
    ],
    "answer": "The power goes out before Shabbos.",
    "proof": [
     "The summer storm knocked out the power on Friday afternoon,"
    ],
    "hint": "Find the first thing that goes wrong, and when it happens.",
    "pickHint": "What happened to the house two hours before Shabbos?",
    "slot": "where",
    "label": "Setting?",
    "twin": {
     "text": "The heat wave hit on the first day of camp. By noon, the water fountain by the ball field had run dry. Two hundred thirsty boys lined up at the kitchen door.",
     "q": "Which part of the setting creates the problem?",
     "choices": [
      "Very hot weather that empties the fountain",
      "Two hundred boys waiting in line at the kitchen door",
      "The ball field far from the kitchen"
     ],
     "answer": "Very hot weather that empties the fountain",
     "proof": [
      "The heat wave hit on the first day of camp.",
      "By noon, the water fountain by the ball field had run dry."
     ],
     "hint": "Find the first thing that goes wrong, and what caused it."
    }
   }
  }
 ]
}));
