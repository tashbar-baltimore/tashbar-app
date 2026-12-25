/* v2/app/reading/t0040.js: Reading Grade 5, Review Room T-0040 (version 4) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0040.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0040.L05', game: { game: 'word-tower', skill: 'RDG.RR0040.L05' } }, {
 "id": "rd-t0040",
 "rr": "T-0040",
 "version": 4,
 "skill": "I can compare several accounts of one event: find the facts they share, see what each writer cares about most, explain how his point of view shapes what he tells, and prove it with his exact words.",
 "builds": [
  "G4 T-0039 Two Accounts, One Event (firsthand and secondhand, and the focus of each)",
  "READ.COMP.L06.05 Two Sources (two texts on one topic tell more together)"
 ],
 "grade": "5",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/read-flu-great-fire-1904-hoses.webp",
   "alt": "In a painting of an old city street, firemen kneel by a hydrant with a canvas hose while buildings burn behind them.",
   "title": "Three Accounts of the Great Fire",
   "say": "February 1904. A great fire burns downtown Baltimore. A fireman, a reporter and a shopkeeper each write about it. All tell the truth. Why do they sound so different?",
   "button": "Read the accounts"
  },
  {
   "type": "tip",
   "say": "How to compare many accounts of one event",
   "rows": [
    {
     "slot": "who",
     "say": "Point of view: who wrote it, where he stood, and why he wrote. It decides what he tells."
    },
    {
     "slot": "glass",
     "say": "Shared facts: find a fact in one account, then look for it in another. Where they share a fact, they agree."
    },
    {
     "slot": "what",
     "say": "Focus: what does most of each account talk about? That is what its writer cares about most."
    },
    {
     "slot": "when",
     "say": "Different is not wrong. Ask which account you would trust for which kind of fact."
    }
   ],
   "button": "Show me",
   "pic": "/pics/core-c45-b5-ch10.webp",
   "alt": "Boys of the crew lean over a big chart on a bakery table, with a tray of pastries beside it and a baker behind them."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 4",
   "pic": "/pics/microphone-on-stand-warm-light.webp",
   "alt": "A microphone on a stand, with soft warm lights behind it.",
   "text": "Avi wrote: “My hands shook when I read my speech.”\n\nThe school paper wrote: “Thirty boys gave speeches at the contest on Tuesday.”",
   "ask": {
    "q": "Which account could only be written by someone who was there?",
    "choices": [
     "Avi's account, since it tells how he felt.",
     "The school paper, since it gives an exact number.",
     "Both of them, since both are about the speeches."
    ],
    "answer": "Avi's account, since it tells how he felt.",
    "proof": [
     "My hands shook when I read my speech."
    ],
    "pickHint": "A firsthand writer was there. Which account tells something only the speaker could feel?",
    "hint": "Look for “I” or “my” and a feeling. Only someone who was there can tell that.",
    "showWhy": "Only Avi could feel his own hands shake. The paper could count the boys from a list.",
    "kind": "review: firsthand and secondhand"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/read-lit-storyteller-flashlight.webp",
   "alt": "On a stormy night, a storyteller holds a flashlight over a picture book while boys in blankets listen.",
   "text": "Account 1, Yaakov, age 10: The lights blinked and went out. I found my flashlight and read under the blanket until I fell asleep.\n\nAccount 2, the electric company: At 7:40 p.m., a fallen tree cut power to 3,000 homes. Workers fixed the line by 11 p.m.\n\nAccount 3, the shul's gabbai: Maariv went on by candlelight. Twelve men came, and we finished on time.",
   "say": "Watch me compare three accounts of one night.",
   "demo": [
    {
     "say": "Shared fact: all three tell that the power went out at night.",
     "mark": "The lights blinked and went out.|cut power to 3,000 homes|by candlelight."
    },
    {
     "say": "Yaakov's point of view: a boy at home. He tells what he did in the dark.",
     "mark": "I found my flashlight and read under the blanket"
    },
    {
     "say": "The company's point of view: its job is the power. It tells the cause, the number of homes and the fix.",
     "mark": "a fallen tree cut power to 3,000 homes.|Workers fixed the line by 11 p.m."
    },
    {
     "say": "The gabbai's point of view: the shul. He tells about the minyan.",
     "mark": "Twelve men came, and we finished on time."
    },
    {
     "say": "Different, not wrong. For the cause, trust the company. For the minyan, trust the gabbai. Now you try, with the Great Fire!",
     "mark": "a fallen tree|Twelve men came,"
    }
   ]
  },
  {
   "type": "page",
   "title": "The fireman",
   "pic": "/pics/b-and-o-steam-locomotive.webp",
   "alt": "An old steam train engine with a tall smokestack on rails inside a museum.",
   "text": "Account 1: A fireman's account (by a made-up fireman from Washington)\n\nWe came by train on Sunday and rushed our engine to a hydrant. Our hose end would not fit it. We stood beside a full engine with no water while the building in front of us burned. Later we found a way to get water, and we fought all night beside the Baltimore men. My face stung from the heat, and my gloves froze to the hose.",
   "ask": {
    "q": "What does the fireman care about most?",
    "choices": [
     "Fighting the fire with his crew",
     "How the heat and the cold hurt his own hands and face",
     "How much of the whole city was lost in the fire"
    ],
    "answer": "Fighting the fire with his crew",
    "proof": [
     "We came by train on Sunday and rushed our engine to a hydrant.",
     "Our hose end would not fit it.",
     "We stood beside a full engine with no water while the building in front of us burned.",
     "Later we found a way to get water, and we fought all night beside the Baltimore men."
    ],
    "pickHint": "His focus is what most of his sentences are about. Read them one by one: what is each about?",
    "hint": "Point of view comes from his job. Tap a sentence about his job that day.",
    "showWhy": "Four of his five sentences tell about the engine, the hose and the water. His face and gloves are one sentence. He cares most about fighting the fire.",
    "slot": "fire",
    "fill": "fighting the fire",
    "kind": "focus from point of view (trap: a true detail that is not the focus)",
    "twin": {
     "text": "Coach Levi wrote about the big game: The gym was packed with fathers. We started slow. In the second half we changed our defense, and our boys stopped their best shooter. My voice was sore from yelling.",
     "q": "What does Coach Levi care about most?",
     "choices": [
      "How his team played the game",
      "How full the gym was with all the fathers",
      "How sore his voice got"
     ],
     "answer": "How his team played the game",
     "proof": [
      "We started slow.",
      "In the second half we changed our defense, and our boys stopped their best shooter."
     ],
     "hint": "He is the coach. Which sentences are about his job?"
    }
   }
  },
  {
   "type": "page",
   "title": "The report",
   "pic": "/pics/read-flu-newsboy-1904.webp",
   "alt": "On an old city street, a newsboy on a crate holds up a newspaper while men in hats read theirs.",
   "text": "Account 2: A newspaper-style report (written for this lesson)\n\nBALTIMORE, Tuesday, February 9, 1904. The great fire that began on Sunday morning in the Hurst building was brought under control on Monday. It burned for about thirty hours. More than 1,500 buildings are gone, across about 70 city blocks of downtown. Firemen came by train from Washington, Philadelphia and New York. Dynamite was used to knock down buildings in the fire's path. The fire was stopped at the Jones Falls, a river through the city. No deaths from the fire itself have been reported.",
   "ask": {
    "q": "What is the report's point of view?",
    "choices": [
     "A writer who gathered facts for the whole city",
     "A fireman telling what he saw from where he stood",
     "A shopkeeper telling his family what he lost"
    ],
    "answer": "A writer who gathered facts for the whole city",
    "proof": [
     "More than 1,500 buildings are gone, across about 70 city blocks of downtown.",
     "Firemen came by train from Washington, Philadelphia and New York.",
     "No deaths from the fire itself have been reported.",
     "It burned for about thirty hours.",
     "was brought under control on Monday",
     "Dynamite was used to knock down buildings in the fire's path.",
     "The fire was stopped at the Jones Falls, a river through the city."
    ],
    "pickHint": "Does the report ever say “I” or “we”? Are its numbers about one block or about all of downtown?",
    "hint": "Find a sentence with numbers. Are they about one person, or about everyone?",
    "showWhy": "The report has no “I”. Its numbers cover all of downtown. Its writer gathered facts for the whole city.",
    "slot": "report",
    "fill": "the whole city",
    "kind": "point of view (trap: numbers mean he was there)",
    "twin": {
     "text": "From the school newsletter: On Sunday, 140 boys ran in the Chesed Run. They raised $4,200 for families in need. The fastest boy finished in 9 minutes.",
     "pic": "/pics/read-lit-relay-race.webp",
     "alt": "A boy runs toward the finish ribbon in a park relay race while his teammates cheer",
     "q": "What is the newsletter's point of view?",
     "choices": [
      "A writer telling the whole school the facts",
      "The fastest runner telling his own story",
      "A family that got money, saying thank you"
     ],
     "answer": "A writer telling the whole school the facts",
     "proof": [
      "On Sunday, 140 boys ran in the Chesed Run.",
      "They raised $4,200 for families in need."
     ],
     "hint": "Look for “I” or “we”. Are the numbers about one boy or about everyone?"
    }
   }
  },
  {
   "type": "page",
   "title": "The letter",
   "pic": "/pics/read-flu-shabbos-table-letter.webp",
   "alt": "At a Shabbos table with candles and challah, a boy reads a letter aloud to his family.",
   "text": "Account 3: A shopkeeper's letter (by a made-up shopkeeper)\n\nMonday night. Dear Shimon, Baruch Hashem, we are all safe. My little seforim store is gone. Yossel and I carried out as many siddurim and Chumashim as we could hold, and the rest is ashes. Tomorrow I begin again. Tell Mama we will be at her table for Shabbos. Your brother, Mendel",
   "ask": {
    "q": "Why does Mendel never tell how many buildings burned?",
    "choices": [
     "His family cares about him and his shop, not numbers.",
     "He was not downtown that night, so he never saw the fire at all.",
     "He wants to hide from his family how much he lost in the fire."
    ],
    "answer": "His family cares about him and his shop, not numbers.",
    "proof": [
     "Baruch Hashem, we are all safe.",
     "My little seforim store is gone.",
     "Tell Mama we will be at her table for Shabbos."
    ],
    "pickHint": "Who is the letter to? What would his brother most want to know?",
    "hint": "Think about who will read this letter. Tap a sentence his brother would want first.",
    "showWhy": "He writes to his brother. Family wants to know who is safe and what happened to the store, not the city's numbers.",
    "slot": "letter",
    "fill": "family and his store",
    "kind": "point of view: purpose and audience (trap: leaving out means not knowing)",
    "twin": {
     "text": "Dear Bubby, I made the hockey team! The tryout was hard, and I fell twice. Ima says you can come to my first game.",
     "q": "Why does the boy never tell how many boys tried out?",
     "choices": [
      "Bubby cares about him, not the other boys.",
      "He did not see the other boys at the tryout.",
      "He is upset that he fell twice at the tryout."
     ],
     "answer": "Bubby cares about him, not the other boys.",
     "proof": [
      "I made the hockey team!",
      "Ima says you can come to my first game."
     ],
     "hint": "Who is the letter to? What does she most want to hear?"
    }
   }
  },
  {
   "type": "page",
   "title": "Side by side",
   "pic": "/pics/baltimore-map-with-key.webp",
   "alt": "An old colored map of Baltimore streets around the harbor, with a key in the corner.",
   "text": "The fireman: “We came by train on Sunday and rushed our engine to a hydrant.”\n\nThe report: “Firemen came by train from Washington, Philadelphia and New York.”\n\nMendel: “Yossel and I carried out as many siddurim and Chumashim as we could hold.”",
   "ask": {
    "q": "Which fact do two of the accounts share?",
    "choices": [
     "Help came from fire companies in other cities.",
     "Mendel saved some of his seforim.",
     "The fire downtown burned for about thirty hours."
    ],
    "answer": "Help came from fire companies in other cities.",
    "proof": [
     "We came by train on Sunday and rushed our engine to a hydrant.",
     "Firemen came by train from Washington, Philadelphia and New York."
    ],
    "proofAll": true,
    "partNote": "Yes, one account tells it. Now find the same fact in another account.",
    "pickHint": "A shared fact is in two accounts. Check each choice in each line.",
    "hint": "Find how the outside firemen got to Baltimore. Look in two accounts.",
    "showWhy": "The fireman came by train, and the report says firemen came by train. Where they share a fact, they agree.",
    "slot": "agree",
    "fill": "help came by train",
    "kind": "shared fact across accounts (proofAll)",
    "twin": {
     "text": "Yaakov: “The lights blinked and went out.” The electric company: “A fallen tree cut power to 3,000 homes.” The gabbai: “Twelve men came.”",
     "pic": "/pics/g7-essay-storm-branch.webp",
     "alt": "A father and his son look from their porch at a big branch lying across a power line and the wet sidewalk after a storm",
     "q": "Which fact do two of the accounts share?",
     "choices": [
      "Houses lost electricity.",
      "A tree fell down near the street.",
      "Twelve men came."
     ],
     "answer": "Houses lost electricity.",
     "proof": [
      "The lights blinked and went out.",
      "A fallen tree cut power to 3,000 homes."
     ],
     "hint": "Check each fact in every line. Which one is in two of them?"
    }
   }
  },
  {
   "type": "page",
   "title": "Same fact, two sizes",
   "pic": "/pics/challah-on-shabbos-tray.webp",
   "alt": "A big braided challah with sesame seeds on a silver tray on a dining table.",
   "text": "The report: “No deaths from the fire itself have been reported.”\n\nMendel's letter: “Baruch Hashem, we are all safe. Tell Mama we will be at her table for Shabbos.”",
   "ask": {
    "q": "The report and Mendel both tell good news. How is it the same, and how is it different?",
    "choices": [
     "Both say people lived: the city, and Mendel's family.",
     "Each means the whole city: everyone in Baltimore was safe.",
     "They disagree: the report says no one died, but Mendel says he lost his store."
    ],
    "answer": "Both say people lived: the city, and Mendel's family.",
    "proof": [
     "No deaths from the fire itself have been reported.",
     [
      "Baruch Hashem, we are all safe.",
      "Tell Mama we will be at her table for Shabbos."
     ]
    ],
    "proofAll": true,
    "partNote": "Yes, that is the city's good news. Now find Mendel's good news for his family.",
    "pickHint": "Who is “we” in Mendel's letter? Who does the report tell about?",
    "hint": "One line is about everyone in the city. One is about one family. Find both.",
    "showWhy": "The report tells the city: no one died in the fire. Mendel tells his brother: our family is safe. Same good news, different size.",
    "kind": "same fact, different point of view (proofAll)",
    "twin": {
     "text": "The weather report: “The storm did not cause any floods in the city.” Dovid's text to his Zeidy: “Our basement stayed dry!”",
     "q": "How are the two good-news lines different?",
     "choices": [
      "One is about the whole city, and one is about one home.",
      "One is about Dovid's home, and one is about Zeidy's home.",
      "They disagree about whether there were floods."
     ],
     "answer": "One is about the whole city, and one is about one home.",
     "proof": [
      "The storm did not cause any floods in the city.",
      "Our basement stayed dry!"
     ],
     "proofAll": true,
     "partNote": "Now find the other line.",
     "hint": "Who does each line tell about: the city, or one family?"
    }
   }
  },
  {
   "type": "page",
   "title": "Which account for which fact?",
   "pic": "/pics/core-c45-b4-ch3-microfilm.webp",
   "alt": "Boys of the crew crowd around an old microfilm reader in a library while a father points at the screen.",
   "text": "Chaim is writing a report on the Great Fire. He needs to know how much of the city burned.\n\nThe fireman: “We stood beside a full engine with no water while the building in front of us burned.”\n\nThe report: “More than 1,500 buildings are gone, across about 70 city blocks of downtown.”\n\nMendel: “My little seforim store is gone.”",
   "ask": {
    "q": "Which account should Chaim trust to tell how much of the city burned?",
    "choices": [
     "The report: it gathered facts for the whole city.",
     "The fireman: he was there all night, so he saw it all.",
     "Mendel: his own store burned, so he knows how bad it was."
    ],
    "answer": "The report: it gathered facts for the whole city.",
    "proof": [
     "More than 1,500 buildings are gone, across about 70 city blocks of downtown."
    ],
    "pickHint": "Being there does not mean seeing everything. What could the fireman see from where he stood?",
    "hint": "Find the line that gives a number for all of downtown.",
    "showWhy": "The fireman saw the building in front of him. The report gathered numbers for all of downtown. For the city's size, trust the report.",
    "kind": "which account to trust for which fact (trap: firsthand sees everything)",
    "twin": {
     "text": "Moshe needs to know how many homes lost power. Yaakov wrote: “Our whole street went dark.” The electric company wrote: “3,000 homes lost power.”",
     "q": "Which account should Moshe trust for the number?",
     "choices": [
      "The electric company: it counts every home.",
      "Yaakov: he was in the dark himself.",
      "Both: each one says the power went out."
     ],
     "answer": "The electric company: it counts every home.",
     "proof": [
      "3,000 homes lost power."
     ],
     "hint": "Which writer could know every home, not just one street?"
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/read-flu-great-fire-1904-hoses.webp",
   "alt": "In a painting of an old city street, firemen kneel by a hydrant with a canvas hose while buildings burn behind them.",
   "q": "Why does the fireman tell so much about hoses and water? Say it with his exact words.",
   "answers": [
    {
     "t": "Fighting the fire was his job, so that is what he tells",
     "ok": true
    },
    {
     "t": "He did not know how big the fire was",
     "why": "He fought all night. He tells about his job, not the city's size."
    },
    {
     "t": "He saw the whole city burn, so he tells it all",
     "why": "He saw the building in front of him, not all of downtown."
    }
   ],
   "proofs": [
    {
     "t": "Our hose end would not fit it.",
     "ok": true,
     "why": "His job was to get water on the fire."
    },
    {
     "t": "More than 1,500 buildings are gone, across about 70 city blocks of downtown.",
     "why": "Those are the report's words, not the fireman's."
    },
    {
     "t": "My face stung from the heat, and my gloves froze to the hose.",
     "why": "True, but it tells how he felt, not what his job was."
    }
   ]
  },
  {
   "type": "solved",
   "say": "One fire, three points of view!",
   "stamp": "Compared!",
   "button": "A new case ▶",
   "pic": "/pics/baltimore-map-with-key.webp",
   "alt": "An old colored map of Baltimore streets around the harbor, with a key in the corner."
  },
  {
   "type": "case",
   "title": "New case: Sixty years apart",
   "pic": "/pics/bakery-bread-shelves.webp",
   "alt": "Wooden bakery shelves full of fresh loaves and rolls.",
   "text": "Account A, a man's memory, written in 1964: I was ten when Baltimore burned. Our family lived above Tatty's bakery. On Monday the fire stopped at the Jones Falls, and our bakery was saved. That Friday, Tatty baked challah for every family on our street.\n\nAccount B, a history book: The fire burned for about thirty hours. Strong winds carried the flames from block to block. On Monday, it was finally stopped at the Jones Falls.",
   "asks": [
    {
     "q": "What does the man's memory care about most?",
     "choices": [
      "His own home and street",
      "Why the fire spread so fast",
      "How long the fire burned"
     ],
     "answer": "His own home and street",
     "proof": [
      "Our family lived above Tatty's bakery.",
      "On Monday the fire stopped at the Jones Falls, and our bakery was saved.",
      "That Friday, Tatty baked challah for every family on our street."
     ],
     "pickHint": "Read Account A again, one sentence at a time. What do most of them tell about?",
     "hint": "Find a sentence that is about his family.",
     "showWhy": "He tells about his family's bakery and their street. That is his point of view: a boy who lived there.",
     "slot": "memory",
     "label": "Memory cares about:",
     "icon": "who",
     "kind": "focus from point of view",
     "twin": {
      "text": "Account A, a boy's diary: The flood came up to our porch. Abba carried my baby brother out on his shoulders. We slept at Zeidy's house that night.\n\nAccount B, a town report: The river rose six feet in two hours. About 200 homes were flooded. The water went down by Thursday.",
      "pic": "/pics/game-river-open-2.webp",
      "alt": "A brown flooded river at dawn with floating branches and a red and white buoy washed loose, a harbour town behind.",
      "q": "What does the boy's diary care about most?",
      "choices": [
       "How fast the river rose that day",
       "What happened to his own family",
       "How many homes in town got wet"
      ],
      "answer": "What happened to his own family",
      "proof": [
       "Abba carried my baby brother out on his shoulders.",
       "We slept at Zeidy's house that night.",
       "The flood came up to our porch."
      ],
      "hint": "Numbers are in the town report. What does the boy keep telling about?"
     }
    },
    {
     "q": "Which fact do both accounts share?",
     "choices": [
      "The place and the day it ended.",
      "Strong winds spread the flames.",
      "Tatty baked challah for the street."
     ],
     "answer": "The place and the day it ended.",
     "proof": [
      "On Monday the fire stopped at the Jones Falls, and our bakery was saved.",
      "On Monday, it was finally stopped at the Jones Falls."
     ],
     "proofAll": true,
     "partNote": "Yes, one account tells it. Now find it in the other one.",
     "pickHint": "Check each fact in Account A and in Account B.",
     "hint": "Find where and when the fire ended, in both accounts.",
     "showWhy": "Both say the fire stopped at the Jones Falls on Monday. There they agree.",
     "slot": "same",
     "label": "Both:",
     "icon": "glass",
     "kind": "shared fact (proofAll)",
     "twin": {
      "text": "Account A, a man's memory: I was eight when the big snow came. It was so deep that Abba could not open our door. On Tuesday the plows finally reached our street.\n\nAccount B, a history book: Three feet of snow fell in one night. Schools closed for a week. Plows reached the side streets on Tuesday.",
      "q": "Which fact do both accounts share?",
      "choices": [
       "Abba could not get the front door open.",
       "Schools stayed closed for a whole week.",
       "The day the streets were cleared."
      ],
      "answer": "The day the streets were cleared.",
      "proof": [
       "On Tuesday the plows finally reached our street.",
       "Plows reached the side streets on Tuesday."
      ],
      "proofAll": true,
      "partNote": "Yes, one account tells it. Now find it in the other one.",
      "hint": "Check each fact. Is it in Account A and also in Account B?"
     }
    },
    {
     "q": "Which account would you trust for why the fire spread so fast?",
     "choices": [
      "The history book: it tells the cause.",
      "The memory: he lived right there as a boy.",
      "Both: each one tells the day the fire stopped."
     ],
     "answer": "The history book: it tells the cause.",
     "proof": [
      "Strong winds carried the flames from block to block."
     ],
     "pickHint": "Being there is not the same as knowing why. Look for a sentence that explains what pushed the fire.",
     "hint": "Find the sentence that tells what pushed the fire along.",
     "showWhy": "The boy tells what happened to his home. The history book gathered why it happened: the wind. For the cause, trust the history book.",
     "slot": "trust",
     "label": "Trust for why:",
     "icon": "glass",
     "kind": "which account to trust (trap: being there)",
     "twin": {
      "text": "Account A, a boy's letter: The lights in our shul went out during Maariv. We finished davening by flashlight.\n\nAccount B, the power company: A tree branch fell on a wire on Elm Street. It cut the power to 400 homes for two hours.",
      "pic": "/pics/g7-essay-storm-branch.webp",
      "alt": "A father and his son look from their porch at a big branch lying across a power line and the wet sidewalk after a storm",
      "q": "Which account would you trust for why the lights went out?",
      "choices": [
       "The boy: he was right there in the shul.",
       "The power company: it found what broke.",
       "Both: each one tells that the lights went out."
      ],
      "answer": "The power company: it found what broke.",
      "proof": [
       "A tree branch fell on a wire on Elm Street."
      ],
      "hint": "Being there is not the same as knowing the cause. Which account tells what broke?"
     }
    }
   ]
  },
  {
   "type": "check",
   "title": "Three new accounts. You do it alone!",
   "unseen": true,
   "pic": "/pics/lang-sent-sefer-torah-shul.webp",
   "picAfter": true,
   "alt": "Men and boys dance with a Sefer Torah under a crown in a shul.",
   "text": "Account 1, Dovid, age 11, in his diary: I held one pole of the chuppah the whole way. My arms ached, but I did not let it dip. When we danced into shul, I cried a little.\n\nAccount 2, the shul newsletter: On Sunday, 300 people walked the Sefer Torah from the Klein home to the shul. The walk took 40 minutes.\n\nAccount 3, Mr. Klein, in a note to his children: Your Zeidy began saving for this Sefer Torah forty years ago. On Sunday we carried his Sefer Torah down our street.",
   "asks": [
    {
     "q": "What does Account 2 care about most?",
     "choices": [
      "The facts of the day for the whole shul",
      "How one boy felt during the walk",
      "Why the Klein family wanted the Sefer Torah"
     ],
     "answer": "The facts of the day for the whole shul",
     "proof": [
      "On Sunday, 300 people walked the Sefer Torah from the Klein home to the shul.",
      "The walk took 40 minutes."
     ],
     "slot": "news",
     "label": "Newsletter:",
     "icon": "what"
    },
    {
     "q": "Why does only Mr. Klein tell about Zeidy?",
     "choices": [
      "It is his own family's story, written for his children.",
      "Mr. Klein was there, and the other two were not.",
      "Zeidy was the one who held the chuppah."
     ],
     "answer": "It is his own family's story, written for his children.",
     "proof": [
      "Your Zeidy began saving for this Sefer Torah forty years ago."
     ],
     "slot": "klein",
     "label": "Mr. Klein:",
     "icon": "who"
    },
    {
     "q": "Which fact do all three tell?",
     "choices": [
      "It was brought to its new home on foot.",
      "About 300 people came.",
      "Dovid's arms ached."
     ],
     "answer": "It was brought to its new home on foot.",
     "proof": [
      "I held one pole of the chuppah the whole way.",
      "When we danced into shul, I cried a little.",
      "On Sunday, 300 people walked the Sefer Torah from the Klein home to the shul.",
      "On Sunday we carried his Sefer Torah down our street."
     ],
     "slot": "both",
     "label": "Shared:",
     "icon": "glass"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can compare many accounts of one event!",
   "pic": "/pics/core-c45-b5-ch11.webp",
   "alt": "Two boys lean over an old logbook while a bearded man watches."
  }
 ],
 "next": [
  {
   "text": "Shmuel, in a postcard home: Our bus broke down near a farm! We waited two hours, so we davened Mincha by a cow fence. Best trip ever.\n\nThe bus company: On Sunday at 1:10 p.m., Bus 12 had an engine problem on Route 30. A new bus came at 3:15 p.m.\n\nThe camp head, to parents: All 48 boys are safe and happy. They will reach camp in time for supper.",
   "pic": "/pics/lang-use-bus-chat.webp",
   "alt": "Two boys in kippahs talk and laugh on a yellow bus, with farm fields outside the window.",
   "asks": [
    {
     "q": "What does the bus company care about most?",
     "choices": [
      "What broke, and when",
      "How the boys spent the wait",
      "Whether the boys would make it to supper"
     ],
     "answer": "What broke, and when",
     "proof": [
      "On Sunday at 1:10 p.m., Bus 12 had an engine problem on Route 30.",
      "A new bus came at 3:15 p.m."
     ],
     "slot": "bus",
     "label": "Bus company:",
     "icon": "what"
    },
    {
     "q": "Yanky was on the bus too. His father is worried. Which account calms him best?",
     "choices": [
      "The camp head's note: it tells about all of them.",
      "The bus company's: it says a new bus came.",
      "Shmuel's postcard: he was on the bus and loved it."
     ],
     "answer": "The camp head's note: it tells about all of them.",
     "proof": [
      "All 48 boys are safe and happy."
     ],
     "slot": "trust",
     "label": "Trust for:",
     "icon": "glass"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0033",
   "text": "On the beach at Ocean City,\nI wrote my name in sand.\nBy evening it was gone again,\nwashed smooth by sea and land.\n\nThe wind came by and blew it,\nthe water licked it clean,\nand in the morning, not a mark\nwas left where I had been.\n\nBut on the moon, a footprint\nlies pressed in the gray dust,\njust where a boot first stepped on it,\nas still as old, cold crust.",
   "pic": "/pics/footprints-in-sand.webp",
   "alt": "A long line of footprints pressed into smooth sand.",
   "ask": {
    "q": "What does stanza 2 add to stanza 1?",
    "choices": [
     "Which beach it is, and where it is",
     "How the name got wiped away",
     "What the moon looks like up close"
    ],
    "answer": "How the name got wiped away",
    "proof": [
     "The wind came by and blew it,",
     "the water licked it clean,"
    ],
    "pickHint": "Stanza 1 says the name was gone. Does stanza 2 tell you how?",
    "hint": "Find the lines in stanza 2 about the wind and the water.",
    "showWhy": "Stanza 1 says the name was gone by evening. Stanza 2 tells how: wind and water.",
    "slot": "s2",
    "label": "Stanza 2:",
    "icon": "what",
    "kind": "what a stanza adds",
    "twin": {
     "text": "I built a tower out of blocks,\nas tall as I could reach.\n\nMy brother bumped it with his arm,\nand down came every piece.",
     "pic": "/pics/core-math-ops0405-today.webp",
     "alt": "Boys watch a friend build a tower of colored blocks in matching groups",
     "q": "What does stanza 2 add to stanza 1?",
     "choices": [
      "How the tower fell",
      "How tall the tower was",
      "Who built the tower"
     ],
     "answer": "How the tower fell",
     "proof": [
      "My brother bumped it with his arm,",
      "and down came every piece."
     ],
     "hint": "What happens to the tower in stanza 2?"
    }
   }
  },
  {
   "from": "T-0026",
   "text": "From the lighthouse window, I could see only rain and black water. Then I saw it: a tiny green dot, far out. Nobody had told us there was a boat out there. My heart was pounding so hard I could hear it. I made myself think, one step at a time, like a chess game. Which way was the green dot moving?",
   "pic": "/pics/core-c45-cast-binyamin.webp",
   "alt": "Binyamin Yusupov, a boy in a kippah and a green jacket, holding a small chessboard.",
   "ask": {
    "q": "\"I could see only rain and black water.\" What makes him tell it this way?",
    "choices": [
     "Where he is",
     "What he knows",
     "How he feels"
    ],
    "answer": "Where he is",
    "proof": [
     "From the lighthouse window"
    ],
    "pickHint": "Is it about where he stands, what he was told, or how he feels?",
    "hint": "Find where Binyamin is standing.",
    "slot": "spot",
    "label": "Where he is",
    "icon": "where",
    "kind": "spot",
    "twin": {
     "text": "From the back row of the hall, I could see only the tops of hats. Somewhere up front, the chazzan began to sing. I wished I had come early.",
     "q": "\"I could see only the tops of hats.\" What makes him tell it this way?",
     "choices": [
      "Where he is",
      "What he knows",
      "How he feels"
     ],
     "answer": "Where he is",
     "proof": [
      "From the back row of the hall"
     ],
     "hint": "Read the first words of the story. What can he see from there?"
    }
   }
  },
  {
   "from": "T-0019",
   "text": "Ari was the quietest boy in the class. He knew the answers, but he never said them out loud.\n\nLevi was the opposite. He talked all the time, but when a Mishnah got hard, he closed his book and gave up.\n\nThe rebbe made them chavrusos. Every day Ari sat with Levi and went over the hard part again, slowly. And every day Levi said, \"Ari, you're right! Say it to the rebbe!\"\n\nBy Chanukah, Levi finished the whole perek without giving up once. And Ari raised his hand and said the answer for the whole class.",
   "pic": "/pics/berachos-first-mishnah.webp",
   "alt": "The first Mishnah of Maseches Berachos in a printed Gemara, with a big word at the top.",
   "ask": {
    "q": "How were the two boys different at the start?",
    "choices": [
     "Levi was quiet; Ari talked all the time",
     "Ari was quiet; Levi talked, then quit",
     "Both boys gave up fast"
    ],
    "answer": "Ari was quiet; Levi talked, then quit",
    "proof": [
     [
      "Ari was the quietest boy in the class.",
      "he never said them out loud"
     ],
     [
      "he closed his book and gave up"
     ]
    ],
    "pickHint": "Read the first two paragraphs. One for each boy.",
    "hint": "Find what Ari never did, and what Levi did when it got hard.",
    "proofAll": true,
    "partNote": "Now find the other boy.",
    "slot": "diff",
    "label": "Before",
    "icon": "who",
    "twin": {
     "text": "Yisroel always finished his work early and then sat bored. Nosson worked hard but never finished on time. The teacher sat them together for the science unit.",
     "q": "How were Yisroel and Nosson different at the start?",
     "choices": [
      "Yisroel was fast but had nothing to do; Nosson tried but ran out of time",
      "Nosson was fast but had nothing to do; Yisroel ran out of time",
      "Both boys finished early and then sat bored"
     ],
     "answer": "Yisroel was fast but had nothing to do; Nosson tried but ran out of time",
     "proof": [
      "Yisroel always finished his work early and then sat bored.",
      "Nosson worked hard but never finished on time."
     ],
     "proofAll": true,
     "partNote": "Now find the other boy.",
     "hint": "Read one sentence about each boy. What was each one like?"
    }
   }
  }
 ]
}));
