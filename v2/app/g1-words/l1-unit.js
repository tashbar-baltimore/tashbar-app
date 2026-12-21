/* v2/app/g1-words/l1-unit.js: the Level 1 Word Study maker (seat 1L0). One short-vowel unit from Mrs. Khaver's Grade 1 book
   and her CVC packet (docs/v2-all/khaver-core/sources/phonics-k1.md, spelling-g1-g3.md) = one data object (wsN.js).
   Why its own maker (not ../g2-words/ws-unit.js): Level 1 is about HEARING the sounds before spelling them. Her CVC packet goes
   picture -> first sound -> middle sound -> last sound -> build the word, and the boy cannot yet read a proofread note.
   So the sorts and rhymes here are PICTURE cards (he names them, or taps one to hear it): never sortable by looks (MISTAKES 7c),
   and the big moment is a word chain (cat -> hat -> hot ...: one sound changes each step), not a note to fix.
   Screens (RULES.md NEVER BEND 3, same order and ids as the other makers, so audit.py counts them):
   hook, hookb, review1-2, teach1-3, we1-4 (Who's right? is we2), practice ladder (hear it, spell it, read it: 12),
   big (the word chain, 6 steps), oops (What went wrong?), mixed (4+), check (6, pass 5), done.
   cfg: { id, code, skill, builds, game, v (the short vowel), known (vowels taught before, newest last), words (today's CVC words),
          SENT {w: 'six words or fewer with ___'}, hook {label,title,pic,alt,lines}, warm [two items: ['w','sentence'] or {first:'w'}],
          teach [3 x {w, note (what to say about the vowel)} or {title,parts,notes,end,pic}], who {...pick of two cast}, we3 'w',
          chain ['cat','hat',...] (7 words, one sound changes each step), oops {say,pic,alt,wrote,opts,right,why,w},
          review [[w,sentence] x2], heart [[w,sentence]] (only words that break the rules), done {say,pic,alt,home} } */
(function () {
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  /* LEVEL 1 PICTURES (all from art/: the K ABC picture-word set kabc-pic-*, the storybook set ws-w-*, three photos). Each one names ONE word a
     first grader says for it; a picture that could be named two ways is left out (fin and fish are both a goldfish: only fish; the tin can is "can";
     the mug and the cup look alike: only cup). Grouped by the short vowel sound in the word. */
  var PIC = {
    cat: '/pics/kabc-pic-cat.webp', cap: '/pics/kabc-pic-cap.webp', hat: '/pics/kabc-pic-hat.webp', map: '/pics/kabc-pic-map.webp', mat: '/pics/kabc-pic-mat.webp', pan: '/pics/kabc-pic-pan.webp', can: '/pics/kabc-pic-tin.webp',
    bag: '/pics/ws-w-bag.webp', jam: '/pics/ws-w-jam.webp', bat: '/pics/small-bat-flying.webp', apple: '/pics/kabc-pic-apple.webp', ant: '/pics/kabc-pic-ant.webp',
    pin: '/pics/kabc-pic-pin.webp', fish: '/pics/kabc-pic-fish.webp', milk: '/pics/kabc-pic-milk.webp', ink: '/pics/kabc-pic-ink.webp', igloo: '/pics/kabc-pic-igloo.webp',
    mop: '/pics/kabc-pic-mop.webp', pot: '/pics/kabc-pic-pot.webp', top: '/pics/kabc-pic-top.webp', dog: '/pics/kabc-pic-dog.webp', ox: '/pics/kabc-pic-ox.webp', box: '/pics/ws-w-box.webp', fox: '/pics/ws-w-fox.webp',
    lock: '/pics/kabc-pic-lock.webp', sock: '/pics/kabc-pic-sock.webp', clock: '/pics/kabc-pic-clock.webp', octopus: '/pics/kabc-pic-octopus.webp',
    net: '/pics/kabc-pic-net.webp', well: '/pics/round-stone-well.webp', train: '/pics/ws-w-train.webp', nail: '/pics/px-nail.webp', snail: '/pics/garden-snail-twig.webp', hay: '/pics/ws-w-hay.webp', tray: '/pics/ws-w-tray.webp', clay: '/pics/ws-w-clay.webp', moon: '/pics/kabc-pic-moon.webp', spoon: '/pics/kabc-pic-spoon.webp', tooth: '/pics/ws-w-tooth.webp', broom: '/pics/broom-sweeping-leaves.webp', book: '/pics/ws-u14-book.webp', ring: '/pics/ycw-ui-ring.webp', swing: '/pics/wooden-swing-on-grass.webp', sink: '/pics/sink-tap-and-soap.webp', skunk: '/pics/ws-u10-skunk.webp', bunk: '/pics/wooden-bunk-beds-dorm-room.webp', tank: '/pics/water-tank-trailer.webp', bell: '/pics/kabc-pic-bell.webp', tent: '/pics/kabc-pic-tent.webp', nest: '/pics/kabc-pic-nest.webp', egg: '/pics/kabc-pic-egg.webp', belt: '/pics/ws-w-belt.webp', shell: '/pics/kabc-pic-shell.webp',
    sun: '/pics/kabc-pic-sun.webp', bug: '/pics/kabc-pic-bug.webp', bun: '/pics/kabc-pic-bun.webp', cup: '/pics/kabc-pic-cup.webp', nut: '/pics/kabc-pic-nut.webp', drum: '/pics/kabc-pic-drum.webp', duck: '/pics/kabc-pic-duck.webp',
    flag: '/pics/flag-in-wind.webp', frog: '/pics/blue-poison-dart-frog.webp', mask: '/pics/ws-w-mask.webp', trash: '/pics/ws-w-trash.webp', moth: '/pics/gray-moth-on-tree-bark.webp',
    chips: '/pics/px-chips-bowl.webp', chair: '/pics/px-chair.webp', shelf: '/pics/px-shelf.webp', popcorn: '/pics/px-popcorn-bowl.webp', whale: '/pics/humpback-whale-breaching.webp', phone: '/pics/ws-w-phone.webp', match: '/pics/t2c-hand-lit-match.webp',
    cake: '/pics/kabc-pic-cake.webp', gate: '/pics/kabc-pic-gate.webp', rake: '/pics/ws-w-rake.webp', cape: '/pics/ws-w-cape.webp', snake: '/pics/kabc-pic-snake.webp', cage: '/pics/ws-w-cage.webp',
    kite: '/pics/kabc-pic-kite.webp', pipe: '/pics/ws-w-pipe.webp', mice: '/pics/ws-w-mice.webp', ice: '/pics/ws-w-ice.webp', bike: '/pics/bicycle-at-rack.webp', slide: '/pics/empty-playground-slides.webp', dime: '/pics/g2m-coin-dime.webp',
    cone: '/pics/ws-w-cone.webp', rope: '/pics/ws-w-rope.webp', cube: '/pics/px-cube.webp', bee: '/pics/kabc-pic-bee.webp', tree: '/pics/kabc-pic-tree.webp', leaf: '/pics/px-leaf.webp', peach: '/pics/px-peach.webp',
    eagle: '/pics/bald-eagle-head-side.webp', boat: '/pics/kabc-pic-boat.webp', goat: '/pics/kabc-pic-goat.webp', coat: '/pics/px-coat.webp', toast: '/pics/px-toast.webp', light: '/pics/px-light.webp',
    spider: '/pics/garden-spider.webp', car: '/pics/kabc-pic-car.webp', star: '/pics/kabc-pic-star.webp', scarf: '/pics/knitted-striped-scarf.webp', jar: '/pics/kabc-pic-jar.webp', torch: '/pics/px-torch.webp', fort: '/pics/px-fort.webp', horse: '/pics/horses-grazing-one-and-many.webp', cow: '/pics/brown-white-cow-field.webp', owl: '/pics/barn-owl.webp', cloud: '/pics/ws-w-cloud.webp', mouse: '/pics/kabc-pic-mouse.webp', coin: '/pics/ws-w-coin.webp',
    sheep: '/pics/sheep-close-up.webp', shoe: '/pics/kabc-pic-shoe.webp', chess: '/pics/chess-pieces-on-board.webp', chicks: '/pics/yellow-chicks-eggshells.webp',
    truck: '/pics/kabc-pic-truck.webp', tub: '/pics/ws-w-tub.webp', hut: '/pics/ws-w-hut.webp', cub: '/pics/ws-w-cub.webp', plum: '/pics/ws-w-plum.webp', umbrella: '/pics/kabc-pic-umbrella.webp'
  };
  var src = function (w) { return PIC[w]; };   /* written out in full above, so the 2.0 build copies every picture */
  /* the short vowels: the key picture (the vowel is its first sound) and the picture words for the sorts */
  /* words: pictures a boy names the same way every time (safe for sorts, rhymes and finds); read: pictures he may tap after reading the word, never named from the picture alone */
  /* left out after review (WS-G1-A): gift ("present"), dish ("plate"), bed (pillows), rock ("stone"); cub ("bear"), dog ("puppy"), ox ("cow"), bun ("roll"), duck and mat only for reading */
  /* Units 6-10 (pattern sorts in each unit file): trash ("garbage can"), mice ("mouse"), slide (a whole playground), dime ("coin") and moth are never sorted or rhymed (MISTAKES 34) */
  var VOW = {
    a: { key: 'apple', words: ['cat', 'cap', 'hat', 'map', 'pan', 'can', 'bag', 'jam', 'bat'], read: ['mat'] },
    i: { key: 'igloo', words: ['pin', 'fish', 'chicks', 'ink'], read: [] },
    o: { key: 'octopus', words: ['mop', 'pot', 'top', 'box', 'fox', 'lock', 'sock', 'clock'], read: ['ox', 'mop'] },
    e: { key: 'egg', words: ['net', 'bell', 'tent', 'nest', 'belt', 'shell'], read: [] },
    u: { key: 'umbrella', words: ['sun', 'bug', 'cup', 'nut', 'drum', 'truck', 'tub', 'hut', 'plum'], read: ['cub', 'bun', 'duck'] }
  };
  var SAFE = []; for (var sv in VOW) SAFE = SAFE.concat(VOW[sv].words);
  var vowOf = function (w) { for (var v in VOW) if (VOW[v].words.indexOf(w) >= 0 || VOW[v].read.indexOf(w) >= 0) return v; return null; };
  /* rhyme families, picture words only; every word in a family rhymes with every other, and with no word in another family */
  /* each family has a spoken target word (not a picture) that rhymes with all of it: "Tap the pictures that rhyme with wish." */
  var RIME = [['sat', 'cat', 'hat', 'bat'], ['man', 'pan', 'can'], ['tap', 'cap', 'map'], ['wish', 'fish'], ['win', 'pin'], ['pink', 'ink'], ['hop', 'mop', 'top'],
    ['dock', 'lock', 'sock', 'clock'], ['hot', 'pot'], ['fun', 'sun'], ['rub', 'tub'], ['cut', 'nut', 'hut'], ['luck', 'truck'], ['gum', 'drum', 'plum'], ['hug', 'bug'], ['pup', 'cup'],
    ['well', 'bell', 'shell'], ['pet', 'net'], ['rest', 'nest'], ['went', 'tent'], ['melt', 'belt'],
    ['rag', 'flag'], ['log', 'frog'], ['ask', 'mask'], ['cash', 'trash'], ['lips', 'chips'], ['catch', 'match'], ['bone', 'phone', 'cone'], ['tail', 'whale'],
    ['make', 'cake', 'rake', 'snake'], ['late', 'gate'], ['tape', 'cape'], ['page', 'cage'], ['nice', 'mice', 'ice'], ['ripe', 'pipe'], ['bite', 'kite'], ['hike', 'bike'], ['ride', 'slide'],
    ['hope', 'rope'], ['tube', 'cube'], ['see', 'bee', 'tree'], ['heap', 'sheep'], ['beef', 'leaf'], ['reach', 'peach'], ['moat', 'boat', 'goat', 'coat'], ['roast', 'toast'],
    ['night', 'light'], ['far', 'car', 'star'], ['porch', 'torch'], ['sort', 'fort']];
  /* sound units: two or three letters that say one sound are one unit (sh, th, ch, tch, wh, ph, ck, ng, igh, ee, ea, oa, ow, ar, or, and a doubled letter) */
  var TEAMS = ['tch', 'igh', 'sh', 'th', 'ch', 'wh', 'ph', 'ck', 'ng', 'ee', 'ea', 'oa', 'ow', 'ar', 'or'];
  /* letter teams one unit adds for itself (cfg.teams, e.g. ou, oi, oy in Unit 16), so earlier units' words split as before */
  var TEAMS_X = [];
  var seg = function (w) { var o = [], i = 0; while (i < w.length) { var t = null; TEAMS.concat(TEAMS_X).forEach(function (x) { if (!t && w.substr(i, x.length) === x) t = x; });
    if (!t && !/[aeiou]/.test(w[i]) && w[i] === w[i + 1]) t = w[i] + w[i]; t = t || w[i]; o.push(t); i += t.length; } return o; };
  /* two spellings of one sound: never a right tile and a decoy together (c/k, ph/f, tch/ch, wh/w) */
  var TWIN = [['c', 'k'], ['ck', 'k'], ['ck', 'c'], ['ll', 'l'], ['ss', 's'], ['ff', 'f'], ['zz', 'z'], ['ng', 'n'], ['ng', 'g'], ['ai', 'ay'], ['ph', 'f'], ['tch', 'ch'], ['wh', 'w'], ['ee', 'ea'], ['oa', 'ow'], ['igh', 'y'], ['ou', 'ow'], ['oi', 'oy']];
  var twins = function (a, b) { return TWIN.some(function (t) { return (t[0] === a && t[1] === b) || (t[0] === b && t[1] === a); }); };
  /* how a word changes into the next in a chain: one unit changed, added or taken away; null if more */
  var udiff = function (a, b) { var x = seg(a), y = seg(b), k;
    if (x.length === y.length) { var d = 0, at = -1; for (k = 0; k < x.length; k++) if (x[k] !== y[k]) { d++; at = k; } return d === 1 ? { at: at, from: x[at], to: y[at], n: x.length } : null; }
    var add = x.length < y.length, L = add ? x : y, G = add ? y : x; if (G.length !== L.length + 1) return null;
    for (k = 0; k < G.length; k++) if (G.slice(0, k).concat(G.slice(k + 1)).join('|') === L.join('|')) return { at: k, add: add, u: G[k], n: G.length }; return null; };
  var ORD = ['first', 'second', 'third', 'fourth', 'fifth'];
  var posName = function (at, n) { return at === 0 ? 'first' : at === n - 1 ? 'last' : n === 3 ? 'middle' : ORD[at]; };
  var rimeOf = function (w) { for (var i = 0; i < RIME.length; i++) if (RIME[i].indexOf(w) >= 0) return i; return -1; };
  var KEYS = ['apple', 'ant', 'igloo', 'octopus', 'egg', 'umbrella'];
  /* a picture card: a small speaker button on it says its name (the click listener below), a tap on the picture chooses it; no card can be named two ways */
  /* MISTAKES 45: hearing is its own speaker button that never chooses; a tap on the picture only chooses */
  var card = function (w) { return '<span class="l1pc"><img src="' + src(w) + '" alt=""><span class="l1spk" role="button" aria-label="Hear it" data-l1say="' + w + '">🔊</span></span>'; };
  var big = function (w) { return PIC[w] ? '<div class="wspic"><img src="' + src(w) + '" alt=""></div>' : ''; };
  if (!document.getElementById('l1-css')) { var st = document.createElement('style'); st.id = 'l1-css';
    st.textContent = '.l1pc{display:inline-block;line-height:0;position:relative}.sochip .l1spk{display:none}.l1spk{position:absolute;top:-8px;right:-8px;width:34px;height:34px;display:grid;place-items:center;font-size:18px;line-height:1;background:#fff;border:2px solid #e3d3b0;border-radius:50%;box-shadow:0 1px 3px rgba(0,0,0,.15);cursor:pointer}.l1pc img{width:96px;height:96px;object-fit:contain}.sochip .l1pc img{width:52px;height:52px}' +
      '.facard:has(.l1pc),.socard:has(.l1pc){padding:8px 10px;background:#fff}.pk .l1pc img{width:110px;height:110px}.picks:has(.l1pc){flex-direction:row;flex-wrap:wrap;justify-content:center}.pk:has(.l1pc){padding:8px 10px;text-align:center}' +
      '.l1bin{display:inline-flex;align-items:center;gap:8px}.l1bin img{width:44px;height:44px;object-fit:contain}.l1point{margin-top:10px;padding:8px 12px;border:3px solid #f5c542;border-radius:14px;background:#fffbea}.l1kw{display:flex;align-items:center;gap:6px;font-size:40px;font-weight:900;margin-top:4px}.l1kw i{font-style:normal;color:#b9a27a;font-size:28px}.l1kw u{text-decoration:none;outline:4px solid #f5a623;border-radius:8px;padding:0 6px;color:#b5651d;background:#fff}.l1kw .l1pk{width:56px;height:56px;object-fit:contain;margin-left:10px}.l1point .l1pl{display:block;font-size:15px;font-weight:800;color:#b5651d;text-transform:uppercase;letter-spacing:1px}.l1point p{margin:4px 0;font-weight:800}.l1ox{font-size:44px;font-weight:900;letter-spacing:6px}.l1ox u{text-decoration:none;outline:4px solid #e0533d;border-radius:6px;padding:0 2px;color:#c0392b}.l1ox .l1gp{font-style:normal;display:inline-block;min-width:26px;outline:4px dashed #e0533d;border-radius:6px;color:#c0392b}.l1wc{font-size:34px;font-weight:900;letter-spacing:2px;padding:4px 8px}.l1word{font-size:64px;font-weight:900;text-align:center;letter-spacing:4px;margin:6px 0;color:#3a2400}' +
      '.l1gap{font-size:46px;font-weight:900;text-align:center;letter-spacing:10px;margin:4px 0}.l1gap i{display:inline-block;min-width:40px;border-bottom:5px solid #e0452b;font-style:normal;color:#e0452b}' +
      '.wspic{text-align:center;margin:2px 0 6px}.wspic img{max-height:190px;max-width:60%;object-fit:contain;border-radius:14px;background:#fff;padding:6px;box-shadow:0 2px 8px rgba(0,0,0,.12)}' +
      '.chain{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;font-size:30px;font-weight:900;margin:6px 0}.chain span{background:#fff;border-radius:12px;padding:6px 14px;box-shadow:0 3px 0 #c9b48e}' +
      '@media(max-width:600px){.l1pc img{width:72px;height:72px}.pk .l1pc img{width:80px;height:80px}.l1word{font-size:52px}.l1gap{font-size:38px}.wspic img{max-height:120px}.chain{font-size:24px}}';
    document.head.appendChild(st); }
  document.addEventListener('click', function (e) { var s = e.target && e.target.closest && e.target.closest('[data-l1say]'); if (!s) return; if (s.classList.contains('l1spk')) { e.stopPropagation(); e.preventDefault(); } if (window.STAGE) STAGE.speak(s.getAttribute('data-l1say')); }, true);
  ['pointerdown', 'mousedown', 'touchstart'].forEach(function (t) { document.addEventListener(t, function (e) { if (e.target && e.target.closest && e.target.closest('.l1spk')) e.stopPropagation(); }, true); });
  var NAMES = { a: 'a, like apple', i: 'i, like igloo', o: 'o, like octopus', e: 'e, like egg', u: 'u, like umbrella' };
  var slow = function (w) { return w.split('').join(' · '); };
  var CONS = 'bcdfghjklmnprstvwz'.split('');

  window.L1U = function (C) {
    TEAMS_X = C.teams || [];
    var V = C.v || '', KNOWN = (C.known || []).concat(V && (C.known || []).indexOf(V) < 0 ? [V] : []), WORDS = C.words, SENT = C.SENT || {}, P = C.pat || null;
    /* P (Units 6 on): a spelling pattern, not one short vowel. P.test = today's words; P.sort = two picture piles [[label, words], ...] (the first is today's);
       P.near = decoy tiles; P.at(units) = which sound a "missing sound" question asks; P.ls = [short, long] labels (or one pair per vowel) and P.isLong (regex) for the long-vowel units (a listen-and-tap); P.read = words he reads; P.other = words with another pattern */
    ['hook', 'teach', 'who', 'chain', 'oops', 'done'].forEach(function (k) { if (!C[k]) throw new Error('L1U ' + C.id + ': cfg.' + k + ' missing'); });
    /* the chain: 7 words, each one sound (one unit) changed, added or taken away from the last */
    C.chain.forEach(function (w, i) { if (i && !udiff(C.chain[i - 1], w)) throw new Error('L1U ' + C.id + ': chain ' + C.chain[i - 1] + ' -> ' + w + ' is not one sound'); });
    if (P) WORDS.forEach(function (w) { if (!P.test.test(w)) throw new Error('L1U ' + C.id + ': ' + w + ' does not have today\'s pattern'); });
    else WORDS.forEach(function (w) { if (!/^[a-z]{3}$/.test(w) || /[aeiou]/.test(w[0] + w[2]) || w[1] !== V) throw new Error('L1U ' + C.id + ': ' + w + ' is not a short-' + V + ' CVC word'); });

    /* --- the item makers --- */
    /* say it slowly by SOUND units, like the teach cards (sh · i · p, c · a · tch, c · a · k · (e)), never one letter each (MISTAKES 39) */
    var slowW = function (w) { if (!P) return slow(w); var u = seg(w); if (/[aeiou][^aeiou]e$/.test(w) && u[u.length - 1] === 'e') u[u.length - 1] = '(e)'; return u.join(' · '); };
    var nBox = function (w) { return (P ? seg(w).length : w.length) + 1; };   /* one box per sound, and one more so the boxes do not give the word away */
    var hearOf = function (w) { return SENT[w] ? w + '. ' + SENT[w].replace('___', w) + ' ' + w + '.' : w + '. ' + w + '.'; };
    /* tiles for a whole word: its letters, two other vowels, one more consonant; one box more than letters */
    var tilesOf = function (w) { if (P) { var un = seg(w), ex2 = shuffle(P.near.filter(function (t) { return un.indexOf(t) < 0 && !un.some(function (x) { return twins(x, t); }); })).slice(0, 2);
        ex2.push(pick('aeiou'.split('').filter(function (c) { return w.indexOf(c) < 0; }))); return shuffle(un.concat(ex2)); }
      var ex = shuffle('aeiou'.split('').filter(function (c) { return w.indexOf(c) < 0; })).slice(0, 2);
      ex.push(pick(CONS.filter(function (c) { return w.indexOf(c) < 0 && !w.split('').some(function (x) { return twins(x, c); }); }))); return shuffle(w.split('').concat(ex)); };
    var spellW = function (w, say, pic) { var o = { kind: 'spell', n: w, say: say || 'Listen. Spell the word.', hear: hearOf(w), tiles: tilesOf(w), boxes: nBox(w),
      why: 'Say it slowly: ' + slowW(w) + '. It is spelled <b>' + w + '</b>.', short: 'Spell "' + w + '"', pay: w + ' is on the word wall!' };
      if (P && P.odd && P.odd[w]) o.why += ' ' + P.odd[w];   /* a word that breaks today's rule says so (much, rich) */
      if (pic !== false && PIC[w]) o.show = big(w); return o; };
    var spellSent = function (w) { return { kind: 'spell', n: w, say: 'Spell the missing word.', sent: SENT[w], hear: w + '. ' + SENT[w].replace('___', 'blank') + '. ' + w + '.',
      tiles: tilesOf(w), boxes: nBox(w), why: SENT[w].replace('___', '<b>' + w + '</b>') + (P && P.odd && P.odd[w] ? ' ' + P.odd[w] : ''), short: SENT[w], pay: 'Yes: ' + w + '.' }; };
    /* one sound: first (0), middle (1) or last (2). The gap shows where; he hears the word and taps the letter. */
    var POS = ['first', 'middle', 'last'];
    var sound = function (w, p) {
      var right = w[p], tl;
      if (p === 1) tl = shuffle('aeiou'.split(''));
      else tl = shuffle([right].concat(shuffle(CONS.filter(function (c) { return c !== right && w.indexOf(c) < 0 && !(right === 'c' && c === 'k') && !(right === 'k' && c === 'c') && !(right === 'j' && c === 'g'); })).slice(0, 3)));
      var gap = w.split('').map(function (c, i) { return i === p ? '<i>?</i>' : c; }).join(' ');
      return { kind: 'spell', n: right, say: 'What is the ' + POS[p] + ' sound?', hear: w + '. ' + w + '.', tiles: tl,
        show: (PIC[w] ? big(w) : '') + '<p class="l1gap">' + gap + '</p>',
        why: 'Say it slowly: ' + slowW(w) + '. The ' + POS[p] + ' sound is <b>' + right + '</b>.', short: POS[p] + ' sound in "' + w + '"', ansText: right, pay: right + ' is the ' + POS[p] + ' sound!' };
    };
    /* picture sort by the vowel sound: today's vowel and the one or two taught just before (Unit 1: "a" or "not a") */
    var BINS = P ? P.sort.map(function (b, i) { return i; }) : KNOWN.length > 1 ? KNOWN.slice(-3) : [V, '-'];
    var binText = function (v) { return P ? P.sort[v][0] : v === '-' ? 'not ' + V : NAMES[v]; };
    var binName = function (v) { return P ? P.sort[v][0] : v === '-' ? 'not ' + V : '<span class="l1bin"><img src="' + src(VOW[v].key) + '" alt="">' + NAMES[v] + '</span>'; };
    var binWords = function (v) { if (P) return P.sort[v][1]; if (v !== '-') return VOW[v].words; var o = []; 'aioeu'.split('').forEach(function (x) { if (x !== V) o = o.concat(VOW[x].words); }); return o; };
    /* P.sorts (optional): more than one pair of piles, [[label, words], [label, words], sortSay, findSay]; each sort or find draws one */
    if (P && P.sorts) { P.sorts.unshift([P.sort[0], P.sort[1], P.sortSay, P.findSay]); }
    var drawSort = function () { if (!P || !P.sorts) return; var s = P.sorts[Math.floor(Math.random() * P.sorts.length)]; P.sort = [s[0], s[1]]; P.sortSay = s[2]; P.findSay = s[3]; };
    var picSort = function (n, say) { drawSort();
      var per = Math.ceil(n / BINS.length), cs = [];
      BINS.forEach(function (v, b) { shuffle(binWords(v)).slice(0, per).forEach(function (w) { cs.push([w, b]); }); });
      cs = shuffle(cs).slice(0, n);
      if (cs.every(function (c) { return c[1] === cs[0][1]; })) return picSort(n, say);   /* never all in one pile */
      return { kind: 'sort', say: say || (P ? P.sortSay : 'Sort by the sound in the middle.'), show: '', bins: BINS.map(binName), cards: cs.map(function (c) { return [card(c[0]), c[1]]; }),
        why: BINS.map(function (v, b) { var f = cs.filter(function (c) { return c[1] === b; }).map(function (c) { return c[0]; }); return f.length ? binText(v) + ': <b>' + f.join(', ') + '</b>' : ''; }).filter(Boolean).join('. ') + '.',
        short: 'Sort ' + cs.map(function (c) { return c[0]; }).join(', '), ansText: cs.map(function (c) { return c[0] + ' → ' + binText(BINS[c[1]]); }).join(', ') };
    };
    /* tap the pictures with today's sound: three that have it, three that do not (rule 12: never a 2-way guess) */
    var findSound = function (say) {
      if (P) { drawSort(); var py = shuffle(P.sort[0][1]).slice(0, 3), pn = shuffle(P.sort[1][1]).slice(0, 3);
        if (pn.length < 3) pn = pn.concat(shuffle(P.other.filter(function (w) { return PIC[w] && !P.test.test(w) && py.indexOf(w) < 0; })).slice(0, 3 - pn.length));   /* a short second pile: fill with pictures of other words */
        return { kind: 'findall', say: say || P.findSay, show: '', cards: shuffle(py.concat(pn)).map(card), find: py.map(card),
          why: P.sort[0][0] + ': <b>' + py.join(', ') + '</b>.', short: P.findSay, ansText: py.join(', ') }; }
      var yes = shuffle(VOW[V].words).slice(0, 3), no = shuffle(binWords('-').filter(function (w) { return vowOf(w) !== V; })).slice(0, 3);
      return { kind: 'findall', say: say || 'Tap the pictures with ' + NAMES[V] + '.', show: '',
        cards: shuffle(yes.concat(no)).map(card), find: yes.map(card), why: NAMES[V] + ': <b>' + yes.join(', ') + '</b>.', short: 'Pictures with ' + V, ansText: yes.join(', ') };
    };
    /* rhyme: two pictures that rhyme with the word, two that do not (same first sound or same vowel, never the same ending) */
    /* families with today's vowel (and picture words for at least two rhymes); Unit 1 uses only short a */
    var SAFEU = P ? SAFE.concat.apply(SAFE, (P.sorts || [P.sort]).map(function (x) { return x[0][1].concat(x[1][1]); })).filter(function (w, k, a) { return a.indexOf(w) === k; }) : SAFE;
    var famPics = function (f) { return f.slice(1).filter(function (w) { return PIC[w] && SAFEU.indexOf(w) >= 0; }); };
    /* today's vowel first; the families of vowels taught before join in (review), so no rhyme comes back again and again */
    var RHY = RIME.filter(function (f) { return famPics(f).length >= 1 && (P ? famPics(f).some(function (w) { return P.sort[0][1].indexOf(w) >= 0; }) : f[0].indexOf(V) >= 0); }),
      RHO = RIME.filter(function (f) { return famPics(f).length >= 2 && RHY.indexOf(f) < 0 && KNOWN.some(function (v) { return f[0].indexOf(v) >= 0; }); }), lastFam = null;
    var rhyme = function () {
      /* pattern units (6 on): only families with today's pattern; none, then he finds today's pattern instead (review 2026-12-20: gum, sat, dock were off the skill) */
      if (P && !RHY.length) return findSound();
      var pool = RHY.concat(RHY.length < 3 && !P ? RHO : []).filter(function (f) { return f !== lastFam; }), fam = lastFam = pick(pool.length ? pool : RHY), target = fam[0], yes = shuffle(famPics(fam)).slice(0, 2), tv = target.replace(/[^aeiou]/g, '');
      /* not rhymes, from the safe pictures: first those with the same first sound or vowel, then any; never the same ending; 6 cards in all */
      var ok = function (w) { return KEYS.indexOf(w) < 0 && fam.indexOf(w) < 0 && w.slice(-2) !== target.slice(-2) && w.slice(-1) !== target.slice(-1); };
      var near = shuffle(SAFEU.filter(function (w) { return ok(w) && (w[0] === target[0] || vowOf(w) === tv); })), far = shuffle(SAFEU.filter(function (w) { return ok(w) && near.indexOf(w) < 0; }));
      var no = near.concat(far).slice(0, 6 - yes.length), one = yes.length === 1;
      return { kind: 'findall', say: one ? 'Tap the picture that rhymes with ' + target + '.' : 'Tap the pictures that rhyme with ' + target + '.', show: '<p class="spsent l1kw"><b>' + target + '</b></p>',
        cards: shuffle(yes.concat(no)).map(card), find: yes.map(card), why: '<b>' + yes.join('</b> and <b>') + '</b> end' + (one ? 's' : '') + ' like <b>' + target + '</b>.', short: 'Rhymes with ' + target, ansText: yes.join(', ') };
    };
    /* read the word, tap its picture: the other pictures differ from it by one or two sounds, so he must read every letter */
    var diff = function (a, b) { var d = 0; for (var k = 0; k < a.length; k++) if (a[k] !== b[k]) d++; return d; };
    var readPic = function (w) {
      var same = Object.keys(PIC).filter(function (x) { return x !== w && x.length === w.length && KEYS.indexOf(x) < 0; });
      var by = function (d) { return shuffle(same.filter(function (x) { return diff(x, w) === d; })); };
      var dec = by(1).concat(by(2)); for (var d = 3; d <= w.length && dec.length < 2; d++) dec = dec.concat(by(d));
      var opts = shuffle([w].concat(dec.slice(0, 2)));
      return { kind: 'pick', say: 'Read the word. Tap its picture.', show: '<p class="l1word">' + w + '</p>', opts: opts.map(card), right: opts.indexOf(w), n: w,
        why: slowW(w) + ': <b>' + w + '</b>.', short: 'Read "' + w + '"', ansText: w, pay: 'You read ' + w + '!' };
    };
    /* words he reads: today's picture words where every letter says one sound (no sh, ck, ll ... before they are taught) */
    /* middle-sound questions: half today's words, half CVC picture words with another vowel, so the answer is not always today's vowel (MISTAKES 3d) */
    var OTHER = Object.keys(PIC).filter(function (w) { return /^[^aeiouwy][aeiou][^aeiouwyr]$/.test(w) && w[1] !== V; })   /* no w, y, r at the end (cow, toy, car: the vowel says another sound) */, midN = 0;
    /* Units 6 on: a missing-sound question on today's pattern (the gap shows where), or, in the magic-e units, "short or long?" */
    var soundU = function (w) {
      if (P.ls) {   /* rule 12: no short-or-long 2-way guess; he reads 6 words and taps every one with the long vowel (3 right) */
        var vv = w.match(/[aeiou]/) ? w.match(/[aeiou]/)[0] : 'i', isL = function (x) { return (P.isLong || /[aeiou][^aeiou]e$/).test(x); }, hasV = function (x) { return vv === 'i' ? /[iy]/.test(x) : x.indexOf(vv) >= 0; };
        var lp = WORDS.concat(P.read || []).filter(function (x) { return isL(x) && hasV(x); }).filter(function (x, k, a) { return a.indexOf(x) === k; }),
          sp = (P.other || []).concat(OTHER).filter(function (x) { return !isL(x) && x.indexOf(vv) >= 0; }).filter(function (x, k, a) { return a.indexOf(x) === k; });
        var ly = (isL(w) ? [w] : []), sn = (isL(w) ? [] : [w]);
        ly = ly.concat(shuffle(lp.filter(function (x) { return ly.indexOf(x) < 0; }))).slice(0, 3); sn = sn.concat(shuffle(sp.filter(function (x) { return sn.indexOf(x) < 0; }))).slice(0, 3);
        var wc = function (x) { return '<span class="l1wc">' + x + '</span>'; };
        return { kind: 'findall', say: 'Read each word. Tap every word with long ' + vv + '.', show: '', cards: shuffle(ly.concat(sn)).map(wc), find: ly.map(wc), n: w,
          why: 'Long ' + vv + ': <b>' + ly.join(', ') + '</b>. Short ' + vv + ': ' + sn.join(', ') + '.', short: 'Long ' + vv + ' words', ansText: ly.join(', '), pay: 'You read them all!' }; }
      var u = seg(w), at = P.at(u); if (at < 0) { at = 0; for (var q = 0; q < u.length; q++) if (/[aeiou]/.test(u[q])) { at = q; break; } }   /* no team in the word: ask its vowel (WS-G1-D review) */
      var right = u[at];
      var tl = shuffle([right].concat(shuffle(P.near.filter(function (t) { return t !== right && u.indexOf(t) < 0 && !twins(t, right); })).slice(0, 3)));
      return { kind: 'spell', n: right, say: 'What is the ' + posName(at, u.length) + ' sound? Tap one tile.', hear: w + '. ' + w + '.', tiles: tl, boxes: 2,
        show: (PIC[w] ? big(w) : '') + '<p class="l1gap">' + u.map(function (c, k) { return k === at ? '<i>?</i>' : c; }).join(' ') + '</p>',
        why: 'Say it slowly: ' + u.join(' · ') + '. The ' + posName(at, u.length) + ' sound is <b>' + right + '</b>.', short: posName(at, u.length) + ' sound in "' + w + '"', ansText: right, pay: right + '!' };
    };
    var mid = P ? function () { return soundU((midN++ + Math.floor(Math.random() * 2)) % 2 ? pick(P.other) : pick(WORDS)); } : function () { return sound((midN++ + Math.floor(Math.random() * 2)) % 2 ? pick(OTHER) : pick(WORDS), 1); };
    var READ = P ? P.read : VOW[V].words.concat(VOW[V].read).filter(function (w) { return w.length >= 3 && !/sh|ch|th|ck|ll|ss|ng/.test(w); });
    if (READ.length < 2) throw new Error('L1U ' + C.id + ': fewer than 2 picture words to read');

    /* THE SCENE (HoS 2026-12-20, check S1; docs/v2-all/pieces/word-study.md, picture order WS1-1): each unit plays in its story's world.
       cfg.scene = 'hop' | 'pita' | ... names a world below. at: the blank board he writes each word on; places: the three blank places
       he sorts onto (two piles use the outer two); grows: that world's piece fills in with each first-try right answer.
       Neighbouring units never share a world. A unit with no scene plays as before. */
    var WORLDS = {
      hop:    { pic: '/pics/ws1-scene-hop.webp', piece: '/pics/ws1-piece-hop.webp', alt: 'Shmuli, his brother and Abba by Hop the bunny\'s hutch, three empty garden boxes in front', at: { x: 72, y: 16, w: 30 }, places: [[17, 83, 30, 22], [50, 83, 30, 22], [82, 83, 30, 22]], path: [[30, 62], [58, 62], 0] },
      pita:   { pic: '/pics/ws1-scene-pita.webp', piece: '/pics/ws1-piece-pita.webp', alt: 'Abba takes pitas out of the oven; two boys watch; three empty trays on the counter', at: { x: 86, y: 52, w: 22 }, places: [[18, 82, 30, 18], [50, 82, 30, 18], [82, 82, 30, 18]], path: [[4, 64], [40, 64], 0] },
      ship:   { pic: '/pics/ws1-scene-ship.webp', piece: '/pics/ws1-piece-ship.webp', alt: 'Two boys on a dock with three toy sailboats and a blank flag', at: { x: 53, y: 27, w: 24 }, places: [[28, 72, 22, 20], [50, 76, 22, 20], [73, 72, 22, 20]], path: [[6, 94], [94, 94], 0] },
      reads:  { pic: '/pics/ws1-scene-reads.webp', piece: '/pics/ws1-piece-reads.webp', alt: 'Abba reads to two boys in a big armchair; an empty chalkboard and empty shelves', at: { x: 42, y: 22, w: 40 }, places: [[82, 4, 34, 12, 1], [82, 31, 34, 12, 1], [82, 58, 34, 12, 1]], path: [[70, 76], [96, 76], 0] },
      snack:  { pic: '/pics/ws1-scene-snack.webp', piece: '/pics/ws1-piece-snack.webp', alt: 'Abba brings a snack plate to two boys at the table; three empty plates; a blank note on the fridge', at: { x: 87, y: 18, w: 22 }, places: [[21, 82, 26, 16], [50, 82, 26, 16], [79, 82, 26, 16]], path: [[60, 33], [70, 33], 0] },
      tooth:  { pic: '/pics/ws1-scene-tooth.webp', piece: '/pics/ws1-piece-tooth.webp', alt: 'Shmuli brushes his teeth by a big mirror; three cups on a shelf', at: { x: 66, y: 27, w: 40 }, places: [[52, 8, 14, 34, 1], [67, 8, 14, 34, 1], [82, 8, 14, 34, 1]], path: [[40, 90], [96, 90], 0] },
      ding:   { pic: '/pics/ws1-scene-ding.webp', piece: '/pics/ws1-piece-ding.webp', alt: 'Abba and two boys on a street of three houses with blank door plates and a blank sign', at: { x: 73, y: 70, w: 36 }, places: [[26, 33, 19, 32], [57, 33, 19, 32], [88, 33, 19, 32]], path: [[10, 11], [96, 11], 0] },
      cake:   { pic: '/pics/ws1-scene-cake.webp', piece: '/pics/ws1-piece-cake.webp', alt: 'Abba shows two boys three empty cake stands in the bakery; a blank round board on the wall', at: { x: 51, y: 25, w: 22 }, places: [[22, 63, 26, 16], [50, 63, 26, 16], [79, 63, 26, 16]], path: [[30, 88], [90, 88], 0] },
      sukkah: { pic: '/pics/ws1-scene-sukkah.webp', piece: '/pics/ws1-piece-sukkah.webp', alt: 'Abba and two boys in the sukkah; a blank board at the front and three blank hanging boards', at: { x: 50, y: 19, w: 50 }, places: [[34, 43, 17, 14], [52, 43, 17, 14], [71, 43, 17, 14]], path: [[22, 6], [78, 6], 0] },
      snow:   { pic: '/pics/ws1-scene-snow.webp', piece: '/pics/ws1-piece-snow.webp', alt: 'Two boys in a snowy yard with a blank sign and three empty sleds', at: { x: 73, y: 24, w: 40 }, places: [[19, 78, 28, 16], [52, 78, 28, 16], [83, 78, 28, 16]], path: [[4, 62], [44, 62], 0] },
      barn:   { pic: '/pics/ws1-scene-barn.webp', piece: '/pics/ws1-piece-barn.webp', alt: 'A farmer and two boys at a red barn with a blank board and three empty stalls', at: { x: 62, y: 29, w: 40 }, places: [[43, 56, 19, 26], [62, 56, 19, 26], [81, 56, 19, 26]], path: [[44, 80], [96, 80], 0] }
    };
    var SCN = null, W = WORLDS[C.scene];
    if (C.scene && !W) throw new Error('L1U ' + C.id + ': no world ' + C.scene);
    if (W) SCN = { pic: W.pic, alt: W.alt, at: W.at,
      places: W.places.map(function (q) { return { x: q[0], y: q[1], w: q[2], h: q[3], top: !!q[4] }; }),
      grows: { pieces: [W.piece], size: 6, n: 10, path: W.path } };
    var onScene = function (it) { if (!SCN || !it) return it;
      if (it.kind === 'spell') { it.at = SCN.at; it.act = true; }
      if (it.kind === 'sort') it.places = it.bins.length === 2 ? [SCN.places[0], SCN.places[2]] : SCN.places.slice(0, it.bins.length);
      return it; };
    var spellW0 = spellW, spellSent0 = spellSent, sound0 = sound, picSort0 = picSort;
    spellW = function () { return onScene(spellW0.apply(null, arguments)); };
    spellSent = function () { return onScene(spellSent0.apply(null, arguments)); };
    sound = function () { return onScene(sound0.apply(null, arguments)); };
    picSort = function () { return onScene(picSort0.apply(null, arguments)); };
    if (P) { var soundU0 = soundU; soundU = function () { return onScene(soundU0.apply(null, arguments)); }; }
    var LEVELS = [
      { name: 'Level 1: hear it', n: 4, gen: function (k) { return [picSort(4), mid(), P ? mid() : sound(pick(WORDS), k % 2 ? 2 : 0), rhyme()][k] || mid();   /* P: mid() mixes in other words, so the answer is not always today's team (MISTAKES M3d) */ } },
      { name: 'Level 2: spell it', n: 4, gen: function () { return spellW(pick(WORDS)); } },
      { name: 'Level 3: read it', n: 4, gen: function (k) { return k % 2 ? spellSent(pick(Object.keys(SENT))) : readPic(pick(READ)); } }
    ];
    var checkSet = function () { var w = shuffle(WORDS);
      return [spellW(w[0], 'Spell it.', false), spellW(w[1], 'Spell it.', false), mid(), readPic(pick(READ)), spellW(w[3], 'Spell it.', false), rhyme()]; };

    /* for the answer-key check (v2/app/g1-words/check-keys.js): every item maker, so a script can draw each one many times */
    window.__L1 = { OTHER: OTHER, SAFE: SAFEU, seg: seg, P: P, twins: twins, soundU: P ? soundU : null, picSort: picSort, sound: sound, rhyme: rhyme, readPic: readPic, spellW: spellW, spellSent: spellSent, findSound: findSound, checkSet: checkSet, LEVELS: LEVELS, READ: READ, PIC: PIC, VOW: VOW, RIME: RIME, cfg: C };
    /* --- the screens --- */
    var S = [];
    S.push({ id: 'hook', sec: 'warm', label: C.hook.label, run: function (sc) {
      /* rule 14: the story lines, then the teaching point in its own box; rule 11 (WS-G1-RULES review): the box shows only the key word split into its sounds,
         the part taught today marked (and the vowel's key picture in Units 1-5); the voice says the point (hook.point), so he reads no word not yet taught */
      var pt = C.hook.point || [], ky = C.hook.key;
      var pointBox = function () { if (!ky) return ''; var kp = !P && V && VOW[V] && PIC[VOW[V].key] ? '<img class="l1pk" src="' + PIC[VOW[V].key] + '" alt="">' : '';
        return '<div class="l1kw">' + ky.parts.map(function (p, k) { return ky.at.indexOf(k) >= 0 ? '<u>' + p + '</u>' : '<span>' + p + '</span>'; }).join('<i>·</i>') + kp + '</div>'; };
      PV.show(sc, STAGE.say(C.hook.title) + '<div class="scene"><img src="' + C.hook.pic + '" alt="' + C.hook.alt + '"><div class="side">' + C.hook.lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') +
        (pt.length ? '<div class="l1point"><span class="l1pl">The point</span>' + pointBox() + '</div>' : '') + '</div></div>');
      var sb = document.querySelector('.st-say'), all = [C.hook.title].concat(C.hook.lines, pt).join(' ');
      if (sb) { sb.dataset.say = all.replace(/<[^>]+>/g, ''); setTimeout(function () { STAGE.speak(all); }, 260); }
      PV.next('Let\'s see');
    } });
    S.push({ id: 'hookb', sec: 'warm', label: C.hook.label, run: function (sc) { PV.ask(sc, findSound(), 'learn', PV.go); } });
    (C.warm || []).forEach(function (p, i) { S.push({ id: 'review' + (i + 1), sec: 'warm', label: 'Warm-up', run: function (sc) {
      var it = Array.isArray(p) ? spellW(p[0], 'Warm-up! Spell it.') : sound(p.w, p.pos);
      if (Array.isArray(p)) it.hear = p[0] + '. ' + p[1] + ' ' + p[0] + '.'; else it.say = 'Warm-up! ' + it.say;
      PV.ask(sc, it, 'learn', PV.go); } }); });
    var boxes = function (sc, t) {
      var k = 0;
      PV.show(sc, STAGE.say(t.title) + (t.pic ? '<div class="wspic"><img src="' + t.pic + '" alt=""></div>' : '') + '<div class="spboxes" id="tb">' + t.parts.map(function () { return '<span class="spbox"></span>'; }).join('') + '</div><ul class="steps">' + t.notes.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>');
      var more = function () { var bx = PV.$$('#tb .spbox'); if (bx[k]) { bx[k].textContent = t.parts[k]; bx[k].classList.add('on'); } k++;
        var li = PV.$$('.steps li')[k - 1]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
        if (k < t.notes.length) PV.next('Show me', more); else { PV.fb('ok', t.end, false); PV.next(); } };
      PV.next('Show me', more);
    };
    var teachOf = function (t) { if (t.parts) return t; var w = t.w;
      return { label: t.label || w, title: 'Watch me spell <em>' + w + '</em>.', pic: PIC[w] ? src(w) : '', parts: w.split(''),
        notes: ['First sound: <b>' + w[0] + '</b>.', 'Middle sound: <b>' + w[1] + '</b>. ' + (t.note || NAMES[w[1]] + '.'), 'Last sound: <b>' + w[2] + '</b>.'], end: slow(w) + '. <b>' + w + '</b>!' }; };
    C.teach.forEach(function (t, i) { var T = teachOf(t); if (!i && !t.parts && !P) T.end += ' <b>' + V + '</b> is a vowel. The vowels are a, e, i, o, u.'; S.push({ id: 'teach' + (i + 1), sec: 'learn', label: 'Learn: ' + (T.label || ''), run: function (sc) { boxes(sc, T); } }); });
    S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = [P ? (P.ls ? 'Does the vowel say its name?' : 'Say it slowly. Listen where the gap is.') : 'Say it slowly. Listen to the middle.', false]; PV.ask(sc, P ? soundU(pick(P.other)) : sound(pick(OTHER), 1), 'learn', PV.go); } });   /* Together: a word with another vowel, so he listens, not guesses today's */
    S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = [C.who.hint, true]; PV.ask(sc, C.who, 'learn', PV.go); } });
    S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Say it slowly. One letter for each sound.', true]; PV.ask(sc, spellW(C.we3 || pick(WORDS)), 'learn', PV.go); } });
    S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Rhymes end the same.', true]; PV.ask(sc, rhyme(), 'learn', PV.go); } });
    /* A SHORT TRY (TEACH-PRACTICE-DEEPEN.md 1): with a scene and its Snowline level there, about 6 acts instead of the 12-step ladder */
    var TRY = [{ name: 'Try it', n: 6, gen: function (k) { return [picSort(4), spellW(pick(WORDS)), mid(), spellSent(pick(Object.keys(SENT))), spellW(pick(WORDS)), picSort(4)][k]; } }];
    var SHORT = function () { var h = PV.half && PV.half(); return !!(SCN && h && h.ready); };
    S.push({ id: 'practice', sec: 'practice', label: SCN ? 'Try it' : 'Practice', run: function (sc) { PV.ladder(sc, SHORT() ? TRY : LEVELS, PV.go); } });
    /* THE BIG MOMENT: the word chain. One sound changes each time; a wrong word shows what he made and which sound changed. */
    S.push({ id: 'big', sec: 'build', label: 'Word chain', run: function (sc) {
      var ch = C.chain, i = 1, made = [ch[0]]; PV.log.product = [];
      var row = function () { return '<div class="chain">' + made.map(function (w) { return '<span>' + w + '</span>'; }).join('→') + '→<span>?</span></div>'; };
      var one = function () { if (i >= ch.length) { PV.go(); return; }
        var w = ch[i], p = ch[i - 1], d = udiff(p, w);
        var it = spellW(w, (d.u ? (d.u === 'e' ? (d.add ? 'Add magic e.' : 'Take away the e.') : d.add ? 'Add one sound.' : 'Take away one sound.') : 'Change one sound.') + ' Spell the new word.');
        it.hear = 'Now change ' + p + ' to ' + w + '. ' + w + '.'; it.chain = true;
        it.show = row() + (PIC[w] ? big(w) : '');
        it.why = p + ' → ' + w + ': ' + (d.u ? (d.add ? 'add <b>' + d.u + '</b>' : 'take away <b>' + d.u + '</b>') + (d.u === 'e' && C.eNote ? '. ' + (d.add ? C.eNote[0] : C.eNote[1]) : '') + '.' :
          'only the ' + posName(d.at, d.n) + ' sound changes, <b>' + d.from + '</b> to <b>' + d.to + '</b>.'); it.pay = p + ' → ' + w + '!';
        PV.ask(sc, it, 'learn', function () { made.push(w); PV.log.product.push({ from: p, to: w }); i++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#b5651d">Step ' + i + ' of ' + (ch.length - 1) + '</p>' }); };
      one();
    } });
    S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
      /* rule 11: the choices are the word he wrote with one spot marked (a letter, or a gap where a letter is missing), so he reads no new words; marks[0] is right */
      var o = C.oops, bad = (o.wrote.match(/<b>([a-z]+)<\/b>/) || [])[1] || '', GAP = '<i class="l1gp">?</i>';
      var mk = function (m) { return '<span class="l1ox">' + bad.split('').map(function (c, k) { return (m.gap === k ? GAP : '') + (m.at === k ? '<u>' + c + '</u>' : c); }).join('') + (m.gap === bad.length ? GAP : '') + '</span>'; };
      var po = shuffle((o.marks ? o.marks.map(mk) : o.opts).map(function (x, j) { return [x, j]; }));
      PV.ask(sc, { kind: 'pick', say: o.say, show: '<div class="story"><img src="' + o.pic + '" alt="' + o.alt + '"><div><p>' + o.wrote + '</p></div></div>',
        opts: po.map(function (x) { return x[0]; }), right: po.map(function (x) { return x[1]; }).indexOf(o.marks ? 0 : o.right), n: o.w, why: o.why, pay: o.pay }, 'learn', function () {
        PV.ask(sc, spellW(o.w, 'Fix it. Spell it right.'), 'learn', PV.go);
      });
    } });
    S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
      var items = (C.review || []).map(function (p) { if (!Array.isArray(p)) return sound(p.w, p.pos); var it = spellW(p[0], 'Spell it.'); it.hear = p[0] + '. ' + p[1] + ' ' + p[0] + '.'; return it; });
      (C.heart || []).forEach(function (p) { var it = spellW(p[0], 'A word to know by heart.'); it.hear = p[0] + '. ' + p[1] + ' ' + p[0] + '.';
        it.why = '<b>' + p[0] + '</b> does not sound the way it looks. Learn it by heart.'; items.push(it); });
      items.push(readPic(pick(READ))); items.push(picSort(4));
      var i = 0, one = function () { if (i >= items.length) { PV.go(); return; } PV.ask(sc, items[i], 'learn', function () { i++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#2c6aad">Mixed review · ' + (i + 1) + ' of ' + items.length + '</p>' }); };
      one();
    } });
    var stars = 1;
    S.push({ id: 'check', sec: 'check', label: 'Spelling test', run: function (sc) {
      PV.show(sc, STAGE.say('Now your <em>word test</em>. No hints.') + '<p style="font-size:22px">6 questions. Get 5 right to pass. Tap Hear it to hear a word again.</p>');
      PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
    } });
    S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
      var pr = PV.log.product, made = pr.length ? [pr[0].from].concat(pr.map(function (x) { return x.to; })) : C.chain;
      PV.show(sc, STAGE.say(C.done.say) + '<div class="donepic"><img src="' + C.done.pic + '" alt="' + C.done.alt + '"><div>' + STAGE.finish(stars) + '</div></div>' +
        '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your word chain</b></p><div class="chain">' + made.map(function (w) { return '<span>' + w + '</span>'; }).join('→') + '</div>' +
        '<div class="home"><b>At home:</b> ' + C.done.home + '</div>');
      window.__pv.done = true;
    } });
    /* TEACH IT AGAIN, ANOTHER WAY (F3): cfg.reteach, else: three of today's words, each big with its picture, said sound by sound
       (instead of the sound boxes), then he writes a new one himself */
    var reteach = C.reteach || function (sc, back) {
      var ws = shuffle(WORDS).slice(0, 3), k = 0;
      var one = function () {
        if (k >= ws.length) { back(); return; }
        var w = ws[k];
        PV.show(sc, STAGE.say('Look and listen.') + '<div class="l1re">' + (PIC[w] ? big(w) : '') + '<p class="l1big">' + w.split('').map(function (c) { return /[aeiou]/.test(c) ? '<mark>' + c + '</mark>' : c; }).join('') + '</p></div>');
        setTimeout(function () { STAGE.speak(w + '. ' + slowW(w) + '. ' + w + '.'); }, 300);
        PV.next('Now you', function () { var o = spellW(pick(WORDS.filter(function (x) { return x !== w; })) || w, 'Spell it.'); PV.nextHint = ['Say it slowly, like ' + w + '.', true]; PV.ask(sc, o, 'learn', function () { k++; one(); }); });
      };
      PV.show(sc, STAGE.say('Let\'s <em>look at it again</em>.')); PV.next('Show me', one);
    };
    if (!document.getElementById('l1re-css')) { var rs = document.createElement('style'); rs.id = 'l1re-css'; rs.textContent = '.l1re{display:flex;gap:18px;align-items:center;justify-content:center;flex-wrap:wrap}.l1big{font-size:80px;font-weight:900;letter-spacing:6px;margin:8px 0;color:#2c3e66}.l1big mark{background:#ffe27a;color:#b5321b;border-radius:10px;padding:0 6px}'; document.head.appendChild(rs); }
    window.addEventListener('DOMContentLoaded', function () { PV.run({ id: C.id, skill: C.skill, builds: C.builds, game: C.game, grower: C.grower || { label: 'Word wall', slots: 40 }, screens: S, scene: SCN || undefined, reteach: reteach,
      photos: C.photos || [[C.hook.pic, C.hook.alt]] }); });
  };
})();
