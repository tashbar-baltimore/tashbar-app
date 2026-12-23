/* Kriyah Kingdom: the guardian's permission to record (FIX-PROMPT "STEP 4", Meir 2026-12-22 1:59 PM ET). Seat ONE-COURSE owns this file.
   The microphone stays required on the scored reading path; this file is only about what may be SAVED from it.
   Two separate answers, given by a parent or guardian (never by a teacher's click):
     (a) rec:   his reading may be recorded (what for, who can hear it, how long it is kept: TEXT.rec);
     (b) train: optional, his recordings may also be used to train or research a computer listener. "No" changes nothing for him.
   The record (in his saved state, S.consent) keeps each answer, who gave it and when, and a short log of every change.
   rk is a random reader key: it is put on his recordings instead of any name, so a later "no" (or "delete them") can be honoured.
   Used by app-door.js (the sign-up screens and the grown-ups' Recording page, GATE), app.js keepClip / Voice.keep (no clip without rec). */
(function(root){
'use strict';
const V = 3;                 // v1/v2 were one bundled line ("recorded and used for other children"); they are asked again
const KEEP_YEARS = 2;        // HOS QUESTION: how long recordings are kept (2 years proposed); tools/clip-purge.js deletes older ones
const WHO = ['parent', 'guardian'];
const LOG = 20;

const newRk = () => { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789', n = new Uint8Array(20);
  if(root.crypto && root.crypto.getRandomValues) root.crypto.getRandomValues(n); else for(let i=0;i<20;i++) n[i] = Math.floor(Math.random()*256);
  return Array.from(n, x => a[x % a.length]).join(''); };

/* his current record, or null when it must be asked (none yet, or an old bundled one) */
function of(S){ const c = S && S.consent; return c && c.v === V && c.rec && typeof c.rec.yes === 'boolean' ? c : null; }
const okBy = x => !!x && WHO.includes(x.by);
function canRecord(S){ const c = of(S); return !!(c && c.rec.yes === true && okBy(c.rec)); }
function canTrain(S){ const c = of(S); return canRecord(S) && !!(c.train && c.train.yes === true && okBy(c.train)); }
function needsAsk(S){ return !of(S); }

/* give or change the answers. o = {rec: bool, train: bool, by: 'parent'|'guardian'}. Returns {consent, off}
   off: 'all' when recording was turned off, 'train' when only training was turned off (store.optOut(rk, off) tells the school's tools). */
function give(S, o, now){
  o = o || {}; now = now || Date.now();
  if(!WHO.includes(o.by)) throw new Error('Only his parent or guardian can give this permission.');
  if(typeof o.rec !== 'boolean') throw new Error('Choose yes or no for recording.');
  const rec = o.rec, train = rec && o.train === true;          // no recording: nothing to train on
  const was = of(S), c = {v:V, rk: (was && was.rk) || newRk(), keepYears: KEEP_YEARS,
    rec:   was && was.rec.yes === rec && was.rec.by === o.by ? was.rec : {yes:rec, at:now, by:o.by},
    train: was && was.train && was.train.yes === train && was.train.by === o.by ? was.train : {yes:train, at:now, by:o.by},
    log: ((was && was.log) || []).concat(was && was.rec.yes === rec && !!(was.train && was.train.yes) === train ? [] : [{at:now, by:o.by, rec, train}]).slice(-LOG)};
  S.consent = c;
  const off = was && was.rec.yes && !rec ? 'all' : was && was.train && was.train.yes && !train ? 'train' : null;
  return {consent:c, off};
}

/* what a recording carries instead of a name */
function tag(S){ const c = of(S); return c ? {rk:c.rk, train:canTrain(S), cv:V} : null; }

/* the words (one place; GATE's sign-up card and the grown-ups page show the same lines). his = the boy's first name */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const TEXT = {
  rec: his => `Kriyah Kingdom saves a short recording each time ${his} reads a card out loud.`,
  recWhy: () => 'Why: so the Tashbar Kriyah team can check that his reading is marked right and make the lessons better.',
  recWho: () => 'Each recording has no name, account or class on it: only the card and the grown-up\u2019s mark. Nobody can play it back in the app. Only the Tashbar Kriyah team can listen, and they never give it to anyone outside the school.',
  recKeep: () => `It is deleted after ${KEEP_YEARS} years, or sooner if you ask. You can change this any time in For grown-ups.`,
  train: his => `You may also let us use ${his}\u2019s recordings to teach a computer to hear children read Hebrew (training and research). This is up to you. Saying no changes nothing for ${his}.`,
  teacher: his => `This permission must come from ${his}\u2019s parent or guardian. A teacher can set him up, but recordings stay off until his parent or guardian says yes in For grown-ups.`
};

/* the card: two separate questions, nothing ticked for him. who: 'parent'|'guardian'|'teacher', or 'ask' (an adult we do not know:
   he says he is the parent or guardian, or leaves it). Returns HTML; bind() wires it. */
function cardHTML(S, his, who){
  const c = of(S), r = c ? c.rec.yes : null, t = c ? !!(c.train && c.train.yes) : false, h = esc(his || 'he');
  if(who === 'teacher') return `<div class="kkconsent" data-who="teacher"><p class="muted">${TEXT.teacher(h)}</p></div>`;
  const yn = (n, v, on) => `<label class="kkc-yn"><input type="radio" name="${n}" value="${v}"${on ? ' checked' : ''}> ${v === 'yes' ? 'Yes' : 'No'}</label>`;
  const ask = who === 'ask' ? `<fieldset class="kkc-q" id="kkc-who"><legend><b>Who is answering?</b></legend>
      <div class="row"><label class="kkc-yn"><input type="radio" name="kkc-who" value="parent"> His parent</label><label class="kkc-yn"><input type="radio" name="kkc-who" value="guardian"> His guardian</label></div>
      <p class="muted">A teacher or tutor: please leave this for his parent or guardian.</p></fieldset>` : '';
  return `<div class="kkconsent" data-who="${who === 'guardian' ? 'guardian' : who === 'ask' ? 'ask' : 'parent'}">${ask}
    <fieldset class="kkc-q" id="kkc-rec"><legend><b>1. Recording his reading</b></legend>
      <p>${TEXT.rec(h)}</p><p class="muted">${TEXT.recWhy()}</p><p class="muted">${TEXT.recWho()}</p><p class="muted">${TEXT.recKeep()}</p>
      <div class="row">${yn('kkc-rec','yes', r === true)}${yn('kkc-rec','no', r === false)}</div></fieldset>
    <fieldset class="kkc-q" id="kkc-train"${r === true ? '' : ' disabled'}><legend><b>2. Teaching a computer to listen (optional)</b></legend>
      <p>${TEXT.train(h)}</p>
      <div class="row">${yn('kkc-train','yes', r === true && t)}${yn('kkc-train','no', !(r === true && t))}</div></fieldset>
  </div>`;
}
/* read the card's answers: {rec, train} or null while question 1 is unanswered. Also keeps question 2 off while 1 is "no". */
function read(el){
  if(!el) return null; const box = el.querySelector('.kkconsent'); if(!box || box.dataset.who === 'teacher') return null;
  const r = box.querySelector('input[name="kkc-rec"]:checked'), t = box.querySelector('input[name="kkc-train"]:checked'), f = box.querySelector('#kkc-train');
  if(f) f.disabled = !(r && r.value === 'yes');
  const w = box.dataset.who === 'ask' ? box.querySelector('input[name="kkc-who"]:checked') : null;
  if(!r || (box.dataset.who === 'ask' && !w)) return null;
  return {rec: r.value === 'yes', train: r.value === 'yes' && !!t && t.value === 'yes', by: w ? w.value : box.dataset.who};
}
function bind(el, onChange){ if(!el) return; el.addEventListener('change', () => { const a = read(el); if(onChange) onChange(a); }); read(el); }

const API = {V, KEEP_YEARS, of, canRecord, canTrain, needsAsk, give, tag, TEXT, cardHTML, read, bind};
if(typeof module !== 'undefined' && module.exports) module.exports = API; else root.KKConsent = API;
})(typeof window !== 'undefined' ? window : globalThis);
