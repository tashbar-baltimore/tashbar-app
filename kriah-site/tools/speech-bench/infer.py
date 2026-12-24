#!/usr/bin/env python3
"""SPEECH-BENCH offline phone inference (lane SPEECH-BENCH). NOT FOR USE until the HoS approves an adult volunteer recording
(VOLUNTEER-PROTOCOL.md). It reads ONLY the WAV files an approved manifest lists, checks each file's sha256, runs the Apache-2.0 model
facebook/wav2vec2-xlsr-53-espeak-cv-ft from a LOCAL folder with every network path off, and writes phone tokens (never audio) as JSON lines
for adapter.js. No upload, no provider, no training, no copy of any audio.

  python3 infer.py --manifest approved.json --model-dir /local/wav2vec2-xlsr-53-espeak-cv-ft --out phones.jsonl
  python3 infer.py --self-test        # checks the refusals with no audio and no model

Manifest (JSON, next to the WAV files):
  {"approved_by": "<role, never a name of a student>", "approval_ref": "<board/HoS line>", "consent_ref": "<consent form code>",
   "havara": "yeshivish|litvish|chassidish|yekkish", "delete_by": "YYYY-MM-DD",
   "items": [{"id": "P01-A", "wav": "p01a.wav", "sha256": "<64 hex>"}]}
WAV: 16 kHz, mono, 16-bit PCM, 0.2 to 10 seconds (no resampling here, so nothing is guessed).
"""
import hashlib, json, os, struct, sys, time

HAVARAS = {"yeshivish", "litvish", "chassidish", "yekkish"}
SKIP = {"<pad>", "<s>", "</s>", "<unk>"}


class Refused(Exception):
    pass


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for b in iter(lambda: f.read(1 << 16), b""):
            h.update(b)
    return h.hexdigest()


def load_manifest(path):
    path = os.path.realpath(path)
    try:
        m = json.load(open(path, encoding="utf-8"))
    except Exception as e:
        raise Refused("manifest is not readable JSON: %s" % e)
    for k in ("approved_by", "approval_ref", "consent_ref", "havara", "delete_by", "items"):
        if not m.get(k):
            raise Refused("manifest has no %s: nothing runs without an approval, a consent code and a deletion date" % k)
    if m["havara"] not in HAVARAS:
        raise Refused("unknown havara %r" % m["havara"])
    if time.strftime("%Y-%m-%d") > m["delete_by"]:
        raise Refused("past delete_by %s: the recordings must already be deleted" % m["delete_by"])
    base, seen, items = os.path.dirname(path), set(), []
    for it in m["items"]:
        i, w, s = it.get("id"), it.get("wav"), it.get("sha256", "")
        if not i or i in seen:
            raise Refused("missing or repeated id %r" % i)
        seen.add(i)
        if not w or "://" in w or os.path.isabs(w):
            raise Refused("%s: only a file name next to the manifest is allowed, not %r" % (i, w))
        f = os.path.realpath(os.path.join(base, w))
        if os.path.dirname(f) != base or os.path.islink(os.path.join(base, w)):
            raise Refused("%s: %r is outside the manifest folder or a link" % (i, w))
        if not os.path.isfile(f):
            raise Refused("%s: %r is not there" % (i, w))
        if len(s) != 64 or sha256(f) != s.lower():
            raise Refused("%s: sha256 does not match the approved file" % i)
        items.append((i, f))
    return m, items


def read_wav(path):
    """16 kHz mono PCM16 only; returns float samples in [-1, 1]."""
    with open(path, "rb") as fh:
        b = fh.read()
    if len(b) < 44 or b[:4] != b"RIFF" or b[8:12] != b"WAVE":
        raise Refused("%s is not a WAV file" % os.path.basename(path))
    pos, fmt, data = 12, None, None
    while pos + 8 <= len(b):
        cid, n = b[pos:pos + 4], struct.unpack("<I", b[pos + 4:pos + 8])[0]
        if cid == b"fmt ":
            fmt = struct.unpack("<HHIIHH", b[pos + 8:pos + 24])
        elif cid == b"data":
            data = b[pos + 8:pos + 8 + n]
        pos += 8 + n + (n & 1)
    if not fmt or data is None:
        raise Refused("%s has no fmt or data chunk" % os.path.basename(path))
    tag, ch, rate, _, _, bits = fmt
    if (tag, ch, rate, bits) != (1, 1, 16000, 16):
        raise Refused("%s must be 16 kHz mono 16-bit PCM (it is %d Hz, %d ch, %d bit, format %d)" % (os.path.basename(path), rate, ch, bits, tag))
    n = len(data) // 2
    if not (0.2 * 16000 <= n <= 10 * 16000):
        raise Refused("%s is %.2f s; allowed 0.2 to 10 s" % (os.path.basename(path), n / 16000))
    return [x / 32768.0 for x in struct.unpack("<%dh" % n, data[:n * 2])]


def ctc_tokens(probs, id2tok):
    """greedy CTC: one token per run of the same best label; its probability is the best frame probability in that run.
    speech = share of frames whose best label is not padding (a no-speech guard for the adapter)."""
    out, prev, speech = [], None, 0
    for row in probs:
        k = max(range(len(row)), key=row.__getitem__)
        t = id2tok[k]
        if t != "<pad>":
            speech += 1
        if k != prev and t not in SKIP:
            out.append([("|" if t in (" ", "|") else t), row[k]])
        elif k == prev and out and t not in SKIP:
            out[-1][1] = max(out[-1][1], row[k])
        prev = k
    return out, (speech / len(probs) if probs else 0.0)


def run(manifest, model_dir, out):
    m, items = load_manifest(manifest)
    for k in ("HF_HUB_OFFLINE", "TRANSFORMERS_OFFLINE", "HF_DATASETS_OFFLINE"):
        os.environ[k] = "1"
    try:
        import torch
        from transformers import Wav2Vec2ForCTC, Wav2Vec2Processor
    except ImportError as e:
        raise Refused("torch and transformers are not installed (%s); nothing ran" % e)
    if not os.path.isfile(os.path.join(model_dir, "config.json")):
        raise Refused("no local model in %s (it is never downloaded by this script)" % model_dir)
    wfile = next((os.path.join(model_dir, f) for f in ("pytorch_model.bin", "model.safetensors") if os.path.isfile(os.path.join(model_dir, f))), None)
    if not wfile:
        raise Refused("no weights in %s" % model_dir)
    proc = Wav2Vec2Processor.from_pretrained(model_dir, local_files_only=True)
    model = Wav2Vec2ForCTC.from_pretrained(model_dir, local_files_only=True).eval()
    id2tok = {v: k for k, v in proc.tokenizer.get_vocab().items()}
    msha = sha256(wfile)
    with open(out, "w", encoding="utf-8") as fo:
        for i, f in items:
            x = read_wav(f)
            t0 = time.time()
            with torch.no_grad():
                inp = proc(x, sampling_rate=16000, return_tensors="pt")
                pr = torch.softmax(model(inp.input_values).logits[0], dim=-1).tolist()
            toks, speech = ctc_tokens(pr, id2tok)
            fo.write(json.dumps({"id": i, "tokens": [t for t, _ in toks], "probs": [round(p, 4) for _, p in toks], "speech": round(speech, 3),
                                 "havara": m["havara"], "model": "facebook/wav2vec2-xlsr-53-espeak-cv-ft", "model_sha256": msha[:16],
                                 "latency_ms": round((time.time() - t0) * 1000), "mock": False}, ensure_ascii=False) + "\n")
    print("wrote %d rows to %s (tokens only, no audio)" % (len(items), out))


def self_test():
    import tempfile
    ok = 0
    d = tempfile.mkdtemp()
    def expect(m, what):
        nonlocal ok
        p = os.path.join(d, "m.json")
        json.dump(m, open(p, "w"))
        try:
            load_manifest(p)
            print("FAIL accepted:", what)
        except Refused as e:
            ok += 1
            print("ok   refused:", what, "->", e)
    good = {"approved_by": "role", "approval_ref": "x", "consent_ref": "c1", "havara": "yeshivish", "delete_by": "2999-01-01"}
    expect({}, "no approval")
    expect(dict(good, havara="modern", items=[{"id": "a"}]), "unknown havara")
    expect(dict(good, delete_by="2000-01-01", items=[{"id": "a"}]), "past the deletion date")
    expect(dict(good, items=[{"id": "a", "wav": "https://example.org/a.wav", "sha256": "0" * 64}]), "a URL")
    expect(dict(good, items=[{"id": "a", "wav": "/etc/passwd", "sha256": "0" * 64}]), "an absolute path")
    expect(dict(good, items=[{"id": "a", "wav": "../a.wav", "sha256": "0" * 64}]), "a path outside the folder")
    open(os.path.join(d, "t.wav"), "w").write("not audio")
    expect(dict(good, items=[{"id": "a", "wav": "t.wav", "sha256": "0" * 64}]), "a wrong sha256")
    expect(dict(good, items=[{"id": "a", "wav": "t.wav", "sha256": sha256(os.path.join(d, "t.wav"))}, {"id": "a", "wav": "t.wav", "sha256": "0" * 64}]), "a repeated id")
    p = os.path.join(d, "m.json")
    json.dump(dict(good, items=[{"id": "a", "wav": "t.wav", "sha256": sha256(os.path.join(d, "t.wav"))}]), open(p, "w"))
    try:
        read_wav(load_manifest(p)[1][0][1])
        print("FAIL a text file read as WAV")
    except Refused as e:
        ok += 1
        print("ok   refused: a text file named .wav ->", e)
    toks, sp = ctc_tokens([[.9, .05, .05], [.1, .8, .1], [.1, .7, .2], [.9, .05, .05], [.1, .1, .8]], {0: "<pad>", 1: "b", 2: "ɔ"})
    good_ctc = [t for t, _ in toks] == ["b", "ɔ"] and abs(toks[0][1] - .8) < 1e-9 and abs(sp - .6) < 1e-9
    ok += good_ctc
    print(("ok  " if good_ctc else "FAIL") + " greedy CTC: runs collapse, padding dropped, best frame kept (%s, speech %.1f)" % (toks, sp))
    print("all ok" if ok == 10 else "%d of 10 ok" % ok)
    return ok == 10


if __name__ == "__main__":
    a = sys.argv
    if "--self-test" in a:
        sys.exit(0 if self_test() else 1)
    try:
        g = lambda k: a[a.index(k) + 1]
        run(g("--manifest"), g("--model-dir"), g("--out"))
    except Refused as e:
        print("REFUSED:", e)
        sys.exit(2)
    except (ValueError, IndexError):
        print(__doc__)
        sys.exit(2)
