# G4-LANG.GRAM: Grade 4 grammar (LANG.GRAM.L05.02 progressive verbs, .03 modals, .04 adjective order), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... Boys learning and producing: building, explaining, solving."
**One line:** a Grade 4 boy BUILDS progressive verbs on a past / now / later timeline and fixes a note, WRITES the rules for a bus trip with can, may and must, and LINES UP describing words for a lost-and-found sign; in every lesson he taps the reason twice.

## Read this first
- **Where it lives (master prompt 4.2):** `src/U_G4_LANG_GRAM.html` only. `L(id, ...)` replaces the Core Growth versions in `src/CoreDataG3.html` and `src/CoreDataG4.html` (left untouched). None of the three is on `tests/quality-baseline.json`. LANG.GRAM.L05.01 (Tense Lock) is an older page lesson, not in this set.
- **Check questions** (fixed, read with `buildMission`): .02 name the kind ("were studying" = past progressive, "am packing" = present progressive), pick the helper ("Shmuli and Avi ___ sweeping" = were). .03 "can" = able to, "must" for a law, "may" = maybe in "she may be asleep". .04 build "lovely little wooden box", "lovely old blue coat", "huge brown wooden table". All right and fair; every mc answer counts as taught. Hints were left as they are (no hint gives an answer away).
- **Band E45:** each lesson has "tap the reason" (why) on 2 Try it activities.
- **Kit:** timeline, cloze, edit, sort, write, match, evidence, dictation, tiles. Every activity passes `err()`; the three write screens were probed.

## The plan
| | .02 progressive verbs | .03 can, may, must | .04 adjective order |
|---|---|---|---|
| What a skilled writer DOES | Asks when (past, now, later) and who (one or more), picks the helper, adds -ing | Reads the situation (able, rule, choice, maybe) and picks the word that says it | Knows each describing word's kind and lines them up: opinion, size, age, color, material |
| Style | `build` | `workshop` | `discover` |
| Setting | Five o'clock Erev Shabbos: Zeidy's snapshot of the kitchen | Rabbi Peretz writes the class bus-trip rules | The shul's Lost and Found sign; Zeidy's kiddush cup |
| Hook | `story`, no buttons (the snapshot) | `wouldyou`, 2 buttons (may or must on the sign) | `puzzle`, no buttons (a red big balloon or a big red balloon) |
| Learn | timeline (yesterday, now, next week) · cloze (the helper) | match (word and meaning) · evidence (may = maybe) · the bus sign | the order chart · sort (size, color, material) · tiles (build in order) |
| Try it (why) | edit (why) · sort past/present/future (why) · write (what someone was doing at five) | cloze (why) · edit (why) · dictation · write (a bus rule) | edit, swap the order (why) · dictation (why) · write (the lost-bag sign) |
| Real making | timeline, write | dictation, write | dictation, write |
| New words | progressive, helper | modal | (opinion, material: on the chart) |

## Every text, in full (the built data)
### LANG.GRAM.L05.02 Was Running, Will Be Running (`build`)
- **today:** Show an action that keeps going
- **Hook** (`story`, pic 🕔, no buttons): m scene {type:'scene',e:'🕔🍲',t:'Five o’clock, Erev Shabbos. Ima stirs the soup. Eli peels potatoes. Dovi sets the table.'} · t: "Snap! Zeidy takes a picture at five o’clock." · q: "What was everyone doing when the picture was taken?" · pay: "They *were* stirring, peeling, setting. Those verbs keep *going*!"
- **Learn 1** t: "A *progressive* verb: a helper plus a verb with -ing." act `timeline` {q:'Dovi sets the table: yesterday, now, and next week.',start:'Long ago',end:'Later',cards:['Yesterday','Right now','Next week'],open:3,events:[['Dovi was setting the table.',0,'Was points back.'],['Dovi is setting the table.',1,'Is means right now.'],['Dovi will be setting the table.',2,'Will be points ahead.']]} · say: "Put each sentence on its time." · how: "Look at the helper word: was, is, or will be.,The -ing verb stays the same."
- **Learn 2** t: "Pick the *helper*: who is it, and when?" act `cloze` {t:'The twins ___ folding napkins when Zeidy came in.',o:['were','was','is'],a:'were'} · say: "Fill in the helper that fits." · how: "Two boys: use the word for more than one.,When did it happen? Look at came."
- **Try 1** `edit` {q:'Eli’s note about five o’clock.',t:'At five, Eli were peeling potatoes. I was stir the soup.',fix:[{at:'were',to:'was',o:['is','be'],why:'One boy in the past takes was.'},{at:'stir',to:'stirring',o:['stirred','stirs'],why:'After was, the verb ends in -ing.'}],why:{q:'Why does was need -ing after it?',o:['It shows the action kept going','It makes the word longer','It is a question'],a:'It shows the action kept going'}} · say: "Find the two mistakes. Tap each one and fix it." · how: "Check each helper: who, and when?,After the helper, the verb needs -ing."
- **Try 2** `sort` {bins:['Past','Present','Future'],cards:[['We were singing zemiros.',0],['Abba is lighting the candles.',1],['The guests will be arriving soon.',2],['I am pouring the grape juice.',1],['Bubby was baking all day.',0],['We will be eating at seven.',2]],why:{q:'Why is “will be arriving” future?',o:['Will points to later','It ends in -ing','It has three words'],a:'Will points to later'}} · say: "Sort each sentence by its time." · how: "Find the helper word first.,Was or were: past. Am, is, are: now. Will be: later."
- **Try 3** `write` {q:'What was someone in your family doing at five o’clock on Friday?',start:'At five o’clock on Friday,',keys:[{w:['was','were'],tip:'Use was or were: it happened in the past.'},{w:['cooking','baking','cleaning','setting','peeling','stirring','sweeping','reading','learning','washing','folding','polishing','getting','helping','making','singing','showering','dressing','playing','shining','putting','cutting','mopping','vacuuming','bathing','davening','shopping','packing'],tip:'Add a verb that ends in -ing.'}],min:3,max:16,caps:true,model:'At five o’clock on Friday, my brother was polishing the candlesticks.'} · say: "Write what someone was doing at five." · how: "Who was it? Was or were?,Then a verb with -ing."
- **done:** "A helper plus -ing shows an action that keeps *going*."

### LANG.GRAM.L05.03 Can, May, Must (`workshop`)
- **today:** Use can, may and must to say what you mean
- **Hook** (`wouldyou`, pic 🚌): m scene {type:'scene',e:'🚌📋',t:'Rabbi Peretz writes the rules for the class bus trip.'} · t: "Two signs for the bus. Which sounds stronger?" · q: "Which sign is a real rule?" · o: ['You may wear a seatbelt.','You must wear a seatbelt.'] · pay: "*Must* is a rule. *May* lets you choose. One small word changes everything."
- **Learn 1** t: "Each *modal* word changes the meaning." act `match` {pairs:[['can','able to'],['must','have to'],['may','allowed to, or maybe']]} · say: "Match each word to what it means." · how: "Can is about being able.,Must is a rule. May is a choice, or a maybe."
- **Learn 2** t: "*May* has two meanings: allowed, or *maybe*." act `evidence` {q:'In which sentence does may mean maybe?',p:['You may sit next to a friend.','It may rain at the zoo.','You may bring one snack.'],a:1,look:'a may that means maybe'} · say: "Tap the sentence where may means maybe." · how: "Try saying maybe in its place.,Does it still make sense?"
- **Learn 3** t: "A *rule* on a sign uses must." m scene: "Bus sign: Everyone must stay seated while the bus moves."
- **Try 1** `cloze` {t:'The bus leaves at nine. Everyone ___ be on time.',o:['must','may','can'],a:'must',why:{q:'Why must?',o:['It is a rule','It is a choice','It is about being strong'],a:'It is a rule'}} · say: "Fill in the word for a rule." · how: "Is it a choice, or a rule?,A rule takes must."
- **Try 2** `edit` {q:'Rabbi Peretz checks the sign.',t:'Boys must bring a snack if they want one.',fix:[{at:'must',to:'may',o:['can’t','will'],why:'If they want: that is a choice.'}],why:{q:'Why not must?',o:['It is a choice','It is a rule','It is about being able'],a:'It is a choice'}} · say: "Find the wrong word. Tap it and fix it." · how: "Read the end: if they want one.,Is it a rule or a choice?"
- **Try 3** `dictation` {q:'Rabbi Peretz reads one more rule.',hear:'You may sit with a friend on the bus.',w:['You','may','sit','with','a','friend','on','the','bus.'],extra:['must','can']} · say: "Build the rule you hear." · how: "Listen for the small word after You.,Is it a choice or a rule?"
- **Try 4** `write` {q:'Write one more rule for the bus trip.',start:'On the bus, everyone must',keys:[{w:['sit','stay','wear','keep','listen','be','hold','talk','use','help','clean','take','put','say','raise','face','buckle','speak','have','follow','go','stand','wait','bring','eat','look','show','share','thank'],tip:'Tell what everyone must do.'}],min:2,max:14,caps:true,model:'On the bus, everyone must stay in his seat.'} · say: "Finish the bus rule." · how: "A rule: something everyone has to do.,End with a period."
- **done:** "*Can* is able, *must* is a rule, *may* is a choice or a maybe."

### LANG.GRAM.L05.04 Big Old Red Truck (`discover`)
- **today:** Put describing words in the right order
- **Hook** (`puzzle`, pic 🎈, no buttons): m scene {type:'scene',e:'🎈',t:'A: a red big balloon   ·   B: a big red balloon'} · t: "Say both out loud." · q: "What do you notice?" · pay: "B sounds right! *Size* comes before *color*. Describing words have an *order*."
- **Learn 1** t: "Describing words line up in an *order*." m tiles: "undefined"
- **Learn 2** t: "Find each word’s *kind*." act `sort` {bins:['Size','Color','Material'],cards:[['huge',0],['tiny',0],['green',1],['silver',1],['wooden',2],['leather',2]]} · say: "Sort each word by its kind." · how: "Size: how big? Color: what color?,Material: what is it made of?"
- **Learn 3** t: "Build it in *order*: kind by kind." act `tiles` {q:'Moshe’s lost frog toy.',w:['a','funny','small','green','frog'],extra:['plastic']} · say: "Build the words in the right order." · how: "Opinion first: funny.,Then size, then color."
- **Try 1** `edit` {q:'The Lost and Found sign at shul.',t:'Found: a blue small hat in the coat room.',fix:[{at:'blue',to:'small',o:['big','tall'],why:'Size comes first.'},{at:'small',to:'blue',o:['red','tiny'],why:'Then color.'}],why:{q:'Why does small come before blue?',o:['Size comes before color','Small is a shorter word','Blue is a nicer word'],a:'Size comes before color'}} · say: "Fix the order of the two describing words." · how: "Find the size word and the color word.,Which kind comes first?"
- **Try 2** `dictation` {q:'Zeidy tells about his kiddush cup.',hear:'Zeidy has a shiny old silver cup.',w:['Zeidy','has','a','shiny','old','silver','cup.'],extra:['silver,','olds'],why:{q:'Why does old come before silver?',o:['Age comes before material','Silver is longer','Old is a nicer word'],a:'Age comes before material'}} · say: "Build what Zeidy says, in order." · how: "Opinion, then age, then material.,The thing comes last."
- **Try 3** `write` {q:'Write the sign for a lost bag. Use these words: big, black, leather.',start:'Lost: a',keys:[{w:['big black leather'],tip:'Size, then color, then material.'},{w:['bag'],tip:'Say what was lost: a bag.'}],traps:[{w:['black big','leather black','leather big','black leather big','big leather black'],tip:'Check the order: size, color, material.'}],min:3,max:12,caps:true,model:'Lost: a big black leather bag.'} · say: "Write the lost-bag sign." · how: "Size first, then color, then material.,End with a period."
- **done:** "Opinion, size, age, color, material: describing words in *order*."


## Checks
- Gate: all three pass every Round 2 rule (incl. why for E45); styles, hooks, first Try kinds differ; guess buttons only in .03; no chant, no "Who's right?", no mis.
- Capped list: no hop, no order strip; tiles once (.04 learn); sort + match at most 1 per lesson. Wrapper words: none.
- Visual support: time order (.02) HIGH, built on the timeline with start and end.

## Reviews
(waiting)
