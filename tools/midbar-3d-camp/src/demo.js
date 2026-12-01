// Stand-alone demo of his camp with a made-up boy's state. Not part of the app.
// URL: ?state=empty|some|full  &runner=ari|yehuda|mendel|tzvi  &light=120  &night=0..1  &test (fixed steps for screenshots)  &mute
import * as THREE from 'three';
import { mountCamp, CAMP_ITEMS } from './camp.js';

const Q = new URLSearchParams(location.search);
const STATES = {
  empty: {},
  some: { campfire: 1, tent: 1, palms: 1 },
  full: Object.fromEntries(CAMP_ITEMS.map((it, i) => [it.id, i % 4 === 3 ? 2 : 3])),
};
const state = { light: Q.has('light') ? +Q.get('light') : 120, built: Object.assign({}, STATES[Q.get('state') || 'some'] || STATES.some), runner: Q.get('runner') || 'ari' };
const container = document.getElementById('camp');
const camp = mountCamp({
  THREE, container, art: window.CAMP_ART_DATA || {}, state,
  options: { night: Q.has('night') ? +Q.get('night') : null, muted: Q.has('mute'), fixedQuality: Q.has('test') },
  onBuild: (id, level, cost) => { console.log('build', id, level, cost); return true; },
  onLeave: () => { document.body.classList.add('left'); setTimeout(() => document.body.classList.remove('left'), 1500); },
});
window.__camp = camp;
let last = performance.now();
const TEST = Q.has('test');
camp.ready.then(() => { document.body.classList.add('ready'); requestAnimationFrame(function f(now) { requestAnimationFrame(f); const dt = TEST ? 1 / 60 : (now - last) / 1000; last = now; for (let i = 0; i < (window.__steps || 1); i++) camp.update(dt); }); });
