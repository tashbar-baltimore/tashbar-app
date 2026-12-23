/* v2/app/reading/t0037.js: Reading Grade 2, Review Room T-0037 (version 7) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0037.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0037.L02', game: { game: 'word-tower', skill: 'RDG.RR0037.L02' } }, {
 "id": "rd-t0037",
 "rr": "T-0037",
 "version": 7,
 "skill": "I can put two stories about the same thing side by side and tell what is the same and what is different, and prove it with the words.",
 "builds": [
  "G2 T-0009 READ.LIT.L03.01 Retell It (beginning, middle, end)",
  "G2 T-0001 Who, What, Where, When (prove it with the text)"
 ],
 "grade": "2",
 "home": "",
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
    "q": "Why does Shmuli ask where Hop is?",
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
    "kind": "review (Grade 1): why a character does something"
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
   "text": "Out comes the sun, so warm.\nIt shines on every chair.\n\nThe boys sing once more\nwith sunshine everywhere!"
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
   "text": "Story: Eli said, “I like rain!”\n\nPoem: The boys sing once more\nwith sunshine everywhere!",
   "ask": {
    "q": "What does the poem tell that the story does not?",
    "choices": [
     "Friends sing when the sun comes out.",
     "Eli says that he likes the rain now.",
     "Eli sings when the sun comes out."
    ],
    "answer": "Friends sing when the sun comes out.",
    "proof": [
     "The boys sing once more"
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
     "why": "Eli is only in the story. The poem has Avi, Chaim, Naftali and Dovid."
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
   ],
   "more": [
    {
     "text": "Story 1: Moshe planted a seed. A bean grew.\n\nStory 2: Moshe planted a seed. A flower grew.",
     "pic": "/pics/bean-sprout-pushing-up-from-soil.webp",
     "alt": "A young bean sprout pushing up out of dark soil.",
     "asks": [
      {
       "q": "What is the same in both stories?",
       "choices": [
        "In both, Moshe plants a seed.",
        "In both, a bean grows.",
        "A flower grows in both stories."
       ],
       "answer": "In both, Moshe plants a seed.",
       "proof": [
        "Moshe planted a seed."
       ],
       "pickHint": "Which one is in Story 1 AND in Story 2?",
       "hint": "Find how each story starts. Are the starts the same?",
       "slot": "same",
       "icon": "glass",
       "label": "Same"
      },
      {
       "q": "What is different in the two stories?",
       "choices": [
        "what grew from the seed",
        "who planted the seed",
        "what Moshe planted"
       ],
       "answer": "what grew from the seed",
       "proof": [
        [
         "A bean grew."
        ],
        [
         "A flower grew."
        ]
       ],
       "pickHint": "Read the end of each story. Is it the same?",
       "hint": "Find how Story 1 ends. Then find how Story 2 ends.",
       "partNote": "Good. Now find what grew in the other story.",
       "slot": "diff",
       "icon": "what",
       "label": "Different",
       "proofAll": true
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
 ],
 "next": [
  {
   "text": "Story 1: It snowed! Gavi made a snowman.\n\nStory 2: It snowed! Gavi made a fort. Hop hid in it.",
   "pic": "/pics/snowy-street-winter.webp",
   "alt": "A snowy street with houses and a car covered in snow.",
   "asks": [
    {
     "q": "What is the same in both stories?",
     "choices": [
      "Gavi plays in snow.",
      "Gavi makes a snowman.",
      "Hop hides inside the fort."
     ],
     "answer": "Gavi plays in snow.",
     "proof": [
      [
       "Gavi made a snowman."
      ],
      [
       "Gavi made a fort."
      ]
     ],
     "slot": "same",
     "label": "Same",
     "icon": "glass",
     "proofAll": true
    },
    {
     "q": "What is different in the two stories?",
     "choices": [
      "what he built",
      "who made it",
      "what fell from the sky"
     ],
     "answer": "what he built",
     "proof": [
      [
       "Gavi made a snowman."
      ],
      [
       "Gavi made a fort."
      ]
     ],
     "proofAll": true,
     "slot": "diff",
     "label": "Different",
     "icon": "what"
    }
   ]
  }
 ],
 "mix": [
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
  },
  {
   "from": "T-0016",
   "text": "The bag tore. Eli stomped his foot. “A mess!” said Eli. Ari got a broom. “I can sweep,” said Ari.",
   "pic": "/pics/core-math-frac0503-today.webp",
   "alt": "In a kitchen, a boy scoops flour into a big bowl while his friend holds the flour bag.",
   "ask": {
    "q": "What does Eli do when the bag tears?",
    "choices": [
     "He gets upset.",
     "He gets the broom.",
     "He sweeps it all up."
    ],
    "answer": "He gets upset.",
    "proof": [
     "Eli stomped his foot.",
     "“A mess!” said Eli."
    ],
    "pickHint": "What does Eli do with his foot? What does he say?",
    "hint": "Find the words that show what Eli does.",
    "slot": "eli",
    "icon": "who",
    "label": "Eli:",
    "showWhy": "Eli stomped his foot. That shows he is upset. Ari got the broom, not Eli.",
    "twin": {
     "text": "The milk spilled. Shua hit the table hard. “Now it is all wet!” he said.",
     "q": "What does Shua do when the milk spills?",
     "choices": [
      "He gets upset.",
      "He wipes up the milk.",
      "He drinks the milk."
     ],
     "answer": "He gets upset.",
     "proof": [
      "Shua hit the table hard.",
      "Now it is all wet!"
     ],
     "hint": "Find what Shua does with his hand, and what he says."
    }
   }
  }
 ]
}));
