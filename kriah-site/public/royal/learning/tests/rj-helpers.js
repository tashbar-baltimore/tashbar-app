// Shared helpers for lane B's browser checks (made-up readers, synthetic mic stand-in). Copied from new-reader-flow.js.
const {chromium} = require('playwright'); const path = require('path'), http = require('http'), fs = require('fs');
const PUB = process.env.ROOT || path.join(__dirname, '..', '..', '..'), LABEL = process.env.LABEL || '(unlabelled)';
const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp'};
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = u.startsWith('/art/') ? path.join(PUB, '..', '..', 'art', 'pics', u.slice(5)) : path.join(PUB, u);
  if(!fs.existsSync(f) || fs.statSync(f).isDirectory()){ r.writeHead(404); return r.end(); } r.writeHead(200, {'content-type':types[path.extname(f)] || 'text/plain'}); fs.createReadStream(f).pipe(r); });
let gaps = 0, errs = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'GAP  ') + m); if(!c) gaps++; return c; }, info = m => console.log('info ' + m);
const OLD = {'kriahsite:db':'{"made-up":"1.0 record, must not change"}', 'kk:made-up':'x', 'kriah:made-up':'y'};

async function open(b, phone){ const ctx = await b.newContext({viewport:phone ? {width:390, height:844} : {width:1366, height:768}, hasTouch:phone});
  await ctx.addInitScript(([old]) => {
    // synthetic microphone: the test switches permission and device; nothing is captured
    const S = JSON.parse(sessionStorage.getItem('__mic') || '{"perm":"denied","dev":true}'), status = {state:S.perm, onchange:null}, et = new EventTarget(), md = navigator.mediaDevices;
    navigator.permissions.query = d => d && d.name === 'microphone' ? Promise.resolve(status) : Promise.reject(new Error('x'));
    md.enumerateDevices = () => Promise.resolve(S.dev ? [{kind:'audioinput', deviceId:'synthetic'}] : []);
    md.addEventListener = (t, f) => et.addEventListener(t, f); md.removeEventListener = (t, f) => et.removeEventListener(t, f);
    const gum = md.getUserMedia.bind(md); md.getUserMedia = c => S.perm === 'denied' ? Promise.reject(Object.assign(new Error('blocked'), {name:'NotAllowedError'})) : !S.dev ? Promise.reject(Object.assign(new Error('none'), {name:'NotFoundError'})) : gum(c);
    window.__micSet = (perm, dev) => { const pc = perm !== S.perm, dc = dev !== S.dev; S.perm = status.state = perm; S.dev = dev; sessionStorage.setItem('__mic', JSON.stringify(S)); if(pc && status.onchange) status.onchange(); if(dc) et.dispatchEvent(new Event('devicechange')); };
    // storage watch: which keys 2.0 reads and writes
    window.__keys = {get:new Set(), set:new Set()}; const g = Storage.prototype.getItem, s = Storage.prototype.setItem; window.__raw = k => g.call(localStorage, k);
    Storage.prototype.getItem = function(k){ if(this === localStorage) window.__keys.get.add(k); return g.call(this, k); };
    Storage.prototype.setItem = function(k, v){ if(this === localStorage) window.__keys.set.add(k); return s.call(this, k, v); };
    if(!g.call(localStorage, 'kriahsite:db')) Object.entries(old).forEach(([k, v]) => s.call(localStorage, k, v));   // made-up 1.0 keys on the same site
    try{ Object.defineProperty(window, 'speechSynthesis', {value:{speak(){}, cancel(){}, getVoices:() => [], speaking:false}, configurable:true}); }catch(e){}
    document.addEventListener('DOMContentLoaded', () => { const x = document.createElement('script'); x.src = 'learning/profiles.js'; document.head.appendChild(x); });
    const wrap = () => { const L = window.RoyalLadder; if(!L || L.__w) return; const q = L.quickPlace; L.quickPlace = ask => q(it => { window.__rjItem = it; return ask(it); }); L.__w = 1; }; setInterval(wrap, 20);
  }, [OLD]);
  const p = await ctx.newPage(); p.errs = []; p.off = []; p.on('pageerror', e => { p.errs.push(e.message); errs++; });
  p.fonts = 0; p.on('request', q => { if(/fonts\.(googleapis|gstatic)/.test(q.url())) p.fonts++; else if(!/^(http:\/\/localhost|data:|blob:)/.test(q.url())) p.off.push(q.url().slice(0, 60)); }); await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  return {ctx, p}; }
const press = async (p, phone, sel) => { if(phone) await p.tap(sel); else { await p.waitForTimeout(120); await p.focus(sel); await p.keyboard.press('Enter'); } };
const score = async (p, phone, right) => {   // candidate 7 (A 36495ec9c): after the last road press lane C's run walks Shmuli to the gate before the end card; no Right/Not yet is shown then. Wait it out, and fail if the end card never comes
  const h = await p.waitForFunction(() => { const s = window.RoyalJourney.step() || {}, on = document.querySelector('.rj-strip.on'); if(on) return 'score'; if(s.t === 'run' && s.run && s.run.n >= s.run.goal) return 'walk'; if(s.t === 'end') return 'end'; return false; }, null, {timeout:15000}).then(x => x.jsonValue());
  if(h === 'walk'){ await p.waitForFunction(() => (window.RoyalJourney.step() || {}).t !== 'run', null, {timeout:10000}); return; }
  if(h === 'end') return;
  if(phone) await p.tap(right ? '.rj-ok' : '.rj-no'); else await p.keyboard.press(right ? 'r' : 'n'); };
const step = p => p.evaluate(() => window.RoyalJourney.step());
const nev = p => p.evaluate(() => (window.RoyalJourney.reader() || {events:[]}).events.length);
const text = (p, sel) => p.textContent(sel).then(t => t.replace(/\s+/g, ' ').trim()).catch(() => '');

async function flight(p){ for(let k = 0; k < 80; k++){ const st = await p.evaluate(() => { const f = window.RoyalJourney.flight; if(!f) return null; const s = f.state, it = f.items[s.gate];
      return {ph:s.phase, gate:s.gate, k:it ? [...document.querySelectorAll('.rf-sign')].findIndex(d => d.dataset.letter === it.answer) : -1, go:!!document.querySelector('.rf-card.in .rf-go'), sum:!!document.querySelector('.rf-card.in .rf-sum')}; });
    if(st && st.go){ await p.dispatchEvent('.rf-card.in .rf-go', 'click'); if(st.sum) return; await p.waitForTimeout(250); continue; }
    if(!st || st.ph !== 'fly' || st.k < 0){ await p.waitForTimeout(200); continue; }
    await p.dispatchEvent('.rf-sign[data-k="' + st.k + '"]', 'pointerdown');
    await p.waitForFunction(g => { const f = window.RoyalJourney.flight; return !f || f.state.gate !== g || f.state.phase !== 'fly' || !!document.querySelector('.rf-card.in'); }, st.gate, {timeout:8000}).catch(() => {}); } }

module.exports = {chromium, srv, open, press, score, step, nev, text, flight, OLD, PUB, ok:(c, m) => ok(c, m), info:m => info(m), stats:() => ({gaps, errs})};
