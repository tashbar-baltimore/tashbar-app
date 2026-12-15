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
  // recordings
  const clip = {item:'let:ב', say:'Beis', step:'let', mark:'RIGHT', markBy:'live', ms:900, day:1, type:'audio/webm', path:'voice/b1/k1.webm'};
  await t('no recording before the parent allows it', assertFails(P.doc('boys/b1/clips/k1').set(clip)));
  await t('rebbe cannot turn recording on', assertFails(R.doc('boys/b1').update({voice:{rec:true, train:false, by:'rebbe'}})));
  await t('cannot allow training without recording', assertFails(P.doc('boys/b1').update({voice:{rec:false, train:true, by:'parent'}})));
  await t('parent turns recording on', assertSucceeds(P.doc('boys/b1').update({voice:{rec:true, train:false, by:'parent'}})));
  await t('a recording is saved', assertSucceeds(P.doc('boys/b1/clips/k1').set(clip)));
  await t('a recording must point at its own sound file', assertFails(P.doc('boys/b1/clips/k2').set(Object.assign({}, clip, {path:'voice/b9/k2.webm'}))));
  await t('stranger cannot hear his recordings', assertFails(X.doc('boys/b1/clips/k1').get()));
  await t('his rebbe can list them', assertSucceeds(R.collection('boys/b1/clips').get()));
  await t('his rebbe can mark one', assertSucceeds(R.doc('boys/b1/clips/k1').update({mark:'WRONG', markBy:'rebbe'})));
  await t('a mark cannot pretend to be someone else', assertFails(R.doc('boys/b1/clips/k1').update({mark:'RIGHT', markBy:'parent'})));
  await t('a mark cannot change what was said', assertFails(R.doc('boys/b1/clips/k1').update({say:'Kaf', markBy:'rebbe'})));
  await t('parent turns recording off', assertSucceeds(P.doc('boys/b1').update({voice:{rec:false, train:false, by:'parent'}})));
  await t('no new recordings once off', assertFails(P.doc('boys/b1/clips/k3').set(Object.assign({}, clip, {path:'voice/b1/k3.webm'}))));
  await t('parent erases a recording', assertSucceeds(P.doc('boys/b1/clips/k1').delete()));
  await t('parent leaves the class', assertSucceeds(P.doc('boys/b1').update({classId:null, classCode:null, className:null})));
  await t('rebbe no longer sees him', assertFails(R.doc('boys/b1').get()));
  await t('parent removes his boy', assertSucceeds(P.doc('boys/b1/state/main').delete().then(()=>P.doc('boys/b1').delete())));
  await env.cleanup();
  console.log(failed ? failed+' FAILED' : 'all rules checks passed'); process.exit(failed?1:0);
})();
