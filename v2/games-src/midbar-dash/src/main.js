// MIDBAR DASH 3D (HoS 2026-12-01: "the 3D game is a different world ... sink all of our focus into the 3D games").
// The real Kriah learning engine (learn.js and data.js, copied unchanged from web/games/midbar-dash/) drives a real-time 3D runner.
// Runs in the app's sealed frame (sandbox: scripts only): it talks to the app only by postMessage (init, save, ev, pics, clips, say, close).
// Every button and piece of information on a screen is the app's button kit (kit.js = src/UiKit.html, window.TLK).
// No line written or spoken to the boy is longer than 12 words (T below; tests/lib/midbar3d.js checks it).
import * as THREE from 'three';
import { initScene, resize, setQuality, setWorld, realTextures, V, renderer, composer, THEMES, LANE, rnd, COLLAPSE, theme } from './scene.js';
import { doorPx, P, R, steer, begin, titleMode, campView, hintRight, update, draw, makeWall, orbRibbon, rock, chests, arrive, setRunner, setFriends, curWall, shake, doorAt, WT } from './play.js';
import { AU } from './audio.js';
import { chaseStart, chaseGate, chaseEnd, slideStart, slideEnd, nightStart, nightEnd, finaleStart, herdStart, hawkStart, eventsInfo } from './moments.js';
import { artInit, ask, gotPic, whenAll, pics, joined, crop, cropUrl } from './art.js';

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
  blocked: 'Bonk! Not this door.', pickOne: 'Pick a door! Run left or right.', findRight: 'Find the right door to get through!', findGlow: 'Run to the glowing door: {d}', findGlow0: 'Run to the glowing door!', gotThrough: 'That’s it! Now you know it.',
  storm1: 'A sandstorm is behind you! Right doors push it back!', closing: 'The storm is closing in! Run for the camp!', stormHit: 'The storm caught you! Shake it off!', stormBlew: 'The storm blew away {n} light!',
  escape: 'The storm is surging! Read fast and RUN!', collapse: 'The bridge is falling! Read fast and RUN!', saved: 'You crossed! The bridge held!', escaped: 'You outran the storm! +3 light', escapeTry: 'Phew! Keep running!',
  chase: 'A boulder! Read fast and reach the cave!', chaseDone: 'Into the cave! The boulder crashed past!',
  slide: 'Dune slide! Read the flag. Pick the right slope!', slideDone: 'What a slide! You reached the bottom!', sandSlow: 'Soft sand! Climb back up.',
  leap: 'Waterfall leap! Land on the ledge that matches the sign!', leapDone: 'You crossed the falls!', splash: 'Splash! Swim out and climb back.',
  night: 'Night falls! Read by your lantern light.', nightDone: 'You made it through the dark!',
  gateOpen: 'The Great Gate opens!', lanternGot: 'You found Zeidy’s lantern!', jarsFull: 'The water jars are full!', allHome: 'Everyone is home! Zeidy is so proud.',
  herd: 'Look! Gazelles!', hawk: 'Follow the hawk to the light!',
  ride: 'Camel ride! Four right in a row!', rideMiss: 'The camel stops to rest. Read on!', chestRead: 'Grab the chest that says', chestRight: 'The right chest! +5 light', chestWrong: 'Empty! Look again next time.',
  quick: 'Quick read! +1', gold: 'Gold Rush!', boss: 'The Great Gate!', warm: 'Warm-up!', run: 'Here we go!',
  missionNew: 'Free {n} new sounds and reach the next camp!', missionGo: 'Run to the next camp! Stay ahead of the storm!', missionBoss: 'The Great Gate! Free {f}!',
  freedFriend: 'You freed {f}! He joins your caravan.', foundThing: 'You found {t}!', worldDone: 'World complete! The Great Gate is open.',
  lantern: 'Zeidy’s lantern', water: 'water for the camp', home: 'everyone home',
  fix: 'Fix-It Tent', fixGo: 'The Fix-It Tent. We practice the tricky ones, nice and slow.', fixDone: 'You fixed', fixMore: 'Some still need practice. Come back soon!', fixAsk: 'That was a hard one. The Fix-It Tent can help!',
  daily: 'Daily Gate', dailyGo: 'The Daily Gate! Every sound you know, mixed.',
  focusGo: 'Pick a door, then press Go.', firstGo: 'Pick a door! Press the arrow keys, or tap the door.', firstGoTouch: 'Pick a door! Swipe, or tap the door.', end: 'Great run! You reached the camp.', worlds: 'Pick a world. Each one is a new place.', levels: 'Pick a level. Stars show what you know.',
  soon: 'Coming soon', campTitle: 'My Camp', campCan: 'You have enough light! Build the next piece.', campMore: 'Read on! {n} more light builds the next piece.', campAll: 'Your camp is complete! Your friends love it.', campBuilt: 'Built! It will stand in your camp.', campEnd: 'You can build', locked: 'Opens at two stars', freedSound: 'You freed', record: 'New record!', notYet: 'Meet them all to earn a level star.',
};
const WORDS = K.WORDS || {};
const RUNNERS = ['yehuda', 'ari', 'mendel', 'tzvi'], NAMES = { yehuda: 'Yehuda', ari: 'Ari', mendel: 'Mendel', tzvi: 'Tzvi' };

/* ---------------- talking to the app ---------------- */
const parentOk = window.parent && window.parent !== window;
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
  add(text) { if (!S.sound || S.stand) return; if (this.q.length > 2) this.q.shift(); this.q.push(text); this.go(); },
  go() { if (this.busy) return; const x = this.q.shift(); if (!x) return; this.busy = true; const id = ++this.id; let done = false; const end = () => { if (done) return; done = true; this.busy = false; this.go(); };
    this.wait[id] = end; setTimeout(end, Math.min(9000, 1800 + x.length * 80)); post({ t: 'say', id, text: x }); },
  clear() { this.q = []; } };
const say = (t) => VQ.add(t);

/* ---------------- screens (DOM over the 3D scene; kit buttons only) ---------------- */
const UI = document.getElementById('ui'), STAGE = document.getElementById('stage');
const E = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const he = (t, cls) => '<span class="he' + (cls ? ' ' + cls : '') + '" dir="rtl">' + E(t) + '</span>';
function screen(html, name) { S.screen = name; UI.innerHTML = html; const m = UI.querySelector('.tlk-main'); if (m && S.acted && !S.touch) try { m.focus({ preventScroll: true }); } catch (e) { /* fine */ } }
const starTxt = (n) => (n >= 3 ? '3 stars' : n === 2 ? '2 stars' : n === 1 ? '1 star' : 'No stars yet');
const worldOf = (lid) => { const l = D.level(lid); return l ? l.world : 'W1'; };
const worldObj = (wid) => D.worlds.filter((w) => w.id === wid)[0];
const playable = (lid) => S.test || !!D.clipsReady[worldOf(lid)];
function toolsHtml(run) { return '<div id="tools">' + K.tool(S.sound ? '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7.5h3l4-3.5v12l-4-3.5H3z" fill="currentColor"/><path d="M13 7a4 4 0 0 1 0 6M15.5 4.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' : '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7.5h3l4-3.5v12l-4-3.5H3z" fill="currentColor"/><path d="M13 7.5l5 5M18 7.5l-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>', S.sound ? 'Sound off' : 'Sound on', 'data-m3="snd"') + '</div>'; }
function toolsDraw() { const t = document.getElementById('tools'); if (t) t.outerHTML = toolsHtml(); }
function friends() { const me = S.p.r0 || S.rn || 'ari'; return RUNNERS.filter((id) => id !== me); }
const wDone = (wid) => (S.p.wc || '').indexOf(wid) >= 0;
function freed() { return friends().filter((id, i) => wDone('W' + (i + 1))); }
function rescueOf(wid) { const i = +String(wid).slice(1) - 1, f = friends(); return i < 3 ? { who: f[i], name: NAMES[f[i]] } : wid === 'W4' ? { thing: T.lantern } : wid === 'W5' ? { thing: T.water } : { thing: T.home }; }
const CHEER = {};
/* the cheer is move 10 of the boy's Order 9 action sheet (REV5, DASH-GDIR-1-FIX: the old dash-moves drawings broke art rule f); no old drawing as a fallback */
function cheerImg(id) { if (CHEER[id]) return CHEER[id]; const j = joined('dash-act-' + id), fw = j && j.width / 16, c = j && crop('dash-act-' + id, [9 * fw, 0, fw, j.height], 0); if (!c) return ''; try { return (CHEER[id] = c.toDataURL('image/png')); } catch (e) { return ''; } }
const lightLeft = () => Math.max(0, (S.p.lt || 0) - (S.p.ls || 0));
/* MY CAMP (2.0, HoS 2026-12-15: "upgrades ... purpose"): the light he earns by reading builds his own camp, one piece at a time.
   Each piece he builds stands in the camp he runs into at the end of every run (scene.js buildCamp). Prices climb; nothing is ever lost. */
const CAMP = [
  { id: 'a', name: 'A cooking fire', cost: 10, set: 'camp', i: 3, x: 0.4, dz: -9, h: 0.6 },
  { id: 'b', name: 'Water jars', cost: 20, set: 'camp', i: 0, x: -2.6, dz: -7, h: 0.9 },
  { id: 'c', name: 'A basket of dates', cost: 30, set: 'camp', i: 1, x: 2.6, dz: -6.5, h: 0.45 },
  { id: 'd', name: 'Rolled rugs', cost: 45, set: 'camp', i: 2, x: -1.8, dz: -11.5, h: 0.55 },
  { id: 'e', name: 'A crate of fruit', cost: 60, set: 'camp', i: 4, x: 2.2, dz: -11.5, h: 0.55 },
  { id: 'f', name: "Zeidy's stool", cost: 80, set: 'camp', i: 5, x: 3.4, dz: -8.6, h: 0.5 },
  { id: 'g', name: 'A big tent', cost: 110, set: 'oasis', i: 2, x: 7.5, dz: -9, h: 3.2, flip: 1 },
  { id: 'h', name: 'A date palm', cost: 150, set: 'oasis', i: 0, x: -5.8, dz: -2, h: 7.5 },
  { id: 'i', name: 'Green bushes', cost: 190, set: 'oasis', i: 5, x: -4.2, dz: -14, h: 0.6 },
  { id: 'j', name: 'A second palm', cost: 240, set: 'oasis', i: 0, x: 6.2, dz: -4, h: 7.0, flip: 1 },
  { id: 'k', name: 'A tent for your friends', cost: 300, set: 'oasis', i: 2, x: -11, dz: -16, h: 3.2, flip: 1 },
  { id: 'l', name: 'A little palm', cost: 370, set: 'oasis', i: 1, x: -9, dz: -11, h: 4.2 }];
const campHas = (c) => (S.p.cb || '').indexOf(c.id) >= 0;
function campBuilt() { return CAMP.filter(campHas); }
function campNext() { return CAMP.find((c) => !campHas(c)) || null; }
function campPic(c) { const s = D.props[c.set][c.i]; return cropUrl(s.pic, s.box); }
function myCamp(justBuilt) {
  const nx = campNext(), left = lightLeft(), n = campBuilt().length;
  /* 2.0: his camp stands in 3D behind the card (the oasis), the new piece bursts with light */
  const show = () => campView(D, campBuilt(), nx, justBuilt ? CAMP.find((c) => c.id === justBuilt) : null);
  if (S.world !== 'W1') goWorld('W1').then(() => { if (S.screen === 'camp') show(); }); else show();
  const tiles = CAMP.map((c) => { const has = campHas(c), isNext = nx && c.id === nx.id, img = campPic(c);
    return '<div class="tlk tlk-tile m3-campt' + (has ? ' m3-has' : isNext ? '' : ' m3-lost') + (justBuilt === c.id ? ' m3-new' : '') + '">' + (img ? '<img alt="" src="' + img + '">' : '') + '<b>' + E(c.name) + '</b>' +
      (has ? K.pill('now', 'Built') : K.pill(isNext ? 'rank' : 'lock', '' + c.cost)) + '</div>'; }).join('');
  const line = !nx ? T.campAll : left >= nx.cost ? T.campCan : T.campMore.replace('{n}', nx.cost - left);
  screen('<div class="m3-scr m3-top m3-campv">' + K.back('data-m3="back"', 'tl', K.young(S.grade)) + '<div class="m3-card m3-wide"><h2 class="m3-h">' + E(T.campTitle) + '</h2><p class="m3-line">' + E(line) + '</p>' +
    '<div class="m3-row">' + K.pill('rank', '' + left + ' light to spend') + K.pill('prog', n + ' of ' + CAMP.length + ' built') + '</div><div class="m3-camp">' + tiles + '</div>' +
    '<div class="m3-row">' + (nx && left >= nx.cost ? K.main('Build: ' + nx.name, 'data-m3="build"') : K.main('Play', 'data-m3="play"')) + '</div></div>' + toolsHtml() + '</div>', 'camp');
  say(justBuilt ? T.campBuilt : line);
}
function campBuild() { const nx = campNext(); if (!nx || lightLeft() < nx.cost) return myCamp(); S.p.ls = (S.p.ls || 0) + nx.cost; S.p.cb = (S.p.cb || '') + nx.id; save(); AU.fanfare(); LOG.push({ k: 'build', id: nx.id }); myCamp(nx.id); }

/* ---------------- boot ---------------- */
const TEXPICS = ['game-tex-sandstone', 'game-tex-planks', 'game-tex-water', 'game-tex-canyon', 'game-tex-sand', 'game-tex-rope'];   /* RULES 17: real textures from the library */
function basicPics(rn) { return TEXPICS.concat(['dash-treasure', 'dash-props-camp', 'dash-props-oasis', 'dash-gazelle-run', 'dash-hawk-fly', 'dash-plaques', 'dash-door-rooms', 'dash-camel-run', 'dash-ride-' + rn, 'dash-zeidy', 'dash-stars'].concat(RUNNERS.map((id) => 'dash-run-' + id), RUNNERS.map((id) => 'dash-moves-' + id), RUNNERS.map((id) => 'dash-run16-' + id), RUNNERS.map((id) => 'dash-act-' + id), ['dash-turn-' + rn])); }   /* every boy's act sheet: his title card and his cheer at the Great Gate (REV5) */
function worldPics(wid) { const th = THEMES[wid], keys = { dunes: ['oasis'], springs: ['bridge', 'oasis'], camp: ['camp', 'oasis'] }[th.props] || [th.props], out = [th.sky, th.far, th.mid, th.dunes, th.path, 'dash-open-' + wid.toLowerCase()];
  keys.forEach((k) => (D.props[k] || []).forEach((p) => out.push(p.pic))); if (th.lanterns) out.push('dash-props-bridge');   /* World 6's lantern posts */ D.props.oasis.slice(0, 3).forEach((p) => out.push(p.pic)); D.props.camp.slice(0, 2).forEach((p) => out.push(p.pic)); if (+wid.slice(1) <= 3) out.push('dash-great-gate-' + wid.slice(1));
  return out.filter((x, i, a) => x && a.indexOf(x) === i && D.art[x]); }
async function boot() {
  if (S.reduce) document.body.classList.add('m3-calm');
  try { initScene(STAGE); } catch (e) { UI.innerHTML = '<div class="m3-scr"><div class="m3-card"><p class="m3-line">This computer cannot show the 3D game.</p>' + K.main(WORDS.close || 'Close', 'data-m3="close"') + '</div></div>'; post({ t: 'fail', why: 'webgl' }); return; }
  AU.mute(!S.sound); S.rn = S.p.rn || 'ari'; R.reduce = S.reduce;
  post({ t: 'clips', names: AU.want() });   /* the recorded music and sounds from the shared library (art/sounds) */
  const lid = LE.current(S.p), wid = worldOf(lid);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 64px MD3Heb', 'בָּ'), document.fonts.load('700 64px Andika', 'ag'), document.fonts.load('400 20px Andika', 'ag'), document.fonts.ready]).catch(() => {}) : Promise.resolve();
  await Promise.all([fonts, S.stand ? null : whenAll(basicPics(S.rn).concat(worldPics(wid)), 6000)]);
  realTextures();
  await goWorld(wid); setRunner(S.rn, D); setFriends(freed());
  resize(); document.body.classList.add('ready'); requestAnimationFrame(frame); title();
  post({ t: 'ready', w: wid, lv: lid, stars: LE.stars(S.p, lid), soon: !playable(lid) });
}
async function goWorld(wid) { if (S.world === wid) return; if (!S.stand) await whenAll(worldPics(wid), 6000); setWorld(wid, D); S.world = wid; }

/* ---------------- title, worlds, levels ---------------- */
function title() {
  stopRun(); titleMode(); const lid = LE.current(S.p), ok = playable(lid), lv = D.level(lid), w = worldObj(lv.world);
  const lost = S.p.r0 ? friends().filter((id) => freed().indexOf(id) < 0) : [];
  const tiles = RUNNERS.map((id) => { const on = id === S.rn, lk = lost.indexOf(id) >= 0, img = cheerImg(id);
    return lk ? '<button type="button" class="tlk tlk-tile m3-lost" disabled aria-disabled="true">' + (img ? '<img alt="" src="' + img + '">' : '') + '<b>' + NAMES[id] + '</b>' + K.pill('lock', 'Lost') + '</button>'
      : '<button type="button" class="tlk tlk-tile' + (on ? ' m3-pick' : '') + '" data-m3="rn" data-id="' + id + '" aria-pressed="' + on + '">' + (img ? '<img alt="" src="' + img + '">' : '') + '<b>' + NAMES[id] + '</b>' + (on ? K.pill('now', 'Picked') : '') + '</button>'; }).join('');
  const fi = LE.fixInfo(S.p), di = LE.dayInfo(S.p, Date.now());
  screen('<div class="m3-scr m3-title"><h1 class="m3-logo" data-t="Midbar Dash">Midbar Dash</h1><div class="m3-card">' +
    '<p class="m3-line">' + E(S.focus ? T.titleCalm : T.title) + '</p><div class="m3-runners">' + tiles + '</div>' +
    '<div class="m3-row">' + K.pill('subj', w.name + ' · ' + lv.title) + K.pill('rank', starTxt(LE.stars(S.p, lid))) + K.pill('rank', '' + (S.p.lt || 0) + ' light') + (S.focus ? K.pill('now', 'Calm run is on') : '') + (ok ? '' : K.pill('lock', T.soon)) + '</div>' +
    '<div class="m3-row">' + (ok ? K.main('Play', 'data-m3="play"') : '') + K.quiet('Worlds', 'data-m3="worlds"') + K.quiet('My Camp · ' + campBuilt().length + '/' + CAMP.length, 'data-m3="camp"') +
    (fi.n && ok ? K.quiet(T.fix + ' · ' + fi.n, 'data-m3="fix"') : '') + (di.ready && ok ? K.quiet((di.done ? '' : '') + T.daily + (di.streak ? ' · ' + di.streak + (di.streak === 1 ? ' day' : ' days') : ''), 'data-m3="daily"') : '') +
    (S.staffFocus ? '' : K.quiet(S.focus ? 'Regular run' : 'Calm run', 'data-m3="calm"')) + '</div></div>' + toolsHtml() + '</div>', 'title');
  say(S.focus ? T.titleCalm : T.title);
}
/* THE MISSION of each world (2.0): who or what he is saving there, said in a few words, and its skill */
const WICON = {};   /* no emoji badges (MISTAKES 10): a world shows its picture or nothing */
function missionOf(wid) { const r = rescueOf(wid), done = wDone(wid);
  if (r.who) return { text: done ? r.name + ' is free!' : 'Free ' + r.name + '!', pic: cheerImg(r.who), done };
  const t = { W4: ['Find Zeidy’s lantern!', 'You found the lantern!'], W5: ['Bring water to the camp!', 'The camp has water!'], W6: ['Bring everyone home!', 'Everyone is home!'] }[wid] || ['', ''];
  return { text: t[done ? 1 : 0], icon: WICON[wid] || '', done }; }
const skillLine = (w) => String(w.goal || '').split(/(?<=[.!?])\s/)[0];
function worlds(again) {
  if (!again && !S.stand) { const ops = D.worlds.map((w) => 'dash-open-' + w.id.toLowerCase()).filter((b) => D.art[b]); if (!ops.every((b) => pics(b))) whenAll(ops, 8000).then(() => { if (S.screen === 'worlds') worlds(true); }); }
  const now = D.worlds.find((w) => LE.open(S.p, w.levels[0].id) && playable(w.levels[0].id) && !wDone(w.id));
  const tiles = D.worlds.map((w) => { const L = w.levels, done = L.filter((l) => LE.done(S.p, l.id)).length, open = LE.open(S.p, L[0].id), ok = playable(L[0].id), u = cropUrl('dash-open-' + w.id.toLowerCase(), [0, 0, 1920, 1080]), m = missionOf(w.id), isNow = now && now.id === w.id;
    const badge = m.pic ? '<img class="m3-wbadge" src="' + m.pic + '" alt="">' : m.icon ? '<span class="m3-wbadge m3-wicon" aria-hidden="true">' + m.icon + '</span>' : '';
    return '<button type="button" class="tlk tlk-tile m3-wt' + (isNow ? ' m3-now' : '') + (m.done ? ' m3-wdone' : '') + '"' + (open && ok ? ' data-m3="world" data-id="' + w.id + '"' : ' disabled aria-disabled="true"') + '><i class="m3-wpic"' + (u ? ' style="background-image:url(' + u + ')"' : '') + '>' + badge + '</i><b>' + E(w.name) + '</b>' +
      '<span class="m3-mis">' + (m.done ? '' : '') + E(m.text) + '</span><span class="m3-goal">' + E(skillLine(w)) + '</span><span class="m3-row">' +
      (!ok ? K.pill('lock', T.soon) : !open ? K.pill('lock', 'Locked') : m.done ? K.pill('rank', 'Complete') : K.pill(isNow ? 'now' : 'prog', (isNow ? '▶ ' : '') + done + ' of ' + L.length + ' done')) + '</span></button>'; }).join('');
  if (!again && now) say('Your mission: ' + missionOf(now.id).text.replace('!', '') + '. ' + skillLine(now));
  screen('<div class="m3-scr m3-top">' + K.back('data-m3="back"', 'tl', K.young(S.grade)) + '<div class="m3-card m3-wide"><p class="m3-line">' + E(T.worlds) + '</p><div class="m3-row">' + K.pill('rank', '' + (S.p.lt || 0) + ' light') + '</div><div class="m3-grid">' + tiles + '</div></div>' + toolsHtml() + '</div>', 'worlds');
}
function levels(wid) {
  const w = worldObj(wid), tiles = w.levels.map((lv) => { const open = LE.open(S.p, lv.id) && playable(lv.id), st = LE.stars(S.p, lv.id);
    return '<button type="button" class="tlk tlk-tile"' + (open ? ' data-m3="lv" data-id="' + lv.id + '"' : ' disabled aria-disabled="true"') + '><b>' + E(lv.title) + '</b><span class="m3-row">' + (open ? K.pill('rank', starTxt(st)) : K.pill('lock', T.locked)) + (lv.boss ? K.pill('now', 'Great Gate') : '') + '</span></button>'; }).join('');
  screen('<div class="m3-scr m3-top">' + K.back('data-m3="worlds"', 'tl', K.young(S.grade)) + '<div class="m3-card m3-wide"><p class="m3-line"><b>' + E(w.name) + '</b></p><p class="m3-mis m3-line">' + (missionOf(wid).done ? '' : '') + E(missionOf(wid).text) + ' <span class="m3-goal">' + E(skillLine(w)) + '</span></p><p class="m3-line">' + E(T.levels) + '</p><div class="m3-grid">' + tiles + '</div></div>' + toolsHtml() + '</div>', 'levels');
}

/* ---------------- the story, and meeting new sounds ---------------- */
function storyScreen(w, go) { const zu = cropUrl('dash-zeidy', [512, 0, 512, 512]), r = rescueOf(w.id), lines = w.story.map((l) => String(l).replace('{f}', r.name || '')), op = cropUrl('dash-open-' + w.id.toLowerCase(), [0, 0, 1920, 1080]);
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
function promptOf(G) { const p = G.prompt || {}; if (p.he) return { he: p.he }; if (p.always) return { text: p.text }; const t = needClip(G); return { text: t || 'Listen!' }; }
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
  const lid = o.lid, wid = worldOf(lid), lv = D.level(lid);
  screen('<div class="m3-scr"><div class="m3-card"><p class="m3-line">Getting the path ready…</p></div></div>', 'loading');
  const fr = o.place ? [] : freed(); if (!S.stand) await whenAll(['dash-ride-' + S.rn, 'dash-run16-' + S.rn, 'dash-turn-' + S.rn, 'dash-act-' + S.rn].concat(fr.map((id) => 'dash-run16-' + id), fr.map((id) => 'dash-act-' + id)), 4000);
  await goWorld(wid); setRunner(S.rn, D); setFriends(fr);
  const focus = S.focus && !o.place, stormOn = !focus && !o.place && !o.fix;
  RC = { o, src: o.place || o.run, lid, wid, n: 0, total: o.run ? o.run.plan.queue.length : 14, pts: 0, combo: 0, best: 0, phase: '', learned: [], missed: [], seals: 0, okN: 0, esc: null, escDone: false, chestDue: false, ended: false,
    place: !!o.place, fix: !!o.fix, daily: !!o.daily, focus, stormOn, boss: !!(lv && lv.boss), seenKind: {}, cur: null, lastLane: -1, quick: 0 };
  begin({ focus, reduce: S.reduce, hooks: HOOKS, base: o.fix ? 9 : 13.5 }); R.paused = true; R.storm = stormOn ? 0.12 : 0; RC.passed = !!(lid && LE.done(S.p, lid)); R.stormLook = R.storm;
  AU.play(wid, focus); AU.gold = false; AU.sfx('game-jingle-start', 0.5);
  const go = () => { R.paused = false; screen(hudHtml(), 'run'); hud(); const m = mission(); if (m) { banner(m); say(m); } nextGate(52); };
  RC.met = o.run && !o.fix ? o.run.plan.meet.slice() : []; RC.wrongAll = [];   /* 2.0: "Today you freed" = only what he read right, with no miss this run */
  if (o.run && o.run.plan.meet.length) { meet(o.run.plan.meet, go); } else go();
}
/* THE BIG MOMENT of a level: each world its own, rotating with the storm escape (design doc section 4) */
const MOMENT = { W1: 'storm', W2: 'chase', W3: 'collapse', W4: 'slide', W5: 'leap', W6: 'night' }, NEED = { chase: 4 }, STYLE = { slide: 'flags', leap: 'ledges' };
const GAPS = { leap: 46, slide: 40 }, BANNER = { storm: ['', 'escape', 'escaped'], collapse: ['', 'collapse', 'saved'], chase: ['', 'chase', 'chaseDone'], slide: ['', 'slide', 'slideDone'], leap: ['', 'leap', 'leapDone'], night: ['', 'night', 'nightDone'] };
function momentKind() { if (TEST.moment) return TEST.moment; const w = worldObj(RC.wid), i = w ? w.levels.findIndex((l) => l.id === RC.lid) : 0, sig = MOMENT[RC.wid] || 'storm';
  return sig === 'collapse' && !theme.bridge ? 'storm' : sig !== 'storm' && i % 3 === 2 ? 'storm' : sig; }
function momentStart(x) {
  const kind = momentKind(), b = BANNER[kind]; RC.esc = { kind, done: 0, ok: 0, need: NEED[kind] || 3, br: kind === 'collapse' }; RC.pend = x; LOG.push({ k: 'moment', kind, ev: 'start' });
  if (kind === 'storm' || kind === 'collapse' || kind === 'chase') { R.boost = 0.22; shake(0.4); AU.rumble(); }
  if (kind === 'collapse') { COLLAPSE.on = true; COLLAPSE.z = P.z + 6; } else if (kind === 'storm') R.storm = Math.max(R.storm, 0.62);
  else if (kind === 'chase') chaseStart(); else if (kind === 'slide') slideStart(); else if (kind === 'night') nightStart(); else if (kind === 'leap') R.boost = 0;
  banner(T[b[1]], 1); say(T[b[1]]); hud(); return nextGate(kind === 'leap' ? 52 : 60);
}
function momentEnd(es) {
  const b = BANNER[es.kind], good = es.ok >= es.need - 1, fin = () => { LOG.push({ k: 'moment', kind: es.kind, ev: 'end', ok: es.ok }); if (!RC) return; if (good) { RC.pts += 3; hud(); banner(T[b[2]], 1); AU.fanfare(); } else pop(T.escapeTry); };
  R.boost = 0; COLLAPSE.on = false; if (es.kind === 'storm' && good) R.storm = 0.05;
  if (es.kind === 'slide') slideEnd(); if (es.kind === 'night') nightEnd();
  if (es.kind === 'chase') chaseEnd(fin); else fin();
}
function mission() { const o = RC.o; if (o.place || o.daily || o.fix) return ''; const lv = D.level(RC.lid), r = rescueOf(RC.wid), n = o.run ? o.run.plan.meet.length : 0;
  if (lv && lv.boss && !RC.focus) return r.who ? T.missionBoss.replace('{f}', r.name) : 'The Great Gate! Find ' + r.thing + '!'; return n ? T.missionNew.replace('{n}', n).replace('sounds', lv && lv.world === 'W1' ? (n === 1 ? 'letter' : 'letters') : n === 1 ? 'sound' : 'sounds') : T.missionGo; }
function stopRun() { if (RC) RC.ended = true; RC = null; AU.stop(); AU.windOff(); AU.loopsOff(); R.on = false; MSG.q = []; msgDrop(); }
/* the next gate: one wall (or a wall for each piece of a builder), set ahead of him on the path */
function nextGate(gap) {
  if (!RC || RC.ended) return; const x = RC.pend || RC.src.next(Date.now()); RC.pend = null;
  if (!x) return finishRun();
  if (x.reteach) { R.paused = true; say(T.reteach); return meet([x.reteach], () => { screen(hudHtml(), 'run'); hud(); R.paused = false; nextGate(40); }, 'Again'); }
  const G = x.gate, ph = G.phase === 'warm' ? T.warm : G.phase === 'gold' ? T.gold : G.phase === 'boss' ? T.boss : G.phase === 'daily' ? T.daily : G.phase === 'fix' ? T.fix : RC.place ? '' : 'Run';
  if (ph !== RC.phase) { RC.phase = ph; hud(); AU.boss(ph === T.boss); if (ph === T.gold || ph === T.boss) { const r = rescueOf(RC.wid); banner(ph === T.boss ? (r.who ? 'Free ' + r.name + '!' : T.boss) : ph, 1); AU.goldRush(); AU.gold = true; R.gold = 0.6; RC.pend = x; return nextGate(70); } }
  if (!RC.escDone && !RC.esc && ((RC.stormOn && ph === 'Run' && RC.total >= 8 && RC.n >= Math.floor(RC.total * 0.45) && !RC.daily) || (TEST.moment && RC.n >= 1 && !RC.place))) return momentStart(x);   /* THE BIG MOMENT */
  if (RC.n === 1 && RC.stormOn && !S.p.st1) { S.p.st1 = 1; tip(T.storm1); say(T.storm1); }
  RC.cur = G; const parts = G.parts || [{ choices: G.choices }], z0 = P.z - (gap || (RC.esc ? GAPS[RC.esc.kind] || 34 : 62)), gold = G.phase === 'gold' || G.phase === 'boss', boss = G.phase === 'boss';
  const great = boss && +RC.wid.slice(1) <= 3 ? +RC.wid.slice(1) : 0;
  const shuffle = !RC.esc && !RC.place && !RC.focus && !RC.fix && !G.glow && G.step >= 3 && !G.parts && G.choices.length === 3 && rnd() < 0.4;
  G.walls = parts.map((pt, k) => { const w = makeWall({ z: z0 - k * (RC.esc && RC.esc.kind === 'leap' ? 34 : 26), choices: pt.choices.map((c) => ({ id: c.id, he: c.he, label: c.label, icon: G.kind === 'rule' ? RULE_ICON[c.label] || '' : '', right: c.right })), prompt: pt.prompt || (k === 0 ? promptOf(G) : { text: 'Piece ' + (k + 1) }), glow: G.glow, gold, boss, great: k === 0 && !(RC.esc && STYLE[RC.esc.kind]) ? great : 0, shuffle,
    style: RC.esc ? STYLE[RC.esc.kind] : undefined, night: !!(RC.esc && RC.esc.kind === 'night') });
    w.G = G; w.part = k; w.magnet = !!G.magnet; return w; });
  if (G.parts) G.walls.forEach((w, k) => { if (k && !parts[k].prompt) w.spec.prompt = promptOf(G); });
  /* he has not moved since the last gate: a rock lands in his lane, so standing still never pays */
  if (!RC.focus && !RC.fix && !RC.place && RC.n >= 1 && P.lane === RC.lastLane && z0 + 24 < P.z - 8) rock(z0 + 24, P.lane);
  RC.lastLane = P.lane; G.built = '';
  const kk = D.items[G.item] && D.items[G.item].kind === 'order' ? 'order' : G.kind, first = !RC.seenKind[kk]; RC.seenKind[kk] = 1;
  const line = (kk === 'hear' || kk === 'look') && needClip(G) ? T.hearW : T[kk]; tip(line); if (first || RC.focus) say(line);
  if (G.prompt && G.prompt.clip) AU.clip(G.prompt.clip);
  hud();
}
/* the HOOKS: what each door means (play.js calls these) */
const LOG = [];   /* what happened, for the tests */
const SIDE = ['Left', 'Middle', 'Right'];
/* a picture for each "Which group?" door (the lesson's own words stay under it, and the guide reads them) */
const RULE_ICON = {};   /* no emoji on the doors (MISTAKES 10): the door shows its words, the guide reads them */
function sayDoors(w) { say('Which group? ' + w.doors.slice().sort((a, b) => a.lane - b.lane).map((d) => SIDE[d.lane] + ' door: ' + d.c.label + '.').join(' ')); }
const HOOKS = {
  near(w) { if (w.part === 0) findShow(w.G);
    /* "Which group?" doors carry English rules a weak reader may not read: the guide reads each door, left to right */
    if (w.part === 0 && w.G.kind === 'rule') sayDoors(w); },
  wait(kind) { const d = document.createElement('div'); d.id = 'go'; d.innerHTML = K.main('Go', 'data-m3="go"'); if (!document.getElementById('go')) UI.appendChild(d); const line = kind === 'first' ? (S.touch ? T.firstGoTouch : T.firstGo) : T.focusGo; tip(line); if (kind === 'first') say(line); },
  go() { const g = document.getElementById('go'); if (g) g.remove(); },
  right(w, d) { const G = w.G; if (!RC) return; G.built = (G.built || '') + (G.parts ? (G.built && D.items[G.item].kind === 'order' ? ' ' : '') + String(d.c.he || '').replace('◌', '') : '');
    if (G.parts && G.kind !== 'rule') builtShow(G.built);
    if (G.parts && w.part < G.walls.length - 1) { AU.chime();
      /* the double sort gate: through the first wall, the second word comes up */
      if (G.kind === 'rule') { const nx = G.walls[w.part + 1]; findShow({ kind: 'rule', prompt: nx.spec.prompt }); sayDoors(nx); } return; }
    if (G.answered) { LOG.push({ k: 'through', item: G.item }); AU.chime(); pop(T.gotThrough); RC.lastMiss = true; tip(''); findHide(); afterGate(true, true); return; }
    answer(G, true, w.helped, d.c.id, w); },
  wrong(w, d) { const G = w.G; if (!RC) return; RC.combo = 0; if (R.ride) { R.ride = false; pop(T.rideMiss); }
    if (RC.stormOn) R.storm = Math.min(0.97, R.storm + 0.3);
    if (!G.answered) answer(G, false, false, d.c.id, w); else { pop(T.blocked); if (RC.stormOn) R.storm = Math.min(0.97, R.storm + 0.08); }
    if (w.style === 'ledges') pop(T.splash); else if (w.style === 'flags') pop(T.sandSlow);
    const rd = hintRight(w), nm = rd && rd.c ? (rd.c.label || '') : ''; tip(nm ? T.findGlow.replace('{d}', nm) : T.findGlow0); hud(); },
  bump(w, d) { if (w.style === 'ledges') { pop(T.splash); return; } if (!d) { tip(T.pickOne); pop(T.pickOne); say(T.pickOne); } else pop(T.blocked); },
  up(w) { if (w && w.tried) LOG.push({ k: 'shut', item: w.G && w.G.item, shut: !!w.tried.shut, cleared: w.cleared }); },
  orb() { if (!RC) return; RC.pts++; hud(); },
  rock(k) { if (!RC) return; if (k === 'jump' || k === 'smash') { RC.pts += k === 'smash' ? 1 : 2; hud(); } else if (RC.stormOn) R.storm = Math.min(0.97, R.storm + 0.1); },
  chest(c) { if (!RC) return; if (c.right) { RC.pts += 5; pop(T.chestRight); } else pop(T.chestWrong); tip(''); hud(); },
  camp() { if (RC && !RC.ended && R.camp && !R.ended) { R.ended = true; endRun(); } },
};
/* record the answer ONCE per gate, then everything that follows from it */
function answer(G, ok, helped, pick, w) {
  G.answered = true; LOG.push({ k: 'answer', item: G.item, ok, helped: !!helped, n: RC.n }); const res = RC.src.answer(G, ok, Date.now(), !!helped && !RC.place, pick);
  if (res && res.ev && !RC.place) ev(G, res.ev); else if (RC.place && !helped) ev(G, { id: G.item, ok, first: ok });
  RC.n++; if (ok) RC.okN++;
  if (G.phase === 'boss' && ok) RC.seals++;
  if (ok) { RC.combo++; RC.best = Math.max(RC.best, RC.combo); R.streak = RC.combo; RC.pts += 1 + (R.ride ? 1 : 0); AU.hit(RC.combo); R.gold = Math.max(R.gold, 0.12);
    if (RC.stormOn) R.storm = Math.max(0, R.storm - 0.24 - Math.min(0.1, RC.combo * 0.01));
    if (w && w.quick && !helped && !RC.place) { RC.pts++; pop(T.quick); }
    const it = D.items[G.item]; if (!RC.place && it.kind !== 'order') flyRead(it.he); if (it.clip && G.kind !== 'hear') AU.clip(it.clip);
    if (!RC.place && G.isNew) popHe(T.freedSound, it.kind === 'order' ? '' : it.he);
    if (!RC.place && !helped && (G.isNew || RC.met.indexOf(G.item) >= 0) && RC.wrongAll.indexOf(G.item) < 0 && RC.learned.indexOf(G.item) < 0) RC.learned.push(G.item);
    if (!R.ride && !RC.focus && !RC.fix && !RC.place && RC.combo >= 4 && RC.combo % 4 === 0) { R.ride = true; R.rideCheer = 1.2; pop(T.ride); AU.fanfare(); if (RC.stormOn) R.storm = Math.max(0, R.storm - 0.2); }
    if (!RC.focus && !RC.fix && !RC.place && RC.combo >= 3 && !RC.esc && rnd() < 0.35) RC.chestDue = true;
    praise(RC.combo); }
  else { R.streak = 0; RC.combo = 0; if (RC.wrongAll.indexOf(G.item) < 0) RC.wrongAll.push(G.item); const li = RC.learned.indexOf(G.item); if (li >= 0) RC.learned.splice(li, 1); if (RC.missed.indexOf(G.item) < 0 && RC.missed.length < 4) RC.missed.push(G.item);
    if (res && res.card && !RC.place) setTimeout(() => { if (RC && !RC.ended) missShow(res.card, G, (G.choices || []).find((c) => c.id === pick)); }, 750); }
  save(); hud(); if (ok) { tip(''); findHide(); afterGate(ok, false); }
}
/* the way on after a gate is passed: the escape's count, then the next gate, with light, rocks or a chest between */
function afterGate(ok, second) { missHide();
  if (!RC) return; let gap = RC.esc ? GAPS[RC.esc.kind] || 34 : 62;
  if (RC.esc && !second) { RC.esc.done++; if (ok) RC.esc.ok++; }
  else if (RC.esc && second) RC.esc.done++;
  if (RC.esc && RC.esc.kind === 'chase') chaseGate(true);
  if (RC.esc && RC.esc.done >= RC.esc.need) { const es = RC.esc; RC.esc = null; RC.escDone = true; momentEnd(es); gap = es.kind === 'chase' ? 84 : 70; }
  if (RC.chestDue && !RC.esc) { RC.chestDue = false; if (chestRead(P.z - 30)) gap = 82; }
  else if (!RC.focus && !RC.place && !RC.esc && !(RC.n === 1 && !RC.herd && !RC.fix && !RC.daily) && rnd() < 0.7) orbRibbon(P.z - 16);   /* the gazelles' stretch stays clear */
  /* THE EARLY WORLD EVENTS (2.0): gazelles cross the path after his first gate, a hawk leads him to light after his second */
  const wild = !RC.focus && !RC.place && !RC.fix && !RC.esc && !RC.daily;
  if (wild && RC.n === 1 && !RC.herd && (RC.herd = herdStart())) { setTimeout(() => { if (RC && !RC.ended) { pop(T.herd); say(T.herd); } }, 2300); LOG.push({ k: 'herd' }); }
  else if (wild && RC.n === 2 && !RC.hawk) { const ln = (P.lane + 1 + Math.floor(rnd() * 2)) % 3; if ((RC.hawk = hawkStart(ln))) { setTimeout(() => { if (RC && !RC.ended) pop(T.hawk); }, 1100); say(T.hawk); LOG.push({ k: 'hawk', lane: ln }); hud(); nextGate(gap + 18); return; } }
  if (!RC.focus && !RC.place && !RC.fix && !RC.esc && !S.reduce && rnd() < 0.55 && gap < 80) rock(P.z - 36, Math.floor(rnd() * 3));
  hud(); nextGate(gap);
}
function chestRead(z) { const lv = D.level(RC.lid), pool = (lv ? lv.items : []).concat(D.order).filter((i, k, a) => a.indexOf(i) === k && LE.met(S.p, i) && LE.reachable(RC.lid, i) && ['letter', 'syl', 'word'].indexOf(D.items[i].kind) >= 0);
  if (!pool.length) return false; const id = pool[Math.floor(rnd() * Math.min(pool.length, 12))], G = LE.gate(S.p, RC.lid, id, 3, { kind: 'hear' }); if (!G.choices || G.choices.length < 3 || !LE.fair(G)) return false;
  chests(z, LE.shuffle(G.choices, Math.random).map((c) => ({ he: D.items[c.id].he, right: !!c.right }))); const said = (G.prompt && G.prompt.text) || D.items[id].name; tip(T.chestRead + ' ' + said + '!'); if (G.prompt && G.prompt.clip) AU.clip(G.prompt.clip); return true; }
/* the storm catches him: the light he gathered on this run blows away (5 at most); the camel outruns it once; never game over */
function stormHit() { if (R.ride) { R.ride = false; R.storm = 0.35; pop('The camel outran the storm!'); hud(); return; }
  const lose = Math.min(RC.pts, 5); RC.pts -= lose; R.storm = 0.3; RC.combo = 0; R.streak = 0; P.stumble = 1.1; P.speed *= 0.3; shake(0.4); AU.rumble(); AU.whoosh();
  pop((lose ? T.stormBlew.replace('{n}', lose) : T.stormHit)); hud(); }
/* the end of the path: the camp; at the end of a world first THE FINALE (the Great Gate opens and the friend runs out; the lantern; the water; everyone home) */
const FINALE = { W1: 'gate', W2: 'gate', W3: 'gate', W4: 'lantern', W5: 'water', W6: 'camp' };
function finishRun() { if (!RC || RC.arriving) return; RC.arriving = true; findHide(); tip('');
  const lv = D.level(RC.lid), won = lv && lv.boss && !RC.focus && RC.seals >= 1, kind = (won || TEST.finale) && !RC.place && !RC.fix && !RC.daily ? FINALE[RC.wid] : '';
  if (!kind) return arrive(P.z - 46, D, campBuilt(), campNext());
  TEST.finale = false; R.walls.forEach((w) => { if (!w.cleared) { w.cleared = true; w.grp.visible = false; } });
  const r = rescueOf(RC.wid), rc = RC; LOG.push({ k: 'finale', kind, ev: 'start' }); AU.windOff(); R.storm = 0;
  finaleStart(kind, { great: +RC.wid.slice(1), friend: r.who, D, crowd: freed(), reduce: S.reduce,
    say: (k) => { const t = k === 'friend' ? T.freedFriend.replace('{f}', r.name || '') : T[k]; if (t) { banner(t, 1); say(t); } },
    join: () => { if (r.who) setFriends(freed().filter((id) => id !== r.who).concat(r.who)); } },
  () => { LOG.push({ k: 'finale', kind, ev: 'end' }); if (RC !== rc) return; if (kind === 'camp') { R.ended = true; endRun(); } else arrive(P.z - 40, D, campBuilt(), campNext()); }); }
function endRun() {
  const rc = RC; if (!rc) return; R.mode = 'end'; R.on = false; R.endT = 0; R.gold = 0.9; if (!AU.sfx('game-jingle-chapter', 0.7)) AU.fanfare(); AU.windOff(); findHide(); tip('');
  if (rc.place) { rc.src.finish(); save(); const lid = LE.current(S.p); setTimeout(() => { screen('<div class="m3-scr"><div class="m3-card"><p class="m3-line">' + E(T.placed) + '</p><div class="m3-row">' + K.pill('subj', worldObj(worldOf(lid)).name + ' · ' + D.level(lid).title) + '</div><div class="m3-row">' + (playable(lid) ? K.main(WORDS.start || 'Start', 'data-m3="play"') : '') + K.quiet('Worlds', 'data-m3="worlds"') + '</div></div>' + toolsHtml() + '</div>', 'placed'); say(T.placed); }, 1500); RC = null; return; }
  const fin = rc.src.finish(Date.now()), lt0 = S.p.lt || 0; S.p.lt = Math.min(99999, lt0 + rc.pts); S.p.bs = S.p.bs || {};
  const rec = !fin.daily && !fin.fix && rc.best >= 3 && rc.best > (S.p.bs[rc.lid] | 0); if (rec) S.p.bs[rc.lid] = rc.best;
  const lvB = D.level(rc.lid), wc0 = S.p.wc || '', wdone = !!(lvB && lvB.boss && (rc.focus ? fin.stars >= 2 : rc.seals >= 1)); if (wdone && wc0.indexOf(lvB.world) < 0) S.p.wc = wc0 + lvB.world;
  const newT = D.trails.filter((t) => t.at > lt0 && t.at <= S.p.lt).pop(); if (newT) S.p.tr = newT.id;
  save(); post({ t: 'done', lv: rc.lid, stars: fin.stars, w: rc.wid }); RC = null;
  const runSt = fin.fix || fin.daily || !rc.n ? 0 : rc.n >= 6 && rc.okN >= 0.95 * rc.n ? 3 : rc.okN >= 0.8 * rc.n ? 2 : rc.okN >= 0.5 * rc.n ? 1 : 0;   /* 2.0: stars for THIS run (first-try reads); level stars stay the slow, real ones */
  const st = fin.stars || 0, learnedShow = (i) => D.items[i].kind === 'order' ? D.items[i].tiles[0] + ' …' : D.items[i].he, learned = rc.learned.filter((i, k, a) => a.indexOf(i) === k && a.findIndex((j) => learnedShow(j) === learnedShow(i)) === k).slice(0, 6), r = rescueOf(lvB.world), nextW = wdone ? D.worlds[D.worlds.map((w) => w.id).indexOf(lvB.world) + 1] : null;
  if (wdone && r.who) setFriends(freed());
  const sg = cropUrl('dash-stars', [0, 0, 512, 512]), so = sg && cropUrl('dash-stars', [512, 0, 512, 512]);
  const stars = runSt || st ? '<p class="m3-line m3-runst">' + E(runSt === 3 ? 'A perfect run!' : runSt === 2 ? 'Great reading!' : runSt === 1 ? 'Good run!' : 'Keep reading!') + '</p><div class="m3-stars" aria-label="' + runSt + ' stars this run">' + [0, 1, 2].map((k) => '<i class="' + (k < runSt ? '' : 'off') + '" style="animation-delay:' + (0.3 + k * 0.4) + 's' + (sg ? ';background-image:url(' + (k < runSt ? sg : so) + ')' : '') + '">' + '' + '</i>').join('') + '</div>' : '';
  const its = D.level(rc.lid).items, mt = its.filter((i) => LE.met(S.p, i)).length;
  setTimeout(() => {
    screen('<div class="m3-scr m3-end"><div class="m3-card">' + '<h2 class="m3-h">' + E(fin.daily ? T.daily + ' done!' : fin.fix ? T.fix : T.end) + '</h2>' + stars +
      (fin.fix ? '<p class="m3-line">' + (fin.fixed.length ? E(T.fixDone) + ' ' + fin.fixed.map((i) => he(D.items[i].kind === 'order' ? D.items[i].tiles[0] : D.items[i].he)).join(' ') + '!' : E(T.fixMore)) + '</p>' : '') +
      (!st && !fin.fix && !fin.daily ? '<p class="m3-line">' + E(mt < its.length ? 'You have met ' + mt + ' of the ' + its.length + ' ' + (lvB.world === 'W1' ? 'letters' : 'sounds') + ' here. ' + T.notYet : 'All ' + its.length + ' met! Come back tomorrow to make them strong.') + '</p>' : '') +
      '<div class="m3-row">' + (st ? K.pill('rank', 'Level: ' + starTxt(st)) : '') + K.pill('subj', fin.daily ? T.daily : D.level(rc.lid).title) + K.pill('rank', '+' + rc.pts + ' light') + K.pill('prog', '' + S.p.lt + ' in all') + (rec ? K.pill('now', T.record) : '') + (rc.best >= 2 ? K.pill('subj', 'Best streak ' + rc.best) : '') + '</div>' +
      (wdone ? '<p class="m3-line m3-unlock">' + E(T.worldDone) + '</p><p class="m3-line m3-unlock">' + (r.who ? '<img class="m3-friend" alt="" src="' + cheerImg(r.who) + '">' : '') + E(r.who ? T.freedFriend.replace('{f}', r.name) : T.foundThing.replace('{t}', r.thing)) + '</p>' + (nextW ? '<p class="m3-line">Next: ' + E(nextW.name) + '</p>' : '') : '') +
      (campNext() && lightLeft() >= campNext().cost ? '<p class="m3-line m3-unlock">' + E(T.campEnd) + ': ' + E(campNext().name) + '!</p>' : '') +
      (freed().length && !wdone ? '<p class="m3-line">Your caravan: ' + freed().map((id) => E(NAMES[id])).join(', ') + '</p>' : '') +
      (learned.length ? '<p class="m3-line">Today you freed:</p><div class="m3-row">' + learned.map((i) => K.pill('now', D.items[i].kind === 'order' ? D.items[i].tiles[0] + ' …' : D.items[i].he)).join('') + '</div>' : '') +
      (!fin.fix && rc.n >= 6 && rc.okN < 0.6 * rc.n && LE.fixInfo(S.p).n ? '<p class="m3-line">' + E(T.fixAsk) + '</p>' : '') +
      '<div class="m3-row">' + K.main(WORDS.next || 'Next', 'data-m3="play"') + K.quiet('Play again', 'data-m3="again" data-id="' + rc.lid + '"') + K.quiet('My Camp', 'data-m3="camp"') + (!fin.fix && rc.n >= 6 && rc.okN < 0.6 * rc.n && LE.fixInfo(S.p).n ? K.quiet(T.fix, 'data-m3="fix"') : '') + '</div></div>' + toolsHtml() + '</div>', 'end');
    UI.querySelectorAll('.m3-row .tlk-pill').forEach((p) => { if (/[֐-׿]/.test(p.textContent)) { p.classList.add('he'); p.dir = 'rtl'; } });
    say(T.end); for (let k = 0; k < runSt; k++) setTimeout(() => { if (S.screen === 'end') AU.hit(k * 3); }, 380 + k * 420); if (runSt === 3) setTimeout(() => { if (S.screen === 'end') AU.fanfare(); }, 1700);
  }, 3200);   /* the camp he built shows first (2.0) */
}

/* ---------------- the run's screen: HUD, the sign's words, tips, pops, the How-to card ---------------- */
function hudHtml() { return '<div id="hud"></div><div id="find" hidden></div><div id="tip" hidden></div><div id="praise"></div>' + toolsHtml(true); }
function hud() { const h = document.getElementById('hud'); if (!h || !RC) return; const lv = D.level(RC.lid), sk = Math.round(R.storm * 5), cm = RC.combo % 4;
  h.innerHTML = '<div class="m3-hl">' + K.pill('subj', RC.place ? 'Finding your spot' : RC.daily ? '' + T.daily : RC.fix ? '' + T.fix : lv.title) + (RC.phase && RC.phase !== 'Run' && !RC.daily ? K.pill('now', RC.phase) : '') + (RC.phase === T.boss ? K.pill('prog', 'Seals ' + RC.seals + ' of 7') : '') +
    (R.ride ? K.pill('now', 'Riding!') : !RC.focus && !RC.fix && !RC.place ? '<span class="tlk-pill tlk-prog" aria-label="Camel: ' + cm + ' of 4">' + '●'.repeat(cm) + '<span style="opacity:.35">' + '●'.repeat(4 - cm) + '</span></span>' : '') + '</div>' +
    '<div class="m3-hr">' + (RC.stormOn && RC.n > 0 ? '<span class="tlk-pill tlk-prog" aria-label="The storm: ' + sk + ' of 5">' + '●'.repeat(sk) + '<span style="opacity:.35">' + '●'.repeat(5 - sk) + '</span></span>' : '') +
    (RC.place ? '' : RC.n >= RC.total ? K.pill('now', 'Bonus gate ' + (RC.n - RC.total + 1)) : K.pill('prog', (RC.n + 1) + ' of ' + Math.max(1, RC.total))) + '<span id="m3-light" class="tlk-pill tlk-rank">' + RC.pts + '</span></div>'; }
function findShow(G) { const f = document.getElementById('find'); if (!f) return; const p = promptOf(G); f.innerHTML = '<small>' + E(G.kind === 'mean' ? 'What does it mean?' : G.kind === 'rule' ? 'Which group?' : G.kind === 'name' ? 'What does it say?' : G.kind === 'build' ? 'Build it' : 'Find the door') + '</small>' + (p.he ? '<b class="he" dir="rtl">' + E(p.he) + '</b>' : '<b>' + E(p.text) + '</b>'); f.hidden = false; }
function findHide() { const f = document.getElementById('find'); if (f) f.hidden = true; }
function tip(t) { const el = document.getElementById('tip'); if (!el) return; if (!t) { el.hidden = true; return; } el.textContent = t; el.hidden = false; }
/* 2.0: ONE message at a time (review 2: banners piled on the sign). A banner (an instruction) shows at once and replaces what is up,
   and steps away once a door wall comes close; small pop-ups wait until the gate is passed, and go stale after 4 s. */
const MSG = { q: [], cur: null, curT: 0, timer: 0 };
function wallNear() { const f = document.getElementById('find'); return S.screen === 'run' && (!!R.wait || !!(f && !f.hidden && f.classList.contains('aside'))); }
function msgDrop() { if (MSG.cur) { const el = MSG.cur; el.classList.add('m3-out'); setTimeout(() => el.remove(), 250); } MSG.cur = null; clearTimeout(MSG.timer); }
function msgShow(el, ms, now) { if (now) { msgDrop(); MSG.q = MSG.q.filter((m) => m.now); } MSG.q.push({ el, ms, now, at: Date.now() }); if (MSG.q.length > 3) MSG.q.splice(0, MSG.q.length - 3); msgTick(); }
function msgTick() { const t = Date.now();
  if (MSG.cur && wallNear() && t - MSG.curT > (MSG.cur.classList.contains('m3-banner') ? 900 : 250)) msgDrop();
  if (MSG.cur) return; MSG.q = MSG.q.filter((m) => t - m.at < 4000); const i = MSG.q.findIndex((m) => m.now || !wallNear()); if (i < 0) return;
  const m = MSG.q.splice(i, 1)[0]; MSG.cur = m.el; MSG.curT = t; UI.appendChild(m.el); MSG.timer = setTimeout(() => { if (MSG.cur === m.el) { m.el.remove(); MSG.cur = null; } msgTick(); }, m.ms); }
setInterval(msgTick, 200);
function pop(t) { const el = document.createElement('div'); el.className = 'm3-pop'; el.textContent = t; msgShow(el, 1500); }
function popHe(t, h) { const el = document.createElement('div'); el.className = 'm3-pop'; el.innerHTML = E(t) + (h ? ' ' + he(h) : '') + '!'; msgShow(el, 1700); }

function praise(n) { const el = document.getElementById('praise'); if (!el || MSG.cur) return; el.textContent = ['', 'Yes!', 'Great!', 'On fire!', 'Amazing!', 'Unstoppable!'][Math.min(n, 5)]; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
function banner(t, big) { const el = document.createElement('div'); el.className = 'm3-banner' + (big ? ' big' : ''); el.textContent = t; msgShow(el, 2600, true); }
function flyRead(h) { const el = document.createElement('div'); el.className = 'm3-fly he'; el.dir = 'rtl'; el.textContent = h; el.style.left = '50%'; el.style.top = '45%'; UI.appendChild(el);
  const to = document.getElementById('m3-light'), r = to && to.getBoundingClientRect(); requestAnimationFrame(() => { el.style.transform = r ? 'translate(' + (r.left + r.width / 2 - innerWidth / 2) + 'px,' + (r.top - innerHeight * 0.45) + 'px) scale(.4)' : ''; el.style.opacity = '0.2'; }); setTimeout(() => el.remove(), 800); }
function builtShow(t) { let b = document.getElementById('built'); if (!b) { b = document.createElement('div'); b.id = 'built'; b.className = 'he'; b.dir = 'rtl'; UI.appendChild(b); } b.textContent = t; setTimeout(() => { if (RC && RC.cur && RC.cur.answered) b.remove(); }, 1800); }
/* a miss (RULES 15: seen, not read): he bounced off a sandy dead end; one short line, the guide says the tip aloud,
   the right door glows, and the run goes on. "How to do it" (the full card) only if he asks for it. */
const MISS = {};
function missShow(c, G, picked) { LOG.push({ k: 'miss', item: c.item }); missHide(); MISS.c = c; MISS.G = G; MISS.p = picked;
  const d = document.createElement('div'); d.id = 'miss'; d.setAttribute('role', 'status');
  d.innerHTML = '<p>' + (picked && picked.he ? 'That is ' + he(picked.he) + '.' : E(T.findGlow0)) + '</p>' + K.quiet('How to do it', 'data-m3="howopen"');
  UI.appendChild(d); tip(''); if (c.clip) AU.clip(c.clip); else say(c.line); }
function missHide() { const m = document.getElementById('miss'); if (m) m.remove(); }
/* "How to do it": the run waits; the sound big with what to notice glowing, one short line; Try again */
function howTo(c, G, picked) { LOG.push({ k: 'howto', item: c.item }); const old = document.getElementById('howto'); if (old) old.remove(); R.paused = true; const d = document.createElement('div'); d.id = 'howto'; d.className = 'm3-card m3-tablet'; d.setAttribute('role', 'dialog');
  const bare = String(c.he || '').replace(/[֑-ׇ]/g, ''), ord = String(c.he || '').indexOf(' · ') > 0 ? c.he.split(' · ') : null, para = bare.replace(/[^א-ת]/g, '').length > 9;
  d.innerHTML = K.pill('now', 'How to do it') + (ord ? '<ol class="m3-order he" dir="rtl">' + ord.map((x) => '<li>' + E(x) + '</li>').join('') + '</ol>' : para ? '<p class="m3-hhe he" dir="rtl">' + E(c.he) + '</p>' : '<canvas width="' + (bare.length > 3 ? 384 : 220) + '" height="200"></canvas>') +
    (picked && (picked.he || picked.label) ? '<p class="m3-line m3-picked">You ran to ' + (picked.he ? he(picked.he) : E(picked.label)) + '.</p>' : '') + '<small>' + E(T.again) + '</small><p class="m3-line"><b>' + E(c.line) + '</b></p>' + K.main(WORDS.tryAgain || 'Try again', 'data-m3="howto"');
  UI.appendChild(d); const cvs = d.querySelector('canvas'); if (cvs) spotDraw(cvs, c); if (c.clip) AU.clip(c.clip); else say(c.line); try { d.querySelector('.tlk-main').focus({ preventScroll: true }); } catch (e) { /* fine */ } }
function spotDraw(c, card) { const x = c.getContext('2d'), W = c.width, H = c.height; let fs = Math.round(H * 0.62); x.textAlign = 'center'; x.direction = 'rtl'; x.font = '700 ' + fs + 'px MD3Heb, serif';
  const w0 = x.measureText(card.he).width; if (w0 > W * 0.92) { fs = Math.max(12, Math.floor(fs * W * 0.92 / w0)); x.font = '700 ' + fs + 'px MD3Heb, serif'; }
  const m = x.measureText(card.he), l = W / 2 - m.actualBoundingBoxLeft, r = W / 2 + m.actualBoundingBoxRight, base = H * 0.72, top = base - m.actualBoundingBoxAscent, bot = base + m.actualBoundingBoxDescent;
  if (card.spot) { const px = r - card.spot[0] * (r - l), py = top + card.spot[1] * (bot - top), g = x.createRadialGradient(px, py, 2, px, py, W * 0.2); g.addColorStop(0, 'rgba(255,200,50,.95)'); g.addColorStop(1, 'rgba(255,200,50,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); }
  x.fillStyle = '#3B1F0A'; x.fillText(card.he, W / 2, base); }

/* ---------------- taps, keys, swipes ---------------- */
document.addEventListener('pointerdown', () => { S.acted = true; }, true); document.addEventListener('keydown', () => { S.acted = true; }, true);
UI.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-m3]'); if (!b || b.disabled) return; AU.init(); AU.resume(); AU.click(); const a = b.getAttribute('data-m3');
  if (a === 'snd') { S.sound = !S.sound; AU.mute(!S.sound); toolsDraw(); post({ t: 'sound', on: S.sound }); return; }
  if (a === 'rn') { S.rn = b.getAttribute('data-id'); S.p.rn = S.rn; if (!S.p.r0) S.p.r0 = S.rn; save(); ask(['dash-ride-' + S.rn, 'dash-run16-' + S.rn, 'dash-turn-' + S.rn, 'dash-act-' + S.rn]); setRunner(S.rn, D); return title(); }
  if (a === 'play') { VQ.clear(); return S.p.pl || S.stand ? startLevel(LE.current(S.p)) : placeIntro(); }
  if (a === 'place') return startPlace();
  if (a === 'worlds') return worlds();
  if (a === 'camp') return myCamp();
  if (a === 'build') return campBuild();
  if (a === 'world') return levels(b.getAttribute('data-id'));
  if (a === 'lv' || a === 'again') { const id = b.getAttribute('data-id'); if (!LE.open(S.p, id) || !playable(id)) return; S.p.cur = id; save(); VQ.clear(); return startLevel(id); }
  if (a === 'back') return title();
  if (a === 'calm') { S.focus = !S.focus; S.p.fm = S.focus ? 1 : 0; save(); return title(); }
  if (a === 'fix') { VQ.clear(); return startFix(); }
  if (a === 'daily') { VQ.clear(); return startDaily(); }
  if (a === 'story') { const g = S.storyGo; S.storyGo = null; if (g) g(); return; }
  if (a === 'next') { if (S.meetNext) S.meetNext(); return; }
  if (a === 'hearit') { AU.clip(b.getAttribute('data-clip')); return; }
  if (a === 'howopen') { missHide(); if (MISS.c) howTo(MISS.c, MISS.G, MISS.p); return; }
  if (a === 'howto') { const d = document.getElementById('howto'); if (d) d.remove(); R.paused = false; return; }
  if (a === 'go') { steer(0); return; }
  if (a === 'close') return post({ t: 'close' });
});
function placeIntro() { screen('<div class="m3-scr"><div class="m3-card"><p class="m3-line">' + E(T.place) + '</p><div class="m3-row">' + K.main(WORDS.start || 'Start', 'data-m3="place"') + '</div></div>' + toolsHtml() + '</div>', 'placeintro'); say(T.place); }
document.addEventListener('keydown', (e) => { AU.init(); AU.resume(); const k = e.key;
  if (k === 'Escape') { e.preventDefault(); post({ t: 'close' }); return; }
  if (S.screen !== 'run' || R.paused) return;
  if (k === 'ArrowLeft' || k === 'a' || k === 'A') { e.preventDefault(); steer(-1); } else if (k === 'ArrowRight' || k === 'd' || k === 'D') { e.preventDefault(); steer(1); }
  else if (k === 'ArrowUp' || k === 'w' || k === 'W' || k === ' ') { e.preventDefault(); steer(0); } });
let P0 = null;
STAGE.addEventListener('pointerdown', (e) => { AU.init(); AU.resume(); S.touch = e.pointerType === 'touch'; P0 = { x: e.clientX, y: e.clientY, t: Date.now() }; });
STAGE.addEventListener('pointerup', (e) => { if (!P0 || S.screen !== 'run' || R.paused) { P0 = null; return; } const dx = e.clientX - P0.x, dy = e.clientY - P0.y, dt = Date.now() - P0.t; P0 = null;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) return steer(dx > 0 ? 1 : -1); if (dy < -40) return steer(0);
  if (dt < 500 && Math.abs(dx) < 15 && Math.abs(dy) < 15) { const third = e.clientX < innerWidth / 3 ? -1 : e.clientX > innerWidth * 2 / 3 ? 1 : 0; steer(third); } });

/* ---------------- the loop ---------------- */
let last = performance.now(), fpsAcc = 0, fpsN = 0, lowT = 0, highT = 0; const TEST = { fixed: false, steps: 1, auto: null, autoPlan: '', moment: '', finale: false };
function frame(now) {
  requestAnimationFrame(frame); let rdt = Math.min(0.05, (now - last) / 1000); last = now; if (TEST.fixed) rdt = 1 / 60;
  fpsAcc += (now - (frame.p || now)) / 1000; frame.p = now; fpsN++;
  if (fpsAcc > 1) { V.fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0;
    if (!TEST.fixed) { if (V.fps < 45) { if (++lowT > 1) { lowT = 0; if (V.scale > 0.8) { V.scale = Math.max(0.75, V.scale - 0.15); resize(); } else if (V.q > 0) setQuality(V.q - 1); } } else lowT = 0;
      if (V.fps > 58 && V.q < 2) { if (++highT > 6) { highT = 0; setQuality(V.q + 1); } } else highT = 0; } }
  if (R.slowT > 0) { R.slowT -= rdt; R.timeScale = lerp(R.timeScale, 0.3, 1 - Math.exp(-rdt * 10)); } else R.timeScale = lerp(R.timeScale, 1, 1 - Math.exp(-rdt * 4));
  const dt = rdt * R.timeScale, n = TEST.steps;
  for (let k = 0; k < n; k++) { autopilot(); update(dt); runTick(dt); }
  draw(dt * n, rdt * n); composer.render(rdt);
}
const lerp = (a, b, t) => a + (b - a) * t;
/* the run's own clock: the storm, quick reads, slow motion on a big streak */
function runTick(dt) {
  if (!RC || RC.ended || R.paused || R.mode !== 'run') { if (R.mode !== 'run') AU.windOff(); return; }
  if (R.night > 0.5 && Math.random() < dt * 0.8) AU.cricket();
  if (RC.stormOn && RC.n > 0 && RC.phase !== T.gold && RC.phase !== T.boss && !R.ended && !RC.arriving && !(RC.esc && RC.esc.kind !== 'storm')) { R.storm = Math.min(1, R.storm + dt * (RC.esc ? 0.05 : 0.035)); if (R.storm >= 1) stormHit(); const sk = Math.round(R.storm * 5); if (sk !== RC.sk) { RC.sk = sk; hud(); } }
  /* RULES 16 suspense (GDIR 2026-12-17, change 2): the storm closes in over the last gates of every run. Its look and its wind rise to a
     floor right doors cannot clear, so even a boy who never misses sees it build to the camp; on a level he has passed before it also
     presses for real (the meter cannot fall below its floor). Never on a level he is still learning: there it is only the look. */
  const fin = RC.stormOn && !RC.daily && RC.total >= 8 && RC.phase !== T.gold && RC.phase !== T.boss && !RC.arriving && !RC.esc ? Math.max(0, Math.min(1, (RC.n - RC.total * 0.7) / (RC.total * 0.3))) : 0;
  if (fin > 0 && !RC.closeSaid) { RC.closeSaid = 1; pop(T.closing); say(T.closing); AU.rumble(); }
  if (fin > 0 && RC.passed) R.storm = Math.max(R.storm, 0.2 + 0.3 * fin);
  R.stormLook = fin > 0 ? Math.max(R.storm, 0.35 + 0.45 * fin) : R.storm;
  AU.wind(RC.stormOn ? R.stormLook : 0.1);
  if (COLLAPSE.on) { const want = P.z + (P.fall > 0 ? 6 : 2.6); COLLAPSE.z = want > COLLAPSE.z ? want : Math.max(want, COLLAPSE.z - dt * 18); if (Math.random() < dt * 2.5) { AU.creak(); if (Math.random() < 0.4) AU.thud(); } if (!S.reduce && Math.random() < dt * 3) shake(0.12); }
  const w = curWall(); if (w && w.G && !w.quick && !RC.focus) { const dist = P.z - (w.z + WT / 2), r = w.doors.find((d) => d.right); if (dist > 28 && dist < 34 && r && P.lane === r.lane && w.part === 0 && !w.spec.shuffle) w.quick = 1; }
  if (RC.combo && RC.combo % 5 === 0 && RC.slowAt !== RC.combo && !S.reduce && !RC.focus) { RC.slowAt = RC.combo; R.slowT = 0.9; }
}
/* the self-playing boy (tests and the preview only): R = right door, W = a wrong door first */
function autopilot() {
  if (!TEST.auto || !R.on || R.paused || P.fall > 0) { if (TEST.auto && R.paused) { const h = document.getElementById('howto'); if (h) { h.remove(); R.paused = false; } } return; }
  const w = curWall(); let want = null;
  if (w && w.z > P.z - 40) { const G = w.G, idx = G ? RC && RC.n : 0, plan = TEST.autoPlan[idx] || 'R', r = w.doors.find((d) => d.right);
    if (plan === 'W' && !G.answered) { const o = w.doors.find((d) => !d.right); want = o ? o.lane : r.lane; } else want = r ? r.lane : 1; if (R.wait) steer(0); }
  else { const c = R.chests.find((q) => !q.done && q.z < P.z && q.z > P.z - 30 && q.c.right); if (c) want = c.lane; else { const o = R.orbs.find((q) => !q.got && q.z < P.z - 3 && q.z > P.z - 26); if (o) want = o.x < -LANE / 2 ? 0 : o.x > LANE / 2 ? 2 : 1; } }
  const rk = R.rocks.find((q) => !q.hit && q.z < P.z - 1 && q.z > P.z - 6 && Math.abs(q.x - P.x) < 1.2); if (rk && !P.air && rk.z > P.z - 4.4) steer(0);
  if (want != null && P.lock < 0) { if (want < P.lane) steer(-1); else if (want > P.lane) steer(1); }
}
addEventListener('resize', () => { if (renderer) resize(); });

/* ---------------- for the tests and the preview (made-up boys only) ---------------- */
window.MD3 = { S, R, P, T, V, AU, events: () => eventsInfo(), get RC() { return RC; }, D, LE, title, worlds, levels, startLevel, startFix, startDaily, startPlace, meetNext: () => S.meetNext && S.meetNext(),
  auto(on, plan) { TEST.auto = on; TEST.autoPlan = plan || ''; }, fixed(on, steps) { TEST.fixed = !!on; TEST.steps = steps || 1; }, quality: (q) => setQuality(q),
  ride() { R.ride = true; if (RC) { RC.combo = 4; hud(); } }, storm(v) { R.storm = v; }, escape() { if (RC) { RC.n = Math.max(RC.n, Math.floor(RC.total * 0.45)); RC.total = Math.max(RC.total, 8); } },
  moment(k) { TEST.moment = k || ''; }, finale() { TEST.finale = true; if (RC && !RC.arriving) { RC.src.next = () => null; finishRun(); } },
  wall: () => curWall(), doorPx: () => doorPx(), rockHere: (l) => rock(P.z - 22, l == null ? P.lane : l), chestsHere: () => chests(P.z - 22, [{ he: 'בָּ', right: true }, { he: 'גָ' }, { he: 'דָ' }]), log: LOG, lowres(on) { V.scale = on ? 0.3 : Math.min(window.devicePixelRatio || 1, 1.25); resize(); }, screen: () => S.screen, info: () => JSON.stringify(renderer.info.render) };
