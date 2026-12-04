"""Render one Distract promo video from a JSON spec, in the VIDEO_STANDARD look and sound.

usage: python3 pipeline/make_video.py spec.json
Output: public/videos/<slug>.mp4 plus a QC montage + report in $DM_OUT (default /tmp/dm_out).

Spec:
{
  "slug": "2026-12-03-night-hook",            # file name, lowercase-hyphens
  "scenes": [                                  # 3-5 scenes, ~15-25 s total
    {"type": "hook", "vo": "...", "top": "Small line", "pop1": "Big line.", "pop2": "Punch.", "bg": "accent|night"},
    {"type": "brand", "vo": "Meet Distract! Screen Time and an app blocker, in one."},
    {"type": "feature", "vo": "...", "title": "Short title.", "subtitle": "Accent line.", "screen": "5-unlock.png"},
    {"type": "clip", "vo": "...", "title": "Short title.", "subtitle": "Accent line.", "clip": "unlock_reason_sleep-light",
     "start": 1.0, "focus": 0.3, "extra": 1.0},   # real app recording in the phone; start = seconds into the clip,
                                                  # focus 0-1 = which part of the screen stays visible, extra = seconds added after the voice
    {"type": "end"}                            # always last: "Get Distract now! Download it free, on the App Store!"
  ]
}
Rules: write "iPhone" normally (the voice script turns it into "eyephone"); titles <= ~28 chars, subtitles <= ~30.
"""
import json, os, re, subprocess, sys, urllib.request
import numpy as np, soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import engine as E  # noqa: E402

OUT = E.OUT
HOLD, LEAD, UNDER, SRV = 0.0, 0.15, 8.0, 24000  # no silent opening: TikTok viewers swipe within ~1.3 s (Dec 2026 data)
FIRST_LEAD = 0.05  # voice starts almost immediately in the first scene
CACHE = os.path.expanduser("~/.cache/kokoro")
MODEL_URLS = {
    "kokoro-v1.0.int8.onnx": "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.int8.onnx",
    "voices-v1.0.bin": "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin",
}
SCREENS = sorted(os.listdir(E.SRC))


def models():
    os.makedirs(CACHE, exist_ok=True)
    for fn, url in MODEL_URLS.items():
        p = os.path.join(CACHE, fn)
        if not os.path.exists(p) or os.path.getsize(p) < 1_000_000:
            print("downloading", fn, flush=True)
            urllib.request.urlretrieve(url, p + ".part")
            os.replace(p + ".part", p)
    from kokoro_onnx import Kokoro
    return Kokoro(os.path.join(CACHE, "kokoro-v1.0.int8.onnx"), os.path.join(CACHE, "voices-v1.0.bin"))


def say(k, text, path, speed=1.1):
    text = re.sub(r"\biPhones?\b", lambda m: "eyephones" if m.group(0).endswith("s") else "eyephone", text)
    a, sr = k.create(text, voice="am_michael", speed=speed, lang="en-us")
    sf.write(path, a.astype(np.float32), sr)
    return len(a) / sr


def segments(path, min_pause=0.25):
    """Start times (s) of speech segments separated by pauses."""
    a, sr = sf.read(path)
    w = int(0.02 * sr)
    e = np.array([np.sqrt(np.mean(a[i:i + w] ** 2)) for i in range(0, len(a) - w, w)])
    starts, quiet, in_speech = [], 0, False
    for i, v in enumerate(e):
        if v >= 0.01:
            if not in_speech and (not starts or quiet * 0.02 >= min_pause):
                starts.append(i * 0.02)
            in_speech, quiet = True, 0
        else:
            quiet += 1
            if quiet * 0.02 >= min_pause:
                in_speech = False
    return starts or [0.0]


def fit(text, font, big, small, maxw=940):
    for size in range(big, small - 1, -2):
        if E.ImageFont.truetype(font, size).getlength(text) <= maxw:
            return size
    raise SystemExit(f"TEXT TOO LONG for one line: {text!r} (shorten it)")


def fit_wrapped(text, font, big=96, small=60, maxw=940, max_lines=3):
    """Largest size where the text wraps into <= max_lines lines that all fit."""
    for size in range(big, small - 1, -2):
        lines = E.wrap(text, size, font, maxw)
        f = E.ImageFont.truetype(font, size)
        if len(lines) <= max_lines and all(f.getlength(l) <= maxw for l in lines):
            # balance the lines (avoid a lonely last word) by shrinking the wrap width while the line count stays
            mw = maxw
            while mw > 300:
                trial = E.wrap(text, size, font, mw - 20)
                if len(trial) != len(lines):
                    break
                mw -= 20
                lines = trial
            return size, lines
    raise SystemExit(f"TEXT TOO LONG: {text!r} (max {max_lines} lines, shorten it)")


def hook_scene(sc, seg, vo_len, lead=LEAD):
    bg = E.NIGHT if sc.get("bg") == "night" else E.ACC
    top, pop1, pop2 = sc.get("top", ""), sc.get("pop1", ""), sc.get("pop2", "")
    t1 = lead + (seg[1] if len(seg) > 1 else vo_len * 0.45)
    t2 = lead + (seg[-1] if len(seg) > 2 else vo_len * 0.8)
    s_top, top_lines = fit_wrapped(top, E.FONT_X) if top else (0, [])
    s1 = fit(pop1, E.FONT_X, 150, 84) if pop1 else 0
    s2 = fit(pop2, E.FONT_X, 150, 84) if pop2 else 0
    pop2_color = E.NIGHT if bg == E.ACC else E.ACC

    def f(t, D):
        base = E.Image.new("RGBA", (E.W, E.H), bg + (255,))
        if top:  # on screen from frame 0, block ends just above pop1
            lh = int(s_top * 1.12)
            y = 770 - lh * len(top_lines)
            for ln in top_lines:
                l1 = E.text_img(ln, s_top, (255, 255, 255), E.FONT_X)
                E.paste_alpha(base, l1, ((E.W - l1.width) / 2, y), 1.0)
                y += lh
        if pop1:
            E.pop_text(base, pop1, s1, (255, 255, 255), E.FONT_X, t, t1, 800)
        if pop2:
            E.pop_text(base, pop2, s2, pop2_color, E.FONT_X, t, t2, 990)
        E.fade_to(base, E.BG, E.prog(t, D - 0.25, 0.25))
        return base
    return f


def brand_scene(seg, vo_len):
    t2 = LEAD + (seg[1] if len(seg) > 1 else vo_len * 0.5)

    def f(t, D):
        base = E.Image.new("RGBA", (E.W, E.H), E.BG + (255,))
        p = E.ease_back(E.prog(t, 0.0, 0.45))
        s = max(0.01, p)
        ic = E.ICON_BIG.resize((max(1, int(300 * s)), max(1, int(300 * s))), E.Image.BILINEAR)
        E.paste_alpha(base, ic, ((E.W - ic.width) / 2, 560 + (300 - ic.height) / 2), E.clamp(p * 1.5))
        name = E.text_img("Distract", 128, E.INK, E.FONT_X)
        q = E.ease_out(E.prog(t, 0.25, 0.35))
        E.paste_alpha(base, name, ((E.W - name.width) / 2, 920 + (1 - q) * 30), q)
        for i, (ln, c, fnt, st) in enumerate([("Screen Time + app blocker", E.MUTED, E.FONT_S, t2 - 0.4), ("in one.", E.ACC, E.FONT_B, t2 + 0.6)]):
            im = E.text_img(ln, 66, c, fnt)
            q = E.ease_out(E.prog(t, st, 0.35))
            E.paste_alpha(base, im, ((E.W - im.width) / 2, 1100 + i * 82 + (1 - q) * 25), q)
        return base
    return f


def feature_scene(sc, seg, vo_len):
    title, sub = sc["title"], sc.get("subtitle", "")
    if sc["screen"] not in SCREENS:
        raise SystemExit(f"unknown screen {sc['screen']}; choose from {SCREENS}")
    st2 = LEAD + (seg[1] if len(seg) > 1 else vo_len * 0.45)
    lines = [(title, fit(title, E.FONT_X, 92, 62), E.INK, E.FONT_X)]
    if sub:
        lines.append((sub, fit(sub, E.FONT_B, 80, 56), E.ACC, E.FONT_B))
    return E.feature(lines, sc["screen"], zoom_to=1.08, zoom_pt=(660, 1000), starts=[0.15, max(0.9, st2)][: len(lines)])



# ---------- real app footage (simulator recordings in assets/clips) ----------
CLIPS_DIR = os.path.join(ROOT, "assets", "clips")
CLIPS = {c["clip"]: c for c in json.load(open(os.path.join(CLIPS_DIR, "clips.json")))}
CW = 760  # clips are stored 760 px wide at 30 fps


class ClipReader:
    """Sequential frame reader; restarts the decoder if an earlier frame is requested."""

    def __init__(self, name, start, speed):
        self.path = os.path.join(CLIPS_DIR, name + ".mp4")
        self.start, self.speed = start, speed
        self.h = int(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=height",
                                     "-of", "csv=p=0", self.path], capture_output=True, text=True).stdout)
        self.proc, self.idx, self.last = None, -1, None

    def _open(self):
        if self.proc:
            self.proc.kill()
        self.proc = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-ss", str(self.start), "-i", self.path, "-vf",
                                      f"setpts=PTS/{self.speed},fps={E.FPS}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
                                     stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
        self.idx, self.last = -1, None

    def frame(self, i):
        if self.proc is None or i < self.idx:
            self._open()
        n = CW * self.h * 3
        while self.idx < i:
            buf = self.proc.stdout.read(n)
            if len(buf) < n:  # clip ended: hold the last frame
                break
            self.last = E.Image.frombytes("RGB", (CW, self.h), buf)
            self.idx += 1
        return self.last


def phone_shell(h, width=CW):
    """Phone frame canvas with an empty screen; returns (canvas, screen offset, screen mask)."""
    r, bez, pad = int(width * 0.135), 14, 70
    pw, ph = width + 2 * bez, h + 2 * bez
    canvas = E.Image.new("RGBA", (pw + 2 * pad, ph + 2 * pad), (0, 0, 0, 0))
    sh = E.Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    E.ImageDraw.Draw(sh).rounded_rectangle((pad, pad + 24, pad + pw, pad + ph + 24), r + bez, fill=(60, 35, 20, 70))
    canvas.alpha_composite(sh.filter(E.ImageFilter.GaussianBlur(28)))
    E.ImageDraw.Draw(canvas).rounded_rectangle((pad, pad, pad + pw, pad + ph), r + bez, fill=(28, 26, 26, 255))
    mask = E.Image.new("L", (width, h), 0)
    E.ImageDraw.Draw(mask).rounded_rectangle((0, 0, width - 1, h - 1), r, fill=255)
    return canvas, (pad + bez, pad + bez), mask


def clip_scene(sc, seg, vo_len, D):
    name = sc["clip"]
    if name not in CLIPS:
        raise SystemExit(f"unknown clip {name}; choose from {sorted(CLIPS)}")
    info = CLIPS[name]
    start = float(sc.get("start", 0.0))
    avail = max(0.5, info["duration"] - start)
    speed = float(sc.get("speed", 1.0))
    if sc.get("fit", True) and avail / speed > D:
        speed = min(2.0, avail / D)  # play a bit faster so the whole action fits (max 2x)
    reader = ClipReader(name, start, speed)
    shell, (ox, oy), mask = phone_shell(reader.h)
    focus = float(sc.get("focus", 0.3))  # 0 = top of screen, 1 = bottom; keeps that part visible
    top = 660 - max(0, min(reader.h - 1150, focus * reader.h - 560))
    title, sub = sc["title"], sc.get("subtitle", "")
    st2 = LEAD + (seg[1] if len(seg) > 1 else vo_len * 0.45)
    lines = [(title, fit(title, E.FONT_X, 92, 62), E.INK, E.FONT_X)]
    if sub:
        lines.append((sub, fit(sub, E.FONT_B, 80, 56), E.ACC, E.FONT_B))
    starts = [0.15, max(0.9, st2)][: len(lines)]

    def f(t, D_):
        base = E.Image.new("RGBA", (E.W, E.H), E.BG + (255,))
        ph = shell.copy()
        fr = reader.frame(int(round(t * E.FPS)))
        if fr is not None:
            ph.paste(fr, (ox, oy), mask)
        E.place_phone(base, ph, t, top=top, enter=0.05)
        if top < 660:
            base.alpha_composite(E.BAND)
        E.headline(base, t, lines, starts=starts)
        return base
    return f


def poster_hold(fn, poster_t):
    def f(t, D):
        if t < 1.0 / E.FPS:
            return fn(poster_t, D - HOLD)
        if t < HOLD:
            return E.Image.new("RGBA", (E.W, E.H), E.BG + (255,))
        return fn(t - HOLD, D - HOLD)
    return f


def lufs(path):
    r = subprocess.run(["ffmpeg", "-nostats", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    i = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1])
    pk = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r)
    return i, (float(pk[-1]) if pk else None)


def main(spec_path):
    spec = json.load(open(spec_path))
    slug, scenes = spec["slug"], spec["scenes"]
    assert re.fullmatch(r"[a-z0-9-]+", slug), "slug must be lowercase-hyphens"
    assert scenes[-1]["type"] == "end", "last scene must be the end card"
    assert scenes[0]["type"] == "hook" and scenes[0].get("top"), "first scene must be a hook with a top line (text + voice from frame 0)"
    k = models()
    items = []  # (name, fn, D, vo_path)
    for i, sc in enumerate(scenes):
        name = f"{slug}_{i}"
        if sc["type"] == "end":
            vo = os.path.join(ROOT, "assets", "end-get-distract-now.wav")
            L = sf.info(vo).duration
            fn, D = E.s_end4, round(LEAD + L + 1.2, 2)
        else:
            vo = OUT + name + ".wav"
            L = say(k, sc["vo"], vo)
            seg = segments(vo)
            lead = FIRST_LEAD if i == 0 else LEAD
            D = round(lead + L + 0.35 + float(sc.get("extra", 0.0)), 2)
            fn = {"hook": lambda: hook_scene(sc, seg, L, lead), "brand": lambda: brand_scene(seg, L),
                  "feature": lambda: feature_scene(sc, seg, L),
                  "clip": lambda: clip_scene(sc, seg, L, D)}[sc["type"]]()
        items.append((name, fn, D, vo))
    total = sum(D for _, _, D, _ in items)
    print("total", round(total, 2), flush=True)
    for name, fn, D, _ in items:
        E.render_fn(fn, D, OUT + name + ".mp4")
    # voice track
    track = np.zeros(int(total * SRV) + SRV, dtype=np.float32)
    t = 0.0
    for idx, (name, _, D, vo) in enumerate(items):
        a, sr = sf.read(vo, dtype="float32")
        if sr != SRV:
            raise SystemExit("unexpected sample rate")
        j = int((t + (FIRST_LEAD if idx == 0 else LEAD)) * SRV)
        track[j:j + len(a)] += a
        t += D
    vo_all = OUT + slug + "_vo.wav"
    sf.write(vo_all, track[: int(total * SRV)], SRV)
    end_at = total - items[-1][2]
    music = OUT + slug + "_music.wav"
    subprocess.run([sys.executable, os.path.join(HERE, "music.py"), str(round(total - HOLD, 2)), str(round(end_at - HOLD, 2)), music], check=True)
    lst = OUT + slug + "_list.txt"
    open(lst, "w").write("".join(f"file '{n}.mp4'\n" for n, _, _, _ in items))
    vid = OUT + slug + "_video.mp4"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", vid], check=True)
    vol = 10 ** (((lufs(vo_all)[0] - UNDER) - lufs(music)[0]) / 20)
    final = os.path.join(ROOT, "public", "videos", slug + ".mp4")
    fc = (f"[1:a]aresample=44100,asplit=2[vo][sc];[2:a]volume={vol:.4f}[m];"
          f"[m][sc]sidechaincompress=threshold=0.03:ratio=3:attack=30:release=500[md];"
          f"[vo][md]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100[a]")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", vid, "-i", vo_all, "-i", music, "-filter_complex", fc,
                    "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart",
                    final + ".part.mp4"], check=True)
    os.replace(final + ".part.mp4", final)
    # QC: loudness, duration, one still per scene
    I, peak = lufs(final)
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", final], capture_output=True, text=True).stdout)
    stills, t = [items[0][1](0.0, items[0][2]).convert("RGB").resize((270, 480))], 0.0
    for name, fn, D, _ in items:
        stills.append(fn(min(D - 0.4, max(D * 0.8, 0.0)), D).convert("RGB").resize((270, 480)))
        t += D
    mont = E.Image.new("RGB", (270 * len(stills), 480))
    for i, im in enumerate(stills):
        mont.paste(im, (i * 270, 0))
    qc = OUT + slug + "_check.jpg"
    mont.save(qc, quality=85)
    ok = (-15.5 <= I <= -12.5) and (peak is None or peak <= -1.0) and (12 <= dur <= 35)
    report = {"file": final, "url": f"https://distract-media.netlify.app/videos/{slug}.mp4", "duration": round(dur, 2),
              "lufs": I, "true_peak": peak, "qc_montage": qc, "qc_pass": ok}
    json.dump(report, open(OUT + slug + "_report.json", "w"), indent=1)
    print(json.dumps(report, indent=1))


if __name__ == "__main__":
    main(sys.argv[1])
