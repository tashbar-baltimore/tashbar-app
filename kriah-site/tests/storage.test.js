// Who may save and hear the sound files. Needs the Firestore and Storage emulators:
//   npx firebase emulators:exec --only firestore,storage --project demo-kriah "node tests/storage.test.js"
const {initializeTestEnvironment, assertSucceeds, assertFails} = require('@firebase/rules-unit-testing');
const fs = require('fs'), path = require('path'), dir = path.join(__dirname, '..');
let failed = 0; const t = async (name, p) => { try { await p; console.log('ok  ', name); } catch(e) { failed++; console.log('FAIL', name, e.message); } };
(async()=>{
  const env = await initializeTestEnvironment({projectId:'demo-kriah',
    storage:{rules:fs.readFileSync(path.join(dir,'storage.rules'),'utf8'), host:'127.0.0.1', port:9199}});
  const st = uid => env.authenticatedContext(uid).storage(), sound = new Uint8Array(2000), meta = {contentType:'audio/webm'};
  await t('a signed-in user saves a sound file', assertSucceeds(st('parent').ref('clips/Ab3dEf6hIj.webm').put(sound, meta)));
  await t('signed-out cannot', assertFails(env.unauthenticatedContext().storage().ref('clips/Zb3dEf6hIj.webm').put(sound, meta)));
  await t('only sound files', assertFails(st('parent').ref('clips/Bb3dEf6hIj.webm').put(sound, {contentType:'text/html'})));
  await t('no big files', assertFails(st('parent').ref('clips/Cb3dEf6hIj.webm').put(new Uint8Array(500*1024), meta)));
  await t('no names in file names', assertFails(st('parent').ref('clips/moshe-cohen.webm').put(sound, meta)));
  await t('nobody can hear them from the app', assertFails(st('parent').ref('clips/Ab3dEf6hIj.webm').getDownloadURL()));
  await t('nobody can delete them from the app', assertFails(st('parent').ref('clips/Ab3dEf6hIj.webm').delete()));
  await t('nothing outside the clips folder', assertFails(st('parent').ref('voice/b1/x.webm').put(sound, meta)));
  await env.cleanup();
  console.log(failed ? failed+' FAILED' : 'all sound-file checks passed'); process.exit(failed?1:0);
})();
