/* Quiz Showdown — the Game Maker.
   Make a game by typing, or make one from the lessons (boards/lesson-bank.js: each lesson becomes a category).
   Save it in My games, play it, or download it as one file to email. */
(function(){
'use strict';
const Q = window.QS, {$, $$, esc, money, shuffle} = Q;
const app = $('#app'), ov = $('#ov');
let PRISTINE = '';             // this page as it was loaded, to make a game file from
let M = null, ui = null;       // the game being made, and the maker's own state
const msg = (t, err) => { const el = $('#mkMsg'); if (el) { el.textContent = t || ''; el.classList.toggle('err', !!err); } };
const emptyClue = () => ({q:'', a:''});
/* a lesson name short enough for a category: cut at a word, never in the middle of one */
function shortName(n){
  n = String(n).replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim(); if (n.length <= 26) return n;
  let cut = n.slice(0, 27).replace(/\s+\S*$/, '').replace(/[\s,:;·-]+$/, '');
  cut = cut.replace(/\s+(and|with|of|the|a|an|to|in|for|on|by|from)$/i, '');
  return cut || n.slice(0, 26);
}

function blank(){
  return {id:'', title:{top:'THE', main:'BIG QUIZ', sub:'SHOWDOWN'}, tagline:'', emoji:'🎤', theme:'studio', music:'gameshow',
    values:[100,200,300,400,500].slice(0, 4),
    cats:Array.from({length:4}, () => ({name:'', emoji:'', clues:Array.from({length:4}, emptyClue)})), final:{cat:'', q:'', a:''}};
}
function copyOf(b){
  const c = JSON.parse(JSON.stringify(b)); c.id = '';
  return c;
}
/* a game file must have this shape; throws if not */
function check(b){
  if (!b || !b.title || !Array.isArray(b.cats) || b.cats.length < 1) throw new Error('not a game');
  b.title = {top:String(b.title.top || ''), main:String(b.title.main || 'QUIZ'), sub:String(b.title.sub || '')};
  b.cats.forEach(c => { if (!Array.isArray(c.clues) || !c.clues.length) throw new Error('no questions'); c.name = String(c.name || '');
    c.clues.forEach(k => { k.q = String(k.q || ''); k.a = String(k.a || ''); }); });
  if (b.final && !b.final.q) b.final = null;
  return b;
}
function keep(b){
  const list = Q.myGames().filter(x => x.id !== b.id); list.unshift(b);
  return Q.setMyGames(list);
}

/* ---------- the maker screen ---------- */
function edit(b){
  Q.closeOv(); Q.stopMusic();
  M = b; M.final = M.final || {cat:'', q:'', a:''};
  ui = {nc:M.cats.length, nr:Math.max(...M.cats.map(c => c.clues.length)), step:(M.values && M.values[0]) || 100};
  Q.applyLook(M.theme, M.bg);
  render();
}
function pad(){
  while (M.cats.length < ui.nc) M.cats.push({name:'', emoji:'', clues:[]});
  M.cats.forEach(c => { while (c.clues.length < ui.nr) c.clues.push(emptyClue()); });
}
function render(){
  pad();
  const cats = M.cats.slice(0, ui.nc);
  const cell = (c, r) => { const k = cats[c].clues[r], done = k.q.trim() && k.a.trim();
    return `<button class="mk-cell${done ? ' done' : ''}" data-c="${c}" data-r="${r}"><b>${money((r + 1) * ui.step)}</b>
      ${done ? `<span class="q">${esc(k.q)}</span><span class="a">${esc(k.a)}</span>` : '<span class="q" style="opacity:.6">Tap to write the question</span>'}
      ${k.img || k.qimg ? '<span>🖼️ picture</span>' : ''}</button>`; };
  app.innerHTML = `<div class="screen scroll"><div class="panel wide">
    <h2 class="panel-title">GAME MAKER</h2>
    <div class="mk-row" style="grid-template-columns:1fr 2fr 1fr 90px">
      <label>Small top line<input class="inp" id="tTop" maxlength="24" value="${esc(M.title.top)}"></label>
      <label>Big name<input class="inp" id="tMain" maxlength="22" value="${esc(M.title.main)}"></label>
      <label>Bottom line<input class="inp" id="tSub" maxlength="24" value="${esc(M.title.sub)}"></label>
      <label>Picture<input class="inp" id="tEmoji" maxlength="4" value="${esc(M.emoji || '')}" style="text-align:center"></label>
    </div>
    <div class="set-row" style="max-width:none;margin-top:1.5vh"><span>Categories</span><div class="chips" id="mkC">${[2,3,4,5,6].map(n => `<button class="chip ${n === ui.nc ? 'on' : ''}" data-n="${n}">${n}</button>`).join('')}</div>
      <span>Questions in each</span><div class="chips" id="mkR">${[3,4,5].map(n => `<button class="chip ${n === ui.nr ? 'on' : ''}" data-n="${n}">${n}</button>`).join('')}</div>
      <span>Points</span><div class="chips" id="mkV">${[100,200].map(n => `<button class="chip ${n === ui.step ? 'on' : ''}" data-n="${n}">${money(n)}s</button>`).join('')}</div></div>
    <div class="set-row" style="max-width:none"><span>Look</span><div class="chips" id="mkT">${Q.THEMES.map(t => `<button class="chip ${t.id === M.theme ? 'on' : ''}" data-t="${t.id}">${t.name}</button>`).join('')}</div></div>
    <div class="set-row" style="max-width:none"><span>Music</span><div class="chips" id="mkM">${Object.keys(Q.MUSIC).map(k => `<button class="chip ${k === M.music ? 'on' : ''}" data-m="${k}"><span class="emoji">${Q.MUSIC[k].emoji}</span> ${Q.MUSIC[k].name}</button>`).join('')}</div></div>
    <div class="mk-tools" style="margin-top:1vh"><button class="btn sm" id="mkLessons">📚 Fill the whole game from lessons</button></div>
    <div class="mk-grid" style="grid-template-columns:repeat(${ui.nc},1fr)">
      ${cats.map((c, i) => `<div class="mk-cat"><input class="inp cat-in" data-c="${i}" maxlength="28" placeholder="Category ${i + 1}" value="${esc(c.name)}" aria-label="Name of category ${i + 1}">
        <button class="btn sm ghost" data-fill="${i}">📚 From a lesson</button></div>`).join('')}
      ${Array.from({length:ui.nr}, (_, r) => cats.map((_, c) => cell(c, r)).join('')).join('')}
    </div>
    <h3>FINAL ROUND (you can leave it empty)</h3>
    <div class="mk-row" style="grid-template-columns:1fr 2fr 1fr">
      <label>Category<input class="inp" id="fCat" maxlength="28" value="${esc(M.final.cat || '')}"></label>
      <label>Question<input class="inp" id="fQ" maxlength="220" value="${esc(M.final.q || '')}"></label>
      <label>Answer<input class="inp" id="fA" maxlength="80" value="${esc(M.final.a || '')}"></label>
    </div>
    <div class="mk-msg" id="mkMsg"></div>
    <div class="btn-row">
      <button class="btn" id="mkBack">◀ Back</button>
      <button class="btn" id="mkSave">💾 Save in My games</button>
      <button class="btn" id="mkMail">📧 Download a file to email</button>
      <button class="btn gold big" id="mkPlay">▶ PLAY IT</button>
    </div>
    <div class="btn-row"><button class="btn sm ghost" id="mkJson">⬇ Download the questions only (.json)</button></div>
  </div></div>`;
  const bindText = (id, set) => { $(id).oninput = e => set(e.target.value); };
  bindText('#tTop', v => M.title.top = v); bindText('#tMain', v => M.title.main = v); bindText('#tSub', v => M.title.sub = v);
  bindText('#tEmoji', v => M.emoji = v); bindText('#fCat', v => M.final.cat = v); bindText('#fQ', v => M.final.q = v); bindText('#fA', v => M.final.a = v);
  $$('.cat-in').forEach(inp => inp.oninput = () => { M.cats[+inp.dataset.c].name = inp.value; });
  $$('#mkC .chip').forEach(b => b.onclick = () => { ui.nc = +b.dataset.n; render(); });
  $$('#mkR .chip').forEach(b => b.onclick = () => { ui.nr = +b.dataset.n; render(); });
  $$('#mkV .chip').forEach(b => b.onclick = () => { ui.step = +b.dataset.n; render(); });
  $$('#mkT .chip').forEach(b => b.onclick = () => { M.theme = b.dataset.t; Q.applyLook(M.theme, M.bg); render(); });
  $$('#mkM .chip').forEach(b => b.onclick = () => { M.music = b.dataset.m; Q.stopMusic(); const t = Q.MUSIC[M.music].board; if (t) { Q.music(t, .5); setTimeout(() => Q.stopMusic(), 7000); } render(); });
  $$('.mk-cell').forEach(b => b.onclick = () => editCell(+b.dataset.c, +b.dataset.r));
  $$('[data-fill]').forEach(b => b.onclick = () => fromLessons({col:+b.dataset.fill}));
  $('#mkLessons').onclick = () => fromLessons({});
  $('#mkBack').onclick = () => { if (confirm('Leave the Game Maker? Anything not saved will be lost.')) Q.home(); };
  $('#mkSave').onclick = () => { const b = finish(); if (!b) return; if (keep(b)) msg('Saved in My games ✓'); else msg('This game has too many pictures to save here. Use "Download a file to email" to keep it.', true); };
  $('#mkMail').onclick = async () => { const b = finish(); if (!b) return; keep(b); msg('Making the file...');
    try { download(fileName(b) + '.html', await gameFile(b), 'text/html'); msg('Downloaded. Email that one file: it opens in any browser, no internet needed.'); }
    catch(e) { msg('The file could not be made. Check the internet and try again.', true); } };
  $('#mkJson').onclick = () => { const b = finish(true); if (!b) return; download(fileName(b) + '.json', JSON.stringify(b, null, 1), 'application/json'); };
  $('#mkPlay').onclick = () => { const b = finish(); if (!b) return; keep(b); Q.gameTitle(b); };
}
/* the finished game, or null with a message saying what is missing */
function finish(loose){
  pad();
  const b = JSON.parse(JSON.stringify(M));
  b.cats = b.cats.slice(0, ui.nc).map(c => ({...c, clues:c.clues.slice(0, ui.nr)}));
  b.values = Array.from({length:ui.nr}, (_, r) => (r + 1) * ui.step);
  b.title.main = (b.title.main || '').trim() || 'QUIZ';
  let missing = 0;
  b.cats.forEach((c, i) => { if (!c.name.trim()) c.name = 'Category ' + (i + 1); c.clues.forEach(k => { if (!k.q.trim() || !k.a.trim()) missing++; }); });
  if (missing && !loose) { msg(`${missing} ${missing === 1 ? 'square still needs' : 'squares still need'} a question and an answer. Tap the empty squares.`, true);
    $$('.mk-cell:not(.done)').forEach(el => { el.style.borderColor = '#ff7b7b'; }); return null; }
  if (b.final && !(b.final.q || '').trim()) b.final = null;
  else if (b.final && !(b.final.a || '').trim()) { if (!loose) { msg('The final round has a question but no answer.', true); return null; } }
  if (!b.id) b.id = M.id = 'my-' + Date.now();
  return b;
}
const fileName = b => (Q.gameName(b).replace(/[^\w ]+/g, '').trim() || 'Quiz') + ' - Quiz Showdown';
function download(name, text, type){
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], {type})); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
}
/* one HTML file that opens straight to this game, with no internet: on the 2.0 site the code, pictures, sounds and songs
   are fetched and put inside (like tools/quiz-show/build.js); in the one-file version they are inside already.
   The lesson list is left out to keep it small. */
const asText = js => js.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const asData = blob => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(blob); });
async function gameFile(b){
  const data = JSON.stringify(b).replace(/</g, '\\u003c');
  let html = PRISTINE.replace(/<script id="qs-only">[\s\S]*?<\/script>\s*/, '').replace(/<script id="qs-bank"[^>]*>[\s\S]*?<\/script>\s*/, '');
  if (!window.ASSETS) {
    const get = async u => { const r = await fetch(u); if (!r.ok) throw new Error(u); return r; };
    for (const m of [...html.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)]) { const css = await (await get(m[1])).text(); html = html.replace(m[0], () => '<style>\n' + css + '\n</style>'); }
    for (const m of [...html.matchAll(/<script id="([^"]+)" src="([^"]+)"><\/script>/g)]) { const js = await (await get(m[2])).text(); html = html.replace(m[0], () => `<script id="${m[1]}">\n${asText(js)}\n</script>`); }
    const paths = new Set((html + data).match(/\/(pics|sounds)\/[a-z0-9][a-z0-9-]*\.[a-z0-9]+/g) || []), assets = {};
    for (const u of paths) assets[u] = await asData(await (await get(u)).blob());
    html = html.replace('<script id="qs-credits">', () => `<script id="qs-assets">window.ASSETS = ${asText(JSON.stringify(assets))};\nwindow.R = p => window.ASSETS[p] || p;</script>\n<script id="qs-credits">`);
  }
  html = html.replace('<script id="qs-main"', () => `<script id="qs-only">window.QS_ONLY = ${data};</script>\n<script id="qs-main"`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(Q.gameName(b))} - Quiz Showdown</title>`);
  return '<!DOCTYPE html>\n' + html;
}

/* ---------- one square ---------- */
function readPic(file){
  return new Promise((res, rej) => {
    const rd = new FileReader();
    rd.onload = () => { const im = new Image(); im.onload = () => {
      const k = Math.min(1, 900 / Math.max(im.width, im.height)), cv = document.createElement('canvas');
      cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k);
      cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); res(cv.toDataURL('image/jpeg', .82)); };
      im.onerror = rej; im.src = rd.result; };
    rd.onerror = rej; rd.readAsDataURL(file);
  });
}
function editCell(c, r){
  const k = M.cats[c].clues[r], tmp = {...k};
  const picBox = (key, label) => `<div class="pick-item" style="cursor:default"><span class="n">${label}</span>
    ${tmp[key] ? `<img src="${esc(Q.pic(tmp[key]))}" alt="" style="height:48px;border-radius:6px">` : ''}
    <button class="btn sm" data-up="${key}">${tmp[key] ? 'Change' : 'Add a picture'}</button>${tmp[key] ? `<button class="btn sm ghost" data-rm="${key}">Remove</button>` : ''}</div>`;
  const draw = () => {
    Q.showOv(`<div class="screen"><div class="panel">
      <h2 class="panel-title" style="font-size:clamp(18px,2vw,28px)">${esc(M.cats[c].name || 'Category ' + (c + 1))} · ${money((r + 1) * ui.step)}</h2>
      <div class="mk-row" style="grid-template-columns:1fr">
        <label>Question<textarea class="inp" id="eQ" maxlength="220" rows="3">${esc(tmp.q)}</textarea></label>
        <label>Answer<input class="inp" id="eA" maxlength="80" value="${esc(tmp.a)}"></label>
        <label>Extra line under the answer (you can leave it empty)<input class="inp" id="eN" maxlength="120" value="${esc(tmp.note || '')}"></label>
      </div>
      <div class="picker" style="margin-top:1.5vh">${picBox('img', 'Picture with the answer')}${picBox('qimg', 'Picture with the question (it must not give the answer away)')}</div>
      <div class="btn-row"><button class="btn ghost" id="eX">Cancel</button><button class="btn" id="eClr">Clear this square</button><button class="btn gold" id="eOk">✓ Done</button></div>
    </div></div>`);
    const grab = () => { tmp.q = $('#eQ').value; tmp.a = $('#eA').value; tmp.note = $('#eN').value; };
    $$('[data-up]').forEach(b => b.onclick = () => { grab(); const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
      inp.onchange = () => readPic(inp.files[0]).then(u => { tmp[b.dataset.up] = u; if (b.dataset.up === 'img') delete tmp.card; draw(); }).catch(() => Q.toast('That picture could not be opened.', true));
      inp.click(); });
    $$('[data-rm]').forEach(b => b.onclick = () => { grab(); delete tmp[b.dataset.rm]; draw(); });
    $('#eX').onclick = Q.closeOv;
    $('#eClr').onclick = () => { M.cats[c].clues[r] = emptyClue(); Q.closeOv(); render(); };
    $('#eOk').onclick = () => { grab(); if (!tmp.note) delete tmp.note; M.cats[c].clues[r] = tmp; Q.closeOv(); render(); };
    setTimeout(() => { const q = $('#eQ'); if (q) q.focus(); }, 60);
  };
  draw();
}

/* ---------- making a game from the lessons ---------- */
let P = null;
function bankOk(){ return window.QS_BANK && window.QS_BANK.subjects && window.QS_BANK.subjects.length; }
function fromLessons(opt){
  opt = opt || {};
  if (!bankOk()) { Q.toast('The lessons are not in this file. Open the full Quiz Showdown to make a game from lessons.', true); return; }
  P = {col:opt.col, picked:[], path:[], q:''};
  if (!M && opt.col === undefined) { /* started from home */ }
  Q.applyLook(M ? M.theme : 'studio');
  drawPicker();
}
function allLessons(){
  const out = [];
  window.QS_BANK.subjects.forEach((s, si) => s.units.forEach((u, ui2) => u.lessons.forEach(l => out.push({l, s, u, si, ui:ui2}))));
  return out;
}
function drawPicker(){
  const B = window.QS_BANK, single = P.col !== undefined, [si, uj] = P.path;
  let items = '', crumbs = `<button class="chip" data-path="">All subjects</button>`;
  const isPicked = l => P.picked.some(p => p.l.id === l.id);
  const lessonRow = (x, showWhere) => `<button class="pick-item ${isPicked(x.l) ? 'on' : ''}" data-id="${esc(x.l.id)}"><span class="emoji">${isPicked(x.l) ? '✅' : '📘'}</span>
    <span class="n">${esc(x.l.name)}</span><span class="c">${showWhere ? esc(x.s.name + ' · ' + x.u.name) + ' · ' : ''}${x.l.items.length} questions</span></button>`;
  if (P.q.trim().length >= 2) {
    const words = P.q.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = allLessons().filter(x => { const t = (x.l.name + ' ' + x.s.name + ' ' + x.u.name + ' ' + x.l.items.map(i => i.q).join(' ')).toLowerCase(); return words.every(w => t.includes(w)); });
    items = hits.slice(0, 80).map(x => lessonRow(x, true)).join('') || '<p class="hint">No lesson has those words. Try a shorter word.</p>';
  } else if (si === undefined) {
    items = B.subjects.map((s, i) => `<button class="pick-item" data-si="${i}"><span class="emoji">${esc(s.emoji)}</span><span class="n">${esc(s.name)}</span><span class="c">${s.units.reduce((n, u) => n + u.lessons.length, 0)} lessons</span></button>`).join('');
  } else if (uj === undefined) {
    const s = B.subjects[si]; crumbs += ` ▸ <button class="chip on" data-path="${si}">${esc(s.name)}</button>`;
    items = s.units.map((u, i) => `<button class="pick-item" data-ui="${i}"><span class="emoji">📂</span><span class="n">${esc(u.name)}</span><span class="c">${u.lessons.length} lessons: ${esc(u.lessons.slice(0, 3).map(l => l.name).join(', '))}${u.lessons.length > 3 ? '…' : ''}</span></button>`).join('');
  } else {
    const s = B.subjects[si], u = s.units[uj];
    crumbs += ` ▸ <button class="chip" data-path="${si}">${esc(s.name)}</button> ▸ <button class="chip on">${esc(u.name)}</button>`;
    items = (single ? '' : `<button class="btn sm" id="pkUnit" style="align-self:flex-start">✅ Pick this whole unit (${Math.min(6, u.lessons.length)} lessons)</button>`) +
      u.lessons.map(l => lessonRow({l, s, u, si, ui:uj}, false)).join('');
  }
  Q.closeOv();
  app.innerHTML = `<div class="screen scroll"><div class="panel wide">
    <h2 class="panel-title">${single ? 'FILL THIS CATEGORY FROM A LESSON' : 'MAKE A GAME FROM LESSONS'}</h2>
    <p class="hint">${single ? 'Tap a lesson. Its questions go into this category.' : 'Pick 2 to 6 lessons. Each lesson becomes one category on the board.'}</p>
    <input class="inp" id="pkQ" placeholder="🔍 Search for a topic, like fractions, Chanukah, the Constitution, verbs..." value="${esc(P.q)}" style="max-width:720px;margin-bottom:1.2vh">
    <div class="crumbs">${crumbs}</div>
    <div class="picker">${items}</div>
    ${single ? '' : `<h3>PICKED: ${P.picked.length} of 6</h3><div class="chips">${P.picked.map((p, i) => `<button class="chip on" data-un="${i}" title="Take it out">${esc(p.l.name)} ✕</button>`).join('') || '<span class="hint">Nothing yet</span>'}</div>`}
    <div class="mk-msg" id="mkMsg"></div>
    <div class="btn-row"><button class="btn" id="pkBack">◀ Back</button>${single ? '' : `<button class="btn gold big" id="pkGo" ${P.picked.length < 2 ? 'disabled' : ''}>MAKE THE GAME ▶</button>`}</div>
  </div></div>`;
  const q = $('#pkQ');
  q.oninput = () => { P.q = q.value; clearTimeout(P.t); P.t = setTimeout(() => { drawPicker(); const n = $('#pkQ'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 250); };
  $$('[data-path]').forEach(b => b.onclick = () => { P.q = ''; P.path = b.dataset.path === '' ? [] : [+b.dataset.path]; drawPicker(); });
  $$('[data-si]').forEach(b => b.onclick = () => { P.path = [+b.dataset.si]; drawPicker(); });
  $$('[data-ui]').forEach(b => b.onclick = () => { P.path = [P.path[0], +b.dataset.ui]; drawPicker(); });
  $$('[data-un]').forEach(b => b.onclick = () => { P.picked.splice(+b.dataset.un, 1); drawPicker(); });
  const all = allLessons();
  $$('.pick-item[data-id]').forEach(b => b.onclick = () => {
    const x = all.find(y => y.l.id === b.dataset.id); if (!x) return;
    if (single) return fillColumn(P.col, x);
    const i = P.picked.findIndex(p => p.l.id === x.l.id);
    if (i >= 0) P.picked.splice(i, 1); else if (P.picked.length < 6) P.picked.push(x); else { msg('You picked 6 already. Take one out first.', true); return; }
    Q.SFX.click(); drawPicker();
  });
  if ($('#pkUnit')) $('#pkUnit').onclick = () => {
    const s = B.subjects[si], u = s.units[uj];
    P.picked = shuffle(u.lessons).slice(0, 6).map(l => ({l, s, u, si, ui:uj}));
    if (P.picked.length < 2) { msg('This unit has only one lesson. Pick one more from another unit.', true); }
    drawPicker();
  };
  $('#pkBack').onclick = () => { if (M && (single || M.cats.some(c => c.clues.some(k => k.q)))) render(); else Q.home(); };
  if ($('#pkGo')) $('#pkGo').onclick = () => makeFromPicks();
}
/* easy questions (short) for the small money, harder ones for the big money */
function cluesFrom(lesson, n){
  return shuffle(lesson.items).slice(0, n).sort((a, b) => a.q.length - b.q.length).map(i => ({q:i.q, a:i.a}));
}
function fillColumn(c, x){
  pad();
  const cat = M.cats[c]; cat.name = shortName(x.l.name);
  const got = cluesFrom(x.l, ui.nr);
  got.forEach((k, r) => { cat.clues[r] = k; });
  render(); msg(`"${x.l.name}" is in category ${c + 1}. ${got.length < ui.nr ? 'That lesson had only ' + got.length + ' questions: write the rest.' : 'Check the questions, then press Play.'}`, got.length < ui.nr);
}
function makeFromPicks(){
  const picks = P.picked, nr = Math.max(3, Math.min(5, ...picks.map(p => p.l.items.length)));
  const oneSubject = picks.every(p => p.s === picks[0].s);
  const b = blank();
  b.cats = picks.map(p => ({name:shortName(p.l.name), emoji:'', clues:cluesFrom(p.l, nr)}));
  b.values = Array.from({length:nr}, (_, r) => (r + 1) * 100);
  b.title = {top:'THE', main:(oneSubject ? picks[0].s.name : 'MIXED').toUpperCase().slice(0, 22), sub:'SHOWDOWN'};
  b.emoji = oneSubject ? picks[0].s.emoji : '🎤';
  b.tagline = 'Made from the lessons: ' + picks.map(p => p.l.name).join(', ') + '.';
  const used = new Set(b.cats.flatMap(c => c.clues.map(k => k.q)));
  const spare = shuffle(picks.flatMap(p => p.l.items.filter(i => !used.has(i.q)).map(i => ({...i, s:p.s}))));
  if (spare.length) { const f = spare.sort((x, y) => y.q.length - x.q.length)[0]; b.final = {cat:'THE BIG ONE', q:f.q, a:f.a}; }
  edit(b);
  msg(`Made from ${picks.length} lessons. Check every question, change what you like, then press PLAY IT.`);
}

window.QSM = {
  init(){ PRISTINE = document.documentElement.outerHTML; },
  blank, copyOf, check, keep, edit, fromLessons: () => { M = null; fromLessons({}); }
};
})();
