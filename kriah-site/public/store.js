/* Kriah site: where everything is saved.
   Two modes, the same calls:
   - cloud: Firebase sign-in and Firestore (when config.js has a Firebase config)
   - local: this device only (no config yet, or for testing)
   Privacy: a boy is saved by first name (or a nickname) only. His parent decides
   which class can see him, by typing that class's code. */
(function(root){
"use strict";
const CODE_ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';           // no 0/O, 1/I/L
const newCode = () => Array.from({length:6},()=>CODE_ABC[Math.floor(Math.random()*CODE_ABC.length)]).join('');
const cleanName = n => String(n||'').replace(/\s+/g,' ').trim().slice(0,30);
const cleanCode = c => String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');

/* history is packed small for saving (the server takes no lists inside lists):
   {ok,ms,code,day,mode} -> "ok,ms,code,day,mode" joined by ";", last 20 only */
const HKEEP = 20;
function pack(S, keep){ keep = keep == null ? HKEEP : keep;
  const out = Object.assign({}, S, {items:{}});
  Object.keys(S.items||{}).forEach(id=>{ const s=S.items[id];
    out.items[id] = Object.assign({}, s, {h:(keep ? (s.h||[]).slice(-keep) : []).map(h=>[h.ok?1:0,h.ms|0,h.code||'',h.day,h.mode||''].join(',')).join(';')}); });
  return flat(JSON.parse(JSON.stringify(out)));   // drops "undefined", which the server refuses
}
/* the server refuses a list inside a list anywhere (THE ONE SYSTEM keeps each skill's tries as [[ok,..],..] in S.sys.r): such a list is
   saved as {_j:"<json>"} and comes back as the list (SHIP 2026-12-17: without this every signed-in save failed and his record was lost) */
function flat(o){ if(Array.isArray(o)) return o.some(Array.isArray) ? {_j: JSON.stringify(o)} : o.map(flat);
  if(o && typeof o === 'object'){ const r = {}; for(const k in o) r[k] = flat(o[k]); return r; } return o; }
function deep(o){ if(Array.isArray(o)) return o.map(deep);
  if(o && typeof o === 'object'){ const ks = Object.keys(o); if(ks.length === 1 && ks[0] === '_j' && typeof o._j === 'string'){ try { return JSON.parse(o._j); } catch(e){ return []; } }
    const r = {}; for(const k of ks) r[k] = deep(o[k]); return r; } return o; }
function unpack(P){
  if(!P) return {};
  P = deep(P);
  const S = Object.assign({}, P, {items:{}});
  Object.keys(P.items||{}).forEach(id=>{ const s=P.items[id];
    S.items[id] = Object.assign({}, s, {h:typeof s.h==='string' ? (s.h?s.h.split(';'):[]).map(x=>{ const [ok,ms,code,day,mode]=x.split(',');
      return {ok:ok==='1', ms:+ms, code:code||null, day:+day, mode:mode||null}; }) : (s.h||[])}); });
  return S;
}

/* ---------- local mode ---------- */
function LocalStore(){
  const KEY='kriahsite:db';
  const db = (()=>{ try{ return JSON.parse(localStorage.getItem(KEY)) || {}; }catch(e){ return {}; } })();
  ['boys','states','classes','codes'].forEach(k=>db[k]=db[k]||{});
  const put = ()=>{ try{ localStorage.setItem(KEY, JSON.stringify(db)); }catch(e){} };
  const me = {uid:'local', name:'This device', local:true};
  const id = () => Math.random().toString(36).slice(2,12);
  return {
    mode:'local',
    async ready(){ return me; }, user(){ return me; }, onUser(cb){ cb(me); },
    async signOut(){},
    async boys(){ return Object.values(db.boys).sort((a,b)=>a.name.localeCompare(b.name)); },
    async addBoy(name){ name=cleanName(name); if(!name) throw new Error('Type his first name.');
      const b={id:id(), name, classId:null, classCode:null, summary:null}; db.boys[b.id]=b; put(); return b; },
    async removeBoy(bid){ delete db.boys[bid]; delete db.states[bid]; put(); },
    async getState(bid){ return unpack(db.states[bid]); },
    async putState(bid,S){ db.states[bid]=pack(S); put(); },
    async putSummary(bid,sum){ if(db.boys[bid]){ db.boys[bid].summary=sum; put(); } },
    async joinClass(bid,code){ code=cleanCode(code); const c=db.codes[code]; if(!c||!db.classes[c.classId]) throw new Error('That class code was not found. Check it with his rebbe.');
      Object.assign(db.boys[bid],{classId:c.classId,classCode:code,className:db.classes[c.classId].name}); put(); return db.classes[c.classId].name; },
    async leaveClass(bid){ Object.assign(db.boys[bid],{classId:null,classCode:null,className:null}); put(); },
    async classes(){ return Object.values(db.classes).sort((a,b)=>a.name.localeCompare(b.name)); },
    async addClass(name){ name=cleanName(name); if(!name) throw new Error('Type a name for the class.');
      let code; do code=newCode(); while(db.codes[code]);
      const c={id:id(), name, code, rebbes:['local']}; db.classes[c.id]=c; db.codes[code]={classId:c.id}; put(); return c; },
    async classBoys(cid){ return Object.values(db.boys).filter(b=>b.classId===cid); },
    /* schools need accounts too */
    canSchool: false, async schools(){ return []; },
    async library(){ return null; },   // a device-only copy saves no recordings
    /* sharing a boy with a tutor needs accounts, so a device-only copy cannot */
    canShare: false, mine(){ return true; },
    async shareBoy(){ throw new Error('Sharing needs an account. This copy saves on this device only.'); },
    async joinBoy(){ throw new Error('Sharing needs an account. This copy saves on this device only.'); },
    async leaveBoy(){},
    /* recordings are kept only on the server (never on this device) */
    async addClip(){ }, async optOut(){ }
  };
}

/* ---------- cloud mode (Firebase modular SDK, loaded by index.html into window.KriahFB) ----------
   Its own database ("kriyah") and its own recordings bucket inside the school's Firebase project. */
function CloudStore(F, config){
  const app = F.initializeApp(config, 'kriyah'), auth = F.getAuth(app);
  const fs = config.database ? F.getFirestore(app, config.database) : F.getFirestore(app);
  const st = config.bucket ? F.getStorage(app, 'gs://' + config.bucket) : null;   // no recordings bucket yet: nothing is recorded
  const TS = () => F.serverTimestamp();
  if(config.emulator){ F.connectAuthEmulator(auth, 'http://127.0.0.1:9099', {disableWarnings:true}); F.connectFirestoreEmulator(fs, '127.0.0.1', 8085); if(st) F.connectStorageEmulator(st, '127.0.0.1', 9199); } // tests only
  let me = null, readyP = new Promise(res=>{ const off=F.onAuthStateChanged(auth, u=>{ setMe(u); off(); res(me); }); });
  function setMe(u){ me = u ? {uid:u.uid, name:u.displayName||u.email||'Signed in', email:u.email} : null; }
  F.onAuthStateChanged(auth, setMe);
  const need = () => { if(!me) throw new Error('Please sign in first.'); return me.uid; };
  const col = n => F.collection(fs, n);
  const boyRef = bid => F.doc(fs, 'boys', bid);
  const stateRef = bid => F.doc(fs, 'boys', bid, 'state', 'main');
  const row = d => Object.assign({id:d.id}, d.data());
  const nice = e => { const m={ 'auth/invalid-credential':'That email and password do not match.', 'auth/wrong-password':'That email and password do not match.',
      'auth/user-not-found':'No account with that email yet. Tap "Make an account".', 'auth/email-already-in-use':'That email already has an account. Tap "Sign in".',
      'auth/weak-password':'Use a password of at least 8 letters and numbers.', 'auth/invalid-email':'Check the email address.',
      'auth/popup-closed-by-user':'The Google window was closed.', 'auth/operation-not-allowed':'That way of signing in is not turned on yet. Use email and password.', 'permission-denied':'This account is not allowed to do that.' };
    return new Error(m[e && e.code] || (e && e.message) || 'Something went wrong. Try again.'); };
  const wrap = f => async (...a) => { try{ return await f(...a); }catch(e){ throw nice(e); } };
  const list = async q => (await F.getDocs(q)).docs.map(row);
  const bump = d => F.setDoc(F.doc(fs,'stats','library'), d, {merge:true}).catch(e=>console.warn('library count not saved', e));   // counts go up by one; never blocks practice
  return {
    mode:'cloud', records: !!st,
    ready(){ return readyP; }, user(){ return me; },
    onUser(cb){ F.onAuthStateChanged(auth, u=>{ setMe(u); cb(me); }); },
    signIn: wrap(async (email,pw)=>{ await F.signInWithEmailAndPassword(auth, email.trim(), pw); }),
    signUp: wrap(async (email,pw)=>{ if(String(pw).length<8) throw {code:'auth/weak-password'}; await F.createUserWithEmailAndPassword(auth, email.trim(), pw); }),
    google: wrap(async ()=>{ await F.signInWithPopup(auth, new F.GoogleAuthProvider()); }),
    resetPassword: wrap(async email=>{ await F.sendPasswordResetEmail(auth, email.trim()); }),
    signOut: wrap(async ()=>{ await F.signOut(auth); }),
    boys: wrap(async ()=>{ const uid=need(); return (await list(F.query(col('boys'), F.where('guardians','array-contains',uid)))).sort((a,b)=>a.name.localeCompare(b.name)); }),
    addBoy: wrap(async name=>{ const uid=need(); name=cleanName(name); if(!name) throw new Error('Type his first name.');
      const ref=F.doc(col('boys')); const b={name, guardians:[uid], classId:null, classCode:null, className:null, summary:null, created:TS()};
      await F.setDoc(ref, b); bump({readers:F.increment(1)}); return Object.assign({id:ref.id}, b); }),
    removeBoy: wrap(async bid=>{ need(); await F.deleteDoc(stateRef(bid)); await F.deleteDoc(boyRef(bid)); }),
    getState: wrap(async bid=>{ need(); const d=await F.getDoc(stateRef(bid)); return unpack(d.exists() ? d.data().S : null); }),
    putState: wrap(async (bid,S)=>{ need(); await F.setDoc(stateRef(bid), {S:pack(S), updated:TS()}); }),
    putSummary: wrap(async (bid,sum)=>{ need(); await F.updateDoc(boyRef(bid), {summary:sum}); }),
    joinClass: wrap(async (bid,code)=>{ need(); code=cleanCode(code);
      const c=await F.getDoc(F.doc(fs, 'joinCodes', code||'-')); if(!c.exists()) throw new Error('That class code was not found. Check it with his rebbe.');
      const className=c.data().className||'his class'; await F.updateDoc(boyRef(bid), {classId:c.data().classId, classCode:code, className}); return className; }),
    leaveClass: wrap(async bid=>{ need(); await F.updateDoc(boyRef(bid), {classId:null, classCode:null, className:null}); }),
    classes: wrap(async ()=>{ const uid=need(); return (await list(F.query(col('classes'), F.where('rebbes','array-contains',uid)))).sort((a,b)=>a.name.localeCompare(b.name)); }),
    addClass: wrap(async name=>{ const uid=need(); name=cleanName(name); if(!name) throw new Error('Type a name for the class.');
      const ref=F.doc(col('classes'));
      for(let tries=0; tries<5; tries++){ const code=newCode(), cref=F.doc(fs, 'joinCodes', code);
        try{ await F.runTransaction(fs, async t=>{ const ex=await t.get(cref); if(ex.exists()) throw {retry:true};
            t.set(ref,{name, code, rebbes:[uid], created:TS()}); t.set(cref,{classId:ref.id, className:name, owner:uid}); });
          return {id:ref.id, name, code, rebbes:[uid]};
        }catch(e){ if(!(e&&e.retry)) throw e; } }
      throw new Error('Try again.'); }),
    classBoys: wrap(async cid=>{ need(); return list(F.query(col('boys'), F.where('classId','==',cid))); }),
    /* a school: the principal makes it; its code lets rebbeim link their classes (he then sees them and their boys' summaries) */
    canSchool: true,
    schools: wrap(async ()=>{ const uid=need(); return (await list(F.query(col('schools'), F.where('heads','array-contains',uid)))).sort((a,b)=>a.name.localeCompare(b.name)); }),
    addSchool: wrap(async name=>{ const uid=need(); name=cleanName(name); if(!name) throw new Error('Type the school\'s name.');
      const ref=F.doc(col('schools'));
      for(let tries=0; tries<5; tries++){ const code=newCode(), cref=F.doc(fs, 'schoolCodes', code);
        try{ await F.runTransaction(fs, async t=>{ const ex=await t.get(cref); if(ex.exists()) throw {retry:true};
            t.set(ref,{name, code, heads:[uid], created:TS()}); t.set(cref,{schoolId:ref.id, schoolName:name, owner:uid}); });
          return {id:ref.id, name, code, heads:[uid]};
        }catch(e){ if(!(e&&e.retry)) throw e; } }
      throw new Error('Try again.'); }),
    schoolClasses: wrap(async sid=>{ need(); return list(F.query(col('classes'), F.where('schoolId','==',sid))); }),
    linkClass: wrap(async (cid,code)=>{ need(); code=cleanCode(code);
      const c=await F.getDoc(F.doc(fs, 'schoolCodes', code||'-')); if(!c.exists()) throw new Error('That school code was not found. Check it with the principal.');
      await F.updateDoc(F.doc(fs,'classes',cid), {schoolId:c.data().schoolId, schoolCode:code, schoolName:c.data().schoolName}); return c.data().schoolName; }),
    unlinkClass: wrap(async cid=>{ need(); await F.updateDoc(F.doc(fs,'classes',cid), {schoolId:null, schoolCode:null, schoolName:null}); }),
    /* a tutor or the other parent: the parent who added him makes a code (good for 7 days); the other adult types it */
    canShare: true, mine: b => !!me && !!b.guardians && b.guardians[0] === me.uid,
    shareBoy: wrap(async (bid, name)=>{ const uid=need();
      for(let tries=0; tries<5; tries++){ const code=newCode(), ref=F.doc(fs, 'shareCodes', code);
        if((await F.getDoc(ref)).exists()) continue;
        await F.setDoc(ref, {boyId:bid, boyName:name, owner:uid, until:F.Timestamp.fromMillis(Date.now()+7*864e5)}); return code; }
      throw new Error('Try again.'); }),
    joinBoy: wrap(async code=>{ const uid=need(); code=cleanCode(code);
      const c=await F.getDoc(F.doc(fs, 'shareCodes', code||'-'));
      if(!c.exists() || c.data().until.toMillis() < Date.now()) throw new Error('That code was not found, or it is more than a week old. Ask his parent for a new one.');
      await F.updateDoc(boyRef(c.data().boyId), {guardians:F.arrayUnion(uid), shareCode:code}); return c.data().boyName; }),
    leaveBoy: wrap(async bid=>{ const uid=need(); await F.updateDoc(boyRef(bid), {guardians:F.arrayRemove(uid)}); }),
    /* recordings: only with his parent's or guardian's "yes" (consent.js; keepClip checks it, and the rules refuse a clip with no tag).
       Saved with NO child, name or account on them: the item, what he should say, the adult's mark, and his random reader key (rk)
       and training answer (train), so the school's tools keep only train-yes clips and honour a later "no". Nobody can read them back from the app. */
    addClip: wrap(async c=>{ need(); if(!st) return; if(!c || typeof c.rk !== 'string' || typeof c.train !== 'boolean') return;   // no permission tag: nothing saved
      const ref=F.doc(col('clips')), path='clips/'+ref.id+(c.type==='audio/mp4'?'.m4a':'.webm');
      await F.uploadBytes(F.ref(st, path), c.blob, {contentType:c.type});
      await F.setDoc(ref, Object.assign({item:c.item, say:c.say, step:c.step, mark:c.mark||null, ms:c.ms|0, type:c.type, path, at:TS(), rk:c.rk, train:c.train, cv:c.cv|0}, Array.isArray(c.talk) ? {talk:c.talk.slice(-24).map(x=>x|0)} : {}));   // talk: when someone spoke (ms), see voice.js talkWatch()
      if(c.train===true) bump({clips:F.increment(1), ms:F.increment(Math.min(20000, c.ms|0)), steps:{[String(c.step||'other').slice(0,20)]:F.increment(1)}, weeks:{['w'+Math.floor(Date.now()/6048e5)]:F.increment(1)}}); }),
    /* a "no" given later (consent.js give() -> off): 'train' = never use his recordings for training; 'all' = delete his recordings.
       One write-only note per reader key, read only by the school's tools (clip-export.js skips, clip-purge.js deletes). */
    optOut: wrap(async (rk, what)=>{ need(); if(!/^[A-Za-z0-9]{20}$/.test(String(rk)) || !['train','all'].includes(what)) return;
      await F.setDoc(F.doc(fs, 'optouts', rk + '-' + what), {rk, what, at:TS()}); }),
    /* the Voice Library: how many recordings, hours and readers, by step and by week. Numbers only: no names, no recordings */
    library: wrap(async ()=>{ need(); const d=await F.getDoc(F.doc(fs,'stats','library')); return Object.assign({clips:0, ms:0, readers:0, steps:{}, weeks:{}}, d.exists()?d.data():{}); })
  };
}

/* ---------- school mode (docs/kriah/INTO-2.0.md section 4): opened inside Tashbar Learning 2.0 as ?from=v2, in its frame ----------
   His 2.0 sign-in is the only one: no Royal Gate sign-in, no shields to pick, no Google. The 2.0 page tells it who he is and hands it his
   saved record; every save goes back to the 2.0 page, which keeps it on the 2.0 server under his student id. The record is the same
   packed record the cloud keeps (state/main), so nothing new is invented about a skill or a lesson. Messages (all carry kk):
     here -> 2.0: {kk:'hello',v:1}  {kk:'state',v:1,seq,id,S}  {kk:'summary',v:1,id,sum}  {kk:'exit',v:1}
     2.0 -> here: {kk:'boy',v:1,boy:{id,name,grade,kk:{units}},state}      {kk:'saved',v:1,seq,ok,error}
   Only the 2.0 site (or a test page on this computer) may answer; after it answers, every message goes to it alone. */
const V2_SITES = ['https://tashbar-learning-v2.web.app', 'https://tashbar-learning-v2.firebaseapp.com'];
const SCHOOL_MAX = 45000;
const isV2 = o => V2_SITES.includes(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(String(o));
function SchoolStore(win){
  const host = win.parent && win.parent !== win ? win.parent : null;
  let me = null, boy = null, st = null, origin = null, seq = 0, gave = false, tries = 0;
  const waits = {}, users = [], send = m => { if(host) host.postMessage(Object.assign({v:1}, m), origin || '*'); };   // hello carries nothing about him
  const tell = () => { gave = true; users.forEach(cb => { try{ cb(me); }catch(e){ console.warn(e); } }); };
  win.addEventListener('message', e => { const m = e.data; if(!m || typeof m !== 'object' || !m.kk || e.source !== host || !isV2(e.origin)) return;
    if(m.kk === 'boy' && !boy && m.boy && m.boy.id){ origin = e.origin; boy = {id:String(m.boy.id), name:cleanName(m.boy.name) || 'Reader', grade:m.boy.grade != null ? String(m.boy.grade) : null,
        classId:null, classCode:null, summary:null,
        kk: /* the 2.0 K Kriyah units he passed (INTO-2.0 section 4: never sent back) */ m.boy.kk && Array.isArray(m.boy.kk.units) ? {units:m.boy.kk.units.map(Number).filter(n=>n>=1 && n<=10).slice(0,10)} : null}; st = m.state || null; me = {uid:'school', name:'Tashbar Learning 2.0', school:true}; tell(); }
    else if(m.kk === 'saved' && waits[m.seq]){ const w = waits[m.seq]; delete waits[m.seq]; m.ok ? w.ok() : w.no(new Error(m.error || 'the school did not save it')); } });
  const hello = () => { if(boy) return; if(++tries > 30){ if(!gave) tell(); return; } send({kk:'hello'}); setTimeout(hello, 1000); };   // the 2.0 page may still be loading: say hello for 30 s, then "open it from your path"
  if(host) setTimeout(hello, 0); else setTimeout(tell, 0);
  const no = () => Promise.reject(new Error('In school, this is done in Tashbar Learning 2.0.'));
  return {
    mode:'school', records:false, canSchool:false, canShare:false,
    async ready(){ return me; }, user(){ return me; }, onUser(cb){ users.push(cb); if(gave) cb(me); },
    async signOut(){ send({kk:'exit'}); },
    async boys(){ return boy ? [boy] : []; },
    async getState(bid){ const S = unpack(bid === (boy && boy.id) ? st : null); if(boy && boy.grade && !S.grade) S.grade = boy.grade; return S; },
    putState(bid, S){ if(!boy || bid !== boy.id) return Promise.resolve(); let P = pack(S);
      for(const k of [10, 5, 2, 0]) if(JSON.stringify(P).length > SCHOOL_MAX) P = pack(S, k);   // the school keeps at most SCHOOL_MAX characters (src/V2Kriyah.js V2K.MAX): his oldest tries go first
      const n = ++seq; st = P;
      return new Promise((ok, bad) => { const t = setTimeout(() => { delete waits[n]; bad(new Error('no answer from Tashbar Learning 2.0')); }, 10000);
        waits[n] = {ok:() => { clearTimeout(t); ok(); }, no:e => { clearTimeout(t); bad(e); }}; send({kk:'state', seq:n, id:boy.id, S:P}); }); },
    async putSummary(bid, sum){ if(boy && bid === boy.id) send({kk:'summary', id:boy.id, sum:JSON.parse(JSON.stringify(sum || null))}); },
    addBoy: no, removeBoy: no, joinClass: no, leaveClass: no, addClass: no, shareBoy: no, joinBoy: no,
    async classes(){ return []; }, async classBoys(){ return []; }, async schools(){ return []; }, async leaveBoy(){},
    mine(){ return false; }, async library(){ return null; }, async addClip(){}, async optOut(){}
  };
}

const cfg = root.KRIAH_FIREBASE;
const fromV2 = typeof location !== 'undefined' && /[?&]from=v2(&|$)/.test(location.search);
root.KriahStore = fromV2 ? SchoolStore(root) : (cfg && root.KriahFB) ? CloudStore(root.KriahFB, cfg) : (typeof localStorage!=='undefined' ? LocalStore() : null);
root.KriahStoreTools = {pack, unpack, newCode, cleanCode, cleanName, isV2};
})(typeof self !== 'undefined' ? self : this);
