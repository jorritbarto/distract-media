"""Silent-format videos: no voice-over. Big text on a dark screen, a real app clip zoomed in close,
typing sounds taken from what happens on screen, and one of Jorrit's three chosen beats (pipeline/beats.py). 7-12 s, made to loop.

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
  "beat": "08-boom-bap",                # optional: 01-late-night-lofi, 08-boom-bap or 09-bright-pop; left out = picked from the slug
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
# Safe zone (Jorrit, 17 Dec 2026): TikTok crops about 90 px off each side on tall phones, puts its
# search bar over the top ~240 px, the like/comment buttons over x > ~870 and the caption below y ~1600.
# Everything stays inside x 120..900, y 260..1570.
CLIP_W, BOX_X, BOX_W, BOX_TOP, BOX_MAXH = 760, 120, 780, 590, 860
TEXT_TOP, TEXT_BOTTOM, TEXT_MAXW = 260, 560, 760
CX = BOX_X + BOX_W / 2
RNG = np.random.default_rng(7)
sys.path.insert(0, HERE)
import beats  # noqa: E402
CHOSEN_BEATS = ["01-late-night-lofi", "08-boom-bap", "09-bright-pop"]  # Jorrit's pick, 17 Dec 2026


def run(cmd):
    subprocess.run(cmd, check=True)


def text_png(text, path):
    lines = text.split("\n")
    if len(lines) > 3:
        raise SystemExit(f"TEXT TOO LONG (max 3 lines): {text!r}")
    for size in range(72, 44, -2):
        f = ImageFont.truetype(FONT_X, size)
        if all(f.getlength(l) <= TEXT_MAXW for l in lines) and len(lines) * size * 1.16 <= TEXT_BOTTOM - TEXT_TOP:
            break
    else:
        raise SystemExit(f"TEXT TOO LONG: {text!r} (shorten a line)")
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    lh = int(size * 1.16)
    y = TEXT_BOTTOM - 20 - lh * len(lines)
    for i, l in enumerate(lines):
        color = ACC if (i == len(lines) - 1 and len(lines) > 1) else WHITE
        d.text((CX - f.getlength(l) / 2, y), l, font=f, fill=color + (255,))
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
    x = CX - (64 + 18 + tw) / 2
    im.paste(icon, (int(x), y), mask)
    d.text((x + 82, y + 9), label, font=f, fill=MUTED + (255,))
    im.save(path)


def mask_png(path, w, h, r=44):
    m = Image.new("L", (w, h), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, w - 1, h - 1), r, fill=255)
    m.save(path)


def typing_times(clip, start, end, rows):
    """Seconds (clip time) where new typed characters appear: one click per step of new text.
    Counts the bright (text) pixels in the typing rows; a click only when the count rises above everything seen in the
    last 1.5 s, so a blinking cursor, the placeholder and screen changes stay silent."""
    y0, y1 = rows
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-ss", str(start), "-t", str(end - start), "-i", clip, "-vf",
                          f"crop={CLIP_W}:{y1 - y0}:0:{y0},format=rgb24", "-r", str(FPS), "-f", "rawvideo", "-"],
                         capture_output=True, check=True).stdout
    fr = np.frombuffer(raw, np.uint8).reshape(-1, y1 - y0, CLIP_W, 3)
    cnt = (fr.min(axis=3) > 150).sum(axis=(1, 2)).astype(int)  # white text only: the coral cursor and border don't count
    times, win0 = [], 0
    for i in range(1, len(cnt)):
        d = cnt[i] - cnt[i - 1]
        if abs(d) > 500:            # screen change or the text box growing a line: start measuring again
            win0 = i
            continue
        recent = cnt[max(win0, i - 45): i]
        if len(recent) >= 3 and cnt[i] > recent.max() + 12:
            if not times or i / FPS - times[-1] >= 0.08:
                keys = int(min(4, max(1, round((cnt[i] - recent.max()) / 70))))  # several letters appeared at once: a short run of keys
                times += [i / FPS + k * 0.065 for k in range(keys)]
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
    brand_png(tmp + "brand.png", BOX_TOP + bh + 36)
    mask_png(tmp + "mask.png", BOX_W, bh)

    # audio: clicks where the typed text changes + lo-fi bed
    import zlib
    seed = zlib.crc32(slug.encode())
    beat = sp.get("beat") or CHOSEN_BEATS[seed % len(CHOSEN_BEATS)]
    if beat not in beats.BEATS:
        raise SystemExit(f"unknown beat {beat}; choose from {CHOSEN_BEATS}")
    audio = beats.render(beat, dur, seed) * 0.42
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
    report = {"slug": slug, "beat": beat, "duration": round(dur, 2), "clicks": len(clicks), "video": out, "qc": qc}
    json.dump(report, open(OUT + slug + "_report.json", "w"))
    print(json.dumps(report))


if __name__ == "__main__":
    main(sys.argv[1])
