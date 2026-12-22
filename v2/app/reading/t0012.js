/* v2/app/reading/t0012.js: Reading Grade 5, Review Room T-0012 (version 4) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0012.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0012.L05', game: { game: 'word-tower', skill: 'RDG.RR0012.L05' } }, {
 "id": "rd-t0012",
 "rr": "T-0012",
 "version": 4,
 "skill": "I can sum up a whole story in a few sentences, with only the big events, and end with its theme, and I can prove each part with the story's words.",
 "builds": [
  "G4 T-0011 READ.LIT.L05.06 What Did He Learn? (theme from what a character learns)",
  "READ.COMP.L05.20 The Best Summary (Grade 4: not too long, not too short)",
  "Strand 1, Prove it with the text (pick and prove)"
 ],
 "grade": "5",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/t2c-worn-old-book.webp",
   "alt": "A small, very old, worn book with metal clasps.",
   "title": "The Siddur on the Bus",
   "say": "Yehuda finds a lost siddur with no address in it. Read the whole story. Then tell it in a few sentences, and end with what it teaches.",
   "button": "Open the story"
  },
  {
   "type": "page",
   "title": "Quick review from Grade 4",
   "pic": "/pics/core-c45-p-spell.webp",
   "alt": "A school spelling bee on a stage: two boys stand at microphones while the class watches.",
   "picAfter": true,
   "text": "Shaul wanted to win the class spelling bee. He studied alone and would not let anyone help. On the day, he missed an easy word. Afterward, he asked his friend Gershon to quiz him every night.",
   "ask": {
    "q": "What did Shaul learn?",
    "choices": [
     "Practicing with a friend can help you do better.",
     "Studying alone always wins a spelling bee.",
     "He missed an easy word on the big day."
    ],
    "answer": "Practicing with a friend can help you do better.",
    "proof": [
     "Afterward, he asked his friend Gershon to quiz him every night."
    ],
    "pickHint": "What does he do differently at the end? Say it as a lesson for everyone.",
    "hint": "Find what Shaul does after he misses the word.",
    "showWhy": "At first he studied alone. After the miss, he asked a friend to quiz him. That change is what he learned.",
    "kind": "review: what did he learn? (Grade 4, T-0011)"
   }
  },
  {
   "type": "tip",
   "say": "A summary is the whole story in a few sentences",
   "rows": [
    {
     "slot": "who",
     "say": "Somebody, Wanted: who is it about, and what does he want?"
    },
    {
     "slot": "what",
     "say": "But: what gets in the way?"
    },
    {
     "slot": "where",
     "say": "So, Then: what does he do, and how does it end?"
    },
    {
     "slot": "glass",
     "say": "End with the theme: the lesson of the whole story, for everyone. Cut small details. A detail is small if the story still makes sense without it."
    }
   ],
   "button": "Show me",
   "pic": "/pics/t2c-notebook-magnifier.webp",
   "alt": "An open lined notebook with a magnifying glass and a red pen on a cork board."
  },
  {
   "type": "watch",
   "pic": "/pics/core-c45-cast-tzvi.webp",
   "alt": "Tzvi Hirsch Gold, a boy in a kippah and a green apron, smiling with his hands on his hips.",
   "text": "On Sunday, Tzvi Hirsch's Ima had to bring soup to a sick neighbor. “Can you watch the twins for one hour?” she asked. “I promise,” he said.\n\nThe moment the door closed, both babies began to cry. Through the window, Binyamin called, “We need you for the game!” Tzvi Hirsch's feet itched to run outside. But he had promised.\n\nSo he made the silliest face he knew and sang his Zeidy's bakery song. Soon both twins were laughing. At three o'clock, Ima found all three of them asleep on the rug.",
   "say": "Watch me sum up a short story.",
   "demo": [
    {
     "say": "Who, and what he wanted: Tzvi Hirsch promised to watch the twins for one hour.",
     "mark": "“Can you watch the twins for one hour?”"
    },
    {
     "say": "What got in the way: the babies cried, and his friends wanted him outside.",
     "mark": "both babies began to cry.|“We need you for the game!”"
    },
    {
     "say": "What he did, and how it ended: he kept his promise and made them laugh, until they all fell asleep.",
     "mark": "But he had promised.|Soon both twins were laughing."
    },
    {
     "say": "I cut small things: the soup, the song, the rug. Theme last: keeping a promise can mean giving up what you want.",
     "mark": "But he had promised."
    }
   ],
   "fill": {
    "slot": "demo",
    "with": "One Promised Hour"
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-bus-seat-by-window.webp",
   "alt": "An empty blue seat by the window of a city bus.",
   "text": "On the way home from yeshiva, Yehuda Benaim found a small, worn siddur on the seat of the number 27 bus. Its leather cover was cracked, and the pages were soft from years of davening.",
   "ask": {
    "q": "Yehuda's summary must be short. Which detail can he leave out?",
    "choices": [
     "That he found someone's lost siddur on the way home",
     "What the siddur's cover looked like",
     "That there is no address in it"
    ],
    "answer": "What the siddur's cover looked like",
    "proof": [
     "leather cover was cracked"
    ],
    "pickHint": "Would the story still make sense without it? Then it is too small.",
    "hint": "Find the words about the cover. Nothing later in the story needs them.",
    "twin": {
     "text": "Pesach found a lost puppy behind the grocery. It had a red collar and one white ear. He carried it home and called the number on its tag.",
     "q": "Pesach's summary must be short. Which detail can he leave out?",
     "choices": [
      "What the puppy's ear looked like",
      "That he found a lost puppy",
      "That he called the number on its tag"
     ],
     "answer": "What the puppy's ear looked like",
     "proof": [
      "It had a red collar and one white ear."
     ],
     "hint": "Would the story still make sense without it? Find the words that nothing later needs."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-cast-yehuda.webp",
   "alt": "Yehuda Benaim, a boy in a kippah and a green sweater vest, holding a book and a pencil.",
   "text": "Yehuda opened it, looking for a name. On the first page, in faded blue ink, someone had written: “To our son Mordechai, on his bar mitzvah.”\n\n“There is no address,” said Dovid. “You'll never find him.”",
   "ask": {
    "q": "What does Yehuda want, and what stands in his way?",
    "choices": [
     "He wants to return it, but has no way to find the owner",
     "He wants to find the owner, but he cannot read the faded writing",
     "He wants to know the owner's name, but the page has no name in it"
    ],
    "answer": "He wants to return it, but has no way to find the owner",
    "proof": [
     "There is no address",
     "You'll never find him."
    ],
    "pickHint": "Why does he look for a name? And what does Dovid point out?",
    "hint": "Yehuda can read the writing. Find what Dovid says about finding the owner.",
    "slot": "what",
    "fill": "Return it, but no address",
    "twin": {
     "text": "Shimmy found a glove in the snow by the shul. It was too small for any grown-up. “Whose is it?” he asked. Nobody in the shul knew.",
     "q": "What does Shimmy want, and what stands in his way?",
     "choices": [
      "He wants to give it back, but nobody can say whose it is",
      "He wants to keep the glove, but it is too small",
      "He wants to go inside, but the snow is deep"
     ],
     "answer": "He wants to give it back, but nobody can say whose it is",
     "proof": [
      "Nobody in the shul knew."
     ],
     "hint": "Why does he ask a question? And what answer does he get?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/old-shul-interior-wooden-benches.webp",
   "alt": "Inside an old shul: rows of wooden benches, white pillars and a balcony all around.",
   "text": "But Yehuda was a detective. He took out his clue notebook and turned every page of the siddur. Tucked in the back was a small card from the Shaarei Tefillah shul, with the times for davening.\n\nThe next morning, Yehuda's Abba took him to the early minyan at Shaarei Tefillah. Near the window sat an old man, davening from a borrowed siddur and looking sad.",
   "ask": {
    "q": "How does Yehuda meet the challenge?",
    "choices": [
     "He asks Dovid to find the owner for him",
     "He gives up, just as Dovid said he would have to",
     "He hunts for a clue and follows it"
    ],
    "answer": "He hunts for a clue and follows it",
    "proof": [
     [
      "He took out his clue notebook and turned every page of the siddur",
      "Tucked in the back was a small card from the Shaarei Tefillah shul"
     ],
     [
      "took him to the early minyan at Shaarei Tefillah"
     ]
    ],
    "pickHint": "What does a detective do? Read what he does with the siddur, then where he goes.",
    "hint": "You need two pieces: how he looks for a clue, and where the clue sends him.",
    "slot": "who",
    "fill": "Follows a clue to the shul",
    "twin": {
     "text": "Nobody knew whose glove it was. Shimmy looked inside it. A name tag was sewn in: “Yossi Levin, Room 4.” The next day, he walked it to Room 4 at school.",
     "q": "How does Shimmy meet the challenge?",
     "choices": [
      "He finds a clue and follows it",
      "He leaves the glove in the snow",
      "He asks the rebbe to keep it for a while"
     ],
     "answer": "He finds a clue and follows it",
     "proof": [
      [
       "A name tag was sewn in",
       "Levin, Room 4"
      ],
      [
       "he walked it to Room 4 at school"
      ]
     ],
     "hint": "You need two pieces: the clue he found, and where it sent him.",
     "proofAll": true,
     "partNote": "Good. Now find the other piece."
    },
    "proofAll": true,
    "partNote": "Good. Now find the other piece: the clue he found, or where he went."
   }
  },
  {
   "type": "page",
   "pic": "/pics/lang-gram-siddur-shelf.webp",
   "alt": "A wooden shelf of matching siddurim. One boy puts his siddur back while another holds his.",
   "text": "Yehuda walked up and held out the worn siddur. “Is this yours, Reb Mordechai?”\n\nThe old man's hands began to shake. “My parents gave me this,” he whispered. “I thought it was gone forever.”\n\nThat afternoon, Yehuda wrote in his notebook: “Case closed. Smallest case. Biggest smile.”",
   "ask": {
    "q": "What is the theme of the whole story?",
    "choices": [
     "A small kindness can mean a great deal to someone.",
     "Old things matter more to people than new ones, even when they are worn.",
     "A good detective can solve every case by himself.",
     "A detective needs a notebook to solve a case."
    ],
    "answer": "A small kindness can mean a great deal to someone.",
    "proof": [
     [
      "The old man's hands began to shake",
      "I thought it was gone forever"
     ],
     [
      "Smallest case. Biggest smile"
     ]
    ],
    "pickHint": "A theme is a lesson for everyone. Some choices are only near the lesson.",
    "hint": "A theme is a lesson for everyone. Find how much it meant to the old man, and what Yehuda wrote.",
    "slot": "glass",
    "fill": "A small kindness means a lot",
    "twin": {
     "text": "Ari saw old Mr. Stein struggling with his bags. Ari carried them up his three steps. It took one minute. Mr. Stein told everyone on the street about that boy for a week.",
     "q": "What is the theme of the whole story?",
     "choices": [
      "A little help can mean a lot to someone.",
      "News travels fast on a street.",
      "People remember you best when you act fast.",
      "Old people always need help from boys on the street."
     ],
     "answer": "A little help can mean a lot to someone.",
     "proof": [
      [
       "It took one minute"
      ],
      [
       "told everyone on the street about that boy for a week"
      ]
     ],
     "hint": "A theme is for everyone. How long did his help take? How long did she remember it?",
     "proofAll": true,
     "partNote": "Good. Now find the next part of the answer."
    },
    "proofAll": true,
    "partNote": "Good. Now find the next part of the answer."
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/lang-gram-siddur-shelf.webp",
   "alt": "A wooden shelf of matching siddurim. One boy puts his siddur back while another holds his.",
   "q": "Why did getting the siddur back mean so much to Reb Mordechai? Say it with proof.",
   "answers": [
    {
     "t": "It was a gift from his parents that he thought was lost",
     "ok": true
    },
    {
     "t": "It was the only siddur left in the shul",
     "why": "There were other siddurim. He davened from a borrowed one that morning."
    },
    {
     "t": "He had no way to get any other siddur",
     "why": "He could borrow a siddur, but that is not why this one mattered."
    }
   ],
   "proofs": [
    {
     "t": "“My parents gave me this,” he whispered.",
     "ok": true,
     "why": "His parents gave it to him, and he thought it was gone forever."
    },
    {
     "t": "Its leather cover was cracked, and the pages were soft from years of davening.",
     "why": "That tells how old it is, not why it mattered to him."
    },
    {
     "t": "He took out his clue notebook and turned every page of the siddur.",
     "why": "That is what Yehuda did, not why the siddur mattered."
    }
   ]
  },
  {
   "type": "solved",
   "say": "Story summed up!",
   "stamp": "Summed up!",
   "pic": "/pics/core-c45-cast-yehuda.webp",
   "alt": "Yehuda Benaim, a boy in a kippah and a green sweater vest, holding a book and a pencil."
  },
  {
   "type": "case",
   "title": "New story: The Missing Key",
   "pic": "/pics/core-c45-p-bakery.webp",
   "alt": "Friday morning in a busy kosher bakery. A father in an apron braids dough while boys help at the counter.",
   "text": "It was almost Shabbos, and the door of Gold's Bakery would not lock. “Where is the key?” shouted Tzvi Hirsch, pulling open every drawer.\n\n“Shh,” whispered Binyamin, pointing at the stroller. “The twins just fell asleep.”\n\nTzvi Hirsch dropped his voice. “Abba gave it to me this morning. He said, ‘Don't lose it.’”\n\n“Think,” said Binyamin calmly. “Where were you when he gave it to you?” Only forty minutes were left until candle-lighting. “What about your apron?”\n\nTzvi Hirsch reached into his flour-covered apron and pulled out a shiny silver key. “I had it the whole time,” he groaned.",
   "asks": [
    {
     "q": "Which is the best summary of this story?",
     "choices": [
      "Tzvi Hirsch had to lock up before Shabbos, but he panicked over a lost key until a calm friend made him think, and it was in his apron.",
      "Tzvi Hirsch needed to lock the bakery before Shabbos, but he panicked over a lost key and pulled open every drawer while the twins slept nearby in the stroller by the door.",
      "Binyamin stayed calm while the twins slept, and he asked Tzvi Hirsch where he was when his Abba gave him a key to the bakery door.",
      "Tzvi Hirsch needed to lock the bakery before Shabbos, but he lost his key, and in the end the bakery stayed open all night long."
     ],
     "answer": "Tzvi Hirsch had to lock up before Shabbos, but he panicked over a lost key until a calm friend made him think, and it was in his apron.",
     "proof": [
      [
       "the door of Gold's Bakery would not lock",
       "pulling open every drawer"
      ],
      [
       "said Binyamin calmly",
       "What about your apron",
       "Where were you when he gave it to you?"
      ],
      [
       "pulled out a shiny silver key",
       "I had it the whole time"
      ]
     ],
     "pickHint": "All four tell the story, but only one has the want, the problem, the help and the end.",
     "hint": "You need one proof for each part: the problem, what changes it, and how it ends. Tap one for each.",
     "slot": "sum",
     "label": "Summary",
     "icon": "what",
     "twin": {
      "text": "Moshe's library book was due, and he could not find it. He searched his room twice. His little brother asked, “Did you read it in the car?” The book was under the back seat.",
      "q": "Which is the best summary of this story?",
      "choices": [
       "Moshe had to return his library book, but he could not find it until his little brother asked about the car, and it was under the back seat.",
       "Moshe had to return his library book, but he could not find it, so he searched his room twice and then searched it all over again and still found nothing.",
       "Moshe's little brother asked if he read the book in the car, and then Moshe went to look at the back seat of the car for something.",
       "Moshe had to return his library book, but he lost it, and in the end he paid the library for it and went home sad."
      ],
      "answer": "Moshe had to return his library book, but he could not find it until his little brother asked about the car, and it was under the back seat.",
      "proof": [
       [
        "Moshe's library book was due, and he could not find it"
       ],
       [
        "His little brother asked"
       ],
       [
        "The book was under the back seat"
       ]
      ],
      "hint": "You need one proof for each part: the problem, what changes it, and how it ends. Tap one for each.",
      "proofAll": true,
      "partNote": "Good. Now find the next part of the answer."
     },
     "proofAll": true,
     "partNote": "Good. Now find the next part of the answer."
    },
    {
     "q": "What theme should end the summary?",
     "choices": [
      "Staying calm helps you think your way out of a problem.",
      "Keeping your keys in one place stops you from losing them every day.",
      "A good friend will find lost things for you.",
      "Hurrying before Shabbos gets every job done sooner."
     ],
     "answer": "Staying calm helps you think your way out of a problem.",
     "proof": [
      [
       "said Binyamin calmly"
      ],
      [
       "What about your apron",
       "pulled out a shiny silver key"
      ]
     ],
     "pickHint": "Some choices are only near the lesson. Which one does the whole story prove?",
     "hint": "A theme is a lesson for everyone. Find how he acts, and what that led to.",
     "slot": "theme",
     "label": "Theme",
     "icon": "glass",
     "twin": {
      "text": "Chezky's kite string tangled into a huge knot. His friend wanted to cut it. Chezky sat down and slowly picked at the loops, one by one. Soon the string was free.",
      "q": "What theme should end the summary?",
      "choices": [
       "Patience can untangle even a hard knot.",
       "Cutting a tangle is always the quickest fix when you are in a hurry.",
       "A friend always knows how to fix things.",
       "Kite string is hard to keep from tangling."
      ],
      "answer": "Patience can untangle even a hard knot.",
      "proof": [
       [
        "Chezky sat down and slowly picked at the loops, one by one"
       ],
       [
        "Soon the string was free"
       ]
      ],
      "hint": "A theme is a lesson for everyone. Find how he acts, and what that led to.",
      "proofAll": true,
      "partNote": "Good. Now find the next part of the answer."
     },
     "proofAll": true,
     "partNote": "Good. Now find the next part of the answer."
    }
   ]
  },
  {
   "type": "case",
   "title": "One more, with help: The Flat Tire",
   "pic": "/pics/t2c-bikes-parked-by-lake.webp",
   "alt": "Two bicycles parked on a sandy path beside a lake.",
   "text": "On a Sunday morning, Eli Rosen and his Zeidy rode their bikes around Lake Roland. Halfway around, Eli heard a loud pop. His front tire was flat, and they were far from home.\n\nThey walked the bikes up the hill to the house of Zeidy's friend, Reb Mordechai. He came out with a patch kit. He showed Eli how to find the hole: push the tube under water and watch for bubbles. Eli glued on the patch himself.\n\nThey rode home in time for lunch. That night, Eli asked his Abba for a patch kit of his own.",
   "asks": [
    {
     "q": "Which is the best summary of this story?",
     "choices": [
      "Eli's tire went flat far from home, but Zeidy's friend showed him how to patch it, and Eli glued it himself and asked for a patch kit of his own.",
      "Eli's tire went flat far from home, and he and Zeidy walked their bikes up a hill to the house of Zeidy's friend, Reb Mordechai and Zeidy stayed right beside him.",
      "Eli and Zeidy rode around Lake Roland, then rode home in time for lunch, and that night Eli asked his Abba for something he needed.",
      "Eli's tire went flat far from home, but Reb Mordechai fixed it all by himself while Eli watched, and then they rode home."
     ],
     "answer": "Eli's tire went flat far from home, but Zeidy's friend showed him how to patch it, and Eli glued it himself and asked for a patch kit of his own.",
     "proof": [
      [
       "His front tire was flat, and they were far from home"
      ],
      [
       "He showed Eli how to find the hole",
       "Eli glued on the patch himself",
       "push the tube under water and watch for bubbles."
      ],
      [
       "Eli asked his Abba for a patch kit of his own"
      ]
     ],
     "pickHint": "All four tell the story, but only one has the want, the problem, the help and the end.",
     "hint": "You need one proof for each part: the problem, what changes it, and how it ends. Tap one for each.",
     "slot": "sum",
     "label": "Summary",
     "icon": "what",
     "twin": {
      "text": "Yitzy's model plane would not fly. It nosedived every time. Abba showed him that one wing was bent. Yitzy straightened it, and the plane glided across the yard.",
      "q": "Which is the best summary of this story?",
      "choices": [
       "Yitzy's model plane would not fly, but Abba showed him a bent wing, and Yitzy straightened it, so the plane glided across the yard.",
       "Yitzy's model plane would not fly, and it nosedived every time, even when he threw it as hard as he could, again and again.",
       "Abba looked at the plane, and Yitzy was glad to have a father who knows so much about model planes.",
       "Yitzy's model plane would not fly, but Abba fixed it all by himself, and Yitzy only watched it glide."
      ],
      "answer": "Yitzy's model plane would not fly, but Abba showed him a bent wing, and Yitzy straightened it, so the plane glided across the yard.",
      "proof": [
       [
        "Yitzy's model plane would not fly"
       ],
       [
        "Abba showed him that one wing was bent"
       ],
       [
        "Yitzy straightened it, and the plane glided across the yard"
       ]
      ],
      "hint": "You need one proof for each part: the problem, what changes it, and how it ends. Tap one for each.",
      "proofAll": true,
      "partNote": "Good. Now find the next part of the answer."
     },
     "proofAll": true,
     "partNote": "Good. Now find the next part of the answer."
    },
    {
     "q": "What theme should end the summary?",
     "choices": [
      "When something goes wrong, you can learn to fix it yourself.",
      "Having your own tools keeps every trip safe, wherever you go.",
      "A friend of the family is the best person to fix things.",
      "It is best to stay close to home on a bike."
     ],
     "answer": "When something goes wrong, you can learn to fix it yourself.",
     "proof": [
      [
       "Eli glued on the patch himself"
      ],
      [
       "asked his Abba for a patch kit of his own"
      ]
     ],
     "pickHint": "Some choices are only near the lesson. Which one does the whole story prove?",
     "hint": "A theme is a lesson for everyone. Find how he acts, and what that led to.",
     "slot": "theme",
     "label": "Theme",
     "icon": "glass",
     "twin": {
      "text": "The faucet in Bubby's kitchen dripped all night. Instead of calling a plumber, Naftali watched how to fix it with Zeidy. Together they changed the washer. Now Naftali fixes every drip in the house.",
      "q": "What theme should end the summary?",
      "choices": [
       "Learning a new skill can turn a problem into a strength.",
       "It is smart to do jobs yourself and never pay someone to do them.",
       "A grandfather is the best teacher a boy can have.",
       "A small problem can keep a whole house awake."
      ],
      "answer": "Learning a new skill can turn a problem into a strength.",
      "proof": [
       [
        "Together they changed the washer"
       ],
       [
        "Now Naftali fixes every drip in the house"
       ]
      ],
      "hint": "A theme is a lesson for everyone. Find how he acts, and what that led to.",
      "proofAll": true,
      "partNote": "Good. Now find the next part of the answer."
     },
     "proofAll": true,
     "partNote": "Good. Now find the next part of the answer."
    }
   ]
  },
  {
   "type": "twins"
  },
  {
   "type": "check",
   "title": "Last story. You do it alone!",
   "pic": "/pics/core-c45-p-gadget.webp",
   "alt": "Boys in a basement workshop crowd around a table where one holds up a homemade gadget.",
   "picAfter": true,
   "unseen": true,
   "text": "Dovid built a flashing doorbell for his Bubby, who could not hear the bell anymore. He wired a bulb to the button and pressed it. Nothing. He checked every wire. Still nothing. He wanted to throw the whole thing in the trash.\n\nInstead, he carried it to the basement where his friends were working. “It won't light,” he said. Nosson looked closely. “Your battery is in backwards.”\n\nDovid flipped it, pressed the button, and the bulb flashed bright yellow. That Tuesday, when guests came, Bubby saw the light blink and hurried to the door, smiling.",
   "asks": [
    {
     "q": "Which is the best summary of this story?",
     "choices": [
      "Dovid wanted a flashing doorbell for Bubby, but it would not light until his friend Nosson found the backwards battery, and then Bubby saw the light when guests came.",
      "Dovid wanted a flashing doorbell for Bubby, but it would not light, so he checked every wire and wanted to throw the whole thing in the trash and was close to quitting for good.",
      "Nosson looked closely at something in the basement and noticed a battery, and the friends were all working there together on a project.",
      "Dovid wanted a flashing doorbell for Bubby, but it would not light until he threw it away and built a brand new one the next day."
     ],
     "answer": "Dovid wanted a flashing doorbell for Bubby, but it would not light until his friend Nosson found the backwards battery, and then Bubby saw the light when guests came.",
     "proof": [
      [
       "Dovid built a flashing doorbell for his Bubby"
      ],
      [
       "It won't light",
       "He checked every wire",
       "Nothing.",
       "Still nothing."
      ],
      [
       "Your battery is in backwards",
       "Bubby saw the light blink",
       "Dovid flipped it, pressed the button, and the bulb flashed bright yellow."
      ]
     ],
     "slot": "sum",
     "label": "Summary",
     "icon": "what",
     "proofAll": true
    },
    {
     "q": "What theme should end the summary?",
     "choices": [
      "When you are stuck, asking friends can help you solve it.",
      "Checking every wire carefully will fix any gadget.",
      "A gift for someone you love is worth building.",
      "Never give up, and keep working on it all by yourself."
     ],
     "answer": "When you are stuck, asking friends can help you solve it.",
     "proof": [
      [
       "carried it to the basement where his friends were working"
      ],
      [
       "Your battery is in backwards",
       "the bulb flashed bright yellow"
      ]
     ],
     "slot": "theme",
     "label": "Theme",
     "icon": "glass",
     "proofAll": true
    }
   ]
  },
  {
   "type": "done",
   "say": "You can sum up a story and end with its theme!",
   "pic": "/pics/core-c45-u41-opener.webp",
   "alt": "The boys of the crew work like detectives in a classroom office: one reads with a magnifying glass, one writes, one pins a map to the wall."
  }
 ],
 "next": [
  {
   "text": "Every morning, Meir raced onto the school bus to grab the seat by the window. One Monday, a new boy named Akiva got on. He stood in the aisle, holding his backpack tight, looking for a place. Nobody moved over.\n\nMeir looked at the window. He looked at Akiva. Then he slid to the aisle seat. “You can have the window,” he said.\n\nAkiva sat down and pointed out the trees he knew. By Friday, the two of them were sharing pretzels and laughing all the way to school.",
   "pic": "/pics/city-bus-seats-inside.webp",
   "alt": "Empty seats and yellow poles inside a bus.",
   "asks": [
    {
     "q": "Which is the best summary of this story?",
     "choices": [
      "Meir wanted the window seat, but a new boy had nowhere to sit, so he gave it up, and the two boys became friends.",
      "Meir raced onto the bus every morning to grab the window seat, and one Monday a new boy named Akiva got on and stood in the aisle.",
      "Akiva sat by the window and pointed out the trees he knew, and by Friday he and Meir were sharing pretzels and laughing.",
      "Meir wanted the window seat, but a new boy had nowhere to sit, so he kept the seat, and the new boy stood all the way."
     ],
     "answer": "Meir wanted the window seat, but a new boy had nowhere to sit, so he gave it up, and the two boys became friends.",
     "proof": [
      [
       "Every morning, Meir raced onto the school bus to grab the seat by the window"
      ],
      [
       "He stood in the aisle, holding his backpack tight, looking for a place",
       "Nobody moved over"
      ],
      [
       "You can have the window",
       "sharing pretzels and laughing",
       "Then he slid to the aisle seat."
      ]
     ],
     "slot": "sum",
     "label": "Summary",
     "icon": "what",
     "proofAll": true
    },
    {
     "q": "What theme should end the summary?",
     "choices": [
      "Giving up something small can help you make a friend.",
      "Being first on the bus means you get to choose the best seat.",
      "Being first gets you what you want.",
      "Friends are made by sharing food with them."
     ],
     "answer": "Giving up something small can help you make a friend.",
     "proof": [
      [
       "You can have the window",
       "Then he slid to the aisle seat."
      ],
      [
       "By Friday, the two of them were sharing pretzels and laughing"
      ]
     ],
     "slot": "theme",
     "label": "Theme",
     "icon": "glass",
     "proofAll": true
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0004",
   "text": "Yehuda was eleven now, and he had learned that choosing a box was serious business. You only got one. Then the flashlight landed on something he had never noticed before. It was pushed far back under the slanted roof, behind the trunk. It was a flat wooden box. The lock on the front was orange with rust. On the bottom was a small iron key, held on by a strip of old tape that had turned yellow and stiff.",
   "pic": "/pics/core-c45-b4-cover.webp",
   "alt": "A boy and his grandfather kneel in a dusty attic over an old wooden box.",
   "ask": {
    "q": "When was this box last opened?",
    "choices": [
     "Many years ago",
     "A few days ago",
     "Earlier this morning"
    ],
    "answer": "Many years ago",
    "proof": [
     "orange with rust",
     "turned yellow and stiff"
    ],
    "pickHint": "Look at the lock and the tape. What happens to metal and tape over a long time?",
    "hint": "Find the color of the lock, or what happened to the tape.",
    "slot": "old",
    "label": "Last opened?",
    "icon": "when",
    "kind": "inference from two clues",
    "twin": {
     "text": "The jar of buttons sat on the high shelf. A thick gray coat of dust covered its lid. A spider had spun a web from the jar to the wall.",
     "q": "When was this jar last used?",
     "choices": [
      "A long time ago",
      "A few days ago",
      "Earlier this morning"
     ],
     "answer": "A long time ago",
     "proof": [
      [
       "A thick gray coat of dust covered its lid."
      ],
      [
       "A spider had spun a web from the jar to the wall."
      ]
     ],
     "hint": "Look at the lid and the web. What builds up when nobody touches a thing?",
     "proofAll": true
    }
   }
  },
  {
   "from": "T-0052",
   "text": "Zeidy keeps bees in the garden behind the shul. He wears a veil, a net over his face. Avi visited the hive. Zeidy handed Avi a jar. The honey was unbelievably sweet. Avi took one careful taste from a spoon. He licked his lips and smiled. \"Can I have some more?\" he asked. Zeidy laughed and filled the spoon again.",
   "pic": "/pics/honey-bee-pollen-flower.webp",
   "alt": "A honey bee on a purple flower with a yellow center.",
   "ask": {
    "q": "What is a veil?",
    "choices": [
     "A cover for the face.",
     "A box where the bees make honey.",
     "A jar of honey."
    ],
    "answer": "A cover for the face.",
    "proof": [
     "He wears a veil, a net over his face."
    ],
    "pickHint": "A new word? Read on. Look at the words right after it.",
    "hint": "Read on. Tap the sentence where a clue follows the new word.",
    "showWhy": "Right after veil: a net over his face. A veil covers his head and face.",
    "slot": "veil",
    "icon": "what",
    "label": "veil:",
    "kind": "fix-up: read on (new word)",
    "twin": {
     "text": "Shloimy sat in the kayak, a small, narrow boat. He paddled it across the lake.",
     "q": "What is a kayak?",
     "choices": [
      "A slim boat you paddle.",
      "A big ship with tall sails.",
      "A lake in the woods."
     ],
     "answer": "A slim boat you paddle.",
     "proof": [
      "Shloimy sat in the kayak, a small, narrow boat."
     ],
     "hint": "Read on. Look at the words right after the new word."
    }
   }
  },
  {
   "from": "T-0051",
   "text": "For three days, rain poured down on the hills. As a result, the creek behind the shul rose over its banks. After that, the old wooden bridge was under water. Unlike the old bridge, the new stone bridge stood high above the creek. So the boys could still walk to cheder.",
   "pic": "/pics/read-lit-flooded-creek.webp",
   "alt": "Two boys with backpacks stop by a fast brown creek in the woods.",
   "ask": {
    "q": "What made the creek spill out of its banks?",
    "choices": [
     "A long, heavy storm.",
     "The old wooden bridge was under water.",
     "The new stone bridge stood high above it."
    ],
    "answer": "A long, heavy storm.",
    "proof": [
     "For three days, rain poured down on the hills."
    ],
    "pickHint": "As a result shows an effect. The cause is told just before it.",
    "hint": "Find As a result. What made that happen? Read the line before.",
    "showWhy": "As a result comes after the rain. Three days of rain made the creek rise.",
    "slot": "rain",
    "icon": "glass",
    "label": "As a result:",
    "kind": "signal: cause and effect",
    "twin": {
     "text": "The wind blew hard all night. As a result, the sukkah walls fell flat. Abba fixed them in the morning.",
     "q": "What knocked the sukkah down?",
     "choices": [
      "A hard gust once it was dark.",
      "Abba in the morning.",
      "The sukkah falling flat."
     ],
     "answer": "A hard gust once it was dark.",
     "proof": [
      "The wind blew hard all night."
     ],
     "hint": "Find As a result. The cause is just before it."
    }
   }
  }
 ]
}));
