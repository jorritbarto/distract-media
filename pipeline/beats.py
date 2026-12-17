"""Ten small synthesized beats for the silent videos. `render(name, dur)` returns a mono numpy array at 44.1 kHz.
`python3 pipeline/beats.py outdir` writes all of them as wav files (10 s each) to listen to.
All sounds are generated here (no samples), so there are no music rights to worry about."""
import os, sys
import numpy as np
from scipy.signal import butter, lfilter

SR = 44100


def _f(kind, x, lo, hi=None):
    w = [lo / (SR / 2), hi / (SR / 2)] if hi else lo / (SR / 2)
    b, a = butter(2, w, kind)
    return lfilter(b, a, x)


def hz(m):
    return 440 * 2 ** ((m - 69) / 12)


def _t(L):
    return np.arange(int(L * SR)) / SR


# ---- instruments ----
def ep(m, L=1.4):
    t = _t(L)
    return (np.sin(2 * np.pi * hz(m) * t) + 0.3 * np.sin(4 * np.pi * hz(m) * t) * np.exp(-t * 3)) * np.exp(-t * 1.8) * (1 - np.exp(-t * 80))


def piano(m, L=1.8):
    t = _t(L)
    x = sum(np.sin(2 * np.pi * hz(m) * k * t) * np.exp(-t * (1.6 + k)) / k ** 1.3 for k in range(1, 6))
    return x * (1 - np.exp(-t * 300)) * 0.7


def pluck(m, L=0.5):
    t = _t(L)
    saw = 2 * ((hz(m) * t) % 1) - 1
    return _f("low", saw, 2600) * np.exp(-t * 9) * (1 - np.exp(-t * 400))


def pad(m, L=3.0):
    t = _t(L)
    x = sum(2 * ((hz(m) * d * t) % 1) - 1 for d in (0.994, 1.0, 1.006)) / 3
    env = np.minimum(t / 0.6, 1) * np.minimum((L - t) / 0.8, 1)
    return _f("low", x, 1400) * env * 0.7


def bell(m, L=1.0):
    t = _t(L)
    return (np.sin(2 * np.pi * hz(m) * t) + 0.4 * np.sin(2 * np.pi * hz(m) * 3.01 * t) * np.exp(-t * 9)) * np.exp(-t * 4.2)


def sub(m, L=0.5, slide=0.0):
    t = _t(L)
    f = hz(m) * (1 + slide * np.exp(-t * 10))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * (1.6 / L)) * (1 - np.exp(-t * 120))


def kick(punch=1.0):
    t = _t(0.3)
    return np.sin(2 * np.pi * (46 + 80 * punch * np.exp(-t * 30)) * t) * np.exp(-t * 12)


def snare(rng):
    t = _t(0.2)
    return _f("band", rng.standard_normal(len(t)), 900, 6000) * np.exp(-t * 22) + 0.4 * np.sin(2 * np.pi * 190 * t) * np.exp(-t * 30)


def clap(rng):
    t = _t(0.22)
    n = _f("band", rng.standard_normal(len(t)), 1000, 4500)
    env = sum(np.exp(-np.maximum(t - d, 0) * 60) * (t >= d) for d in (0, 0.012, 0.025)) / 3
    return n * env


def rim(rng):
    t = _t(0.1)
    return _f("band", rng.standard_normal(len(t)), 1200, 4200) * np.exp(-t * 45)


def hat(rng, open_=False):
    t = _t(0.25 if open_ else 0.05)
    return _f("high", rng.standard_normal(len(t)), 7000) * np.exp(-t * (14 if open_ else 95))


INST = {"ep": ep, "piano": piano, "pluck": pluck, "pad": pad, "bell": bell}

Am7, Fmaj7, Cmaj7, G6 = [57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 59, 64], [55, 59, 62, 64]
Dm7, Em7, Am9, Fadd9 = [50, 53, 57, 60], [52, 55, 59, 62], [57, 59, 60, 64], [53, 55, 57, 60]
C, G, Amin, F = [48, 52, 55, 60], [55, 59, 62, 67], [57, 60, 64, 69], [53, 57, 60, 65]

# steps are 16ths of a bar. chord_steps / bass_steps: where the chord or bass note is struck.
BEATS = {
    "01-late-night-lofi": dict(bpm=78, swing=0.12, chords=[Am7, Fmaj7, Cmaj7, G6], inst="ep", chord_steps=[0, 6, 10], kick=[0, 7, 10],
                               snare=[4, 12], hats=[0, 2, 4, 6, 8, 10, 12, 14], bass=[0, 6, 10], melody="bell", cutoff=4500, vinyl=True),
    "02-soft-piano": dict(bpm=70, chords=[Fadd9, C, Amin, G], inst="piano", arp=[0, 2, 4, 6, 8, 10, 12, 14], kick=[0], bass=[0], cutoff=6500),
    "03-chill-house": dict(bpm=118, chords=[Am7, Fmaj7, Dm7, Em7], inst="pluck", chord_steps=[2, 6, 10, 14], kick=[0, 4, 8, 12], clap=[4, 12],
                           ohat=[2, 6, 10, 14], bass=[2, 6, 10, 14], pad=True, pump=True, cutoff=7000),
    "04-deep-minimal": dict(bpm=110, chords=[Am9, Am9, Fmaj7, Fmaj7], inst="ep", chord_steps=[0], kick=[0, 4, 8, 12], rim=[4, 10, 12],
                            hats=[2, 6, 10, 14], bass=[0, 3, 8, 11], melody="bell", sparse=True, cutoff=3800),
    "05-dark-trap": dict(bpm=140, chords=[Am7, Am7, Fmaj7, Em7], inst="bell", chord_steps=[0, 6, 12], kick=[0, 6, 10], snare=[8],
                         hats=list(range(0, 16, 2)), rolls=True, bass=[0, 6, 10], bass808=True, cutoff=6000),
    "06-synthwave": dict(bpm=100, chords=[Amin, F, C, G], inst="pluck", arp=list(range(16)), kick=[0, 8], snare=[4, 12], hats=list(range(0, 16, 2)),
                         bass=list(range(0, 16, 2)), pad=True, cutoff=6500),
    "07-ambient-night": dict(bpm=60, chords=[Am9, Fmaj7, Cmaj7, Em7], inst="pad", chord_steps=[0], melody="bell", sparse=True, cutoff=3200),
    "08-boom-bap": dict(bpm=90, swing=0.16, chords=[Dm7, G6, Cmaj7, Am7], inst="piano", chord_steps=[0, 3, 10], kick=[0, 3, 8, 11],
                        snare=[4, 12], hats=list(range(0, 16, 2)), bass=[0, 3, 8, 11], cutoff=5200, vinyl=True),
    "09-bright-pop": dict(bpm=124, chords=[C, G, Amin, F], inst="pluck", chord_steps=[0, 3, 6, 8, 11, 14], kick=[0, 4, 8, 12], clap=[4, 12],
                          hats=list(range(0, 16, 2)), bass=[0, 3, 6, 8, 11, 14], melody="bell", cutoff=8000),
    "10-clock-tension": dict(bpm=96, chords=[Am9, Am9, Fadd9, Em7], inst="pad", chord_steps=[0], rim=[0, 4, 8, 12], hats=[2, 6, 10, 14],
                             kick=[0, 10], bass=[0, 4, 8, 12], melody="bell", sparse=True, cutoff=4200),
}


def render(name, dur, seed=0):
    c = BEATS[name]
    rng = np.random.default_rng(seed + 11)
    n = int(dur * SR)
    out, drums = np.zeros(n + 4 * SR), np.zeros(n + 4 * SR)
    step = 60 / c["bpm"] / 4
    bar = step * 16
    sw = c.get("swing", 0) * step * 2

    def at(s):
        return s * step + (sw if s % 4 == 2 else 0)

    def put(buf, x, t, g):
        st = int(t * SR)
        if st < n:
            buf[st: st + len(x)] += x * g

    inst = INST[c["inst"]]
    penta = [69, 72, 74, 76, 79, 81]
    motif = [(s, int(rng.integers(0, len(penta)))) for s in range(0, 16, 2) if rng.random() < (0.3 if c.get("sparse") else 0.6)] or [(0, 2)]
    for b in range(int(dur / bar) + 1):
        t0, ch = b * bar, c["chords"][b % len(c["chords"])]
        root = ch[0] - 12 if ch[0] >= 50 else ch[0] - 0
        while root > 45:
            root -= 12
        for s in c.get("chord_steps", []):
            L = bar if c["inst"] == "pad" else None
            for j, m in enumerate(ch):
                put(out, inst(m, L) if L else inst(m), t0 + at(s) + j * 0.012, 0.075)
        for i, s in enumerate(c.get("arp", [])):
            m = ch[i % len(ch)] + (12 if (i // len(ch)) % 2 else 0)
            put(out, inst(m), t0 + at(s), 0.11)
        if c.get("pad"):
            for m in ch:
                put(out, pad(m, bar), t0, 0.04)
        for s in c.get("bass", []):
            x = sub(root, 0.9, 0.5) if c.get("bass808") else sub(root, max(0.2, step * 2.2))
            put(out, x, t0 + at(s), 0.30)
        for s in c.get("kick", []):
            put(drums, kick(), t0 + at(s), 0.60)
        for s in c.get("snare", []):
            put(drums, snare(rng), t0 + at(s), 0.30)
        for s in c.get("clap", []):
            put(drums, clap(rng), t0 + at(s), 0.42)
        for s in c.get("rim", []):
            put(drums, rim(rng), t0 + at(s), 0.30)
        for s in c.get("hats", []):
            put(drums, hat(rng), t0 + at(s), 0.10 if s % 4 else 0.07)
        for s in c.get("ohat", []):
            put(drums, hat(rng, True), t0 + at(s), 0.07)
        if c.get("rolls") and b % 2 == 1:
            for k in range(6):
                put(drums, hat(rng), t0 + (12 + k * 2 / 3) * step, 0.05 + 0.01 * k)
        if c.get("melody") and (b >= 1 or dur < 2 * bar):
            for s, idx in motif:
                put(out, bell(penta[idx]), t0 + at(s), 0.075)
                put(out, bell(penta[idx]), t0 + at(s) + step * 3, 0.025)
    out, drums = out[:n], drums[:n]
    if c.get("pump"):  # side-chain: the music dips on every kick
        env = np.ones(n)
        for b in range(int(dur / bar) + 1):
            for s in c.get("kick", []):
                st = int((b * bar + s * step) * SR)
                L = int(step * 3.5 * SR)
                seg = np.linspace(0.35, 1, L)[: max(0, n - st)]
                env[st: st + len(seg)] = np.minimum(env[st: st + len(seg)], seg)
        out *= env
    mix = _f("low", out, c.get("cutoff", 6000)) + _f("low", drums, 9000)
    if c.get("vinyl"):
        mix += _f("low", rng.standard_normal(n), 3000) * 0.004
    fade = int(0.3 * SR)
    mix[:fade] *= np.linspace(0.3, 1, fade)
    mix[-fade:] *= np.linspace(1, 0, fade)
    return mix / max(1e-9, np.abs(mix).max()) * 0.8


if __name__ == "__main__":
    import soundfile as sf
    d = sys.argv[1] if len(sys.argv) > 1 else "/tmp/beats"
    os.makedirs(d, exist_ok=True)
    for name in BEATS:
        a = render(name, 10.0)
        sf.write(os.path.join(d, name + ".wav"), np.stack([a, a], 1), SR)
        print(name, round(float(np.sqrt(np.mean(a ** 2))), 3))
