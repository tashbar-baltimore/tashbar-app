/* v2/app/reading/t0004.js: Reading Grade 5, Review Room T-0004 (version 9) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0004.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0004.L05', game: { game: 'word-tower', skill: 'RDG.RR0004.L05' } }, {
 "id": "rd-t0004",
 "rr": "T-0004",
 "version": 9,
 "skill": "I can prove my answer with the story's exact words, both when the story says it outright and when I have to work it out from clues.",
 "builds": [
  "READ.COMP.L05.06 Prove It! (Grade 4: tap the sentence that proves it)",
  "READ.COMP.L06.01 Read Between the Lines (Grade 5: inference from clues)"
 ],
 "grade": "5",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/core-c45-b5-cover.webp",
   "alt": "A small white lighthouse on iron legs stands in a stormy bay at night.",
   "title": "Shabbos at the Lighthouse",
   "say": "Four boys sail out to an old lighthouse for a morning of work. Some things the story tells you. Some it only shows. Prove each answer.",
   "button": "Open the case"
  },
  {
   "type": "tip",
   "say": "Prove it with the story's words",
   "rows": [
    {
     "slot": "glass",
     "say": "Sometimes the story says the answer outright. Find those exact words."
    },
    {
     "slot": "who",
     "say": "Sometimes it only shows: what someone does, says, or how he looks. Add what you know, then find the clue words."
    },
    {
     "slot": "what",
     "say": "Your proof must answer the question, not just be about the same thing."
    }
   ],
   "button": "Let's read",
   "pic": "/pics/t2c-open-books-pencils.webp",
   "alt": "A stack of open books with pencils tucked between the pages."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 4",
   "pic": "/pics/read-comp-lost-siddur.webp",
   "text": "Moshe left his siddur in shul. He looked under his seat. He looked on the shelf. At last the gabbai found it in the lost-and-found box.",
   "ask": {
    "q": "Where was Moshe's siddur?",
    "choices": [
     "With things people left behind",
     "Under his seat in shul",
     "On the shelf with the other siddurim"
    ],
    "answer": "With things people left behind",
    "proof": [
     "At last the gabbai found it in the lost-and-found box."
    ],
    "pickHint": "Looking is not finding. Which sentence tells where it was found?",
    "hint": "He looked in two places first. Find the sentence where someone found it.",
    "showWhy": "The gabbai found it in the lost-and-found box. The seat and shelf were only places he looked.",
    "kind": "review: prove it with one sentence"
   },
   "alt": "In a shul lobby an older man with a white beard lifts a dark blue siddur out of a lost-and-found box for a happy boy.",
   "picAfter": true
  },
  {
   "type": "watch",
   "pic": "/pics/core-c45-cast-tzvi.webp",
   "alt": "Tzvi Hirsch Gold, a boy in a kippah and a green apron, smiling with his hands on his hips.",
   "text": "“Ima, it's a work trip,” said Tzvi Hirsch Gold.\n\n“We'll be home by one o'clock. Why do we need a whole box?”\n\nHis mother did not stop packing. Into a sturdy cardboard box from the bakery went two round challos, still warm. A bottle of grape juice. A foil pan of cold roast chicken. A box of matches, two Shabbos candles in little tin cups, and a stack of paper plates.\n\n“Just in case,” said Ima.",
   "say": "Watch me find proof.",
   "demo": [
    {
     "say": "Why does Ima pack a whole box? She never says. So I look for clues.",
     "mark": "Why do we need a whole box?"
    },
    {
     "say": "Clue: look at what goes in. Challos, grape juice, Shabbos candles.",
     "mark": "two round challos|grape juice|two Shabbos candles"
    },
    {
     "say": "What I know: that is what we need for Shabbos. Nobody packs Shabbos candles for a morning trip.",
     "mark": "two Shabbos candles"
    },
    {
     "say": "So Ima thinks they might still be out there when Shabbos comes. My proof is the story's exact words: two Shabbos candles. Not 'a whole box', which is only about the same thing.",
     "mark": "two Shabbos candles|Just in case"
    }
   ],
   "fill": {
    "slot": "who",
    "with": "Shabbos food"
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-bay-pier-calm-morning.webp",
   "alt": "A long wooden pier reaching into a calm bay in the morning.",
   "text": "Tzvi Hirsch rolled his eyes. He said it with her, in a deep, slow voice, the way his great-uncle said it: “The bay keeps its own schedule.” “Exactly,” said Ima. “Just in case.” It was a Friday, the week after Purim. There was no school. And Tzvi Hirsch had been waiting for this day for a month.",
   "ask": {
    "q": "What does Tzvi Hirsch think of Ima's plan?",
    "choices": [
     "He thinks it is too much.",
     "He thinks Ima is right to pack so much.",
     "He wants to bring even more."
    ],
    "answer": "He thinks it is too much.",
    "proof": [
     "rolled his eyes"
    ],
    "pickHint": "Look at what Tzvi Hirsch does while his mother packs. What does that show?",
    "hint": "Find what he does with his eyes. That is the clue.",
    "kind": "feeling from an action",
    "twin": {
     "text": "“Pack an umbrella,” said Abba. The sky was bright blue. Shmuli shrugged and pushed the umbrella back into the closet.",
     "q": "What does Shmuli think of Abba's idea?",
     "choices": [
      "He thinks it is not needed.",
      "He is afraid it will rain.",
      "He wants to bring two umbrellas."
     ],
     "answer": "He thinks it is not needed.",
     "proof": [
      "Shmuli shrugged and pushed the umbrella back into the closet."
     ],
     "hint": "Look at what Shmuli does with his shoulders and hands. What does that show?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b5-ch1.webp",
   "alt": "An old man in a navy cap points from a workboat. Four boys look toward a lighthouse on legs in calm water.",
   "text": "Reb Shimon was waiting for them at the dock. He was about seventy-five years old. He had a white beard, a navy blue cap and the biggest, gentlest hands Tzvi Hirsch had ever seen. Tzvi Hirsch set the box from the bakery under a seat. Reb Shimon looked at it and raised one white eyebrow.\n\n“My mother says just in case,” said Tzvi Hirsch, a little embarrassed.\n\n“Your mother,” said Reb Shimon, “is a wise woman.”",
   "ask": {
    "q": "How does Reb Shimon feel about the box?",
    "choices": [
     "He thinks bringing it was smart.",
     "He thinks it is a silly thing to bring.",
     "He is angry that the box is in the way."
    ],
    "answer": "He thinks bringing it was smart.",
    "proof": [
     "is a wise woman"
    ],
    "pickHint": "The eyebrow can fool you. Read what he says next.",
    "hint": "Find what Reb Shimon says about Ima. What does wise mean?",
    "kind": "feeling from words (trap: the eyebrow)",
    "twin": {
     "text": "Mendel showed Zeidy his tall tower of blocks. Zeidy frowned and leaned in close. “Now that,” said Zeidy, “is fine building.”",
     "q": "How does Zeidy feel about the tower?",
     "choices": [
      "He is impressed by it.",
      "He is unhappy: he frowned at it.",
      "He thinks the tower of blocks is too tall."
     ],
     "answer": "He is impressed by it.",
     "proof": [
      "is fine building"
     ],
     "hint": "A face can fool you. Read what Zeidy says after he looks."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-screwpile-lighthouse-legs.webp",
   "alt": "A small white lighthouse standing on iron legs above the water.",
   "text": "Binyamin Yusupov sat very still in the middle of the boat. He sat the way he sat at a chessboard, thinking several moves ahead. As they came closer, the boys could see that the whole house stood high above the water on iron legs.\n\n“Why is it on legs?” asked Dovid.\n\n“Good question,” said Reb Shimon.\n\n“They screwed each leg deep into the mud.”\n\n“A screwpile,” said Binyamin, who had read about it the night before.",
   "ask": {
    "q": "When did Binyamin find out how these legs work?",
    "choices": [
     "From Reb Shimon, on the boat",
     "Ahead of time, on his own",
     "From Dovid, who asked the question"
    ],
    "answer": "Ahead of time, on his own",
    "proof": [
     "read about it the night before"
    ],
    "pickHint": "Reb Shimon explains the legs, but did Binyamin already know? Read the last line.",
    "hint": "Reb Shimon's words are about the legs, but they do not say when Binyamin learned. Find what Binyamin had done.",
    "kind": "said outright (trap: words on the same topic)",
    "twin": {
     "text": "“This bird is a heron,” said the guide. “It eats fish.” “I know,” said Eli. He had seen one at the zoo last summer.",
     "q": "When did Eli first learn about herons?",
     "choices": [
      "From the guide, on this walk",
      "Before the walk, on another outing",
      "At the zoo, this very morning"
     ],
     "answer": "Before the walk, on another outing",
     "proof": [
      "He had seen one at the zoo last summer."
     ],
     "hint": "The guide talks about herons, but did Eli already know? Find what Eli had done before."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-barometer-dial-wood.webp",
   "alt": "A round barometer dial with a needle, set in carved wood.",
   "text": "At eleven o'clock, Reb Shimon stopped working. He walked over to the barometer by the door and tapped its glass gently with one finger. The needle jumped, and settled lower. Reb Shimon looked at the little pencil mark he had made at eight o'clock that morning. The needle was far below it. Reb Shimon did not say anything for a moment. The boys stopped scraping. They had never seen him look so serious.",
   "ask": {
    "q": "How do the boys feel when Reb Shimon goes quiet?",
    "choices": [
     "Worried that something is wrong",
     "Bored and ready to pack up and go home",
     "Pleased that the work is nearly done"
    ],
    "answer": "Worried that something is wrong",
    "proof": [
     "The boys stopped scraping",
     "never seen him look so serious"
    ],
    "pickHint": "What do the boys do when they see his face? People stop working when…?",
    "hint": "Find what the boys did with their scrapers, or how Reb Shimon looked to them.",
    "slot": "when",
    "fill": "Barometer fell",
    "kind": "feeling from an action",
    "twin": {
     "text": "Rebbe read the note from the office. He put it down slowly and rubbed his forehead. The class stopped talking at once.",
     "q": "How does the class feel when Rebbe reads the note?",
     "choices": [
      "Worried that the news is bad",
      "Bored and waiting to go out to recess",
      "Excited about a class trip"
     ],
     "answer": "Worried that the news is bad",
     "proof": [
      "The class stopped talking at once."
     ],
     "hint": "What does the class do when Rebbe puts the note down? Why would a class do that?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b5-ch2.webp",
   "alt": "Four boys and an old man in a small boat in big, foamy waves. The lighthouse is behind them.",
   "text": "The waves were not just bumps anymore. They were hills of dark water. A wave broke over the side and soaked Binyamin to the knees. Dovid grabbed his toolbox before it could slide away. Nobody was whooping now. Reb Shimon's face was calm, but his big hands were tight on the wheel. He slowed the boat and watched the waves for a long minute. Then he picked up the radio microphone.",
   "ask": {
    "q": "What is Reb Shimon really feeling, under the quiet look?",
    "choices": [
     "Worried about getting the boys home safely",
     "Happy to be out on the water",
     "Calm, because the storm is small"
    ],
    "answer": "Worried about getting the boys home safely",
    "proof": [
     "his big hands were tight on the wheel"
    ],
    "pickHint": "His face does not show it. What part of him does?",
    "hint": "Find his hands. How are they holding the wheel?",
    "kind": "hidden feeling (face says one thing, body another)",
    "twin": {
     "text": "Abba smiled at the doctor and nodded. “I'm sure it is nothing,” he said. But his foot tapped and tapped on the floor.",
     "q": "What is Abba really feeling under his smile?",
     "choices": [
      "Nervous about what the doctor will say",
      "Happy to have a day off from work",
      "Calm, because he knows nothing is wrong at all"
     ],
     "answer": "Nervous about what the doctor will say",
     "proof": [
      "But his foot tapped and tapped on the floor."
     ],
     "hint": "His face does not show it. What part of him does?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b5-cover.webp",
   "alt": "A small white lighthouse on iron legs stands in a stormy bay at night.",
   "text": "“Return to the lighthouse and stay put,” said the voice on the radio.\n\n“That structure has stood through more storms than any of us. It is the safest place you can be. We will check on you by radio through the night.”\n\nReb Shimon thanked them and turned the boat around. They climbed up, wet and quiet, and stood on the gallery. Tzvi Hirsch looked toward Baltimore. He could not see it anymore.",
   "ask": {
    "q": "Where will the boys spend Shabbos?",
    "choices": [
     "Out in the bay, in the lighthouse",
     "At home in Baltimore",
     "On a Coast Guard ship that comes for them"
    ],
    "answer": "Out in the bay, in the lighthouse",
    "proof": [
     "check on you by radio through the night",
     "stay put"
    ],
    "pickHint": "Nobody says the word Shabbos. But when does the voice on the radio say they will check on them?",
    "hint": "Find what the radio voice will do through the night, or what it tells them to do.",
    "slot": "glass",
    "fill": "Shabbos out there",
    "kind": "what will happen (prediction from clues)",
    "twin": {
     "text": "The bus driver shook his head. “The road is closed until morning,” he said. The rebbe handed out blankets, and the boys unrolled sleeping bags on the gym floor.",
     "q": "Where will the boys sleep tonight?",
     "choices": [
      "Here in the gym, not in their own beds",
      "At home in their own beds, after the bus drives them",
      "On the bus, driving all night"
     ],
     "answer": "Here in the gym, not in their own beds",
     "proof": [
      "The road is closed until morning",
      "unrolled sleeping bags"
     ],
     "hint": "Nobody says where they sleep. What does the driver say, and what do the boys spread out?"
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/t2c-bay-pier-calm-morning.webp",
   "alt": "A long wooden pier reaching into a calm bay in the morning.",
   "q": "Why did Ima pack Shabbos food for a work trip? Say it with proof.",
   "answers": [
    {
     "t": "Ima thought they might be stuck out there for Shabbos",
     "ok": true
    },
    {
     "t": "Ima wanted the boys to have a picnic lunch on the boat",
     "why": "Nobody needs Shabbos candles for a lunch."
    },
    {
     "t": "Ima thought Reb Shimon would forget his own food",
     "why": "The story never says that. The box is for Shabbos."
    }
   ],
   "proofs": [
    {
     "t": "A box of matches, two Shabbos candles in little tin cups, and a stack of paper plates.",
     "ok": true,
     "why": "Shabbos candles are only for Shabbos."
    },
    {
     "t": "“We'll be home by one o'clock.”",
     "why": "That is Tzvi Hirsch's plan, not Ima's worry."
    },
    {
     "t": "Reb Shimon looked at it and raised one white eyebrow.",
     "why": "That shows Reb Shimon's face, not why Ima packed."
    }
   ]
  },
  {
   "type": "solved",
   "say": "Case solved!",
   "pic": "/pics/core-c45-b5-ch3.webp",
   "alt": "An old man lights two candles at a table as four boys watch. Rain beats on the windows."
  },
  {
   "type": "case",
   "title": "New case: The Map in Zeidy's Attic",
   "pic": "/pics/core-c45-b4-cover.webp",
   "alt": "A boy and his grandfather kneel in a dusty attic over an old wooden box.",
   "text": "Yehuda was eleven now, and he had learned that choosing a box was serious business. You only got one. Then the flashlight landed on something he had never noticed before. It was pushed far back under the slanted roof, behind the trunk. It was a flat wooden box. The lock on the front was orange with rust. On the bottom was a small iron key, held on by a strip of old tape that had turned yellow and stiff.",
   "asks": [
    {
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
    },
    {
     "q": "Why does Yehuda take so long to pick?",
     "choices": [
      "He wants to choose well, since he gets one box",
      "He is slow because the attic is dark and the flashlight is weak",
      "He is waiting to be told which box to take"
     ],
     "answer": "He wants to choose well, since he gets one box",
     "proof": [
      "You only got one",
      "serious business"
     ],
     "pickHint": "What rule does Yehuda know about the boxes?",
     "hint": "Find how many boxes he gets.",
     "slot": "why",
     "label": "Why so slow?",
     "icon": "who",
     "kind": "said outright",
     "twin": {
      "text": "Rabbi Klein gave each boy one ticket for the prize table. Yaakov stood there for ten minutes. You could trade a ticket only once, and he wanted it to count.",
      "q": "Why does Yaakov take so long at the prize table?",
      "choices": [
       "He wants to choose the best prize carefully",
       "He does not like any of the prizes",
       "He is waiting for his friend to come"
      ],
      "answer": "He wants to choose the best prize carefully",
      "proof": [
       "You could trade a ticket only once, and he wanted it to count."
      ],
      "hint": "What rule does Yaakov know about the tickets? Find it."
     }
    }
   ],
   "more": [
    {
     "text": "Zeidy told Menachem he could keep one thing from the old bookcase. Only one. So Menachem took his time and looked at every shelf. Behind a row of sefarim, he found a small wooden box. Dust lay thick on its lid. The metal latch on the front was brown with rust.",
     "pic": "/pics/old-closed-wooden-box-hasp.webp",
     "alt": "An old wooden box with its lid shut and a metal latch on the front.",
     "asks": [
      {
       "q": "When was this box last opened?",
       "choices": [
        "Many years ago",
        "A few days ago",
        "Earlier this morning"
       ],
       "answer": "Many years ago",
       "proof": [
        "Dust lay thick on its lid.",
        "The metal latch on the front was brown with rust."
       ],
       "pickHint": "Look at the lid and the latch. What happens to them over a long time?",
       "hint": "Find the dust on the lid, or the color of the latch.",
       "slot": "old",
       "icon": "when",
       "label": "Last opened?",
       "kind": "inference from two clues"
      },
      {
       "q": "Why does Menachem take so long to pick?",
       "choices": [
        "He wants to choose well, since he gets one thing",
        "He is slow because the shelves are dark and dusty",
        "He is waiting for Zeidy to tell him what to take"
       ],
       "answer": "He wants to choose well, since he gets one thing",
       "proof": [
        "Zeidy told Menachem he could keep one thing from the old bookcase.",
        "Only one."
       ],
       "pickHint": "What rule did Zeidy give him?",
       "hint": "Find how many things he may keep.",
       "slot": "why",
       "icon": "who",
       "label": "Why so slow?",
       "kind": "said outright"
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
   "title": "Last case. You do it alone!",
   "pic": "/pics/core-c45-cast-avrumi.webp",
   "alt": "Avrumi Katz, a boy in a kippah and glasses, holding a green notebook.",
   "picAfter": true,
   "unseen": true,
   "text": "Avrumi stood at the front of the room with his poster about volcanoes. He read the first line, stopped, and looked up at the ceiling. His ears turned red. He shuffled his cards, dropped two, and picked them up slowly. In the back row, his brother Yossi gave him a thumbs-up. Avrumi took a long breath and started again, louder this time.",
   "asks": [
    {
     "q": "What is Avrumi's project on?",
     "choices": [
      "His brother Yossi",
      "A volcano",
      "Note cards"
     ],
     "answer": "A volcano",
     "proof": [
      "about volcanoes"
     ],
     "slot": "topic",
     "label": "Project?",
     "icon": "what",
     "kind": "said outright"
    },
    {
     "q": "How does Avrumi feel at the start?",
     "choices": [
      "Excited to show his poster",
      "Nervous in front of class",
      "Angry at his brother"
     ],
     "answer": "Nervous in front of class",
     "proof": [
      "His ears turned red",
      "dropped two",
      "looked up at the ceiling"
     ],
     "slot": "feel",
     "label": "At the start?",
     "icon": "who",
     "kind": "feeling from actions"
    },
    {
     "q": "What has changed for Avrumi by the end?",
     "choices": [
      "He is stuck, still picking up his dropped cards",
      "He feels brave only because his brother cheered",
      "He finds his courage and keeps going"
     ],
     "answer": "He finds his courage and keeps going",
     "proof": [
      "started again, louder this time",
      "took a long breath"
     ],
     "slot": "end",
     "label": "By the end?",
     "icon": "glass",
     "kind": "change from actions"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can prove it with the story's words!",
   "pic": "/pics/core-c45-b5-ch4.webp",
   "alt": "Four boys and an old man sing at a table with challah while a storm rages outside."
  }
 ],
 "next": [
  {
   "text": "Yehuda opened his lunch bag and looked inside for a long time. Then he closed it and sighed. He pictured the kitchen counter at home, and the sandwich Ima had made, still sitting next to the sink. At the next table, Shloimy unwrapped a thick salami sandwich. Yehuda's stomach growled, loud enough for the whole table to hear. Shloimy looked over, broke his sandwich in two, and slid half across the table without a word.",
   "pic": "/pics/core-c45-cast-yehuda.webp",
   "alt": "Yehuda Benaim, a boy in a kippah and a green sweater vest, holding a book and a pencil.",
   "asks": [
    {
     "q": "What is the problem with Yehuda's lunch?",
     "choices": [
      "He does not like what Ima made",
      "He forgot his sandwich at home",
      "Shloimy took his sandwich"
     ],
     "answer": "He forgot his sandwich at home",
     "proof": [
      "still sitting next to the sink"
     ],
     "slot": "lunch",
     "label": "The problem?",
     "icon": "what"
    },
    {
     "q": "What kind of friend is Shloimy?",
     "choices": [
      "Kind, without needing thanks",
      "Kind, but he wants half of Yehuda’s lunch back",
      "Kind, but only so the table sees him share"
     ],
     "answer": "Kind, without needing thanks",
     "proof": [
      "slid half across the table without a word"
     ],
     "slot": "friend",
     "label": "Shloimy?",
     "icon": "who"
    }
   ]
  }
 ],
 "mix": [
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
  },
  {
   "from": "T-0046",
   "text": "After the long hike, Dovid’s legs were jelly. They could not hold him up. He sat down on a rock by the trail. His brother came back from the stream. His hands were as cold as ice.",
   "pic": "/pics/forest-hiking-path-leaves.webp",
   "alt": "A hiking path covered in fallen leaves, winding through a forest.",
   "ask": {
    "q": "Dovid’s legs were jelly. What does that mean?",
    "choices": [
     "tired and weak",
     "hurt by a fall",
     "strong from the long hike"
    ],
    "answer": "tired and weak",
    "proof": [
     "They could not hold him up."
    ],
    "pickHint": "Can legs turn into jelly? How does jelly hold up? Read the next line.",
    "hint": "Tap what Dovid’s legs could not do.",
    "slot": "jelly",
    "icon": "what",
    "label": "legs were jelly:",
    "twin": {
     "text": "After the long day, Eitan’s bed was a cloud. He sank into it and fell asleep at once.",
     "q": "His bed was a cloud. What does that mean?",
     "choices": [
      "soft and comfy",
      "high in the sky",
      "It was too hot to sleep in."
     ],
     "answer": "soft and comfy",
     "proof": [
      "He sank into it and fell asleep at once."
     ],
     "hint": "How would a cloud feel? Read what Eitan did."
    }
   }
  }
 ]
}));
