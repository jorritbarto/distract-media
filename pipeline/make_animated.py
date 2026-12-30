"""Animated story video (thumb character): 10-13 s, 1080x1920, free Kokoro voice, beat and sound effects.

usage: python3 pipeline/make_animated.py pipeline/animated/stories/<slug>.js [--stills]
--stills: only draws 14 frames into $DM_OUT/<slug>-sheet.jpg (seconds of work). LOOK at it before the full render.
Full: writes public/videos/<slug>.mp4, the same sheet, and prints a report. How to write a story: pipeline/animated/README.md
"""
import functools, http.server, json, os, subprocess, sys, threading
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); sys.path.insert(0, HERE)
SR = 44100
story = os.path.abspath(sys.argv[1]); slug = os.path.basename(story)[:-3]; stills = "--stills" in sys.argv
OUT = os.environ.get("DM_OUT", "/tmp/dm_out"); os.makedirs(OUT, exist_ok=True); tmp = f"{OUT}/{slug}-"
MAP = {"/": f"{HERE}/animated/index.html", "/lib.js": f"{HERE}/animated/lib.js", "/story.js": story, "/icon.png": f"{ROOT}/assets/icon.png"}


class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def translate_path(self, p):
        return MAP.get(p) or (f"{ROOT}/assets/fonts/{os.path.basename(p)}" if p.startswith("/fonts/") else "/nonexistent")


def frames():
    from playwright.sync_api import sync_playwright
    sv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), H); threading.Thread(target=sv.serve_forever, daemon=True).start()
    errs = []
    with sync_playwright() as p:
        b = p.chromium.launch(); g = b.new_page(viewport={"width": 1080, "height": 1920})
        g.on("pageerror", lambda e: errs.append(str(e))); g.goto(f"http://127.0.0.1:{sv.server_port}/")
        if errs: sys.exit("STORY ERROR: " + errs[0])
        g.evaluate("async()=>{draw(STORY.end+.6);draw(0);await document.fonts.load('800 40px ID');await document.fonts.load('600 40px ID');await document.fonts.ready}")
        g.wait_for_timeout(200)
        s = g.evaluate("({dur:STORY.dur,end:STORY.end,beat:STORY.beat,vo:STORY.vo,sfx:STORY.sfx,captions:STORY.captions})")
        for c in s["captions"]:  # safe zone
            g.evaluate("t=>draw(t)", (c["from"] + c["to"]) / 2)
            w = g.evaluate("(()=>{const r=document.querySelector('.cap').getBoundingClientRect();return [r.left,r.right]})()")
            if w[0] < 120 or w[1] > 935: sys.exit(f"TEXT TOO WIDE {c['lines']}: x {w[0]:.0f}..{w[1]:.0f}, lower size (default 80) or shorten")
        ts = [s["dur"] * (i + .3) / 14 for i in range(14)]
        for i, t in enumerate([0] + ts[1:]):
            g.evaluate("t=>draw(t)", t); g.wait_for_timeout(40); g.screenshot(path=f"{tmp}s{i:02}.jpg", type="jpeg", quality=90)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", "1", "-i", f"{tmp}s%02d.jpg", "-vf", "scale=300:-1,tile=7x2", "-frames:v", "1", f"{tmp}sheet.jpg"], check=True)
        if not stills:
            f = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", "30", "-i", "-", "-c:v", "libx264", "-crf", "16", "-preset", "veryfast", "-pix_fmt", "yuv420p", f"{tmp}v.mp4"], stdin=subprocess.PIPE)
            for i in range(int(s["dur"] * 30)):
                g.evaluate("t=>draw(t)", i / 30); f.stdin.write(g.screenshot(type="jpeg", quality=92))
            f.stdin.close(); assert f.wait() == 0
        if errs: sys.exit("STORY ERROR: " + errs[0])
        b.close()
    return s


def audio(s):
    import beats, make_silent, make_video as M
    N = int(s["dur"] * SR); rng = np.random.default_rng(1); v = np.zeros(N); fx = np.zeros(N)
    def add(b, a, t):
        i = int(t * SR); a = a[:max(0, N - i)]; b[i:i + len(a)] += a
    T = lambda n: np.arange(int(n * SR)) / SR
    def tone(f0, f1, n=.22):
        t = T(n); return np.sin(2 * np.pi * (f0 * t + (f1 - f0) * t * t / 2 / n)) * np.exp(-t * 14)
    c = make_silent.click(); c = c / max(abs(c).max(), 1e-6)
    def swipe():
        t = T(.16); return .12 * rng.normal(size=len(t)) * np.sin(np.pi * t / .16) ** 2
    def slam():
        t = T(.6); return 1.1 * np.sin(2 * np.pi * (70 * t - 25 * t * t)) * np.exp(-t * 8) + .5 * rng.normal(size=len(t)) * np.exp(-t * 40)
    FX = {"hop": lambda: .35 * tone(300, 700), "tap": lambda: .4 * tone(900, 500, .12), "swipe": swipe, "slam": slam,
          "fall": lambda: .35 * tone(700, 240, .4), "key": lambda: .35 * c * rng.uniform(.7, 1), "pop": lambda: .4 * tone(450, 1000)}
    for q in s["sfx"]: add(fx, FX[q["name"]](), q["at"])
    k = M.models(); ends = []
    for i, l in enumerate(s["vo"]):
        n = M.say(k, l["text"], f"{tmp}vo{i}.wav", 1.12); a, sr = sf.read(f"{tmp}vo{i}.wav"); assert sr == 24000
        add(v, resample_poly(a, 147, 80), l["at"]); ends.append(round(l["at"] + n, 2))
        nxt = s["vo"][i + 1]["at"] if i + 1 < len(s["vo"]) else s["dur"]
        if ends[-1] > nxt + .05: sys.exit(f"VOICE OVERLAP: line {i} ends at {ends[-1]}, next starts at {nxt}")
    m = beats.render(s["beat"], s["dur"], 3)[:N]
    rms = lambda x: np.sqrt(np.mean(x[abs(x) > .01] ** 2))
    v *= .16 / rms(v); m = m * .045 / rms(m); m[-int(.4 * SR):] *= np.linspace(1, 0, int(.4 * SR))
    x = v + fx * .3; x[:len(m)] += m; sf.write(f"{tmp}mix.wav", x / max(1, abs(x).max() / .95), SR)
    return ends


s = frames(); print("sheet:", f"{tmp}sheet.jpg")
if not stills:
    ends = audio(s); dst = f"{ROOT}/public/videos/{slug}.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{tmp}v.mp4", "-i", f"{tmp}mix.wav", "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", "alimiter=limit=0.35:level=false,loudnorm=I=-14:TP=-1.5", "-ar", "44100", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", dst], check=True)
    print(json.dumps({"slug": slug, "duration": s["dur"], "voice_ends": ends, "video": dst, "mb": round(os.path.getsize(dst) / 1e6, 1)}))
