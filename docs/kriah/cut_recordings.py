"""Cut the rebbe's part recordings into single clips (one per line of RECORDING-SCRIPT.html), using the pauses between lines.
Each part must give exactly as many sounds as it has lines; if not, it says which part to look at, and writes nothing for it.
Run: python3 docs/kriah/cut_recordings.py FOLDER_WITH_PARTS OUT_FOLDER
Part files may be named anything that contains the part number ("Part 03.m4a", "part3.mp3"). Needs ffmpeg."""
import csv, os, re, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__))
src, dst = sys.argv[1], sys.argv[2]
os.makedirs(dst, exist_ok=True)
want = {}
for r in csv.DictReader(open(os.path.join(D, 'CLIPS.csv'), encoding='utf-8')):
    want.setdefault(int(r['part']), set()).add(int(r['line']))
files = {}
for f in os.listdir(src):
    m = re.search(r'(\d+)', f)
    if m and os.path.splitext(f)[1].lower() in ('.m4a', '.mp3', '.wav', '.aac', '.ogg', '.webm', '.opus', '.3gp'):
        files[int(m.group(1))] = os.path.join(src, f)

def sounds(path):
    """Start and end of each spoken stretch: silence of 0.7 s or more separates two lines."""
    p = subprocess.run(['ffmpeg', '-hide_banner', '-i', path, '-af', 'silencedetect=noise=-38dB:d=0.7', '-f', 'null', '-'], capture_output=True, text=True)
    dur = float(re.search(r'Duration: (\d+):(\d+):([\d.]+)', p.stderr).groups()[2]) + 60 * int(re.search(r'Duration: (\d+):(\d+)', p.stderr).group(2)) + 3600 * int(re.search(r'Duration: (\d+)', p.stderr).group(1))
    starts = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', p.stderr)]
    ends = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', p.stderr)]
    spans, t = [], 0.0
    for s, e in zip(starts, ends + [dur]):
        if s - t > 0.15: spans.append((t, s))
        t = e
    if dur - t > 0.15: spans.append((t, dur))
    return [(a, b) for a, b in spans if b - a > 0.15]

ok = bad = 0
for part in sorted(want):
    n = len(want[part])
    if part not in files:
        print('Part %02d: missing' % part); bad += 1; continue
    sp = sounds(files[part])
    if len(sp) != n:
        print('Part %02d: heard %d sounds, the script has %d lines. Listen for a slip, a long pause inside a word, or a cough; or record it again.' % (part, len(sp), n)); bad += 1; continue
    for i, (a, b) in enumerate(sp, 1):
        out = os.path.join(dst, 'p%02d-%02d.mp3' % (part, i))
        # a little air before and after, the same loudness for every clip, mono, small
        subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-ss', '%.3f' % max(0, a - 0.12), '-to', '%.3f' % (b + 0.18), '-i', files[part],
                        '-af', 'loudnorm=I=-18:TP=-2,afade=t=in:d=0.03', '-ac', '1', '-ar', '44100', '-b:a', '64k', out], check=True)
    print('Part %02d: %d clips' % (part, n)); ok += 1
print('Done: %d parts cut, %d to look at.' % (ok, bad))
