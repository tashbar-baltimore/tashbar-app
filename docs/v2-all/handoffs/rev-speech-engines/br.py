import os, sys, tempfile, threading, datetime, subprocess, json
sys.path.insert(0, os.path.join(os.getcwd(), 'fix/kriah-site/tools/speech-bench/pilot'))
os.environ['KRIYAH_PILOT_DATA'] = os.path.join(tempfile.mkdtemp(), 'd')
import pilot
pilot.session('TEST', 'yeshivish', datetime.date.today().isoformat(), test=True)
s = pilot.make_server(os.path.join(pilot.data_root(), 'sessions', 'TEST')); threading.Thread(target=s.serve_forever, daemon=True).start()
url = 'http://127.0.0.1:%d/' % s.server_address[1]
js = r"""const { chromium } = require('playwright'); (async () => { const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
 const p = await b.newPage(); await p.goto(process.argv[2]); await p.waitForTimeout(1500);
 const r = await p.evaluate(async () => { const st = await (await fetch('/state')).json(); const k = await fetch('/skip/P03-A', { method: 'POST', body: new Blob([]) }); return [st.cards.length, k.status, document.body.innerText.slice(0, 80)]; });
 console.log(JSON.stringify(r)); await p.screenshot({ path: 'recorder.png' }); await b.close(); })();"""
open('br.js', 'w').write(js)
print(subprocess.run(['node', 'br.js', url], capture_output=True, text=True, cwd=os.getcwd()).stdout.strip())
print(json.load(open(os.path.join(pilot.data_root(), 'sessions', 'TEST', 'session.json')))['kept'])
