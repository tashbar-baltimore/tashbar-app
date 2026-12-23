/* Kriyah Kingdom 2.0, Royal Flight (ROYAL-BOARD seat C; blueprint KRIYAH-2-ROYAL-JOURNEY.md section 4).
   He hears and sees a letter's name, then flies through the arch that shows that letter.
   RECOGNITION ONLY: every attempt is sent with mode 'recognize' and verifiedBy 'none'; it never counts as reading aloud.
   The flight saves nothing itself: the journey (seat A) gets each attempt through onAttempt and saves it.

   RoyalFlight.play(host, {
     items:   [{answer:'בּ', say:'Beis', choices:['בּ','ק']} | engine pick items {show:'בּ   ק', say:'Beis', answer:'בּ'}],
     goal:    'Alef and Beis',          // the line on the opening card
     onAttempt(ev), onEnd(summary),      // ev: {syntheticReaderKey, skillId, itemId, mode, aidUsed, verifiedBy, result, version, at, ms}
     reader:  'made-up key', voice: true, calm: false (true = no zoom or shake; also on prefers-reduced-motion)
   VOICE RULE (1.0 say.js, HoS 2026-12-17): a machine never says a letter's name or any Hebrew. Until the recorded
   voice exists (HOLD), the grown-up beside him reads the name on the card aloud; the browser voice says only plain English lines.
   }) -> {stop()}
   No countdown: the arches come close and wait until he chooses. Keys: Left/Right (or A/D) choose, Up/W/Space/Enter fly.
   Touch or click: tap an arch. A wrong arch: the right one lights, its name is said, and that letter comes back 2 turns later. */
(function (root) {
  'use strict';
  const VERSION = 'flight-1';
  const ART = (root.ROYAL_ART || '../art/');
  const PICS = { sky: 'kk-kingdom-map-t1', arch: 'kk-door-fortress-frame', back: 'game-hover-rescue-back-r2',
    left: 'game-hover-rescue-left', right: 'game-hover-rescue-right', boost: 'game-hover-rescue-boost' };
  const RIGHT = ['Yes! That is {n}.', 'You found {n}.', 'Right. {n}.', 'Good eyes. That is {n}.', 'Yes, {n}!', 'That is {n}. Well done.'];
  const FAST = ['Yes! Fast and right.', 'Right away. Great!', 'Quick and right!'];
  const CSS = `
.rf{position:absolute;inset:0;overflow:hidden;background:#9fd2f5;font-family:Nunito,system-ui,sans-serif;user-select:none;-webkit-user-select:none;touch-action:manipulation}
.rf-sky{position:absolute;inset:-4%;width:108%;height:108%;object-fit:cover;object-position:50% 70%;transform-origin:50% 78%;transition:transform 1.1s ease-out}
.rf-card{position:absolute;left:50%;top:12px;transform:translateX(-50%);background:rgba(255,253,245,.96);border-radius:18px;padding:8px 20px 10px;text-align:center;box-shadow:0 6px 22px rgba(0,0,0,.25);z-index:30;min-width:220px}
.rf-ask{font-size:20px;font-weight:800;color:#3a2a10}.rf-name{font-size:34px;font-weight:800;color:#7a3e00;line-height:1.1}
.rf-hint{font-size:14px;color:#5b4a30;margin-top:2px}
.rf-say{position:absolute;right:-50px;top:50%;transform:translateY(-50%);width:42px;height:42px;border-radius:50%;border:0;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.25);font-size:20px;cursor:pointer}
.rf-bar{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);width:min(420px,70%);height:12px;border-radius:8px;background:rgba(255,255,255,.55);z-index:30;overflow:hidden}
.rf-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#f5b400,#ffdf6b);transition:width .6s}
.rf-arch{position:absolute;left:0;top:0;transform-origin:50% 100%;cursor:pointer;z-index:10}
.rf-arch img{display:block;width:100%;height:auto;pointer-events:none}
.rf-disc{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);width:58%;aspect-ratio:1;border-radius:50%;background:radial-gradient(#fffaf0,#f3e2b8);border:5px solid #d9a42a;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.3)}
.rf-disc span{font-family:'Noto Serif Hebrew','Frank Ruhl Libre',serif;font-weight:700;color:#1d1408;line-height:1;direction:rtl}
.rf-arch.pick .rf-disc{border-color:#2b7bff;box-shadow:0 0 0 6px rgba(43,123,255,.45),0 4px 14px rgba(0,0,0,.3)}
.rf-arch.glow .rf-disc{border-color:#ffbf00;box-shadow:0 0 0 10px rgba(255,191,0,.6),0 0 40px #ffd34d}
.rf-arch.dim{opacity:.45}
.rf-me{position:absolute;bottom:4%;width:min(20vh,150px);transform:translateX(-50%);z-index:20;transition:left .22s ease-out;pointer-events:none}
.rf-me img{width:100%;display:block;filter:drop-shadow(0 10px 10px rgba(0,0,0,.35))}
.rf-me.wob{animation:rfwob .5s ease-in-out 2}
@keyframes rfwob{0%,100%{transform:translateX(-50%) rotate(0)}25%{transform:translateX(-56%) rotate(-9deg)}75%{transform:translateX(-44%) rotate(9deg)}}
.rf-say-line{position:absolute;left:50%;top:128px;transform:translate(-50%,0);font-size:26px;font-weight:800;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.6);z-index:40;pointer-events:none;opacity:0;transition:opacity .2s;text-align:center;white-space:nowrap}
.rf-say-line.on{opacity:1}
.rf-p{position:absolute;width:9px;height:9px;border-radius:50%;z-index:35;pointer-events:none}
.rf-end{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;z-index:50}
.rf-end-card{background:rgba(255,253,245,.97);border-radius:22px;padding:22px 28px;text-align:center;max-width:min(440px,88vw);box-shadow:0 10px 40px rgba(0,0,0,.35)}
.rf-end-card h2{margin:0 0 6px;font-size:28px;color:#7a3e00}.rf-end-card p{margin:4px 0;font-size:18px;color:#3a2a10}
.rf-go{margin-top:14px;font:800 22px Nunito,system-ui,sans-serif;padding:12px 34px;border-radius:16px;border:0;background:#f5b400;color:#3a2200;cursor:pointer;box-shadow:0 4px 0 #b27f00}
.rf-keys{position:absolute;left:12px;bottom:30px;font-size:13px;color:#fff;background:rgba(0,0,0,.35);padding:4px 10px;border-radius:10px;z-index:30}
@media (max-width:600px){.rf-name{font-size:28px}.rf-ask{font-size:17px}.rf-keys{display:none}.rf-say-line{font-size:21px}}
`;
  function shuffle(a, r) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function norm(it) { const choices = it.choices || String(it.show || '').trim().split(/\s+/); return { answer: it.answer, say: it.say, skillId: it.skillId, choices: choices.length > 1 ? choices : [it.answer] }; }
  function sid(t) { const C = root.KriahCourse; try { return C && C.sid ? C.sid(t) : 'L:' + t; } catch (e) { return 'L:' + t; } }

  function play(host, o) {
    o = o || {};
    const calm = !!o.calm || (root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
    let voiceOn = o.voice !== false;
    const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
    if (!document.getElementById('rf-css')) { const st = document.createElement('style'); st.id = 'rf-css'; st.textContent = CSS; document.head.appendChild(st); }
    const el = document.createElement('div'); el.className = 'rf'; el.setAttribute('role', 'application'); el.setAttribute('aria-label', 'Royal Flight');
    el.innerHTML = `<img class="rf-sky" alt="" src="${ART}${PICS.sky}.webp">
      <div class="rf-card" aria-live="polite"><div class="rf-ask">Fly to</div><div class="rf-name"></div><div class="rf-hint">Grown-up: say the name.</div></div>
      <div class="rf-me"><img alt="You, flying" src="${ART}${PICS.back}.webp"></div>
      <div class="rf-say-line"></div><div class="rf-bar"><i></i></div><div class="rf-keys">← → choose · ↑ fly</div>`;
    host.appendChild(el);
    const $ = s => el.querySelector(s), sky = $('.rf-sky'), me = $('.rf-me'), meImg = me.querySelector('img'), line = $('.rf-say-line');
    Object.values(PICS).forEach(p => { const i = new Image(); i.src = ART + p + '.webp'; });

    const queue = (o.items || []).map(norm), total = queue.length;
    let lane = 0, arches = [], cur = null, phase = 'idle', shownAt = 0, done = 0, first = 0, tries = 0, lastRight = -1, stopped = false, wrongNow = false, fast = 0;
    const log = [];
    const NAMES = new Set(Object.values((root.KriahCourse && root.KriahCourse.NAME) || (root.ROYAL_PACK && root.ROYAL_PACK.NAME) || {}).map(x => String(x).toLowerCase()));
    const say = t => { if (!voiceOn || !root.speechSynthesis || /[\u0590-\u05FF]/.test(t) || String(t).toLowerCase().split(/[^a-z]+/).some(w => w && NAMES.has(w))) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = 0.9; speechSynthesis.speak(u); } catch (e) {} };
    const flash = (t, ms) => { line.textContent = t; line.classList.add('on'); clearTimeout(flash.t); flash.t = setTimeout(() => line.classList.remove('on'), ms || 1100); };
    
    function geom() { const W = el.clientWidth, H = el.clientHeight; return { W, H, phone: W < 600 }; }
    function laneX(i, n) { const { W, phone } = geom(); const gap = Math.min(phone ? W * (n > 2 ? 0.31 : 0.44) : W * 0.24, 330); return W / 2 + (i - (n - 1) / 2) * gap; }
    function place(a, z) {   // z: 0 far away, 0.85 waiting in front of him, 1.25 flown through
      const { W, H, phone } = geom(); const n = arches.length, base = Math.min(phone ? W * (n > 2 ? 0.3 : 0.4) : W * 0.17, H * 0.32, 260);
      const s = 0.22 + z * 0.92, w = base * s, x = laneX(a.i, arches.length), x0 = W / 2 + (x - W / 2) * (0.35 + 0.65 * z);
      const yb = H * (0.40 + z * 0.34);
      a.el.style.width = w + 'px'; a.el.style.transform = `translate(${x0 - w / 2}px, ${yb - w * 1.333}px)`;
      a.el.style.zIndex = String(10 + Math.round(z * 10)); a.el.style.opacity = z > 1.05 ? String(Math.max(0, 1 - (z - 1.05) * 5)) : '';
      a.span.style.fontSize = (w * 0.36) + 'px';
    }
    function moveMe() { const n = arches.length || 2; me.style.left = laneX(lane, n) + 'px'; arches.forEach((a, i) => a.el.classList.toggle('pick', i === lane && phase === 'wait')); }
    function pose(p) { meImg.src = ART + PICS[p] + '.webp'; }

    function next() {
      if (stopped) return;
      arches.forEach(a => a.el.remove()); arches = [];
      if (!queue.length) return end();
      cur = queue.shift(); tries = 0; wrongNow = false;
      let ch = shuffle(cur.choices.slice(), rnd);
      if (ch.length > 1 && ch.indexOf(cur.answer) === lastRight) { const k = ch.indexOf(cur.answer), m = (k + 1) % ch.length; [ch[k], ch[m]] = [ch[m], ch[k]]; }
      $('.rf-name').textContent = cur.say;
      arches = ch.map((t, i) => { const a = document.createElement('div'); a.className = 'rf-arch'; a.setAttribute('role', 'button');
        a.setAttribute('aria-label', 'Arch ' + (i + 1)); a.innerHTML = `<img alt="" src="${ART}${PICS.arch}.webp"><div class="rf-disc"><span lang="he" dir="rtl">${t}</span></div>`;
        el.insertBefore(a, me); const o2 = { el: a, span: a.querySelector('span'), t, i, z: 0 };
        a.addEventListener('pointerdown', e => { e.preventDefault(); if (phase !== 'wait' && phase !== 'come') return; lane = i; moveMe(); fly(); });
        return o2; });
      if (lane >= arches.length) lane = Math.floor(arches.length / 2);
      phase = 'come'; moveMe(); say(cur.say);
      const t0 = performance.now(), dur = calm ? 600 : 1500;
      (function come(now) { if (stopped || phase !== 'come') return; const k = Math.min(1, (now - t0) / dur), z = 0.85 * (1 - Math.pow(1 - k, 2));
        arches.forEach(a => { a.z = z; place(a, z); }); if (k < 1) requestAnimationFrame(come); else { phase = 'wait'; shownAt = performance.now(); moveMe(); } })(t0);
    }
    function fly() {
      if (phase !== 'wait' && phase !== 'come') return;
      if (phase === 'come') shownAt = performance.now();
      phase = 'fly'; moveMe(); const chosen = arches[lane], ok = chosen.t === cur.answer, ms = Math.round(performance.now() - shownAt);
      tries++;
      const ev = { syntheticReaderKey: o.reader || 'made-up', skillId: cur.skillId || sid(cur.answer), itemId: 'flight|' + cur.answer + '|' + cur.choices.join(','), mode: 'recognize',
        aidUsed: cur.retry ? 'retry' : 'none', verifiedBy: 'none', result: ok ? 'right' : 'notyet', version: VERSION, at: new Date().toISOString(), ms };
      log.push(ev); try { o.onAttempt && o.onAttempt(ev); } catch (e) {}
      if (ok) {
        const quick = tries === 1 && !cur.retry && ms < 2500; if (tries === 1 && !cur.retry) first++; done++; lastRight = lane; if (quick) fast++;
        pose(quick && !calm ? 'boost' : 'back');
        const t0 = performance.now(), dur = calm ? 350 : 650;
        (function through(now) { if (stopped) return; const k = Math.min(1, (now - t0) / dur), z = 0.85 + k * 0.45;
          arches.forEach(a => place(a, a === chosen ? z : 0.85 + k * 0.3)); if (k < 1) requestAnimationFrame(through); })(t0);
        sparks(chosen, quick ? 26 : 14);
        const msg = (quick ? FAST[done % FAST.length] : RIGHT[done % RIGHT.length]).replace('{n}', cur.say); flash(msg, 1000);
        $('.rf-bar i').style.width = Math.round(100 * done / total) + '%';
        if (!calm) sky.style.transform = `scale(${1 + 0.5 * done / total}) translateY(${-4 * done / total}%)`;
        setTimeout(() => { pose('back'); next(); }, calm ? 900 : 1000);
      } else {
        wrongNow = true; chosen.el.classList.add('dim'); const good = arches.find(a => a.t === cur.answer); good.el.classList.add('glow');
        if (!calm) { me.classList.remove('wob'); void me.offsetWidth; me.classList.add('wob'); }
        pose(lane < arches.indexOf(good) ? 'right' : 'left');
        flash('This is ' + cur.say + '.', 1700);
        const again = { answer: cur.answer, say: cur.say, skillId: cur.skillId, choices: cur.choices.slice(), retry: true };
        queue.splice(Math.min(2, queue.length), 0, again);
        setTimeout(() => { pose('back'); me.classList.remove('wob'); next(); }, 2300);
      }
    }
    function sparks(a, n) {
      if (calm) return; const r = a.el.getBoundingClientRect(), h = el.getBoundingClientRect();
      const cx = r.left - h.left + r.width / 2, cy = r.top - h.top + r.height * 0.44;
      for (let k = 0; k < n; k++) { const p = document.createElement('div'); p.className = 'rf-p'; p.style.background = ['#ffd34d', '#ffb300', '#fff3b0', '#ff8a00'][k % 4];
        p.style.left = cx + 'px'; p.style.top = cy + 'px'; el.appendChild(p); const ang = (k / n) * Math.PI * 2, d = 40 + rnd() * 70;
        p.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(ang) * d}px,${Math.sin(ang) * d}px) scale(.3)`, opacity: 0 }], { duration: 700, easing: 'ease-out' }).onfinish = () => p.remove(); }
    }
    function end() {
      phase = 'end'; arches.forEach(a => a.el.remove()); $('.rf-card').style.display = 'none'; $('.rf-keys').style.display = 'none';
      const sum = { version: VERSION, items: total, right: done, firstTry: first, fast, attempts: log.length, recognizeOnly: true };
      const d = document.createElement('div'); d.className = 'rf-end';
      d.innerHTML = `<div class="rf-end-card"><h2>You reached the castle!</h2><p>You found ${total} letters.</p><p>${first} on the first try.</p><button class="rf-go">Next</button></div>`;
      el.appendChild(d); say('You reached the castle!');
      if (!calm) for (let k = 0; k < 5; k++) setTimeout(() => sparks({ el: { getBoundingClientRect: () => { const h = el.getBoundingClientRect(); return { left: h.left + h.width * (0.2 + 0.6 * rnd()), top: h.top + h.height * (0.1 + 0.25 * rnd()), width: 0, height: 0 }; } } }, 30), k * 260);
      const go = d.querySelector('.rf-go'); go.focus(); go.onclick = () => { try { o.onEnd && o.onEnd(sum); } catch (e) {} };
      root.__flight = Object.assign(root.__flight || {}, { sum });
    }
    function key(e) {
      if (stopped || phase === 'end') return; const k = e.key;
      if (k === 'ArrowLeft' || k === 'a' || k === 'A') { if (phase === 'wait' || phase === 'come') { lane = Math.max(0, lane - 1); moveMe(); } e.preventDefault(); }
      else if (k === 'ArrowRight' || k === 'd' || k === 'D') { if (phase === 'wait' || phase === 'come') { lane = Math.min(arches.length - 1, lane + 1); moveMe(); } e.preventDefault(); }
      else if (k === 'ArrowUp' || k === 'w' || k === 'W' || k === ' ' || k === 'Enter') { fly(); e.preventDefault(); }
    }
    root.addEventListener('keydown', key);
    const onResize = () => { arches.forEach(a => place(a, a.z || 0.85)); moveMe(); }; root.addEventListener('resize', onResize);
    root.__flight = { log, state: () => ({ phase, lane, cur: cur && { answer: cur.answer, say: cur.say, choices: arches.map(a => a.t) }, done, first, total }) };
    setTimeout(next, 300);
    return { stop() { stopped = true; root.removeEventListener('keydown', key); root.removeEventListener('resize', onResize); try { speechSynthesis.cancel(); } catch (e) {} el.remove(); },
      voice(on) { voiceOn = !!on; } };
  }
  root.RoyalFlight = { play, VERSION };
})(typeof window !== 'undefined' ? window : globalThis);
