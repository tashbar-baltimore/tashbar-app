/* v2/app/reading/t0020.js: Reading Grade 6, Review Room T-0020 (version 7) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0020.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0020.L06', game: { game: 'word-tower', skill: 'RDG.RR0020.L06' } }, {
 "id": "rd-t0020",
 "rr": "T-0020",
 "version": 7,
 "skill": "I can follow how a plot unfolds in episodes, and tell how the characters respond and change as it moves toward the end.",
 "builds": [
  "Strand 3 'Characters, setting and plot', Grade 5: T-0019 READ.LIT.L06.08 Changed by Each Other",
  "Strand 1 'Prove it with the text', Grade 6: T-0007 READ.COMP.L07.01 Show Me the Proof"
 ],
 "grade": "6",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/core-c45-b4-ch4-archive.webp",
   "alt": "In a room of old boxes and shelves, a man in white gloves opens an old water-stained book while boys lean in to look.",
   "title": "The Envelope in the Program",
   "say": "Five boys from the school paper search an old archive. In a dinner program from 1952 they find a letter in code. Follow each episode, how each boy responds, and how they change.",
   "button": "Open the story"
  },
  {
   "type": "tip",
   "say": "How to follow a plot",
   "rows": [
    {
     "slot": "what",
     "say": "An episode is one part of the plot. Ask: what new problem or clue does this part bring?"
    },
    {
     "slot": "who",
     "say": "Watch how each character responds. What he does shows what he is like, and it moves the plot to the next episode."
    },
    {
     "slot": "glass",
     "say": "At the end, compare: how is the character different from the start? That is the change."
    }
   ],
   "button": "Let's read",
   "pic": "/pics/t2c-stepping-stones-reeds.webp",
   "alt": "A path of flat stepping stones across water between tall reeds."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 5",
   "pic": "/pics/t2c-open-books-pencils.webp",
   "picAfter": true,
   "alt": "A stack of open books with pencils tucked between the pages.",
   "text": "Gershon could add fast, but he hated word problems. His friend Meir read slowly, but he loved puzzles. They did homework together all winter. By spring, Gershon read word problems out loud for fun. And Meir finished his math first.",
   "ask": {
    "q": "How did the two friends change each other?",
    "choices": [
     "Gershon stopped being fast at adding",
     "Only Meir got better; Gershon stayed the same all winter",
     "Each one got better at what the other was good at"
    ],
    "answer": "Each one got better at what the other was good at",
    "proof": [
     "By spring, Gershon read word problems out loud for fun.",
     "And Meir finished his math first."
    ],
    "proofAll": true,
    "partNote": "That is Gershon's change. Now find Meir's.",
    "pickHint": "Look at what each boy was like at the start, then in the spring.",
    "hint": "Find the spring for EACH boy. What can he do now that he could not do before?",
    "showWhy": "Gershon came to like word problems, and Meir got fast at math. Each picked up the other's strength.",
    "kind": "review: how two characters change each other (Grade 5)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/core-c45-b4-ch4-archive.webp",
   "alt": "Boys and a man in white gloves look into an old book in a room full of boxes.",
   "text": "The school archive was a narrow room behind the library, full of boxes that nobody had opened in years. Mr. Gross had given The Beacon permission to search it for the paper's seventy-fifth anniversary issue. \"Old photographs, old programs, anything with a story,\" he said. \"And put everything back where you found it.\"\n\nGavriel found the envelope on the second afternoon. It was tucked inside a dinner program from 1952, yellow and soft at the edges. Inside was a single sheet of paper covered in neat capital letters that made no sense at all.",
   "say": "Watch me find where the first episode begins. The writer sets the scene, then something new turns up.",
   "demo": [
    {
     "say": "First, the setting: a narrow room full of old boxes. The boys are here for a plain job, finding things for an anniversary issue.",
     "mark": "full of boxes that nobody had opened in years."
    },
    {
     "say": "Then the plot starts to move. Something unexpected turns up: an envelope hidden in an old program.",
     "mark": "Gavriel found the envelope on the second afternoon."
    },
    {
     "say": "And it is a puzzle: neat letters that make no sense. That is the problem of episode 1. Everything after this is a response to it.",
     "mark": "neat capital letters that made no sense at all."
    }
   ],
   "fill": {
    "slot": "what",
    "with": "1: a letter in code"
   }
  },
  {
   "type": "page",
   "pic": "/pics/wpara-mystery-letter.webp",
   "alt": "A boy in a sweater vest scratches his head as he reads a strange letter.",
   "text": "WKH NHB LV XQGHU WKH WKLUG VWHS\n\n\"It's gibberish,\" said Yoni.\n\n\"It's a code,\" said Gavriel. He did not say much, but he noticed everything. \"Look how neat the letters are. Nobody writes gibberish that carefully.\"\n\nAkiva took the paper and frowned at it. \"Then we need Benny. He reads everything.\"",
   "ask": {
    "q": "How does Gavriel respond to the strange page, and what does it show about him?",
    "choices": [
     "He hands it straight to Mr. Gross.",
     "He studies it closely and spots a clue the others miss.",
     "He agrees with Yoni that it is gibberish and puts it back in the box."
    ],
    "answer": "He studies it closely and spots a clue the others miss.",
    "proof": [
     "He did not say much, but he noticed everything.",
     [
      "Nobody writes gibberish that carefully.",
      "\"Look how neat the letters are."
     ]
    ],
    "proofAll": true,
    "partNote": "That tells you what Gavriel is like. Now find the clue he spots.",
    "hint": "Yoni calls it gibberish. Find what Gavriel says back, and the sentence that tells what he is like.",
    "pickHint": "Gavriel does not throw it away. He looks hard at the letters.",
    "slot": "who",
    "fill": "Gavriel notices",
    "twin": {
     "text": "A strange noise came from the shul basement. “It's just the pipes,” said Rafi, and kept walking. Chezky stopped on the stairs. He was a boy who never let a question go. “Pipes don't knock three times and stop,” he said, and he went down to look.",
     "q": "How does Chezky respond to the noise, and what does it show about him?",
     "choices": [
      "He stops to work it out, because he is curious",
      "He agrees it is only the pipes and keeps walking",
      "He is scared and runs back up the stairs"
     ],
     "answer": "He stops to work it out, because he is curious",
     "proof": [
      "He was a boy who never let a question go.",
      "Pipes don't knock three times and stop"
     ],
     "proofAll": true,
     "partNote": "That tells what Chezky is like. Now find the clue he notices.",
     "hint": "Rafi walks on. Find the line that tells what Chezky is like, and the clue he hears."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/read-lit-c68-proved-guessed-board.webp",
   "alt": "In the school newsroom, boys work at a whiteboard full of scribbles while others think at the table.",
   "text": "Benny Okafor-Levine read the letters three times, his lips moving. Then he took out a pencil.\n\n\"We just read about this in class,\" he said. \"Caesar's cipher. Every letter is moved the same number of places. If that's what this is, we only have to find the shift.\"\n\n\"How?\" asked Eli. \"There are twenty-five shifts. We could be here all night.\"\n\n\"We could try them all,\" Benny said. \"That's brute force. But there's a faster way. Look at the first word. WKH. Three letters, at the start of a sentence, and it appears twice. What's the most common three-letter word in English?\"",
   "ask": {
    "q": "How does Benny's response to Eli's worry move the plot along?",
    "choices": [
     "He agrees they will be there all night.",
     "He says they should give up.",
     "He offers a shortcut, not every shift."
    ],
    "answer": "He offers a shortcut, not every shift.",
    "proof": [
     "But there's a faster way."
    ],
    "hint": "Eli worries that 25 shifts will take all night. Find the moment Benny says there is another way.",
    "pickHint": "Benny does not give up. What does he say they can do instead?",
    "twin": {
     "text": "The boys had to carry two hundred chairs into the sukkah. “This will take us till Yom Tov!” groaned Tuvia. Zalman looked down the long hallway. “Let's make a line and pass them hand to hand,” he said. In twenty minutes, every chair was in place.",
     "q": "How does Zalman's answer to Tuvia's worry move the story along?",
     "choices": [
      "He tells the boys to bring fewer chairs to the sukkah",
      "He finds a quicker way, so the job gets done",
      "He agrees that it will take them until Yom Tov"
     ],
     "answer": "He finds a quicker way, so the job gets done",
     "proof": [
      "Let's make a line and pass them hand to hand",
      "In twenty minutes, every chair was in place."
     ],
     "hint": "Tuvia thinks it will take forever. What does Zalman say they can do instead, and what happens?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/writ-res-g6-outline-board.webp",
   "alt": "Two boys in the newsroom pin note cards on a corkboard.",
   "text": "\"The,\" said Akiva at once.\n\nBenny wrote it out. \"So W is T. That's a shift of three. K is H, also three. H is E, three again.\" He looked up, and for once even Eli was quiet. \"Every letter is three back. Just like Caesar.\"\n\nWorking together, they moved every letter three places back, toward A. Yoni read the result aloud, slowly.\n\n\"The key is under the third step.\"",
   "ask": {
    "q": "Once the message is decoded, what does it do to the plot?",
    "choices": [
     "It solves the code but starts a new hunt for a key.",
     "It ends the mystery, since the message has finally been read.",
     "It shows the boys read the code wrong."
    ],
    "answer": "It solves the code but starts a new hunt for a key.",
    "proof": [
     "The key is under the third step."
    ],
    "hint": "Read the message Yoni reads aloud. Does it give them an answer, or send them somewhere?",
    "pickHint": "A key under a step still has to be found. Is the mystery over?",
    "slot": "what",
    "fill": "2: a hidden key",
    "twin": {
     "text": "Mordechai finally opened the old lock with Saba's numbers. Inside the trunk was only a folded note. It said, “Look behind the clock in the dining room.”",
     "q": "What does the note do to the story?",
     "choices": [
      "It ends the hunt, since the trunk is open at last",
      "It shows the trunk held nothing worth finding",
      "It ends one search but starts another"
     ],
     "answer": "It ends one search but starts another",
     "proof": [
      "Look behind the clock in the dining room."
     ],
     "hint": "Read what the note says. Does it give an answer, or send him somewhere new?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/w48-beacon-cast.webp",
   "alt": "Five older boys stand together in their school newsroom with a clipboard, a camera and notebooks.",
   "text": "For a moment nobody spoke. Then everybody spoke at once.\n\n\"Which third step?\"\n\n\"There are a hundred steps in this building!\"\n\n\"Maybe it's not even this building!\"\n\nAkiva held up his hand, the way he did in editorial meetings when everyone was talking. \"Stop. Before we start pulling up stairs, what do we actually know?\" He counted on his fingers. \"The letter was inside a dinner program from 1952. So somebody put it there around then. Who would have hidden a letter in a program?\"",
   "ask": {
    "q": "When all the boys talk at once, how does Akiva respond?",
    "choices": [
     "He leaves to find another clue alone.",
     "He calms them and turns them to the facts they have.",
     "He tells them to start pulling up the stairs right away to look."
    ],
    "answer": "He calms them and turns them to the facts they have.",
    "proof": [
     "what do we actually know?"
    ],
    "hint": "Akiva holds up his hand. Find the question he asks them.",
    "pickHint": "Akiva acts the way he does in editorial meetings. Does he rush, or slow them down?",
    "twin": {
     "text": "When the lights went out, the boys in the bunk all yelled at once. “Who did that?” “Is it a storm?” Their counselor, Reb Doniel, raised his flashlight. “Quiet a moment,” he said. “Is it only our bunk, or the whole camp? Look out the window first.”",
     "q": "How does Reb Doniel respond to the yelling?",
     "choices": [
      "He settles them and has them check what is true",
      "He yells along with the boys about the storm",
      "He blames one of the boys for the lights"
     ],
     "answer": "He settles them and has them check what is true",
     "proof": [
      "Is it only our bunk, or the whole camp?",
      "Look out the window first."
     ],
     "hint": "Find the question he asks once they are quiet. Is he guessing, or checking?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b4-ch4-archive.webp",
   "alt": "In an archive room, boys gather around an old book that a man in white gloves opens.",
   "text": "Gavriel was already turning the program over. On the back was a printed list of names: the dinner committee. At the bottom, in the same neat capital letters as the coded note, someone had added a small line in pencil. MR. GOLDBERG, SHAMASH.\n\n\"The shamash,\" said Yoni. \"He took care of the old building. Zeidy told me about him. He knew every corner of the place.\"\n\n\"The old building,\" Eli said slowly. \"The one that's now the gym. It still has the old stone steps at the side door.\"",
   "ask": {
    "q": "What do the boys find on the program that tells them where to look next?",
    "choices": [
     "A map folded inside the envelope.",
     "Yoni remembers his Zeidy talking about the shamash.",
     "A penciled name on the back of the program, in the same neat letters."
    ],
    "answer": "A penciled name on the back of the program, in the same neat letters.",
    "proof": [
     "MR. GOLDBERG, SHAMASH.",
     "At the bottom, in the same neat capital letters as the coded note, someone had added a small line in pencil."
    ],
    "hint": "Gavriel turns the program over. What did someone add at the bottom, and who was that man?",
    "pickHint": "The clue is written on something they already have in their hands.",
    "twin": {
     "text": "The boys could not find the missing gemara anywhere. Then Shaul saw a slip of paper sticking out of the lost-and-found box. On it, in Rebbi's handwriting, were the words “Taken to the bais medrash to be fixed.” The boys raced down the hall.",
     "q": "Which clue sends the boys to the bais medrash?",
     "choices": [
      "The boys hear Rebbi calling from down the hall",
      "A note from Rebbi telling where the gemara went",
      "The gemara is lying in the lost-and-found box"
     ],
     "answer": "A note from Rebbi telling where the gemara went",
     "proof": [
      "Taken to the bais medrash to be fixed."
     ],
     "hint": "Shaul sees something in the box. What is written on it, and who wrote it?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-side-door-stone-steps.webp",
   "alt": "A blue wooden door in an old stone wall, with worn stone steps below it.",
   "text": "Mr. Gross came with them, because no one was allowed in the gym after hours without a teacher. The side door opened onto four worn stone steps. The third step had a crack along its front edge, and when Gavriel pressed on one end, the stone shifted slightly.\n\nUnderneath, wrapped in oilcloth, was a small tin box. Inside the box were not jewels or money. There was a brass key, a short letter and a photograph of a group of boys in jackets, standing on these same steps.",
   "ask": {
    "q": "What is waiting inside the box instead of a treasure?",
    "choices": [
     "Things that tie the boys to their school's first students.",
     "Jewels and money, wrapped in oilcloth inside a small tin box.",
     "A brass key and nothing else."
    ],
    "answer": "Things that tie the boys to their school's first students.",
    "proof": [
     "a photograph of a group of boys in jackets, standing on these same steps."
    ],
    "hint": "Look at who is in the photograph, and where they stand.",
    "pickHint": "Not jewels, not money. Look at who is in the photograph, and where they stand.",
    "slot": "what",
    "fill": "3: the tin box",
    "twin": {
     "text": "Yechiel dug up the old jar behind the shul. He hoped for silver coins. Inside there were no coins at all. There was only a list of the men who built the shul, signed in 1921.",
     "q": "What did Yechiel find instead of a treasure?",
     "choices": [
      "A jar full of old silver coins",
      "Nothing at all but an empty jar",
      "Names of the men who built his shul"
     ],
     "answer": "Names of the men who built his shul",
     "proof": [
      "There was only a list of the men who built the shul, signed in 1921."
     ],
     "hint": "The story first says what is NOT inside. Then find what is."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/read-lit-c68-opening-day-1951.webp",
   "alt": "An old black-and-white photograph of a rabbi holding up a key on a string, with rows of boys in caps.",
   "text": "The letter was written in plain English this time. Akiva read it aloud.\n\n\"To whoever finds this: this is the key to the old aron in the bais medrash, which was put away when we moved. These are the boys of the first graduating class, 1952. If you have found this, you are clever enough to be good students. Learn well, and take care of this place. Yisroel Goldberg, shamash.\"",
   "ask": {
    "q": "What did the shamash hope for the boys who would one day solve his puzzle?",
    "choices": [
     "That they would keep the key a secret forever.",
     "That they would study well and look after the school.",
     "That they would be famous for solving his puzzle."
    ],
    "answer": "That they would study well and look after the school.",
    "proof": [
     "Learn well, and take care of this place."
    ],
    "hint": "Read the end of the shamash's letter, just before he signs his name.",
    "pickHint": "He calls the finders clever. What does he ask clever students to do?",
    "twin": {
     "text": "Inside the old siddur was a note. “To the boy who davens from this siddur: I used it for fifty years. Daven slowly, and think about every word. Moshe Aharon Klein.”",
     "q": "What did Moshe Aharon Klein hope for the boy who finds his note?",
     "choices": [
      "That he would daven with care",
      "That he would use it for fifty years, as Klein did",
      "That he would daven fast and finish on time"
     ],
     "answer": "That he would daven with care",
     "proof": [
      "Daven slowly, and think about every word."
     ],
     "hint": "Read what the note asks the boy to do, just before the name."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/read-lit-c68-opening-day-1951.webp",
   "alt": "An old photograph: the first boys of a small yeshiva stand in rows with their rabbi.",
   "text": "They stood on the steps for a long time, looking at the faces in the photograph.\n\n\"So that's our anniversary story,\" said Benny at last.\n\nAkiva nodded. \"That's our front page. But first,\" he said, smiling, \"we find out what the key opens.\"",
   "ask": {
    "q": "How have the boys changed from the noisy hunt to the end of the story?",
    "choices": [
     "They are angry the box held no money.",
     "They argue about which boy gets to keep the brass key and the old photograph.",
     "The race to crack a puzzle becomes quiet respect for the boys before them."
    ],
    "answer": "The race to crack a puzzle becomes quiet respect for the boys before them.",
    "proof": [
     "They stood on the steps for a long time, looking at the faces in the photograph."
    ],
    "hint": "Earlier, everybody spoke at once. Find what they do now, on the steps.",
    "pickHint": "Compare: at the third step they were shouting. What are they doing now?",
    "slot": "glass",
    "fill": "noisy hunt to quiet respect",
    "twin": {
     "text": "All morning, the brothers fought over who would get Zeidy's old watch. Then Bubby showed them the letter that came with it. It told how Zeidy had worn it through hard years in Europe. The boys sat close together and read the letter twice, in silence.",
     "q": "How have the brothers changed by the end?",
     "choices": [
      "They both decide that they do not want the watch",
      "Their fight turns into quiet respect for Zeidy",
      "They keep fighting over who gets the watch"
     ],
     "answer": "Their fight turns into quiet respect for Zeidy",
     "proof": [
      "The boys sat close together and read the letter twice, in silence."
     ],
     "hint": "At first they fought. Find what they do after they learn about Zeidy."
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/t2c-ornate-key-dark-cloth.webp",
   "alt": "An old ornate key on a chain, lying on a dark worn surface.",
   "q": "Why did the shamash hide his key behind a code? Say it with proof.",
   "answers": [
    {
     "t": "He wanted it found by boys clever enough to learn well",
     "ok": true
    },
    {
     "t": "He wanted the old aron to stay hidden forever",
     "why": "He wrote to whoever finds it. He wanted it found."
    },
    {
     "t": "He wanted to play a joke on the school",
     "why": "His letter is serious: learn well, and take care of this place."
    }
   ],
   "proofs": [
    {
     "t": "If you have found this, you are clever enough to be good students.",
     "ok": true,
     "why": "Only a clever boy could crack the code, and that is who he wanted."
    },
    {
     "t": "Nobody writes gibberish that carefully.",
     "why": "That shows it is a code, not why the shamash made one."
    },
    {
     "t": "The letter was written in plain English this time.",
     "why": "That tells how the letter is written, not why he hid the key."
    }
   ]
  },
  {
   "type": "solved",
   "say": "Plot followed!",
   "stamp": "Followed!",
   "button": "A new story ▶",
   "pic": "/pics/read-lit-c68-key-red-string.webp",
   "alt": "Boys lean in around a table where an old brass key lies on a faded red string."
  },
  {
   "type": "case",
   "title": "New story: The Snow Day News",
   "pic": "/pics/core-c45-p-snow.webp",
   "alt": "A quiet snowy street of rowhouses; a father shovels the steps while a boy watches from a window.",
   "text": "On Monday, Shmuel's class voted to make a newspaper for the whole school, and Shmuel was chosen to collect the stories. On Tuesday it snowed so hard that school was closed for three days. Shmuel stared out the window and told his mother the paper was ruined.\n\nOn Wednesday his little brother Ari came in with red cheeks and a wet notebook. He had interviewed the mailman, the snowplow driver and old Mr. Katz next door, who remembered the big storm of 1966. Shmuel read the notebook twice. Then he picked up the phone and called every boy in his class. \"Don't wait for school,\" he said. \"Go out and ask people about the snow.\"\n\nWhen school opened again, the paper had a new name: The Snow Day News.",
   "asks": [
    {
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
    },
    {
     "q": "How does Shmuel respond to Ari's notebook?",
     "choices": [
      "He waits for school to open.",
      "He gets the whole class gathering stories.",
      "He says the paper is still ruined."
     ],
     "answer": "He gets the whole class gathering stories.",
     "proof": [
      "called every boy in his class.",
      "\"Don't wait for school,\" he said.",
      "\"Go out and ask people about the snow.\""
     ],
     "hint": "Find what Shmuel does after he reads the notebook twice.",
     "pickHint": "Does he wait, or act?",
     "slot": "who",
     "label": "Response?",
     "twin": {
      "text": "Tzadok's little brother handed him a drawing for the Chanukah card contest. It was better than anything Tzadok had made. Tzadok looked at it for a long time. Then he took it to the school office and signed his brother up.",
      "q": "How does Tzadok respond to his brother's drawing?",
      "choices": [
       "He helps his brother enter the contest",
       "He enters the drawing under his own name",
       "He says his own card is better"
      ],
      "answer": "He helps his brother enter the contest",
      "proof": [
       "Then he took it to the school office and signed his brother up."
      ],
      "hint": "Find what Tzadok does after he looks at the drawing for a long time."
     }
    },
    {
     "q": "How is Shmuel different at the end?",
     "choices": [
      "He goes from leading the paper to giving up on it for good.",
      "He does not change.",
      "He goes from giving up to leading a new plan."
     ],
     "answer": "He goes from giving up to leading a new plan.",
     "proof": [
      [
       "told his mother the paper was ruined."
      ],
      [
       "Then he picked up the phone and called every boy in his class."
      ]
     ],
     "hint": "Find how Shmuel feels on Tuesday. Then find what he does after he reads Ari's notebook.",
     "pickHint": "Compare Tuesday with the last line.",
     "slot": "glass",
     "label": "Change?",
     "twin": {
      "text": "When Yehoshua's team lost the first game, he said he would never play again. His coach asked him to just come and watch. By the end of the season, Yehoshua was the first one on the field every day, and he cheered the loudest at every game.",
      "q": "How is Yehoshua different at the end?",
      "choices": [
       "He does not change at all during the season",
       "He goes from wanting to quit to giving it his all",
       "He goes from loving the team to never playing again"
      ],
      "answer": "He goes from wanting to quit to giving it his all",
      "proof": [
       "By the end of the season, Yehoshua was the first one on the field every day, and he cheered the loudest at every game.",
       "When Yehoshua's team lost the first game, he said he would never play again."
      ],
      "hint": "Compare what he said after the first game with what he does by the end."
     },
     "proofAll": true,
     "partNote": "Good. That is Shmuel before. Now find Shmuel after."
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
   "pic": "/pics/chess-pieces-on-board.webp",
   "alt": "Chess pieces standing on a chess board.",
   "picAfter": true,
   "text": "Dov had never lost a chess game at camp, and he made sure everyone knew it. On the first night of the tournament, a quiet new boy named Pesach beat him in eleven moves. Dov said the board had been set up wrong.\n\nOn the second night, Dov did not play at all. He sat behind Pesach and watched every game, writing the moves in a notebook.\n\nOn the last night, the two of them met in the final. Dov lost again, more slowly this time. When it was over, he did not say a word about the board. He held out his hand and said, \"Teach me that opening you used on the first night.\" By the end of camp, they were practicing together every afternoon.",
   "asks": [
    {
     "q": "How does Dov first respond to losing?",
     "choices": [
      "He blames something other than his own play.",
      "He thanks Pesach for a good game and shakes his hand.",
      "He quits chess for the summer."
     ],
     "answer": "He blames something other than his own play.",
     "proof": [
      "Dov said the board had been set up wrong."
     ],
     "slot": "who",
     "label": "Response?"
    },
    {
     "q": "In which episode does Dov begin to change?",
     "choices": [
      "He wins the final match against Pesach.",
      "He sets up the board himself for the club.",
      "He studies Pesach's games all night."
     ],
     "answer": "He studies Pesach's games all night.",
     "proof": [
      "He sat behind Pesach and watched every game,"
     ],
     "slot": "what",
     "label": "Episode?"
    },
    {
     "q": "How is Dov different by the end?",
     "choices": [
      "He stops talking to Pesach.",
      "He goes from making excuses to asking to learn.",
      "He goes from asking Pesach to learn to making excuses."
     ],
     "answer": "He goes from making excuses to asking to learn.",
     "proof": [
      "Teach me that opening you used on the first night.",
      "When it was over, he did not say a word about the board.",
      "By the end of camp, they were practicing together every afternoon."
     ],
     "slot": "glass",
     "label": "Change?"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can follow a plot episode by episode and tell how the characters respond and change!",
   "pic": "/pics/w48-beacon-cast.webp",
   "alt": "Five older boys stand together in their school newsroom with a clipboard, a camera and notebooks."
  }
 ],
 "next": [
  {
   "text": "Eli had to give a speech at the siyum, and he was terrified. At the first practice he read so fast that nobody understood a word. His rebbe told him to slow down and look up after every sentence. At the second practice he looked up once and lost his place. So he went home and practiced in front of his little brothers, who giggled at the hard words. At the siyum, Eli's hands shook when he stood up. But he looked up after every sentence, and when he finished, the Rosh Yeshiva nodded at him from the front row. That night, Eli asked if he could give the speech again next year.",
   "pic": "/pics/core-math-pv0502-today.webp",
   "alt": "Two boys look out from a balcony at a huge crowd at a siyum.",
   "asks": [
    {
     "q": "What did Eli do after the second practice?",
     "choices": [
      "He read it faster, to get it over with.",
      "He practiced in front of his little brothers.",
      "He looked up after every sentence, as his rebbe said."
     ],
     "answer": "He practiced in front of his little brothers.",
     "proof": [
      "So he went home and practiced in front of his little brothers"
     ],
     "slot": "who",
     "label": "Response?"
    },
    {
     "q": "How did Eli change?",
     "choices": [
      "From dreading the speech to wanting more.",
      "From calm to nervous about his speech.",
      "He did not change at all after his speech."
     ],
     "answer": "From dreading the speech to wanting more.",
     "proof": [
      "Eli asked if he could give the speech again next year.",
      "Eli had to give a speech at the siyum, and he was terrified."
     ],
     "slot": "glass",
     "label": "Change?"
    },
    {
     "q": "Which episode shows the practice finally working?",
     "choices": [
      "At the first practice, he reads so fast that nobody understands.",
      "At the siyum, he looks up after every sentence and the Rosh Yeshiva nods.",
      "At the second practice, he looks up once and loses his place."
     ],
     "answer": "At the siyum, he looks up after every sentence and the Rosh Yeshiva nods.",
     "proof": [
      "But he looked up after every sentence, and when he finished, the Rosh Yeshiva nodded at him"
     ],
     "slot": "what",
     "label": "Episode?"
    }
   ]
  }
 ],
 "mix": [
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
  },
  {
   "from": "T-0047",
   "text": "Shmuel was new in the class. On his first morning, he stood at the door and looked at the floor. Yehuda waved him over and told a funny story to break the ice. Soon Shmuel was laughing, and the two boys talked until the bell.",
   "pic": "/pics/read-lit-new-boy-seat.webp",
   "alt": "A boy keeps the chair next to him free while a new boy with a backpack stands in the classroom door.",
   "ask": {
    "q": "Yehuda told a story to break the ice. What does that mean?",
    "choices": [
     "He got the new boy to start talking.",
     "He cracked real ice on a lake.",
     "He told the new boy to stay at the door."
    ],
    "answer": "He got the new boy to start talking.",
    "proof": [
     "the two boys talked until the bell."
    ],
    "pickHint": "Was there real ice in the classroom? Read what happened after the story.",
    "hint": "Tap what the two boys did after the funny story.",
    "slot": "ice",
    "icon": "what",
    "label": "break the ice:",
    "twin": {
     "text": "The test was on Thursday. On Wednesday night, Nosson hit the books. He studied every page until bedtime.",
     "q": "Nosson hit the books. What does that mean?",
     "choices": [
      "He worked hard at learning.",
      "He banged his books on the desk.",
      "He put his books away for the night."
     ],
     "answer": "He worked hard at learning.",
     "proof": [
      "He studied every page until bedtime."
     ],
     "hint": "Did he really hit anything? Read what Nosson did that night."
    }
   }
  }
 ]
}));
