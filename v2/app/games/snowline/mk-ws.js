/* v2/app/games/snowline/mk-ws.js: makes ws-bank.js, SNOWLINE'S WORD STUDY LEVELS (launch seat 1G, HoS 2026-12-16: "one type of game for a
   whole set of skills ... they build off each other ... each game complements the skills").
   One level per Word Study unit (v2/app/g2-words/wsN.js, Mrs. Khaver's Grade 2 book), in unit order, same skill code as the lesson.
   Every item comes from that unit's own lists, never typed here: its words (read: the voice says it, he skis the gate that says it; the two
   other gates are the closest real words from this and earlier units), its sound groups (sort: which sound or team?), its sentences (fit:
   which word fits?) and her rhymes (rhyme). The level's rule is the lesson's own words (sortHint) and its example the lesson's own (teach).
   Earlier units come back in every run (game.js pickRun). Run: node v2/app/games/snowline/mk-ws.js   (writes ws-bank.js next to it)
   BLOCK: items an answer-key review found two right gates for; they are left out. */
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, 'ws-bank.js');
const CH = (n) => 'c' + Math.min(8, Math.ceil(n / 4));   /* 4 units a slope: units 1-4 slope 1 ... units 29-30 slope 8 */
/* WS7: a fit's longer wrong gate, when the first word of another pile also fits the sentence ('' = leave the fit as it is) */
const FITLEN = {};
const OWNFIT = { 'G5U20:reluctance': 'distance', 'G5U20:hesitance': 'ambulance', 'G5U20:appearance': 'substance', 'G5U24:effortless': 'bottomless', 'G5U24:gladness': 'darkness',
  /* '' = keep the old wrong gates: the own-ending word also fits (read by hand, WS7 2026-12-21) */
  'G4U10:cheerful': '', 'G4U10:wonderful': '', 'G5U21:usually': '', 'G5U21:finally': '', 'G5U21:eventually': '', 'G5U26:inspect': '', 'G6U1:periscope': '', 'G6U3:inscription': '', 'G6U4:disrupt': '', 'G6U11:joyous': '', 'G7U5:sympathy': '', 'G7U5:empathy': '', 'G7U12:revision': '', 'G7U12:electrician': '', 'G7U12:technician': '', 'G8U4:demonstrate': '', 'G8U4:illustrate': '', 'G8U9:laboratory': '', 'G8U10:confidence': '' }; /* WS7: a hand-picked own-ending wrong gate where the nearest one also fits (id:key -> word) */
/* WS7: a level's example that would show the answer before he skis (the lesson's example is a word of one pile) */
const EXID = { G8U6: 'Critique: k at the end is que. Chalet: ch says sh.' };
const BLOCK = {
  /* WS4 content review of Level 4 Units 2-14: a second word also fits */
  'G4U4:fit:pry': 'prize also fits (prize the lid open)', 'G4U4:fit:smile': 'child also fits', 'G4U7:fit:touch': 'snatch also fits', 'G4U9:fit:torch': 'dart also fits', 'G4U2:fit:slate': 'clay also fits (clay roofs)', 'G4U10:fit:hardly': 'gladly nearly fits',
  'G4U26:fit:dragon': 'raisin also fits (The story had a raisin in it)',   /* WS4 review 4 */
  'G4U2:fit:rail': 'gate also fits (a stair gate)', 'G4U6:fit:unpack': 'rewash also fits',   /* WS4 review of the Unit 1-14 scenes */
  /* WS7 review 2 MUST 1: classify also fits 'put into groups'; identify nearly fits 'point it out'; soft second answers from review 1 */
  'G7U12:fit:musician': 'physician also fits', 'G5U19:fit:searcher': 'rancher also fits', 'G8U9:fit:laboratory': 'library also fits', 'G5U20:fit:hesitance': 'persistence nearly fits',
  'G7U12:fit:confusion': 'attention nearly fits', 'G5U19:fit:moisture': 'mixture nearly fits',
  'G6U13:fit:attractive': 'every an- wrong gate also fits a window display', 'WS18:fit:oar': 'only oar takes an (no other vowel word fits)', 'G8U9:fit:ordinary': 'only ordinary takes an',
  'G6U13:fit:repetitive': 'creative also fits a long song', 'G6U13:fit:positive': 'active nearly fits',
  'G6U16:fit:gardening': 'helping also fits Zeidy in the spring',
  'G8U4:fit:categorize': 'classify also fits', 'G8U4:fit:indicate': 'identify nearly fits', 'G6U8:fit:inactive': 'incapable nearly fits', 'G7U12:fit:action': 'attention nearly fits',
  /* WS7 answer-key read (2026-12-20, Levels 6-7 and Level 2 Units 26-30): a decoy also fits, or sounds the same */
  'G7U3:read:accept': 'except sounds almost the same', 'G7U3:read:except': 'accept sounds almost the same',
  'WS27:fit:ninety': 'nine also fits', 'WS29:fit:explain': 'display also fits', 'WS26:fit:lady': 'a magnet or letter can sit there too', 'WS28:fit:paddle': 'pad nearly fits',
  'G6U3:fit:transcribe': 'dictate also fits', 
  'G6U12:fit:distant': 'different also fits', 'G6U12:fit:elegant': 'excellent also fits', 'G6U12:fit:excellent': 'efficient also fits', 'G6U12:fit:efficient': 'excellent also fits',
  'G6U13:fit:informative': 'attractive also fits', 'G6U13:fit:decorative': 'attractive also fits', 
  'G6U14:rhyme:chip': 'friendship also rhymes with ship', 'G6U16:fit:hopping': 'jumping also fits', 'G7U3:fit:vocabulary': 'capacity nearly fits',
  'G7U4:fit:autograph': 'photograph also fits', 'G7U4:fit:photograph': 'autograph also fits', 'G7U7:fit:sanity': 'serenity also fits', 'G7U10:fit:loosen': 'loose is a verb too', 'G7U10:sort:quite': 'quite is not plainly a describing word',
  /* WS7: words not for our boys' cards (violence); told the lesson owner (WS6) */
  'G7U6:read:bomb': 'a weapon word', 'G7U6:sort:bomb': 'a weapon word', 'G7U6:fit:bomb': 'a weapon word', 'G7U3:read:sword': 'a weapon word', 'G7U11:read:sword': 'a weapon word', 'G7U6:read:sword': 'a weapon word', 'G7U6:sort:sword': 'a weapon word',
  /* WS3 answer-key read (2026-12-21, Level 3): a wrong gate also makes a good sentence */
  'G3U14:fit:dishes': 'We wash the cups after supper also fits', 'G3U14:fit:glasses': 'Zaidy wears hats nearly fits', 'G3U26:fit:pilot': 'The hero flies the plane also fits', 'G3U22:fit:redo': 'I will undo my page nearly fits',
  /* J4 fresh review 3 (2026-12-18): a decoy also fits */
  'WS28:fit:mid': 'The middle part of the day is noon also fits',
  'G4U25:fit:tickle': 'Don\u2019t trouble me! also fits',
  /* J4 fresh review 1 (2026-12-18): a decoy also fits */
  'G5U13:fit:grownup': 'a lawyer can light the candles too',
  /* G1U16B two-right test (1G, 2026-12-18): a decoy gate also makes a true sentence */
  'G1U16B:fit:room': 'Hop is in my boot (or book) also fits',
  'G1U16B:fit:food': 'The foot is hot also fits',
  'G1U16B:fit:tooth': 'Shmuli lost a boot also fits',
  'G1U16B:fit:boot': 'Eli has a red book also fits',
  'G1U16B:fit:good': 'The cake is food is also true',
  'G1U16B:fit:foot': 'Hop sat on my boot (or food) also fits',
  /* SNOW-SLOPES-1 review (REV5, 2026-12-17): second right answers and borderline fits */
  'G5U25:fit:estimation': 'conclusion also fits (my conclusion was close)',
  'G5U28:fit:collapsible': 'comfortable also fits (a comfortable chair)',
  'G1U15:fit:jar': 'car also fits (the jam is in a car)',
  'WS18:fit:park': 'port also fits (we play in the port)',
  'WS24:fit:pause': 'ball also fits (take a ball)',
  'G5U21:fit:furious': 'forgetful also fits',
  'G5U24:fit:sadness': 'fearless also fits',
  'G5U24:fit:foolishness': 'fearless also fits',
  'G5U25:fit:exhaustion': 'confusion also fits',
  'G5U25:fit:impression': 'correction also fits',
  'G5U26:fit:import': 'inspect also fits',
  'G5U28:fit:unreasonable': 'unbelievable also fits',
  'G1U5B:fit:back': 'duck also fits (a toy duck)',
  'G1U9B:fit:nail': 'tail also fits',
  'G1U12:fit:team': 'leaf also fits',
  'G1U12:fit:peach': 'leaf is a near fit',
  'G1U13:fit:boat': 'coat also floats',
  'G1U13:fit:road': 'a bus on a boat',
  'G1U16:fit:coin': 'a cow can be given',
  /* two-right test, 1G (session_01RmCu9rTXJiqNb2AiF6bhbF) 2026-12-17: each wrong gate put in the sentence or pile; these had a second right answer */
  'WS17:fit:first': 'hurt also fits (Dovid was hurt in line)',
  'WS17:fit:shirt': 'churn also fits (a clean white churn)',
  'WS18:fit:store': 'port also fits (milk at the port)',
  'WS19:fit:steer': 'clear also fits (clear the van)',
  'WS21:fit:shout': 'howl also fits',
  'WS22:fit:coin': 'boy also fits (a boy on the rug)',
  'G1U1:fit:mat': 'map also fits',
  'G1U2:fit:win': 'pin also fits',
  'G1U2:fit:zip': 'tip also fits',
  'G1U3:fit:mop': 'top also fits',
  'G1U3:fit:pot': 'dot also fits',
  'G1U3:fit:log': 'dog also fits',
  'G1U3:fit:dot': 'dog also fits',
  'G1U4:fit:bed': 'red also fits (in red)',
  'G1U4:fit:net': 'jet also fits',
  'G1U4:fit:pet': 'get also fits',
  'G1U4:fit:jet': 'net also fits',
  'G1U4:fit:pen': 'pet and hen also fit',
  'G1U5:fit:bug': 'bun also fits',
  'G1U5:fit:cup': 'bug also fits',
  'G1U5:fit:nut': 'bug also fits',
  'G1U5:fit:hut': 'nut also fits',
  'G1U5:fit:cub': 'cup and tub also fit',
  'G1U6:fit:flag': 'frog also fits',
  'G1U6:fit:plum': 'drum also fits',
  'G1U6:fit:clap': 'jump also fits',
  'G1U6:fit:nest': 'belt also fits',
  'G1U7:fit:shop': 'ship also fits',
  'G1U7:fit:dish': 'fish also fits',
  'G1U8:fit:catch': 'match and patch also fit',
  'G1U9:fit:cake': 'cape also fits',
  'G1U9:fit:make': 'bake also fits',
  'G1U10:fit:ride': 'hide also fits',
  'G1U10:fit:hide': 'hike also fits',
  'G1U11:fit:bone': 'home also fits',
  'G1U11:fit:rope': 'bone also fits',
  'G1U11:fit:note': 'bone also fits',
  'G1U11:fit:joke': 'home also fits',
  'G1U11:fit:stone': 'bone also fits',
  'G1U11:fit:tube': 'cube also fits',
  'G1U12:fit:we': 'he also fits (Can he go?)',
  'G1U14:fit:fly': 'cry also fits',
  'G1U14:fit:cry': 'try also fits',
  'G1U14:fit:try': 'dry also fits',
  'G1U14:fit:right': 'light also fits',
  'G1U14:fit:tight': 'light also fits',
  'G1U15:fit:car': 'cart and jar also fit',
  'G1U15:fit:star': 'car also fits',
  'G1U15:fit:farm': 'fork also fits',
  'G1U15:fit:cart': 'corn also fits',
  'G1U16:fit:boy': 'toy also fits',
  /* Unit 16b, oo (1G 2026-12-18, two-right test on every fit): */
  'G1U16B:fit:room': 'Hop can be in my boot (he hides in a boot in grammar g3-62)',
  'G1U16B:fit:food': 'The foot is hot. is a fine sentence too',
  'G1U16B:fit:tooth': 'Shmuli lost a boot. fits too',
  'G1U16B:fit:boot': 'Eli has a red book. fits too',
  'G1U16B:fit:good': 'The cake is food. is true too',
  'G1U16B:fit:foot': 'Hop sat on my boot (or food). fits too',
  'G1U16:fit:toy': 'boy also fits',
  'G4U10:fit:kindly': 'gladly also fits',
  'G5U3:fit:hue': 'plume also fits',
  'G5U15:fit:equator': 'crater also fits',
  'G5U21:fit:scientific': 'safety and serious also fit',
  'G5U23:fit:prejudge': 'misjudge also fits',
  'G5U25:fit:confusion': 'discussion also fits',
  'G5U27:fit:bicycle': 'tricycle and unicycle also fit',
  'G5U27:fit:tricycle': 'bicycle and unicycle also fit',
  'G5U28:fit:unbelievable': 'enjoyable also fits',
  'G5U28:fit:sensible': 'suitable also fits',
  'G5U28:fit:capable': 'likable also fits',
  'G1U5B:fit:neck': 'back also fits', 'G1U5B:fit:bell': 'hill also fits', 'G1U8C:fit:mix': 'fix also fits', 'G1U8C:fit:wax': 'box also fits', 'G1U9B:fit:mail': 'nail also fits',
  'G5U21:sort:carefully': 'has ful too (two piles)',
  'G5U22:sort:council': 'a group of people or a thing',
  'G5U22:sort:poll': 'a thing or an idea',
  'G5U22:sort:waste': 'an action or a thing',
  'G4U15:sort:railroad': 'a place or a thing',
  'G4U15:sort:lookout': 'a place or a thing',
  'G5U12:rhyme:jewel': 'fool, a "does not rhyme" gate, rhymes with fuel in many accents (1G, 2026-12-17)',   /* 'WS3:fit:word' -> reason (answer-key review 1, 2026-12-16) */
  'WS1:fit:six': 'bad also fits', 'WS4:fit:cape': 'cap also fits', 'WS9:fit:catch': 'bring also fits', 'WS10:fit:shred': 'scrape and split also fit',
  'WS14:fit:leaf': 'bee also fits', 'WS12:fit:cry': 'lie also fits', 'WS10:fit:scratch': 'decoy reads oddly',
  'WS11:rhyme:hay': 'weigh also rhymes', 'WS12:rhyme:cry': 'tie also rhymes', 'WS12:rhyme:tie': 'try also rhymes', 'WS13:rhyme:grow': 'toe also rhymes',
  'WS6:rhyme:box': 'its word is sox', 'WS14:sort:we': 'we is plain e, no gate for it',
  'WS1:fit:if': 'reads oddly after the cold sentence (review 2)', 'WS4:fit:cap': 'cape nearly fits (review 2)', 'WS14:fit:we': 'starts the sentence: the gate would need a capital (review 2)',
  /* Level 4 answer-key check (seat 1G, 2026-12-16): a second gate also fits the sentence */
  'G4U10:fit:sickly': 'darkest also fits', 'G4U10:fit:helpful': 'hardly also fits', 'G4U11:fit:turkey': 'bird nearly fits', 'G4U12:fit:kneel': 'climb also fits',
  'G4U16:fit:ripped': 'rested also fits', 'G4U16:fit:smiled': 'jumped also fits', 'G4U17:fit:crying': 'carried also fits', 'G4U25:fit:apple': 'candle also fits',
  'G4U28:fit:sadly': 'unhappily also fits', 'G4U28:fit:happily': 'unhappily also fits',
  'G5U17:fit:unfinished': 'underwater also fits', 'G5U17:fit:discourage': 'misguide also fits', 'G5U17:fit:misguide': 'discourage also fits', 'G5U1:sort:lead': 'two sounds (led, leed)', 'G5U1:sort:dove': 'two sounds (the bird, he dove in)', 'G5U1:read:lead': 'two sounds', 'G5U1:read:dove': 'two sounds', 'G5U1:fit:shrug': 'scan also fits', 'G5U6:fit:scrawny': 'stout also fits', 'G5U7:fit:liberties': 'beliefs also fits', 'G5U8:fit:deserved': 'accepted also fits',
  'G5U14:fit:royal': 'noble also fits', 'G5U20:fit:persistence': 'assistance also fits',
  'G1U1:fit:hat': 'cat also fits', 'G1U1:fit:map': 'man also fits', 'G1U1:fit:pan': 'can also fits', 'G1U1:fit:bag': 'can also fits', 'G1U1:fit:cat': 'cap also fits', 'G1U3:fit:top': 'mop also fits', 'G1U4:fit:leg': 'bed also fits', 'G1U4:fit:web': 'bed also fits', 'G1U5:fit:sun': 'bun also fits', 'G1U5:fit:rug': 'bug also fits', 'G1U6:fit:drum': 'plum also fits', 'G1U6:fit:swim': 'spin also fits', 'G1U6:fit:tent': 'nest also fits', 'G1U6:fit:belt': 'tent also fits', 'G1U6:fit:jump': 'clap also fits', 'G1U8:fit:chop': 'chip also fits', 'G1U8:fit:whip': 'chip also fits', 'G1U9:fit:bake': 'make also fits', 'G1U9:fit:cape': 'cake also fits', 'G1U10:fit:hike': 'bike also fits', 'G1U10:fit:lime': 'line also fits'
};
const NOTWORD = { sox: 'not the usual spelling of socks', joe: 'a name, not a word' };   /* never a gate, never asked */
/* the skill code of each unit is the one the lesson seat wrote in the skill map (docs/v2-all/program/program.json): one code joins both halves */
const PROG = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', '..', '..', 'docs', 'v2-all', 'program', 'program.json'), 'utf8'));
const WSG = PROG.subjects.find((x) => /^Word Study/.test(x.name)).grades;
const codeOf = (g, n) => { const rows = WSG[String(g)] || [], at = '/g' + g + '-words/ws' + n + '.html', r = rows.find((x) => x.lesson === at) || Object.keys(WSG).reduce((a, k) => a || (WSG[k] || []).find((x) => x.lesson === at), null) || rows[n - 1]; if (!r || !r.code) throw new Error('g' + g + ' ws' + n + ': no skill code in program.json'); return r.code; };
/* the mountains: Level 2 (ids WS1...), Levels 3-8 (ids G3U1... G8U1...): one level per unit of that level's Word Study book */
const GRADES = [2, 3, 4, 5, 6, 7, 8], units = [];   /* WS7 2026-12-20: Levels 3, 6, 7, 8 too (a unit joins when its lesson is listed in program.json) */   /* Level 1 is made below (its units call L1U) */
/* only units the skill map lists with a lesson page (a draft unit joins when its lesson is listed; run this again then) */
const listed = (g, n) => g === 2 || (WSG[String(g)] || []).some((x) => x.lesson === '/g' + g + '-words/ws' + n + '.html');
GRADES.forEach((g) => { const dir = path.join(__dirname, '..', '..', 'g' + g + '-words');
  for (let n = 1; n <= 40; n++) {
    const f = path.join(dir, 'ws' + n + '.js'); if (!fs.existsSync(f) || !listed(g, n)) continue;
    let U = null; const WSU = (u) => { U = u; }, src = fs.readFileSync(f, 'utf8'); new Function('WSU', src)(WSU);
    /* WS7: the lesson's own 'New rule:' line (its header) is the level's rule when the lesson's sort hint is only a question (Levels 6-7) */
    const nr = /New (?:rule|roots?):\s*([\s\S]*?)\*\//.exec(src), nrs = nr ? nr[1].replace(/Engine:[\s\S]*$/, '').replace(/\s+/g, ' ').replace(/\/([a-z]+)\//g, '$1').trim().match(/[^.]+(\.(?=\s|$)|$)/g) || [] : [];
    /* keep the lines a boy reads; drop the builder's notes (what the sort hides, what he must do, the engine) */
    const rl = nrs.map((x) => x.trim()).filter((x) => x && !/\b(sort|Engine|he|his|card|pile|seat|SOURCE|Builds on)\b|\.\.\//.test(x)).join(' ');
    units.push({ g, n, U, newRule: rl ? rl.charAt(0).toUpperCase() + rl.slice(1) : '' });
  } });
/* words that sound the same are never two gates of one "which gate says it?" (review rule: no two read gates sound the same) */
const HOMO = [['we\u2019re','were'],['for','fur','four'],['medal','metal','meddle'],['desert','dessert'],['pedal','peddle'],['there','their','they\u2019re'],['your','you\u2019re'],['its','it\u2019s'],['wheel','we\u2019ll'],['heed','he\u2019d'],['weave','we\u2019ve'],['aisle','I\u2019ll'],['to','too','two'],['there','their'],['knew','new'],['know','no'],['right','write'],['hear','here'],['see','sea'],['son','sun'],['won','one'],['eight','ate'],['for','four'],['by','buy'],['blue','blew'],['road','rode','rowed'],['meet','meat'],['week','weak'],['pair','pear'],['plane','plain'],['tail','tale'],['mail','male'],['sail','sale'],['wait','weight'],['way','weigh'],['hole','whole'],['flour','flower'],['peace','piece'],['break','brake'],['steal','steel'],['bear','bare'],['dear','deer'],['hair','hare'],['made','maid'],['night','knight'],['not','knot'],['wood','would'],['threw','through'],['cent','scent','sent'],['nose','knows'],['rain','reign','rein'],['sore','soar'],['stair','stare'],['toe','tow'],['waste','waist'],['wear','where','ware'],['which','witch'],['weather','whether'],['ant','aunt'],['berry','bury'],['board','bored'],['cell','sell'],['chews','choose'],['feat','feet'],['flea','flee'],['grown','groan'],['heal','heel'],['hour','our'],['knead','need'],['loan','lone'],['missed','mist'],['pail','pale'],['pain','pane'],['passed','past'],['peak','peek'],['poor','pour'],['real','reel'],['role','roll'],['scene','seen'],['seam','seem'],['sew','so','sow'],['stake','steak'],['tide','tied'],['whine','wine'],['sight','site'],['dew','due','do'],['die','dye'],['fair','fare'],['hall','haul'],['high','hi'],['inn','in'],['mane','main'],['pause','paws'],['rap','wrap'],['sole','soul'],['some','sum'],['tea','tee'],['throne','thrown'],['ring','wring'],['be','bee'],['beet','beat'],['creak','creek'],['flew','flu'],['great','grate'],['heard','herd'],['lie','lye'],['oar','or','ore'],['plum','plumb'],['rays','raise'],['read','reed'],['red','read'],['rose','rows'],['side','sighed'],['tense','tents'],['wail','whale'],['we','wee'],['ball','bawl'],['course','coarse'],['guessed','guest'],['pedal','peddle'],['medal','meddle'],['bread','bred'],['days','daze'],['close','clothes'],['gate','gait'],['higher','hire'],['morning','mourning'],['prays','praise'],['rung','wrung'],['mussel','muscle'],['vain','vane','vein'],['wade','weighed'],['bolder','boulder'],['wheel','weal'],['allowed','aloud'],['ceiling','sealing'],['cereal','serial'],['cheap','cheep'],['chili','chilly'],['hay','hey'],['hymn','him'],['isle','aisle'],['jeans','genes'],['pole','poll'],['seas','sees','seize'],['tacks','tax'],['tow','toe'],['urn','earn'],['yoke','yolk'],['lead','led'],['loot','lute'],['moose','mousse'],['nun','none'],['pact','packed'],['root','route'],['rote','wrote'],['sweet','suite'],['wax','whacks'],['bald','bawled'],['band','banned'],['find','fined'],['mind','mined'],['tide','tied'],['patience','patients'],['prince','prints'],['presence','presents'],['guessed','guest'],['affect','effect'],['council','counsel'],['manner','manor'],['peer','pier'],['pray','prey'],['stationary','stationery'],['clause','claws'],['colonel','kernel'],['caught','cot'],['currant','current'],['presence','presents'],['waist','waste'],['when','win'],['fuel','fool']];   /* 2026-12-17 (1G): pairs a pronouncing dictionary found among the bank words (docs/v2-all/program/snow-sound.py), and pairs said alike in many accents (caught/cot, when/win) */
/* words that rhyme by sound but not by their last letters: never a 'does not rhyme' gate (2026-12-17, 1G: see had me and he as wrong gates) */
const ALSO_RHYME = { see: ['me', 'he', 'we', 'be', 'she', 'key', 'tea', 'sea', 'pea'], bee: ['me', 'he', 'we', 'be', 'she', 'key', 'tea', 'sea', 'pea'], tree: ['me', 'he', 'we', 'be', 'she', 'key', 'tea', 'sea', 'pea'], go: ['so', 'no', 'toe', 'snow', 'grow', 'row', 'show', 'low', 'blow', 'boat'], my: ['pie', 'tie', 'high', 'sigh', 'lie', 'bye'], cake: ['break', 'steak'], day: ['they', 'grey', 'weigh', 'hey'] };
/* units whose piles a printed card cannot show: every card is said two ways with no sentence (MISTAKES 3b) */
/* J4 review 1: levels whose fit sentences take any word of the unit (every -able/-ible word describes: 'The air is enjoyable') */
/* SPELLGATE (WS4 2026-12-20, review 2 of Level 4 15-28): a level whose skill is spelling the join (compound words) reads each word with
   two misspellings as the other gates, made at the join from the lesson's own parts (say 'camp + fire'): the first word's last letter dropped
   (camfire) and one sound spelled another way in the second word (campfier). Its rhyme words get no read gates. */
/* TWIN (WS4 2026-12-20, review 3 of Level 4): a sound-alike unit's gates put each word next to its twin (root and route), so he picks by meaning */
const TWIN = { G8U7: { scheme: 'symbol' }, G4U27: { root: 'route', route: 'root', prince: 'prints', prints: 'prince', patience: 'patients', patients: 'patience', flour: 'flower', flower: 'flour', knight: 'night', night: 'knight', guest: 'guessed', guessed: 'guest' },
  /* WS5 review 2 of Level 5 (2026-12-21): Unit 22 never set a word against its sound-alike partner */
  G5U22: { sweet: 'suite', suite: 'sweet', pray: 'prey', prey: 'pray', waste: 'waist', waist: 'waste', manor: 'manner', manner: 'manor', presents: 'presence', presence: 'presents', council: 'counsel', counsel: 'council', pole: 'poll', poll: 'pole', pier: 'peer', peer: 'pier', stationery: 'stationary', stationary: 'stationery', currant: 'current', current: 'currant' } };
const twinIn = (id, w, dd) => { const t = (TWIN[id] || {})[w]; return t ? [t].concat(dd.filter((x) => x !== t)).slice(0, 2) : dd.slice(0, 2); };
const SPELLGATE = { G4U15: true };
/* SORTBLANK (WS5 review 3 of Level 5, 2026-12-21): pile names the game cannot read as letters ('other end', 'word + able'); the sort hides the
   part the lesson's own piles hide (the unit's group blanks), so he hears the word and sorts by the rule, not by looks */
const SORTBLANK = { G5U21: true, G5U28: true };
const LOUDU = {};   /* a unit's own loud rows (cfg.loud), read at the build below */
const SOUNDALIKE = [['ight', 'ite'], ['ire', 'ier'], ['ow', 'o'], ['oa', 'o'], ['ea', 'e'], ['ead', 'ed'], ['oo', 'u'], ['ou', 'ow'], ['ai', 'a'], ['air', 'are'], ['ir', 'er'], ['or', 'er'], ['oad', 'ode'], ['old', 'ould'], ['elf', 'elph']];
const missAt = (w, say) => { const m = /^([a-z]+) \+ ([a-z]+)$/.exec(String(say || '').trim()); if (!m || m[1] + m[2] !== w) return null; const a = m[1], b = m[2], out = [];
  out.push(a.slice(0, -1) + b);
  const sw = SOUNDALIKE.find((x) => b.indexOf(x[0]) >= 0); out.push(a + (sw ? b.replace(sw[0], sw[1]) : b[0] + b));
  return out.filter((x, k) => x !== w && out.indexOf(x) === k).length === 2 ? out : null; };
const NOFIT = { G5U28: 'every word of the unit describes, so the other gates fit the sentence too', G5U18: 'its fits ask word meanings only; its loud rounds ask the skill (WS5 review 6)' };
/* J4 review 1: a sort ask that must match its gates */
const SORTSAY = { G5U9: 'Which short ending does it have?' };
const RULEX = { WS21: 'ou and ow can say the same sound. Picture the word you know.', WS22: 'In the middle, it is oi. At the end, it is oy.', G4U21: 'Look in the middle. Two of the same letter side by side is a double.', G5U20: 'ance and ence sound the same. Know a word with ant? Use ance (distant, distance). With ent? Use ence (absent, absence).', WS24: 'aw is often at the end. au is in the middle. all and alk are whole word parts.', G4U13: 'c before e, i or y says s. After a short vowel, use dge. After a long vowel, use ge.', G5U5: 'er, ir, ur, or and ear can all say er. After w, it is often or.', G4U27: 'Read the meaning. Is it a person, an object, or something else?', G5U16: 'en, an, on, ain, al, el and le can sound the same at the end. Picture the word you know.', G4U11: 'er, ir and ur all say er. Picture the word. Which one did you see?', WS20: 'air, are and ear can all say air. Picture the word you know.', G5U9: 'n\u2019t is not. \u2019ve is have. \u2019ll is will. \u2019re is are.' };
const NOSORT = { G4U15: 'over or not is not the skill: the gates show the word and two misspellings at the join (SPELLGATE)', G5U22: 'meaning piles of sound-alike words: waste, poll, presents and counsel are each a thing and an action',  G5U18: 'first or last part loud: contest, present, desert ... are each said both ways' };
const SAME = {}; HOMO.forEach((g) => g.forEach((w) => { SAME[w] = (SAME[w] || []).concat(g.filter((x) => x !== w)); }));
const NOWORD = { bomb: 'a weapon word (WS7 answer-key read; the Level 7 Unit 6 lesson owner is told)' };   /* never on a card, not even as a wrong gate */
const clean = (w) => { const t = String(w).trim().replace(/'/g, '\u2019'); if (NOWORD[t.toLowerCase()]) return '';   /* plain words, and contractions with their apostrophe (Level 5 Unit 9: doesn’t, I’ve) */
  const x = /^[a-z]+$/i.test(t) || /^[a-z]+\u2019[a-z]+$/i.test(t) ? (/^I(\u2019|$)/.test(t) ? 'I' + t.slice(1).toLowerCase() : t.toLowerCase()) : ''; return NOTWORD[x] || (/^[A-Z][a-z]/.test(t) && !/^I(\u2019|$)/.test(t)) ? '' : x; };   /* a name (June, Shabbos) is never a gate: the gates are lower case (1G 2026-12-17) */
const LABEL = {   /* J4 review 1: a gate label he can read at speed (12 letters or so); the lesson's full words are said and shown as Remember (tapSay) */
  'a and silent e': 'a_e', 'i and silent e': 'i_e', 'o or e with silent e': 'o_e/e_e', 'o and silent e': 'o_e', '/er/ at the end': 'er (end)',
  'ey at the end': 'ey (end)', 'y or i alone': 'y/i', 'eigh, ey or a': 'eigh/ey/a', 'ch (no t)': 'ch', 'th, wh or ng': 'th/wh/ng',
  'a suffix that makes a thing': 'a thing', 'an ending that names a thing': 'a thing', 'an ending that names things': 'a thing', 'eigh, ey, or a': 'eigh/ey/a', 'an ending that describes': 'describing', 'an ending that tells how': 'tells how', 'a suffix that makes a describing word': 'describing', 'a suffix that tells how': 'tells how',
  'c that says /s/': 'soft c', 'short a or e': 'short a or e', 'short o or u': 'short o or u', 'mb, bt or sw': 'mb, bt, sw',   /* J4 review 3 SMALL 10: words he reads, no slashes */ 'ge, no d before it': 'ge', 'just s added': '+ s', 'just es added': '+ es', 'y changed to i': 'y to i',
  'when, where or how': 'when/where', 'a doubled letter': 'double it', 'a doubled last letter': 'double it', 'a dropped e': 'drop the e', 'just added': 'just add', 'nothing changed': 'no change',
  'oo like moon': 'oo (moon)', 'ew, u or ui': 'ew/u/ui', 'oo like book': 'oo (book)', 'oo as in book': 'oo (book)',
  'er at the end': '-er', 'or at the end': '-or', 'ar at the end': '-ar', 'en at the end': '-en', 'in at the end': '-in', 'on at the end': '-on',
  'a double letter': 'double', 'ck before le': 'ck', 'no double and no ck': 'neither',
  /* WS7 (Levels 6-7): */ 'dropped the e': 'drop the e', 'loud first part': 'loud start', 'like jump/rain': 'jump, rain', 'like jump or rain': 'jump, rain', 'like jump, rain': 'jump, rain', 'mono (one)': 'mono', 'consonant ending': 'keep e: -ful', 'a quiet letter': 'quiet letter', 'y for short i': 'y (short i)', 'sion that says “zhun”': 'sion (zhun)', 'tells the same': 'same', 'tells different': 'different', 'tells why': 'why', 'tells what came after': 'after', 'ch for sh': 'ch (sh)', 'poly or multi (many)': 'poly/multi', 'a describing word': 'describing', 'a small linking word': 'linking', 'a small word': 'small word',
  'a prefix only': 'prefix', 'a suffix only': 'suffix', 'a prefix and a suffix': 'both',
  'compare, next, very': 'small word', 'compare, next or very': 'small word',   /* G-SNOW 2026-12-22: g7-words ws10 (than, then, quite) */
  'a long a sound': 'long a', 'a long e sound': 'long e', 'a long i sound': 'long i', 'a long o sound': 'long o',
  '/yoo/, as in you': 'yoo (you)', '/oo/, as in moon': 'oo (moon)', '/ar/, as in car': 'ar (car)', '/air/, as in care': 'air (care)', '/or/, as in for': 'or (for)',
  '/oi/, as in boy': 'oi (boy)', '/ou/, as in out': 'ou (out)', '/aw/, as in saw': 'aw (saw)',
  'oo, oi, oa, ea or ai': 'other team', 'a long vowel before le': 'like table', 'two consonants before le': 'like candle', 'al or el at the end': '-al/-el',
  'an, on or ain at the end': '-an/on/ain', 'le at the end': '-le',
  'a prefix that means not or undo': 'not/undo', 'a prefix that means again': 'again', 'a prefix that means under, over or wrong': 'under/over',
  'the letters cher at the end': '-cher', 'the letters ture at the end': '-ture', 'sure at the end': '-sure',
  'ly at the end': '-ly', 'ion or ous at the end': '-ion/-ous', 'ic at the end': '-ic', 'ful, able, ty or ness': 'other end',
  'pre at the start': 'pre-', 'dis at the start': 'dis-', 'mis at the start': 'mis-', 'in at the start': 'in-',
  'tion at the end': '-tion', 'ssion at the end': '-ssion', 'sion that says /zhun/': '-sion (zh)',
  'spect (look)': 'spect', 'tract (pull)': 'tract', 'port (carry)': 'port', 'miss or mit (send)': 'miss/mit', 'cent (a hundred)': 'cent (100)',
  'a whole word + able': 'word + able', 'drop the e, add able': 'drop e+able', 'not a whole word + ible': 'ible' };
const SAYTAP = {};   /* label -> the lesson's own words for that pile (the Remember line and the miss line) */
const gate = (t) => { const raw = String(t).trim(), L = LABEL[raw], g = L || raw.replace(/^a prefix that means /, '').replace(/, | or /g, '/');
  if (L) SAYTAP[g] = raw.replace(/\/([a-z]+)\//g, '$1').replace(/^./, (c) => c.toUpperCase()) + '.'; return g; };   /* a short board: 'a prefix that means again' -> again */   /* a sound group on a ski gate: sh, ch or tch -> sh/ch/tch */
function dist(a, b) {   /* edit distance, with a bonus for the same first and last letters */
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i].concat(Array(n).fill(0)));
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n] - (a[0] === b[0] ? 0.5 : 0) - (a[m - 1] === b[n - 1] ? 0.3 : 0);
}
function nearest(w, pool, k) { return pool.filter((x) => x !== w && !(SAME[w] || []).includes(x)).map((x) => [dist(w, x), x]).sort((p, q) => p[0] - q[0] || (p[1] < q[1] ? -1 : 1)).slice(0, k).map((p) => p[1]); }
/* J4 review 2 SMALL (2026-12-18): in 36% of rhyme items only the right gate shared the word's last letters, so he could match letters
   without listening. Where that happens, one wrong gate becomes a near miss from his own words: the same last letter, a different short
   vowel (mix: fox, not six), so only the sound from the vowel on tells them apart. Short-vowel words only (no r, w, y or silent e at the end). */
const IRREG = ['was', 'put', 'push', 'pull', 'full', 'what', 'want', 'son', 'ton', 'won', 'done', 'gone', 'one', 'some', 'come', 'have', 'give', 'live', 'love', 'move', 'lose', 'whose', 'said', 'does', 'dove', 'wash', 'watch', 'bull', 'bush', 'were', 'there', 'where'];   /* their vowels do not say the letter's usual sound */
const RIM = (w) => { if (!/^[a-z]{3,6}$/.test(w) || /[rwy]$/.test(w) || IRREG.includes(w)) return null;
  let m = /([aeiou])([^aeiouy]+)e$/.exec(w); if (m && !/[aeiou]{2}/.test(w)) return { v: m[1] + '_e', c: m[2] + 'e', r: m[0] };   /* take: a_e, ke */
  m = /([aeiou]+)([^aeiouy]+)$/.exec(w); return m ? { v: m[1], c: m[2], r: m[0] } : null; };
function nearMiss(p, right, wr, pool, fam) {
  const P = RIM(p), E = P && P.v.length === 3, K = E ? 2 : 1; if (!P || P.v.length === 2 || wr.some((x) => x.slice(-K) === p.slice(-K))) return wr;
  const no = [p, right].concat(wr, fam || [], ALSO_RHYME[p] || []);
  const c = pool.filter((x) => { const X = RIM(x); return X && X.v.length === P.v.length && X.v !== P.v && x.slice(-K) === p.slice(-K) && X.r !== P.r && !no.includes(x); })
    .sort((a, b) => dist(p, a) - dist(p, b) || (a < b ? -1 : 1));
  return c.length ? [wr[0], c[0]] : wr;
}
const rows = [], SEEN = {};
units.forEach(({ g, n, U, newRule }) => {
  const seen = SEEN[g] = SEEN[g] || [];   /* the closest words come from this unit and the earlier units of the same book */
  const id = g === 2 ? 'WS' + n : 'G' + g + 'U' + n, words = [], groupOf = {};
  U.groups.forEach((g) => g.words.forEach((w) => { w = clean(w); if (w && words.indexOf(w) < 0) { words.push(w); groupOf[w] = gate(g.tap); } }));
  /* review 4 (WS6): at Levels 6-8 rhyme words never become reading items (letter matches let in master, feeling) */
  const rhy = []; (U.RHY || []).forEach((r) => [r[0]].concat(r[1] || []).forEach((x) => { x = clean(x); if (x && words.indexOf(x) < 0 && rhy.indexOf(x) < 0) rhy.push(x); }));   /* her rhyme words (fill, rag) */
  const extra = (U.review || []).concat(U.heart || []).map((x) => clean(x[0])).concat(SPELLGATE[id] ? [] : g >= 6 ? [] : rhy).filter((w, k, a) => w && words.indexOf(w) < 0 && a.indexOf(w) === k);
  extra.forEach((w) => seen.push(w)); words.forEach((w) => seen.push(w));
  const pool = Array.from(new Set(seen)), items = [], skip = (k, w) => BLOCK[id + ':' + k + ':' + w];
  /* read: every word of the unit (and its review and heart words) */
  words.concat(extra).forEach((w) => { if (skip('read', w)) return; const ms = SPELLGATE[id] && missAt(w, (U.say || {})[w]); if (ms) { items.push(['read', w].concat(ms)); return; } const dd = nearest(w, pool, 2).filter((x) => x !== (TWIN[id] || {})[w]); if (dd.length < 2 && (TWIN[id] || {})[w]) dd.push(nearest(w, pool, 4).filter((x) => x !== (TWIN[id] || {})[w] && dd.indexOf(x) < 0)[0]); if (dd.length === 2) items.push(['read', w].concat(dd)); });
  /* sort: which sound or team? (the lesson's own group names) */
  for (const k in SAYTAP) delete SAYTAP[k];   /* review 3 (WS6): the Remember line is this unit's own words, never another unit's with the same short label */
  let taps = U.groups.map((g) => gate(g.tap));
  /* WS7: a level whose root labels do not all fit a gate (graph (write), scope (look at)) shows every root alone: graph, scope (the meaning is in Remember) */
  if (taps.some((t) => t.length > 12) && taps.every((t) => / \(.+\)$/.test(t))) { const bare = (t) => t.replace(/ \(.+\)$/, ''); Object.keys(groupOf).forEach((w) => { groupOf[w] = bare(groupOf[w]); }); taps = taps.map(bare); }
  if (taps.length >= 2 && !NOSORT[id]) words.forEach((w) => { if (skip('sort', w)) return; items.push(['sort', w, groupOf[w]].concat(taps.filter((t) => t !== groupOf[w]))); });
  /* fit: her sentences; the other gates are words of the unit from the other groups */
  Object.keys(U.SENT || {}).forEach((w0) => { const w = clean(w0), s = String(U.SENT[w0]); if (!w || NOFIT[id] || skip('fit', w) || s.indexOf('___') < 0) return;
    const other = words.filter((x) => x !== w && groupOf[x] !== groupOf[w]), dd = nearest(w, other.length >= 2 ? other : words, 2);
    const d2 = twinIn(id, w, dd);
    if (d2.length === 2) items.push(['fit', s.replace('___', '_'), w].concat(d2)); });
  /* WS7 review 2 MUST 3b: when 'pick the one with the odd ending' passes most of a level's fits (ance/ence, less/ness, tion/sion), one wrong gate
     comes from the answer's own group, so the meaning decides. WS7_SHOW lists each change (all read by hand for a second right answer). */
  { const end3 = (x) => String(x).slice(String(x).length >= 7 ? -4 : -3), fits = items.filter((d) => d[0] === 'fit'), long = fits.length && fits.reduce((t, d) => t + String(d[2]).length, 0) / fits.length >= 7, odd = (d) => d.slice(3).every((x) => end3(x) !== end3(d[2])) && (long || end3(d[3]) === end3(d[4]));
    if (fits.length >= 4 && fits.filter(odd).length > 0.6 * fits.length) fits.filter(odd).forEach((d) => { const w = d[2], fx = OWNFIT[id + ':' + w];
      const own = fx !== undefined ? fx : nearest(w, words.filter((x) => x !== w && end3(x) === end3(w) && !d.includes(x) && !skip('fit', x)), 1)[0];
      if (own) { d[3] = own; if (process.env.WS7_SHOW) console.log('OWNFIT', id, d.join(' | ')); } }); }
  /* rhyme: her rhymes (a word, the rhymes, the words that do not) */
  (U.RHY || []).forEach((r) => { const rt = clean(r[1][0]), wr = (r[2] || []).map(clean).filter(Boolean).slice(0, 2); if (!rt || !clean(r[0]) || wr.length < 2 || skip('rhyme', rt)) return; items.push(['rhyme', clean(r[0]), rt].concat(nearMiss(clean(r[0]), rt, wr, pool, (r[1] || []).map(clean)))); });
  const EX = g !== 2 ? {} : { 1: 'Short a: cat. Short i: sit.', 3: 'gr is an r-blend: grab. st is an s-blend: stop. fl is an l-blend: flag.' };   /* review 2: the lesson's first example did not help him sort */
  const ex = EXID[id] !== undefined ? EXID[id] : EX[n] || (U.teach && U.teach[0] ? String(U.teach[0].end).replace(/<[^>]+>/g, '') : '').replace(/says \/([a-z]+)\//g, 'says the $1 sound').replace(/\/([a-z]+)\//g, '$1');
  /* a contraction's two long words, from her sentence's hint: doesn’t → does not (help shows doesn’t = does + not) */
  const long = {}; Object.keys(U.SENT || {}).forEach((w0) => { const w = clean(w0), m = /\(([a-z]+ [a-z]+)\)\s*$/i.exec(String(U.SENT[w0])); if (w && w.indexOf('\u2019') > 0 && m) long[w] = m[1]; });
  const LONGX = { 'won\u2019t': 'will not', 'aren\u2019t': 'are not', 'can\u2019t': 'can not', 'I\u2019m': 'I am', 'it\u2019s': 'it is' };   /* review words with no sentence */
  words.concat(extra).forEach((w) => { if (!long[w] && LONGX[w]) long[w] = LONGX[w]; });
  /* WS7 (game-mistakes G7c): when the right gate is the only longest word in close to half the level's items, length gives it away; on
     'which gate says it?' items (any close word is a fair wrong gate) the shortest wrong gate gives way to a close word at least as long */
  const gs = (d) => (d[0] === 'read' ? d.slice(1) : d.slice(2)), longest = (d) => { const g = gs(d); return g.every((x, k) => !k || String(x).length < String(g[0]).length); };
  const chs = items.filter((d) => d[0] !== 'sort' && new Set(gs(d).map((x) => String(x).length)).size > 1); if (chs.filter(longest).length > 0.45 * chs.length) items.forEach((d) => { if (d[0] !== 'read' || !longest(d)) return;
    const alt = nearest(d[1], pool, 12).find((x) => x.length >= d[1].length && !d.includes(x)); if (!alt) return;
    const j = String(d[2]).length <= String(d[3]).length ? 2 : 3; d[j] = alt; if (process.env.WS7_SHOW) console.log('READLEN', id, d.join(' | ')); });
  /* and on fits, a word of another pile of the unit at least as long (each one read for a second right answer: FITLEN below) */
  const chs2 = items.filter((d) => d[0] !== 'sort' && new Set(gs(d).map((x) => String(x).length)).size > 1);
  if (chs2.filter(longest).length > 0.5 * chs2.length) items.forEach((d) => { if (d[0] !== 'fit' || !longest(d)) return; const key = d[2], fx = FITLEN[id + ':' + key];
    const alt = fx !== undefined ? fx : words.find((x) => x !== key && groupOf[x] !== groupOf[key] && x.length >= key.length && !d.includes(x)); if (!alt) return;
    const j = String(d[3]).length <= String(d[4]).length ? 3 : 4; d[j] = alt; if (process.env.WS7_SHOW) console.log('FITLEN', id, d.join(' | ')); });
  if (U.loud) LOUDU[id] = U.loud;
  rows.push({ id, g, n, ch: CH(n), skill: codeOf(g, n), lesson: 'g' + g + '-words/ws' + n, name: String(U.skill).replace(/^I can spell /, '').replace(/^I can /, '').replace(/^words with /, '').replace(/\.$/, ''),
    ...(SORTBLANK[id] ? { sortBlank: U.groups.map((q) => q.blank).filter(Boolean).join('|') } : {}),
    rule: RULEX[id] || (g >= 6 && newRule ? newRule : '') || String(U.sortHint || '').replace(/<[^>]+>/g, '').replace(/\/([a-z]+)\//g, '$1'), ...(Object.keys(long).length ? { long } : {}), ...(taps.some((t) => SAYTAP[t]) ? { tapSay: taps.reduce((o, t) => (SAYTAP[t] && (o[t] = SAYTAP[t]), o), {}) } : {}), sortSay: SORTSAY[id] || String(U.sortSay || 'Which sound?').replace(/Tap \u{1F50A}( to hear it)?\.\s*/gu, '').replace(/\s*\u{1F50A}\s*/gu, ' ').replace(/\/([a-z]+)\//g, '$1').trim(),   /* J4 review 2: the game has its own hear button; the voice never reads an emoji */ example: id === 'G4U27' ? 'A rebbe is a person. A desk is an object.' : ex, items });   /* review 6: the root/route example was not about this sort */
});
/* Level 1 (ids G1U1...): the units call L1U (v2/app/g1-words/l1-unit.js), a different shape (words, SENT, pat.sort, v, known).
   read: each word, the closest Level 1 words as the other gates; sort: Units 2-5 short vowels (with words of the earlier units, so the answer
   changes), Units 6-10 the lesson's own two sound piles; fit: her sentences; rhyme: the rhyme families of l1-unit.js (RIME). */
{ const L1 = path.join(__dirname, '..', '..', 'g1-words'), RIME = new Function('return ' + /var RIME = (\[[\s\S]*?\]\]);/.exec(fs.readFileSync(path.join(L1, 'l1-unit.js'), 'utf8'))[1])();
  const seen1 = [], byV = {};
  const PILE = { 'G1U16:ow': 'ow (cow)' };   /* REV5 2026-12-17: cloud and mouse sit in this pile, so it is named by its sound, not its letters (short, to read on a phone gate) */
  let pileId = '';
  const short = (l) => { const t = String(l).split(/[,:]/)[0].replace(/ first$/, '').trim(); return PILE[pileId + ':' + t] || t; };   /* 'sh, like fish' -> sh; 'blend first, like drum' -> blend */
  /* the units in the skill map's order, with her packet units between them: 5, 5b, 6 ... 8, 8b, 8c, 9, 9b ... 16, 16b (1L0's ask; 1G 2026-12-17) */
  /* a Level 1 unit the skill map lists under another level (Unit 16b sits after Level 2, Unit 1) still gets its slope, after the Level 1 units (1G 2026-12-18) */
  const L1N = Object.keys(WSG).sort((a, b) => a - b).reduce((a, g) => a.concat(WSG[g] || []), []).map((r) => /\/g1-words\/ws(\d+[bc]?)\.html$/.exec(r.lesson || '')).filter(Boolean).map((m) => m[1]);
  for (const nm of L1N) { const n = parseInt(nm, 10);
    const f = path.join(L1, 'ws' + nm + '.js'); if (!fs.existsSync(f)) continue;
    let U = null; new Function('L1U', fs.readFileSync(f, 'utf8'))((u) => { U = u; });
    const id = 'G1U' + nm.toUpperCase(); pileId = id; const words = U.words.map(clean).filter(Boolean), items = [], skip = (k, w) => BLOCK[id + ':' + k + ':' + w];
    words.forEach((w) => seen1.push(w)); if (U.v && n <= 5) byV[U.v] = words;
    const pool = Array.from(new Set(seen1));
    words.forEach((w) => { if (skip('read', w)) return; const dd = nearest(w, pool, 2); if (dd.length === 2) items.push(['read', w].concat(dd)); });
    if (n <= 5 && U.v && (U.known || []).length) {   /* short vowels: this unit's words and two of each earlier vowel */
      const vs = (U.known || []).slice(-2).concat(U.v), taps = vs.map((v) => 'short ' + v);
      vs.forEach((v) => (v === U.v ? words : (byV[v] || []).slice(0, 3)).forEach((w) => { if (!skip('sort', w)) items.push(['sort', w, 'short ' + v].concat(taps.filter((t) => t !== 'short ' + v))); }));
    } else if (U.pat && U.pat.sort && U.pat.sort.length >= 2) {
      const piles = U.pat.sort.map((p) => [short(p[0]), p[1].map(clean).filter(Boolean)]), taps = piles.map((p) => p[0]), done = {};
      piles.forEach(([t, ws]) => ws.forEach((w) => { if (done[w] || skip('sort', w)) return; done[w] = 1; items.push(['sort', w, t].concat(taps.filter((x) => x !== t))); }));
    }
    Object.keys(U.SENT || {}).forEach((w0) => { const w = clean(w0), st = String(U.SENT[w0]); if (!w || skip('fit', w) || st.indexOf('___') < 0) return;
      const dd = nearest(w, words.filter((x) => x !== w), 2); if (dd.length === 2) items.push(['fit', st.replace('___', '_'), w].concat(dd)); });
    words.forEach((w) => { const fam = RIME.find((r) => r.indexOf(w) > 0); if (!fam || skip('rhyme', w)) return; const tgt = fam[0];
      const wr = words.filter((x) => fam.indexOf(x) < 0 && x.slice(-2) !== w.slice(-2) && !(ALSO_RHYME[tgt] || []).includes(x)).sort((a, b) => dist(w, a) - dist(w, b)).slice(0, 2);
      if (wr.length === 2) items.push(['rhyme', tgt, w].concat(nearMiss(tgt, w, wr, pool, fam))); });
    const note = U.teach && U.teach[0] && U.teach[0].note ? String(U.teach[0].note).replace(/<[^>]+>/g, '') : '';
    const RULE1 = { 6: 'Two sounds side by side at the start make a blend: f and l in flag.', 7: 'Two letters, one sound: sh in ship, th in thin.',
      8: 'Two letters, one sound: ch in chin. At the end, tch says ch: match.', 9: 'A quiet e at the end makes the a say its name: cape.',
      10: 'A quiet e at the end makes the i say its name: pine.' };   /* in her teach notes' own words (Units 6-10 have no one-line note) */
    const tapSay = {}; if (U.pat && U.pat.sort && n > 5) U.pat.sort.forEach((p) => { tapSay[short(p[0])] = String(p[0]).replace(/^blend first[:,] (?:like )?(.*)$/, 'Two sounds blend at the start, like $1').replace(/^one sound first[:,] (?:like )?(.*)$/, 'Just one sound at the start, like $1').replace(/^./, (c) => c.toUpperCase()) + '.'; });   /* Sh, like fish. */
    rows.push({ id, g: 1, n, ch: CH(n), skill: codeOf(1, nm), lesson: 'g1-words/ws' + nm, name: String(U.skill).replace(/^I can (hear, read and spell|read and spell|spell) /, '').replace(/\.$/, ''),
      rule: note || RULE1[nm] || 'Say each sound. Find the letters for each sound.', ...(Object.keys(tapSay).length ? { tapSay } : {}), sortSay: (U.pat && U.pat.sortSay) || 'Which vowel sound?', example: note || RULE1[nm] || '', items });
  } }
/* Grade 1 reading G1-R22 two-part words and G1-R23 endings (seat WS1-CONNEC, 2026-12-22): their lessons (g1-words/parts, ends) are made
   by ../../k-read/kr-unit.js, so their words are read from its lists (PARTS, ONE, ENDS, ED), never typed here. The move is the skill:
   parts: ski the gate that cuts the long word into its two parts (sun-set), the word with 1 beat (a 2-beat gate is always the longest, so
   'which has 2 beats?' would be won by length: game-mistakes G7c), the long word he hears;
   ends: ski the word he hears among its own family (jump, jumped, jumping), and the one ending that fits the sentence (Now I am _.). */
{ const KR = fs.readFileSync(path.join(__dirname, '..', '..', 'k-read', 'kr-unit.js'), 'utf8'), grab = (nm) => new Function('return ' + new RegExp('var ' + nm + ' = ([\\[{][\\s\\S]*?[\\]}]);').exec(KR)[1])();
  const PARTS = grab('PARTS'), ONE = grab('ONE'), ENDS = grab('ENDS'), ED = grab('ED');
  const pw = Object.keys(PARTS), items = [], rot = (a, k, n) => Array.from({ length: n }, (_, j) => a[(k + j) % a.length]);
  /* fresh review 1 (ws1-connec-g1r-rev1.json): a wrong cut must not also be two readable parts (muff-in, butt-on), and the right cut must not
     always sit between the two wrong ones: half the words get both wrong cuts on one side */
  const BADCUT = /^(muff|butt|hell)$|^(in|on|hell)$/;
  pw.forEach((w, i) => { const at = PARTS[w][0].length, cut = (k) => w.slice(0, k) + '-' + w.slice(k), ok = (k) => k >= 1 && k < w.length && k !== at && !BADCUT.test(w.slice(0, k)) && !BADCUT.test(w.slice(k));
    const pref = i % 2 ? [at + 1, at + 2, at - 1, at - 2, at + 3] : [at - 1, at + 1, at - 2, at + 2, at + 3], wr = pref.filter(ok).slice(0, 2);
    if (i % 4 === 1) wr.reverse();
    items.push(['split', w, cut(at)].concat(wr.map(cut)));
    const dd = nearest(w, pw, 2); if (dd.length === 2) items.push(['read', w].concat(dd)); });
  /* beats: 'Which word has 1 beat?' and 'Which word has 2 beats?' in turn, so the shortest or the longest gate is not always right */
  ONE.forEach((w, i) => items.push(['split', '#1', w].concat(rot(pw, i * 3, 2))));
  pw.slice(0, 5).forEach((w, i) => items.push(['split', '#2', w].concat(rot(ONE, i * 2 + 1, 2))));
  rows.push({ id: 'G1R22', g: 1, n: 22, ch: CH(22), skill: 'WS.G1.R22', lesson: 'g1-words/parts', name: 'read a long word in two parts',
    rule: 'A long word has two parts. Read each part. Then read them fast: sun, set, sunset.', sortSay: 'Which word?', example: 'sun + set = sunset', beats: pw.reduce((o, w) => (o[w] = PARTS[w].join('-'), o), {}), items });
  /* ends: the families of the lesson's words (cat, cats; jump, jumping, jumped) */
  const fam = {}; const add = (b, w) => { (fam[b] = fam[b] || [b]); if (!fam[b].includes(w)) fam[b].push(w); };
  Object.keys(ENDS).forEach((w) => add(ENDS[w][0], w)); ED.forEach((e) => add(e[1], e[0]));
  const its = [], bases = Object.keys(fam), plural = bases.filter((b) => fam[b].includes(b + 's')), doing = bases.filter((b) => fam[b].includes(b + 'ing') && fam[b].some((x) => /ed$/.test(x)));
  bases.forEach((b) => fam[b].forEach((w) => { let g = fam[b].filter((x) => x !== w);
    if (g.length < 2) g = g.concat(nearest(w, Object.values(fam).flat().filter((x) => !fam[b].includes(x)), 2 - g.length));
    its.push(['read', w].concat(g.slice(0, 2))); }));
  doing.forEach((b, i) => { const ed = fam[b].find((x) => /ed$/.test(x)), ing = b + 'ing';
    its.push(['cloze', 'Now I am _.', ing, ed, b]); its.push(['cloze', 'Yesterday I _.', ed, ing, b]); });
  plural.forEach((b, i) => { const o = plural.filter((x) => x !== b);
    its.push(['cloze', 'I see two _.', b + 's', b, o[i % o.length]]); its.push(['cloze', 'I have one _.', b, b + 's', o[(i + 1) % o.length] + 's']); });
  rows.push({ id: 'G1R23', g: 1, n: 23, ch: CH(23), skill: 'WS.G1.R23', lesson: 'g1-words/ends', name: 'read words that end in s, ing and ed',
    rule: 's means more than one: cats. ing: he is doing it now: jumping. ed: it is done: jumped.', sortSay: 'Which ending?', example: 'cat, cats. jump, jumping, jumped.', items: its });
}
/* RULES 12 (no guessing), step 2 of seat 1G, 2026-12-17: a sort with only two piles is a coin flip. Each one is turned around
   (FIX2's plan, MISTAKES 47: no third pile that is never right): the board names the pile, and the three gates are this word and two
   words of the OTHER pile of the same level: ['find', pile, word, other1, other2]. Every other word was sorted into the other pile by
   the unit itself, so only one gate has the pile. Decoys rotate through the other pile, so every word is a wrong gate somewhere. */
/* the question each pile asks (default 'Which word has <pile>?'); where a pile's letters sit inside the other pile's (s in sh, a in ar)
   the question says 'not'; a pile named by an example word never has that word as its answer (see the filter below) */
const FINDASK = { 'WS8:c says s': 'Which word has a c that says s?', 'WS8:g says j': 'Which word has a g that says j?', 'G4U15:over': 'Which word starts with over?', 'G4U15:another first word': 'Which word does not start with over?', 'G4U21:double': 'Which word has a double letter?',  'WS26:closed': 'Which word has a short first vowel?', 'WS26:open': 'Which word has a long first vowel?', 'WS28:le': 'Which word ends with le?',
  'G1U6:blend': 'Which word starts with a blend?', 'G1U6:one sound': 'Which word starts with just one sound?', 'G1U7:s': 'Which word has s, not sh?', 'G1U15:a': 'Which word has a, not ar?', 'G1U16:ow (cow)': 'Which word has the sound in cow?', 'WS19:ear/ere': 'Which word has ear or ere?' };
/* WS7 (game-mistakes G7c): Unit 26's closed words are all long and its open words short, so length told the answer; these wrong gates (never
   answers) even it out: two-beat words whose first beat is plainly open (ti-ger) or closed (cab-in) */
const PILEPLUS = { WS26: { open: ['tiger', 'music', 'robot', 'paper', 'pilot', 'frozen', 'spider', 'silent', 'broken', 'spoken'], closed: ['cabin', 'lemon', 'wagon', 'robin', 'denim'] } };
const ALLW = new Set(); /* filled below: every word of every level (a misspelling is never a real word) */
/* only piles that are letter groups (ou, ow; ance/ence), never word piles (closed, long, ends) */
function letterParts(p) { const q = String(p).replace(/\s*\(.*$/, '').replace(/ at the (end|start)$/, '').replace(/^-/, '').trim(); return /^[a-z]{2,4}([\/, ]+[a-z]{2,4})*$/.test(q) ? q.split(/[\/, ]+/) : []; }
const partsOf = (p) => { const q = String(p).replace(/\s*\(.*$/, '').replace(/ at the (end|start)$/, '').trim(); return /^[a-z]{2,4}([\/, ]+[a-z]{2,4})*$/.test(q) && !/^(one|long|ends|open|closed|short|same|why|after|loud|soft)$/.test(q) ? q.split(/[\/, ]+/) : []; };
function spellOf(w, pile, other, lv, items) { if (/^G1U/.test(lv)) return null; /* Level 1: the swap is often a real word (chips/ships) */ const lw = String(w).toLowerCase(); if (!/^[a-z]+$/.test(lw)) return null;
  const mine = partsOf(pile).filter((x) => lw.includes(x)).sort((a, b) => b.length - a.length)[0], op = partsOf(other)[0]; if (!mine || !op || mine === op) return null;
  /* the other pile's letters must really be in its words (ou/ow yes; 'one beat' no) */
  if ((items || []).filter((d) => d[0] === 'sort' && d[2] === other && String(d[1]).toLowerCase().includes(op)).length < 2) return null;
  const at = /at the end/.test(pile) ? lw.lastIndexOf(mine) : lw.indexOf(mine), swap = lw.slice(0, at) + op + lw.slice(at + mine.length);
  /* WS7 review 4 MUST 1: the third gate is the same word with a third spelling of the taught part (sound / sownd / sawnd): all three differ only
     there, so no gate sits 'between' the others and every miss line names that part */
  const THIRD = { ou: 'aw', ow: 'aw', oi: 'oe', oy: 'oe', ai: 'ae', ay: 'ey', eer: 'ere', ear: 'ere', ere: 'eir', ar: 'er', or: 'ur', ance: 'ince', ence: 'ince', less: 'lis', ness: 'nis' };
  const v3 = THIRD[mine] && THIRD[mine] !== op ? lw.slice(0, at) + THIRD[mine] + lw.slice(at + mine.length) : '';
  /* real words the swap can make that are not in any level (read and checked by hand, WS7 2026-12-21) */
  if (/^(dependance|fulness|stilness|harn|stear|warn|fart|spork|dear|hear|wear|bear|pear|tear|near|year|fear|cord|bard|lord|ward|word|form|farm|core|card|stork|stark|sport|sow|cow|now|town|gown|foul|tout|toy|boy|bay|day|ray|gain|main|lain)$/.test(swap)) return null;
  if (/^(heir|brawn|joe|dependance|fulness|stilness|sawn|lawn|dawn|herd|turn|burn|curl|hurt|bern)$/.test(v3)) return null;
  if (!v3 || v3 === lw || v3 === swap || ALLW.has(swap) || ALLW.has(v3) || swap === lw) return null;
  return ['spell', w, swap, v3]; }
const askOf = (id, p) => FINDASK[id + ':' + p] || (/^ends like /.test(p) ? 'Which word ' + p + '?' : 'Which word has ' + p + '?');
rows.forEach((r) => r.items.forEach((d) => d.slice(1).forEach((x) => { if (/^[a-z]+$/.test(String(x))) ALLW.add(String(x)); })));
rows.forEach((r) => {
  const two = r.items.filter((it) => it[0] === 'sort' && it.length === 4); if (!two.length) return;
  const pile = {}; r.items.forEach((it) => { if (it[0] === 'sort') (pile[it[2]] = pile[it[2]] || []).push(it[1]); });
  (PILEPLUS[r.id] ? Object.keys(PILEPLUS[r.id]) : []).forEach((p) => { pile[p] = (pile[p] || []).concat(PILEPLUS[r.id][p].filter((w) => !(pile[p] || []).includes(w))); });
  const turn = {}, orig = r.items.slice(); r.items = r.items.map((it) => { if (it[0] !== 'sort' || it.length !== 4) return it;
    const own = pile[it[2]] || [], oth = (pile[it[3]] || []).filter((w) => w !== it[1] && !own.includes(w)), k = turn[it[3]] = (turn[it[3]] || 0);
    if (oth.length < 2) return it;
    /* WS7 (G7c): wrong gates close to the answer's length first (closed-syllable words are long, open ones short: length gave it away) */
    const L0 = it[1].length, rk = oth.slice().sort((a, b) => Math.abs(a.length - L0) - Math.abs(b.length - L0) || (b.length >= L0) - (a.length >= L0) || (a < b ? -1 : 1)), top = rk.slice(0, Math.max(3, Math.ceil(rk.length / 2)));
    turn[it[3]] = k + 2;
    /* WS7 review 1 MUST 2: when the pile is letters he can SEE in the word (ou, ance), 'Which word has ou?' is done by looks. Then he hears the
       word and picks its spelling: the right one, the word with the other pile's letters (howse), and one more misspelling with the right part (housse) */
    const sp = spellOf(it[1], it[2], it[3], r.id, r.items); if (sp) return sp;
    /* WS7 review 2 MUST 3a: no spelling gate could be made (the swap is a real word); a find whose letters only the right word has is dropped */
    const lp = letterParts(it[2]).concat(/^le\b/.test(it[2]) ? ['le'] : []), dd = [top[k % top.length], top[(k + 1) % top.length] === top[k % top.length] ? rk[1] : top[(k + 1) % top.length]];
    if (!/^G1U/.test(r.id) && lp.some((x) => it[1].toLowerCase().includes(x) && !dd.some((y) => String(y).toLowerCase().includes(x)))) return null;
    return ['find', it[2], it[1], top[k % top.length], top[(k + 1) % top.length] === top[k % top.length] ? rk[1] : top[(k + 1) % top.length]]; });
  /* WS7 review 2 MUST 4: in a level whose lesson is a spelling choice (ance/ence, ou/ow), most gates ask that choice: a read whose word is in a
     pile becomes a spelling gate too (at least 5 reads stay, for reading the whole word) */
  if (r.items.filter((it) => it && it[0] === 'spell').length >= 4) { let left = r.items.filter((it) => it && it[0] === 'read').length; const have = new Set(r.items.filter((it) => it && it[0] === 'spell').map((it) => it[1]));
    r.items = r.items.map((it) => { if (!it || it[0] !== 'read' || left <= 5) return it; const p = Object.keys(pile).find((q) => (pile[q] || []).includes(it[1])); if (!p) return it;
      const sp = Object.keys(pile).filter((q) => q !== p).map((q) => spellOf(it[1], p, q, r.id, orig)).find(Boolean); if (have.has(it[1])) { left--; return null; } if (!sp) return it; have.add(it[1]); left--; return sp; }).filter(Boolean); }
  /* no giveaway: drop a find whose answer is named in its question or in its pile's voice line (ends like duck: duck; ow (cow): cow) */
  const named = (it) => { const t = (askOf(r.id, it[1]) + ' ' + ((r.tapSay || {})[it[1]] || '')).toLowerCase(); return new RegExp('\\b' + it[2].toLowerCase() + '\\b').test(t); };
  r.items = r.items.filter((it) => it && (it[0] !== 'find' || !named(it)));
  const asks = {}; r.items.forEach((it) => { if (it[0] === 'find') asks[it[1]] = askOf(r.id, it[1]); }); if (Object.keys(asks).length) r.findAsk = asks;
});
/* WS7 review 3 MUST 4a: WS28 sorts by ear (one beat, or two with le); as a find the answer shows by its length (lit / little). He spells the le
   words instead: little, littel, litle (le at the end after a double) */
/* WS7 review 3 MUST 4b: 'an _' with one vowel gate (or 'a _' with one consonant gate) is done by the article; one wrong gate is swapped for a
   word of the level that fits the article (ANFIX by hand where that word would also fit; every change read by hand, WS7_SHOW) */
const ANFIX = {};
const anW = (w) => (/^[aeiou]/i.test(w) && !/^(u[nr]?[aeiou]|uni|use|usu|one|eu)/i.test(w)) || /^(hour|honest|honor)/i.test(w);
rows.forEach((r) => { const pool = [...new Set(r.items.filter(Boolean).map((d) => (d[0] === 'fit' || d[0] === 'find' ? d[2] : d[1])).filter((x) => /^[a-z]{3,}$/.test(x)))];
  r.items.forEach((d) => { if (!d || d[0] !== 'fit') return; const m = /\b(a|an) _/i.exec(d[1]); if (!m) return; const need = m[1].toLowerCase() === 'an';
    if (d.slice(2).filter((w) => anW(String(w)) === need).length !== 1) return;
    const fx = ANFIX[r.id + ':' + d[2]], alt = fx !== undefined ? fx : nearest(d[2], pool.filter((x) => anW(x) === need && !d.includes(x) && x !== d[2]), 1)[0];
    if (alt) { d[3] = alt; if (process.env.WS7_SHOW) console.log('ANFIX', r.id, d.join(' | ')); } }); });
rows.filter((r) => r.id === 'WS28').forEach((r) => { const le = [...new Set(r.items.filter((d) => d && d[0] !== 'find').flatMap((d) => d.slice(1)).filter((x) => /^[a-z]*([b-df-hj-np-tv-z])\1le$/.test(x)))];
  r.items = r.items.filter((d) => d && d[0] !== 'find').concat(le.map((w) => { const sg = w.replace(/([b-df-hj-np-tv-z])\1le$/, '$1le'); return ['spell', w, w.slice(0, -2) + 'el', sg]; })); });
/* LOUD (WS5 review 3 of Level 5, 2026-12-21): Unit 18 is one spelling with two meanings, and which part is loud tells them apart; no word gate
   can ask that. These rounds show the word as it is said (the loud part in capitals) and ask what it means: the gates are its meaning, the
   meaning it has with the other part loud, and a meaning of another word of the unit (three choices). Read by hand. */
const LOUD = LOUDU;   /* rows live in the unit file (ws18.js loud), one source for the lesson and the game */
rows.forEach((r) => { const L = LOUD[r.id]; if (!L) return; L.forEach((x) => r.items.push(['loud'].concat(x)));
  /* a read of a word he meets in a loud round is not the skill (review 4): left out while at least 5 reads stay */
  let left = r.items.filter((it) => it && it[0] === 'read').length;   /* review 5: reads ('which gate says it') are not the skill here: at most 5 stay */
  r.items = r.items.filter((it) => { if (!(it && it[0] === 'read') || left <= 5) return true; left--; return false; }); });
/* TWINFOCUS (WS5 review 3 of Level 5, 2026-12-21): in a sound-alike level, reading a word he will meet in a fit (against its partner) is not
   the skill, so that read is left out; reads of earlier units' words stay */
const TWINFOCUS = { G5U22: true };
rows.forEach((r) => { if (!TWINFOCUS[r.id]) return; const fitw = new Set(r.items.filter((it) => it && it[0] === 'fit').map((it) => it[2]));
  r.items = r.items.filter((it) => !(it && it[0] === 'read' && fitw.has(it[1]))); });
/* HANDSPELL (WS5 review 2 of Level 5, 2026-12-21): Units 21 and 28 had no gate that asks the rule (keep the base word; able or ible), so the
   sorts were done by looks. Each word gets two misspellings made at the place the rule decides, read by hand (none is a real word; the
   accepted variants likeable, loveable and useable are left out). A word's read gate becomes this spelling gate while at least 5 reads stay. */
const HANDSPELL = {
  G5U21: { usually: ['usualy', 'usally'], finally: ['finaly', 'finnally'], apparently: ['apparantly', 'aparently'], completely: ['completly', 'completley'], eventually: ['eventualy', 'eventully'], carefully: ['carefuly', 'carfully'],
    serious: ['serius', 'seriouse'], furious: ['furius', 'furios'], forgetful: ['forgetfull', 'forgettful'], comfortable: ['comfortible', 'confortable'], safety: ['safty', 'safeity'], activity: ['activaty', 'activety'],
    sickness: ['sicknes', 'sickniss'], microscopic: ['microscopick', 'microscopik'], allergic: ['allergick', 'alergic'], scientific: ['sientific', 'scientifick'] },
  G5U16: { woolen: ['woolin', 'woolan'], listen: ['listin', 'lissen'], frighten: ['frightin', 'frightan'], lengthen: ['lengthin', 'lengthan'], slogan: ['slogen', 'slogin'], heron: ['heren', 'herin'],
    captain: ['captin', 'capten'], mountain: ['mountin', 'mounten'], sandal: ['sandle', 'sandel'], signal: ['signle', 'signel'], global: ['globle', 'globel'], practical: ['practicle', 'practicel'],
    bushel: ['bushle', 'bushal'], marvel: ['marvle', 'marval'], barrel: ['barrle', 'barral'], pretzel: ['pretzle', 'pretzal'], fable: ['fabel', 'fabal'], chuckle: ['chuckel', 'chuckal'], angle: ['angal', 'angul'], nozzle: ['nozzel', 'nozzal'] },
  G5U28: { enjoyable: ['enjoyible', 'enjoiable'], breakable: ['breakible', 'brakeable'], respectable: ['respectible', 'respecktable'], affordable: ['affordible', 'afordable'], laughable: ['laughible', 'laffable'],
    comfortable: ['comfortible', 'comfortabel'], suitable: ['suitible', 'sutable'], honorable: ['honorible', 'honerable'], likable: ['likible', 'likabel'], lovable: ['lovible', 'luvable'],
    unbelievable: ['unbelieveable', 'unbelievible'], possible: ['possable', 'posible'], invisible: ['invisable', 'invisibel'], usable: ['usible', 'usabel'] } };
rows.forEach((r) => { const H = HANDSPELL[r.id]; if (!H) return; let left = r.items.filter((it) => it && it[0] === 'read').length; const have = new Set(r.items.filter((it) => it && it[0] === 'spell').map((it) => it[1]));
  r.items = r.items.map((it) => { if (!it || it[0] !== 'read' || !H[it[1]] || have.has(it[1]) || left <= 5) return it; left--; have.add(it[1]); return ['spell', it[1]].concat(H[it[1]]); });
  Object.keys(H).forEach((w) => { if (!have.has(w)) { have.add(w); r.items.push(['spell', w].concat(H[w])); } }); });
rows.forEach((r) => { r.name = String(r.name).replace(/\/([a-z]+)\//g, '$1'); });   /* J4 review 4 SMALL 13: no slashes on screen */
const out = '/* made by mk-ws.js from v2/app/g2-words/wsN.js and g4-words/wsN.js (do not edit by hand): Snowline\'s Word Study levels, one per unit, in unit order */\nwindow.SNOW_WS = ' + JSON.stringify(rows) + ';\n';
fs.writeFileSync(OUT, out);
console.log('ws-bank.js: ' + rows.length + ' levels, ' + rows.reduce((a, r) => a + r.items.length, 0) + ' items (' + rows.map((r) => r.id + ' ' + r.items.length).join(', ') + ')');
