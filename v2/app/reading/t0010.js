/* v2/app/reading/t0010.js: Reading Grade 3, Review Room T-0010 (version 6) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0010.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0010.L03', game: { game: 'word-tower', skill: 'RDG.RR0010.L03' } }, {
 "id": "rd-t0010",
 "rr": "T-0010",
 "version": 6,
 "skill": "I can find the moral of a story, a lesson for everyone, from the hard choice and how it ends, and prove it with the story's words.",
 "builds": [
  "T-0009 READ.LIT.L03.01 Retell It (Grade 2 step of this ladder)",
  "READ.LIT.L03.06 Book: The Turtle in the Puddle (he read this book in Grade 2)"
 ],
 "grade": "3",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/g2-turtle-cover.webp",
   "alt": "After the rain, Eli and Shmuli crouch by a shining puddle where a small green turtle peeks out.",
   "title": "What does the story teach?",
   "say": "Every good story hides a lesson for everyone: a moral. Find the hard choice and how it ends.",
   "button": "Open the book"
  },
  {
   "type": "page",
   "title": "Quick review from Grade 2",
   "pic": "/pics/striped-kite-with-tail.webp",
   "alt": "A striped kite with a long tail flying in the sky.",
   "picAfter": true,
   "text": "Ari's kite got stuck in a tall tree. He pulled the string, but it would not come down. Then Abba brought a ladder. At last, the kite flew again.",
   "ask": {
    "q": "How does the story end?",
    "choices": [
     "Ari's kite is back up in the air.",
     "Ari's kite is stuck high in a tree.",
     "Abba brings a ladder to help."
    ],
    "answer": "Ari's kite is back up in the air.",
    "proof": [
     "At last, the kite flew again."
    ],
    "pickHint": "A story has a beginning, a middle and an end. Which part tells how it turned out?",
    "hint": "Find the words that show the last thing that happened.",
    "showWhy": "At last tells the end: the kite flew again. The tree was the beginning. The ladder was the middle.",
    "kind": "review: retell beginning, middle, end (Grade 2, T-0009)"
   }
  },
  {
   "type": "tip",
   "say": "How to find the moral",
   "rows": [
    {
     "slot": "what",
     "say": "The hard part: what does someone want, and what stands in the way?"
    },
    {
     "slot": "glass",
     "say": "The choice: what does he choose to do, and how does it end?"
    },
    {
     "slot": "who",
     "say": "The moral: a lesson for everyone, not one fact from the story. Prove it with the story's words."
    }
   ],
   "button": "Show me",
   "pic": "/pics/t2c-magnifier-over-game-houses.webp",
   "alt": "A hand holds a magnifying glass over small colored game houses on a wooden table."
  },
  {
   "type": "watch",
   "pic": "/pics/diamond-kite-in-sky.webp",
   "alt": "A striped kite with a long tail high in the sky.",
   "text": "Meir flew Yehuda's new kite. Snap! The string broke, and the kite fell in a puddle. Yehuda wanted to yell. Then he saw tears in Meir's eyes. “You matter more than a kite,” Yehuda said. Soon both boys were laughing.",
   "say": "Watch me find the moral of a short story.",
   "demo": [
    {
     "say": "The hard part: Meir broke Yehuda's new kite.",
     "mark": "The string broke,|fell in a puddle."
    },
    {
     "say": "Yehuda wanted to yell. But he saw Meir was sorry. What does he choose?",
     "mark": "Yehuda wanted to yell.|Then he saw tears in Meir's eyes."
    },
    {
     "say": "He chooses kind words. How does it end? Both boys laugh.",
     "mark": "You matter more than a kite,|Soon both boys were laughing."
    },
    {
     "say": "So the moral, for everyone: be kind when a friend makes a mistake. A broken kite is just a fact. The moral is a lesson for anyone.",
     "mark": "You matter more than a kite,"
    }
   ],
   "fill": {
    "slot": "demo",
    "with": "Be kind when a friend makes a mistake"
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-turtle-c1p1.webp",
   "alt": "A fresh morning after rain: puddles shine along a quiet street. Eli pulls on red rain boots.",
   "text": "It rained all night. In the morning, there were puddles all over the sidewalk. Big puddles and little puddles. Eli put on his boots."
  },
  {
   "type": "page",
   "pic": "/pics/g2-turtle-c1p2.webp",
   "alt": "Eli lands in the biggest puddle with a huge splash and stares at the ripples.",
   "text": "Splash! Eli jumped in the biggest puddle. Then he stood still. Something in the puddle began to wiggle."
  },
  {
   "type": "page",
   "pic": "/pics/g2-turtle-c1p3.webp",
   "alt": "Shmuli and Eli crouch by a puddle. Shmuli points at a little green turtle.",
   "text": "Shmuli bent down to look. It was a little turtle! It had a green shell and a tiny, gentle face.",
   "ask": {
    "q": "What wiggled under the water?",
    "answer": "a little turtle",
    "hint": "Read what Shmuli saw when he bent down.",
    "twin": {
     "text": "Dov heard a rustle in the bushes. He pushed the leaves apart. Out hopped a tiny brown bird!",
     "q": "What made the rustle?",
     "answer": "a tiny brown bird",
     "also": [
      "brown bird"
     ],
     "hint": "Read what Dov found when he pushed the leaves apart.",
     "pic": "/pics/sparrow-on-blossom-branch.webp",
     "alt": "A small brown sparrow sitting on a branch"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-turtle-c1p4.webp",
   "alt": "Abba smiles and explains while Eli holds the little turtle carefully in both hands.",
   "text": "“Can we keep him?” asked Eli. Abba smiled. “Just for one day,” he said. “A turtle needs a pond. Then he goes back.”",
   "ask": {
    "q": "What makes this hard for Eli?",
    "choices": [
     "He wants a pet, but it belongs in the wild.",
     "Abba is angry that Eli jumped in the puddle.",
     "The turtle is too small to live in a tub."
    ],
    "answer": "He wants a pet, but it belongs in the wild.",
    "proof": [
     [
      "Can we keep him?"
     ],
     [
      "A turtle needs a pond."
     ]
    ],
    "pickHint": "What does Eli ask? What does Abba say a turtle needs?",
    "hint": "You need two pieces: what Eli wants, and what Abba says a turtle needs.",
    "slot": "problem",
    "fill": "Keep it? It needs a pond.",
    "twin": {
     "text": "“Can I take the puppy home?” asked Yaakov. Mrs. Katz shook her head. “He is not mine to give. His owner is looking for him.”",
     "q": "What makes this hard for Yaakov?",
     "choices": [
      "He wants the puppy, but it is someone else's.",
      "Mrs. Katz is angry that he asked.",
      "The puppy is too big to carry home."
     ],
     "answer": "He wants the puppy, but it is someone else's.",
     "proof": [
      [
       "Can I take the puppy home?"
      ],
      [
       "His owner is looking for him."
      ]
     ],
     "hint": "You need two pieces: what Yaakov wants, and whose puppy it is.",
     "proofAll": true,
     "partNote": "Good. Now find the other piece.",
     "pic": "/pics/ws-u24-walk.webp",
     "alt": "Two boys walk a leashed puppy past chalk circles, stars and a hopscotch grid as a red ball rolls ahead."
    },
    "proofAll": true,
    "partNote": "Good. Now find the other piece."
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-turtle-c2p1.webp",
   "alt": "Shmuli pours pebbles and Eli plants a green plant in a clear tub with a little pool of water.",
   "text": "The boys made a turtle home in a big tub. They put in pebbles and a bit of water. Shmuli put in a flat rock."
  },
  {
   "type": "page",
   "pic": "/pics/g2-turtle-c2p2.webp",
   "alt": "Eli points from a jar of pickles to the bumpy green turtle, naming him. Shmuli laughs.",
   "text": "“He needs a name,” said Eli. “He is green and bumpy, like a pickle.” So they called him Pickle."
  },
  {
   "type": "page",
   "pic": "/pics/g2-turtle-c2p3.webp",
   "alt": "Eli holds out a piece of apple. Pickle eats a tiny piece, then a big piece, and the boys laugh.",
   "text": "Eli gave Pickle a bit of apple. Pickle ate a tiny piece. Then he ate a big piece. The boys began to giggle.",
   "ask": {
    "q": "How do Shmuli and Eli feel about their new pet?",
    "choices": [
     "They love having him.",
     "They are scared he will hurt them.",
     "They are surprised he eats so little."
    ],
    "answer": "They love having him.",
    "proof": [
     "The boys began to giggle."
    ],
    "pickHint": "Read how the boys acted when Pickle ate.",
    "hint": "Tap what the boys did when Pickle ate a big piece.",
    "twin": {
     "text": "Zevi's new fish swam in a circle. Zevi pressed his nose to the glass. He smiled and called Ima to come and see.",
     "q": "How does Zevi feel about his new fish?",
     "choices": [
      "He is glad to have him.",
      "He is afraid of the fish.",
      "He wishes Ima would take it away."
     ],
     "answer": "He is glad to have him.",
     "proof": [
      "Zevi pressed his nose to the glass.",
      "He smiled and called Ima to come and see."
     ],
     "hint": "Look at what Zevi does with his face. What does that show?",
     "pic": "/pics/aquarium-with-plants.webp",
     "alt": "A fish tank with green water plants and small fish"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-turtle-c2p4.webp",
   "alt": "Hop peeks over the tub. Pickle has pulled into his shell. Eli reaches out gently.",
   "text": "Hop came to sniff the tub. Pickle hid in his shell. “Do not hide,” said Eli. “Hop is a good bunny.”"
  },
  {
   "type": "page",
   "pic": "/pics/g2-turtle-c3p1.webp",
   "alt": "Eli clutches his head beside a metal tub that holds only pebbles and water.",
   "text": "The next morning, Eli ran to the tub. It was empty! Just pebbles and water. “Pickle is gone!” he called.",
   "ask": {
    "q": "Why is Eli upset?",
    "choices": [
     "His pet is missing.",
     "The tub has no water left.",
     "He thinks Hop hid Pickle in his box."
    ],
    "answer": "His pet is missing.",
    "proof": [
     "It was empty!",
     "Pickle is gone!"
    ],
    "pickHint": "Read what Eli found in the tub.",
    "hint": "Tap the words that tell what was in the tub, or what Eli called.",
    "twin": {
     "text": "Chaim went out to get his bike. The bike rack was empty. “My bike is gone!” he cried.",
     "q": "Why is Chaim upset?",
     "choices": [
      "Someone took his ride.",
      "His bike has a flat tire.",
      "The rack is broken."
     ],
     "answer": "Someone took his ride.",
     "proof": [
      "The bike rack was empty.",
      "My bike is gone!"
     ],
     "hint": "Read what Chaim found at the rack, and what he cried out."
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/g2-turtle-c3p2.webp",
   "alt": "In the kitchen the boys search under the table, in boots and in Hop's box. No turtle.",
   "text": "They looked under the table. They looked in Eli's boots. They looked in Hop's box. No Pickle."
  },
  {
   "type": "page",
   "pic": "/pics/g2-turtle-c3p3.webp",
   "alt": "Shmuli kneels at the glass door and points at Pickle, who looks out at a pond.",
   "text": "Then Shmuli saw him. Pickle was at the back door. His little nose pointed right at the pond. “He wants to go home,” said Shmuli.",
   "ask": {
    "q": "What is Pickle looking for?",
    "choices": [
     "His home in the pond",
     "More apple to eat",
     "A place to hide from Hop"
    ],
    "answer": "His home in the pond",
    "proof": [
     "His little nose pointed right at the pond.",
     "He wants to go home,"
    ],
    "pickHint": "Where is his nose pointing? What does Shmuli say?",
    "hint": "Tap where Pickle's nose points.",
    "twin": {
     "text": "The kitten sat by the window all day. Her eyes followed the big cat across the street. “She misses her mother,” said Ima.",
     "q": "What is the kitten looking for?",
     "choices": [
      "To be with her mom again",
      "A bird to chase outside",
      "A way to cross the street"
     ],
     "answer": "To be with her mom again",
     "proof": [
      [
       "Her eyes followed the big cat across the street."
      ],
      [
       "She misses her mother,"
      ]
     ],
     "hint": "You need two pieces: where her eyes go, and what Ima says.",
     "proofAll": true,
     "partNote": "Good. Now find the other piece.",
     "pic": "/pics/tabby-cat-resting.webp",
     "alt": "A gray striped cat lying down and looking ahead"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g2-turtle-c3p4.webp",
   "alt": "Abba, Shmuli and Eli watch from a rock as Pickle swims in a pond.",
   "text": "They took Pickle to the pond by the park. He paddled away.",
   "ask": {
    "q": "What do the boys choose to do?",
    "choices": [
     "Let him go back where he belongs",
     "Keep him in the tub one more day",
     "Keep searching in Eli's boots and Hop's box"
    ],
    "answer": "Let him go back where he belongs",
    "proof": [
     "They took Pickle to the pond by the park."
    ],
    "pickHint": "Where did they take him?",
    "hint": "Tap the words that tell where they took Pickle.",
    "slot": "choice",
    "fill": "Back to the pond",
    "twin": {
     "text": "Yossi found a lost dog with a tag on its collar. He wanted to keep the dog. Instead, he walked it to the address on the tag.",
     "q": "What does Yossi choose to do?",
     "choices": [
      "Bring the dog back to its owner",
      "Keep the dog as his own pet",
      "Leave the dog where he found it"
     ],
     "answer": "Bring the dog back to its owner",
     "proof": [
      "Instead, he walked it to the address on the tag."
     ],
     "hint": "Find the word that shows he changed his mind. Where did he go?",
     "pic": "/pics/dog-sitting-on-grass.webp",
     "alt": "A brown and black dog with long floppy ears sitting on the grass by a lake"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-turtle-head-in-pond.webp",
   "alt": "A turtle lifts its head out of calm pond water.",
   "text": "Eli's throat felt tight. He wanted Pickle to stay. But they took Pickle to the pond. “Bye, Pickle! Come and visit!” said Eli. A little head came up. It looked like a wave.",
   "ask": {
    "q": "Which moral fits Pickle's story?",
    "choices": [
     "Do what is best for someone, even when you want something else.",
     "If you find something wild, you may keep it for good.",
     "Feeding a pet is the only way to show you love it."
    ],
    "answer": "Do what is best for someone, even when you want something else.",
    "proof": [
     [
      "He wanted Pickle to stay.",
      "Eli's throat felt tight."
     ],
     [
      "But they took Pickle to the pond."
     ]
    ],
    "pickHint": "What did Eli want, and what did the boys do? What lesson fits everyone?",
    "hint": "You need two pieces: what Eli wanted, and what the boys did.",
    "slot": "moral",
    "fill": "Do what is best for him",
    "twin": {
     "text": "Ari had saved up for a new ball. Then his little brother's ball rolled into the lake. Ari gave him the new ball. His brother hugged him tight.",
     "q": "Which moral fits Ari's story?",
     "choices": [
      "Give to others, even when you want the thing yourself.",
      "Save up your money, so you can buy what you want.",
      "A little brother should look after his own things."
     ],
     "answer": "Give to others, even when you want the thing yourself.",
     "proof": [
      [
       "Ari had saved up for a new ball."
      ],
      [
       "Ari gave him the new ball."
      ]
     ],
     "hint": "You need two pieces: what Ari wanted, and what he gave.",
     "proofAll": true,
     "partNote": "Good. Now find the other piece."
    },
    "proofAll": true,
    "partNote": "Good. Now find the other piece."
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/g2-turtle-c2p3.webp",
   "alt": "Eli holds out a piece of apple. Pickle eats a piece, and the boys smile.",
   "q": "Why did Eli let Pickle go? Say it with proof.",
   "answers": [
    {
     "t": "The boys saw that Pickle wanted to go back to the pond",
     "ok": true
    },
    {
     "t": "Eli was tired of feeding Pickle",
     "why": "The boys giggled when Pickle ate. They liked feeding him."
    },
    {
     "t": "Hop the bunny scared Pickle away",
     "why": "Pickle hid from Hop, but he was found at the back door."
    }
   ],
   "proofs": [
    {
     "t": "His little nose pointed right at the pond.",
     "ok": true,
     "why": "Pickle showed where he wanted to be."
    },
    {
     "t": "They looked in Eli's boots.",
     "why": "That is where they searched, not why they let him go."
    },
    {
     "t": "Eli gave Pickle a bit of apple.",
     "why": "That is about feeding him, not about letting him go."
    }
   ]
  },
  {
   "type": "solved",
   "say": "You found the moral, with proof!",
   "stamp": "Moral found!",
   "pic": "/pics/g2-turtle-c3p3.webp",
   "alt": "Shmuli kneels at a glass door and points at Pickle, who looks out at a pond."
  },
  {
   "type": "case",
   "title": "New story: The Broken Mug",
   "pic": "/pics/core-w13-letter-today.webp",
   "alt": "A boy puts a letter into an envelope at the kitchen table while his grandfather smiles.",
   "text": "Naftali broke Zeidy's favorite mug. Nobody saw. He could hide the pieces in the trash. Instead, he wrote Zeidy a letter: “I broke your mug. I am sorry.” Zeidy read it and smiled. “The truth is worth more than any mug,” he said.",
   "asks": [
    {
     "q": "What hard choice does Naftali face?",
     "choices": [
      "Hide what he did, or tell Zeidy",
      "Write to Zeidy, or tell him face to face",
      "Throw the pieces away, or glue them"
     ],
     "answer": "Hide what he did, or tell Zeidy",
     "proof": [
      "He could hide the pieces in the trash."
     ],
     "pickHint": "Nobody saw. What could Naftali do?",
     "hint": "Tap what Naftali could have done with the pieces.",
     "slot": "choice",
     "icon": "glass",
     "label": "The choice:",
     "twin": {
      "text": "Moshe spilled juice on Abba's papers. Nobody was home. He could wipe it up and say nothing. Instead, he told Abba what happened.",
      "q": "What hard choice does Moshe face?",
      "choices": [
       "Keep it quiet, or tell Abba",
       "Wipe the papers, or leave them wet",
       "Wait for Abba, or call him"
      ],
      "answer": "Keep it quiet, or tell Abba",
      "proof": [
       "He could wipe it up and say nothing."
      ],
      "hint": "Nobody saw. What could Moshe have done?"
     }
    },
    {
     "q": "What is the moral?",
     "choices": [
      "Tell the truth, even when nobody saw.",
      "A letter is the only good way to say sorry.",
      "Fix a broken thing before someone finds out."
     ],
     "answer": "Tell the truth, even when nobody saw.",
     "proof": [
      [
       "Nobody saw.",
       "He could hide the pieces in the trash."
      ],
      [
       "I broke your mug. I am sorry.",
       "The truth is worth more than any mug,"
      ]
     ],
     "pickHint": "What did he choose, and how did Zeidy feel? A moral fits every boy.",
     "hint": "You need two pieces: why he could have hidden it, and what he did instead.",
     "slot": "moral",
     "icon": "who",
     "label": "Moral:",
     "twin": {
      "text": "Shloimy found five dollars on the shul floor. Nobody saw him. He gave it to the gabbai. “Someone will be glad,” the gabbai said.",
      "q": "What is the moral?",
      "choices": [
       "Return what is lost, even when nobody sees.",
       "Money you find on the floor is a lucky gift.",
       "Helping the gabbai is the best job in shul."
      ],
      "answer": "Return what is lost, even when nobody sees.",
      "proof": [
       [
        "Nobody saw him."
       ],
       [
        "He gave it to the gabbai."
       ]
      ],
      "hint": "You need two pieces: why he could have kept it, and what he did.",
      "proofAll": true,
      "partNote": "Good. Now find the other piece.",
      "pic": "/pics/read-comp-lost-siddur.webp",
      "alt": "A smiling older man hands a dark blue siddur from a lost-and-found box to a happy boy"
     },
     "proofAll": true,
     "partNote": "Good. Now find the other piece."
    }
   ],
   "more": [
    {
     "text": "Yaakov's ball hit the flower pot on Mr. Cohen's steps, and it cracked. Nobody saw. He could run home and say nothing. Instead, he knocked on the door. “I cracked your pot, and I will pay for it,” he said. Mr. Cohen shook his hand. “An honest boy is worth more than any pot,” he said.",
     "pic": "/pics/ws3-u09-doors.webp",
     "alt": "A row of colorful front doors with steps and flower pots.",
     "asks": [
      {
       "q": "What hard choice does Yaakov face?",
       "choices": [
        "Run home, or tell Mr. Cohen",
        "Knock on the door, or ring the bell",
        "Throw the pieces away, or glue them"
       ],
       "answer": "Run home, or tell Mr. Cohen",
       "proof": [
        "He could run home and say nothing."
       ],
       "pickHint": "Nobody saw. What could Yaakov do?",
       "hint": "Tap what Yaakov could have done.",
       "slot": "choice",
       "icon": "glass",
       "label": "The choice:"
      },
      {
       "q": "What is the moral?",
       "choices": [
        "Tell the truth about what you did, even when nobody saw.",
        "Never play ball near a neighbor's steps.",
        "Fix a broken thing before someone finds out."
       ],
       "answer": "Tell the truth about what you did, even when nobody saw.",
       "proof": [
        [
         "Nobody saw.",
         "He could run home and say nothing."
        ],
        [
         "I cracked your pot, and I will pay for it,",
         "An honest boy is worth more than any pot,"
        ]
       ],
       "pickHint": "What did he choose, and how did Mr. Cohen feel? A moral fits every boy.",
       "hint": "You need two pieces: why he could have hidden it, and what he did instead.",
       "partNote": "Good. Now find the other piece.",
       "slot": "moral",
       "icon": "who",
       "label": "Moral:",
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
   "title": "Last story. You do it alone!",
   "unseen": true,
   "pic": "/pics/core-f-l0306-today.webp",
   "alt": "A boy and his grandfather take a tray of cupcakes from the oven.",
   "picAfter": true,
   "text": "Avi baked twelve cupcakes for the class party. On the way, he passed Mrs. Gold's porch. She sat alone, looking sad. Avi wanted every cupcake for the party. He stopped, climbed the steps, and gave her two. Her face lit up. At the party, ten cupcakes were plenty.",
   "asks": [
    {
     "q": "What makes the choice hard for Avi?",
     "choices": [
      "He wants all the treats for his class.",
      "He wants to eat the cupcakes himself.",
      "He has too few cupcakes for the party."
     ],
     "answer": "He wants all the treats for his class.",
     "proof": [
      "Avi wanted every cupcake for the party."
     ],
     "slot": "problem",
     "icon": "what",
     "label": "Hard part:"
    },
    {
     "q": "Which moral fits this story?",
     "choices": [
      "Share with someone lonely, even when you want it all.",
      "Bake more than you need, so you can give some away.",
      "Treats are best saved for friends at a party."
     ],
     "answer": "Share with someone lonely, even when you want it all.",
     "proof": [
      [
       "Avi wanted every cupcake for the party."
      ],
      [
       "gave her two.",
       "Her face lit up."
      ]
     ],
     "slot": "moral",
     "icon": "who",
     "label": "Moral:",
     "proofAll": true
    }
   ]
  },
  {
   "type": "done",
   "say": "You can find a story's moral and prove it!",
   "pic": "/pics/core-f-cast-k1.webp",
   "alt": "A father in a baker's apron hands a challah to Eli and Shmuli."
  }
 ],
 "next": [
  {
   "text": "Dovid had one bag of peanuts for the walk home. At the corner, Eli dropped his bag in a puddle. Every peanut was soaked. Dovid really wanted his own snack. Still, he poured half his peanuts into Eli's hands. Then the rain stopped, and a rainbow came out over both boys.",
   "pic": "/pics/core-f-l0305b-today.webp",
   "alt": "A boy in a yellow raincoat holds a bag of peanuts and looks up at a rainbow after the rain.",
   "asks": [
    {
     "q": "What makes Dovid's choice hard?",
     "choices": [
      "He wants to keep his snack.",
      "His own bag of peanuts is soaked.",
      "He is in a hurry to get home before the rain."
     ],
     "answer": "He wants to keep his snack.",
     "proof": [
      "Dovid really wanted his own snack."
     ],
     "slot": "problem",
     "icon": "what",
     "label": "Hard part:"
    },
    {
     "q": "Which moral fits?",
     "choices": [
      "Help a friend in need, even when it costs you.",
      "Bring a big snack, in case a friend needs one.",
      "Always carry a spare bag."
     ],
     "answer": "Help a friend in need, even when it costs you.",
     "proof": [
      [
       "Dovid really wanted his own snack."
      ],
      [
       "he poured half his peanuts into Eli's hands"
      ]
     ],
     "slot": "moral",
     "icon": "who",
     "label": "Moral:",
     "proofAll": true
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0003",
   "text": "On the way home, Avi stopped under the big tree on the corner. “Look up,” he said. A red kite was stuck in the branches. “It must have been there since the rain last week,” said Naftali. Chaim shook his head. “I walked past here this morning, and the tree was empty.”",
   "pic": "/pics/core-math-geo0401-today.webp",
   "alt": "Boys with backpacks walk down a street and point up at a kite in a tree.",
   "ask": {
    "q": "Is Naftali's idea proved?",
    "choices": [
     "No. It is only his guess.",
     "No. Chaim saw the kite fall.",
     "Yes. It rained last week."
    ],
    "answer": "No. It is only his guess.",
    "proof": [
     "“It must have been there since the rain last week,” said Naftali."
    ],
    "pickHint": "Did Naftali see it happen? Look for guess words.",
    "hint": "Must have is like maybe: a guess. Find his words.",
    "showWhy": "Must have means he is guessing. He did not see it.",
    "slot": "think",
    "icon": "what",
    "label": "Proved?",
    "kind": "know or think",
    "twin": {
     "text": "The ball was on the roof. “It must have been the wind,” said Gavriel. Nobody saw how it got there. Nobody saw it fly up.",
     "q": "Is Gavriel's idea proved?",
     "choices": [
      "No. It is only his guess.",
      "No. Gavriel saw it fly up.",
      "Yes. The ball is on the roof."
     ],
     "answer": "No. It is only his guess.",
     "proof": [
      "“It must have been the wind,” said Gavriel.",
      "Nobody saw how it got there."
     ],
     "hint": "Must have is like maybe: a guess. Find his words."
    }
   }
  },
  {
   "from": "T-0044",
   "text": "The market was noisy. But the shul was silent. Avraham got a huge melon. It was bigger than his head!",
   "pic": "/pics/farmers-market-vegetable-stand.webp",
   "alt": "Fresh garlic, beets, carrots and other vegetables in wooden crates at a market stand.",
   "ask": {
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
   }
  },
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
  }
 ]
}));
