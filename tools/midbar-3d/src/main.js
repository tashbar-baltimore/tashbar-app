// MIDBAR DASH 3D (HoS 2026-12-01: "the 3D game is a different world ... sink all of our focus into the 3D games").
// The real Kriah learning engine (learn.js and data.js, copied unchanged from web/games/midbar-dash/) drives a real-time 3D runner.
// Runs in the app's sealed frame (sandbox: scripts only): it talks to the app only by postMessage (init, save, ev, pics, clips, say, close).
// Every button and piece of information on a screen is the app's button kit (kit.js = src/UiKit.html, window.TLK).
// No line written or spoken to the boy is longer than 12 words (T below; tests/lib/midbar3d.js checks it).
import * as THREE from 'three';
import { initScene, resize, setQuality, setWorld, V, camera, renderer, composer, THEMES, LANE, rnd, COLLAPSE, theme, areaB, scene } from './scene.js';
import { P, R, steer, begin, titleMode, update, draw, makeWall, orbRibbon, rock, flyer, chests, arrive, setRunner, setFriends, curWall, shake, doorAt, WT, DH, setLook } from './play.js';
import { AU } from './audio.js';
import { CK, ckFrame, ckGate, ckReport } from './check.js';
import { chaseStart, chaseGate, chaseEnd, slideStart, slideEnd, nightStart, nightEnd, finaleStart } from './moments.js';
import { artInit, ask, gotPic, whenAll, pics, joined, crop, cropUrl, pic } from './art.js';
import { mountCamp, CAMP_ART, CAMP_ITEMS, CAMP_MAX_LEVEL } from './camp.js';

const D = window.MD_DATA, LE = window.MD_LEARN, K = window.TLK;
if (!CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) { this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath(); };

/* ---------------- every line the boy reads or hears in English (12 words or fewer each) ---------------- */
export const T = {
  title: 'Run through the midbar. Read the sign. Pick the right door!',
  titleCalm: 'Calm run is on. Press Play when you are ready.',
  place: 'Let’s find your starting spot! Run through the right doors.', placed: 'Great! Here is where you start.',
  meet: 'Meet a new sound before you run.', say: 'Say it with me!', again: 'Let’s look again.', reteach: 'Let’s meet this one again, nice and calm.',
  hear: 'Listen. Run through the door you hear.', hearW: 'Read the sign. Run through the door that says it.', look: 'Careful! Look-alikes. Find the one on the sign.',
  name: 'Read the sign. Run to its name or sound.', build: 'Build it piece by piece. One door at a time.', rule: 'Read the sign. Run to the group it belongs in.',
  mean: 'Read the sign. Run to what it means.', order: 'Run through the pieces in siddur order.',
  ouch: { rock: 'Ouch! Steer around the rocks.', roll: 'Watch out for the tumbleweed!', critter: 'Oops! Go around the animals.', gazelle: 'Whoa! Wait for the gazelle!', crate: 'Bump! Go around the crates.' },
    blocked: 'Bonk! Not this door.', pickOne: 'Pick a door! Run left or right.', findRight: 'Find the right door to get through!', gotThrough: 'That’s it! Now you know it.',
  storm1: 'A sandstorm is behind you! Right doors push it back!', stormHit: 'The storm caught you! Shake it off!', stormBlew: 'The storm blew away {n} light!',
  escape: 'The storm is surging! Read fast and RUN!', collapse: 'The bridge is falling! Read fast and RUN!', saved: 'You crossed! The bridge held!', escaped: 'You outran the storm! +3 light', escapeTry: 'Phew! Keep running!',
  chase: 'A boulder! Read fast and reach the cave!', chaseDone: 'Into the cave! The boulder crashed past!',
  slide: 'Dune slide! Read the flag. Pick the right slope!', slideDone: 'What a slide! You reached the bottom!', sandSlow: 'Soft sand! Climb back up.',
  leap: 'Waterfall leap! Land on the ledge that matches the sign!', leapDone: 'You crossed the falls!', splash: 'Splash! Swim out and climb back.',
  night: 'Night falls! Read by your lantern light.', nightDone: 'You made it through the dark!',
  gateOpen: 'The Great Gate opens!', lanternGot: 'You found Zeidy’s lantern!', jarsFull: 'The water jars are full!', allHome: 'Everyone is home! Zeidy is so proud.',
  ride: 'Camel ride! Four right in a row!', rideMiss: 'The camel stops to rest. Read on!', chestRead: 'Grab the chest that says', chestRight: 'The right chest! +5 light', chestWrong: 'Empty! Look again next time.',
  quick: 'Quick read! +1', gold: 'Gold Rush!', boss: 'The Great Gate!', warm: 'Warm-up!', run: 'Here we go!',
  missionNew: 'Free {n} new sounds and bring them to the palace!', missionGo: 'Run to the Oasis Palace! Stay ahead of the storm!', missionBoss: 'The Great Gate! Free {f}!',
  freedFriend: 'You freed {f}! He joins your caravan.', foundThing: 'You found {t}!', worldDone: 'World complete! The Great Gate is open.',
  lantern: 'Zeidy’s lantern', water: 'water for the camp', home: 'everyone home',
  fix: 'Fix-It Tent', fixGo: 'The Fix-It Tent. We practice the tricky ones, nice and slow.', fixDone: 'You fixed', fixMore: 'Some still need practice. Come back soon!', fixAsk: 'That was a hard one. The Fix-It Tent can help!',
  daily: 'Daily Gate', dailyGo: 'The Daily Gate! Every sound you know, mixed.',
  focusGo: 'Pick a door, then press Go.', end: 'Great run! You reached the Oasis Palace.', worlds: 'Pick a world. Each one is a new place.', levels: 'Pick a level. Stars show what you know.',
  scrollBtn: '📜 Zeidy’s scroll', scroll: 'Zeidy’s scroll: every sound you have read.', scrollKey: 'Gold sounds are strong. Keep reading the others!', scrollNone: 'Read your first sound to start the scroll!',
  badges: 'Your badges', badgeNew: 'New badge: {b}!',
  camelBtn: '🐪 Camel & trail', camel: 'Dress your camel. Pick your trail of light.', trailH: 'Trail of light', glowH: 'Camel glow', blanketH: 'Saddle blanket',
  camp: 'Your camp! Spend your light to build it.', campBtn: '⛺ My camp', campCan: 'You have light to build your camp!',
  how4: 'Up arrow goes faster. Down arrow goes slower.', stormClose: 'Oh no! The storm is catching up! Pick right doors!', stormBack: 'Phew! You pushed the storm back!',
  mastered: 'You mastered {l}!', almost: 'Almost! Play again to master {l}.', fastOn: 'Faster!', slowOn: 'Slower',
  howH: 'How to play', how1: 'Move left or right to a door.', how2: 'Listen to the sound.', how3: 'Run through the door that says it!',
  speed: 'Speed', slower: 'Slower, nice and easy.', helpSlow: 'Let’s slow down a little.',
  palace: 'The Oasis Palace! Bring your letters to the chest.', chestFull: 'Your letters are safe in the treasure chest!', palaceDone: 'You reached the Oasis Palace!', chestH: 'Your treasure chest',
  soon: 'Coming soon', locked: 'Opens at two stars', freedSound: 'You freed', record: 'New record!', notYet: 'Meet them all for your first star.',
};
const WORDS = K.WORDS || {};
/* his speed (HoS 2026-12-02: "too fast for a kid ... the ability for a kid to speed up or to slow down"): he picks it with the speed button; young boys start slow */
const SPEEDS = [null, { icon: '🐢', name: 'Slow', v: 6.5 }, { icon: '🚶', name: 'Medium', v: 9.5 }, { icon: '🐇', name: 'Fast', v: 13.5 }];
const spd = () => SPEEDS[S.p.sp] || SPEEDS[K.young && K.young(S.grade) ? 1 : 2];
const RUNNERS = ['yehuda', 'ari', 'mendel', 'tzvi'], NAMES = { yehuda: 'Yehuda', ari: 'Ari', mendel: 'Mendel', tzvi: 'Tzvi' };

/* ---------------- talking to the app ---------------- */
/* the look link's pretend app (MD3_FAKE, build.js --preview) always answers, even when a viewer shows the page inside a frame (HoS 2026-12-02: no boy, no sounds there) */
const parentOk = !window.MD3_FAKE && window.parent && window.parent !== window;
function post(m) { m.dash = 1; try { if (parentOk) window.parent.postMessage(m, '*'); else if (window.MD3_FAKE) window.MD3_FAKE(m); } catch (e) { /* nothing */ } }
const S = { p: LE.fresh(), test: true, sound: true, reduce: false, focus: false, staffFocus: false, mastered: [], grade: '', inited: false, stand: true, screen: 'boot', rn: 'ari', world: '' };
window.addEventListener('message', (e) => {
  if (parentOk ? e.source !== window.parent : e.source !== window) return; const d = e.data; if (!d || d.dash !== 1) return;
  if (d.t === 'init' && !S.inited) { S.inited = true; S.stand = false; S.p = LE.load(d.p); S.test = !!d.test; S.sound = d.sound !== false; S.reduce = !!d.reduce; S.staffFocus = !!d.focus; S.focus = S.staffFocus || !!S.p.fm;
    S.mastered = Array.isArray(d.mastered) ? d.mastered.filter((x) => /^LK\.KRI\./.test(x)) : []; S.grade = d.grade; boot(); }
  else if (d.t === 'pic' && typeof d.name === 'string') gotPic(d.name, d.buf);
  else if (d.t === 'clip' && typeof d.name === 'string') { if (d.buf) AU.decode(d.name, d.buf); }
  else if (d.t === 'spoke' && VQ.wait[d.id]) { const f = VQ.wait[d.id]; delete VQ.wait[d.id]; f(); }
  else if (d.t === 'sound') { S.sound = !!d.on; AU.mute(!S.sound); toolsDraw(); }
});
artInit(post, D);
post({ t: 'hello' });
setTimeout(() => { if (!S.inited) { S.inited = true; S.stand = true; boot(); } }, parentOk || window.MD3_FAKE ? 2500 : 60);   /* opened on its own: play silent, save nothing */
function save() { if (S.stand) return; const p = LE.pack(S.p); if (JSON.stringify(p).length > LE.MAX_SAVE) { delete p.r; p.bs = {}; p.sw = ''; } post({ t: 'save', p }); }
function ev(G, e) { const it = D.items[e.id]; post({ t: 'ev', skill: 'KRI.DASH.' + G.world + '.' + e.id, item: G.kind + ':' + (it.he || it.name), ok: !!e.ok, first: !!e.first }); }
/* English only, through the app's voice, one line at a time (never a Hebrew sound: those are only the rebbe's recordings) */
const VQ = { q: [], busy: false, wait: {}, id: 0,
  add(text) { if (!S.sound || S.stand) return; const n = this.q.filter((x) => typeof x === 'string'); if (n.length > 2) this.q.splice(this.q.indexOf(n[0]), 1); this.q.push(text); this.go(); },
  then(f) { if (!this.busy && !this.q.length) f(); else this.q.push(f); },   /* after the lines already waiting */
  go() { if (this.busy) return; const x = this.q.shift(); if (!x) return; if (typeof x === 'function') { try { x(); } catch (e) { /* keep going */ } return this.go(); }
    const left = AU.clipLeft(); if (left > 0) { this.q.unshift(x); this.busy = true; setTimeout(() => { this.busy = false; this.go(); }, left * 1000 + 150); return; }   /* never over the rebbe's voice */
    this.busy = true; const id = ++this.id; let done = false; const end = () => { if (done) return; done = true; this.busy = false; this.go(); };
    this.wait[id] = end; setTimeout(end, Math.min(9000, 1800 + x.length * 80)); post({ t: 'say', id, text: x }); CK.add('say', { text: x, dur: +(0.5 + x.split(/\s+/).length * 0.36).toFixed(2) }); },
  clear() { this.q = []; } };
const say = (t) => VQ.add(t);

/* ---------------- screens (DOM over the 3D scene; kit buttons only) ---------------- */
const UI = document.getElementById('ui'), STAGE = document.getElementById('stage');
const E = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const he = (t, cls) => '<span class="he' + (cls ? ' ' + cls : '') + '" dir="rtl">' + E(t) + '</span>';
function screen(html, name) { S.screen = name; UI.innerHTML = html; const m = UI.querySelector('.tlk-main'); if (m && S.acted && !S.touch) try { m.focus({ preventScroll: true }); } catch (e) { /* fine */ } }
const starTxt = (n) => (n >= 3 ? '⭐⭐⭐' : n === 2 ? '⭐⭐' : n === 1 ? '⭐' : '☆');
const worldOf = (lid) => { const l = D.level(lid); return l ? l.world : 'W1'; };
const worldObj = (wid) => D.worlds.filter((w) => w.id === wid)[0];
const playable = (lid) => S.test || !!D.clipsReady[worldOf(lid)];
function toolsHtml(run) { const sp = spd(); return '<div id="tools">' + K.tool(sp.icon, T.speed + ': ' + sp.name, 'data-m3="spd"') + K.tool(S.sound ? '🔊' : '🔇', S.sound ? 'Sound off' : 'Sound on', 'data-m3="snd"') + '</div>'; }
function toolsDraw() { const t = document.getElementById('tools'); if (t) t.outerHTML = toolsHtml(); }
function friends() { const me = S.p.r0 || S.rn || 'ari'; return RUNNERS.filter((id) => id !== me); }
const wDone = (wid) => (S.p.wc || '').indexOf(wid) >= 0;
function freed() { return friends().filter((id, i) => wDone('W' + (i + 1))); }
function rescueOf(wid) { const i = +String(wid).slice(1) - 1, f = friends(); return i < 3 ? { who: f[i], name: NAMES[f[i]] } : wid === 'W4' ? { thing: T.lantern } : wid === 'W5' ? { thing: T.water } : { thing: T.home }; }
const CHEER = {};
function cheerImg(id) { if (CHEER[id]) return CHEER[id]; const sh = D.sheets[id], c = sh && crop('dash-moves-' + id, [5 * sh.moves[0], 0, sh.moves[0], sh.moves[1]], 0); if (!c) return ''; try { return (CHEER[id] = c.toDataURL('image/png')); } catch (e) { return ''; } }
const lightLeft = () => Math.max(0, (S.p.lt || 0) - (S.p.ls || 0));

/* ---------------- boot ---------------- */
function basicPics(rn) { return ['dash-plaques', 'dash-door-rooms', 'dash-camel-run', 'dash-ride-' + rn, 'dash-zeidy', 'dash-stars'].concat(RUNNERS.map((id) => 'dash-run-' + id), RUNNERS.map((id) => 'dash-moves-' + id)); }
const AREA_B = { W1: 'The date grove!', W2: 'The canyon narrows!', W3: 'The waterfall gorge!', W4: 'The twilight ridge!', W5: 'The palm stream!', W6: 'The road of tents!' };
const GATE_PICS = ['dash-wall-stone', 'dash-wall-red', 'dash-wall-wood', 'dash-critters', 'dash-gazelle-run', 'dash-hawk-fly', 'dash-birds'];   /* order 7: the walls (each gate a different look), the animals and birds */
const PALACE_PICS = ['dash-palace-gateway', 'dash-palace-front', 'dash-treasure-room', 'dash-chest-sheet'];   /* order 9: the palace at the end of every run */
function worldPics(wid) { const th = THEMES[wid], keys = { dunes: ['oasis'], springs: ['bridge', 'oasis'], camp: ['camp', 'oasis'] }[th.props] || [th.props], out = [th.sky, th.far, th.mid, th.dunes, th.path, 'dash-open-' + wid.toLowerCase()];
  keys.forEach((k) => (D.props[k] || []).forEach((p) => out.push(p.pic))); D.props.oasis.slice(0, 3).forEach((p) => out.push(p.pic)); D.props.camp.slice(0, 2).forEach((p) => out.push(p.pic)); if (+wid.slice(1) <= 3) out.push('dash-great-gate-' + wid.slice(1));
  return out.filter((x, i, a) => x && a.indexOf(x) === i && D.art[x]); }
async function boot() {
  if (S.reduce) document.body.classList.add('m3-calm');
  try { initScene(STAGE); } catch (e) { UI.innerHTML = '<div class="m3-scr"><div class="m3-card"><p class="m3-line">This computer cannot show the 3D game.</p>' + K.main(WORDS.close || 'Close', 'data-m3="close"') + '</div></div>'; post({ t: 'fail', why: 'webgl' }); return; }
  AU.mute(!S.sound); S.rn = S.p.rn || 'ari'; R.reduce = S.reduce;
  const lid = LE.current(S.p), wid = worldOf(lid);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 64px MD3Heb', 'בָּ'), document.fonts.ready]).catch(() => {}) : Promise.resolve();
  await Promise.all([fonts, S.stand ? null : whenAll(basicPics(S.rn).concat(worldPics(wid)), 6000), S.stand ? null : whenAll(['dash-run-' + S.rn], 45000)]);   /* his own runner picture: wait for it (no stand-in boy) */
  await goWorld(wid); setRunner(S.rn, D); setFriends(freed());
  resize(); document.body.classList.add('ready'); requestAnimationFrame(frame); title();
  post({ t: 'ready', w: wid, lv: lid, stars: LE.stars(S.p, lid), soon: !playable(lid) });
}
/* the rebbe's recorded clips for a world: asked from the app once each, only when that world's recordings are all in (the app fetches /sounds/<name>.mp3) */
const ASKED = {};
function wantClips(wid) { if (S.stand) return; const need = AU.libFiles().concat(D.clipsReady[wid] ? D.clipsFor(wid) : []).filter((n) => n && !AU.BUF[n] && !ASKED[n]); need.forEach((n) => { ASKED[n] = 1; }); if (need.length) post({ t: 'clips', names: need }); }
async function goWorld(wid) { wantClips(wid); if (S.world === wid) return; if (!S.stand) await whenAll(worldPics(wid), 6000); setWorld(wid, D); S.world = wid; }

/* ---------------- title, worlds, levels ---------------- */
function title() {
  closeCamp(); stopRun(); titleMode(); const lid = LE.current(S.p), ok = playable(lid), lv = D.level(lid), w = worldObj(lv.world);
  const lost = S.p.r0 ? friends().filter((id) => freed().indexOf(id) < 0) : [];
  const tiles = RUNNERS.map((id) => { const on = id === S.rn, lk = lost.indexOf(id) >= 0, img = cheerImg(id);
    return lk ? '<button type="button" class="tlk tlk-tile m3-lost" disabled aria-disabled="true">' + (img ? '<img alt="" src="' + img + '">' : '') + '<b>' + NAMES[id] + '</b>' + K.pill('lock', '🔒 Lost') + '</button>'
      : '<button type="button" class="tlk tlk-tile' + (on ? ' m3-pick' : '') + '" data-m3="rn" data-id="' + id + '" aria-pressed="' + on + '">' + (img ? '<img alt="" src="' + img + '">' : '') + '<b>' + NAMES[id] + '</b>' + (on ? K.pill('now', 'Your runner') : '') + '</button>'; }).join('');
  const fi = LE.fixInfo(S.p), di = LE.dayInfo(S.p, Date.now());
  screen('<div class="m3-scr m3-title"><h1 class="m3-logo" data-t="Midbar Dash">Midbar Dash</h1><div class="m3-card">' +
    '<p class="m3-line">' + E(S.focus ? T.titleCalm : T.title) + '</p><div class="m3-runners">' + tiles + '</div>' +
    '<div class="m3-row">' + K.pill('subj', w.name + ' · ' + lv.title) + K.pill('rank', starTxt(LE.stars(S.p, lid))) + K.pill('rank', '✨ ' + (S.p.lt || 0) + ' light') + (S.focus ? K.pill('now', 'Calm run is on') : '') + (ok ? '' : K.pill('lock', T.soon)) + '</div>' +
    '<div class="m3-row">' + (ok ? K.main('Play', 'data-m3="play"') : '') + K.quiet('🌍 Worlds', 'data-m3="worlds"') +
    (fi.n && ok ? K.quiet('🛠️ ' + T.fix + ' · ' + fi.n, 'data-m3="fix"') : '') + (di.ready && ok ? K.quiet((di.done ? '✓ ' : '🔥 ') + T.daily + (di.streak ? ' · ' + di.streak + (di.streak === 1 ? ' day' : ' days') : ''), 'data-m3="daily"') : '') +
    K.quiet(T.campBtn, 'data-m3="camp"') + K.quiet(T.scrollBtn, 'data-m3="scroll"') + (S.staffFocus ? '' : K.quiet(S.focus ? 'Regular run' : 'Calm run', 'data-m3="calm"')) + '</div></div>' + toolsHtml() + '</div>', 'title');
  say(S.focus ? T.titleCalm : T.title);
}
function worlds(again) {
  if (!again && !S.stand) { const ops = D.worlds.map((w) => 'dash-open-' + w.id.toLowerCase()).concat(['dash-fortress-story']).filter((b) => D.art[b]); if (!ops.every((b) => pics(b))) whenAll(ops, 8000).then(() => { if (S.screen === 'worlds') worlds(true); }); }
  const tiles = D.worlds.map((w) => { const L = w.levels, done = L.filter((l) => LE.done(S.p, l.id)).length, open = LE.open(S.p, L[0].id), ok = playable(L[0].id), u = cropUrl('dash-open-' + w.id.toLowerCase(), [0, 0, 1920, 1080]);
    return '<button type="button" class="tlk tlk-tile m3-wt"' + (open && ok ? ' data-m3="world" data-id="' + w.id + '"' : ' disabled aria-disabled="true"') + '>' + (u ? '<i class="m3-wpic" style="background-image:url(' + u + ')"></i>' : '') + '<b>' + E(w.name) + '</b><span class="m3-row">' +
      (!ok ? K.pill('lock', T.soon) : !open ? K.pill('lock', '🔒 Locked') : wDone(w.id) ? K.pill('rank', '🏆 Complete') : K.pill('prog', done + ' of ' + L.length + ' done')) + '</span></button>'; }).join('');
  screen('<div class="m3-scr m3-top">' + K.back('data-m3="back"', 'tl', K.young(S.grade)) + '<div class="m3-card m3-wide"><p class="m3-line">' + E(T.worlds) + '</p><div class="m3-row">' + K.pill('rank', '✨ ' + (S.p.lt || 0) + ' light') + '</div><div class="m3-grid">' + tiles + '</div></div>' + toolsHtml() + '</div>', 'worlds');
}
function levels(wid) {
  const w = worldObj(wid), tiles = w.levels.map((lv) => { const open = LE.open(S.p, lv.id) && playable(lv.id), st = LE.stars(S.p, lv.id);
    return '<button type="button" class="tlk tlk-tile"' + (open ? ' data-m3="lv" data-id="' + lv.id + '"' : ' disabled aria-disabled="true"') + '><b>' + E(lv.title) + '</b><span class="m3-row">' + (open ? K.pill('rank', starTxt(st)) : K.pill('lock', T.locked)) + (lv.boss ? K.pill('now', '🏰 Great Gate') : '') + '</span></button>'; }).join('');
  screen('<div class="m3-scr m3-top">' + K.back('data-m3="worlds"', 'tl', K.young(S.grade)) + '<div class="m3-card m3-wide"><p class="m3-line"><b>' + E(w.name) + '</b></p><p class="m3-line">' + E(T.levels) + '</p><div class="m3-grid">' + tiles + '</div></div>' + toolsHtml() + '</div>', 'levels');
}

/* ---------------- the story, and meeting new sounds ---------------- */
/* the 3D game's own story: why there are walls in the midbar, and where they lead (HoS 2026-12-02) */
const STORY3 = { W1: ['Long ago, the holy letters were hidden in a desert fortress.', 'Wall after wall of stone gates keeps them locked away.', 'Read each gate right, and its letter flies free!', 'Bring them all to the treasure chest in the Oasis Palace.', 'And find {f}! The storm blew him behind the Great Gate.'] };
function storyScreen(w, go) { const zu = cropUrl('dash-zeidy', [512, 0, 512, 512]), r = rescueOf(w.id), lines = (STORY3[w.id] || w.story.concat(['Then carry every sound to the palace chest!'])).map((l) => String(l).replace('{f}', r.name || '')), op = (w.id === 'W1' && cropUrl('dash-fortress-story')) || cropUrl('dash-open-' + w.id.toLowerCase(), [0, 0, 1920, 1080]);   /* World 1 tells the fortress story (order 9) */
  screen('<div class="m3-scr m3-veil"' + (op ? ' style="background-image:linear-gradient(rgba(40,16,0,.15),rgba(40,16,0,.45)),url(' + op + ')"' : '') + '><div class="m3-card">' + (zu ? '<img class="m3-zeidy" src="' + zu + '" alt="Zeidy Shlomo waves">' : '') + K.pill('subj', w.name) +
    lines.map((l) => '<p class="m3-line">' + E(l) + '</p>').join('') + '<div class="m3-row">' + K.main('Let’s go!', 'data-m3="story"') + '</div></div>' + toolsHtml() + '</div>', 'story');
  S.storyGo = go; lines.forEach(say); }
function meet(list, done, why) {
  if (!list.length) return done(); let i = 0, step = 0; R.paused = true;
  const draw1 = () => { const it = D.items[list[i]], nm = it.kind === 'syl' || it.kind === 'word' ? it.sound : it.kind === 'rule' ? '“' + it.name + '”' : it.name, clip = it.kind === 'nek' ? it.vclip || it.clip : it.clip;
    const big = it.kind === 'order' ? '<ol class="m3-order he" dir="rtl">' + it.tiles.map((x) => '<li>' + E(x) + '</li>').join('') + '</ol>' : '<p class="m3-big he' + (it.he.length > 8 ? ' m3-long' : '') + '" dir="rtl">' + E(it.he) + '</p>';
    screen('<div class="m3-scr m3-veil"><div class="m3-card m3-tablet">' + K.pill('now', why || (list.length > 1 ? 'New ' + (i + 1) + ' of ' + list.length : 'New')) + big + '<p class="m3-name">' + E(nm) + '</p>' +
      (step === 0 ? '<p class="m3-line">' + E(it.hook) + '</p>' : '<p class="m3-say">' + E(T.say) + '</p><p class="m3-line">' + E(it.hook) + '</p>') +
      '<div class="m3-steps"><span class="on"></span><span class="' + (step ? 'on' : '') + '"></span></div><div class="m3-row">' + (clip && AU.BUF[clip] ? K.tool('▶', 'Hear it', 'data-m3="hearit" data-clip="' + clip + '"') : '') + K.main(WORDS.next || 'Next', 'data-m3="next"') + '</div></div>' + toolsHtml() + '</div>', 'meet');
    if (step === 0 && i === 0 && !why) say(T.meet); if (step === 1) say(T.say); if (clip) AU.clip(clip); };
  S.meetNext = () => { step++; if (step > 1) { LE.meet(S.p, list[i], Date.now()); save(); step = 0; i++; if (i >= list.length) { S.meetNext = null; R.paused = false; return done(); } } draw1(); };
  draw1();
}

/* ---------------- a run ---------------- */
let RC = null;   /* the run controller: the learning side of a run */
function needClip(G) { const c = G.prompt && G.prompt.clip; return c && AU.BUF[c] && !AU.muted ? '' : (G.prompt && G.prompt.text) || ''; }
function promptOf(G) { const p = G.prompt || {}; if (p.he) return { he: p.he }; if (p.always) return { text: p.text }; const t = needClip(G); return { text: t || '🔊' }; }
async function startLevel(lid) {
  if (!playable(lid)) return title(); stopRun(); const wl = worldObj(worldOf(lid));
  if (wl && wl.story && (S.p.sw || '').indexOf(wl.id) < 0) return storyScreen(wl, () => { S.p.sw = (S.p.sw || '') + wl.id; save(); startLevel(lid); });
  S.p.cur = lid; if (!S.p.r0) S.p.r0 = S.rn || 'ari';
  const run = new LE.Run(S.p, lid, Date.now(), { focus: S.focus }); await runScene({ run, lid });
}
async function startFix() { const lid = LE.current(S.p); if (!playable(lid)) return title(); say(T.fixGo); const run = new LE.Run(S.p, lid, Date.now(), { focus: S.focus, fix: true }); if (!run.plan.queue.length) return title(); await runScene({ run, lid, fix: true }); }
async function startDaily() { const lid = LE.current(S.p); if (!playable(lid)) return title(); say(T.dailyGo); const run = new LE.Run(S.p, lid, Date.now(), { focus: S.focus, daily: true }); await runScene({ run, lid, daily: true }); }
async function startPlace() { const pl = new LE.Place(S.p, S.mastered, {}); await runScene({ place: pl, lid: 'W1.1' }); }
async function runScene(o) {
  closeCamp();   /* a run never starts under his camp */
  const lid = o.lid, wid = worldOf(lid), lv = D.level(lid);
  screen('<div class="m3-scr"><div class="m3-card"><p class="m3-line">Getting the path ready…</p></div></div>', 'loading');
  if (!S.stand) ask(PALACE_PICS.concat(GATE_PICS, ['far', 'mid'].map((b) => 'dash-' + wid.toLowerCase() + 'b-' + b)));   /* the palace and the gate walls come while he runs */
  const fr = o.place ? [] : freed(); if (!S.stand) await Promise.all([whenAll(['dash-ride-' + S.rn].concat(fr.map((id) => 'dash-run-' + id)), 4000), whenAll(['dash-run-' + S.rn], 30000)]);
  await goWorld(wid); setRunner(S.rn, D); setFriends(fr); applyLook(); const badges0 = badgesHave();
  const focus = S.focus && !o.place, stormOn = !focus && !o.place && !o.fix;
  RC = { o, src: o.place || o.run, lid, wid, n: 0, total: o.run ? o.run.plan.queue.length : 14, pts: 0, combo: 0, best: 0, phase: '', learned: [], missed: [], seals: 0, okN: 0, esc: null, escDone: false, chestDue: false, ended: false,
    place: !!o.place, fix: !!o.fix, daily: !!o.daily, focus, stormOn, badges0, boss: !!(lv && lv.boss), seenKind: {}, cur: null, lastLane: -1, quick: 0, got: [] };
  begin({ focus, reduce: S.reduce, hooks: HOOKS, base: o.fix ? Math.min(6.5, spd().v) : spd().v }); R.paused = true; R.storm = stormOn ? 0.12 : 0;
  AU.play(wid, focus); AU.gold = false;
  const go0 = () => { R.paused = false; screen(hudHtml(), 'run'); hud(); const m = mission(); if (m) { banner(m); say(m); } nextGate(52); };
  const go = () => howPlay(go0);
  if (o.run && o.run.plan.meet.length) { RC.learned = o.fix ? [] : o.run.plan.meet.slice(); meet(o.run.plan.meet, go); } else go();
}
/* THE BIG MOMENT of a level: each world its own, rotating with the storm escape (design doc section 4) */
const MOMENT = { W1: 'storm', W2: 'chase', W3: 'collapse', W4: 'slide', W5: 'leap', W6: 'night' }, NEED = { chase: 4 }, STYLE = { slide: 'flags', leap: 'ledges' };
const GAPS = { leap: 46, slide: 40 }, BANNER = { storm: ['🌪️', 'escape', 'escaped'], collapse: ['🌉', 'collapse', 'saved'], chase: ['🪨', 'chase', 'chaseDone'], slide: ['🏜️', 'slide', 'slideDone'], leap: ['💦', 'leap', 'leapDone'], night: ['🏮', 'night', 'nightDone'] };
function momentKind() { if (TEST.moment) return TEST.moment; const w = worldObj(RC.wid), i = w ? w.levels.findIndex((l) => l.id === RC.lid) : 0, sig = MOMENT[RC.wid] || 'storm';
  return sig === 'collapse' && !theme.bridge ? 'storm' : sig !== 'storm' && i % 3 === 2 ? 'storm' : sig; }
function momentStart(x) {
  const kind = momentKind(), b = BANNER[kind]; CK.fresh('moment ' + kind); RC.esc = { kind, done: 0, ok: 0, need: NEED[kind] || 3, br: kind === 'collapse' }; RC.pend = x; LOG.push({ k: 'moment', kind, ev: 'start' });
  if (kind === 'storm' || kind === 'collapse' || kind === 'chase') { R.boost = 0.22; shake(0.4); AU.rumble(); }
  if (kind === 'collapse') { COLLAPSE.on = true; COLLAPSE.z = P.z + 6; } else if (kind === 'storm') R.storm = Math.max(R.storm, 0.62);
  else if (kind === 'chase') chaseStart(); else if (kind === 'slide') slideStart(); else if (kind === 'night') nightStart(); else if (kind === 'leap') R.boost = 0;
  banner(b[0] + ' ' + T[b[1]], 1); say(T[b[1]]); hud(); return nextGate(kind === 'leap' ? 52 : 60);
}
function momentEnd(es) {
  const b = BANNER[es.kind], good = es.ok >= es.need - 1, fin = () => { LOG.push({ k: 'moment', kind: es.kind, ev: 'end', ok: es.ok }); if (!RC) return; if (good) { RC.pts += 3; hud(); banner(b[0] + ' ' + T[b[2]], 1); AU.fanfare(); } else pop('💨 ' + T.escapeTry); };
  R.boost = 0; COLLAPSE.on = false; if (es.kind === 'storm' && good) R.storm = 0.05;
  if (es.kind === 'slide') slideEnd(); if (es.kind === 'night') nightEnd();
  if (es.kind === 'chase') chaseEnd(fin); else fin();
}
function mission() { const o = RC.o; if (o.place || o.daily || o.fix) return ''; const lv = D.level(RC.lid), r = rescueOf(RC.wid), n = o.run ? o.run.plan.meet.length : 0;
  if (lv && lv.boss && !RC.focus) return r.who ? T.missionBoss.replace('{f}', r.name) : 'The Great Gate! Find ' + r.thing + '!'; return n ? T.missionNew.replace('{n}', n) : T.missionGo; }
function stopRun() { if (RC) RC.ended = true; RC = null; AU.stop(); AU.windOff(); AU.loopsOff(); R.on = false; }
/* the next gate: one wall (or a wall for each piece of a builder), set ahead of him on the path */
function nextGate(gap) {
  if (!RC || RC.ended) return; const x = RC.pend || RC.src.next(Date.now()); RC.pend = null;
  if (!x) return finishRun();
  if (x.reteach) { R.paused = true; say(T.reteach); return meet([x.reteach], () => { screen(hudHtml(), 'run'); hud(); R.paused = false; nextGate(40); }, 'Again'); }
  const G = x.gate, ph = G.phase === 'warm' ? T.warm : G.phase === 'gold' ? T.gold : G.phase === 'boss' ? T.boss : G.phase === 'daily' ? T.daily : G.phase === 'fix' ? T.fix : RC.place ? '' : 'Run';
  if (ph !== RC.phase) { RC.phase = ph; hud(); if (ph === T.gold || ph === T.boss) { const r = rescueOf(RC.wid); banner(ph === T.boss ? (r.who ? 'Free ' + r.name + '!' : T.boss) : ph, 1); AU.goldRush(); AU.gold = true; R.gold = 0.6; RC.pend = x; return nextGate(70); } }
  if (!RC.escDone && !RC.esc && ((RC.stormOn && ph === 'Run' && RC.total >= 8 && RC.n >= Math.floor(RC.total * 0.45) && !RC.daily) || (TEST.moment && RC.n >= 1 && !RC.place))) return momentStart(x);   /* THE BIG MOMENT */
  if (RC.n === 1 && RC.stormOn && !S.p.st1) { S.p.st1 = 1; tip(T.storm1); say(T.storm1); }
  RC.cur = G; const parts = G.parts || [{ choices: G.choices }], z0 = P.z - (gap || (RC.esc ? GAPS[RC.esc.kind] || 34 : 62)) * (RC.esc ? 1 : 0.6 + 0.4 * Math.min(1, R.base / 13.5)),   /* slower speeds: doors a little closer, so he never runs long with nothing to do */ gold = G.phase === 'gold' || G.phase === 'boss', boss = G.phase === 'boss';
  const great = boss && +RC.wid.slice(1) <= 3 ? +RC.wid.slice(1) : 0;
  G.walls = parts.map((pt, k) => { const w = makeWall({ z: z0 - k * (RC.esc && RC.esc.kind === 'leap' ? 34 : 26), choices: pt.choices.map((c) => ({ id: c.id, he: c.he, label: c.label, right: c.right })), prompt: k === 0 ? promptOf(G) : { text: 'Piece ' + (k + 1) }, glow: false, gold, boss, great: k === 0 && !(RC.esc && STYLE[RC.esc.kind]) ? great : 0,   /* the doors never swap places (HoS 2026-12-03) */ look: gateLook(),
    style: RC.esc ? STYLE[RC.esc.kind] : undefined, night: !!(RC.esc && RC.esc.kind === 'night') });
    w.G = G; w.part = k; w.magnet = false; return w; });
  ckGate(G.walls[0], RC.n, G.item, G.prompt && G.prompt.clip);   /* no glowing door and no pull to the right one (HoS 2026-12-02: "take the glow away"): he finds every door himself */
  if (G.parts) G.walls.forEach((w, k) => { if (k) w.spec.prompt = promptOf(G); });
  /* he has not moved since the last gate: a rock lands in his lane, so standing still never pays */
  if (!RC.focus && !RC.fix && !RC.place && RC.n >= 1 && P.lane === RC.lastLane && z0 + 24 < P.z - 8) rock(z0 + 24, P.lane);
  RC.lastLane = P.lane; G.built = '';
  const kk = D.items[G.item] && D.items[G.item].kind === 'order' ? 'order' : G.kind, first = !RC.seenKind[kk]; RC.seenKind[kk] = 1;
  /* the gate's sound first, at once, the moment the gate appears (HoS 2026-12-03: "the sound is behind the runner"); the English help line waits until it ends (VQ never talks over a recording) */
  if (G.prompt && G.prompt.clip) { VQ.clear(); AU.clip(G.prompt.clip, { cut: true }); }
  const line = (kk === 'hear' || kk === 'look') && needClip(G) ? T.hearW : T[kk]; tip(line); if (first || RC.focus) say(line);
  hud();
}
/* each gate a different look, stronger as he goes (HoS 2026-12-03): a wooden fence, a plain wall, a sandstone wall with battlements, red rock,
   then a fortress with towers; never the same look twice in a row */
const LOOKS = [{ pic: 'dash-wall-wood' }, { pic: '' }, { pic: 'dash-wall-stone' }, { pic: 'dash-wall-wood', towers: 1 }, { pic: 'dash-wall-red' }, { pic: 'dash-wall-stone', towers: 1 }, { pic: 'dash-wall-red', towers: 1 }, { pic: '', towers: 1 }];
function gateLook() { if (!RC || RC.esc || RC.place) return null; const f = Math.min(1, RC.n / Math.max(6, RC.total)), at = Math.min(LOOKS.length - 1, Math.floor(f * LOOKS.length + (RC.n % 2) * 0.6));
  let k = at; if (k === RC.lookK) k = Math.min(LOOKS.length - 1, k + 1) === k ? k - 1 : k + 1; RC.lookK = k; CK.fresh('gate look ' + k); return LOOKS[k]; }
/* the HOOKS: what each door means (play.js calls these) */
const LOG = [];   /* what happened, for the tests */
const HOOKS = {
  near(w) { if (w.part === 0) findShow(w.G); },
  close(w) { const G = w.G; if (w.part === 0 && G && !G.answered && G.prompt && G.prompt.clip && !VQ.busy) AU.clip(G.prompt.clip, { fresh: 4 }); },   /* once more near the doors, unless he just heard it */
  wait() { const d = document.createElement('div'); d.id = 'go'; d.innerHTML = K.main('Go', 'data-m3="go"'); if (!document.getElementById('go')) UI.appendChild(d); tip(T.focusGo); },
  go() { const g = document.getElementById('go'); if (g) g.remove(); },
  right(w, d) { const G = w.G; if (!RC) return; G.built = (G.built || '') + (G.parts ? (G.built && D.items[G.item].kind === 'order' ? ' ' : '') + String(d.c.he || '').replace('◌', '') : '');
    if (G.parts) builtShow(G.built);
    if (G.parts && w.part < G.walls.length - 1) { AU.chime(); return; }
    if (G.answered) { LOG.push({ k: 'through', item: G.item }); AU.chime(); pop('✔️ ' + T.gotThrough); RC.lastMiss = true; tip(''); findHide(); afterGate(true, true); return; }
    answer(G, true, w.helped, d.c.id, w); },
  wrong(w, d) { const G = w.G; if (!RC) return; RC.combo = 0; if (R.ride) { R.ride = false; pop('🐪 ' + T.rideMiss); }
    if (RC.stormOn) R.storm = Math.min(0.97, R.storm + 0.3);
    if (!G.answered) answer(G, false, false, d.c.id, w); else { pop('😖 ' + T.blocked); if (RC.stormOn) R.storm = Math.min(0.97, R.storm + 0.08); }
    if (w.style === 'ledges') pop('💦 ' + T.splash); else if (w.style === 'flags') pop('🏜️ ' + T.sandSlow);
    tip(T.findRight); hud(); },
  bump(w, d) { if (w.style === 'ledges') { pop('💦 ' + T.splash); return; } if (!d) { tip(T.pickOne); pop(T.pickOne); say(T.pickOne); } else pop('😖 ' + T.blocked); },
  up(w) { if (w && w.tried) LOG.push({ k: 'shut', item: w.G && w.G.item, shut: !!w.tried.shut, cleared: w.cleared }); },
  orb() { if (!RC) return; RC.pts++; hud(); },
  rock(k, kind) { if (!RC) return; if (k === 'jump' || k === 'smash') { RC.pts += k === 'smash' ? 1 : 2; hud(); return; } if (RC.stormOn) R.storm = Math.min(0.97, R.storm + 0.1);
    const t = T.ouch[kind] || T.ouch.rock; pop('😖 ' + t); if (!RC.ouch) { RC.ouch = 1; say(t); } },
  chest(c) { if (!RC) return; if (c.right) { RC.pts += 5; pop('🎁 ' + T.chestRight); } else pop('🎁 ' + T.chestWrong); tip(''); hud(); },
  camp() { if (RC && !RC.ended && R.camp && !R.ended) { R.ended = true; endRun(); } },
};
/* record the answer ONCE per gate, then everything that follows from it */
function answer(G, ok, helped, pick, w) {
  if (ok && RC.got.indexOf(G.item) < 0) RC.got.push(G.item);
  if (ok) R.help = 1; else if (R.help === 1 && !RC.esc) { R.help = 0.6; pop('🐢 ' + T.helpSlow); }   /* a miss: slower until he gets one right (HoS 2026-12-02) */
  G.answered = true; LOG.push({ k: 'answer', item: G.item, ok, helped: !!helped, n: RC.n }); const res = RC.src.answer(G, ok, Date.now(), !!helped && !RC.place, pick);
  if (res && res.ev && !RC.place) ev(G, res.ev); else if (RC.place && !helped) ev(G, { id: G.item, ok, first: ok });
  RC.n++; if (ok) RC.okN++;
  if (G.phase === 'boss' && ok) RC.seals++;
  if (ok) { RC.combo++; RC.best = Math.max(RC.best, RC.combo); R.streak = RC.combo; RC.pts += 1 + (R.ride ? 1 : 0); AU.hit(RC.combo); R.gold = Math.max(R.gold, 0.12);
    if (RC.stormOn) R.storm = Math.max(0, R.storm - 0.24 - Math.min(0.1, RC.combo * 0.01));
    if (w && w.quick && !helped && !RC.place) { RC.pts++; pop('⚡ ' + T.quick); }
    const it = D.items[G.item]; if (!RC.place && it.kind !== 'order') flyRead(it.he); if (it.clip && G.kind !== 'hear') AU.clip(it.clip);
    if (!RC.place && G.isNew) { popHe(T.freedSound, it.kind === 'order' ? '' : it.he); if (RC.learned.indexOf(G.item) < 0) RC.learned.push(G.item); }
    if (!R.ride && !RC.focus && !RC.fix && !RC.place && RC.combo >= 4 && RC.combo % 4 === 0) { R.ride = true; R.rideCheer = 1.2; CK.fresh('camel ride'); pop('🐪 ' + T.ride); if (!AU.lib('streak')) AU.fanfare(); AU.lib('sayStreak', 0.7); if (RC.stormOn) R.storm = Math.max(0, R.storm - 0.2); }
    if (!RC.focus && !RC.fix && !RC.place && RC.combo >= 3 && !RC.esc && rnd() < 0.35) RC.chestDue = true;
    praise(RC.combo); }
  else { AU.lib('wrong'); R.streak = 0; RC.combo = 0; if (RC.missed.indexOf(G.item) < 0 && RC.missed.length < 4) RC.missed.push(G.item);
    if (res && res.card && !RC.place) setTimeout(() => { if (RC && !RC.ended) howTo(res.card, G); }, 1150); }
  save(); hud(); if (ok) { tip(''); findHide(); afterGate(ok, false); }
}
/* the way on after a gate is passed: the escape's count, then the next gate, with light, rocks or a chest between */
function afterGate(ok, second) {
  if (!RC) return; let gap = RC.esc ? GAPS[RC.esc.kind] || 34 : 62;
  if (RC.esc && !second) { RC.esc.done++; if (ok) RC.esc.ok++; }
  else if (RC.esc && second) RC.esc.done++;
  if (RC.esc && RC.esc.kind === 'chase') chaseGate(true);
  if (RC.esc && RC.esc.done >= RC.esc.need) { const es = RC.esc; RC.esc = null; RC.escDone = true; momentEnd(es); gap = es.kind === 'chase' ? 84 : 70; }
  if (RC.chestDue && !RC.esc) { RC.chestDue = false; if (chestRead(P.z - 30)) { gap = 82; CK.fresh("chests"); } }
  else if (!RC.focus && !RC.place && !RC.esc && rnd() < 0.7) orbRibbon(P.z - 16);
  if (!RC.focus && !RC.place && !RC.fix && !RC.esc && !S.reduce && gap < 80) dangers();
  if (!RC.areaB && !RC.place && RC.total >= 8 && RC.n >= Math.floor(RC.total / 2) && areaB(RC.wid)) { RC.areaB = 1; CK.fresh('second area'); const nm = AREA_B[RC.wid]; if (nm) pop('🌄 ' + nm); }
  hud(); nextGate(gap);
}
/* dangers between the gates (HoS 2026-12-03), more and more kinds as he goes; one lane is always free */
const DANGER = { W1: ['rock', 'critter', 'roll', 'gazelle', 'crate'], W2: ['rock', 'roll', 'critter', 'gazelle'], W3: ['crate', 'rock'], W4: ['roll', 'critter', 'gazelle', 'rock'], W5: ['rock', 'critter', 'gazelle', 'crate'], W6: ['crate', 'rock', 'critter', 'roll', 'gazelle'] };
function dangers() { const n = RC.n, kinds = (DANGER[RC.wid] || DANGER.W1).slice(0, 2 + Math.floor(n / 3)), k = kinds[Math.floor(rnd() * kinds.length)];
  if (n >= 1 && rnd() < (n < 4 ? 0.55 : 0.85)) { const a = Math.floor(rnd() * 3); rock(P.z - 30, a, k); CK.fresh('danger ' + k);
    if (n >= 7 && k !== 'gazelle' && rnd() < 0.5) rock(P.z - 40, (a + 1 + Math.floor(rnd() * 2)) % 3, kinds[Math.floor(rnd() * kinds.length)] === 'gazelle' ? 'rock' : kinds[Math.floor(rnd() * kinds.length)]); }
  if (!S.reduce && rnd() < 0.3) { const f = rnd() < 0.5 ? 'hawk' : 'birds'; flyer(f); CK.fresh('fly ' + f); } }
function chestRead(z) { const lv = D.level(RC.lid), pool = (lv ? lv.items : []).concat(D.order).filter((i, k, a) => a.indexOf(i) === k && LE.met(S.p, i) && LE.reachable(RC.lid, i) && ['letter', 'syl', 'word'].indexOf(D.items[i].kind) >= 0);
  if (!pool.length) return false; const id = pool[Math.floor(rnd() * Math.min(pool.length, 12))], G = LE.gate(S.p, RC.lid, id, 3, { kind: 'hear' }); if (!G.choices || G.choices.length < 3 || !LE.fair(G)) return false;
  chests(z, LE.shuffle(G.choices, Math.random).map((c) => ({ he: D.items[c.id].he, right: !!c.right }))); const said = (G.prompt && G.prompt.text) || D.items[id].name; tip('🎁 ' + T.chestRead + ' ' + said + '!'); if (G.prompt && G.prompt.clip) AU.clip(G.prompt.clip); return true; }
/* the storm catches him: the light he gathered on this run blows away (5 at most); the camel outruns it once; never game over */
function stormHit() { if (R.ride) { R.ride = false; R.storm = 0.35; pop('🐪 The camel outran the storm!'); hud(); return; }
  const lose = Math.min(RC.pts, 5); RC.pts -= lose; R.storm = 0.3; RC.combo = 0; R.streak = 0; P.stumble = 1.1; P.speed *= 0.3; shake(0.4); AU.rumble(); AU.whoosh();
  pop('🌪️ ' + (lose ? T.stormBlew.replace('{n}', lose) : T.stormHit)); hud(); }
/* the end of the path: the camp; at the end of a world first THE FINALE (the Great Gate opens and the friend runs out; the lantern; the water; everyone home) */
const FINALE = { W1: 'gate', W2: 'gate', W3: 'gate', W4: 'lantern', W5: 'water', W6: 'camp' };
function finishRun() { if (!RC || RC.arriving) return; CK.fresh('palace'); RC.arriving = true; findHide(); tip(''); const st0 = document.getElementById('steer'); if (st0) st0.remove();
  const lv = D.level(RC.lid), won = lv && lv.boss && !RC.focus && RC.seals >= 1, kind = (won || TEST.finale) && !RC.place && !RC.fix && !RC.daily ? FINALE[RC.wid] : '';
  if (!kind) return RC.place ? arrive(P.z - 46, D) : palace();
  TEST.finale = false; R.walls.forEach((w) => { if (!w.cleared) { w.cleared = true; w.grp.visible = false; } });
  const r = rescueOf(RC.wid), rc = RC; LOG.push({ k: 'finale', kind, ev: 'start' }); AU.windOff(); R.storm = 0;
  finaleStart(kind, { great: +RC.wid.slice(1), friend: r.who, D, crowd: freed(), reduce: S.reduce,
    say: (k) => { const t = k === 'friend' ? T.freedFriend.replace('{f}', r.name || '') : T[k]; if (t) { banner(t, 1); say(t); } },
    join: () => { if (r.who) setFriends(freed().filter((id) => id !== r.who).concat(r.who)); } },
  () => { LOG.push({ k: 'finale', kind, ev: 'end' }); if (RC !== rc) return; if (kind === 'camp') { R.ended = true; endRun(); } else palace(); }); }
/* the Oasis Palace at the end of the walls: the letters he freed fly into the treasure chest, then the end screen */
function palace() { const rc = RC; if (!rc) return; const hd = document.getElementById('hud'); if (hd) hd.innerHTML = ''; R.walls.forEach((w) => { if (!w.cleared) { w.cleared = true; w.grp.visible = false; } }); AU.windOff(); R.storm = 0; LOG.push({ k: 'palace', ev: 'start' });
  const letters = rc.got.map((i) => D.items[i]).filter((it) => it && it.he && it.kind !== 'order').map((it) => it.he.replace('◌', ''));
  whenAll(S.stand ? [] : PALACE_PICS, 2500).then(() => { if (RC !== rc) return;
  finaleStart('palace', { D, letters, wid: rc.wid, ride: true, reduce: S.reduce, say: (k) => { const t = T[k]; if (t) { banner(t, 1); say(t); } } }, () => { LOG.push({ k: 'palace', ev: 'end' }); if (RC !== rc) return; R.ended = true; endRun(); }); }); }
function endRun() {
  const rc = RC; if (!rc) return; R.mode = 'end'; R.on = false; R.endT = 0; R.gold = 0.9; if (!AU.lib('done')) AU.fanfare(); AU.lib('sayDone', 1.1); AU.windOff(); findHide(); tip('');
  if (rc.place) { rc.src.finish(); save(); const lid = LE.current(S.p); setTimeout(() => { screen('<div class="m3-scr"><div class="m3-card"><p class="m3-line">' + E(T.placed) + '</p><div class="m3-row">' + K.pill('subj', worldObj(worldOf(lid)).name + ' · ' + D.level(lid).title) + '</div><div class="m3-row">' + (playable(lid) ? K.main(WORDS.start || 'Start', 'data-m3="play"') : '') + K.quiet('🌍 Worlds', 'data-m3="worlds"') + '</div></div>' + toolsHtml() + '</div>', 'placed'); say(T.placed); }, 1500); RC = null; return; }
  const fin = rc.src.finish(Date.now()), lt0 = S.p.lt || 0; S.p.lt = Math.min(99999, lt0 + rc.pts); S.p.bs = S.p.bs || {};
  const rec = !fin.daily && !fin.fix && rc.best >= 3 && rc.best > (S.p.bs[rc.lid] | 0); if (rec) S.p.bs[rc.lid] = rc.best;
  const lvB = D.level(rc.lid), wc0 = S.p.wc || '', wdone = !!(lvB && lvB.boss && (rc.focus ? fin.stars >= 2 : rc.seals >= 1)); if (wdone && wc0.indexOf(lvB.world) < 0) S.p.wc = wc0 + lvB.world;
  const newT = D.trails.filter((t) => t.at > lt0 && t.at <= S.p.lt).pop(); if (newT) S.p.tr = newT.id;
  save(); post({ t: 'done', lv: rc.lid, stars: fin.stars, w: rc.wid }); RC = null;
  const st = fin.stars || 0, learned = rc.learned.filter((i, k, a) => a.indexOf(i) === k).slice(0, 6), chestL = rc.got.filter((i) => D.items[i] && D.items[i].he && D.items[i].kind !== 'order').slice(0, 12), r = rescueOf(lvB.world), nextW = wdone ? D.worlds[D.worlds.map((w) => w.id).indexOf(lvB.world) + 1] : null;
  if (wdone && r.who) setFriends(freed());
  const sg = cropUrl('dash-stars', [0, 0, 512, 512]), so = sg && cropUrl('dash-stars', [512, 0, 512, 512]);
  const stars = st ? '<div class="m3-stars" aria-label="' + st + ' stars">' + [0, 1, 2].map((k) => '<i class="' + (k < st ? '' : 'off') + '" style="animation-delay:' + (0.3 + k * 0.4) + 's' + (sg ? ';background-image:url(' + (k < st ? sg : so) + ')' : '') + '">' + (sg ? '' : '⭐') + '</i>').join('') + '</div>' : '';
  const its = D.level(rc.lid).items, mt = its.filter((i) => LE.met(S.p, i)).length, newB = BADGES.filter((b) => badgesHave().indexOf(b.id) >= 0 && (rc.badges0 || []).indexOf(b.id) < 0); if (newB.length) LOG.push({ k: 'badge', ids: newB.map((b) => b.id) });
  setTimeout(() => {
    screen('<div class="m3-scr m3-end"><div class="m3-card">' + '<h2 class="m3-h">' + E(fin.daily ? T.daily + ' done!' : fin.fix ? T.fix : st >= 2 ? '🏆 ' + T.mastered.replace('{l}', D.level(rc.lid).title) : T.end) + '</h2>' + (!fin.daily && !fin.fix && st < 2 ? '<p class="m3-line">' + E(T.almost.replace('{l}', D.level(rc.lid).title)) + '</p>' : '') + stars +
      (fin.fix ? '<p class="m3-line">🛠️ ' + (fin.fixed.length ? E(T.fixDone) + ' ' + fin.fixed.map((i) => he(D.items[i].kind === 'order' ? D.items[i].tiles[0] : D.items[i].he)).join(' ') + '!' : E(T.fixMore)) + '</p>' : '') +
      (!st && !fin.fix && !fin.daily ? '<p class="m3-line">' + E(mt < its.length ? 'You met ' + mt + ' of ' + its.length + ' here! ' + T.notYet : 'All ' + its.length + ' met! Come back tomorrow to make them strong.') + '</p>' : '') +
      '<div class="m3-row">' + (st ? K.pill('rank', starTxt(st)) : '') + K.pill('subj', fin.daily ? T.daily : D.level(rc.lid).title) + K.pill('rank', '✨ +' + rc.pts + ' light') + K.pill('prog', '✨ ' + S.p.lt + ' in all') + (rec ? K.pill('now', T.record) : '') + (rc.best >= 2 ? K.pill('subj', 'Best streak ' + rc.best) : '') + '</div>' +
      (wdone ? '<p class="m3-line m3-unlock">🏆 ' + E(T.worldDone) + '</p><p class="m3-line m3-unlock">' + (r.who ? '<img class="m3-friend" alt="" src="' + cheerImg(r.who) + '">' : '') + E(r.who ? T.freedFriend.replace('{f}', r.name) : T.foundThing.replace('{t}', r.thing)) + '</p>' + (nextW ? '<p class="m3-line">Next: ' + E(nextW.name) + '</p>' : '') : '') +
      (freed().length && !wdone ? '<p class="m3-line">Your caravan: ' + freed().map((id) => E(NAMES[id])).join(', ') + '</p>' : '') +
      (chestL.length ? '<p class="m3-line">🧰 ' + E(T.chestH) + ':</p><div class="m3-row">' + chestL.map((i) => K.pill('now', D.items[i].he.replace('◌', ''))).join('') + '</div>' : learned.length ? '<p class="m3-line">Today you freed:</p><div class="m3-row">' + learned.map((i) => K.pill('now', D.items[i].kind === 'order' ? D.items[i].tiles[0] + ' …' : D.items[i].he)).join('') + '</div>' : '') +
      (!fin.fix && rc.n >= 6 && rc.okN < 0.6 * rc.n && LE.fixInfo(S.p).n ? '<p class="m3-line">' + E(T.fixAsk) + '</p>' : '') +
      newB.map((b) => '<p class="m3-line m3-unlock">' + b.icon + ' ' + E(T.badgeNew.replace('{b}', b.name)) + '</p>').join('') +
      (campCan() ? '<p class="m3-line">⛺ ' + E(T.campCan) + '</p>' : '') +
      '<div class="m3-row">' + K.main(WORDS.next || 'Next', 'data-m3="play"') + K.quiet('Play again', 'data-m3="again" data-id="' + rc.lid + '"') + (!fin.fix && rc.n >= 6 && rc.okN < 0.6 * rc.n && LE.fixInfo(S.p).n ? K.quiet('🛠️ ' + T.fix, 'data-m3="fix"') : '') + K.quiet(T.campBtn, 'data-m3="camp"') + K.quiet('🌍 Worlds', 'data-m3="worlds"') + K.quiet(WORDS.close || 'Close', 'data-m3="close"') + '</div></div>' + toolsHtml() + '</div>', 'end');
    UI.querySelectorAll('.m3-row .tlk-pill').forEach((p) => { if (/[֐-׿]/.test(p.textContent)) { p.classList.add('he'); p.dir = 'rtl'; } });
    say(T.end); for (let k = 0; k < st; k++) setTimeout(() => { if (S.screen === 'end' && !AU.lib('star')) AU.hit(k * 3); }, 380 + k * 420); if (newB.length) setTimeout(() => { if (S.screen === 'end') AU.lib('badge'); }, 600 + st * 420);
  }, 2300);
}

/* ---------------- the run's screen: HUD, the sign's words, tips, pops, the How-to card ---------------- */
function hudHtml() { return '<div id="hud"></div><div id="find" hidden></div><div id="tip" hidden></div><div id="praise"></div><div id="steer">' + K.tool('⬅️', 'Move left', 'data-m3="left"') + K.tool('➡️', 'Move right', 'data-m3="right"') + '</div>' + toolsHtml(true); }
/* How to play: the first runs, before the first door (HoS 2026-12-02: "not so obvious what should be happening") */
function howPlay(done) { if ((S.p.hp || 0) >= 3 || RC.place && S.howSeen) return done(); S.howSeen = true; S.p.hp = (S.p.hp || 0) + 1; save(); R.paused = true; S.howGo = done;
  screen('<div class="m3-scr m3-veil"><div class="m3-card">' + K.pill('now', T.howH) + '<p class="m3-line m3-how">⬅️ ➡️ ' + E(T.how1) + '</p><p class="m3-line m3-how">👂 ' + E(T.how2) + '</p><p class="m3-line m3-how">🚪 ' + E(T.how3) + '</p><p class="m3-line m3-how">⬆️ ⬇️ ' + E(T.how4) + '</p><div class="m3-row">' + K.main(WORDS.start || 'Start', 'data-m3="howgo"') + '</div></div>' + toolsHtml() + '</div>', 'how');
  [T.how1, T.how2, T.how3, T.how4].forEach(say); }
function hud() { const h = document.getElementById('hud'); if (!h || !RC) return; const lv = D.level(RC.lid), sk = Math.round(R.storm * 5), cm = RC.combo % 4;
  /* every piece says what it is (HoS 2026-12-02: "what's 5 of 12? ... those things aren't clear"): the road to the palace, the storm behind him, the camel ride, his light */
  const tot = Math.max(1, RC.total), pct = Math.min(100, Math.round(100 * Math.min(RC.n, tot) / tot));
  const trip = RC.place ? '' : '<span class="tlk-pill tlk-prog m3-trip" aria-label="Door ' + Math.min(RC.n + 1, tot) + ' of ' + tot + ' on the way to the palace"><span class="m3-tw">🚪 ' + (RC.n >= tot ? 'Bonus door' : 'Door ' + (RC.n + 1) + ' of ' + tot) + '</span><span class="m3-road"><i style="width:' + pct + '%"></i><b style="left:' + pct + '%">' + (R.ride ? '🐪' : '🏃') + '</b></span>🏰</span>';
  const storm = RC.stormOn && RC.n > 0 ? '<span class="tlk-pill ' + (R.storm >= 0.6 ? 'tlk-now m3-alarm' : 'tlk-prog') + '" aria-label="The storm behind you: ' + sk + ' of 5">🌪️ ' + (R.storm >= 0.6 ? 'Storm close!' : 'Storm') + ' ' + '●'.repeat(sk) + '<span style="opacity:.35">' + '●'.repeat(5 - sk) + '</span></span>' : '';
  const camel = R.ride ? K.pill('now', '🐪 Camel ride!') : !RC.focus && !RC.fix && !RC.place ? K.pill('prog', '🐪 ' + (4 - cm) + ' more right = camel ride') : '';
  h.innerHTML = '<div class="m3-hl">' + K.pill('subj', RC.place ? 'Finding your spot' : RC.daily ? '🔥 ' + T.daily : RC.fix ? '🛠️ ' + T.fix : lv.title) + (RC.phase && RC.phase !== 'Run' && !RC.daily ? K.pill('now', RC.phase) : '') + (RC.phase === T.boss ? K.pill('prog', 'Seals ' + RC.seals + ' of 7') : '') + camel + '</div>' +
    '<div class="m3-hr">' + trip + storm + '<span id="m3-light" class="tlk-pill tlk-rank" aria-label="Your light: ' + RC.pts + '">✨ ' + RC.pts + ' light</span></div>'; }
function findShow(G) { const f = document.getElementById('find'); if (!f) return; const p = promptOf(G); f.innerHTML = '<small>' + E(G.kind === 'mean' ? 'What does it mean?' : G.kind === 'rule' ? 'Which group?' : G.kind === 'name' ? 'What does it say?' : G.kind === 'build' ? 'Build it' : 'Find the door') + '</small>' + (p.he ? '<b class="he" dir="rtl">' + E(p.he) + '</b>' : p.text === '🔊' ? '' : '<b>' + E(p.text) + '</b>') + (G.prompt && G.prompt.clip && AU.BUF[G.prompt.clip] ? K.tool('🔊', 'Hear it again', 'data-m3="hearit" data-clip="' + G.prompt.clip + '"') : ''); f.hidden = false; }   /* the sound: a button he taps to hear it again (HoS 2026-12-02) */
function findHide() { const f = document.getElementById('find'); if (f) f.hidden = true; }
function tip(t) { const el = document.getElementById('tip'); if (!el) return; if (!t) { el.hidden = true; return; } el.textContent = t; el.hidden = false; }
function pop(t) { const el = document.createElement('div'); el.className = 'm3-pop'; el.textContent = t; el.style.marginBottom = (UI.querySelectorAll('.m3-pop').length * 48) + 'px'; UI.appendChild(el); setTimeout(() => el.remove(), 1500); }
function popHe(t, h) { const el = document.createElement('div'); el.className = 'm3-pop'; el.innerHTML = E(t) + (h ? ' ' + he(h) : '') + '!'; el.style.marginBottom = (UI.querySelectorAll('.m3-pop').length * 48) + 'px'; UI.appendChild(el); setTimeout(() => el.remove(), 1700); }
function praise(n) { const el = document.getElementById('praise'); if (!el) return; el.textContent = ['', 'Yes!', 'Great!', 'On fire!', 'Amazing!', 'Unstoppable!'][Math.min(n, 5)]; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
function banner(t, big) { const el = document.createElement('div'); el.className = 'm3-banner' + (big ? ' big' : ''); el.textContent = t; UI.appendChild(el); setTimeout(() => el.remove(), 2600); }
function flyRead(h) { const el = document.createElement('div'); el.className = 'm3-fly he'; el.dir = 'rtl'; el.textContent = h; el.style.left = '50%'; el.style.top = '45%'; UI.appendChild(el);
  const to = document.getElementById('m3-light'), r = to && to.getBoundingClientRect(); requestAnimationFrame(() => { el.style.transform = r ? 'translate(' + (r.left + r.width / 2 - innerWidth / 2) + 'px,' + (r.top - innerHeight * 0.45) + 'px) scale(.4)' : ''; el.style.opacity = '0.2'; }); setTimeout(() => el.remove(), 800); }
function builtShow(t) { let b = document.getElementById('built'); if (!b) { b = document.createElement('div'); b.id = 'built'; b.className = 'he'; b.dir = 'rtl'; UI.appendChild(b); } b.textContent = t; setTimeout(() => { if (RC && RC.cur && RC.cur.answered) b.remove(); }, 1800); }
/* "How to do it": the run waits; the sound big with what to notice glowing, one short line; Try again */
function howTo(c, G) { LOG.push({ k: 'howto', item: c.item }); const old = document.getElementById('howto'); if (old) old.remove(); R.paused = true; const d = document.createElement('div'); d.id = 'howto'; d.className = 'm3-card m3-tablet'; d.setAttribute('role', 'dialog');
  const bare = String(c.he || '').replace(/[֑-ׇ]/g, ''), ord = String(c.he || '').indexOf(' · ') > 0 ? c.he.split(' · ') : null, para = bare.replace(/[^א-ת]/g, '').length > 9;
  d.innerHTML = K.pill('now', 'How to do it') + (ord ? '<ol class="m3-order he" dir="rtl">' + ord.map((x) => '<li>' + E(x) + '</li>').join('') + '</ol>' : para ? '<p class="m3-hhe he" dir="rtl">' + E(c.he) + '</p>' : '<canvas width="' + (bare.length > 3 ? 384 : 220) + '" height="200"></canvas>') +
    '<small>' + E(T.again) + '</small><p class="m3-line"><b>' + E(c.line) + '</b></p>' + K.main(WORDS.tryAgain || 'Try again', 'data-m3="howto"');
  UI.appendChild(d); const cvs = d.querySelector('canvas'); if (cvs) spotDraw(cvs, c); if (c.clip) AU.clip(c.clip); try { d.querySelector('.tlk-main').focus({ preventScroll: true }); } catch (e) { /* fine */ } }
function spotDraw(c, card) { const x = c.getContext('2d'), W = c.width, H = c.height; let fs = Math.round(H * 0.62); x.textAlign = 'center'; x.direction = 'rtl'; x.font = '700 ' + fs + 'px MD3Heb, serif';
  const w0 = x.measureText(card.he).width; if (w0 > W * 0.92) { fs = Math.max(12, Math.floor(fs * W * 0.92 / w0)); x.font = '700 ' + fs + 'px MD3Heb, serif'; }
  const m = x.measureText(card.he), l = W / 2 - m.actualBoundingBoxLeft, r = W / 2 + m.actualBoundingBoxRight, base = H * 0.72, top = base - m.actualBoundingBoxAscent, bot = base + m.actualBoundingBoxDescent;
  if (card.spot) { const px = r - card.spot[0] * (r - l), py = top + card.spot[1] * (bot - top), g = x.createRadialGradient(px, py, 2, px, py, W * 0.2); g.addColorStop(0, 'rgba(255,200,50,.95)'); g.addColorStop(1, 'rgba(255,200,50,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); }
  x.fillStyle = '#3B1F0A'; x.fillText(card.he, W / 2, base); }

/* ---------------- taps, keys, swipes ---------------- */
document.addEventListener('pointerdown', () => { S.acted = true; }, true); document.addEventListener('keydown', () => { S.acted = true; }, true);
UI.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-m3]'); if (!b || b.disabled) return; AU.init(); AU.resume(); AU.click(); const a = b.getAttribute('data-m3');
  if (a === 'snd') { S.sound = !S.sound; AU.mute(!S.sound); if (CAMP && CAMP.c) CAMP.c.debug.audio.muted = !S.sound; toolsDraw(); post({ t: 'sound', on: S.sound }); return; }
  if (a === 'rn') { S.rn = b.getAttribute('data-id'); S.p.rn = S.rn; if (!S.p.r0) S.p.r0 = S.rn; save(); ask(['dash-ride-' + S.rn]); setRunner(S.rn, D); return title(); }
  if (a === 'play') { VQ.clear(); return S.p.pl || S.stand ? startLevel(LE.current(S.p)) : placeIntro(); }
  if (a === 'place') return startPlace();
  if (a === 'worlds') return worlds();
  if (a === 'world') return levels(b.getAttribute('data-id'));
  if (a === 'lv' || a === 'again') { const id = b.getAttribute('data-id'); if (!LE.open(S.p, id) || !playable(id)) return; S.p.cur = id; save(); VQ.clear(); return startLevel(id); }
  if (a === 'back') return title();
  if (a === 'calm') { S.focus = !S.focus; S.p.fm = S.focus ? 1 : 0; save(); return title(); }
  if (a === 'fix') { VQ.clear(); return startFix(); }
  if (a === 'daily') { VQ.clear(); return startDaily(); }
  if (a === 'story') { const g = S.storyGo; S.storyGo = null; if (g) g(); return; }
  if (a === 'next') { if (S.meetNext) S.meetNext(); return; }
  if (a === 'hearit') { AU.clip(b.getAttribute('data-clip')); return; }
  if (a === 'howto') { const d = document.getElementById('howto'); if (d) d.remove(); R.paused = false; return; }
  if (a === 'go') { steer(0); return; }
  if (a === 'left' || a === 'right') { b.blur(); if (S.screen === 'run' && !R.paused) steer(a === 'left' ? -1 : 1); return; }
  if (a === 'howgo') { const g = S.howGo; S.howGo = null; if (g) g(); return; }
  if (a === 'spd') { S.p.sp = (SPEEDS.indexOf(spd()) % 3) + 1; save(); const sp = spd(); if (RC && !RC.fix) R.base = sp.v; pop(sp.icon + ' ' + sp.name); say(sp.name); toolsDraw(); return; }
  if (a === 'camp') { VQ.clear(); return openCamp(); }
  if (a === 'scroll') { VQ.clear(); return scrollScreen(); }
  if (a === 'camel') return camelCard();
  if (a === 'camelx') { const c = document.getElementById('camel'); if (c) c.remove(); return; }
  if (a === 'tr') { const id = b.getAttribute('data-id'); if (D.trails.some((t) => t.id === id && t.at <= (S.p.lt || 0))) { S.p.tr = id; save(); applyLook(); } return camelCard(); }
  if (a === 'tz') { treasure(b.getAttribute('data-id')); return camelCard(); }
  if (a === 'campback') { closeCamp(); return title(); }
  if (a === 'close') return post({ t: 'close' });
});
function placeIntro() { screen('<div class="m3-scr"><div class="m3-card"><p class="m3-line">' + E(T.place) + '</p><div class="m3-row">' + K.main(WORDS.start || 'Start', 'data-m3="place"') + '</div></div>' + toolsHtml() + '</div>', 'placeintro'); say(T.place); }
document.addEventListener('keydown', (e) => { AU.init(); AU.resume(); const k = e.key;
  if (k === 'Escape') { e.preventDefault(); if (S.screen !== 'camp') post({ t: 'close' }); return; }
  if (S.screen !== 'run' || R.paused) return;
  if (k === 'ArrowLeft' || k === 'a' || k === 'A') { e.preventDefault(); steer(-1); } else if (k === 'ArrowRight' || k === 'd' || k === 'D') { e.preventDefault(); steer(1); }
  else if (k === 'ArrowUp' || k === 'w' || k === 'W' || k === ' ') { e.preventDefault(); if (R.wait) steer(0); else if (!e.repeat) pushSet(1.7); }
  else if (k === 'ArrowDown' || k === 's' || k === 'S') { e.preventDefault(); if (!e.repeat) pushSet(0.5); } });
/* faster and slower (HoS 2026-12-02: "the back and forth on the keypad can make someone go faster ... not to jump. Maybe the space bar"): held keys; a swipe up or down lasts 3 seconds */
let pushT = 0;
function pushSet(v, ms) { clearTimeout(pushT); if (R.push === v && !ms) return; R.push = v; if (v !== 1) pop(v > 1 ? '⏩ ' + T.fastOn : '🐢 ' + T.slowOn); if (ms) pushT = setTimeout(() => { R.push = 1; }, ms); }
document.addEventListener('keyup', (e) => { const k = e.key; if (['ArrowUp', 'w', 'W', ' ', 'ArrowDown', 's', 'S'].indexOf(k) >= 0) { clearTimeout(pushT); R.push = 1; } });
let P0 = null;
STAGE.addEventListener('pointerdown', (e) => { AU.init(); AU.resume(); S.touch = e.pointerType === 'touch'; P0 = { x: e.clientX, y: e.clientY, t: Date.now() }; });
STAGE.addEventListener('pointerup', (e) => { if (!P0 || S.screen !== 'run' || R.paused) { P0 = null; return; } const dx = e.clientX - P0.x, dy = e.clientY - P0.y, dt = Date.now() - P0.t; P0 = null;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) return steer(dx > 0 ? 1 : -1); if (dy < -40) return R.wait ? steer(0) : pushSet(1.7, 3000); if (dy > 40) return pushSet(0.5, 3000);
  if (dt < 500 && Math.abs(dx) < 15 && Math.abs(dy) < 15) { const third = e.clientX < innerWidth / 3 ? -1 : e.clientX > innerWidth * 2 / 3 ? 1 : 0; steer(third); } });

/* ---------------- HIS CAMP (design doc section 5): between runs he spends the light he earned on his own camp ----------------
   Light left = light earned (lt) minus light spent (ls, shared with Midbar Dash's Treasure Tent). What he built is saved as cb: one digit (0-3) per camp item, in CAMP_ITEMS order.
   No money, nothing for sale, no other boys. The camp shares the game's renderer; the run is not drawn while it is open. */
let CAMP = null;
const campBuilt = () => { const o = {}, cb = String(S.p.cb || ''); CAMP_ITEMS.forEach((it, i) => { const n = +cb[i] || 0; if (n) o[it.id] = Math.min(CAMP_MAX_LEVEL, n); }); return o; };
const campCode = (b) => CAMP_ITEMS.map((it) => Math.min(CAMP_MAX_LEVEL, b[it.id] | 0)).join('').replace(/0+$/, '');
function campCan() { const b = campBuilt(), L = lightLeft(); return CAMP_ITEMS.some((it) => (b[it.id] | 0) < CAMP_MAX_LEVEL && L >= it.cost[b[it.id] | 0]); }
async function openCamp() {
  stopRun(); closeCamp(); S.screen = 'camp'; const me = {};
  screen('<div id="campui"></div><div id="campback">' + K.back('data-m3="campback"', '', K.young(S.grade)) + K.quiet(T.camelBtn, 'data-m3="camel"') + '</div>' + toolsHtml(), 'camp'); say(T.camp);
  const bases = CAMP_ART.map((n) => n.replace(/-\d+$/, '')).filter((b, i, a) => a.indexOf(b) === i);
  if (!S.stand) await whenAll(bases, 6000); if (S.screen !== 'camp') return;
  const art = {}; CAMP_ART.forEach((n) => { const im = pic(n); if (im) art[n] = im; });
  const c = mountCamp({ THREE, renderer, container: document.getElementById('campui'), art, kit: K, state: { light: lightLeft(), built: campBuilt(), runner: S.rn },
    options: { muted: !S.sound, night: null, fixedQuality: TEST.fixed },
    onBuild: (id, lv, cost) => { if (lightLeft() < cost) return false; S.p.ls = Math.min(99999, (S.p.ls || 0) + cost); const b = campBuilt(); b[id] = lv; S.p.cb = campCode(b); save(); LOG.push({ k: 'build', id, lv, cost }); return true; },
    onLeave: () => { closeCamp(); VQ.clear(); if (S.p.pl || S.stand) startLevel(LE.current(S.p)); else placeIntro(); } });
  CAMP = me; me.c = c; c.ready.then(() => { if (CAMP === me) me.ok = true; });
}
function closeCamp() { if (!CAMP) return; const c = CAMP.c; CAMP = null; try { c.dispose(); } catch (e) { /* fine */ } resize(); setQuality(V.q); }

/* ---------------- WHAT HE COLLECTS (round 4): his camel's glow and saddle blanket, his trail of light, Zeidy's scroll, badges ----------------
   Treasures and trails come from data.js (the same as Midbar Dash's Treasure Tent: tb = owned, eq = worn, tr = his trail); bought with light left, in his camp only. */
const owned = () => String(S.p.tb || '').split(',').filter(Boolean);
const worn = (k) => (S.p.eq || {})[k] || '';
function applyLook() { const g = D.treasures.filter((x) => x.id === worn('c'))[0], b = D.treasures.filter((x) => x.id === worn('b'))[0]; setLook({ trail: S.p.tr || 'gold', glow: g ? g.col : null, blanket: b ? b.cols : null }); }
function treasure(id) { const x = D.treasures.filter((q) => q.id === id)[0]; if (!x) return; S.p.eq = S.p.eq || {};
  if (owned().indexOf(id) >= 0) { S.p.eq[x.kind] = S.p.eq[x.kind] === id ? '' : id; }
  else { if (lightLeft() < x.cost) return; S.p.ls = Math.min(99999, (S.p.ls || 0) + x.cost); S.p.tb = owned().concat(id).join(','); S.p.eq[x.kind] = id; LOG.push({ k: 'treasure', id, cost: x.cost }); AU.fanfare(); }
  save(); applyLook(); if (CAMP && CAMP.c) CAMP.c.setLight(lightLeft()); }
const hexOf = (n) => '#' + ('00000' + (n >>> 0).toString(16)).slice(-6);
const TRAILCOL = { gold: '#F5B83D', stars: '#F4F1FF', sky: '#7FB8FF', comet: '#FF8A3D', crown: 'linear-gradient(90deg,#F5B83D,#E070B0,#7FB8FF)' };
function camelCard() {
  const old = document.getElementById('camel'); if (old) old.remove(); const L = lightLeft(), lt = S.p.lt || 0, own = owned();
  const sw = (bg) => '<i class="m3-sw" style="background:' + bg + '"></i>';
  const trails = D.trails.map((t) => { const open = t.at <= lt, on = (S.p.tr || 'gold') === t.id;
    return '<button type="button" class="tlk tlk-tile' + (on ? ' m3-pick' : '') + '"' + (open ? ' data-m3="tr" data-id="' + t.id + '" aria-pressed="' + on + '"' : ' disabled aria-disabled="true"') + '>' + sw(TRAILCOL[t.id] || '#F5B83D') + '<b>' + E(t.name) + '</b>' + (on ? K.pill('now', 'On') : open ? '' : K.pill('lock', '🔒 ' + t.at + ' light')) + '</button>'; }).join('');
  const tz = (kind) => D.treasures.filter((x) => x.kind === kind).map((x) => { const has = own.indexOf(x.id) >= 0, on = worn(kind) === x.id, can = has || L >= x.cost;
    return '<button type="button" class="tlk tlk-tile' + (on ? ' m3-pick' : '') + '"' + (can ? ' data-m3="tz" data-id="' + x.id + '" aria-pressed="' + on + '"' : ' disabled aria-disabled="true"') + '>' + sw(kind === 'c' ? hexOf(x.col) : 'linear-gradient(90deg,' + x.cols.join(',') + ')') + '<b>' + E(x.name) + '</b>' +
      (on ? K.pill('now', 'Wearing') : has ? K.pill('rank', 'Yours') : K.pill(can ? 'rank' : 'lock', '✨ ' + x.cost)) + '</button>'; }).join('');
  const d = document.createElement('div'); d.id = 'camel'; d.className = 'm3-scr m3-top';
  d.innerHTML = '<div class="m3-card m3-wide"><p class="m3-line">' + E(T.camel) + '</p><div class="m3-row">' + K.pill('rank', '✨ ' + L + ' light') + '</div>' +
    '<p class="m3-line"><b>' + E(T.trailH) + '</b></p><div class="m3-grid">' + trails + '</div><p class="m3-line"><b>' + E(T.glowH) + '</b></p><div class="m3-grid">' + tz('c') + '</div>' +
    '<p class="m3-line"><b>' + E(T.blanketH) + '</b></p><div class="m3-grid">' + tz('b') + '</div><div class="m3-row">' + K.main('Done', 'data-m3="camelx"') + '</div></div>';
  UI.appendChild(d); say(T.camel);
}
/* badges: worked out from what he has done (nothing extra saved), so they never go away */
const BADGES = [
  { id: 's1', icon: '🌱', name: 'First sound', ok: (c) => c.met >= 1 }, { id: 's10', icon: '📗', name: '10 sounds', ok: (c) => c.met >= 10 }, { id: 's50', icon: '📘', name: '50 sounds', ok: (c) => c.met >= 50 },
  { id: 's150', icon: '📚', name: '150 sounds', ok: (c) => c.met >= 150 }, { id: 's300', icon: '🎓', name: '300 sounds', ok: (c) => c.met >= 300 },
  { id: 'l100', icon: '✨', name: '100 light', ok: (c) => c.lt >= 100 }, { id: 'l500', icon: '🌟', name: '500 light', ok: (c) => c.lt >= 500 }, { id: 'l1000', icon: '☀️', name: '1,000 light', ok: (c) => c.lt >= 1000 },
  { id: 'camp', icon: '⛺', name: 'Camp builder', ok: (c) => c.built >= 5 },
].concat(['W1', 'W2', 'W3', 'W4', 'W5', 'W6'].map((w) => ({ id: w, icon: '🏆', name: (worldObj(w) || {}).name || w, ok: () => wDone(w) })));
function badgeCount() { return { met: Object.keys(D.items).filter((i) => LE.met(S.p, i)).length, lt: S.p.lt || 0, built: String(S.p.cb || '').split('').reduce((a, n) => a + (+n || 0), 0) }; }
function badgesHave() { const c = badgeCount(); return BADGES.filter((b) => b.ok(c)).map((b) => b.id); }
const heOf = (it) => it.kind === 'order' ? it.tiles[0] + ' …' : it.he || it.name;
function scrollScreen() {
  const have = badgesHave(), seen = {}; let any = 0;
  const worlds = D.worlds.map((w) => { const ids = []; w.levels.forEach((l) => l.items.forEach((i) => { if (!seen[i] && D.items[i] && LE.met(S.p, i)) { seen[i] = 1; ids.push(i); } })); any += ids.length; if (!ids.length) return '';
    return '<p class="m3-line"><b>' + E(w.name) + '</b> · ' + ids.length + '</p><div class="m3-row m3-scroll">' + ids.map((i) => K.pill((LE.strength(S.p, i) | 0) >= 4 ? 'rank' : 'prog', heOf(D.items[i]))).join('') + '</div>'; }).join('');
  const zu = cropUrl('dash-zeidy', [512, 0, 512, 512]);
  screen('<div class="m3-scr m3-top">' + K.back('data-m3="back"', 'tl', K.young(S.grade)) + '<div class="m3-card m3-wide m3-scrollcard">' + (zu ? '<img class="m3-zeidy" src="' + zu + '" alt="Zeidy Shlomo waves">' : '') +
    '<p class="m3-line">' + E(any ? T.scroll : T.scrollNone) + '</p><p class="m3-line"><b>' + E(T.badges) + '</b></p><div class="m3-row">' +
    BADGES.map((b) => K.pill(have.indexOf(b.id) >= 0 ? 'now' : 'lock', (have.indexOf(b.id) >= 0 ? b.icon : '🔒') + ' ' + b.name)).join('') + '</div>' + (any ? '<p class="m3-line">' + E(T.scrollKey) + '</p>' + worlds : '') + '</div>' + toolsHtml() + '</div>', 'scroll');
  UI.querySelectorAll('.m3-scroll .tlk-pill').forEach((p) => { if (/[֐-׿]/.test(p.textContent)) { p.classList.add('he'); p.dir = 'rtl'; } });
  say(any ? T.scroll : T.scrollNone);
}

/* ---------------- the loop ---------------- */
let last = performance.now(), fpsAcc = 0, fpsN = 0, lowT = 0, highT = 0; const TEST = { fixed: false, steps: 1, auto: null, autoPlan: '', moment: '', finale: false };
function frame(now) {
  requestAnimationFrame(frame); let rdt = Math.min(0.05, (now - last) / 1000); last = now; if (TEST.fixed) rdt = 1 / 60;
  if (CAMP) { if (CAMP.ok) for (let k = 0; k < (TEST.fixed ? TEST.steps : 1); k++) CAMP.c.update(rdt, k < (TEST.fixed ? TEST.steps : 1) - 1); return; }   /* his camp draws itself */
  fpsAcc += (now - (frame.p || now)) / 1000; frame.p = now; fpsN++;
  if (fpsAcc > 1) { V.fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0;
    if (!TEST.fixed) { if (V.fps < 45) { if (++lowT > 1) { lowT = 0; if (V.scale > 0.8) { V.scale = Math.max(0.75, V.scale - 0.15); resize(); } else if (V.q > 0) setQuality(V.q - 1); } } else lowT = 0;
      if (V.fps > 58 && V.q < 2) { if (++highT > 6) { highT = 0; setQuality(V.q + 1); } } else highT = 0; } }
  if (R.slowT > 0) { R.slowT -= rdt; R.timeScale = lerp(R.timeScale, 0.3, 1 - Math.exp(-rdt * 10)); } else R.timeScale = lerp(R.timeScale, 1, 1 - Math.exp(-rdt * 4));
  if (RC && R.on && RC.stormOn && R.mode === 'run') { if (R.storm >= 0.6 && !RC.sw) { RC.sw = 1; banner('😱 ' + T.stormClose, 1); say(T.stormClose); AU.rumble(); hud(); } else if (R.storm < 0.4 && RC.sw) { RC.sw = 0; pop('😅 ' + T.stormBack); hud(); } }   /* the storm: oh no, and phew */
  const dt = rdt * R.timeScale, n = TEST.steps;
  for (let k = 0; k < n; k++) { autopilot(); update(dt); runTick(dt); }
  draw(dt * n, rdt * n); composer.render(rdt);
  if (CK.on) ckFrame(scene, camera, renderer, R.walls, P, DH);
}
const lerp = (a, b, t) => a + (b - a) * t;
/* the run's own clock: the storm, quick reads, slow motion on a big streak */
function runTick(dt) {
  if (!RC || RC.ended || R.paused || R.mode !== 'run') { if (R.mode !== 'run') AU.windOff(); return; }
  if (R.night > 0.5 && Math.random() < dt * 0.8) AU.cricket();
  if (RC.stormOn && RC.n > 0 && RC.phase !== T.gold && RC.phase !== T.boss && !R.ended && !RC.arriving && !(RC.esc && RC.esc.kind !== 'storm')) { R.storm = Math.min(1, R.storm + dt * (RC.esc ? 0.05 : 0.035)); if (R.storm >= 1) stormHit(); const sk = Math.round(R.storm * 5); if (sk !== RC.sk) { RC.sk = sk; hud(); } }
  AU.wind(RC.stormOn ? R.storm : 0.1);
  if (COLLAPSE.on) { const want = P.z + (P.fall > 0 ? 6 : 2.6); COLLAPSE.z = want > COLLAPSE.z ? want : Math.max(want, COLLAPSE.z - dt * 18); if (Math.random() < dt * 2.5) { AU.creak(); if (Math.random() < 0.4) AU.thud(); } if (!S.reduce && Math.random() < dt * 3) shake(0.12); }
  const w = curWall(); if (w && w.G && !w.quick && !RC.focus) { const dist = P.z - (w.z + WT / 2), r = w.doors.find((d) => d.right); if (dist > 28 && dist < 34 && r && P.lane === r.lane && w.part === 0) w.quick = 1; }
  if (RC.combo && RC.combo % 5 === 0 && RC.slowAt !== RC.combo && !S.reduce && !RC.focus) { RC.slowAt = RC.combo; R.slowT = 0.9; }
}
/* the self-playing boy (tests and the preview only): R = right door, W = a wrong door first */
function autopilot() {
  if (!TEST.auto || !R.on || R.paused || P.fall > 0) { if (TEST.auto && R.paused) { const h = document.getElementById('howto'); if (h) { h.remove(); R.paused = false; } } return; }
  const w = curWall(); let want = null;
  if (w && w.z > P.z - 40) { const G = w.G, idx = G ? RC && RC.n : 0, plan = TEST.autoPlan[idx] || 'R', r = w.doors.find((d) => d.right);
    if (plan === 'W' && !G.answered) { const o = w.doors.find((d) => !d.right); want = o ? o.lane : r.lane; } else want = r ? r.lane : 1; if (R.wait) steer(0); }
  else { const c = R.chests.find((q) => !q.done && q.z < P.z && q.z > P.z - 30 && q.c.right); if (c) want = c.lane; else { const o = R.orbs.find((q) => !q.got && q.z < P.z - 3 && q.z > P.z - 26); if (o) want = o.x < -LANE / 2 ? 0 : o.x > LANE / 2 ? 2 : 1; } }
  const near = (l) => R.rocks.some((q) => !q.hit && !q.cross && q.z < P.z - 1 && q.z > P.z - 12 && laneOf3(q.x) === l);   /* the test boy steers around the dangers too */
  if (near(want == null ? P.lane : want)) { const f = [1, 0, 2].find((l) => !near(l)); if (f != null) want = f; }
  if (want != null && P.lock < 0) { if (want < P.lane) steer(-1); else if (want > P.lane) steer(1); }
}
const laneOf3 = (x) => (x < -1.3 ? 0 : x > 1.3 ? 2 : 1);
addEventListener('resize', () => { if (renderer) resize(); });

/* ---------------- for the tests and the preview (made-up boys only) ---------------- */
window.MD3 = { S, R, P, T, V, get RC() { return RC; }, D, LE, title, worlds, levels, startLevel, startFix, startDaily, startPlace, meetNext: () => S.meetNext && S.meetNext(),
  auto(on, plan) { TEST.auto = on; TEST.autoPlan = plan || ''; }, fixed(on, steps) { TEST.fixed = !!on; TEST.steps = steps || 1; }, quality: (q) => setQuality(q),
  check(on) { CK.on = !!on; CK.reset(); CK.now = () => R.t; }, ckReport,
  ride() { R.ride = true; if (RC) { RC.combo = 4; hud(); } }, storm(v) { R.storm = v; }, escape() { if (RC) { RC.n = Math.max(RC.n, Math.floor(RC.total * 0.45)); RC.total = Math.max(RC.total, 8); } },
  moment(k) { TEST.moment = k || ''; }, finale() { TEST.finale = true; if (RC && !RC.arriving) { RC.src.next = () => null; finishRun(); } },
  camp: () => openCamp(), scroll: () => scrollScreen(), camelCard: () => camelCard(), badges: () => badgesHave(), get CAMP() { return CAMP && CAMP.ok ? CAMP.c : null; }, campCode: () => S.p.cb || '', lightLeft,
  wall: () => curWall(), log: LOG, lowres(on) { V.scale = on ? 0.3 : Math.min(window.devicePixelRatio || 1, 1.25); resize(); }, screen: () => S.screen, cam: () => [camera.position.x, camera.position.y, camera.position.z].map((v) => +v.toFixed(1)), info: () => JSON.stringify(renderer.info.render) };
