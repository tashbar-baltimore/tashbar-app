/* v2/app/reading/t0050.js: Reading Grade 8, Review Room T-0050 (version 5) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0050.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0050.L08', game: { game: 'word-tower', skill: 'RDG.RR0050.L08' } }, {
 "id": "rd-t0050",
 "rr": "T-0050",
 "version": 5,
 "skill": "I can explain verbal irony, word play and allusion in a text, and what each one adds to its meaning and tone, with proof.",
 "builds": [
  "T-0049 READ.VOC.L08.01 Beyond Literal (Grade 7 step of this ladder: word choice and sound)",
  "T-0048 The Wind Whispered (Grade 6: a word's feeling and tone)",
  "READ.VOC.L08.05 Allusions (1.0, Grade 7)"
 ],
 "grade": "8",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/microphone-on-stand-warm-light.webp",
   "alt": "A microphone on a stand, with soft warm lights behind it.",
   "title": "Words that do two jobs",
   "say": "At graduation, Akiva gives his last speech as editor of The Beacon. Then you go back to a morning in the newsroom. Smart writers make words do two jobs. Find the irony, word play and words that point back.",
   "button": "Open the speech"
  },
  {
   "type": "tip",
   "say": "How to catch a word doing two jobs",
   "pic": "/pics/open-lined-notebook.webp",
   "alt": "An open notebook with lined pages and a pen on a wooden table.",
   "rows": [
    {
     "slot": "what",
     "say": "Look for a trick: words that mean the opposite, one word with two meanings, or a famous name or story."
    },
    {
     "slot": "glass",
     "say": "Name it. Verbal irony flips the meaning. A pun or word play doubles it. An allusion points to a famous story: ask what that story is known for."
    },
    {
     "slot": "who",
     "say": "Ask why the writer said it this way. A laugh? A sting? Words that point back to a story? A big idea in a few words? Prove it."
    },
    {
     "slot": "when",
     "say": "Writers also tease kindly, point back to an earlier line, or ask a question that answers itself. Ask the same thing: why say it this way?"
    }
   ],
   "button": "Show me"
  },
  {
   "type": "page",
   "title": "Quick review from Grade 7",
   "pic": "/pics/snowy-street-winter.webp",
   "alt": "A snowy street with houses and a car covered in snow.",
   "picAfter": true,
   "text": "Moshe had told his little brother a million times to close the front door. He sighed and got up again. The cold wind blew in once more.",
   "ask": {
    "q": "Moshe had told him a million times. What does that stretch tell you?",
    "choices": [
     "He had said it many times and was tired of it.",
     "He really said it a million times, all in that one day.",
     "He had never told his brother about the door."
    ],
    "answer": "He had said it many times and was tired of it.",
    "proof": [
     "He sighed and got up again."
    ],
    "pickHint": "Could anyone say something a million times? A stretch shows a feeling. Read what Moshe did next.",
    "hint": "Find what Moshe did with his breath, and with his feet.",
    "showWhy": "He sighed and got up again. A million times is a stretch on purpose: he had said it often and was tired of it.",
    "kind": "review: hyperbole, a stretch on purpose (Grade 7)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/umbrella-raindrops-closeup.webp",
   "alt": "Raindrops on top of an open umbrella.",
   "text": "Eli walked into the newsroom soaked, with no umbrella. “What lovely weather,” he said. Yoni held up the sports page. “Our little team beat the champions. It was a Dovid and Golyas game!” Benny grinned. “And the baker on the back page quit. He could not make enough dough.”",
   "say": "Watch me catch words that do two jobs.",
   "demo": [
    {
     "say": "He is soaked, and he says lovely. He means the opposite. That is verbal irony. It turns a bad moment into a joke.",
     "mark": "What lovely weather,"
    },
    {
     "say": "Dovid and Golyas is a famous story: a shepherd boy beat a giant. That is an allusion. Two names carry the whole story: a small team beat a big one.",
     "mark": "It was a Dovid and Golyas game!"
    },
    {
     "say": "Dough is what a baker makes bread from. Dough is also a slang word for money. Both meanings fit. That is a pun.",
     "mark": "He could not make enough dough."
    },
    {
     "say": "Each time I ask: what does it really say, and why say it this way? A smile, a sting, or a whole story in two words.",
     "mark": "lovely|Golyas|dough."
    }
   ]
  },
  {
   "type": "page",
   "pic": "/pics/w48-g8u1-opener.webp",
   "alt": "Two boys check a page proof with red pens beside stacks of a finished school newspaper.",
   "text": "The Last Edition\n\nA speech by Akiva Feldman, editor of The Beacon, at the eighth grade graduation.\n\nRabbi Rosen, Mr. Gross, our rebbeim, our parents, and my friends.\n\nThree years ago, five boys sat in a small room next to the library with one broken stapler and a question. Could a class of boys write a newspaper that people would actually read?\n\nWe did not know how. Our first issue had four spelling mistakes on the front page. Our second issue came out two weeks late. Our third issue had a headline about the wrong basketball team. Mr. Gross read every one of them, and every time, he said the same thing: \"Good. Now do it better.\"\n\nSo we did it better. Not all at once. One issue at a time.",
   "ask": {
    "q": "One issue at a time. Issue can mean one printing of a paper, or a problem. Which meaning fits?",
    "choices": [
     "Both: one paper at a time, and one problem at a time.",
     "Only a printing: it means one paper, and nothing more.",
     "Only a problem: they fixed one spelling mistake at a time."
    ],
    "answer": "Both: one paper at a time, and one problem at a time.",
    "proof": [
     "Our first issue had four spelling mistakes on the front page.",
     "Our second issue came out two weeks late.",
     "Our third issue had a headline about the wrong basketball team."
    ],
    "pickHint": "Read about their first issues. Were they papers? Did they have problems?",
    "hint": "Tap the line about their very first issue.",
    "slot": "issue",
    "fill": "paper and problem",
    "twin": {
     "text": "Our class worked hard on the bake sale. Every cake sold, and we raised four hundred dollars. Rabbi Stern said, “That was a sweet success.”",
     "pic": "/pics/lang-mech7-chesed-sale.webp",
     "alt": "Boys set out blankets, scarves, hats and boxes of rugelach while a boy tapes up a hand-drawn sign and their rebbe smiles.",
     "q": "Sweet success. Sweet can mean full of sugar, or very nice. Which meaning fits?",
     "choices": [
      "Both: there were sugary treats, and it went very well.",
      "Only sugar: the cakes were sweet, nothing more.",
      "Only nice: there was no food at the sale."
     ],
     "answer": "Both: there were sugary treats, and it went very well.",
     "proof": [
      "Every cake sold, and we raised four hundred dollars."
     ],
     "hint": "Read what was sold, and how much money they raised. Does each meaning fit?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/w48-g8u1-opener.webp",
   "alt": "Two boys check a page proof with red pens beside stacks of a finished school newspaper.",
   "text": "We learned that a story is not true because it is exciting. It is true because you checked it. We learned that a quote belongs to the person who said it, not to the reporter who wishes he had said it. We learned to listen to the other side, even when the other side was Eli, at a very late hour, arguing about a comma. We called those our short meetings.",
   "ask": {
    "q": "Akiva calls those late nights about one comma “our short meetings.” What does he really mean?",
    "choices": [
     "They were long. He says the opposite, with a smile.",
     "They were short, so the boys got home early.",
     "He wants shorter meetings for next year’s editors."
    ],
    "answer": "They were long. He says the opposite, with a smile.",
    "proof": [
     "even when the other side was Eli, at a very late hour, arguing about a comma.",
     "We called those our short meetings."
    ],
    "pickHint": "Is a meeting that runs to a very late hour short? Read when it happened, then what they called it.",
    "hint": "Tap when those nights happened. Then tap what Akiva called them.",
    "twin": {
     "text": "Mendel's alarm rang at five. He had slept three hours, and a huge pile of homework sat on his desk. “Wonderful,” he groaned. “My favorite way to start the day.”",
     "q": "Mendel says this is his favorite way to start the day. What does he really mean?",
     "choices": [
      "He hates it. He says the opposite of what he feels.",
      "He loves waking at five to do homework.",
      "He wants to start every day this way."
     ],
     "answer": "He hates it. He says the opposite of what he feels.",
     "proof": [
      "He had slept three hours, and a huge pile of homework sat on his desk."
     ],
     "hint": "Read how long he slept and what waits on his desk. Would anyone love that?"
    },
    "proofAll": true,
    "partNote": "Good. Now find what they called those nights."
   }
  },
  {
   "type": "page",
   "pic": "/pics/w48-closing-bow.webp",
   "alt": "A boy ties a red ribbon around a neat stack of finished newspaper pages.",
   "text": "And we learned something that no one taught us in a lesson. We learned that every person in this building has a story. The custodian who has fixed every broken desk for thirty years. The cook who knows which boys skip breakfast and saves them a roll. The first grader who lost his tooth in the lunchroom and wanted it on the front page. Each one of them mattered, and each one of them was worth a careful sentence.\n\nTonight, The Beacon prints its last edition with the five of us as its editors. Next year, new boys will sit in that room. They will make spelling mistakes. They will argue about commas. They will be late. And one day, if they keep going, they will be good.",
   "ask": {
    "q": "Why is The Last Edition a clever title for a graduation speech?",
    "choices": [
     "Their last paper, and also the end of their time at the school.",
     "The paper is closing forever, and no new boys will ever write it.",
     "It is the last copy of the paper left in the room."
    ],
    "answer": "Their last paper, and also the end of their time at the school.",
    "proof": [
     "with the five of us as its editors.",
     "Next year, new boys will sit in that room."
    ],
    "pickHint": "Read the line about tonight. Whose last edition is it? Will the paper go on?",
    "hint": "Tap whose last edition it is.",
    "slot": "edition",
    "fill": "paper and class",
    "twin": {
     "text": "The camp play was called Final Bow. It was the last night of the summer. After the play, the boys bowed, then packed their bags for home.",
     "q": "Why is Final Bow a clever name for the camp play?",
     "choices": [
      "It is the play’s last bow, and camp is ending too.",
      "It only means the boys bowed after the play.",
      "It means the play is the very first one of the summer."
     ],
     "answer": "It is the play’s last bow, and camp is ending too.",
     "proof": [
      "It was the last night of the summer."
     ],
     "hint": "Read when the play was. What else was ending that night?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/w48-g4u1-opener.webp",
   "alt": "Five younger boys around a kitchen table make a club newsletter with paper and pencils.",
   "text": "To them I want to say one thing. A newspaper is a promise. It is a promise to the reader that you looked carefully, that you were fair, and that you told the truth, even when the truth was not exciting.\n\nThat promise is not only for newspapers. It is a good promise for a whole life.",
   "ask": {
    "q": "Akiva starts with a newspaper's promise. Where does he take that idea in the end?",
    "choices": [
     "From newspapers to a whole way of living.",
     "From being fair to being exciting, like a good story.",
     "From the newspaper to the editors who wrote it."
    ],
    "answer": "From newspapers to a whole way of living.",
    "proof": [
     "It is a good promise for a whole life.",
     "That promise is not only for newspapers."
    ],
    "pickHint": "Read the last two lines. Is the promise only for reporters?",
    "hint": "Tap the line that takes the promise further.",
    "twin": {
     "text": "Zeidy fixed old clocks. He would say, “A clock must be wound every day, or it stops.” Then he winked. “Same with a good habit.”",
     "pic": "/pics/g3-clock-c2.webp",
     "alt": "An old clockmaker oils big brass gears and listens. Boys watch. By a round window, a boy holds up a black feather.",
     "q": "Zeidy starts with winding a clock. Where does he take that idea in the end?",
     "choices": [
      "From clocks to the habits people keep.",
      "From one clock to a whole shop of clocks.",
      "From good habits to bad ones."
     ],
     "answer": "From clocks to the habits people keep.",
     "proof": [
      "Same with a good habit."
     ],
     "hint": "Read what Zeidy says after he winks."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/w48-close-case.webp",
   "alt": "A boy finishes a short speech to his class, one hand open, while classmates listen.",
   "text": "So to my friends Eli, Gavriel, Yoni and Benny: thank you for three years of late nights and early mornings. To our parents: thank you for reading every issue, even the one with the wrong team.\n\nAnd to all of us, as we go on to the next chapter: do not just write the story. Check it. Be fair. Tell the truth.\n\nGood. Now do it better.",
   "ask": {
    "q": "Akiva ends with Mr. Gross's words: Good. Now do it better. What do they mean now?",
    "choices": [
     "Keep growing all your life, as the paper did.",
     "Mr. Gross thinks this speech was not good enough.",
     "Next year’s boys must fix the wrong team headline."
    ],
    "answer": "Keep growing all your life, as the paper did.",
    "proof": [
     "And to all of us, as we go on to the next chapter: do not just write the story."
    ],
    "pickHint": "Where did those words come first? Mr. Gross said them about each issue. Now read where the boys are going.",
    "hint": "Tap the line where he speaks to the whole room, not just the paper.",
    "slot": "better",
    "fill": "keep growing",
    "twin": {
     "text": "On the first day of camp, the counselor said, “Leave it better than you found it.” He meant the bunk. On the last day, he said it again as the boys left for home.",
     "q": "The counselor says it again on the last day. What does it mean now?",
     "choices": [
      "Make things better wherever you go.",
      "Clean up the bunk better next summer.",
      "The bunk was left messy this year."
     ],
     "answer": "Make things better wherever you go.",
     "proof": [
      "On the last day, he said it again as the boys left for home."
     ],
     "hint": "First it was about one place. Read where the boys are going now."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/read-lit-c68-proved-guessed-board.webp",
   "alt": "Boys in a newsroom at a whiteboard split into two halves, one boy holding a marker.",
   "text": "Proved and Guessed (a scene)\n\nNARRATOR: The closet, early morning. Akiva has drawn a line down the whiteboard. On the left it says PROVED. On the right it says GUESSED.\n\nAKIVA: (firm but friendly) Rule of the newsroom. Nothing goes on the left unless we saw it.\n\nELI: (groaning) You sound like my math teacher.\n\nAKIVA: (handing him the marker) Your math teacher is a wise man.",
   "ask": {
    "q": "Eli groans that Akiva sounds like his math teacher. Akiva answers that his math teacher is a wise man. What is Akiva doing?",
    "choices": [
     "Turning the complaint into praise, in a friendly way.",
     "Getting angry at Eli for groaning about the rule.",
     "Saying the rule is silly, like a math class."
    ],
    "answer": "Turning the complaint into praise, in a friendly way.",
    "proof": [
     "Your math teacher is a wise man."
    ],
    "pickHint": "Eli means it as a complaint. Does Akiva take it that way? Read how Akiva answers.",
    "hint": "Tap what Akiva says back to Eli.",
    "twin": {
     "text": "Shuey groaned, “You sound just like my grandfather.” Dov smiled and bowed. “Thank you. Your grandfather is a very smart man.”",
     "q": "What is Dov doing when he says thank you?",
     "choices": [
      "Taking a complaint as praise, with a smile.",
      "Getting upset with Shuey.",
      "Agreeing that he sounds old and boring."
     ],
     "answer": "Taking a complaint as praise, with a smile.",
     "proof": [
      "Dov smiled and bowed.",
      "Your grandfather is a very smart man."
     ],
     "hint": "Shuey groaned. Does Dov take it that way? Read what Dov does before he speaks."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/read-lit-c68-proved-guessed-board.webp",
   "alt": "Boys in a newsroom at a whiteboard split into two halves, one boy holding a marker.",
   "text": "ELI: (writing fast, excited) Someone stole the files! Someone has a second key! Someone is hiding the yeshiva's history!\n\nAKIVA: (calmly) Stole is a strong word. Maybe someone borrowed them.\n\nELI: (throwing up his hands) Who borrows a whole drawer?\n\nAKIVA: I don't know yet. That is why it is on the right side.",
   "ask": {
    "q": "Eli asks, Who borrows a whole drawer? What does he really mean?",
    "choices": [
     "Nobody borrows that much. He is sure it was stolen.",
     "He agrees with Akiva that the files were only borrowed.",
     "He wants Akiva to name the boy who borrowed the drawer."
    ],
    "answer": "Nobody borrows that much. He is sure it was stolen.",
    "proof": [
     "Someone stole the files!"
    ],
    "pickHint": "Is he asking a real question? Read what Eli wrote first.",
    "hint": "Tap what Eli wrote on the board first.",
    "twin": {
     "text": "“Who leaves a whole pizza on the bus?” Mendy laughed. “Somebody wanted it gone. That pizza was dropped on purpose.”",
     "pic": "/pics/cheese-pizza-basil.webp",
     "alt": "A round pizza with tomato sauce, cheese and green basil leaves",
     "q": "Mendy asks, Who leaves a whole pizza on the bus? What does he really mean?",
     "choices": [
      "Nobody forgets that much. He is sure it was meant.",
      "He wants to find out who to give the pizza back to.",
      "He thinks someone just forgot it."
     ],
     "answer": "Nobody forgets that much. He is sure it was meant.",
     "proof": [
      "Somebody wanted it gone.",
      "That pizza was dropped on purpose."
     ],
     "hint": "Is it a real question? Read what Mendy says right after."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/read-lit-c68-archive-plan.webp",
   "alt": "A plan of a dusty archive room seen from above, with a clean path worn from the door to the drawers.",
   "text": "GAVRIEL: (quietly, looking at his camera) The dust on the path is thin. But it is not gone.\n\nELI: (impatient) So?\n\nGAVRIEL: (slowly, choosing each word) So someone has been walking there for a while. Weeks, maybe. Again and again.\n\nAKIVA: (pausing, marker in the air) Can we prove it?\n\nGAVRIEL: (honestly) Not yet. It is what the dust tells me. It is not a fact."
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/w48-close-case.webp",
   "alt": "A boy finishes a short speech to his class, one hand open, while classmates listen.",
   "q": "Why does Akiva end with Good. Now do it better? Say it with proof.",
   "answers": [
    {
     "t": "He turns Mr. Gross’s words into advice for life",
     "ok": true
    },
    {
     "t": "He thinks his speech was not good enough",
     "why": "He just thanked everyone warmly. He is not unhappy with the speech."
    },
    {
     "t": "He wants next year’s editors to fix their spelling",
     "why": "He speaks to all of us, going on to the next chapter, not only to new editors."
    }
   ],
   "proofs": [
    {
     "t": "And to all of us, as we go on to the next chapter: do not just write the story.",
     "ok": true,
     "why": "The next chapter is the rest of their lives, not the paper."
    },
    {
     "t": "Our second issue came out two weeks late.",
     "why": "That shows an early mistake, not what the last words mean."
    },
    {
     "t": "To our parents: thank you for reading every issue, even the one with the wrong team.",
     "why": "That thanks the parents. It does not tell what the last words mean."
    }
   ]
  },
  {
   "type": "solved",
   "say": "You caught every word doing two jobs, and what each one adds!",
   "stamp": "Two jobs found!",
   "pic": "/pics/w48-g6u1-opener.webp",
   "alt": "Five boys around a newsroom table covered in papers and photos, talking."
  },
  {
   "type": "case",
   "title": "New story: The class page",
   "pic": "/pics/core-c45-p-sukkah.webp",
   "alt": "At night, a boy holds up a sukkah wall while his father drills it in place by lantern light.",
   "text": "The class page said: “Long after dark, Mendy and his father kept building their sukkah until the last board was up. Every other family on the street had stopped for the night. Rebbi called Mendy a real Noach.” Under it, Eli added a joke: “Why was the math book sad? It had too many problems.”",
   "asks": [
    {
     "q": "A real Noach. What does that tell you about Mendy?",
     "choices": [
      "He kept building, even when everyone else stopped.",
      "His real name is Noach.",
      "He built a boat to get ready for a flood."
     ],
     "answer": "He kept building, even when everyone else stopped.",
     "proof": [
      [
       "Long after dark, Mendy and his father kept building their sukkah until the last board was up."
      ],
      [
       "Every other family on the street had stopped for the night."
      ]
     ],
     "pickHint": "What is Noach known for? He kept building the teivah for years. Read what Mendy did, and what the other families did.",
     "hint": "Tap what Mendy did. Then tap what the other families did.",
     "slot": "allusion",
     "icon": "what",
     "label": "Noach:",
     "twin": {
      "text": "Shimmy gave his last candy to the new boy, then his snack, then his spot in line. “He’s a real Avraham Avinu,” Rebbi said with a smile.",
      "pic": "/pics/g7-lit-new-boy-seat.webp",
      "alt": "In a sunny classroom, a boy keeps his hand on the empty chair beside him and smiles at a shy new boy in the doorway.",
      "q": "A real Avraham Avinu. What does that tell you about Shimmy?",
      "choices": [
       "He is kind and loves to give to others.",
       "His name is Avraham.",
       "He wants the new boy to leave."
      ],
      "answer": "He is kind and loves to give to others.",
      "proof": [
       "Shimmy gave his last candy to the new boy, then his snack, then his spot in line."
      ],
      "hint": "What is Avraham Avinu known for? Read what Shimmy did."
     },
     "proofAll": true,
     "partNote": "Good. Now find what the other families did."
    },
    {
     "q": "Why is the math book joke a pun?",
     "choices": [
      "Problems means math questions, and also troubles.",
      "Problems only means math questions, so it is no pun.",
      "Problems means Mendy’s trouble building the sukkah."
     ],
     "answer": "Problems means math questions, and also troubles.",
     "proof": [
      "It had too many problems."
     ],
     "pickHint": "What is inside a math book? What makes someone sad? One word does both.",
     "hint": "Tap the line with the answer to the joke.",
     "slot": "pun",
     "icon": "glass",
     "label": "pun:",
     "twin": {
      "text": "Yanky told a joke at the Chanukah party: “Why did the baker quit making donuts? He got tired of the hole business.” Everyone groaned and laughed.",
      "q": "Why is the donut joke a pun?",
      "choices": [
       "Hole sounds like whole, so it means the middle and his entire job.",
       "Hole only means the donut’s middle, so the joke is not a pun at all.",
       "Whole means the baker made one whole donut, and then he quit."
      ],
      "answer": "Hole sounds like whole, so it means the middle and his entire job.",
      "proof": [
       "He got tired of the hole business."
      ],
      "hint": "Say the word aloud. What other word sounds the same? Does it fit too?"
     }
    }
   ],
   "picAfter": true,
   "more": [
    {
     "text": "The class page said: “After the siyum, Pinny carried the heavy shul bench to the back by himself. Four boys together had not even been able to lift one end. He is a real Shimshon.” Under it, Dovi added a joke: “Why did the cookie go to the doctor? It was feeling crummy.”",
     "pic": "/pics/old-shul-interior-wooden-benches.webp",
     "alt": "Inside an old shul: rows of wooden benches and white pillars.",
     "asks": [
      {
       "q": "A real Shimshon. What does that tell you?",
       "choices": [
        "Pinny is very strong.",
        "Pinny's real name is Shimshon.",
        "Pinny is too weak to lift a bench."
       ],
       "answer": "Pinny is very strong.",
       "proof": [
        [
         "After the siyum, Pinny carried the heavy shul bench to the back by himself."
        ],
        [
         "Four boys together had not even been able to lift one end."
        ]
       ],
       "pickHint": "What is Shimshon known for? Read what Pinny did, and what four boys could not do.",
       "hint": "Tap what Pinny did. Then tap what the four boys could not do.",
       "partNote": "Good. Now find what the four boys could not do.",
       "slot": "allusion",
       "icon": "what",
       "label": "Shimshon:",
       "proofAll": true
      },
      {
       "q": "Why is the cookie joke a pun?",
       "choices": [
        "Crummy means full of crumbs, and also feeling sick.",
        "Crummy only means full of crumbs, so it is no pun.",
        "Crummy means the cookie was baked too long."
       ],
       "answer": "Crummy means full of crumbs, and also feeling sick.",
       "proof": [
        "It was feeling crummy."
       ],
       "pickHint": "What falls off a cookie? How does a sick person feel? One word does both.",
       "hint": "Tap the line with the answer to the joke.",
       "slot": "pun",
       "icon": "glass",
       "label": "pun:"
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
   "pic": "/pics/lang-use-bus-chat.webp",
   "alt": "Two boys in kippahs chat on a yellow school bus.",
   "picAfter": true,
   "text": "After the bus broke down on the highway, Yoni smiled at the long line of cars. “Great start to the trip,” he said. “We are in a real jam.” Rebbi waited calmly for two hours and never once complained. “He is a real Hillel,” Shmuel whispered.",
   "asks": [
    {
     "q": "Great start to the trip. What does Yoni really mean?",
     "choices": [
      "The trip is starting badly.",
      "The trip is starting well.",
      "He loves waiting on long highways."
     ],
     "answer": "The trip is starting badly.",
     "proof": [
      "After the bus broke down on the highway,"
     ],
     "slot": "irony",
     "icon": "what",
     "label": "great start:"
    },
    {
     "q": "A real Hillel. What does it say about Rebbi?",
     "choices": [
      "He stayed very calm and patient.",
      "Rebbi’s first name is really Hillel.",
      "He was happy the bus broke down."
     ],
     "answer": "He stayed very calm and patient.",
     "proof": [
      "Rebbi waited calmly for two hours and never once complained."
     ],
     "slot": "hillel",
     "icon": "glass",
     "label": "Hillel:"
    },
    {
     "q": "We are in a real jam. Why is that word play?",
     "choices": [
      "Jam means a line of cars, and also a hard spot.",
      "Jam only means the long line of cars, nothing more.",
      "Jam means Yoni is happy about the trip."
     ],
     "answer": "Jam means a line of cars, and also a hard spot.",
     "proof": [
      "“We are in a real jam.”"
     ],
     "slot": "jam",
     "icon": "what",
     "label": "a jam:"
    },
    {
     "q": "Why does Yoni make a joke instead of just saying it is a bad start?",
     "choices": [
      "A joke lets him stay cheerful about a bad start.",
      "He is truly happy about the trip.",
      "He is making fun of Rebbi for waiting."
     ],
     "answer": "A joke lets him stay cheerful about a bad start.",
     "proof": [
      "Yoni smiled at the long line of cars."
     ],
     "slot": "why",
     "icon": "who",
     "label": "why joke:"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can explain irony, word play and allusion, and what each one adds!",
   "pic": "/pics/w48-beacon-cast.webp",
   "alt": "Five older boys stand together in their school newsroom with a clipboard, a camera, a notebook and a book."
  }
 ],
 "next": [
  {
   "text": "Benny spilled a whole bottle of ink across the front page. Eli looked at the mess. “Well,” he said, “that is one way to make a splash.” Akiva sighed. “Perfect. Just perfect.”",
   "pic": "/pics/kabc-pic-ink.webp",
   "alt": "A glass bottle of blue ink with a black cap.",
   "asks": [
    {
     "q": "One way to make a splash. Why is that word play?",
     "choices": [
      "Splash means a spill, and also getting lots of attention.",
      "Ink cannot splash.",
      "Eli means the paper is clean."
     ],
     "answer": "Splash means a spill, and also getting lots of attention.",
     "proof": [
      "Benny spilled a whole bottle of ink across the front page.",
      "“Well,” he said, “that is one way to make a splash.”"
     ],
     "slot": "splash",
     "icon": "what",
     "label": "a splash:"
    },
    {
     "q": "Perfect. Just perfect. What does Akiva really mean?",
     "choices": [
      "It is a mess.",
      "The page looks perfect.",
      "He is truly glad about the splash."
     ],
     "answer": "It is a mess.",
     "proof": [
      "Akiva sighed.",
      "Benny spilled a whole bottle of ink across the front page."
     ],
     "slot": "perfect",
     "icon": "glass",
     "label": "just perfect:"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0043",
   "text": "From “The Summer Fear: What Polio Did,” an article.\n\nPolio is caused by a tiny germ, a virus, that spreads from person to person. Most people who caught it never knew they had it. Some felt sick for a few days, with a fever and an upset stomach, and then got better. But in a small number of cases, the virus attacked the nerves in the spine that tell the muscles to move.\n\nDoctors could not predict who would be hurt. Two brothers could catch the virus in the same week. One might have a mild fever, while the other might never walk again.\n\nIn 1916, a terrible epidemic struck the northeastern United States. New York City was hit the hardest. Across the whole country, about 27,000 people became sick, and about 6,000 died. Most of them were young children. Families who could afford it fled the city.",
   "pic": "/pics/core-c45-b4-ch3-microfilm.webp",
   "alt": "Boys of the crew crowd around an old microfilm reader in a library while a father points at the screen.",
   "ask": {
    "q": "Claim to check: “Polio always crippled the people who caught it.” What does the article show?",
    "choices": [
     "Not backed: only a few ended up paralyzed.",
     "Backed: it attacked the nerves in the spine.",
     "Partly backed: two brothers could catch it."
    ],
    "answer": "Not backed: only a few ended up paralyzed.",
    "proof": [
     "Most people who caught it never knew they had it.",
     "Some felt sick for a few days, with a fever and an upset stomach, and then got better.",
     "But in a small number of cases, the virus attacked the nerves in the spine that tell the muscles to move.",
     "One might have a mild fever, while the other might never walk again."
    ],
    "pickHint": "Watch the big word “always.” Does the article say it happened to everyone?",
    "hint": "Find what happened in most cases.",
    "showWhy": "Only a small number were paralyzed. Most never knew they had it. One word, “always,” makes the claim false.",
    "slot": "always",
    "label": "Always crippled?",
    "icon": "when",
    "kind": "check a claim with a big word",
    "twin": {
     "text": "From an article about lightning: Lightning strikes the earth about 100 times every second. Most people who are struck by lightning live through it. Many have burns or trouble hearing for a while, and then they heal. A small number are hurt for the rest of their lives.",
     "q": "Claim to check: “A lightning strike always kills.” What does the article show?",
     "choices": [
      "Backed: lightning hits about 100 times a second.",
      "Not backed: most who are hit survive it.",
      "Partly backed: some are hurt for life."
     ],
     "answer": "Not backed: most who are hit survive it.",
     "proof": [
      "Most people who are struck by lightning live through it.",
      "Many have burns or trouble hearing for a while, and then they heal."
     ],
     "hint": "Watch the big word “always.” Does the article say that everyone dies?",
     "pic": "/pics/lightning.webp",
     "alt": "Bright lightning bolts flashing from a dark cloud at night"
    }
   }
  },
  {
   "from": "T-0036",
   "text": "# From Barter to Coins\n\nImagine you have a basket of apples and you need a pair of shoes. Long ago, before money, you would have to find a shoemaker who wanted apples. If the shoemaker wanted wool instead, you were stuck. Trading one thing straight for another is called barter, and for thousands of years it was how people got what they needed.\n\n# How a Bank Lends\n\nWhen a family puts money in a bank, where does the money go? Many people picture a giant vault, with every family's dollars stacked on their own shelf. That picture is wrong. Most of the money in a bank is not sitting in the bank at all. It has been lent to other people.",
   "pic": "/pics/apple-barrels-orchard.webp",
   "alt": "Wooden barrels full of red apples in an apple orchard.",
   "ask": {
    "q": "How does From Barter to Coins begin?",
    "choices": [
     "It gives the date the first coins were made.",
     "It puts you inside a problem from the past.",
     "It gives the long history of banks and loans."
    ],
    "answer": "It puts you inside a problem from the past.",
    "proof": [
     "Imagine you have a basket of apples and you need a pair of shoes.",
     "Long ago, before money, you would have to find a shoemaker who wanted apples."
    ],
    "pickHint": "Who is the you in the first sentence? Where does the author send you?",
    "hint": "Who is the reader asked to be, and when?",
    "showWhy": "It begins: Imagine you. You stand with apples, needing shoes, long ago. The problem of barter becomes your problem.",
    "slot": "t1",
    "label": "Text 1:",
    "icon": "where",
    "kind": "how an opening is built (trap: the other text's build)",
    "twin": {
     "text": "Picture yourself in a cold castle, a thousand years ago. There is no heater. The only warmth comes from one smoky fire.",
     "q": "How does this text begin?",
     "choices": [
      "It puts you inside a scene from the past.",
      "It asks a question and answers it.",
      "It describes the smoky fire first, before anything else."
     ],
     "answer": "It puts you inside a scene from the past.",
     "proof": [
      "Picture yourself in a cold castle, a thousand years ago."
     ],
     "hint": "Who does the first sentence talk to? Where does it send him?"
    }
   }
  },
  {
   "from": "T-0029",
   "text": "Yaakov hid the birthday present, a new pair of tefillin straps, in the hall closet behind the winter coats. He told no one, not even his little brother.\n\nThat evening his father came home shivering. \"Freezing out there,\" he said. \"I'd better find my heavy coat.\" He opened the hall closet.\n\nFrom the kitchen, Yaakov heard the hinge creak, dropped his fork, and ran. He threw himself in front of the coats. \"Wait! Tatty! I'll get it for you!\"\n\nTatty blinked. \"Get what? It is only a coat.\" He shrugged. \"Never mind. I'll find a sweater.\"\n\nHe walked off down the hall, humming. Yaakov slumped against the coats and let out a long breath.",
   "pic": "/pics/coats-on-hangers-rail.webp",
   "alt": "Winter coats hang close together on wooden hangers.",
   "ask": {
    "q": "What does the reader know that Tatty does not, when he opens the door?",
    "choices": [
     "A secret gift is hidden in that closet.",
     "His heavy coat is missing from the closet.",
     "Yaakov forgot something of his own in the closet."
    ],
    "answer": "A secret gift is hidden in that closet.",
    "proof": [
     "Yaakov hid the birthday present, a new pair of tefillin straps, in the hall closet behind the winter coats."
    ],
    "hint": "Go back to the first sentence. What did Yaakov do that no one saw?",
    "pickHint": "What is behind the coats?",
    "slot": "know",
    "twin": {
     "text": "Dani hid the model plane he built for his uncle under his bed. That night, his uncle came to say good night. \"I dropped my pen,\" he said, and bent down to look under the bed.",
     "q": "What does the reader know that the uncle does not?",
     "choices": [
      "A surprise for him is right there",
      "Dani took his uncle's pen",
      "The bed is broken underneath"
     ],
     "answer": "A surprise for him is right there",
     "proof": [
      "Dani hid the model plane he built for his uncle under his bed."
     ],
     "hint": "Go back to the first sentence. What did Dani do that no one saw?"
    }
   }
  }
 ]
}));
