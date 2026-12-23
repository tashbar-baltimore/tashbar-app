/* Kriyah Kingdom 2.0, The Royal Journey, seat D: PRIVACY AND VOICE (blueprint section 6 and 7 D; docs/kriah/ROYAL-BOARD.md).
   Carries 1.0 STEP 4 forward (../consent.js, read only, seat ONE-COURSE) into 2.0. This file owns no storage: every function works on
   the reader object lane A keeps (r) and A's record (DB = {readers, last}); A saves after each call.
   What it gives A:
     needsConsent(r)            true while his parent or guardian has not answered (a teacher may set him up; recording stays off)
     consentView(host, r, o)    the one consent screen: two separate questions (recording; optional computer-listener training), nothing
                                ticked, "Who is answering?" (parent or guardian only). o = {name, onDone(answer|null)}. "A teacher is
                                setting him up" leaves recording off and goes on: teaching never waits on this answer.
     forMic(r)                  {record:true|false|null, train} for lane B's RoyalMic.stateOf(device, consent)
     mayUpload(r)               always false in this private preview (nothing is ever recorded or sent); later: consent AND approvals
     withdraw(r, by)            turn recording (and training) off; he keeps every lesson. Returns 'all' | 'train' | null
     forget(DB, key)            delete one reader and everything kept about him on this device. Returns true when he was there
     micNow()                   Promise {permission:'granted'|'denied'|'prompt'|'unknown', device:true|false|null}
     micWatch(cb)               calls cb('denied') when the browser takes the microphone away, cb('unplugged') when the last microphone
                                goes, cb('ready') when it is back; returns stop(). Never opens the microphone, never records.
     panelHTML(r) / bindPanel(el, r, o)   the For grown-ups part: recording permission (change or withdraw) and Delete this reader
     storageReport()            the keys on this device: {royal:[...], other:[...]}; 2.0 writes only keys starting with "royal-"
   Made-up readers only. Never a real child's voice, recording or record. */
(function(root){
'use strict';
const K = root.KKConsent;
const PREVIEW = true;          // the private test build: nothing is recorded or sent, whatever the answers
const OWN = /^royal-/;         // every 2.0 key on this device starts with this; 1.0 keys (kriahsite:db, kriah:*, kk:*) are never read or written
const $ = (s, r) => (r || document).querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const needsConsent = r => !K || K.needsAsk(r);
const forMic = r => { const c = K && K.of(r); return {record: c ? c.rec.yes === true && K.canRecord(r) : null, train: !!(c && K.canTrain(r))}; };
const mayUpload = r => !PREVIEW && !!K && K.canRecord(r);

function withdraw(r, by){ if(!K || !K.of(r)) return null; return K.give(r, {rec:false, train:false, by:by || K.of(r).rec.by}).off; }

function forget(DB, key){ if(!DB || !DB.readers || !DB.readers[key]) return false;
  delete DB.readers[key];
  if(DB.last === key) DB.last = Object.keys(DB.readers)[0] || null;
  return true; }

/* ---------------- the consent screen ---------------- */
function consentView(host, r, o){ o = o || {}; const his = o.name || r.name || 'he';
  if(!K){ host.innerHTML = `<div class="rj-card rp-card"><h2>Recording</h2><p>Recording is off. The grown-up listens.</p><button class="rj-go rj-gold" type="button">Next</button></div>`;
    $('.rj-go', host).onclick = () => o.onDone && o.onDone(null); return; }
  /* one visible decision first (Dot 2026-12-23): who is setting him up. A teacher goes straight on with recording off. */
  if(!o.full){ host.innerHTML = `<div class="rj-card rp-card rp-who"><h2>Who is setting up ${esc(his)}?</h2>
    ${PREVIEW ? '<p class="rp-preview">This is a private test: nothing is recorded or sent.</p>' : ''}
    <div class="rp-two"><button class="rj-go rj-gold rp-parent" type="button">His parent or guardian</button><button class="rj-go rp-teacher" type="button">A teacher</button></div>
    <p class="rp-lead">A teacher: recording stays off. His parent can answer later in For grown-ups.</p></div>`;
    $('.rp-parent', host).onclick = () => consentView(host, r, Object.assign({}, o, {full:true}));
    $('.rp-teacher', host).onclick = () => { r.consentLater = true; if(o.onDone) o.onDone(null); }; return; }
  host.innerHTML = `<form class="rj-card rp-card" novalidate><h2>For his parent or guardian</h2>
    <p class="rp-lead">Two questions about recording. Teaching goes on whatever you answer.</p>
    ${PREVIEW ? '<p class="rp-preview">This is a private test: nothing is recorded or sent, whatever you choose.</p>' : ''}
    ${K.cardHTML(r, his, 'ask')}
    <p class="rj-err rp-need" hidden>Answer question 1 and who is answering, or tap the button under it.</p>
    <button class="rj-go rj-gold" type="submit" disabled>Save and go on</button>
    <button class="rj-plain rp-later" type="button">A teacher is setting him up: ask his parent later</button></form>`;
  const f = $('form', host), go = $('.rj-go', f);
  const q1 = f.querySelector('#kkc-rec'), more = q1 ? [...q1.querySelectorAll('p.muted')] : [];
  if(more.length){ const d = document.createElement('details'); d.className = 'rp-more'; d.innerHTML = '<summary>What this means</summary>'; more.forEach(x => d.appendChild(x)); q1.querySelector('.row').before(d); }
  K.bind(f, a => { go.disabled = !a; $('.rp-need', f).hidden = true; });
  f.onsubmit = e => { e.preventDefault(); const a = K.read(f); if(!a){ $('.rp-need', f).hidden = false; return; }
    K.give(r, a); if(o.onDone) o.onDone(a); };
  $('.rp-later', f).onclick = () => { r.consentLater = true; if(o.onDone) o.onDone(null); };   // recording stays off until a parent answers in For grown-ups
}

/* ---------------- the microphone: is it there, is it allowed (never opened here) ---------------- */
async function micNow(){ const n = root.navigator || {}; let permission = 'unknown', device = null;
  try{ if(n.permissions && n.permissions.query) permission = (await n.permissions.query({name:'microphone'})).state; }catch(e){}
  try{ if(n.mediaDevices && n.mediaDevices.enumerateDevices) device = (await n.mediaDevices.enumerateDevices()).some(d => d.kind === 'audioinput'); }catch(e){}
  return {permission, device}; }
function micWatch(cb){ const n = root.navigator || {}; let live = true, last = null, ps = null;
  const tell = s => { if(live && s !== last){ last = s; cb(s); } };
  const check = async () => { const m = await micNow(); tell(m.permission === 'denied' ? 'denied' : m.device === false ? 'unplugged' : 'ready'); };
  try{ if(n.permissions && n.permissions.query) n.permissions.query({name:'microphone'}).then(p => { if(!live) return; ps = p; p.onchange = check; }).catch(() => {}); }catch(e){}
  const md = n.mediaDevices; if(md && md.addEventListener) md.addEventListener('devicechange', check);
  check();
  return () => { live = false; if(ps) ps.onchange = null; if(md && md.removeEventListener) md.removeEventListener('devicechange', check); }; }

/* ---------------- For grown-ups: recording and delete ---------------- */
function panelHTML(r){ if(!r) return '';
  const c = K && K.of(r), state = !c ? (r.consentLater ? 'Not answered yet (a teacher set him up). Recording is off.' : 'Not answered yet. Recording is off.')
    : c.rec.yes ? `Recording: yes (${esc(c.rec.by)}). Teaching a computer to listen: ${c.train && c.train.yes ? 'yes' : 'no'}.` : `Recording: no (${esc(c.rec.by)}). The grown-up listens.`;
  return `<div class="rp-panel"><h3>Recording</h3><p>${state}${PREVIEW ? ' In this test, nothing is recorded.' : ''}</p>
    <div class="rj-prow"><button type="button" data-rp="ask">${c ? 'Change the answers' : 'Parent or guardian: answer now'}</button>${c && c.rec.yes ? '<button type="button" data-rp="off">Turn recording off</button>' : ''}</div>
    <h3>Delete</h3><div class="rj-prow"><button type="button" data-rp="del">Delete ${esc(r.name)} from this device</button></div>
    <p class="rp-sure" hidden>Delete ${esc(r.name)} and all his reading from this device? This cannot be undone. <button type="button" data-rp="yes">Yes, delete</button> <button type="button" data-rp="no">Keep him</button></p></div>`; }
/* o = {DB, save(), ask(r) (show consentView), done() (redraw the panel or go home)} */
function bindPanel(el, r, o){ if(!el || !r) return; o = o || {};
  const b = k => el.querySelector('[data-rp="' + k + '"]');
  if(b('ask')) b('ask').onclick = () => o.ask && o.ask(r);
  if(b('off')) b('off').onclick = () => { withdraw(r); if(o.save) o.save(); if(o.done) o.done(); };
  b('del').onclick = () => { $('.rp-sure', el).hidden = false; b('yes').focus(); };
  b('no').onclick = () => { $('.rp-sure', el).hidden = true; };
  b('yes').onclick = () => { forget(o.DB, r.key); if(o.save) o.save(); if(o.done) o.done(); }; }

function storageReport(){ const ls = root.localStorage, royal = [], other = [];
  try{ for(let i = 0; i < ls.length; i++){ const k = ls.key(i); (OWN.test(k) ? royal : other).push(k); } }catch(e){}
  return {royal: royal.sort(), other: other.sort()}; }

const API = {PREVIEW, OWN, needsConsent, consentView, forMic, mayUpload, withdraw, forget, micNow, micWatch, panelHTML, bindPanel, storageReport};
if(typeof module !== 'undefined' && module.exports) module.exports = API; else root.RoyalPrivacy = API;
})(typeof window !== 'undefined' ? window : globalThis);
