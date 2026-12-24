/* v2/app/reading/t0044.js: Reading Grade 2, Review Room T-0044 (version 6) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0044.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0044.L02', game: { game: 'word-tower', skill: 'RDG.RR0044.L02' } }, {
 "id": "rd-t0044",
 "rr": "T-0044",
 "version": 6,
 "skill": "I can use clues in the sentence, and the sentences around it, to find what a word means, and prove it with the clue words.",
 "builds": [
  "READ.VOC.L03.03 Two Words, One Word (the step before on the 1.0 path)",
  "T-0001 Who, What, Where, When (finding proof in a Grade 2 book)"
 ],
 "grade": "2",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/g2-camp-cover.webp",
   "alt": "Shmuli, Eli and Dov lie in a glowing orange tent at dusk holding cupcakes, with a lantern hanging above, fireflies in the garden and Hop at the tent door.",
   "title": "What does the word mean?",
   "say": "Don't know a word? The words next to it can tell you. Read and find out.",
   "button": "Open the book"
  },
  {
   "type": "tip",
   "say": "How to find what a word means",
   "rows": [
    {
     "slot": "what",
     "say": "Stuck on a word? Do not skip it. Read the whole sentence, and the one next to it."
    },
    {
     "slot": "glass",
     "say": "Find the clue: words that say the same thing. Or the word but: the next part is the opposite."
    },
    {
     "slot": "who",
     "say": "Guess what it means. Put your guess in the sentence. Does it fit?"
    },
    {
     "slot": "what",
     "say": "A sound word is a clue. Thump, bang and flop tell what happened."
    },
    {
     "slot": "who",
     "say": "A saying can have a clue too, like “no matter what.”"
    }
   ],
   "button": "Show me",
   "pic": "/pics/jigsaw-puzzle-pieces-pile.webp",
   "alt": "Many jigsaw puzzle pieces spread out on a table."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 1",
   "pic": "/pics/g1-cake-p8.webp",
   "alt": "Zeidy holds up a plate with a piece of the flat cake while he, Shmuli and Abba laugh, with Hop sitting in a flour sack.",
   "picAfter": true,
   "text": "Zeidy held up the flat cake. “Ha, ha!” They all giggled.",
   "ask": {
    "q": "They all giggled. What does giggle mean?",
    "choices": [
     "laugh a little",
     "be mad about the cake",
     "shout a little"
    ],
    "answer": "laugh a little",
    "proof": [
     "“Ha, ha!”"
    ],
    "pickHint": "Look for a sound in the text. What sound do they make?",
    "hint": "Find the sound word. What do you do when you make that sound?",
    "showWhy": "Ha, ha is the sound of a laugh. So giggle means laugh a little.",
    "kind": "review (Grade 1): a clue in the sentence"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/t2c-kosel-stones-sunlit.webp",
   "alt": "Huge old stones of the Kosel in bright sun, with small plants growing between them.",
   "text": "The Kosel stones are ancient. They are very, very old. The sun was blazing. But the stones felt cool.",
   "say": "Watch me find what two hard words mean.",
   "demo": [
    {
     "say": "Ancient? I do not skip it. I read the next sentence.",
     "mark": "The Kosel stones are ancient."
    },
    {
     "say": "Clue! Very, very old says the same thing again. So ancient means very old.",
     "mark": "They are very, very old."
    },
    {
     "say": "Blazing? Look: but. But tells you: the next part is the opposite. The stones felt cool.",
     "mark": "But the stones felt cool."
    },
    {
     "say": "So blazing is the opposite of cool: very hot. Check it: the sun was very hot. It fits!",
     "mark": "The sun was blazing."
    }
   ]
  },
  {
   "type": "page",
   "pic": "/pics/g2-camp-c1p1.webp",
   "alt": "At Shmuli's front door on a sunny afternoon, Dov with a backpack and rolled sleeping mat tells Shmuli about his campout plan; Shmuli listens, excited, while Hop peeks from a flower pot.",
   "text": "On Sunday, Dov came over. He had a big smile. “I have a plan,” said Dov."
  },
  {
   "type": "page",
   "pic": "/pics/g2-camp-c1p2.webp",
   "alt": "In a green backyard at sunset, Dov points happily toward the sun while Shmuli, amazed, asks about a real campout; a little turtle sits on a stone nearby.",
   "text": "“Come to a campout!” said Dov. “We will sleep in a tent outside. We will stay all night!”",
   "ask": {
    "q": "What is a campout? Find the clue.",
    "choices": [
     "a sleepover outdoors",
     "a plan to stay up all night",
     "a tent for a backyard"
    ],
    "answer": "a sleepover outdoors",
    "proof": [
     "We will sleep in a tent outside."
    ],
    "pickHint": "Read what Dov says next. Where will they sleep? For how long?",
    "hint": "Find what Dov says they will do. That is the clue.",
    "showWhy": "Dov says they will sleep in a tent outside, all night. That is a campout.",
    "slot": "camp",
    "fill": "tent night",
    "twin": {
     "text": "“Come to a cookout!” said Ari. “We will make hot dogs on a grill. We will eat outside.”",
     "q": "What is a cookout? Find the clue.",
     "choices": [
      "a meal made and eaten outdoors",
      "a big grill for making hot dogs",
      "a nap outside"
     ],
     "answer": "a meal made and eaten outdoors",
     "proof": [
      [
       "We will make hot dogs on a grill."
      ],
      [
       "We will eat outside.”"
      ]
     ],
     "hint": "Find what Ari says they will do. That is the clue.",
     "proofAll": true,
     "partNote": "Good. Now find where they will eat."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-camp-c1p3.webp",
   "alt": "In a cozy living room, Shmuli kneels by a blue backpack and packs a flashlight and a green sleeping bag; Eli hugs his checked blanket and asks to come too; Hop peeks from the couch.",
   "text": "Shmuli ran in to pack. He got his bag. He got a flashlight. It lights up the dark.",
   "picAfter": true,
   "ask": {
    "q": "What is a flashlight? Find the clue.",
    "choices": [
     "a small lamp you carry",
     "a bag that he packs",
     "a trip in the dark"
    ],
    "answer": "a small lamp you carry",
    "proof": [
     "It lights up the dark."
    ],
    "pickHint": "Read the sentence right after the word flashlight. What does it do?",
    "hint": "Find what the flashlight does. That is the clue.",
    "showWhy": "It lights up the dark. So a flashlight is a small lamp you carry.",
    "twin": {
     "text": "Moshe carried a lantern outside. It lit up the dark porch. Now he could see the steps.",
     "q": "What is a lantern?",
     "choices": [
      "a lamp you can carry",
      "a bag for a trip",
      "a big seat on the porch"
     ],
     "answer": "a lamp you can carry",
     "proof": [
      "Moshe carried a lantern outside.",
      "It lit up the dark porch."
     ],
     "hint": "Find what the lantern did. That is the clue."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-camp-c1p3.webp",
   "alt": "In a cozy living room, Shmuli kneels by a blue backpack and packs a flashlight and a green sleeping bag; Eli hugs his checked blanket and asks to come too; Hop peeks from the couch.",
   "text": "Eli hugged his blanket. “Can I come too?” he asked."
  },
  {
   "type": "page",
   "pic": "/pics/g2-camp-c1p4.webp",
   "alt": "At the kitchen table, Abba winks and hands the boys a box of homemade cupcakes; Shmuli and Dov cheer and Eli holds Hop.",
   "text": "“Yes,” said Dov. “Bring Hop!” Abba gave them cupcakes. “For the campout,” he said with a wink."
  },
  {
   "type": "page",
   "pic": "/pics/g2-camp-c2p1.webp",
   "alt": "Eli is stuck giggling under a flopped tent while Dov and Shmuli hold up the poles in the backyard.",
   "text": "The boys set up the tent. Up it went. Then flop! Down it came.",
   "picAfter": true,
   "ask": {
    "q": "The tent went flop. What happened to it?",
    "choices": [
     "It fell down.",
     "It went up high.",
     "The boys set it up."
    ],
    "answer": "It fell down.",
    "proof": [
     "Down it came."
    ],
    "pickHint": "Flop is a sound word. Read what the tent did right after it.",
    "hint": "Read what happens right after flop.",
    "showWhy": "Up it went. Then flop! Down it came. So the tent fell down.",
    "twin": {
     "text": "Ari stacked the blocks. Up they went. Then crash! Down they fell.",
     "q": "The blocks went crash. What happened to them?",
     "choices": [
      "They hit the floor.",
      "They went up high.",
      "Ari stacked them up."
     ],
     "answer": "They hit the floor.",
     "proof": [
      "Down they fell."
     ],
     "hint": "Crash is a sound word. Read what happened right after it."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-camp-c2p1.webp",
   "alt": "Eli is stuck giggling under a flopped tent while Dov and Shmuli hold up the poles in the backyard.",
   "text": "Eli was stuck inside. “Help!” he called. They set it up again."
  },
  {
   "type": "page",
   "pic": "/pics/g2-camp-c2p2.webp",
   "alt": "The tent has flopped again with Hop hidden under it, as Dov's Abba hurries over smiling to help, while Dov, Shmuli and Pickle watch.",
   "text": "Flop! Down it came again. Now Hop was stuck inside. Dov's Abba came out to help."
  },
  {
   "type": "page",
   "pic": "/pics/g2-camp-c2p3.webp",
   "alt": "Dov, Eli and Shmuli laugh and eat cupcakes inside the glowing tent, with Hop beside them.",
   "text": "At last the tent stood up. The boys went inside. They ate cupcakes. Hop ate the bits that fell."
  },
  {
   "type": "page",
   "pic": "/pics/g2-camp-c2p4.webp",
   "alt": "At night in the tent, Dov and Shmuli shake hands on waking at sunrise while Eli sleeps under a plaid quilt, with Hop, Pickle and a glowing flashlight beside him.",
   "text": "“At sunrise, we get up,” said Dov. “No matter what!” “No matter what!” said Shmuli. Eli was fast asleep.",
   "ask": {
    "q": "Dov says, “No matter what!” What does he mean?",
    "choices": [
     "We will get up, for sure.",
     "We will get up if Eli does.",
     "We do not care about sunrise."
    ],
    "answer": "We will get up, for sure.",
    "proof": [
     "“At sunrise, we get up,” said Dov."
    ],
    "pickHint": "What does Dov say they will do? No matter what goes with that.",
    "hint": "Find Dov's plan. Then think: will anything stop it?",
    "showWhy": "Dov's plan is to get up at sunrise. No matter what means nothing will stop them.",
    "twin": {
     "text": "“We will finish the puzzle,” said Gedalya. “No matter what!”",
     "q": "Gedalya says, “No matter what!” What does he mean?",
     "choices": [
      "We will finish it, for sure.",
      "We will finish it if it is easy.",
      "We do not care about the puzzle."
     ],
     "answer": "We will finish it, for sure.",
     "proof": [
      "“We will finish the puzzle,” said Gedalya."
     ],
     "hint": "Find Gedalya's plan. Then think: will anything stop it?"
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/g2-camp-c3p1.webp",
   "alt": "Shmuli sits up in the dark tent while Hop thumps his back foot.",
   "text": "It was still dark. Thump, thump, thump! Hop was thumping his foot. Shmuli sat up.",
   "ask": {
    "q": "Hop was thumping. What was he doing?",
    "choices": [
     "banging his foot down",
     "sitting up in the dark",
     "sleeping in the dark"
    ],
    "answer": "banging his foot down",
    "proof": [
     [
      "Thump, thump, thump!"
     ],
     [
      "Hop was thumping his foot."
     ]
    ],
    "pickHint": "Listen to the sound words. What part of Hop made them?",
    "hint": "Find the sound words. Then find what Hop used to make them.",
    "showWhy": "Thump is a loud sound. Hop made it with his foot. So he banged his foot down.",
    "twin": {
     "text": "It was late. Bang, bang, bang! Yaakov was pounding on the door.",
     "q": "Yaakov was pounding. What was he doing?",
     "choices": [
      "hitting the door hard",
      "sitting by the front door",
      "sleeping late"
     ],
     "answer": "hitting the door hard",
     "proof": [
      [
       "Bang, bang, bang!"
      ],
      [
       "Yaakov was pounding on the door."
      ]
     ],
     "hint": "Find the sound words. Then find what Yaakov hit.",
     "proofAll": true,
     "partNote": "Good. Now find what Yaakov hit."
    },
    "proofAll": true,
    "partNote": "Good. Now find what Hop used."
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/g2-camp-c3p2.webp",
   "alt": "Dov and Shmuli tiptoe out of the tent at sunrise toward a hillside village, with Hop peeking out of the tent.",
   "text": "“Dov! Wake up!” said Shmuli. “It is time!” The boys went out slow. The sky was pink and gold."
  },
  {
   "type": "page",
   "pic": "/pics/g2-camp-c3p3.webp",
   "alt": "Shmuli and Dov sit on a hill and watch the sun rise over red-roofed houses while Hop peeks from behind a rock.",
   "text": "The sun came up over the rooftops. It was the best sunrise ever. The boys sat still.",
   "picAfter": true,
   "ask": {
    "q": "What is a sunrise? Find the clue.",
    "choices": [
     "the time the sun comes up",
     "the time the sun goes down",
     "the sky over the rooftops"
    ],
    "answer": "the time the sun comes up",
    "proof": [
     "The sun came up over the rooftops."
    ],
    "pickHint": "Read the sentence just before the word sunrise.",
    "hint": "Find what the sun did, right before the word sunrise.",
    "showWhy": "The sun came up. That was the sunrise. So a sunrise is when the sun comes up.",
    "slot": "sun",
    "fill": "sun comes up",
    "twin": {
     "text": "We watched the sunset from the yard. The sun went down behind the hill. Then the sky got dark.",
     "q": "What is a sunset? Find the clue.",
     "choices": [
      "the time the sun goes down",
      "the time the sun comes up",
      "the top of the hill"
     ],
     "answer": "the time the sun goes down",
     "proof": [
      "The sun went down behind the hill."
     ],
     "hint": "Find what the sun did, right before the word sunset."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-camp-c3p4.webp",
   "alt": "Dov and Shmuli look fondly at Eli, who sleeps in the tent cuddling Hop under a quilt, with a lantern glowing above him.",
   "text": "Eli was still fast asleep. Hop's thumps did not wake him. The sun did not wake him!",
   "picAfter": true,
   "ask": {
    "q": "Eli was fast asleep. What does fast asleep mean here?",
    "choices": [
     "in a deep sleep",
     "falling asleep in a rush",
     "waking up at a thump"
    ],
    "answer": "in a deep sleep",
    "proof": [
     "Hop's thumps did not wake him.",
     "The sun did not wake him!"
    ],
    "pickHint": "Fast can mean quick. But read on. Did Eli wake up?",
    "hint": "Find what the thumps did, and what the sun did.",
    "showWhy": "The thumps and the sun did not wake Eli. So fast asleep means in a deep sleep.",
    "slot": "fast",
    "fill": "deep sleep",
    "twin": {
     "text": "Baby Moshe was fast asleep. The dog barked. The bell rang. Moshe did not wake up!",
     "q": "Moshe was fast asleep. What does fast asleep mean here?",
     "choices": [
      "in a deep sleep",
      "falling asleep in a rush",
      "waking up at a bark"
     ],
     "answer": "in a deep sleep",
     "proof": [
      "Moshe did not wake up!"
     ],
     "hint": "Fast can mean quick. But read on. Did Moshe wake up?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-camp-c3p4.webp",
   "alt": "Dov and Shmuli look fondly at Eli, who sleeps in the tent cuddling Hop under a quilt, with a lantern glowing above him.",
   "text": "Shmuli smiled at Dov. “We will tell him all about it!”"
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/g2-camp-c3p4.webp",
   "alt": "Dov and Shmuli look fondly at Eli, who sleeps in the tent cuddling Hop under a quilt, with a lantern glowing above him.",
   "q": "What does fast asleep mean? Say it with proof.",
   "answers": [
    {
     "t": "In a deep sleep",
     "ok": true
    },
    {
     "t": "Falling asleep in a rush",
     "why": "Fast can mean quick. But read on: nothing woke Eli."
    },
    {
     "t": "Awake and ready for sunrise",
     "why": "Eli did not wake up for the sunrise."
    }
   ],
   "proofs": [
    {
     "t": "The sun did not wake him!",
     "ok": true,
     "why": "Even the sun did not wake him. That is a deep sleep."
    },
    {
     "t": "The boys went out slow.",
     "why": "That tells what Shmuli and Dov did."
    },
    {
     "t": "Thump, thump, thump!",
     "why": "That is Hop's sound, not how Eli slept."
    }
   ]
  },
  {
   "type": "solved",
   "say": "You found every clue, and filled the word file!",
   "stamp": "Word file full!",
   "pic": "/pics/core-f-cast-shmuli.webp",
   "alt": "Shmuli, a boy with round glasses and a green kippah, smiling and holding a small book."
  },
  {
   "type": "case",
   "title": "New story: Erev Shabbos at the market",
   "pic": "/pics/farmers-market-vegetable-stand.webp",
   "alt": "Fresh garlic, beets, carrots and other vegetables in wooden crates at a market stand.",
   "text": "The market was noisy. But the shul was silent. Avraham got a huge melon. It was bigger than his head!",
   "asks": [
    {
     "q": "What does silent mean?",
     "choices": [
      "very quiet",
      "noisy, like the market",
      "big, like the melon"
     ],
     "answer": "very quiet",
     "proof": [
      [
       "The market was noisy."
      ],
      [
       "But the shul was silent."
      ]
     ],
     "proofAll": true,
     "partNote": "Good. Now find the word that says opposite.",
     "pickHint": "Find the word but. The next part is the opposite. What is the opposite of noisy?",
     "hint": "Find the word that says opposite. Then find the opposite part.",
     "showWhy": "The market was noisy. But says opposite. So the shul was the opposite: very quiet.",
     "slot": "silent",
     "icon": "what",
     "label": "silent:",
     "twin": {
      "text": "The day was hot. But the cellar was chilly.",
      "q": "What does chilly mean?",
      "choices": [
       "a bit cold",
       "hot, like the day",
       "dark, like a cellar"
      ],
      "answer": "a bit cold",
      "proof": [
       [
        "The day was hot."
       ],
       [
        "But the cellar was chilly."
       ]
      ],
      "proofAll": true,
      "partNote": "Good. Now find the word that says opposite.",
      "hint": "Find the word that says opposite. Then find the opposite part."
     }
    },
    {
     "q": "What does huge mean?",
     "choices": [
      "very big",
      "very small",
      "very long"
     ],
     "answer": "very big",
     "proof": [
      "It was bigger than his head!"
     ],
     "pickHint": "Read the next sentence. Was the melon big or small?",
     "hint": "Read the next sentence. How big was the melon?",
     "showWhy": "The melon was bigger than his head. So it was very big. Huge means very big.",
     "slot": "huge",
     "icon": "glass",
     "label": "huge:",
     "twin": {
      "text": "Zev found a teeny shell. It fit on his fingertip!",
      "q": "What does teeny mean?",
      "choices": [
       "very small",
       "very big",
       "very flat"
      ],
      "answer": "very small",
      "proof": [
       "It fit on his fingertip!"
      ],
      "hint": "Find where the shell fit. Is that a big spot?"
     }
    }
   ],
   "more": [
    {
     "text": "The yard was bright. But the shed was dim. Yonah saw a tiny ant. It was smaller than a crumb!",
     "pic": "/pics/kabc-pic-ant.webp",
     "alt": "A black ant seen from the side, with six legs and two feelers.",
     "asks": [
      {
       "q": "What does dim mean?",
       "choices": [
        "a bit dark",
        "bright, like the yard",
        "tiny, like the ant"
       ],
       "answer": "a bit dark",
       "proof": [
        [
         "The yard was bright."
        ],
        [
         "But the shed was dim."
        ]
       ],
       "pickHint": "Find the word but. The next part is the opposite. What is the opposite of bright?",
       "hint": "Find the word that says opposite. Then find the opposite part.",
       "partNote": "Good. Now find the word that says opposite.",
       "slot": "silent",
       "icon": "what",
       "label": "silent:",
       "proofAll": true
      },
      {
       "q": "What does tiny mean?",
       "choices": [
        "very small",
        "very big",
        "very long"
       ],
       "answer": "very small",
       "proof": [
        "It was smaller than a crumb!"
       ],
       "pickHint": "Read the next sentence. Was the ant big or small?",
       "hint": "Read the next sentence. How big was the ant?",
       "slot": "huge",
       "icon": "glass",
       "label": "huge:"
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
   "title": "Last story. You do it alone!",
   "unseen": true,
   "pic": "/pics/t2c-tidy-bedroom-desk.webp",
   "alt": "A neat bedroom: a made bed, a desk and a bookshelf, with nothing on the floor.",
   "picAfter": true,
   "text": "Eli put away his toys. His side was tidy. But Shmuli's was messy. Eli was drowsy. He yawned and yawned.",
   "asks": [
    {
     "q": "What does tidy mean?",
     "choices": [
      "neat, with no mess",
      "messy, like Shmuli's",
      "sleepy, like Eli"
     ],
     "answer": "neat, with no mess",
     "proof": [
      [
       "His side was tidy."
      ],
      [
       "But Shmuli's was messy."
      ]
     ],
     "slot": "tidy",
     "icon": "what",
     "label": "tidy:",
     "proofAll": true
    },
    {
     "q": "What does drowsy mean?",
     "choices": [
      "sleepy",
      "neat and tidy",
      "full of toys"
     ],
     "answer": "sleepy",
     "proof": [
      "He yawned and yawned."
     ],
     "slot": "drowsy",
     "icon": "glass",
     "label": "drowsy:"
    }
   ]
  },
  {
   "type": "done",
   "say": "Stuck on a word? You can find the clue and figure it out!",
   "pic": "/pics/g2-camp-c2p3.webp",
   "alt": "Dov, Eli and Shmuli laugh and eat cupcakes inside the glowing tent, with Hop beside them."
  }
 ],
 "next": [
  {
   "text": "The bakery was crowded. But the street was empty. Gavi's challah was enormous. It was as long as his arm!",
   "pic": "/pics/bakery-bread-shelves.webp",
   "alt": "Wooden bakery shelves full of fresh loaves and rolls.",
   "asks": [
    {
     "q": "What does crowded mean?",
     "choices": [
      "full of people",
      "empty, like the street",
      "long, like his arm"
     ],
     "answer": "full of people",
     "proof": [
      [
       "The bakery was crowded."
      ],
      [
       "But the street was empty."
      ]
     ],
     "slot": "crowded",
     "icon": "what",
     "label": "crowded:",
     "proofAll": true
    },
    {
     "q": "What does enormous mean?",
     "choices": [
      "very big",
      "empty",
      "very crowded"
     ],
     "answer": "very big",
     "proof": [
      "It was as long as his arm!"
     ],
     "slot": "enormous",
     "icon": "glass",
     "label": "enormous:"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0037",
   "text": "Story 1: Yossi lost his mitten. His dog found it.\n\nStory 2: Yossi lost his mitten. Abba found it.",
   "pic": "/pics/kabc-pic-mitten.webp",
   "alt": "A red knitted winter mitten.",
   "ask": {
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
   }
  },
  {
   "from": "T-0030",
   "text": "# How Owls Hunt\n\nOwls grab mice with *talons*.\n\n^ An owl spots a mouse.\n\n*talons*: an owl's sharp claws",
   "pic": "/pics/core-c45-p-owls.webp",
   "alt": "A barn owl swoops down over the snow toward a small mouse at night.",
   "ask": {
    "q": "Talons is a bold word. What are talons?",
    "choices": [
     "the parts it grabs with",
     "the mice that owls grab",
     "a kind of owl that hunts"
    ],
    "answer": "the parts it grabs with",
    "proof": [
     "an owl's sharp claws"
    ],
    "pickHint": "Find the bold word in the word box. Its meaning is right next to it.",
    "hint": "Find the line that starts with the bold word. Read what it means.",
    "showWhy": "The word box says talons are an owl's sharp claws. Owls grab with them.",
    "slot": "bold",
    "label": "Bold word:",
    "icon": "glass",
    "kind": "bold word + word box",
    "twin": {
     "text": "# Crabs\n\nA crab grabs food with its *pincers*.\n\n*pincers*: a crab's big claws",
     "q": "Pincers is a bold word. What are pincers?",
     "choices": [
      "the big parts it grabs with",
      "the food a crab grabs",
      "a kind of small crab"
     ],
     "answer": "the big parts it grabs with",
     "proof": [
      "a crab's big claws"
     ],
     "hint": "Find the line that starts with the bold word. Read what it means."
    }
   }
  },
  {
   "from": "T-0023",
   "text": "It snowed all night. “We can make a snowman!” said Yanky. Abba sighed. “I must dig out the steps.”",
   "pic": "/pics/core-c45-p-snow.webp",
   "alt": "A quiet snowy street of rowhouses. A father shovels snowy steps while a boy watches from a window.",
   "ask": {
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
   }
  }
 ]
}));
