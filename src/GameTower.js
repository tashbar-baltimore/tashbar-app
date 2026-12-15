/* GameTower.js: THE WORD TOWER, the server side of the word game (Games Sprint row G-E1W, 2026-12-03; design docs/games/designs/G-E1W.md).
   A lock-and-key puzzle: the Tower's great clock stopped and every door locked itself. Each level is one door; each item is one lock, and the
   ONE right word is the key that turns it. The page: src/GameTowerUI.html (the world) on src/GameCoreUI.html (the core, input 'choices').
   Money, mastery and evidence: src/GameCore.js.
   Items are arrays of strings; the level's op is the kind of lock and says where the right key is (AT, answer()). A door with locks of several
   kinds has op 'mix', and each lock then starts with its own kind (the right key one place further on). The kinds (design page, "every item kind"):
     end   [sentence with base_, base, RIGHT ending, wrong, wrong]       the ending (-s, -ed, -ing) that fits the sentence
     endw  [finished word, base, RIGHT ending, wrong, wrong]             the word sum turned around: jumping = jump + -ing
     flash [word, RIGHT (the word), look-alike, look-alike]              the snap word shows for a moment; which one did he see?
     spell [word, RIGHT spelling, misspelling, misspelling, sentence]    the snap word spelled right
     name  [three words, RIGHT group, group, group]                      name the group
     odd   [group, word, word, word, RIGHT odd word]                     the one that does not belong
     tile  [word, word with _, meaning, RIGHT tile, wrong, wrong, tip]   the tricky letters (kn, mb, igh, soft c and g ...)
     part  [meaning, base, RIGHT part, wrong, wrong, side]               the prefix (side pre) or suffix (side suf) that makes the meaning
     pmean [joined word, RIGHT meaning, wrong, wrong]                    what the joined word means
     lit   [RIGHT saying, plain sentence, plain sentence]                which one is a saying
     say   [sentence with *saying*, RIGHT meaning, wrong, wrong, the saying as a sentence]   what the saying means
     twin  [word, same|opp, RIGHT, wrong x3]                             twin (same meaning) or mirror (opposite)
     pair  [same|opp, RIGHT pair, wrong pair, wrong pair]                which pair are twins / opposites
     root  [word, root, RIGHT meaning, wrong x3]                         what the root means
     rootw [meaning, RIGHT word, wrong x3, root]                         which word has a root with this meaning (R3, made from R1 and R2)
     pairf [comparison, RIGHT pair, wrong pair, wrong pair]              the two things compared
     fkind [simile|metaphor, RIGHT phrase, phrase, phrase]               which one is a simile / a metaphor
     fmean [comparison, RIGHT meaning, wrong, wrong]                     what the comparison tells
   Every wrong key was checked to NOT fit. masters: only the GAME skills (docs/GAME-PLAN.md section 3). Snap words (READ.FLU, BOTH) are
   evidence only. Context clues and the dictionary stay lessons (section 3), so they have no door here (design page, 2.0, gate 1). */
var GC_GAMES = typeof GC_GAMES === 'object' && GC_GAMES ? GC_GAMES : {};
var GT_BANK = {
  T1: [
    ['The dog _ very big.', 'was', 'saw', 'as', ''],
    ['Moshe _ good morning to his rebbe.', 'said', 'sad', 'side', ''],
    ['I have a cup _ milk.', 'of', 'off', 'if', ''],
    ['Please turn _ the light.', 'off', 'of', 'if', ''],
    ['This gift is _ you.', 'for', 'four', 'far', ''],
    ['I got a letter _ my zeidy.', 'from', 'form', 'farm', ''],
    ['_ are three boys in the room.', 'There', 'Three', 'Their', ''],
    ['_ is my hat?', 'Where', 'Were', 'Wear', ''],
    ['_ is your name?', 'What', 'Want', 'Wait', ''],
    ['_ will we go home?', 'When', 'Went', 'Want', ''],
    ['First we wash, _ we eat.', 'then', 'than', 'them', ''],
    ['_ like to play ball.', 'They', 'Then', 'The', ''],
    ['Do you _ to come with me?', 'want', 'went', 'what', ''],
    ['Yesterday we _ to the park.', 'went', 'want', 'when', ''],
    ['The boys _ happy.', 'were', 'where', 'wear', ''],
    ['Can you _ to my house?', 'come', 'came', 'some', ''],
    ['May I have _ water?', 'some', 'same', 'come', ''],
    ['I have _ big brother.', 'one', 'own', 'on', ''],
    ['I have _ hands.', 'two', 'to', 'too', ''],
    ['I want to come _!', 'too', 'to', 'two', ''],
    ['We walked _ the store.', 'to', 'too', 'two', ''],
    ['_ is at the door?', 'Who', 'How', 'Why', ''],
    ['Put on _ coat.', 'your', 'you', 'yours', ''],
    ['I _ a new book.', 'have', 'has', 'hive', '']
  ],
  T2: [
    ['Thank you _ much!', 'very', 'every', 'vary', ''],
    ['I eat breakfast _ day.', 'every', 'very', 'ever', ''],
    ['He _ his homework.', 'does', 'goes', 'dose', ''],
    ['Moshe is my best _.', 'friend', 'fried', 'find', ''],
    ['I like apples _ they are sweet.', 'because', 'became', 'beside', ''],
    ['Wash your hands _ you eat.', 'before', 'belong', 'behind', ''],
    ['We waited _ the bus came.', 'until', 'under', 'into', ''],
    ['The boys sat _ the tree.', 'under', 'until', 'unto', ''],
    ['I _ you are right.', 'think', 'thank', 'thing', ''],
    ['_ you for the gift!', 'Thank', 'Think', 'Thing', ''],
    ['Shmuel _ a letter to his zeidy.', 'wrote', 'write', 'wrong', ''],
    ['I _ how to ride a bike.', 'know', 'now', 'own', ''],
    ['We are going home _.', 'now', 'know', 'own', ''],
    ['_ boy has a book.', 'Each', 'Eat', 'Reach', ''],
    ['The bag is _ heavy for me.', 'too', 'two', 'to', ''],
    ['Please read it _.', 'again', 'agree', 'against', ''],
    ['I have _ friends.', 'many', 'may', 'any', ''],
    ['Do you have _ pencils?', 'any', 'and', 'an', ''],
    ['The cup is _ the table.', 'on', 'no', 'one', ''],
    ['_ coat is this?', 'Whose', 'Who', 'Those', ''],
    ['The door was _, so we went in.', 'open', 'over', 'oven', ''],
    ['Tzvi _ the ball to me.', 'threw', 'through', 'three', ''],
    ['We walked _ the door.', 'through', 'threw', 'though', ''],
    ['Please be _ in shul.', 'quiet', 'quite', 'quit', '']
  ],
  P1: [
    ['not happy', 'happy', 'un-', 're-', 'mis-', 'pre'], ['paint again', 'paint', 're-', 'un-', 'pre-', 'pre'], ['not kind', 'kind', 'un-', 're-', 'mis-', 'pre'],
    ['tie again', 'tie', 're-', 'un-', 'pre-', 'pre'], ['open the lock', 'lock', 'un-', 're-', 'mis-', 'pre'], ['fill again', 'fill', 're-', 'un-', 'mis-', 'pre'],
    ['not safe', 'safe', 'un-', 're-', 'mis-', 'pre'], ['read again', 'read', 're-', 'un-', 'mis-', 'pre'], ['not fair', 'fair', 'un-', 're-', 'mis-', 'pre'],
    ['pack again', 'pack', 're-', 'un-', 'pre-', 'pre'], ['take the things out of the bag', 'pack', 'un-', 're-', 'pre-', 'pre'], ['not clear', 'clear', 'un-', 're-', 'mis-', 'pre'],
    ['build again', 'build', 're-', 'un-', 'mis-', 'pre'], ['not lucky', 'lucky', 'un-', 're-', 'mis-', 'pre'], ['tell again', 'tell', 're-', 'un-', 'mis-', 'pre'],
    ['take off the cover', 'cover', 'un-', 're-', 'pre-', 'pre'], ['not done', 'done', 'un-', 're-', 'mis-', 'pre'], ['heat again', 'heat', 're-', 'un-', 'pre-', 'pre'],
    ['take the paper off', 'wrap', 'un-', 're-', 'pre-', 'pre'], ['write again', 'write', 're-', 'un-', 'mis-', 'pre'], ['not sure', 'sure', 'un-', 're-', 'mis-', 'pre'],
    ['play again', 'play', 're-', 'un-', 'pre-', 'pre'], ['not tidy', 'tidy', 'un-', 're-', 'mis-', 'pre'], ['use again', 'use', 're-', 'un-', 'mis-', 'pre']
  ],
  P2: [
    ['not agree', 'agree', 'dis-', 'mis-', 'pre-', 'pre'], ['spell wrong', 'spell', 'mis-', 'dis-', 'pre-', 'pre'], ['heat before', 'heat', 'pre-', 'dis-', 'mis-', 'pre'],
    ['not like', 'like', 'dis-', 'pre-', 'mis-', 'pre'], ['understand wrong', 'understand', 'mis-', 'dis-', 'pre-', 'pre'], ['not honest', 'honest', 'dis-', 'mis-', 'pre-', 'pre'],
    ['school before kindergarten', 'school', 'pre-', 'dis-', 'mis-', 'pre'], ['with no stops', 'stop', 'non-', 'over-', 'mis-', 'pre'], ['a true book, not made up', 'fiction', 'non-', 'over-', 'pre-', 'pre'],
    ['put in the wrong place', 'place', 'mis-', 'pre-', 'non-', 'pre'], ['not obey', 'obey', 'dis-', 'mis-', 'pre-', 'pre'], ['eat too much', 'eat', 'over-', 'mis-', 'pre-', 'pre'],
    ['sleep too long', 'sleep', 'over-', 'mis-', 'pre-', 'pre'], ['pay before', 'pay', 'pre-', 'mis-', 'over-', 'pre'], ['go out of sight', 'appear', 'dis-', 'mis-', 'pre-', 'pre'],
    ['behave badly', 'behave', 'mis-', 'dis-', 'pre-', 'pre'], ['take apart what was joined', 'connect', 'dis-', 'mis-', 'pre-', 'pre'], ['see before', 'view', 'pre-', 'dis-', 'mis-', 'pre'],
    ['silly talk that makes no sense', 'sense', 'non-', 'over-', 'pre-', 'pre'], ['cook too long', 'cook', 'over-', 'pre-', 'mis-', 'pre'], ['lead the wrong way', 'lead', 'mis-', 'dis-', 'pre-', 'pre'],
    ['not trust', 'trust', 'dis-', 'pre-', 'over-', 'pre'], ['count wrong', 'count', 'mis-', 'pre-', 'non-', 'pre'], ['not loyal', 'loyal', 'dis-', 'mis-', 'pre-', 'pre']
  ],
  P3: [
    ['full of help', 'help', '-ful', '-less', '-er', 'suf'], ['without help', 'help', '-less', '-ful', '-er', 'suf'], ['a person who teaches', 'teach', '-er', '-ful', '-ly', 'suf'],
    ['in a slow way', 'slow', '-ly', '-er', '-ness', 'suf'], ['can be washed', 'wash', '-able', '-less', '-ful', 'suf'], ['when it is all dark', 'dark', '-ness', '-ly', '-er', 'suf'],
    ['full of joy', 'joy', '-ful', '-less', '-ness', 'suf'], ['without a home', 'home', '-less', '-ful', '-er', 'suf'], ['a person who builds', 'build', '-er', '-able', '-ly', 'suf'],
    ['in a quick way', 'quick', '-ly', '-ness', '-ful', 'suf'], ['can be read', 'read', '-able', '-er', '-less', 'suf'], ['when you feel sad', 'sad', '-ness', '-ly', '-ful', 'suf'],
    ['full of care', 'care', '-ful', '-less', '-er', 'suf'], ['without care', 'care', '-less', '-ful', '-able', 'suf'], ['a person who farms', 'farm', '-er', '-ful', '-ly', 'suf'],
    ['in a loud way', 'loud', '-ly', '-er', '-ness', 'suf'], ['can be fixed', 'fix', '-able', '-er', '-less', 'suf'], ['without fear', 'fear', '-less', '-ful', '-able', 'suf'],
    ['full of fear', 'fear', '-ful', '-less', '-ly', 'suf'], ['being kind to others', 'kind', '-ness', '-er', '-ful', 'suf'], ['a person who paints', 'paint', '-er', '-ful', '-able', 'suf'],
    ['in a soft way', 'soft', '-ly', '-er', '-ful', 'suf'], ['can be broken', 'break', '-able', '-less', '-er', 'suf'], ['without an end', 'end', '-less', '-ful', '-er', 'suf']
  ],
  S1: [
    ['big', 'same', 'large', 'small', 'loud', 'soft'], ['happy', 'same', 'glad', 'sad', 'tall', 'quick'], ['fast', 'same', 'quick', 'slow', 'loud', 'wet'],
    ['begin', 'same', 'start', 'end', 'sleep', 'carry'], ['shut', 'same', 'close', 'open', 'push', 'hide'], ['tiny', 'same', 'small', 'huge', 'soft', 'old'],
    ['smart', 'same', 'clever', 'foolish', 'tall', 'kind'], ['angry', 'same', 'mad', 'calm', 'late', 'soft'], ['tired', 'same', 'sleepy', 'awake', 'hungry', 'tall'],
    ['afraid', 'same', 'scared', 'brave', 'tired', 'quiet'], ['mend', 'same', 'fix', 'break', 'paint', 'wash'], ['tidy', 'same', 'neat', 'messy', 'tall', 'quick'],
    ['shout', 'same', 'yell', 'whisper', 'sing', 'listen'], ['quiet', 'same', 'silent', 'noisy', 'slow', 'dark'], ['below', 'same', 'under', 'above', 'near', 'after'],
    ['finish', 'same', 'end', 'start', 'try', 'wait'], ['correct', 'same', 'right', 'wrong', 'fast', 'neat'], ['easy', 'same', 'simple', 'hard', 'long', 'loud'],
    ['grin', 'same', 'smile', 'frown', 'wink', 'cry'], ['rich', 'same', 'wealthy', 'poor', 'busy', 'strong'], ['damp', 'same', 'wet', 'dry', 'cold', 'dark'],
    ['sick', 'same', 'ill', 'well', 'sad', 'old'], ['center', 'same', 'middle', 'edge', 'top', 'corner'], ['cold', 'same', 'chilly', 'hot', 'wet', 'dark'],
    ['little', 'same', 'small', 'big', 'loud', 'wet'], ['speak', 'same', 'talk', 'listen', 'jump', 'sleep'], ['shiny', 'same', 'bright', 'dull', 'heavy', 'short'],
    ['near', 'same', 'close', 'far', 'high', 'wet'], ['shy', 'same', 'timid', 'bold', 'tall', 'hungry'], ['thin', 'same', 'slim', 'thick', 'tall', 'new'],
    ['hard', 'same', 'difficult', 'easy', 'green', 'hot'], ['cheerful', 'same', 'happy', 'gloomy', 'short', 'heavy'], ['sturdy', 'same', 'strong', 'weak', 'quick', 'round'],
    ['huge', 'same', 'enormous', 'tiny', 'soft', 'loud'], ['start', 'same', 'begin', 'stop', 'wash', 'climb'], ['silent', 'same', 'quiet', 'noisy', 'dark', 'slow'],
    ['gloomy', 'same', 'sad', 'cheerful', 'heavy', 'late'], ['wet', 'same', 'soaked', 'dry', 'tall', 'loud'], ['hurry', 'same', 'rush', 'wait', 'sing', 'read'],
    ['close', 'same', 'shut', 'open', 'push', 'fill'], ['pal', 'same', 'friend', 'enemy', 'teacher', 'cousin'], ['large', 'same', 'big', 'small', 'red', 'fast'],
    ['smile', 'same', 'grin', 'frown', 'wink', 'sneeze'], ['holler', 'same', 'shout', 'whisper', 'sit', 'eat'], ['fix', 'same', 'repair', 'break', 'paint', 'find'],
    ['dirty', 'same', 'messy', 'clean', 'round', 'late'], ['glad', 'same', 'happy', 'sad', 'tall', 'late'], ['sleepy', 'same', 'drowsy', 'awake', 'hungry', 'loud']
  ],
  S2: [
    ['hot', 'opp', 'cold', 'warm', 'wet', 'loud'], ['up', 'opp', 'down', 'above', 'out', 'high'], ['early', 'opp', 'late', 'soon', 'fast', 'first'],
    ['full', 'opp', 'empty', 'filled', 'heavy', 'big'], ['buy', 'opp', 'sell', 'get', 'pay', 'take'], ['remember', 'opp', 'forget', 'recall', 'learn', 'know'],
    ['strong', 'opp', 'weak', 'powerful', 'tall', 'fast'], ['enter', 'opp', 'exit', 'come in', 'stop', 'open'], ['laugh', 'opp', 'cry', 'giggle', 'sing', 'talk'],
    ['arrive', 'opp', 'leave', 'come', 'wait', 'stay'], ['above', 'opp', 'below', 'over', 'beside', 'near'], ['friend', 'opp', 'enemy', 'pal', 'brother', 'neighbor'],
    ['ask', 'opp', 'answer', 'question', 'wish', 'say'], ['wide', 'opp', 'narrow', 'broad', 'long', 'deep'], ['win', 'opp', 'lose', 'beat', 'play', 'try'],
    ['give', 'opp', 'take', 'hand', 'send', 'show'], ['noisy', 'opp', 'quiet', 'loud', 'busy', 'happy'], ['brave', 'opp', 'afraid', 'bold', 'strong', 'kind'],
    ['always', 'opp', 'never', 'forever', 'often', 'soon'], ['push', 'opp', 'pull', 'shove', 'lift', 'drop'], ['simple', 'opp', 'complicated', 'easy', 'plain', 'small'],
    ['smooth', 'opp', 'rough', 'silky', 'flat', 'shiny'], ['sunrise', 'opp', 'sunset', 'dawn', 'noon', 'morning'], ['float', 'opp', 'sink', 'drift', 'swim', 'fly'],
    ['open', 'opp', 'closed', 'unlocked', 'green', 'soft'], ['day', 'opp', 'night', 'daytime', 'week', 'road'], ['happy', 'opp', 'sad', 'glad', 'tall', 'cold'],
    ['fast', 'opp', 'slow', 'quick', 'loud', 'wet'], ['clean', 'opp', 'dirty', 'neat', 'round', 'late'], ['tall', 'opp', 'short', 'high', 'green', 'loud'],
    ['begin', 'opp', 'end', 'start', 'jump', 'sit'], ['thick', 'opp', 'thin', 'heavy', 'red', 'loud'], ['awake', 'opp', 'asleep', 'alert', 'hungry', 'tall'],
    ['inside', 'opp', 'outside', 'within', 'under', 'near'], ['love', 'opp', 'hate', 'like', 'sing', 'walk'], ['come', 'opp', 'go', 'arrive', 'sit', 'eat'],
    ['top', 'opp', 'bottom', 'peak', 'side', 'front'], ['sweet', 'opp', 'sour', 'sugary', 'hot', 'loud'], ['dry', 'opp', 'wet', 'dusty', 'hot', 'old'],
    ['heavy', 'opp', 'light', 'weighty', 'tall', 'sharp'], ['save', 'opp', 'spend', 'keep', 'find', 'send'], ['whisper', 'opp', 'shout', 'murmur', 'walk', 'read'],
    ['start', 'opp', 'finish', 'begin', 'run', 'jump'], ['wild', 'opp', 'tame', 'fierce', 'green', 'tall'], ['polite', 'opp', 'rude', 'kind', 'tall', 'quick'],
    ['sharp', 'opp', 'dull', 'pointed', 'heavy', 'green'], ['safe', 'opp', 'dangerous', 'secure', 'quick', 'soft'], ['boring', 'opp', 'exciting', 'dull', 'heavy', 'slow']
  ],
  S3: [
    ['generous', 'same', 'giving', 'selfish', 'careful', 'proud'], ['generous', 'opp', 'selfish', 'giving', 'honest', 'quiet'], ['ancient', 'opp', 'modern', 'old', 'famous', 'broken'],
    ['brief', 'same', 'short', 'long', 'loud', 'clear'], ['victory', 'opp', 'defeat', 'win', 'battle', 'team'], ['gigantic', 'same', 'huge', 'tiny', 'heavy', 'strange'],
    ['permanent', 'opp', 'temporary', 'lasting', 'strong', 'useful'], ['courage', 'same', 'bravery', 'fear', 'pride', 'speed'], ['expand', 'opp', 'shrink', 'grow', 'move', 'fill'],
    ['wealthy', 'opp', 'poor', 'rich', 'busy', 'famous'], ['purchase', 'same', 'buy', 'sell', 'find', 'hold'], ['accept', 'opp', 'refuse', 'take', 'enjoy', 'share'],
    ['vacant', 'same', 'empty', 'full', 'dirty', 'new'], ['visible', 'opp', 'hidden', 'seen', 'bright', 'near'], ['scarce', 'opp', 'plentiful', 'rare', 'cheap', 'fresh'],
    ['assist', 'same', 'help', 'hinder', 'follow', 'teach'], ['timid', 'opp', 'bold', 'shy', 'calm', 'small'], ['hazard', 'same', 'danger', 'safety', 'puzzle', 'reward'],
    ['maximum', 'opp', 'minimum', 'most', 'middle', 'total'], ['conceal', 'same', 'hide', 'reveal', 'find', 'paint'], ['conceal', 'opp', 'reveal', 'hide', 'cover', 'lose'],
    ['humble', 'opp', 'proud', 'modest', 'kind', 'quiet'], ['inquire', 'same', 'ask', 'answer', 'argue', 'shout'], ['narrow', 'opp', 'wide', 'thin', 'tall', 'wet'],
    ['rapid', 'same', 'fast', 'slow', 'sharp', 'strong']
  ],
  R1: [
    ['telephone', 'tele', 'far', 'hear', 'carry', 'life'], ['television', 'tele', 'far', 'build', 'small', 'heat'], ['audience', 'aud', 'hear', 'see', 'carry', 'earth'],
    ['audio', 'aud', 'hear', 'write', 'life', 'heat'], ['vision', 'vis', 'see', 'hear', 'build', 'small'], ['visible', 'vis', 'see', 'carry', 'sound', 'far'],
    ['transport', 'port', 'carry', 'see', 'life', 'light'], ['portable', 'port', 'carry', 'hear', 'write', 'heat'], ['microphone', 'phon', 'sound', 'light', 'earth', 'build'],
    ['headphones', 'phon', 'sound', 'carry', 'see', 'life'], ['biology', 'bio', 'life', 'earth', 'sound', 'far'], ['biography', 'bio', 'life', 'light', 'carry', 'small'],
    ['geography', 'geo', 'earth', 'life', 'hear', 'heat'], ['autograph', 'graph', 'write', 'see', 'carry', 'earth'], ['paragraph', 'graph', 'write', 'build', 'light', 'hear'],
    ['structure', 'struct', 'build', 'carry', 'sound', 'see'], ['construct', 'struct', 'build', 'carry', 'life', 'far'], ['microscope', 'micro', 'small', 'far', 'heat', 'write'],
    ['photograph', 'photo', 'light', 'sound', 'earth', 'build'], ['thermometer', 'therm', 'heat', 'life', 'carry', 'small'], ['thermos', 'therm', 'heat', 'see', 'write', 'far'],
    ['import', 'port', 'carry', 'write', 'light', 'hear'], ['telescope', 'tele', 'far', 'small', 'life', 'sound'], ['geology', 'geo', 'earth', 'sound', 'carry', 'see'],
    ['telegraph', 'tele', 'far', 'sound', 'heat', 'small'], ['auditorium', 'aud', 'hear', 'see', 'carry', 'life'], ['audible', 'aud', 'hear', 'build', 'light', 'earth'],
    ['visual', 'vis', 'see', 'carry', 'heat', 'sound'], ['supervise', 'vis', 'see', 'life', 'small', 'earth'], ['invisible', 'vis', 'see', 'carry', 'heat', 'build'],
    ['export', 'port', 'carry', 'see', 'hear', 'light'], ['report', 'port', 'carry', 'heat', 'small', 'earth'], ['porter', 'port', 'carry', 'sound', 'life', 'far'],
    ['symphony', 'phon', 'sound', 'earth', 'carry', 'heat'], ['phonics', 'phon', 'sound', 'build', 'see', 'small'], ['saxophone', 'phon', 'sound', 'life', 'far', 'light'],
    ['antibiotic', 'bio', 'life', 'heat', 'see', 'carry'], ['biologist', 'bio', 'life', 'sound', 'build', 'far'], ['geometry', 'geo', 'earth', 'heat', 'sound', 'life'],
    ['geographer', 'geo', 'earth', 'light', 'carry', 'small'], ['graphic', 'graph', 'write', 'heat', 'earth', 'far'], ['calligraphy', 'graph', 'write', 'life', 'carry', 'sound'],
    ['construction', 'struct', 'build', 'hear', 'light', 'earth'], ['microwave', 'micro', 'small', 'write', 'see', 'life'], ['microchip', 'micro', 'small', 'hear', 'carry', 'earth'],
    ['photocopy', 'photo', 'light', 'sound', 'earth', 'build'], ['photosynthesis', 'photo', 'light', 'far', 'hear', 'carry'], ['thermostat', 'therm', 'heat', 'write', 'see', 'far'],
    ['thermal', 'therm', 'heat', 'carry', 'sound', 'small']
  ],
  R2: [
    ['erupt', 'rupt', 'break', 'say', 'pull', 'send'], ['interrupt', 'rupt', 'break', 'look', 'believe', 'time'], ['predict', 'dict', 'say', 'throw', 'hand', 'water'],
    ['dictionary', 'dict', 'say', 'break', 'foot', 'pull'], ['inspect', 'spect', 'look', 'send', 'break', 'self'], ['spectator', 'spect', 'look', 'throw', 'water', 'say'],
    ['project', 'ject', 'throw', 'pull', 'believe', 'foot'], ['reject', 'ject', 'throw', 'look', 'time', 'hand'], ['tractor', 'tract', 'pull', 'say', 'send', 'water'],
    ['subtract', 'tract', 'pull', 'throw', 'look', 'self'], ['transmit', 'mit', 'send', 'break', 'foot', 'believe'], ['mission', 'miss', 'send', 'pull', 'say', 'time'],
    ['incredible', 'cred', 'believe', 'break', 'water', 'throw'], ['credit', 'cred', 'believe', 'look', 'pull', 'hand'], ['chronological', 'chron', 'time', 'send', 'foot', 'say'],
    ['chronic', 'chron', 'time', 'throw', 'hand', 'look'], ['describe', 'scrib', 'write', 'break', 'pull', 'water'], ['manuscript', 'script', 'write', 'send', 'believe', 'foot'],
    ['pedal', 'ped', 'foot', 'hand', 'time', 'say'], ['manual', 'manu', 'hand', 'foot', 'break', 'look'], ['aquarium', 'aqua', 'water', 'time', 'throw', 'self'],
    ['automatic', 'auto', 'self', 'water', 'pull', 'foot'], ['perimeter', 'meter', 'measure', 'say', 'send', 'hand'], ['autobiography', 'auto', 'self', 'time', 'break', 'foot'],
    ['rupture', 'rupt', 'break', 'send', 'foot', 'time'], ['bankrupt', 'rupt', 'break', 'say', 'pull', 'look'], ['disrupt', 'rupt', 'break', 'throw', 'water', 'hand'],
    ['dictate', 'dict', 'say', 'throw', 'time', 'self'], ['contradict', 'dict', 'say', 'pull', 'foot', 'water'], ['verdict', 'dict', 'say', 'break', 'send', 'hand'],
    ['spectacles', 'spect', 'look', 'pull', 'believe', 'time'], ['respect', 'spect', 'look', 'foot', 'water', 'send'], ['inject', 'ject', 'throw', 'say', 'time', 'self'],
    ['eject', 'ject', 'throw', 'look', 'hand', 'believe'], ['attract', 'tract', 'pull', 'send', 'water', 'say'], ['distract', 'tract', 'pull', 'foot', 'believe', 'time'],
    ['submit', 'mit', 'send', 'look', 'water', 'hand'], ['dismiss', 'miss', 'send', 'break', 'foot', 'self'], ['credible', 'cred', 'believe', 'throw', 'time', 'water'],
    ['discredit', 'cred', 'believe', 'hand', 'pull', 'say'], ['chronicle', 'chron', 'time', 'look', 'send', 'water'], ['synchronize', 'chron', 'time', 'break', 'foot', 'hand'],
    ['scribble', 'scrib', 'write', 'pull', 'self', 'time'], ['inscription', 'script', 'write', 'water', 'foot', 'throw'], ['pedestrian', 'ped', 'foot', 'hand', 'say', 'look'],
    ['manufacture', 'manu', 'hand', 'foot', 'time', 'believe'], ['aquatic', 'aqua', 'water', 'send', 'say', 'break'], ['autopilot', 'auto', 'self', 'throw', 'time', 'water']
  ]
};
/* R3, the reverse root lock: "Which word has a root that means far?" Made from R1 and R2: the right word is the root's own word, and the
   three wrong keys are words from the bank with NO root of that meaning in them (checked against every root in the bank).
   [meaning, RIGHT word, wrong x3, root] */
GT_BANK.R3 = (function () {
  var both = GT_BANK.R1.concat(GT_BANK.R2), all = both.filter(function (d) { return d[0].length <= 11; }), roots = { scope: 'look' }, out = [], NEAR = { look: 'see', sound: 'hear' };   /* see and look, sound and hear: too close to be a wrong key */
  function nm(m) { return NEAR[m] || m; }
  both.forEach(function (d) { roots[d[1]] = d[2]; });   /* keys of 12+ letters spill out of a phone's two-across ring, so R3 uses the shorter words */
  function means(w) { var m = {}; Object.keys(roots).forEach(function (r) { if (w.toLowerCase().indexOf(r) >= 0) m[nm(roots[r])] = 1; }); return m; }
  all.forEach(function (d, i) {
    var pool = all.filter(function (e) { return !means(e[0])[nm(d[2])]; }).map(function (e) { return e[0]; }), pick = [];
    for (var k = 0; pick.length < 3 && k < pool.length * 3; k++) { var w = pool[(i * 7 + k * 5 + 3) % pool.length]; if (pick.indexOf(w) < 0) pick.push(w); }
    out.push([d[2], d[0], pick[0], pick[1], pick[2], d[1]]);
  });
  return out;
})();
/* ---------- the 2.0 doors (design docs/games/designs/G-E1W.md, gate 1 passed 2026-12-03) ---------- */
/* Snap Stair spelling locks: two misspellings of each snap word, each checked against a 275,000-word list (none is a real word). */
var GT_SPELL = { was: ['wuz', 'wawz'], said: ['siad', 'sayd'], of: ['uv', 'ov'], off: ['awf', 'ooff'], 'for': ['forr', 'foor'], from: ['frum', 'frome'],
  there: ['thare', 'ther'], where: ['whair', 'wher'], what: ['wut', 'whut'], when: ['whenn', 'wenn'], then: ['thenn', 'thun'], they: ['thay', 'thei'],
  want: ['whant', 'wnat'], went: ['whent', 'wint'], were: ['wer', 'whur'], come: ['kum', 'cume'], some: ['somm', 'sume'], one: ['wun', 'wone'],
  two: ['tuo', 'twoo'], too: ['tooo', 'tuu'], to: ['tu', 'tuh'], who: ['whu', 'hwo'], your: ['yor', 'yur'], have: ['hav', 'haf'],
  very: ['vurry', 'veri'], every: ['evry', 'evrey'], does: ['duz', 'doz'], friend: ['freind', 'frend'], because: ['becuz', 'becawse'], before: ['befor', 'bifore'],
  until: ['untill', 'untel'], under: ['undur', 'unnder'], think: ['thinck', 'thenk'], thank: ['thanck', 'thangk'], wrote: ['wroat', 'wrot'], know: ['kno', 'noe'],
  now: ['nau', 'nouw'], each: ['eetch', 'eatch'], again: ['ugain', 'agian'], many: ['meny', 'manny'], any: ['eny', 'anny'], on: ['onn', 'ahn'],
  whose: ['hooz', 'whoze'], open: ['opin', 'oppen'], threw: ['thrue', 'threu'], through: ['throo', 'thruogh'], quiet: ['quiat', 'qwiet'] };
/* Gate Hall: verbs whose -s, -ed and -ing need no spelling change, each with what follows it in the sentence; and nouns for "two ..." */
var GT_VERBS = ['jump|over the log', 'play|ball', 'help|Abba', 'look|at the map', 'kick|the ball', 'pull|the wagon', 'lift|the box', 'paint|the fence',
  'plant|the seeds', 'pick|the apples', 'cook|the soup', 'clean|the table', 'open|the window', 'count|the coins', 'peel|the orange', 'spell|the word',
  'turn|the page', 'learn|a new song', 'call|his zeidy', 'fold|the towels', 'roll|the ball', 'fill|the cup', 'lock|the door', 'print|his name',
  'sort|the cards', 'walk|to shul', 'wait|for the bus', 'float|on the lake', 'shout|hooray', 'sail|on the lake', 'visit|Bubby', 'thank|the rebbe',
  'answer|the question', 'start|the game', 'pack|his bag', 'daven|in shul', 'climb|the hill', 'stay|after class', 'work|in the garden', 'spray|the plants',
  'dust|the shelf', 'mend|the net'];
var GT_NOUNS = ['dog', 'cup', 'hat', 'book', 'bird', 'cat', 'pen', 'desk', 'tree', 'ball', 'coat', 'sock'];
var GT_NAMES = ['Dovi', 'Moshe', 'Ari', 'Shloime', 'Yanky', 'Eli', 'Chaim', 'Nosson', 'Tzvi', 'Avi'];
/* Sorting Hall: 8 groups of 12 words (no word that belongs to two groups) */
var GT_GROUPS = [['Foods', 'bread apple plum grape pear peach soup rice egg cheese carrot corn'], ['Animals', 'cow goat sheep horse duck frog cat dog lion bear deer mouse'],
  ['Clothes', 'hat coat vest shirt sock shoe boot scarf glove belt jacket sweater'], ['Tools', 'hammer drill rake shovel wrench broom ladder pliers axe ruler hoe mop'],
  ['Colors', 'red blue green yellow brown pink black white purple gray tan violet'], ['Body parts', 'arm leg hand foot head nose ear eye knee elbow chin neck'],
  ['Family', 'father mother brother sister uncle aunt cousin son daughter nephew niece grandson'], ['Weather', 'rain snow wind fog hail sleet storm cloud thunder frost drizzle mist']];
/* Scribe's Room: [word, the tricky tile, wrong tile, wrong tile, its meaning] */
var GT_TILES = [['knot', 'kn', 'n', 'gn', 'a tie in a rope'], ['knife', 'kn', 'n', 'gn', 'a tool that cuts food'], ['knee', 'kn', 'n', 'gn', 'the bend in your leg'],
  ['know', 'kn', 'n', 'gn', 'to be sure of a fact'], ['knock', 'kn', 'n', 'gn', 'to tap on a door'], ['knight', 'kn', 'n', 'gn', 'a soldier of long ago'],
  ['kneel', 'kn', 'n', 'gn', 'to go down on your knees'], ['write', 'wr', 'r', 'rw', 'to put words on paper'], ['wrap', 'wr', 'r', 'rw', 'to cover a gift with paper'],
  ['wrist', 'wr', 'r', 'rw', 'between your hand and arm'], ['wrong', 'wr', 'r', 'rw', 'not right'], ['lamb', 'mb', 'm', 'mm', 'a baby sheep'],
  ['thumb', 'mb', 'm', 'mm', 'the short, thick finger'], ['climb', 'mb', 'm', 'me', 'to go up a hill'], ['comb', 'mb', 'm', 'me', 'it fixes your hair'],
  ['crumb', 'mb', 'm', 'mm', 'a tiny bit of bread'], ['sign', 'gn', 'n', 'ne', 'it tells drivers to stop'], ['gnat', 'gn', 'n', 'kn', 'a tiny flying bug'],
  ['light', 'igh', 'ie', 'i', 'it helps you see at night'], ['night', 'igh', 'ie', 'i', 'the time when it is dark'], ['right', 'igh', 'ie', 'i', 'not wrong'],
  ['high', 'igh', 'i', 'y', 'far up'], ['bright', 'igh', 'ie', 'i', 'full of light'], ['city', 'c', 's', 'k', 'a big town'],
  ['cent', 'c', 's', 'k', 'one penny'], ['circle', 'c', 's', 'k', 'a round shape'], ['ice', 'c', 's', 'ss', 'frozen water'],
  ['face', 'c', 's', 'ss', 'eyes, nose and mouth'], ['rice', 'c', 's', 'ss', 'small white grains we eat'], ['pencil', 'c', 's', 'ss', 'you write with it'],
  ['giant', 'g', 'j', 'dj', 'very, very big'], ['page', 'g', 'j', 'dg', 'one side of a sheet in a book'], ['cage', 'g', 'j', 'dg', 'a home of bars for a bird'],
  ['gem', 'g', 'j', 'dj', 'a shiny stone'], ['large', 'g', 'j', 'dg', 'very big'], ['bridge', 'dge', 'ge', 'j', 'a road over a river'],
  ['judge', 'dge', 'ge', 'j', 'he decides who is right in court'], ['badge', 'dge', 'ge', 'j', 'a pin you wear'], ['edge', 'dge', 'ge', 'j', 'the side of a table'],
  ['catch', 'tch', 'ch', 'sh', 'to grab a ball'], ['watch', 'tch', 'ch', 'sh', 'a clock on your wrist'], ['kitchen', 'tch', 'ch', 'sh', 'where we cook'],
  ['match', 'tch', 'ch', 'sh', 'a stick that makes a flame'], ['half', 'l', 'r', 'u', 'one of two equal parts'], ['talk', 'l', 'w', 'u', 'to speak'],
  ['walk', 'l', 'w', 'u', 'to go on foot'], ['listen', 't', 's', 'c', 'to pay attention with your ears'], ['castle', 't', 's', 'c', 'a king’s big stone home'],
  ['laugh', 'gh', 'f', 'ff', 'what you do at a joke'], ['rough', 'gh', 'f', 'ff', 'not smooth'], ['enough', 'gh', 'f', 'ff', 'as much as you need'],
  ['cough', 'gh', 'f', 'ff', 'a sound you make when you are sick'], ['tough', 'gh', 'f', 'ff', 'very hard'], ['phone', 'ph', 'f', 'ff', 'you call on it'],
  ['photo', 'ph', 'f', 'ff', 'a picture from a camera'], ['graph', 'ph', 'f', 'ff', 'a chart of numbers'], ['elephant', 'ph', 'f', 'ff', 'a big gray animal with a trunk']];
var GT_TIP = { kn: 'kn says n: the k is silent.', wr: 'wr says r: the w is silent.', mb: 'At the end, mb says m: the b is silent.', gn: 'gn says n: the g is silent.',
  igh: 'igh says the long i sound.', c: 'Before e, i or y, c says s.', g: 'Before e, i or y, g often says j.', dge: 'After a short vowel, the j sound is spelled dge.',
  tch: 'After a short vowel, the ch sound is spelled tch.', l: 'In half, talk and walk the l is silent.', t: 'In listen and castle the t is silent.',
  gh: 'Here gh says f.', ph: 'ph says f.' };
/* Saying Room: [sentence with *saying*, the saying as a short sentence (a key), RIGHT meaning, wrong, wrong] */
var GT_SAY = [['"This homework is *a piece of cake*!" said Shmuel.', 'It was a piece of cake.', 'very easy', 'very sweet', 'very hard'],
  ['Dovi had *butterflies in his stomach* before the siyum.', 'He had butterflies in his stomach.', 'he felt nervous', 'he was hungry', 'he saw a butterfly'],
  ['Ima asked Avner to *keep an eye on* Eli.', 'Keep an eye on him.', 'watch him', 'poke his eye', 'close his eyes'],
  ['The rebbe smiled and said, "I am *all ears*."', 'I am all ears.', 'I am listening', 'I have big ears', 'I cannot hear'],
  ['Avraham studied hard, so the test was *a breeze*.', 'The test was a breeze.', 'easy', 'windy', 'cold'],
  ['It was *raining cats and dogs* all night.', 'It is raining cats and dogs.', 'raining very hard', 'pets fell down', 'a light rain'],
  ['Moshe *spilled the beans* about the surprise party.', 'He spilled the beans.', 'told the secret', 'dropped his food', 'cooked beans'],
  ['"*Hold your horses*," said Abba. "Wait for everyone."', 'Hold your horses!', 'wait, slow down', 'grab a horse', 'go riding'],
  ['Shimon’s joke *cracked us up*.', 'The joke cracked us up.', 'made us laugh hard', 'broke us', 'made us sad'],
  ['The math test was *a walk in the park*.', 'A walk in the park!', 'very easy', 'outside', 'very long'],
  ['Pinchas is *under the weather*, so he stayed home.', 'He is under the weather.', 'a little sick', 'out in the rain', 'very happy'],
  ['"Don’t *beat around the bush*. What happened?"', 'Don’t beat around the bush.', 'say it straight', 'hit a bush', 'go for a walk'],
  ['Tzvi *got cold feet* before his speech.', 'He got cold feet.', 'got scared to do it', 'needed socks', 'stood in snow'],
  ['Our new rebbe *broke the ice* with a riddle.', 'He broke the ice.', 'helped everyone relax', 'smashed some ice', 'made it cold'],
  ['Yaakov was *on cloud nine* after his siyum.', 'He was on cloud nine.', 'very happy', 'flying', 'very tired'],
  ['Ezra’s idea *hit the nail on the head*.', 'He hit the nail on the head.', 'was exactly right', 'hurt someone', 'built a shed'],
  ['"*Give me a hand* with these boxes," said Abba.', 'Give me a hand.', 'help me', 'clap for me', 'shake my hand'],
  ['Naftali was *in hot water* after he broke the vase.', 'He is in hot water.', 'in trouble', 'taking a bath', 'very warm'],
  ['The new bike *cost an arm and a leg*.', 'It cost an arm and a leg.', 'cost a lot of money', 'hurt him', 'was cheap'],
  ['"You are *pulling my leg*!" laughed Eli.', 'You are pulling my leg.', 'joking with me', 'tugging on me', 'telling the truth'],
  ['"Let’s *call it a day*," said the rebbe.', 'Let’s call it a day.', 'stop for today', 'name the day', 'start again'],
  ['Chaim *has a sweet tooth*; he loves cookies.', 'He has a sweet tooth.', 'loves sweet food', 'has one tooth', 'brushes a lot'],
  ['Benny was *all thumbs* when he tied the knot.', 'He is all thumbs.', 'clumsy with his hands', 'has big thumbs', 'very strong'],
  ['Shimon was *on the ball* and won the quiz.', 'He is on the ball.', 'quick and sharp', 'sitting on a ball', 'kicking a ball'],
  ['"*Keep your chin up*," said Zeidy.', 'Keep your chin up.', 'stay hopeful', 'look up high', 'stop eating'],
  ['Yossi *turned over a new leaf* this week.', 'He turned over a new leaf.', 'started to do better', 'flipped a leaf', 'planted a tree'],
  ['Eli was *down in the dumps* all day.', 'He is down in the dumps.', 'sad', 'in the trash', 'far down'],
  ['Avi *has his head in the clouds* again.', 'His head is in the clouds.', 'is daydreaming', 'is very tall', 'is flying'],
  ['Moving the books was *no picnic*.', 'That was no picnic.', 'hard work', 'not lunch', 'a fun trip'],
  ['Dov *got the ball rolling* on the project.', 'He got the ball rolling.', 'got it started', 'rolled a ball', 'stopped it'],
  ['Rafi *wears his heart on his sleeve*.', 'He wears his heart on his sleeve.', 'shows his feelings', 'has a sleeve patch', 'hides his feelings'],
  ['The answer was *right under my nose*.', 'It was right under my nose.', 'close and easy to see', 'on my lip', 'far away'],
  ['"Please *zip your lip* in the library."', 'Zip your lip.', 'be quiet', 'close your coat', 'eat less'],
  ['Finishing by Friday is *a tall order*.', 'That is a tall order.', 'very hard to do', 'a big meal', 'a high shelf'],
  ['Shloime *hit the books* before the test.', 'He hit the books.', 'studied hard', 'knocked books down', 'read for fun'],
  ['Gavi *jumped the gun* and started early.', 'He jumped the gun.', 'started too soon', 'leaped over a toy', 'came late'],
  ['We are all *in the same boat*.', 'We are in the same boat.', 'in the same spot', 'on one ship', 'very different'],
  ['Nosson *stole the show* with his song.', 'He stole the show.', 'was the best part', 'took something not his', 'left early'],
  ['My little brother *drives me up the wall*.', 'He drives me up the wall.', 'bothers me a lot', 'lifts me up', 'drives a car'],
  ['"*Time flies*," said Zeidy, looking at the clock.', 'Time flies!', 'time goes fast', 'clocks have wings', 'time stops'],
  ['Elchonon is *the apple of his zeidy’s eye*.', 'He is the apple of his eye.', 'very loved', 'an apple', 'in Zeidy’s eye'],
  ['Pinny *went the extra mile* to help.', 'He went the extra mile.', 'did more than asked', 'walked far', 'gave up'],
  ['"Don’t *cry over spilled milk*, Yanky."', 'Don’t cry over spilled milk.', 'don’t be sad about what is over', 'clean the milk', 'drink your milk'],
  ['Baruch *got a kick out of* the puppet show.', 'He got a kick out of it.', 'enjoyed it a lot', 'was kicked', 'felt sore'],
  ['Levi was *in the dark* about the plan.', 'He was in the dark.', 'did not know', 'sat with no light', 'was asleep'],
  ['The hard math *went over my head*.', 'It went over my head.', 'was too hard to get', 'flew above me', 'was easy'],
  ['Abba *put his foot down* about bedtime.', 'Abba put his foot down.', 'said no and meant it', 'stepped hard', 'sat down'],
  ['"*Hang in there*," Yitzy told his tired friend.', 'Hang in there!', 'keep going', 'hold a rope', 'hang a coat'],
  ['We eat out *once in a blue moon*.', 'Once in a blue moon.', 'very rarely', 'at night', 'every day'],
  ['Yanky *felt blue* when his friend moved.', 'He felt blue.', 'felt sad', 'turned blue', 'felt cold'],
  ['Dovi is *a night owl*.', 'He is a night owl.', 'stays up late', 'is a bird', 'goes to bed early']];
/* plain sentences that mean just what they say (the other keys on a "which one is a saying?" lock) */
var GT_PLAIN = ['Abba cut the cake.', 'Avner held his brother’s hand.', 'Dovi ate a bowl of soup.', 'The rebbe opened the sefer.', 'The wind blew the leaves.',
  'The horse ate the hay.', 'Bees flew to the flowers.', 'Rain fell on the roof.', 'Moshe spilled the milk.', 'The fish swam in the tank.',
  'Ima put the plate away.', 'The cows walked to the barn.', 'Eli tied his shoes.', 'The bus stopped at the corner.', 'Zeidy read the newspaper.',
  'The cat drank some milk.', 'Ari kicked the ball.', 'The snow covered the yard.', 'Tzvi washed his hands.', 'The baby fell asleep.',
  'Yossi climbed the ladder.', 'The bread is in the oven.', 'Abba fixed the broken chair.', 'The dog barked at the mailman.', 'We ate soup for supper.',
  'Chaim found his lost pen.', 'The sun set behind the hills.', 'Dovid wrote a letter.', 'The bird built a nest.', 'Moshe packed his lunch.',
  'The clock rang at seven.', 'Shimon swept the floor.', 'The boys sang a song.', 'Eli fed the ducks.', 'The ice melted in the sun.',
  'Avi broke a pencil.', 'The kettle is boiling.', 'Pinchas planted a tree.', 'Our car is in the garage.', 'The leaves turned red.',
  'Baruch drank cold water.', 'The window is open.', 'Levi lost his hat.', 'We walked to the park.', 'The frog jumped in the pond.',
  'Gavi brushed his teeth.', 'The candle burned all night.', 'Nosson painted the fence.', 'The train was late.', 'Asher hung up his coat.',
  'The rebbe smiled at us.', 'Yaakov caught the ball.', 'The milk was cold.', 'Zeidy sat on the bench.', 'The door creaked open.',
  'Mendy folded his tallis.', 'Ari counted the coins.', 'The shul was full.', 'Our cat sleeps on the rug.', 'The boys played chess.'];
/* Lantern Room: [comparison, thing 1, thing 2, another word in it, RIGHT meaning, wrong, wrong]; the first 24 are similes, the last 24 metaphors */
var GT_FIG = [['His thoughts buzzed like bees in a jar.', 'thoughts', 'bees', 'jar', 'his mind would not stay still', 'he liked honey', 'he was sleepy'],
  ['His voice grew as strong as a drum.', 'voice', 'drum', 'grew', 'his voice got loud and steady', 'he played music', 'his voice got weak'],
  ['The lamp glowed like a small moon.', 'lamp', 'moon', 'small', 'it gave a soft, round light', 'the lamp was cold', 'the lamp broke'],
  ['Chaim ran as fast as a deer.', 'Chaim', 'deer', 'ran', 'he ran very fast', 'he lives in a forest', 'he ran slowly'],
  ['Baruch’s hands were as cold as ice.', 'hands', 'ice', 'Baruch', 'his hands were very cold', 'he held ice', 'his hands were wet'],
  ['The old sefer was as light as a feather.', 'sefer', 'feather', 'old', 'it weighed very little', 'it had feathers', 'it was very bright'],
  ['The words began to feel like old friends.', 'words', 'friends', 'began', 'the words felt easy and known', 'the words were old', 'he met friends'],
  ['The baby slept like a log all night.', 'baby', 'log', 'night', 'he slept very deeply', 'he slept on wood', 'he woke up a lot'],
  ['Eli was as quiet as a mouse in shul.', 'Eli', 'mouse', 'shul', 'he made no noise', 'he saw a mouse', 'he was loud'],
  ['The puddle shone like a mirror.', 'puddle', 'mirror', 'shone', 'it was smooth and shiny', 'it was made of glass', 'it was muddy'],
  ['His backpack felt as heavy as a brick.', 'backpack', 'brick', 'felt', 'it was very heavy', 'it held bricks', 'it was empty'],
  ['The stars sparkled like diamonds.', 'stars', 'diamonds', 'sparkled', 'they shone brightly', 'they cost a lot', 'they were dim'],
  ['Yanky swims like a fish.', 'Yanky', 'fish', 'swims', 'he swims very well', 'he lives in water', 'he cannot swim'],
  ['The tallis was as white as snow.', 'tallis', 'snow', 'white', 'it was very white', 'it was cold', 'it was dirty'],
  ['The road wound like a ribbon over the hills.', 'road', 'ribbon', 'hills', 'it curved back and forth', 'it was made of cloth', 'it was straight'],
  ['Moshe was as brave as a lion.', 'Moshe', 'lion', 'brave', 'he was very brave', 'he roared', 'he was afraid'],
  ['The old bread was as hard as a rock.', 'bread', 'rock', 'old', 'it was very hard', 'it was a stone', 'it was fresh'],
  ['His smile was as bright as the sun.', 'smile', 'sun', 'bright', 'his smile was big and warm', 'he was hot', 'he was sad'],
  ['The line moved as slow as a snail.', 'line', 'snail', 'moved', 'it moved very slowly', 'it was slimy', 'it moved fast'],
  ['The pillow was as soft as a cloud.', 'pillow', 'cloud', 'soft', 'it was very soft', 'it floated', 'it was hard'],
  ['Zeidy is as wise as an owl.', 'Zeidy', 'owl', 'wise', 'he knows a lot', 'he stays up late', 'he has feathers'],
  ['The boys worked like busy bees before Pesach.', 'boys', 'bees', 'Pesach', 'they worked hard and fast', 'they made honey', 'they rested'],
  ['The pond was as flat as a pancake.', 'pond', 'pancake', 'flat', 'the water was very still', 'it was food', 'it had big waves'],
  ['His eyes shone like stars.', 'eyes', 'stars', 'shone', 'his eyes were bright and happy', 'it was night', 'his eyes were closed'],
  ['Eliezer said, "My memory is a basket with holes."', 'memory', 'basket', 'Eliezer', 'he thinks he will forget', 'he is cooking', 'he remembers it all'],
  ['The classroom was a zoo after the bell.', 'classroom', 'zoo', 'bell', 'it was wild and noisy', 'it had animals', 'it was quiet'],
  ['The snow was a white blanket on the field.', 'snow', 'blanket', 'field', 'snow covered the whole field', 'someone left a blanket', 'the snow was warm'],
  ['The bike was a rocket down the hill.', 'bike', 'rocket', 'hill', 'the bike went very fast', 'the bike could fly', 'the bike was slow'],
  ['Zeidy’s laugh was music to our ears.', 'laugh', 'music', 'ears', 'it was a joy to hear', 'he sang', 'it was too loud'],
  ['The lake was a mirror at sunrise.', 'lake', 'mirror', 'sunrise', 'the water was still and shiny', 'it was made of glass', 'it was stormy'],
  ['The hallway was an icebox this morning.', 'hallway', 'icebox', 'morning', 'it was very cold', 'it held food', 'it was warm'],
  ['The shul was a beehive before Yom Tov.', 'shul', 'beehive', 'before', 'it was busy and full', 'it had bees', 'it was empty'],
  ['The night sky was a sheet of black ink.', 'sky', 'ink', 'night', 'it was very dark', 'it was wet', 'it was bright'],
  ['His bed was a cloud after the long trip.', 'bed', 'cloud', 'trip', 'it felt so soft', 'it floated', 'it was hard'],
  ['The waves were wild horses on the sea.', 'waves', 'horses', 'sea', 'the waves were fast and strong', 'there were horses', 'the sea was calm'],
  ['Yossi is a walking dictionary.', 'Yossi', 'dictionary', 'walking', 'he knows many words', 'he is a book', 'he walks a lot'],
  ['The test was a mountain to climb.', 'test', 'mountain', 'climb', 'it was very hard', 'it was outside', 'it was easy'],
  ['Abba’s hug was a warm blanket.', 'hug', 'blanket', 'warm', 'it made him feel safe', 'it was a real blanket', 'it was cold'],
  ['The clouds were cotton balls in the sky.', 'clouds', 'cotton', 'sky', 'they were white and fluffy', 'they were toys', 'they were gray'],
  ['The city was a jungle of tall buildings.', 'city', 'jungle', 'buildings', 'it was crowded and wild', 'it had trees', 'it was empty'],
  ['His heart was a drum before the race.', 'heart', 'drum', 'race', 'it beat hard and fast', 'he played drums', 'he was calm'],
  ['The kitchen was an oven in the summer.', 'kitchen', 'oven', 'summer', 'it was very hot', 'they baked in it', 'it was cool'],
  ['The old car was a turtle on the highway.', 'car', 'turtle', 'highway', 'it went very slowly', 'it had a shell', 'it was fast'],
  ['The yard was a sea of mud after the rain.', 'yard', 'sea', 'rain', 'it was full of deep mud', 'it had fish', 'it was dry'],
  ['Dovi was a lion on the ball field.', 'Dovi', 'lion', 'field', 'he played brave and strong', 'he roared', 'he was shy'],
  ['The rain was a curtain over the window.', 'rain', 'curtain', 'window', 'it was heavy and thick', 'it was cloth', 'it was light'],
  ['His room was a storm of toys.', 'room', 'storm', 'toys', 'it was very messy', 'it was windy', 'it was neat'],
  ['The moon was a lamp for the road.', 'moon', 'lamp', 'road', 'it gave light to see', 'it was a real lamp', 'it was too bright']];
/* short phrases for "Which one is a simile?" and "Which one is a metaphor?" (each key at most 5 words) */
var GT_SIM = ['as cold as ice', 'as fast as a deer', 'as light as a feather', 'as busy as a bee', 'as brave as a lion', 'as quiet as a mouse', 'as hard as a rock',
  'as soft as a cloud', 'as wise as an owl', 'as flat as a pancake', 'as white as snow', 'as slow as a snail', 'swims like a fish', 'slept like a log',
  'eyes like stars', 'sparkled like diamonds', 'ran like the wind', 'sang like a bird', 'shone like a mirror', 'buzzed like bees'];
var GT_MET = ['the room was a zoo', 'his memory is a basket with holes', 'the bike was a rocket', 'the snow was a blanket', 'the lake was a mirror', 'the hall was an icebox',
  'the shul was a beehive', 'his bed was a cloud', 'the test was a mountain', 'his heart was a drum', 'the kitchen was an oven', 'the car was a turtle',
  'Dovi was a lion', 'his room was a storm', 'the moon was a lamp', 'the clouds were cotton', 'Yossi is a dictionary', 'the waves were horses',
  'the sky was ink', 'the yard was a sea'];
var GT_PLAINF = ['a cold day', 'he ran home', 'the snow fell', 'a quiet room', 'the bike went fast', 'the lake was still', 'a busy morning', 'his soft bed',
  'a hard test', 'the moon was full', 'a big hug', 'the car was slow', 'the sky was dark', 'his room was messy', 'the boys sang', 'the stars came out',
  'a light box', 'the rain stopped', 'a white shirt', 'a warm kitchen'];
/* the 2.0 doors, built from the lists above (each built lock is checked by tests/lib/gametower.js). A door whose locks are of more than one
   kind has op 'mix': each lock then starts with its own kind, ['flash', ...], and the right key is one place further on. */
var GT_BUILD = (function () {
  var E = ['-s', '-ed', '-ing'];
  function lower(w) { return String(w).toLowerCase(); }
  function snap(src) {   /* Snap Stair: flash locks for every word on the door (the snap words and their look-alikes), spelling locks for the snap words */
    var out = [], seen = {};
    var SN = {}; GT_BANK.T1.concat(GT_BANK.T2).forEach(function (d) { SN[lower(d[1])] = 1; });   /* only real snap words flash; the other look-alikes stay wrong keys */
    src.forEach(function (d) {
      var ws = [lower(d[1]), lower(d[2]), lower(d[3])];
      ws.forEach(function (w, i) { if (seen[w] || !SN[w]) return; seen[w] = 1; var o = ws.filter(function (x, j) { return j !== i; }); out.push(['flash', w, w, o[0], o[1]]); });
    });
    src.forEach(function (d) { var w = lower(d[1]), m = GT_SPELL[w]; if (m && !seen['s:' + w]) { seen['s:' + w] = 1; var C = d[1].charAt(0) !== w.charAt(0) ? function (x) { return x.charAt(0).toUpperCase() + x.slice(1); } : function (x) { return x; }; out.push(['spell', d[1], d[1], C(m[0]), C(m[1]), d[0]]); } });
    return out;
  }
  function ends() {   /* Gate Hall: the ending that fits the sentence, and the word sum turned around */
    var out = [];
    GT_VERBS.forEach(function (x, i) {
      var p = x.split('|'), v = p[0], o = p[1], n = GT_NAMES[i % GT_NAMES.length], m = GT_NAMES[(i + 3) % GT_NAMES.length];
      /* review 8: more sentence shapes, each one only one tense can fit (never "Every day, Eli walked", which is also right) */
      var ed = ['Yesterday, ' + n + ' ' + v + '_ ' + o + '.', 'Last week, ' + n + ' ' + v + '_ ' + o + '.', n + ' ' + v + '_ ' + o + ' an hour ago.'][i % 3];
      var ing = ['Right now, ' + m + ' is ' + v + '_ ' + o + '.', 'Look! ' + m + ' is ' + v + '_ ' + o + '.', n + ' and ' + m + ' are ' + v + '_ ' + o.replace('his bag', 'their bags').replace(/\bhis\b/, 'their') + ' now.'][(i + 1) % 3];   /* review 9: two boys pack THEIR bag */
      var es = n + ' ' + v + '_ ' + o + ', and so does ' + m + '.';   /* review 9: never "He does it every day." as its own sentence: "Moshe cleaned the table. He does it every day." is right too */
      out.push(['end', ed, v, '-ed', '-s', '-ing']);
      out.push(['end', ing, v, '-ing', '-s', '-ed']);
      out.push(['end', es, v, '-s', '-ed', '-ing']);
      var e = E[i % 3]; out.push(['endw', v + e.slice(1), v, e].concat(E.filter(function (y) { return y !== e; })));
    });
    GT_NOUNS.forEach(function (w, i) { out.push(['end', (i % 2 ? 'I see three ' : 'There are two ') + w + '_ here.', w, '-s', '-ed', '-ing']); });
    return out;
  }
  function groups() { return GT_GROUPS.map(function (g) { return { name: g[0], w: g[1].split(' ') }; }); }
  function triples(w) { var t = [], k; for (k = 0; k < 4; k++) t.push([w[k * 3], w[k * 3 + 1], w[k * 3 + 2]]); for (k = 0; k < 4; k++) t.push([w[k], w[k + 4], w[k + 8]]); return t; }
  function names() {   /* Sorting Hall W1: three words on the ring, he hangs on the group's label */
    var G = groups(), out = [];
    G.forEach(function (g, i) { triples(g.w).forEach(function (t, k) { out.push([t.join(', '), g.name, G[(i + 1 + (k % 7)) % 8].name, G[(i + 1 + ((k + 3) % 7)) % 8].name]); }); });
    return out;
  }
  function odds() {   /* Sorting Hall W2: [group, w, w, w, ODD word] */
    var G = groups(), out = [];
    G.forEach(function (g, i) { triples(g.w).forEach(function (t, k) { var h = G[(i + 1 + (k % 7)) % 8]; out.push([g.name, t[0], t[1], t[2], h.w[(k * 5 + i) % 12]]); }); });
    return out;
  }
  function tiles() {   /* Scribe's Room: [word, word with _, meaning, RIGHT tile, wrong, wrong, tip] */
    return GT_TILES.map(function (t) { return [t[0], t[0].replace(t[1], '_'), t[4], t[1], t[2], t[3], GT_TIP[t[1]] || '']; });
  }
  function pmean(src, noPart) {   /* the Workshop turned around: the joined word on the lock, he picks its meaning; the traps are the same base with another part */
    function joined(d) { var p = d[2].replace('-', ''); return d[5] === 'suf' ? d[1] + p : p + d[1]; }
    return src.map(function (d, i) {
      var same = src.filter(function (e) { return e[1] === d[1] && e[0] !== d[0]; }).map(function (e) { return e[0]; });
      var other = src.filter(function (e) { return e[1] !== d[1] && e[2] === d[2]; }).map(function (e) { return e[0]; });
      var w = same.concat(noPart ? [d[1]] : []).concat(other.slice(i % Math.max(1, other.length)).concat(other)).filter(function (x, j, a) { return x !== d[0] && a.indexOf(x) === j; });
      return ['pmean', joined(d), d[0], w[0], w[1]];
    });
  }
  function sayings() { return GT_SAY.map(function (s) { return [s[0], s[2], s[3], s[4], s[1]]; }); }
  function lits() {   /* Saying Room N1: [RIGHT saying, plain, plain] */
    var out = [], P = GT_PLAIN;
    GT_SAY.forEach(function (s, i) { out.push([s[1], P[(i * 2) % P.length], P[(i * 2 + 1) % P.length]]); out.push([s[1], P[(i * 3 + 7) % P.length], P[(i * 5 + 11) % P.length]]); });
    return out.filter(function (d) { return d[1] !== d[2]; });
  }
  function pairs(src) {   /* Hall of Mirrors S3: [same|opp, RIGHT pair, wrong pair, wrong pair]; the wrong pairs are the traps of twin locks */
    var out = [];
    ['same', 'opp'].forEach(function (sg) {
      var L = src.filter(function (d) { return d[1] === sg; });
      L.forEach(function (d, i) { var e = L[(i + 5) % L.length]; out.push(['pair', sg, d[0] + ' / ' + d[2], d[0] + ' / ' + d[3], e[0] + ' / ' + e[3]]); });
    });
    return out;
  }
  function figs() {   /* Lantern Room F1: the two things compared, and "which one is a simile / a metaphor?" */
    var out = [];
    GT_FIG.forEach(function (f) { out.push(['pairf', f[0], f[1] + ' / ' + f[2], f[1] + ' / ' + f[3], f[2] + ' / ' + f[3]]); });
    for (var i = 0; i < 40; i++) {
      var sim = i % 2 === 0, a = sim ? GT_SIM : GT_MET, b = sim ? GT_MET : GT_SIM;
      out.push(['fkind', sim ? 'simile' : 'metaphor', a[Math.floor(i / 2) % 20], b[(i * 7 + 3) % 20], GT_PLAINF[(i * 3 + 1) % 20]]);
    }
    return out;
  }
  function fmeans() { return GT_FIG.map(function (f) { return [f[0], f[4], f[5], f[6]]; }); }
  return { snap: snap, ends: ends, names: names, odds: odds, tiles: tiles, pmean: pmean, sayings: sayings, lits: lits, pairs: pairs, figs: figs, fmeans: fmeans };
})();
(function () {
  var AT = { end: 2, endw: 2, flash: 1, spell: 1, name: 1, odd: 4, tile: 3, part: 2, pmean: 1, lit: 0, say: 1, twin: 2, pair: 1, root: 2, rootw: 1, pairf: 1, fkind: 1, fmean: 1 };
  var B = GT_BUILD, P1 = GT_BANK.P1.map(function (d) { return [d[0], d[1], d[2], d[2] === 'un-' ? 're-' : 'un-', 'no part', d[5]]; });   /* P1 (un- and re-): no part from a later rung, not even as a wrong key */
  function tag(op, L) { return L.map(function (d) { return [op].concat(d); }); }
  function fixed(list) { return function () { return list.map(function (d) { return d.slice(); }); }; }
  var S123 = GT_BANK.S1.concat(GT_BANK.S2, GT_BANK.S3);
  var L = [
    { id: 'L1', ch: 't1', op: 'mix', skill: 'READ.PHON.L02.04', name: 'Endings -s, -ed, -ing', list: B.ends() },
    { id: 'T1', ch: 't2', op: 'mix', skill: 'READ.FLU.L02.01', name: 'Snap words 1', list: B.snap(GT_BANK.T1) },
    { id: 'T2', ch: 't2', op: 'mix', skill: 'READ.FLU.L02.01', name: 'Snap words 2', list: B.snap(GT_BANK.T2) },
    { id: 'W1', ch: 't3', op: 'name', skill: 'READ.VOC.L02.01', name: 'Name the group', list: B.names() },
    { id: 'W2', ch: 't3', op: 'odd', skill: 'READ.VOC.L02.01', name: 'Which one does not belong', list: B.odds() },
    { id: 'L2', ch: 't4', op: 'tile', skill: 'READ.PHON.L03.03', name: 'Silent letters, soft c and g', list: B.tiles() },
    { id: 'P1', ch: 't5', op: 'mix', skill: 'READ.VOC.L03.01', name: 'un- and re-', list: tag('part', P1).concat(B.pmean(P1, true)) },
    { id: 'P2', ch: 't5', op: 'mix', skill: 'READ.PHON.L04.01', name: 'dis-, mis-, pre-, non-, over-', list: tag('part', GT_BANK.P2).concat(B.pmean(GT_BANK.P2)) },
    { id: 'P3', ch: 't5', op: 'mix', skill: 'READ.PHON.L04.01', name: '-ful, -less, -er, -ly, -able, -ness', list: tag('part', GT_BANK.P3).concat(B.pmean(GT_BANK.P3)) },
    { id: 'N1', ch: 't6', op: 'lit', skill: 'READ.VOC.L04.03', name: 'Which one is a saying', list: B.lits() },
    { id: 'N2', ch: 't6', op: 'say', skill: 'READ.VOC.L04.03', name: 'What the saying means', list: B.sayings() },
    { id: 'S1', ch: 't7', op: 'twin', skill: 'READ.VOC.L05.01', name: 'Same meaning', list: GT_BANK.S1 },
    { id: 'S2', ch: 't7', op: 'twin', skill: 'READ.VOC.L05.01', name: 'Opposites', list: GT_BANK.S2 },
    { id: 'S3', ch: 't7', op: 'mix', skill: 'READ.VOC.L05.01', name: 'Same or opposite', list: tag('twin', GT_BANK.S3).concat(B.pairs(S123)) },
    { id: 'R1', ch: 't8', op: 'root', skill: 'READ.VOC.L06.01', name: 'Roots 1', list: GT_BANK.R1 },
    { id: 'R2', ch: 't8', op: 'root', skill: 'READ.VOC.L06.01', name: 'Roots 2', list: GT_BANK.R2 },
    { id: 'R3', ch: 't8', op: 'rootw', skill: 'READ.VOC.L06.01', name: 'Find the root', list: GT_BANK.R3 },
    { id: 'F1', ch: 't9', op: 'mix', skill: 'READ.VOC.L06.02', name: 'Like, as, or is', list: B.figs() },
    { id: 'F2', ch: 't9', op: 'fmean', skill: 'READ.VOC.L06.02', name: 'What the comparison tells', list: B.fmeans() }
  ];
  L.forEach(function (x) { x.items = fixed(x.list); delete x.list; });
  var OP = {}; L.forEach(function (x) { OP[x.id] = x.op; });
  function key(lv, d) { var op = OP[lv]; if (op === 'mix') { op = d && d[0]; return AT[op] == null ? null : AT[op] + 1; } return AT[op]; }
  GC_GAMES.tower = {
    id: 'tower',
    name: 'The Word Tower',
    levels: L,
    chapters: [
      { id: 't1', name: 'The Gate Hall' }, { id: 't2', name: 'The Snap Stair' }, { id: 't3', name: 'The Sorting Hall' }, { id: 't4', name: 'The Scribe’s Room' },
      { id: 't5', name: 'The Workshop' }, { id: 't6', name: 'The Saying Room' }, { id: 't7', name: 'The Hall of Mirrors' }, { id: 't8', name: 'The Clock Room' },
      { id: 't9', name: 'The Lantern Room' }
    ],
    AT: AT,
    answer: function (lv, d) { var k = key(lv, d); return k == null || !d || d[k] == null ? null : String(d[k]); },
    /* THE GAME DUEL (row G-E8, docs/games/designs/G-E8.md): the question in plain words and the item's own other keys as the wrong answers
       (each was checked not to fit when the item was made); the Arena adds the right key from answer(), drops a wrong one equal to it and
       shuffles. CH says which fields of each lock kind are its keys. A flash lock (the word shows for a moment) is not a duel question. */
    duel: function (lv, d) {
      var op = OP[lv], x = d || [];
      if (op === 'mix') { op = x[0]; x = x.slice(1); }
      var CH = { end: [2, 4], endw: [2, 4], spell: [1, 3], name: [1, 3], odd: [1, 4], tile: [3, 5], part: [2, 4], pmean: [1, 3], lit: [0, 2], say: [1, 3],
        twin: [2, 5], pair: [1, 3], root: [2, 5], rootw: [1, 4], pairf: [1, 3], fkind: [1, 3], fmean: [1, 3] }, r = CH[op], k = AT[op];
      /* what a saying or a comparison MEANS (N2, F2) stays out of duels for now (review 2026-12-08): the right meaning is the single longest
         choice in about half to nine in ten of their items, so a boy could win by length (issue 1354). They join when their wrong meanings
         match the right one's length (tests/lib/gameduel.js lets them in by itself once they pass). */
      if (op === 'say' || op === 'fmean') return null;
      if (!r || k == null) return null;
      var o = x.slice(r[0], r[1] + 1).filter(function (w, i) { return r[0] + i !== k; });
      var blank = function (t) { return String(t).replace('_', '___'); }, plain = function (t) { return String(t).replace(/\*/g, ''); };
      var star = function (t) { var m = /\*([^*]+)\*/.exec(t); return m ? m[1] : ''; };
      var q = {
        end: function () { return 'Which ending fits? ' + blank(x[0]); },
        endw: function () { return x[0] + ' = ' + x[1] + ' + ___'; },
        spell: function () { return 'Which spelling fits? ' + blank(x[4]); },
        name: function () { return x[0] + ': they are all ___'; },
        odd: function () { return 'Which one does not belong?'; },
        tile: function () { return blank(x[1]) + ' (' + x[2] + ')'; },
        part: function () { return 'Make a word that means \u201c' + x[0] + '\u201d: ' + (x[5] === 'suf' ? x[1] + ' + ___' : '___ + ' + x[1]); },
        pmean: function () { return 'What does \u201c' + x[0] + '\u201d mean?'; },
        lit: function () { return 'Which one is a saying?'; },
        say: function () { return plain(x[0]) + ' What does \u201c' + star(x[0]) + '\u201d really mean?'; },
        twin: function () { return 'Which word means ' + (x[1] === 'same' ? 'the same as' : 'the opposite of') + ' \u201c' + x[0] + '\u201d?'; },
        pair: function () { return x[0] === 'same' ? 'Which pair mean the same?' : 'Which pair are opposites?'; },
        root: function () { return 'In \u201c' + x[0] + '\u201d, what does the root \u201c' + x[1] + '\u201d mean?'; },
        rootw: function () { return 'Which word has a root that means \u201c' + x[0] + '\u201d?'; },
        pairf: function () { return x[0] + ' What two things are compared?'; },
        fkind: function () { return 'Which one is a ' + x[0] + '?'; },
        fmean: function () { return x[0] + ' What does it tell you?'; }
      }[op]();
      return { q: q, o: o };
    },
    target: function (grade) { return grade != null && grade <= 3 ? 6000 : grade != null && grade <= 5 ? 5000 : 4500; },
    masters: { 'READ.PHON.L02.04': ['L1'], 'READ.VOC.L02.01': ['W1', 'W2'], 'READ.PHON.L03.03': ['L2'], 'READ.VOC.L03.01': ['P1'], 'READ.PHON.L04.01': ['P1', 'P2', 'P3'],
      'READ.VOC.L04.03': ['N1', 'N2'], 'READ.VOC.L05.01': ['S1', 'S2', 'S3'], 'READ.VOC.L06.01': ['R1', 'R2', 'R3'], 'READ.VOC.L06.02': ['F1', 'F2'] }
  };
})();
