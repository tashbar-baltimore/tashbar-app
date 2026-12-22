/* Kindergarten ABC 2.0 — Unit 7: from letters to sentences (Kindergarten reading K-R33..K-R46; seat WSK-GAME 2026-12-22).
   One game half per lesson; every move in the game is the lesson's skill, and no two games in a row are the same play:
     abc      K-R33 the ABC train: one car is empty; drag in the letter that comes next (the voice says letter names: that is the lesson)
     caps     K-R34 big and small: take each small letter to the house with its big letter
     mid      K-R35 the middle sound: a picture and its word with a gap in the middle; drag in a e i o u
     read     K-R36 the word slide: push the sounds together, read the word, tap its picture
     boxes    K-R37 sound boxes for longer words: one chip for each sound (nest = 4, sun = 3)
     heart    K-R38 heart words, peek-a-boo: tap the word the voice asks for (the, is, to, see)
     heart2   K-R39 heart words, kites: swipe up the word asked for (and, my, we, go, like, you)
     mix      K-R40 review, the long arm: draw a line to the word asked for (short words and heart words)
     sent     K-R41 the sentence train: put the words on the cars in order (I see cats.), then the picture comes
     things   K-R42 things and doing: a thing goes in the toy box, something we do goes on the play mat
     sh       K-R43 sh, ch, th houses: each picture or word goes to the house of its first sound
     story    K-R44 a little story: build each sentence on the train; its picture joins the story
     story2   K-R45 another story: read the sentence, tap its picture; the story grows
     story3   K-R46 fix the story: Eli wrote under each picture; tap the wrong word and put in the right one, or give him a high five */
import { THREE, V, shuffle, rnd, audio, echo, WORDS, FAST, ease } from '../game.js';
import { base, tree, track, shelf, basket } from '../scenes.js';
import { prop } from '../props.js';
import { toon, glow } from '../kit3d.js';
import { letterTile } from '../letters.js';
import { hunt, card, wordTiles, say, snd, toks } from './hunts.js';
import { slide, PIC } from './u2.js';

export const ORDER = ['abc', 'caps', 'mid', 'read', 'boxes', 'heart', 'heart2', 'mix', 'sent', 'things', 'sh', 'story', 'story2', 'story3'];
export const TITLES = { abc: 'The ABC Train', caps: 'Big and Small', mid: 'The Middle Sound', read: 'The Word Slide', boxes: 'Sound Boxes', heart: 'Peek-a-Boo Words',
  heart2: 'Word Kites', mix: 'The Long Arm', sent: 'The Sentence Train', things: 'Things and Doing', sh: 'Three Houses', story: 'Story Train', story2: 'The Story Path', story3: 'Fix the Story' };
Object.assign(PIC, { cat: 'cat', pot: 'pot', web: 'web', van: 'van', fox: 'fox', sun: 'sun' });
const cap = w => w[0].toUpperCase() + w.slice(1);
const NM = ch => ch.toUpperCase();   /* a letter's name, for the voice: a capital alone is read as its name */
const sounds = w => echo(async () => { for (const c of toks(w)) await audio.letter(c); });
const tapHit = (obj, r = 0.9) => { const h = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), new THREE.MeshBasicMaterial({ visible: false })); obj.add(h); return h; };
const clear = G => Promise.all(G.items.slice().map(i => i.remove(150)));
const scenery = (G, pal) => { const W = base(G.S, pal, { clearW: 8 }); tree(G.S, -9.5, -6, { s: 1.5 }); tree(G.S, 9.5, -6.5, { s: 1.6, c1: 0xE85A9E, c2: 0xFFC2E2 }); return W; };
const VIEW = { wide: [0, 2.0, 11.4, 6.0, 0.2], narrow: [0, 2.3, 5.4, 8.6, 0.24] };
const tile = (G, ch, at, size, drag = true) => { const it = card(G, 'let', ch, at, { size, drag }); return it; };

/* ----- the plays every game here uses ----- */
/* drag the right one onto a spot; a wrong one gets wrongFn and goes back */
function dropOne(G, its, good, to, wrongFn) { const S = G.S;
  G.expect({ kind: 'drag', from: good, to }); const bad = its.find(i => i !== good && i.live && !i.placed); G.A.wrongMove = bad ? { kind: 'drag', from: bad, to } : null;
  return new Promise(res => G.onDrop(async it => { if (!G.near(it, [{ screen: () => S.toScreen(to()) }], 130)) return false;
    if (it === good) { it.placed = true; G.onDrop(null); await it.moveTo(to(), 220); res(); return true; }
    await wrongFn(it); return false; })); }
/* drag one card to one of several places */
function sortOne(G, it, bins, gi, wrongFn) { const S = G.S;
  G.expect({ kind: 'drag', from: it, to: bins[gi] }); G.A.wrongMove = { kind: 'drag', from: it, to: bins[(gi + 1) % bins.length] };
  return new Promise(res => G.onDrop(async it2 => { const hit = G.near(it2, bins.map((b, i) => ({ i, screen: () => S.toScreen(b()) })), 150); if (!hit) return false;
    if (hit.i === gi) { it2.placed = true; G.onDrop(null); await it2.moveTo(bins[gi](), 250); res(); return true; }
    await wrongFn(hit.i); return false; })); }
/* tap the right one */
function tapOne(G, its, good, wrongFn) { G.expect({ kind: 'tap', at: good }); G.A.wrongMove = { kind: 'tap', at: its.find(i => i !== good) };
  return new Promise(res => its.forEach(it => it.onTap = async () => { it.poke(); if (it === good) { its.forEach(x => x.onTap = () => x.poke()); res(); } else await wrongFn(it); })); }
/* a little train: n cars on a track; spot(i) is where the card on car i sits */
function train(G, n, rows) { const S = G.S, cols = [0xFF5A6E, 0xFFB020, 0x4DDB6A, 0x4DB2FF, 0xB46BFF], cars = [];
  const at = i => { const nr = G.narrow(); if (rows && nr) return V(-1.0 + (i % 2) * 2.0, 3.5 - Math.floor(i / 2) * 1.2, -0.6); const sp = nr ? 1.05 : (rows ? 2.3 : 1.7); return V((i - (n - 1) / 2) * sp, nr ? 1.9 : 2.1, -0.8); };
  for (let i = 0; i < n; i++) { const g = new THREE.Group(), b = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.55, 0.9), toon(cols[i % 5], { clear: 1, rough: .3 })); b.position.y = 0.45; b.castShadow = true; g.add(b);
    [-0.45, 0.45].forEach(x => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.12, 20), toon(0x2A2A35)); w.rotation.x = Math.PI / 2; w.position.set(x, 0.18, 0.46); g.add(w); });
    g.position.copy(at(i)).add(V(0, -0.9, 0)); S.scene.add(g); cars.push(g); }
  const k = () => G.narrow() ? (rows ? 0.9 : 0.62) : (rows ? 1.45 : 1.0);
  const lay = () => { cars.forEach((c, i) => { c.position.copy(at(i)).add(V(0, -0.9, 0)); c.scale.setScalar(k()); }); if (G.track) { G.track.visible = !(rows && G.narrow()); G.track.position.set(0, at(0).y - 0.9, at(0).z + 0.6); } }; lay();   /* the track runs under the cars */
  return { cars, spot: i => () => at(i).add(V(0, 0.15, 0.5)), lay, remove: () => cars.forEach(c => S.scene.remove(c)) }; }
/* choices along the bottom */
const below = (G, i, m, wide) => () => G.narrow() ? (wide ? V(-0.95 + (i % 2) * 1.9, 0.45 + Math.floor(i / 2) * 0.85, 1.6) : V((i - (m - 1) / 2) * 1.2, 0.45, 1.6)) : V((i - (m - 1) / 2) * (wide ? 2.3 : 1.6), 0.8, 1.5);

/* =========================================================== K-R33 the ABC train =========================================================== */
const ABC = 'abcdefghijklmnopqrstuvwxyz';
const abc = {
  world(G) { const W = scenery(G, 'meadow'); G.track = track(G.S, -6, 6, -0.6); G.view(VIEW); G.mendyAt = { wide: [-5.2, 0.4, 0.8], narrow: [-1.6, 4.8, 0.4] }; return W; },
  async play(G) {
    const S = G.S, n = () => G.narrow(), T = train(G, 4); G.W.layout = T.lay; const R = 6; G.rounds(R);
    await G.say('The ABC train! Each car has a letter.', 'One car is empty. Which letter comes next?');
    for (let r = 0; r < R; r++) {
      G.newRound(); const s0 = r * 4, run = ABC.slice(s0, s0 + 4).split(''), gap = r === 0 ? 3 : 1 + Math.floor(Math.random() * 3), want = run[gap];
      const onCar = run.map((c, i) => i === gap ? null : tile(G, c, T.spot(i), n() ? 0.6 : 0.85, false));
      const opts = shuffle([want, ...shuffle(ABC.split('').filter(c => c !== want && !run.includes(c))).slice(0, 2)]), its = opts.map((c, i) => tile(G, c, below(G, i, 3), n() ? 0.7 : 0.9));
      const good = its[opts.indexOf(want)], singTo = run.map(NM).join(', ') + '.';
      await G.say(r === 0 ? 'Sing with me.' : 'Sing it.', run.slice(0, gap).map(NM).join(', ') + '...', 'What comes next?');
      G.hint(async () => { good.glow(true); await G.say(singTo); });
      await dropOne(G, its, good, T.spot(gap), async it => { await G.wrong(['That is ' + NM(opts[its.indexOf(it)]) + '.', 'Sing it: ' + run.slice(0, gap + 1).map(NM).join(', ') + '.'], it); });
      await G.right(good.obj.position, singTo); await clear(G);
    }
    T.remove(); await G.done('You know your ABC!');
  } };

/* =========================================================== K-R34 big and small =========================================================== */
function house(S, col, ch) { const G = new THREE.Group(), wall = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.4, 1.2), toon(col, { clear: .4, rough: .45 })); wall.position.y = 0.7; wall.castShadow = wall.receiveShadow = true; G.add(wall);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.35, 0.9, 4), toon(0xE8434F, { clear: .6, rough: .35 })); roof.rotation.y = Math.PI / 4; roof.position.y = 1.85; roof.castShadow = true; G.add(roof);
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.8, 0.05), toon(0x9C6A3E)); door.position.set(0, 0.4, 0.61); G.add(door);
  if (ch) { const t = letterTile(ch); t.scale.setScalar(ch.length > 1 ? 0.6 : 0.72); t.position.set(0, 1.08, 0.66); G.add(t); G.userData.tile = t; } S.scene.add(G); return G; }
function houses(G, labels, cols, pics) { const S = G.S, n = () => G.narrow(), m = labels.length, hAt = i => n() ? V((i - (m - 1) / 2) * 1.5, 0, -0.6) : V((i - (m - 1) / 2) * 3.0, 0, -1.2);
  const H = labels.map((l, i) => { const h = house(S, cols[i % cols.length], l); if (pics && pics[i]) { const p = prop(pics[i]); p.scale.setScalar(0.6); p.position.set(0, 2.75, 0.3); h.add(p); } h.position.copy(hAt(i)); h.scale.setScalar(n() ? 0.78 : 1); return h; });
  const lay = () => H.forEach((h, i) => { h.position.copy(hAt(i)); h.scale.setScalar(n() ? 0.78 : 1); }); lay();
  return { H, door: i => () => H[i].position.clone().add(V(0, n() ? 0.5 : 0.8, 0.8)), lay, remove: () => H.forEach(h => S.scene.remove(h)) }; }
const CAPS = [['B', 'D', 'R'], ['G', 'E', 'Q'], ['A', 'H', 'N']];
const caps = {
  world(G) { const W = scenery(G, 'hills'); G.view(VIEW); G.mendyAt = { wide: [-5.1, 0.4, 0.8], narrow: [-1.6, 4.9, 0.4] }; return W; },
  async play(G) {
    const n = () => G.narrow(); G.rounds(9); await G.say('Three houses. Each has a big letter.', 'Take each small letter to its big letter.');
    let first = true;
    for (const set of CAPS) {
      const Hs = houses(G, set, [0xFFE3A0, 0xBFE6FF, 0xD8F5C0]); G.W.layout = Hs.lay;
      for (const C of shuffle(set.slice())) {
        G.newRound(); const c = C.toLowerCase(), gi = set.indexOf(C), it = tile(G, c, () => n() ? V(0, 3.2, 1.2) : V(0, 3.3, 0.6), n() ? 0.75 : 0.95);
        if (first) { first = false; await G.say('Watch me. Small ' + NM(c) + '. Its big letter is here.'); await G.trail(it.obj.position, Hs.door(gi)()); await G.say('Now you!'); }
        else await G.say('Small ' + NM(c) + '. Which house?');
        G.hint(async () => { Hs.H[gi].userData.tile.scale.setScalar(0.9); await G.say('Big ' + C + ', small ' + NM(c) + '.'); await G.trail(it.obj.position, Hs.door(gi)()); Hs.H[gi].userData.tile.scale.setScalar(0.72); });
        await sortOne(G, it, set.map((x, i) => Hs.door(i)), gi, async hi => { await G.wrong(['That house is big ' + set[hi] + '.', 'Look at the shape. Find big ' + C + '.'], it); });
        await G.right(Hs.door(gi)(), 'Big ' + C + ', small ' + NM(c) + '!'); await it.remove();
      }
      Hs.remove();
    }
    await G.done('Big and small, you know them all!');
  } };

/* =========================================================== K-R35 the middle sound =========================================================== */
const MID = [['cat', 'cat'], ['pot', 'pot'], ['sun', 'sun'], ['net', 'net'], ['map', 'map'], ['web', 'web']];
const mid = {
  world(G) { const W = scenery(G, 'garden'); G.board = shelf(G.S, -2.8, 2.8, -1.2, 1.2, 0xC98A4B, 1.2); G.view(VIEW); G.mendyAt = { wide: [-5.1, 0.4, 0.8], narrow: [-1.6, 4.9, 0.4] }; return W; },
  async play(G) {
    const S = G.S, n = () => G.narrow(); G.rounds(MID.length); await G.say('Each word needs its middle sound.', 'Listen. Then put it in.');
    for (const [ri, [w, p]] of MID.entries()) {
      G.newRound(); const T = toks(w), sp = () => n() ? 0.95 : 1.25, at = i => () => V((i - 1) * sp(), n() ? 2.0 : 1.95, -1.0);
      const pic = G.item(p, () => n() ? V(0, 3.4, -1.0) : V(3.6, 2.4, -1.0), { size: n() ? 0.8 : 1.0 });
      const outer = [0, 2].map(i => tile(G, T[i], at(i), n() ? 0.62 : 0.8, false));
      const slot = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.05, 8, 32), glow(0xFFE14D, 1.4)); S.scene.add(slot); const lay = () => slot.position.copy(at(1)()).add(V(0, 0, 0.2)); lay(); G.W.layout = lay;
      const vw = T[1], opts = shuffle([vw, ...shuffle('aeiou'.split('').filter(v => v !== vw && !(vw === 'e' && v === 'i') && !(vw === 'i' && v === 'e'))).slice(0, 2)]);   /* short e and i, side by side, are too close to hear at 5 */
      const its = opts.map((c, i) => { const t = tile(G, c, below(G, i, 3), n() ? 0.7 : 0.85); t.say = () => audio.letter(c); t.onTap = () => { t.say(); t.poke(); }; return t; });
      const good = its[opts.indexOf(vw)];
      await pic.say(); await G.say(ri === 0 ? 'Say it slowly. What is in the middle?' : 'What is in the middle?', sounds(w));
      if (ri === 0) await G.say('Tap a letter to hear it. Then drag it in.');
      G.hint(async () => { good.glow(true); await G.say('Listen to the middle.', sounds(w)); });
      await dropOne(G, its, good, at(1), async it => { await G.wrong(['Listen.', echo(() => audio.letter(opts[its.indexOf(it)])), 'That is not the middle of ' + say(w) + '.', sounds(w)], it); });
      S.scene.remove(slot); await G.right(good.obj.position, cap(say(w)) + '!'); await clear(G);
    }
    await G.done('You hear the middle sound!');
  } };

/* =========================================================== K-R37 sound boxes, longer words =========================================================== */
const BOX = [['nest', 'nest'], ['sun', 'sun'], ['tent', 'tent'], ['milk', 'milk'], ['cat', 'cat'], ['jump', 'jumping']];
const boxes = {
  world(G) { const W = scenery(G, 'morning'); G.board = shelf(G.S, -3.6, 3.6, -0.8, 1.0, 0xC98A4B, 1.6); G.view(VIEW); return W; },
  async play(G) {
    const S = G.S, n = () => G.narrow(); G.rounds(BOX.length); await G.say('Sound boxes! Longer words this time.', 'Push one chip into a box for each sound.');
    const bx = i => n() ? V(-1.5 + i * 1.0, 1.25, -0.6) : V(-2.4 + i * 1.6, 1.25, -0.6);
    const bm = [0, 1, 2, 3].map(i => { const b = new THREE.Mesh(new THREE.BoxGeometry(n() ? 0.85 : 1.2, 0.25, 1.0), toon(0xFFF6E2, { rough: .5 })); b.position.copy(bx(i)); S.scene.add(b); return b; });
    G.W.layout = () => bm.forEach((b, i) => { b.position.copy(bx(i)); b.scale.x = n() ? 0.75 : 1; });
    const chip = () => { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.12, 24), toon(0x4DDB6A, { clear: 1 })); S.scene.add(t); return t; };
    let first = true;
    for (const [wi, [w, p]] of BOX.entries()) {
      G.newRound(); const pic = G.item(p, () => V(n() ? 1.5 : 4.2, 2.6, -0.6), { size: n() ? 0.75 : 1.0 }), need = w.length, tokens = []; let c = 0;
      const pile = chip(); pile.scale.set(1.2, 1.4, 1.2); pile.position.copy(n() ? V(0, 0.75, 2.2) : V(0, 0.75, 2.0)); const pileItem = { obj: pile, screen: () => S.toScreen(pile.position) };
      if (first) { first = false; await G.say('Watch me.', 'Frog.'); for (let k = 0; k < 4; k++) { const tk = chip(); tk.position.copy(bx(k)).add(V(0, 0.25, 0)); tokens.push(tk); await audio.letter('frog'[k]); await G.wait(250); }
        await G.say('Four sounds, four chips!'); tokens.splice(0).forEach(t => S.scene.remove(t)); }
      await G.say('Listen: ' + say(w === 'jump' ? 'jump' : w) + '.', wi < 2 ? 'A chip for each sound. Then tap the check.' : 'Say it slowly. A chip for each sound.');
      const setExp = () => { G.expect(c < need ? { kind: 'drag', from: pileItem, to: () => bx(c) } : { kind: 'button', sel: '#ok' }); G.A.wrongMove = c === need - 1 ? { kind: 'button', sel: '#ok' } : c === need && need < 4 ? { kind: 'drag', from: pileItem, to: () => bx(c) } : null; };
      setExp(); G.hint(async () => { await G.say('Say it slowly with me.', sounds(w)); });
      const el = S.renderer.domElement; let d = false;
      const down = e => { const q = S.toScreen(pile.position); if (Math.hypot(e.clientX - q.x, e.clientY - q.y) < 70) { d = true; G.locked = true; } };
      const up = e => { if (!d) return; d = false; G.locked = false; if (c >= 4) return; const tgt = bx(c), b1 = S.toScreen(tgt);
        if (Math.hypot(e.clientX - b1.x, e.clientY - b1.y) < 110 * Math.max(0.6, Math.min(innerWidth, innerHeight) / 768)) { const tk = chip(); tk.position.copy(tgt).add(V(0, 0.25, 0)); tokens.push(tk); if (wi < 2 && w[c]) audio.letter(w[c]); else audio.pop(); c++; G.button('ok', true); setExp(); } };
      el.addEventListener('pointerdown', down); addEventListener('pointerup', up);
      for (;;) { await G.pressed('ok'); G.button('ok', false);
        if (c === need) { await G.right(bx(need - 1), cap(say(w === 'jump' ? 'jump' : w)) + '. ' + (need === 4 ? 'Four' : 'Three') + ' sounds!'); break; }
        tokens.splice(0).forEach(t => S.scene.remove(t)); c = 0; setExp(); await G.wrong(['Let\'s say it slowly.', sounds(w), 'One chip for each sound.']); }
      el.removeEventListener('pointerdown', down); removeEventListener('pointerup', up);
      tokens.forEach(t => S.scene.remove(t)); S.scene.remove(pile); pic.placed = true; await pic.moveTo(n() ? V(-1.6 + wi * 0.62, 4.5, -1.6) : V(-4.2 + wi * 1.0, 3.9, -2.0), 350); pic.size *= 0.55;   /* every word he finishes joins the row on top */
    }
    await G.done('You hear every sound!');
  } };

/* =========================================================== K-R41 and K-R44 the sentence train =========================================================== */
/* a sentence: its words (the first one keeps its capital; no dot on the cards, so he orders them by reading) and its picture */
function sentenceTrain(sentences, intro, end) { return {
  world(G) { const W = scenery(G, 'sunset'); G.track = track(G.S, -6, 6, -0.6); G.view(VIEW); G.mendyAt = { wide: [-5.3, 0.4, 0.8], narrow: [-1.65, 5.2, 0.38] }; return W; },
  async play(G) {
    const S = G.S, n = () => G.narrow(); G.rounds(sentences.length); await G.say(...intro);
    const strip = [];   /* the story so far: each built sentence leaves its picture on the hill */
    let first = true;
    for (const [ws, p] of sentences) {
      G.newRound(); const T = train(G, ws.length, true); G.W.layout = T.lay;
      const pic = G.item(p, () => n() ? V(1.5, 4.7, -1.0) : V(3.9, 3.3, -1.4), { size: n() ? 0.6 : 0.95 });
      const order = shuffle(ws.map((w, i) => i)), its = order.map((wi, j) => { const it = card(G, 'word', ws[wi], below(G, j, ws.length, true), { size: n() ? 0.75 : 0.72, drag: true, data: { wi } }); return it; });
      const line = ws.join(' ') + '.';
      if (first) { first = false; await G.say('Look at the picture. Read the words.', 'Put them on the train in order.'); }
      else await G.say('Read the words. Put them in order.');
      for (let k = 0; k < ws.length; k++) {
        const good = its.find(i => i.data.wi === k && !i.placed);
        G.hint(async () => { good.glow(true); await G.say(k === 0 ? 'Which word comes first?' : 'Read what is on the train. What comes next?'); await G.trail(good.obj.position, T.spot(k)()); });
        await dropOne(G, its, good, T.spot(k), async it => { await G.wrong(['That says ' + ws[it.data.wi] + '.', k === 0 ? 'Which word comes first?' : 'Read from left to right.'], it); });
        good.say(); await G.wait(250);
      }
      await G.right(pic.obj.position, line);
      strip.push(p); pic.placed = true; const sx = strip.length - 1; await pic.moveTo(n() ? V(-1.6 + sx * 0.8, 4.6, -1.6) : V(-4.6 + sx * 1.1, 4.1, -2.2), 350); pic.size *= 0.55;
      await Promise.all(its.map(i => i.remove(150))); T.remove();
    }
    await G.done(end);
  } }; }
const sent = sentenceTrain([[['I', 'see', 'cats'], 'cats'], [['We', 'like', 'fish'], 'fish'], [['I', 'see', 'ducks'], 'ducks'], [['We', 'see', 'eggs'], 'eggs']],
  ['The sentence train!', 'Each sentence tells about its picture.'], 'You can make sentences!');
const story = sentenceTrain([[['The', 'sun', 'is', 'hot'], 'sun'], [['Eli', 'has', 'a', 'hat'], 'hat'], [['We', 'see', 'ducks'], 'ducks'], [['Abba', 'has', 'a', 'van'], 'van']],
  ['A little story about Eli.', 'Build each sentence on the train.'], 'You read a whole story!');

/* =========================================================== K-R42 things and doing =========================================================== */
const THINGS = [['cat', 0], ['jumping', 1], ['fish', 0], ['fishing', 1], ['hat', 0], ['singing', 1], ['bell', 0], ['painting', 1]];
const things = {
  world(G) { const W = scenery(G, 'golden'); G.view(VIEW); G.mendyAt = { wide: [-5.1, 0.4, 0.8], narrow: [-1.6, 4.9, 0.4] }; return W; },
  async play(G) {
    const S = G.S, n = () => G.narrow(), bAt = i => n() ? V(-1.1 + i * 2.2, 0, 0.2) : V(-2.6 + i * 5.2, 0, -0.4);
    const box = basket(S, 0xE8A050, 1.0), mat = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.1, 40), toon(0x5AB0FF, { rough: .5 }));   /* a toy basket for things; a round play mat for doing */
    S.scene.add(mat); const lay = () => { box.position.copy(bAt(0)); mat.position.copy(bAt(1)).add(V(0, 0.05, 0)); box.scale.setScalar(n() ? 0.7 : 1); mat.scale.setScalar(n() ? 0.75 : 1); }; lay(); G.W.layout = lay;
    const to = [() => bAt(0).add(V(0, n() ? 0.8 : 1.0, 0.3)), () => bAt(1).add(V(0, 0.7, 0.3))];
    await G.say('Things go in the basket.', 'Something we do goes on the play mat.');
    { /* watch me: one of each; they stay there as the two signs (a thing, something we do) */ const lab = i => () => bAt(i).add(V(n() ? 0 : -0.9, n() ? 1.9 : 2.3, -0.6));
      const a = G.item('cat', () => n() ? V(0, 3.2, 1.0) : V(0, 3.0, 0.4), { size: 0.9 }); await G.say('Watch me. A cat. A cat is a thing.'); await G.trail(a.obj.position, to[0]()); a.placed = true; await a.moveTo(lab(0)(), 350); a.size *= 0.7; a.at = lab(0);
      const b = G.item('jumping', () => n() ? V(0, 3.2, 1.0) : V(0, 3.0, 0.4), { size: 0.9 }); await G.say('Jumping. Jumping is something we do.'); await G.trail(b.obj.position, to[1]()); b.placed = true; await b.moveTo(lab(1)(), 350); b.size *= 0.7; b.at = lab(1);
      const lay0 = G.W.layout; G.W.layout = () => { lay0(); a.obj.position.copy(lab(0)()); b.obj.position.copy(lab(1)()); }; await G.say('Now you!'); }
    const set = THINGS.filter(([w]) => w !== 'cat' && w !== 'jumping').concat([['drum', 0], ['kicking', 1]]);
    G.rounds(set.length);
    for (const [w, gi] of shuffle(set)) {
      G.newRound(); const it = G.item(w, () => n() ? V(0, 3.2, 1.0) : V(0, 3.0, 0.4), { size: n() ? 0.85 : 1.0, drag: true }); await G.wait(250); await it.say();
      G.hint(async () => { it.glow(true); await G.say(gi ? 'Can you do it? Then it goes on the mat.' : 'Can you touch it? Then it goes in the basket.'); await G.trail(it.obj.position, to[gi]()); });
      await sortOne(G, it, to, gi, async () => { await G.wrong(gi ? [cap(say(w)) + ' is something we do.', 'It goes on the play mat.'] : [cap(say(w)) + ' is a thing.', 'It goes in the basket.'], it); });
      await G.right(it.obj.position, gi ? cap(say(w)) + '! We do it!' : cap(say(w)) + '! A thing!'); it.size *= 0.6; it.placed = true;
    }
    await G.done('Things and doing, all sorted!');
  } };

/* =========================================================== K-R43 sh, ch, th houses =========================================================== */
const SH = [['shell', 0], ['chair', 1], ['thumb', 2], ['shoe', 0], ['cheese', 1], ['ship', 0, 'word'], ['chin', 1, 'word'], ['thin', 2, 'word']];
const sh = {
  world(G) { const W = scenery(G, 'hills'); G.view(VIEW); G.mendyAt = { wide: [-5.1, 0.4, 0.8], narrow: [-1.6, 4.9, 0.4] }; return W; },
  async play(G) {
    const n = () => G.narrow(), L = ['sh', 'ch', 'th'], Hs = houses(G, L, [0xFFE3A0, 0xBFE6FF, 0xD8F5C0], ['shell', 'chair', 'thumb']); G.W.layout = Hs.lay;
    G.rounds(SH.length - 3); await G.say('Two letters, one sound!', 'Three houses: like shell, like chair, like thumb.');
    const cAt = () => n() ? V(0, 3.4, 1.4) : V(0, 3.3, 0.8);
    for (const [r, [w, gi, md]] of SH.entries()) {
      const it = card(G, md || 'pic', w, cAt, { size: n() ? 0.8 : 1.0, drag: true }); await G.wait(250);
      if (r < 3) { await G.say('Watch me. ' + cap(say(w)) + '.', snd(L[gi]), 'It starts like ' + ['shell', 'chair', 'thumb'][gi] + '.'); await G.trail(it.obj.position, Hs.door(gi)()); it.placed = true; await it.moveTo(Hs.door(gi)(), 350); await it.remove(); continue; }
      G.newRound(); if (md) await G.say('Read the word. Which house?'); else { await it.say(); await G.say('Which house?'); }
      G.hint(async () => { await it.say(); await G.say('Listen to the start.', snd(L[gi])); await G.trail(it.obj.position, Hs.door(gi)()); });
      await sortOne(G, it, L.map((x, i) => Hs.door(i)), gi, async hi => { await G.wrong([cap(say(w)) + ' starts like ' + ['shell', 'chair', 'thumb'][gi] + '.', snd(L[gi])], it); });
      await G.right(Hs.door(gi)(), cap(say(w)) + '!'); await it.remove();
    }
    await G.done('Every one found its house!');
  } };

/* =========================================================== K-R45 the story path: read it, tap its picture =========================================================== */
const STORY2 = [['Eli can dig.', 'digging'], ['The ant is on a web.', 'web'], ['Eli gets a jar.', 'jar'], ['The duck has eggs.', 'eggs']];   /* REV-WSK2: the same story as the lesson K-R45 (ant, duck); the bug picture (a ladybug) is a two-name picture: never an answer or a choice */
function sentenceRow(G, text, at, k) { const S = G.S, g = new THREE.Group(), ws = text.replace(/\.$/, '').split(' '); let x = 0; const parts = [];
  ws.forEach((w, i) => { const t = wordTiles(w + (i === ws.length - 1 ? '' : ''), 0.42), wd = toks(w).length * 0.42 * 1.3; t.position.x = x + wd / 2; x += wd + 0.42; g.add(t); parts.push({ w, t, wd }); });
  const tot = x - 0.42; g.children.forEach(c => c.position.x -= tot / 2); const dot = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), toon(0x2E6BE6)); dot.position.set(tot / 2 + 0.12, -0.24, 0); g.add(dot);
  const lay = () => { g.position.copy(at()); g.scale.setScalar(k(tot)); }; lay(); S.scene.add(g); return { g, parts, lay, width: tot }; }
const story2 = {
  world(G) { const W = scenery(G, 'garden'); G.view(VIEW); G.mendyAt = { wide: [-5.2, 0.4, 0.8], narrow: [-1.6, 5.1, 0.38] }; return W; },
  async play(G) {
    const S = G.S, n = () => G.narrow(); G.rounds(STORY2.length); await G.say('A story about Eli.', 'Read each sentence. Tap its picture.');
    const strip = [], pool = STORY2.map(s => s[1]);
    for (const [ri, [text, p]] of STORY2.entries()) {
      G.newRound(); const row = sentenceRow(G, text, () => n() ? V(0, 3.0, -0.4) : V(0, 3.0, -0.6), w => n() ? Math.min(0.65, 5.0 / w) : 1.0); G.W.layout = row.lay;   /* REV-WSK2: a long sentence fits the phone (was cut off at 390) */
      const ps = shuffle([p, ...shuffle(pool.filter(x => x !== p)).slice(0, 2)]), its = ps.map((w, i) => G.item(w, below(G, i, 3), { size: n() ? 0.85 : 1.0 }));
      const good = its[ps.indexOf(p)];
      if (ri === 0) await G.say('Read it with your finger, from left to right.');
      G.hint(async () => { await G.say('Let\'s read it together.', text); good.glow(true); });
      await tapOne(G, its, good, async it => { await it.say(); await G.wrong(['Read it again. Look at each word.'], it); });
      await G.right(good.obj.position, text);
      S.scene.remove(row.g); strip.push(p); good.placed = true; const sx = strip.length - 1; await good.moveTo(n() ? V(-1.6 + sx * 0.8, 4.6, -1.6) : V(-4.6 + sx * 1.1, 4.1, -2.2), 350); good.size *= 0.55;
      await Promise.all(its.filter(i => i !== good).map(i => i.remove(150)));
    }
    await G.done('You read the whole story!');
  } };

/* =========================================================== K-R46 fix the story =========================================================== */
const FIX = [{ pic: 'reading', s: 'Eli can read.' }, { pic: 'fish', s: 'He sees a cat.', bad: 3, fix: 'fish', alt: 'hat' }, { pic: 'cat', s: 'He sees a cat.' },
  { pic: 'hat', s: 'He sees a fan.', bad: 3, fix: 'hat', alt: 'cat' }, { pic: 'sun', s: 'The sun is up.' }, { pic: 'singing', s: 'Eli can sit.', bad: 2, fix: 'sing', alt: 'sip' }];
const story3 = {
  world(G) { const W = scenery(G, 'meadow'); G.view(VIEW); return W; },
  async play(G) {
    const S = G.S, n = () => G.narrow(); G.rounds(FIX.length);
    const eli = await G.friend('eli'); await G.say('Eli wrote a story. Some words are wrong.', 'Read each one.');
    await G.say('Right? Tap Eli for a high five.', 'Wrong? Tap the wrong word.');
    for (const [ri, F] of FIX.entries()) {
      G.newRound(); const pic = G.item(F.pic, () => n() ? V(0, 3.8, -1.0) : V(0, 3.5, -1.2), { size: n() ? 0.8 : 1.0 });
      const row = sentenceRow(G, F.s, () => n() ? V(0, 2.4, -0.4) : V(0, 2.1, -0.6), w => n() ? Math.min(0.62, 5.0 / w) : 0.95); G.W.layout = row.lay;
      const hits = row.parts.map(pt => { const h = new THREE.Mesh(new THREE.BoxGeometry(pt.wd + 0.2, 0.8, 0.3), new THREE.MeshBasicMaterial({ visible: false })); pt.t.add(h); return h; });
      eli.set('think', 30); await G.say(ri === 0 ? 'Look at the picture. Read the sentence.' : 'Read it.');
      const ok = F.bad === undefined, eliAt = () => eli.top().add(V(0, -1.0, 0));
      await new Promise(res => { G.taps = [];
        G.expect(ok ? { kind: 'tap', at: eliAt } : { kind: 'tap', at: hits[F.bad] }); G.A.wrongMove = ok ? { kind: 'tap', at: hits[0] } : { kind: 'tap', at: eliAt };
        G.hint(async () => { await G.say('Let\'s read it together.', F.s); await G.say('Now look at the picture.'); });
        G.tap(eli.hit, async () => { if (ok) { G.taps = []; eli.set('happy', 1.5); eli.hopNow(); audio.clap(); res(); } else await G.wrong(['Look at the picture again.', 'One word does not match it.']); });
        hits.forEach((h, i) => G.tap(h, async () => { if (!ok && i === F.bad) { G.taps = []; res(); } else await G.wrong(ok ? ['That word is right.', 'Is the whole sentence right?'] : ['That word is right.', 'Find the one that does not match.']); })); });
      if (ok) await G.right(pic.obj.position, 'High five! ' + F.s);
      else { /* the wrong word pops out; he drags the right one in from two */
        const part = row.parts[F.bad], gap = () => part.t.getWorldPosition(new THREE.Vector3()); await S.tween(250, e => part.t.scale.setScalar(Math.max(0.0001, 1 - e)));
        await G.say('Which word matches the picture?');
        const opts = shuffle([F.fix, F.alt]), its = opts.map((w, i) => card(G, 'word', w, below(G, i, 2, true), { size: n() ? 0.7 : 0.8, drag: true })), good = its[opts.indexOf(F.fix)];
        G.hint(async () => { good.glow(true); await G.trail(good.obj.position, gap()); });
        await dropOne(G, its, good, gap, async it => { await G.wrong(['Read it. Does it match the picture?'], it); });
        eli.set('happy', 1.5); eli.hopNow(); await G.right(gap(), F.s.replace(part.w, F.fix) + ' Thank you!'); }
      S.scene.remove(row.g); G.taps = []; await clear(G);
    }
    eli.set('happy', 3); await G.done('Eli says thank you!');
  } };

/* =========================================================== the games =========================================================== */
const notHeart = ['it', 'he', 'so', 'at', 'sit', 'ten'];
export const GAMES = { abc, caps, mid,
  read: slide(['cat', 'map', 'pot', 'web', 'van', 'fox'], 'Read the words on the slide!', { cat: 'map', map: 'pot', pot: 'cat', web: 'van', van: 'fox', fox: 'web' }),
  boxes,
  heart: hunt('peek', { ch: 't', key: 'star', mode: 'word', target: true, n: 5, yes: ['the', 'I', 'is', 'to', 'see'], no: notHeart, ask: w => ['Find the word ' + w + '.'], pal: 'morning' }),
  heart2: hunt('kite', { ch: 't', key: 'kite', mode: 'word', target: true, n: 4, yes: ['and', 'my', 'we', 'go', 'like', 'you'], no: [], ask: w => ['Swipe up ' + w + '.'], pal: 'meadow' }),
  mix: hunt('arm', { ch: 't', key: 'octopus', mode: 'word', target: true, n: 4, yes: ['cat', 'sun', 'the', 'see', 'and', 'like'], no: [], ask: w => ['Find ' + w + '.'], pal: 'pond' }),
  sent, things, sh, story, story2, story3 };
