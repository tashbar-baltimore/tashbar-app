/* v2/app/reading/t0033.js: Reading Grade 5, Review Room T-0033 (version 4) on the shared stage.
   MADE BY docs/v2-all/program/rr2stage.js from review-room/lessons/T-0033.json: do not edit here; change the Review Room file and run it again.
   Player: rd-room.js (seat RD-CORE). */
RDR(Object.assign({ code: 'RDG.RR0033.L05', game: { game: 'word-tower', skill: 'RDG.RR0033.L05' } }, {
 "id": "rd-t0033",
 "rr": "T-0033",
 "version": 4,
 "skill": "I can tell the job of each scene in a play or stanza in a poem, show how each part links to the one before it, and prove it with the lines.",
 "builds": [
  "Grade 4: READ.COMP.L05.16 Pick the Organizer (T-0032)",
  "Grade 3: How the parts link (T-0031)"
 ],
 "grade": "5",
 "home": "",
 "scenes": [
  {
   "type": "hook",
   "pic": "/pics/core-c45-b4-ch3-microfilm.webp",
   "alt": "A father and five boys crowd around an old machine in a library, reading a page of an old newspaper on its screen.",
   "title": "The Great Fire, Built Two Ways",
   "say": "In 1904, a great fire burned Baltimore. Read it as a play and a poem. Find the job of each scene and stanza.",
   "button": "Open the blueprint"
  },
  {
   "type": "tip",
   "say": "Every part has a job",
   "rows": [
    {
     "slot": "what",
     "say": "A play is built from scenes. A poem is built from stanzas: groups of lines with a space between them."
    },
    {
     "slot": "when",
     "say": "Sets the scene: who, where and when. Brings the problem: something goes wrong."
    },
    {
     "slot": "glass",
     "say": "Turns it around: things start to change. Ends with the big idea: a lesson for anyone."
    },
    {
     "slot": "where",
     "say": "Parts link up. A later part often answers something an earlier part left open. Ask: what did the part before it leave open?"
    }
   ],
   "button": "Let's read",
   "pic": "/pics/core-c45-p-spell.webp",
   "alt": "Two boys stand at microphones on a school stage. Rebbeim sit at a table, and boys watch from the seats."
  },
  {
   "type": "page",
   "title": "Quick review from Grade 4",
   "pic": "/pics/core-c45-p-sukkah.webp",
   "alt": "At night, a father on a ladder drills a sukkah panel while a boy holds the panel. A lantern glows on a table.",
   "picAfter": true,
   "text": "Every year, the wind knocked our sukkah walls down. This year, Abba screwed each wall panel tight to the frame. The sukkah stood all Yom Tov.",
   "ask": {
    "q": "How is this little text built?",
    "choices": [
     "Time order: the steps for building a sukkah",
     "Problem and solution: a trouble, and a fix that worked",
     "Compare: how two families built different sukkahs"
    ],
    "answer": "Problem and solution: a trouble, and a fix that worked",
    "proof": [
     [
      "Every year, the wind knocked our sukkah walls down."
     ],
     [
      "This year, Abba screwed each wall panel tight to the frame.",
      "The sukkah stood all Yom Tov."
     ]
    ],
    "proofAll": true,
    "partNote": "Yes, that is one part. Now find the other part.",
    "pickHint": "Does something keep going wrong? Then look for what is done about it.",
    "hint": "Tap what goes wrong. Then tap what fixed it.",
    "showWhy": "The wind knocked the walls down: that is the problem. Screwing them tight held them up: that is the fix.",
    "kind": "review: Grade 4 structure (problem and solution)",
    "twin": {
     "text": "Every Friday, the challah burned on the bottom. This week, Ima put a second tray under the pan. The challah came out golden.",
     "pic": "/pics/challah-on-shabbos-tray.webp",
     "alt": "A big braided challah with sesame seeds on a silver challah tray, on a dining table",
     "q": "How is this little text built?",
     "choices": [
      "Problem and solution: a trouble, and a fix that worked",
      "Time order: what Ima did each Friday, then this week",
      "Compare: the burned challah and the golden one"
     ],
     "answer": "Problem and solution: a trouble, and a fix that worked",
     "proof": [
      [
       "Every Friday, the challah burned on the bottom."
      ],
      [
       "This week, Ima put a second tray under the pan.",
       "The challah came out golden."
      ]
     ],
     "proofAll": true,
     "partNote": "Yes, that is one part. Now find the other part.",
     "hint": "Find what keeps going wrong. Then find what fixed it."
    }
   }
  },
  {
   "type": "watch",
   "pic": "/pics/b-and-o-steam-locomotive.webp",
   "alt": "An old steam train engine with a tall black smokestack stands on rails inside a big museum hall.",
   "text": "# Scene 1\n\nSunday, February 7, 1904, early afternoon. Downtown Baltimore is burning. Smoke fills the sky. A train has just arrived from Washington, carrying fire engines and firemen to help. A Baltimore fire captain runs to meet them.\n\nNARRATOR: The fire began that morning in the basement of a big store. A strong wind pushed it from building to building. Now whole blocks are burning, and Baltimore has asked other cities for help.",
   "say": "Watch me find the job of the opening of the play, The Hoses That Did Not Fit.",
   "demo": [
    {
     "say": "Lines with no name in front are not spoken. They tell when and where. When: a Sunday in 1904.",
     "mark": "Sunday, February 7, 1904, early afternoon."
    },
    {
     "say": "Where: downtown Baltimore, and it is on fire.",
     "mark": "Downtown Baltimore is burning."
    },
    {
     "say": "Who: firemen from Washington, and a Baltimore captain. Nothing has gone wrong for them yet.",
     "mark": "A train has just arrived from Washington, carrying fire engines and firemen to help.|A Baltimore fire captain runs to meet them."
    },
    {
     "say": "The narrator fills in how the fire grew. So this opening has one job: it sets the scene.",
     "mark": "A strong wind pushed it from building to building."
    }
   ],
   "fill": {
    "slot": "open",
    "with": "sets the scene"
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-old-black-street-hydrant.webp",
   "alt": "An old black iron fire hydrant on a cobblestone sidewalk, in front of a brown wall.",
   "text": "CAPTAIN: Thank goodness you're here! We need every engine we have!\n\nWASHINGTON FIREMAN: We came as fast as the train could go. Where do you want us?\n\nCAPTAIN: Right here, on this corner. There's a hydrant. Hook up your hose and start pumping!\n\nNARRATOR: The Washington firemen pull their hose to the hydrant. They try to screw it on. They turn it. They turn it again.\n\n(End of Scene 1)",
   "ask": {
    "q": "Scene 1 ends here. What job do its last lines do?",
    "choices": [
     "They show the fire starting to go out.",
     "They tell where and when the fire first began downtown.",
     "They end on trouble, since the hose won't go on."
    ],
    "answer": "They end on trouble, since the hose won't go on.",
    "proof": [
     [
      "They try to screw it on."
     ],
     [
      "They turn it again."
     ]
    ],
    "pickHint": "Read the very last lines. Is any water pumping yet? Do they get it on the first try?",
    "hint": "Count how many times the firemen try. Why would they need to try again?",
    "showWhy": "They turn it, then turn it again. It is not going on. Scene 1 stops right when trouble starts.",
    "kind": "job of a part: ending a scene on a problem (trap: true detail from earlier)",
    "twin": {
     "text": "Shloimy climbs the ladder with the last branches for the sukkah roof. He reaches for the top. The ladder shakes. It shakes again. (End of Scene 1)",
     "q": "Scene 1 ends here. What job do its last lines do?",
     "choices": [
      "They end on trouble, since Shloimy might fall.",
      "They show that the sukkah roof is finished at last.",
      "They tell us what the last branches are for."
     ],
     "answer": "They end on trouble, since Shloimy might fall.",
     "proof": [
      "The ladder shakes.",
      "It shakes again."
     ],
     "hint": "Look at the last lines. Is everything going well up on the ladder?"
    },
    "proofAll": true,
    "partNote": "Yes, that is one part. Now find the other part."
   }
  },
  {
   "type": "page",
   "pic": "/pics/read-flu-great-fire-1904-hoses.webp",
   "alt": "Two firemen kneel at a street hydrant, trying to hold a cloth hose on it while water sprays out. A captain points, and a horse-drawn fire engine waits behind them.",
   "picAfter": true,
   "text": "# Scene 2\n\nWASHINGTON FIREMAN: Captain, it won't fit!\n\nCAPTAIN: What do you mean, it won't fit?\n\nWASHINGTON FIREMAN: Your hydrants are a different size from ours! Our hose doesn't fit your hydrant!\n\nCAPTAIN: Then tie it on! Wrap it! Do anything!\n\nNARRATOR: The firemen wrap the joints with rags and canvas. Water sprays out everywhere. Only a little reaches the fire.",
   "ask": {
    "q": "How does the start of Scene 2 link to the end of Scene 1?",
    "choices": [
     "It shows the firemen fixing the trouble with rags.",
     "It explains why all that turning did not work.",
     "It shows the captain asking for more engines again."
    ],
    "answer": "It explains why all that turning did not work.",
    "proof": [
     "Captain, it won't fit!",
     "Your hydrants are a different size from ours!",
     "Our hose doesn't fit your hydrant!"
    ],
    "pickHint": "Scene 1 left a question open. What were the firemen doing again and again? Does Scene 2 tell you why?",
    "hint": "Find the line that gives the reason. Who explains it, and to whom?",
    "showWhy": "Scene 1 ended with turning and turning. Scene 2 opens with the reason: the sizes do not match. The rags do not fix it: only a little water gets through.",
    "slot": "problem",
    "fill": "hoses don't fit",
    "kind": "link between scenes: a later scene answers an earlier one (G5: one wrong choice is real but weaker)",
    "twin": {
     "text": "End of Scene 1: The ladder shakes. It shakes again.\n\nStart of Scene 2: SHLOIMY: Abba, one leg of the ladder is on a rock! ABBA: Hold on. I'll move it to flat ground.",
     "q": "How does the start of Scene 2 link to the end of Scene 1?",
     "choices": [
      "It explains why the ladder was shaking.",
      "It shows that Abba was holding the ladder.",
      "It shows the ladder broke in two."
     ],
     "answer": "It explains why the ladder was shaking.",
     "proof": [
      "Abba, one leg of the ladder is on a rock!"
     ],
     "hint": "Scene 1 left a question. Find the line in Scene 2 that gives the reason."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/read-flu-newsboy-1904.webp",
   "alt": "A newsboy on a wooden crate sells newspapers on an old Baltimore street. Behind the men in hats, burned buildings stand empty and smoke rises.",
   "picAfter": true,
   "text": "WASHINGTON FIREMAN: It's no good, Captain. We're losing most of the water!\n\nNARRATOR: That night and the next morning, firemen come from Philadelphia, New York and other cities. Many of their hoses do not fit either. The fire burns for about thirty hours. By the time it stops, at the Jones Falls river, more than fifteen hundred buildings are gone.\n\nCAPTAIN: All these brave men, and all this water, and we couldn't use it.",
   "ask": {
    "q": "What job does this part of Scene 2 do?",
    "choices": [
     "It turns things around: more help comes, so the fire ends fast.",
     "It shows how much harm the problem caused.",
     "It sets the scene again with new firemen."
    ],
    "answer": "It shows how much harm the problem caused.",
    "proof": [
     "We're losing most of the water!",
     "Many of their hoses do not fit either.",
     "The fire burns for about thirty hours.",
     "By the time it stops, at the Jones Falls river, more than fifteen hundred buildings are gone.",
     "All these brave men, and all this water, and we couldn't use it."
    ],
    "pickHint": "More firemen come. Does that fix things? Read what happens to the city.",
    "hint": "Look for numbers: how long, and how many. What do they tell you about the problem?",
    "showWhy": "Their hoses do not fit either. The fire burns thirty hours, and over 1,500 buildings are lost. The problem made everything much worse.",
    "kind": "job of a part: the problem grows (trap: more help = turn around)",
    "twin": {
     "text": "The bus to camp broke down on the highway. The boys waited three hours in the hot sun. They missed the first swim and the welcome barbecue.",
     "q": "What job does this part of the story do?",
     "choices": [
      "It shows how much the trouble cost them.",
      "It turns it around: the bus is fixed fast.",
      "It tells what was planned for the first day."
     ],
     "answer": "It shows how much the trouble cost them.",
     "proof": [
      "The boys waited three hours in the hot sun.",
      "They missed the first swim and the welcome barbecue."
     ],
     "hint": "Look at how long they waited, and what they missed."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/t2c-two-hose-couplings.webp",
   "alt": "Two shiny metal hose ends, the same size, lying on a rolled-up orange fire hose.",
   "picAfter": true,
   "text": "NARRATOR: After the fire, the people who make fire hydrants and hoses got together. Slowly, cities across the country began to use the same size. Baltimore's hardest day helped make every city a little safer.\n\n(The end)",
   "ask": {
    "q": "The play ends here. How does the ending answer the hose problem?",
    "choices": [
     "The Washington firemen got new hoses that night.",
     "The fix came later, and it helped everyone.",
     "The fix came that same night in Baltimore."
    ],
    "answer": "The fix came later, and it helped everyone.",
    "proof": [
     "After the fire, the people who make fire hydrants and hoses got together.",
     "Slowly, cities across the country began to use the same size.",
     "Baltimore's hardest day helped make every city a little safer."
    ],
    "pickHint": "When does the fix come: during the fire, or after it? And who does it help?",
    "hint": "Find when the change happened, and how many cities it reached.",
    "showWhy": "After the fire, cities slowly began to use one size. The ending answers the problem, for every city.",
    "slot": "end",
    "fill": "a hard day → safer cities",
    "kind": "ending answers the problem; big idea (trap: that night)",
    "twin": {
     "text": "After Shloimy's scare, Abba bought a ladder with wide rubber feet. Now every family on the block borrows it for their sukkah.",
     "q": "How does this ending answer the ladder problem?",
     "choices": [
      "The fix helped many people, not just Shloimy.",
      "Only Shloimy's family got the safer ladder.",
      "It tells what the new ladder's feet are made of."
     ],
     "answer": "The fix helped many people, not just Shloimy.",
     "proof": [
      "Now every family on the block borrows it for their sukkah."
     ],
     "hint": "Find who uses the new ladder now."
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/old-telegraph-key-board.webp",
   "alt": "An old telegraph key on a wooden board: a metal lever with a round black knob.",
   "text": "# The Firemen's Train\n\nThe telegraph clicks in Washington town:\n\"Baltimore's burning! The city goes down!\"\nThe firemen run, and the horses are fed,\nthe engines are hitched to the flatcars ahead.\n\nClackety-clack on the iron rail,\nover the river and up the vale,\nforty long miles through the winter gray,\nfaster, faster, and on its way!",
   "title": "The same day, told as a poem",
   "ask": {
    "q": "What does stanza 2 add to stanza 1?",
    "choices": [
     "More about the telegraph message from Baltimore",
     "The train's trip as it hurries toward the fire",
     "The firemen already at work on the fire"
    ],
    "answer": "The train's trip as it hurries toward the fire",
    "proof": [
     "Clackety-clack on the iron rail,",
     "over the river and up the vale,",
     "forty long miles through the winter gray,",
     "faster, faster, and on its way!"
    ],
    "pickHint": "Stanza 1 gets the firemen ready. Where are they in stanza 2? What are they riding?",
    "hint": "Read stanza 2 again. Tap a line that shows the train moving.",
    "showWhy": "Stanza 1 is the call for help. Stanza 2 is the ride: rails, river, forty miles, faster and faster.",
    "kind": "link between stanzas: what a stanza adds (trap: fact from the play)",
    "twin": {
     "text": "The shofar sounds on Rosh Hashanah morning.\nThe shul is full and still.\n\nThen home we walk, past every tree,\nand up the little hill.",
     "q": "What does stanza 2 add to stanza 1?",
     "choices": [
      "Going back after davening",
      "More about how still the shul was",
      "The shofar blowing again at home"
     ],
     "answer": "Going back after davening",
     "proof": [
      "Then home we walk, past every tree,",
      "and up the little hill."
     ],
     "hint": "Where are they in stanza 1? Where are they in stanza 2?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/steam-engine-wheels-close.webp",
   "alt": "Close-up of the big wheels, rods and pipes of an old black steam train engine.",
   "text": "The firemen stand with their collars high,\nwatching the smoke climb into the sky.\nBlack at the start, then orange and red:\n\"Look at the city,\" the captain said.\n\nClackety-clack, and the brakes give a squeal.\nInto the station of brick and steel.\nDown come the engines, out come the hose,\ninto the streets where the hot wind blows.",
   "ask": {
    "q": "On the train, they see the smoke from far away. How does the next stanza move on from there?",
    "choices": [
     "It repeats what the captain said about the city.",
     "It keeps them watching the smoke from the train.",
     "It brings them from far off into the city."
    ],
    "answer": "It brings them from far off into the city.",
    "proof": [
     "Clackety-clack, and the brakes give a squeal.",
     "Into the station of brick and steel.",
     "Down come the engines, out come the hose,",
     "into the streets where the hot wind blows."
    ],
    "pickHint": "First they only watch the smoke. Where does the train stop next? Where do the firemen go?",
    "hint": "Tap a line in the second stanza here that shows they have arrived.",
    "showWhy": "In stanza 3 they watch from far away. In stanza 4 the brakes squeal, and they go into the streets. The trip is over.",
    "kind": "link between stanzas: far to near (trap: skip to the end)",
    "twin": {
     "text": "From the top of the hill, we see the lake,\nso small and far and blue.\n\nWe run down fast, and with a splash,\nwe jump in, shoes and all!",
     "q": "How does stanza 2 move on from stanza 1?",
     "choices": [
      "From seeing the lake far away to jumping in",
      "From the hilltop to a view of the lake",
      "From the lake back up the hill"
     ],
     "answer": "From seeing the lake far away to jumping in",
     "proof": [
      "We run down fast, and with a splash,",
      "we jump in, shoes and all!"
     ],
     "hint": "Where are they in stanza 1? Where are they at the end of stanza 2?"
    }
   }
  },
  {
   "type": "page",
   "pic": "/pics/read-flu-great-fire-1904-hoses.webp",
   "alt": "Two firemen kneel at a street hydrant, trying to hold a cloth hose on it while water sprays out. A captain points, and a horse-drawn fire engine waits behind them.",
   "text": "They reach for the hydrant, they turn and they twist:\nthe hose will not fit, and the water is missed.\nThey wrap it in canvas, they bind it up tight,\nand fight with the others all through the night.\n\nAnd when the great fire stopped at the river's bend,\nBaltimore called them \"brother\" and \"friend.\"",
   "ask": {
    "q": "What job does the poem's last stanza do?",
    "choices": [
     "It says helping in hard times makes strangers family.",
     "It tells that every city fixed its hoses after the fire.",
     "It repeats the trouble with the hoses all through the night."
    ],
    "answer": "It says helping in hard times makes strangers family.",
    "proof": [
     "Baltimore called them \"brother\" and \"friend.\""
    ],
    "pickHint": "Careful: one choice is how the PLAY ends. How does the POEM end? What does Baltimore call the firemen?",
    "hint": "Read the last line. What words does Baltimore use for the men who came to help?",
    "showWhy": "The poem ends with Baltimore calling the helpers brother and friend. The play ended with safer hoses. Same fire, two different big ideas.",
    "kind": "job of the last stanza: big idea (trap: the play's ending)",
    "twin": {
     "text": "The snow came down, the roads were closed,\nthe bakery was bare.\n\nBut Mr. Stein knocked on our door\nwith challah, two, to share.",
     "q": "What job does the last stanza do?",
     "choices": [
      "It turns it around: a neighbor brings what they need.",
      "It sets the scene: the snow, the roads and the empty bakery.",
      "It tells that the bakery opened again."
     ],
     "answer": "It turns it around: a neighbor brings what they need.",
     "proof": [
      "But Mr. Stein knocked on our door",
      "with challah, two, to share."
     ],
     "hint": "What was the trouble in stanza 1? What changes in stanza 2?"
    }
   }
  },
  {
   "type": "twins"
  },
  {
   "type": "because",
   "pic": "/pics/t2c-old-black-street-hydrant.webp",
   "alt": "An old black iron fire hydrant on a cobblestone sidewalk, in front of a brown wall.",
   "q": "What job does the play's ending do? Say it with proof.",
   "answers": [
    {
     "t": "It shows that something good came out of the disaster",
     "ok": true
    },
    {
     "t": "It shows how much harm the problem caused",
     "why": "That is the job of the middle of Scene 2. The ending looks back after the fire."
    },
    {
     "t": "It explains why the hoses did not fit",
     "why": "Scene 2 gave that reason. The ending tells what changed afterward."
    }
   ],
   "proofs": [
    {
     "t": "Baltimore's hardest day helped make every city a little safer.",
     "ok": true,
     "why": "The hard day led to something good for everyone."
    },
    {
     "t": "The fire burns for about thirty hours.",
     "why": "True, but that shows the harm, in the middle of Scene 2."
    },
    {
     "t": "Baltimore called them \"brother\" and \"friend.\"",
     "why": "That is how the poem ends, not the play."
    }
   ]
  },
  {
   "type": "solved",
   "say": "Blueprint complete! You found the job of every part.",
   "stamp": "Built!",
   "button": "A new poem ▶",
   "pic": "/pics/read-flu-newsboy-1904.webp",
   "alt": "A newsboy stands on a wooden crate on an old Baltimore street, holding up a newspaper. Men in hats crowd around him."
  },
  {
   "type": "case",
   "title": "New poem: Footprints on the Moon",
   "pic": "/pics/footprints-in-sand.webp",
   "alt": "A long line of footprints pressed into smooth sand.",
   "unseen": true,
   "text": "On the beach at Ocean City,\nI wrote my name in sand.\nBy evening it was gone again,\nwashed smooth by sea and land.\n\nThe wind came by and blew it,\nthe water licked it clean,\nand in the morning, not a mark\nwas left where I had been.\n\nBut on the moon, a footprint\nlies pressed in the gray dust,\njust where a boot first stepped on it,\nas still as old, cold crust.",
   "asks": [
    {
     "q": "What does stanza 2 add to stanza 1?",
     "choices": [
      "Which beach it is, and where it is",
      "How the name got wiped away",
      "What the moon looks like up close"
     ],
     "answer": "How the name got wiped away",
     "proof": [
      "The wind came by and blew it,",
      "the water licked it clean,"
     ],
     "pickHint": "Stanza 1 says the name was gone. Does stanza 2 tell you how?",
     "hint": "Find the lines in stanza 2 about the wind and the water.",
     "showWhy": "Stanza 1 says the name was gone by evening. Stanza 2 tells how: wind and water.",
     "slot": "s2",
     "label": "Stanza 2:",
     "icon": "what",
     "kind": "what a stanza adds",
     "twin": {
      "text": "I built a tower out of blocks,\nas tall as I could reach.\n\nMy brother bumped it with his arm,\nand down came every piece.",
      "pic": "/pics/core-math-ops0405-today.webp",
      "alt": "Boys watch a friend build a tower of colored blocks in matching groups",
      "q": "What does stanza 2 add to stanza 1?",
      "choices": [
       "How the tower fell",
       "How tall the tower was",
       "Who built the tower"
      ],
      "answer": "How the tower fell",
      "proof": [
       "My brother bumped it with his arm,",
       "and down came every piece."
      ],
      "hint": "What happens to the tower in stanza 2?"
     }
    },
    {
     "q": "What job does stanza 3 do in the poem?",
     "choices": [
      "It tells more about the beach at Ocean City.",
      "It tells how wind and water wiped the name away.",
      "It turns the poem to a place where a mark stays."
     ],
     "answer": "It turns the poem to a place where a mark stays.",
     "proof": [
      "But on the moon, a footprint",
      "lies pressed in the gray dust,",
      "just where a boot first stepped on it,",
      "as still as old, cold crust."
     ],
     "pickHint": "Stanzas 1 and 2 are about a name that is gone. Which clue word starts stanza 3? What is different there?",
     "hint": "Stanza 3 starts with a word that turns things around. Find it, then read where the mark is.",
     "showWhy": "But turns the poem. On the beach the mark was washed away. On the moon, the footprint stays.",
     "slot": "s3",
     "label": "Stanza 3:",
     "icon": "glass",
     "kind": "job of a stanza: the turn (G5: one wrong choice is real but weaker)",
     "twin": {
      "text": "All week the rain came pouring down.\nWe could not play outside.\n\nBut Friday, sun! The puddles shone,\nand out we ran with pride.",
      "q": "What job does stanza 2 do?",
      "choices": [
       "It turns things around: the sun comes out.",
       "It tells more about the rain that would not stop.",
       "It sets the scene: when and where."
      ],
      "answer": "It turns things around: the sun comes out.",
      "proof": [
       "But Friday, sun!",
       "The puddles shone,"
      ],
      "hint": "Find the word that starts stanza 2. What changes?"
     }
    }
   ],
   "more": [
    {
     "text": "I built a snowman by our door,\nwith stones for eyes and nose.\nBy Sunday he had shrunk in half,\nand dripped from head to toes.\n\nThe sun came out and warmed him up,\nthe rain came pouring through,\nand by the week's end, just his hat\nlay in a puddle, too.\n\nBut in our freezer, wrapped up tight,\na snowball waits for me,\npacked on the coldest day of all,\nas hard as hard can be.",
     "pic": "/pics/big-snowball-on-lawn.webp",
     "alt": "A big rolled snowball sitting on a lawn with patches of snow.",
     "asks": [
      {
       "q": "What does stanza 2 add to stanza 1?",
       "choices": [
        "Where the snowman stood, and when",
        "How the snowman melted away",
        "What the freezer looks like inside"
       ],
       "answer": "How the snowman melted away",
       "proof": [
        "The sun came out and warmed him up,",
        "the rain came pouring through,"
       ],
       "pickHint": "Stanza 1 says the snowman shrank. Does stanza 2 tell you how?",
       "hint": "Find the lines in stanza 2 about the sun and the rain.",
       "slot": "s2",
       "icon": "what",
       "label": "Stanza 2:",
       "kind": "what a stanza adds"
      },
      {
       "q": "What job does stanza 3 do in the poem?",
       "choices": [
        "It tells more about the snowman by the door.",
        "It tells how sun and rain melted the snowman.",
        "It turns the poem to a place where the snow stays."
       ],
       "answer": "It turns the poem to a place where the snow stays.",
       "proof": [
        "But in our freezer, wrapped up tight,",
        "a snowball waits for me,",
        "packed on the coldest day of all,",
        "as hard as hard can be."
       ],
       "pickHint": "Stanzas 1 and 2 are about snow that melts. Which clue word starts stanza 3? What is different there?",
       "hint": "Stanza 3 starts with a word that turns things around. Find it, then read where the snow is.",
       "slot": "s3",
       "icon": "glass",
       "label": "Stanza 3:",
       "kind": "job of a stanza: the turn (G5: one wrong choice is real but weaker)"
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
   "title": "Last poem. You do it alone!",
   "pic": "/pics/big-dipper-and-north-star.webp",
   "alt": "A clear night sky full of bright stars above rocky mountains.",
   "picAfter": true,
   "unseen": true,
   "text": "Desert Night\n\nAll day the desert burns and glows,\nthe sand too hot for feet or toes.\nThe lizard hides beneath a stone.\nThe hawk is circling, high, alone.\n\nThen slowly, slowly, sinks the sun.\nThe long and burning day is done.\nThe sky turns orange, pink and red,\nand purple shadows spread instead.\n\nNow cool winds whisper through the sand.\nThe fox comes out across the land.\nThe owl wakes up. The beetles creep.\nThe desert does not go to sleep!\n\nAnd high above, so clear, so bright,\na million stars come out at night,\nmore stars than any boy could count,\nabove the sand and rocky mount.",
   "asks": [
    {
     "q": "What job does the first stanza do?",
     "choices": [
      "It turns the poem from the hot day to the cool night.",
      "It sets the scene on a hot, still desert day.",
      "It gives the big idea that the desert never sleeps."
     ],
     "answer": "It sets the scene on a hot, still desert day.",
     "proof": [
      "All day the desert burns and glows,",
      "the sand too hot for feet or toes.",
      "The lizard hides beneath a stone.",
      "The hawk is circling, high, alone."
     ],
     "slot": "c1",
     "label": "Stanza 1:",
     "icon": "where",
     "kind": "job of a stanza: sets the scene"
    },
    {
     "q": "Which stanza ends the hot day, and how?",
     "choices": [
      "Stanza 2: the sun sets.",
      "Stanza 3: the cool winds wake the animals.",
      "Stanza 4: the stars come out."
     ],
     "answer": "Stanza 2: the sun sets.",
     "proof": [
      "Then slowly, slowly, sinks the sun.",
      "The long and burning day is done.",
      "The sky turns orange, pink and red,",
      "and purple shadows spread instead."
     ],
     "slot": "c2",
     "label": "Turn:",
     "icon": "glass",
     "kind": "the turn"
    },
    {
     "q": "How does stanza 3 answer stanza 1?",
     "choices": [
      "In the cool dark, life starts stirring again.",
      "It tells more about the hot sand.",
      "It shows the animals going to sleep."
     ],
     "answer": "In the cool dark, life starts stirring again.",
     "proof": [
      "The fox comes out across the land.",
      "The owl wakes up.",
      "The beetles creep.",
      "The desert does not go to sleep!"
     ],
     "slot": "c3",
     "label": "Stanza 3:",
     "icon": "what",
     "kind": "a later stanza answers an earlier one"
    }
   ]
  },
  {
   "type": "done",
   "say": "You can show how scenes and stanzas fit together!",
   "pic": "/pics/core-c45-b4-ch3-microfilm.webp",
   "alt": "A father and five boys crowd around an old machine in a library, reading a page of an old newspaper on its screen."
  }
 ],
 "next": [
  {
   "text": "# Scene 1\n\nMotzei Shabbos. Dovi kneels by his bike. The back tire is flat.\n\nDOVI: The bike race is tomorrow! Now I can't ride.\n\n# Scene 2\n\nSunday morning, in Zeidy's garage.\n\nZEIDY: Hand me the patch, Dovi. Now the pump.\n\nDOVI: It holds! Thank you, Zeidy!\n\nZEIDY: A flat tire is only a problem until you fix it.",
   "pic": "/pics/old-bicycle-green-wall.webp",
   "alt": "An old bicycle leaning against a green wall.",
   "asks": [
    {
     "q": "How does Scene 2 link to Scene 1?",
     "choices": [
      "It shows Dovi giving up on the race.",
      "It explains why Dovi's tire went flat.",
      "It solves the trouble from Scene 1."
     ],
     "answer": "It solves the trouble from Scene 1.",
     "proof": [
      "Hand me the patch, Dovi.",
      "Now the pump.",
      "It holds!"
     ],
     "slot": "link",
     "label": "Link:",
     "icon": "what"
    },
    {
     "q": "What job does Zeidy's last line do?",
     "choices": [
      "It sets the scene: who and where.",
      "It gives the big idea: trouble can be solved.",
      "It brings a new problem that the family cannot fix."
     ],
     "answer": "It gives the big idea: trouble can be solved.",
     "proof": [
      "A flat tire is only a problem until you fix it."
     ],
     "slot": "idea",
     "label": "Big idea:",
     "icon": "glass"
    }
   ]
  }
 ],
 "mix": [
  {
   "from": "T-0026",
   "text": "From the lighthouse window, I could see only rain and black water. Then I saw it: a tiny green dot, far out. Nobody had told us there was a boat out there. My heart was pounding so hard I could hear it. I made myself think, one step at a time, like a chess game. Which way was the green dot moving?",
   "pic": "/pics/core-c45-cast-binyamin.webp",
   "alt": "Binyamin Yusupov, a boy in a kippah and a green jacket, holding a small chessboard.",
   "ask": {
    "q": "\"I could see only rain and black water.\" What makes him tell it this way?",
    "choices": [
     "Where he is",
     "What he knows",
     "How he feels"
    ],
    "answer": "Where he is",
    "proof": [
     "From the lighthouse window"
    ],
    "pickHint": "Is it about where he stands, what he was told, or how he feels?",
    "hint": "Find where Binyamin is standing.",
    "slot": "spot",
    "label": "Where he is",
    "icon": "where",
    "kind": "spot",
    "twin": {
     "text": "From the back row of the hall, I could see only the tops of hats. Somewhere up front, the chazzan began to sing. I wished I had come early.",
     "q": "\"I could see only the tops of hats.\" What makes him tell it this way?",
     "choices": [
      "Where he is",
      "What he knows",
      "How he feels"
     ],
     "answer": "Where he is",
     "proof": [
      "From the back row of the hall"
     ],
     "hint": "Read the first words of the story. What can he see from there?"
    }
   }
  },
  {
   "from": "T-0019",
   "text": "Ari was the quietest boy in the class. He knew the answers, but he never said them out loud.\n\nLevi was the opposite. He talked all the time, but when a Mishnah got hard, he closed his book and gave up.\n\nThe rebbe made them chavrusos. Every day Ari sat with Levi and went over the hard part again, slowly. And every day Levi said, \"Ari, you're right! Say it to the rebbe!\"\n\nBy Chanukah, Levi finished the whole perek without giving up once. And Ari raised his hand and said the answer for the whole class.",
   "pic": "/pics/berachos-first-mishnah.webp",
   "alt": "The first Mishnah of Maseches Berachos in a printed Gemara, with a big word at the top.",
   "ask": {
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
   }
  },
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
  }
 ]
}));
