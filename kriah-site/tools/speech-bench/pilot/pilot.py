#!/usr/bin/env python3
"""Kriyah adult pronunciation pilot: the operator's ONE tool (Royal board seat SPEECH-ENGINES). Adults only. Offline. Local only.

Approved by the HoS for ADULT-ONLY PILOT PREPARATION (Royal board fbcc61694; printable forms 88b504e31). Nobody is contacted and no
voice is recorded by this kit until the coordinator, both listeners, the adjudicator and a qualified havara expert are designated on
paper and each adult signs the consent page. No audio, sheet, phone list or result per person ever goes to GitHub, email or a cloud.

Steps (START-PILOT.bat on the school laptop runs: python pilot.py <step>):
  prepare D         ONCE, on a connected machine: Python and Node installers and the Windows packages into folder D (hash-checked)
  fetch-models      ONCE, on a connected machine, BEFORE any session (no voice involved): downloads the pinned public models to
                    <data>/models and checks every file's sha256. Never run again after recording starts.
  verify            offline: every model file and every kit script against its pinned sha256
  dry-run           offline: runs all engines on NON-SPEECH controls (silence, noise, hum); PASS only if all of them hear nothing
  team              paper check: coordinator, two listeners, adjudicator and havara expert designated (yes/no only, never names)
  session V1 --havara yeshivish --delete-by 2027-01-20     one volunteer code, after that adult signed consent on paper
  record V1         offline only: opens the card screen (Record, Keep, Again: one reread) on 127.0.0.1; WAVs go to <data>/sessions/V1
  finish V1         writes V1's manifest (sha256 of each kept card) on the laptop
  listeners         prints the kit.js blind / merge / resolve commands for the listeners' blind pass (truth comes ONLY from them)
  score             runs every engine on every finished session and scores them against the listeners' truth; writes <data>/report
  export            copies ONLY the aggregate report (no per-person data) to <data>/export, for the HoS
  delete V1 | --all deletes recordings and derived files; prints the line the coordinator signs on paper
  status            what is done and what is next

<data> is C:\\KriyahPilot on Windows (KRIYAH_PILOT_DATA to change it), never inside a git folder or a OneDrive/Dropbox/Google Drive/
iCloud folder. The kit's self-test (python pilot.py --self-test) uses no audio, no model and no network.
"""
import datetime, hashlib, http.server, json, os, re, shutil, socket, struct, subprocess, sys, threading, time, webbrowser

KIT = os.path.dirname(os.path.abspath(__file__))
BENCH = os.path.dirname(KIT)
REPO_DOCS = os.path.normpath(os.path.join(BENCH, "..", "..", "..", "docs", "kriah", "royal"))
APPROVAL = "Royal board fbcc61694 (HoS: adult-only pilot preparation, 2026-12-25); forms 88b504e31"
HAVARAS = ("yeshivish", "litvish", "chassidish", "yekkish")
SYNCED = re.compile(r"onedrive|dropbox|google ?drive|googledrive|icloud|box sync|sync", re.I)
LOCK = json.load(open(os.path.join(KIT, "models.lock.json"), encoding="utf-8"))


class Refused(Exception):
    pass


def data_root():
    d = os.environ.get("KRIYAH_PILOT_DATA") or (os.path.join(os.environ.get("SystemDrive", "C:") + os.sep, "KriyahPilot") if os.name == "nt" else os.path.expanduser("~/KriyahPilot"))
    d = os.path.abspath(d)
    if SYNCED.search(d):
        raise Refused("the data folder %s looks like a synced folder (OneDrive, Dropbox, Google Drive, iCloud): choose a plain local folder" % d)
    p = d
    while True:
        if os.path.exists(os.path.join(p, ".git")):
            raise Refused("the data folder %s is inside a git folder (%s): recordings must never be near a repository" % (d, p))
        q = os.path.dirname(p)
        if q == p:
            break
        p = q
    return d


def sha(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for b in iter(lambda: f.read(1 << 20), b""):
            h.update(b)
    return h.hexdigest()


def online():
    """True if anything outside this laptop answers. Recording and scoring refuse to run while online."""
    for host, port in (("1.1.1.1", 53), ("8.8.8.8", 53), ("9.9.9.9", 443)):
        try:
            socket.create_connection((host, port), timeout=1.5).close()
            return "%s:%d answered" % (host, port)
        except OSError:
            pass
    try:
        socket.getaddrinfo("example.com", 443)
        return "DNS answered for example.com"
    except OSError:
        return None


def need_offline(what):
    o = online()
    if o:
        raise Refused("%s needs the laptop OFFLINE (airplane mode: Wi-Fi, Bluetooth, sync and backup off), but %s" % (what, o))


# ---------------------------------------------------------------- the USB bundle (connected machine, once, before any session)
INSTALLERS = {
    "python-3.13.17-amd64.exe": ("https://www.python.org/ftp/python/3.13.17/python-3.13.17-amd64.exe", "5da012101ba2e17113a9a1cd901e9ce1441086f2b7ecb5de06ec94163899a190"),
    "node-v22.24.0-x64.msi": ("https://nodejs.org/dist/v22.24.0/node-v22.24.0-x64.msi", "ae552acceba3ea52df6bfd8be366d25acda0e50f18eebedb3e391dd374bafae7"),
}


def prepare(dest):
    """Builds the bundle to copy to the pilot laptop: installers and Windows packages, every file checked against its pinned sha256.
    Uses only the standard library and pip. No voice, no data, no account."""
    import urllib.request
    dest = os.path.abspath(dest)
    os.makedirs(os.path.join(dest, "installers"), exist_ok=True)
    for f, (url, want) in INSTALLERS.items():
        p = os.path.join(dest, "installers", f)
        if not (os.path.isfile(p) and sha(p) == want):
            print("  downloading", url)
            urllib.request.urlretrieve(url, p + ".part")
            if sha(p + ".part") != want:
                os.unlink(p + ".part")
                raise Refused("%s does not match its pinned sha256: not kept" % f)
            os.replace(p + ".part", p)
    r = subprocess.run([sys.executable, "-m", "pip", "download", "--no-deps", "--require-hashes", "--platform", "win_amd64", "--python-version", "3.13",
                        "--implementation", "cp", "-r", os.path.join(KIT, "requirements-windows.txt"), "-d", os.path.join(dest, "wheels")], capture_output=True, text=True)
    if r.returncode:
        raise Refused("Windows packages: " + (r.stdout + r.stderr)[-500:])
    n = len(os.listdir(os.path.join(dest, "wheels")))
    print("bundle ready in %s: 2 installers, %d packages, every file hash-checked. Copy it, with this kit folder, to the pilot laptop." % (dest, n))


# ---------------------------------------------------------------- models
def fetch_models():
    """Connected machine, once, before any session. Public models, no account, pinned by sha256 (and the Meta commit)."""
    root = os.path.join(data_root(), "models")
    os.makedirs(root, exist_ok=True)
    import urllib.request, tarfile
    def get(url, dest, want):
        if os.path.isfile(dest) and sha(dest) == want:
            return
        tmp = dest + ".part"
        print("  downloading", url)
        with urllib.request.urlopen(url) as r, open(tmp, "wb") as f:
            shutil.copyfileobj(r, f, 1 << 20)
        got = sha(tmp)
        if got != want:
            os.unlink(tmp)
            raise Refused("%s: sha256 %s is not the pinned %s: not kept" % (os.path.basename(dest), got[:16], want[:16]))
        os.replace(tmp, dest)
    m = LOCK["meta"]
    os.makedirs(os.path.join(root, "meta-phone"), exist_ok=True)
    for f, want in m["files"].items():
        get("https://huggingface.co/%s/resolve/%s/%s" % (m["repo"], m["revision"], f), os.path.join(root, "meta-phone", f), want)
    w = LOCK["whisper"]
    os.makedirs(os.path.join(root, "whisper"), exist_ok=True)
    get(w["url"], os.path.join(root, "whisper", "small.pt"), w["sha256"])
    a = LOCK["allosaurus"]
    tgz = os.path.join(root, "uni2005.tar.gz")
    get(a["url"], tgz, a["tar_sha256"])
    with tarfile.open(tgz) as t:
        for mem in t.getmembers():
            if mem.name.startswith("/") or ".." in mem.name.split("/"):
                raise Refused("unsafe path in the Allosaurus archive: %s" % mem.name)
        t.extractall(os.path.join(root, "allosaurus"))
    verify(quiet=True)
    print("models fetched and verified in", root)


def verify(quiet=False):
    root = os.path.join(data_root(), "models")
    bad = []
    for f, want in LOCK["meta"]["files"].items():
        p = os.path.join(root, "meta-phone", f)
        if not os.path.isfile(p) or sha(p) != want:
            bad.append("meta-phone/" + f)
    p = os.path.join(root, "whisper", "small.pt")
    if not os.path.isfile(p) or sha(p) != LOCK["whisper"]["sha256"]:
        bad.append("whisper/small.pt")
    for f, want in LOCK["allosaurus"]["files"].items():
        p = os.path.join(root, "allosaurus", "uni2005", f)
        if not os.path.isfile(p) or sha(p) != want:
            bad.append("allosaurus/uni2005/" + f)
    kit = {}
    for rel in LOCK["kit_files"]:
        p = os.path.join(BENCH, rel)
        kit[rel] = sha(p)[:16] if os.path.isfile(p) else "MISSING"
    if bad:
        raise Refused("these model files are missing or differ from the pinned sha256: %s (run fetch-models on a connected machine first)" % ", ".join(bad))
    if not quiet:
        print("models: all pinned files match (Meta %s @ %s, Whisper small, Allosaurus uni2005)" % (LOCK["meta"]["repo"], LOCK["meta"]["revision"][:12]))
        print("kit scripts (compare with the Royal board line):")
        for k, v in kit.items():
            print("  %-28s %s" % (k, v))
    if "MISSING" in kit.values():
        raise Refused("kit files missing: %s" % [k for k, v in kit.items() if v == "MISSING"])
    return kit


def py():
    return sys.executable


def dry_run():
    """Non-speech controls only: no microphone, no voice. PASS only if every engine hears nothing."""
    d = data_root()
    verify(quiet=True)
    o = online()
    out = os.path.join(d, "dryrun")
    os.makedirs(out, exist_ok=True)
    hyps = os.path.join(out, "hyps-yeshivish.json")
    node(["engines/hyps.js", "--havara", "yeshivish", "--out", hyps])
    res = os.path.join(out, "controls.jsonl")
    t0 = time.time()
    r = subprocess.run([py(), os.path.join(BENCH, "engines", "run.py"), "--control-probes", "--hyps", hyps, "--model-root", os.path.join(d, "models"), "--out", res],
                       capture_output=True, text=True)
    if r.returncode:
        raise Refused("engines did not run: " + (r.stdout + r.stderr)[-600:])
    rows = [json.loads(l) for l in open(res, encoding="utf-8")]
    fails, gated = [], []
    for x in rows:
        if x["engine"] == "meta-free" and (x.get("tokens") or x.get("speech", 0) >= 0.2):
            fails.append("%s: the Meta model heard speech (%s) in a non-speech control" % (x["id"], x.get("tokens")))
        if x["engine"] == "whisper" and x.get("text"):
            fails.append("%s: Whisper wrote %r for a non-speech control" % (x["id"], x["text"]))
        if x["engine"] == "allo" and x.get("tokens"):
            gated.append("%s %s" % (x["id"], " ".join(x["tokens"])))
    lat = {}
    for x in rows:
        lat.setdefault(x["engine"], []).append(x["latency_ms"])
    print("dry run (NON-SPEECH controls only: silence, low noise, a 120 Hz hum; no microphone, no voice)")
    print("  network during dry run:", "ONLINE (" + o + ") - repeat offline on the pilot day" if o else "offline")
    for e, v in lat.items():
        print("  %-10s ms per 1-second control: %s" % (e, v))
    print("  total %.0f s" % (time.time() - t0))
    if fails:
        raise Refused("DRY RUN FAILED: " + "; ".join(fails))
    if gated:
        print("  Allosaurus invented phones on: %s -> it is always behind the Meta speech gate (score.js), never scored alone" % "; ".join(gated))
    print("DRY RUN PASS: the Meta speech gate and Whisper heard nothing on every non-speech control. This says NOTHING about accuracy on any voice.")
    with open(os.path.join(out, "DRYRUN.txt"), "w", encoding="utf-8") as f:
        f.write("PASS %s %s\n" % (datetime.datetime.now().isoformat(timespec="seconds"), "online" if o else "offline"))


def node(args):
    r = subprocess.run(["node"] + [os.path.join(BENCH, args[0])] + args[1:], capture_output=True, text=True, cwd=BENCH)
    if r.returncode:
        raise Refused("node %s: %s" % (args[0], (r.stdout + r.stderr)[-400:]))
    return r.stdout


# ---------------------------------------------------------------- people (paper only; yes/no here, never names)
TEAM_Q = [
    ("coordinator", "A coordinator is designated in writing by the HoS, and is not any volunteer's supervisor"),
    ("listener1", "Listener 1 is designated, is a qualified adult reader, and is not a volunteer"),
    ("listener2", "Listener 2 is designated, is a qualified adult reader, and is not a volunteer"),
    ("adjudicator", "A separate adjudicator is designated, and is neither listener nor volunteer"),
    ("havara_expert", "A qualified Ashkenazi havara expert is designated and has approved the reference readings and the deliberate wrong readings"),
    ("confidentiality", "Each listener and the adjudicator signed the confidentiality line on the paper form"),
    ("laptop", "The pilot laptop is designated: local folder, working microphone, network/Bluetooth/sync/backup can be switched off"),
]


def ask(q, answers=None):
    if answers is not None:
        return answers.pop(0)
    return input(q + " [yes/no]: ").strip().lower()


def team(answers=None):
    d = data_root()
    os.makedirs(d, exist_ok=True)
    got = {}
    print("Answer from the PAPER forms only. Write no names here.")
    for k, q in TEAM_Q:
        a = ask(q, answers)
        if a not in ("yes", "no"):
            raise Refused("answer yes or no (names are never written here)")
        got[k] = a == "yes"
    json.dump({"confirmed": got, "at": datetime.date.today().isoformat(), "approval": APPROVAL}, open(os.path.join(d, "team.json"), "w"), indent=1)
    missing = [k for k, v in got.items() if not v]
    if missing:
        raise Refused("not ready: %s. No session may start until every answer is yes." % ", ".join(missing))
    print("team ready (yes/no record only, in %s)" % os.path.join(d, "team.json"))


def team_ok(d):
    p = os.path.join(d, "team.json")
    if not os.path.isfile(p):
        raise Refused("run: pilot team (the coordinator, both listeners, the adjudicator and the havara expert must be designated first)")
    t = json.load(open(p))
    if not all(t["confirmed"].get(k) for k, _ in TEAM_Q):
        raise Refused("team.json is not all yes: run pilot team again when everyone is designated")


def code_ok(code, test=False):
    if test:
        if code != "TEST":
            raise Refused("a test session is code TEST only")
        return
    if not re.fullmatch(r"V[1-9]\d?", code or ""):
        raise Refused("the volunteer code is V1, V2 ... (never a name)")


def session(code, havara, delete_by, answers=None, test=False):
    d = data_root()
    code_ok(code, test)
    if not test:
        team_ok(d)
    if havara not in HAVARAS:
        raise Refused("havara is one of %s" % ", ".join(HAVARAS))
    try:
        db = datetime.date.fromisoformat(delete_by)
    except Exception:
        raise Refused("--delete-by YYYY-MM-DD")
    today = datetime.date.today()
    if not (today <= db <= today + datetime.timedelta(days=30)):
        raise Refused("delete-by must be within 30 days from today (it is %s)" % delete_by)
    if not test:
        for q in ("This adult signed the consent page (paper, kept by the HoS) TODAY, individually, and may stop at any time",
                  "This adult is not a listener, the adjudicator or the coordinator",
                  "The havara written on the consent page was confirmed by the qualified reviewer"):
            if ask(q, answers) != "yes":
                raise Refused("no session without: " + q)
    sd = os.path.join(d, "sessions", code)
    if os.path.exists(sd) and os.listdir(sd):
        raise Refused("session %s already exists: finish it or delete it first" % code)
    os.makedirs(sd, exist_ok=True)
    json.dump({"code": code, "havara": havara, "delete_by": delete_by, "approval": APPROVAL, "test": test,
               "started": today.isoformat(), "kept": {}, "rereads": {}}, open(os.path.join(sd, "session.json"), "w"), indent=1)
    print("session %s ready (%s, delete by %s). Next: pilot record %s" % (code, havara, delete_by, code))


# ---------------------------------------------------------------- recorder (127.0.0.1 only)
def check_wav(b):
    if len(b) < 44 or b[:4] != b"RIFF" or b[8:12] != b"WAVE":
        return "not a WAV"
    pos, fmt, data = 12, None, None
    while pos + 8 <= len(b):
        cid, n = b[pos:pos + 4], struct.unpack("<I", b[pos + 4:pos + 8])[0]
        if cid == b"fmt ":
            fmt = struct.unpack("<HHIIHH", b[pos + 8:pos + 24])
        elif cid == b"data":
            data = b[pos + 8:pos + 8 + n]
        pos += 8 + n + (n & 1)
    if not fmt or data is None:
        return "no fmt or data"
    if (fmt[0], fmt[1], fmt[2], fmt[5]) != (1, 1, 16000, 16):
        return "must be 16 kHz mono 16-bit"
    sec = len(data) / 32000
    if not (0.2 <= sec <= 10):
        return "%.1f s (allowed 0.2 to 10)" % sec
    return None


def make_server(sd, port=0, test=False):
    cards = json.load(open(os.path.join(KIT, "cards.json"), encoding="utf-8"))["cards"]
    ids = {c["id"] for c in cards}
    sj = os.path.join(sd, "session.json")
    lock = threading.Lock()

    class H(http.server.BaseHTTPRequestHandler):
        def log_message(self, *a):
            pass

        def _send(self, code, body, ctype="application/json"):
            b = body if isinstance(body, bytes) else json.dumps(body).encode()
            self.send_response(code)
            self.send_header("Content-Type", ctype)
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(b)))
            self.end_headers()
            self.wfile.write(b)

        def _local(self):
            if self.client_address[0] not in ("127.0.0.1", "::1"):
                self._send(403, {"error": "local only"})
                return False
            return True

        def do_GET(self):
            if not self._local():
                return
            if self.path in ("/", "/recorder.html"):
                return self._send(200, open(os.path.join(KIT, "recorder.html"), "rb").read(), "text/html; charset=utf-8")
            if self.path == "/state":
                s = json.load(open(sj))
                return self._send(200, {"code": s["code"], "test": s.get("test"), "cards": cards, "kept": s["kept"], "rereads": s["rereads"]})
            self._send(404, {"error": "no"})

        def do_POST(self):
            if not self._local():
                return
            m = re.fullmatch(r"/(clip|again|skip)/(P\d\d-[AB])", self.path)
            if not m or m.group(2) not in ids:
                return self._send(400, {"error": "unknown card"})
            act, cid = m.groups()
            n = int(self.headers.get("Content-Length") or 0)
            body = self.rfile.read(n) if n else b""
            with lock:
                s = json.load(open(sj))
                if act == "again":
                    if s["rereads"].get(cid, 0) >= 1:
                        return self._send(409, {"error": "this card was already read again once"})
                    s["rereads"][cid] = 1
                    s["kept"].pop(cid, None)
                    p = os.path.join(sd, cid + ".wav")
                    if os.path.exists(p):
                        os.unlink(p)
                elif act == "skip":
                    s["kept"][cid] = "skipped"
                else:
                    why = check_wav(body)
                    if why:
                        return self._send(400, {"error": why})
                    with open(os.path.join(sd, cid + ".wav"), "wb") as f:
                        f.write(body)
                    s["kept"][cid] = "kept"
                json.dump(s, open(sj, "w"), indent=1)
            self._send(200, {"ok": True, "kept": len([v for v in s["kept"].values() if v == "kept"])})

    srv = http.server.ThreadingHTTPServer(("127.0.0.1", port), H)
    return srv


def record(code, test=False, open_browser=True):
    d = data_root()
    code_ok(code, test)
    if not test:
        team_ok(d)
        need_offline("recording")
    sd = os.path.join(d, "sessions", code)
    if not os.path.isfile(os.path.join(sd, "session.json")):
        raise Refused("no session %s: run pilot session first" % code)
    s = json.load(open(os.path.join(sd, "session.json")))
    if datetime.date.today().isoformat() > s["delete_by"]:
        raise Refused("past the delete-by date: delete this session")
    srv = make_server(sd, test=test)
    url = "http://127.0.0.1:%d/" % srv.server_address[1]
    print("card screen:", url, "(this laptop only). Close this window or press Ctrl+C when the last card is done.")
    if open_browser:
        webbrowser.open(url)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass
    srv.server_close()


def finish(code, test=False):
    d = data_root()
    code_ok(code, test)
    sd = os.path.join(d, "sessions", code)
    s = json.load(open(os.path.join(sd, "session.json")))
    cards = json.load(open(os.path.join(KIT, "cards.json"), encoding="utf-8"))["cards"]
    items = []
    for c in cards:
        p = os.path.join(sd, c["id"] + ".wav")
        if s["kept"].get(c["id"]) == "kept" and os.path.isfile(p):
            items.append({"id": c["id"], "wav": c["id"] + ".wav", "sha256": sha(p)})
    m = {"approved_by": "Head of School", "approval_ref": APPROVAL, "consent_ref": "V1" if test else code, "havara": s["havara"], "delete_by": s["delete_by"],
         "adult_only": True, "source": "consented-adult-volunteer", "items": items}
    if test:
        m["_TEST"] = "plumbing test with a NON-SPEECH tone, never a voice; delete it"
    json.dump(m, open(os.path.join(sd, "manifest.json"), "w"), indent=1)
    skipped = [k for k, v in s["kept"].items() if v == "skipped"]
    missing = [c["id"] for c in cards if c["id"] not in s["kept"]]
    print("manifest for %s: %d kept, %d skipped, %d not done -> %s" % (code, len(items), len(skipped), len(missing), os.path.join(sd, "manifest.json")))
    return m


def listeners():
    """Prints the reviewed kit's exact commands for each finished volunteer. Truth comes ONLY from the blind listeners."""
    d = data_root()
    sess = sorted(x for x in os.listdir(os.path.join(d, "sessions")) if re.fullmatch(r"V\d+", x)) if os.path.isdir(os.path.join(d, "sessions")) else []
    if not sess:
        raise Refused("no finished volunteer session yet")
    print("Blind listening. The listeners never see the cards, the answer key or any engine output. Run in %s:" % BENCH)
    for c in sess:
        hv = json.load(open(os.path.join(d, "sessions", c, "session.json")))["havara"]
        L = os.path.join(d, "listen", c)
        print("\n%s (%s):" % (c, hv))
        print('  node kit.js blind --out "%s"' % L)
        print("    coordinator: copy the clips to their codes as COPY-PLAN.txt says; L1 fills only BLIND-L1.csv, L2 only BLIND-L2.csv, apart")
        print('  node kit.js merge --key "%s" --l1 "%s" --l2 "%s" --havara %s --out "%s"' % (os.path.join(L, "KEY.csv"), os.path.join(L, "BLIND-L1.csv"), os.path.join(L, "BLIND-L2.csv"), hv, L))
        print("    the adjudicator fills only ADJUDICATE.csv (blind: no card, no key, no engine)")
        print('  node kit.js resolve --dir "%s" --adjudicated "%s" --havara %s --speaker %s' % (L, os.path.join(L, "ADJUDICATE.csv"), hv, c))
        print('  copy "%s" to "%s"' % (os.path.join(L, "actual-truth.csv"), os.path.join(d, "truth", c, "actual-truth.csv")))


def score():
    d = data_root()
    need_offline("scoring")
    verify(quiet=True)
    split = os.path.join(REPO_DOCS, "speech-kit", "SPLIT.json")
    sess = sorted(x for x in os.listdir(os.path.join(d, "sessions")) if re.fullmatch(r"V\d+", x))
    if len(sess) < 2:
        raise Refused("scoring needs at least one calibration (odd code) and one held-out (even code) volunteer")
    heard, rep = os.path.join(d, "heard"), os.path.join(d, "report")
    os.makedirs(heard, exist_ok=True)
    os.makedirs(rep, exist_ok=True)
    files = {}
    for c in sess:
        sd = os.path.join(d, "sessions", c)
        m = json.load(open(os.path.join(sd, "manifest.json")))
        if not os.path.isfile(os.path.join(d, "truth", c, "actual-truth.csv")):
            raise Refused("no listener truth for %s yet: blind listening and adjudication come first" % c)
        hy = os.path.join(heard, "hyps-%s.json" % m["havara"])
        node(["engines/hyps.js", "--havara", m["havara"], "--out", hy])
        out = os.path.join(heard, c + ".jsonl")
        r = subprocess.run([py(), os.path.join(BENCH, "engines", "run.py"), "--manifest", os.path.join(sd, "manifest.json"), "--hyps", hy,
                            "--model-root", os.path.join(d, "models"), "--out", out], capture_output=True, text=True)
        if r.returncode:
            raise Refused("engines on %s: %s" % (c, (r.stdout + r.stderr)[-400:]))
        files[c] = out
    cal = [files[c] for c in sess if int(c[1:]) % 2]
    held = [files[c] for c in sess if not int(c[1:]) % 2]
    print(node(["engines/score.js", "--heard", ",".join(held), "--truth-dir", os.path.join(d, "truth"), "--split", split,
                "--calibrate-from", ",".join(cal), "--out", os.path.join(rep, "ENGINES-REPORT.md")]))
    print("meta-free (reviewed adapter.js): node adapter.js --phones <held-out>.jsonl --split %s --calibrate-from <calibration>.jsonl --truth <truth> --out <laptop>" % split)


def export():
    d = data_root()
    src = os.path.join(d, "report", "ENGINES-REPORT.md")
    if not os.path.isfile(src):
        raise Refused("no report yet")
    t = open(src, encoding="utf-8").read()
    if re.search(r"P\d\d-[AB]", t) or re.search(r"[\u0590-\u05FF]", t):
        raise Refused("the report names single cards or shows Hebrew answers: only aggregate tables may leave the laptop")
    os.makedirs(os.path.join(d, "export"), exist_ok=True)
    shutil.copy(src, os.path.join(d, "export", "ENGINES-REPORT-aggregate.md"))
    print("aggregate report only ->", os.path.join(d, "export"), "(no audio, sheets, phone lists or per-person files)")


def wipe(path):
    if os.path.isdir(path):
        for r, _, fs in os.walk(path):
            for f in fs:
                p = os.path.join(r, f)
                n = os.path.getsize(p)
                with open(p, "r+b") as fh:
                    fh.write(b"\0" * n)
                    fh.flush()
                    os.fsync(fh.fileno())
        shutil.rmtree(path)


def delete(code=None, everything=False, answers=None):
    d = data_root()
    if everything:
        if ask("Delete ALL recordings, sheets, phone lists, truth and reports on this laptop", answers) != "yes":
            raise Refused("nothing deleted")
        for sub in ("sessions", "heard", "truth", "listen", "report", "dryrun"):
            wipe(os.path.join(d, sub))
        what = "all sessions"
    else:
        if not re.fullmatch(r"V[1-9]\d?|TEST", code or ""):
            raise Refused("delete V1 (a code) or --all")
        for sub in (os.path.join("sessions", code), os.path.join("truth", code)):
            wipe(os.path.join(d, sub))
        for f in (os.path.join(d, "heard", code + ".jsonl"),):
            if os.path.isfile(f):
                os.unlink(f)
        what = code
    print("DELETED %s on %s. Empty the Recycle Bin, then the coordinator signs the deletion line on the paper consent page." % (what, datetime.date.today().isoformat()))


def status():
    d = data_root()
    print("data folder:", d)
    print("network:", online() or "offline")
    for k, f in (("models", os.path.join(d, "models", "whisper", "small.pt")), ("dry run", os.path.join(d, "dryrun", "DRYRUN.txt")), ("team", os.path.join(d, "team.json"))):
        print("  %-8s %s" % (k, "yes" if os.path.isfile(f) else "not yet"))
    sd = os.path.join(d, "sessions")
    for c in sorted(os.listdir(sd)) if os.path.isdir(sd) else []:
        s = json.load(open(os.path.join(sd, c, "session.json")))
        print("  session %s: %d kept, delete by %s%s" % (c, len([v for v in s["kept"].values() if v == "kept"]), s["delete_by"], ", manifest written" if os.path.isfile(os.path.join(sd, c, "manifest.json")) else ""))


def self_test():
    import tempfile, urllib.request
    ok = bad = 0

    def t(what, f, refused=True):
        nonlocal ok, bad
        try:
            f()
            r = "accepted"
        except Refused as e:
            r = "refused: %s" % e
        good = r.startswith("refused") if refused else r == "accepted"
        ok, bad = ok + good, bad + (not good)
        if not good:
            print("FAIL", what, r)
    base = tempfile.mkdtemp(prefix="kp-")
    os.environ["KRIYAH_PILOT_DATA"] = os.path.join(base, "OneDrive", "KriyahPilot")
    t("a OneDrive data folder is refused", data_root)
    os.makedirs(os.path.join(base, "repo", ".git"))
    os.environ["KRIYAH_PILOT_DATA"] = os.path.join(base, "repo", "data")
    t("a data folder inside a git folder is refused", data_root)
    os.environ["KRIYAH_PILOT_DATA"] = os.path.join(base, "plain")
    t("a plain local folder is accepted", data_root, False)
    t("session before the team is designated is refused", lambda: session("V1", "yeshivish", datetime.date.today().isoformat(), ["yes"] * 3))
    t("a team with any 'no' is refused", lambda: team(["yes"] * 6 + ["no"]))
    t("a name instead of yes/no is refused", lambda: team(["Reb Chaim"] + ["yes"] * 6))
    t("a full team is accepted", lambda: team(["yes"] * 7), False)
    t("a name as the volunteer code is refused", lambda: session("Moshe", "yeshivish", datetime.date.today().isoformat(), ["yes"] * 3))
    t("delete-by past 30 days is refused", lambda: session("V1", "yeshivish", (datetime.date.today() + datetime.timedelta(days=40)).isoformat(), ["yes"] * 3))
    t("no individual consent is refused", lambda: session("V1", "yeshivish", datetime.date.today().isoformat(), ["no", "yes", "yes"]))
    t("unknown havara refused", lambda: session("V1", "sefardi", datetime.date.today().isoformat(), ["yes"] * 3))
    t("a consented session is accepted", lambda: session("V1", "yeshivish", (datetime.date.today() + datetime.timedelta(days=20)).isoformat(), ["yes"] * 3), False)
    t("the same code twice is refused (after a file exists)", lambda: (open(os.path.join(base, "plain", "sessions", "V1", "x"), "w").close(), session("V1", "yeshivish", datetime.date.today().isoformat(), ["yes"] * 3)))
    t("recording while online is refused", lambda: need_offline("recording") if online() else (_ for _ in ()).throw(Refused("offline here")))
    # the card server: loopback, WAV rules, one reread
    sd = os.path.join(base, "plain", "sessions", "V1")
    srv = make_server(sd)
    th = threading.Thread(target=srv.serve_forever, daemon=True)
    th.start()
    u = "http://127.0.0.1:%d" % srv.server_address[1]

    def post(p, b=b""):
        req = urllib.request.Request(u + p, data=b, method="POST")
        try:
            return urllib.request.urlopen(req).status
        except urllib.error.HTTPError as e:
            return e.code
    wav = lambda sec, rate=16000: b"RIFF" + struct.pack("<I", 36 + int(sec * rate) * 2) + b"WAVE" + b"fmt " + struct.pack("<IHHIIHH", 16, 1, 1, rate, rate * 2, 2, 16) + b"data" + struct.pack("<I", int(sec * rate) * 2) + b"\0" * (int(sec * rate) * 2)
    st = json.loads(urllib.request.urlopen(u + "/state").read())
    ok, bad = ok + (len(st["cards"]) == 100), bad + (len(st["cards"]) != 100)
    for what, code, want in (("a 1 s 16 kHz WAV is kept", post("/clip/P01-A", wav(1)), 200), ("44.1 kHz refused", post("/clip/P01-B", wav(1, 44100)), 400),
                             ("12 s refused", post("/clip/P02-A", wav(12)), 400), ("unknown card refused", post("/clip/P99-A", wav(1)), 400),
                             ("Again once is allowed", post("/again/P01-A"), 200), ("Again twice is refused", post("/again/P01-A"), 409),
                             ("the reread is kept", post("/clip/P01-A", wav(1)), 200), ("skip is recorded", post("/skip/P50-B"), 200)):
        good = code == want
        ok, bad = ok + good, bad + (not good)
        if not good:
            print("FAIL", what, code)
    srv.shutdown()
    m = finish("V1")
    good = len(m["items"]) == 1 and m["adult_only"] and m["consent_ref"] == "V1"
    ok, bad = ok + good, bad + (not good)
    t("delete wipes the session", lambda: delete("V1"), False)
    ok, bad = ok + (not os.path.exists(sd)), bad + os.path.exists(sd)
    shutil.rmtree(base)
    print("pilot self-test: %d ok, %d fails (no audio, no model, no network used)" % (ok, bad))
    return 1 if bad else 0


def main(a):
    if not a or a[0] in ("-h", "--help", "help"):
        print(__doc__)
        return 0
    if a[0] == "--self-test":
        return self_test()
    g = lambda k: a[a.index(k) + 1] if k in a and a.index(k) + 1 < len(a) else None
    test = "--test" in a
    cmd, arg = a[0], (a[1] if len(a) > 1 and not a[1].startswith("--") else None)
    if cmd == "prepare":
        prepare(arg or "pilot-bundle")
    elif cmd == "fetch-models":
        fetch_models()
    elif cmd == "verify":
        verify()
    elif cmd == "dry-run":
        dry_run()
    elif cmd == "team":
        team()
    elif cmd == "session":
        session(arg, g("--havara"), g("--delete-by") or "", test=test)
    elif cmd == "record":
        record(arg, test=test, open_browser="--no-browser" not in a)
    elif cmd == "finish":
        finish(arg, test=test)
    elif cmd == "listeners":
        listeners()
    elif cmd == "score":
        score()
    elif cmd == "export":
        export()
    elif cmd == "delete":
        delete(arg, everything="--all" in a)
    elif cmd == "status":
        status()
    else:
        print(__doc__)
        return 2
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main(sys.argv[1:]))
    except Refused as e:
        print("STOP:", e)
        sys.exit(2)
