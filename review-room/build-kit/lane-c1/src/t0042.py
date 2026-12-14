import json, os
RR = os.environ.get('RR', '/home/user/review-room')

CRAB = ("From “The Blue Crab,” an article.\n\n"
        "If the Chesapeake Bay had a mascot, it would be the blue crab. "
        "Its picture is on T-shirts, road signs and restaurant menus all over Maryland. "
        "Yet many people who see its picture every day know very little about the real animal and its remarkable life.\n\n"
        "Its scientific name, Callinectes, comes from Greek words that mean “beautiful swimmer.” The name fits. "
        "Its last pair of legs is flat, like the paddles of a canoe. "
        "A blue crab can turn them like little propellers and swim quickly, even sideways, through the water. "
        "Many crabs can only crawl. The blue crab is a true swimmer.")
WATER = ("From “A Waterman's Year,” an article.\n\n"
         "On the Chesapeake Bay, a person who makes his living catching crabs, oysters and fish is called a waterman. "
         "Some families on the bay have worked the water for more than two hundred years, with sons learning from fathers and grandfathers. "
         "A waterman's day usually starts long before sunrise. By first light, his boat is already out on the water.\n\n"
         "The crab pot is a wire cage shaped like a cube. Crabs crawl in through funnels to reach the bait and cannot find their way out. "
         "A waterman may set hundreds of pots, each marked by a colored float. "
         "He hauls them up one by one, empties them, rebaits them and drops them back. "
         "It is hot, wet, heavy work, done over and over until the boat is full or the day's limit is reached.")
WORDS = ("The crab article:\n\n“Yet many people who see its picture every day know very little about the real animal and its remarkable life.” "
         "“The blue crab is a true swimmer.”\n\n"
         "The waterman piece:\n\n“Winter oystering can be bitter. Spray freezes on the deck, and wind cuts through even the warmest coat. "
         "A sudden storm can turn the bay dangerous in minutes.”")
LIMITS = ("The crab article:\n\n“Every winter, while crabs are buried in the mud, researchers pull small dredges across the bottom at about 1,500 spots and count them. "
          "The count helps Maryland and Virginia decide how many crabs watermen may take, especially how many females, so enough remain to lay eggs.”\n\n"
          "The waterman piece:\n\n“The work has changed a great deal. "
          "Maryland sets limits on how many crabs and oysters may be taken and requires each waterman to hold a license. "
          "Catches are smaller, costs are higher, and many young people choose other jobs.”")
ENDS = ("How the crab article ends:\n\n“There is even something to learn from the crab's molting. "
        "To grow, it must leave behind a shell that has become too small. "
        "Growing is not always comfortable, but the crab does it again and again.”\n\n"
        "How the waterman piece ends:\n\n“Yet on any summer morning, before the sun is up, engines still rumble to life in harbors around the bay. "
        "A waterman might say, 'The water's in my blood. I can't imagine doing anything else.'”")
OYSTER = ("Text A, from “Oyster Reefs: The Bay's Water Filter”: An oyster does not look like much. "
          "It is a lumpy gray shell that sits on the bottom of the bay and never moves. "
          "Yet this quiet creature does one of the most important jobs in the Chesapeake. It cleans the water. "
          "A single adult oyster can filter up to about 50 gallons of water a day. That is more than a bathtub full.\n\n"
          "Text B, from “A Waterman's Year”: When the water turns cold, oyster season begins. "
          "Standing at the edge of a rocking boat, the waterman opens the tongs and closes them on the bottom. "
          "He pulls up a load of oysters and shell. Then he sorts them by hand, throwing back any that are too small.")
LIGHT = ("A history book: Thomas Point Shoal Light stands in the bay near Annapolis. It was built in 1875. "
         "It is a six-sided wooden cottage on iron legs. "
         "It is the last one of its kind in the bay still standing in its first spot. "
         "Today the light runs by itself, and no keeper lives there.\n\n"
         "A keeper's memory (made up for this lesson): For three weeks at a time, I lived in that little house over the water. "
         "In a storm, the whole cottage shook, and ice piled against the legs. "
         "I polished the lens every morning until it shone. "
         "When my boat came to take me home, I always looked back at my light.")
FORT = ("A history book: In September 1814, British ships fired on Fort McHenry for about twenty-five hours. "
        "The fort did not fall. The next morning, a huge flag, thirty by forty-two feet, flew over its walls.\n\n"
        "A soldier's letter (made up for this lesson): All night the shells screamed over our heads. "
        "We could do nothing but wait in the rain. "
        "When dawn came and our flag was still up, the men cheered until their voices gave out.")

L = {
 "templateVersion": "4",
 "kind": "story-case",
 "NOTE": "Strand 6 'Comparing texts and arguments', Grade 7 step (RI.7.9). He compares two authors who write about the same topic, the blue crab of the Chesapeake Bay: the article 'The Blue Crab' (C68.BAY.02) and 'A Waterman's Year' (C68.BAY.04). He finds what they share, what each puts in front, what each one's strong words show, how each shapes the same fact (limits on the catch), and what each leaves you with at the end. Then oysters with help, and a lighthouse alone.",
 "meta": {
  "jobId": "T-0042", "version": 1, "status": "DRAFT, not reviewed",
  "subject": "READ", "grade": "7", "unit": "7.8 Comparing texts",
  "pathPosition": "Grade 7 reading comprehension, READ.COMP.L08.01 Side by Side",
  "builder": "Claude Code session (Dec 14)", "reviewer": "", "lastChanged": "2026-12-14",
  "from1": {"lessonId": "READ.COMP.L08.01", "title": "Side by Side",
            "sourceFile": "src/CoreDataC68H1.html (UP['READ.COMP.L08.01'], 'Compare how two authors shape the same facts', on C68.BAY.02 and C68.BAY.04)",
            "sourceVersion": "tashbar-app origin/main, 2026-12-14", "seenHow": "source only; no live playthrough"}
 },
 "doneLabel": "Your side-by-side card",
 "skill": {
  "iCan": "I can show how two authors who write about the same topic shape it differently: what each puts in front, what each one's words show, and how each tells the same fact.",
  "buildsOn": ["G6 T-0041 Claim Spotter (backed and not backed)",
               "READ.COMP.L07.03 Author's Build (how one author builds a text)"],
  "ladder": {
   "skill": "Comparing texts and arguments (Common Core RL/RI.x.9, RI.x.6, RI.x.8)",
   "steps": ["G2 T-0037 New: two versions of one story, side by side (RL.2.9)",
             "G3 T-0038 New: the most important points and key details of two texts on one topic (RI.3.9)",
             "G4 T-0039 READ.COMP.L05.23 Two Accounts, One Event: firsthand and secondhand (RI.4.6)",
             "G5 T-0040 READ.COMP.L06.14 One Event, Many Accounts: several accounts and their points of view (RI.5.6)",
             "G6 T-0041 READ.COMP.L07.04 Claim Spotter (RI.6.8)",
             "G7 T-0042 READ.COMP.L08.01 Side by Side (RI.7.9)",
             "G8 T-0043 READ.COMP.L09.19 Check a Claim (RI.8.8)"]
  },
  "ladderStep": "Grade 7 step (RI.7.9). Grade 6 (T-0041) traced one argument. Grade 7 (this lesson) puts two authors side by side and shows how each shapes the same topic and the same facts. Grade 8 (T-0043) judges whether a claim's reasoning is sound and its evidence enough.",
  "notThisLesson": ["judging which author is right (Grade 8)",
                    "tracing one argument (Grade 6, only reviewed here)",
                    "the author's own build of one text (READ.COMP.L07.03)"]
 },
 "book": {
  "title": "The Blue Crab and A Waterman's Year",
  "texts": ["C68.BAY.02 (texts/C68/C68.BAY.02.txt)", "C68.BAY.04 (texts/C68/C68.BAY.04.txt)"],
  "also": ["C68.BAY.03 Oyster Reefs: The Bay's Water Filter (first part), for the new case"],
  "author": "Tashbar (original library texts, The Chesapeake Bay set)",
  "art": "Tashbar art library",
  "note": "Both articles are read in their own words, in parts, one part a page; a few lines are left out to keep each page short, and one long sentence on storms is cut after 'in minutes'. The bees, the review, the twins, the lighthouse and the Fort McHenry texts were written for this lesson; the keeper and the soldier are made up and say so."
 },
 "caseCard": {"title": "Two authors, one crab", "slots": [
   {"id": "a", "label": "Crab article:", "icon": "what"},
   {"id": "b", "label": "Waterman piece:", "icon": "who"},
   {"id": "shape", "label": "Same fact:", "icon": "glass"},
   {"id": "end", "label": "Ends with:", "icon": "when"}]},
 "scenes": [
  {"type": "hook", "pic": "core-map-chesapeake-bay",
   "alt": "A painted bird's-eye map of a wide bay with many rivers flowing in, marshes, boats and a harbor town, opening to the ocean.",
   "title": "Two Authors, One Crab",
   "say": "One bay, one crab, two authors. One writes about the animal. One writes about the man who catches it. They share facts. Do they give you the same picture?",
   "button": "Read side by side"},
  {"type": "tip", "say": "How to put two authors side by side",
   "rows": [
    {"slot": "glass", "say": "Shared facts: find facts that both texts tell."},
    {"slot": "what", "say": "Focus: what does each author follow and put in front?"},
    {"slot": "who", "say": "Words: strong words show how the author feels. A plain fact shows no feeling."},
    {"slot": "when", "say": "Shaping: the same fact can be chosen, placed and worded to make a different point. Check how each one ends, too."}],
   "button": "Show me", "pic": "g7-res-source-cards",
   "alt": "Three source cards in a row on a library table, with a teacher and two boys."},
  {"type": "page", "title": "Quick review from Grade 6", "pic": "w48-best-evidence",
   "alt": "Two boys sort evidence cards: a folder with a chart on one side, a crumpled flyer on the other.",
   "text": "Shmuel wrote: Our yeshiva should start Sunday basketball. Last summer, 40 boys signed up for the summer league. Basketball is the best sport ever invented.",
   "ask": {"q": "Which claim has nothing behind it?",
           "choices": ["No other game comes close.", "Many boys would come.", "The yeshiva should start a league."],
           "answer": "No other game comes close.",
           "proof": ["Basketball is the best sport ever invented."],
           "review": True,
           "pickHint": "Forty sign-ups is a number you could check. Which line is only his feeling?",
           "hint": "Find the line that no fact could prove.",
           "showWhy": "'Best sport ever' is a feeling, with nothing behind it. Today: two authors can share facts and still give two different pictures.",
           "kind": "review: backed or not (G6)"}},
  {"type": "watch", "pic": "w48-beehive",
   "alt": "Two boys watch a beekeeper hold up a frame of honeycomb in a blossoming apple orchard.",
   "text": "Text 1, a science book: A honey bee visits up to 100 flowers on one trip. It carries pollen from flower to flower, and that helps fruit grow. A bee stings only to protect its hive.\n\nText 2, a beekeeper's diary: I lift each frame slowly. Three stings this week, and my hand is still puffy. But when the honey runs gold into the jar, every sting is worth it.",
   "say": "Watch me put two authors side by side.",
   "demo": [
    {"say": "Shared facts first: both texts tell about bees and stings.", "mark": "A bee stings only to protect its hive.|Three stings this week,"},
    {"say": "Focus: the science book follows the bee. The diary follows the man who keeps bees.", "mark": "A honey bee visits up to 100 flowers on one trip.|I lift each frame slowly."},
    {"say": "Words: '100 flowers' is a plain fact. 'Every sting is worth it' shows how he feels.", "mark": "every sting is worth it."},
    {"say": "One fact, two shapes: the book explains why bees sting. The diary shows stings as part of a job he loves.", "mark": "A bee stings only to protect its hive.|Three stings this week, and my hand is still puffy."},
    {"say": "Same topic does not mean the same picture. Now you try, with two real articles about the Chesapeake Bay!", "mark": "A honey bee|I lift each frame"}]},
  {"type": "page", "title": "Author 1: the blue crab", "pic": "chesapeake-bay-from-space",
   "alt": "A satellite photo of a big bay with land around it.",
   "text": CRAB,
   "ask": {"q": "How does this author want you to see the blue crab?",
           "choices": ["As a wonder hiding in plain sight",
                       "As a famous mascot that makes Maryland proud",
                       "As a creature in danger that needs saving"],
           "answer": "As a wonder hiding in plain sight",
           "proof": ["Yet many people who see its picture every day know very little about the real animal and its remarkable life.",
                     "The blue crab is a true swimmer.", "The name fits."],
           "pickHint": "The mascot is only how he starts. What does he turn to after the word “Yet”?",
           "hint": "Find a strong word that praises the crab itself.",
           "showWhy": "He opens with the mascot, then turns: people know little about the real animal. Words like remarkable and true swimmer show wonder.",
           "slot": "a", "fill": "wonder at the animal",
           "kind": "author's focus and feeling (trap: the opening hook)",
           "twin": {"text": "From a nature guide: Most people see the gray squirrel as a pest at the bird feeder. Few know it plants thousands of trees. It buries nuts and forgets many of them.",
                    "q": "How does this writer want you to see the squirrel?",
                    "choices": ["As a secret forest helper", "As a pest at the bird feeder", "As an animal with a poor memory"],
                    "answer": "As a secret forest helper",
                    "proof": ["Few know it plants thousands of trees.", "It buries nuts and forgets many of them."],
                    "hint": "The pest is how most people see it. What does the writer turn to?"}}},
  {"type": "page", "title": "Author 2: the waterman", "pic": "coiled-rope-on-boards",
   "alt": "A long rope coiled up on wooden boards.",
   "text": WATER,
   "ask": {"q": "What does this author follow?",
           "choices": ["The man doing the job, from before dawn",
                       "How a crab finds its food in the bay",
                       "The rules on how much he may catch"],
           "answer": "The man doing the job, from before dawn",
           "proof": ["It is hot, wet, heavy work, done over and over until the boat is full or the day's limit is reached.",
                     "He hauls them up one by one, empties them, rebaits them and drops them back.",
                     "A waterman's day usually starts long before sunrise.",
                     "By first light, his boat is already out on the water.",
                     "A waterman may set hundreds of pots, each marked by a colored float."],
           "pickHint": "Bait and a limit are mentioned. But who is doing things in most sentences?",
           "hint": "Find a sentence that tells what the waterman does.",
           "showWhy": "Most sentences follow the man: up before sunrise, hauling pots, heavy work. The crab is only what he catches.",
           "slot": "b", "fill": "the man's hard work",
           "kind": "author's focus (traps: true details that are not the focus)",
           "twin": {"text": "From a farmer's diary: Up at four to milk the cows. By noon my back aches from hauling hay. The cows never take a day off, so neither do I.",
                    "q": "What does this writer follow?",
                    "choices": ["His own long day of work", "How cows make milk", "Why hay is heavy"],
                    "answer": "His own long day of work",
                    "proof": ["By noon my back aches from hauling hay.", "Up at four to milk the cows.", "The cows never take a day off, so neither do I."],
                    "hint": "Who is doing things in each sentence?"}}},
  {"type": "page", "title": "Words that show feeling", "pic": "core-c45-b5-ch2",
   "alt": "Boys and men ride a workboat through steep waves past a lighthouse on iron legs.",
   "text": WORDS,
   "ask": {"q": "What do the strong words show about each author?",
           "choices": ["One writes with wonder; one shows a hard, brave job.",
                       "Both warn that the bay can be dangerous.",
                       "One loves crabs; the other dislikes the bay."],
           "answer": "One writes with wonder; one shows a hard, brave job.",
           "proof": [["Yet many people who see its picture every day know very little about the real animal and its remarkable life.", "The blue crab is a true swimmer."],
                     ["Winter oystering can be bitter.", "Spray freezes on the deck, and wind cuts through even the warmest coat.", "A sudden storm can turn the bay dangerous in minutes."]],
           "proofAll": True,
           "partNote": "Yes, that is one author's words. Now find strong words from the other one.",
           "pickHint": "Only one of them writes about danger. Does the waterman piece say he dislikes the bay?",
           "hint": "Find one strong word in each text: one of praise, one of hardship.",
           "showWhy": "Remarkable and true swimmer show wonder at the crab. Bitter, freezes and dangerous show how hard the job is, not that he dislikes it.",
           "kind": "word choice shows feeling (proofAll)",
           "twin": {"text": "A weather report: Snow, 8 inches, on Tuesday. A boy's diary: The whole world turned to sugar overnight, and we sledded till our toes went numb.",
                    "q": "What do the words show about each writer?",
                    "choices": ["One gives plain facts; one shows joy.", "Both are excited about the snow.", "Both only give the facts."],
                    "answer": "One gives plain facts; one shows joy.",
                    "proof": [["Snow, 8 inches, on Tuesday."], ["The whole world turned to sugar overnight, and we sledded till our toes went numb."]],
                    "proofAll": True, "partNote": "Now find the other writer's line.",
                    "hint": "Which line is only numbers? Which one paints a picture?"}}},
  {"type": "page", "title": "One fact, shaped two ways", "pic": "w48-check-source",
   "alt": "A boy compares two open books and a printed page with a magnifying glass while a friend looks on.",
   "text": LIMITS,
   "ask": {"q": "Both tell about limits on the catch. How does each author shape that fact?",
           "choices": ["One gives the reason they help; one lists them with the job's troubles.",
                       "Both say they are hurting the bay and its crabs badly.",
                       "One says there are rules; the other says there are none."],
           "answer": "One gives the reason they help; one lists them with the job's troubles.",
           "proof": [["The count helps Maryland and Virginia decide how many crabs watermen may take, especially how many females, so enough remain to lay eggs."],
                     ["Maryland sets limits on how many crabs and oysters may be taken and requires each waterman to hold a license.", "The work has changed a great deal."]],
           "proofAll": True,
           "partNote": "Yes, that is how one author tells it. Now find how the other one tells it.",
           "pickHint": "Read why the crab article says the count matters. Then read what comes before and after the limits in the waterman piece.",
           "hint": "Find the limits in each text. What reason or change sits next to them?",
           "showWhy": "The article tells the reason: enough females remain to lay eggs. The waterman piece puts limits among the changes that make his job harder. Same fact, two points.",
           "slot": "shape", "fill": "limits: why vs. one more change",
           "kind": "same fact shaped two ways (proofAll)",
           "twin": {"text": "A science book: Bees sting only to protect their hive. A beekeeper's diary: Three stings this week. Still, I would not trade this job.",
                    "q": "Both tell about stings. How does each writer shape that fact?",
                    "choices": ["One explains why; one shows it as part of a job he loves.", "Both say bees are too dangerous to keep.", "One says bees sting; the other says they never do."],
                    "answer": "One explains why; one shows it as part of a job he loves.",
                    "proof": [["Bees sting only to protect their hive."], ["Still, I would not trade this job.", "Three stings this week."]],
                    "proofAll": True, "partNote": "Now find how the other writer tells it.",
                    "hint": "Find the stings in each text. What comes with them?"}}},
  {"type": "page", "title": "How each one ends", "pic": "core-c45-b5-ch7",
   "alt": "At sunrise a man in a tallis davens by a window while boys sleep on the floor.",
   "text": ENDS,
   "ask": {"q": "What does each author leave you with at the end?",
           "choices": ["A lesson from the crab; a man's love for his work",
                       "A warning about crabs; a waterman's wish to quit",
                       "More facts on molting; more facts on boats"],
           "answer": "A lesson from the crab; a man's love for his work",
           "proof": [["Growing is not always comfortable, but the crab does it again and again.", "There is even something to learn from the crab's molting.", "To grow, it must leave behind a shell that has become too small."],
                     ["I can't imagine doing anything else.", "A waterman might say, 'The water's in my blood."]],
           "proofAll": True,
           "partNote": "Yes, that is one ending. Now find what the other ending leaves you with.",
           "pickHint": "Does the waterman want to quit? Read his very last words.",
           "hint": "Find the last idea in each text. Is it a fact, a lesson or a feeling?",
           "showWhy": "The article ends with a lesson: growing is hard, but the crab keeps growing. The waterman piece ends with his love: the water is in his blood. Endings show what each author cares about most.",
           "slot": "end", "fill": "a lesson; a love",
           "kind": "how each author ends (proofAll; trap: the opposite feeling)",
           "twin": {"text": "A news story ends: The race raised $40,000 for the hospital. A runner's diary ends: At mile 25 my legs quit, but I heard my father cheering, and I ran the last mile.",
                    "q": "What does each writer leave you with?",
                    "choices": ["The money raised; one runner's will to finish", "A list of winners; a runner who gave up", "The hospital's name; the runner's shoes"],
                    "answer": "The money raised; one runner's will to finish",
                    "proof": [["The race raised $40,000 for the hospital."], ["At mile 25 my legs quit, but I heard my father cheering, and I ran the last mile."]],
                    "proofAll": True, "partNote": "Now find how the other one ends.",
                    "hint": "Find the last line of each. Is it a number or a feeling?"}}},
  {"type": "twins"},
  {"type": "because", "pic": "w48-g7u1-opener",
   "alt": "A friendly school debate: two boys at small podiums while a teacher judges and classmates watch.",
   "q": "Dovid says: “Both texts are about crabs, so they say the same thing.” Is he right? Say it with the exact words.",
   "answers": [
    {"t": "No: same topic, but each puts something else in front", "ok": True},
    {"t": "Yes: same topic means same message", "why": "Same topic is not the same picture. Each author chose a different focus."},
    {"t": "No: the two texts disagree about the facts", "why": "They share facts. They do not argue about them."}],
   "proofs": [
    {"t": "It is hot, wet, heavy work, done over and over until the boat is full or the day's limit is reached.", "ok": True, "why": "The waterman piece puts the man's hard work in front. The article puts the animal in front."},
    {"t": "On the Chesapeake Bay, a person who makes his living catching crabs, oysters and fish is called a waterman.", "why": "That only names the job. It does not show what the author puts in front."},
    {"t": "Its picture is on T-shirts, road signs and restaurant menus all over Maryland.", "why": "That is only how the article opens, before it turns to the real animal."}]},
  {"type": "solved", "say": "Two authors, two pictures of one crab!", "stamp": "Compared!", "button": "A new case ▶",
   "pic": "core-map-chesapeake-bay", "alt": "A painted bird's-eye map of a wide bay with many rivers flowing in, marshes, boats and a harbor town, opening to the ocean."},
  {"type": "case", "title": "New case: The oyster, two ways", "pic": "boat-on-tidal-flat",
   "alt": "A wooden boat resting on the wet sand at the edge of the sea.",
   "text": OYSTER,
   "asks": [
    {"q": "What does each author put in front?",
     "choices": ["What the oyster does; what the man does with it", "How oysters eat; how oysters grow", "The bay's dirty water; the bay's storms"],
     "answer": "What the oyster does; what the man does with it",
     "proof": [["It cleans the water.", "Yet this quiet creature does one of the most important jobs in the Chesapeake.", "A single adult oyster can filter up to about 50 gallons of water a day."],
               ["Standing at the edge of a rocking boat, the waterman opens the tongs and closes them on the bottom.", "He pulls up a load of oysters and shell.", "Then he sorts them by hand, throwing back any that are too small."]],
     "proofAll": True, "partNote": "Yes, that is one author. Now find the other one's focus.",
     "pickHint": "Who or what is doing things in Text A? Who is doing things in Text B?",
     "hint": "Find one sentence about the oyster's work, and one about the man's.",
     "showWhy": "Text A follows the oyster and its job, cleaning water. Text B follows the man at work. Same animal, two focuses.",
     "slot": "focus", "label": "Focus:", "icon": "what", "kind": "focus of each author (proofAll)"},
    {"q": "How does Text A's author make a plain shell seem important?",
     "choices": ["He starts with how dull it looks, then turns to its big job.", "He tells about its bright eyes and its strong legs.", "He shows how hard it is for a waterman to catch."],
     "answer": "He starts with how dull it looks, then turns to its big job.",
     "proof": ["Yet this quiet creature does one of the most important jobs in the Chesapeake.", "An oyster does not look like much."],
     "pickHint": "Watch for the turn. Which word flips the picture?",
     "hint": "Find the sentence that starts with a turn word.",
     "showWhy": "First a lumpy gray shell with no eyes or legs. Then “Yet”: one of the most important jobs in the bay. The turn makes you care.",
     "slot": "shape", "label": "Shaped by:", "icon": "glass", "kind": "how the author shapes the topic (structure)"},
    {"q": "Which detail did Text A's author choose to amaze you?",
     "choices": ["A single shell can clean a tub's worth each day.", "Small oysters get thrown back into the water.", "The man works standing on a rocking boat."],
     "answer": "A single shell can clean a tub's worth each day.",
     "proof": ["A single adult oyster can filter up to about 50 gallons of water a day.", "That is more than a bathtub full."],
     "pickHint": "The rocking boat is Text B's. Which number in Text A is meant to surprise you?",
     "hint": "Find a number, and what the author compares it to.",
     "showWhy": "Fifty gallons is hard to picture, so the author compares it to a bathtub. He chose that detail to show the oyster's big job.",
     "slot": "words", "label": "Chosen detail:", "icon": "who", "kind": "a detail chosen for effect"}]},
  {"type": "check", "title": "Two new texts. You do it alone!", "unseen": True,
   "pic": "core-c45-b5-cover", "picAfter": True,
   "alt": "A lighthouse on iron legs stands in a stormy bay at night.",
   "text": LIGHT,
   "asks": [
    {"q": "What does each author follow?",
     "choices": ["The building's story; one man's days in it", "Its age; how far ships could see it", "How the light works; how to polish glass"],
     "answer": "The building's story; one man's days in it",
     "proof": [["It was built in 1875.", "Today the light runs by itself, and no keeper lives there.", "It is the last one of its kind in the bay still standing in its first spot.", "Thomas Point Shoal Light stands in the bay near Annapolis.", "It is a six-sided wooden cottage on iron legs."],
               ["For three weeks at a time, I lived in that little house over the water.", "I polished the lens every morning until it shone.", "In a storm, the whole cottage shook, and ice piled against the legs."]],
     "proofAll": True,
     "slot": "focus", "label": "Focus:", "icon": "what"},
    {"q": "Which line shows the second writer's love for the place?",
     "choices": ["He could not take his eyes off it when he left.", "The cottage shook in storms.", "He stayed three weeks at a time."],
     "answer": "He could not take his eyes off it when he left.",
     "proof": ["When my boat came to take me home, I always looked back at my light.", "I polished the lens every morning until it shone."],
     "slot": "words", "label": "Feeling:", "icon": "who"},
    {"q": "Which fact do both writers give?",
     "choices": ["It was a small home on legs in the bay.", "It was built in 1875.", "Ice piled against it in winter."],
     "answer": "It was a small home on legs in the bay.",
     "proof": [["It is a six-sided wooden cottage on iron legs."],
               ["In a storm, the whole cottage shook, and ice piled against the legs.", "For three weeks at a time, I lived in that little house over the water."]],
     "proofAll": True,
     "slot": "same", "label": "Shared:", "icon": "glass"}]},
  {"type": "done", "say": "You can show how two authors shape the same topic!",
   "pic": "w48-close-case", "alt": "A boy finishes a short speech to his class, one hand open, while classmates listen."}
 ],
 "nextDay": {
  "title": "Tomorrow's two texts", "unseen": True, "pic": "fort-mchenry-flag", "picAfter": True,
  "alt": "The American flag flies over the brick walls of Fort McHenry in Baltimore.",
  "text": FORT,
  "asks": [
   {"q": "What does each author follow?",
    "choices": ["The facts of the attack; how the night felt inside", "The flag's size; the rain", "Why the British came; how the fort was built"],
    "answer": "The facts of the attack; how the night felt inside",
    "proof": [["In September 1814, British ships fired on Fort McHenry for about twenty-five hours.", "The fort did not fall."],
              ["All night the shells screamed over our heads.", "We could do nothing but wait in the rain."]],
    "proofAll": True,
    "slot": "focus", "label": "Focus:", "icon": "what"},
   {"q": "Which words show the second writer's feeling?",
    "choices": ["Joy so big it wore out their throats", "Ships fired for about twenty-five hours", "The flag was thirty by forty-two feet"],
    "answer": "Joy so big it wore out their throats",
    "proof": ["When dawn came and our flag was still up, the men cheered until their voices gave out.", "All night the shells screamed over our heads."],
    "slot": "words", "label": "Feeling:", "icon": "who"}]
 },
 "pictures": {
  "note": "Every screen has a picture, all from the school art library: a painted map of the Chesapeake (hook, solved), a satellite photo of the bay (the crab article), a coiled rope (the waterman's lines), a workboat in steep waves (hard words), a dawn scene (endings), a boat on the sand (oysters), beekeeping (watch), the Beacon boys checking sources, sorting evidence, debating and speaking, source cards (tip), a lighthouse on iron legs in a storm (check, shown after he answers) and the flag over Fort McHenry (tomorrow, shown after he answers). The library has no photo of a blue crab or of a waterman hauling crab pots; see open.",
  "orders": []
 },
 "credits": [
  "The Blue Crab, A Waterman's Year and Oyster Reefs: Tashbar original library texts C68.BAY.02, C68.BAY.04 and C68.BAY.03 (The Chesapeake Bay set).",
  "The review, the bees, the twins, the lighthouse and the Fort McHenry texts: written for this lesson (source: original). The keeper and the soldier are made up; Thomas Point Shoal Light and the 1814 attack are real.",
  "Pictures: Tashbar art library (made for Tashbar Baltimore with an AI image tool, owned by the school; photos under the Pixabay Content License, Library of Congress or public domain)."
 ],
 "reviewGame": {"decision": "skill pack", "why": "Matching each of two short texts to its focus and its feeling gets quick with many short pairs."},
 "gates": {"g1_skill": None, "g2_learningNotInstructions": None, "g3_understandsRightAway": None, "g4_clearWords": None,
           "g5_noConfusion": None, "g6_flow": None, "g7_realTeaching": None, "g8_fairContent": None, "g9_graphics": None,
           "g10_interesting": None, "g11_connection": None, "g12_independentProof": None}
}
json.dump(L, open(RR + '/lessons/T-0042.json', 'w'), ensure_ascii=False, indent=1)
print('ok')
