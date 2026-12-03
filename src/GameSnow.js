/* GameSnow.js: SNOWLINE, the server side of the English phonics ski game (Games Sprint row G-E2; design docs/games/designs/G-E2.md).
   He hears a sound or a word (or, in a sign run, reads it on a trail sign) and carves through the ONE gate whose letters make it; each right
   gate plants a marker pole on the safe line the supply sleds follow up to snowed-in Pinewood Hollow before Chanukah.
   Levels are the reading ladder's sound rungs in READ_K8 order (src/Placement.js), READ.PHON.L01.02 to READ.PHON.L03.03, none skipped.
   Every item is an array whose FIRST entry is its kind; answer() reads the right gate from the kind (GS_AT):
     snd   [kind, sound to say, RIGHT letter, wrong, wrong, key word]     hear a consonant sound, pick its letter
     mid   [kind, word, RIGHT vowel, wrong, wrong]                        hear a word, pick its middle (short vowel) letter
     blend [kind, sounds a|b|c(|d), RIGHT word, wrong, wrong]             hear the sounds apart (a digraph is one sound), pick the word
     chop  [kind, word, n|first|mid|last, RIGHT, wrong, wrong]            how many sounds, or which letter(s) make the first / middle / last sound
     read  [kind, RIGHT word, wrong, wrong]                               hear the word, pick its spelling (no two gates sound alike)
     non   [kind, RIGHT made-up word, wrong, wrong, a real word it rhymes with]
     cloze [kind, sentence with _, RIGHT, wrong, wrong]                   the ending that fits the sentence (same base word on every gate)
     swap  [kind, word, from>to, RIGHT, wrong, wrong]                     change one sound, pick the new word
     split [kind, word or #n, RIGHT, wrong, wrong]                        where the word splits, or which word has n syllables
   Checked by tests/lib/gamesnow.js (every rule in design section 8).
   NOT YET REGISTERED: GC_GAMES.snow is set only when the game's page (src/GameSnowUI.html, gate 3) goes in with it, because a registered game
   becomes a boy's Reading line on today's list by itself (src/DailyPlan.js). Until then the game lives in GS_SNOW. */
var GS_AT = { snd: 2, mid: 2, blend: 2, chop: 3, read: 1, non: 1, cloze: 2, swap: 3, split: 2 };
var GS_BANK = {
  F1: [
    ['snd', 'buh', 'b', 'd', 'p', 'bat'], ['snd', 'duh', 'd', 'b', 't', 'dog'], ['snd', 'fff', 'f', 'v', 's', 'fan'], ['snd', 'guh', 'g', 'k', 'j', 'gum'],
    ['snd', 'huh', 'h', 'w', 'y', 'hat'], ['snd', 'juh', 'j', 'z', 'y', 'jet'], ['snd', 'kuh', 'k', 'g', 't', 'kit'], ['snd', 'lll', 'l', 'r', 'n', 'lip'],
    ['snd', 'mmm', 'm', 'n', 'w', 'map'], ['snd', 'nnn', 'n', 'm', 'h', 'net'], ['snd', 'puh', 'p', 'b', 'd', 'pig'], ['snd', 'rrr', 'r', 'l', 'w', 'rug'],
    ['snd', 'sss', 's', 'z', 'f', 'sun'], ['snd', 'tuh', 't', 'd', 'p', 'top'], ['snd', 'vvv', 'v', 'f', 'w', 'van'], ['snd', 'wuh', 'w', 'v', 'y', 'web'],
    ['snd', 'yuh', 'y', 'w', 'j', 'yes'], ['snd', 'zzz', 'z', 's', 'v', 'zip'], ['snd', 'ks', 'x', 'z', 's', 'box'], ['snd', 'kwuh', 'q', 'w', 'k', 'queen']
  ],
  F2: [
    ['mid', 'bag', 'a', 'e', 'i'], ['mid', 'fan', 'a', 'u', 'o'], ['mid', 'cap', 'a', 'o', 'u'], ['mid', 'jam', 'a', 'e', 'i'], ['mid', 'hat', 'a', 'i', 'u'],
    ['mid', 'bed', 'e', 'a', 'i'], ['mid', 'pen', 'e', 'i', 'a'], ['mid', 'net', 'e', 'u', 'o'], ['mid', 'web', 'e', 'a', 'o'], ['mid', 'ten', 'e', 'i', 'u'],
    ['mid', 'lid', 'i', 'e', 'a'], ['mid', 'six', 'i', 'a', 'u'], ['mid', 'pin', 'i', 'e', 'a'], ['mid', 'zip', 'i', 'a', 'o'], ['mid', 'hop', 'o', 'a', 'u'],
    ['mid', 'dog', 'o', 'u', 'e'], ['mid', 'pot', 'o', 'a', 'i'], ['mid', 'mop', 'o', 'a', 'u'], ['mid', 'cup', 'u', 'a', 'o'], ['mid', 'sun', 'u', 'i', 'o'],
    ['mid', 'bus', 'u', 'a', 'i'], ['mid', 'rug', 'u', 'a', 'e']
  ],
  P1: [
    ['blend', 's|i|t', 'sit', 'sat', 'set'], ['blend', 'm|a|p', 'map', 'mop', 'nap'], ['blend', 'h|o|t', 'hot', 'hat', 'pot'], ['blend', 'r|u|g', 'rug', 'rag', 'bug'],
    ['blend', 'p|e|n', 'pen', 'pin', 'ten'], ['blend', 'd|i|g', 'dig', 'dog', 'big'], ['blend', 'f|a|n', 'fan', 'fin', 'van'], ['blend', 'b|u|s', 'bus', 'bun', 'but'],
    ['blend', 'l|i|d', 'lid', 'lad', 'kid'], ['blend', 'c|u|p', 'cup', 'cap', 'pup'], ['blend', 'n|e|t', 'net', 'nut', 'pet'], ['blend', 't|o|p', 'top', 'tap', 'mop'],
    ['blend', 'w|e|b', 'web', 'wet', 'wed'], ['blend', 'j|a|m', 'jam', 'jab', 'yam'], ['blend', 'z|i|p', 'zip', 'sip', 'zap'], ['blend', 'm|u|d', 'mud', 'mad', 'bud'],
    ['blend', 'b|e|d', 'bed', 'bad', 'red'], ['blend', 'h|i|m', 'him', 'hum', 'rim'],
    ['blend', 's|t|o|p', 'stop', 'top', 'step'], ['blend', 'f|l|a|g', 'flag', 'lag', 'flat'], ['blend', 'f|i|sh', 'fish', 'fit', 'dish'],
    ['blend', 'sh|i|p', 'ship', 'sip', 'shop'], ['blend', 'ch|i|n', 'chin', 'shin', 'chip'], ['blend', 'h|a|n|d', 'hand', 'had', 'band']
  ],
  P2: [
    ['chop', 'map', 'n', '3', '2', '4'], ['chop', 'ship', 'n', '3', '4', '2'], ['chop', 'chop', 'n', '3', '4', '2'], ['chop', 'fish', 'n', '3', '4', '2'],
    ['chop', 'sun', 'n', '3', '2', '4'], ['chop', 'duck', 'n', '3', '4', '2'], ['chop', 'thin', 'n', '3', '4', '2'], ['chop', 'stop', 'n', '4', '3', '5'],
    ['chop', 'hand', 'n', '4', '3', '5'], ['chop', 'up', 'n', '2', '3', '1'], ['chop', 'bath', 'n', '3', '4', '2'],
    ['chop', 'bed', 'mid', 'e', 'b', 'd'], ['chop', 'sun', 'mid', 'u', 's', 'n'], ['chop', 'pig', 'mid', 'i', 'p', 'g'], ['chop', 'hot', 'mid', 'o', 'h', 't'],
    ['chop', 'cap', 'mid', 'a', 'c', 'p'], ['chop', 'ship', 'first', 'sh', 's', 'h'], ['chop', 'top', 'first', 't', 'p', 'o'], ['chop', 'chin', 'first', 'ch', 'c', 'h'],
    ['chop', 'dog', 'last', 'g', 'd', 'o'], ['chop', 'bath', 'last', 'th', 't', 'h']
  ],
  P3: [
    ['read', 'hop', 'hip', 'hot'], ['read', 'sit', 'sat', 'set'], ['read', 'cat', 'cut', 'cot'], ['read', 'pen', 'pin', 'pan'], ['read', 'bug', 'big', 'bag'],
    ['read', 'red', 'rod', 'rid'], ['read', 'mud', 'mad', 'mid'], ['read', 'ten', 'tin', 'tan'], ['read', 'fox', 'fix', 'fax'], ['read', 'jet', 'net', 'get'],
    ['read', 'lip', 'lap', 'lid'], ['read', 'dig', 'dog', 'dug'], ['read', 'hum', 'him', 'hug'], ['read', 'wet', 'wit', 'vet'], ['read', 'rub', 'rob', 'rib'],
    ['read', 'nap', 'nip', 'nod'], ['read', 'kit', 'kid', 'kin'], ['read', 'yes', 'yet', 'yak'], ['read', 'tub', 'tab', 'tug'], ['read', 'zip', 'zap', 'sip'],
    ['read', 'map', 'mop', 'man'],
    ['non', 'zat', 'zot', 'zub', 'hat'], ['non', 'mib', 'meb', 'mub', 'rib'], ['non', 'fot', 'fet', 'fut', 'hot'], ['non', 'lup', 'lep', 'lom', 'cup'],
    ['non', 'vem', 'vam', 'vog', 'hem'], ['non', 'jit', 'jat', 'jop', 'sit']
  ],
  R1: [
    ['swap', 'map', 'p>t', 'mat', 'tap', 'mop'], ['swap', 'pin', 'i>e', 'pen', 'pan', 'pit'], ['swap', 'sun', 's>b', 'bun', 'sub', 'sin'], ['swap', 'cat', 'c>h', 'hat', 'cot', 'bat'],
    ['swap', 'hop', 'h>t', 'top', 'hot', 'hip'], ['swap', 'bed', 'b>r', 'red', 'bad', 'bet'], ['swap', 'fan', 'f>p', 'pan', 'fin', 'nap'], ['swap', 'dig', 'd>b', 'big', 'bag', 'dog'],
    ['swap', 'net', 'n>w', 'wet', 'nut', 'web'], ['swap', 'rug', 'r>m', 'mug', 'rag', 'gum'], ['swap', 'lip', 'l>h', 'hip', 'lid', 'lap'], ['swap', 'cup', 'c>p', 'pup', 'cap', 'cut'],
    ['swap', 'ten', 't>h', 'hen', 'tin', 'net'], ['swap', 'mad', 'a>u', 'mud', 'mid', 'dad'], ['swap', 'pot', 'o>e', 'pet', 'pit', 'top'], ['swap', 'sit', 't>p', 'sip', 'sat', 'tip'],
    ['swap', 'bug', 'u>a', 'bag', 'big', 'bud'], ['swap', 'fox', 'f>b', 'box', 'fix', 'six'], ['swap', 'hum', 'm>g', 'hug', 'him', 'gum'], ['swap', 'jet', 'j>n', 'net', 'jot', 'ten'],
    ['swap', 'cot', 't>p', 'cop', 'cut', 'top']
  ],
  R2: [
    ['read', 'ship', 'sip', 'chip'], ['read', 'chop', 'shop', 'cop'], ['read', 'thin', 'tin', 'chin'], ['read', 'shell', 'sell', 'bell'], ['read', 'much', 'mush', 'mud'],
    ['read', 'wish', 'with', 'wick'], ['read', 'bath', 'bash', 'bat'], ['read', 'whip', 'hip', 'ship'], ['read', 'when', 'hen', 'then'], ['read', 'duck', 'dug', 'dusk'],
    ['read', 'sock', 'sick', 'shock'], ['read', 'chat', 'cat', 'that'], ['read', 'moth', 'mop', 'math'], ['read', 'rich', 'rid', 'rash'], ['read', 'shut', 'hut', 'cut'],
    ['read', 'lunch', 'lump', 'punch'], ['read', 'thick', 'tick', 'chick'], ['read', 'back', 'bat', 'bath'], ['read', 'fish', 'fist', 'fig'], ['read', 'chin', 'shin', 'tin'],
    ['read', 'path', 'pat', 'pass'],
    ['non', 'shup', 'chup', 'thup', 'cup'], ['non', 'chet', 'shet', 'thet', 'net'], ['non', 'thog', 'shog', 'chog', 'dog'], ['non', 'whap', 'shap', 'thap', 'map'],
    ['non', 'mish', 'mith', 'mib', 'fish']
  ],
  R3: [
    ['read', 'stop', 'top', 'spot'], ['read', 'flag', 'lag', 'flap'], ['read', 'jump', 'jug', 'lump'], ['read', 'frog', 'fog', 'from'], ['read', 'clap', 'cap', 'lap'],
    ['read', 'nest', 'net', 'next'], ['read', 'plum', 'plug', 'gum'], ['read', 'crab', 'cab', 'grab'], ['read', 'swim', 'slim', 'win'], ['read', 'drum', 'dug', 'drip'],
    ['read', 'snack', 'sack', 'snap'], ['read', 'brick', 'bring', 'kick'], ['read', 'grass', 'gas', 'glass'], ['read', 'tent', 'ten', 'tend'], ['read', 'milk', 'mill', 'silk'],
    ['read', 'sled', 'led', 'slid'], ['read', 'trap', 'tap', 'trip'], ['read', 'skip', 'sip', 'slip'], ['read', 'band', 'bad', 'bend'], ['read', 'gift', 'fit', 'lift'],
    ['read', 'belt', 'bet', 'bell']
  ],
  G1: [
    ['read', 'cape', 'cap', 'cake'], ['read', 'cap', 'cape', 'cup'], ['read', 'kite', 'kit', 'bite'], ['read', 'tube', 'tub', 'cube'], ['read', 'pine', 'pin', 'line'],
    ['read', 'hope', 'hop', 'hole'], ['read', 'made', 'mad', 'fade'], ['read', 'note', 'not', 'nose'], ['read', 'cube', 'cub', 'tube'], ['read', 'bite', 'bit', 'kite'],
    ['read', 'rope', 'rob', 'hope'], ['read', 'hat', 'hate', 'hot'], ['read', 'pin', 'pine', 'pen'], ['read', 'tap', 'tape', 'top'], ['read', 'cute', 'cut', 'cube'],
    ['read', 'slide', 'slid', 'side'], ['read', 'plane', 'plan', 'lane'], ['read', 'fin', 'fine', 'fan'], ['read', 'home', 'hum', 'hole'], ['read', 'lake', 'lack', 'like'],
    ['read', 'time', 'tin', 'tame']
  ],
  G2: [
    ['read', 'rain', 'ran', 'rail'], ['read', 'boat', 'bat', 'beat'], ['read', 'feet', 'fit', 'feel'], ['read', 'seat', 'set', 'sat'], ['read', 'play', 'pal', 'plan'],
    ['read', 'tray', 'tree', 'try'], ['read', 'coat', 'cot', 'cat'], ['read', 'road', 'rod', 'read'], ['read', 'green', 'grin', 'grain'], ['read', 'sheep', 'ship', 'shape'],
    ['read', 'meat', 'met', 'mat'], ['read', 'paint', 'pant', 'point'], ['read', 'soap', 'sap', 'soup'], ['read', 'team', 'tame', 'ten'], ['read', 'wait', 'wet', 'white'],
    ['read', 'day', 'dad', 'dry'], ['read', 'goat', 'got', 'gate'], ['read', 'seed', 'sad', 'said'], ['read', 'leaf', 'left', 'loaf'], ['read', 'queen', 'quilt', 'quiz'],
    ['read', 'snail', 'snack', 'nail']
  ],
  G3: [
    ['read', 'cupcake', 'cup', 'pancake'], ['read', 'rainbow', 'rain', 'railroad'], ['read', 'basket', 'blanket', 'bucket'], ['read', 'sunset', 'sunny', 'upset'],
    ['read', 'snowman', 'snow', 'snowball'], ['read', 'football', 'foot', 'fishbowl'], ['read', 'bedtime', 'bed', 'bathtub'], ['read', 'mailbox', 'mail', 'matchbox'],
    ['read', 'popcorn', 'pop', 'acorn'], ['read', 'napkin', 'nap', 'pumpkin'], ['read', 'rabbit', 'robin', 'ribbon'], ['read', 'picnic', 'pick', 'panic'],
    ['read', 'sandbox', 'sandal', 'toolbox'], ['read', 'inside', 'in', 'invite'], ['read', 'backpack', 'backyard', 'haystack'], ['read', 'raincoat', 'raindrop', 'rainbow'],
    ['read', 'butterfly', 'butter', 'buttercup'], ['read', 'doghouse', 'dog', 'birdhouse'], ['read', 'goldfish', 'gold', 'catfish'], ['read', 'muffin', 'mitten', 'puffin'],
    ['read', 'kitten', 'kitchen', 'mitten'], ['read', 'seashell', 'sea', 'seesaw'], ['read', 'bathtub', 'bath', 'bathrobe']
  ],
  G4: [
    ['read', 'jumped', 'jumping', 'jumps'], ['read', 'running', 'runs', 'ran'], ['read', 'hops', 'hopped', 'hoping'], ['read', 'hopping', 'hoping', 'hops'],
    ['read', 'played', 'plays', 'playing'], ['read', 'sits', 'sitting', 'sat'], ['read', 'looking', 'looked', 'looks'], ['read', 'wished', 'wishes', 'wishing'],
    ['read', 'dogs', 'dog', 'dug'], ['read', 'wanted', 'wants', 'wanting'], ['read', 'fixes', 'fixed', 'fix'], ['read', 'helped', 'helps', 'helping'],
    ['read', 'baking', 'baked', 'bakes'], ['read', 'smiled', 'smiles', 'smiling'], ['read', 'swimming', 'swims', 'swam'], ['read', 'boxes', 'box', 'boxed'],
    ['read', 'rested', 'rests', 'resting'], ['read', 'pushing', 'pushed', 'pushes'], ['read', 'hugs', 'hugged', 'hugging'], ['read', 'mixing', 'mixed', 'mixes'],
    ['read', 'stopped', 'stops', 'stopping'],
    ['cloze', 'Yesterday Avi _ over the log.', 'jumped', 'jumping', 'jumps'], ['cloze', 'Look! Dovi is _ to the bus.', 'running', 'ran', 'runs'],
    ['cloze', 'Yesterday Moshe _ the plants.', 'watered', 'watering', 'waters'], ['cloze', 'Last night we _ a game.', 'played', 'plays', 'playing'],
    ['cloze', 'Now Shmuel is _ his bike.', 'fixing', 'fixed', 'fixes'], ['cloze', 'Yesterday Mommy _ a cake.', 'baked', 'baking', 'bakes'],
    ['cloze', 'Right now the baby is _.', 'smiling', 'smiled', 'smiles'], ['cloze', 'Last week Zevi _ his zeidy.', 'helped', 'helping', 'helps'],
    ['cloze', 'Look! Yossi is _ his teeth.', 'brushing', 'brushed', 'brushes'], ['cloze', 'Listen! The puppy is _.', 'barking', 'barked', 'barks'],
    ['cloze', 'Last night it _ a lot.', 'rained', 'raining', 'rains']
  ],
  S1: [
    ['read', 'moon', 'man', 'moan'], ['read', 'cloud', 'clod', 'clawed'], ['read', 'coin', 'cone', 'corn'], ['read', 'boy', 'bay', 'buy'], ['read', 'saw', 'sea', 'sad'],
    ['read', 'book', 'back', 'beak'], ['read', 'cow', 'cry', 'coy'], ['read', 'house', 'horse', 'hose'], ['read', 'soil', 'sail', 'sell'], ['read', 'toy', 'tie', 'tray'],
    ['read', 'draw', 'dry', 'drew'], ['read', 'food', 'fold', 'feed'], ['read', 'owl', 'oil', 'all'], ['read', 'mouth', 'moth', 'math'], ['read', 'join', 'jog', 'joke'],
    ['read', 'hawk', 'hook', 'hack'], ['read', 'foot', 'fat', 'feet'], ['read', 'round', 'rind', 'road'], ['read', 'crown', 'crow', 'clown'], ['read', 'spoon', 'spin', 'span'],
    ['read', 'paw', 'pie', 'pan']
  ],
  S2: [
    ['read', 'car', 'cat', 'cure'], ['read', 'bird', 'bid', 'bard'], ['read', 'corn', 'cone', 'cart'], ['read', 'her', 'hen', 'hire'], ['read', 'fur', 'fun', 'far'],
    ['read', 'star', 'stir', 'stay'], ['read', 'fork', 'fox', 'firm'], ['read', 'shirt', 'shut', 'short'], ['read', 'turn', 'tune', 'torn'], ['read', 'park', 'pack', 'pork'],
    ['read', 'girl', 'gull', 'grill'], ['read', 'horse', 'house', 'hose'], ['read', 'nurse', 'nose', 'purse'], ['read', 'farm', 'form', 'fame'], ['read', 'herd', 'had', 'hard'],
    ['read', 'storm', 'stem', 'start'], ['read', 'burn', 'bun', 'barn'], ['read', 'card', 'cord', 'cared'], ['read', 'sharp', 'shop', 'sheep'], ['read', 'third', 'thud', 'thread'],
    ['read', 'letter', 'lever', 'later']
  ],
  S3: [
    ['read', 'night', 'nit', 'neat'], ['read', 'light', 'lit', 'late'], ['read', 'pie', 'pea', 'pay'], ['read', 'tie', 'toe', 'tea'], ['read', 'fly', 'fled', 'flap'],
    ['read', 'happy', 'hippo', 'happen'], ['read', 'new', 'now', 'net'], ['read', 'blue', 'blow', 'blob'], ['read', 'grew', 'grow', 'gray'], ['read', 'high', 'hug', 'hay'],
    ['read', 'sky', 'ski', 'skip'], ['read', 'funny', 'fun', 'furry'], ['read', 'chew', 'chow', 'chop'], ['read', 'glue', 'glow', 'glad'], ['read', 'right', 'rot', 'rate'],
    ['read', 'cry', 'crew', 'crib'], ['read', 'baby', 'babe', 'buddy'], ['read', 'fight', 'fit', 'fat'], ['read', 'few', 'foe', 'fee'], ['read', 'true', 'tree', 'try'],
    ['read', 'bright', 'brought', 'brat']
  ],
  S4: [
    ['split', 'rabbit', 'rab-bit', 'ra-bbit', 'rabb-it'], ['split', 'napkin', 'nap-kin', 'na-pkin', 'napk-in'], ['split', 'basket', 'bas-ket', 'ba-sket', 'bask-et'],
    ['split', 'picnic', 'pic-nic', 'pi-cnic', 'picn-ic'], ['split', 'muffin', 'muf-fin', 'mu-ffin', 'muff-in'], ['split', 'helmet', 'hel-met', 'he-lmet', 'helm-et'],
    ['split', 'sunset', 'sun-set', 'su-nset', 'suns-et'], ['split', 'tiger', 'ti-ger', 'tig-er', 't-iger'], ['split', 'robot', 'ro-bot', 'rob-ot', 'r-obot'],
    ['split', 'music', 'mu-sic', 'mus-ic', 'musi-c'], ['split', 'hotel', 'ho-tel', 'hot-el', 'hote-l'], ['split', 'kitten', 'kit-ten', 'ki-tten', 'kitt-en'],
    ['split', 'pumpkin', 'pump-kin', 'pum-pkin', 'pu-mpkin'], ['split', 'contest', 'con-test', 'co-ntest', 'cont-est'], ['split', 'insect', 'in-sect', 'ins-ect', 'i-nsect'],
    ['split', 'paper', 'pa-per', 'pap-er', 'p-aper'], ['split', 'silent', 'si-lent', 'sil-ent', 'sile-nt'],
    ['split', '#3', 'basketball', 'basket', 'ball'], ['split', '#2', 'pencil', 'pen', 'banana'], ['split', '#3', 'banana', 'candy', 'cat'], ['split', '#1', 'school', 'teacher', 'computer']
  ],
  S5: [
    ['read', 'city', 'kitty', 'pity'], ['read', 'gem', 'gum', 'jam'], ['read', 'knot', 'kite', 'net'], ['read', 'giant', 'grant', 'gift'], ['read', 'face', 'fake', 'fact'],
    ['read', 'lamb', 'lamp', 'lab'], ['read', 'write', 'white', 'wait'], ['read', 'knee', 'key', 'new'], ['read', 'cent', 'cat', 'cane'], ['read', 'page', 'pack', 'peg'],
    ['read', 'wrap', 'wasp', 'web'], ['read', 'thumb', 'tub', 'thump'], ['read', 'ice', 'ace', 'ink'], ['read', 'gentle', 'giggle', 'tangle'], ['read', 'knife', 'kite', 'knit'],
    ['read', 'cage', 'cake', 'cog'], ['read', 'comb', 'come', 'camp'], ['read', 'circle', 'curl', 'cuddle'], ['read', 'gym', 'gum', 'game'], ['read', 'sign', 'sing', 'sight'],
    ['read', 'fence', 'fang', 'fake'], ['read', 'ghost', 'gust', 'host']
  ]
};
var GS_SNOW = (function () {
  function bank(id) { return function () { return GS_BANK[id].map(function (d) { return d.slice(); }); }; }
  var L = [
    { id: 'F1', ch: 'c1', op: 'snd', skill: 'READ.PHON.L01.02', name: 'Consonant sounds' },
    { id: 'F2', ch: 'c1', op: 'mid', skill: 'READ.PHON.L01.03', name: 'Short vowel sounds' },
    { id: 'P1', ch: 'c2', op: 'blend', skill: 'READ.PA.L01.05', name: 'Blend the sounds' },
    { id: 'P2', ch: 'c2', op: 'chop', skill: 'READ.PA.L01.06', name: 'Chop the word' },
    { id: 'P3', ch: 'c2', op: 'read', skill: 'READ.PHON.L01.04', name: 'Short-vowel words' },
    { id: 'R1', ch: 'c3', op: 'swap', skill: 'READ.PA.L02.01', name: 'Swap a sound' },
    { id: 'R2', ch: 'c3', op: 'read', skill: 'READ.PHON.L02.01', name: 'sh, ch, th, wh, ck' },
    { id: 'R3', ch: 'c3', op: 'read', skill: 'READ.PHON.L02.02', name: 'Blends: st, fl, mp' },
    { id: 'G1', ch: 'c4', op: 'read', skill: 'READ.LV.L02.01', name: 'Magic e' },
    { id: 'G2', ch: 'c4', op: 'read', skill: 'READ.LV.L02.02', name: 'ai, ay, ee, ea, oa' },
    { id: 'G3', ch: 'c4', op: 'read', skill: 'READ.PHON.L02.03', name: 'Two-part words' },
    { id: 'G4', ch: 'c4', op: 'read', skill: 'READ.PHON.L02.04', name: 'Endings: -s, -ed, -ing' },
    { id: 'S1', ch: 'c5', op: 'read', skill: 'READ.LV.L03.01', name: 'oo, ow, ou, oi, oy, aw' },
    { id: 'S2', ch: 'c5', op: 'read', skill: 'READ.PHON.L03.02', name: 'Bossy r: ar, or, er, ir, ur' },
    { id: 'S3', ch: 'c5', op: 'read', skill: 'READ.LV.L03.02', name: 'igh, ie, y, ew, ue' },
    { id: 'S4', ch: 'c5', op: 'split', skill: 'READ.PHON.L03.01', name: 'Split long words' },
    { id: 'S5', ch: 'c5', op: 'read', skill: 'READ.PHON.L03.03', name: 'Soft c and g, silent letters' }
  ];
  L.forEach(function (x) { x.items = bank(x.id); });
  var M = {}; L.forEach(function (x) { M[x.skill] = (M[x.skill] || []).concat([x.id]); });
  function right(d) { var k = d && GS_AT[d[0]]; return k == null || d[k] == null ? null : String(d[k]); }
  return {
    id: 'snow',
    name: 'Snowline',
    subj: 'Reading',
    levels: L,
    chapters: [
      { id: 'c1', name: 'First Tracks' }, { id: 'c2', name: 'Pine Run' }, { id: 'c3', name: 'The Ridge' },
      { id: 'c4', name: 'The Glacier' }, { id: 'c5', name: 'The Night Bowl' }
    ],
    answer: function (lv, d) { return GS_BANK[lv] ? right(d) : null; },
    /* the gate words for the page: the right one first (the page shuffles) */
    gates: function (d) { var k = GS_AT[d[0]]; return d.slice(k, k + 3); },
    target: function (grade) { return grade != null && grade <= 3 ? 6000 : grade != null && grade <= 5 ? 5000 : 4500; },
    masters: M,
    /* the item in a teacher's words, for the gap map's "most missed" box */
    show: function (lv, d) {
      if (!d) return '';
      var g = d.slice(GS_AT[d[0]], GS_AT[d[0]] + 3).join(' / ');
      if (d[0] === 'snd') return 'sound "' + d[1] + '": ' + g;
      if (d[0] === 'chop') return d[1] + ' (' + ({ n: 'how many sounds', first: 'first sound', mid: 'middle sound', last: 'last sound' })[d[2]] + '): ' + g;
      if (d[0] === 'swap') return d[1] + ', change ' + d[2].replace('>', ' to ') + ': ' + g;
      if (d[0] === 'read' || d[0] === 'non') return 'hear "' + d[1] + '": ' + g;
      return d[1] + ': ' + g;
    }
  };
})();
