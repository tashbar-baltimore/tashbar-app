# Level 3 Word Study, units 17-19 (seat WS3). Rewritten 2026-12-20: each sort is the unit's real choice
# (double or not; drop the e or double; change y or keep it), with the letters that decide hidden, so he sorts by knowing the word.
P = '/pics/'
def S(n, name, pieces): return {'pic': P + 'ws3-u%02d-%s.webp' % (n, name), 'alt': '', 'grows': {'pieces': [P + p + '.webp' for p in pieces]}}
def pose(n, k): return {'name': n.capitalize(), 'pic': P + 'ws-pose-%s-%s.webp' % (n, k)}
HOME = 'Ask Ima or Abba to say the 10 words. Spell each one.'
MID = '(?<=[aeiou])[^aeiou]+(?=(ing|ed)$)'   # hides what comes between the vowel and the ending: ho?ing (hoping or hopping?)
U = {}

U[17] = dict(
 skill="I can double the last letter before -ing and -ed.",
 builds="Level 3, Unit 16: -ed and -ing",
 scene=S(17, 'pool', ['ws-w-goggles'] * 8),
 act="The short word stands on the diving board; he decides if the last letter doubles, then adds the ending; the boy dives in.",
 groups=[
  {'bin': 'double it', 'tap': 'double', 'tapSay': 'Tap the words with a double letter.', 'blank': MID, 'words': ['hopping', 'stopped', 'running', 'swimming', 'planned', 'clapped']},
  {'bin': 'just add', 'tap': 'add', 'tapSay': 'Tap the words that just add the end.', 'blank': MID, 'words': ['camping', 'dusted', 'hunting', 'kicked']}],
 SENT={'hopping': 'The frog is ___ from rock to rock.', 'stopped': 'The bus ___.', 'running': 'He is ___ to catch the bus.', 'swimming': 'We went ___ in the pool.',
  'planned': 'We ___ a trip.', 'clapped': 'Everyone ___ their hands.', 'camping': 'We went ___ in a tent.', 'dusted': 'I ___ the shelf.',
  'hunting': 'He is ___ for his hat.', 'kicked': 'He ___ the ball.'},
 CLUE={'planned': 'made a plan for', 'clapped': 'hit hands together', 'camping': 'sleeping in a tent outside', 'dusted': 'wiped the dust off', 'hunting': 'looking hard for something'},
 RHY=[['mopped', ['stopped', 'hopped'], ['clapped', 'running']], ['trapped', ['clapped', 'napped'], ['camping', 'planned']], ['picked', ['kicked', 'ticked'], ['dusted', 'swimming']]],
 warm=[['jumped', 'He jumped up.'], ['rested', 'We rested.']],
 review=[['played', 'We played.'], ['asking', 'He is asking.']],
 heart=[['began', 'It began to rain.'], ['until', 'Wait until two.'], ['almost', 'I am almost done.']],
 sortSay="Tap 🔊 to hear it. Double or not?", sortHint="Short vowel, one last letter: double it.",
 hook={'label': 'Pool', 'title': 'Who is next on the board?', 'pic': P + 'ws3-u17-pool.webp', 'alt': 'An indoor pool with a diving board',
  'pair': [{'text': 'Swim, <b>swimming</b>.'}, {'text': 'Camp, <b>camping</b>.'}], 'point': 'One short vowel, one last letter: double it.'},
 hookb={'kind': 'pick', 'say': 'Which one is spelled right?', 'show': '<p class="spsent">He is ___ fast.</p>', 'opts': ['runing', 'running'], 'right': 1, 'n': 'running',
  'why': 'run: short u, one n. Double it: <b>running</b>.', 'pay': 'Running has nn!'},
 teach=[
  {'label': 'ing', 'title': '<em>hop</em> + ing.', 'parts': ['hop', 'p', 'ing'], 'notes': ['hop: short o, one p at the end.', 'Double the p.', 'Add ing.'], 'end': 'hopping. Two p\'s keep the o short.'},
  {'label': 'ed', 'title': 'Now <em>plan</em> + ed.', 'parts': ['plan', 'n', 'ed'], 'notes': ['plan: short a, one n.', 'Double the n.', 'Add ed.'], 'end': 'planned.'},
  {'label': 'no', 'title': 'But <em>camp</em> + ing.', 'parts': ['camp', 'ing'], 'notes': ['camp ends with two letters, m and p.', 'No doubling. Just add ing.'], 'end': 'Two last letters: do not double.'}],
 who={'kind': 'who', 'say': 'How do you spell "kicked"? Who\'s right?', 'show': '<p class="spsent">He ___ the ball.</p>',
  'opts': [dict(pose('dovid', 'think'), say='kicked'), dict(pose('avi', 'think'), say='kickked')], 'c': 'kiked', 'right': 0,
  'why': 'kick ends with ck: two letters. Just add ed.', 'pay': 'Dovid just added ed!', 'hint': 'Does kick end with one letter?'},
 we3={'w': 'swimming', 'hint': 'swim + m + ing.'},
 par={'who': 'Dovid', 'pic': P + 'ws3-u17-pool.webp', 'alt': 'The pool',
  'text': 'We planed a trip to the pool. We went swiming. Then the rain stoped. We all claped. Next week we go campping. I dustted my bag.',
  'fix': [['planed', 'planned'], ['swiming', 'swimming'], ['stoped', 'stopped'], ['claped', 'clapped'], ['campping', 'camping'], ['dustted', 'dusted']]},
 oops={'say': 'Naftali wrote huntting. Why is it wrong?', 'pic': P + 'ws-pose-naftali-write.webp', 'alt': 'Naftali', 'wrote': 'He is <b>huntting</b> for his hat.',
  'opts': ['hunt ends with two letters: do not double.', 'It needs ed.', 'It starts with wh.'], 'right': 0, 'n': 't', 'why': 'hunt + ing = <b>hunting</b>.', 'pay': 'Hunting has one t!', 'w': 'hunting'},
 done={'say': 'I can double the last letter!', 'pic': P + 'ws3-u17-pool.webp', 'alt': 'Everyone in the pool', 'home': HOME},
 teams='ing|ed|ck|sw|st|pl|cl',
 say={'hopping': 'hop · ping', 'running': 'run · ning', 'swimming': 'swim · ming', 'camping': 'camp · ing', 'dusted': 'dust · ed', 'hunting': 'hunt · ing'},
 reteach={'way': 'the 1-1-1 check', 'teach': [
  {'label': '111', 'title': 'Check <em>stop</em>.', 'parts': ['st', 'o', 'p'], 'notes': ['stop: one beat.', 'One vowel: o.', 'One letter after it: p.'], 'end': 'Yes, yes, yes: double it. stopped.'},
  {'label': '111b', 'title': 'Check <em>dust</em>.', 'parts': ['d', 'u', 'st'], 'notes': ['dust: one beat.', 'One vowel: u.', 'Two letters after it: s, t.'], 'end': 'No: do not double. dusted.'}]})

U[18] = dict(
 skill="I can drop the e before -ing and -ed.",
 builds="Level 3, Unit 17: double the last letter",
 scene=S(18, 'bakery', ['ws-w-bun', 'ws-w-pretzel', 'ws-w-toast', 'challah-on-shabbos-tray', 'ws-w-bun', 'ws-w-pretzel', 'ws-w-toast', 'ws-w-flour']),
 act="The word sits on the dough; he drags the silent e off into the flour bin (or doubles the last letter when there is no e), then puts the ending on; a fresh bake comes out of the oven.",
 groups=[
  {'bin': 'drop the e', 'tap': 'drop e', 'tapSay': 'Tap the words that dropped an e.', 'blank': MID, 'words': ['baking', 'hoping', 'riding', 'smiled', 'skating', 'shining']},
  {'bin': 'double it', 'tap': 'double', 'tapSay': 'Tap the words with a double letter.', 'blank': MID, 'words': ['napping', 'tapping', 'hugged', 'wagged']}],
 SENT={'baking': 'Ima is ___ challah.', 'hoping': 'I am ___ for snow.', 'riding': 'He is ___ his bike to school.', 'smiled': 'The baby ___ at me.',
  'skating': 'We went ___.', 'shining': 'The sun is ___.', 'napping': 'The baby is ___ in his crib.', 'tapping': 'Who is ___ on the door?',
  'hugged': 'He ___ his Zaidy.', 'wagged': 'The dog ___ its tail.'},
 CLUE={'skating': 'gliding on ice', 'smiled': 'made a happy face', 'shining': 'giving off light', 'hugged': 'held someone close', 'napping': 'sleeping for a short time'},
 RHY=[['gliding', ['riding', 'hiding'], ['napping', 'smiled']], ['clapping', ['napping', 'tapping'], ['shining', 'hoping']], ['taking', ['baking', 'making'], ['wagged', 'hugged']]],
 warm=[['hopping', 'The frog is hopping.'], ['planned', 'We planned it.']],
 review=[['stopped', 'The car stopped.'], ['running', 'He is running.']],
 heart=[['tomorrow', 'See you tomorrow.'], ['together', 'We work together.'], ['nothing', 'There is nothing left.']],
 sortSay="Tap 🔊 to hear it. Drop the e, or double?", sortHint="Long vowel: drop the e. Short: double.",
 hook={'label': 'Bakery', 'title': 'The bakery case is empty!', 'pic': P + 'ws3-u18-bakery.webp', 'alt': 'A kosher bakery with an empty case',
  'pair': [{'text': 'Bake, <b>baking</b>.'}, {'text': 'Nap, <b>napping</b>.'}], 'point': 'A word with silent e: drop the e, then add the ending.'},
 hookb={'kind': 'pick', 'say': 'Which one is spelled right?', 'show': '<p class="spsent">Ima is ___ challah.</p>', 'opts': ['bakeing', 'baking'], 'right': 1, 'n': 'baking',
  'why': 'Drop the e. The a still says its name: <b>baking</b>.', 'pay': 'Baking drops the e!'},
 teach=[
  {'label': 'ing', 'title': '<em>ride</em> + ing.', 'parts': ['rid', 'ing'], 'notes': ['ride: drop the silent e. rid.', 'Add ing. The i still says its name.'], 'end': 'riding.'},
  {'label': 'ed', 'title': 'Now <em>smile</em> + ed.', 'parts': ['smil', 'ed'], 'notes': ['smile: drop the e. smil.', 'Add ed.'], 'end': 'smiled: one e, not two.'},
  {'label': 'vs', 'title': '<em>hoping</em> or <em>hopping</em>?', 'parts': ['hope', 'hop'], 'notes': ['hope has silent e: drop it. hoping.', 'hop is short: double it. hopping.'], 'end': 'One p: long o. Two p\'s: short o.'}],
 who={'kind': 'who', 'say': 'How do you spell "skating"? Who\'s right?', 'show': '<p class="spsent">We went ___.</p>',
  'opts': [dict(pose('chaim', 'think'), say='skateing'), dict(pose('naftali', 'write'), say='skating')], 'c': 'skatting', 'right': 1,
  'why': 'skate: drop the e, add ing.', 'pay': 'Naftali dropped the e!', 'hint': 'Does skate end with silent e?'},
 we3={'w': 'hugged', 'hint': 'hug: short u. Double the g.'},
 par={'who': 'Chaim', 'pic': P + 'ws3-u18-bakery.webp', 'alt': 'The bakery',
  'text': 'Ima was bakeing. The sun was shineing. The baby was naping. Dovid smileed. The dog waged its tail. I was hopping for more.',
  'fix': [['bakeing', 'baking'], ['shineing', 'shining'], ['naping', 'napping'], ['smileed', 'smiled'], ['waged', 'wagged'], ['hopping', 'hoping']]},
 oops={'say': 'Avi wrote rideing. Why is it wrong?', 'pic': P + 'ws-pose-avi-worried.webp', 'alt': 'Avi', 'wrote': 'He is <b>rideing</b> his bike.',
  'opts': ['Drop the silent e before ing.', 'Double the d.', 'It needs ed.'], 'right': 0, 'n': 'e', 'why': 'ride: drop e, add ing: <b>riding</b>.', 'pay': 'Riding drops the e!', 'w': 'riding'},
 done={'say': 'I can drop the e!', 'pic': P + 'ws3-u18-bakery.webp', 'alt': 'The bakery case full', 'home': HOME},
 teams='ing|ed|sk|sh|sm|gr',
 say={'baking': 'bak · ing', 'hoping': 'hop · ing (long o)', 'riding': 'rid · ing (long i)', 'skating': 'skat · ing', 'shining': 'shin · ing (long i)', 'napping': 'nap · ping', 'tapping': 'tap · ping'},
 reteach={'way': 'the e jumps off when the ending jumps on', 'teach': [
  {'label': 'jump', 'title': 'The ending starts with a vowel: <em>smile</em> + ed.', 'parts': ['smil', 'ed'], 'notes': ['smile ends with e. The e goes.', 'Add ed. smiled.'], 'end': 'Ending starts with a vowel: drop the e.'},
  {'label': 'jump2', 'title': 'No e? Check <em>nap</em>.', 'parts': ['nap', 'p', 'ing'], 'notes': ['nap: short a, one p, no e.', 'Double the p.', 'napping.'], 'end': 'No e to drop: use the double rule.'}]})

U[19] = dict(
 skill="I can change y to i before an ending.",
 builds="Level 3, Unit 15: y to ies",
 scene=S(19, 'laundry', ['ws-w-shirt', 'ws-w-blanket', 'ws-w-napkin', 'ws-w-sleeve', 'ws-w-shirt', 'ws-w-blanket', 'ws-w-napkin', 'ws-w-shirt']),
 act="Each wet item on the line has a word ending in y on its tag; he changes y to i (or keeps it before -ing) and pins on the ending; the item dries in the sun.",
 groups=[
  {'bin': 'y changed to i', 'tap': 'i', 'tapSay': 'Tap the words where y became i.', 'blank': '[iy](ed|er|est|ing)$', 'words': ['cried', 'tried', 'carried', 'hurried', 'happier', 'busiest']},
  {'bin': 'kept the y', 'tap': 'y', 'tapSay': 'Tap the words that kept the y.', 'blank': '[iy](ed|er|est|ing)$', 'words': ['crying', 'carrying', 'studying', 'stayed']}],
 SENT={'cried': 'The baby ___ when he fell.', 'tried': 'I ___ my best.', 'stayed': 'We ___ home on Sunday.', 'carried': 'He ___ the bag.',
  'hurried': 'We ___ to shul.', 'happier': 'Now I am ___ than before.', 'busiest': 'Friday is our ___ day.', 'crying': 'Why is the baby ___? Is he sad?',
  'carrying': 'He is ___ a box.', 'studying': 'I am ___ my words.'},
 CLUE={'hurried': 'went fast', 'studying': 'learning for a test', 'busiest': 'with the most to do', 'carried': 'held and took along', 'happier': 'more glad'},
 RHY=[['spied', ['tried', 'cried'], ['busiest', 'carrying']], ['frying', ['crying', 'drying'], ['stayed', 'happier']], ['worried', ['hurried', 'scurried'], ['studying', 'tried']]],
 warm=[['baking', 'Ima is baking.'], ['smiled', 'He smiled.']],
 review=[['pennies', 'I have pennies.'], ['days', 'Two days left.']],
 heart=[['carry', 'Can you carry it?'], ['study', 'We study Chumash.'], ['happy', 'I am happy.']],
 sortSay="Tap 🔊 to hear it. Did the y change?", sortHint="Vowel before y, or ing: keep y.",
 hook={'label': 'Laundry', 'title': 'Everything on the line is wet!', 'pic': P + 'ws3-u19-laundry.webp', 'alt': 'A backyard with an empty clothesline',
  'pair': [{'text': 'Cry, <b>cried</b>.'}, {'text': 'Cry, <b>crying</b>.'}], 'point': 'Change y to <b>i</b> before an ending. Keep y before <b>ing</b>.'},
 hookb={'kind': 'pick', 'say': 'Which one is spelled right?', 'show': '<p class="spsent">I ___ my best.</p>', 'opts': ['tryed', 'tried'], 'right': 1, 'n': 'tried',
  'why': 'try: r before y. Change y to i, add ed: <b>tried</b>.', 'pay': 'Tried has i!'},
 teach=[
  {'label': 'ed', 'title': '<em>carry</em> + ed.', 'parts': ['carr', 'ied'], 'notes': ['carry: r before y. y goes. carr.', 'Put i, then ed.'], 'end': 'carried.'},
  {'label': 'er', 'title': 'Now <em>happy</em> + er.', 'parts': ['happ', 'ier'], 'notes': ['happy: p before y. y goes. happ.', 'Put i, then er.'], 'end': 'happier.'},
  {'label': 'ing', 'title': 'But <em>carry</em> + ing.', 'parts': ['carry', 'ing'], 'notes': ['carry.', 'ing: keep the y! No i next to i.'], 'end': 'carrying keeps the y.'}],
 who={'kind': 'who', 'say': 'How do you spell "studying"? Who\'s right?', 'show': '<p class="spsent">I am ___ my words.</p>',
  'opts': [dict(pose('avi', 'think'), say='studiing'), dict(pose('dovid', 'think'), say='studying')], 'c': 'studing', 'right': 1,
  'why': 'Before ing, keep the y: study + ing.', 'pay': 'Dovid kept the y!', 'hint': 'Which ending is it?'},
 we3={'w': 'hurried', 'hint': 'hurry: y to i, add ed.'},
 par={'who': 'Avi', 'pic': P + 'ws3-u19-laundry.webp', 'alt': 'The laundry line',
  'text': 'Friday is the busyest day. We hurryed home. I caried the bag. I was carriing a box too. We stayd home to rest. I was happyer than ever.',
  'fix': [['busyest', 'busiest'], ['hurryed', 'hurried'], ['caried', 'carried'], ['carriing', 'carrying'], ['stayd', 'stayed'], ['happyer', 'happier']]},
 oops={'say': 'Chaim wrote cryed. Why is it wrong?', 'pic': P + 'ws-pose-chaim-think.webp', 'alt': 'Chaim', 'wrote': 'The baby <b>cryed</b>.',
  'opts': ['r comes before y: change y to i, then ed.', 'It needs two r\'s.', 'It ends with ing.'], 'right': 0, 'n': 'i', 'why': 'cry: y to i, add ed: <b>cried</b>.', 'pay': 'Cried has i!', 'w': 'cried'},
 done={'say': 'I can change y to i!', 'pic': P + 'ws3-u19-laundry.webp', 'alt': 'Everything dry on the line', 'home': HOME},
 teams='ied|ier|iest|ing|rr|cr|tr|dr',
 say={'carried': 'car · ried', 'hurried': 'hur · ried', 'happier': 'hap · pi · er', 'busiest': 'bus · i · est', 'carrying': 'car · ry · ing', 'studying': 'stud · y · ing'},
 reteach={'way': 'cover the y, look left, then look right', 'teach': [
  {'label': 'left', 'title': 'Look left of the y in <em>hurry</em>.', 'parts': ['hurr', 'y'], 'notes': ['r: not a vowel.', 'So y will change.'], 'end': 'hurried.'},
  {'label': 'right', 'title': 'Now look right: <em>cry</em> + ing.', 'parts': ['cry', 'ing'], 'notes': ['cry.', 'ing starts with i: keep the y.'], 'end': 'crying.'}]})
