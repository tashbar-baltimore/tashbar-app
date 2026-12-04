/* MIDBAR DASH (HoS 2026-11-30; docs/games/midbar-dash.md): the Kriah running game in its own folder (web/games/midbar-dash/), opened by
   src/MidbarDash.html from the Game Pavilion (src/ShCity.html). Made-up boys only; no real names or codes.
   module.exports()      the content and the learning engine, in Node (no browser):
     - every item has its LK.KRI step and a checked source; a level uses only items whose step it has reached; levels follow the app's order
     - no listening gate ever pairs two sound-twins (thousands of simulated gates, every world, every kind, Focus Mode); the HoS's pairs really are twins
     - no item contains the Divine Name; every hook, look-alike line and English line is 12 words or fewer
     - a new item is met before its first gate and that gate is errorless; at most 3 new items a run; spacing moves an item forward after a right
       answer and back after a miss; 2 misses bring a hint (the right lane glows) and then a re-teach; never 3 misses in a row on one item;
       the next level stays locked until 2 stars; Focus Mode has 2 choices, no Gold Rush, and no time pressure; saved progress under 4,000 characters
     - evidence uses KRI.DASH.* ids and nothing writes LK.KRI.*; the frame is sealed (sandbox="allow-scripts" only); one AudioContext, no <audio> per sound;
       nothing is loaded from an outside link; the add-on is registered in Photos.js and Speed.js; the recorded-clip switch matches in both files
   module.exports.page() the real boy page (with the game files served the way web/build.js publishes them):
     - the tile: never for K-1; "Opens when your work is done" until his work is done; shown for grade 2+ with his level
     - the window: sealed frame, ready within 8 s, kit buttons only; X, Escape, leaving the Pavilion and class time each remove it completely
     - the bridge: evidence rows KRI.DASH.* (a forged LK.KRI.* id and a message from anywhere but the frame are ignored), progress saved (over 4,000 refused),
       English lines answered, nothing left running after Close */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), GAME = path.join(ROOT, 'web', 'games', 'midbar-dash');
function words(s) { return String(s).trim().split(/\s+/).filter(Boolean).length; }
function fresh(file) { delete require.cache[require.resolve(file)]; return require(file); }

module.exports = function () {
  const fails = [], oks = [], bad = m => fails.push('Midbar Dash: ' + m);
  let D, LE; try { D = fresh(path.join(GAME, 'data.js')); global.MD_DATA = D; LE = fresh(path.join(GAME, 'learn.js')); } catch (e) { return { fails: ['Midbar Dash: data.js or learn.js did not load: ' + e.message], oks }; }
  const items = D.order.map(id => D.items[id]);
  /* ---- the content ---- */
  items.forEach(it => { if (D.steps.indexOf(it.step) < 0) bad(it.id + ' has no LK.KRI step'); if (!it.checked) bad(it.id + ' has no checked source'); if (words(it.hook) > 12) bad(it.id + ' hook is ' + words(it.hook) + ' words'); });
  D.looks.forEach(g => { if (words(g.tell) > 12) bad('look-alike line is ' + words(g.tell) + ' words: ' + g.tell); g.ids.forEach(i => { if (!D.items[i]) bad('look-alike names unknown item ' + i); }); });
  let lastStep = {};
  D.worlds.forEach(w => w.levels.forEach(lv => { lv.items.forEach(i => { if (!D.items[i]) bad(lv.id + ' names unknown item ' + i); else if (!LE.reachable(lv.id, i)) bad(lv.id + ' uses ' + i + ' before its step is taught'); });
    if (!lv.review) { const k = D.steps.indexOf(lv.step); if (lastStep[w.id] != null && k < lastStep[w.id]) bad(lv.id + ' is out of the LK.KRI order'); lastStep[w.id] = k; } }));
  D.twinsNamed.forEach(p => { const a = D.items[p[0]], b = D.items[p[1]]; if (!a || !b) return bad('twin pair names an unknown item ' + p); const same = a.kind === 'nek' ? a.vg === b.vg : a.snd === b.snd; if (!same || !D.twins(p[0], p[1])) bad(p.join('/') + ' should be sound-twins'); });
  const DIVINE = [/י[֑-ׇ]*ה[֑-ׇ]*ו[֑-ׇ]*ה/, /א[֑-ׇ]*ל[֑-ׇ]*ה[֑-ׇ]*י[֑-ׇ]*ם/, /ש[֑-ׇ]*ד[֑-ׇ]*י(?![א-ת])/];
  const gameText = ['data.js', 'learn.js', 'look.js', 'game.js', 'index.html'].map(f => fs.readFileSync(path.join(GAME, f), 'utf8')).join('\n') + fs.readFileSync(path.join(ROOT, 'src', 'MidbarDash.html'), 'utf8');
  if (DIVINE.some(re => re.test(gameText))) bad('the Divine Name appears in the game'); items.forEach(it => { if (DIVINE.some(re => re.test(it.he || ''))) bad(it.id + ' contains the Divine Name'); });
  /* ---- the English lines (T in game.js) ---- */
  const g = fs.readFileSync(path.join(GAME, 'game.js'), 'utf8'), tm = /var T = (\{[\s\S]*?\n  \});/.exec(g);
  if (!tm) bad('the English lines (var T) are missing'); else { const T = vm.runInNewContext('(' + tm[1] + ')'); Object.keys(T).forEach(k => { if (words(T[k]) > 12) bad('line ' + k + ' is ' + words(T[k]) + ' words'); }); oks.push('Midbar Dash: ' + Object.keys(T).length + ' English lines, ' + items.length + ' hooks and ' + D.looks.length + ' look-alike lines, each 12 words or fewer'); }
  /* ---- the learning engine, played by made-up boys ---- */
  const T0 = Date.UTC(2026, 11, 1, 14), DAY = LE.DAY; let reteaches = 0, gates = 0, unfair = 0, notMet = 0, notErrorless = 0, tooNew = 0, triple = 0, three = 0, hintMiss = 0, reteachMiss = 0, focusBad = 0;
  function boy(seed, missRate, days, focus, mastered) { const R = LE.rng(seed), P = LE.fresh(); let now = T0;
    if (mastered) { const pl = new LE.Place(P, mastered, { R }); let x; while ((x = pl.next())) { gates++; if (!LE.fair(x.gate)) unfair++; pl.answer(x.gate, R() > missRate); } pl.finish(); }
    for (let d = 0; d < days; d++) { for (let r = 0; r < 2; r++) { const lid = LE.current(P), run = new LE.Run(P, lid, now, { R, focus });
      if (run.plan.meet.length > 3) tooNew++; const metNow = {}; run.plan.meet.forEach(i => { LE.meet(P, i, now); metNow[i] = 1; });
      if (focus && run.plan.queue.some(q => q.phase === 'gold')) focusBad++;
      let x, kinds = [], miss = {}, after2 = {}, firstGate = {}, n = 0;
      while ((x = run.next(now)) && n < 200) { n++;
        if (x.reteach) { reteaches++; if (after2[x.reteach] !== 'hinted') reteachMiss++; after2[x.reteach] = 'reteach'; continue; }
        const G = x.gate; gates++; if (!LE.fair(G)) unfair++; if (!LE.met(P, G.item)) notMet++;
        if (focus && !G.parts && G.choices.length !== 2) focusBad++;
        if (metNow[G.item] && !firstGate[G.item]) { firstGate[G.item] = 1; if (focus ? !G.glow : (G.glow && !G.hint)) notErrorless++; }   /* HoS 2026-12-01 "already lit up": a regular run gives no free answers; Calm run guides a first meeting */
        kinds.push(G.kind); if (G.kind !== 'rule' && G.kind !== 'mean' && kinds.length >= 3 && kinds.slice(-3).every(k => k === G.kind) && LE.gate(P, run.lid, G.item, G.step, { kind: G.kind === 'name' ? 'hear' : 'name' }).choices.length >= 2) { triple++; if (process.env.MDDBG) console.log('TRIPLE', G.kind, run.lid, G.item, 'step', G.step, 'hint', G.hint, 'glow', G.glow, 'phase', G.phase, 'focus', focus); }   /* Worlds 4-5: rule and meaning gates may come in a row when nothing else is waiting (they swap with another kind when one is); each asks a different lesson question */
        let ok = R() > missRate, helped = false; if (G.magnet && !ok) { helped = true; ok = true; }
        if (after2[G.item] === 2) { if (!G.glow) hintMiss++; after2[G.item] = 'hinted'; }
        run.answer(G, ok, now, helped && !ok ? false : helped);
        if (!ok) { miss[G.item] = (miss[G.item] || 0) + 1; if (miss[G.item] >= 3) three++; if (miss[G.item] === 2) after2[G.item] = 2; } else miss[G.item] = 0; }
      run.finish(now); now += 20 * 60000; } now += DAY; }
    return P; }
  for (let s = 1; s <= 24; s++) boy(s, [0, 0.15, 0.4, 0.7][s % 4], 6, s % 3 === 0, s % 5 === 0 ? ['LK.KRI.L01.05.c'] : s % 7 === 0 ? ['LK.KRI.L01.08.a'] : null);
  for (let s = 25; s <= 32; s++) boy(s, [0, 0.15, 0.4, 0.7][s % 4], 6, s % 3 === 0, ['LK.KRI.L02.04.a']);   /* World 3: boys who know all the nekudos, placed at Blending Bridge */
  for (let s = 33; s <= 40; s++) boy(s, [0, 0.15, 0.4, 0.7][s % 4], 6, s % 3 === 0, ['LK.KRI.L02.06.a']);   /* World 4: boys who can blend words, placed at Tricky Dunes */
  for (let s = 49; s <= 54; s++) boy(s, [0, 0.15, 0.4, 0.7][s % 4], 6, s % 3 === 0, ['LK.KRI.L03.10.a']);   /* World 6: boys who read tefillah phrases, placed at Chumash Camp */
  for (let s = 41; s <= 48; s++) boy(s, [0, 0.15, 0.4, 0.7][s % 4], 6, s % 3 === 0, ['LK.KRI.L03.06.a']);   /* World 5: boys who read tricky spots, placed at Siddur Springs */
  { const voice = items.filter(x => x.kind === 'phrase' && /^(a small breath|keep going, no stop|stop at the end)$/.test(x.mean)); if (voice.length) bad('a reading-mark match is used as a meaning: ' + voice.map(x => x.id).join(', ')); }
  if (unfair) bad(unfair + ' of ' + gates + ' gates were unfair (sound-twins together, a repeat, or not exactly one right answer)'); else oks.push('Midbar Dash: ' + gates + ' gates by 54 made-up boys (strong, struggling, Focus Mode, placed in Worlds 2 to 6): no two sound-twins ever share a gate, one right answer each');
  if (notMet) bad(notMet + ' gates tested an item he had not met'); if (notErrorless) bad(notErrorless + ' first gates had the wrong help (regular run: on his own, no glow; Calm run: guided)'); if (tooNew) bad(tooNew + ' runs brought more than 3 new items');
  if (triple) bad(triple + ' times the same gate kind came 3 times in a row'); if (three) bad(three + ' times a boy missed the same item 3 times in a row'); if (hintMiss) bad(hintMiss + ' times 2 misses were not followed by a hint (glow)'); if (reteachMiss) bad(reteachMiss + ' re-teaches came without 2 misses first');
  if (!reteaches) bad('no re-teach ever happened after 2 misses'); if (focusBad) bad('Focus Mode: a gate without exactly 2 choices or a Gold Rush (' + focusBad + ')');
  if (!notMet && !notErrorless && !tooNew && !triple && !three && !hintMiss && !focusBad) oks.push('Midbar Dash: every new item met before its first gate (on his own in a regular run, guided in Calm run), at most 3 new a run, no kind 3 times in a row, 2 misses bring a hint then a re-teach, never 3 misses in a row, Focus Mode 2 choices and no Gold Rush');
  { /* every Builder gate: fair, and its right pieces make exactly the syllable (מוֹ from מ + וֹ) */ let bb = 0, nb = 0;
    D.worlds.forEach(w => w.levels.forEach(lv => lv.items.filter(i => D.items[i].kind === 'syl' || (D.items[i].kind === 'word' && D.items[i].tiles)).forEach(i => { for (let s = 1; s < 6; s++) { const G = LE.gate(LE.fresh(), lv.id, i, 5, { R: LE.rng(s), kind: 'build' }); if (G.kind !== 'build') continue; nb++;
      const made = G.parts.map(p => p.choices.filter(c => c.right)[0].he.replace('\u25CC', '')).join(''); if (!LE.fair(G) || made.normalize('NFC') !== D.items[i].he.normalize('NFC')) bb++; } })));
    if (bb || !nb) bad(bb + ' Builder gates were unfair or built the wrong shape (' + nb + ' built)'); else oks.push('Midbar Dash: ' + nb + ' Builder gates (syllables and World 3 words): fair, and the pieces always make the exact syllable or word'); }
  { /* spacing and stars */ const P = LE.fresh(), t = T0; LE.meet(P, 'alef', t); LE.right(P, 'alef', t); const a = LE.st(P, 'alef');
    LE.right(P, 'alef', t + 60000); const b = LE.st(P, 'alef'); LE.right(P, 'alef', t + 120000); const c = LE.st(P, 'alef'); LE.right(P, 'alef', t + DAY); const d = LE.st(P, 'alef'); LE.wrong(P, 'alef', t + DAY); const e = LE.st(P, 'alef');
    if (!(a.s === 1 && a.due === LE.minOf(t + 10 * 60000))) bad('spacing: first right answer should come back in 10 minutes'); if (!(b.s === 2 && b.due === LE.minOf(t + 60000 + DAY))) bad('spacing: second right answer should come back in 1 day');
    if (c.s !== 2) bad('spacing: strength 3 needs a right answer on a second day'); if (d.s !== 3 || d.due !== LE.minOf(t + 4 * DAY)) bad('spacing: a right answer the next day should reach strength 3 and come back in 3 days'); if (!(e.s === 2 && e.due <= LE.minOf(t + DAY))) bad('spacing: a miss should drop the item one step back and bring it back now');
    else oks.push('Midbar Dash: spacing 10 minutes, 1 day, 3 days; strength 3 only on a second day; a miss drops it back');
    const Q = LE.fresh(); if (LE.open(Q, 'W1.2')) bad('W1.2 is open before W1.1 has 2 stars'); D.level('W1.1').items.forEach(i => { LE.meet(Q, i, t); LE.right(Q, i, t); LE.right(Q, i, t); LE.right(Q, i, t + DAY); });
    if (LE.stars(Q, 'W1.1') < 2 || !LE.open(Q, 'W1.2')) bad('W1.2 should open when W1.1 has 2 stars'); else oks.push('Midbar Dash: the next level stays locked until 2 stars (knowing, not speed)'); }
  { /* saving: under 4,000 characters, the struggling items kept */ const P = LE.fresh(); D.order.forEach((i, k) => { P.it[i] = [k % 3 === 0 ? 1 : 5, 99999 + k, 300 + k, k % 3 === 0 ? 4 : 0, 1]; }); for (let k = 0; k < 400; k++) P.it['x' + k] = [5, 1, 1, 0, 1];
    D.order.forEach(i => { P.lv['L' + i] = 3; }); const s = LE.pack(P), j = JSON.stringify(s), back = LE.load(JSON.parse(j)); const kept = D.order.filter((i, k) => k % 3 === 0).every(i => back.it[i] && back.it[i][0] === 1 && back.it[i][3] === 4) && D.order.every(i => LE.met(back, i));
    if (j.length > 4000 || !kept) bad('saved progress must stay under 4,000 characters and keep every struggling item (got ' + j.length + ', kept ' + kept + ')'); else oks.push('Midbar Dash: saved progress packed to ' + j.length + ' characters (9 per sound; strong levels folded), every sound still met, struggling items kept whole'); }
  { /* audit 2026-12-01: a strong boy whose save is packed after every run keeps his progress, walks forward through every level in order
       (reviews included) and meets the Great Gates; packing never forgets a sound he has met */
    const R = LE.rng(5); let P = LE.fresh(); P.pl = 1; let t = Date.UTC(2026, 11, 1, 15), boss = 0, back = 0, prev = -1, maxLen = 0, lost = 0; const order = LE.allLevels().map(l => l.id);
    for (let d = 0; d < 70; d++) { for (let r = 0; r < 3; r++) { const lid = LE.current(P), ix = order.indexOf(lid), allDone = order.every(l => LE.done(P, l)); if (ix < prev && !allDone) back++; prev = Math.max(prev, ix);   /* after the finale Play goes to reviews by design */
      const run = new LE.Run(P, lid, t, { R }); run.plan.meet.forEach(i => LE.meet(P, i, t)); let x, n = 0;
      while ((x = run.next(t)) && n < 80) { if (x.reteach) continue; const G = x.gate; n++; if (G.phase === 'boss') boss++; run.answer(G, G.glow ? true : R() < 0.95, t, false); t += 8000; }
      run.finish(t); const metB = D.order.filter(i => LE.met(P, i)).length; const j = JSON.stringify(LE.pack(P)); maxLen = Math.max(maxLen, j.length); P = LE.load(JSON.parse(j));
      if (D.order.filter(i => LE.met(P, i)).length < metB) lost++; t += 20 * 60000; } t += 86400000 - 60 * 60000; }
    const far = order.indexOf(LE.current(P));
    if (lost || back || !boss || (far < order.indexOf('W5.1') && !order.every(l => LE.done(P, l))) || maxLen > 4000) bad('a strong boy with packed saves: lost ' + lost + ' times, sent back ' + back + ' times, ' + boss + ' Great Gate gates, reached ' + LE.current(P) + ', biggest save ' + maxLen);
    else oks.push('Midbar Dash: a strong boy, save packed after every run for 70 days: never forgets a sound, never sent back, ' + boss + ' Great Gate gates, reached ' + LE.current(P) + ', save at most ' + maxLen + ' characters'); }
  { /* THE DAILY GATE (HoS 2026-12-01): 12 gates from sounds he has met, no new ones, fair; a streak that grows day by day and starts again after a missed day */
    const R = LE.rng(9); let P = LE.fresh(); P.pl = 1; let t = Date.UTC(2026, 11, 1, 15);
    for (let r = 0; r < 12; r++) { const lid = LE.current(P), run = new LE.Run(P, lid, t, { R }); run.plan.meet.forEach(i => LE.meet(P, i, t)); let x, n = 0; while ((x = run.next(t)) && n < 60) { if (x.reteach) continue; n++; run.answer(x.gate, true, t, false); t += 8000; } run.finish(t); t += 3 * 3600000; }
    const lid = LE.current(P), bad1 = [], streaks = [];
    for (const dd of [0, 1, 2, 4]) { const tt = t + dd * LE.DAY, run = new LE.Run(P, lid, tt, { R, daily: true }); let x, n = 0, gs = 0;
      if (run.plan.meet.length) bad1.push('meets new sounds'); while ((x = run.next(tt)) && n < 60) { if (x.reteach) continue; n++; const G = x.gate; gs++; if (!LE.met(P, G.item)) bad1.push('unmet ' + G.item); if (!LE.fair(G)) bad1.push('unfair'); if (G.glow) bad1.push('lit up'); run.answer(G, true, tt, false); }
      if (gs < 10) bad1.push(gs + ' gates'); streaks.push(run.finish(tt).streak); }
    if (bad1.length || streaks.join() !== '1,2,3,1') bad('the Daily Gate: ' + bad1.slice(0, 4).join('; ') + ' streaks ' + streaks.join());
    else oks.push('Midbar Dash: the Daily Gate gives 10-12 fair gates from sounds he has met, no new ones, no glow; its streak grows 1, 2, 3 and starts again after a missed day'); }
  { /* THE FIX-IT TENT (HoS 2026-12-01: boys who struggle): a boy who keeps reading Beis as Kaf (and two more) gets those sounds re-taught,
       drilled against the very one he mixes each up with, 2 choices first, help after ONE miss; 3 right in a row fixes a sound */
    const R = LE.rng(4); let P = LE.fresh(); P.pl = 1; let t = Date.UTC(2026, 11, 1, 15); const ids = D.order.slice(0, 22);
    ids.forEach(i => LE.meet(P, i, t)); const lid = LE.current(P); P.cur = lid;
    const L = D.level(lid), sure = L ? L.items : ids; const tgt = ['beis', 'vav', 'ches'].filter(i => LE.reachable(LE.allLevels().slice(-1)[0].id, i));
    const run0 = new LE.Run(P, 'W1.11', t, { R }); tgt.forEach(i => { for (let k = 0; k < 3; k++) run0.answer({ item: i, kind: 'hear', step: 2, choices: [] }, false, t, false, i === 'beis' ? 'kaf' : i === 'vav' ? 'zayin' : 'hei'); });
    const fl = LE.fixList(P), bad2 = []; if (!tgt.every(i => fl.indexOf(i) >= 0)) bad2.push('fix list ' + fl.join());
    const run = new LE.Run(P, 'W1.11', t + 60000, { R, fix: true }); if (run.plan.meet.length !== fl.length) bad2.push('not re-taught first');
    let x, n = 0, pair = 0, two = 0, glowAfterOne = 0, miss1 = null;
    while ((x = run.next(t + 60000)) && n < 80) { if (x.reteach) continue; n++; const G = x.gate, cs = G.choices.map(c => c.id); if (!LE.fair(G)) bad2.push('unfair');
      if (G.item === 'beis' && cs.indexOf('kaf') >= 0) pair++; if (cs.length === 2) two++;
      if (miss1 === G.item && G.glow) glowAfterOne++; miss1 = null;
      const ok = !(n === 2); if (!ok) miss1 = G.item; run.answer(G, ok, t + 60000, false, ok ? null : cs.find(c => c !== G.item)); }
    const fin = run.finish(t + 600000);
    if (!pair) bad2.push('Beis never drilled beside Kaf'); if (!two) bad2.push('no 2-choice gates'); if (!glowAfterOne) bad2.push('no help after one miss'); if (!fin.fix || fin.fixed.length < 2) bad2.push('fixed ' + JSON.stringify(fin.fixed));
    if (bad2.length) bad('the Fix-It Tent: ' + bad2.slice(0, 4).join('; '));
    else oks.push('Midbar Dash: the Fix-It Tent re-teaches the sounds he keeps missing, drills each beside the one he mixes it up with (Beis beside Kaf), 2 choices first, help after one miss, and fixes a sound after 3 right in a row (' + fin.fixed.length + ' fixed)'); }
  { /* the Treasure Tent: what he bought and uses, and the light he spent, survive saving; light is never negative */
    const P = LE.fresh(); P.lt = 300; P.ls = 120; P.tb = 'c2,b3'; P.eq = { c: 'c2', b: 'b3' }; const back = LE.load(JSON.parse(JSON.stringify(LE.pack(P))));
    const ids = (D.treasures || []).map(t => t.id), costs = (D.treasures || []).every(t => t.cost > 0 && (t.kind === 'c' ? typeof t.col === 'number' : Array.isArray(t.cols) && t.cols.length === 5));
    if (back.ls !== 120 || back.tb !== 'c2,b3' || back.eq.c !== 'c2' || back.eq.b !== 'b3' || !costs || ids.length < 6) bad('the Treasure Tent: purchases did not survive saving, or a treasure is malformed');
    else oks.push('Midbar Dash: the Treasure Tent: ' + ids.length + ' treasures; what he bought, uses and spent survives saving'); }
  /* ---- the bridge, the frame and the files ---- */
  const br = fs.readFileSync(path.join(ROOT, 'src', 'MidbarDash.html'), 'utf8');
  if (/\/\//.test(br.replace(/<\/?script>/g, ''))) bad('src/MidbarDash.html must have no double slash (add-on rule)');
  const sb = /sandbox="([^"]*)"/.exec(br); if (!sb || sb[1] !== 'allow-scripts') bad('the game frame must be sealed: sandbox="allow-scripts" only (got ' + (sb && sb[1]) + ')');
  /* the game core (G-K3): every run is a round (gcStart, then gcSave with his answers); no evidence row or pay is made on the page */
  if (/pendingEv|KRI\.DASH/.test(br + g)) bad('the game must not write its own evidence rows (the game core records every answer: src/GameDash.js)');
  if (!/srvCall\('gcStart',tok\(\),s\.id,'dash'\)/.test(br) || !/srvCall\('gcSave'/.test(br) || !/post\(\{ t: 'run', lv: lid \}\)/.test(g) || !/t: 'ev', lv: RUN\.lid, d: e\.id, g: a\.g/.test(g)) bad('each run must be a game-core round: the frame posts run and ev (lv, d, g, ms, h); the door calls gcStart and gcSave');
  try { const lv = require(path.join(ROOT, 'tools', 'midbar-dash-levels.js')), cur = fs.readFileSync(lv.FILE, 'utf8'); if (lv.fresh() !== cur || lv.freshDoor() !== fs.readFileSync(lv.DOOR, 'utf8')) bad('src/GameDash.js or src/MidbarDash.html levels are stale: run node tools/midbar-dash-levels.js');
    const c = {}; vm.createContext(c); vm.runInContext(cur, c); const G = c.GC_GAMES.dash, ids = D.worlds.reduce((a, w) => a.concat(w.levels.map(l => l.id)), []);
    if (JSON.stringify(G.levels.map(l => l.id)) !== JSON.stringify(ids)) bad('the core levels are not the game\'s levels in its order');
    let last = -1; G.levels.forEach(l => { const k = D.steps.indexOf(l.skill); if (k < 0) bad(l.id + ' names no rung of the ladder'); if (k < last) bad(l.id + ' is out of ladder order'); last = Math.max(last, k);
      l.items().forEach(i => { if (D.steps.indexOf(D.items[i].step) > k) bad(l.id + ' asks ' + i + ', a later rung'); }); });
    D.worlds.forEach(w => w.levels.forEach(l => { l.items.forEach(i => { const it = D.items[i], want = it.kind === 'rule' ? 'b:' + it.bin : i; if (G.answer(l.id, i) !== want) bad('the server answer for ' + i + ' is ' + G.answer(l.id, i) + ', the game\'s is ' + want); if (G.levels.find(x => x.id === l.id).items().indexOf(i) < 0) bad(l.id + ': the server does not know item ' + i); }); }));
    if (G.answer('W1.1', 'nope') !== null) bad('the server answered an item that is not in the game');
    Object.keys(G.masters).forEach(sk => { if (!G.masters[sk].every(id => D.clipsReady[G.levels.find(l => l.id === id).ch])) bad('masters lists ' + sk + ' from a world that is not ready'); });
    D.worlds.filter(w => D.clipsReady[w.id]).forEach(w => w.levels.forEach(l => { const sk = G.levels.find(x => x.id === l.id).skill; if (!(G.masters[sk] || []).includes(l.id)) bad('ready world level ' + l.id + ' is missing from masters'); }));
    oks.push('Midbar Dash on the game core: ' + G.levels.length + ' levels, each named for its rung in ladder order, every item\'s server answer matches the game, masters only for ready worlds (' + Object.keys(G.masters).length + ' rungs)');
  } catch (e) { bad('the game core check crashed: ' + e.message); }
  const cb = /TL_DASH_CLIPS=(\{[^}]*\})/.exec(br), clipsB = cb ? vm.runInNewContext('(' + cb[1] + ')') : null;
  if (!clipsB || JSON.stringify(clipsB) !== JSON.stringify(D.clipsReady)) bad('TL_DASH_CLIPS in src/MidbarDash.html must match CLIPS_READY in data.js');
  { const sv = fs.readFileSync(path.join(ROOT, 'src', 'MidbarDashServer.js'), 'utf8'), w1 = !!(clipsB && clipsB.W1);
    const a = /var MD_DAY_READY = (true|false);/.exec(sv);
    if (!a || (a[1] === 'true') !== w1) bad('MD_DAY_READY (MidbarDashServer.js; ClassesBucket.js ycDashOk_ reads it) must equal TL_DASH_CLIPS.W1: a rebbe can put Midbar Dash on a boy\'s day only when a real boy can play it');
    else oks.push('Midbar Dash: a rebbe can add it to a boy\'s day only once World 1\'s recordings are in (now: ' + (w1 ? 'yes' : 'not yet') + ')');
    const g = fs.readFileSync(path.join(ROOT, 'web', 'games', 'midbar-dash', 'game.js'), 'utf8'), ht = /function howTo\([\s\S]*?(?=\n  (?:function |\/\*))/.exec(g);
    if (!ht || /say\(\s*c\.line/.test(ht[0])) bad('the How-to card must never speak its lesson line with the computer voice (it spells Hebrew sounds)');
    else oks.push('Midbar Dash: lesson lines (they spell Hebrew sounds) are shown, never spoken by the computer voice'); }
  /* the fun layer: light, best streaks and the trail are kept on his record (bad values dropped); trails open at rising light, the first at 0;
     never money: no T$ or amounts anywhere in the game */
  { const P = LE.load({ v: 1, lt: 75, bs: { 'W1.1': 9, 'NOPE': 4 }, tr: 'stars' });
    if (P.lt !== 75 || P.bs['W1.1'] !== 9 || P.bs.NOPE || P.tr !== 'stars') bad('light, best streaks or trail are not kept on his record');
    const tr = D.trails || []; if (!tr.length || tr[0].at !== 0 || tr.some((t, i) => i && t.at <= tr[i - 1].at)) bad('trails must open at rising light, the first at 0');
    if (D.worlds.length + (D.coming || []).length < 6) bad('the map must show the whole journey (6 worlds)');
    D.worlds.forEach(w => { if (!w.story || !w.story.length) bad(w.id + ' has no story lines'); (w.story || []).forEach(l => { if (words(l) > 12) bad(w.id + ' story line is ' + words(l) + ' words'); }); if (!w.levels.some(l => l.boss)) bad(w.id + ' has no Great Gate (boss) level'); });
    { const Pb = LE.fresh(); const lb = D.worlds[0].levels.find(l => l.boss); lb.items.forEach(i => { Pb.it[i] = [3, 0, 1, 0, 1]; }); const pb = LE.plan(Pb, lb.id, T0, { R: LE.rng(4) }), pf = LE.plan(Pb, lb.id, T0, { R: LE.rng(4), focus: true });
      if (pb.queue.filter(q => q.phase === 'boss').length !== 7 || pf.queue.some(q => q.phase === 'boss' || q.phase === 'gold')) bad('the Great Gate must be 7 seals, and never in Calm run'); }
    oks.push('Midbar Dash fun layer: light and best streaks saved, ' + tr.length + ' trails to open, ' + D.worlds.length + ' worlds built, ' + (D.coming || []).length + ' coming'); }
  /* the recordings tool (tools/midbar-dash-clips.js): it reads every part of the list, every clip the worlds need is in the list, and it cuts a take
     with long names (a dip inside a word) and quiet gaps into exactly the right pieces (made-up sound, no ffmpeg needed) */
  try { const MC = fresh(path.join(ROOT, 'tools', 'midbar-dash-clips.js')), P = MC.parts(), all = [].concat(...Object.values(P)), names = new Set(all.map(x => x.file));
    if (P['1'].length + P['2'].length + P['3'].length + P['4'].length !== 204 || !P['5']) bad('the recordings tool reads ' + all.length + ' clips in ' + Object.keys(P).length + ' parts (Worlds 1-2: 204 in parts 1-4; World 3: part 5)');
    D.worlds.forEach(w => D.clipsFor(w.id).forEach(c => { if (!names.has(c)) bad('clip ' + c + ' (' + w.id + ') is not in the recording list'); }));
    let sd = 9; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647, db = []; const push = (sec, lvl) => { for (let i = 0; i < Math.round(sec / 0.02); i++) db.push(lvl + rnd() * 3); };
    push(1, -62); for (let k = 0; k < 20; k++) { push(0.3 + rnd() * 0.5, -18); if (k % 3 === 0) { push(0.14, -55); push(0.3, -20); } push(1.5 + rnd(), -62); }
    const r = MC.split(db, 20); if (!r.ok || r.p.length !== 20) bad('the recordings tool cut a 20-item take into ' + (r.p ? r.p.length : r.near) + ' pieces');
    else oks.push('Midbar Dash: the recordings tool reads every part of the list (' + all.length + ' clips) and cuts a take at its quiet gaps');
  } catch (e) { bad('the recordings tool did not load: ' + e.message); }
  /* part 2: every picture the game names is in the library (each slice), the props and boxes point inside their pictures,
     and the Hebrew font may be read by the sealed frame (its origin is "null": the site must send Access-Control-Allow-Origin for it) */
  Object.keys(D.art).forEach(b => { const k = D.art[b], names = k === 1 ? [b] : Array.from({ length: k }, (x, i) => b + '-' + (i + 1)); names.forEach(n => { if (!fs.existsSync(path.join(ROOT, 'art', 'pics', n + '.webp'))) bad('picture ' + n + '.webp is named in data.js but not in art/pics'); }); });
  Object.keys(D.props || {}).forEach(w => D.props[w].forEach(p => { if (!D.art[p.pic]) bad('prop picture ' + p.pic + ' is not in ART'); if (!(p.h > 0 && p.h < 4)) bad('prop height out of range in ' + w); }));
  Object.keys(D.sheets || {}).forEach(id => { if (!D.art['dash-run-' + id] || !D.art['dash-moves-' + id]) bad('runner ' + id + ' has no run or moves sheet in ART'); });
  try { const fb = JSON.parse(fs.readFileSync(path.join(ROOT, 'firebase.json'), 'utf8')), hs = (fb.hosting && fb.hosting.headers) || [];
    if (!hs.some(h => /games\/\*\*\/\*\.woff2/.test(h.source) && (h.headers || []).some(x => /access-control-allow-origin/i.test(x.key) && x.value === '*'))) bad('firebase.json must send Access-Control-Allow-Origin: * for /games/**/*.woff2 (the sealed frame cannot read the Hebrew font without it)'); }
  catch (e) { bad('firebase.json could not be read: ' + e.message); }
  /* the rebbe's view (src/MidbarDashServer.js on the real server code, a made-up school): staff only; his row shows his world and progress; the Calm run
     switch is saved on the server, shows in his state at once, and his own save can never turn it off again; no money on the staff screen */
  try { const { createRuntime } = require(path.join(ROOT, 'server', 'runtime.js')), BOOK = 'SELFTEST_MDSTAFF', store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } };
    const rt = createRuntime({ store }); if (rt.loadErrors.length) throw new Error(rt.loadErrors.join('; '));
    const call = (fn, ...a) => rt.call(fn, a), TABLES = JSON.parse(vm.runInContext('JSON.stringify(TABLES)', rt.ctx)), bk = store.books[BOOK] = { tabs: {}, order: [] };
    TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); }); call('msBootstrap');
    const H = (sa, c) => vm.runInContext('msHash_(' + JSON.stringify(sa) + ',' + JSON.stringify(c) + ')', rt.ctx), roster = bk.tabs.MS_Roster.rows;
    [['MDBOY01', 'Made-up Avi'], ['MDBOY02', 'Made-up Baruch']].forEach((b, i) => { const row = roster[0].map(() => ''); row[0] = b[0]; row[1] = b[1]; row[5] = 'md' + i; row[6] = H('md' + i, '91' + i + '7'); row[7] = true; row[8] = 'grade 3'; roster.push(row); });
    bk.tabs.MS_State.rows.push(['MDBOY01', JSON.stringify({ id: 'MDBOY01', dash: { v: 1, it: { alef: [4, 0, 1, 0, 1], daled: [1, 0, 1, 2, 1] }, lv: {}, cur: 'W1.1', sum: { w: 'Aleph-Beis Oasis', lv: 'Aleph to Hei', stars: 1 } } }), new Date(), 1]);
    vm.runInContext("CacheService.getScriptCache().put('ms_tok_md-staff', JSON.stringify({role:'staff',sid:null,pid:null,staff:null,who:{id:'MDST',name:'Made-up Rebbe',role:'head'}}), 600000);CacheService.getScriptCache().put('ms_tok_md-kid', JSON.stringify({role:'kid',sid:'MDBOY01'}), 600000)", rt.ctx);
    let kidRefused = false; try { call('dashClass', 'md-kid'); } catch (e) { kidRefused = true; } if (!kidRefused) bad('the rebbe\'s view must be staff only');
    const c = call('dashClass', 'md-staff'), a = c && c.boys.find(b => b.id === 'MDBOY01');
    if (!a || !a.started || !a.sum || a.sum.lv !== 'Aleph to Hei' || !a.it.daled || a.focus) bad('the rebbe\'s view does not show a boy\'s level and progress');
    call('dashSetFocus', 'md-staff', 'MDBOY01', true); const st1 = JSON.parse(bk.tabs.MS_State.rows.find(r => r[0] === 'MDBOY01')[1]);
    if (st1.dashFocus !== true) bad('Calm run turned on by the rebbe is not in the boy\'s state');
    const sv = call('msSave', 'md-kid', 'MDBOY01', { id: 'MDBOY01', dash: st1.dash, dashFocus: false }, [], []), st2 = JSON.parse(bk.tabs.MS_State.rows.find(r => r[0] === 'MDBOY01')[1]);
    if (st2.dashFocus !== true || !sv || sv.dashFocus !== true) bad('the boy\'s own save turned off the rebbe\'s Calm run');
    if (!call('dashClass', 'md-staff').boys.find(b => b.id === 'MDBOY01').focus) bad('the rebbe\'s view does not show Calm run as on');
    call('dashSetFocus', 'md-staff', 'MDBOY01', false); call('msSave', 'md-kid', 'MDBOY01', { id: 'MDBOY01', dash: st1.dash, dashFocus: true }, [], []);
    if (JSON.parse(bk.tabs.MS_State.rows.find(r => r[0] === 'MDBOY01')[1]).dashFocus !== false) bad('turning Calm run off did not reach the boy');
    const ui = fs.readFileSync(path.join(ROOT, 'src', 'MidbarDashStaff.html'), 'utf8') + fs.readFileSync(path.join(ROOT, 'src', 'MidbarDashServer.js'), 'utf8');
    if (/T\$|\$\d|balance|ledger/i.test(ui)) bad('the rebbe\'s view must show no money');
    if (!/MidbarDashStaff/.test(fs.readFileSync(path.join(ROOT, 'src', 'StaffGrid.js'), 'utf8')) || !/'btn:mds-btn'/.test(fs.readFileSync(path.join(ROOT, 'src', 'StaffPortal.html'), 'utf8'))) bad('the rebbe\'s view is not on the staff portal (StaffGrid.js, StaffPortal.html Teachers › Track progress)');
    /* the game core pays and records a Midbar Dash run (src/GameDash.js on src/GameCore.js): a made-up grade 3 boy, 14 answers on W5.1 (one wrong) */
    { vm.runInContext("globalThis.__n = Date.parse('2026-12-03T15:00:00Z'); gcNow_ = function () { return globalThis.__n; }; gcDay_ = function () { return '2026-12-03'; };", rt.ctx);
      const r0 = call('gcStart', 'md-kid', 'MDBOY01', 'dash'); vm.runInContext('globalThis.__n += 600000', rt.ctx);
      const its = JSON.parse(vm.runInContext("JSON.stringify(GC_GAMES.dash.levels.filter(function (l) { return l.id === 'W5.1'; })[0].items().slice(-14).map(function (d) { return [d, GC_GAMES.dash.answer('W5.1', d)]; }))", rt.ctx));
      const answers = its.map((x, i) => ({ lv: 'W5.1', d: x[0], g: i === 3 ? 'nope' : x[1], ms: 3000, h: 0 }));
      const sv1 = call('gcSave', 'md-kid', 'MDBOY01', 'dash', { id: r0 && r0.id, mode: 'play', lv: 'W5.1', answers });
      const evs = (bk.tabs.MS_Evidence ? bk.tabs.MS_Evidence.rows : []).filter(r => r[1] === 'MDBOY01' && r[3] === 'game');
      if (!sv1 || !sv1.ok || !(sv1.cents >= 130)) bad('the game core did not pay a Midbar Dash run (got ' + JSON.stringify(sv1 && { ok: sv1.ok, cents: sv1.cents, why: sv1.why }) + ')');
      if (evs.length !== 14 || evs.some(r => r[2] !== 'LK.KRI.L03.07.a') || evs.filter(r => r[5] === 1).length !== 13) bad('a Midbar Dash run must be 14 evidence rows under its rung LK.KRI.L03.07.a, 13 right (got ' + evs.length + ')');
      const sv2 = call('gcSave', 'md-kid', 'MDBOY01', 'dash', { id: r0 && r0.id, mode: 'play', lv: 'W5.1', answers }); if (sv2 && sv2.cents) bad('the same round paid twice');
      oks.push('Midbar Dash on the game core: a made-up boy\'s run is checked, paid (' + (sv1 && sv1.cents) + ' cents) and recorded under its LK.KRI rung; the same round pays once'); }
    oks.push('Midbar Dash, the rebbe\'s view: staff only, his world, level and sounds, the Calm run switch saved on the server and never undone by his own save, no money');
  } catch (e) { bad('the rebbe\'s view check crashed: ' + e.message); }
  Object.keys(D.clipsReady).filter(w => D.clipsReady[w]).forEach(w => { const miss = D.clipsFor(w).filter(c => !fs.existsSync(path.join(ROOT, 'art', 'sounds', c + '.mp3'))); if (miss.length) bad(w + ' is marked ready but ' + miss.length + ' recordings are missing (e.g. ' + miss[0] + ')'); });
  Object.keys(D.art).forEach(n => { const k = D.art[n]; (k > 1 ? Array.from({ length: k }, (_, i) => n + '-' + (i + 1)) : [n]).forEach(f => { if (!fs.existsSync(path.join(ROOT, 'art', 'pics', f + '.webp'))) bad('data.js lists a picture that is not in art/pics: ' + f); }); });
  if ((g.match(/new C\(\)/g) || []).length !== 1 || /new Audio\(|createElement\(['"]audio/.test(g + br)) bad('one AudioContext only, and never an <audio> element per sound');
  const own = ['index.html', 'game.js', 'data.js', 'learn.js'].map(f => fs.readFileSync(path.join(GAME, f), 'utf8')).join('\n').replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, '');
  if (/https?:/.test(own)) bad('the game must load nothing from an outside link');
  if (/font\s*:[^;"'}]*inherit/.test(own)) bad('no CSS font shorthand with inherit');
  ['vendor/pixi-LICENSE.txt', 'vendor/frank-ruhl-libre-OFL.txt'].forEach(f => { if (!fs.existsSync(path.join(GAME, f))) bad('the licence ' + f + ' is missing'); });
  const ph = fs.readFileSync(path.join(ROOT, 'src', 'Photos.js'), 'utf8'), sp = fs.readFileSync(path.join(ROOT, 'src', 'Speed.js'), 'utf8'), cm = fs.readFileSync(path.join(ROOT, 'src', 'ClassMode.html'), 'utf8');
  if (!/tlFileText_\('MidbarDash'\)/.test(ph) || !/'MidbarDash'/.test(sp)) bad('src/MidbarDash.html must be registered in Photos.js and Speed.js');
  if (!/games:\{[^\n]*\[data-dash\][^\n]*#mdashov/.test(cm)) bad('class time must close the game: the games door in ClassMode.html needs [data-dash] and #mdashov');
  if (/T\$|\$\d/.test(own.replace(/\$\{/g, ''))) bad('the game shows no money');
  try { const pf = require(path.join(ROOT, 'tools', 'midbar-dash-proof.js')), a = path.join(ROOT, 'docs', 'games', 'midbar-dash-proof.md'), b = path.join(ROOT, 'docs', 'games', 'midbar-dash-recordings.md');
    if (!fs.existsSync(a) || fs.readFileSync(a, 'utf8') !== pf.proof() || !fs.existsSync(b) || fs.readFileSync(b, 'utf8') !== pf.recordings()) bad('the rebbe\'s proof sheet or recording script is out of date: run node tools/midbar-dash-proof.js');
    else oks.push('Midbar Dash: the rebbe\'s proof sheet and the recording script match the game\'s content'); } catch (e) { bad('the proof sheet tool failed: ' + e.message); }
  try { const F = require(path.join(ROOT, 'web', 'games', 'build-games.js')).files(); if (!F['midbar-dash/index.html'] || !F['midbar-dash/kit.js'] || /__V__/.test(F['midbar-dash/index.html'].toString())) bad('the site build of the game is incomplete');
    else oks.push('Midbar Dash: sealed frame (scripts only), KRI.DASH.* evidence only, one AudioContext, no outside links, licences kept, registered in Photos.js and Speed.js, class time closes it; site build ' + Object.keys(F).length + ' files'); }
  catch (e) { bad('the site build of the game failed: ' + e.message); }
  return { fails, oks };
};

/* the real boy page */
module.exports.page = async function (pg, map) {
  const fails = [], oks = [], F = require(path.join(ROOT, 'web', 'games', 'build-games.js')).files();
  const TYPES = { html: 'text/html', js: 'text/javascript', woff2: 'font/woff2', json: 'application/json', txt: 'text/plain' };
  const route = r => { const m = /\/games\/([^?#]*)/.exec(r.request().url()), f = m && F[m[1]]; return f ? r.fulfill({ body: f, contentType: TYPES[m[1].split('.').pop()] || 'application/octet-stream' }) : r.abort(); };
  await pg.route('**/games/**', route);
  /* count audio inside the game's frame (one AudioContext, no <audio> per sound) */
  await pg.addInitScript(() => { if (!/\/games\//.test(location.pathname)) return; window.__ac = 0; window.__au = 0; const C = window.AudioContext; if (C) window.AudioContext = function () { window.__ac++; return new C(); };
    const ce = document.createElement.bind(document); document.createElement = function (t) { if (String(t).toLowerCase() === 'audio') window.__au++; return ce.apply(document, arguments); }; const A0 = window.Audio; if (A0) window.Audio = function () { window.__au++; return new A0(); }; });
  try {
    const o = await pg.evaluate(async (KM) => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), o = { bad: [] }, bad = m => o.bad.push(m), K = window.SHK;
      if (!window.tlMidbarDash || !K) { o.missing = true; return o; }
      const keep = { st: A.st, view: A.view, map: window.TL_MAP, wd: K.workDone, save: window.saveStudent };
      let saves = 0; window.saveStudent = function () { saves++; };
      const READ = Object.keys(BANK_ALL).filter(id => /^READ\./.test(id) && BANK_ALL[id].name);
      const boy = (id, grade, done) => { const M = JSON.parse(JSON.stringify(KM)); M.sid = id; M.grade = grade; window.TL_MAP = M; A.st = loadStudent({ id, name: 'Made-up Boy' }); A.st.skills = A.st.skills || {};
        if (done) READ.slice(0, 3).forEach(r => { A.st.skills[r] = { m: 1, at: Date.now() }; }); A.st.skills['LK.KRI.L01.01.a'] = { m: 1, at: Date.now() }; A.view = 'hub'; };
      const until = async (f, ms) => { for (let t = 0; t < (ms || 3000); t += 50) { if (f()) return true; await sleep(50); } return false; };
      const pav = async () => { K.closeAll(); K.go('games'); await sleep(120); return document.getElementById('shk-games'); };
      const tile = () => document.querySelector('#shk-games [data-dash="open"]');
      const frame = () => document.querySelector('#mdashov iframe');
      delete K.workDone;
      try {
        /* K-1: no game, no tile */
        boy('TEST-MD-K1', 1, true); if (window.tlMidbarDash.ok()) bad('K-1: the game must not open for grade 1'); window.tlMidbarDash.open(); if (document.getElementById('mdashov')) bad('K-1: the game window opened');
        const p1 = await pav(); if (p1 && tile()) bad('K-1: the Midbar Dash tile shows'); K.closeAll();
        /* grade 3, nothing done yet: the Pavilion is open all day (#1273: nothing is a reward), the tile is there */
        boy('TEST-MD-G3A', 3, false); const p2 = await pav(); if (!p2) bad('grade 3: the Pavilion did not open'); else { if (!tile()) bad('grade 3, work not done: no Midbar Dash tile (the Pavilion is open all day)'); if (/Opens when your work is done/.test(p2.textContent)) bad('"Opens when your work is done" is still shown'); }
        K.closeAll();
        /* grade 3: the tile, then the window; the game core's calls are recorded here (gcStart / gcSave) */
        window.__gc = []; keep.google = window.google; window.google = { script: { get run() { let ok = null; const r = { withSuccessHandler(f) { ok = f; return r; }, withFailureHandler() { return r; } };
          ['gcStart', 'gcSave'].forEach(n => { r[n] = function () { window.__gc.push([n].concat([].slice.call(arguments))); setTimeout(() => ok && ok(n === 'gcStart' ? { ok: true, id: 'rTEST' + window.__gc.length + 'abcdef' } : { ok: true, masteredSkills: [] }), 5); }; });
          return new Proxy(r, { get: (t, k) => k in t ? t[k] : function () { return keep.google && keep.google.script && keep.google.script.run[k] ? keep.google.script.run[k].apply(null, arguments) : undefined; } }); } } };
        boy('TEST-MD-G3B', 3, true); A.st.dash = null; await pav(); const t = tile(); if (!t) { bad('grade 3: no Midbar Dash tile in the Pavilion'); return o; }
        if (!t.classList.contains('tlk') || !t.querySelector('.tlk-pill')) bad('the tile must be a kit tile with his level as a pill');
        const t0 = performance.now(); t.click(); await sleep(30);
        const ov = document.getElementById('mdashov'), f = frame(); if (!ov || !f) { bad('tapping the tile did not open the game window'); return o; }
        if (f.getAttribute('sandbox') !== 'allow-scripts') bad('the frame must be sealed (sandbox allow-scripts only), got ' + f.getAttribute('sandbox'));
        if (!/Here comes your game/.test(ov.textContent)) bad('no "Here comes your game!" cover while it loads');
        if (!ov.querySelector('.tlk-x')) bad('the kit X must be visible');
        if (!(await until(() => !document.getElementById('mdash-cover'), 8000))) bad('the game was not ready within 8 seconds'); o.readyMs = Math.round(performance.now() - t0);
        { const r = f.getBoundingClientRect(), cs = getComputedStyle(ov); o.vis = { w: Math.round(r.width), h: Math.round(r.height), disp: cs.display, vis: cs.visibility };
          if (cs.display === 'none' || r.width < 200 || r.height < 200) bad('the game window is hidden or tiny on the boy page (' + JSON.stringify(o.vis) + ')'); }
        o.open1 = true;
        return o;
      } catch (e) { bad('crashed: ' + (e && e.stack || e)); return o; }
      finally { o.keep = true; window.__mdKeep = keep; window.__mdSaves = () => saves; }
    }, map);
    if (o.missing) { fails.push('Midbar Dash: the bridge (window.tlMidbarDash) or the shell is missing on the boy page'); return { fails, oks }; }
    /* inside the frame: the title screen, kit buttons only */
    const fr = () => pg.frames().find(f => /\/games\/midbar-dash\//.test(f.url()));
    if (o.open1 && fr()) {
      const f = fr(); const ti = await f.evaluate(() => ({ btn: [...document.querySelectorAll('button')].filter(b => !b.classList.contains('tlk')).length, main: document.querySelectorAll('.tlk-main').length, start: !!document.querySelector('[data-md="start"]'), scr: window.MD_GAME && MD_GAME.S.screen }));
      if (ti.scr !== 'title') o.bad.push('the game should open on its title screen (got ' + ti.scr + ')'); if (ti.btn) o.bad.push('title: ' + ti.btn + ' buttons not from the kit'); if (ti.main !== 1) o.bad.push('title: exactly one main button expected, got ' + ti.main);
      /* play: Start -> placement -> answer a few gates by steering to the right lane */
      await f.evaluate(() => MD_GAME.fast(4)); const tap = async s => { await f.waitForSelector(s, { state: 'attached', timeout: 8000 }); await f.evaluate(q => document.querySelector(q).click(), s); }; await tap('[data-md="start"]'); await tap('[data-md="place"]');
      for (let i = 0; i < 400; i++) { const s = await f.evaluate(() => { const R = MD_GAME.run(); if (!R) return { done: true, scr: MD_GAME.S.screen }; const w = MD_GAME.laneOfRight(); if (w != null && R.target !== w) MD_GAME.steer(Math.sign(w - R.target)); return { n: R.n, scr: MD_GAME.S.screen }; }); if (s.done || s.n >= 3) break; await pg.waitForTimeout(40); }
      const au = await f.evaluate(() => ({ ac: window.__ac, au: window.__au, cover: (() => { const R = MD_GAME.run(); if (!R || !R.gates[0]) return null; const g0 = R.gates[0]; if (g0.crossed) return 0; const tabs = g0.rows[g0.row].tabs.filter(t => t.visible && t.alpha > 0.05).map(t => t.getBounds()); const els = ['hud', 'tip', 'howto', 'tools'].map(id => document.getElementById(id)).filter(Boolean).map(e => e.getBoundingClientRect());
        let hit = 0; tabs.forEach(a => els.forEach(b => { if (a.width && b.width && a.x < b.right && a.x + a.width > b.left && a.y < b.bottom && a.y + a.height > b.top) hit++; })); return hit; })() }));
      if (au.ac > 1 || au.au) o.bad.push('audio: ' + au.ac + ' AudioContexts and ' + au.au + ' <audio> elements (one context, no elements expected)'); if (au.cover) o.bad.push('something covers a gate choice (' + au.cover + ')');
    }
    if (o.open1 && fr()) { const f = fr(); await pg.evaluate(() => { window.__gc.length = 0; });
      await f.evaluate(() => { parent.postMessage({ dash: 1, t: 'run', lv: 'W1.1' }, '*'); }); await pg.waitForTimeout(80);
      await f.evaluate(() => { [['beis', 'beis', 2100], ['gimmel', 'daled', 2600], ['hei', 'hei', 1900]].forEach(a => parent.postMessage({ dash: 1, t: 'ev', lv: 'W1.1', d: a[0], g: a[1], ms: a[2], h: false, ok: a[0] === a[1] }, '*')); }); await pg.waitForTimeout(60);
      await pg.evaluate(() => { window.postMessage({ dash: 1, t: 'ev', lv: 'W1.1', d: 'alef', g: 'alef', ms: 900, h: false, ok: true }, '*'); }); await pg.waitForTimeout(60);
      await f.evaluate(() => { parent.postMessage({ dash: 1, t: 'done', lv: 'W1.1', stars: 1, w: 'W1' }, '*'); }); await pg.waitForTimeout(60); }
    const o2 = await pg.evaluate(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), o = { bad: [] }, bad = m => o.bad.push(m), K = window.SHK, keep = window.__mdKeep;
      const until = async (f, ms) => { for (let t = 0; t < (ms || 3000); t += 50) { if (f()) return true; await sleep(50); } return false; };
      const frame = () => document.querySelector('#mdashov iframe');
      try {
        /* a run is one game-core round: the frame says run, then each answer; done (or X) sends them to gcSave. A message from the page itself is ignored. */
        await until(() => window.__gc.some(c => c[0] === 'gcSave'), 2000);   /* the frame's run, answers and done were sent from inside it (below the first step) */
        const gs = window.__gc.find(c => c[0] === 'gcStart'), sv = window.__gc.find(c => c[0] === 'gcSave'), rd = sv && sv[4];
        if (!gs || gs[2] !== A.st.id || gs[3] !== 'dash') bad('a run did not start a game-core round (gcStart ' + JSON.stringify(gs) + ')');
        if (!rd || rd.mode !== 'play' || rd.lv !== 'W1.1' || !/^rTEST/.test(rd.id) || rd.answers.length !== 3 || rd.answers[1].d !== 'gimmel' || rd.answers[1].g !== 'daled' || rd.answers[0].ms !== 2100) bad('the round sent to gcSave is wrong (' + JSON.stringify(rd) + ')');
        o.ev = rd ? rd.answers.length : 0; o.hasDash = !!A.st.dash; if (!A.st.dash) bad('his progress was not saved in his state (st.dash)');
        o.saveLen = JSON.stringify(A.st.dash || {}).length; if (o.saveLen > 4000) bad('saved progress is over 4,000 characters');
        /* X closes it completely; nothing keeps running */
        document.querySelector('#mdashov [data-mdash="x"]').click(); await sleep(60); if (document.getElementById('mdashov') || document.querySelector('iframe[sandbox="allow-scripts"][src*="midbar"]')) bad('X did not remove the game window');
        /* Escape, leaving the Pavilion, class time */
        const reopen = async () => { K.closeAll(); K.go('games'); await sleep(100); const t = document.querySelector('#shk-games [data-dash="open"]'); if (t) t.click(); await sleep(60); return !!document.getElementById('mdashov'); };
        if (await reopen()) { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); await sleep(60); if (document.getElementById('mdashov')) bad('Escape did not remove the game window'); if (!document.getElementById('shk-games')) bad('Escape in the game must close only the game, not the Pavilion'); } else bad('could not reopen the game');
        if (await reopen()) { K.close('games', 'home'); await sleep(60); if (document.getElementById('mdashov')) bad('leaving the Pavilion did not remove the game window'); }
        if (await reopen()) { document.body.classList.add('yc-lock'); const gone = await until(() => !document.getElementById('mdashov'), 2000); document.body.classList.remove('yc-lock'); if (!gone) bad('class time did not remove the game window'); }
        if (!(window.TL_DOORS && TL_DOORS.games && /#mdashov/.test(TL_DOORS.games.ov) && /\[data-dash\]/.test(TL_DOORS.games.sel))) bad('the class-time games door does not cover Midbar Dash');
      } catch (e) { bad('crashed: ' + (e && e.stack || e)); }
      finally { try { window.tlMidbarDash.close(true); } catch (e) {} K.closeAll(); window.saveStudent = keep.save; A.st = keep.st; A.view = keep.view; window.TL_MAP = keep.map; if ('google' in keep) window.google = keep.google; delete window.__gc; if (keep.wd) K.workDone = keep.wd; delete window.__mdKeep; }
      return o;
    });
    o.bad.concat(o2.bad).forEach(m => fails.push('Midbar Dash: ' + m));
    if (!fails.length) oks.push('Midbar Dash on the boy page: no tile for K-1, the tile all day for grade 3 (no lock); sealed frame ready in ' + o.readyMs + ' ms (under 8 s), kit buttons only, a run is one game-core round (' + o2.ev + ' answers to gcSave), messages from outside the frame ignored, progress saved (' + o2.saveLen + ' characters); X, Escape, leaving the Pavilion and class time each remove it');
  } catch (e) { fails.push('Midbar Dash page test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  finally { try { await pg.unroute('**/games/**', route); } catch (e) {} }
  return { fails, oks };
};
