/* v2/app/reading/t0019.js: Reading Grade 5, Review Room T-0019 (version 6) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0019.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0019.L05', game: { game: 'word-tower', skill: 'RDG.RR0019.L05' } }, {
 "id": "rd-t0019",
 "rr": "T-0019",
 "version": 6,
 "skill": "I can compare two characters, show how they act on each other, and tell how each one changes, with proof from the story for both.",
 "builds": [
  "G4 T-0018 READ.LIT.L05.04 Trait Detective (traits from words, actions, thoughts)",
  "READ.LIT.L06.01 Compare Characters",
  "Strand 1, Prove it with the text (pick and prove)"
 ],
 "grade": "5",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/read-flu-paper-tower.webp",
   "alt": "In a bakery kitchen, Tzvi Hirsch holds up a roll of paper, grinning, while Binyamin carefully tests a paper tube. Folded paper triangles lie on the table.",
   "title": "The New Partners",
   "say": "Tzvi Hirsch is fast. Binyamin is careful. Their teacher makes them partners for the science fair. Read the whole play and find how each boy changes the other.",
   "button": "Open the play"
  },
  {
   "type": "tip",
   "say": "How two characters change each other",
   "rows": [
    {
     "slot": "who",
     "say": "Before: what is each one like at the start?"
    },
    {
     "slot": "what",
     "say": "Together: what does one say or do to the other?"
    },
    {
     "slot": "glass",
     "say": "After: how is he different at the end? Do it for BOTH characters."
    },
    {
     "slot": "when",
     "say": "Careful: 'one is fast and one is slow' only tells what they are like. A change needs a before and an after."
    }
   ],
   "button": "Show me",
   "pic": "/pics/t2c-two-puzzle-pieces.webp",
   "alt": "Two white puzzle pieces side by side on a red cloth."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 4",
   "pic": "/pics/old-shul-interior-wooden-benches.webp",
   "alt": "Inside an old shul: rows of wooden benches, white pillars and a balcony all around.",
   "picAfter": true,
   "text": "Every morning, Shimon came to shul early. He put a siddur at every seat. When the men thanked the gabbai for it, Shimon just smiled and said nothing.",
   "ask": {
    "q": "What kind of boy is Shimon?",
    "choices": [
     "Proud, and he wants everyone to thank him for it",
     "Lazy, and he gets to shul late",
     "Helpful, and he does not need thanks"
    ],
    "answer": "Helpful, and he does not need thanks",
    "proof": [
     "He put a siddur at every seat.",
     "Shimon just smiled and said nothing."
    ],
    "proofAll": true,
    "partNote": "That shows he helps. Now find what he does when someone else gets the thanks.",
    "pickHint": "Look at what Shimon does each morning, and what he does when the men thank someone else.",
    "hint": "Actions show what a boy is like. Find what he does, then how he acts when he is not thanked.",
    "showWhy": "He sets out every siddur, but lets the gabbai get the thanks. He helps quietly.",
    "kind": "review: a trait from actions (Grade 4)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/core-c45-b4-ch1-photo.webp",
   "alt": "On Chanukah night a grandfather in a cap stands by a lit menorah holding an old photograph; his grandson watches from the doorway.",
   "text": "Last year, Zeidy Yonah hardly spoke. He sat by the window and looked at the street.\n\nThen Nachum showed him how to make a video call. Now Zeidy calls his brother in Haifa every Sunday, and the whole house hears him laugh.\n\nNachum used to think old stories were boring. But Zeidy began to tell him about the shul he grew up in, and the boat that brought him here. Now Nachum asks every Motzei Shabbos, \"Zeidy, tell me another one.\"",
   "say": "Watch me show how two characters change each other.",
   "demo": [
    {
     "say": "Before: Zeidy is quiet and alone.",
     "mark": "Zeidy Yonah hardly spoke."
    },
    {
     "say": "What Nachum did, and Zeidy after: he calls his brother and laughs.",
     "mark": "Nachum showed him how to make a video call.|the whole house hears him laugh."
    },
    {
     "say": "Now the other way. Before: Nachum thinks old stories are boring.",
     "mark": "Nachum used to think old stories were boring."
    },
    {
     "say": "What Zeidy did, and Nachum after: he asks for more. Each one changed the other.",
     "mark": "Zeidy began to tell him about the shul he grew up in|Zeidy, tell me another one."
    }
   ],
   "fill": {
    "slot": "demo",
    "with": "Zeidy and Nachum"
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-cast-tzvi.webp",
   "alt": "Tzvi Hirsch Gold, a grinning boy in a kippah and a green apron, hands on his hips.",
   "text": "Mr. Halpern's classroom, the week before the science fair. Mr. Halpern holds a list.\n\nMR HALPERN: This year, everyone works with a partner. Binyamin Yusupov, your partner is Tzvi Hirsch Gold.\n\nTZVI HIRSCH: Binyamin? Mr. Halpern, he's the slowest person in Baltimore!\n\nBINYAMIN: I am not slow. I am careful.\n\nTZVI HIRSCH: Careful is slow wearing a nice hat.",
   "ask": {
    "q": "What does Tzvi Hirsch think of Binyamin at the start?",
    "choices": [
     "That Binyamin rushes too much and makes a mess of things",
     "That being careful is just a fancy way of being slow",
     "That Binyamin is the best partner he could get"
    ],
    "answer": "That being careful is just a fancy way of being slow",
    "proof": [
     "Careful is slow wearing a nice hat."
    ],
    "pickHint": "Read Tzvi Hirsch's joke about the hat. What is he saying careful really is?",
    "hint": "Find Tzvi Hirsch's last line.",
    "twin": {
     "text": "The rebbe put Gedalya in Shaya's group for the Chumash project. Shaya groaned. “Gedalya? He reads one pasuk all morning!” he whispered.",
     "q": "What does Shaya think of Gedalya?",
     "choices": [
      "That Gedalya is much too slow to help",
      "That Gedalya will finish the project for the group",
      "That the Chumash project is too easy for them"
     ],
     "answer": "That Gedalya is much too slow to help",
     "proof": [
      "He reads one pasuk all morning!"
     ],
     "hint": "Read what Shaya whispers. What is he saying about how Gedalya works?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/read-flu-paper-tower.webp",
   "alt": "In a bakery kitchen, Tzvi Hirsch holds up a roll of paper, grinning, while Binyamin carefully tests a paper tube. Folded paper triangles lie on the table.",
   "text": "MR HALPERN: Then you will both learn something. Your project: build a tower out of paper, as tall as a ruler, that holds one pound of pennies on top.\n\nNARRATOR: The next day, in Tzvi Hirsch's kitchen, behind the bakery.\n\nTZVI HIRSCH: Okay, I've got it! We roll the paper into tubes, glue them, done. Let's go!\n\nBINYAMIN: Wait. Before we glue anything, let's test one tube.\n\nTZVI HIRSCH: Test? Why test? Tubes are strong. Everybody knows that.",
   "ask": {
    "q": "How are the two partners different?",
    "choices": [
     "Both boys want to roll the paper and glue it right away",
     "Binyamin has the quick plan; Tzvi Hirsch wants to test",
     "Tzvi Hirsch rushes; Binyamin wants to test first"
    ],
    "answer": "Tzvi Hirsch rushes; Binyamin wants to test first",
    "proof": [
     [
      "We roll the paper into tubes, glue them, done.",
      "Let's go!"
     ],
     [
      "Wait.",
      "Before we glue anything, let's test one tube."
     ]
    ],
    "pickHint": "Who says 'Let's go'? Who says 'Wait'?",
    "hint": "Find what each boy says about the glue.",
    "proofAll": true,
    "partNote": "That shows Tzvi Hirsch. Now find Binyamin's words.",
    "slot": "diff",
    "fill": "Rush vs. test first",
    "twin": {
     "text": "Saba and Eli set up the new bookcase. Eli tore open the box and grabbed the screws. Saba sat down with the paper of steps. “First we read how it goes together,” he said.",
     "q": "How are Saba and Eli different?",
     "choices": [
      "Saba grabs the screws first; Eli wants to read the steps",
      "Eli jumps right in; Saba wants to know the steps first",
      "Both of them want to read the paper of steps first"
     ],
     "answer": "Eli jumps right in; Saba wants to know the steps first",
     "proof": [
      "Eli tore open the box and grabbed the screws.",
      "First we read how it goes together"
     ],
     "proofAll": true,
     "partNote": "That shows Eli. Now find what Saba wants.",
     "hint": "Look at what each one does first: one with the box, one with the paper."
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/t2c-cardboard-tubes.webp",
   "alt": "A few plain brown cardboard tubes, some standing and some lying down.",
   "text": "BINYAMIN: Then the test will be quick.\n\nNARRATOR: They test one tube. It bends in the middle and folds like a sad noodle.\n\nTZVI HIRSCH: Okay. Okay! Maybe we test.",
   "ask": {
    "q": "What makes Tzvi Hirsch start to change his mind?",
    "choices": [
     "Binyamin's quick test shows the tube is weak",
     "Binyamin promises the test will be quick, so he gives in",
     "He gets tired of rolling all that paper into tubes"
    ],
    "answer": "Binyamin's quick test shows the tube is weak",
    "proof": [
     "It bends in the middle and folds like a sad noodle."
    ],
    "pickHint": "What happens to the tube? Then read what Tzvi Hirsch says.",
    "hint": "Find what the tube does in the test.",
    "twin": {
     "text": "Yaakov said he did not need a map for the hike. “I know every trail,” he said. After an hour, the path came to the same big rock for the third time. Yaakov stopped. “Okay,” he said slowly. “Where is that map?”",
     "q": "What makes Yaakov change his mind about the map?",
     "choices": [
      "He wants to find where the big rock is on the map",
      "He is sure that he knows every trail",
      "He sees they keep coming back to the same place"
     ],
     "answer": "He sees they keep coming back to the same place",
     "proof": [
      "After an hour, the path came to the same big rock for the third time."
     ],
     "hint": "What happens on the path just before he stops? Why would that change his mind?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-cast-binyamin.webp",
   "alt": "Binyamin Yusupov, a boy in a kippah and a green jacket, holding a small chessboard.",
   "text": "NARRATOR: For three days, they test. Binyamin writes every result in neat columns. Tzvi Hirsch tries a new idea every ten minutes.\n\nBINYAMIN: That one fell. Write it down.\n\nTZVI HIRSCH: Triangles! What if we fold the paper into triangles?\n\nBINYAMIN: That is a very fast idea. Let's test it carefully.",
   "ask": {
    "q": "When they work together, what does each partner bring?",
    "choices": [
     "They both write results, and neither has new ideas",
     "Tzvi Hirsch brings ideas; Binyamin tests and records",
     "Binyamin brings the ideas; Tzvi Hirsch writes them down"
    ],
    "answer": "Tzvi Hirsch brings ideas; Binyamin tests and records",
    "proof": [
     "tries a new idea every ten minutes",
     "writes every result in neat columns"
    ],
    "pickHint": "Read the narrator's lines. What does each boy do for three days?",
    "hint": "Find what Binyamin writes, and what Tzvi Hirsch tries.",
    "proofAll": true,
    "partNote": "Good. Now find what the other partner does.",
    "slot": "together",
    "fill": "Ideas + careful tests",
    "twin": {
     "text": "Menachem and Shloimy made the Purim shpiel together. Menachem thought up a funny new scene every day. Shloimy wrote each scene on a card and timed it with a watch.",
     "q": "What does each boy bring to the shpiel?",
     "choices": [
      "Menachem brings ideas; Shloimy writes them down and times them",
      "Shloimy thinks up the scenes; Menachem times them",
      "Both boys only think up funny new scenes"
     ],
     "answer": "Menachem brings ideas; Shloimy writes them down and times them",
     "proof": [
      "Menachem thought up a funny new scene every day.",
      "Shloimy wrote each scene on a card and timed it with a watch."
     ],
     "proofAll": true,
     "partNote": "Good. Now find what the other boy does.",
     "hint": "Read one sentence about each boy. What job does each one do?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/read-flu-paper-tower.webp",
   "alt": "In a bakery kitchen, Tzvi Hirsch holds up a roll of paper, grinning, while Binyamin carefully tests a paper tube. Folded paper triangles lie on the table.",
   "text": "NARRATOR: The triangles hold half a pound. Then a whole pound. Then a pound and a half!\n\nTZVI HIRSCH: Binyamin, we did it! Your slow way works!\n\nBINYAMIN: No. Your fast idea works. My slow way only proved it.",
   "ask": {
    "q": "How is Tzvi Hirsch different now from the start of the play?",
    "choices": [
     "He still thinks Binyamin is the slowest boy in Baltimore",
     "He wants to work alone next time",
     "Now he says Binyamin's careful way works"
    ],
    "answer": "Now he says Binyamin's careful way works",
    "proof": [
     "Your slow way works!"
    ],
    "pickHint": "At the start he made fun of careful. What does he say about it now?",
    "hint": "Find what Tzvi Hirsch says about Binyamin's way.",
    "twin": {
     "text": "At first, Akiva laughed at his brother's slow, neat handwriting. “Who has time for that?” he said. Then his own messy notes got him a wrong answer on a test. Now he says, “Show me how you make your letters so clear.”",
     "q": "How has Akiva changed?",
     "choices": [
      "Now he thinks that tests are a waste of time",
      "Now he wants to learn his brother's careful way",
      "He still laughs at his brother's slow, neat writing"
     ],
     "answer": "Now he wants to learn his brother's careful way",
     "proof": [
      "Show me how you make your letters so clear."
     ],
     "hint": "Compare what Akiva says at first with what he says at the end."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/read-flu-science-fair-tower.webp",
   "alt": "At the science fair, Tzvi Hirsch and Binyamin stand by their tall tower of folded paper triangles with a bag of pennies on top. Their teacher holds a clipboard and smiles.",
   "text": "NARRATOR: At the science fair, their tower holds two whole pounds of pennies. Mr. Halpern smiles at the list in his hand.\n\nMR HALPERN: So, gentlemen. What did you learn?\n\nTZVI HIRSCH: That careful is not slow.\n\nBINYAMIN: And that fast is not foolish. At least, not every time.",
   "ask": {
    "q": "How did the partners change each other?",
    "choices": [
     "Each one learned that the other's way has value",
     "Tzvi Hirsch became slow, and Binyamin became fast and messy",
     "Neither boy changed at all"
    ],
    "answer": "Each one learned that the other's way has value",
    "proof": [
     "careful is not slow",
     "fast is not foolish"
    ],
    "pickHint": "Read what EACH boy learned. Did they swap, or did each one learn something about the other?",
    "hint": "Find what Tzvi Hirsch learned, and what Binyamin learned.",
    "proofAll": true,
    "partNote": "That is what Tzvi Hirsch learned. Now find what Binyamin learned.",
    "slot": "change",
    "fill": "Each sees the other's strength",
    "twin": {
     "text": "Pinchas loved to talk, and Mendy loved to listen. They shared a desk all year. By the end, Pinchas had learned to stop and hear others out. And Mendy had learned to say what he thought, even in front of the class.",
     "q": "How did the two boys change each other?",
     "choices": [
      "Pinchas stopped talking, and Mendy stopped listening",
      "Neither boy was different at the end of the year",
      "Each one picked up some of the other's strength"
     ],
     "answer": "Each one picked up some of the other's strength",
     "proof": [
      "Pinchas had learned to stop and hear others out.",
      "Mendy had learned to say what he thought, even in front of the class."
     ],
     "proofAll": true,
     "partNote": "That is one boy. Now find the change in the other.",
     "hint": "Read the end. What did EACH boy learn to do?"
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/read-flu-science-fair-tower.webp",
   "alt": "At the science fair, Tzvi Hirsch and Binyamin stand by their tall tower of folded paper.",
   "q": "What did Tzvi Hirsch learn from Binyamin? Say it with proof.",
   "answers": [
    {
     "t": "That being careful is not the same as being slow",
     "ok": true
    },
    {
     "t": "That he should stop having new ideas",
     "why": "He kept having ideas, like the triangles."
    },
    {
     "t": "That Binyamin is the slowest boy in Baltimore",
     "why": "That is what he said at the start, before he changed."
    }
   ],
   "proofs": [
    {
     "t": "That careful is not slow.",
     "ok": true,
     "why": "He says it himself at the science fair."
    },
    {
     "t": "Careful is slow wearing a nice hat.",
     "why": "That is his joke at the start, before he changed."
    },
    {
     "t": "Triangles! What if we fold the paper into triangles?",
     "why": "That is his own idea, not what he learned."
    }
   ]
  },
  {
   "type": "solved",
   "say": "Partner file done!",
   "stamp": "Filed!",
   "button": "A new story ▶",
   "pic": "/pics/read-flu-science-fair-tower.webp",
   "alt": "At the science fair, Tzvi Hirsch and Binyamin stand by their tall tower of folded paper."
  },
  {
   "type": "case",
   "title": "New story: Levi and Ari",
   "pic": "/pics/berachos-first-mishnah.webp",
   "alt": "The first Mishnah of Maseches Berachos in a printed Gemara, with a big word at the top.",
   "text": "Ari was the quietest boy in the class. He knew the answers, but he never said them out loud.\n\nLevi was the opposite. He talked all the time, but when a Mishnah got hard, he closed his book and gave up.\n\nThe rebbe made them chavrusos. Every day Ari sat with Levi and went over the hard part again, slowly. And every day Levi said, \"Ari, you're right! Say it to the rebbe!\"\n\nBy Chanukah, Levi finished the whole perek without giving up once. And Ari raised his hand and said the answer for the whole class.",
   "asks": [
    {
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
    },
    {
     "q": "What did Ari do for Levi?",
     "choices": [
      "He told the rebbe that Levi closed his book and gave up",
      "He did Levi's work for him",
      "He patiently reviewed the tough part with him"
     ],
     "answer": "He patiently reviewed the tough part with him",
     "proof": [
      "went over the hard part again, slowly"
     ],
     "pickHint": "Read what happens every day.",
     "hint": "Find what Ari did every day.",
     "slot": "did",
     "label": "What one did",
     "icon": "what",
     "twin": {
      "text": "Every afternoon, Shmuel Leib waited for his little cousin at the corner. He held his hand across the busy street. Then he walked him all the way to his door.",
      "q": "What did Shmuel Leib do for his cousin?",
      "choices": [
       "He waited at the corner, then went home alone",
       "He kept him safe on the way home",
       "He let him cross the busy street alone"
      ],
      "answer": "He kept him safe on the way home",
      "proof": [
       "He held his hand across the busy street.",
       "Then he walked him all the way to his door."
      ],
      "hint": "Read what he does after his cousin comes. Why would he do that?"
     }
    },
    {
     "q": "How did each boy change?",
     "choices": [
      "Levi stopped giving up, and Ari spoke up in class",
      "Only Levi changed",
      "Ari started talking all the time and Levi got quiet"
     ],
     "answer": "Levi stopped giving up, and Ari spoke up in class",
     "proof": [
      "finished the whole perek without giving up once",
      "Ari raised his hand"
     ],
     "pickHint": "Read the last paragraph: something new for each boy.",
     "hint": "Find what Levi did by Chanukah, and what Ari did.",
     "proofAll": true,
     "partNote": "Now find the change in the other boy.",
     "slot": "change",
     "label": "After",
     "icon": "glass",
     "twin": {
      "text": "Baruch was afraid of the water. Hillel could not ride a bike. All summer, each boy helped the other. By the end, Baruch swam across the pool. Hillel rode around the block all by himself.",
      "q": "How did each boy change?",
      "choices": [
       "Only Baruch got better; Hillel still could not ride",
       "Hillel learned to swim, and Baruch learned to ride",
       "Each boy got past the thing he could not do"
      ],
      "answer": "Each boy got past the thing he could not do",
      "proof": [
       "Baruch swam across the pool.",
       "Hillel rode around the block all by himself."
      ],
      "proofAll": true,
      "partNote": "Now find the change in the other boy.",
      "hint": "Read the end of the summer. What can EACH boy do now?"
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
   "pic": "/pics/t2c-open-pocket-watches.webp",
   "alt": "The open backs of old pocket watches, full of tiny gold gears.",
   "picAfter": true,
   "unseen": true,
   "text": "Moshe did everything in a hurry. He ate in a hurry and davened in a hurry. He even tied his shoes in a hurry, so they always came undone.\n\nHis Zeidy fixed watches. One afternoon Zeidy handed him a tiny screw. \"Put it in,\" he said. Moshe rushed and dropped it three times. Zeidy waited. \"Slowly,\" he said. \"Breathe.\" The fourth time, Moshe did it slowly, and the screw went in.\n\nZeidy's eyes were not so good anymore. So Moshe showed him the flashlight on his own old phone. Now Zeidy shines it into every watch. And Moshe? He ties his shoes twice, slowly, and they stay tied.",
   "asks": [
    {
     "q": "What was Moshe like at the start?",
     "choices": [
      "Always rushing",
      "Slow and careful",
      "Good at fixing watches"
     ],
     "answer": "Always rushing",
     "proof": [
      "He even tied his shoes in a hurry, so they always came undone.",
      "Moshe did everything in a hurry.",
      "He ate in a hurry and davened in a hurry.",
      "Moshe rushed and dropped it three times."
     ],
     "slot": "b",
     "label": "Moshe before",
     "icon": "who"
    },
    {
     "q": "How did Zeidy change Moshe?",
     "choices": [
      "Zeidy taught him how to tie his shoes",
      "Zeidy taught him to slow down and be careful",
      "Zeidy made him hurry even more, so he dropped the screw"
     ],
     "answer": "Zeidy taught him to slow down and be careful",
     "proof": [
      [
       "Slowly,\" he said. \"Breathe."
      ],
      [
       "The fourth time, Moshe did it slowly, and the screw went in."
      ]
     ],
     "pickHint": "",
     "hint": "",
     "slot": "m",
     "label": "Moshe after",
     "icon": "who",
     "proofAll": true,
     "partNote": "Good. Now find what Moshe did next."
    },
    {
     "q": "How did Moshe help Zeidy?",
     "choices": [
      "He gave him a light, so Zeidy can see his work again",
      "He asked Zeidy to slow down, as Zeidy once asked him",
      "He started fixing the watches in Zeidy's place"
     ],
     "answer": "He gave him a light, so Zeidy can see his work again",
     "proof": [
      "Now Zeidy shines it into every watch.",
      "So Moshe showed him the flashlight on his own old phone."
     ],
     "pickHint": "",
     "hint": "",
     "slot": "z",
     "label": "Zeidy after",
     "icon": "glass"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can show how two characters change each other!",
   "pic": "/pics/core-c45-u41-opener.webp",
   "alt": "The boys of the crew work like detectives in a classroom office: one reads with a magnifying glass, one writes, one pins a map to the wall."
  }
 ],
 "next": [
  {
   "text": "Ezra liked plans. Before he planted anything, he drew the whole garden on graph paper. His little brother Yitzy liked to plant seeds wherever his hand landed.\n\nOne spring they shared a corner of the yard. Ezra showed Yitzy how to leave space between the seeds, so each plant had room. Yitzy dropped one extra pumpkin seed by the fence, \"just to see.\"\n\nThat fall, Yitzy's rows were neat and full. And the biggest pumpkin on the street grew by the fence. Now Ezra leaves one empty square on every plan, marked \"just to see.\"",
   "pic": "/pics/core-f-flu0301-today.webp",
   "alt": "Two boys in a backyard garden with corn, a hose and a big pumpkin, a sukkah frame behind them.",
   "asks": [
    {
     "q": "How were Ezra and Yitzy different at the start?",
     "choices": [
      "Both boys planned the whole garden on graph paper",
      "Ezra drew a plan, and Yitzy planted anywhere",
      "Yitzy drew a plan, and Ezra planted anywhere"
     ],
     "answer": "Ezra drew a plan, and Yitzy planted anywhere",
     "proof": [
      "Before he planted anything, he drew the whole garden on graph paper.",
      "His little brother Yitzy liked to plant seeds wherever his hand landed."
     ],
     "proofAll": true,
     "partNote": "That shows Ezra. Now find Yitzy.",
     "slot": "b",
     "label": "Before",
     "icon": "what",
     "pickHint": "",
     "hint": ""
    },
    {
     "q": "How did Ezra change Yitzy?",
     "choices": [
      "Ezra made Yitzy plant everything on graph paper",
      "Ezra made him stop planting seeds wherever his hand landed",
      "Ezra taught him to space his seeds, so his rows are neat"
     ],
     "answer": "Ezra taught him to space his seeds, so his rows are neat",
     "proof": [
      "Ezra showed Yitzy how to leave space between the seeds",
      "Yitzy's rows were neat and full"
     ],
     "pickHint": "",
     "hint": "",
     "slot": "y",
     "label": "Yitzy after",
     "icon": "who",
     "proofAll": true,
     "partNote": "That is what Ezra did. Now find the result."
    },
    {
     "q": "How did Yitzy change Ezra?",
     "choices": [
      "Yitzy taught Ezra to plant seeds wherever his hand lands",
      "Yitzy showed him to leave room for trying things",
      "Yitzy's pumpkin grew so big that Ezra stopped planning"
     ],
     "answer": "Yitzy showed him to leave room for trying things",
     "proof": [
      "Ezra leaves one empty square on every plan"
     ],
     "pickHint": "",
     "hint": "",
     "slot": "e",
     "label": "Ezra after",
     "icon": "glass"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0012",
   "text": "It was almost Shabbos, and the door of Gold's Bakery would not lock. “Where is the key?” shouted Tzvi Hirsch, pulling open every drawer.\n\n“Shh,” whispered Binyamin, pointing at the stroller. “The twins just fell asleep.”\n\nTzvi Hirsch dropped his voice. “Abba gave it to me this morning. He said, ‘Don't lose it.’”\n\n“Think,” said Binyamin calmly. “Where were you when he gave it to you?” Only forty minutes were left until candle-lighting. “What about your apron?”\n\nTzvi Hirsch reached into his flour-covered apron and pulled out a shiny silver key. “I had it the whole time,” he groaned.",
   "pic": "/pics/core-c45-p-bakery.webp",
   "alt": "Friday morning in a busy kosher bakery. A father in an apron braids dough while boys help at the counter.",
   "ask": {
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
   }
  },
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
  }
 ]
}));
