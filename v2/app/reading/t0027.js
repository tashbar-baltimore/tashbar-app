/* v2/app/reading/t0027.js: Reading Grade 6, Review Room T-0027 (version 4) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0027.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0027.L06', game: { game: 'word-tower', skill: 'RDG.RR0027.L06' } }, {
 "id": "rd-t0027",
 "rr": "T-0027",
 "version": 4,
 "skill": "I can tell how an author builds a narrator's point of view: the words he uses to judge, the facts he reports, and what he misses, and I can see when his view changes.",
 "builds": [
  "Strand 4 'Point of view and the author', Grade 5: T-0026 READ.LIT.L06.12 The Narrator's View",
  "Strand 1 'Prove it with the text', Grade 6: T-0007 READ.COMP.L07.01 Show Me the Proof"
 ],
 "grade": "6",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/city-bus-seats-inside.webp",
   "alt": "Seats and yellow poles inside an empty city bus.",
   "title": "The Boy at the Back of the Bus",
   "say": "Chaim tells you about the new boy on his bus. Chaim is sure he is right about him. But an 'I' narrator can only tell what he sees and thinks. How does the author let you see more?",
   "button": "Open the story"
  },
  {
   "type": "tip",
   "say": "How an author builds a narrator's point of view",
   "rows": [
    {
     "slot": "teller",
     "say": "Who tells it? 'I', 'me', 'my' means a narrator inside the story. We only get his eyes and his thoughts."
    },
    {
     "slot": "miss",
     "say": "Split facts from judging words. Facts: what he saw. Judging words: what he decided it means. A careful reader keeps the facts and checks the judgments."
    },
    {
     "slot": "change",
     "say": "Watch for the moment the narrator learns something. The author shows a change in what he says and does."
    }
   ],
   "button": "Let's read",
   "pic": "/pics/t2c-old-door-keyhole.webp",
   "alt": "An old iron keyhole and handle on a wooden door."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 5",
   "pic": "/pics/read-lit-relay-race.webp",
   "alt": "A relay race in a park: a boy runs to the finish ribbon while his teammates cheer.",
   "picAfter": true,
   "text": "From the back of the crowd at the Lag Ba'Omer race, I could see only hats and shoulders. Then a big cheer went up. “He won!” someone shouted. I cheered too, though I had no idea which boy had won.",
   "ask": {
    "q": "Why can't the teller say which boy won?",
    "choices": [
     "His spot in the crowd blocks his view",
     "He was too busy cheering to watch the race at all",
     "He did not care who won, so he did not look"
    ],
    "answer": "His spot in the crowd blocks his view",
    "proof": [
     "From the back of the crowd at the Lag Ba'Omer race, I could see only hats and shoulders."
    ],
    "pickHint": "Think about his spot. Where is he standing, and what can he see from there?",
    "hint": "Find the line that tells where he stands and what he sees.",
    "showWhy": "He stood at the back and saw only hats. From there he could not see who won.",
    "kind": "review: how a teller's spot colors what he can tell (Grade 5)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/city-bus-seats-inside.webp",
   "alt": "Seats and yellow poles inside an empty city bus.",
   "text": "I want to say up front that I am a fair person. Everybody in my class will tell you so. So believe me when I say this. Reuven Adler was the most stuck-up boy ever to ride the number 27 bus.\n\nHe moved to our block in Cheshvan. Every morning he got on two stops after me. He walked straight past the seat I had saved and sat in the very last row. He never said good morning. He never asked about the Orioles. He just stared out the window with his bag pressed against his chest, as if we wanted to steal it.",
   "say": "Watch me read a narrator. Chaim tells this story himself, so we see Reuven only through Chaim's eyes.",
   "demo": [
    {
     "say": "'I', 'my', 'me': the narrator is inside the story. And look how he starts: he tells us he is fair. A narrator who has to tell you that is one to watch.",
     "mark": "I want to say up front that I am a fair person."
    },
    {
     "say": "Now look at these words. These are judging words, Chaim's opinion of Reuven, not facts.",
     "mark": "the most stuck-up boy ever"
    },
    {
     "say": "But Chaim also reports facts: the last row, the bag held tight. He decides what they mean. We will keep the facts and check his judgment as we read.",
     "mark": "sat in the very last row.|with his bag pressed against his chest,"
    }
   ],
   "fill": {
    "slot": "teller",
    "with": "Chaim, about himself (I)"
   }
  },
  {
   "type": "page",
   "pic": "/pics/city-bus-seats-inside.webp",
   "alt": "Seats and yellow poles inside a city bus.",
   "text": "My friend Shloimy said maybe Reuven was shy. I said shy people still say good morning. Shloimy said maybe in his old city they didn't. I said Cleveland is not the moon.\n\nThe strange part was where he got off. Our yeshiva is on Park Heights, but Reuven never got off there. He rode three more stops and climbed down at the big gray hospital on the corner. Then, at about ten o'clock, he walked into class with a late note. Every single day. Rabbi Stern never said a word to him about it. To me that proved it. Some boys get special treatment.",
   "ask": {
    "q": "How does Chaim explain why Rabbi Stern lets Reuven come in late?",
    "choices": [
     "He decides Reuven is a favorite who gets away with things.",
     "He thinks Shloimy is right, and Reuven is just shy about being late.",
     "He thinks Rabbi Stern never notices when Reuven walks in at ten."
    ],
    "answer": "He decides Reuven is a favorite who gets away with things.",
    "proof": [
     "Some boys get special treatment.",
     "To me that proved it."
    ],
    "hint": "Find the end of the page, where Chaim says what the late notes 'proved' to him.",
    "pickHint": "Chaim does not ask anyone. He decides. What does he decide?",
    "twin": {
     "text": "Every Friday, Akiva leaves the game early. He says he has to go home. I think we all know the truth: he can't stand losing. Some boys just quit when it gets hard.",
     "q": "How does the narrator explain why Akiva leaves the game early?",
     "choices": [
      "He decides Akiva is a sore loser",
      "He believes Akiva really has to go home",
      "He thinks Akiva is bored with the game"
     ],
     "answer": "He decides Akiva is a sore loser",
     "proof": [
      "I think we all know the truth: he can't stand losing.",
      "Some boys just quit when it gets hard."
     ],
     "hint": "Split what Akiva says from what the narrator decides. Find the narrator's judging words.",
     "pic": "/pics/bake-shabbos-street.webp",
     "alt": "Fathers and boys carry white boxes and braided challahs past a glowing bakery window toward a lit shul at sunset."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-hospital-hallway-bright.webp",
   "alt": "A long, bright hospital hallway with doors on both sides.",
   "order": "g6-bus-hospital-door",
   "text": "I decided to find out what was so special about him. On Thursday I didn't get off at Park Heights either. I stayed in my seat, slid down low, and rode to the hospital stop.\n\nReuven got off and stopped at the little store in the lobby. He bought one bottle of apple juice and one newspaper. Then he took the elevator to the fourth floor. I took the stairs, which is why I was breathing like a train when I got there. Through a glass door I saw a man in a bed with tubes in his arm. Reuven pulled a chair close and unfolded the newspaper. He began to read it aloud, slowly, page by page.",
   "ask": {
    "q": "What does Chaim see that his idea about Reuven cannot explain?",
    "choices": [
     "He spends his mornings caring for a sick man.",
     "He stops at the lobby store for a snack and a paper.",
     "He goes to the fourth floor to see a doctor for himself."
    ],
    "answer": "He spends his mornings caring for a sick man.",
    "proof": [
     "Reuven pulled a chair close and unfolded the newspaper.",
     "He began to read it aloud, slowly, page by page."
    ],
    "hint": "Look through the glass door with Chaim. What is Reuven doing in that room?",
    "pickHint": "A stuck-up boy who gets special treatment would not spend his mornings doing what?",
    "twin": {
     "text": "I was sure Meir only cared about winning the spelling bee. Then, after he lost in the last round, I saw him walk over to the boy who won. He shook his hand and helped him carry his prize to the car.",
     "q": "What does the narrator see that his idea about Meir cannot explain?",
     "choices": [
      "Meir is kind to the boy who beat him",
      "Meir loses in the last round of the bee",
      "Meir cares only about the prize"
     ],
     "answer": "Meir is kind to the boy who beat him",
     "proof": [
      "He shook his hand and helped him carry his prize to the car."
     ],
     "hint": "First find the narrator's idea about Meir. Then find what Meir does after the bee that does not fit it.",
     "pic": "/pics/core-c45-p-spell.webp",
     "alt": "Two boys at microphones on a stage as the school watches"
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/long-white-hallway-wood-floor.webp",
   "alt": "A long white hallway with a wooden floor.",
   "order": "g6-bus-nurse-hall",
   "text": "I should have gone back to yeshiva right then. Instead I stood there in the hall like a coat rack. A nurse came by with a cart and smiled at me.\n\n\"You must be a friend of Reuven's,\" she said. \"That boy comes every morning before school. His father can't see the print anymore, so Reuven reads him the sports page and the weather. Then he runs to catch the next bus.\"\n\nI did not answer. My face was hot. I was thinking about the bag he always held so tight, and how I had decided he was guarding it from us. It was the newspaper. He was keeping it flat for his father.",
   "ask": {
    "q": "Which fact from the start of the story does Chaim now read in a new way?",
    "choices": [
     "The bag Reuven held so tight.",
     "The way Reuven ran to catch the bus.",
     "That Reuven read the sports page."
    ],
    "answer": "The bag Reuven held so tight.",
    "proof": [
     "He was keeping it flat for his father.",
     "I was thinking about the bag he always held so tight, and how I had decided he was guarding it from us.",
     "It was the newspaper."
    ],
    "hint": "Go back to the first page in your mind. What did Reuven hold against his chest? Now find what it really was.",
    "pickHint": "Think back to the first page. What did Chaim think Reuven was guarding?",
    "twin": {
     "text": "All week, Gershon came to minyan with ink on his hands. I thought he was too lazy to wash. On Thursday I found out he spends every night writing letters for the old men at the home. The ink was from their letters.",
     "q": "Which fact from the start does the narrator now read in a new way?",
     "choices": [
      "The ink on Gershon's hands",
      "That Gershon came to minyan all week",
      "The old men at the home"
     ],
     "answer": "The ink on Gershon's hands",
     "proof": [
      "The ink was from their letters."
     ],
     "hint": "Find what the narrator learns on Thursday. Which early detail does it explain?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-bus-seats-rainy-window.webp",
   "alt": "Rows of empty red bus seats beside a foggy window.",
   "text": "The next morning I got on the bus and walked to the last row. I sat down next to Reuven. He looked at me the way you look at a dog that might snap at you.\n\n\"Good morning,\" I said.\n\n\"Good morning,\" he said, carefully.\n\nI wanted to tell him I knew. I wanted to tell him I was sorry for a hundred things he had never heard me say. Instead I said, \"Did your father hear the Orioles lost again?\"\n\nReuven stared at me. Then, for the first time since Cheshvan, he laughed. \"He said it was the best news he'd had all week,\" he said. \"He's a Yankees fan.\"",
   "ask": {
    "q": "How does the author show that Chaim's view of Reuven has changed?",
    "choices": [
     "Chaim goes to Reuven's row and greets him first.",
     "Chaim tells Reuven he is sorry for what he thought.",
     "Chaim waits for Reuven to say good morning first."
    ],
    "answer": "Chaim goes to Reuven's row and greets him first.",
    "proof": [
     [
      "I sat down next to Reuven.",
      "The next morning I got on the bus and walked to the last row."
     ],
     "\"Good morning,\" I said."
    ],
    "proofAll": true,
    "partNote": "Yes, that is one thing he does. Now find what he says first.",
    "hint": "The author does not say 'Chaim changed.' Look at what Chaim does and says. Where does he sit? Who speaks first?",
    "pickHint": "Watch his actions, not a speech. Where does he go on the bus?",
    "twin": {
     "text": "For a month, Yehuda would not sit near the new boy, Tuvia. After the trip, things were different. At lunch on Monday, Yehuda carried his tray across the room. He sat down across from Tuvia and passed him the salt.",
     "q": "How does the author show that Yehuda's view of Tuvia has changed?",
     "choices": [
      "He goes over and joins the new boy",
      "Yehuda tells Tuvia he was wrong about him",
      "Yehuda stays away from Tuvia at lunch"
     ],
     "answer": "He goes over and joins the new boy",
     "proof": [
      "At lunch on Monday, Yehuda carried his tray across the room.",
      "He sat down across from Tuvia and passed him the salt."
     ],
     "hint": "The author never says his view changed. Look at what Yehuda does on Monday."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/eyeglasses-wooden-frame.webp",
   "alt": "A pair of eyeglasses on a wooden table.",
   "text": "I still think I am a fair person. But I have learned that being fair takes more than a pair of eyes and a loud opinion. I saw everything Reuven did for two months: the last row, the tight bag, the late notes. I saw all of it, and I understood none of it.\n\nNow we ride to the hospital together on Thursdays. I hold the apple juice. Reuven reads the sports page. His father argues with every word of it, and the nurse says he has not been this lively in weeks.",
   "ask": {
    "q": "Looking back, what does Chaim admit about the way he told the start of the story?",
    "choices": [
     "His facts were right, but his judgments were wrong.",
     "He made up the facts about the last row and the late notes.",
     "He was right about Reuven all along."
    ],
    "answer": "His facts were right, but his judgments were wrong.",
    "proof": [
     "I saw all of it, and I understood none of it."
    ],
    "hint": "Find the sentence where Chaim says what he saw, and what he did not understand.",
    "pickHint": "Did Chaim get the facts wrong, or what they meant?",
    "twin": {
     "text": "I told everyone the new rebbi was too strict. I had seen him take away three phones in one day. Now I know those boys were filming the test. I saw what he did. I just never asked why.",
     "q": "Looking back, what does the narrator admit about the way he first told it?",
     "choices": [
      "He saw what happened but judged it wrong",
      "He made up the story about the phones",
      "He was right that the rebbi is too strict"
     ],
     "answer": "He saw what happened but judged it wrong",
     "proof": [
      "I saw what he did.",
      "I just never asked why."
     ],
     "hint": "Did he get the facts wrong, or what they meant? Find where he looks back at himself."
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/t2c-hospital-hallway-bright.webp",
   "alt": "A long, bright hospital hallway with doors on both sides.",
   "q": "Was Reuven really stuck up? Say it with proof.",
   "answers": [
    {
     "t": "No. He was caring for his father",
     "ok": true
    },
    {
     "t": "Yes. He never said good morning",
     "why": "He was quiet, but he spent every morning reading to his father."
    },
    {
     "t": "Yes. Rabbi Stern gave him special treatment",
     "why": "His late notes came from his mornings at the hospital."
    }
   ],
   "proofs": [
    {
     "t": "His father can't see the print anymore, so Reuven reads him the sports page and the weather.",
     "ok": true,
     "why": "The nurse tells why he comes: his father can't see to read."
    },
    {
     "t": "Some boys get special treatment.",
     "why": "That is Chaim's judging, not a fact."
    },
    {
     "t": "He never said good morning.",
     "why": "That is a fact, but it does not show why he was quiet."
    }
   ]
  },
  {
   "type": "solved",
   "say": "You saw past the narrator!",
   "stamp": "Seen clearly!",
   "button": "A new story ▶",
   "pic": "/pics/t2c-glass-apple-juice.webp",
   "alt": "A glass of apple juice next to an apple."
  },
  {
   "type": "case",
   "title": "New story: Out at Second",
   "pic": "/pics/baseball-glove-on-grass.webp",
   "alt": "A baseball glove holding a ball, lying on the grass.",
   "text": "Everyone knows Dov Weiss cannot referee. Last Sunday he called me out at second base, when my foot was on the bag first. I was there. I know. Then he gave Yanky's team an extra turn, just because Yanky asked nicely. Afterward I told the whole bench that Dov needs glasses.\n\nMy little brother Shimmy was keeping score on the fence. He said Dov had called his own cousin out twice that day too. I told Shimmy that cousins don't count.\n\nShimmy said, \"You were sliding with your eyes closed. You always do.\" I did not answer him. I was busy looking for my glove.",
   "asks": [
    {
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
    },
    {
     "q": "Which detail makes the reader doubt the narrator?",
     "choices": [
      "Someone else says he could not have seen the play.",
      "Dov gave Yanky's team an extra turn just for asking nicely.",
      "The narrator told the whole bench that Dov needs glasses."
     ],
     "answer": "Someone else says he could not have seen the play.",
     "proof": [
      "\"You were sliding with your eyes closed."
     ],
     "hint": "Someone else in the story saw the play too. What does he say?",
     "pickHint": "Which choice shows the narrator could not see the play well?",
     "slot": "miss",
     "twin": {
      "text": "I am sure Zev took my pencil case. It was on my desk, and then it was gone, and Zev sits right behind me. My friend Noach pointed under my chair. “Is that it, next to your bag?” he asked.",
      "q": "Which detail makes the reader doubt the narrator?",
      "choices": [
       "Someone else finds it close by",
       "Zev sits right behind the narrator",
       "The case was on his desk before"
      ],
      "answer": "Someone else finds it close by",
      "proof": [
       "My friend Noach pointed under my chair.",
       "Is that it, next to your bag?"
      ],
      "hint": "Someone else in the story looks too. What does he notice?"
     }
    }
   ],
   "more": [
    {
     "text": "Everybody knows Yossi Klein is the worst goalie in the league. On Sunday he let in three goals, and our team lost. I scored our only goal myself, in the first minute. After the game I told the whole team that Yossi should play somewhere else.\n\nMy cousin Aharon was watching from the bleachers. He said Yossi had stopped eleven shots that day.\n\nAharon said, \"Our defense ran up the field and left him alone every time. You did too.\" I did not answer him. I was busy tying my shoe.",
     "pic": "/pics/soccer-ball-on-grass.webp",
     "alt": "A white soccer ball with colored patterns lying on green grass.",
     "asks": [
      {
       "q": "What is the narrator's view of Yossi?",
       "choices": [
        "Yossi is a bad goalie.",
        "Yossi saved the game for the team.",
        "Yossi is a good goalie who had one bad day"
       ],
       "answer": "Yossi is a bad goalie.",
       "proof": [
        "Everybody knows Yossi Klein is the worst goalie in the league.",
        "After the game I told the whole team that Yossi should play somewhere else."
       ],
       "pickHint": "Does the narrator like the way Yossi plays?",
       "hint": "Read the first sentence. How does the narrator judge Yossi?",
       "slot": "teller"
      },
      {
       "q": "Which detail makes the reader doubt the narrator?",
       "choices": [
        "Someone else says the team left Yossi alone.",
        "Yossi let in three goals, and the team lost.",
        "The narrator told the team Yossi should play somewhere else."
       ],
       "answer": "Someone else says the team left Yossi alone.",
       "proof": [
        "Our defense ran up the field and left him alone every time."
       ],
       "pickHint": "Which choice shows Yossi was not the real problem?",
       "hint": "Someone else in the story watched the game too. What does he say?",
       "slot": "miss"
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
   "pic": "/pics/neighborhood-rowhouses.webp",
   "alt": "A row of brick houses along a city street, with cars parked in front.",
   "picAfter": true,
   "text": "Mr. Klein shouts at us every afternoon. My friends and I play ball in front of his house, on the flattest street on the block. Every day he leans over his rail and calls, \"Sidewalk! Sidewalk!\" We named him the Siren.\n\nOn Tuesday our ball bounced off Yossi's knee and rolled out between two parked cars. Yossi ran after it. A delivery truck came around the corner, much too fast. Mr. Klein was down his steps before we could move, and he pulled Yossi back by his jacket. The truck roared past. Mr. Klein's hands were shaking. He sat down on his bottom step and said nothing at all.\n\nSince Tuesday, nobody calls him the Siren. We play on the sidewalk now, and we wave when we pass his porch.",
   "asks": [
    {
     "q": "Who is telling this story?",
     "choices": [
      "One of the boys, in first person",
      "Yossi, in first person",
      "A narrator outside the story who knows everyone's thoughts"
     ],
     "answer": "One of the boys, in first person",
     "proof": [
      "My friends and I play ball",
      "Mr. Klein shouts at us every afternoon.",
      "We named him the Siren.",
      "We play on the sidewalk now, and we wave when we pass his porch."
     ],
     "slot": "teller",
     "label": "Who tells it?"
    },
    {
     "q": "Which words are the boys' judgment of Mr. Klein, not a plain fact?",
     "choices": [
      "A name that makes him sound like a loud alarm",
      "A truck came around the corner, much too fast",
      "Mr. Klein’s hands were shaking"
     ],
     "answer": "A name that makes him sound like a loud alarm",
     "proof": [
      "We named him the Siren."
     ],
     "slot": "judge",
     "icon": "glass",
     "label": "judging:"
    },
    {
     "q": "What did the boys fail to understand about Mr. Klein?",
     "choices": [
      "He shouted to keep them safe from cars.",
      "He wanted them to stop playing ball near his house.",
      "He was angry at Yossi for running after the ball."
     ],
     "answer": "He shouted to keep them safe from cars.",
     "proof": [
      "Sidewalk! Sidewalk!",
      "he pulled Yossi back by his jacket."
     ],
     "slot": "miss",
     "label": "Missed?",
     "proofAll": true
    },
    {
     "q": "How does the narrator's view of Mr. Klein change?",
     "choices": [
      "He now sees Mr. Klein as someone looking out for them.",
      "He feels sorry for him because he sat alone.",
      "He still thinks Mr. Klein is a nuisance, but is less loud about it."
     ],
     "answer": "He now sees Mr. Klein as someone looking out for them.",
     "proof": [
      "We play on the sidewalk now, and we wave when we pass his porch.",
      "Since Tuesday, nobody calls him the Siren."
     ],
     "slot": "change",
     "label": "View now?"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can tell how an author builds a narrator's point of view, and see past it!",
   "pic": "/pics/g7-lit-new-boy-seat.webp",
   "alt": "In a classroom, a boy keeps his hand on the empty chair beside him and smiles at a shy new boy."
  }
 ],
 "next": [
  {
   "text": "My new chavrusa, Eliezer, yawns all through first seder. Huge yawns, with his whole face. I was sure he thought the Gemara was boring, and to be honest, it made me feel boring too. Then on Friday I went to Gold's Bakery at six in the morning for my mother's challah order. Eliezer was behind the counter in a white apron, flour up to his elbows, sliding trays out of the oven. \"My uncle's helper is sick,\" he said. \"I've been here since four.\" On Sunday I brought him a coffee before seder. He drank it in three gulps and asked me the hardest question I had heard all week.",
   "pic": "/pics/w48-bakery-friday.webp",
   "alt": "Friday morning in a kosher bakery: a boy braids challah while friends watch.",
   "asks": [
    {
     "q": "What did the narrator first decide about Eliezer?",
     "choices": [
      "That Eliezer found their learning boring.",
      "That Eliezer was sick.",
      "That Eliezer did not like the narrator."
     ],
     "answer": "That Eliezer found their learning boring.",
     "proof": [
      "I was sure he thought the Gemara was boring,"
     ],
     "slot": "teller",
     "label": "First view?"
    },
    {
     "q": "What did the narrator miss?",
     "choices": [
      "Eliezer was tired from working at the bakery before dawn.",
      "Eliezer did not need the coffee.",
      "Eliezer was a baker's son."
     ],
     "answer": "Eliezer was tired from working at the bakery before dawn.",
     "proof": [
      "\"I've been here since four.\""
     ],
     "slot": "miss",
     "label": "Missed?"
    },
    {
     "q": "How does the narrator's view of Eliezer change?",
     "choices": [
      "He now respects Eliezer and wants to be kind to him.",
      "He still thinks Eliezer finds their learning boring.",
      "He is angry that Eliezer yawned all through seder."
     ],
     "answer": "He now respects Eliezer and wants to be kind to him.",
     "proof": [
      "Eliezer was behind the counter in a white apron, flour up to his elbows, sliding trays out of the oven.",
      "On Sunday I brought him a coffee before seder."
     ],
     "proofAll": true,
     "slot": "change",
     "label": "View now?"
    }
   ]
  }
 ],
 "mix": [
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
  },
  {
   "from": "T-0007",
   "text": "Every Friday, Yehuda checked the lost-and-found box in the shul lobby. This week, under three gloves and a single sock, he found a dark blue siddur. Its corners were soft and rounded, and the pages for Minchah were gray at the edges. A thin ribbon marked the page for Tefillas HaDerech, the prayer for people going on a trip. Inside the cover, in faded pencil, someone had written two letters: M.K. Yehuda carried it to Reb Moshe, the gabbai. Reb Moshe turned it over slowly and smiled.\n\n\"Whoever owns this,\" he said, \"is going to be very glad on Sunday.\"",
   "pic": "/pics/read-comp-lost-siddur.webp",
   "alt": "In a shul lobby an older man with a white beard lifts a dark blue siddur out of a lost-and-found box for a happy boy.",
   "ask": {
    "q": "What does the siddur show about its owner?",
    "choices": [
     "He bought it only a week ago",
     "He has used it for years",
     "He hardly ever opened it at all"
    ],
    "answer": "He has used it for years",
    "proof": [
     "Its corners were soft and rounded",
     "the pages for Minchah were gray at the edges"
    ],
    "pickHint": "Look at how worn the siddur is. New books do not look like this.",
    "hint": "Find the words about the corners or the pages. That is your clue.",
    "slot": "used",
    "label": "How he used it",
    "icon": "what",
    "kind": "inferred: object clue",
    "twin": {
     "text": "Under a bench in shul, Ari found an old tefillin bag. Its velvet was thin and faded. The zipper pull was worn smooth from many hands.",
     "q": "What does the bag show about its owner?",
     "choices": [
      "He has used it for many years",
      "He bought it last week",
      "He hardly ever takes it out to use it"
     ],
     "answer": "He has used it for many years",
     "proof": [
      "Its velvet was thin and faded.",
      "The zipper pull was worn smooth from many hands."
     ],
     "hint": "Look at how worn the bag is. New bags do not look like this."
    }
   }
  }
 ]
}));
