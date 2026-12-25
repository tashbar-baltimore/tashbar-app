/* v2/app/reading/t0005.js: Reading Grade 7, Review Room T-0005 (version 8) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0005.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0005.L07', game: { game: 'word-tower', skill: 'RDG.RR0005.L07' } }, {
 "id": "rd-t0005",
 "rr": "T-0005",
 "version": 8,
 "skill": "I can prove what a story says outright and what I infer from it, and I can tell when one quote is not enough and find a second.",
 "builds": [
  "READ.COMP.L07.01 Show Me the Proof (Grade 6)",
  "READ.COMP.L08.13 Is It Sound?"
 ],
 "grade": "7",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/g7-lit-polio-line.webp",
   "alt": "A 1954 school hallway: boys in kippot wait in line; at the front a boy with a lollipop and a round button pin gets a shot from a doctor.",
   "title": "The Button on Dovi's Jacket",
   "say": "Spring 1954. Every summer, polio leaves children unable to walk. There is no cure. Dovi's class will test a new vaccine. Prove what is said outright, what you infer, and when one quote is not enough.",
   "button": "Start reading"
  },
  {
   "type": "tip",
   "say": "How to prove it from the text",
   "rows": [
    {
     "slot": "what",
     "say": "Said outright: the story states it in so many words. One quote can prove it."
    },
    {
     "slot": "glass",
     "say": "Inferred: the story never says it, but its clues add up. Name the clues you used."
    },
    {
     "slot": "who",
     "say": "Is one quote enough? One clue can often be explained another way. An inference usually needs two or more clues that point the same way."
    }
   ],
   "button": "Let's read",
   "pic": "/pics/t2c-glasses-on-open-book.webp",
   "alt": "Reading glasses resting on an open book."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 6",
   "pic": "/pics/empty-classroom-desks.webp",
   "text": "Mr. Weiss handed back the math tests. Gedalya looked at his paper and slid it face down into his desk. At recess, he stayed in his seat.",
   "ask": {
    "q": "What is the best guess about how Gedalya did on the test?",
    "choices": [
     "Probably not as well as he hoped",
     "Probably the best mark in the whole class",
     "He forgot to take the test that day"
    ],
    "answer": "Probably not as well as he hoped",
    "proof": [
     "Gedalya looked at his paper and slid it face down into his desk.",
     "At recess, he stayed in his seat."
    ],
    "pickHint": "Nobody says his mark. What does he do with the paper?",
    "hint": "Find what he does with his test, and where he stays at recess. What do both show?",
    "showWhy": "He hid his paper, and he stayed in at recess. Both clues point the same way. It is a good guess, not a fact: the story never says his mark.",
    "kind": "review: show me the proof (Grade 6)"
   },
   "alt": "An empty classroom with rows of desks and chairs facing the board.",
   "picAfter": true
  },
  {
   "type": "watch",
   "pic": "/pics/g7-lit-kitchen-note.webp",
   "alt": "Night in a 1950s kitchen: a folded note and a pen lie on the wooden table under a green lamp; a father and his son stand in the doorway.",
   "text": "Spring 1954. The note from Dovi's school came home folded inside his reader. Tatty read it twice at the supper table, then passed it to Mama without a word. Shmuel, who was twelve and thought he understood everything, read it over her shoulder. Dear Parents, it said. Your child's class has been chosen to take part in a national test of a new vaccine against polio. Please sign below if you agree.\n\n“A test,”\n\nMama said quietly.\n\n“They want to test it on the children.”\n\n“They already tried it on thousands of people,”\n\nTatty said.\n\n“Dr. Salk gave it to his own sons.”",
   "say": "Watch me prove a claim the story never states.",
   "demo": [
    {
     "say": "My claim: Mama is worried about the test. Does the story say 'Mama was worried'? No. So this is an inference, and I need clues.",
     "mark": "Mama said quietly."
    },
    {
     "say": "Clue one: she says it quietly. Is that enough? No. People talk quietly for many reasons: she could be tired.",
     "mark": "Mama said quietly."
    },
    {
     "say": "Clue two: she picks out the word test and adds: on the children. Two clues point the same way. Now the claim is much stronger: two clues point the same way.",
     "mark": "Mama said quietly.|They want to test it on the children."
    }
   ],
   "fill": {
    "slot": "inferred",
    "with": "Mama is worried (2 clues)"
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-empty-plate-fork.webp",
   "alt": "An empty white plate with a fork and a knife beside it.",
   "text": "Dovi, who was seven, looked from one face to the other. “Is it a shot?” he asked. “Three shots,” Shmuel said, reading the bottom of the page. “Over a few weeks.” Dovi put down his fork. He did not say anything, but Shmuel saw his lip begin to shake.",
   "ask": {
    "q": "Is Dovi's fear said outright, or inferred?",
    "choices": [
     "Inferred: shown in the story, never said",
     "Said outright: Dovi tells us he is scared",
     "Neither: nothing shows that he is afraid"
    ],
    "answer": "Inferred: shown in the story, never said",
    "proof": [
     "his lip begin to shake",
     "put down his fork"
    ],
    "hint": "Dovi never says how he feels. Find two things his body does.",
    "pickHint": "Does Dovi say how he feels, or does the story show it?",
    "kind": "said or inferred",
    "twin": {
     "text": "The dentist picked up the drill. Moishy gripped the arms of the chair. His knuckles turned white.",
     "q": "Is Moishy's fear said outright, or inferred?",
     "choices": [
      "Inferred: shown in the story, never said",
      "Said outright: Moishy says he is scared",
      "Neither: nothing shows that he is afraid"
     ],
     "answer": "Inferred: shown in the story, never said",
     "proof": [
      "Moishy gripped the arms of the chair.",
      "His knuckles turned white."
     ],
     "hint": "Moishy never says how he feels. Find two things his hands do."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/baseball-glove-on-grass.webp",
   "alt": "A baseball glove lying on the grass.",
   "text": "That night, Shmuel could not sleep. He kept thinking about Avromi Klein from shul. Two summers ago, Avromi had gone to day camp on a Monday with a headache. By Thursday he was in the hospital, and now he walked to shul with metal braces on both legs, swinging himself forward on crutches. He still came every Shabbos. He still sang louder than anyone. But he would never play ball again.",
   "ask": {
    "q": "Which claim does this page give evidence for?",
    "choices": [
     "Shmuel knows how bad polio can be",
     "Shmuel is afraid of shots",
     "Avromi Klein stopped coming to shul after he got sick"
    ],
    "answer": "Shmuel knows how bad polio can be",
    "proof": [
     "metal braces on both legs",
     "he would never play ball again"
    ],
    "hint": "Read what happened to Avromi. What does Shmuel know from it?",
    "pickHint": "Read carefully: does Avromi still come to shul?",
    "kind": "evidence for an inference",
    "twin": {
     "text": "Last winter, Zeidy slipped on the ice by the shul steps. He broke his hip and spent two months in bed. He still walks with a cane today. This morning, Yisroel spread salt on every step before anyone came out.",
     "pic": "/pics/g7-res-salt-truck.webp",
     "alt": "A salt truck spreads salt on a snowy Baltimore street while a father and boy watch from their steps",
     "q": "Which claim does this text give evidence for?",
     "choices": [
      "Yisroel knows how dangerous ice can be",
      "Yisroel is afraid of the cold",
      "Zeidy stopped walking after his fall"
     ],
     "answer": "Yisroel knows how dangerous ice can be",
     "proof": [
      "He broke his hip and spent two months in bed.",
      "He still walks with a cane today."
     ],
     "hint": "Read what happened to Zeidy. Does he still walk? What does Yisroel know from it?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g7-lit-kitchen-note.webp",
   "alt": "Night in a 1950s kitchen: a folded note and a pen lie on the wooden table under a green lamp; a father and his son stand in the doorway.",
   "text": "Shmuel got up and went to the kitchen for a drink. The light was on. Mama and Tatty were sitting at the table with the note between them.\n\n“What if it is not safe?”\n\nMama was saying.\n\n“What if something goes wrong?”\n\n“And what if it is safe, and we say no?”\n\nTatty answered.\n\n“What if this summer is like the summer of Avromi Klein?”",
   "ask": {
    "q": "Which of these is stated directly in the text, with nothing to infer?",
    "choices": [
     "Mama asks whether the vaccine is safe",
     "Tatty has already made up his mind to sign the note",
     "Mama wants to say no"
    ],
    "answer": "Mama asks whether the vaccine is safe",
    "proof": [
     "What if it is not safe?"
    ],
    "hint": "Find Mama's own words. Which choice repeats what she asks?",
    "pickHint": "Only one choice is in Mama's own words. The others are guesses.",
    "slot": "said",
    "fill": "Mama asks: is it safe?",
    "kind": "said outright",
    "twin": {
     "text": "“Did you lock the back door?” Abba asked. Ima was already putting on her coat. “I think so,” she said, but she went back to check.",
     "q": "Which of these is stated directly in the text, with nothing to infer?",
     "choices": [
      "Abba wants to know if the back door is locked",
      "Ima forgot to lock the back door before she left",
      "Abba is angry at Ima for being late"
     ],
     "answer": "Abba wants to know if the back door is locked",
     "proof": [
      "Did you lock the back door?"
     ],
     "hint": "Find Abba's own words. Which choice says what he asks, and nothing more?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-door-ajar-dark.webp",
   "alt": "A dark doorway with light coming from the room beyond.",
   "text": "Neither of them noticed Shmuel in the doorway. He stood very still. He had never seen his parents afraid before.",
   "ask": {
    "q": "Which second line, together with “He stood very still,” proves Shmuel is frightened?",
    "choices": [
     "He sees, for the first time, that his parents are afraid",
     "Nobody noticed him standing in the doorway",
     "He is waiting in the doorway to be asked inside"
    ],
    "answer": "He sees, for the first time, that his parents are afraid",
    "proof": [
     "He had never seen his parents afraid before"
    ],
    "hint": "One line alone does not prove it. Find the line that adds a second clue about what he sees.",
    "pickHint": "Stillness could mean many things. Which line gives a clue that points to fear?",
    "slot": "enough",
    "fill": "Shmuel is scared (2 lines)",
    "kind": "is one quote enough",
    "twin": {
     "text": "Chaim sat alone at the edge of the field. The other boys were picking teams. Nobody had called his name in three days.",
     "q": "Which second line, together with “Chaim sat alone at the edge of the field,” proves he feels left out?",
     "choices": [
      "Nobody has chosen him for three days",
      "The other boys are busy picking teams",
      "He likes to watch the game from the edge"
     ],
     "answer": "Nobody has chosen him for three days",
     "proof": [
      "Nobody had called his name in three days."
     ],
     "hint": "Sitting alone could have a happy reason. Find the line that gives a stronger clue."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-fountain-pen-blank-page.webp",
   "alt": "A fountain pen resting on a blank page.",
   "text": "After a long time, Mama picked up the pen. “They will have doctors watching every child,” she said, as if she were telling herself. “And if it works, it works for everyone, not only for us.” She signed her name.",
   "ask": {
    "q": "What can you infer about why Mama signs?",
    "choices": [
     "It is worth the risk, for everyone's sake",
     "Tatty told her she had to sign",
     "She has stopped worrying now that doctors will watch"
    ],
    "answer": "It is worth the risk, for everyone's sake",
    "proof": [
     "it works for everyone, not only for us"
    ],
    "hint": "Read her last words before she signs. Who is she thinking about?",
    "pickHint": "Look at as if she were telling herself. Has she stopped worrying?",
    "kind": "inference",
    "twin": {
     "text": "Shloimy looked at the last slice of cake for a long time. Then he pushed the plate toward his little brother. “You have it,” he said. “You didn't get any at the party.”",
     "q": "What can you infer about why Shloimy gives the cake away?",
     "choices": [
      "He thinks his brother needs it more",
      "He does not like this kind of cake very much",
      "Ima told him he has to share it"
     ],
     "answer": "He thinks his brother needs it more",
     "proof": [
      "You didn't get any at the party."
     ],
     "hint": "Read his last words. Who is he thinking about?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-red-green-lollipops.webp",
   "alt": "Red and green lollipops on a white table.",
   "text": "On the morning of the first shot, Dovi would not eat breakfast. Shmuel walked him to school, holding his hand the whole way, which he had not done since Dovi was in kindergarten.\n\n“Will it hurt?”\n\nDovi asked at the corner.\n\n“For a second,”\n\nShmuel said.\n\n“Then you get a lollipop. And a button.”\n\n“What button?”\n\n“A button that says Polio Pioneer. It means you are helping. Like a soldier, except nobody has to fight.”\n\nDovi thought about this.\n\n“Do I get to keep it?”\n\n“Forever,”\n\nShmuel promised.",
   "ask": {
    "q": "Why does Shmuel tell Dovi so much about the button?",
    "choices": [
     "He is trying to make Dovi brave",
     "He thinks the shot is nothing to worry about",
     "He wants to show he knows more than Dovi about shots"
    ],
    "answer": "He is trying to make Dovi brave",
    "proof": [
     "Like a soldier, except nobody has to fight",
     "holding his hand the whole way"
    ],
    "hint": "Two clues: what he says about the button, and what he does with Dovi's hand all the way to school.",
    "pickHint": "Shmuel heard his parents at night. Is he calm?",
    "kind": "inference, 2 clues",
    "twin": {
     "text": "Before the race, Akiva tied his little brother's sneakers twice. “You're the fastest runner I know,” he told him. He walked him all the way to the starting line.",
     "q": "What can you infer about why Akiva praises his brother?",
     "choices": [
      "He is trying to give him courage",
      "He thinks his brother will surely win the race",
      "He wants to run the race himself"
     ],
     "answer": "He is trying to give him courage",
     "proof": [
      "You're the fastest runner I know",
      "He walked him all the way to the starting line."
     ],
     "hint": "Two clues: what he says to his brother, and how far he goes with him."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/g7-lit-polio-line.webp",
   "alt": "A 1954 school hallway: boys in kippot wait in line; at the front a boy with a lollipop and a round button pin gets a shot from a doctor.",
   "text": "The line outside the nurse's office was long. Some of the boys were crying. A doctor with gray hair and kind eyes knelt down in front of each one before the shot and asked his name. When it was Dovi's turn, the doctor asked, “And what do you want to be when you grow up?”\n\n“A rebbe,” said Dovi.\n\n“Then you will need two strong legs to walk to your yeshiva,” the doctor said, and before Dovi could answer, the shot was over. Dovi looked down at his arm in surprise. Then he looked at the lollipop. Then he looked at the button, and he smiled for the first time all day.",
   "ask": {
    "q": "Does the text say outright that Dovi stopped being afraid?",
    "choices": [
     "No, but his smile is strong evidence of it",
     "Yes: it says Dovi was not afraid anymore",
     "No, and his smile only shows he likes lollipops"
    ],
    "answer": "No, but his smile is strong evidence of it",
    "proof": [
     "he smiled for the first time all day"
    ],
    "hint": "Find the last thing Dovi does on this page. When did he last smile?",
    "pickHint": "Look for the words not afraid. Are they there?",
    "kind": "said or inferred",
    "twin": {
     "text": "Mordy's hands shook as he stood up to lein. He read the first pasuk slowly. By the last pasuk, his voice rang out across the shul.",
     "q": "Does the text say outright that Mordy stopped being nervous?",
     "choices": [
      "No, but how he sounds at the end is strong evidence",
      "Yes: it says Mordy was calm now",
      "No, and his loud voice only shows he reads well"
     ],
     "answer": "No, but how he sounds at the end is strong evidence",
     "proof": [
      "his voice rang out across the shul"
     ],
     "hint": "Look for the words calm or nervous. Are they there? Then listen to the end."
    }
   }
  },
  {
   "type": "page",
   "order": "A boy's jacket on a hook by a front door in late summer light, with a round blank pin on it (no text on the pin)",
   "text": "The summer of 1954 was long. Shmuel noticed things he had never noticed before: which boys were missing from shul, which houses had a doctor's car outside. Every time Dovi said he was tired, Mama put her hand on his forehead. One evening in August, Shmuel found Mama staring at the button, which Dovi had pinned to his jacket on the hook by the door.\n\n“Mama,”\n\nShmuel asked, “did Dovi get the real vaccine?”\n\n“Nobody knows,” she said.\n\n“That is the strange part. Half the children got the real one, and half got a shot of nothing. Not even the doctor knew. That is how they will find out if it truly works.”",
   "ask": {
    "q": "Mama is still afraid all summer. Is that said outright, or inferred?",
    "choices": [
     "Inferred, from what she keeps doing",
     "Said outright, in one sentence about Mama",
     "Not supported by the text"
    ],
    "answer": "Inferred, from what she keeps doing",
    "proof": [
     "Mama put her hand on his forehead",
     "Mama staring at the button"
    ],
    "hint": "Find two things Mama keeps doing. What does each one show?",
    "pickHint": "Is there a sentence that says Mama was afraid?",
    "kind": "inference, 2 clues",
    "twin": {
     "text": "All week, Abba listened to the weather on the radio. Twice a night, he went out to look at the river. He moved the sefarim to the top shelf.",
     "q": "Abba is worried about a flood. Is that said outright, or inferred?",
     "choices": [
      "Inferred, from what he keeps doing",
      "Said outright, in one sentence about Abba",
      "Not supported by the text"
     ],
     "answer": "Inferred, from what he keeps doing",
     "proof": [
      "he went out to look at the river",
      "He moved the sefarim to the top shelf."
     ],
     "hint": "Is there a sentence that says Abba was worried? Find what he keeps doing."
    }
   },
   "pic": "/pics/neighborhood-rowhouses.webp",
   "alt": "A street of brick rowhouses with cars parked in front."
  },
  {
   "type": "page",
   "order": "Same jacket and pin, evening; a boy about 12 stands quietly in the hallway looking at it",
   "text": "“So Dovi might not be protected at all?”\n\n“He might not.”\n\nMama touched the button gently.\n\n“But even if he got nothing, he is helping. Without the children who got nothing, nobody could ever prove that the real one works.”\n\nShmuel was quiet for a long moment. He thought about Avromi Klein swinging forward on his crutches, singing louder than anyone. He thought about his little brother crying in line and still rolling up his sleeve.\n\n“Then he really is a pioneer,”\n\nShmuel said.\n\n“He really is,” said Mama.",
   "ask": {
    "q": "Shmuel decides Dovi really is a pioneer. What proves Dovi was brave?",
    "choices": [
     "Two facts: he cried, yet still rolled up his sleeve",
     "Two facts: he got nothing, yet he is still helping",
     "One fact: he cried in line, so he was not brave"
    ],
    "answer": "Two facts: he cried, yet still rolled up his sleeve",
    "proof": [
     "crying in line and still rolling up his sleeve"
    ],
    "hint": "Find what Shmuel thinks about his brother in line. What two things did Dovi do?",
    "pickHint": "Is crying alone proof of being brave?",
    "kind": "is one quote enough",
    "twin": {
     "text": "Nachum was afraid of deep water. At camp, his legs shook on the diving board. He held his nose and jumped anyway.",
     "q": "What proves Nachum was brave?",
     "choices": [
      "Two facts together: he was scared, and he still did it",
      "Two facts together: his legs shook, and he went to camp",
      "One fact: his legs shook, so that alone proves it"
     ],
     "answer": "Two facts together: he was scared, and he still did it",
     "proof": [
      [
       "his legs shook on the diving board",
       "Nachum was afraid of deep water."
      ],
      [
       "He held his nose and jumped anyway."
      ]
     ],
     "hint": "Is fear alone proof of courage? Find what he did next, too.",
     "proofAll": true
    }
   },
   "pic": "/pics/t2c-hallway-door-cap-hook.webp",
   "alt": "A narrow front hall with a door and a cap hanging on a hook."
  },
  {
   "type": "page",
   "pic": "/pics/apple-blossom-branch.webp",
   "alt": "A branch of white and pink apple blossoms in spring.",
   "text": "Dovi did not get polio that summer. Neither did anyone else in his class. And the next April, when the radio announced that the vaccine was safe and that it worked, Dovi ran through the house shouting, holding his button high above his head, and Shmuel ran right behind him."
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/g7-lit-polio-line.webp",
   "alt": "A 1954 school hallway: boys in kippot wait in line; at the front a boy with a lollipop and a round button pin gets a shot from a doctor.",
   "q": "Was Dovi brave on the day of the shot? Say it with proof.",
   "answers": [
    {
     "t": "Yes: he was scared, but he went through with it",
     "ok": true
    },
    {
     "t": "No: he cried in line, so he was not brave",
     "why": "Crying shows fear. He still rolled up his sleeve."
    },
    {
     "t": "Yes: he was never scared of the shot at all",
     "why": "His lip shook and he would not eat. He was scared."
    }
   ],
   "proofs": [
    {
     "t": "He thought about his little brother crying in line and still rolling up his sleeve.",
     "ok": true,
     "why": "Scared, and he did it anyway."
    },
    {
     "t": "Some of the boys were crying.",
     "why": "Crying shows fear, not courage. It does not show he went through with it."
    },
    {
     "t": "Then he looked at the button, and he smiled for the first time all day.",
     "why": "That shows he felt better after. It does not show courage."
    }
   ]
  },
  {
   "type": "solved",
   "say": "Case file closed!",
   "pic": "/pics/g7-lit-polio-line.webp",
   "alt": "A 1954 school hallway: boys in kippot wait in line. At the front, a boy with a lollipop gets his shot."
  },
  {
   "type": "case",
   "title": "New case: The wallet on the 27 bus",
   "pic": "/pics/g7-lit-bus-wallet.webp",
   "alt": "Inside a city bus: a boy with a backpack looks down at a brown wallet on the steps by the driver; an old man with a cane sits behind him.",
   "text": "The wallet lay on the bottom step of the 27 bus, fat and brown. Ari saw it first. His heart jumped. Last month his own bike had been stolen from outside the library, and nobody had ever brought it back. Here, he thought, was his chance to be the one who did.\n\n“Driver!” he called.\n\n“Someone dropped this!”\n\nThe driver glanced at the mirror and kept his hands on the wheel.\n\n“Leave it on the dashboard,” he said.\n\n“I find three of these a week. Nobody ever comes for them.”\n\nBehind Ari, an old man with a cane leaned forward. He said nothing. But his hand went to the pocket of his coat, and then to the other pocket, and his face went white.",
   "asks": [
    {
     "q": "Which of these does the story state directly?",
     "choices": [
      "It was found on the bottom step of the bus",
      "It belongs to the old man",
      "Ari wants to keep it for himself, since his bike was stolen"
     ],
     "answer": "It was found on the bottom step of the bus",
     "proof": [
      "lay on the bottom step of the 27 bus"
     ],
     "hint": "Two choices are guesses. Which one could you point to in a single line?",
     "pickHint": "Which choice can you find word for word?",
     "slot": "said",
     "icon": "what",
     "label": "Said outright",
     "kind": "said outright",
     "twin": {
      "text": "A blue umbrella hung on the coat rack in shul. It was there after Maariv. A tall man looked at it and frowned, then walked out into the rain.",
      "q": "Which of these does the story state directly?",
      "choices": [
       "It was still hanging there after Maariv",
       "The umbrella belongs to the tall man who frowned",
       "The tall man forgot it"
      ],
      "answer": "It was still hanging there after Maariv",
      "proof": [
       "It was there after Maariv."
      ],
      "hint": "Two choices are guesses. Which one could you point to in a single line?"
     }
    },
    {
     "q": "What can you infer about the old man?",
     "choices": [
      "The wallet is his",
      "He is angry at the driver",
      "He is feeling sick on the bus"
     ],
     "answer": "The wallet is his",
     "proof": [
      "his face went white",
      "then to the other pocket"
     ],
     "hint": "Watch his hand and his face. What is he looking for?",
     "pickHint": "What does his hand do, and why?",
     "slot": "inferred",
     "icon": "glass",
     "label": "Inferred",
     "kind": "inference",
     "twin": {
      "text": "A small boy stood by the bakery door, holding a coin. He read the prices on the board. Then he looked at his coin and slowly put it back in his pocket.",
      "q": "What can you infer about the boy?",
      "choices": [
       "He does not have enough money",
       "He does not like the bread at this bakery",
       "He is waiting for his father"
      ],
      "answer": "He does not have enough money",
      "proof": [
       "Then he looked at his coin and slowly put it back in his pocket."
      ],
      "hint": "Watch what he reads first, then what he does with the coin."
     }
    },
    {
     "q": "Is “his face went white” enough on its own to prove the wallet is his?",
     "choices": [
      "No. Add his hand checking both pockets.",
      "Yes: a white face always means a lost wallet",
      "No, and nothing else in the story points to him"
     ],
     "answer": "No. Add his hand checking both pockets.",
     "proof": [
      "his hand went to the pocket of his coat"
     ],
     "hint": "A white face could mean he feels sick. Find the second clue that points to the wallet.",
     "pickHint": "Could a face go white for another reason?",
     "slot": "enough",
     "icon": "who",
     "label": "Took 2 clues",
     "kind": "is one quote enough",
     "twin": {
      "text": "The window was broken, and a baseball lay on the rug. Outside, Yanky stood holding a bat. His cap was pulled low, and he would not look at the house.",
      "q": "Is “holding a bat” enough on its own to prove Yanky broke the window?",
      "choices": [
       "No, but with how he hides his face, it is stronger",
       "Yes: holding a bat always means he hit it",
       "No, and nothing else in the story points to him"
      ],
      "answer": "No, but with how he hides his face, it is stronger",
      "proof": [
       "he would not look at the house",
       "His cap was pulled low"
      ],
      "hint": "Many boys hold a bat. Find a second clue in how he acts."
     }
    }
   ]
  },
  {
   "type": "twins"
  },
  {
   "type": "check",
   "title": "Last case. You do it alone!",
   "unseen": true,
   "pic": "/pics/g7-lit-new-boy-seat.webp",
   "alt": "A yeshiva classroom: a boy keeps his hand on the empty chair beside him and smiles at a shy new boy with a backpack in the doorway.",
   "picAfter": true,
   "text": "On the first day after Pesach, a new boy stood in the doorway of the seventh grade. His name was Moshe Tzvi, and his family had just moved from Antwerp. He held the straps of his backpack with both hands. To Moshe Tzvi, the room looked like a wall: twenty-four boys who had known each other since first grade, and every seat already somebody's. In the third row, Yaakov saw something else. Two years ago he had been the new boy, and for a whole week he had eaten lunch alone on the steps. He put his hand on the empty chair beside him, the one he had kept free since Rosh Chodesh, and smiled. Moshe Tzvi did not see the hand. He was looking at the floor.",
   "asks": [
    {
     "q": "Which of these does the story state directly?",
     "choices": [
      "Moshe Tzvi's family came from Antwerp",
      "Moshe Tzvi is afraid nobody will like him",
      "Yaakov will become his best friend"
     ],
     "answer": "Moshe Tzvi's family came from Antwerp",
     "proof": [
      "his family had just moved from Antwerp"
     ],
     "slot": "said",
     "icon": "what",
     "label": "Said outright",
     "kind": "said outright"
    },
    {
     "q": "What can you infer about how Moshe Tzvi feels?",
     "choices": [
      "Shut out and nervous",
      "Excited and sure of himself",
      "Angry at his parents"
     ],
     "answer": "Shut out and nervous",
     "proof": [
      "held the straps of his backpack with both hands",
      "He was looking at the floor",
      "the room looked like a wall",
      "twenty-four boys who had known each other since first grade, and every seat already somebody's."
     ],
     "slot": "inferred",
     "icon": "glass",
     "label": "Inferred",
     "kind": "inference"
    },
    {
     "q": "Claim: Yaakov planned ahead to welcome the newcomer. Which evidence is enough?",
     "choices": [
      "He kept a seat free for weeks, since he was once new",
      "He smiled at the new boy from his seat",
      "He sits in the third row with a clear view"
     ],
     "answer": "He kept a seat free for weeks, since he was once new",
     "proof": [
      "the one he had kept free since Rosh Chodesh",
      "he had been the new boy"
     ],
     "slot": "enough",
     "icon": "who",
     "label": "Took 2 clues",
     "kind": "is one quote enough"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can prove it from the text!",
   "pic": "/pics/core-t-cover-m68.webp",
   "alt": "A study desk in the early morning with an open sefer, a notebook and a pen."
  }
 ],
 "next": [
  {
   "text": "Abba sent Eli up to the attic to carry down boxes for the junk man. To Eli the attic was a chore: hot, dusty, and full of things nobody had touched in forty years. He pulled the first trunk out by its handle. Under it lay a small silver pitcher, black with age. Eli almost tossed it on the junk pile. Downstairs, Zeidy saw it in his hands and sat down hard on the bottom step. It was the pitcher his own father had used for washing in the morning in Vienna. It was the only thing the family had carried out in 1938. Zeidy did not say a word. He just held out both hands.",
   "pic": "/pics/g7-lit-attic-stairs.webp",
   "alt": "A boy with a flashlight at the top of dusty attic stairs; old trunks, a globe and a silver pitcher; a man on the stairs below.",
   "asks": [
    {
     "q": "What can you infer about what the pitcher means to Zeidy?",
     "choices": [
      "It links him to his family's past",
      "It is worth a lot of money to the junk man",
      "It is just old junk, black with age"
     ],
     "answer": "It links him to his family's past",
     "proof": [
      "the only thing the family had carried out in 1938",
      "sat down hard on the bottom step",
      "It was the pitcher his own father had used for washing in the morning in Vienna."
     ],
     "slot": "inferred",
     "icon": "glass",
     "label": "Inferred",
     "kind": "inference"
    },
    {
     "q": "Which of these does the story state directly?",
     "choices": [
      "Eli nearly threw it away",
      "Zeidy was angry that Eli took it",
      "Abba knew it was in the attic"
     ],
     "answer": "Eli nearly threw it away",
     "proof": [
      "Eli almost tossed it on the junk pile"
     ],
     "slot": "said",
     "icon": "what",
     "label": "Said outright",
     "kind": "said outright"
    },
    {
     "q": "Is “sat down hard on the bottom step” enough on its own to prove the pitcher matters to Zeidy?",
     "choices": [
      "No. Add where the pitcher came from.",
      "Yes: sitting down hard always means a man loves something",
      "No, and nothing else in the story points to Zeidy"
     ],
     "answer": "No. Add where the pitcher came from.",
     "proof": [
      "It was the only thing the family had carried out in 1938.",
      "It was the pitcher his own father had used for washing in the morning in Vienna."
     ],
     "slot": "enough",
     "icon": "who",
     "label": "Took 2 clues",
     "kind": "is one quote enough"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0048",
   "text": "At six, the alarm clock screamed. Yoni rolled over and groaned. Outside, Abba’s old car coughed twice and died. Rain slapped against the window. “Today is going to be a long day,” Yoni said, and he pulled the blanket over his head.",
   "pic": "/pics/t2c-green-alarm-clock.webp",
   "alt": "The two bells on top of a green wind-up alarm clock.",
   "ask": {
    "q": "Why does the writer say the clock screamed, not rang?",
    "choices": [
     "It was harsh and unwelcome, and Yoni did not want to get up.",
     "It was the loudest sound, louder than the rain outside.",
     "It rang softly, so Yoni could sleep a little more."
    ],
    "answer": "It was harsh and unwelcome, and Yoni did not want to get up.",
    "proof": [
     "Yoni rolled over and groaned."
    ],
    "pickHint": "Who screams? Someone loud and upset. Read what Yoni did next.",
    "hint": "Tap what Yoni did when the clock went off.",
    "slot": "scream",
    "icon": "what",
    "label": "screamed:",
    "twin": {
     "text": "The kettle shrieked on the stove. Bentzy jumped and covered his ears. He ran to turn it off.",
     "q": "Why does the writer say the kettle shrieked, not whistled?",
     "choices": [
      "It was sharp and loud, and it startled Bentzy.",
      "It was a happy sound that made Bentzy smile.",
      "It whistled softly and sweetly."
     ],
     "answer": "It was sharp and loud, and it startled Bentzy.",
     "proof": [
      "Bentzy jumped and covered his ears."
     ],
     "hint": "Who shrieks? Someone loud and upset. Read what Bentzy did.",
     "pic": "/pics/kettle-with-steam.webp",
     "alt": "A copper kettle on the stove with white steam coming out of its spout"
    }
   }
  },
  {
   "from": "T-0041",
   "text": "Eli answers: a reply by Eli Mizrahi, sports editor.\n\nHe says faster is not better, because quick posting means careless checking. Here I disagree. Speed and care are not enemies. A score is a score. The game ended, the numbers are known, and there is nothing to check twice.\n\nHe says a website costs about six hundred dollars a year. That number surprised me, so I asked my cousin, who builds websites. He said a simple page like ours could cost much less, perhaps one hundred dollars a year. I have asked Mr. Gross to get a second price before we decide.",
   "pic": "/pics/desktop-computer-desk.webp",
   "alt": "A computer desk with a screen, a keyboard, a mouse and speakers.",
   "ask": {
    "q": "Why does Eli say scores can go online fast?",
    "choices": [
     "A final score needs no second check.",
     "Quick posting means careless checking.",
     "His cousin can post the scores for free."
    ],
    "answer": "A final score needs no second check.",
    "proof": [
     "The game ended, the numbers are known, and there is nothing to check twice."
    ],
    "pickHint": "Eli is not talking about long stories. What is different about a score?",
    "hint": "Find the sentence about a game that has ended.",
    "showWhy": "Eli backs his point with a reason: once the game ends, the score is known. Akiva's 'fast means careless' had no example, and Eli answers it.",
    "slot": "speed",
    "label": "Eli on speed:",
    "icon": "what",
    "kind": "reason behind a counterclaim",
    "twin": {
     "text": "Some say the shul's new clock should not ring on the hour, because a bell will bother people who are learning. I disagree. The bell rings only once, softly, at the start of each hour. Most learners stop then anyway to check the time, so it breaks nothing.",
     "q": "Why does the writer say the bell will not bother learners?",
     "choices": [
      "It rings softly, so no one can hear it.",
      "He says the clock will not ring at all.",
      "It rings just when they take a break."
     ],
     "answer": "It rings just when they take a break.",
     "proof": [
      "Most learners stop then anyway to check the time, so it breaks nothing."
     ],
     "hint": "Soft is not silent. What do learners already do when the hour begins?"
    }
   }
  },
  {
   "from": "T-0034",
   "text": "Earthquakes do not kill people. Buildings do. That saying, common among engineers, sounds harsh, but it points to an important truth. When the ground shakes, a person standing in an open field may fall down, but he is rarely badly hurt. The danger comes when walls crack, floors fall and roofs come down. So for more than a hundred years, engineers have worked on one question: how can a building survive the shaking?",
   "pic": "/pics/t2c-red-suspension-bridge-bay.webp",
   "alt": "A tall red suspension bridge across a bay, with cables hanging between its towers.",
   "ask": {
    "q": "What job do the first two sentences do?",
    "choices": [
     "They surprise you, then the paragraph explains.",
     "They show that people in open fields are always safe.",
     "They tell what engineers have worked on for a hundred years."
    ],
    "answer": "They surprise you, then the paragraph explains.",
    "proof": [
     "Earthquakes do not kill people.",
     "Buildings do.",
     "That saying, common among engineers, sounds harsh, but it points to an important truth.",
     "When the ground shakes, a person standing in an open field may fall down, but he is rarely badly hurt.",
     "The danger comes when walls crack, floors fall and roofs come down."
    ],
    "pickHint": "Do these short sentences sound strange at first? Does the author admit that, and then explain?",
    "hint": "Find the two shortest sentences. Then find where the author says they sound harsh.",
    "showWhy": "The two short sentences surprise you. Then the paragraph explains: the danger is falling walls and roofs.",
    "slot": "open",
    "label": "Opening:",
    "icon": "where",
    "kind": "job of a sentence: hook",
    "twin": {
     "text": "Homework does not make you smart. Checking it does. Most mistakes are found only when you look back.",
     "q": "What job do the first two sentences do?",
     "choices": [
      "They surprise you with a claim the text then explains.",
      "They tell you to stop doing homework.",
      "They say that looking back finds mistakes."
     ],
     "answer": "They surprise you with a claim the text then explains.",
     "proof": [
      "Homework does not make you smart.",
      "Checking it does."
     ],
     "hint": "Find the two short sentences. Does the next sentence explain them?"
    }
   }
  }
 ]
}));
