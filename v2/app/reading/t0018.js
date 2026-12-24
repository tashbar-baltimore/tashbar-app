/* v2/app/reading/t0018.js: Reading Grade 4, Review Room T-0018 (version 7) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0018.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0018.L04', game: { game: 'word-tower', skill: 'RDG.RR0018.L04' } }, {
 "id": "rd-t0018",
 "rr": "T-0018",
 "version": 7,
 "skill": "I can describe a character in depth: what he does, says and thinks, what kind of person that shows, and I can prove it with the story's words.",
 "builds": [
  "G3 T-0017 READ.LIT.L04.04 Why They Act (traits, motives, feelings)",
  "Strand 1, Prove it with the text (pick and prove)"
 ],
 "grade": "4",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/core-c45-b1-ch1-silverbox.webp",
   "alt": "Rabbi Feldman holds an open silver box with a yellow esrog on a white cloth. Boys in kippot crowd close; one looks through a magnifying glass.",
   "title": "Inside the Silver Box",
   "say": "Read chapter one of The Missing Esrog. Find out what kind of boy Yehuda is. The story does not say it. What he does shows it.",
   "button": "Open the chapter"
  },
  {
   "type": "tip",
   "say": "How to describe a character",
   "rows": [
    {
     "slot": "what",
     "say": "Find what he DOES, SAYS or THINKS."
    },
    {
     "slot": "who",
     "say": "Ask: what kind of boy does that? Name the trait: careful, eager, honest, patient."
    },
    {
     "slot": "when",
     "say": "Careful: a feeling (embarrassed, excited) comes and goes. A trait is what he is like most of the time."
    },
    {
     "slot": "glass",
     "say": "Prove it: tap the story's words."
    }
   ],
   "button": "Show me",
   "pic": "/pics/t2c-fingerprint-on-glass.webp",
   "alt": "A fingerprint left on a misty glass."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 3",
   "pic": "/pics/muddy-leather-work-boots.webp",
   "alt": "A pair of muddy leather work boots.",
   "picAfter": true,
   "text": "After Maariv, the shoe rack in the shul hall was a mess. Pinny stayed behind and lined up every pair. When the men came out, they found their shoes fast.",
   "ask": {
    "q": "What does Pinny's action make happen?",
    "choices": [
     "The men find their shoes quickly",
     "The men leave the shoes in a mess",
     "The men line up the shoes themselves"
    ],
    "answer": "The men find their shoes quickly",
    "proof": [
     "When the men came out, they found their shoes fast."
    ],
    "pickHint": "First find what Pinny does. Then ask what happens next because of it.",
    "hint": "Find what Pinny does, then find what happens when the men come out.",
    "showWhy": "Pinny lined up every pair, so the men found their shoes fast. The mess came before he fixed it.",
    "kind": "review: what a character's action makes happen (Grade 3)"
   }
  },
  {
   "type": "watch",
   "pic": "/pics/core-c45-p-gadget.webp",
   "alt": "In a basement workshop, a boy in a kippah holds up a homemade gadget with a little fan while his friends lean in, smiling.",
   "text": "Two days before Sukkos, the radio said a big wind was coming. Most of the boys forgot about it by supper. Not Eli.\n\n\"The rebbe's sukkah has thin walls,\" he thought. \"If the wind comes at night, nobody will know.\"\n\nThat night he went down to the basement. He built an alarm out of a toy fan, a buzzer and a battery. When the fan spins fast, the buzzer goes off.\n\nThe next morning he was yawning. \"Now we can hold the walls before they fall,\" he said.",
   "say": "Watch me describe a character.",
   "demo": [
    {
     "say": "First, what does Eli THINK? He worries about the rebbe's sukkah.",
     "mark": "The rebbe's sukkah has thin walls"
    },
    {
     "say": "What does he DO? He builds an alarm, that same night.",
     "mark": "He built an alarm out of a toy fan, a buzzer and a battery."
    },
    {
     "say": "What kind of boy thinks ahead about what others need? A thoughtful boy. That is a trait.",
     "mark": "The rebbe's sukkah has thin walls|He built an alarm out of a toy fan, a buzzer and a battery."
    },
    {
     "say": "He is yawning. Is 'tired' his trait? No. Tired is only how he feels this morning. It comes and goes.",
     "mark": "he was yawning.",
     "no": true
    }
   ],
   "fill": {
    "slot": "demo",
    "with": "Wind Alarm"
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b1-ch1-silverbox.webp",
   "alt": "Rabbi Feldman holds an open silver box with a yellow esrog on a white cloth. Boys in kippot crowd close; one looks through a magnifying glass.",
   "text": "On Monday morning, Rabbi Feldman walked into the classroom with a silver box in his hands. He held it the way you hold a full cup of hot tea. Slowly. Carefully. With both hands.\n\n\"Boys,\" he said, \"please clear your desks.\"",
   "ask": {
    "q": "How does Rabbi Feldman feel about what is in the box?",
    "choices": [
     "He thinks it is precious and must not be hurt",
     "He is afraid he will drop it and break it",
     "He thinks it is hot, like a cup of tea"
    ],
    "answer": "He thinks it is precious and must not be hurt",
    "proof": [
     "Slowly. Carefully. With both hands.",
     "He held it the way you hold a full cup of hot tea."
    ],
    "pickHint": "How do you carry something you must not spill?",
    "hint": "Find how he holds the box: three short sentences.",
    "twin": {
     "text": "Abba carried the old sefer from the car to the house. He walked slowly and held it close to his chest. He did not let anyone else take it.",
     "q": "How does Abba feel about the sefer?",
     "choices": [
      "It is dear to him, and he guards it",
      "It is too heavy for anyone else to carry",
      "He wants to leave it in the car"
     ],
     "answer": "It is dear to him, and he guards it",
     "proof": [
      "He walked slowly and held it close to his chest.",
      "He did not let anyone else take it."
     ],
     "hint": "Look at how Abba carries it. What does careful carrying tell you about how he feels?"
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/t2c-yellow-esrog-dark.webp",
   "alt": "A bright yellow esrog with a small stem, on a dark background.",
   "text": "Twenty-two desks went quiet. Even Tzvi Hirsch Gold closed his mouth.\n\nThe rebbe set the box down and lifted the lid. Inside, on a soft white cloth, lay an esrog. It was bright yellow, like sunshine on a Shabbos afternoon. A tiny brown stem stood up at the top, straight as a soldier.",
   "ask": {
    "q": "What can you tell about Tzvi Hirsch from one small word?",
    "choices": [
     "He usually talks a lot",
     "He is usually the quietest boy",
     "He is quiet only because the whole class is quiet"
    ],
    "answer": "He usually talks a lot",
    "proof": [
     "Even Tzvi Hirsch Gold closed his mouth."
    ],
    "pickHint": "Why does the story say EVEN Tzvi Hirsch? What is he usually doing with his mouth?",
    "hint": "Find the sentence with the word 'Even'.",
    "twin": {
     "text": "When the menahel walked in, the room went silent. Even Shloime stopped tapping his pencil.",
     "q": "What can you tell about Shloime from one small word?",
     "choices": [
      "He is usually busy and noisy",
      "He never taps his pencil",
      "He is quiet only because the whole room is quiet"
     ],
     "answer": "He is usually busy and noisy",
     "proof": [
      "Even Shloime stopped tapping his pencil."
     ],
     "hint": "Why does the story say EVEN Shloime? What is he usually doing?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-cast-dovid.webp",
   "alt": "Dovid Lerner, a smiling boy in a kippah and a green sweater vest, holding a screwdriver.",
   "text": "\"Whoa!\" whispered Dovid Lerner. He leaned so far forward that his chair tipped, and Avrumi had to grab it before it fell.\n\n\"Is it real?\" asked Binyamin.\n\n\"It is very real,\" said Rabbi Feldman. \"A friend of mine picked it from his own tree in Eretz Yisrael. Today we will learn how to check an esrog. Is it hadar? Is it beautiful enough for the mitzvah?\"",
   "ask": {
    "q": "What kind of boy is Dovid?",
    "choices": [
     "Eager: he wants to see new things up close",
     "Lazy: he does not care about the esrog",
     "Clumsy: he tips chairs over in every class"
    ],
    "answer": "Eager: he wants to see new things up close",
    "proof": [
     "leaned so far forward that his chair tipped"
    ],
    "pickHint": "What does Dovid do with his body when he sees the esrog?",
    "hint": "Find what happens to Dovid's chair, and why.",
    "twin": {
     "text": "When the new globe came in, Ari ran to the front. He spun it, and he asked where Yerushalayim was, and how far it was from Baltimore.",
     "q": "What kind of boy is Ari?",
     "choices": [
      "Curious: he wants to learn about new things",
      "Bored: he does not care about the new globe at all",
      "Rough: he spins things to break them"
     ],
     "answer": "Curious: he wants to learn about new things",
     "proof": [
      "When the new globe came in, Ari ran to the front.",
      "He spun it, and he asked where Yerushalayim was, and how far it was from Baltimore."
     ],
     "hint": "Look at what Ari does and asks when he sees something new."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/magnifying-glass-wooden-handle.webp",
   "alt": "A magnifying glass with a wooden handle.",
   "text": "He passed around a magnifying glass. One by one, the boys came up to look. Nobody was allowed to touch.\n\n\"Look with your eyes,\" said the rebbe, \"not with your fingers!\"\n\nYehuda Benaim looked for a long time. He noticed that the esrog was wider at the bottom, like a pear. He noticed a tiny scratch on the silver lid. He noticed that the cloth smelled sweet and sharp, like lemons.",
   "ask": {
    "q": "What does Yehuda DO when it is his turn?",
    "choices": [
     "He studies it closely and slowly",
     "He touches the esrog to feel it",
     "He takes a quick look and sits down"
    ],
    "answer": "He studies it closely and slowly",
    "proof": [
     "looked for a long time",
     "He noticed a tiny scratch on the silver lid.",
     "He noticed that the esrog was wider at the bottom, like a pear.",
     "He noticed that the cloth smelled sweet and sharp, like lemons."
    ],
    "pickHint": "Read what Yehuda does with the magnifying glass. Is it quick?",
    "hint": "Find how long he looks, or one tiny thing he notices.",
    "slot": "does",
    "fill": "Looks long, notices tiny things",
    "twin": {
     "text": "When it was Meir's turn at the microscope, he did not rush. He turned the knob a little at a time. He saw tiny green dots inside the leaf, and he drew each one.",
     "q": "What does Meir DO when it is his turn?",
     "choices": [
      "He takes his time and studies the details",
      "He takes one fast look and passes it to the next boy",
      "He turns the knob as fast as he can"
     ],
     "answer": "He takes his time and studies the details",
     "proof": [
      "He turned the knob a little at a time.",
      "He saw tiny green dots inside the leaf, and he drew each one."
     ],
     "hint": "Is Meir quick or slow? Find what he does, and what he sees."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-cast-yehuda.webp",
   "alt": "Yehuda Benaim, a boy in a kippah and a green sweater vest, holding a blue notebook and a pencil.",
   "text": "He wrote all of it in the small blue notebook he kept in his pocket. Yehuda always wrote things down. You never knew which small thing would turn out to matter.",
   "ask": {
    "q": "So what is Yehuda like, most of the time?",
    "choices": [
     "Careful: he keeps track of details",
     "Forgetful: he loses track of small things",
     "Quiet: he writes instead of talking"
    ],
    "answer": "Careful: he keeps track of details",
    "proof": [
     "Yehuda always wrote things down.",
     "You never knew which small thing would turn out to matter."
    ],
    "pickHint": "Look for the word 'always'. A trait is what he is like most of the time.",
    "hint": "Find what he always does, and what he thinks about small things.",
    "proofAll": true,
    "partNote": "That is what he does. Now find what he thinks: why does he write it all down?",
    "slot": "trait",
    "fill": "Careful with details",
    "twin": {
     "text": "Yitzy always checks his tzitzis before he goes out. He looks at every string, one by one. A torn string can change everything, he says.",
     "q": "So what is Yitzy like, most of the time?",
     "choices": [
      "Careful: he checks the little things",
      "Rushed: he runs out the door",
      "Forgetful: he often forgets to put on his tzitzis"
     ],
     "answer": "Careful: he checks the little things",
     "proof": [
      "Yitzy always checks his tzitzis before he goes out.",
      "He looks at every string, one by one."
     ],
     "hint": "Look for what he does every time. A trait is what he is like most of the time."
    }
   },
   "picAfter": true
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b1-ch1-silverbox.webp",
   "alt": "Rabbi Feldman holds an open silver box with a yellow esrog on a white cloth. Boys in kippot crowd close; one looks through a magnifying glass.",
   "text": "\"Nu, Yehuda,\" said Rabbi Feldman with a smile, \"are you going to buy it?\"\n\nThe whole class laughed. Yehuda's ears turned hot, and he hurried back to his seat.",
   "ask": {
    "q": "Yehuda's ears turn hot. What does that show?",
    "choices": [
     "How he feels right now: embarrassed",
     "His trait: he is a shy boy all the time",
     "He is hurt that the rebbe made fun of him"
    ],
    "answer": "How he feels right now: embarrassed",
    "proof": [
     "Yehuda's ears turned hot"
    ],
    "pickHint": "Will his ears be hot tomorrow too? A feeling comes and goes.",
    "hint": "Find what happens to his ears when the class laughs.",
    "slot": "feel",
    "fill": "Embarrassed (now)",
    "twin": {
     "text": "Rebbi read Chezky's answer out loud, and it was wrong. Chezky's face turned pink, and he looked down at his desk. By lunch he was laughing with his friends again.",
     "q": "Chezky's face turns pink. What does that show?",
     "choices": [
      "How he feels then: embarrassed",
      "His trait: he is shy all the time",
      "He is hurt that his rebbe read his answer"
     ],
     "answer": "How he feels then: embarrassed",
     "proof": [
      "Chezky's face turned pink, and he looked down at his desk."
     ],
     "hint": "Does it last? Check how Chezky is by lunch. A feeling comes and goes."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/core-c45-b1-ch1-empty.webp",
   "alt": "After recess, the silver box on the desk is open and empty.",
   "text": "Then the bell rang for recess. The boys grabbed their jackets and ran for the door. Not one of them guessed that when they came back, the silver box would be empty.",
   "ask": {
    "q": "The chapter ends here. What is about to go wrong?",
    "choices": [
     "The esrog will be gone when the boys come back",
     "The boys will grab their jackets and not come back after recess",
     "The rebbe will take the esrog with him at recess"
    ],
    "answer": "The esrog will be gone when the boys come back",
    "proof": [
     "the silver box would be empty"
    ],
    "pickHint": "Read the last sentence slowly. What will the boys find?",
    "hint": "Find what the boys will find when they come back.",
    "twin": {
     "text": "Chaim set the cake on the low table and went to answer the phone. The puppy sat right next to the table, sniffing. Nobody guessed what the cake would look like in five minutes.",
     "q": "What is about to go wrong?",
     "choices": [
      "The puppy will get into the cake",
      "Chaim will drop the phone",
      "The cake will burn because it is still in the oven"
     ],
     "answer": "The puppy will get into the cake",
     "proof": [
      "The puppy sat right next to the table, sniffing."
     ],
     "hint": "Read the end slowly. Who is left alone with the cake?"
    }
   },
   "picAfter": true
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/core-c45-cast-yehuda.webp",
   "alt": "Yehuda Benaim, a boy in a kippah and a green sweater vest, holding a blue notebook and a pencil.",
   "q": "What kind of boy is Yehuda? Say it with proof.",
   "answers": [
    {
     "t": "Careful: he keeps track of details",
     "ok": true
    },
    {
     "t": "Embarrassed: his ears turn hot",
     "why": "That is a feeling for one moment, not what he is like most of the time."
    },
    {
     "t": "Eager: his chair tips over",
     "why": "That was Dovid, not Yehuda."
    }
   ],
   "proofs": [
    {
     "t": "Yehuda always wrote things down.",
     "ok": true,
     "why": "Always: that is what he is like most of the time."
    },
    {
     "t": "Yehuda's ears turned hot, and he hurried back to his seat.",
     "why": "A feeling that comes and goes."
    },
    {
     "t": "He leaned so far forward that his chair tipped, and Avrumi had to grab it before it fell.",
     "why": "That is Dovid."
    }
   ],
   "picAfter": true
  },
  {
   "type": "solved",
   "say": "Character file done! Keep it: Yehuda's notebook may matter soon.",
   "stamp": "Filed!",
   "button": "A new story ▶",
   "pic": "/pics/t2c-spiral-notepad-pencils.webp",
   "alt": "A small blank spiral notepad with three pencils beside it."
  },
  {
   "type": "case",
   "title": "New story: The Cup Tower",
   "pic": "/pics/read-comp-cup-tower.webp",
   "alt": "In a classroom a boy carefully adds the top paper cup to a tall tower of cups; his classmates watch, amazed.",
   "text": "Rabbi Feldman gave each table fifty paper cups. \"The tallest tower wins,\" he said.\n\nShmuel's tower fell at ten cups. He started again from the bottom. It fell at twenty. Most boys gave up and went to get a drink. Shmuel started again from the bottom, slower this time.\n\nAt the last cup, his hand shook. The whole class held its breath. The tower stood.\n\nShmuel looked around. Moshe's table had only a pile of cups. \"Come,\" said Shmuel. \"I'll show you how I do the bottom.\"",
   "asks": [
    {
     "q": "What does Shmuel do each time his tower falls?",
     "choices": [
      "He builds it up once more",
      "He gives up and gets a drink like most boys",
      "He stops at twenty cups"
     ],
     "answer": "He builds it up once more",
     "proof": [
      "He started again from the bottom.",
      "Shmuel started again from the bottom, slower this time."
     ],
     "pickHint": "Read what Shmuel does after it falls. What do most boys do?",
     "hint": "Find what Shmuel does after the tower falls.",
     "slot": "does",
     "label": "Does",
     "icon": "what",
     "twin": {
      "text": "Avi's kite crashed in the wind. He fixed the stick and ran again. It crashed again. He tied the string tighter and tried once more.",
      "q": "What does Avi do each time his kite crashes?",
      "choices": [
       "He mends it and keeps going",
       "He gives up and goes home",
       "He asks for a new kite"
      ],
      "answer": "He mends it and keeps going",
      "proof": [
       "He fixed the stick and ran again.",
       "He tied the string tighter and tried once more."
      ],
      "hint": "Find what Avi does right after each crash."
     }
    },
    {
     "q": "What trait does that show?",
     "choices": [
      "Determined: he does not give up",
      "Nervous: his hand shook at the very last cup",
      "Bored: he does not care"
     ],
     "answer": "Determined: he does not give up",
     "proof": [
      "Shmuel started again from the bottom, slower this time.",
      "He started again from the bottom."
     ],
     "pickHint": "A trait is what he is like most of the time. One choice is only a feeling.",
     "hint": "Find the words that show he tries again, more carefully.",
     "slot": "trait",
     "label": "Trait",
     "icon": "who",
     "twin": {
      "text": "Yossi lost the chess game three times. Each time, he set up the board and played again. On the fourth game he won.",
      "q": "What trait does that show?",
      "choices": [
       "Determined: he keeps trying",
       "Angry: he lost three times",
       "Lucky: he won once"
      ],
      "answer": "Determined: he keeps trying",
      "proof": [
       "Each time, he set up the board and played again."
      ],
      "hint": "A trait is what he is like most of the time. What does Yossi keep doing?"
     }
    },
    {
     "q": "What does Shmuel SAY at the end that shows one more trait?",
     "choices": [
      "Kind: he offers to teach Moshe",
      "Proud: he shows off that his tower stood",
      "Shy: he hides behind his tower"
     ],
     "answer": "Kind: he offers to teach Moshe",
     "proof": [
      "I'll show you how I do the bottom."
     ],
     "pickHint": "Read Shmuel's words to Moshe.",
     "hint": "Find what Shmuel says to Moshe.",
     "slot": "says",
     "label": "Says",
     "icon": "glass",
     "twin": {
      "text": "Shloimy finished his puzzle first. He looked at Baruch, who was stuck. \"Want me to find the edge pieces with you?\" he asked.",
      "q": "What does Shloimy SAY that shows a trait?",
      "choices": [
       "Kind: he offers to help Baruch",
       "Proud: he says he finished first",
       "Bossy: he tells Baruch what to do"
      ],
      "answer": "Kind: he offers to help Baruch",
      "proof": [
       "Want me to find the edge pieces with you?"
      ],
      "hint": "Find Shloimy's words to Baruch. Who is he thinking about?"
     }
    }
   ],
   "picAfter": true
  },
  {
   "type": "twins"
  },
  {
   "type": "check",
   "title": "Last story. You do it alone!",
   "pic": "/pics/lang-gram-new-boy-classroom.webp",
   "alt": "At the yeshiva door, two smiling boys welcome a shy new boy with a backpack; a smiling rebbe stands behind them.",
   "picAfter": true,
   "unseen": true,
   "text": "The new boy stood at the door with his backpack still on. Nobody knew his name.\n\nGavriel did. He had asked the office that morning. \"Elchanan!\" he said. \"I saved you a seat.\"\n\nAll week, Gavriel kept his hand on that chair before davening, so nobody would take it. He showed Elchanan which page they were up to. When Elchanan's face turned red because he lost his place, Gavriel pointed to the line without a word.",
   "asks": [
    {
     "q": "What kind of boy is Gavriel?",
     "choices": [
      "Kind: he welcomes a new boy",
      "Bossy: he tells everyone where to sit",
      "Embarrassed: his face turns red"
     ],
     "answer": "Kind: he welcomes a new boy",
     "proof": [
      "I saved you a seat.",
      "kept his hand on that chair",
      "He showed Elchanan which page they were up to.",
      "Gavriel pointed to the line without a word",
      "He had asked the office that morning."
     ],
     "pickHint": "",
     "hint": "",
     "slot": "trait",
     "label": "Trait",
     "icon": "who"
    },
    {
     "q": "Elchanan's face turns red. What does that show?",
     "choices": [
      "A feeling: he is embarrassed right now",
      "A feeling: he is angry at Gavriel right now",
      "A trait: he is a shy boy all the time"
     ],
     "answer": "A feeling: he is embarrassed right now",
     "proof": [
      "Elchanan's face turned red because he lost his place"
     ],
     "pickHint": "",
     "hint": "",
     "slot": "feel",
     "label": "Feeling",
     "icon": "when"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can describe a character from what he does, says and thinks!",
   "pic": "/pics/core-c45-u41-opener.webp",
   "alt": "The boys of the crew work like detectives in a classroom office: one reads with a magnifying glass, one writes, one pins a map to the wall."
  }
 ],
 "next": [
  {
   "text": "The principal asked the class to draw a map of the school for the parents' night. Avrumi took the job.\n\nHe walked every hallway and counted his steps. He drew each room with a ruler. When he finished, he checked the whole map again, room by room. Then he checked it a second time.\n\nOn the night itself, his stomach fluttered as the parents crowded around his map. But not one parent got lost.",
   "pic": "/pics/core-c45-cast-avrumi.webp",
   "alt": "Avrumi Katz, a boy in glasses and a kippah, holding a green notebook.",
   "asks": [
    {
     "q": "What is Avrumi like, most of the time?",
     "choices": [
      "Careful: he checks his work",
      "Nervous: his stomach fluttered",
      "Lazy: he lets others draw"
     ],
     "answer": "Careful: he checks his work",
     "proof": [
      "he checked the whole map again",
      "checked it a second time"
     ],
     "pickHint": "",
     "hint": "",
     "slot": "trait",
     "label": "Trait",
     "icon": "who"
    },
    {
     "q": "His stomach fluttered. Is that a trait or a feeling?",
     "choices": [
      "A feeling: he is nervous just that night",
      "A feeling: he is calm and glad that night",
      "A trait: he is nervous every day"
     ],
     "answer": "A feeling: he is nervous just that night",
     "proof": [
      "On the night itself, his stomach fluttered"
     ],
     "pickHint": "",
     "hint": "",
     "slot": "feel",
     "label": "Feeling",
     "icon": "when"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0011",
   "text": "Ezra wanted to build the sukkah lantern all by himself. “Do you want me to hold the sides?” asked his big brother Pinchas. “No, thank you,” said Ezra. “I can do it alone.”\n\nEvery time he taped one corner, another corner fell down. After an hour, the lantern was still flat.\n\nFinally, Ezra went outside. “Pinchas, can you hold the corners while I tape them?”\n\nWith four hands instead of two, the lantern stood up in five minutes. “Next year,” said Ezra, “let's build two.”",
   "pic": "/pics/core-c45-p-sukkah.webp",
   "alt": "At night, a boy holds up a white sukkah wall while a man fixes the frame on a ladder. A lantern stands on the table.",
   "ask": {
    "q": "What goes wrong for Ezra?",
    "choices": [
     "Pinchas will not let him help with the lantern",
     "On his own, it keeps falling apart",
     "He has no paper or tape"
    ],
    "answer": "On his own, it keeps falling apart",
    "proof": [
     "another corner fell down",
     "the lantern was still flat"
    ],
    "pickHint": "Read what happens every time he tapes a corner.",
    "hint": "Find what happens to the corners, or how the lantern looks after an hour.",
    "slot": "prob",
    "label": "Problem",
    "icon": "what",
    "twin": {
     "text": "Shimon tried to carry the long table by himself. One end bumped the wall. The other end scraped the floor. After ten minutes, the table was still in the hall.",
     "q": "What goes wrong for Shimon?",
     "choices": [
      "By himself, he cannot get it moved",
      "Someone took his table away",
      "The table is too short for the room"
     ],
     "answer": "By himself, he cannot get it moved",
     "proof": [
      "One end bumped the wall.",
      "The other end scraped the floor.",
      "After ten minutes, the table was still in the hall."
     ],
     "hint": "Read what happens to each end of the table, and where it is at the end."
    }
   }
  },
  {
   "from": "T-0006",
   "text": "The snow had stopped by morning. Every rowhouse on the block was buried up to its windows. Shimon watched from the window as Abba shoveled the front steps, his breath puffing like a kettle. Then Shimon pulled on two pairs of socks and ran out to help. Next door, old Mr. Bloom stood in his doorway with his cane, looking at his steps. Shimon looked at Abba. Abba nodded. Shimon carried his shovel next door and started on the first step.",
   "pic": "/pics/core-c45-p-snow.webp",
   "alt": "A father in a black hat shovels snowy front steps. A boy watches from the window.",
   "ask": {
    "q": "How did Shimon feel about the work outside?",
    "choices": [
     "He was eager to help.",
     "He was cold and wanted to stay in.",
     "He was watching Abba, not helping."
    ],
    "answer": "He was eager to help.",
    "proof": [
     "Then Shimon pulled on two pairs of socks and ran out to help."
    ],
    "pickHint": "What did Shimon do once he saw Abba working? Slowly or fast?",
    "hint": "Actions show feelings. What did Shimon do, and how fast?",
    "slot": "feel",
    "label": "Shimon felt:",
    "icon": "who",
    "kind": "inference + proof",
    "showWhy": "He got ready and ran out to help. He was eager.",
    "twin": {
     "text": "Mendy saw Zeidy raking the big yard. He dropped his book on the couch. He grabbed his coat and raced outside to get a rake.",
     "q": "How did Mendy feel about helping Zeidy?",
     "choices": [
      "He was eager to help.",
      "He wanted to keep reading.",
      "He was too tired to rake."
     ],
     "answer": "He was eager to help.",
     "proof": [
      "He grabbed his coat and raced outside to get a rake."
     ],
     "hint": "Actions show feelings. What did Mendy do, and how fast?"
    }
   }
  },
  {
   "from": "T-0045",
   "text": "Zeidy was under the weather on Sunday. He stayed in bed with a cold. Naftali wanted to lend a hand. He swept the workshop floor for Zeidy.",
   "pic": "/pics/carpenter-tool-chest.webp",
   "alt": "A wooden tool chest with a saw, a wood plane and a hammer on top.",
   "ask": {
    "q": "Zeidy was under the weather. What does that mean?",
    "choices": [
     "He felt sick.",
     "He stood outside in the rain.",
     "He hid under an umbrella."
    ],
    "answer": "He felt sick.",
    "proof": [
     "He stayed in bed with a cold."
    ],
    "pickHint": "Is Zeidy really out in the weather? Read on.",
    "hint": "Tap the next sentence. Where is Zeidy, and why?",
    "slot": "weather",
    "icon": "what",
    "label": "under the weather:",
    "twin": {
     "text": "Pinny was feeling blue after his friend moved away. He sat alone at recess. He did not want to play.",
     "q": "Pinny was feeling blue. What does that mean?",
     "choices": [
      "He felt sad.",
      "His face turned blue.",
      "He was cold at recess."
     ],
     "answer": "He felt sad.",
     "proof": [
      "He sat alone at recess.",
      "He did not want to play."
     ],
     "hint": "Is Pinny really blue? Read on. What does he do?"
    }
   }
  }
 ]
}));
