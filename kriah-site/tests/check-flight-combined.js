// Lane C check of the Royal Flight inside A's combined Royal Journey (synthetic readers, emulation only, nothing recorded).
// Runs A's own play-royal.js (its readers, keys and touch, 1366x768 and 390x844) and watches the flight from inside each page:
//   - voice: every line the page hands to speechSynthesis while the flight is on screen; none may hold a letter name or Hebrew
//   - adult cue: the goal shows the target name with "Grown-up: say the name."
//   - fresh attempts: after a miss the same letter comes back in a new place, and each attempt is its own event
//   - legible signs: live Hebrew, 30 px+, on screen, apart, clear of the goal
// Run: node kriah-site/tests/check-flight-combined.js /path/to/checkout-of-claude/kriyah-2-royal-journey   (ONLY=0,3 for the novice runs)
const path = require('path'), pw = require('playwright');
const ROOT = path.resolve(process.argv[2] || path.join(__dirname, '..', '..'));
const A = path.join(ROOT, 'kriah-site', 'public', 'royal', 'tests', 'play-royal.js');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + 'C-flight ' + m); if(!c) fails++; };

function watch(){   // runs in the page
  const rec = (k, v) => { const a = JSON.parse(sessionStorage.getItem(k) || '[]'); a.push(v); sessionStorage.setItem(k, JSON.stringify(a)); };
  const mine = u => rec('cSpoken', {t:u.text, fly:!!document.querySelector('.rf')});
  window.SpeechSynthesisUtterance = function(t){ this.text = t; };
  Object.defineProperty(window, 'speechSynthesis', {configurable:true, value:{speak:mine, cancel(){}, getVoices:() => []}});
  // A's newer play-royal puts in its own stub voice after this one: also listen to whatever stub is in place (nothing is played)
  setInterval(() => { const v = window.speechSynthesis; if(v && v.speak && !v.speak.__c){ const o = v.speak, w = u => { mine(u); if(o !== mine) o.call(v, u); }; w.__c = 1; try{ v.speak = w; }catch(e){} } }, 5);
  // A's test reset() turns sound off; turn it back on so the voice is really exercised (still only a stub: nothing is played or recorded)
  const hook = setInterval(() => { const J = window.RoyalJourney; if(!J || J.__c) return; J.__c = 1; const r0 = J.reset; J.reset = () => { r0(); if(!('__said' in window)) J.state().sound = true; }; }, 5);   // A's newer test turns sound on itself (its own voice check) }, 5);
  let last = null;
  setInterval(() => { const f = window.RoyalJourney && window.RoyalJourney.flight; if(!f || !document.querySelector('.rf')) return; const s = f.state;
    if(s.phase !== 'fly') return; const it = f.items[s.gate]; if(!it) return;
    const key = s.gate + '|' + s.retry + '|' + s.qt; if(key === last) return; last = key;
    const goal = document.querySelector('.rf-goal'), g = goal.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    const signs = [...document.querySelectorAll('.rf-sign')].map(d => { const r = d.getBoundingClientRect(), b = d.querySelector('b'); return {x:r.left, y:r.top, w:r.width, h:r.height, fs:parseFloat(getComputedStyle(b).fontSize), he:b.getAttribute('lang') === 'he' && /[\u0590-\u05FF]/.test(b.textContent), l:d.dataset.letter}; });
    rec('cDeals', {gate:s.gate, retry:!!s.retry, answer:it.answer, spot:s.lastSpot, goal:goal.textContent, name:(goal.querySelector('.rf-name') || {}).textContent || '', goalBottom:g.bottom, W, H, signs}); }, 60);
}
async function report(p, tag){
  const r = await p.evaluate(() => ({sp:JSON.parse(sessionStorage.getItem('cSpoken') || '[]'), deals:JSON.parse(sessionStorage.getItem('cDeals') || '[]'),
    names:Object.values((window.KriahCourse || {}).NAME || {}).map(x => String(x).toLowerCase()), ev:(window.RoyalJourney && window.RoyalJourney.reader && (window.RoyalJourney.reader() || {}).events || []).filter(e => /^fly:/.test(e.itemId))}));
  if(process.env.DEBUG_C) console.log('spoken', JSON.stringify(r.sp).slice(0, 600), await p.evaluate(() => { try{ return JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k => /royal/i.test(k)) || 'x')).sound; }catch(e){ return Object.keys(localStorage); } }));
  if(!r.deals.length) return;   // this reader never reached the flight
  const bad = t => /[\u0590-\u05FF]/.test(t) || String(t).toLowerCase().split(/[^a-z]+/).some(w => w && r.names.includes(w));
  const fl = r.sp.filter(x => x.fly);
  ok(fl.length > 0 && !fl.some(x => bad(x.t)), `${tag}: voice in the flight: ${fl.length} lines, no letter name or Hebrew (${[...new Set(fl.map(x => x.t))].join(' | ')})`);
  const jb = r.sp.filter(x => !x.fly && bad(x.t)); if(jb.length) console.log(`note C-flight ${tag}: outside the flight (A's journey.js speak, not C's) the voice said: ${[...new Set(jb.map(x => x.t))].slice(0, 4).join(' | ')}`);
  ok(r.deals.every(d => /Grown-up: say the (name|sound)\./.test(d.goal) && d.name && !/[\u0590-\u05FF]/.test(d.name)), `${tag}: the goal names the target in English for the grown-up ("Grown-up: say the name/sound.") on every sign (${[...new Set(r.deals.map(d => d.name))].join(', ')})`);
  ok(r.deals.every(d => d.signs.length >= 2 && d.signs.every(s => s.he && s.fs >= 30 && s.x >= 0 && s.y >= d.goalBottom - 2 && s.x + s.w <= d.W && s.y + s.h <= d.H)), `${tag}: signs live Hebrew, ${Math.min(...r.deals.flatMap(d => d.signs.map(s => s.fs)))} px+, on screen, below the goal (${r.deals.length} deals)` + (() => { const bad = r.deals.find(d => !(d.signs.length >= 2 && d.signs.every(s => s.he && s.fs >= 30 && s.x >= 0 && s.y >= d.goalBottom - 2 && s.x + s.w <= d.W && s.y + s.h <= d.H))); return bad ? ' FIRST BAD: gate ' + bad.gate + ' goalBottom ' + Math.round(bad.goalBottom) + ' H ' + bad.H + ' signs ' + JSON.stringify(bad.signs.map(s => [Math.round(s.x), Math.round(s.y), Math.round(s.w), Math.round(s.fs)])) : ''; })());
  ok(r.deals.every(d => d.signs.every((a, i) => d.signs.every((b, j) => i >= j || a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y))), `${tag}: signs never overlap when dealt`);
  const re = r.deals.filter((d, i) => d.retry && i && r.deals[i - 1].answer === d.answer && !r.deals[i - 1].retry);
  const miss = r.ev.some(e => e.result === 'notyet');
  if(miss) ok(re.length && re.every(d => { const i = r.deals.indexOf(d); return JSON.stringify(d.spot) !== JSON.stringify(r.deals[i - 1].spot); }), `${tag}: after the miss the same letter comes back in a new place (${re.map(d => d.answer).join(',')})`);
  ok(r.ev.every(e => e.mode === 'recognize' && e.verifiedBy === 'none'), `${tag}: ${r.ev.length} flight events, each its own attempt, recognize/none (${r.ev.map(e => e.result + (e.aidUsed ? '+aid' : '')).join(',')})`);
}
const launch = pw.chromium.launch.bind(pw.chromium);
pw.chromium.launch = async o => { const b = await launch(o), nc = b.newContext.bind(b);
  b.newContext = async co => { const ctx = await nc(co); await ctx.addInitScript(watch); const np = ctx.newPage.bind(ctx), pages = [];
    ctx.newPage = async () => { const p = await np(); pages.push(p); return p; };
    const cl = ctx.close.bind(ctx); ctx.close = async () => { const vp = co && co.viewport ? co.viewport.width : '?', how = co && co.hasTouch ? 'touch' : 'keys/mouse';
      for(const p of pages) await report(p, vp + ' ' + how).catch(e => ok(false, 'report ' + e.message)); return cl(); };
    return ctx; };
  return b; };
const exit = process.exit; process.exit = c => { console.log(fails ? `C-flight: ${fails} FAIL` : 'C-flight: all ok'); exit(c || (fails ? 1 : 0)); };
process.argv.splice(2, 1);   // A's play-royal reads argv[2] as its screenshot folder: take none
require(A);
