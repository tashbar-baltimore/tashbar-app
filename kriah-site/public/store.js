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
function pack(S){
  const out = Object.assign({}, S, {items:{}});
  Object.keys(S.items||{}).forEach(id=>{ const s=S.items[id];
    out.items[id] = Object.assign({}, s, {h:(s.h||[]).slice(-HKEEP).map(h=>[h.ok?1:0,h.ms|0,h.code||'',h.day,h.mode||''].join(',')).join(';')}); });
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
    async addClip(){ }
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
    /* recordings: everyone who signs in agrees. Saved with NO child or account on them:
       only the item, what he should say, and the adult's mark. Nobody can read them back from the app. */
    addClip: wrap(async c=>{ need(); if(!st) return; const ref=F.doc(col('clips')), path='clips/'+ref.id+(c.type==='audio/mp4'?'.m4a':'.webm');
      await F.uploadBytes(F.ref(st, path), c.blob, {contentType:c.type});
      await F.setDoc(ref, Object.assign({item:c.item, say:c.say, step:c.step, mark:c.mark||null, ms:c.ms|0, type:c.type, path, at:TS()}, Array.isArray(c.talk) ? {talk:c.talk.slice(-24).map(x=>x|0)} : {}));   // talk: when someone spoke (ms), see voice.js talkWatch()
      bump({clips:F.increment(1), ms:F.increment(Math.min(20000, c.ms|0)), steps:{[String(c.step||'other').slice(0,20)]:F.increment(1)}, weeks:{['w'+Math.floor(Date.now()/6048e5)]:F.increment(1)}}); }),
    /* the Voice Library: how many recordings, hours and readers, by step and by week. Numbers only: no names, no recordings */
    library: wrap(async ()=>{ need(); const d=await F.getDoc(F.doc(fs,'stats','library')); return Object.assign({clips:0, ms:0, readers:0, steps:{}, weeks:{}}, d.exists()?d.data():{}); })
  };
}

const cfg = root.KRIAH_FIREBASE;
root.KriahStore = (cfg && root.KriahFB) ? CloudStore(root.KriahFB, cfg) : (typeof localStorage!=='undefined' ? LocalStore() : null);
root.KriahStoreTools = {pack, unpack, newCode, cleanCode, cleanName};
})(typeof self !== 'undefined' ? self : this);
