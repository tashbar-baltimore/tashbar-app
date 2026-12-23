/* Kriyah Kingdom 2.0, Royal Messenger (ROYAL-BOARD seat C2; blueprint KRIYAH-2-ROYAL-JOURNEY.md section 4).
   A note arrives on Dot's scroll. He READS IT OUT LOUD; the grown-up beside him taps Right or Not yet.
   A right read delivers the note: it flies to the next door, and the door swings open on a new land. Every door
   opened brings the royal gate closer; when all are open, the gate opens. This is reading aloud, scored by a person:
   each attempt goes out as {mode:'read', verifiedBy:'adult'}. A machine never says the Hebrew (1.0 voice rule);
   the grown-up sees the expected sound in the strip, the boy does not.

   RoyalMessenger.play(host, {
     items: [{show:'בּ', say:'Beis'}...]   (the engine's read items: KriahCourse.lesson(i).ido / youdo / check with kind 'name' or 'read')
     onAttempt(ev), onEnd(summary), reader, voice:true, calm:false,
     strip: true    (true: Messenger draws its own grown-up strip, keys R and N. false: the journey's fixed strip calls api.mark())
   }) -> {mark('right'|'notyet'), stop()}
   Not yet: the note waits, the boy is told "Read it with your grown-up.", and the same note comes back 2 notes later.
   A note marked Not yet twice in a row is shown in parts (one beat at a time) the next time. */
(function (root) {
  'use strict';
  const VERSION = 'messenger-1';
  const ART = (root.ROYAL_ART || '../art/');
  const LANDS = ['garden', 'bridge', 'tower'], VIEW = { garden: 'kk-garden-open', bridge: 'kk-land-bridge-1', tower: 'kk-land-tower-1' };   // what each open door shows
  const RIGHT = ['You read it! Take it to the door.', 'Yes! The note goes to the door.', 'Well read. Off it goes!', 'Right! Deliver it.', 'You read the note. Go!'];
  const CSS = `
.rm{position:absolute;inset:0;overflow:hidden;background:#f6e7c8 center/cover no-repeat;font-family:Nunito,system-ui,sans-serif;user-select:none;-webkit-user-select:none}
.rm-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .9s}
.rm-shade{position:absolute;inset:0;background:linear-gradient(rgba(0,0,0,.05),rgba(0,0,0,.25))}
.rm-ask{position:absolute;left:50%;top:10px;transform:translateX(-50%);background:rgba(255,253,245,.95);border-radius:16px;padding:6px 18px;font-size:20px;font-weight:800;color:#3a2a10;z-index:30;white-space:nowrap;box-shadow:0 4px 16px rgba(0,0,0,.25)}
.rm-note{position:absolute;left:50%;top:54px;transform:translateX(-50%);width:min(56vw,460px);aspect-ratio:1100/700;z-index:25;transition:transform .7s cubic-bezier(.5,0,.3,1)}
.rm-note img{position:absolute;inset:0;width:100%;height:100%}
.rm-note .heb{position:absolute;left:14%;right:14%;top:22%;bottom:24%;display:flex;align-items:center;justify-content:center;gap:.35em;direction:rtl;font-family:'Noto Serif Hebrew','Frank Ruhl Libre',serif;font-weight:700;color:#1d1408;line-height:1.15;text-align:center;flex-wrap:wrap}
.rm-note .heb b{font-weight:700;padding:0 .04em;border-radius:8px}
.rm-note .heb b.on{background:#ffe27a}
.rm-note.shake{animation:rmshake .45s 2}
@keyframes rmshake{0%,100%{transform:translateX(-50%)}25%{transform:translateX(-53%) rotate(-2deg)}75%{transform:translateX(-47%) rotate(2deg)}}
.rm-doors{position:absolute;left:0;right:0;bottom:118px;display:flex;justify-content:center;gap:3vw;z-index:20}
.rm-door{position:relative;width:min(15vw,150px);aspect-ratio:825/1100;perspective:600px}
.rm-door img{position:absolute;inset:0;width:100%;height:100%}
.rm-door .land{position:absolute;left:19%;right:19%;top:14%;bottom:4%;border-radius:50% 50% 0 0/26% 26% 0 0;overflow:hidden;opacity:0;transition:opacity .6s}
.rm-door .land img{object-fit:cover}
.rm-door .half{transition:transform 1s ease-in-out}
.rm-door.open .l{transform:rotateY(-70deg);transform-origin:20% 50%}
.rm-door.open .r{transform:rotateY(70deg);transform-origin:80% 50%}
.rm-door.open .land{opacity:1}
.rm-door.next{filter:drop-shadow(0 0 14px #ffd34d)}
.rm-door .dots{position:absolute;left:0;right:0;bottom:-20px;text-align:center;font-size:14px;letter-spacing:3px;color:#fff;text-shadow:0 1px 3px #000}
.rm-fly{position:absolute;width:70px;z-index:40;pointer-events:none}
.rm-line{position:absolute;left:50%;top:46%;transform:translateX(-50%);font-size:24px;font-weight:800;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.7);z-index:35;opacity:0;transition:opacity .2s;white-space:nowrap;pointer-events:none}
.rm-line.on{opacity:1}
.rm-strip{position:absolute;left:0;right:0;bottom:0;height:104px;background:#2c2416;display:flex;align-items:center;justify-content:center;gap:16px;z-index:45;padding:0 12px;box-sizing:border-box}
.rm-strip .who{color:#e9dcc0;font-size:14px;max-width:220px;line-height:1.25}
.rm-strip .who b{color:#fff;font-size:18px}
.rm-strip button{font:800 22px Nunito,system-ui,sans-serif;min-width:150px;height:68px;border-radius:16px;border:0;cursor:pointer}
.rm-strip .ny{background:#e6e0d4;color:#3a2a10}.rm-strip .ok{background:#2e9e4f;color:#fff}
.rm-end{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;z-index:60;background:rgba(0,0,0,.25)}
.rm-end-card{background:rgba(255,253,245,.97);border-radius:22px;padding:20px 28px;text-align:center;max-width:min(440px,88vw);box-shadow:0 10px 40px rgba(0,0,0,.35)}
.rm-end-card h2{margin:0 0 6px;font-size:28px;color:#7a3e00}.rm-end-card p{margin:4px 0;font-size:18px;color:#3a2a10}
.rm-go{margin-top:14px;font:800 22px Nunito,system-ui,sans-serif;padding:12px 34px;border-radius:16px;border:0;background:#f5b400;color:#3a2200;cursor:pointer;box-shadow:0 4px 0 #b27f00}
@media (max-width:600px){.rm-note{width:84vw;top:50px}.rm-door{width:26vw}.rm-doors{bottom:122px}.rm-strip button{min-width:104px;font-size:19px}.rm-strip .who{max-width:110px;font-size:12px}.rm-ask{font-size:17px}.rm-line{font-size:19px}}
`;
  const NAMES = () => new Set(Object.values((root.KriahCourse && root.KriahCourse.NAME) || (root.ROYAL_PACK && root.ROYAL_PACK.NAME) || {}).map(x => String(x).toLowerCase()));
  function sid(t) { const C = root.KriahCourse; try { if (C && C.skillsOf) { const s = [...C.skillsOf(t, 'read')]; if (s.length) return s.join('+'); } return C && C.sid ? C.sid(t) : t; } catch (e) { return t; } }
  function beats(t) { const C = root.KriahCourse; try { if (C && C.clusters) return C.clusters(t).map(c => c.b + c.m); } catch (e) {} return Array.from(t); }

  function play(host, o) {
    o = o || {};
    const calm = !!o.calm || (root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const ownStrip = o.strip !== false, names = NAMES();
    let voiceOn = o.voice !== false;
    if (!document.getElementById('rm-css')) { const st = document.createElement('style'); st.id = 'rm-css'; st.textContent = CSS; document.head.appendChild(st); }
    const el = document.createElement('div'); el.className = 'rm'; el.setAttribute('aria-label', 'Royal Messenger');
    const doors = LANDS.map(l => `<div class="rm-door" data-land="${l}"><div class="land"><img alt="" src="${ART}${VIEW[l]}.webp"></div>
      <img class="half l" alt="" src="${ART}kk-door-${l}-left.webp"><img class="half r" alt="" src="${ART}kk-door-${l}-right.webp"><img alt="" src="${ART}kk-door-${l}-frame.webp"><div class="dots"></div></div>`).join('');
    el.innerHTML = `<img class="rm-bg" alt="" src="${ART}kk-courtyard.webp"><div class="rm-shade"></div>
      <div class="rm-ask">Read the note out loud.</div>
      <div class="rm-note"><img alt="" src="${ART}kk-scroll-open.webp"><div class="heb" lang="he" aria-live="polite"></div></div>
      <div class="rm-doors">${doors}</div><div class="rm-line"></div>` +
      (ownStrip ? `<div class="rm-strip" role="group" aria-label="Grown-up"><div class="who">Grown-up: it says<br><b class="exp"></b></div><button class="ny">Not yet (N)</button><button class="ok">Right (R)</button></div>` : '');
    host.appendChild(el);
    const $ = s => el.querySelector(s), note = $('.rm-note'), heb = $('.rm-note .heb'), line = $('.rm-line'), D = [...el.querySelectorAll('.rm-door')];

    const queue = (o.items || []).map(x => ({ show: x.show, say: x.say, skillId: x.skillId })), total = queue.length;
    const per = Math.max(1, Math.ceil(total / D.length)); let delivered = 0, first = 0, cur = null, busy = true, stopped = false, shownAt = 0;
    const misses = {}, log = [];
    const say = t => { if (!voiceOn || !root.speechSynthesis || /[\u0590-\u05FF]/.test(t) || String(t).toLowerCase().split(/[^a-z]+/).some(w => w && names.has(w))) return;
      try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = 0.92; speechSynthesis.speak(u); } catch (e) {} };
    const flash = (t, ms) => { line.textContent = t; line.classList.add('on'); clearTimeout(flash.t); flash.t = setTimeout(() => line.classList.remove('on'), ms || 1200); };
    function dots() { D.forEach((d, i) => { const got = Math.max(0, Math.min(per, delivered - i * per)); d.querySelector('.dots').textContent = '●'.repeat(got) + '○'.repeat(per - got);
      d.classList.toggle('next', Math.floor(delivered / per) === i); }); }
    function next() {
      if (stopped) return; if (!queue.length) return end();
      cur = queue.shift(); note.classList.remove('shake'); note.style.opacity = ''; note.style.transform = '';
      const parts = misses[cur.show] >= 2 ? beats(cur.show) : [cur.show];
      heb.innerHTML = parts.map((p, i) => `<b class="${parts.length > 1 && i === 0 ? 'on' : ''}">${p}</b>`).join('');
      const len = cur.show.replace(/\s/g, '').length, W = el.clientWidth < 600 ? el.clientWidth * 0.84 : Math.min(el.clientWidth * 0.56, 460);
      heb.style.fontSize = Math.round(Math.min(W * 0.26, W * 0.9 / Math.max(2, len * 0.62))) + 'px';
      if (parts.length > 1) { let k = 0; const bs = heb.querySelectorAll('b'); const step = () => { if (stopped || !cur) return; bs.forEach((b, i) => b.classList.toggle('on', i === k)); k = (k + 1) % (bs.length + 1); cur.tm = setTimeout(step, 1100); }; step(); }
      const exp = $('.rm-strip .exp'); if (exp) exp.textContent = cur.say;
      busy = false; shownAt = performance.now(); dots();
      if (log.length === 0) say('Read the note out loud.');
      root.__messenger.state = { phase: 'read', show: cur.show, say: cur.say, delivered, total };
    }
    function mark(result) {
      if (busy || stopped || !cur) return; busy = true; clearTimeout(cur.tm);
      const ok = result === 'right', aid = misses[cur.show] >= 2 ? 'parts' : misses[cur.show] ? 'retry' : 'none';
      const ev = { syntheticReaderKey: o.reader || 'made-up', skillId: cur.skillId || sid(cur.show), itemId: 'read|' + cur.show, mode: 'read', aidUsed: aid, verifiedBy: 'adult',
        result: ok ? 'right' : 'notyet', version: VERSION, at: new Date().toISOString(), ms: Math.round(performance.now() - shownAt) };
      log.push(ev); try { o.onAttempt && o.onAttempt(ev); } catch (e) {}
      root.__messenger.state = { phase: 'move', delivered, total };
      if (ok) {
        if (!misses[cur.show]) first++; misses[cur.show] = 0;
        const di = Math.min(D.length - 1, Math.floor(delivered / per)), door = D[di]; delivered++;
        flash(RIGHT[delivered % RIGHT.length], 1100); say(RIGHT[delivered % RIGHT.length]);
        const nr = note.getBoundingClientRect(), dr = door.getBoundingClientRect(), hr = el.getBoundingClientRect();
        const f = document.createElement('img'); f.className = 'rm-fly'; f.src = ART + 'kk-icon-scroll.webp'; f.alt = '';
        f.style.left = (nr.left - hr.left + nr.width / 2 - 35) + 'px'; f.style.top = (nr.top - hr.top + nr.height / 2 - 35) + 'px'; el.appendChild(f);
        note.style.opacity = '0.25';
        const dx = dr.left + dr.width / 2 - (nr.left + nr.width / 2), dy = dr.top + dr.height * 0.5 - (nr.top + nr.height / 2);
        const anim = f.animate([{ transform: 'translate(0,0) scale(1)' }, { transform: `translate(${dx * 0.5}px,${dy * 0.3 - 60}px) scale(1.15)` }, { transform: `translate(${dx}px,${dy}px) scale(.5)`, opacity: 0.2 }], { duration: calm ? 450 : 900, easing: 'ease-in-out' });
        anim.onfinish = () => { f.remove(); dots(); if (delivered % per === 0 || !queue.length) { door.classList.add('open'); flash('The door is open!', 1200); }
          setTimeout(next, (delivered % per === 0) ? 1300 : 350); };
      } else {
        misses[cur.show] = (misses[cur.show] || 0) + 1; if (!calm) { note.classList.remove('shake'); void note.offsetWidth; note.classList.add('shake'); }
        flash('Read it with your grown-up.', 1600); say('Read it with your grown-up.');
        queue.splice(Math.min(2, queue.length), 0, { show: cur.show, say: cur.say, skillId: cur.skillId });
        setTimeout(next, 1700);
      }
    }
    function end() {
      busy = true; root.__messenger.state = { phase: 'end', delivered, total }; D.forEach(d => d.classList.add('open'));
      const sum = { version: VERSION, items: total, readRight: delivered, firstTry: first, attempts: log.length, notYet: log.filter(e => e.result !== 'right').length, verifiedBy: 'adult' };
      const bg = $('.rm-bg'); bg.style.opacity = '0'; setTimeout(() => { bg.src = ART + 'kk-gate-open.webp'; bg.style.opacity = '1'; }, 500);
      $('.rm-ask').style.display = 'none'; note.style.display = 'none';
      const d = document.createElement('div'); d.className = 'rm-end';
      d.innerHTML = `<div class="rm-end-card"><h2>The gate is open!</h2><p>You read ${total} notes out loud.</p><p>${first} right the first time.</p><button class="rm-go">Next</button></div>`;
      setTimeout(() => { el.appendChild(d); const go = d.querySelector('.rm-go'); go.focus(); go.onclick = () => { try { o.onEnd && o.onEnd(sum); } catch (e) {} }; }, 900);
      say('The gate is open!'); root.__messenger.sum = sum;
    }
    function key(e) { if (!ownStrip || stopped) return; if (e.key === 'r' || e.key === 'R') { mark('right'); e.preventDefault(); } else if (e.key === 'n' || e.key === 'N') { mark('notyet'); e.preventDefault(); } }
    if (ownStrip) { $('.rm-strip .ok').onclick = () => mark('right'); $('.rm-strip .ny').onclick = () => mark('notyet'); root.addEventListener('keydown', key); }
    root.__messenger = { log, state: { phase: 'start' } };
    [ 'kk-gate-open', 'kk-icon-scroll' ].forEach(p => { const i = new Image(); i.src = ART + p + '.webp'; });
    dots(); setTimeout(next, 250);
    return { mark, stop() { stopped = true; root.removeEventListener('keydown', key); try { speechSynthesis.cancel(); } catch (e) {} el.remove(); }, voice(on) { voiceOn = !!on; } };
  }
  root.RoyalMessenger = { play, VERSION };
})(typeof window !== 'undefined' ? window : globalThis);
