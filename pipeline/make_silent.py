"""Silent-format videos: no voice-over. Big text on a dark screen, a real app clip zoomed in close,
typing sounds taken from what happens on screen, and a quiet lo-fi bed. 7-12 s, made to loop.

usage: python3 pipeline/make_silent.py spec.json
Output: public/videos/<slug>.mp4 and a QC strip in $DM_OUT (default /tmp/dm_out).

Spec:
{
  "slug": "2026-12-18-reason-sleep",
  "clip": "unlock_reason_sleep-dark",   # file in assets/clips (use dark clips)
  "start": 1.3, "end": 12.6,            # seconds of the clip to use
  "speed": 1.2,                         # 1.0-1.5, typing still has to look real
  "crop": [248, 1054],                  # top and bottom of the clip (in clip pixels, clip is 760 wide) to show
  "still": false,                       # true: hold the frame at "start" for end-start seconds (no motion)
  "typing": [300, 520],                 # optional: rows of the clip where typed text appears; clicks follow changes there
  "voice": "assets/voice/hook-01.m4a",  # optional: a recorded spoken line, plays from 0 with the music lowered under it
  "texts": [                            # shown one at a time above the clip; first one starts at 0
    {"t": 0.0, "text": "1 am. I wanted Instagram.\nDistract made me type this first:"},
    {"t": 7.5, "text": "Still worth it?"}
  ]
}
Text: max 3 lines per block, use \n to break lines yourself. Keep the top 150 px and bottom 320 px free
(TikTok and Reels cover them): the layout already does.
"""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, lfilter
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.environ.get("DM_OUT", "/tmp/dm_out") + "/"
CLIPS = os.path.join(ROOT, "assets", "clips")
FONT_X = os.path.join(ROOT, "assets", "fonts", "InterDisplay-ExtraBold.otf")
FONT_S = os.path.join(ROOT, "assets", "fonts", "InterDisplay-SemiBold.otf")
W, H, FPS, SR = 1080, 1920, 30, 44100
NIGHT, WHITE, ACC, MUTED = (24, 20, 18), (250, 246, 241), (240, 152, 120), (150, 138, 130)
CLIP_W, BOX_X, BOX_W, BOX_TOP, BOX_MAXH = 760, 50, 980, 560, 1040
TEXT_TOP, TEXT_BOTTOM = 170, 520
RNG = np.random.default_rng(7)


def run(cmd):
    subprocess.run(cmd, check=True)


def text_png(text, path):
    lines = text.split("\n")
    if len(lines) > 3:
        raise SystemExit(f"TEXT TOO LONG (max 3 lines): {text!r}")
    for size in range(84, 50, -2):
        f = ImageFont.truetype(FONT_X, size)
        if all(f.getlength(l) <= W - 120 for l in lines) and len(lines) * size * 1.16 <= TEXT_BOTTOM - TEXT_TOP:
            break
    else:
        raise SystemExit(f"TEXT TOO LONG: {text!r} (shorten a line)")
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    lh = int(size * 1.16)
    y = TEXT_BOTTOM - 20 - lh * len(lines)
    for i, l in enumerate(lines):
        color = ACC if (i == len(lines) - 1 and len(lines) > 1) else WHITE
        d.text(((W - f.getlength(l)) / 2, y), l, font=f, fill=color + (255,))
        y += lh
    im.save(path)


def brand_png(path, y):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    icon = Image.open(os.path.join(ROOT, "assets", "icon.png")).convert("RGBA").resize((64, 64), Image.LANCZOS)
    mask = Image.new("L", (64, 64), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, 63, 63), 15, fill=255)
    f = ImageFont.truetype(FONT_S, 38)
    label = "Distract · free on the App Store"
    tw = f.getlength(label)
    x = (W - (64 + 18 + tw)) / 2
    im.paste(icon, (int(x), y), mask)
    d.text((x + 82, y + 9), label, font=f, fill=MUTED + (255,))
    im.save(path)


def mask_png(path, w, h, r=44):
    m = Image.new("L", (w, h), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, w - 1, h - 1), r, fill=255)
    m.save(path)


def typing_times(clip, start, end, rows):
    """Seconds (clip time) where the typed text changes: one click per change."""
    y0, y1 = rows
    w, h = 190, max(8, (y1 - y0) // 4)
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-ss", str(start), "-t", str(end - start), "-i", clip, "-vf",
                          f"crop={CLIP_W}:{y1 - y0}:0:{y0},scale={w}:{h},format=gray", "-r", str(FPS), "-f", "rawvideo", "-"],
                         capture_output=True, check=True).stdout
    fr = np.frombuffer(raw, np.uint8).reshape(-1, h, w).astype(np.int16)
    d = np.abs(np.diff(fr, axis=0)).mean(axis=(1, 2))
    times, last = [], -1.0
    for i, v in enumerate(d):
        t = (i + 1) / FPS
        if 0.02 < v < 6.0 and t - last >= 0.07:  # small change = a character; big change = a screen transition
            times.append(t)
            last = t
    return times


def bp(x, lo, hi):
    b, a = butter(2, [lo / (SR / 2), hi / (SR / 2)], "band")
    return lfilter(b, a, x)


def lp(x, f):
    b, a = butter(2, f / (SR / 2), "low")
    return lfilter(b, a, x)


def click():
    n = int(0.05 * SR)
    t = np.arange(n) / SR
    tick = bp(RNG.standard_normal(n), 1800, 5200) * np.exp(-t * 190)
    thock = np.sin(2 * np.pi * RNG.uniform(150, 210) * t) * np.exp(-t * 85)
    return (tick * 0.55 + thock * 0.5) * RNG.uniform(0.7, 1.0)


def lofi(dur, seed=0):
    """Lo-fi beat at 84 bpm: electric-piano chords, bass, kick, rim, swung hats and a small bell melody.
    The melody and chord order depend on `seed` (the slug), so videos don't all sound the same."""
    rng = np.random.default_rng(seed)
    n = int(dur * SR)
    out = np.zeros(n + SR)
    beat = 60 / 84
    progs = [[[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 59, 64], [55, 59, 62, 65]],   # Am7 Fmaj7 Cmaj7 G6
             [[50, 53, 57, 60], [55, 59, 62, 65], [48, 52, 55, 59], [57, 60, 64, 67]],   # Dm7 G6 Cmaj7 Am7
             [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [55, 59, 62, 65]]]   # Fmaj7 Em7 Dm7 G6
    chords = progs[seed % len(progs)]
    penta = [69, 72, 74, 76, 79, 81, 84]
    motif = [int(rng.integers(0, len(penta))) if rng.random() < 0.62 else None for _ in range(8)]
    if motif[0] is None:
        motif[0] = 2

    def put(x, t, g):
        st = int(t * SR)
        if st < n:
            x = x[: len(out) - st]
            out[st: st + len(x)] += x * g

    def hz(m):
        return 440 * 2 ** ((m - 69) / 12)

    def ep(m, L):
        t = np.arange(int(L * SR)) / SR
        return (np.sin(2 * np.pi * hz(m) * t) + 0.3 * np.sin(4 * np.pi * hz(m) * t) * np.exp(-t * 3)) * np.exp(-t * 1.6) * (1 - np.exp(-t * 80))

    def bell(m):
        t = np.arange(int(0.9 * SR)) / SR
        return (np.sin(2 * np.pi * hz(m) * t) + 0.4 * np.sin(2 * np.pi * hz(m) * 3.01 * t) * np.exp(-t * 9)) * np.exp(-t * 4.5)

    def kick():
        t = np.arange(int(0.28 * SR)) / SR
        return np.sin(2 * np.pi * (46 + 70 * np.exp(-t * 28)) * t) * np.exp(-t * 13)

    def rim():
        t = np.arange(int(0.12 * SR)) / SR
        return bp(rng.standard_normal(len(t)), 900, 3800) * np.exp(-t * 38)

    def hat():
        t = np.arange(int(0.05 * SR)) / SR
        return bp(rng.standard_normal(len(t)), 6000, 11000) * np.exp(-t * 95)

    bar = beat * 4
    for b_i in range(int(dur / bar) + 1):
        t0 = b_i * bar
        ch = chords[b_i % 4]
        for k, st in enumerate((0.0, 1.5 * beat, 2.5 * beat)):           # chord stabs, slightly strummed
            for j, m in enumerate(ch):
                put(ep(m, 1.4), t0 + st + j * 0.018, 0.085 if k == 0 else 0.055)
        root = ch[0] - 24 if ch[0] - 24 >= 28 else ch[0] - 12
        for st, L in ((0.0, 1.4), (1.5 * beat, 0.5), (2.5 * beat, 1.0)):   # bass
            t = np.arange(int(L * SR)) / SR
            put(np.sin(2 * np.pi * hz(root) * t) * np.exp(-t * 2.2) * (1 - np.exp(-t * 90)), t0 + st, 0.30)
        for st in (0.0, 2.5 * beat):
            put(kick(), t0 + st, 0.55)
        for st in (beat, 3 * beat):
            put(rim(), t0 + st, 0.30)
        for e in range(8):                                               # swung eighth-note hats
            put(hat(), t0 + e * beat / 2 + (0.07 * beat if e % 2 else 0), 0.10 if e % 2 else 0.06)
        if b_i >= 1 or dur < 2 * bar:                                    # melody enters after the first bar
            for e, idx in enumerate(motif):
                if idx is not None:
                    tm = t0 + e * beat / 2 + (0.07 * beat if e % 2 else 0)
                    put(bell(penta[idx]), tm, 0.085)
                    put(bell(penta[idx]), tm + 0.75 * beat, 0.03)       # echo
    out = out[:n]
    out = lp(out, 5200)
    out += lp(rng.standard_normal(n), 3000) * 0.004
    fade = int(0.35 * SR)
    out[:fade] *= np.linspace(0.3, 1, fade)
    out[-fade:] *= np.linspace(1, 0, fade)
    return out / max(1e-9, np.abs(out).max()) * 0.8


def main(spec_path):
    sp = json.load(open(spec_path))
    slug, speed = sp["slug"], float(sp.get("speed", 1.0))
    clip = os.path.join(CLIPS, sp["clip"] + ".mp4")
    if not os.path.exists(clip):
        raise SystemExit(f"unknown clip {sp['clip']}")
    start, end = float(sp["start"]), float(sp["end"])
    dur = (end - start) / speed
    if not 6.0 <= dur <= 13.0:
        raise SystemExit(f"video would be {dur:.1f} s; keep it between 6 and 13 s (change start/end/speed)")
    y0, y1 = sp["crop"]
    bh = int(round((y1 - y0) * BOX_W / CLIP_W / 2) * 2)
    if bh > BOX_MAXH:
        raise SystemExit(f"crop too tall: {bh}px > {BOX_MAXH}px; show a smaller part of the screen")
    os.makedirs(OUT, exist_ok=True)
    os.makedirs(os.path.join(ROOT, "public", "videos"), exist_ok=True)
    tmp = OUT + slug + "_"

    texts = sorted(sp["texts"], key=lambda x: x["t"])
    if texts[0]["t"] != 0:
        raise SystemExit("the first text must start at t 0 (no empty opening)")
    for i, tx in enumerate(texts):
        text_png(tx["text"], f"{tmp}t{i}.png")
    brand_png(tmp + "brand.png", BOX_TOP + bh + 44)
    mask_png(tmp + "mask.png", BOX_W, bh)

    # audio: clicks where the typed text changes + lo-fi bed
    import zlib
    audio = lofi(dur, zlib.crc32(slug.encode())) * 0.42
    if sp.get("voice"):  # a recorded line (wav/m4a/mp3), starts at 0; the music ducks under it
        vp = sp["voice"] if os.path.isabs(sp["voice"]) else os.path.join(ROOT, sp["voice"])
        run(["ffmpeg", "-y", "-loglevel", "error", "-i", vp, "-ac", "1", "-ar", str(SR), "-af",
             "highpass=f=80,loudnorm=I=-16:TP=-2", tmp + "voice.wav"])
        v, _ = sf.read(tmp + "voice.wav")
        v = v[: len(audio)]
        env = np.ones(len(audio))
        env[: len(v)] = 0.35
        r = int(0.4 * SR)
        env[len(v): len(v) + r] = np.linspace(0.35, 1, r)[: max(0, len(audio) - len(v))]
        audio = audio * env
        audio[: len(v)] += v * 0.9
    clicks = []
    if sp.get("typing"):
        clicks = [t / speed for t in typing_times(clip, start, end, sp["typing"])]
        c_buf = np.zeros(len(audio))
        for t in clicks:
            c = click()
            s = int(t * SR)
            c = c[: max(0, len(c_buf) - s)]
            c_buf[s: s + len(c)] += c
        audio += c_buf * 0.5
    audio = np.clip(audio, -1, 1)
    sf.write(tmp + "a.wav", np.stack([audio, audio], 1), SR)

    if sp.get("still"):  # hold one frame of the clip (for a number or a single screen)
        run(["ffmpeg", "-y", "-loglevel", "error", "-ss", str(start), "-i", clip, "-frames:v", "1", tmp + "still.png"])
        inputs = ["-loop", "1", "-framerate", str(FPS), "-t", str(end - start), "-i", tmp + "still.png", "-loop", "1", "-i", tmp + "mask.png"]
    else:
        inputs = ["-ss", str(start), "-t", str(end - start), "-i", clip, "-loop", "1", "-i", tmp + "mask.png"]
    fc = [f"color=c=0x{NIGHT[0]:02x}{NIGHT[1]:02x}{NIGHT[2]:02x}:s={W}x{H}:r={FPS}:d={dur:.3f}[bg]",
          f"[0:v]setpts=PTS/{speed},fps={FPS},crop={CLIP_W}:{y1 - y0}:0:{y0},scale={BOX_W}:{bh}:flags=lanczos,format=rgba[c]",
          "[1:v]format=gray[m]", "[c][m]alphamerge[cm]",
          f"[bg][cm]overlay={BOX_X}:{BOX_TOP}:shortest=1[v0]"]
    last = "v0"
    for i, tx in enumerate(texts):
        t0 = tx["t"]
        t1 = texts[i + 1]["t"] if i + 1 < len(texts) else dur + 1
        inputs += ["-loop", "1", "-i", f"{tmp}t{i}.png"]
        fin = "" if i == 0 else f",fade=t=in:st={t0}:d=0.25:alpha=1"
        fc.append(f"[{i + 2}:v]format=rgba{fin}[t{i}]")
        fc.append(f"[{last}][t{i}]overlay=0:0:enable='between(t,{t0},{t1 - 0.001})'[v{i + 1}]")
        last = f"v{i + 1}"
    bi = len(texts) + 2
    inputs += ["-loop", "1", "-i", tmp + "brand.png", "-i", tmp + "a.wav"]
    fc.append(f"[{last}][{bi}:v]overlay=0:0,format=yuv420p[v]")
    fc.append(f"[{bi + 1}:a]loudnorm=I=-16:TP=-1.5:LRA=11[a]")
    out = os.path.join(ROOT, "public", "videos", slug + ".mp4")
    part = out[:-4] + ".part.mp4"
    run(["ffmpeg", "-y", "-loglevel", "error", *inputs, "-filter_complex", ";".join(fc), "-map", "[v]", "-map", "[a]",
         "-t", f"{dur:.3f}", "-c:v", "libx264", "-crf", "16", "-preset", "veryfast", "-pix_fmt", "yuv420p",
         "-c:a", "aac", "-b:a", "160k", "-ar", "44100", "-movflags", "+faststart", part])
    os.replace(part, out)
    qc = OUT + slug + "_qc.jpg"
    run(["ffmpeg", "-y", "-loglevel", "error", "-i", out, "-vf", f"fps=5/{dur:.3f},scale=270:-1,tile=5x1", "-frames:v", "1", qc])
    report = {"slug": slug, "duration": round(dur, 2), "clicks": len(clicks), "video": out, "qc": qc}
    json.dump(report, open(OUT + slug + "_report.json", "w"))
    print(json.dumps(report))


if __name__ == "__main__":
    main(sys.argv[1])
