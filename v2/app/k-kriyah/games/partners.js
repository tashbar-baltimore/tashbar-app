/* Unit 9, a new kind of game: Partner Match.
   Skill: knows each final letter's partner, and that the partners say the same sound (Mem and Mem Sofis both say m).
   Five letters stand on a shelf in Alef-Beis order, right to left: Chaf, Mem, Nun, Fei, Tzadik. Under each is an empty
   glowing place. Below, the five final letters wait, mixed up. He drags each final letter under its partner; the two
   hop together, a gold link joins them, and both say their sound. Round 2: the shelf is mixed up, so the place gives no help.
   Show-then-try; a wrong partner is answered kindly (the letter says who its partner is) and he tries again;
   if he struggles, the right place glows. Every line is 12 words or fewer. */
export default function setup(E, { struggled, unit }) {
  const { THREE, S } = E, NM = k => E.LETTERS[k].name;
  const FIN = ['chafsofis', 'memsofis', 'nunsofis', 'feisofis', 'tzadiksofis'], REG = FIN.map(f => E.LETTERS[f].partner);
  const kid = E.unitBoy(unit.n); E.scene.add(kid);
  const shelfM = E.M(0xc68a52, { roughness: .55 }), placeM = E.CALM ? new THREE.MeshStandardMaterial({ color: 0xff8a3d, emissive: 0xff6a1a, emissiveIntensity: .45, roughness: .4 }) : new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff0b0, emissiveIntensity: .5, transparent: true, opacity: .55 });   /* calm: a clear orange ring for each place */
  const shelf = E.mesh(E.rbox(8.6, .18, 1.0, .06), shelfM, 0, 0, 0); E.scene.add(shelf);
  const tops = [], places = [], links = [], cards = [];
  const glow = E.glowSprite('#fff7b0', 2.0, 0); E.scene.add(glow); const arrow = E.arrow3d(.35);
  let flash = { i: 0, until: 0 }, P = false, H = 1.3, HC = 1, order = REG.slice(), busy = true, enabled = false, drag = null, grab = new THREE.Vector3(), mistakes = 0, wrongInRow = 0, help = struggled, resolveRound = null, placed = 0, missedKey = null;
  const TWO = () => E.CALM && P;   /* calm, on a phone: the five plain letters in two rows (3 + 2), big and apart (one row of five touched) */
  const slotX = i => TWO() ? (i < 3 ? (1 - i) * 1.25 : (3.5 - i) * 1.25) : P ? (2 - i) * .82 : (2 - i) * 1.75;   /* right to left */
  const topPos = i => new THREE.Vector3(slotX(i), TWO() ? (i < 3 ? 5.45 : 2.45) : P ? 4.6 : 3.25, 0);
  const placePos = i => new THREE.Vector3(slotX(i), TWO() ? (i < 3 ? 4.25 : 1.25) : P ? 3.3 : E.CALM ? 1.55 : 1.75, .3);   /* room for long legs between the rows */
  const homePos = i => TWO() ? new THREE.Vector3([1.25, 0, -1.25, .65, -.65][i], [-.1, -.1, -.1, -1.75, -1.75][i], 1.0) : P ? new THREE.Vector3([1.3, 0, -1.3, .65, -.65][i], [1.75, 1.75, 1.75, .55, .55][i], 1.2) : new THREE.Vector3(3.2 - i * 1.6, E.CALM ? .3 : .9, E.CALM ? 2.7 : 2.6);   /* calm: the waiting letters stand well below the rings, so none looks placed */   /* the waiting letters a little back, so none crowds another */
  E.onLayout(p => { P = p; H = p ? (E.CALM ? .9 : .78) : 1.3; HC = p ? (E.CALM ? .7 : .62) : .68;
    if (p) { E.camBase.set(0, 2.6, 12.5); E.camTarget.set(0, E.CALM ? 2.05 : 2.6, 0); kid.visible = false; shelf.scale.set(.6, 1, 1); shelf.position.set(0, 4.6 - H / 2 - .12, 0); shelf.visible = !E.CALM; }
    else { E.camBase.set(0, 2.4, 10); E.camTarget.set(0, E.CALM ? 1.3 : 1.7, 0);   /* calm: a little more floor, so the waiting letters' long legs show */ kid.visible = true; kid.position.set(E.CALM ? -5.4 : -4.7, 0, -.4); shelf.visible = true; shelf.scale.set(1, 1, 1); shelf.position.set(0, 3.25 - H / 2 - .12, 0); }
    lay();
  });
  function lay() {
    tops.forEach((t, i) => { t.position.copy(topPos(i)); t.scale.setScalar(H / 1.3); }); places.forEach((p, i) => { p.position.copy(placePos(i)); p.scale.setScalar(H / 1.3); });
    cards.forEach(c => { c.scale.setScalar(c.userData.done != null ? H / 1.3 : HC); if (c.userData.done != null) c.position.copy(placePos(c.userData.done)); else if (c !== drag) c.position.copy(homePos(c.userData.home)); });
    links.forEach(l => { const i = l.userData.i; l.position.copy(topPos(i)).lerp(placePos(i), .5); l.scale.setScalar(H / 1.3); });
  }
  function build() {
    tops.forEach(t => E.scene.remove(t)); places.forEach(p => E.scene.remove(p)); links.forEach(l => E.scene.remove(l)); cards.forEach(c => E.scene.remove(c)); tops.length = places.length = links.length = cards.length = 0;
    order.forEach((k, i) => { const t = E.letter(k, 1.3); t.userData.slot = i; E.scene.add(t); tops.push(t);
      const p = E.mesh(new THREE.TorusGeometry(.62, .05, 10, 40), placeM, 0, 0, 0, false); p.userData = { slot: i, key: k }; E.scene.add(p); places.push(p); });
    const homes = FIN.map((_, i) => i).sort(() => Math.random() - .5);
    FIN.forEach((f, i) => { const c = E.letter(f, 1.3); c.userData.home = homes[i]; c.userData.done = null; E.scene.add(c); cards.push(c); });
    placed = 0; lay();
  }
  E.onFrame(t => {
    cards.forEach((c, i) => { if (c.userData.done == null && c !== drag && !c.userData.busy) c.position.y = homePos(c.userData.home).y + (E.CALM ? 0 : Math.sin(t * 2 + i) * .05); c.rotation.y = c.userData.done == null && !E.CALM ? Math.sin(t * 1.2 + i) * .2 : 0; });
    places.forEach((p, i) => { p.material.opacity = .45 + Math.sin(t * 3 + i) * .12; p.visible = !cards.some(c => c.userData.done === i); });
    if (performance.now() < flash.until) { glow.position.copy(placePos(flash.i)).setZ(-.1); glow.position.y = topPos(flash.i).y; glow.material.opacity = .85; return; }   /* the plain partner lights up after a wrong drop */
    const want = help && enabled && cards.find(c => c.userData.done == null && (!missedKey || c.userData.key === missedKey));
    if (want) { const i = order.indexOf(E.LETTERS[want.userData.key].partner); glow.position.copy(placePos(i)).setZ(-.1); glow.material.opacity = .55 + Math.sin(t * 5) * .3; } else glow.material.opacity = 0;
  });
  window.__info = () => ({ ready: enabled && !busy, cards: cards.filter(c => c.userData.done == null).map(c => ({ k: c.userData.key, xy: E.toScreen(c.position) })),
    places: Object.fromEntries(order.map((k, i) => [k, i]).filter(([k, i]) => !cards.some(c => c.userData.done === i)).map(([k, i]) => [k, E.toScreen(placePos(i))])), partnerOf: Object.fromEntries(FIN.map(f => [f, E.LETTERS[f].partner])) });
  E.onPointer('down', e => { if (!enabled || busy) return; const c = E.pickFrom(e, cards.filter(c => c.userData.done == null && !c.userData.busy)); if (!c) return; drag = c; const p = E.planePoint(e, c.position.z); if (p) grab.copy(c.position).sub(p); c.scale.setScalar(HC * 1.1); });
  E.onPointer('move', e => { if (!drag) return; const p = E.planePoint(e, drag.position.z); if (p) drag.position.copy(p.add(grab)); });
  E.onPointer('up', () => { if (!drag) return; const c = drag; drag = null; c.scale.setScalar(HC); drop(c, nearest(c)); });
  function nearest(c) { const [cx, cy] = E.toScreen(c.position); let best = null, bd = Math.max(60, Math.min(innerWidth, innerHeight) * .12);
    order.forEach((k, i) => { if (cards.some(o => o.userData.done === i)) return; const [x, y] = E.toScreen(placePos(i)), d = Math.hypot(x - cx, y - cy); if (d < bd) { bd = d; best = i; } }); return best; }
  async function back(c) { const p0 = c.position.clone(), h = homePos(c.userData.home); c.userData.busy = true; await E.tween(380, q => c.position.lerpVectors(p0, h, q), E.ease.out); c.userData.busy = false; }
  async function drop(c, i, demo) {
    if (i == null) { await back(c); return; }
    busy = true; const k = c.userData.key, partner = E.LETTERS[k].partner;
    if (order[i] === partner) {
      c.userData.done = i; wrongInRow = 0; missedKey = null; const p0 = c.position.clone(), to = placePos(i);
      await E.tween(380, q => { c.position.lerpVectors(p0, to, q); c.position.y += Math.sin(q * Math.PI) * .4; c.scale.setScalar(HC + (H / 1.3 - HC) * q); });
      const link = E.mesh(new THREE.CylinderGeometry(.05, .05, 1, 10), E.CALM ? E.M(0x9aa7b8, { roughness: .5 }) : E.goldDot(), 0, 0, -.2, false); link.userData.i = i; link.scale.setScalar(H / 1.3); link.position.copy(topPos(i)).lerp(placePos(i), .5).setZ(-.25); link.scale.y = 1; E.scene.add(link); links.push(link);
      E.joy(to.clone().add(new THREE.Vector3(0, .5, .5))); E.hop(c, .3); E.hop(tops[i], .3); kid.mood('cheer'); setTimeout(() => kid.mood('calm'), 900 * E.F);
      await E.say([NM(partner) + ' and ' + NM(k) + '! Both say', S(E.LETTERS[k].snd), '!']);
      placed++; busy = false; if (placed === FIN.length && resolveRound) { const r = resolveRound; resolveRound = null; r(); }
    } else {
      E.sfx.boop(); if (missedKey !== k) mistakes++; missedKey = k; wrongInRow++; kid.mood('think'); await back(c); await E.shake(c, .12);
      const DESC = { chafsofis: 'Chaf Sofis is Chaf with a long leg.', memsofis: 'Mem Sofis is Mem, closed and square.', nunsofis: 'Nun Sofis is Nun with a long leg.', feisofis: 'Fei Sofis is Fei with a long leg.', tzadiksofis: 'Tzadik Sofis is Tzadik with a long leg.' };
      if (E.pointAt(arrow, c, k, 1.3)) setTimeout(() => arrow.visible = false, 2000 * E.F);
      await E.say(DESC[k]); await E.say('Find its partner!');
      flash = { i: order.indexOf(partner), until: performance.now() + 2200 * E.F };   /* its plain partner lights up while he hears why */
      if (wrongInRow >= 2) { const j = order.indexOf(partner); E.hop(tops[j], .35); }   /* only after two tries does the partner hop */
      if (E.CALM) { /* show how (K-CLARITY 16): the hand carries it halfway, then he does it */ const a = c.position.clone(), b = a.clone().lerp(placePos(order.indexOf(partner)), 1);   /* all the way into the right ring */ c.userData.busy = true;
        await E.tween(700, q => { c.position.lerpVectors(a, b, q); const [x, y] = E.toScreen(c.position); E.hand.at(x, y); }); await E.wait(250); E.hand.hide(); await E.tween(350, q => c.position.lerpVectors(b, a, q)); c.userData.busy = false; await E.say('Now you!'); }
      if (wrongInRow >= 2 || mistakes >= 3) help = true; kid.mood('calm'); busy = false;
    }
  }
  return async () => {
    E.setProgress(2, 0); build();
    await E.say('Every letter in Shabbos clothes has a partner.');
    await E.say('Watch me. Mem Sofis goes with Mem.');
    const c0 = cards.find(c => c.userData.key === 'memsofis'), i0 = order.indexOf('mem'); let [x, y] = E.toScreen(c0.position); E.hand.at(x, y); await E.wait(400);
    const p0 = c0.position.clone(), p1 = placePos(i0); await E.tween(1200, q => { c0.position.lerpVectors(p0, p1, q); const [a, b] = E.toScreen(c0.position); E.hand.at(a, b); });
    E.hand.hide(); await drop(c0, i0, true);
    await E.say('Now you! Put each one under its partner.'); mistakes = 0;
    let done = new Promise(r => resolveRound = r); busy = false; enabled = true; document.body.dataset.partnerReady = 1; await done; enabled = false;
    E.setProgress(2, 1); await E.say('Let’s sing the partners!');
    for (const [i, k] of order.entries()) { const c = cards.find(x => x.userData.done === i); E.sfx.drum(); E.hop(tops[i], .3, 280); if (c) E.hop(c, .3, 280); await E.say([NM(k) + ', ' + NM(c ? c.userData.key : k) + '!'], false); }
    await E.sayWithMe('memsofis');
    await E.say('Great! Now the shelf is mixed up.');
    do { order = REG.slice().sort(() => Math.random() - .5); } while (order.some((k, i) => k === REG[i]));
    build(); tops.forEach(t => E.popIn(t, H / 1.3)); await E.wait(400);
    await E.say('Find each partner again!');
    done = new Promise(r => resolveRound = r); busy = false; enabled = true; document.body.dataset.partnerReady = 2; await done; enabled = false;
    E.setProgress(2, 2);
    const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
    return { stars, line: stars >= 2 ? 'Every letter found its partner! Wonderful!' : null };
  };
}
