/* v2/app/g2-words/ws-unit.js: the Word Study unit maker. One spelling unit from Mrs. Khaver's book = one data object (wsN.js).
   Same screens in every unit (docs/v2-all/khaver-core/PLAN.md section 9; STANDARD.md order):
   hook, hookb, two warm-ups (last unit's words), 3 "watch me" sound-box teach screens, 4 together screens (sort, Who's right?, spell, rhyme),
   practice ladder (hear it, spell it, use it), the proofread note (find 6, fix 6), What went wrong?, mixed review (review + heart words), spelling test, done.
   (Units with teams: their group words use them; other words use BROAD.)
   cfg: { id, skill, say (optional: {word: 'how to say it slowly'} where the rule would mislead, e.g. ache), teams (optional: extra letter teams kept together when a word is said sound by sound, e.g. 'igh|ea|ai'), groups:[{bin, tap, words, tapSay (optional: the whole "Tap every word ..." line)}], SENT:{w:'... ___ ...'}, CLUE:{w:'meaning'}, RHY:[[target,[rhymes],[not]]],
          warm:[[w,sentence],[w,sentence]], review:[[w,sentence],..], heart:[[w,sentence],..], hook:{pic,alt,title,lines[]}, hookb:{...pick item},
          teach:[{title,parts,notes,end}] x3, who:{...}, we3:{w,hint}, par:{text,fix:[[bad,good]] x6,pic,alt,who}, oops:{...}, done:{say,pic,alt,home}, grower } */
(function () {
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; };
  /* say a word sound by sound: letter teams stay together; the silent-e rule and x = /ks/ are named */
  var TEAMS = null, SAY = {}, OWN = {};   /* a unit may name more letter teams (Grade 4: ea, ai, igh ...); Grade 2 units keep the list below */
  /* a unit with its own teams says ITS words with them; warm-up, review and heart words from other units use this broad list instead */
  var BROAD = /augh|ough|eigh|igh|tch|dge|kn|wr|mb|ee|ea|oa|ai|ay|oo|ew|ie|ou|ow|oi|oy|aw|au|ar|or|er|ir|ur|ck|ll|ss|ff|sh|ch|th|ng(?!e$)|wh|ph|[a-z]/g;
  var HEART = {};   /* heart words: no sound-by-sound line and no silent-e rule (they do not follow the rules) */
  var sounds = function (w) {
    if (SAY[w]) return SAY[w];
    w = w.toLowerCase();
    var t = w.match(TEAMS ? (OWN[w] ? TEAMS : BROAD) : /tch|dge|ck|ll|ss|ff|sh|ch|th|ng(?!e$)|wh|ph|[a-z]/g), s = t.join(' · ');
    if (/[aeiou][^aeiou]e$/.test(w) && !/(ee|ea|oa|ai|oo)[^aeiou]e$/.test(w) && t[t.length - 1] === 'e') s = t.slice(0, -1).join(' · ') + ' + silent e (it makes ' + w.match(/([aeiou])[^aeiou]e$/)[1] + ' say its name)';
    if (/x/.test(w)) s += ' · x says k and s';
    return s;
  };
  /* PIC: word pictures from the storybook order WS-WORDS-1 (docs/art-orders/WS-WORDS-1.md), written out in full so the 2.0 build copies them; one line per unit that first uses them; each checked against every unit's sentence (G4 U13-14 turn badge off); all 152 in, 2026-12-16 */
  var PIC = {
    cat: '/pics/ws-w-cat.webp', pin: '/pics/ws-w-pin.webp',   /* G2 U1 */
    hut: '/pics/ws-w-hut.webp', tub: '/pics/ws-w-tub.webp', bun: '/pics/ws-w-bun.webp',   /* G2 U2 */
    mask: '/pics/ws-w-mask.webp', milk: '/pics/ws-w-milk.webp', belt: '/pics/ws-w-belt.webp',   /* G2 U3 */
    bag: '/pics/ws-w-bag.webp', cap: '/pics/ws-w-cap.webp', jam: '/pics/ws-w-jam.webp', cape: '/pics/ws-w-cape.webp', rake: '/pics/ws-w-rake.webp',   /* G2 U4 */
    fin: '/pics/ws-w-fin.webp', pipe: '/pics/ws-w-pipe.webp',   /* G2 U5 */
    box: '/pics/ws-w-box.webp', fox: '/pics/ws-w-fox.webp', lock: '/pics/ws-w-lock.webp', pot: '/pics/ws-w-pot.webp', cone: '/pics/ws-w-cone.webp', rope: '/pics/ws-w-rope.webp',   /* G2 U6 */
    plum: '/pics/ws-w-plum.webp', cub: '/pics/ws-w-cub.webp', mule: '/pics/ws-w-mule.webp',   /* G2 U7 */
    ice: '/pics/ws-w-ice.webp', mice: '/pics/ws-w-mice.webp', badge: '/pics/ws-w-badge.webp', cage: '/pics/ws-w-cage.webp', barge: '/pics/ws-w-barge.webp',   /* G2 U8 */
    trash: '/pics/ws-w-trash.webp', phone: '/pics/ws-w-phone.webp', sting: '/pics/ws-w-sting.webp',   /* G2 U9 */
    shrub: '/pics/ws-w-shrub.webp', throne: '/pics/ws-w-throne.webp',   /* G2 U10 */
    nail: '/pics/ws-w-nail.webp', train: '/pics/ws-w-train.webp', hay: '/pics/ws-w-hay.webp', steak: '/pics/ws-w-steak.webp', sleigh: '/pics/ws-w-sleigh.webp',   /* G2 U11 */
    light: '/pics/ws-w-light.webp',   /* G2 U12 */
    coat: '/pics/ws-w-coat.webp', toast: '/pics/ws-w-toast.webp', toe: '/pics/ws-w-toe.webp',   /* G2 U13 */
    bee: '/pics/ws-w-bee.webp', leaf: '/pics/ws-w-leaf.webp', pony: '/pics/ws-w-pony.webp', keys: '/pics/ws-w-keys.webp',   /* G2 U14 */
    cube: '/pics/ws-w-cube.webp',   /* G2 U15 */
    shelf: '/pics/ws-w-shelf.webp', bell: '/pics/ws-w-bell.webp', mill: '/pics/ws-w-mill.webp', dock: '/pics/ws-w-dock.webp',   /* G4 U1 */
    gate: '/pics/ws-w-gate.webp', tray: '/pics/ws-w-tray.webp', rail: '/pics/ws-w-rail.webp', clay: '/pics/ws-w-clay.webp',   /* G4 U2 */
    peach: '/pics/ws-w-peach.webp', honey: '/pics/ws-w-honey.webp', valley: '/pics/ws-w-valley.webp', key: '/pics/ws-w-key.webp',   /* G4 U3 */
    mole: '/pics/ws-w-mole.webp', scroll: '/pics/ws-w-scroll.webp',   /* G4 U5 */
    submarine: '/pics/ws-w-submarine.webp',   /* G4 U6 */
    chair: '/pics/ws-w-chair.webp', pitcher: '/pics/ws-w-pitcher.webp', kitchen: '/pics/ws-w-kitchen.webp',   /* G4 U7 */
    screw: '/pics/ws-w-screw.webp',   /* G4 U8 */
    carpet: '/pics/ws-w-carpet.webp', fort: '/pics/ws-w-fort.webp', torch: '/pics/ws-w-torch.webp', horn: '/pics/ws-w-horn.webp',   /* G4 U9 */
    fern: '/pics/ws-w-fern.webp', shirt: '/pics/ws-w-shirt.webp', bird: '/pics/ws-w-bird.webp', turkey: '/pics/ws-w-turkey.webp',   /* G4 U11 */
    knot: '/pics/ws-w-knot.webp', knife: '/pics/ws-w-knife.webp', lamb: '/pics/ws-w-lamb.webp',   /* G4 U12 */
    wedge: '/pics/ws-w-wedge.webp', bridge: '/pics/ws-w-bridge.webp',   /* G4 U13 */
    campfire: '/pics/ws-w-campfire.webp', railroad: '/pics/ws-w-railroad.webp', snowstorm: '/pics/ws-w-snowstorm.webp', fishbowl: '/pics/ws-w-fishbowl.webp',   /* G4 U15 */
    tooth: '/pics/ws-w-tooth.webp', wood: '/pics/ws-w-wood.webp',   /* G4 U18 */
    coin: '/pics/ws-w-coin.webp', cloud: '/pics/ws-w-cloud.webp',   /* G4 U19 */
    straw: '/pics/ws-w-straw.webp',   /* G4 U20 */
    fossil: '/pics/ws-w-fossil.webp', blanket: '/pics/ws-w-blanket.webp', napkin: '/pics/ws-w-napkin.webp', basket: '/pics/ws-w-basket.webp',   /* G4 U21 */
    bison: '/pics/ws-w-bison.webp', tiger: '/pics/ws-w-tiger.webp', robot: '/pics/ws-w-robot.webp', spider: '/pics/ws-w-spider.webp', cabin: '/pics/ws-w-cabin.webp', planet: '/pics/ws-w-planet.webp', river: '/pics/ws-w-river.webp',   /* G4 U22 */
    staircase: '/pics/ws-w-staircase.webp', sleeve: '/pics/ws-w-sleeve.webp',   /* G4 U23 */
    ladder: '/pics/ws-w-ladder.webp', collar: '/pics/ws-w-collar.webp',   /* G4 U24 */
    bubble: '/pics/ws-w-bubble.webp', apple: '/pics/ws-w-apple.webp', pickle: '/pics/ws-w-pickle.webp', marble: '/pics/ws-w-marble.webp', candle: '/pics/ws-w-candle.webp', table: '/pics/ws-w-table.webp',   /* G4 U25 */
    robin: '/pics/ws-w-robin.webp', penguin: '/pics/ws-w-penguin.webp', raisin: '/pics/ws-w-raisin.webp', wagon: '/pics/ws-w-wagon.webp', lemon: '/pics/ws-w-lemon.webp',   /* G4 U26 */
    flour: '/pics/ws-w-flour.webp',   /* G4 U27 */
    stump: '/pics/ws-w-stump.webp',   /* G5 U1 */
    oak: '/pics/ws-w-oak.webp', yolk: '/pics/ws-w-yolk.webp',   /* G5 U2 */
    tuna: '/pics/ws-w-tuna.webp', bamboo: '/pics/ws-w-bamboo.webp', hoof: '/pics/ws-w-hoof.webp',   /* G5 U3 */
    thorn: '/pics/ws-w-thorn.webp',   /* G5 U4 */
    surf: '/pics/ws-w-surf.webp',   /* G5 U5 */
    coil: '/pics/ws-w-coil.webp', fountain: '/pics/ws-w-fountain.webp',   /* G5 U6 */
    potatoes: '/pics/ws-w-potatoes.webp',   /* G5 U7 */
    goggles: '/pics/ws-w-goggles.webp', kennel: '/pics/ws-w-kennel.webp',   /* G5 U10 */
    comet: '/pics/ws-w-comet.webp', cavern: '/pics/ws-w-cavern.webp',   /* G5 U11 */
    piano: '/pics/ws-w-piano.webp', radio: '/pics/ws-w-radio.webp',   /* G5 U12 */
    faucet: '/pics/ws-w-faucet.webp', footprint: '/pics/ws-w-footprint.webp',   /* G5 U13 */
    beetle: '/pics/ws-w-beetle.webp', eagle: '/pics/ws-w-eagle.webp', saddle: '/pics/ws-w-saddle.webp', cattle: '/pics/ws-w-cattle.webp', kettle: '/pics/ws-w-kettle.webp', medal: '/pics/ws-w-medal.webp',   /* G5 U14 */
    saucer: '/pics/ws-w-saucer.webp', crater: '/pics/ws-w-crater.webp', pillar: '/pics/ws-w-pillar.webp',   /* G5 U15 */
    heron: '/pics/ws-w-heron.webp', mountain: '/pics/ws-w-mountain.webp', sandal: '/pics/ws-w-sandal.webp', barrel: '/pics/ws-w-barrel.webp', pretzel: '/pics/ws-w-pretzel.webp', nozzle: '/pics/ws-w-nozzle.webp'   /* G5 U16 */
  };
  if (!document.getElementById('wspic-css')) { var st = document.createElement('style'); st.id = 'wspic-css';
    st.textContent = 'body.st{font-variant-ligatures:none;font-feature-settings:"liga" 0,"clig" 0}*:has(>.wsspk){position:relative;overflow:visible}.sobin .wsspk{display:none}.wsspk{position:absolute;top:-10px;right:-10px;font-size:15px;line-height:1;padding:5px;border-radius:50%;background:#fff3d6;border:2px solid #d9c49a;cursor:pointer;z-index:2}.wscue{font-size:.7em;font-weight:600;color:#6b5a3a}.wsgap{display:inline-block;min-width:.9em;margin:0 1px;border-bottom:3px solid #e0452b;color:#e0452b;font-weight:900;text-align:center}.wspic{text-align:center;margin:2px 0 6px}.wspic img{max-height:210px;max-width:60%;object-fit:contain;border-radius:14px;background:#fff;padding:6px;box-shadow:0 2px 8px rgba(0,0,0,.12)}@media(min-width:601px) and (max-height:820px){.wspic img{max-height:120px}}@media(max-width:600px){.wspic img{max-height:130px;max-width:70%}}';
    document.head.appendChild(st); }
  /* a blanked card says its word when tapped (the sort still picks it up) */
  document.addEventListener('click', function (e) { var s = e.target && e.target.closest && e.target.closest('[data-wssay]'); if (s) { e.stopPropagation(); e.preventDefault(); if (window.STAGE) STAGE.speak(s.getAttribute('data-wssay')); } }, true);
  ['pointerdown', 'mousedown', 'touchstart'].forEach(function (t) { document.addEventListener(t, function (e) { if (e.target && e.target.closest && e.target.closest('[data-wssay]')) e.stopPropagation(); }, true); });
  window.WSU = function (C) {
    SAY = C.say || {};
    OWN = {}; C.groups.forEach(function (g) { g.words.forEach(function (w) { OWN[w] = 1; }); });
    TEAMS = C.teams ? new RegExp(C.teams + '|tch|dge|ck|ll|ss|ff|sh|ch|th|ng(?!e$)|wh|ph|[a-z]', 'g') : null;
    HEART = {}; (C.heart || []).forEach(function (p) { HEART[p[0]] = 1; });
    var P = PV.pick, G = C.groups, ALL = [].concat.apply([], G.map(function (g) { return g.words; }));
    var gOf = function (w) { for (var i = 0; i < G.length; i++) if (G[i].words.indexOf(w) >= 0) return i; return -1; };
    var SENT = C.SENT, CLUE = C.CLUE;
    var hearOf = function (w) { var s = SENT[w]; return s ? w + '. ' + s.replace('___', w) + ' ' + w + '.' : w + '.'; };
    var spellWhy = function (w) { return HEART[w] ? '<b>' + w + '</b> is a heart word: it does not follow the rules. Learn it by heart.' : 'Say it slowly: ' + sounds(w) + '. It is spelled <b>' + w + '</b>.'; };
    /* tiles: the word's letters + the unit's competing spellings (the other groups' letters), a silent-e lure, a doubled letter and one other letter;
       2 more boxes than letters, so neither the tiles nor the boxes give the word away (independent review 2026-12-16) */
    var LURE = []; G.forEach(function (g) { String(g.tap).replace(/[^a-z]/g, '').split('').forEach(function (c) { if (LURE.indexOf(c) < 0) LURE.push(c); }); });
    var tilesOf = function (w) {
      var ex = shuffle(LURE.filter(function (c) { return w.indexOf(c) < 0; })).slice(0, 2), cons = w.replace(/[aeiouy]/g, '');
      if (w.slice(-1) !== 'e') ex.push('e');
      if (cons) ex.push(cons[cons.length - 1]);
      var other = 'bdgmnprst'.split('').filter(function (c) { return w.indexOf(c) < 0 && ex.indexOf(c) < 0; });
      ex.push(other[Math.floor(Math.random() * other.length)]);
      return shuffle(w.split('').concat(ex));
    };
    /* word pictures (seat ART-PX, storybook set WS-WORDS-1, art/pics/ws-w-*.webp): what the word means, on its spelling items (never in the spelling test).
       PIC lists only words whose picture fits their meaning in every unit that uses them; a unit may add or turn one off with cfg.pics {word: a library picture path, or null}.
       No letters in any picture, and the img has no alt text, so the picture never gives the spelling away. */
    var PICS = {}; Object.keys(PIC).forEach(function (w) { PICS[w] = PIC[w]; }); Object.keys(C.pics || {}).forEach(function (w) { PICS[w] = C.pics[w]; });
    var picOf = function (w) { return PICS[w] ? '<div class="wspic"><img src="' + PICS[w] + '" alt=""></div>' : ''; };
    /* THE SCENE (HoS 2026-12-20, check S1; docs/v2-all/pieces/word-study.md): cfg.scene = { pic, alt, grows, at: {x, y, w}, places: [{x, y, w, h}, ...] }.
       at: the thing in the picture he writes each word onto (the sign, the label, the door); places: one place in the picture per group,
       where the sorted words go. A unit without a scene plays as before (and stays on the S1 list until it has one). */
    var SCN = C.scene || null;
    var BOX = function (o) { o.tiles = tilesOf(o.n); o.boxes = o.n.length + 2; var pc = picOf(o.n); if (pc) o.show = pc + (o.show || ''); if (SCN && SCN.at) { o.at = SCN.at; o.act = true; } return o; };
    var spellHear = function (w, say) { return BOX({ kind: 'spell', n: w, say: say || 'Listen. Spell the word.', sent: C.twins && SENT[w] ? SENT[w] : undefined,   /* a sound-alike unit always shows the sentence: the sound alone fits two spellings (WS5 review 5) */ hear: hearOf(w), why: spellWhy(w), short: 'Spell "' + w + '"', pay: w + ' is on the word wall!' }); };
    /* BUILD IT FROM ITS PARTS (WS6 2026-12-20; opt-in cfg.build, for root and affix units, Levels 6-8): the parts of the word (cfg.say
       'con + vert') are the tiles, with 2 parts of other words; he puts the parts in order on the scene. Used in the short try and we4. */
    var PARTS = function (w) { return SAY[w] && / \+ /.test(SAY[w]) ? SAY[w].replace(/\s*\([^)]*\)/g, '').split(':')[0].split(' + ').map(function (p) { return p.trim(); }) : null; };   /* a note in brackets, (two n's), is not a part */
    var partOK = function (w) { var p = PARTS(w); if (!p || p.join('') !== w) return false;   /* one part must be the pile's own root or ending (its blank): never a syllable puzzle */
      var g = G.filter(function (x) { return x.words.indexOf(w) >= 0; })[0]; if (!g || !g.blank) return false;
      var re = new RegExp('^(?:' + g.blank.replace(/^\^/, '').replace(/\$$/, '') + ')$'); return p.some(function (q) { return re.test(q); }); };
    var blankRe = function (g) { return new RegExp('^(?:' + g.blank.replace(/^\^/, '').replace(/\$$/, '') + ')$'); };
    var buildParts = function (w, say) { var p = PARTS(w), others = [];
      /* review 3: one decoy is always ANOTHER pile's own part (import + ent), so he must choose by the rule, not by which syllables fit */
      shuffle(G.filter(function (h) { return h.blank && h.words.indexOf(w) < 0; })).forEach(function (h) { if (others.length) return;
        shuffle(h.words.filter(partOK)).forEach(function (x) { if (others.length) return; var q = PARTS(x).filter(function (r) { return blankRe(h).test(r); })[0]; if (q && p.indexOf(q) < 0) others.push(q); }); });
      shuffle(ALL.filter(partOK)).forEach(function (x) { PARTS(x).forEach(function (q) { if (q.length > 1 && p.indexOf(q) < 0 && others.indexOf(q) < 0 && others.length < 2) others.push(q); }); });
      var o = BOX({ kind: 'spell', n: w, say: say || 'Build the word from its parts.', hear: hearOf(w), why: '<b>' + p.join(' + ') + '</b> = <b>' + w + '</b>.', short: 'Build "' + w + '"', pay: p.join(' + ') + ' = ' + w + '!' });
      o.tiles = shuffle(p.concat(others)); o.boxes = p.length + 1; o.chunk = true; return o; };
    var buildFrom = function (ws) { var ok = (ws || ALL).filter(partOK); return ok.length ? buildParts(P(ok)) : null; };
    var spellSent = function (w) { return BOX({ kind: 'spell', n: w, say: 'Spell the missing word.', sent: SENT[w], hear: w + '. ' + SENT[w].replace('___', 'blank'), why: SENT[w].replace('___', '<b>' + w + '</b>'), short: SENT[w], pay: 'Yes: ' + w + '.' }); };   /* every unit says the word first, like a spelling test (a blank alone can fit two words) */
    var spellClue = function (w) { return BOX({ kind: 'spell', n: w, say: 'Read the clue. Spell the word.', clue: CLUE[w], hear: CLUE[w], why: CLUE[w] + ': <b>' + w + '</b>.', short: 'Clue: ' + CLUE[w], pay: w + '!' }); };
    var spellList = function (pair, say) { return BOX({ kind: 'spell', n: pair[0], say: say || 'Spell it.', hear: pair[0] + '. ' + pair[1] + ' ' + pair[0] + '.', why: spellWhy(pair[0]), short: 'Spell "' + pair[0] + '"' }); };
    /* her Word Sort: n cards spread over the groups */
    /* NOT BY LOOKS (reviews WS-G4-D/E, WS-G5-D; MISTAKES 7c): a group with `blank` (a regex source) hides the part of each word that decides
       its pile, so the card reads "sh?t" and he taps it to hear "shirt": he sorts by remembering the spelling, not by spotting the letters.
       A named group k stays shown (a_e: 'a(?<k>[^aeiou]+)e$' gives c?k?). Every word of the group must match (checked below). */
    var GAP = '<span class="wsgap">?</span>';
    G.forEach(function (g) { if (g.blank) g.words.forEach(function (w) { if (!new RegExp(g.blank).test(w)) throw new Error('WSU ' + C.id + ': ' + w + ' does not match its group blank ' + g.blank); }); });
    var BLANKED = G.some(function (g) { return g.blank; });
    var TOEND = G.some(function (g) { return g.blank && /\(\?<k>/.test(g.blank); }); /* a vowel sort with a magic-e pile: every card is gapped from the vowel to the end, so no pile has its own shape */
    /* a word a boy could say two ways gets a short cue on its card: cfg.cue { lead: 'the metal' } (MISTAKES 3b) */
    var CUE = C.cue || {}, cueOf = function (w) { return CUE[w] ? ' <small class="wscue">(' + CUE[w] + ')</small>' : ''; };
    var cardOf = function (w) { var g = G[gOf(w)]; if (!g || !g.blank) return w + cueOf(w);
      var re = new RegExp(g.blank), m = re.exec(w); return '<span class="wsc">' + (TOEND ? w.slice(0, m.index) + GAP : w.replace(re, GAP)) + '</span><span class="wsspk" role="button" aria-label="Hear it" data-wssay="' + w + '">🔊</span>' + cueOf(w); };
    var tapHear = BLANKED ? '<p class="spsent">Tap 🔊 to hear a word.</p>' : '';
    /* cfg.twins { word: [its sound-alike, a misspelling] } (WS5 review 4, Level 5 Unit 22): a sound-alike unit sorts by nothing he can see;
       each sort becomes the real choice: the sentence, the gap on the scene, three tiles (the word, its twin, a misspelling) */
    var TW = C.twins || null, twLast = [], twinItem = function (w0) { var pool = Object.keys(TW).filter(function (x) { return SENT[x] && twLast.indexOf(x) < 0; }); if (!pool.length) { twLast = []; pool = Object.keys(TW).filter(function (x) { return SENT[x]; }); }
      var w = w0 && TW[w0] && SENT[w0] ? w0 : P(pool), o = TW[w]; twLast.push(w);   /* no word twice close together (review 6) */
      var it = ({ kind: 'spell', n: w, chunk: true, parts: [w], gap: [0], tiles: shuffle([w].concat(o)), say: 'Which spelling fits? Put it in.', show: '<p class="spsent">' + SENT[w] + '</p>', hear: hearOf(w),
        why: SENT[w].replace('___', '<b>' + w + '</b>') + (CUE[w] ? ' (' + CUE[w] + ')' : ''), short: 'Fill in "' + w + '"', pay: w + ' fits!' }); it.keepShow = true; if (SCN && SCN.at) { it.at = SCN.at; it.act = true; } return it; };   /* the sentence stays (no word picture: it would show the meaning) */
    /* cfg.loud [[said, meaning, other meaning, a meaning of another word], ...] (WS5 review 6, Level 5 Unit 18): the word as it is said, the
       loud part in capitals; he puts its meaning on the scene's sign (three tiles). The same rows make Snowline's loud rounds. */
    /* WS5 review 7 MUST 1 (stress units, cfg.loud): a computer voice cannot be trusted to put the stress where the capitals are, so a
       stress-marked word is said with the loud part in words: DES-ert -> "desert, first part loud"; de-SERT -> "desert, last part loud" */
    if (C.loud && window.STAGE && !STAGE.__loud) { var sp0 = STAGE.speak; STAGE.__loud = true;
      STAGE.speak = function (t) { t = String(t || '').replace(/\b([A-Z]{2,})-([a-z]+)\b/g, function (m, a, b) { return (a + b).toLowerCase() + ', first part loud,'; })
        .replace(/\b([a-z]+)-([A-Z]{2,})\b/g, function (m, a, b) { return (a + b).toLowerCase() + ', last part loud,'; }).replace(/,(\s*[:.?!,])/g, '$1'); return sp0.call(STAGE, t.replace(/\bmynute\b/g, 'minute')); }; }
    var LD = C.loud || null, ldLast = [], loudItem = function (w0) { var rows = LD.filter(function (r) { return (!w0 || r[0].replace('-', '').toLowerCase() === w0) && ldLast.indexOf(r[0]) < 0; });
      if (!rows.length) { ldLast = []; rows = LD.filter(function (r) { return !w0 || r[0].replace('-', '').toLowerCase() === w0; }); } var r = P(rows); ldLast.push(r[0]);
      var it = { kind: 'spell', n: r[1], chunk: true, parts: [r[1]], gap: [0], tiles: shuffle([r[1], r[2], r[3]]), say: 'Say it. What does it mean? Put it in.', show: '<p class="spsent" style="font-size:30px"><b>' + r[0] + '</b></p>',
        hear: r[0] + '.',   /* said with its loud part in words (STAGE.speak above) */ why: '<b>' + r[0] + '</b> means <b>' + r[1] + '</b>. The loud part tells you which.', short: r[0], pay: r[0] + ': ' + r[1] + '!', keepShow: true };
      if (SCN && SCN.at) { it.at = SCN.at; it.act = true; } return it; };
    var sortItem = function (n, say) { if (TW) return twinItem();
      var per = Math.ceil(n / G.length), ws = [];
      var seen = {};   /* never two cards that look the same (?judge for prejudge and misjudge: WS5 review 3) */
      G.forEach(function (g) { var k = 0; shuffle(g.words).forEach(function (w) { if (k >= per) return; var c = cardOf(w).replace(/data-wssay="[^"]*"/g, ''); if (seen[c]) return; seen[c] = 1; ws.push(w); k++; }); });
      ws = shuffle(ws).slice(0, n);
      var soIt = { kind: 'sort', say: say || C.sortSay || 'Sort the words.', show: tapHear || undefined, bins: G.map(function (g) { return g.bin; }), cards: ws.map(function (w) { return [cardOf(w), gOf(w), '<b>' + w + '</b>']; }),   /* [2]: the whole word, shown once he sorts right */
        why: G.map(function (g) { var f = ws.filter(function (w) { return g.words.indexOf(w) >= 0; }); return f.length ? g.tap + ': <b>' + f.join(', ') + '</b>' : ''; }).filter(Boolean).join('. ') + '.',
        short: 'Sort ' + ws.join(', '), ansText: G.map(function (g) { return g.tap; }).join(' | ') };
      /* POOL-CHK-WS67 2026-12-23: the piles go on the picture only when every word fits its pile at THIS screen size. Narrow
         places cut long words ("interstat", "superviso", "excitem"; on a phone "outrag"); then the piles sit under the picture,
         full size. Read by the stage when it draws the sort (#pvspots is there then); with nothing to measure it keeps the places. */
      if (SCN && SCN.places && SCN.places.length === G.length) Object.defineProperty(soIt, 'places', { enumerable: true, configurable: true, get: function () { return sceneFits(SCN.places, soIt) ? SCN.places : undefined; } });
      return soIt; };
    var sceneFits = function (places, it) {
      var host = document.getElementById('pvspots'), W = host && host.clientWidth;
      if (!W) return true;
      var probe = document.createElement('div'); probe.className = 'sobin pv-onbin'; probe.setAttribute('aria-hidden', 'true');
      probe.style.cssText = 'visibility:hidden;left:0;top:0;transform:none;width:max-content;pointer-events:none';
      host.appendChild(probe);
      var wide = function (html, label) { probe.innerHTML = label ? '<b>' + html + '</b>' : '<span><button class="sochip">' + html + '</button></span>'; return probe.getBoundingClientRect().width; };
      var ok = places.every(function (pl, j) { var room = W * (pl.w || 28) / 100 + 1;
        return wide(it.bins[j], true) <= room && it.cards.every(function (c) { return c[1] !== j || (wide(c[0]) <= room && wide(c[2]) <= room); }); });
      host.removeChild(probe);
      return ok; };
    /* her "compare vowel sounds" / "find the pattern": tap every word of one group */
    var sameGroup = function (gi) { gi = gi == null ? Math.floor(Math.random() * G.length) : gi;
      var find = shuffle(G[gi].words).slice(0, 2), other = shuffle(ALL.filter(function (w) { return gOf(w) !== gi; })).slice(0, 2);
      return { kind: 'findall', say: G[gi].tapSay || 'Tap every word with ' + G[gi].tap + '.', show: tapHear || undefined, cards: shuffle(find.concat(other)).map(cardOf), find: find.map(cardOf), why: G[gi].tap + ': <b>' + find.join(', ') + '</b>.', short: G[gi].tap + ' words', ansText: find.join(', ') }; };
    /* her Rhyme Time */
    var rhyme = function (k) { var r = C.RHY[k == null ? Math.floor(Math.random() * C.RHY.length) : k];
      return { kind: 'findall', say: 'Tap the words that rhyme with ' + r[0] + '.', show: '<p class="spsent">Rhymes with <b>' + r[0] + '</b></p>', cards: shuffle(r[1].concat(r[2])).map(function (w) { return w + cueOf(w); }), find: r[1].map(function (w) { return w + cueOf(w); }), why: r[1].join(' and ') + ' end like <b>' + r[0] + '</b>.', short: 'Rhymes with ' + r[0], ansText: r[1].join(', ') }; };
    var gi = function (k) { return k % G.length; };
    /* cfg.perLevel (optional, Levels 6-8: 5, so the ladder has 15, STANDARD.md Grades 6-8); every older unit keeps 4 */
    var PER = C.perLevel || 4;
    /* FILL THE GAP and FIX IT (2026-12-20, WS2's ask; engine pv.js it.parts/it.gap/it.fix): the word is shown in parts, the part its
       group's rule decides (g.blank) is empty (gap) or wrong (fix); the tiles are that part and the same-sound parts of the other groups,
       so he must know which spelling this word takes. A look-alike that makes another word of this unit is never a tile. */
    var keyOf = function (g, w) { if (!g) return null; if (g.blank) { var q = new RegExp(g.blank).exec(w); return q && q[0] ? { index: q.index, 0: q[0] } : null; }   /* no blank: the letters its label names ("short e", "ck") */
      var vow = /^(short|long)\s/.test(String(g.tap || ''));   /* a lone letter is the key only for a vowel pile ("short e"), never the "a" of "a prefix that means ..." (WS5 review 2, 2026-12-21) */
      var t = String(g.tap || '').replace(/^(short|long)\s+/, '').split(/[\s,]+/).filter(function (x) { return /^[a-z]+$/.test(x) && (vow || x.length > 1) && w.indexOf(x) >= 0; })[0]; return t ? { index: w.indexOf(t), 0: t } : null; };
    var GAPON = !/\/g[6-8]-words\//.test(location.pathname);   /* Levels 6-8 (roots and word parts) keep their own build act (seat WS6) */
    var ruleOf = function (w) { var g = G[gOf(w)], m = GAPON && keyOf(g, w); if (!m || m[0].length > 4) return null;
      var MAGIC = /^[aeiouy][^aeiouy]e$/; if (MAGIC.test(m[0])) return null;   /* magic e (o_e) is not one part: those words are spelled whole */
      var pre = w.slice(0, m.index), post = w.slice(m.index + m[0].length), parts = [pre, m[0], post].filter(Boolean), at = pre ? 1 : 0;
      var alt = [], ok = function (a) { return a && a !== m[0] && alt.indexOf(a) < 0 && !MAGIC.test(a) && ALL.indexOf(pre + a + post) < 0 && (C.notFix || []).indexOf(pre + a + post) < 0 && Math.abs(a.length - m[0].length) <= 1; };
      G.forEach(function (h, j) { if (j === gOf(w)) return; h.words.forEach(function (x) { var q = keyOf(h, x); if (q && ok(q[0])) alt.push(q[0]); }); });
      /* too few look-alikes: the same part with another vowel (a: e, i, o, u; ance: ence, ince) */
      shuffle(['a', 'e', 'i', 'o', 'u']).forEach(function (v) { if (alt.length >= 3) return; var k = m[0].search(/[aeiou]/); if (k < 0 || !/^([aeiou]|[aeiou]n[ct]e?)$/.test(m[0])) return;   /* only a short vowel (a: i, o) or an ending like ance (ence): never nonsense like agh */ var a = m[0].slice(0, k) + v + m[0].slice(k + 1); if (ok(a)) alt.push(a); });
      ({ able: ['ible', 'abel'], ible: ['able', 'ibel'] }[m[0]] || []).forEach(function (a) { if (alt.length < 3 && ok(a)) alt.push(a); });
      ({ ou: ['ow', 'oo'], ow: ['ou', 'oa'], oi: ['oy', 'io'], oy: ['oi', 'ay'], ai: ['ay', 'ia'], ay: ['ai', 'ey'], eer: ['ear', 'ere', 'ier'], ear: ['eer', 'ere', 'eir'], ere: ['eer', 'ear', 'eir'] }[m[0]] || []).forEach(function (a) { if (alt.length < 3 && ok(a)) alt.push(a); });   /* two-pile team units (ou or ow): a likely slip as the third tile, so the gap is not a coin toss (2026-12-21) */   /* able or ible: the other ending and the usual slip (WS5 review 4) */
      return alt.length >= 2 ? { parts: parts, at: at, part: m[0], alt: shuffle(alt).slice(0, 3) } : null; };
    var PART = function (o, w) { var pc = picOf(w); if (pc) o.show = pc; if ((o.tiles || []).some(function (x) { return String(x).length > 2; })) o.chunk = true;   /* tiles of 3+ letters (able, ance) get word-part width (WS5: abel showed as abe) */ if (SCN && SCN.at) { o.at = SCN.at; o.act = true; } return o; };
    var gapItem = function (w) { var r = ruleOf(w); if (!r) return LD ? loudItem() : C.trySort ? sortItem(3) : spellHear(w);   /* cfg.trySort: no part to fill (a stress or meaning unit): he sorts (WS5 review 4) */
      return PART({ kind: 'spell', n: w, parts: r.parts, gap: [r.at], tiles: shuffle([r.part].concat(r.alt)), say: 'Listen. Put in the missing part.', hear: hearOf(w), why: spellWhy(w), short: 'Fill in "' + w + '"', pay: w + ' is on the word wall!' }, w); };
    var fixItem = function (w) { var r = ruleOf(w); if (!r) return C.trySort && SENT[w] ? spellSent(w) : spellHear(w);   /* trySort: one sort in place of the gap, the fix spells the word in its sentence (WS5 review 5: not 9 sorts) */
      return PART({ kind: 'spell', n: w, parts: r.parts, fix: { at: r.at, put: r.alt[0] }, tiles: shuffle([r.part].concat(r.alt)), say: 'Listen. One part is wrong. Tap it, then fix it.', hear: hearOf(w), why: spellWhy(w), short: 'Fix "' + w + '"', pay: 'Fixed: ' + w + '!' }, w); };
    window.__WSU = { gapItem: gapItem, fixItem: fixItem, ruleOf: ruleOf, ALL: ALL };   /* for checks and looks */
    /* cfg.tryActs (WS2 ask, built 2026-12-21 by the WS3 session for WS1): a unit names its own Try it acts, in order, so units do not all
       play alike. Names: sort (4 cards), sortBig (up to 6), gap (fill the missing part), fix (one part is wrong), sent (spell in a sentence),
       clue (read the clue, spell it), hear (listen, spell it), find (tap every word of one pile), rhyme, build (put the parts in order).
       cfg.ladderActs: the same for the 18-item ladder, three lists (one per level).
       A name may end in :N to use pile N for gap, fix, find and build (e.g. 'gap:1'). An act that cannot be made here falls back to hear. */
    /* 'parts' act (2026-12-21): build the word from its spoken parts (say: "mag · net"), two parts of other words as decoys: the split / snap act of syllable units */
    var SYL = function (w) { var p = SAY[w] && SAY[w].indexOf(' · ') > 0 ? SAY[w].split(' · ').map(function (x) { return x.trim(); }) : null; return p && p.join('') === w ? p : null; };
    var sylBuild = function (ws) { var ok = ws.filter(SYL); if (!ok.length) return null; var w = P(ok), p = SYL(w), others = [];
      shuffle(ALL.filter(function (x) { return x !== w && SYL(x); })).forEach(function (x) { SYL(x).forEach(function (q) { var real = p.some(function (r) { return ALL.indexOf(r + q) >= 0 || ALL.indexOf(q + r) >= 0 || SAY[r + q] || SAY[q + r]; });   /* review 3: no decoy that makes a real word with a right part (set + tle) */
        if (!real && others.length < 2 && p.indexOf(q) < 0 && others.indexOf(q) < 0) others.push(q); }); });
      var o = BOX({ kind: 'spell', n: w, say: 'Listen. Build the word from its parts.', hear: hearOf(w), why: '<b>' + p.join(' + ') + '</b> = <b>' + w + '</b>.', short: 'Build "' + w + '"', pay: p.join(' + ') + ' = ' + w + '!' });
      o.tiles = shuffle(p.concat(others)); o.boxes = p.length; o.chunk = true; return o; };
    var ACT = function (a, k) { var nm = String(a).split(':')[0], gn = +String(a).split(':')[1] || 0, g = G[gn % G.length], w = shuffle(ALL)[0], ks = Object.keys(SENT || {}), kc = Object.keys(CLUE || {});
      var it = { sort: function () { return sortItem(4); }, sortBig: function () { return sortItem(Math.min(6, ALL.length)); }, gap: function () { return gapItem(P(g.words)); }, fix: function () { return fixItem(P(g.words)); },
        sent: function () { return ks.length ? spellSent(P(ks)) : null; }, clue: function () { return kc.length ? spellClue(P(kc)) : null; }, hear: function () { return spellHear(w); },
        find: function () { return sameGroup(gn % G.length); }, parts: function () { return sylBuild(g.words) || sylBuild(ALL); }, rhyme: function () { return C.RHY && C.RHY.length ? rhyme() : null; }, build: function () { return C.build ? buildFrom(g.words) : null; } }[nm];
      return (it && it()) || spellHear(w); };
    var LACT = function (lv, k) { var L = C.ladderActs[lv] || C.ladderActs[0]; return ACT(L[k % L.length], k); };
    var LEVELS = [
      { name: 'Level 1: hear it', n: PER, gen: function (k) { if (C.ladderActs) return LACT(0, k); return [sortItem(4), sameGroup(gi(1)), rhyme(), sameGroup(gi(0)), sameGroup(gi(2))][k]; } },
      { name: 'Level 2: spell it', n: PER, gen: function (k) { if (C.ladderActs) return LACT(1, k); var w = k < G.length ? P(G[k].words) : P(ALL); return [spellHear, gapItem, fixItem][k % 3](w); } },
      { name: 'Level 3: use it', n: PER, gen: function (k) { if (C.ladderActs) return LACT(2, k); return k % 2 ? spellClue(P(Object.keys(CLUE))) : spellSent(P(Object.keys(SENT))); } }
    ];
    var checkSet = function () { var w = shuffle(ALL); return [spellHear(w[0], 'Spell it.'), spellHear(w[1], 'Spell it.'), sortItem(4, 'Sort them.'), spellHear(w[2], 'Spell it.'), (C.build && buildFrom()) || (LEAN ? (LD ? loudItem() : sortItem(4, 'Sort them.')) : rhyme()), spellHear(w[3], 'Spell it.')].map(function (it) { if (it.kind === 'spell' && !it.keepShow) delete it.show; return it; }); };   /* the test shows no word pictures (a sentence pick keeps its sentence: review 6) */

    var S = [];
    /* HoS 2026-12-16: "the point that should be highlighted ... sentence number 1, proudly, prominently displayed ...
       sentence 2 ... side by side ... the teaching message has to be set apart." C.hook.pair = [{text, pic, alt}, {text, pic, alt}]
       and C.hook.point (one sentence, the lesson's point): the two examples are the biggest thing on the screen, each with its
       picture, the key word marked; the point sits under them in its own box. The title stays a short label. */
    S.push({ id: 'hook', sec: 'warm', label: C.hook.label, run: function (sc) {
      if (C.hook.pair) {
        PV.show(sc, STAGE.say(C.hook.title) + '<div class="hpair">' + C.hook.pair.map(function (p, k) {
          return '<div class="hpc">' + (p.pic ? '<img src="' + p.pic + '" alt="' + p.alt + '">' : '') + '<p><span class="hpn">' + (k + 1) + '</span>' + p.text + '</p></div>'; }).join('<div class="hpvs" aria-hidden="true">⇄</div>') +
          '</div>' + (C.hook.point ? '<div class="hpoint"><span>The point</span>' + C.hook.point + '</div>' : ''));
      } else {
        PV.show(sc, STAGE.say(C.hook.title) + '<div class="scene"><img src="' + C.hook.pic + '" alt="' + C.hook.alt + '"><div class="side">' + C.hook.lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '</div></div>');
      }
      PV.next('Let\'s see');
    } });
    /* HoS 2026-12-16: "can a kid just tap one, and then if it's wrong, taps the other one ... How do we know that he knows it?"
       A two-choice opening can be guessed, so it becomes "tap every word with ..." from up to 6 of the unit's words
       (up to 3 right, 3 from the other bins); he must find all of them and no others. */
    /* Who's right? with a third speller (RULES 12, MISTAKES 56): who.c is a second, different misspelling; a cast boy not already on the screen says it, in a random place; a boy with a thinking pose first, so the three cards match (WS-G2-A-WHO, REV5) */
    var whoAsk = function () {
      var w = C.who; if (!w || !w.c || w.opts.length > 2) return w;
      var used = w.opts.map(function (o) { return o.name; }), opts = w.opts.slice(), at = Math.floor(Math.random() * 3), right = w.right;
      var own = (C.cast || []).filter(function (x) { return used.indexOf(x.name) < 0; })[0];   /* a level's own cast (cfg.cast [{ name, pic }]), e.g. Level 4's Glen Avenue Crew */
      if (own) { opts.splice(at, 0, { name: own.name, pic: own.pic, say: w.c }); if (at <= right) right++; var o2 = {}; for (var k2 in w) o2[k2] = w[k2]; o2.opts = opts; o2.right = right; return o2; }
      var name = ['Chaim', 'Avi', 'Dovid', 'Naftali', 'Eli', 'Shmuli'].filter(function (x) { return used.indexOf(x) < 0; })[0];
      opts.splice(at, 0, { name: name, pic: ({ Chaim: '/pics/ws-pose-chaim-think.webp', Avi: '/pics/ws-pose-avi-think.webp', Dovid: '/pics/ws-pose-dovid-think.webp' })[name] || '/pics/core-f-cast-' + name.toLowerCase() + '.webp', say: w.c }); if (at <= right) right++;
      var o = {}; for (var k in w) o[k] = w[k]; o.opts = opts; o.right = right; return o;
    };
    var hookAsk = function () {
      var hb = C.hookb, G = C.groups || [];
      if (!hb || hb.kind !== 'pick' || (hb.opts || []).length > 2 || G.length < 2) return hb;
      var g = G.filter(function (x) { return x.words.indexOf(hb.n) >= 0; })[0] || G[0];
      var yes = shuffle(g.words).slice(0, 3), no = shuffle([].concat.apply([], G.filter(function (x) { return x !== g; }).map(function (x) { return x.words; }))).slice(0, 3);
      return { kind: 'findall', say: g.tapSay || ('Tap every word with ' + g.tap + '.'), show: (g.tapSay ? '' : (hb.show || '')) + tapHear, cards: shuffle(yes.concat(no)).map(cardOf), find: yes.map(cardOf),
        why: g.tapSay ? 'These fit: <b>' + yes.join(', ') + '</b>.' : yes.join(', ') + (yes.length === 1 ? ' has ' : ' have ') + g.tap + '.', n: hb.n, pay: 'You found every one!' };
    };
    S.push({ id: 'hookb', sec: 'warm', label: C.hook.label, run: function (sc) { PV.ask(sc, hookAsk(), 'learn', PV.go); } });
    C.warm.forEach(function (p, i) { S.push({ id: 'review' + (i + 1), sec: 'warm', label: 'Warm-up', run: function (sc) {
      PV.ask(sc, BOX({ kind: 'spell', n: p[0], say: 'Warm-up! Spell a word you learned.', hear: p[0] + '. ' + p[1] + ' ' + p[0] + '.', why: spellWhy(p[0]), short: 'Spell "' + p[0] + '"', pay: 'You remember ' + p[0] + '!' }), 'learn', PV.go); } }); });
    var boxes = function (sc, t, done) {
      var k = 0;
      PV.show(sc, STAGE.say(t.title) + '<div class="spboxes" id="tb">' + t.parts.map(function () { return '<span class="spbox"></span>'; }).join('') + '</div><ul class="steps">' + t.notes.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>');
      var more = function () { var bx = PV.$$('#tb .spbox'); if (bx[k]) { bx[k].textContent = t.parts[k]; bx[k].classList.add('on'); } k++;
          if (k >= t.notes.length) for (var r = k; r < bx.length; r++) { bx[r].textContent = t.parts[r]; bx[r].classList.add('on'); }   /* more parts than notes: the last Show me fills every box left (WS6 review 2026-12-20) */
        var li = PV.$$('.steps li')[k - 1]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
        if (k < t.notes.length) PV.next('Show me', more); else { PV.fb('ok', t.end, false); PV.next(null, done); } };
      PV.next('Show me', more);
    };
    C.teach.forEach(function (t, i) { S.push({ id: 'teach' + (i + 1), sec: 'learn', label: 'Learn: ' + t.label, run: function (sc) { boxes(sc, t); } }); });
    S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = [C.sortHint, false]; PV.ask(sc, sortItem(4), 'learn', PV.go); } });
    S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = [C.who.hint, true]; PV.ask(sc, whoAsk(), 'learn', PV.go); } });
    S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = [C.we3.hint, true]; PV.ask(sc, spellHear(C.we3.w), 'learn', PV.go); } });
    S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { var bp = C.build && buildFrom(); PV.nextHint = [bp ? 'Put the parts in order.' : 'Rhymes end the same.', true]; PV.ask(sc, bp || rhyme(1), 'learn', PV.go); } });   /* cfg.build: we4 builds a word from its parts (the rhyme does not test a root unit's rule) */
    /* A SHORT TRY (HoS 2026-12-20, TEACH-PRACTICE-DEEPEN.md 1): a unit with a scene and a game level gets about 6 acts on the scene
       instead of the 18-step ladder; the Snowline level practices the rest. A unit with no game level keeps the full ladder. */
    var TRY = [{ name: 'Try it', n: 6, gen: function (k) { if (C.tryActs) return ACT(C.tryActs[k % C.tryActs.length], k); var w = shuffle(ALL);
      return [sortItem(4), (C.build && buildFrom(G[0].words)) || gapItem(P(G[0].words)), spellSent(P(Object.keys(SENT))), (C.build && buildFrom(G[1 % G.length].words)) || fixItem(P(G[1 % G.length].words)), sortItem(Math.min(6, ALL.length)), (CLUE && Object.keys(CLUE).length ? spellClue(P(Object.keys(CLUE))) : spellHear(w[0]))][k]; } }];
    var SHORT = function () { var h = PV.half && PV.half(); return !!(SCN && h && h.ready); };   /* its Snowline level is there (games/half.js) */
    S.push({ id: 'practice', sec: 'practice', label: SCN ? 'Try it' : 'Practice', run: function (sc) { PV.ladder(sc, SHORT() ? TRY : LEVELS, PV.go); } });
    var PAR = C.par.fix, n = PAR.length;
    S.push({ id: 'big', sec: 'build', label: 'Fix the note', run: function (sc) {
      var toks = C.par.text.split(/\s+/), cards = [], tail = [];
      toks.forEach(function (t) { var m = t.match(/^(["“]?)([A-Za-z'’]+)([.,!?:;"”]*)$/); if (!m) { tail[tail.length - 1] += t + ' '; return; }
        if (m[1] && tail.length) tail[tail.length - 1] += m[1]; cards.push(m[2]); tail.push((m[3] || '') + ' '); });
      PV.ask(sc, { kind: 'findall', inline: true, mark: 'fix', tail: tail, say: C.par.who + '\'s note has ' + n + ' mistakes. Tap them.', show: '<div class="story"><img src="' + C.par.pic + '" alt="' + C.par.alt + '"><div><p>Read ' + C.par.who + '\'s note. ' + (C.par.tap || 'Tap each word he spelled wrong.') + '</p></div></div>',
        cards: cards, find: PAR.map(function (p) { return p[0]; }), why: 'The ' + n + ' mistakes: <b>' + PAR.map(function (p) { return p[0]; }).join(', ') + '</b>.', pay: 'You found all ' + n + '!' }, 'learn', PV.go);
    } });
    S.push({ id: 'big2', sec: 'build', label: 'Fix the note', run: function (sc) {
      var i = 0, one = function () { if (i >= n) { PV.go(); return; } var p = PAR[i];
        PV.ask(sc, BOX({ kind: 'spell', n: p[1], say: 'Fix it. Spell it the right way.', show: '<p class="spsent">' + C.par.who + ' wrote <s style="color:#e0452b">' + p[0] + '</s></p>', hear: hearOf(p[1]), why: spellWhy(p[1]), pay: p[0] + ' → ' + p[1] }),
          'learn', function () { PV.log.product.push({ from: p[0], to: p[1] }); i++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#b5651d">Fix ' + (i + 1) + ' of ' + n + '</p>' }); };
      one();
    } });
    S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
      var o = C.oops;
      PV.ask(sc, { kind: 'pick', say: o.say, show: '<div class="story"><img src="' + o.pic + '" alt="' + o.alt + '"><div><p>' + o.wrote + '</p></div></div>', opts: o.opts, right: o.right, n: o.n, why: o.why, pay: o.pay }, 'learn', function () {
        PV.ask(sc, BOX({ kind: 'spell', n: o.w, say: 'Fix it.', show: '<p class="spsent">' + SENT[o.w] + '</p>', hear: hearOf(o.w), why: spellWhy(o.w), pay: o.w + '!' }), 'learn', PV.go);
      });
    } });
    S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
      var items = C.review.map(function (p) { return spellList(p); }).concat([((C.heart && C.heart.length) ? spellList(P(C.heart), 'A word to know by heart.') : spellList(P(C.review)))   /* heart: [] when the unit has no true heart word */, sameGroup()]);
      var i = 0, one = function () { if (i >= items.length) { PV.go(); return; } PV.ask(sc, items[i], 'learn', function () { i++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#2c6aad">Mixed review · ' + (i + 1) + ' of ' + items.length + '</p>' }); };
      one();
    } });
    /* TEACH, PRACTICE, DEEPEN 1b (HoS 2026-12-20: "just simply teaching ... no busy work and empty slides"; docs/TEACH-PRACTICE-DEEPEN.md 1b,
       model g1-math/frev.js): a unit with a scene whose Snowline level is ready (games/half.js MAP) only teaches and checks:
       Today, Warm-up, Watch me + Together for each way, the try of 6 on the scene, the check. No pair box, no "The point", no Fix the note,
       no What went wrong, no mixed review: the game practices and deepens. Read from the map itself, so the lesson tests play this shape too.
       cfg.lean: false keeps the long shape; cfg.today: the one Today line (else hook.title). */
    var LEAN = (function () { if (!SCN || C.lean === false || !window.HALF || !HALF.map) return false;
      var m = location.pathname.match(/([a-z0-9-]+\/[a-z0-9-]+)\.html$/), h = m && HALF.map[m[1]]; return !!(h && HALF.games && HALF.games[h.game] && HALF.games[h.game].back !== false); })();
    var groupOfTeach = function (t, i) { var w = t.parts.join('');
      for (var j = 0; j < G.length; j++) if (G[j].words.indexOf(w) >= 0) return j;   /* review 6 (WS6): a pile's own word list first; a wide blank (ive$) must not take another pile's word */
      for (j = 0; j < G.length; j++) if (G[j].blank && new RegExp(G[j].blank).test(w)) return j; return i % G.length; };
    var watch = function (sc, t) {   /* My turn. Just watch: the boxes fill by themselves, each step said aloud */
      var bxs = '<div class="spboxes' + (SCN.at ? ' pv-onboxes' : '') + '" id="tb">' + t.parts.map(function () { return '<span class="spbox' + (SCN.at && t.parts.some(function (q) { return q.length > 2; }) ? ' chunk' : '') + '"></span>'; }).join('') + '</div>';
      PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(t.title) + (SCN.at ? '' : bxs) + '<ol class="demo" id="dmo"></ol>');
      var host = SCN.at && document.getElementById('pvspots');   /* on the scene (1b: "the picture is the math"): the parts go onto the sign he will write on */
      if (host) { host.innerHTML = '<div class="pv-onsc" style="left:' + SCN.at.x + '%;top:' + SCN.at.y + '%;width:' + (SCN.at.w || 40) + '%">' + bxs + '</div>'; if (PV.keepIn) PV.keepIn(host); }
      else if (SCN.at) document.getElementById('dmo').insertAdjacentHTML('beforebegin', bxs.replace(' pv-onboxes', ''));
      var k = 0, step = function () { var bx = PV.$$('#tb .spbox'), ol = document.getElementById('dmo'); if (!ol) return;
        if (k >= t.notes.length) { for (var r = k; r < bx.length; r++) { bx[r].textContent = t.parts[r]; bx[r].classList.add('on'); }
          ol.insertAdjacentHTML('beforeend', '<li><b>' + t.end + '</b></li>'); if (!(STAGE.skipOn && STAGE.skipOn())) STAGE.speak(t.end); PV.next('Your turn! I will help', PV.go); return; }
        if (bx[k]) { bx[k].textContent = t.parts[k]; bx[k].classList.add('on'); }
        ol.insertAdjacentHTML('beforeend', '<li>' + t.notes[k] + '</li>'); STAGE.tone([[560 + k * 40, .05, .08, 'triangle']]); k++; STAGE.speakThen(t.notes[k - 1], step, { min: 1500 }); };
      STAGE.whenQuiet(step, 700);
    };
    if (LEAN) {
      var L = [];
      L.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) { PV.show(sc, STAGE.say(C.today || C.hook.title) + (C.todayPair && C.hook.pair ? '<div class="hpair today">' + C.hook.pair.map(function (p, k) {   /* cfg.todayPair (WS6): the two pictures that show what the words mean */
          return '<div class="hpc">' + (p.pic ? '<img src="' + p.pic + '" alt="' + p.alt + '">' : '') + '<p><span class="hpn">' + (k + 1) + '</span>' + p.text + '</p></div>'; }).join('<div class="hpvs" aria-hidden="true">⇄</div>') + '</div>' : '')); PV.next('Let\'s start'); } });
      L = L.concat(S.filter(function (x) { return /^review/.test(x.id); }).slice(0, 2));
      C.teach.forEach(function (t, i) { var g = G[groupOfTeach(t, i)];
        L.push({ id: 'teach' + (i + 1), sec: 'learn', label: 'Watch me', run: function (sc) { watch(sc, t); } });
        L.push({ id: 'we' + (i + 1), sec: 'together', label: 'Together', run: function (sc) { var ws = shuffle(g.words.filter(function (x) { return x !== t.parts.join(''); })), w = (t.we && t.we.w) || ws[0] || P(g.words), like = ws.filter(function (x) { return x !== w; })[0] || t.parts.join('');
          var own = /^g[678]-/.test(C.id) && SAY[w] && SAY[w].indexOf(':') > 0 ? SAY[w].split(':').slice(1).join(':').trim().replace(/\.$/, '') : '';   /* review 4 (WS6): Levels 6-8 hint at THIS word's hard part (its say line), not at another word's */
          var tl = (t.we && t.we.hint) || (TW ? 'Think what it means here.' : null) || (g.reTry ? g.reTry.replace('#', like) : own ? 'Hint: ' + own + '.' : 'Like ' + like + ': ' + g.tap + '.');   /* the hint names a word of the SAME pile as the word he spells (review 15-28, E3) */ PV.nextHint = [tl, true]; PV.ask(sc, (TW && TW[t.parts.join('')] && twinItem(t.parts.join(''))) || (LD && t.we && t.we.loud && loudItem(t.parts.join(''))) || (t.we && t.we.sort && sortItem(2, t.we.say)) || (C.build && partOK(w) && buildParts(w, 'Your turn. Build it.')) || spellHear(w, 'Your turn. Spell it.'), 'learn', PV.go); } });   /* we.sort: his turn is a small sort (a stress unit, WS5 review 4) */   /* review 4 (WS6): in a build unit, Together builds the word from its parts, so he chooses the part Watch me taught; parts he was never shown come as tiles */
      });
      L.push({ id: 'practice', sec: 'practice', label: 'Try it', run: function (sc) { PV.ladder(sc, TRY, PV.go); } });
      S = L;
    }
    var stars = 1;
    S.push({ id: 'check', sec: 'check', label: 'Spelling test', run: function (sc) {
      PV.show(sc, STAGE.say('Now your <em>spelling test</em>. No hints.') + '<p style="font-size:22px">6 questions. Get 5 right to pass. Tap 🔊 to hear again.</p>');
      PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
    } });
    S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {   /* with a scene, Done shows the scene he grew, every piece in place (WS3 review r1: "something he made", LESSON-STAGE.md 11) */
      PV.show(sc, STAGE.say(C.done.say) + '<div class="donepic">' + (SCN && SCN.grows ? '<div class="pv-scene solo donesc"><img class="pv-scene-bg" src="' + SCN.pic + '" alt="' + (SCN.alt || C.done.alt) + '"><div class="pv-grow" aria-hidden="true">' + PV.growHtml() + '</div></div>' : '<img src="' + C.done.pic + '" alt="' + C.done.alt + '">') + '<div>' + STAGE.finish(stars) + '</div></div>' + (LEAN ? '' :
        '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>The words you fixed in ' + C.par.who + '\'s note</b></p><div class="product">' +
        PV.log.product.map(function (o) { return '<div class="slip"><s>' + o.from + '</s><b>' + o.to + '</b></div>'; }).join('') + '</div>') +
        (LEAN ? '' : '<div class="home">🏠 <b>At home:</b> ' + C.done.home + '</div>'));
      window.__pv.done = true;
    } });
    /* TEACH IT AGAIN, ANOTHER WAY (F3): the unit's own cfg.reteach(sc, back), else this one: instead of sound boxes, he sees one word of
       each group whole, big, with the letters that make the rule lit up, hears it, and then writes a new word of that group on the scene
       with a hint. */
    /* cfg.reteach may also be data (seat WS3, 2026-12-20): { way: 'how this way differs', teach: [{title, parts, notes, end}, ...] }:
       its steps play on the same sound-box screens as "watch me", then he writes a word of the unit he has not just seen. */
    var RT = C.reteach && typeof C.reteach === 'object' && C.reteach.teach ? C.reteach : null;
    var reteach = typeof C.reteach === 'function' ? C.reteach : RT ? function (sc, back) {
      var k = 0, one = function () {
        if (k < RT.teach.length) { boxes(sc, RT.teach[k++], one); return; }
        PV.nextHint = ['Say it slowly.', true]; PV.ask(sc, spellHear(P(ALL), 'Now you. Write it.'), 'learn', back);
      };
      one();
    } : function (sc, back) {
      var gs = G.slice(0, 4), k = 0;   /* every pile, up to 4 (a 4-pile unit re-teaches its 4th too: WS6 review 2026-12-20) */
      var lit = function (w, g) { if (g.reLit) { var r = new RegExp(g.reLit).exec(w); if (r) return w.slice(0, r.index) + '<mark class="wslit">' + r[0] + '</mark>' + w.slice(r.index + r[0].length); }   /* group.reLit: what to light up (WS4) */
        if (g.blank) { var m = new RegExp(g.blank).exec(w); if (m) return w.slice(0, m.index) + '<mark class="wslit">' + m[0] + '</mark>' + w.slice(m.index + m[0].length); }
        var t = String(g.tap).replace(/^(short|long)\s+/, '').split(/[\s,]+/).filter(function (x) { return /^[a-z]+$/.test(x) && w.indexOf(x) >= 0; })[0];   /* "short e" lights the e in pet */
        if (t) { var at = w.indexOf(t); return w.slice(0, at) + '<mark class="wslit">' + t + '</mark>' + w.slice(at + t.length); } return w; };
      var one = function () {
        if (k >= gs.length) { back(); return; }
        var g = gs[k], ws = shuffle(g.words), a = ws[0], b = ws[1] || ws[0];
        PV.show(sc, STAGE.say(g.reSay || ('Look. <em>' + g.tap + '</em>.')) + '<div class="wsre">' + picOf(a) + '<p class="wsbig">' + lit(a, g) + '</p></div>');
        setTimeout(function () { STAGE.speak(a + '. ' + sounds(a) + '. ' + a + '.'); }, 300);
        PV.next('Now you', function () { var tl = g.reTry ? g.reTry.replace('#', a) : 'It has ' + g.tap + ', like ' + a + '.'; PV.nextHint = [tl, true]; PV.ask(sc, spellHear(b, 'Write it. ' + tl), 'learn', function () { k++; one(); }); });
      };
      PV.show(sc, STAGE.say('Let\'s <em>look at it again</em>.')); PV.next('Show me', one);
    };
    if (!document.getElementById('wsre-css')) { var rs = document.createElement('style'); rs.id = 'wsre-css'; rs.textContent = '.wsre{display:flex;gap:18px;align-items:center;justify-content:center;flex-wrap:wrap}.wsre .wspic img{max-height:180px}.wsbig{font-size:72px;font-weight:900;letter-spacing:4px;margin:10px 0;color:#2c3e66}.wslit{background:#ffe27a;color:#b5321b;border-radius:10px;padding:0 6px}'; document.head.appendChild(rs); }
    window.addEventListener('DOMContentLoaded', function () { PV.run({ id: C.id, skill: C.skill, builds: C.builds, game: C.game || (LEAN ? 'snowline' : undefined), lean: LEAN, sortSide: !!C.sortSide, /* REV LOOK-21-A: a unit sets sortSide: true when its 4-pile sorts push Check below the 1366 fold (FIX-SORT-FOLD) */ shufPicks: C.shufPicks !== false,   /* every unit: the right reason is never always first (g3-words-ws3ver-fresh must) */   /* cfg.shufPicks: picks come in a new order each time (WS6) */
      guide: C.guide, grower: C.grower || { label: 'Word wall', slots: 40 }, screens: S, scene: SCN || undefined, reteach: reteach,
      /* the unit's story pictures beside every screen that shows none of its own (STANDARD.md: no screen only words) */
      photos: C.photos || [[C.hook.pic, C.hook.alt], [C.par.pic, C.par.alt]] }); });
  };
})();
