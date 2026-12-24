/* v2/app/reading/t0022.js: Reading Grade 8, Review Room T-0022 (version 5) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0022.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0022.L08', game: { game: 'word-tower', skill: 'RDG.RR0022.L08' } }, {
 "id": "rd-t0022",
 "rr": "T-0022",
 "version": 5,
 "skill": "I can explain how a line of dialogue or an incident moves the action, reveals a character, or leads someone to a decision, and prove it with the words.",
 "builds": [
  "Strand 3 'Characters, setting and plot', Grade 7: T-0021 After Twenty Years (setting shapes the plot)",
  "Strand 1 'Prove it with the text', Grade 8: T-0008 READ.COMP.L09.15"
 ],
 "grade": "8",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/w48-beacon-cast.webp",
   "alt": "Five older boys stand together in their school newsroom with a clipboard, a camera and notebooks.",
   "title": "Twelve Pages, Gone",
   "say": "Tomorrow the printer comes for the year's last issue, and the blue folder with the twelve pages is gone. A line can push the action, show who a person is, or make someone decide. Prove each line's job.",
   "button": "Open the play"
  },
  {
   "type": "tip",
   "say": "Three jobs a line can do",
   "rows": [
    {
     "slot": "what",
     "say": "Move the story forward: the line brings a new fact or problem, so the story has to move."
    },
    {
     "slot": "who",
     "say": "Reveal a character: the way he says it, and what he chooses to say, shows what he is like."
    },
    {
     "slot": "glass",
     "say": "Lead to a decision: the line makes someone stop and choose what to do. The words in brackets, like (sharply), are clues to how a line is said."
    }
   ],
   "button": "Let's read",
   "pic": "/pics/t2c-red-stage-curtain.webp",
   "alt": "A closed red stage curtain."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 7",
   "pic": "/pics/t2c-long-road-gray-sky.webp",
   "picAfter": true,
   "alt": "A long, empty road runs through wide fields under a gray, cloudy sky.",
   "text": "The bus broke down on a dark country road, miles from any town. There was no phone signal in the hills. So the boys walked to the only lit farmhouse they could see, and knocked.",
   "ask": {
    "q": "How does the setting shape what the boys do?",
    "choices": [
     "Far from help, they go to the one lit house",
     "They call home and ask for a ride from the bus",
     "They wait on the dark road until morning comes"
    ],
    "answer": "Far from help, they go to the one lit house",
    "proof": [
     "There was no phone signal in the hills.",
     "So the boys walked to the only lit farmhouse they could see, and knocked."
    ],
    "proofAll": true,
    "partNote": "That is the setting. Now find what the boys do because of it.",
    "pickHint": "Look at where the bus stops, and what is missing there.",
    "hint": "First find what the place is missing. Then find what the boys do about it.",
    "showWhy": "No town and no signal: the only help is the lit farmhouse, so they go there.",
    "kind": "review: how setting shapes the plot (Grade 7)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/read-lit-c68-proved-guessed-board.webp",
   "alt": "In the school newsroom, boys work at a whiteboard full of scribbles while others think at the table.",
   "text": "NARRATOR: It is Thursday evening in the Beacon office, a small room next to the yeshiva library. Tomorrow morning the printer picks up the final issue of the year. The five editors have stayed late to check the last pages.\n\nAKIVA: (firmly) All right, everyone. One last look at the page proofs, and then we go home. Gavriel, where are they?\n\nGAVRIEL: (puzzled) I left them right here on the long table, in the blue folder. Twelve pages, every one with my corrections in red.\n\nYONI: (looking around) The table is empty. There is a coffee ring, two pencils and a stapler. No blue folder.",
   "say": "Watch me ask what each line does. Read the narrator first, then each speaker.",
   "demo": [
    {
     "say": "The narrator sets up the pressure: the last issue goes to the printer tomorrow morning.",
     "mark": "Tomorrow morning the printer picks up the final issue of the year."
    },
    {
     "say": "Look at Akiva's line, and the word in brackets: firmly. He takes charge right away. That line reveals a character: Akiva is the leader.",
     "mark": "All right, everyone."
    },
    {
     "say": "Gavriel's line gives the facts: where the pages were and what was on them.",
     "mark": "I left them right here on the long table, in the blue folder."
    },
    {
     "say": "Then Yoni's line: the table is empty. Now there is a problem, and the play has to move. That line moves the story forward.",
     "mark": "The table is empty."
    },
    {
     "say": "Later, watch for a line that makes someone stop and choose what to do. That line makes the characters choose what to do."
    }
   ],
   "fill": {
    "slot": "what",
    "with": "“The table is empty.”"
   }
  },
  {
   "type": "page",
   "pic": "/pics/w48-beacon-cast.webp",
   "alt": "Five boys in the newsroom; one holds a clipboard and one a camera.",
   "text": "ELI: (suspicious) Then someone took it. And I can think of one person who was in this room alone this afternoon.\n\nBENNY: (surprised) Me? I came in to return the stapler. I was here for two minutes.\n\nELI: (sharply) Two minutes is enough to pick up a folder.",
   "ask": {
    "q": "What does Eli's first accusation reveal about him?",
    "choices": [
     "He jumps to blame a person before he has any facts.",
     "He is a careful detective who checks every clue before he speaks.",
     "He knows Benny well enough to be sure he did it."
    ],
    "answer": "He jumps to blame a person before he has any facts.",
    "proof": [
     [
      "And I can think of one person who was in this room alone this afternoon.",
      "(suspicious) Then someone took it."
     ],
     "Two minutes is enough to pick up a folder."
    ],
    "proofAll": true,
    "partNote": "That is the first thing Eli says. Find what he says after Benny answers.",
    "hint": "Eli speaks twice on this page. Find both lines. Does he give any proof?",
    "pickHint": "Look at the brackets: (suspicious), (sharply). Is Eli checking facts or pointing a finger?",
    "slot": "who",
    "fill": "Eli blames fast",
    "twin": {
     "text": "TULI: (angrily) Somebody broke the shtender. Ruvi was the last one in the bais medrash, so it was Ruvi.\n\nRUVI: (stunned) I only came back for my hat.\n\nTULI: (loudly) That is exactly what someone who broke it would say.",
     "q": "What does Tuli's blame reveal about him?",
     "choices": [
      "He decides who did it before he checks anything",
      "He saw Ruvi break the shtender with his own eyes",
      "He is careful to hear Ruvi's side first"
     ],
     "answer": "He decides who did it before he checks anything",
     "proof": [
      "Ruvi was the last one in the bais medrash, so it was Ruvi.",
      "That is exactly what someone who broke it would say."
     ],
     "proofAll": true,
     "partNote": "That is Tuli's first line. Find what he says after Ruvi answers.",
     "hint": "Tuli speaks twice. Does either line give real proof?",
     "pic": "/pics/core-math-ops0406-today.webp",
     "alt": "Boys look down long rows of wooden shtenders in a beis medrash"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-leather-briefcase-dark.webp",
   "alt": "A brown leather bag with buckles and a shoulder strap, on a dark background.",
   "text": "NARRATOR: The audience should know something that the boys do not. At five o'clock, Mr. Gross, the faculty adviser, walked in, saw the blue folder and smiled. \"I will read these on the bus,\" he said to the empty room, and he slipped the folder into his briefcase. Then he went home.\n\nAKIVA: (calmly) Eli, slow down. A newspaper does not print a story without proof, and we do not blame a person without proof either.",
   "ask": {
    "q": "Why is this narrator's speech so important to the rest of the play?",
    "choices": [
     "We learn the adviser took the folder, so every accusation is unfair.",
     "It tells us that Benny took the pages while he returned the stapler.",
     "It shows Akiva is calm, so the boys can stop worrying."
    ],
    "answer": "We learn the adviser took the folder, so every accusation is unfair.",
    "proof": [
     "he slipped the folder into his briefcase."
    ],
    "hint": "What does the narrator say that the boys do not know?",
    "pickHint": "Who really has the blue folder?",
    "twin": {
     "text": "NARRATOR: The audience sees what the boys cannot. Before the game, the coach locked the trophy in his office to keep it safe.\n\nMOISHE: (upset) The trophy is gone! Somebody stole it!",
     "q": "Why does the narrator's line matter for the rest of the scene?",
     "choices": [
      "We know nothing was stolen, so the alarm is a mistake",
      "It tells us which one of the boys took the trophy away",
      "It explains why the boys lost the game"
     ],
     "answer": "We know nothing was stolen, so the alarm is a mistake",
     "proof": [
      "Before the game, the coach locked the trophy in his office to keep it safe."
     ],
     "hint": "What does the narrator say that the boys do not know?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/w48-beacon-cast.webp",
   "alt": "The five Beacon boys stand together in the newsroom.",
   "text": "ELI: (insisting) Then explain this. Benny said last week that he wished his story were on the front page instead of mine. Now the front page is gone.\n\nBENNY: (hurt) I said I wished it. I did not say I would steal it.\n\nGAVRIEL: (quietly) There is something else. The folder was on the table at four thirty. I am sure of it, because I wrote the time on the last page.",
   "ask": {
    "q": "What does Eli's 'proof' really reveal about him?",
    "choices": [
     "He treats a wish as if it were proof.",
     "He has solid proof that Benny took the folder.",
     "He is sure Benny was the last one alone in the room."
    ],
    "answer": "He treats a wish as if it were proof.",
    "proof": [
     "Benny said last week that he wished his story were on the front page instead of mine."
    ],
    "hint": "Eli says 'Then explain this.' Read what he offers as his reason. Is it about the folder, or about something else?",
    "pickHint": "Eli's reason is about last week, not about today.",
    "twin": {
     "text": "MENDEL: (bitterly) Of course Shua got the solo. He has been the rebbe's favorite since he got the lead last year and I got the choir.\n\nSHUA: (quietly) I practiced every night for a month.",
     "q": "What does Mendel's complaint really reveal about him?",
     "choices": [
      "He is hurt and envious about being passed over",
      "He heard the rebbe say that Shua is his favorite",
      "He thinks Shua practiced harder than he did"
     ],
     "answer": "He is hurt and envious about being passed over",
     "proof": [
      "He has been the rebbe's favorite since he got the lead last year and I got the choir."
     ],
     "hint": "Is Mendel's reason about the solo, or about who the rebbe likes best?",
     "pic": "/pics/lang-mech7-choir-concert.webp",
     "alt": "A boys' choir sings on a stage beside a lit menorah while fathers clap and a boy in the front row takes notes."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/read-lit-c68-stakeout-gemaras.webp",
   "alt": "Boys learn at two tables in a small library while someone goes down the stairs outside.",
   "text": "YONI: (thinking) And Benny left at four.\n\nELI: (less sure) Are you certain?\n\nYONI: (nodding) I walked out with him. We said Minchah together at four fifteen.\n\nNARRATOR: The boys search the shelves, the trash can and the drawer under the window. Eli searches the hardest of all.",
   "ask": {
    "q": "How does Yoni's short answer change the direction of the scene?",
    "choices": [
     "It shows Benny was gone before the folder went missing.",
     "It proves that Eli took the folder when the others went to Minchah.",
     "It ends the search for good."
    ],
    "answer": "It shows Benny was gone before the folder went missing.",
    "proof": [
     "And Benny left at four.",
     [
      "We said Minchah together at four fifteen.",
      "(nodding) I walked out with him."
     ]
    ],
    "proofAll": true,
    "partNote": "That is when Benny left. Now find how Yoni can be sure.",
    "hint": "Gavriel says the folder was there at four thirty. Find when Benny left, and how Yoni knows.",
    "pickHint": "If Benny was gone before four thirty, could he have taken it?",
    "slot": "glass",
    "fill": "moves the story forward",
    "twin": {
     "text": "AHARON: (sure) Gedalya left the gate open at noon, and the goats got out.\n\nBERL: (shaking his head) Gedalya was with me at the dentist from eleven to one.",
     "q": "How does Berl's answer change the direction of the scene?",
     "choices": [
      "Gedalya could not have done it, so they must look elsewhere",
      "It proves that Berl himself is the one who left the gate open",
      "It shows that the goats got out at eleven"
     ],
     "answer": "Gedalya could not have done it, so they must look elsewhere",
     "proof": [
      "Gedalya left the gate open at noon, and the goats got out.",
      "Gedalya was with me at the dentist from eleven to one."
     ],
     "proofAll": true,
     "partNote": "That is when Aharon says it happened. Now find where Gedalya was then.",
     "hint": "Compare when the trouble happened with where Gedalya was at that time.",
     "pic": "/pics/g7-gram-farm-goats.webp",
     "alt": "Boys lean on a wooden fence and feed goats from their hands while their rebbe watches, with a red barn behind."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/read-lit-c68-key-red-string.webp",
   "alt": "Boys lean in around a table where an old brass key lies on a red string.",
   "text": "AKIVA: (thinking aloud) Who else has a key to this room?\n\nGAVRIEL: (slowly) Only the five of us. And Mr. Gross.\n\nELI: (relieved, then embarrassed) Mr. Gross! He always takes our pages home to read on the bus. Benny, I owe you an apology. I accused you because I was angry, not because I had a reason.\n\nBENNY: (warmly) Accepted. You were worried about the paper. So was I.",
   "ask": {
    "q": "Akiva asks one question. What decision does it lead Eli to?",
    "choices": [
     "He sees who has the pages and decides to say sorry to Benny.",
     "He decides to blame Mr. Gross instead of Benny.",
     "He decides to ask who else has a key."
    ],
    "answer": "He sees who has the pages and decides to say sorry to Benny.",
    "proof": [
     "Who else has a key to this room?",
     "Benny, I owe you an apology."
    ],
    "proofAll": true,
    "partNote": "That is the question. Now find what Eli decides once he hears the answer.",
    "hint": "Find Akiva's question about the room. Then follow Eli's next line to the end.",
    "pickHint": "Once Mr. Gross is named, what does Eli say to Benny?",
    "twin": {
     "text": "SAUL: (gently) Did you ask your brother before you borrowed his bike?\n\nYAKOV: (pausing) No. I just took it. (He stands up.) I'm going to tell him now and say I'm sorry.",
     "q": "What decision does Saul's question lead Yakov to?",
     "choices": [
      "To own up to his brother and apologize",
      "To borrow the bike again tomorrow",
      "To ask Saul to talk to his brother for him"
     ],
     "answer": "To own up to his brother and apologize",
     "proof": [
      "Did you ask your brother before you borrowed his bike?",
      "I'm going to tell him now and say I'm sorry."
     ],
     "proofAll": true,
     "partNote": "That is the question. Now find what Yakov decides.",
     "hint": "Find the question. Then follow Yakov's answer to the end."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-black-rotary-phone.webp",
   "alt": "An old black desk telephone with a round dial.",
   "text": "AKIVA: (smiling) Let us call him before we jump to the next conclusion.\n\nNARRATOR: Akiva dials. The phone rings once.\n\nMR. GROSS: (cheerfully, on the phone) Good evening, editors! I have your proofs right here. Page seven has a spelling mistake in the second headline, and page nine is the best page you have ever made.\n\nALL: (laughing with relief) Thank you, Mr. Gross!\n\nELI: (to Benny) Next year, I am putting your story on the front page myself.",
   "ask": {
    "q": "What does Eli's last line show about how he has changed?",
    "choices": [
     "He goes from blaming Benny to honoring him.",
     "He still suspects Benny a little.",
     "He wants the front page for his own story after all."
    ],
    "answer": "He goes from blaming Benny to honoring him.",
    "proof": [
     "Next year, I am putting your story on the front page myself."
    ],
    "hint": "At the start, Eli was jealous of Benny's story. Find his very last line, and whose story he means.",
    "pickHint": "Whose story does Eli want to see first in the paper now?",
    "twin": {
     "text": "NARRATOR: All week Nachum made fun of the new boy's accent. On Shabbos, Gershon leined the haftorah without one mistake.\n\nNACHUM: (to the whole shul) Nobody in this town reads it better than Gershon.",
     "q": "What does Nachum's last line show about how he has changed?",
     "choices": [
      "He goes from mocking Gershon to praising him",
      "He still makes fun of how Gershon talks",
      "He wants to lein the haftorah himself"
     ],
     "answer": "He goes from mocking Gershon to praising him",
     "proof": [
      "Nobody in this town reads it better than Gershon."
     ],
     "hint": "Compare what Nachum did all week with what he says at the end."
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/w48-beacon-cast.webp",
   "alt": "Five older boys stand together in their school newsroom with a clipboard, a camera, a notebook and a book.",
   "q": "Why was Eli wrong to blame Benny? Say it with proof.",
   "answers": [
    {
     "t": "Benny was gone before the folder went missing",
     "ok": true
    },
    {
     "t": "Benny never wanted his story on the front page",
     "why": "He did wish for it. Wishing is not stealing."
    },
    {
     "t": "Eli saw Mr. Gross take the folder",
     "why": "Only the audience saw that. Eli did not."
    }
   ],
   "proofs": [
    {
     "t": "And Benny left at four.",
     "ok": true,
     "why": "Benny was gone by four, and the folder was there at four thirty. So Benny could not have taken it."
    },
    {
     "t": "Two minutes is enough to pick up a folder.",
     "why": "That is Eli's guess, not a fact."
    },
    {
     "t": "I came in to return the stapler.",
     "why": "That is why Benny came in, not where he was later."
    }
   ]
  },
  {
   "type": "solved",
   "say": "Every line has a job!",
   "stamp": "Proved!",
   "button": "A new scene ▶",
   "pic": "/pics/t2c-leather-briefcase-dark.webp",
   "alt": "A brown leather bag with buckles and a shoulder strap, on a dark background."
  },
  {
   "type": "case",
   "title": "New scene: The Last Van",
   "pic": "/pics/core-math-ops0505-today.webp",
   "alt": "A rebbe with a clipboard watches boys climb into vans, two boys waving from the last van.",
   "text": "NARRATOR: The vans to the Shabbaton leave in ten minutes. Shloime, the head counselor, is counting heads.\n\nSHLOIME: (worried) Twenty-three. We should have twenty-four.\n\nMOTTY: (shrugging) Then someone's late. Let's just go. We'll lose our spot on the highway.\n\nNARRATOR: The driver of the first van honks twice. Some of the boys start to groan.\n\nMOTTY: (annoyed) It's his own fault. He knew what time we were leaving. Everybody else made it.\n\nSHLOIME: (firmly) We are not leaving anyone in a parking lot.\n\nMOTTY: (grumbling) Fine. But we don't even know where he is.\n\nAVROHOM: (slowly) Dani was here before. He ran back inside for his tefillin.\n\nSHLOIME: (to the driver) Five more minutes, please.\n\nNARRATOR: Dani runs out, out of breath, the tefillin bag in his hand.\n\nDANI: (gasping) I almost forgot them. Thank you for waiting. I thought you would be gone.\n\nMOTTY: (quietly, to Shloime) I would have left him. I'm glad you didn't.",
   "asks": [
    {
     "q": "Which line moves the action toward a solution?",
     "choices": [
      "Avrohom remembers where Dani went.",
      "Motty says to just go before they lose their spot.",
      "Dani says thank you."
     ],
     "answer": "Avrohom remembers where Dani went.",
     "proof": [
      "He ran back inside for his tefillin."
     ],
     "hint": "Before this line nobody knows where the missing boy is. Find the line that tells them.",
     "pickHint": "Which line gives them a new fact they can act on?",
     "slot": "what",
     "label": "Line?",
     "twin": {
      "text": "LEIBY: (panicking) The shul key is lost, and Maariv starts in ten minutes!\n\nYECHIEL: (calmly) Abba keeps a spare under the flowerpot by the side door.\n\nLEIBY: (running) I'll get it!",
      "q": "Which line moves the action toward a solution?",
      "choices": [
       "Yechiel tells where a spare key is kept",
       "Leiby says that the shul key is lost",
       "Leiby says Maariv starts in ten minutes"
      ],
      "answer": "Yechiel tells where a spare key is kept",
      "proof": [
       "Abba keeps a spare under the flowerpot by the side door."
      ],
      "hint": "Before this, nobody knows how to get in. Find the line that gives them a way."
     }
    },
    {
     "q": "What does Shloime's firm answer reveal about him?",
     "choices": [
      "He puts every boy ahead of the schedule.",
      "He is afraid of the driver who keeps honking.",
      "He forgot to count."
     ],
     "answer": "He puts every boy ahead of the schedule.",
     "proof": [
      "We are not leaving anyone in a parking lot."
     ],
     "hint": "Motty wants to go. Find what Shloime says back, and how he says it.",
     "pickHint": "Look at the bracket: (firmly). What does he refuse to do?",
     "slot": "who",
     "label": "Reveals?",
     "twin": {
      "text": "ELIEZER: (laughing) Let's send the new boy to the wrong room, as a joke.\n\nBEREL: (firmly) No. I remember my first day here. I'll walk him there myself.",
      "q": "What does Berel's answer reveal about him?",
      "choices": [
       "He is kind to a newcomer because he knows how it feels",
       "He is too shy and quiet to go along with Eliezer's joke",
       "He forgot which room the class is in"
      ],
      "answer": "He is kind to a newcomer because he knows how it feels",
      "proof": [
       "I remember my first day here.",
       "I'll walk him there myself."
      ],
      "hint": "Eliezer wants a joke. Find what Berel says back, and the reason he gives.",
      "pic": "/pics/lang-gram-new-boy-classroom.webp",
      "alt": "At the yeshiva door two smiling boys welcome a shy new boy with a backpack and hold up a small booklet for new boys"
     }
    },
    {
     "q": "What decision does Avrohom's line lead to?",
     "choices": [
      "Shloime asks the driver to wait.",
      "Motty runs inside.",
      "The vans leave without Dani."
     ],
     "answer": "Shloime asks the driver to wait.",
     "proof": [
      "Five more minutes, please."
     ],
     "hint": "Find what Shloime does right after he hears where Dani went.",
     "pickHint": "Who does Shloime speak to next, and what does he ask?",
     "slot": "glass",
     "label": "Decision?",
     "twin": {
      "text": "SIMCHA: (worried) Zeidy's lights are still off, and it's getting cold.\n\nABBA: (grabbing his coat) Then we go over now and check the boiler.",
      "q": "What decision does Simcha's line lead to?",
      "choices": [
       "Abba heads out to check on Zeidy's house",
       "Simcha turns on Zeidy's lights himself",
       "Abba waits until morning to call Zeidy"
      ],
      "answer": "Abba heads out to check on Zeidy's house",
      "proof": [
       "Then we go over now and check the boiler."
      ],
      "hint": "Find what Abba does right after he hears about Zeidy's house."
     }
    }
   ]
  },
  {
   "type": "twins"
  },
  {
   "type": "check",
   "title": "Last scene. You do it alone!",
   "unseen": true,
   "pic": "/pics/baseball-glove-on-grass.webp",
   "alt": "A baseball glove holding a ball, lying on the grass.",
   "picAfter": true,
   "text": "NARRATOR: Recess. The new ball is stuck on the roof of the shed.\n\nKALMAN: (angrily) Who kicked it up there? That was my new ball!\n\nNARRATOR: Nobody answers. The other boys stop playing and look at their shoes.\n\nSHIMMY: (whispering to Yosef) Don't say a word. Nobody saw. He'll never find out.\n\nNARRATOR: Yosef looks at the roof, then at Kalman. Then he steps forward.\n\nYOSEF: (quietly) I did. I'm sorry. I'll get it down.\n\nKALMAN: (surprised) You're telling me? Nobody saw you.\n\nYOSEF: (shrugging) I saw me.\n\nNARRATOR: The boys wait to see what Kalman will do. Kalman's face is still red.\n\nNARRATOR: Kalman looks at him for a long moment. Then he drags the bench over to the shed.\n\nKALMAN: (smiling) Hold the bench. I'm lighter than you. We'll get it together.\n\nNARRATOR: Five minutes later the ball is back on the field, and the first pass Kalman makes goes to Yosef.",
   "asks": [
    {
     "q": "Which line sets the action going?",
     "choices": [
      "Kalman demands to know who kicked the ball up.",
      "Shimmy whispers to Yosef to say nothing.",
      "Kalman drags the bench."
     ],
     "answer": "Kalman demands to know who kicked the ball up.",
     "proof": [
      "Who kicked it up there?"
     ],
     "slot": "what",
     "label": "Line?"
    },
    {
     "q": "What does Yosef's short reply, after Kalman's surprise, reveal about him?",
     "choices": [
      "He is honest, even if no one sees.",
      "He is proud of how far he kicked it.",
      "He is cheeky and does not take Kalman seriously."
     ],
     "answer": "He is honest, even if no one sees.",
     "proof": [
      "I saw me."
     ],
     "slot": "who",
     "label": "Reveals?"
    },
    {
     "q": "What decision does Yosef's honesty lead Kalman to?",
     "choices": [
      "To get the ball back together.",
      "To report Yosef to the rebbe.",
      "To make Yosef fetch the ball alone, as a punishment."
     ],
     "answer": "To get the ball back together.",
     "proof": [
      "We'll get it together."
     ],
     "slot": "glass",
     "label": "Decision?"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can tell what a line of dialogue does: move the action, reveal a character, or lead to a decision!",
   "pic": "/pics/w48-beacon-cast.webp",
   "alt": "Five older boys stand together in their school newsroom with a clipboard, a camera and notebooks."
  }
 ],
 "next": [
  {
   "text": "ZEV: (excited) Tatty, I finished the whole masechta!\n\nTATTY: (quietly) I know. I heard you learning every night at eleven, when you thought we were asleep.\n\nZEV: (embarrassed) You heard me?\n\nTATTY: (smiling) Every night. Tomorrow, we make you a siyum.",
   "pic": "/pics/read-lit-c68-stakeout-gemaras.webp",
   "alt": "Boys learn Gemara at two tables in a small library.",
   "asks": [
    {
     "q": "Which line moves the action forward after Zev's news?",
     "choices": [
      "Tatty tells Zev that he knew all along.",
      "Zev asks, \"You heard me?\"",
      "Zev says he finished the whole masechta."
     ],
     "answer": "Tatty tells Zev that he knew all along.",
     "proof": [
      "(quietly) I know.",
      "I heard you learning every night at eleven, when you thought we were asleep."
     ],
     "slot": "what",
     "label": "Line?"
    },
    {
     "q": "What does Tatty's first line reveal about him?",
     "choices": [
      "He noticed Zev's quiet effort.",
      "He is surprised that Zev finished the masechta.",
      "He was angry that Zev stayed up."
     ],
     "answer": "He noticed Zev's quiet effort.",
     "proof": [
      "I heard you learning every night at eleven,"
     ],
     "slot": "who",
     "label": "Reveals?"
    },
    {
     "q": "What decision does the talk lead to?",
     "choices": [
      "To celebrate Zev's learning.",
      "To make Zev go to sleep earlier.",
      "To start a new masechta tonight."
     ],
     "answer": "To celebrate Zev's learning.",
     "proof": [
      "Tomorrow, we make you a siyum."
     ],
     "slot": "glass",
     "label": "Decision?"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0015",
   "text": "Rabbi Stern gave Moshe the clipboard for the class trip. \"You are in charge of the van list,\" he said. Moshe felt very important. He checked off names fast, laughing with his friends, and told the drivers to go. Halfway to the park, Rabbi Stern's phone rang. Shloimy had been in the office getting his inhaler, and the vans had left without him. Moshe's face went hot. At the park he did not run to the ball field. He stood by the gate until the last van came with Shloimy, and he walked him over himself. On the way home, Moshe counted every boy twice before he let the vans move, even when his friends groaned.",
   "pic": "/pics/core-math-ops0505-today.webp",
   "alt": "A rebbe with a clipboard watches boys climb into vans; two boys wave from the last van.",
   "ask": {
    "q": "A reader says, 'Moshe just had bad luck.' What does the story show?",
    "choices": [
     "He rushed the list, and he changes how he does it.",
     "It was only bad luck that the phone rang at a bad time.",
     "Shloimy just happened to be getting his inhaler when the vans left."
    ],
    "answer": "He rushed the list, and he changes how he does it.",
    "proof": [
     "He checked off names fast, laughing with his friends,",
     "On the way home, Moshe counted every boy twice before he let the vans move, even when his friends groaned."
    ],
    "hint": "Find how Moshe did the job the first time.",
    "pickHint": "Was it luck, or something Moshe did?",
    "slot": "what",
    "twin": {
     "text": "Yanky was in charge of the shul's candle sale. He wrote the orders on scraps of paper and lost three of them. The next year he kept every order in one notebook and checked it twice.",
     "q": "A reader says, 'Yanky just had bad luck.' What does the story show?",
     "choices": [
      "Three of the orders simply got lost, by bad luck.",
      "Being in charge of a whole sale is just too hard for a boy.",
      "His careless way caused it, and he fixed it."
     ],
     "answer": "His careless way caused it, and he fixed it.",
     "proof": [
      "He wrote the orders on scraps of paper and lost three of them."
     ],
     "hint": "Was it something that happened to Yanky, or something he did? Find how he kept the orders."
    }
   }
  },
  {
   "from": "T-0008",
   "text": "Credit cards also have an interesting history. Cards are very popular. Millions of people carry one in their wallets. I will admit one thing. A card that is not paid in full costs a lot of interest. But the answer is simple: pay the whole bill every month, and the interest is zero. My brother has done this for four years and has never paid a cent of interest. A rule that simple can be taught in one afternoon.",
   "pic": "/pics/credit-card-chip.webp",
   "alt": "A blue plastic bank card with a gold chip, close up.",
   "ask": {
    "q": "Eli's claim: a credit card is a useful tool for a young man today. Which of his facts is true but proves nothing about that?",
    "choices": [
     "How many people carry a card",
     "Paying the whole bill means no interest",
     "His brother has never paid interest"
    ],
    "answer": "How many people carry a card",
    "proof": [
     "Millions of people carry one in their wallets.",
     "Cards are very popular."
    ],
    "hint": "Take each fact away, one at a time. Which one can go without making Eli's claim weaker?",
    "pickHint": "All three are true. Which one does not help a young man decide about a card today?",
    "slot": "hist",
    "label": "Does not belong",
    "icon": "what",
    "kind": "off topic",
    "twin": {
     "text": "Chaim writes that a bike is the best ride to yeshiva. Many boys in his class own a bike. A bike costs nothing to run, and the ride takes him only ten minutes.",
     "q": "Chaim's claim: a bike is the best ride to yeshiva. Which fact proves nothing about that?",
     "choices": [
      "How many boys own a bike",
      "A bike costs nothing to run",
      "His ride takes only ten minutes"
     ],
     "answer": "How many boys own a bike",
     "proof": [
      "Many boys in his class own a bike."
     ],
     "hint": "Take each fact away, one at a time. Which one can go without making Chaim's claim weaker?"
    }
   }
  },
  {
   "from": "T-0049",
   "text": "Dovid's backpack weighed a ton. Up the hill he huffed and puffed: step, step, stop. Step, step, stop. At the top, he dropped it with a thud and flopped onto the grass.",
   "pic": "/pics/blue-school-backpack.webp",
   "alt": "A blue school backpack full of pencils and supplies.",
   "ask": {
    "q": "His backpack weighed a ton. What does that stretch tell you?",
    "choices": [
     "It felt very, very heavy to him.",
     "He packed every book he owned that day.",
     "He was carrying it for a friend."
    ],
    "answer": "It felt very, very heavy to him.",
    "proof": [
     "he dropped it with a thud and flopped onto the grass."
    ],
    "pickHint": "Could a boy carry a real ton? Read what he did at the top.",
    "hint": "Tap what Dovid did at the top.",
    "slot": "ton",
    "icon": "what",
    "label": "weighed a ton:",
    "twin": {
     "text": "Ari had waited forever for the bus. He tapped his foot and checked his watch again and again. It was ten minutes late.",
     "q": "Ari waited forever. What does that stretch tell you?",
     "choices": [
      "The wait felt very long to him.",
      "He really waited for years and years.",
      "The bus came right on time."
     ],
     "answer": "The wait felt very long to him.",
     "proof": [
      "He tapped his foot and checked his watch again and again."
     ],
     "hint": "Could anyone wait forever? Read what Ari did while he stood there."
    }
   }
  }
 ]
}));
