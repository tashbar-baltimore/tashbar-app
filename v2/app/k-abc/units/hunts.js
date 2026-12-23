/* Kindergarten ABC 2.0 — the five Unit 4 hunts as factories, for any sound (Units 5-7; seat WSK-GAME 2026-12-22).
   hunt(kind, spec) -> a game { world, play }. Unit 4 keeps its own copies (units/u4.js); these are the same plays, with the sound as a setting:
     dig    dig and decide: tap a mound to dig up a card; keep it in the basket if it starts with the sound, else put it back in its hole
     arm    the long arm: draw a line from the key picture to a card; the arm reaches out and hugs the ones that start with the sound
     peek   peek-a-boo bushes: three cards peek up at once; tap the one that starts with the sound (or the one asked for)
     kite   swipe up the kites: swipe the right ones up into the sky; the others stay down
     eggs   mystery eggs: closed eggs say their word when tapped (ears only); the right ones go in the nest and hatch
     ride   the ride: Mendy runs down a path; he steers into the lane of the card that starts with the sound (G-KABC game loop, 12-23)
   spec = { ch: the sound ('r', 'sh' ...), key: its key picture ('rabbit'), mode: 'pic' | 'word' | 'let', yes: [...], no: [...], pal, ask, title lines }
     pic   picture cards (props.js: 3D model or library drawing)       word  word cards (letter tiles on a cream card; the voice reads it when tapped)
     let   letter tiles (silent: he finds the shape for the sound)
   spec.target: one right card per round, named by the voice ("Tap the word: see."), for heart words and things-we-do; then yes = the targets in order.
   Rules kept from Unit 4: the voice never says a letter's name (it plays the sound, or names the key picture); the first move is shown ("Watch me");
   a wrong move gets a gentle fix that says why; every round needs the skill. */
import { THREE, V, shuffle, rnd, audio, echo, WORDS, FAST } from '../game.js';
import { base, tree, pond, basket } from '../scenes.js';
import { prop } from '../props.js';
import { glow, toon } from '../kit3d.js';
import { letterTile } from '../letters.js';
import { snd1 } from './picks.js';

export const toks = w => w.match(/ck|qu|sh|ch|th|./g);
export const say = w => (WORDS[w] ? WORDS[w].say : w);
export const snd = ch => echo(() => audio.letter(ch));
const cap = w => w[0].toUpperCase() + w.slice(1);
/* the sign: the letter for the sound, beside the key picture, so he sees which letter he is finding (pictures and words only) */
const sign = (sp, parent, x, y, z, k) => { if (sp.mode === 'let' || sp.target) return; const t = letterTile(sp.ch); t.scale.setScalar(k); t.position.set(x, y, z); parent.add(t); };
const tapHit = (obj, r = 0.9) => { const h = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), new THREE.MeshBasicMaterial({ visible: false })); obj.add(h); return h; };
export function wordTiles(w, k = 0.44) { const g = new THREE.Group(), T = toks(w); let x = 0; const ws = T.map(c => (c.length > 1 ? 1.58 : 1.0) * k * 1.3), tot = ws.reduce((a, b) => a + b, 0);
  T.forEach((c, i) => { const t = letterTile(c); t.scale.setScalar(k); t.position.set(x + ws[i] / 2 - tot / 2, 0, 0); x += ws[i]; g.add(t); }); return g; }

/* one card on the scene: a picture, a word card or a letter tile */
export function card(G, mode, name, at, opts = {}) {
  if (mode === 'pic') return G.item(name, at, opts);
  if (mode === 'word') { const it = G.item('card', at, Object.assign({ hover: 0.04 }, opts)), quiet = opts.quiet, L = toks(name).length, t = wordTiles(name, L <= 3 ? 0.44 : L === 4 ? 0.36 : 0.3); t.position.set(0, 0, 0.12); it.obj.add(t);
    it.say = () => audio.say(name); it.onTap = () => { if (!quiet) it.say(); it.poke(); }; return it; }   /* quiet: a heart word he must read is not read out when tapped */
  const it = G.item('blank', at, opts), t = letterTile(name); t.scale.setScalar(0.9); it.obj.add(t); it.say = () => Promise.resolve(); it.onTap = () => it.poke(); return it;
}
/* what the voice says about a card: a picture or word by its name, a letter tile only as "that letter" (never its name) */
const nameOf = (mode, w) => mode === 'let' ? 'That letter' : cap(say(w));
const wrongLine = (sp, w) => sp.target ? [nameOf(sp.mode, w) + '.', ...sp.ask(sp.cur)] : sp.mode === 'let' ? ['That letter says another sound.', 'Listen.', snd(sp.ch)] : [nameOf(sp.mode, w) + '. Listen to the start.', snd(sp.ch)];
const rightLine = (sp, w, tail) => (sp.mode === 'let' ? 'Yes! That letter!' : cap(say(w)) + '!') + (tail ? ' ' + tail : '');
const cueLine = sp => sp.target ? sp.ask(sp.cur) : sp.mode === 'let' ? ['Find the letter for this sound.', snd(sp.ch), 'Like ' + say(sp.key) + '.'] : ['Listen for this sound.', snd(sp.ch), 'Like ' + say(sp.key) + '.'];
const startWord = sp => sp.mode === 'let' ? 'the letter for this sound' : sp.mode === 'word' ? 'the words that start with this sound' : 'the ones that start with this sound';
function pickSet(sp, nYes, nNo) { const y = sp.yes.slice(0, nYes), no = shuffle(sp.no).slice(0, nNo); return { y, no }; }
const FAR = [[-9, -6, 1.5], [9, -6, 1.6]];
const scenery = (G, pal, cols) => { const W = base(G.S, pal, { clearW: 7 }); FAR.forEach(([x, z, s], i) => tree(G.S, x, z, Object.assign({ s }, cols && cols[i] ? { c1: cols[i][0], c2: cols[i][1] } : {}))); return W; };

/* =========================================================== dig and decide =========================================================== */
function dig(sp) { return {
  world(G) { const W = scenery(G, sp.pal || 'garden', [[0x5A9E2A, 0xB8E06A]]); G.view({ wide: [0, 1.9, 11.4, 5.8, 0.24], narrow: [0, 2.0, 5.2, 8.0, 0.28] }); G.mendyAt = { wide: [-4.9, 0.4, 0.85], narrow: [-1.55, 4.1, 0.45] }; return W; },
  async play(G) {
    const S = G.S, n = () => G.narrow(), { y, no } = pickSet(sp, 3, 3), set = shuffle([...y.map(w => [w, true]), ...no.map(w => [w, false])]);
    const bk = basket(S, 0xD8A060, 0.85), bAt = () => n() ? V(1.4, 0, 2.6) : V(4.0, 0, 1.3); bk.position.copy(bAt());
    const kp = prop(sp.key); kp.scale.setScalar(0.55); bk.add(kp); kp.position.set(0, 1.25, 0.6); sign(sp, bk, -0.95, 1.25, 0.6, 0.55);   /* the basket shows the key picture: things that start like it go here */
    const holeAt = i => n() ? V(-1.2 + (i % 3) * 1.2, 0, 0.4 + Math.floor(i / 3) * 1.4) : V(-2.9 + i * 1.15, 0, 0.6);
    const earth = toon(0x8A5A34, { rough: .95 }), dark = toon(0x4A2E1A, { rough: 1 });
    const mounds = set.map((s2, i) => { const g = new THREE.Group(), m = new THREE.Mesh(new THREE.SphereGeometry(0.48, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), earth); m.scale.set(1, 0.55, 0.8); m.castShadow = m.receiveShadow = true; g.add(m);
      const hole = new THREE.Mesh(new THREE.CircleGeometry(0.34, 24), dark); hole.rotation.x = -Math.PI / 2; hole.position.y = 0.02; hole.visible = false; g.add(hole); g.userData = { m, hole, i }; g.position.copy(holeAt(i)); S.scene.add(g); return g; });
    G.W.layout = () => { bk.position.copy(bAt()); mounds.forEach(g => g.position.copy(holeAt(g.userData.i))); };
    const shovel = new THREE.Group(); { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.9, 10), toon(0xC98A4B)); st.position.y = 0.45; shovel.add(st); const bl = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), toon(0x9FB0C8, { metal: .5, rough: .3 })); bl.rotation.x = Math.PI; bl.scale.set(1, 1.4, 0.4); shovel.add(bl); }
    shovel.visible = false; S.scene.add(shovel);
    G.rounds(set.length); await G.say('Let\'s dig in the garden!', 'Keep ' + startWord(sp) + '.', snd(sp.ch), 'Like ' + say(sp.key) + '.');
    await G.say('Put the others back in their hole.');
    { /* watch me: Mendy keeps the key picture */ const d = G.item(sp.key, () => bk.position.clone().add(V(n() ? -1.4 : -1.8, 1.4, 0)), { size: 0.9 }); await G.wait(300);
      await G.say('Watch me. ' + cap(say(sp.key)) + '.', snd(sp.ch), 'It starts with this sound. I keep it!'); await G.trail(d.obj.position, bk.position.clone().add(V(0, 0.9, 0))); await d.moveTo(bk.position.clone().add(V(0, 0.8, 0)), 400); await d.remove(); await G.say('Now you! Tap a mound to dig.'); }
    for (let r = 0; r < set.length; r++) {
      G.newRound(); const [w, yes] = set[r], md = mounds[r];
      md.userData.m.material = toon(0xB07A44, { rough: .9, emissive: 0x553300, ei: .4 });
      await new Promise(res => { G.expect({ kind: 'tap', at: () => md.position.clone().add(V(0, 0.2, 0)) }); G.A.wrongMove = null; G.taps = []; G.tap(tapHit(md, 0.7), () => { G.taps = []; res(); }); });
      shovel.visible = true; for (let k = 0; k < 3; k++) { shovel.position.copy(md.position).add(V(0.3, 0.5, 0.2)); await S.tween(FAST ? 0 : 160, e => { shovel.rotation.z = -0.6 + e * 0.9; }); audio.burst(500, 0.8, 90, 0.35, 'lowpass'); G.P.twinkle(md.position.clone().add(V(0, 0.3, 0)), 2); }
      shovel.visible = false; md.userData.m.visible = false; md.userData.hole.visible = true;
      const it = card(G, sp.mode, w, () => md.position.clone().add(V(0, 1.0, 0)), { size: n() ? 0.9 : 1.0, drag: true }); await G.wait(300); await it.say();
      const toB = () => bk.position.clone().add(V(0, 0.9, 0)), toH = () => md.position.clone().add(V(0, 0.15, 0));
      G.expect({ kind: 'drag', from: it, to: yes ? toB : toH }); G.A.wrongMove = { kind: 'drag', from: it, to: yes ? toH : toB };
      G.hint(async () => { it.glow(true); await it.say(); await G.say('Listen.', snd(sp.ch)); await G.trail(it.obj.position, yes ? toB() : toH()); });
      await new Promise(res => { G.onDrop(async (it2, at) => { const tB = { screen: () => S.toScreen(toB()) }, tH = { screen: () => S.toScreen(toH()) }, hit = G.near(it2, [tB, tH], 140);
        if (!hit) return false; const isB = hit === tB;
        if (isB === yes) { it2.placed = true; await it2.moveTo(isB ? toB() : toH(), 300); res(); return true; }
        await G.wrong(isB ? [...wrongLine(sp, w), 'Put it back in the hole.'] : [nameOf(sp.mode, w) + ' starts with this sound!', snd(sp.ch), 'Keep it in the basket.'], it2); return false; }); });
      G.onDrop(null); await G.right(it.obj.position, yes ? rightLine(sp, w, 'Into the basket!') : 'Back in the hole!');
      if (yes) { it.size *= 0.55; await it.moveTo(bk.position.clone().add(V(rnd(-0.3, 0.3), 0.75, rnd(-0.1, 0.2))), 250); } else { await it.remove(); md.userData.m.visible = true; md.userData.m.material = earth; md.userData.hole.visible = false; }
    }
    await G.done('What a garden!');
  } }; }

/* =========================================================== the long arm =========================================================== */
function arm(sp) { return {
  world(G) { const W = scenery(G, sp.pal || 'pond', [null, [0x13924A, 0x9BE94F]]); pond(G.S, 0, -1.6, 2.4, 2.4);
    G.view({ wide: [0, 2.2, 11.4, 6.0, 0.2], narrow: [0, 2.4, 5.4, 8.4, 0.24] }); G.mendyAt = { wide: [-5.0, 0.5, 0.85], narrow: [-1.55, 4.6, 0.4] }; return W; },
  async play(G) {
    const S = G.S, n = () => G.narrow(), N = sp.target ? (sp.n || sp.yes.length) : Math.min(3, sp.yes.length), { y, no } = sp.target ? { y: sp.yes, no: shuffle(sp.no).slice(0, Math.max(0, 6 - sp.yes.length)) } : pickSet(sp, N, 3), set = shuffle([...y.map(w => [w, true]), ...no.map(w => [w, false])]);
    const hub = prop(sp.key); S.scene.add(hub); const hAt = () => n() ? V(0, 0.9, 1.9) : V(0, 0.9, 0.6); hub.position.copy(hAt()); hub.scale.setScalar(n() ? 1.1 : 1.35); sign(sp, hub, 0.95, 0.2, 0.2, 0.45);
    S.tick(t => { hub.userData.inner.rotation.z = Math.sin(t * 1.4) * 0.06; hub.userData.inner.position.y = Math.sin(t * 2) * 0.06; });
    const wd = sp.mode === 'word', ring = (i, m) => { const a = Math.PI * (0.12 + 0.76 * i / (m - 1));
      if (wd) return n() ? V(-0.95 + (i % 2) * 1.9, 2.55 + Math.floor(i / 2) * 1.15, 0.2) : V(Math.cos(a) * -4.6, 1.1 + Math.sin(a) * 2.8, -0.4);   /* word cards are wide: a grid on a phone */
      return n() ? V(Math.cos(a) * -1.65, 2.5 + Math.sin(a) * 2.4, 0.2) : V(Math.cos(a) * -4.0, 1.1 + Math.sin(a) * 2.6, -0.4); };
    const its = set.map(([w, yes], i) => card(G, sp.mode, w, () => ring(i, set.length), { quiet: !!sp.target, size: n() ? (wd ? 0.82 : 0.78) : (wd ? 0.8 : 1.0), data: { yes, w } }));
    G.W.layout = () => { hub.position.copy(hAt()); hub.scale.setScalar(n() ? 1.1 : 1.35); };
    const hubItem = { obj: hub, screen: () => S.toScreen(hub.position.clone().add(V(0, 0.2, 0))) };
    const lineM = new THREE.LineBasicMaterial({ color: 0xFF8A65 }), line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(0, 0, 0), V(0, 0, 0)]), lineM); line.visible = false; S.scene.add(line);
    const armM = toon(0xFF8A65, { clear: .7, rough: .35 });
    const reach = async (to, keep) => { const from = hub.position.clone().add(V(0, 0.1, 0.3)), a = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 1, 12), armM); S.scene.add(a);
      const set2 = k => { const end = from.clone().lerp(to, k), mid = from.clone().add(end).multiplyScalar(0.5); a.position.copy(mid); a.scale.set(1, Math.max(0.01, from.distanceTo(end)), 1); a.lookAt(end); a.rotateX(Math.PI / 2); };
      await S.tween(350, e => set2(e)); if (!keep) await S.tween(300, e => set2(1 - e)); return { arm: a, set2 }; };
    G.rounds(N); await G.say(sp.target ? 'A long arm! It reaches for words.' : 'A long arm! It hugs ' + startWord(sp) + '.', ...(sp.target ? [] : [snd(sp.ch), 'Like ' + say(sp.key) + '.']));
    await G.say('Draw a line from the ' + say(sp.key) + ' to a card.');
    { /* watch me */ const g = its.find(i => i.data.yes); sp.cur = g.data.w; await G.say('Watch me.', ...cueLine(sp)); await G.trail(hub.position, g.obj.position); await G.say('I draw a line to this one. Now you!'); }
    const el = S.renderer.domElement; let dragging = false, roundDone = null;
    const down = e => { const p = hubItem.screen(); if (Math.hypot(e.clientX - p.x, e.clientY - p.y) < 90) { dragging = true; G.locked = true; line.visible = true; } };
    const move = e => { if (!dragging) return; const q = S.onPlane(e, 0.2); if (q) line.geometry.setFromPoints([hub.position.clone().add(V(0, 0.1, 0.3)), q]); };
    const up = async e => { if (!dragging) return; dragging = false; G.locked = false; line.visible = false; const live = its.filter(i => i.live && !i.placed);
      let best = null, bd = 1e9; live.forEach(it => { const p = it.screen(), d = Math.hypot(p.x - e.clientX, p.y - e.clientY); if (d < bd) { bd = d; best = it; } });
      if (best && bd < 110 * Math.max(0.6, Math.min(innerWidth, innerHeight) / 768) && roundDone) roundDone(best); };
    el.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up);
    const order = sp.target ? shuffle(sp.yes).slice(0, N) : null;
    for (let r = 0; r < N; r++) {
      G.newRound(); const good = () => its.find(i => i.data.yes && !i.placed && (!order || i.data.w === order[r])), bad = () => its.find(i => i.live && !i.placed && i !== good() && (order || !i.data.yes)),
        alt = () => order ? good() : its.filter(i => i.data.yes && !i.placed).pop();   /* the robot takes the LAST right card, so a right card that is not the first is played too (review 2) */
      if (order) { sp.cur = order[r]; await G.say(...sp.ask(order[r])); }
      G.expect({ kind: 'drag', from: hubItem, to: () => alt().obj.position }); G.A.wrongMove = { kind: 'drag', from: hubItem, to: () => bad().obj.position };
      G.hint(async () => { const g = good(); g.glow(true); await G.say(...cueLine(sp)); await G.trail(hub.position, g.obj.position); });
      await new Promise(res => { roundDone = async it => { await it.say(); if (it === good() || (!order && it.data.yes && !it.placed)) {   /* any right card is right (review 2: only the first one counted) */ roundDone = null; it.placed = true; it.glow(false);
          const { arm: a, set2 } = await reach(it.obj.position.clone(), true); const p0 = it.obj.position.clone(), tgt = hub.position.clone().add(V((r - 1) * 0.5, -0.3, 0.6));
          await S.tween(400, e => { it.obj.position.lerpVectors(p0, tgt, e); set2(1 - e * 0.85); }); S.scene.remove(a); it.size *= 0.5; await G.right(it.obj.position, rightLine(sp, it.data.w, 'A big hug!')); res(); }
        else { await reach(it.obj.position.clone(), false); await G.wrong(wrongLine(sp, it.data.w), it); } }; });
    }
    el.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up);
    await G.done('Hugs for everyone!');
  } }; }

/* =========================================================== peek-a-boo =========================================================== */
function peek(sp) { return {
  world(G) { const W = scenery(G, sp.pal || 'morning', [null, [0xE85A9E, 0xFFC2E2]]); G.view({ wide: [0, 1.8, 11.0, 5.6, 0.2], narrow: [0, 2.0, 5.2, 8.0, 0.24] }); G.mendyAt = { wide: [-4.9, 0.4, 0.85], narrow: [-1.55, 4.1, 0.45] }; return W; },
  async play(G) {
    const S = G.S, n = () => G.narrow(), bAt = i => n() ? V(-1.3 + i * 1.3, 0, 0.9 + (i % 2) * 0.6) : V(-3.0 + i * 3.0, 0, 0.4);
    const bm = toon(0x3DAE4A, { rough: .6, sheen: .5 }), bushes = [0, 1, 2].map(i => { const g = new THREE.Group(); [[0, 0.5, 0, 0.62], [-0.5, 0.4, 0.1, 0.45], [0.5, 0.4, 0.1, 0.45], [0, 0.85, 0.05, 0.42]].forEach(([x, y, z, r]) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), bm); b.position.set(x, y, z); b.castShadow = true; g.add(b); });
      [[-0.3, 0.7], [0.35, 0.55], [0.05, 1.05]].forEach(([x, y]) => { const f = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), toon(0xFFF0F6)); f.position.set(x, y, 0.5); g.add(f); }); g.position.copy(bAt(i)); g.scale.setScalar(n() ? 0.62 : 1); S.scene.add(g); return g; });
    const catcher = prop(sp.key); S.scene.add(catcher); const cAt = () => n() ? V(0.8, 2.7, 0.4) : V(1.6, 3.0, 0.2);   /* REV-WSK2: it stood over the last bush and its letter sign was cut off (390 and 1366); now above the bushes */ catcher.position.copy(cAt()); catcher.scale.setScalar(0.9); sign(sp, catcher, 0.95, 0.3, 0, 0.5);   /* on a phone it waits above the bushes, never over a card */
    G.W.layout = () => { bushes.forEach((b, i) => { b.position.copy(bAt(i)); b.scale.setScalar(n() ? 0.62 : 1); }); catcher.position.copy(cAt()); };
    const N = sp.target ? (sp.n || sp.yes.length) : Math.min(3, sp.yes.length), yes = shuffle(sp.yes).slice(0, N), no = shuffle(sp.no);
    G.rounds(N); await G.say('Cards are playing peek-a-boo!', 'Three peek out at once.');
    await G.say(sp.target ? 'Tap the one I ask for.' : 'Tap ' + (sp.mode === 'let' ? 'the letter for this sound.' : 'the one that starts with this sound.'), ...(sp.target ? [] : [snd(sp.ch), 'Like ' + say(sp.key) + '.']));
    for (let r = 0; r < N; r++) {
      if (r > 0 && no.length > 2) no.push(no.shift(), no.shift());   /* new wrong cards each round */
      G.newRound(); const good = yes[r], bads = (sp.target ? shuffle(sp.yes.filter(w => w !== good)).concat(no) : no).slice(0, 2); let done = false, peekN = 0; sp.cur = good;
      G.hint(async () => { await G.say(...cueLine(sp)); });
      while (!done) {
        const ws = shuffle([good, ...bads]), its = ws.map((w, i) => card(G, sp.mode, w, () => bushes[i].position.clone().add(V(0, n() ? 1.0 : 1.4, n() ? 0.1 : 0.2)), { size: n() ? (sp.mode === 'word' ? 0.72 : 0.62) : 0.9, data: { yes: w === good, w } }));
        if (sp.mode !== 'let' && !sp.target) for (const it of its) {   /* a word asked for is never read out first: he reads it */ await G.wait(FAST ? 0 : 150); await it.say(); }
        if (sp.target || sp.mode === 'let') await G.say(...cueLine(sp));
        const g = its.find(i => i.data.yes); G.expect({ kind: 'tap', at: g }); G.A.wrongMove = { kind: 'tap', at: its.find(i => !i.data.yes) };
        let busy = false; const T0 = S.t, stay = FAST ? 6 : 10;
        await new Promise(res => { its.forEach(it => it.onTap = async () => { if (busy || done) return; busy = true; it.poke();
            if (it.data.yes) { done = true; await it.say(); const p0 = it.obj.position.clone(); await S.tween(350, e => it.obj.position.lerpVectors(p0, catcher.position.clone().add(V(0, 1.2, 0)), e)); await G.right(catcher.position.clone().add(V(0, 1, 0)), rightLine(sp, it.data.w, 'Caught it!')); res(); }
            else { await it.say(); await G.wrong(wrongLine(sp, it.data.w), it); }
            busy = false; });
          const id = setInterval(() => { if (done) return clearInterval(id); if (!busy && S.t - T0 > stay) { clearInterval(id); res(); } }, 100); });
        await Promise.all(its.map(it => it.remove(200)));
        if (!done) { peekN++; await G.say(peekN < 2 ? 'They hid! Watch, they peek again.' : 'Here they come again.'); }
      }
    }
    await G.done('You found them all!');
  } }; }

/* =========================================================== kites =========================================================== */
function kite(sp) { return {
  world(G) { const W = scenery(G, sp.pal || 'meadow'); G.view({ wide: [0, 2.6, 11.4, 6.6, 0.18], narrow: [0, 2.8, 5.2, 8.6, 0.22] }); G.mendyAt = { wide: [-5.0, 0.4, 0.85], narrow: [-1.55, 5.0, 0.4] }; return W; },
  async play(G) {
    const S = G.S, n = () => G.narrow(), N = sp.target ? (sp.n || sp.yes.length) : Math.min(3, sp.yes.length), { y, no } = sp.target ? { y: sp.yes, no: shuffle(sp.no).slice(0, Math.max(0, 6 - sp.yes.length)) } : pickSet(sp, N, 6 - N), set = shuffle([...y.map(w => [w, true]), ...no.map(w => [w, false])]), cols = [0xFF5A6E, 0xFFB020, 0x4DDB6A, 0x4DB2FF, 0xB46BFF, 0xFF7AC8];
    const wd = sp.mode === 'word', at = i => () => wd ? (n() ? V(-0.9 + (i % 2) * 1.8, 0.8 + Math.floor(i / 2) * 1.25, 1.2 - Math.floor(i / 2) * 0.6) : V(-2.7 + (i % 3) * 2.7, 0.85 + Math.floor(i / 3) * 1.6, 0.6 - Math.floor(i / 3) * 0.9))
      : n() ? V(-1.2 + (i % 3) * 1.2, 0.8 + Math.floor(i / 3) * 1.3, 1.2 - Math.floor(i / 3) * 0.8) : V(-3.4 + i * 1.36, 0.85, 0.6);   /* word cards are wide: two rows */
    const its = set.map(([w, yes], i) => { const it = card(G, sp.mode, w, at(i), { quiet: !!sp.target, size: n() ? (wd ? 0.85 : 0.62) : (wd ? 0.75 : 0.8), drag: true, data: { yes, w } }), sh = new THREE.Shape(); sh.moveTo(0, 0.95); sh.lineTo(0.75, 0.1); sh.lineTo(0, -0.85); sh.lineTo(-0.75, 0.1); sh.closePath();
      const kt = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: false }), toon(cols[i], { clear: 1, rough: .3 })); kt.position.z = -0.35; if (sp.mode === 'word') kt.scale.set(1.35, 1, 1); it.obj.add(kt);
      const tail = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, -0.85, -0.3), V(0.2, -1.1, -0.3), V(-0.1, -1.35, -0.3)]), 12, 0.025, 6), toon(0xFFFFFF)); it.obj.add(tail); return it; });
    if (!sp.target) { /* the key picture and its letter wait in the sky: the kites fly up to them */ const top = new THREE.Group(), kp = prop(sp.key); kp.scale.setScalar(0.8); kp.position.x = -0.6; top.add(kp); sign(sp, top, 0.6, 0, 0, 0.6); S.scene.add(top);
      const tAt = () => n() ? V(0, 4.6, -1.2) : V(0, 3.9, -1.5); top.position.copy(tAt()); const lay0 = G.W.layout; G.W.layout = () => { lay0 && lay0(); top.position.copy(tAt()); }; }
    G.rounds(N); await G.say('Windy day! These kites want to fly.', sp.target ? 'Swipe up the one I ask for.' : 'Swipe up ' + startWord(sp) + '.', ...(sp.target ? [] : [snd(sp.ch), 'Like ' + say(sp.key) + '.']));
    { const g = its.find(i => i.data.yes); await G.say('Watch me.'); await G.trail(g.obj.position, g.obj.position.clone().add(V(0, 2.4, 0))); await G.say('Swish! Up it goes. Now you!'); }
    const order = sp.target ? shuffle(sp.yes).slice(0, N) : null; let got = 0;
    while (got < N) {
      G.newRound(); const good = its.find(i => i.data.yes && !i.placed && (!order || i.data.w === order[got])), bad = its.find(i => i !== good && i.live && !i.placed && (order || !i.data.yes)),
        alt = order ? good : its.filter(i => i.data.yes && !i.placed).pop();   /* the robot swipes the LAST right kite (review 2) */
      sp.cur = good.data.w; if (order || sp.mode === 'let') await G.say(...cueLine(sp));
      G.expect({ kind: 'drag', from: alt, to: () => alt.obj.position.clone().add(V(0, 2.6, 0)) }); G.A.wrongMove = bad ? { kind: 'drag', from: bad, to: () => bad.obj.position.clone().add(V(0, 2.6, 0)) } : null;
      G.hint(async () => { good.glow(true); await G.say(...cueLine(sp)); await G.trail(good.obj.position, good.obj.position.clone().add(V(0, 2.4, 0))); });
      await new Promise(res => { G.onDrop(async (it, p) => { if (p.y - it.home.y < 0.9) return false;
        await it.say(); if (it === good || (!order && it.data.yes && !it.placed)) { it.placed = true; audio.whoosh(); const p0 = it.obj.position.clone(), to = V(p0.x * 0.6 + rnd(-1, 1), n() ? 6.6 : 5.0, -1.5 - got);
          S.tween(1200, e => it.obj.position.lerpVectors(p0, to, e)); got++; await G.right(to, rightLine(sp, it.data.w, 'Up, up!')); res(); return true; }
        await G.wrong([...wrongLine(sp, it.data.w), 'That kite stays down.'], it); return false; }); });
      G.onDrop(null);
    }
    await G.done('Look at them fly!');
  } }; }

/* =========================================================== mystery eggs (ears only) =========================================================== */
function eggs(sp) { return {
  world(G) { const W = scenery(G, sp.pal || 'golden', [[0x5A9E2A, 0xD8E04A], [0x6AAE2A, 0xF2C84A]]); G.view({ wide: [0, 1.9, 11.0, 5.6, 0.22], narrow: [0, 2.0, 5.2, 8.0, 0.26] }); G.mendyAt = { wide: [-4.9, 0.4, 0.85], narrow: [-1.55, 4.1, 0.45] }; return W; },
  async play(G) {
    const S = G.S, n = () => G.narrow(), N = Math.min(3, sp.yes.length), { y, no } = pickSet(sp, N, 3), set = shuffle([...y.map(w => [w, true]), ...no.map(w => [w, false])]);
    const nest = new THREE.Group(), straw = toon(0xC8924A, { rough: .9 }); const t1 = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.3, 12, 36), straw); t1.rotation.x = Math.PI / 2; nest.add(t1); const bot = new THREE.Mesh(new THREE.CircleGeometry(0.85, 30), toon(0x9C6A3E, { rough: 1 })); bot.rotation.x = -Math.PI / 2; bot.position.y = -0.1; nest.add(bot);
    const glowR = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.05, 8, 48), glow(0xFFE14D, 1.4)); glowR.rotation.x = Math.PI / 2; nest.add(glowR); S.scene.add(nest); { const kp = prop(sp.key); kp.scale.setScalar(0.5); kp.position.set(-0.55, 1.1, -0.4); nest.add(kp); sign(sp, nest, 0.45, 1.1, -0.4, 0.5); }
    const nAt = () => n() ? V(0, 0.35, 2.4) : V(3.6, 0.35, 1.0); nest.position.copy(nAt()); S.tick(t => glowR.scale.setScalar(1 + Math.sin(t * 3) * 0.04));
    const at = i => () => n() ? V(-1.2 + (i % 3) * 1.2, 2.6 + Math.floor(i / 3) * 1.25, 0) : V(-3.6 + (i % 3) * 1.5, 0.75 + Math.floor(i / 3) * 1.4, 0.2 - Math.floor(i / 3) * 0.9);
    const its = set.map(([w, yes], i) => { const it = G.item('egg', at(i), { size: n() ? 0.72 : 0.85, drag: true, data: { yes, w } }); it.say = () => audio.say(say(w)); it.onTap = () => { it.say(); it.poke(); }; return it; });
    G.W.layout = () => nest.position.copy(nAt());
    G.rounds(N); await G.say('Mystery eggs! Tap an egg to hear its word.', 'Does it start with this sound?', snd(sp.ch), 'Like ' + say(sp.key) + '.');
    await G.say('Put those eggs in the nest. Listen first!');
    { const g = its.find(i => i.data.yes); g.poke(); await G.say('Watch me.'); await g.say(); await G.say('It starts with this sound!', snd(sp.ch), 'So it goes in the nest.'); await G.trail(g.obj.position, nest.position.clone().add(V(0, 0.4, 0))); await G.say('Now you! Tap, listen, then drag.'); }
    let got = 0;
    while (got < N) {
      G.newRound(); const good = its.find(i => i.data.yes && !i.placed), bad = its.find(i => !i.data.yes && i.live);
      const nTo = () => nest.position.clone().add(V(0, 0.4, 0));
      G.expect({ kind: 'drag', from: good, to: nTo }); G.A.wrongMove = bad ? { kind: 'drag', from: bad, to: nTo } : null;
      G.hint(async () => { good.glow(true); good.poke(); await good.say(); await G.say('Listen to the start.', snd(sp.ch)); });
      await new Promise(res => { G.onDrop(async (it, p) => { if (!G.near(it, [{ screen: () => S.toScreen(nTo()) }], 150)) return false;
        const w = it.data.w; it.placed = true; await it.moveTo(nTo(), 250);
        /* it hatches: the picture (or the word, written) comes out */
        audio.pop(); G.P.burst(it.obj.position, 0.4); it.obj.visible = false; const pic = card(G, sp.mode === 'let' ? 'word' : sp.mode, w, () => nTo().add(V(0, 0.7, 0)), { size: n() ? 0.8 : 1.0 }); await pic.say();
        if (it.data.yes) { got++; it.live = false; S.scene.remove(it.obj); G.items = G.items.filter(x => x !== it); await G.right(pic.obj.position, cap(say(w)) + '! Out it comes!'); pic.placed = true; await pic.moveTo(nest.position.clone().add(V(-0.9 + got * 0.45, 1.2, -0.6)), 300); pic.size *= 0.5; res(); return true; }
        await G.wrong([cap(say(w)) + '. Listen to the start.', snd(sp.ch)]); await pic.remove(); it.obj.visible = true; it.placed = false; return false; }); });
      G.onDrop(null);
    }
    await G.done('Look at the nest!');
  } }; }


/* =========================================================== the ride (GAME LOOP FIRST, seat G-CART/G-KABC 2026-12-23) ===========================
   Meir: "a real normal racing game, not a quiz with effects"; for the youngest "clear action they can see" (MONDAY section 2).
   Mendy runs down a path with three lanes. Three cards roll toward him and stop at the line in front of him: nothing moves on while
   he thinks (no timer). He steers Mendy into a lane (tap a card or its lane, arrows, a swipe) and Mendy runs into that card:
   the one that starts with the sound hops up to the key picture ("Got it!"); another one bumps softly, says its name and why, and
   rolls back to wait. Between rounds a rock rolls down one lane: he steers round it, or Mendy hops it (harmless, funny).
   Every choice is the skill (the first sound); the steering is the move. Calm (no busy=1) keeps it, only gentler. */
function ride(sp) { return {
  world(G) { const W = scenery(G, sp.pal || 'meadow', [null, [0x2E9E5B, 0xB5F08A]]); G.view({ wide: [0, 1.9, 11.6, 6.2, 0.32], narrow: [0, 2.2, 5.4, 9.4, 0.36] }); G.mendyAt = { wide: [0, 1.7, 0.95], narrow: [0, 3.0, 0.6] }; return W; },
  async play(G) {
    const S = G.S, n = () => G.narrow(), LX = () => n() ? [-1.4, 0, 1.4] : [-2.9, 0, 2.9], MZ = () => n() ? 3.0 : 1.7, WAIT = () => n() ? -1.2 : -3.4, UP = () => n() ? 2.7 : 2.5, FAR = -13;   /* the cards wait up the path and high, never behind Mendy's head */
    let lane = 1, mx = 0, speed = 0, steerTo = null, mode = 'wait', hopT = 0;
    const msc = () => (n() ? 0.6 : 0.95);
    /* the path: three lanes of stepping stones (light shapes) that rush toward him when he runs */
    const stoneG = new THREE.CylinderGeometry(0.42, 0.46, 0.08, 16), stoneM = toon(0xF3E3BC, { rough: 0.8 }), stones = [];
    for (let k = 0; k < 3; k++) for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(stoneG, stoneM); m.receiveShadow = true; m.userData = { k, z: FAR + i * 1.9 }; S.scene.add(m); stones.push(m); }
    /* trees beside the path rush past too (scenes.js trees) */
    const side = [-1, 1].flatMap(sd => [0, 1, 2].map(i => ({ sd, z: FAR + i * 6 + (sd > 0 ? 3 : 0), t: tree(S, sd * 7.5, FAR + i * 6, { s: 0.9 }) })));
    /* the key picture rides above Mendy: he catches cards for it */
    const catcher = prop(sp.key); S.scene.add(catcher); catcher.scale.setScalar(0.6); sign(sp, catcher, 0.95, 0.3, 0, 0.5);
    /* big invisible lane pads: a tap anywhere in a lane steers there (big targets for small hands) */
    const pads = [0, 1, 2].map(k => { const m = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.2, 16), new THREE.MeshBasicMaterial({ visible: false })); S.scene.add(m); return m; });
    /* TOUCH (review REV-CART-KABC-INPUT MUST): nothing is chosen on touch-down. A lane pad only remembers the lane;
       a SHORT TAP (released within 700 ms, moved under 14 px) chooses it; a finger that MOVES steers (a swipe, one lane);
       a cancelled touch does nothing. The frame fires pads on pointerdown and cards on pointerup, so both are gated here. */
    let onLane = null, pt = null;
    const tapOK = () => pt && !pt.cancel && pt.moved < 14 && (pt.upT != null ? pt.upT : pt.t) - pt.t < 700;   /* event times, so a busy machine never turns a quick tap into a long press */
    pads.forEach((m, k) => S.onTap(m, () => { if (pt) pt.lane = k; }));
    const pdown = e => { pt = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, upT: null, moved: 0, cancel: false, lane: null }; };
    const pmove = e => { if (pt && e.pointerId === pt.id) pt.moved = Math.max(pt.moved, Math.hypot(e.clientX - pt.x, e.clientY - pt.y)); };
    const pupT = e => { if (pt && e.pointerId === pt.id) { pmove(e); pt.upT = e.timeStamp; } };   /* capture: runs before the frame calls a card's onTap */
    const pup = e => { if (!pt || e.pointerId !== pt.id) return; const d = e.clientX - pt.x, ok = tapOK(), k = pt.lane; pmove(e);
      if (!pt.cancel && Math.abs(d) > 40 && Math.abs(d) > 1.5 * Math.abs(e.clientY - pt.y)) { if (onLane || mode === 'dodge' || mode === 'wait') steer(lane + (d > 0 ? 1 : -1)); }
      else if (ok && k != null) { if (onLane) onLane(k); else if (mode === 'dodge') steer(k); }
      pt = null; };
    const pcancel = () => { if (pt) pt.cancel = true; pt = null; };
    const key = e => { if (!onLane && mode !== 'dodge' && mode !== 'wait') return; const c = e.code || e.key;
      if (/ArrowLeft|KeyA|Numpad4/.test(c)) { e.preventDefault(); steer(lane - 1); } else if (/ArrowRight|KeyD|Numpad6/.test(c)) { e.preventDefault(); steer(lane + 1); }
      else if (/ArrowUp|Space|Enter|NumpadEnter/.test(c) && onLane) { e.preventDefault(); onLane(lane, true); } };
    addEventListener('keydown', key);
    addEventListener('pointerdown', pdown, true); addEventListener('pointermove', pmove, true); addEventListener('pointerup', pupT, true); addEventListener('pointerup', pup); addEventListener('pointercancel', pcancel, true);
    function steer(k) { k = Math.max(0, Math.min(2, k)); if (k === lane) return; lane = k; steerTo = k; audio.boing && audio.boing(520 + k * 60); }
    let cards = [];
    S.tick((t, dt) => {
      const L = LX(); mx += (L[lane] - mx) * Math.min(1, dt * 9);
      G.mendyAt.wide = [n() ? 0 : mx, 1.7, 0.95]; G.mendyAt.narrow = [n() ? mx : 0, 3.0, 0.6];
      G.mendy.place(mx, MZ(), msc()); catcher.position.set(mx + (mx > 0.1 ? -1 : 1) * (n() ? 0.75 : 1.25), n() ? 0.9 : 0.8, MZ() + 0.3);   /* the key picture runs beside his feet, on his inner side: never over the cards, never off the edge */
      if (speed > 0) { hopT -= dt; if (hopT <= 0) { hopT = 0.34; G.mendy.hopNow(); } }
      stones.forEach(m => { m.userData.z += speed * dt; if (m.userData.z > MZ() + 1.5) m.userData.z -= 9 * 1.9; const x = L[m.userData.k]; m.position.set(x, (S.groundH ? S.groundH(x, m.userData.z) : 0) + 0.04, m.userData.z); m.scale.setScalar(n() ? 0.62 : 1); });
      side.forEach(o => { o.z += speed * dt; if (o.z > MZ() - 2) o.z -= 18; const x = o.sd * (n() ? 4.6 : 8.6); o.t.position.set(x, (S.groundH ? S.groundH(x, o.z) : 0) - 0.05, o.z); });
      pads.forEach((m, k) => { m.position.set(L[k], 0.1, -4); m.scale.x = n() ? 0.48 : 1; });
      cards.forEach(c => { if (!c.it.live) return; c.pos.x = c.sx != null ? c.sx : L[c.k]; c.it.obj.position.copy(c.pos); });
    });
    const run = (to, ms) => { const from = speed; return S.tween(ms, e => { speed = from + (to - from) * e; }); };
    const N = sp.target ? (sp.n || sp.yes.length) : Math.min(3, sp.yes.length), yes = shuffle(sp.yes).slice(0, N), no = shuffle(sp.no);
    G.rounds(N); await G.say('Mendy is running down the path!', 'Steer him into the right card.');
    await G.say(sp.target ? 'Run into the one I ask for.' : 'Run into ' + (sp.mode === 'let' ? 'the letter for this sound.' : 'the one that starts with this sound.'), ...(sp.target ? [] : [snd(sp.ch), 'Like ' + say(sp.key) + '.']));
    for (let r = 0; r < N; r++) {
      if (r > 0 && no.length > 2) no.push(no.shift(), no.shift());   /* new wrong cards each round */
      G.newRound(); const good = yes[r], bads = (sp.target ? shuffle(sp.yes.filter(w => w !== good)).concat(no) : no).slice(0, 2); sp.cur = good;
      G.hint(async () => { await G.say(...cueLine(sp)); });
      const ws = shuffle([good, ...bads]);
      cards = ws.map((w, k) => { const pos = V(LX()[k], UP(), FAR), it = card(G, sp.mode, w, () => pos.clone(), { size: n() ? (sp.mode === 'word' ? 0.66 : 0.74) : 1.1, data: { yes: w === good, w } }); it.home = pos; return { w, k, pos, it }; });
      /* they roll in (he runs toward them), then stop at the line and wait for him */
      mode = 'in'; await run(7, 250); await S.tween(FAST ? 0 : 1500, e => { cards.forEach(c => { c.pos.z = FAR + (WAIT() - FAR) * e; }); }); await run(0, 250);
      mode = 'wait';
      if (sp.mode !== 'let' && !sp.target) for (const c of cards) { await G.wait(FAST ? 0 : 120); c.it.poke(); await c.it.say(); }
      if (sp.target || sp.mode === 'let') await G.say(...cueLine(sp));
      /* the LAST round has a twist: the right card and one other switch lanes in front of him; he follows the card, not the lane */
      if (r === N - 1 && N > 1 && !FAST) {
        const g = cards.find(c => c.it.data.yes), o = cards.find(c => c !== g && Math.abs(c.k - g.k) === 1) || cards.find(c => c !== g);
        await G.say('Last one! Watch the cards!'); const L0 = LX(), ga = L0[g.k], oa = L0[o.k];
        await S.tween(900, e => { const k = e < 0.5 ? 2 * e * e : 1 - 2 * (1 - e) * (1 - e); g.sx = ga + (oa - ga) * k; o.sx = oa + (ga - oa) * k; g.pos.y = UP() + Math.sin(e * Math.PI) * 0.6; o.pos.y = UP() - Math.sin(e * Math.PI) * 0.3; });
        const gk = g.k; g.k = o.k; o.k = gk; g.sx = o.sx = null; g.pos.y = o.pos.y = UP();
      }
      let done = false;
      while (!done) {
        const g = cards.find(c => c.it.data.yes), b = cards.find(c => !c.it.data.yes && !c.tried) || cards.find(c => !c.it.data.yes);
        G.expect({ kind: 'tap', at: g.it }); G.A.wrongMove = { kind: 'tap', at: b.it };
        const k = await new Promise(res => { let busy = false; const pickK = kk => { if (busy) return; busy = true; onLane = null; cards.forEach(c => { c.it.onTap = () => {}; }); res(kk); };
          onLane = (kk, go) => { if (go) return pickK(kk); steer(kk); pickK(kk); };
          cards.forEach(c => { c.it.onTap = () => { if (pt && !tapOK()) return; c.it.poke(); steer(c.k); pickK(c.k); }; }); });   /* a card is chosen only by a short tap (pt is still set: the frame calls this before the window's pointerup) */
        steer(k); await G.wait(FAST ? 0 : 280);
        const c = cards.find(x => x.k === k);
        /* Mendy runs into the card in his lane */
        mode = 'go'; await run(5, 200); const z0 = c.pos.z, zHit = MZ() - 0.9;
        const y0 = c.pos.y; await S.tween(FAST ? 0 : 420, e => { c.pos.z = z0 + (zHit - z0) * e; c.pos.y = y0 + (1.3 - y0) * e; }); await run(0, 150);
        if (c.it.data.yes) {
          done = true; await c.it.say(); const p0 = c.pos.clone(), to = catcher.position.clone().add(V(0, 0.6, 0));
          await S.tween(FAST ? 0 : 380, e => { c.pos.lerpVectors(p0, to, e); c.pos.y += Math.sin(e * Math.PI) * 1.2; });
          await G.right(to, rightLine(sp, c.w, 'Got it!'));
        } else {
          c.tried = true; G.mendy.wiggle(); audio.boing && audio.boing(220); const zb = c.pos.z;
          await S.tween(FAST ? 0 : 380, e => { c.pos.z = zb + (WAIT() - zb) * e; c.pos.y = 1.3 + (UP() - 1.3) * e + Math.sin(e * Math.PI) * 0.5; });
          await c.it.say();
          const why = sp.target || sp.mode === 'let' ? wrongLine(sp, c.w) : [nameOf(sp.mode, c.w) + ' starts with', snd(snd1(c.w)), 'We need', snd(sp.ch), 'Like ' + say(sp.key) + '.'];
          const s0 = catcher.scale.x; S.tween(FAST ? 0 : 1600, e => { catcher.scale.setScalar(s0 * (1 + 0.25 * Math.abs(Math.sin(e * Math.PI * 3)))); }).then(() => catcher.scale.setScalar(s0));   /* the helper (the sound we need) hops while the voice says it */
          await G.wrong(why, c.it);
        }
        mode = 'wait';
      }
      /* the others roll past him and away */
      mode = 'out'; await run(7, 200);
      await Promise.all(cards.map(c => c.it.remove(FAST ? 0 : 350))); cards = [];
      /* a ROCK rolls down one lane between rounds (not after the last): he steers round it, or Mendy hops it (harmless) */
      if (r < N - 1 && !FAST) {
        const rl = Math.floor(Math.random() * 3), stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55, 0), toon(0xB8AFA0, { rough: 0.9 })); stone.castShadow = true; S.scene.add(stone);
        mode = 'dodge'; if (r === 0) await G.say('A rock! Steer around it.');
        const z0 = FAR + 2; await S.tween(1900, e => { const z = z0 + (MZ() - z0 + 0.5) * e; stone.position.set(LX()[rl], (S.groundH ? S.groundH(LX()[rl], z) : 0) + 0.5, z); stone.rotation.x = e * 9; });
        if (lane === rl) { G.mendy.hopNow(); audio.boing && audio.boing(360); await G.say(pick(['Boing! Mendy hopped over it!', 'Hop! Over the rock!', 'Whoops! Mendy jumped it!'])); }
        else { G.P.twinkle && G.P.twinkle(V(mx, 2.2, MZ()), 2); await G.say(pick(['Whoosh! You missed it!', 'Nice steering!', 'Zoom! Right past it!'])); }
        S.scene.remove(stone); stone.geometry.dispose();
      }
      await run(0, 250);
    }
    mode = 'end'; removeEventListener('keydown', key); removeEventListener('pointerdown', pdown, true); removeEventListener('pointermove', pmove, true); removeEventListener('pointerup', pupT, true); removeEventListener('pointerup', pup); removeEventListener('pointercancel', pcancel, true);
    await G.done('You caught them all!');
  } }; }
const pick = a => a[Math.floor(Math.random() * a.length)];

const KINDS = { dig, arm, peek, kite, eggs, ride };
export function hunt(kind, spec) { const sp = Object.assign({ mode: 'pic', no: [] }, spec); if (sp.target && !sp.ask) sp.ask = w => ['Find ' + say(w) + '.']; return KINDS[kind](sp); }
