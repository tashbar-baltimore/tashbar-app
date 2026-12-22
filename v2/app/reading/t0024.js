/* v2/app/reading/t0024.js: Reading Grade 3, Review Room T-0024 (version 5) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0024.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0024.L03', game: { game: 'word-tower', skill: 'RDG.RR0024.L03' } }, {
 "id": "rd-t0024",
 "rr": "T-0024",
 "version": 5,
 "skill": "I can tell my own view apart from what a character thinks and from what the narrator shows.",
 "builds": [
  "T-0023 How They See It (Grade 2: characters see the same thing in different ways)",
  "T-0003 READ.COMP.L04.02 Prove It: Clock Tower"
 ],
 "grade": "3",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/core-f-cast-b23.webp",
   "alt": "Four boys in a garage clubhouse with a map and jars of gears. Their grandfather stands in the doorway.",
   "title": "Where is Chaim?",
   "say": "Chaim is never late to the club. Today he is. Every boy has an idea why. What do YOU think?",
   "button": "Open the story"
  },
  {
   "type": "tip",
   "say": "Whose view is it?",
   "rows": [
    {
     "slot": "who",
     "say": "A character's view: what HE says or thinks. Look for “said Avi.” He can be wrong!"
    },
    {
     "slot": "what",
     "say": "The narrator is the one who tells the story. He shows what really happens: muddy shoes, a red face. Those are clues."
    },
    {
     "slot": "glass",
     "say": "Your view: what YOU think, from the clues. It can be different from the boys'."
    }
   ],
   "button": "Show me",
   "pic": "/pics/old-binoculars-on-books.webp",
   "alt": "Old binoculars resting on a stack of books by a window."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 2",
   "pic": "/pics/snowy-street-winter.webp",
   "alt": "A quiet street covered in snow.",
   "picAfter": true,
   "text": "Snow fell all night. Sam ran to the window. “We can go sledding!” he said. Ben did not smile. “Now we can't go to the park,” he said.",
   "ask": {
    "q": "Sam and Ben see the snow in two ways. How does Ben see it?",
    "choices": [
     "As a thing that spoils his plans",
     "As a fun day to go sledding",
     "As a great day to go to the park and play"
    ],
    "answer": "As a thing that spoils his plans",
    "proof": [
     "“Now we can't go to the park,”"
    ],
    "pickHint": "Sam and Ben each say something. Which words are Ben's?",
    "hint": "Find what Ben says. Is he glad or upset?",
    "showWhy": "Sam wants to sled. Ben is upset, because now he can't go to the park.",
    "kind": "review: two characters see the same thing in different ways (Grade 2)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/bicycle-chain-back-wheel.webp",
   "alt": "The back wheel of a bicycle, with the chain and a pedal.",
   "text": "Shimmy's bike had a flat tire. “Somebody popped it on purpose!” he said. A sharp nail was stuck in the tire. The road by Shimmy's house was full of nails from the new fence.",
   "say": "Watch me. Shimmy has a view. Do the clues agree with him?",
   "demo": [
    {
     "say": "The narrator is the one who tells the story.",
     "mark": ""
    },
    {
     "say": "Shimmy's view: somebody did it on purpose. That is what HE thinks.",
     "mark": "“Somebody popped it on purpose!”"
    },
    {
     "say": "Now the narrator shows clues: a nail in the tire, and nails all over the road.",
     "mark": "A sharp nail was stuck in the tire.|The road by Shimmy's house was full of nails"
    },
    {
     "say": "My view: he rode over a nail from the road. That fits the clues better than a popper.",
     "mark": "A sharp nail was stuck in the tire."
    }
   ]
  },
  {
   "type": "page",
   "pic": "/pics/core-f-cast-b23.webp",
   "alt": "Four boys in a garage clubhouse with a map and jars of gears. Their grandfather stands in the doorway.",
   "text": "Every Tuesday, the Shabbos Street Club met at four o'clock. Every Tuesday, Chaim Weiss came first. But this Tuesday, four o'clock came and went. Chaim did not come.",
   "ask": {
    "q": "What does the narrator tell us for sure?",
    "choices": [
     "The boy who is usually early is missing today.",
     "Chaim forgot that the club meets every Tuesday at four.",
     "Chaim came first again this Tuesday, like always."
    ],
    "answer": "The boy who is usually early is missing today.",
    "proof": [
     [
      "Every Tuesday, Chaim Weiss came first."
     ],
     [
      "Chaim did not come."
     ]
    ],
    "pickHint": "The narrator tells what happened. Does he say WHY Chaim is not there?",
    "hint": "Find the line about every Tuesday and the line about today.",
    "twin": {
     "text": "Every morning, Shua came to shul first. He sat in the front row by the window. Today his seat by the window was empty.",
     "q": "What does the narrator tell us for sure?",
     "choices": [
      "He is not there yet today",
      "He overslept and missed his ride",
      "He came early, like every day"
     ],
     "answer": "He is not there yet today",
     "proof": [
      [
       "Every morning, Shua came to shul first."
      ],
      [
       "Today his seat by the window was empty."
      ]
     ],
     "hint": "The narrator tells only what we can see. Find what is usual, and what is different today.",
     "proofAll": true
    },
    "proofAll": true
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-f-cast-b23.webp",
   "alt": "Four boys in a garage clubhouse with a map and jars of gears. Their grandfather stands in the doorway.",
   "text": "“Where is Chaim?” asked Naftali. “He is never late.”\n\n“Maybe he forgot,” said Dovid.",
   "ask": {
    "q": "Dovid has an idea about why Chaim is missing. What is it?",
    "choices": [
     "Chaim did not remember the club.",
     "Chaim is never late, so he will come soon.",
     "Dovid has no idea and asks where Chaim is."
    ],
    "answer": "Chaim did not remember the club.",
    "proof": [
     "“Maybe he forgot,”"
    ],
    "pickHint": "Read what Dovid says. What does he guess?",
    "hint": "Find Dovid's words. “Maybe” tells you it is only his guess.",
    "slot": "dovid",
    "fill": "He forgot",
    "twin": {
     "text": "“Where is Pinny?” asked Rebbi. “Maybe he missed the bus,” said Shloimy. “He rides it every day.”",
     "q": "Shloimy has an idea about why Pinny is missing. What is it?",
     "choices": [
      "Pinny's ride left without him",
      "Rebbi thinks the bus left Pinny",
      "Pinny never rides the bus to school"
     ],
     "answer": "Pinny's ride left without him",
     "proof": [
      "“Maybe he missed the bus,”"
     ],
     "hint": "Find the boy who answers Rebbi. A guess often starts with “maybe.”"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-f-cast-avi.webp",
   "alt": "Avi, a curly-haired boy in a green kippah, holding a rolled-up map.",
   "text": "“Chaim never forgets anything,” said Avi.",
   "ask": {
    "q": "Does Avi agree with Dovid?",
    "choices": [
     "No. He says Chaim always remembers.",
     "Yes. He thinks Chaim forgot about the club too.",
     "He does not say, so we can't tell."
    ],
    "answer": "No. He says Chaim always remembers.",
    "proof": [
     "“Chaim never forgets anything,”"
    ],
    "pickHint": "Dovid said maybe he forgot. What does Avi say about forgetting?",
    "hint": "Find Avi's words about forgetting.",
    "slot": "avi",
    "fill": "He never forgets",
    "twin": {
     "text": "“The game is off,” said Gedalya. “It's going to rain.” Yanky looked up. “I don't think so,” he said. “The sky is clear and blue.”",
     "q": "What does Yanky think about the rain?",
     "choices": [
      "He thinks the rain will not come.",
      "He thinks it will rain soon too.",
      "He thinks the game should be off."
     ],
     "answer": "He thinks the rain will not come.",
     "proof": [
      "“The sky is clear and blue.”"
     ],
     "hint": "Find what Yanky says after he looks up. Is it the same as Gedalya's idea?"
    }
   }
  },
  {
   "type": "guess",
   "pic": "/pics/core-f-cast-b23.webp",
   "alt": "Four boys in a garage clubhouse with a map and jars of gears. Their grandfather stands in the doorway.",
   "text": "Naftali says Chaim is never late. Dovid thinks he forgot. Avi says he never forgets.",
   "q": "Now YOU: why do you think Chaim is late? Take a guess. There are no clues yet.",
   "choices": [
    {
     "id": "who",
     "say": "He forgot, like Dovid said."
    },
    {
     "id": "what",
     "say": "Something stopped him on the way."
    },
    {
     "id": "when",
     "say": "He is sick and stayed home."
    }
   ]
  },
  {
   "type": "page",
   "pic": "/pics/muddy-leather-work-boots.webp",
   "alt": "A pair of old boots covered in mud.",
   "text": "At four thirty, Chaim ran into the garage. His shoes were muddy. His face was red. He was holding a small bird's nest in his hands.",
   "ask": {
    "q": "The narrator gives clues. What do the clues show?",
    "choices": [
     "Chaim was busy with something outside.",
     "Chaim had been at home asleep all afternoon.",
     "Chaim forgot the club and then ran in late."
    ],
    "answer": "Chaim was busy with something outside.",
    "proof": [
     "His shoes were muddy.",
     "holding a small bird's nest"
    ],
    "pickHint": "Look at his shoes and his hands. Where has Chaim been?",
    "hint": "Find a clue about his shoes or about what is in his hands.",
    "slot": "me",
    "fill": "Busy outside",
    "twin": {
     "text": "Ezra came in late for supper. His hands were black with grease. He was holding a bike chain.",
     "q": "The narrator gives clues. What do the clues show?",
     "choices": [
      "Ezra was fixing his bike",
      "Ezra was helping to cook supper",
      "Ezra had been late because he forgot"
     ],
     "answer": "Ezra was fixing his bike",
     "proof": [
      "His hands were black with grease.",
      "He was holding a bike chain."
     ],
     "hint": "Look at his hands and at what he is holding. What do they tell you?"
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/t2c-nest-two-blue-eggs.webp",
   "alt": "Two small blue eggs in a bird's nest.",
   "text": "“I am sorry I am late,” Chaim said. “On the way here, I saw this nest on the sidewalk. The wind blew it out of the tree. There are two eggs inside.”\n\nThe boys looked. Two tiny blue eggs sat in the nest.",
   "ask": {
    "q": "What does Chaim say made him late?",
    "choices": [
     "He found a fallen nest with eggs in it.",
     "The wind blew him off his path to the club.",
     "He had to wait for the eggs to hatch."
    ],
    "answer": "He found a fallen nest with eggs in it.",
    "proof": [
     "I saw this nest on the sidewalk."
    ],
    "pickHint": "Read what Chaim saw on the way.",
    "hint": "Find what Chaim saw on the sidewalk.",
    "twin": {
     "text": "“Sorry I'm late,” said Leibel. “A little kitten was stuck under a car. I stayed until it came out.”",
     "q": "What does Leibel say made him late?",
     "choices": [
      "He waited to help an animal",
      "He was playing with the kitten",
      "He was stuck under a car"
     ],
     "answer": "He waited to help an animal",
     "proof": [
      "A little kitten was stuck under a car.",
      "I stayed until it came out."
     ],
     "hint": "Leibel says sorry first. Then he tells what he saw and what he did."
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/tree-root-cracked-sidewalk.webp",
   "alt": "A tree beside a sidewalk.",
   "text": "“How did you put it back?” asked Naftali.\n\n“I could not reach the branch,” said Chaim. “So I knocked on Mr. Klein's door. He brought his ladder. I held the ladder, and he put the nest back high in the tree.”"
  },
  {
   "type": "page",
   "pic": "/pics/core-f-cast-chaim.webp",
   "alt": "Chaim, a tall boy with glasses and a kippah, hugs a book.",
   "text": "“That is why your shoes are muddy,” said Avi.\n\n“And that is why you are late,” said Dovid. “You did not forget. You stopped to save the nest.”",
   "ask": {
    "q": "Was Dovid's first idea right?",
    "choices": [
     "No. Chaim did not forget. He was helping.",
     "Yes. Chaim forgot and ran here in muddy shoes.",
     "No. Dovid still does not know why he is late."
    ],
    "answer": "No. Chaim did not forget. He was helping.",
    "proof": [
     "You did not forget.",
     "You stopped to save the nest."
    ],
    "pickHint": "Dovid guessed “he forgot.” What does Dovid say now?",
    "hint": "Find what Dovid says now about Chaim and the nest.",
    "twin": {
     "text": "“The bell is broken,” said Mati. Then Rebbi came in. “I turned the bell off for the test,” he said. Mati nodded.",
     "q": "What really happened to the bell?",
     "choices": [
      "Someone shut it off on purpose.",
      "It broke, just like Mati said.",
      "Rebbi broke it before the test."
     ],
     "answer": "Someone shut it off on purpose.",
     "proof": [
      "“I turned the bell off for the test,”"
     ],
     "hint": "Mati made a guess. Then someone tells what really happened. Find those words."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-f-cast-chaim.webp",
   "alt": "Chaim, a tall boy with glasses and a kippah, hugs a book.",
   "text": "Chaim smiled. “Yes,” he said. “Being late was worth it. Now the eggs are safe.”",
   "ask": {
    "q": "What does Chaim think about being late today?",
    "choices": [
     "Saving the eggs mattered more than being on time.",
     "He is sorry and wishes he had left the nest there.",
     "Being on time matters more than any eggs do."
    ],
    "answer": "Saving the eggs mattered more than being on time.",
    "proof": [
     "Being late was worth it."
    ],
    "pickHint": "Is Chaim sorry or glad? Read what he says at the end.",
    "hint": "Find what Chaim says about being late. How does he feel about it?",
    "slot": "chaim",
    "fill": "Worth it",
    "twin": {
     "text": "Gavriel missed the start of the game. He was helping an old man next door carry his bags. “I'm glad I did it,” he said. “He needed me more than the team did.”",
     "q": "What does Gavriel think about missing the start?",
     "choices": [
      "Helping was worth more than the game",
      "He wishes he had played instead",
      "He thinks the game was not important"
     ],
     "answer": "Helping was worth more than the game",
     "proof": [
      "“I'm glad I did it,”",
      "“He needed me more than the team did.”"
     ],
     "hint": "Is Gavriel sorry or glad? Read his own words at the end."
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/t2c-nest-two-blue-eggs.webp",
   "alt": "Two small blue eggs in a bird's nest.",
   "q": "Did Chaim forget the club? Say it with proof.",
   "answers": [
    {
     "t": "No. He stopped to save a nest",
     "ok": true
    },
    {
     "t": "Yes. He forgot, like Dovid said",
     "why": "Avi says Chaim never forgets. And Chaim tells what kept him."
    },
    {
     "t": "No. He was sick at home",
     "why": "His shoes were muddy. He had been outside, not at home."
    }
   ],
   "proofs": [
    {
     "t": "I held the ladder, and he put the nest back high in the tree.",
     "ok": true,
     "why": "Chaim tells how he saved the nest. That is why he was late, not because he forgot."
    },
    {
     "t": "“Maybe he forgot,” said Dovid.",
     "why": "That is only Dovid's guess, and it was wrong."
    },
    {
     "t": "Every Tuesday, Chaim Weiss came first.",
     "why": "That tells what he does most weeks, not why he was late today."
    }
   ]
  },
  {
   "type": "solved",
   "say": "Your card is done! The boys had their views, the clues had the truth, and you had your own.",
   "stamp": "Sorted!",
   "button": "A new story ▶",
   "pic": "/pics/t2c-nest-two-blue-eggs.webp",
   "alt": "Two small blue eggs in a bird's nest."
  },
  {
   "type": "case",
   "title": "New story: The Lazy Bird?",
   "pic": "/pics/american-robin.webp",
   "alt": "A robin with an orange breast sits on a branch with red berries.",
   "text": "Moishe saw a robin on the fence every morning. “That bird is lazy,” he said. “It just sits there.” But the robin was not resting. It was watching the grass for worms. Each time a worm came up, the robin flew down fast and caught it.",
   "asks": [
    {
     "q": "How does Moishe see the robin?",
     "choices": [
      "As a bird that does nothing.",
      "As a quick hunter that catches worms.",
      "As a bird that is afraid of worms."
     ],
     "answer": "As a bird that does nothing.",
     "proof": [
      "It just sits there."
     ],
     "pickHint": "Read Moishe's words. What does he call the bird?",
     "hint": "Find what Moishe says the bird does all day.",
     "slot": "moishe",
     "icon": "who",
     "label": "Moishe thinks:",
     "twin": {
      "text": "Every day, the cat lay in the sun by the window. “That cat is bored,” said Zevi. “It never does a thing.” But its ears were up. It was listening for mice in the wall.",
      "q": "How does Zevi see the cat?",
      "choices": [
       "As a pet with nothing to do",
       "As a cat that hunts for mice",
       "As a cat that is too hot in the sun"
      ],
      "answer": "As a pet with nothing to do",
      "proof": [
       "“That cat is bored,”",
       "“It never does a thing.”"
      ],
      "hint": "Find Zevi's own words. What does he say the cat does?"
     }
    },
    {
     "q": "The narrator shows more than Moishe sees. What do you know?",
     "choices": [
      "The robin is busy hunting for food.",
      "The robin really is lazy, just like Moishe says.",
      "The robin is sitting on the fence to rest."
     ],
     "answer": "The robin is busy hunting for food.",
     "proof": [
      "It was watching the grass for worms."
     ],
     "pickHint": "What was the robin really doing on the fence?",
     "hint": "Find what the robin was watching.",
     "slot": "clues",
     "icon": "glass",
     "label": "Clues say:",
     "twin": {
      "text": "Ruvi's dog lay by the gate all day. “He is so lazy,” said Eli. But the dog's eyes never left the gate. When a stranger came near, he jumped up and barked.",
      "q": "The narrator shows more than Eli sees. What do you know?",
      "choices": [
       "The dog is guarding the house",
       "The dog really is lazy, like Eli says",
       "The dog is too tired to get up"
      ],
      "answer": "The dog is guarding the house",
      "proof": [
       "But the dog's eyes never left the gate.",
       "When a stranger came near, he jumped up and barked."
      ],
      "hint": "Skip what Eli says. Find what the dog does when someone comes."
     }
    }
   ],
   "more": [
    {
     "text": "Every day, a squirrel ran back and forth on the fence. “That squirrel just plays all day,” said Yehuda. But the squirrel was not playing. Each time, it carried a nut to a hole in the old tree. Winter was coming, and it was saving food.",
     "pic": "/pics/squirrel-carrying-nut.webp",
     "alt": "A squirrel running along the top of a wooden fence.",
     "asks": [
      {
       "q": "How does Yehuda see the squirrel?",
       "choices": [
        "As an animal that only plays.",
        "As a busy worker saving food.",
        "As an animal that is afraid of the tree."
       ],
       "answer": "As an animal that only plays.",
       "proof": [
        "That squirrel just plays all day,"
       ],
       "pickHint": "Read Yehuda's words. What does he say the squirrel does?",
       "hint": "Find what Yehuda says the squirrel does all day.",
       "slot": "moishe",
       "icon": "who",
       "label": "Yehuda thinks:"
      },
      {
       "q": "The narrator shows more than Yehuda sees. What do you know?",
       "choices": [
        "The squirrel is busy saving food.",
        "The squirrel really is just playing, like Yehuda says.",
        "The squirrel runs on the fence to rest."
       ],
       "answer": "The squirrel is busy saving food.",
       "proof": [
        "Each time, it carried a nut to a hole in the old tree.",
        "Winter was coming, and it was saving food."
       ],
       "pickHint": "What was the squirrel really doing on the fence?",
       "hint": "Find what the squirrel carried.",
       "slot": "clues",
       "icon": "glass",
       "label": "Clues say:"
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
   "pic": "/pics/raindrops-on-window-glass.webp",
   "alt": "Raindrops run down a window on a rainy day.",
   "picAfter": true,
   "text": "Rain fell all afternoon. “This is the worst day ever,” said Yossi. “We can't play outside.” His little brother Ari pressed his nose to the window. He watched two drops race down the glass. He cheered for the fast one. Ari had a new game.",
   "asks": [
    {
     "q": "How does Yossi see the rainy afternoon?",
     "choices": [
      "As a day that is ruined.",
      "As a fun day to stay inside and play.",
      "As a day to watch races."
     ],
     "answer": "As a day that is ruined.",
     "proof": [
      "“This is the worst day ever,”"
     ],
     "slot": "yossi",
     "icon": "who",
     "label": "Yossi thinks:"
    },
    {
     "q": "What does the narrator show that Yossi does not say?",
     "choices": [
      "His brother found a way to have fun.",
      "His brother is just as sad about the rain.",
      "Yossi is sad because they cannot play outside."
     ],
     "answer": "His brother found a way to have fun.",
     "proof": [
      "He cheered for the fast one.",
      "Ari had a new game."
     ],
     "slot": "clues",
     "icon": "glass",
     "label": "Clues say:"
    },
    {
     "q": "Now YOU: was it the worst day ever for everyone? Use the clues.",
     "choices": [
      "No. Ari found a fun game.",
      "Yes. Nobody had any fun at all.",
      "No. The rain stopped soon."
     ],
     "answer": "No. Ari found a fun game.",
     "proof": [
      "Ari had a new game.",
      "He cheered for the fast one."
     ],
     "slot": "mine",
     "icon": "glass",
     "label": "my view:"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can tell your own view from a character's, and prove it!",
   "pic": "/pics/core-f-cast-b23.webp",
   "alt": "Four boys in a garage clubhouse with a map and jars of gears. Their grandfather stands in the doorway."
  }
 ],
 "next": [
  {
   "text": "A dove sat on her nest in the bush by the door. “Shoo!” said Mendy. “That bird is in the way.” Zeidy held his arm. “Walk around her,” he said softly. “She is keeping her eggs warm.”",
   "pic": "/pics/dove-sitting-on-its-nest.webp",
   "alt": "A dove sitting on its nest in a green bush.",
   "asks": [
    {
     "q": "How does Mendy see the dove?",
     "choices": [
      "As a bother.",
      "As a mother keeping eggs safe.",
      "As a bird that is afraid of him."
     ],
     "answer": "As a bother.",
     "proof": [
      "That bird is in the way."
     ],
     "slot": "mendy",
     "icon": "who",
     "label": "Mendy thinks:"
    },
    {
     "q": "How does Zeidy see her?",
     "choices": [
      "As a mother bird with an important job.",
      "As a bird that is in the way of the door.",
      "As a bird that should fly off."
     ],
     "answer": "As a mother bird with an important job.",
     "proof": [
      "She is keeping her eggs warm."
     ],
     "slot": "zaidy",
     "icon": "who",
     "label": "Zeidy thinks:"
    },
    {
     "q": "What does the narrator tell us for sure?",
     "choices": [
      "A bird had made her home near the entrance.",
      "Mendy was scared of the bird.",
      "The dove was in the way of the door."
     ],
     "answer": "A bird had made her home near the entrance.",
     "proof": [
      "A dove sat on her nest in the bush by the door."
     ],
     "slot": "sure",
     "icon": "what",
     "label": "for sure:"
    },
    {
     "q": "Now YOU: was Mendy right about the dove? Say your view from the clues.",
     "choices": [
      "He was wrong. She was caring for her eggs.",
      "He was right. She sat in the way by the door.",
      "He was wrong. Her nest was far from the door."
     ],
     "answer": "He was wrong. She was caring for her eggs.",
     "proof": [
      "She is keeping her eggs warm."
     ],
     "slot": "mine",
     "icon": "glass",
     "label": "my view:"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0017",
   "text": "Before the siyum, Shlomo and Boruch set up the tables. Shlomo wanted to push them together fast. Boruch took out a tape measure. “Let’s measure first,” he said. Shlomo rolled his eyes, but he held the tape. The tables were too short for the cloth! They found one more table just in time.",
   "pic": "/pics/core-math-meas0402-today.webp",
   "alt": "In a beis medrash, two boys stretch a measuring tape along a long table while friends watch.",
   "ask": {
    "q": "What is Boruch like?",
    "choices": [
     "Careful",
     "Fast: he pushes the tables",
     "Grumpy: he rolls his eyes"
    ],
    "answer": "Careful",
    "proof": [
     "Let’s measure first,"
    ],
    "pickHint": "What does Boruch want to do before they push the tables?",
    "hint": "Tap what Boruch says.",
    "slot": "boruch",
    "icon": "who",
    "label": "Boruch:",
    "twin": {
     "text": "Mendy and Avi made a model car. Avi wanted to paint it right away. Mendy said, “Let the glue dry first.” They waited, and the car held together.",
     "q": "What is Mendy like?",
     "choices": [
      "Patient",
      "In a rush to paint the car",
      "Sloppy"
     ],
     "answer": "Patient",
     "proof": [
      "Let the glue dry first."
     ],
     "hint": "Find what Mendy wants to do before they paint."
    }
   }
  },
  {
   "from": "T-0010",
   "text": "Naftali broke Zeidy's favorite mug. Nobody saw. He could hide the pieces in the trash. Instead, he wrote Zeidy a letter: “I broke your mug. I am sorry.” Zeidy read it and smiled. “The truth is worth more than any mug,” he said.",
   "pic": "/pics/core-w13-letter-today.webp",
   "alt": "A boy puts a letter into an envelope at the kitchen table while his grandfather smiles.",
   "ask": {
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
   }
  },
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
  }
 ]
}));
