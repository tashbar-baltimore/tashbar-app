/* v2/app/reading/t0039.js: Reading Grade 4, Review Room T-0039 (version 5) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0039.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0039.L04', game: { game: 'word-tower', skill: 'RDG.RR0039.L04' } }, {
 "id": "rd-t0039",
 "rr": "T-0039",
 "version": 5,
 "skill": "I can compare a firsthand and a secondhand account of one event: what each one focuses on, what only one tells, and what both tell, and prove it with the words.",
 "builds": [
  "READ.COMP.L05.22 Firsthand or Secondhand? (was the writer there?)",
  "G3 T-0038 Two Texts, One Owl (what both tell, what only one tells)"
 ],
 "grade": "4",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/first-airplane-flight-1903.webp",
   "alt": "An old black and white photo of the first airplane in the air over sand, with a man running beside it.",
   "title": "Two Accounts, One Flight",
   "say": "One man flew the first airplane. One writer told about it long after. Read both accounts. Put them together, and you see the whole day.",
   "button": "Open Account 1"
  },
  {
   "type": "tip",
   "say": "How to compare two accounts of one event",
   "rows": [
    {
     "slot": "who",
     "say": "Firsthand: the writer was there. Look for what he felt, saw and heard up close."
    },
    {
     "slot": "what",
     "say": "Secondhand: the writer learned it later. Look for numbers, records and what came after."
    },
    {
     "slot": "glass",
     "say": "Both: find a fact in one account, then look for it in the other. Twelve can be written 12."
    },
    {
     "slot": "when",
     "say": "Different is not wrong. Each writer tells what he could know best."
    }
   ],
   "button": "Show me",
   "pic": "/pics/t2c-glasses-on-old-books.webp",
   "alt": "A pair of reading glasses and a glasses case on a stack of old books."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 3",
   "pic": "/pics/american-robin.webp",
   "alt": "An American robin with an orange breast sitting on a branch with red berries.",
   "picAfter": true,
   "text": "Text 1: Robins eat worms. They pull them out of the grass.\n\nText 2: In the spring, robins build nests. They make them from grass and mud.",
   "ask": {
    "q": "What is Text 2 mostly about?",
    "choices": [
     "What robins like to eat",
     "How robins pull worms from the grass",
     "The home a robin puts together"
    ],
    "answer": "The home a robin puts together",
    "proof": [
     "In the spring, robins build nests.",
     "They make them from grass and mud."
    ],
    "pickHint": "Two choices are about Text 1. Read Text 2 again.",
    "hint": "Read Text 2 only. What do both of its sentences tell about?",
    "showWhy": "Text 2 tells how robins build nests from grass and mud.",
    "kind": "review: the main point of each of two texts on one topic (Grade 3)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/read-comp-snow-day-diary.webp",
   "alt": "On a snow day a boy writes in his diary at the kitchen table while his father shovels snow outside.",
   "text": "Account 1, by Shmuel: I woke up and the whole street was white. I ran outside in my pajamas, and the cold snow stung my feet. No school today!\n\nAccount 2, from the news: On Tuesday, 14 inches of snow fell on Baltimore. All the schools in the city were closed.",
   "say": "Watch me compare two accounts of one snow day.",
   "demo": [
    {
     "say": "Only firsthand: how it felt. Shmuel was there, and the snow stung his feet.",
     "mark": "the cold snow stung my feet."
    },
    {
     "say": "Only secondhand: a number from the records, 14 inches.",
     "mark": "14 inches of snow fell"
    },
    {
     "say": "Both: there was no school. Account 1 says it one way, Account 2 another.",
     "mark": "No school today!|All the schools in the city were closed."
    },
    {
     "say": "Focus: Shmuel tells it from the inside. The news steps back and tells the whole city. Now you try, with the first airplane!",
     "mark": "I woke up|Baltimore."
    }
   ]
  },
  {
   "type": "page",
   "pic": "/pics/t2c-windy-sand-dunes-grass.webp",
   "alt": "Sand dunes with tall grass bent by the wind under a cloudy sky.",
   "text": "Account 1: An imagined diary page. Its words are made up for this lesson, told the way Orville Wright might have told them. The facts in it are real.\n\nThursday, December 17, 1903. A cold wind blew hard all morning, and ice covered the puddles near our camp. Wilbur and I waited, hoping the wind would calm down. It did not, so we decided to try anyway.",
   "ask": {
    "q": "Is Account 1 told firsthand or secondhand?",
    "choices": [
     "Firsthand: Wilbur told it to the writer.",
     "Firsthand: it is told by someone who was there.",
     "Secondhand: it is told by someone who heard about it."
    ],
    "answer": "Firsthand: it is told by someone who was there.",
    "proof": [
     "Wilbur and I waited",
     "ice covered the puddles near our camp",
     "so we decided to try anyway"
    ],
    "pickHint": "Who is the “I”? Was he at the camp that morning?",
    "hint": "Tap the words that show the writer was at the camp.",
    "twin": {
     "text": "I held the rope tight while our sukkah walls went up. Tatty hammered the last board into place. My arms ached, but I did not let go.",
     "q": "Is this account told firsthand or secondhand?",
     "choices": [
      "Firsthand: Tatty told the writer about it.",
      "Secondhand: it was written long after, by someone else.",
      "Firsthand: the writer was there."
     ],
     "answer": "Firsthand: the writer was there.",
     "proof": [
      "I held the rope tight while our sukkah walls went up.",
      "My arms ached, but I did not let go."
     ],
     "hint": "Who is the “I”? Look for what he did with his own hands."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/first-airplane-flight-1903.webp",
   "alt": "An old black and white photo of the first airplane in the air over sand, with a man running beside it.",
   "text": "It was my turn to fly. I lay down on the lower wing, and my heart was pounding. The engine roared and shook. Wilbur ran beside the wing to hold it level. Then the bumping stopped. I was flying! Cold air rushed past my face. The machine bobbed up and down, and it was hard to keep it steady. Twelve seconds later, I came down on the sand. My hands are so cold that I can hardly write.",
   "ask": {
    "q": "What does Account 1 focus on?",
    "choices": [
     "How Wilbur ran beside the wing",
     "How it felt to fly the plane",
     "How long the flight lasted, in seconds"
    ],
    "answer": "How it felt to fly the plane",
    "proof": [
     "my heart was pounding",
     "Cold air rushed past my face",
     "My hands are so cold that I can hardly write.",
     "it was hard to keep it steady",
     "I was flying!"
    ],
    "pickHint": "Read what Orville tells about his heart, his face and his hands.",
    "hint": "Tap a feeling or a sight from inside the plane.",
    "slot": "first",
    "fill": "How it felt",
    "twin": {
     "text": "Account 1, by Gavriel: The ice on the pond was so smooth that my skates flew. Wind stung my cheeks, and I laughed out loud. When I fell, the cold went right through my pants.",
     "q": "What does Account 1 focus on?",
     "choices": [
      "Why he fell on the ice",
      "How cold the wind was, in degrees",
      "What skating felt like to him"
     ],
     "answer": "What skating felt like to him",
     "proof": [
      "Wind stung my cheeks, and I laughed out loud.",
      "When I fell, the cold went right through my pants.",
      "The ice on the pond was so smooth that my skates flew."
     ],
     "hint": "Look at what he felt on his cheeks and his body. What kind of facts are those?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/wright-flyer-1903-kitty-hawk.webp",
   "alt": "An old black and white photo of an early airplane lifting off over sand.",
   "text": "Account 1 said: \"Twelve seconds later, I came down on the sand.\"\n\nAccount 2: From a history book, written long after.\n\nOn December 17, 1903, near Kitty Hawk, North Carolina, Orville Wright made the first flight in an airplane with an engine. It lasted 12 seconds and covered 120 feet. The wind that day blew at more than 20 miles an hour. The brothers took turns and made four flights.",
   "ask": {
    "q": "Which fact is in BOTH accounts?",
    "choices": [
     "The wind blew at more than 20 miles an hour.",
     "The first flight lasted twelve seconds.",
     "The brothers made four flights."
    ],
    "answer": "The first flight lasted twelve seconds.",
    "proof": [
     [
      "Twelve seconds later, I came down on the sand."
     ],
     [
      "It lasted 12 seconds"
     ]
    ],
    "pickHint": "Check each fact in Account 1 too. Twelve can be written 12.",
    "hint": "Find how long the flight lasted in each account.",
    "slot": "both",
    "fill": "12-second flight",
    "twin": {
     "text": "Account 1, by Refoel: Our bus left at eight. After three long hours, we saw the ocean at last!\n\nAccount 2, from the school letter: The Grade 4 trip to the beach left at 8:00. The ride took 3 hours.",
     "q": "Which fact is in BOTH accounts?",
     "choices": [
      "Refoel was glad to see the ocean.",
      "The trip was for the Grade 4 boys.",
      "They rode for three hours."
     ],
     "answer": "They rode for three hours.",
     "proof": [
      [
       "After three long hours"
      ],
      [
       "The ride took 3 hours."
      ]
     ],
     "hint": "Check each fact in both accounts. A number can be written as a word.",
     "proofAll": true,
     "partNote": "Good. Now find it in the other account."
    },
    "proofAll": true,
    "partNote": "Good. Now find the same fact in the other account."
   }
  },
  {
   "type": "page",
   "pic": "/pics/old-telegraph-key-board.webp",
   "alt": "An old brass telegraph key on a dark wooden base.",
   "text": "The longest, by Wilbur, lasted 59 seconds and covered 852 feet. After the flights, the brothers walked to the weather station in Kitty Hawk and sent a telegram home to their father in Dayton, Ohio. At first, few people believed the news. Today, the Flyer hangs in a museum in Washington, D.C.",
   "ask": {
    "q": "What does only Account 2 tell?",
    "choices": [
     "That Orville's heart was pounding",
     "What came after, even today",
     "How cold Orville's hands were"
    ],
    "answer": "What came after, even today",
    "proof": [
     "sent a telegram home",
     "Today, the Flyer hangs in a museum",
     "At first, few people believed the news.",
     "The longest, by Wilbur, lasted 59 seconds"
    ],
    "pickHint": "Orville wrote his diary that same day. What could only a later writer know?",
    "hint": "Look for facts a writer could only learn later. Tap one.",
    "slot": "second",
    "fill": "Numbers and what came after",
    "twin": {
     "text": "Account 1, by Ari: I pulled the challah from the oven. It smelled so good that my brother ran in.\n\nAccount 2, from the bake sale flyer: Grade 4 baked 30 challahs for the sale. They raised $240 for the food pantry.",
     "q": "What does only Account 2 tell?",
     "choices": [
      "How good the challah smelled",
      "That his brother ran into the kitchen",
      "What the sale earned"
     ],
     "answer": "What the sale earned",
     "proof": [
      "They raised $240 for the food pantry."
     ],
     "hint": "Ari was busy baking. What could only someone with the numbers know?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/first-airplane-flight-1903.webp",
   "alt": "The first airplane in the air over sand, with a man running beside it.",
   "text": "Account 1 says: “Twelve seconds later, I came down on the sand.”\n\nAccount 2 says: “The wind that day blew at more than 20 miles an hour.”\n\nEli says: “Account 1 never tells the wind speed. Account 2 never tells about the icy puddles. So one of them must be wrong.”",
   "ask": {
    "q": "Is Eli right?",
    "choices": [
     "No. Both accounts tell the wind speed.",
     "No. Each tells what its writer could know.",
     "Yes. Two true accounts must tell the same facts."
    ],
    "answer": "No. Each tells what its writer could know.",
    "proof": [
     "I came down on the sand",
     "more than 20 miles an hour"
    ],
    "pickHint": "Different is not the same as wrong. Who could know each fact best?",
    "hint": "Tap what Orville felt under him, then the number from the records.",
    "proofAll": true,
    "partNote": "Yes: Orville tells what he lived through. Now tap what the history writer could look up.",
    "slot": "focus",
    "fill": "Different, not wrong",
    "twin": {
     "text": "Account 1, by Yossi: The storm woke me up. Thunder shook my window, and I hid under my blanket.\n\nAccount 2, from the news: The storm brought 2 inches of rain. Winds reached 40 miles an hour.\n\nChaim says: “Account 2 never tells about thunder. So Account 2 must be wrong.”",
     "q": "Is Chaim right?",
     "choices": [
      "Yes. Both accounts must tell about the thunder.",
      "No. The news tells about the thunder too.",
      "No. They tell different parts of one storm."
     ],
     "answer": "No. They tell different parts of one storm.",
     "proof": [
      [
       "Thunder shook my window, and I hid under my blanket."
      ],
      [
       "The storm brought 2 inches of rain.",
       "Winds reached 40 miles an hour."
      ]
     ],
     "proofAll": true,
     "partNote": "Yes: Yossi tells what he lived through. Now tap a fact from the news.",
     "hint": "Different is not wrong. Find what each writer could know best."
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/first-airplane-flight-1903.webp",
   "alt": "An old black and white photo of the first airplane in the air over sand, with a man running beside it.",
   "q": "What can only Account 1 tell you? Say it with proof.",
   "answers": [
    {
     "t": "What the flight felt like from inside",
     "ok": true
    },
    {
     "t": "How long the longest flight lasted",
     "why": "Account 2 tells that: 59 seconds, by Wilbur."
    },
    {
     "t": "How fast the wind blew, in miles an hour",
     "why": "That number is in Account 2, from the records."
    }
   ],
   "proofs": [
    {
     "t": "Cold air rushed past my face.",
     "ok": true,
     "why": "Only the one flying could feel that."
    },
    {
     "t": "It lasted 12 seconds and covered 120 feet.",
     "why": "Account 2 gives the distance from the records. That is a fact, not a feeling."
    },
    {
     "t": "Today, the Flyer hangs in a museum in Washington, D.C.",
     "why": "Account 2 tells that, long after."
    }
   ]
  },
  {
   "type": "solved",
   "say": "The whole day, from two sides!",
   "stamp": "Compared!",
   "button": "Two new accounts ▶",
   "pic": "/pics/wright-flyer-1903-kitty-hawk.webp",
   "alt": "An old black and white photo of an early airplane lifting off over sand."
  },
  {
   "type": "case",
   "title": "New: The Glider Contest",
   "pic": "/pics/paper-airplane-on-gravel.webp",
   "alt": "A folded paper airplane resting on the ground.",
   "text": "Account 1: By Binyamin Yusupov, who flew a glider that day.\n\nOn Tuesday, our class held a glider contest in the park. When Mr. Halpern called my name, my hands were shaking. My glider landed near the big oak tree. Then Dovid's glider sailed all the way to the fence. Dovid won!\n\nAccount 2: By Nosson Abergel, for the Glen Avenue News.\n\nI was home sick, so my classmates told me about the contest. Twenty boys flew balsa gliders. Dovid Lerner won. His glider flew 64 feet.",
   "asks": [
    {
     "q": "Which account tells that Binyamin's hands were shaking?",
     "choices": [
      "Both accounts",
      "Only the firsthand account",
      "Only the secondhand account"
     ],
     "answer": "Only the firsthand account",
     "proof": [
      "my hands were shaking"
     ],
     "pickHint": "Who could feel Binyamin's hands? Search Account 1, then Account 2.",
     "hint": "Find his hands in Account 1. Are they in Account 2?",
     "slot": "first",
     "label": "Only firsthand",
     "icon": "who",
     "twin": {
      "text": "Account 1, by Meir: Our team won the spelling bee! My knees shook when I spelled the last word.\n\nAccount 2, from the school news: The Grade 4 team won the spelling bee on Thursday. They spelled 25 words in a row.",
      "q": "Which account tells that Meir's knees shook?",
      "choices": [
       "Only the secondhand account",
       "Both accounts",
       "Only the firsthand account"
      ],
      "answer": "Only the firsthand account",
      "proof": [
       "My knees shook when I spelled the last word."
      ],
      "hint": "Who could feel Meir's knees? Look in each account."
     }
    },
    {
     "q": "Which account tells how far the gliders flew, in feet?",
     "choices": [
      "Both accounts",
      "Only the secondhand account",
      "Only the firsthand account"
     ],
     "answer": "Only the secondhand account",
     "proof": [
      "His glider flew 64 feet"
     ],
     "pickHint": "Look in each account for a number with feet.",
     "hint": "Find the number of feet.",
     "slot": "second",
     "label": "Only secondhand",
     "icon": "what",
     "twin": {
      "text": "Account 1, by Zevi: We picked apples all morning. My basket got so heavy that I had to drag it.\n\nAccount 2, from the class letter: Our class picked 300 apples at Hill Farm. The apples went into pies for Shabbos.",
      "q": "Which account tells how many apples they picked?",
      "choices": [
       "Only the firsthand account",
       "Both accounts",
       "Only the secondhand account"
      ],
      "answer": "Only the secondhand account",
      "proof": [
       "Our class picked 300 apples at Hill Farm."
      ],
      "hint": "Look in each account for a number."
     }
    },
    {
     "q": "Which fact is in BOTH accounts?",
     "choices": [
      "Dovid's glider flew 64 feet.",
      "Dovid won the contest.",
      "Binyamin's hands were shaking."
     ],
     "answer": "Dovid won the contest.",
     "proof": [
      "Dovid won!",
      "Dovid Lerner won."
     ],
     "pickHint": "Check each fact in Account 1 AND in Account 2.",
     "hint": "Tap who won in Account 1, then in Account 2.",
     "proofAll": true,
     "partNote": "Yes, Account 1 tells it. Now find it in Account 2.",
     "slot": "both",
     "label": "Both",
     "icon": "glass",
     "twin": {
      "text": "Account 1, by Dov: The lights went out during supper. We ate by candlelight, and it felt like an adventure.\n\nAccount 2, from the news: On Sunday, the power went out on 30 streets. It came back after two hours.",
      "q": "Which fact is in BOTH accounts?",
      "choices": [
       "Dov's family ate by candlelight.",
       "The power was out for two hours.",
       "There was no electricity for a while."
      ],
      "answer": "There was no electricity for a while.",
      "proof": [
       [
        "The lights went out during supper."
       ],
       [
        "On Sunday, the power went out on 30 streets."
       ]
      ],
      "proofAll": true,
      "partNote": "Yes, Account 1 tells it. Now find it in Account 2.",
      "hint": "Check each fact in Account 1 AND in Account 2."
     }
    },
    {
     "q": "What does Account 1 mostly tell about?",
     "choices": [
      "How far each glider flew, in feet, and why",
      "What the contest felt like to Binyamin",
      "Who won the contest, and how he won"
     ],
     "answer": "What the contest felt like to Binyamin",
     "proof": [
      "When Mr. Halpern called my name, my hands were shaking.",
      "My glider landed near the big oak tree."
     ],
     "pickHint": "Is Account 1 mostly numbers, or what Binyamin felt and saw?",
     "hint": "Find what Binyamin tells about his own hands and his own glider.",
     "slot": "focus",
     "label": "Focus",
     "icon": "when",
     "twin": {
      "text": "Account 1, by Eli: When our turn came, my stomach flipped. I held the rope with both hands.\n\nAccount 2, from the camp news: Our camp's tug-of-war had 12 teams. The red team won in 3 pulls.",
      "q": "What does Account 1 mostly tell about?",
      "choices": [
       "How many teams played",
       "How Eli felt when his turn came",
       "Which team won"
      ],
      "answer": "How Eli felt when his turn came",
      "proof": [
       "When our turn came, my stomach flipped."
      ],
      "hint": "Is Account 1 mostly numbers, or what Eli felt?"
     }
    }
   ]
  },
  {
   "type": "twins"
  },
  {
   "type": "check",
   "title": "Two more accounts. You do it alone!",
   "pic": "/pics/read-lit-siyum-balcony.webp",
   "alt": "Two boys watch a siyum from a high balcony.",
   "picAfter": true,
   "unseen": true,
   "text": "Account 1: By Avrumi Katz, who was there.\n\nLast night our class finished Masechta Berachos. When Rebbe read the last line, my voice shook. Then everyone jumped up to dance. We danced until the clock struck nine. My feet hurt, but I didn't care.\n\nAccount 2: From the yeshiva newsletter.\n\nOn Monday night, the fifth grade made a siyum on Masechta Berachos. More than 40 fathers came. The boys sang and danced until nine o'clock.",
   "asks": [
    {
     "q": "Which account shares the writer's own feelings?",
     "choices": [
      "Both accounts",
      "Only the firsthand account",
      "Only the secondhand account"
     ],
     "answer": "Only the firsthand account",
     "proof": [
      "my feet hurt",
      "my voice shook"
     ],
     "slot": "first",
     "label": "Only firsthand",
     "icon": "who"
    },
    {
     "q": "Which account tells how many fathers came?",
     "choices": [
      "Only the firsthand account",
      "Both accounts",
      "Only the secondhand account"
     ],
     "answer": "Only the secondhand account",
     "proof": [
      "More than 40 fathers came"
     ],
     "slot": "second",
     "label": "Only secondhand",
     "icon": "what"
    },
    {
     "q": "Which fact is in BOTH accounts?",
     "choices": [
      "Avrumi's voice shook.",
      "The boys danced after the siyum.",
      "More than 40 fathers came."
     ],
     "answer": "The boys danced after the siyum.",
     "proof": [
      [
       "everyone jumped up to dance",
       "We danced until the clock struck nine."
      ],
      [
       "sang and danced"
      ]
     ],
     "slot": "both",
     "label": "Both",
     "icon": "glass",
     "proofAll": true,
     "partNote": "Good. Now find it in the other account."
    },
    {
     "q": "What does Account 1 mostly tell about?",
     "choices": [
      "How many fathers came to the siyum",
      "Which masechta the class finished",
      "How the siyum felt to Avrumi"
     ],
     "answer": "How the siyum felt to Avrumi",
     "proof": [
      "my voice shook",
      "My feet hurt, but I didn't care."
     ],
     "slot": "focus",
     "label": "Focus",
     "icon": "when"
    },
    {
     "q": "What do both accounts say about when the dancing ended?",
     "choices": [
      "It ended as soon as Rebbe read the last line.",
      "It ended at nine o'clock.",
      "It ended when the fathers went home."
     ],
     "answer": "It ended at nine o'clock.",
     "proofAll": true,
     "partNote": "Yes, Account 1 tells it. Now find it in Account 2.",
     "proof": [
      [
       "We danced until the clock struck nine."
      ],
      [
       "The boys sang and danced until nine o'clock."
      ]
     ],
     "slot": "both",
     "label": "Both",
     "icon": "glass"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can compare a firsthand and a secondhand account!",
   "pic": "/pics/core-c45-u51-opener.webp",
   "alt": "Two boys of the crew kneel in an attic and unfold an old map from a trunk."
  }
 ],
 "next": [
  {
   "text": "Account 1: By Nosson, in Grade 4.\n\nThe bell rang so loud that I dropped my pencil. We lined up fast and walked outside without talking. It was cold, and I wished I had my coat.\n\nAccount 2: A note from the principal.\n\nOn Wednesday at 10:15, the school held a fire drill. All the boys walked outside in 2 minutes and 40 seconds, faster than last time.",
   "pic": "/pics/round-wall-clock-white.webp",
   "alt": "A round white wall clock.",
   "asks": [
    {
     "q": "Which account tells how cold it was?",
     "choices": [
      "Only the secondhand account",
      "Both accounts",
      "Only the firsthand account"
     ],
     "answer": "Only the firsthand account",
     "proof": [
      "It was cold"
     ],
     "slot": "first",
     "label": "Only firsthand",
     "icon": "who"
    },
    {
     "q": "Which account tells how long it took?",
     "choices": [
      "Both accounts",
      "Only the secondhand account",
      "Only the firsthand account"
     ],
     "answer": "Only the secondhand account",
     "proof": [
      "2 minutes and 40 seconds"
     ],
     "slot": "second",
     "label": "Only secondhand",
     "icon": "what"
    },
    {
     "q": "Which fact is in BOTH accounts?",
     "choices": [
      "Nosson dropped his pencil.",
      "It was faster than last time.",
      "Everyone went out of the building."
     ],
     "answer": "Everyone went out of the building.",
     "proof": [
      [
       "We lined up fast and walked outside"
      ],
      [
       "All the boys walked outside"
      ]
     ],
     "slot": "both",
     "label": "Both",
     "icon": "glass",
     "proofAll": true,
     "partNote": "Good. Now find it in the other account."
    },
    {
     "q": "What does Account 2 mostly tell about?",
     "choices": [
      "How loud the bell was and how fast they lined up",
      "How cold the boys felt when they stood outside",
      "The time and speed of the drill"
     ],
     "answer": "The time and speed of the drill",
     "proof": [
      "the school held a fire drill.",
      "All the boys walked outside in 2 minutes and 40 seconds, faster than last time."
     ],
     "slot": "focus",
     "label": "Focus",
     "icon": "when"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0032",
   "text": "Walk across soft sand, and your feet sink with every step. Each step takes extra work. A camel's foot has two toes and a wide, thick pad underneath. When the camel steps down, the pad spreads out flat, like a snowshoe. The pad is tough and leathery, so hot sand does not burn it. A camel can walk on sand all day and hardly sink at all.",
   "pic": "/pics/camel-head-closeup.webp",
   "alt": "The head of a camel, close up, with long eyelashes.",
   "ask": {
    "q": "How is this paragraph built?",
    "choices": [
     "Problem and solution: soft sand, and the camel's foot",
     "Time order: a camel's walk across the sand from morning to night",
     "Compare: a camel's foot and a snowshoe"
    ],
    "answer": "Problem and solution: soft sand, and the camel's foot",
    "proof": [
     [
      "your feet sink with every step.",
      "Each step takes extra work."
     ],
     [
      "A camel's foot has two toes and a wide, thick pad underneath.",
      "the pad spreads out flat, like a snowshoe.",
      "A camel can walk on sand all day and hardly sink at all."
     ]
    ],
    "pickHint": "Something is hard here. What is it, and what helps?",
    "hint": "First find what is hard about sand. Then find what the camel has for it.",
    "slot": "plan",
    "label": "Plan:",
    "icon": "where",
    "kind": "structure: problem and solution",
    "twin": {
     "text": "Ice on the sidewalk makes people slip and fall. So in winter, Reb Zalman spreads salt on the path to his store. The salt melts the ice.",
     "q": "How is this paragraph built?",
     "choices": [
      "Problem and solution: slippery ice, and what fixes it",
      "Time order: Reb Zalman's day at the store",
      "Compare: salt and ice"
     ],
     "answer": "Problem and solution: slippery ice, and what fixes it",
     "proof": [
      "Ice on the sidewalk makes people slip and fall.",
      [
       "The salt melts the ice.",
       "So in winter, Reb Zalman spreads salt on the path to his store."
      ]
     ],
     "hint": "First find what is hard. Then find what helps.",
     "proofAll": true,
     "partNote": "Yes, that is the problem. Now find the fix."
    },
    "proofAll": true,
    "partNote": "Yes, that is the problem. Now find the fix."
   }
  },
  {
   "from": "T-0025",
   "text": "I had not slept all night. The ranger let me stand behind her and watch the screen. At first it was all gray. Then the fog thinned, and I saw it: a long white line with two short lines at one end. An arrow! Two tiny people jumped up and down next to it. I wondered if they were cold. I wondered if they were scared. I could not tell from up there. But I knew one thing for sure: those were my friends.",
   "pic": "/pics/core-c45-cast-dovid.webp",
   "alt": "Dovid Lerner, a boy in a kippah, standing and smiling.",
   "ask": {
    "q": "Who is telling this?",
    "choices": [
     "Dovid: first person",
     "An outside teller: third person",
     "The ranger: third person"
    ],
    "answer": "Dovid: first person",
    "proof": [
     "I had not slept all night",
     "those were my friends",
     "The ranger let me stand behind her",
     "I saw it",
     "I wondered if they were cold.",
     "I wondered if they were scared.",
     "I could not tell from up there.",
     "But I knew one thing for sure"
    ],
    "pickHint": "Who stands behind the ranger? Who says I?",
    "hint": "Find a line where the teller says I or my.",
    "slot": "teller",
    "label": "Teller?",
    "icon": "who",
    "kind": "first person",
    "twin": {
     "text": "I held the flashlight while Zeidy fixed the sink. My arm got tired, but I did not drop it. Zeidy winked at me when the drip stopped.",
     "q": "Who is telling this?",
     "choices": [
      "The boy with the flashlight: first person",
      "An outside teller: third person",
      "Zeidy, who fixed the sink: first person"
     ],
     "answer": "The boy with the flashlight: first person",
     "proof": [
      "I held the flashlight while Zeidy fixed the sink.",
      "My arm got tired, but I did not drop it.",
      "Zeidy winked at me when the drip stopped."
     ],
     "hint": "Find the words the teller uses about himself. Then ask who is holding the light."
    }
   }
  },
  {
   "from": "T-0018",
   "text": "Rabbi Feldman gave each table fifty paper cups. \"The tallest tower wins,\" he said.\n\nShmuel's tower fell at ten cups. He started again from the bottom. It fell at twenty. Most boys gave up and went to get a drink. Shmuel started again from the bottom, slower this time.\n\nAt the last cup, his hand shook. The whole class held its breath. The tower stood.\n\nShmuel looked around. Moshe's table had only a pile of cups. \"Come,\" said Shmuel. \"I'll show you how I do the bottom.\"",
   "pic": "/pics/read-comp-cup-tower.webp",
   "alt": "In a classroom a boy carefully adds the top paper cup to a tall tower of cups; his classmates watch, amazed.",
   "ask": {
    "q": "What does Shmuel do each time his tower falls?",
    "choices": [
     "He builds it up once more",
     "He gives up and gets a drink like most boys",
     "He stops at twenty cups"
    ],
    "answer": "He builds it up once more",
    "proof": [
     "He started again from the bottom.",
     "Shmuel started again from the bottom, slower this time."
    ],
    "pickHint": "Read what Shmuel does after it falls. What do most boys do?",
    "hint": "Find what Shmuel does after the tower falls.",
    "slot": "does",
    "label": "Does",
    "icon": "what",
    "twin": {
     "text": "Avi's kite crashed in the wind. He fixed the stick and ran again. It crashed again. He tied the string tighter and tried once more.",
     "q": "What does Avi do each time his kite crashes?",
     "choices": [
      "He mends it and keeps going",
      "He gives up and goes home",
      "He asks for a new kite"
     ],
     "answer": "He mends it and keeps going",
     "proof": [
      "He fixed the stick and ran again.",
      "He tied the string tighter and tried once more."
     ],
     "hint": "Find what Avi does right after each crash."
    }
   }
  }
 ]
}));
