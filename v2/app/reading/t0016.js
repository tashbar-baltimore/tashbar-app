/* v2/app/reading/t0016.js: Reading Grade 2, Review Room T-0016 (version 4) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0016.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0016.L02', game: { game: 'word-tower', skill: 'RDG.RR0016.L02' } }, {
 "id": "rd-t0016",
 "rr": "T-0016",
 "version": 4,
 "skill": "I can tell what each character does when something big happens in a story, and show the words that prove it.",
 "builds": [
  "READ.LIT.L03.07 Book: The Badge on the Ledge (he read this book there, for tch and dge)",
  "T-0001 READ.COMP.L03.05 Who, What, Where, When"
 ],
 "grade": "2",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/g2-badge-cover.webp",
   "alt": "Shmuli, Dov and Shaul lean over an old stone bridge. Shaul holds a long stick with a tea-strainer net toward a gold star badge on a rock below.",
   "title": "Who does what when trouble comes?",
   "say": "Trouble comes! One boy gives up. One boy gets an idea. What does each boy do?",
   "button": "Open the book"
  },
  {
   "type": "tip",
   "say": "How to read a character",
   "rows": [
    {
     "slot": "what",
     "say": "Find the big thing that happens. That is the trouble."
    },
    {
     "slot": "who",
     "say": "Look at each boy. What does he say and do?"
    },
    {
     "slot": "glass",
     "say": "The book tells you. Find the words that show it."
    }
   ],
   "button": "Show me",
   "pic": "/pics/t2c-folder-edges-closeup.webp",
   "alt": "The edges of a row of paper file folders, close up."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 1",
   "pic": "/pics/g1-sukkah-p3.webp",
   "alt": "Shmuli, Eli and Abba run through the pouring rain with a box held over their heads, laughing.",
   "text": "It began to rain. Shmuli and Eli ran with Abba. They all got wet. But they laughed!",
   "ask": {
    "q": "How did the boys feel in the rain?",
    "choices": [
     "Happy, even when wet",
     "Upset that they got wet",
     "Mad that it rained"
    ],
    "answer": "Happy, even when wet",
    "proof": [
     "But they laughed!"
    ],
    "pickHint": "Getting wet is not fun. But what did they do?",
    "hint": "Find what the boys did that shows how they felt.",
    "showWhy": "They got wet, but they laughed. So they were happy.",
    "kind": "review (Grade 1): how a character feels"
   },
   "picAfter": true
  },
  {
   "type": "watch",
   "pic": "/pics/core-math-ops0405-today.webp",
   "alt": "Boys at a table watch a friend build a tower of colored blocks.",
   "text": "Moishe’s tower fell down. Bump! Moishe put his head down. Yaakov got a block. “Let’s build it again!” Moishe smiled.",
   "say": "Watch me read the characters in a little story.",
   "demo": [
    {
     "say": "The big thing: the tower falls down.",
     "mark": "Moishe’s tower fell down.|Bump!"
    },
    {
     "say": "What does Moishe do? He puts his head down. He is sad.",
     "mark": "Moishe put his head down."
    },
    {
     "say": "What does Yaakov do? He gets a block and wants to help.",
     "mark": "Let’s build it again!"
    },
    {
     "say": "Two boys, one trouble, two ways to act. The words show me each one. Now you, with a whole book!",
     "mark": "Moishe smiled."
    }
   ]
  },
  {
   "type": "page",
   "pic": "/pics/g2-badge-c1p1.webp",
   "alt": "In the classroom, Rabbi Gold pins a gold star badge on Shmuli's shirt while the class looks on.",
   "text": "Rabbi Gold called Shmuli up. “Shmuli read ten books!” he said. He gave Shmuli a gold star badge.",
   "ask": {
    "q": "Why did Rabbi Gold give Shmuli a badge?",
    "answer": "read ten books",
    "also": [
     "ten books"
    ],
    "hint": "Find what Rabbi Gold said about Shmuli.",
    "showWhy": "Rabbi Gold said, “Shmuli read ten books!” That is why he got the badge.",
    "twin": {
     "text": "Rebbe called Yechiel up. “Yechiel helped clean the shul!” he said. He gave him a prize.",
     "q": "Why did Rebbe give Yechiel a prize?",
     "answer": "helped clean the shul",
     "also": [
      "clean the shul"
     ],
     "hint": "Find what Rebbe said about Yechiel."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-badge-c1p2.webp",
   "alt": "The class claps as Shmuli, beaming, holds his gold star badge on his chest.",
   "text": "The class began to clap. Shmuli’s face turned red. It was the best badge in the world.",
   "ask": {
    "q": "How does Shmuli feel about his badge?",
    "choices": [
     "Proud",
     "Not sure he likes it",
     "Sad that the class looks at him"
    ],
    "answer": "Proud",
    "proof": [
     "It was the best badge in the world."
    ],
    "pickHint": "Look at what he thinks of the badge.",
    "hint": "Find the words that tell what he thinks of the badge.",
    "showWhy": "The best badge in the world means proud. He did not feel sad or unsure.",
    "slot": "feel",
    "fill": "Proud",
    "twin": {
     "text": "Pinny got a prize in class. His face got pink. “This is the best prize ever!” he said.",
     "q": "How does Pinny feel about his prize?",
     "choices": [
      "Proud",
      "Not sure he wants it",
      "Sad that the class looks at him"
     ],
     "answer": "Proud",
     "proof": [
      "This is the best prize ever!"
     ],
     "hint": "Look at what he says about the prize."
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/g2-badge-c1p3.webp",
   "alt": "Shmuli, Dov and Shaul walk over an old stone bridge by a creek.",
   "text": "It was after school. Shmuli walked home with Dov and Shaul. They went over an old bridge."
  },
  {
   "type": "page",
   "pic": "/pics/g2-badge-c1p4.webp",
   "alt": "On the bridge Shmuli holds up his gold star badge, bright in the sun, to Dov and Shaul.",
   "text": "“Can I see the badge?” asked Dov. Shmuli took it off. It was bright in the sun.",
   "ask": {
    "q": "Dov asks to see the badge. What does Shmuli do?",
    "answer": "He takes it off to show him.",
    "hint": "Find what Shmuli did after Dov asked.",
    "showWhy": "Dov asked to see it. Shmuli took it off to show him.",
    "twin": {
     "text": "“Can I hold your kite?” asked Hillel. Yona gave it to him.",
     "q": "Hillel asks to hold the kite. What does Yona do?",
     "answer": "He lets Hillel hold it.",
     "hint": "Find what Yona did after Hillel asked.",
     "choices": [
      "He lets Hillel hold it.",
      "He holds it up high.",
      "He keeps it for himself."
     ],
     "proof": [
      "Yona gave it to him."
     ]
    },
    "choices": [
     "He takes it off to show him.",
     "He holds on to it with both hands.",
     "He gives it to Dov to keep for good."
    ],
    "proof": [
     "Shmuli took it off."
    ]
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-badge-c2p1b.webp",
   "alt": "Shmuli slips on a stone on the old bridge and his gold star badge flies out of his hand.",
   "text": "Shmuli slipped on a stone. The badge flew from his hand. It went over the edge of the bridge!",
   "ask": {
    "q": "What is the trouble in the story?",
    "choices": [
     "The badge falls off the bridge.",
     "Shmuli slips and falls off the bridge.",
     "A stone flies over the edge."
    ],
    "answer": "The badge falls off the bridge.",
    "proof": [
     "The badge flew from his hand."
    ],
    "pickHint": "This is the trouble. Who slipped, and what flew?",
    "hint": "Find the words that tell what left his hand.",
    "showWhy": "Shmuli slipped, but the badge flew away over the edge. That is the big trouble.",
    "slot": "event",
    "fill": "Badge falls",
    "twin": {
     "text": "Ari tripped on the steps. His cup fell from his hand. It went down the steps!",
     "q": "What is the trouble in the story?",
     "choices": [
      "Ari drops his cup.",
      "Ari falls down all the steps.",
      "Ari trips over his cup."
     ],
     "answer": "Ari drops his cup.",
     "proof": [
      "His cup fell from his hand."
     ],
     "hint": "Ari tripped. But what dropped out of his hand?"
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/g2-badge-c2p2b.webp",
   "alt": "Three boys lean over the stone bridge wall and stare down at the gold star badge on a little rock ledge above the water.",
   "text": "The boys ran to look. The badge sat on a ledge. It was too far down to get."
  },
  {
   "type": "page",
   "pic": "/pics/g2-badge-c2p3b.webp",
   "alt": "Dov lies on the bridge wall stretching his arm down toward the badge, but it is just out of reach.",
   "text": "Dov lay down on the bridge. He stretched his arm. “I can’t reach it,” he said.",
   "ask": {
    "q": "What does Dov do about the trouble?",
    "choices": [
     "He tries to grab it.",
     "He draws a plan to get it.",
     "He gives up and goes away."
    ],
    "answer": "He tries to grab it.",
    "proof": [
     "He stretched his arm."
    ],
    "pickHint": "What does Dov do with his arm?",
    "hint": "Find the words that show what Dov does with his arm.",
    "showWhy": "Dov stretched his arm to get it. He tried, but it was too far.",
    "twin": {
     "text": "Ben's ball rolled under the bed. Ben lay on the rug. He stretched his arm far.",
     "q": "What does Ben do about the trouble?",
     "choices": [
      "He tries to get it.",
      "He crawls under the bed.",
      "He goes to sleep in bed."
     ],
     "answer": "He tries to get it.",
     "proof": [
      "He stretched his arm far."
     ],
     "hint": "Find the words that show what Ben does with his arm."
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/g2-badge-c2p4.webp",
   "alt": "Shmuli sits on the bridge and hugs his knees.",
   "text": "Shmuli sat down. He felt like he could cry. “My best badge,” he said. “Gone.”",
   "ask": {
    "q": "What does Shmuli do now?",
    "choices": [
     "He is sad and stops looking.",
     "He tries to reach it again and again.",
     "He draws a plan to get it back."
    ],
    "answer": "He is sad and stops looking.",
    "proof": [
     "He felt like he could cry.",
     "Gone."
    ],
    "pickHint": "How does he feel? What does he say about the badge?",
    "hint": "Find the words that show how he feels, and what he says.",
    "showWhy": "He feels like he could cry. He says it is gone. He is sad, and he gives up.",
    "proofAll": true,
    "partNote": "Yes! He is sad. Now find the word he says that shows he gives up.",
    "slot": "shmuli",
    "fill": "Gives up",
    "twin": {
     "text": "Zalmy's boat sank in the pond. He sat on the grass. He felt like crying. “It's gone,” he said.",
     "q": "What does Zalmy do?",
     "choices": [
      "He is sad and stops looking.",
      "He is sad but keeps looking.",
      "He makes a plan to get it."
     ],
     "answer": "He is sad and stops looking.",
     "proof": [
      "He felt like crying.",
      "It's gone,"
     ],
     "proofAll": true,
     "partNote": "Yes! He is sad. Now find what he says that shows he gives up.",
     "hint": "Find how he feels, and what he says about the boat."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-badge-c3p1.webp",
   "alt": "Shaul draws a plan in a notebook: a stick, a string and a net. The other boys watch.",
   "text": "But Shaul was looking at the ledge. He got out a pad. He drew a quick plan.",
   "ask": {
    "q": "Shmuli gave up. What does Shaul do?",
    "choices": [
     "He thinks of a way to get it.",
     "He gives up, just like Shmuli did.",
     "He only stares at the ledge."
    ],
    "answer": "He thinks of a way to get it.",
    "proof": [
     "He drew a quick plan."
    ],
    "pickHint": "Shaul looks at the ledge. Then what does he do?",
    "hint": "Find the words that show what Shaul draws.",
    "showWhy": "Shaul drew a plan. He did not give up. He thought of a way.",
    "slot": "shaul",
    "fill": "Makes a plan",
    "twin": {
     "text": "Nachum's kite was stuck in a tree. Shloimy got a pen. He drew a plan to get it.",
     "q": "What does Shloimy do?",
     "choices": [
      "He thinks of a way to get it.",
      "He climbs up the tree to get it.",
      "He gives up on the kite for good."
     ],
     "answer": "He thinks of a way to get it.",
     "proof": [
      "He drew a plan to get it."
     ],
     "hint": "Find the words that show what Shloimy does with the pen."
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/g2-badge-c3p1.webp",
   "alt": "Shaul draws a plan in a notebook: a stick, a string and a net. The other boys watch.",
   "text": "“Like this,” said Shaul. A long stick. A string. A net at the end."
  },
  {
   "type": "page",
   "pic": "/pics/g2-badge-c3p2.webp",
   "alt": "Dov ties a net to a long stick with string at a wooden table while the other boys watch.",
   "text": "They ran to Shaul’s house. They got a stick and string. And a net! Dov tied it up tight.",
   "ask": {
    "q": "Dov could not reach the badge. What does he do now?",
    "answer": "He ties the net to the stick.",
    "hint": "Find what they got, and what Dov did at Shaul’s house.",
    "showWhy": "They got a net. Dov tied it up tight. He made a net for the badge.",
    "twin": {
     "text": "Yitzy could not lift the box. So he held the door. Abba took the box in.",
     "q": "Yitzy could not lift the box. What does he do?",
     "answer": "He holds the door.",
     "hint": "Find what Yitzy did when he could not lift it.",
     "choices": [
      "He holds the door.",
      "He lifts the box himself.",
      "He drops the box."
     ],
     "proof": [
      "So he held the door."
     ]
    },
    "choices": [
     "He ties the net to the stick.",
     "He draws a plan on a pad.",
     "He gives up and sits down."
    ],
    "proof": [
     "And a net!",
     "Dov tied it up tight."
    ],
    "proofAll": true,
    "partNote": "Good. Now find what Dov did with it.",
    "pickHint": "Look for the new thing they got, and what Dov did."
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/g2-badge-c3p3.webp",
   "alt": "Shmuli reaches the strainer on its stick down to the ledge and scoops up the gold badge.",
   "text": "Back at the bridge, Shmuli held the stick. He let the net down, down, down. Scoop! He got the badge!",
   "ask": {
    "q": "Shmuli gave up before. What does he do now?",
    "choices": [
     "He scoops up the badge himself.",
     "He drops the stick and the net.",
     "He lets the badge fall down, down."
    ],
    "answer": "He scoops up the badge himself.",
    "proof": [
     "Shmuli held the stick.",
     "He got the badge!"
    ],
    "pickHint": "Who held the stick? What happened?",
    "hint": "Find who held the stick, and what he got. There are two.",
    "showWhy": "Shmuli held the stick himself. He got the badge. He did not give up this time.",
    "proofAll": true,
    "partNote": "Yes! Shmuli holds the stick. Now find what happens.",
    "slot": "end",
    "fill": "Gets it back",
    "twin": {
     "text": "Mendel could not tie his shoe. He gave up. Then he tried again. He tied it himself!",
     "q": "Mendel gave up before. What does he do now?",
     "choices": [
      "He does it on his own.",
      "He gives up for good now.",
      "He gets a new shoe to wear."
     ],
     "answer": "He does it on his own.",
     "proof": [
      "Then he tried again.",
      "He tied it himself!"
     ],
     "proofAll": true,
     "partNote": "Yes! He tries again. Now find how it ends.",
     "hint": "Find what he did next, and how it ended. There are two."
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/g2-badge-c3p4.webp",
   "alt": "Shmuli holds up his badge as Shaul points and laughs at a little frog sitting on Dov's head.",
   "text": "A little frog sat on the badge! Jump! It landed on Dov’s head."
  },
  {
   "type": "page",
   "pic": "/pics/g2-badge-c3p4.webp",
   "alt": "Shmuli holds up his badge as Shaul points and laughs at a little frog sitting on Dov's head.",
   "text": "“Look,” said Shaul. “Dov has a frog hat!” Dov just smiled big.",
   "ask": {
    "q": "A frog lands on Dov's head! What does Dov do?",
    "choices": [
     "He finds it funny.",
     "He gets angry at Shaul.",
     "He puts on his own hat."
    ],
    "answer": "He finds it funny.",
    "proof": [
     "Dov just smiled big."
    ],
    "pickHint": "Look at the last words of the book.",
    "hint": "Find the words that show what Dov does.",
    "showWhy": "Dov smiled big. He thinks the frog hat is funny.",
    "twin": {
     "text": "A bird landed on Yoni's hat. “Yoni has a bird hat!” said Tzvi. Yoni just laughed.",
     "q": "A bird lands on Yoni's hat! What does Yoni do?",
     "choices": [
      "He finds it funny.",
      "He gets angry at Tzvi.",
      "He puts on a bird hat."
     ],
     "answer": "He finds it funny.",
     "proof": [
      "Yoni just laughed."
     ],
     "hint": "Find the words that show what Yoni does."
    }
   },
   "picAfter": true
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/g2-badge-c2p2b.webp",
   "alt": "Three boys lean over the stone bridge wall and stare down at the gold star badge on a little rock ledge above the water.",
   "q": "What does Shaul do when the badge is lost? Say it with proof.",
   "answers": [
    {
     "t": "Shaul makes a plan",
     "ok": true
    },
    {
     "t": "Shaul gives up",
     "why": "Shmuli gave up. Shaul drew a plan."
    },
    {
     "t": "Shaul tries to grab it",
     "why": "Dov tried to grab it, not Shaul."
    }
   ],
   "proofs": [
    {
     "t": "He drew a quick plan.",
     "ok": true,
     "why": "Shaul draws a way to get the badge."
    },
    {
     "t": "He felt like he could cry.",
     "why": "That is how Shmuli felt, not Shaul."
    },
    {
     "t": "“I can’t reach it,” he said.",
     "why": "Dov said that, not Shaul."
    }
   ]
  },
  {
   "type": "solved",
   "say": "Your character file is done! One trouble, and each boy does his own thing.",
   "stamp": "Filed!",
   "button": "A new story ▶",
   "pic": "/pics/g2-badge-c3p4.webp",
   "alt": "Shmuli holds up his gold star badge on the bridge while his friends laugh."
  },
  {
   "type": "case",
   "title": "New story: The Flour Bag",
   "pic": "/pics/core-math-frac0503-today.webp",
   "alt": "In a kitchen, a boy scoops flour into a big bowl while his friend holds the flour bag.",
   "text": "The bag tore. Eli stomped his foot. “A mess!” said Eli. Ari got a broom. “I can sweep,” said Ari.",
   "asks": [
    {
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
    },
    {
     "q": "What does Ari do?",
     "choices": [
      "He fixes the mess.",
      "He stamps his foot too.",
      "He tears the flour bag."
     ],
     "answer": "He fixes the mess.",
     "proof": [
      "Ari got a broom.",
      "“I can sweep,” said Ari."
     ],
     "pickHint": "What does Ari get? What does he say he can do?",
     "hint": "Find the words that show what Ari does.",
     "slot": "ari",
     "icon": "who",
     "label": "Ari:",
     "showWhy": "Ari got a broom to sweep it up. He fixes the mess.",
     "twin": {
      "text": "The milk spilled. Shua was upset. Leibel got a rag. “I can wipe it,” he said.",
      "q": "What does Leibel do?",
      "choices": [
       "He cleans it up.",
       "He gets upset too.",
       "He spills the milk."
      ],
      "answer": "He cleans it up.",
      "proof": [
       "Leibel got a rag.",
       "I can wipe it,"
      ],
      "hint": "Find what Leibel gets, and what he says."
     }
    }
   ],
   "more": [
    {
     "text": "The tower fell. Dov kicked the box. “No!” said Dov. Gavi got the blocks. “We can fix it,” said Gavi.",
     "pic": "/pics/core-math-ops0405-today.webp",
     "alt": "Boys watch a friend build a tower of colored blocks.",
     "asks": [
      {
       "q": "What does Dov do when the tower falls?",
       "choices": [
        "He gets upset.",
        "He picks up the blocks.",
        "He builds it again."
       ],
       "answer": "He gets upset.",
       "proof": [
        "Dov kicked the box.",
        "“No!” said Dov."
       ],
       "pickHint": "What does Dov do with his foot? What does he say?",
       "hint": "Find the words that show what Dov does.",
       "slot": "eli",
       "icon": "who",
       "label": "Eli:"
      },
      {
       "q": "What does Gavi do?",
       "choices": [
        "He helps fix it.",
        "He kicks the box too.",
        "He knocks the tower down."
       ],
       "answer": "He helps fix it.",
       "proof": [
        "Gavi got the blocks.",
        "“We can fix it,” said Gavi."
       ],
       "pickHint": "What does Gavi get? What does he say they can do?",
       "hint": "Find the words that show what Gavi does.",
       "slot": "ari",
       "icon": "who",
       "label": "Ari:"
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
   "pic": "/pics/core-math-ops0409-today.webp",
   "alt": "Boys sit on a bench, each with a juice box.",
   "picAfter": true,
   "text": "Chaim had no drink. He sat and looked down. Yosef gave him his juice. “We can share!” said Yosef.",
   "asks": [
    {
     "q": "What does Chaim do when he has no drink?",
     "choices": [
      "He sits quiet and sad.",
      "He shares his juice.",
      "He gives away a drink."
     ],
     "answer": "He sits quiet and sad.",
     "proof": [
      "He sat and looked down."
     ],
     "slot": "chaim",
     "icon": "who",
     "label": "Chaim:"
    },
    {
     "q": "What does Yosef do?",
     "choices": [
      "He shares",
      "He drinks it all",
      "He looks down"
     ],
     "answer": "He shares",
     "proof": [
      "Yosef gave him his juice.",
      "“We can share!” said Yosef."
     ],
     "slot": "yosef",
     "icon": "who",
     "label": "Yosef:"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can tell what each character does when trouble comes, and prove it!",
   "pic": "/pics/g2-badge-c1p2.webp",
   "alt": "The class claps as Shmuli, beaming, holds his gold star badge on his chest."
  }
 ],
 "next": [
  {
   "text": "Dani lined up stumps. They fell over. Dani sat down. “I’m done,” he said. Avrumi put big ones down first.",
   "pic": "/pics/core-math-alg0401-today.webp",
   "alt": "Boys watch a friend line up wooden stumps like stepping stones on the floor.",
   "asks": [
    {
     "q": "What does Dani do when the stumps fall?",
     "choices": [
      "He quits",
      "He puts big ones down first",
      "He makes a path"
     ],
     "answer": "He quits",
     "proof": [
      "I’m done,"
     ],
     "slot": "dani",
     "icon": "who",
     "label": "Dani:"
    },
    {
     "q": "What does Avrumi do?",
     "choices": [
      "He thinks of a fix",
      "He quits like Dani",
      "He sits down, too"
     ],
     "answer": "He thinks of a fix",
     "proof": [
      "Avrumi put big ones down first."
     ],
     "slot": "avrumi",
     "icon": "who",
     "label": "Avrumi:"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0009",
   "text": "Dovid read too fast. He mixed up the words. “Go slow,” said Naftali. Dovid did. Every word was right!",
   "pic": "/pics/core-w13-readaloud-today.webp",
   "alt": "Boys sit on a couch. A small boy reads his page out loud, pointing, while his friend listens.",
   "ask": {
    "q": "What goes wrong at the start?",
    "choices": [
     "He goes so fast, he gets it wrong.",
     "Naftali reads too fast and mixes up words.",
     "Dovid reads too slow."
    ],
    "answer": "He goes so fast, he gets it wrong.",
    "proof": [
     "Dovid read too fast.",
     "He mixed up the words."
    ],
    "pickHint": "What did Dovid do the first time he read?",
    "hint": "Find the words that tell how he read the first time.",
    "slot": "first",
    "icon": "when",
    "label": "First:",
    "showWhy": "Dovid read too fast, so he mixed up the words. That is the trouble.",
    "twin": {
     "text": "Ari ran to the bus. He ran too fast. He fell down!",
     "q": "What goes wrong at the start?",
     "choices": [
      "He rushes, so he trips.",
      "The bus goes too fast.",
      "Ari runs too slow."
     ],
     "answer": "He rushes, so he trips.",
     "proof": [
      "He ran too fast.",
      "He fell down!"
     ],
     "hint": "Find how Ari ran, and what happened.",
     "proofAll": true,
     "partNote": "Good. Now find what happened."
    },
    "proofAll": true,
    "partNote": "Good. Now find what went wrong when he read fast."
   }
  },
  {
   "from": "T-0001",
   "text": "Zev lost his hat. It was not in his room. He ran to the yard. It was on the bench!",
   "pic": "/pics/g2-cup-case.webp",
   "alt": "A boy finds his blue cap on a bench in the yard.",
   "ask": {
    "q": "Who ran to the yard?",
    "answer": "Zev",
    "hint": "He points back to a name. Read back to find it.",
    "showWhy": "Zev lost his hat. He ran to the yard. He is Zev.",
    "slot": "who",
    "icon": "who",
    "label": "Who?",
    "kind": "who + he",
    "twin": {
     "text": "Mendel had a pet frog. He ran to the pond with it.",
     "q": "Who ran to the pond?",
     "answer": "Mendel",
     "hint": "He points back to a name. Read back to find it."
    }
   }
  }
 ]
}));
