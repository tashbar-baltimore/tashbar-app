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
  return JSON.parse(JSON.stringify(out));   // drops "undefined", which the server refuses
}
function unpack(P){
  if(!P) return {};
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
  const readClips = bid => { try{ return JSON.parse(localStorage.getItem('kriahsite:clips:'+bid)) || []; }catch(e){ return []; } };
  return {
    mode:'local',
    async ready(){ return me; }, user(){ return me; }, onUser(cb){ cb(me); },
    async signOut(){},
    async boys(){ return Object.values(db.boys).sort((a,b)=>a.name.localeCompare(b.name)); },
    async addBoy(name){ name=cleanName(name); if(!name) throw new Error('Type his first name.');
      const b={id:id(), name, classId:null, classCode:null, summary:null}; db.boys[b.id]=b; put(); return b; },
    async removeBoy(bid){ delete db.boys[bid]; delete db.states[bid]; put(); localStorage.removeItem('kriahsite:clips:'+bid); },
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
    /* recordings (only with the parent's permission) */
    async setVoice(bid,v){ db.boys[bid].voice={rec:!!v.rec, train:!!(v.rec&&v.train), at:Date.now()}; put(); return db.boys[bid]; },
    async addClip(bid,c){ const k='kriahsite:clips:'+bid, data=await new Promise(r=>{ const f=new FileReader(); f.onload=()=>r(f.result); f.readAsDataURL(c.blob); });
      let xs=readClips(bid); xs.push({id:id(), item:c.item, say:c.say, step:c.step, mark:c.mark||null, markBy:c.markBy||null, ms:c.ms, day:c.day, type:c.type, data, at:Date.now()});
      for(const n of [60,20,5]){ xs=xs.slice(-n); try{ localStorage.setItem(k, JSON.stringify(xs)); break; }catch(e){} } },
    async clips(bid){ return readClips(bid).slice().reverse(); },
    async clipUrl(c){ return c.data; },
    async markClip(bid,cid,mark){ const xs=readClips(bid), c=xs.find(x=>x.id===cid); if(c){ c.mark=mark; c.markBy='local'; localStorage.setItem('kriahsite:clips:'+bid, JSON.stringify(xs)); } },
    async eraseClips(bid){ localStorage.removeItem('kriahsite:clips:'+bid); }
  };
}

/* ---------- cloud mode (Firebase compat SDK) ---------- */
function CloudStore(firebase, config){
  const app = firebase.initializeApp(config), auth = firebase.auth(), fs = firebase.firestore(), st = firebase.storage();
  const FV = firebase.firestore.FieldValue;
  if(config.emulator){ auth.useEmulator('http://127.0.0.1:9099'); fs.useEmulator('127.0.0.1', 8085); st.useEmulator('127.0.0.1', 9199); } // tests only
  let me = null, readyP = new Promise(res=>{ const off=auth.onAuthStateChanged(u=>{ setMe(u); off(); res(me); }); });
  function setMe(u){ me = u ? {uid:u.uid, name:u.displayName||u.email||'Signed in', email:u.email} : null; }
  auth.onAuthStateChanged(setMe);
  const need = () => { if(!me) throw new Error('Please sign in first.'); return me.uid; };
  const boyRef = bid => fs.collection('boys').doc(bid);
  const stateRef = bid => boyRef(bid).collection('state').doc('main');
  const row = d => Object.assign({id:d.id}, d.data());
  const nice = e => { const m={ 'auth/invalid-credential':'That email and password do not match.', 'auth/wrong-password':'That email and password do not match.',
      'auth/user-not-found':'No account with that email yet. Tap "Make an account".', 'auth/email-already-in-use':'That email already has an account. Tap "Sign in".',
      'auth/weak-password':'Use a password of at least 8 letters and numbers.', 'auth/invalid-email':'Check the email address.',
      'auth/popup-closed-by-user':'The Google window was closed.', 'permission-denied':'This account is not allowed to do that.' };
    return new Error(m[e && e.code] || (e && e.message) || 'Something went wrong. Try again.'); };
  const wrap = f => async (...a) => { try{ return await f(...a); }catch(e){ throw nice(e); } };
  return {
    mode:'cloud',
    ready(){ return readyP; }, user(){ return me; },
    onUser(cb){ auth.onAuthStateChanged(u=>{ setMe(u); cb(me); }); },
    signIn: wrap(async (email,pw)=>{ await auth.signInWithEmailAndPassword(email.trim(), pw); }),
    signUp: wrap(async (email,pw)=>{ if(String(pw).length<8) throw {code:'auth/weak-password'}; await auth.createUserWithEmailAndPassword(email.trim(), pw); }),
    google: wrap(async ()=>{ await auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()); }),
    resetPassword: wrap(async email=>{ await auth.sendPasswordResetEmail(email.trim()); }),
    signOut: wrap(async ()=>{ await auth.signOut(); }),
    boys: wrap(async ()=>{ const uid=need(); const q=await fs.collection('boys').where('guardians','array-contains',uid).get();
      return q.docs.map(row).sort((a,b)=>a.name.localeCompare(b.name)); }),
    addBoy: wrap(async name=>{ const uid=need(); name=cleanName(name); if(!name) throw new Error('Type his first name.');
      const ref=fs.collection('boys').doc(); const b={name, guardians:[uid], classId:null, classCode:null, className:null, summary:null, created:FV.serverTimestamp()};
      await ref.set(b); return Object.assign({id:ref.id}, b); }),
    removeBoy: wrap(async bid=>{ need(); await self.KriahStore.eraseClips(bid); await stateRef(bid).delete(); await boyRef(bid).delete(); }),
    getState: wrap(async bid=>{ need(); const d=await stateRef(bid).get(); return unpack(d.exists ? d.data().S : null); }),
    putState: wrap(async (bid,S)=>{ need(); await stateRef(bid).set({S:pack(S), updated:FV.serverTimestamp()}); }),
    putSummary: wrap(async (bid,sum)=>{ need(); await boyRef(bid).update({summary:sum}); }),
    joinClass: wrap(async (bid,code)=>{ need(); code=cleanCode(code);
      const c=await fs.collection('joinCodes').doc(code||'-').get(); if(!c.exists) throw new Error('That class code was not found. Check it with his rebbe.');
      const className=c.data().className||'his class'; await boyRef(bid).update({classId:c.data().classId, classCode:code, className}); return className; }),
    leaveClass: wrap(async bid=>{ need(); await boyRef(bid).update({classId:null, classCode:null, className:null}); }),
    classes: wrap(async ()=>{ const uid=need(); const q=await fs.collection('classes').where('rebbes','array-contains',uid).get();
      return q.docs.map(row).sort((a,b)=>a.name.localeCompare(b.name)); }),
    addClass: wrap(async name=>{ const uid=need(); name=cleanName(name); if(!name) throw new Error('Type a name for the class.');
      const ref=fs.collection('classes').doc();
      for(let tries=0; tries<5; tries++){ const code=newCode(), cref=fs.collection('joinCodes').doc(code);
        try{ await fs.runTransaction(async t=>{ const ex=await t.get(cref); if(ex.exists) throw {retry:true};
            t.set(ref,{name, code, rebbes:[uid], created:FV.serverTimestamp()}); t.set(cref,{classId:ref.id, className:name, owner:uid}); });
          return {id:ref.id, name, code, rebbes:[uid]};
        }catch(e){ if(!(e&&e.retry)) throw e; } }
      throw new Error('Try again.'); }),
    classBoys: wrap(async cid=>{ need(); const q=await fs.collection('boys').where('classId','==',cid).get(); return q.docs.map(row); }),
    /* recordings (only with the parent's permission): sound in Storage voice/<boy>/<clip>, details in boys/<boy>/clips */
    setVoice: wrap(async (bid,v)=>{ const voice={rec:!!v.rec, train:!!(v.rec&&v.train), by:need(), at:FV.serverTimestamp()}; await boyRef(bid).update({voice}); return voice; }),
    addClip: wrap(async (bid,c)=>{ need(); const ref=boyRef(bid).collection('clips').doc(), path='voice/'+bid+'/'+ref.id+(c.type==='audio/mp4'?'.m4a':'.webm');
      await st.ref(path).put(c.blob, {contentType:c.type});
      await ref.set({item:c.item, say:c.say, step:c.step, mark:c.mark||null, markBy:c.markBy||null, ms:c.ms|0, day:c.day, type:c.type, path, at:FV.serverTimestamp()}); }),
    clips: wrap(async bid=>{ need(); const q=await boyRef(bid).collection('clips').orderBy('at','desc').limit(40).get(); return q.docs.map(row); }),
    clipUrl: wrap(async c=>st.ref(c.path).getDownloadURL()),
    markClip: wrap(async (bid,cid,mark)=>{ await boyRef(bid).collection('clips').doc(cid).update({mark, markBy:need()}); }),
    eraseClips: wrap(async bid=>{ need(); for(;;){ const q=await boyRef(bid).collection('clips').limit(100).get(); if(q.empty) break;
      for(const d of q.docs){ await st.ref(d.data().path).delete().catch(()=>{}); await d.ref.delete(); } } })
  };
}

const cfg = root.KRIAH_FIREBASE;
root.KriahStore = (cfg && root.firebase) ? CloudStore(root.firebase, cfg) : (typeof localStorage!=='undefined' ? LocalStore() : null);
root.KriahStoreTools = {pack, unpack, newCode, cleanCode, cleanName};
})(typeof self !== 'undefined' ? self : this);
