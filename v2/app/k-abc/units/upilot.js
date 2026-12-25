/* K1-ABC-OVERHAUL PILOT (Meir 2026-12-25, docs/v2-all/K1-GAME-OVERHAUL.md item 2; owner G-KABC 03). PRIVATE: no lesson door opens it,
   play.html?u=pilot&g=hear|build|blend. One sound, /m/, three missions that use it:
     hear  - The Market Crate: hear mmm, put the picture that starts with mmm in the m crate (drag it, tap it, or arrows + Enter)
     build - Build the m: put the three parts of m on the board in order (stick, hump, hump), then find m among other letters
     blend - The Sound Road: push m into o into p and hear them join, mop; then find the picture
   Every mission: a spoken + moving demo that teaches even with the sound off (the pieces move, a light trail shows the path), one guided
   try (the right one glows, no score), then new items on his own. A miss says why and he tries again; a second miss on one item shows
   the way again and gives a NEW item. Only his own first-try answers on his own items count (window.__pilot), never a demo, a guided or
   a helped answer, and nothing happens while he waits (idle repeats the ask and shows WHERE, never WHICH).
   Sounds: only the school voice saying real words and the start of a word ("Mmm... mop"); no made-up phoneme sounds. Pronunciation is
   not yet checked by a listener: pending. Pictures: the library's cut-outs (art/pics) and the app's existing 3D props; nothing new. */
import { THREE, V, shuffle, rnd, audio, FAST, ease } from '../game.js';
import { base, tree, basket, shelf } from '../scenes.js';
import { PICS } from '../props.js';
import { strokePoints, growTube, toon, C } from '../kit3d.js';
import { LETTERS, letterTile } from '../letters.js';

/* library pictures this pilot adds (paths in full so the build copies them) */
Object.assign(PICS, { magnet: '/pics/kabc-pic-magnet-cut.webp', muffin: '/pics/kabc-pic-muffin-cut.webp', six: '/pics/kabc-pic-six-cut.webp',
  sandbox: '/pics/kabc-pic-sandbox-cut.webp', sunset: '/pics/kabc-pic-sunset-cut.webp', hen: '/pics/kabc-pic-hen-cut.webp', jet: '/pics/kabc-pic-jet-cut.webp',
  rug: '/pics/kabc-pic-rug-cut.webp', wig: '/pics/kabc-pic-wig-cut.webp', yak: '/pics/kabc-pic-yak-cut.webp' });

export const ORDER = ['hear', 'build', 'blend'];
export const TITLES = { hear: 'The Market Crate', build: 'Build the Letter', blend: 'The Sound Road' };
const IDLE_MS = +(new URLSearchParams(location.search).get('idle')) || 9000;   /* a test may shorten the wait (idle=ms) */

/* PRIVATE PILOT: never sends anything to the school server. game.js reports rounds through window.TLS (stage/server.js, loaded after this
   module runs); here every TLS the page gets has gameAuto/gameAnswer/gameEnd that do nothing, so a signed-in boy who opens the link is not
   paid and nothing is saved. (When the K ABC owner patch with G.noSrv lands, use that instead.) */
(() => { let real = window.TLS, quiet = null; const wrap = () => { if (!real) return real; if (!quiet || Object.getPrototypeOf(quiet) !== real) quiet = Object.assign(Object.create(real), { gameAuto() {}, gameAnswer() {}, gameEnd() {}, pilotQuiet: true }); return quiet; };
  try { Object.defineProperty(window, 'TLS', { configurable: true, get: wrap, set: v => { real = v; } }); } catch (e) {} })();

/* ---------- what counts (the test reads this; nothing here is ever sent as his work except G.right) ---------- */
function track(mission) { const P = window.__pilot = { mission, phase: 'demo', own: 0, ownFirst: 0, helped: 0, guided: 0, reteach: 0, idle: 0, keys: 0, misses: 0, stars: 0, done: false, log: [] };
  P.note = (k, x) => { P.log.push([Math.round(performance.now()), k, x || '']); if (P.log.length > 200) P.log.shift(); }; return P; }

/* ---------- keys: ← → choose, Enter or Space does it. A ring shows what is chosen (only once he uses a key). ---------- */
function keyPad(G, P) {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.07, 10, 48), new THREE.MeshBasicMaterial({ color: C(0x2E6BE6), transparent: true, opacity: 0 }));
  G.S.scene.add(ring); const K = { list: [], i: 0, act: null, on: false };
  G.S.tick(t => { const c = K.list[K.i]; P.focus = K.act && c ? (c.data && c.data.head ? 'head' : c.name + (c.data && c.data.k != null ? c.data.k : '')) : null; if (!K.on || !c || !K.act) { ring.material.opacity = 0; return; }
    const p = c.obj ? c.obj.getWorldPosition(new THREE.Vector3()) : c.getWorldPosition(new THREE.Vector3()); ring.position.copy(p).add(V(0, 0, 0.5)); ring.scale.setScalar((G.narrow() ? 0.8 : 1) * (1 + Math.sin(t * 6) * 0.05)); ring.material.opacity = 0.9; });
  K.set = (list, act) => { K.list = list; K.i = Math.min(K.i, Math.max(0, list.length - 1)); K.act = act; };
  K.off = () => { K.act = null; };
  const onKey = e => { if (!K.act || !K.list.length) return; const k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowDown') { K.on = true; K.i = (K.i + 1) % K.list.length; e.preventDefault(); P.keys++; }
    else if (k === 'ArrowLeft' || k === 'ArrowUp') { K.on = true; K.i = (K.i - 1 + K.list.length) % K.list.length; e.preventDefault(); P.keys++; }
    else if (k === 'Enter' || k === ' ') { if (e.repeat) return; e.preventDefault(); K.on = true; P.keys++; const c = K.list[K.i], f = K.act; f(c); } };
  addEventListener('keydown', onKey); return K;
}

/* ---------- idle: after a quiet while, say the ask again and show WHERE it goes (no answer, no credit) ---------- */
function idler(G, P) {
  let t = null, fn = null; const poke = () => { clearTimeout(t); if (fn) t = setTimeout(async () => { P.idle++; P.note('idle'); await fn(); poke(); }, IDLE_MS); };
  ['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, poke, true));
  return { set(f) { fn = f; poke(); }, stop() { fn = null; clearTimeout(t); } };
}

/* a market road along the front: the cart moves on one stop for each of his own right answers */
function road(G, stops) {
  const cart = G.item('van', () => cartAt(0), { size: 0.9, hover: 0.02 }); cart.onTap = () => cart.poke(); let at = 0;
  function cartAt(k) { const n = G.narrow(), x0 = n ? -1.7 : -3.9, x1 = n ? 0.2 : 1.2; return V(x0 + (x1 - x0) * k / stops, n ? -0.7 : 0.15, n ? 1.8 : 1.5); }
  return { cart, step() { at = Math.min(stops, at + 1); cart.home = cartAt(at); audio.whoosh(); return cart.moveTo(cart.home, 600); }, layout() { cart.home = cartAt(at); cart.obj.position.copy(cart.home); } };
}

/* the guide's own move, slow enough to see: the picture rises, a light trail runs to the target, the picture goes in */
async function showMove(G, it, to, keep) { it.glow(true); G.mendy.set('point', 2); await G.trail(it.obj.position.clone(), to.clone()); await it.moveTo(to.clone().add(V(0, 0.2, 0.3)), FAST ? 0 : 900); it.glow(false); if (!keep) await it.goHome(FAST ? 0 : 500); }

/* =========================================================== hear: The Market Crate =========================================================== */
const M_WORDS = ['magnet', 'muffin', 'mop', 'mug', 'moon', 'mouse'], OTHER = ['six', 'sandbox', 'sunset', 'hen', 'jet', 'rug', 'wig', 'yak', 'sock'];
const START = { six: 'Sss', sandbox: 'Sss', sunset: 'Sss', sock: 'Sss', rug: 'Rrr' };   /* only sounds that can be stretched are said alone; never a single spoken letter (the voice would say its name) */
const hear = {
  world(G) { const W = base(G.S, 'morning', { clearW: 9 }); tree(G.S, -9, -6, { s: 1.5 }); tree(G.S, 9.5, -6.5, { s: 1.6, c1: 0x13924A, c2: 0x9BE94F });
    G.shelfW = shelf(G.S, -4.9, 4.9, -1.6, 1.3, 0xD9A066); G.shelfN = shelf(G.S, -2.7, 2.7, -1.6, 2.4, 0xD9A066);
    G.W_lay = () => { const n = G.narrow(); G.shelfW.visible = !n; G.shelfN.visible = n; }; G.W_lay();
    G.mendyAt = { wide: [-5.2, 1.2, 0.9], narrow: [-1.6, 4.3, 0.5] };
    G.view({ wide: [0, 2.0, 11.6, 5.6, 0.2], narrow: [0, 2.2, 5.0, 7.8, 0.22] }); return W; },
  async play(G) {
    const S = G.S, n = () => G.narrow(), P = track('hear'), K = keyPad(G, P), I = idler(G, P);
    const crate = basket(S, 0xC98A4A, 1.15), tag = letterTile('m'); S.scene.add(tag);
    const crateAt = () => n() ? V(1.25, 0.2, 1.0) : V(2.9, 0, 1.0);
    const OWN = 5, R = road(G, OWN);
    const place = () => { crate.position.copy(crateAt()); crate.scale.setScalar(n() ? 0.85 : 1); tag.position.copy(crateAt()).add(V(0, n() ? 0.45 : 0.5, n() ? 1.05 : 1.25)); tag.scale.setScalar(n() ? 0.42 : 0.5);   /* a label on the crate's front, so what goes in stays in sight */ R.layout(); };
    place(); G.W.layout = () => { G.W_lay(); place(); };
    const into = () => crate.position.clone().add(V(0, 0.9 * crate.scale.x, 0));
    const spot = (i, k) => () => n() ? V(-1.45 + i * 1.45, 2.95, -1.6) : V(-3.6 + i * (k === 2 ? 2.4 : 1.8), 1.95, -1.6);
    G.tap(tag, () => G.say('Mmm.'));   /* the letter on the crate says its sound again */
    G.rounds(OWN);
    let pool = shuffle(M_WORDS.slice()), others = shuffle(OTHER.slice());
    const nextM = () => { if (!pool.length) pool = shuffle(M_WORDS.slice()); return pool.pop(); }, nextO = () => { if (!others.length) others = shuffle(OTHER.slice()); return others.pop(); };
    /* one item: the pictures on the shelf, one starts with mmm; resolve(kind) when he puts the right one in */
    const item = (k, mode) => new Promise(async res => {
      const right = nextM(), set = shuffle([right].concat(Array.from({ length: k - 1 }, nextO))), its = set.map((w, i) => G.item(w, spot(i, k), { drag: true, size: 0.95, data: { m: w === right } }));
      const good = its.find(i => i.data.m); let misses = 0, over = false;
      if (mode === 'guided') good.glow(true);
      G.newRound(); G.expect({ kind: 'drag', from: good, to: into }); window.__abc.wrongMove = { kind: 'drag', from: its.find(i => !i.data.m), to: into };
      const finish = async (how) => { over = true; I.stop(); K.off(); G.onDrop(null); its.forEach(i => { i.onTap = () => i.poke(); }); await Promise.all(its.filter(i => i !== good).map(i => i.remove())); res(how); };
      const judge = async it => { if (over) return true; P.note('try', it.name + (it.data.m ? ' ok' : ' no'));
        if (it.data.m) { it.glow(false); it.placed = true; await it.moveTo(into().add(V(rnd(-0.3, 0.3), 0.1, 0.25)), 400); it.size *= 0.6;
          if (mode === 'own' && misses === 0) { P.own++; P.ownFirst++; await G.right(into().add(V(0, 0.8, 0)), it.name[0].toUpperCase() + it.name.slice(1) + '. Mmm!'); await R.step(); await finish('first'); }
          else { if (mode === 'own') { P.own++; P.helped++; await G.right(into().add(V(0, 0.8, 0)), 'Yes. ' + it.name + '. Mmm.'); } else { P.guided++; audio.chime([784, 988]); G.P.burst(into(), 0.15); await G.say('Yes! ' + it.name + '. Mmm.'); } await finish(misses ? 'helped' : 'guided'); }
          return true; }
        misses++; P.misses++;
        const Nm = it.name[0].toUpperCase() + it.name.slice(1), why = START[it.name] ? START[it.name] + '... ' + it.name + '. We need mmm.' : Nm + '. Listen: ' + it.name + '. We need mmm.';
        if (mode === 'guided') { await G.say(why); good.glow(true); return false; }
        await G.wrong([why], it);
        if (misses >= 2) { over = true; window.__abc.next = null; K.off(); I.stop(); P.reteach++; P.note('reteach'); await G.say('Watch.', good.name + '. Mmm... ' + good.name + '.'); await showMove(G, good, into(), true); good.placed = true; good.size *= 0.6; await finish('reteach'); return true; }
        return false; };
      G.onDrop(async (it, at) => { const hit = G.near(it, [into()], 170); if (!hit) return false; return judge(it); });
      its.forEach(it => { it.onTap = () => { it.poke(); judge(it).then(ok => { if (!ok && !it.placed) it.goHome(); }); }; });   /* a tap sends it to the crate too */
      K.set(its.filter(i => !i.placed), it => { judge(it).then(ok => { if (!ok && !it.placed) it.goHome(); }); });
      I.set(async () => { await G.say('Which one starts with mmm? Put it in the crate.'); crate.scale.setScalar(crate.scale.x * 1.12); await G.wait(250); place(); });
    });
    /* 1. hear it, see it: the guide does one */
    await G.say('Listen. Mmm.', 'This crate is for things that start with mmm.');
    P.phase = 'demo'; const d0 = G.item('magnet', spot(1, 3), { size: 0.95 }); await G.say('Magnet. Mmm... magnet.', 'Watch.'); await showMove(G, d0, into(), true); d0.size *= 0.6; await G.say('Magnet starts with mmm. In the crate!');
    /* 2. together: one try, the right one glows, nothing counts */
    P.phase = 'guided'; await G.say('Your turn. Find the one that starts with mmm.'); await item(2, 'guided');
    /* 3. on his own: new pictures, three to choose from; a second miss shows him and gives a new one */
    P.phase = 'own'; await G.say('Now on your own. Listen for mmm.');
    let own = 0, extra = 0; while (own < OWN && extra < 4) { const r = await item(3, 'own'); if (r === 'reteach') { extra++; continue; } own++; }
    P.phase = 'done'; I.stop(); K.off(); P.stars = P.ownFirst >= OWN - 1 ? 3 : P.ownFirst >= OWN - 2 ? 2 : 1; P.done = true;
    await G.done(P.ownFirst >= OWN - 1 ? 'The crate is full of mmm things!' : 'Good work. We will do more mmm next time.');
  }
};

/* =========================================================== build: Build the m =========================================================== */
const STROKE_NAMES = ['the tall stick', 'the first hump', 'the second hump'];
function strokeMesh(d, col, cx, cy) { const pts = strokePoints(d, 0.05, cx, cy, 0), g = growTube(pts, () => 0.13, (t, nr, c) => c.set(col)); g.userData.grow(1);
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4 })); m.castShadow = true; return m; }
const build = {
  world(G) { const W = base(G.S, 'garden', { clearW: 9 }); tree(G.S, -9, -6, { s: 1.4 }); tree(G.S, 9, -6.5, { s: 1.6, c1: 0xE85A9E, c2: 0xFFC2E2 });
    G.mendyAt = { wide: [-5.4, 1.2, 0.9], narrow: [-1.6, 4.4, 0.5] };
    G.view({ wide: [0, 2.0, 11.6, 5.6, 0.2], narrow: [0, 2.2, 5.0, 7.8, 0.22] }); return W; },
  async play(G) {
    const S = G.S, n = () => G.narrow(), P = track('build'), K = keyPad(G, P), I = idler(G, P);
    const strokes = LETTERS.m, board = new THREE.Group(); S.scene.add(board);
    const plank = new THREE.Mesh(new THREE.BoxGeometry(4.6, 3.0, 0.2), toon(0x7A5236, { rough: .7 })); plank.position.set(0, 2.75 - 0.1, -0.25); plank.receiveShadow = true; board.add(plank);
    const ghosts = strokes.map(d => { const m = strokeMesh(d, 0xFFFFFF, 0, 2.75); m.material.transparent = true; m.material.opacity = 0.28; board.add(m); return m; });
    const boardAt = () => n() ? V(0, 0.9, 0) : V(0.9, 0, 0), place = () => { board.position.copy(boardAt()); board.scale.setScalar(n() ? 0.62 : 0.9); };
    place(); G.W.layout = place;
    const slot = i => { const p = strokePoints(strokes[i], 0.05, 0, 2.75, 0); const mid = p[Math.floor(p.length / 2)].clone(); return board.localToWorld(mid.add(V(0, 0, 0.3))); };
    const center = () => board.localToWorld(V(0, 2.75, 0.3));
    /* the three parts, each a piece he can pick up (an empty holder with the stroke in it) */
    const pieceSpot = i => () => n() ? V(-1.5 + i * 1.5, -0.6, 1.6) : V(-3.4 + i * 1.6, 0.2, 1.4);
    const makePieces = () => [0, 1, 2].map(i => { const it = G.item('blank', pieceSpot(i), { drag: true, size: 1, hover: 0.05, data: { k: i } }); const m = strokeMesh(strokes[i], 0xE8434F, 0, 0); const pts = strokePoints(strokes[i], 0.05, 0, 0, 0);
      const c = pts.reduce((a, q) => a.add(q), V(0, 0, 0)).multiplyScalar(1 / pts.length); m.position.sub(c); it.obj.userData.inner.add(m); it.obj.userData.inner.scale.setScalar(0.9); return it; });
    const putIn = async (it, i) => { it.placed = true; it.live = false; await it.moveTo(slot(i), 350); it.obj.visible = false; ghosts[i].material.color.set(0xE8434F); ghosts[i].material.opacity = 1; audio.chime([660 + i * 120]); };
    const reset = () => ghosts.forEach(g => { g.material.color.set(0xFFFFFF); g.material.opacity = 0.28; });
    /* one build: he puts the parts in order; mode 'guided' glows the next part */
    const buildOnce = mode => new Promise(async res => {
      reset(); const ps = shuffle(makePieces().slice()); ps.forEach((p, j) => { p.at = pieceSpot(j); p.home = p.at(); p.obj.position.copy(p.home); });
      let next = 0, misses = 0, over = false; const want = () => ps.find(p => p.data.k === next);
      const ask = () => { if (mode === 'guided') want().glow(true); G.expect({ kind: 'drag', from: want(), to: center }); window.__abc.wrongMove = next < 2 ? { kind: 'drag', from: ps.find(p => p.data.k === 2 && !p.placed) || ps.find(p => p.data.k !== next && !p.placed), to: center } : null; K.set(ps.filter(p => !p.placed), act); };
      const done = async how => { over = true; I.stop(); K.off(); G.onDrop(null); res(how); };
      const act = async it => { if (over || it.placed) return true; P.note('piece', it.data.k + ' want ' + next);
        if (it.data.k === next) { it.glow(false); await putIn(it, next); next++;
          if (next === 3) { await G.say('Mmm.'); await done(misses ? 'helped' : 'first'); return true; }
          await G.say(next === 1 ? 'Now the hump.' : 'One more hump.'); ask(); return true; }
        misses++; P.misses++;
        if (mode === 'guided') { await G.say('First ' + STROKE_NAMES[next] + '.'); want().glow(true); return false; }
        await G.wrong(['Not yet. First ' + STROKE_NAMES[next] + '.'], it);
        if (misses >= 2) { P.reteach++; const w = want(); await G.say('Watch.'); w.glow(true); await G.trail(w.obj.position.clone(), slot(next)); w.glow(false); }   /* the way again; he still does it */
        return false; };
      G.onDrop(async (it, at) => { const hit = G.near(it, [center(), slot(0), slot(1), slot(2)], 220); if (!hit) return false; return act(it); });
      ps.forEach(p => { p.onTap = () => { p.poke(); act(p); }; });
      I.set(async () => { await G.say('Put the parts on the board.'); plank.scale.setScalar(1.06); await G.wait(250); plank.scale.setScalar(1); });
      ask();
    });
    G.rounds(3);
    await G.say('This is the letter for mmm.', 'It has three parts.');
    /* demo: the guide builds it, part by part (the parts move even with the sound off) */
    P.phase = 'demo'; { const ps = makePieces(); await G.say('Watch. Down. Hump. Hump.'); for (let i = 0; i < 3; i++) { ps[i].glow(true); await G.trail(ps[i].obj.position.clone(), slot(i)); await putIn(ps[i], i); }
      await G.say('Mmm. You see it?'); await G.wait(600); ps.forEach(p => p.remove(0)); reset(); }
    P.phase = 'guided'; await G.say('Your turn. Build it with me.'); P.guided++; await buildOnce('guided');
    audio.chime([784, 988]); await G.say('Yes!');
    P.phase = 'own'; await G.say('Now build it on your own.'); G.newRound(); const b = await buildOnce('own'); P.own++;
    if (b === 'first') { P.ownFirst++; await G.right(center(), 'You built it! Mmm!'); } else { P.helped++; await G.right(center(), 'You built it. Mmm.'); }
    /* then find m among other letters, twice, in new places (his own items) */
    for (let r = 0; r < 2; r++) {
      G.newRound(); const set = shuffle(['m', r ? 'w' : 'n', 's']), tiles = set.map((ch, i) => { const t = G.item('blank', () => n() ? V(-1.4 + i * 1.4, 0.5, 1.0) : V(-3.4 + i * 1.7, 0.4, 1.6), { size: 1, hover: 0.05, data: { ch } }); const L = letterTile(ch); L.scale.setScalar(0.9); t.obj.userData.inner.add(L); return t; });
      const good = tiles.find(t => t.data.ch === 'm'); let misses = 0;
      await G.say('Find the letter for mmm.');
      await new Promise(res => { const pick = async t => { if (t.data.ch === 'm') { K.off(); I.stop(); P.own++; if (!misses) P.ownFirst++; else P.helped++; await G.right(t.obj.position.clone(), 'Yes. That says mmm.'); res(); return; }
          misses++; P.misses++; await G.wrong(['That one does not say mmm. Look for a stick and two humps.'], t); if (misses >= 2) { P.reteach++; good.glow(true); } };
        G.expect({ kind: 'tap', at: good }); window.__abc.wrongMove = { kind: 'tap', at: tiles.find(t => t !== good) };
        tiles.forEach(t => { t.onTap = () => { t.poke(); pick(t); }; }); K.set(tiles, pick); I.set(async () => { await G.say('Find the letter for mmm.'); }); });
      await Promise.all(tiles.map(t => t.remove()));
    }
    P.phase = 'done'; P.stars = P.ownFirst >= 3 ? 3 : P.ownFirst >= 2 ? 2 : 1; P.done = true;
    await G.done(P.ownFirst >= 3 ? 'You know the letter for mmm!' : 'Good work. We will build more next time.');
  }
};

/* =========================================================== blend: The Sound Road ===========================================================
   He pushes the first sound into the rest of the word and hears them join: "Mmm... op. Mop." (first sound + the rest, the way K blending
   starts; the voice never says one stop sound alone, which it would say as a letter name). Then he finds the picture of the word. */
const RIME = { mop: 'op', mug: 'ug', map: 'ap' }, PICK = { mop: ['mop', 'mug', 'six'], mug: ['mug', 'rug', 'mop'], map: ['map', 'mat', 'mug'] };
const blend = {
  world(G) { const W = base(G.S, 'morning', { clearW: 9 }); tree(G.S, -9.5, -6, { s: 1.5 }); tree(G.S, 9.5, -6, { s: 1.5, c1: 0x13924A, c2: 0x9BE94F });
    const road2 = new THREE.Mesh(new THREE.BoxGeometry(14, 0.06, 1.3), toon(0x6B6F7A, { rough: .9 })); road2.position.set(0, 0.03, -0.4); road2.receiveShadow = true; G.S.scene.add(road2);
    G.mendyAt = { wide: [-5.4, 1.2, 0.9], narrow: [-1.6, 4.4, 0.5] };
    G.view({ wide: [0, 2.0, 11.6, 5.6, 0.2], narrow: [0, 2.2, 5.0, 7.8, 0.22] }); return W; },
  async play(G) {
    const S = G.S, n = () => G.narrow(), P = track('blend'), K = keyPad(G, P), I = idler(G, P);
    const headAt = () => n() ? V(-1.5, 1.9, -0.3) : V(-3.4, 1.5, -0.3), restAt = () => n() ? V(0.9, 1.9, -0.3) : V(1.6, 1.5, -0.3), joinAt = () => restAt().add(V(n() ? -1.36 : -1.6, 0, 0));   /* one tile's width left of the rest, so the word reads m-o-p */
    const tiles = (chs, at, opts) => { const t = G.item('blank', at, Object.assign({ size: 1, hover: 0.04 }, opts)); chs.split('').forEach((ch, k, a) => { const L = letterTile(ch); L.scale.setScalar(n() ? 0.8 : 1); L.position.x = (k - (a.length - 1) / 2) * 1.05; t.obj.userData.inner.add(L); }); return t; };
    /* one word: he pushes the first sound (drag it, tap it, or Enter) into the rest; a push the wrong way is a miss with the reason */
    const word = (w, mode) => new Promise(async res => {
      const head = tiles(w[0], headAt, { drag: true, data: { head: true } }), rest = tiles(RIME[w], restAt, { drag: true }); let misses = 0, over = false;
      if (mode === 'guided') head.glow(true);
      G.expect({ kind: 'drag', from: head, to: () => rest.obj.position.clone() }); window.__abc.wrongMove = { kind: 'drag', from: rest, to: () => head.obj.position.clone() };
      const join = async it => { if (over) return true;
        if (it !== head) { misses++; P.misses++; if (mode === 'guided') { await G.say('Start with the first sound.'); return false; } await G.wrong(['We start with the first sound.'], it); if (misses >= 2) { P.reteach++; head.glow(true); await G.trail(head.obj.position.clone(), rest.obj.position.clone()); } return false; }
        over = true; I.stop(); K.off(); G.onDrop(null); head.glow(false); head.placed = rest.placed = true; head.drag = rest.drag = false; audio.whoosh();
        head.home = joinAt(); await head.moveTo(head.home, 350); await G.say('Mmm... ' + RIME[w] + '.', w[0].toUpperCase() + w.slice(1) + '.'); res(misses); return true; };
      G.onDrop(async (it, at) => { const hit = G.near(it, [it === head ? rest.obj.position.clone() : head.obj.position.clone()], 200); if (!hit) return false; return join(it); });
      head.onTap = () => { head.poke(); join(head); }; rest.onTap = () => { rest.poke(); join(rest); };
      K.set([head, rest], join);
      I.set(async () => { await G.say('Push the first sound into the rest.'); });
    });
    const pick = (w, mode) => new Promise(async res => {
      const set = shuffle(PICK[w].slice()), its = set.map((p, i) => G.item(p, () => n() ? V(-1.45 + i * 1.45, -0.5, 1.9) : V(-3.2 + i * 3.2, 0.1, 1.9), { size: 1.0 })), good = its.find(i => i.name === w); let misses = 0;
      if (mode === 'guided') good.glow(true);
      await G.say('Which picture is ' + w + '?');
      const choose = async it => { if (it === good) { K.off(); I.stop(); res(misses); return; } misses++; P.misses++; it.poke();
        if (mode === 'guided') { await G.say('That is ' + it.name + '. Find ' + w + '.'); return; }
        await G.wrong(['That is ' + it.name + '. We made ' + w + '.'], it); if (misses >= 2) { P.reteach++; good.glow(true); } };
      G.expect({ kind: 'tap', at: good }); window.__abc.wrongMove = { kind: 'tap', at: its.find(i => i !== good) };
      its.forEach(it => { it.onTap = () => choose(it); }); K.set(its, choose); I.set(async () => { await G.say('Which picture is ' + w + '?'); });
    });
    const clear = () => Promise.all(G.items.filter(i => i.live || i.placed).map(i => { i.placed = false; return i.remove(); }));
    G.rounds(2);
    await G.say('On this road, sounds join to make a word.');
    /* demo: the guide pushes the first sound into the rest (it slides even with the sound off) */
    P.phase = 'demo'; { const h = tiles('m', headAt), r = tiles('op', restAt); await G.say('Watch.'); h.glow(true); G.mendy.set('point', 1.5); await G.trail(h.obj.position.clone(), r.obj.position.clone()); h.glow(false);
      await h.moveTo(joinAt(), FAST ? 0 : 700); await G.say('Mmm... op.', 'Mop.'); const pic = G.item('mop', () => n() ? V(0, -0.5, 1.9) : V(0, 0.1, 1.9), { size: 1.0 }); await G.say('This is a mop.'); await G.wait(500); await Promise.all([h, r, pic].map(t => t.remove())); }
    P.phase = 'guided'; await G.say('Your turn. Push the sounds together.'); P.guided++; await word('mop', 'guided'); await pick('mop', 'guided'); audio.chime([784, 988]); await G.say('Yes! Mop.'); await clear();
    P.phase = 'own'; await G.say('Now new words, on your own.');
    for (const w of ['mug', 'map']) {
      await word(w, 'own'); P.joined = (P.joined || 0) + 1; audio.chime([660, 880]); G.P.burst(joinAt(), 0.1);   /* joining is the step he does with the voice; the picture he picks is what counts */
      G.newRound(); const m2 = await pick(w, 'own'); P.own++; if (!m2) { P.ownFirst++; await G.right(V(0, 1.2, 1.5), 'Yes! ' + w[0].toUpperCase() + w.slice(1) + '!'); } else { P.helped++; await G.right(V(0, 1.2, 1.5), 'Yes, ' + w + '.'); }
      await clear();
    }
    P.phase = 'done'; P.stars = P.ownFirst >= 2 ? 3 : P.ownFirst >= 1 ? 2 : 1; P.done = true;
    await G.done(P.ownFirst >= 2 ? 'You can join sounds into words!' : 'Good work. We will join more next time.');
  }
};

export const GAMES = { hear, build, blend };
