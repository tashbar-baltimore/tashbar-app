# Builds ONE offline HTML file from the exact proof at the COORD worktree (commit given as argv[1]). Sources are read from git (not the disk).
import subprocess, re, base64, json, sys, os
SRC = '/tmp/claude-0/s/031755744942/scratchpad/rl'; C = sys.argv[1]; OUT = sys.argv[2]; PT = os.path.dirname(os.path.abspath(__file__))
def show(p): return subprocess.run(['git', '-C', SRC, 'show', C + ':' + p], capture_output=True, check=True).stdout
def b64(p, mime): return 'data:' + mime + ';base64,' + base64.b64encode(show(p)).decode()
page = show('v2/app/lab/race/index.html').decode()
mod = re.search(r'<script type="module">(.*?)</script>', page, re.S).group(1)
# the module, with the loaders pointed at the embedded data, written next to the sources so the imports resolve
mods = {}
os.makedirs(PT + '/src/stage', exist_ok=True); os.makedirs(PT + '/src/lib', exist_ok=True); os.makedirs(PT + '/src/lab/race', exist_ok=True)
for p in ['stage/race-loop.js', 'stage/gfx-kit.js', 'lib/three.module.min.js', 'lib/GLTFLoader.js', 'lib/BufferGeometryUtils.js']:
    open(PT + '/src/' + p, 'wb').write(show('v2/app/' + p))
code = mod + page[:0]
urls = sorted(set(re.findall(r"'(/(?:pics|models)/[a-z0-9-]+\.(?:webp|glb))'", show('v2/app/stage/race-loop.js').decode() + mod)))
assets = {u: b64('art' + u, 'image/webp' if u.endswith('.webp') else 'model/gltf-binary') for u in urls}
entry = ("import RL0 from '../../stage/race-loop.js';\n"
         "const __A = window.__ASSETS; window.GFX.THREE.DefaultLoadingManager.setURLModifier((u) => __A[u] || __A[(u.match(/\\/(pics|models)\\/[^?#]+/) || [''])[0]] || u);\n"
         + code)
open(PT + '/src/lab/race/entry.js', 'w').write(entry)
subprocess.run([PT + '/node_modules/.bin/esbuild', PT + '/src/lab/race/entry.js', '--bundle', '--format=iife', '--minify', '--outfile=' + PT + '/bundle.js'], check=True)
bundle = open(PT + '/bundle.js').read()
css = ''
for p in ['stage/stage.css', 'stage/game-kit.css', 'stage/gfx-kit.css']:
    t = show('v2/app/' + p).decode()
    t = re.sub(r"url\(\.\./lib/fonts/([^)]+)\)", lambda m: 'url(' + b64('v2/app/lib/fonts/' + m.group(1), 'font/woff2') + ')', t)
    css += t + '\n'
classic = ''.join('<script>' + show('v2/app/' + p).decode().replace('</script', '<\\/script') + '</script>\n' for p in ['stage/stage.js', 'stage/game-kit.js', 'stage/focus.js', 'games/sky-bridges/bank.js', 'games/focus-cart/bank.js'])
head = page.split('<link rel="stylesheet"')[0]
style = re.search(r'<style>.*?</style>', page, re.S).group(0)
body = re.search(r'<body>(.*?)<script src=', page, re.S).group(1)
note = ('<!-- OFFLINE PREVIEW of the race-loop proof, built from commit ' + C + ' (v2/app/lab/race/index.html + stage/race-loop.js on gfx-kit.js), '
        'with every picture, model and font embedded. No network, no server, no learner data: a made-up boy, nothing is saved anywhere but this browser. -->\n')
html = (head.replace('<title>', '<title>[Offline preview ' + C[:9] + '] ') + note + '<style>' + css + '</style>\n' + style + '\n</head><body>' + body
        + '<script>window.__ASSETS=' + json.dumps(assets) + ';</script>\n' + classic + '<script>' + bundle.replace('</script', '<\\/script') + '</script>\n</body></html>\n')
open(OUT, 'w').write(html)
print('assets', len(assets), 'bytes', len(html))
