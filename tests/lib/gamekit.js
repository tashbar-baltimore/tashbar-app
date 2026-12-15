/* THE GAME KIT's WORLD (games master prompt 2.0, Part 4, gate 0 b; src/GameKitStage.html; board row G-KIT).
   page(pg): on the real student page, with three.js served from web/vendor/three/ the way the site serves it:
     - TLStage is there, and three.js loads from our own site (/vendor/three/three.module.min.js);
     - every painted texture (TLStage.TEX) tiles with no seam: the colour jump across each wrap edge is under 1.5 times a normal jump
       between neighbouring columns or rows (the same score as tools/game-art/tile-check.js);
     - a stage with each sky mood, ground, a stone block, a cut-out and an answer plate draws with NO plain shape (every mesh wears a
       texture; Art Bible 1.2), within the budget (at most 250 draw calls, 400,000 triangles; Art Bible 1.10), and the plate's text
       height on screen is measured (B4);
     - with no three.js (no WebGL, or the file cannot be reached) the stage gives the flat version, never an error;
     - destroy() leaves nothing behind;
     - a painted model (art/models) loads through stage.model with three.js's GLTFLoader from web/vendor/three, wearing its paintings;
     - every texture id names its real painting (TLStage.FILES), and that file is in art/pics;
     - a painting that arrives after the first frame replaces the drawn texture (three.js sizes a texture once, at its first upload).
   Returns { fails, oks }. */
const fs = require('fs'), path = require('path');
const VENDOR = path.join(__dirname, '..', '..', 'web', 'vendor', 'three');

async function page(pg) {
  const fails = [], oks = [], f = m => fails.push('game kit world: ' + m);
  if (!fs.existsSync(path.join(VENDOR, 'three.module.min.js')) || !fs.existsSync(path.join(VENDOR, 'LICENSE'))) f('web/vendor/three/three.module.min.js and its LICENSE must be in the project');
  const serve = r => { const u = new URL(r.request().url()), file = path.join(VENDOR, path.basename(u.pathname));
    return fs.existsSync(file) ? r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(file, 'utf8') }) : r.abort(); };
  await pg.route('**/vendor/three/**', serve);
  try {
    const r = await pg.evaluate(async () => {
      const out = { bad: [], seams: {}, moods: {} }, bad = m => out.bad.push(m), sleep = ms => new Promise(x => setTimeout(x, ms));
      if (!window.TLStage) { bad('TLStage is missing (src/GameKitStage.html did not load)'); return out; }
      /* seams */
      for (const id of TLStage.TEX) {
        const c = TLStage.paint(id), W = c.width, H = c.height, d = c.getContext('2d').getImageData(0, 0, W, H).data;
        const at = (x, y, k) => d[(y * W + x) * 4 + k], diff = (a, b, c2, e) => Math.abs(at(a, b, 0) - at(c2, e, 0)) + Math.abs(at(a, b, 1) - at(c2, e, 1)) + Math.abs(at(a, b, 2) - at(c2, e, 2));
        const col = (a, b) => { let s = 0; for (let y = 0; y < H; y++) s += diff(a, y, b, y); return s / H; }, row = (a, b) => { let s = 0; for (let x = 0; x < W; x++) s += diff(x, a, x, b); return s / W; };
        const norm = (j, n) => { const v = []; for (let i = 0; i < n - 1; i += Math.max(1, Math.floor(n / 64))) v.push(j(i, i + 1)); v.sort((p, q) => p - q); return Math.max(v[Math.floor(v.length * 0.9)] || 0, 6); };
        const sx = col(W - 1, 0) / norm(col, W), sy = row(H - 1, 0) / norm(row, H); out.seams[id] = [+sx.toFixed(2), +sy.toFixed(2)];
        if (!(sx < 1.5 && sy < 1.5)) bad('the ' + id + ' texture shows a seam when it repeats (' + sx.toFixed(2) + ', ' + sy.toFixed(2) + '; under 1.5)');
      }
      /* a stage for every mood */
      const T = await TLStage.ready(); out.three = !!T;
      for (const mood of TLStage.MOODS) {
        const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;top:0;width:800px;height:450px;z-index:99999'; document.body.appendChild(el);
        try {
          const mk = TLStage.make(el, { mood });
          if (!/gradient/.test(el.style.backgroundImage)) bad(mood + ': the mood\'s sky shows at once, while three.js and the world load (no flat screen)');
          const S = await mk;
          if (!T) { if (!S.flat) bad('with no three.js the stage must be the flat one'); S.start(); S.destroy(); el.remove(); continue; }
          if (S.flat) { bad('three.js loaded but the stage is flat (' + mood + ')'); S.destroy(); el.remove(); continue; }
          const K = S.THREE; S.ground('sand', 200);
          const b = S.box(4, 3, 2, 'stone'); b.position.set(-4, 1.5, -6); S.scene.add(b);
          const pc = document.createElement('canvas'); pc.width = 64; pc.height = 128; const x = pc.getContext('2d'); x.fillStyle = '#6a3b1a'; x.beginPath(); x.ellipse(32, 70, 22, 54, 0, 0, 7); x.fill();
          const cut = S.cutout(pc, 1.8); cut.position.set(2, 0, -4); S.scene.add(cut);
          const p = S.plate('Answer'); p.position.set(0, 2.6, 5); S.scene.add(p);
          if (S.canvas.style.opacity !== '0') bad(mood + ': the canvas stays hidden until its first frame is drawn (no black flash)');
          S.start(); await sleep(900); for (let t = 0; t < 21 && getComputedStyle(S.canvas).opacity !== '1'; t++) await sleep(100);   /* the fade is a 0.45 s transition; a busy machine may need longer (up to 3 s) */
          if (getComputedStyle(S.canvas).opacity !== '1') bad(mood + ': the canvas fades in once its first frame is drawn (opacity ' + getComputedStyle(S.canvas).opacity + ')');
          const st = S.stats(), px = S.px(p); out.moods[mood] = { fps: st.fps, calls: st.calls, tris: st.tris, px: Math.round(px) };
          if (st.plain.length) bad(mood + ': plain shapes with no texture: ' + st.plain.slice(0, 4).join(', '));
          if (st.calls > 250 || st.tris > 400000) bad(mood + ': over the budget (' + st.calls + ' draw calls, ' + st.tris + ' triangles)');
          if (!(px > 20)) bad(mood + ': the answer plate\'s text height on screen could not be measured (' + px + ')');
          S.destroy(); if (el.querySelector('canvas')) bad(mood + ': destroy() left the canvas behind');
        } catch (e) { bad(mood + ': ' + String(e).slice(0, 160)); }
        el.remove();
      }
      /* hold: a game that waits for its models keeps the canvas hidden until it calls S.show() */
      if (T) { const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;top:0;width:400px;height:300px;z-index:99999'; document.body.appendChild(el);
        try { const S = await TLStage.make(el, { mood: 'day', hold: true }); S.start(); await sleep(400); const o1 = getComputedStyle(S.canvas).opacity; S.show(); let o2 = ''; for (let t = 0; t < 30 && o2 !== '1'; t++) { await sleep(100); o2 = getComputedStyle(S.canvas).opacity; }   /* the fade is a 0.45 s transition; a busy machine may need longer, so wait up to 3 s */
          if (o1 !== '0' || o2 !== '1') bad('hold: the canvas stays hidden until the game calls S.show() (opacity ' + o1 + ' then ' + o2 + ')'); S.destroy(); } catch (e) { bad('hold: ' + String(e).slice(0, 160)); }
        el.remove(); }
      /* the flat version on request */
      const el = document.createElement('div'); el.style.cssText = 'width:300px;height:200px'; document.body.appendChild(el);
      try { const F = await TLStage.make(el, { flat: true, mood: 'night' }); F.start(); if (!F.flat || !el.querySelector('canvas')) bad('the flat version must draw on a canvas'); F.destroy(); } catch (e) { bad('flat: ' + String(e).slice(0, 120)); }
      el.remove();
      return out;
    });
    r.bad.forEach(f);
    /* THE VOICE and THE DIRECTOR (src/GameKitPlay.html) */
    const v = await pg.evaluate(async () => {
      const bad = [], sleep = ms => new Promise(x => setTimeout(x, ms));
      if (!window.TLVoice || !window.TLDirector) return { bad: ['TLVoice or TLDirector is missing (src/GameKitPlay.html did not load)'] };
      TLVoice.quiet(true); TLVoice.start();
      TLVoice.say('An extra line that is quite long and keeps going for a while', { dur: 1.2 }); await sleep(200);
      TLVoice.say('Where does it live?', { q: true, dur: 0.6 }); TLVoice.say('Where does it live?', { q: true, dur: 0.6 });
      TLVoice.say('Another extra line', { dur: 0.4, stale: 3 }); TLVoice.say('Another extra line', { dur: 0.4 });
      await sleep(2600); const L = TLVoice.log();
      for (let i = 1; i < L.length; i++) if (L[i].t < L[i - 1].t + L[i - 1].dur - 0.05) bad.push('two voices at once: "' + L[i - 1].text + '" and "' + L[i].text + '"');
      if (!L.some(l => l.q && l.t < 0.5)) bad.push('a question line must go first, stopping an extra line (log ' + JSON.stringify(L) + ')');
      if (L.filter(l => /Another extra/.test(l.text)).length > 1) bad.push('a line was said twice at once');
      if (TLVoice.lead('Where does it live?') < 3) bad.push('lead() must be at least 3 s (B5)');
      TLVoice.cancel(); TLVoice.quiet(false);
      const P = [{ id: 'gates', hard: true }, { id: 'stones', calm: true }, { id: 'market' }, { id: 'camel', calm: true }, { id: 'cave', hard: true }, { id: 'storm', hard: true }, { id: 'bridge' }, { id: 'oasis', calm: true }];
      const D = TLDirector.make({ pieces: P, key: 'gamekit-test', seed: 4242 }); let prev = '';
      for (let r = 0; r < 25; r++) { const seq = D.run(), ids = seq.map(p => p.id).join(',');
        if (seq.length < 6 || seq.length > 8) bad.push('a run must have 6-8 set pieces (got ' + seq.length + ')');
        for (let i = 1; i < seq.length; i++) { if (seq[i].id === seq[i - 1].id) bad.push('the same set piece twice in a row: ' + ids); if (seq[i - 1].hard && !seq[i].calm) bad.push('no calm piece after a hard one: ' + ids); }
        if (ids === prev) bad.push('two runs in a row are the same: ' + ids); prev = ids; }
      D.run(); D.mark('gates'); await sleep(50); D.mark('owl'); const g = D.fresh(0.5); if (!(g > 0.3 && g < 0.6)) bad.push('fresh() must give the longest stretch with nothing new (got ' + g + ')');
      try { localStorage.removeItem('tl-dir-gamekit-test'); } catch (e) {}
      return { bad };
    });
    v.bad.forEach(f);
    if (r.three) {   /* a painted model loads through the kit, wearing its paintings; a missing one gives null, never an error */
      if (!fs.existsSync(path.join(VENDOR, 'GLTFLoader.js')) || !fs.existsSync(path.join(VENDOR, 'BufferGeometryUtils.js'))) f('web/vendor/three/GLTFLoader.js and BufferGeometryUtils.js must be in the project');
      const ART = path.join(__dirname, '..', '..', 'art'), lib = r2 => { const u = new URL(r2.request().url()), m = /^\/(models|pics)\/([a-z0-9-]+\.(glb|webp))$/.exec(u.pathname), file = m && path.join(ART, m[1], m[2]);
        return file && fs.existsSync(file) ? r2.fulfill({ contentType: m[3] === 'glb' ? 'model/gltf-binary' : 'image/webp', body: fs.readFileSync(file) }) : r2.abort(); };
      await pg.route(/\/(models|pics)\//, lib);
      const md = await pg.evaluate(async () => {
        const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;top:0;width:320px;height:240px'; document.body.appendChild(el);
        const S = await TLStage.make(el, { mood: 'day' }); const out = {};
        try { const o = await S.model('game-stone-2'), none = await S.model('no-such-model');
          let meshes = 0, painted = 0; if (o) o.traverse(k => { if (k.isMesh) { meshes++; if (k.material && k.material.map) painted++; } });
          out.meshes = meshes; out.painted = painted; out.none = none; } catch (e) { out.err = String(e).slice(0, 200); }
        S.destroy(); el.remove(); return out; });
      await pg.unroute(/\/(models|pics)\//, lib);
      if (md.err) f('stage.model crashed: ' + md.err);
      else if (!md.meshes) f('stage.model("game-stone-2") gave no model');
      else if (md.painted < md.meshes) f('stage.model("game-stone-2"): ' + (md.meshes - md.painted) + ' of ' + md.meshes + ' parts wear no painting');
      if (md.none !== null && !md.err) f('stage.model of a missing id must give null');
      if (!md.err && md.meshes) oks.push('game kit world: painted models load through stage.model (game-stone-2: ' + md.meshes + ' painted parts); a missing one gives null');
    }
    if (r.three) {   /* shine: metals get a painted room to reflect; without it, none; destroy frees it */
      const sh = await pg.evaluate(async () => { const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;top:0;width:200px;height:150px'; document.body.appendChild(el);
        const a = await TLStage.make(el, { mood: 'gold', shine: true }), b = await TLStage.make(el, { mood: 'gold' });
        const out = { a: !!(a.scene && a.scene.environment), b: !!(b.scene && b.scene.environment), sun: !!(a.sun && a.sun.shadow) }; a.destroy(); out.freed = !a.envTarget; b.destroy(); el.remove(); return out; });
      if (!sh.a || sh.b) f('shine: a stage made with shine must have a room to reflect, and one without must not (got ' + JSON.stringify(sh) + ')');
      if (!sh.sun) f('stage.sun must be the sun (for indoor shadow boxes)');
      if (!sh.freed) f('shine: destroy() must free the reflection room');
      else oks.push('game kit world: shine gives metals a room to reflect; stage.sun is there; destroy frees it');
    }
    if (r.three) {   /* a painting that arrives after the first frame still shows: three.js (r160) sizes a texture once, at its first upload,
                        so the 1024 px painting must get a fresh texture, not go into the 512 px drawn one (a fresh page: the paintings are shared per page) */
      const p2 = await pg.context().newPage(), PICS = path.join(__dirname, '..', '..', 'art', 'pics'); let open; const gate = new Promise(x => { open = x; });
      try {
        const home = pg.url(), html = await pg.evaluate(() => fetch(location.href).then(x => x.text()));   /* the same student page, through the first page's own route */
        await p2.route('**/*', async r2 => { const u = r2.request().url(), pn = new URL(u).pathname; if (u === home) return r2.fulfill({ contentType: 'text/html', body: html });
          if (/\/vendor\/three\//.test(pn)) return serve(r2);
          if (/^\/pics\/game-tex-[a-z]+\.webp$/.test(pn)) { await gate; const file = path.join(PICS, path.basename(pn)); return fs.existsSync(file) ? r2.fulfill({ contentType: 'image/webp', body: fs.readFileSync(file) }) : r2.abort(); }
          return r2.abort(); });
        await p2.goto(home); await p2.waitForFunction(() => window.TLStage, null, { timeout: 20000 });
        const st = await p2.evaluate(async () => { const T = await TLStage.ready(); if (!T) return { skip: 'no three.js' };
          const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;top:0;width:320px;height:240px'; document.body.appendChild(el);
          const S = await TLStage.make(el, { mood: 'day' }), gl = S.renderer.getContext(), log = []; if (!gl.texStorage2D) { S.destroy(); el.remove(); return { skip: 'no texStorage2D (WebGL1)' }; }
          const o = gl.texStorage2D, o2 = gl.texSubImage2D, sub = []; gl.texStorage2D = function (tg, lv, f2, w, h) { log.push(w); return o.apply(gl, arguments); }; gl.texSubImage2D = function () { const src = arguments[6]; if (arguments.length === 7 && arguments[1] === 0 && src && src.width) sub.push(src.width); return o2.apply(gl, arguments); };
          const b = S.box(2, 2, 2, 'stone'); S.scene.add(b); S.start(); await new Promise(x => setTimeout(x, 600)); window.__late = { S: S, el: el, log: log, sub: sub }; const n0 = sub.length; window.__late.n0 = n0; return { first: log.slice() }; });
        if (st.skip) oks.push('game kit world: a late painting was not checked here (' + st.skip + ')');
        else { open();
          const late = await p2.evaluate(async () => { const L = window.__late; for (let i = 0; i < 30 && L.sub.length <= L.n0; i++) await new Promise(x => setTimeout(x, 100)); await new Promise(x => setTimeout(x, 600)); const out = { store: L.log.slice(), sub: L.sub.slice(L.n0) }; L.S.destroy(); L.el.remove(); return out; });   /* the uploads after the paintings were let in */
          if (!st.first.some(w => w === 512)) f('a late painting: the drawn 512 px stone was never uploaded before the painting arrived (got ' + JSON.stringify(st.first) + '), so the check did not run');
          else if (!late.sub.length) f('a painting that arrives after the first frame must be uploaded in place of the drawn texture (no upload came after the paintings arrived)');
          else if (late.sub.some(w => w > Math.max.apply(null, late.store))) f('a painting that arrives after the first frame must fit the texture it goes into: three.js sizes a texture once, at its first upload (stored at ' + JSON.stringify(late.store) + ' px, a ' + Math.max.apply(null, late.sub) + ' px picture was put in, so the boy still sees the drawn one)');
          else oks.push('game kit world: a painting that arrives after the first frame goes into the drawn texture at its size (' + late.sub.length + ' uploads, stored at ' + JSON.stringify(late.store) + ' px)'); }
      } catch (e) { f('a late painting: the check crashed: ' + String(e).slice(0, 200)); } finally { open(); await p2.close(); }
    }
    const files = await pg.evaluate(() => ({ tex: window.TLStage ? TLStage.TEX : [], files: (window.TLStage && TLStage.FILES) || {} }));
    files.tex.forEach(id => { const n = files.files[id]; if (!n) f('texture "' + id + '" has no real painting in TLStage.FILES');
      else if (!fs.existsSync(path.join(__dirname, '..', '..', 'art', 'pics', n))) f('texture "' + id + '": its painting art/pics/' + n + ' is missing'); });
    if (!r.three) oks.push('game kit world: three.js could not start here (no WebGL): only the flat version was checked');
    oks.push('game kit voice and director: one voice at a time, questions first, 3 s lead; runs of 6-8 pieces, none twice in a row, calm after hard, never the same order twice');
    oks.push('game kit world: ' + Object.keys(r.seams).length + ' painted textures tile with no seam; stages in every mood ' + JSON.stringify(r.moods) + ' with no plain shape, within the budget');
  } catch (e) { f('crashed: ' + String(e).slice(0, 200)); }
  await pg.unroute('**/vendor/three/**', serve);
  return { fails, oks };
}
module.exports = { page };
