// Privacy rules test. Needs the Firestore emulator:
//   npx firebase emulators:exec --only firestore --project demo-kriah "node tests/rules.test.js"
const {initializeTestEnvironment, assertSucceeds, assertFails} = require('@firebase/rules-unit-testing');
const fs = require('fs'), path = require('path');
let failed = 0; const t = async (name, p) => { try { await p; console.log('ok  ', name); } catch(e) { failed++; console.log('FAIL', name, e.message); } };
(async()=>{
  const env = await initializeTestEnvironment({projectId:'demo-kriah', firestore:{rules:fs.readFileSync(path.join(__dirname,'..','firestore.rules'),'utf8'), host:'127.0.0.1', port:8085}});
  const as = uid => env.authenticatedContext(uid).firestore(), anon = env.unauthenticatedContext().firestore();
  const P = as('parent'), R = as('rebbe'), X = as('stranger');
  const boy = {name:'Moshe', guardians:['parent'], classId:null, classCode:null, summary:null};
  await t('parent adds his boy', assertSucceeds(P.doc('boys/b1').set(boy)));
  await t('cannot add a boy for someone else', assertFails(X.doc('boys/b2').set(Object.assign({}, boy, {guardians:['parent']}))));
  await t('signed-out cannot add', assertFails(anon.doc('boys/b3').set(boy)));
  await t('no extra fields (e.g. last name)', assertFails(P.doc('boys/b4').set(Object.assign({}, boy, {last:'X'}))));
  await t('parent saves practice', assertSucceeds(P.doc('boys/b1/state/main').set({S:{items:{}}})));
  await t('parent reads practice', assertSucceeds(P.doc('boys/b1/state/main').get()));
  await t('stranger cannot read the boy', assertFails(X.doc('boys/b1').get()));
  await t('stranger cannot read practice', assertFails(X.doc('boys/b1/state/main').get()));
  await t('stranger cannot list boys', assertFails(X.collection('boys').get()));
  // rebbe makes a class with its code, in one go
  const cl = {name:'Kitah Alef', code:'ABCDEF', rebbes:['rebbe']};
  await t('rebbe makes a class and code', assertSucceeds(R.runTransaction(async tr=>{ tr.set(R.doc('classes/c1'), cl); tr.set(R.doc('joinCodes/ABCDEF'), {classId:'c1', className:'Kitah Alef', owner:'rebbe'}); })));
  await t('cannot take over a class with a fake code', assertFails(X.runTransaction(async tr=>{ tr.set(X.doc('joinCodes/ZZZZZZ'), {classId:'c1', className:'x', owner:'stranger'}); })));
  await t('codes cannot be listed', assertFails(X.collection('joinCodes').get()));
  await t('a code can be looked up', assertSucceeds(P.doc('joinCodes/ABCDEF').get()));
  await t('rebbe cannot see the boy before the parent joins', assertFails(R.doc('boys/b1').get()));
  await t('parent cannot join with a wrong code', assertFails(P.doc('boys/b1').update({classId:'c1', classCode:'WRONG1'})));
  await t('parent joins with the right code', assertSucceeds(P.doc('boys/b1').update({classId:'c1', classCode:'ABCDEF', className:'Kitah Alef'})));
  await t('cannot fake the class name', assertFails(P.doc('boys/b1').update({className:'Other'})));
  await t('rebbe sees his class boys', assertSucceeds(R.collection('boys').where('classId','==','c1').get()));
  await t('rebbe reads and saves practice', assertSucceeds(R.doc('boys/b1/state/main').set({S:{items:{a:1}}})));
  await t('rebbe updates the summary', assertSucceeds(R.doc('boys/b1').update({summary:{g:1}})));
  await t('rebbe cannot rename the boy', assertFails(R.doc('boys/b1').update({name:'Other'})));
  await t('rebbe cannot add himself as a parent', assertFails(R.doc('boys/b1').update({guardians:['parent','rebbe']})));
  await t('rebbe cannot delete the boy', assertFails(R.doc('boys/b1').delete()));
  await t('stranger cannot read the class', assertFails(X.doc('classes/c1').get()));
  // recordings: no name on them, add-only
  const clip = {item:'let:ב', say:'Beis', step:'let', mark:'RIGHT', ms:900, type:'audio/webm', path:'clips/k1abcdefgh.webm'};
  await t('a signed-in user saves a recording', assertSucceeds(P.doc('clips/k1abcdefgh').set(clip)));
  await t('signed-out cannot', assertFails(anon.doc('clips/k2abcdefgh').set(Object.assign({}, clip, {path:'clips/k2abcdefgh.webm'}))));
  await t('a recording cannot carry a child or account', assertFails(P.doc('clips/k3abcdefgh').set(Object.assign({}, clip, {path:'clips/k3abcdefgh.webm', boy:'b1'}))));
  await t('a recording must point at its own sound file', assertFails(P.doc('clips/k4abcdefgh').set(Object.assign({}, clip, {path:'clips/other.webm'}))));
  await t('nobody can read recordings from the app', assertFails(P.doc('clips/k1abcdefgh').get()));
  await t('nobody can list recordings', assertFails(R.collection('clips').get()));
  await t('nobody can change a recording', assertFails(P.doc('clips/k1abcdefgh').update({mark:'WRONG'})));
  // share codes: a tutor or the other parent joins the same boy
  const {Timestamp} = require('firebase/firestore');
  const soon = Timestamp.fromMillis(Date.now()+7*864e5), T = as('tutor');
  await t('parent makes a share code for his boy', assertSucceeds(P.doc('shareCodes/SHARE1').set({boyId:'b1', boyName:'Moshe', owner:'parent', until:soon})));
  await t('a share code cannot last more than a week', assertFails(P.doc('shareCodes/SHARE2').set({boyId:'b1', boyName:'Moshe', owner:'parent', until:Timestamp.fromMillis(Date.now()+30*864e5)})));
  await t('a stranger cannot make a share code for someone else\'s boy', assertFails(X.doc('shareCodes/SHARE3').set({boyId:'b1', boyName:'Moshe', owner:'stranger', until:soon})));
  await t('share codes cannot be listed', assertFails(X.collection('shareCodes').get()));
  await t('a tutor cannot join without a code', assertFails(T.doc('boys/b1').update({guardians:['parent','tutor']})));
  await t('a tutor cannot join with a wrong code', assertFails(T.doc('boys/b1').update({guardians:['parent','tutor'], shareCode:'NOPE00'})));
  await t('a tutor cannot add someone else', assertFails(T.doc('boys/b1').update({guardians:['parent','stranger'], shareCode:'SHARE1'})));
  await t('a tutor joins with the code', assertSucceeds(T.doc('boys/b1').update({guardians:['parent','tutor'], shareCode:'SHARE1'})));
  await t('the tutor sees him and his practice', assertSucceeds(T.doc('boys/b1/state/main').get()));
  await t('the tutor cannot erase him', assertFails(T.doc('boys/b1').delete()));
  await t('the tutor cannot remove the parent', assertFails(T.doc('boys/b1').update({guardians:['tutor']})));
  await t('the tutor can step away', assertSucceeds(T.doc('boys/b1').update({guardians:['parent']})));
  await t('then he no longer sees him', assertFails(T.doc('boys/b1').get()));
  await t('the parent deletes the share code', assertSucceeds(P.doc('shareCodes/SHARE1').delete()));
  await t('parent leaves the class', assertSucceeds(P.doc('boys/b1').update({classId:null, classCode:null, className:null})));
  await t('rebbe no longer sees him', assertFails(R.doc('boys/b1').get()));
  await t('parent removes his boy', assertSucceeds(P.doc('boys/b1/state/main').delete().then(()=>P.doc('boys/b1').delete())));
  await env.cleanup();
  console.log(failed ? failed+' FAILED' : 'all rules checks passed'); process.exit(failed?1:0);
})();
