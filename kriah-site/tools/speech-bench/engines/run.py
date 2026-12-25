#!/usr/bin/env python3
"""SPEECH-ENGINES runner (Royal board seat SPEECH-ENGINES). PRIVATE, ADULT ONLY, OFFLINE. NOT FOR USE on any recording until the HoS
approves the adult volunteer protocol (SPEECH-BENCH-VOLUNTEER-PROTOCOL.md) with a written line on the Royal board.

It runs open, locally stored engines on the WAV files an approved manifest lists (sha256 checked by infer.py's own loader) and writes
what each engine heard (tokens, scores, text: never audio) as JSON lines, one line per item per engine:

  meta-free   facebook/wav2vec2-xlsr-53-espeak-cv-ft, greedy phones (the same line format adapter.js reads)          Apache-2.0
  meta-fc     the same model, PHONEME-SENSITIVE FORCED CHOICE: the CTC log-likelihood of the target's phones against each
              planned wrong reading of the same card (hyps.js); a choice the model's vocabulary cannot spell is not scored
  allo        Allosaurus uni2005 universal phones (GPL-3.0: research comparison only, never shipped in the app)            GPL-3.0
  whisper     openai/whisper small, Hebrew text: the NEGATIVE CONTROL only (it writes words, and nekudos mistakes vanish)  MIT

Nothing here decides right or wrong: score.js does that, against the blind listeners' adjudicated truth (kit.js resolve), with the
frozen SPLIT.json. Nothing is downloaded: every model is read from --model-root, and a weights file that needs the old (pickle) loader
is opened only when its sha256 is one of the PINNED values below (checked against the publisher's own address where it has one).

  python3 run.py --manifest approved.json --hyps hyps.json --model-root /local/models --engines meta-free,meta-fc,allo,whisper --out heard.jsonl
  python3 run.py --control-probes --hyps hyps.json --model-root /local/models --out controls.jsonl   # silence, low noise, a hum: NOT speech
  python3 run.py --self-test                                                                         # refusals, no audio, no model

Manifest: infer.py's format, plus "adult_only": true and "source": "consented-adult-volunteer" (or "licensed-adult-recording" with
"licence_ref" and "consent_terms_ref"). Anything marked synthetic, generated, text-to-speech, child or student is refused.
"""
import hashlib, json, os, sys, time, math, random, struct, tempfile, contextlib

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
import infer  # noqa: E402  (load_manifest, read_wav, ctc_tokens, sha256, Refused)

Refused = infer.Refused
ENGINES = ("meta-free", "meta-fc", "allo", "whisper")
PINNED = {   # sha256 of weights that need torch.load(weights_only=False); anything else is refused
    "ed3a0b6b1c0edf879ad9b11b1af5a0e6ab5db9205f891f668f8b0e6c6326e34e": "whisper base.pt (hash in openaipublic URL)",
    "9ecf779972d90ba49c06d968637d720dd632c55bbf19d441fb42bf17a411e794": "whisper small.pt (hash in openaipublic URL)",
    "552751ac877abcba22481a9d022c82b22f97b0254b72bd4e312cd744ed291cbe": "allosaurus uni2005 model.pt (pip allosaurus 1.0.2 download, 2026-12-25)",
}
SOURCES = {"consented-adult-volunteer", "licensed-adult-recording"}
BAD_WORDS = ("synthetic", "generated", "tts", "text-to-speech", "child", "student", "boy", "talmid", "kid")


def check_source(m):
    if m.get("adult_only") is not True:
        raise Refused('manifest must say "adult_only": true (no child or student voice is ever run)')
    src = str(m.get("source", ""))
    if src not in SOURCES:
        raise Refused("source must be one of %s, not %r" % (sorted(SOURCES), src))
    if src == "licensed-adult-recording" and not (m.get("licence_ref") and m.get("consent_terms_ref")):
        raise Refused("a licensed recording needs licence_ref and consent_terms_ref (checked first, in writing)")
    blob = json.dumps(m, ensure_ascii=False).lower()
    for w in BAD_WORDS:
        if ('"%s"' % w) in blob or (": true" in blob and ('"%s": true' % w) in blob):
            raise Refused("manifest mentions %r: synthetic speech and children are never run" % w)
    for it in m.get("items", []):
        for k in ("synthetic", "generated", "tts"):
            if it.get(k):
                raise Refused("%s is marked %s" % (it.get("id"), k))


def sha(path):
    return infer.sha256(path)


TEACH_REG = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "..", "docs", "kriah", "royal", "teaching-sounds", "register.json")


def teaching_shas(reg=TEACH_REG):
    """sha256 of every teaching clip (pending or approved). A teaching clip is never test evidence."""
    try:
        R = json.load(open(reg, encoding="utf-8"))
    except FileNotFoundError:
        return set()
    return {str(c.get("sha256", "")).lower() for c in R.get("clips", []) if c.get("sha256")}


def check_not_teaching(files, shas):
    for iid, f in files:
        if sha(f).lower() in shas:
            raise Refused("%s is a teaching clip (it is in the teaching register): teaching clips are never scored" % iid)


@contextlib.contextmanager
def pinned_load():
    """torch.load with weights_only=False ONLY for a PINNED sha256 (these files predate the safe format)."""
    import torch
    real = torch.load

    def load(f, *a, **k):
        p = f if isinstance(f, str) else getattr(f, "name", None)
        if p and os.path.isfile(p):
            h = sha(p)
            if h in PINNED:
                k["weights_only"] = False
                return real(f, *a, **k)
            raise Refused("weights %s (sha256 %s) are not pinned: not opened" % (os.path.basename(p), h[:16]))
        return real(f, *a, **k)
    torch.load = load
    try:
        yield
    finally:
        torch.load = real


class Meta:
    name = "facebook/wav2vec2-xlsr-53-espeak-cv-ft"

    def __init__(self, root):
        import torch
        from transformers import AutoProcessor, Wav2Vec2ForCTC
        d = os.path.join(root, "meta-phone")
        if not os.path.isfile(os.path.join(d, "config.json")):
            raise Refused("no local Meta model in %s" % d)
        self.torch = torch
        self.proc = AutoProcessor.from_pretrained(d, local_files_only=True)
        self.model = Wav2Vec2ForCTC.from_pretrained(d, local_files_only=True).eval()
        self.vocab = self.proc.tokenizer.get_vocab()
        self.id2tok = {v: k for k, v in self.vocab.items()}
        self.blank = self.proc.tokenizer.pad_token_id
        if self.blank is None or self.blank != self.model.config.pad_token_id or self.id2tok.get(self.blank) != "<pad>":
            raise Refused("the CTC blank is unclear: nothing ran")
        self.sha = sha(os.path.join(d, "pytorch_model.bin"))[:16]

    def logits(self, x):
        with self.torch.no_grad():
            inp = self.proc(x, sampling_rate=16000, return_tensors="pt")
            return self.model(inp.input_values).logits[0]

    def ids(self, phones):
        """phone list -> vocabulary ids; a phone the vocabulary lacks is spelled by its letters, else None (not scorable)."""
        out = []
        for p in phones:
            if p == "|":
                continue
            if p in self.vocab:
                out.append(self.vocab[p])
            elif all(c in self.vocab for c in p):
                out.extend(self.vocab[c] for c in p)
            else:
                return None
        return out or None

    def free(self, lg):
        pr = self.torch.softmax(lg, dim=-1).tolist()
        toks, speech, special = infer.ctc_tokens(pr, self.id2tok, self.blank)
        return {"tokens": [t[0] for t in toks], "probs": [round(t[1], 4) for t in toks], "min": [round(t[2], 4) for t in toks],
                "peak": [round(t[3], 4) for t in toks], "frames": [t[4] for t in toks], "speech": round(speech, 3), "special": round(special, 3)}

    def forced(self, lg, choices):
        """CTC log-likelihood of each choice's phones; higher = closer. The margin is target vs best other, in nats."""
        F = self.torch.nn.functional
        lp = F.log_softmax(lg, dim=-1).unsqueeze(1)   # T x 1 x V
        T = lp.shape[0]
        sc = []
        for c in choices:
            ids = self.ids(c["phones"])
            if ids is None or len(ids) > T:
                sc.append(None)
                continue
            loss = F.ctc_loss(lp, self.torch.tensor([ids]), self.torch.tensor([T]), self.torch.tensor([len(ids)]), blank=self.blank, reduction="sum", zero_infinity=False)
            v = -float(loss)
            sc.append(round(v, 3) if math.isfinite(v) else None)
        return sc


class Allo:
    name = "allosaurus uni2005"

    def __init__(self, root):
        from pathlib import Path
        import allosaurus.app as A
        base = Path(root) / "allosaurus"
        if not (base / "uni2005" / "model.pt").is_file():
            raise Refused("no local Allosaurus uni2005 in %s (it is never downloaded by this script)" % base)

        def no_download(*a, **k):
            raise Refused("Allosaurus tried to download a model: refused (offline, pinned models only)")
        A.download_model = no_download          # the package downloads on its own when its folder is empty: never here
        A.get_all_models = lambda *a, **k: [base / "uni2005"]
        with pinned_load():
            self.r = A.read_recognizer("uni2005", base)
        self.sha = sha(str(base / "uni2005" / "model.pt"))[:16]

    def free(self, wav):
        with pinned_load():
            s = self.r.recognize(wav, "ipa")
        return {"tokens": s.split()}


class Whisper:
    name = "openai/whisper small"

    def __init__(self, root):
        import whisper
        p = os.path.join(root, "whisper", "small.pt")
        if not os.path.isfile(p):
            raise Refused("no local whisper small.pt in %s" % os.path.dirname(p))
        with pinned_load():
            self.m = whisper.load_model(p)
        self.w = whisper
        self.sha = sha(p)[:16]

    def free(self, x):
        import numpy as np
        r = self.w.transcribe(self.m, np.asarray(x, dtype="float32"), language="he", task="transcribe", temperature=0.0, fp16=False,
                              condition_on_previous_text=False, initial_prompt=None, without_timestamps=True)
        segs = r.get("segments") or []
        return {"text": r.get("text", "").strip(), "no_speech_prob": round(max([s.get("no_speech_prob", 0) for s in segs] or [1.0]), 3),
                "avg_logprob": round(min([s.get("avg_logprob", 0) for s in segs] or [0]), 3)}


def write_wav(path, x):
    b = b"".join(struct.pack("<h", max(-32768, min(32767, int(v * 32767)))) for v in x)
    with open(path, "wb") as f:
        f.write(b"RIFF" + struct.pack("<I", 36 + len(b)) + b"WAVE" + b"fmt " + struct.pack("<IHHIIHH", 16, 1, 1, 16000, 32000, 2, 16) + b"data" + struct.pack("<I", len(b)) + b)


def controls():
    """NOT speech: digital silence, low white noise, a 120 Hz hum and a 1 kHz beep, 1.0 s each. They test the no-speech path only."""
    rnd = random.Random(7)
    return [("CTRL-SILENCE", [0.0] * 16000), ("CTRL-NOISE", [rnd.gauss(0, 0.01) for _ in range(16000)]),
            ("CTRL-HUM", [0.05 * math.sin(2 * math.pi * 120 * i / 16000) for i in range(16000)]),
            ("CTRL-TONE", [(0.5 if (i // 4000) % 2 == 0 else 0.0) * math.sin(2 * math.pi * 1000 * i / 16000) for i in range(16000)])]


def run(items, hyps, root, engines, out, meta_info, control):
    load_t = {}
    E = {}
    for e in engines:
        t0 = time.time()
        if e in ("meta-free", "meta-fc"):
            E["meta"] = E.get("meta") or Meta(root)
        elif e == "allo":
            E["allo"] = Allo(root)
        elif e == "whisper":
            E["whisper"] = Whisper(root)
        load_t[e] = round((time.time() - t0) * 1000)
    n = 0
    tmp = tempfile.mkdtemp(prefix="se-")
    with open(out, "w", encoding="utf-8") as fo:
        for iid, x, wav, hid in items:
            lg = None
            for e in engines:
                t0 = time.time()
                rec = {"id": iid, "engine": e, "speaker": meta_info["speaker"], "havara": meta_info["havara"], "mock": False}
                if control:
                    rec["control"] = "not speech: " + iid
                if e in ("meta-free", "meta-fc"):
                    m = E["meta"]
                    lg = m.logits(x) if lg is None else lg
                    rec["model"], rec["model_sha256"] = m.name, m.sha
                    if e == "meta-free":
                        rec.update(m.free(lg))
                    else:
                        if control:   # every scorable card against this non-speech sound: forced choice must never be trusted without a speech gate
                            fc = []
                            for cid, h in sorted((hyps.get("items") or {}).items()):
                                if h.get("ambiguous") or not h.get("choices"):
                                    continue
                                sc = m.forced(lg, h["choices"])
                                if any(v is None for v in sc):
                                    fc.append({"card": cid, "unscorable": True})
                                    continue
                                ti = [c["is_target"] for c in h["choices"]].index(True)
                                best = max(range(len(sc)), key=sc.__getitem__)
                                other = max(v for k, v in enumerate(sc) if k != ti)
                                fc.append({"card": cid, "picks_target": best == ti, "margin": round(sc[ti] - other, 3)})
                            rec["cards"] = fc
                            rec["speech"] = m.free(lg)["speech"]
                            rec["latency_ms"] = round((time.time() - t0) * 1000)
                            fo.write(json.dumps(rec, ensure_ascii=False) + "\n")
                            n += 1
                            continue
                        h = (hyps.get("items") or {}).get(hid)
                        if not h or h.get("ambiguous") or not h.get("choices"):
                            rec["choices"], rec["scores"], rec["note"] = [], [], "no scorable choices for this card (ambiguous or no-evidence probe)"
                        else:
                            rec["card"] = hid
                            rec["choices"] = [{"text": c["text"], "is_target": c["is_target"], "phones": c["phones"]} for c in h["choices"]]
                            rec["scores"] = m.forced(lg, h["choices"])
                            rec["frames"] = int(lg.shape[0])
                        rec["speech"] = m.free(lg)["speech"]
                elif e == "allo":
                    p = wav
                    if p is None:
                        p = os.path.join(tmp, iid + ".wav")
                        write_wav(p, x)
                    rec["model"], rec["model_sha256"] = E["allo"].name, E["allo"].sha
                    rec.update(E["allo"].free(p))
                elif e == "whisper":
                    rec["model"], rec["model_sha256"] = E["whisper"].name, E["whisper"].sha
                    rec.update(E["whisper"].free(x))
                    rec["negative_control"] = True
                rec["latency_ms"] = round((time.time() - t0) * 1000)
                fo.write(json.dumps(rec, ensure_ascii=False) + "\n")
                n += 1
    for f in os.listdir(tmp):
        os.unlink(os.path.join(tmp, f))
    os.rmdir(tmp)
    print("wrote %d lines (%s) to %s; model load ms %s; no audio written" % (n, ",".join(engines), out, json.dumps(load_t)))


def self_test():
    ok = bad = 0

    def expect(what, f, want_refused=True):
        nonlocal ok, bad
        try:
            f()
            r = "accepted"
        except Refused as e:
            r = "refused: %s" % e
        except Exception as e:  # noqa
            r = "CRASH %s" % e
        good = r.startswith("refused") if want_refused else r == "accepted"
        ok, bad = ok + good, bad + (not good)
        if not good:
            print("FAIL", what, r)
    base = {"adult_only": True, "source": "consented-adult-volunteer", "items": []}
    expect("no adult_only", lambda: check_source({"source": "consented-adult-volunteer"}))
    expect("adult_only false", lambda: check_source(dict(base, adult_only=False)))
    expect("tts source", lambda: check_source(dict(base, source="tts")))
    expect("synthetic flag", lambda: check_source(dict(base, synthetic=True)))
    expect("item marked synthetic", lambda: check_source(dict(base, items=[{"id": "P01-A", "synthetic": True}])))
    expect("item marked tts", lambda: check_source(dict(base, items=[{"id": "P01-A", "tts": True}])))
    expect("child flag", lambda: check_source(dict(base, child=True)))
    expect("licensed without refs", lambda: check_source(dict(base, source="licensed-adult-recording")))
    expect("licensed with refs", lambda: check_source(dict(base, source="licensed-adult-recording", licence_ref="L", consent_terms_ref="C")), False)
    expect("clean volunteer manifest", lambda: check_source(base), False)
    td = tempfile.mkdtemp(prefix="se-tc-")
    tf = os.path.join(td, "t.bin")
    open(tf, "wb").write(b"a teaching clip stand-in (bytes only, no audio)")
    expect("a teaching clip in a test manifest", lambda: check_not_teaching([("P01-A", tf)], {sha(tf)}))
    expect("a volunteer clip not in the register", lambda: check_not_teaching([("P01-A", tf)], set()), False)
    os.unlink(tf)
    os.rmdir(td)
    d = tempfile.mkdtemp(prefix="se-t-")
    w = os.path.join(d, "x.pt")
    open(w, "wb").write(b"not pinned")

    def unpinned():
        import torch  # noqa
        with pinned_load():
            torch.load(w)
    try:
        import torch  # noqa
        expect("unpinned weights refused", unpinned)
    except ImportError:
        pass
    os.unlink(w)
    write_wav(os.path.join(d, "c.wav"), controls()[0][1])
    x = infer.read_wav(os.path.join(d, "c.wav"))
    ok, bad = ok + (len(x) == 16000), bad + (len(x) != 16000)
    os.unlink(os.path.join(d, "c.wav"))
    os.rmdir(d)
    print("run.py self-test: %d ok, %d fails" % (ok, bad))
    return 0 if not bad else 1


def main(a):
    g = lambda k: a[a.index(k) + 1] if k in a and a.index(k) + 1 < len(a) else None
    if "--self-test" in a:
        return self_test()
    out, root = g("--out"), g("--model-root")
    if not out or not root:
        print(__doc__)
        return 2
    if os.path.exists(out):
        os.unlink(out)   # a refused run leaves no old output behind
    for k in ("HF_HUB_OFFLINE", "TRANSFORMERS_OFFLINE", "HF_DATASETS_OFFLINE"):
        os.environ[k] = "1"
    engines = tuple((g("--engines") or ",".join(ENGINES)).split(","))
    if any(e not in ENGINES for e in engines):
        raise Refused("engines are %s" % ",".join(ENGINES))
    hyps = json.load(open(g("--hyps"), encoding="utf-8")) if g("--hyps") else {}
    if "--control-probes" in a:
        items = [(i, x, None, None) for i, x in controls()]
        info = {"speaker": "CONTROL", "havara": hyps.get("havara", "")}
        return run(items, hyps, root, engines, out, info, True) or 0
    mpath = g("--manifest")
    if not mpath:
        raise Refused("no --manifest (or --control-probes)")
    m = json.load(open(mpath, encoding="utf-8"))
    check_source(m)
    m, its = infer.load_manifest(mpath)
    check_not_teaching(its, teaching_shas())
    if hyps and hyps.get("havara") != m["havara"]:
        raise Refused("hyps.json is for %r, the manifest for %r" % (hyps.get("havara"), m["havara"]))
    items = [(i, infer.read_wav(f), f, i) for i, f in its]
    return run(items, hyps, root, engines, out, {"speaker": m["consent_ref"], "havara": m["havara"]}, False) or 0


if __name__ == "__main__":
    try:
        sys.exit(main(sys.argv[1:]))
    except Refused as e:
        print("REFUSED:", e)
        sys.exit(2)
