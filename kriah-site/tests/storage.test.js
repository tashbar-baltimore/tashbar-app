// Who may save and hear the sound files. Needs the Firestore and Storage emulators:
//   npx firebase emulators:exec --only firestore,storage --project demo-kriah "node tests/storage.test.js"
const {initializeTestEnvironment, assertSucceeds, assertFails} = require('@firebase/rules-unit-testing');
const fs = require('fs'), path = require('path'), dir = path.join(__dirname, '..');
let failed = 0; const t = async (name, p) => { try { await p; console.log('ok  ', name); } catch(e) { failed++; console.log('FAIL', name, e.message); } };
(async()=>{
  const env = await initializeTestEnvironment({projectId:'demo-kriah',
    firestore:{rules:fs.readFileSync(path.join(dir,'firestore.rules'),'utf8'), host:'127.0.0.1', port:8085},
    storage:{rules:fs.readFileSync(path.join(dir,'storage.rules'),'utf8'), host:'127.0.0.1', port:9199}});
  await env.withSecurityRulesDisabled(async c => { const d = c.firestore();
    await d.doc('classes/c1').set({name:'K', code:'ABCDEF', rebbes:['rebbe']});
    await d.doc('boys/b1').set({name:'Moshe', guardians:['parent'], classId:'c1', classCode:'ABCDEF', className:'K', summary:null, voice:{rec:false, train:false, by:'parent'}}); });
  const st = uid => env.authenticatedContext(uid).storage(), sound = new Uint8Array(2000), meta = {contentType:'audio/webm'};
  await t('no sound file before the parent allows recording', assertFails(st('parent').ref('voice/b1/a.webm').put(sound, meta)));
  await env.withSecurityRulesDisabled(c => c.firestore().doc('boys/b1').update({voice:{rec:true, train:false, by:'parent'}}));
  await t('parent saves a sound file', assertSucceeds(st('parent').ref('voice/b1/a.webm').put(sound, meta)));
  await t('rebbe of his class saves one too', assertSucceeds(st('rebbe').ref('voice/b1/b.webm').put(sound, meta)));
  await t('stranger cannot save one', assertFails(st('stranger').ref('voice/b1/c.webm').put(sound, meta)));
  await t('only sound files', assertFails(st('parent').ref('voice/b1/d.webm').put(sound, {contentType:'text/html'})));
  await t('no big files', assertFails(st('parent').ref('voice/b1/e.webm').put(new Uint8Array(500*1024), meta)));
  await t('parent hears it', assertSucceeds(st('parent').ref('voice/b1/a.webm').getDownloadURL()));
  await t('rebbe hears it', assertSucceeds(st('rebbe').ref('voice/b1/a.webm').getDownloadURL()));
  await t('stranger cannot hear it', assertFails(st('stranger').ref('voice/b1/a.webm').getDownloadURL()));
  await t('nothing outside the voice folder', assertFails(st('parent').ref('other/x.webm').put(sound, meta)));
  await t('parent erases it', assertSucceeds(st('parent').ref('voice/b1/a.webm').delete()));
  await env.cleanup();
  console.log(failed ? failed+' FAILED' : 'all sound-file checks passed'); process.exit(failed?1:0);
})();
