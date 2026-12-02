"""Original 'business tech' style promo track (fully owned): bright, clean, positive hi-tech pop.
120 BPM, D major (D - Bm - G - A), punchy kick on four, clap+snap on 2 and 4, syncopated pluck bass,
catchy mallet-pluck hook, airy pads, soft tech blips. No hi-hats or shakers.
usage: music6.py <duration> <end_card_time> <out.wav>"""
import numpy as np, soundfile as sf, sys
from scipy.signal import butter, sosfilt, fftconvolve

SR = 44100
DUR, END_AT, OUT = float(sys.argv[1]), float(sys.argv[2]), sys.argv[3]
BPM = 120
BEAT = 60 / BPM
rng = np.random.default_rng(33)
n = int((DUR + 3) * SR)
L = np.zeros(n); R = np.zeros(n)


def midi(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def filt(x, f, kind="low", order=2):
    return sosfilt(butter(order, f, kind, fs=SR, output="sos"), x)


def add(buf, x, start, gain=1.0, pan=0.5):
    i = int(start * SR)
    if i < 0 or i >= len(buf):
        return
    x = x[: len(buf) - i]
    buf[i:i + len(x)] += x * gain


def addst(x, start, gain=1.0, pan=0.5, delay=0.0):
    add(L, x, start, gain * (1 - pan) * 2)
    add(R, x, start + delay, gain * pan * 2)


def kick():
    t = np.arange(int(0.34 * SR)) / SR
    f = 52 + 110 * np.exp(-t * 42)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 10) * np.minimum(1, t / 0.002)
    punch = np.sin(2 * np.pi * 170 * t) * np.exp(-t * 55) * 0.3
    return filt(np.tanh((body + punch) * 1.5), 800)


def clap():
    t = np.arange(int(0.2 * SR)) / SR
    noise = rng.standard_normal(len(t))
    body = filt(filt(noise, 900, "high"), 2600, "low", 4)
    env = np.exp(-t * 18) * np.minimum(1, t / 0.003)
    for off in (0.0, 0.010, 0.021):
        k = int(off * SR)
        env[k:] += 0.3 * np.exp(-np.arange(len(t) - k) / SR * 70)
    snap = np.sin(2 * np.pi * 1200 * t) * np.exp(-t * 90) * 0.25  # finger-snap body, no hiss
    return body * env * 0.6 + snap


def mallet(m, dur=0.6, bright=3200):
    """Bright mallet/pluck: the 'tech' hook sound."""
    t = np.arange(int(dur * SR)) / SR
    f = midi(m)
    sig = np.sin(2 * np.pi * f * t) + 0.45 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 8) + 0.15 * np.sin(2 * np.pi * 4.01 * f * t) * np.exp(-t * 20)
    env = np.minimum(1, t / 0.006) * np.exp(-t * 6.5)
    return filt(sig * env, bright, "low", 2)


def pluck_bass(m, dur):
    t = np.arange(int(dur * SR)) / SR
    f = midi(m)
    sig = np.sin(2 * np.pi * f * t) + 0.4 * np.sin(4 * np.pi * f * t)
    env = np.minimum(1, t / 0.006) * np.exp(-t * 7) * np.minimum(1, np.maximum(0, dur - t) / 0.015)
    return filt(sig * env, 1000)


def pad(notes, dur):
    t = np.arange(int(dur * SR)) / SR
    sig = np.zeros_like(t)
    for m in notes:
        for det in (-0.09, 0.0, 0.09):
            sig += np.sin(2 * np.pi * midi(m) * 2 ** (det / 12) * t + rng.uniform(0, 6.28))
    env = np.minimum(1, t / 0.25) * np.minimum(1, np.maximum(0, dur - t) / 0.3)
    return filt(sig * env, 3000) / (len(notes) * 6)


def blip(m):
    t = np.arange(int(0.12 * SR)) / SR
    return filt(np.sin(2 * np.pi * midi(m) * t) * np.exp(-t * 40) * np.minimum(1, t / 0.004), 3000)


def impact():
    t = np.arange(int(1.0 * SR)) / SR
    boom = np.sin(2 * np.pi * np.cumsum(46 + 60 * np.exp(-t * 9)) / SR) * np.exp(-t * 3.5)
    air = filt(rng.standard_normal(len(t)), 2200) * np.exp(-t * 6) * 0.2
    return filt(boom, 300) + air


# D - Bm - G - A
CH = [[62, 66, 69, 74], [59, 62, 66, 71], [55, 59, 62, 67], [57, 61, 64, 69]]
BASS = [38, 35, 43, 45]
# 8-step hook per bar (eighth notes); None = rest. Scale degrees picked from each chord.
HOOK = [[74, None, 78, 76, None, 74, 76, None],
        [74, None, 73, 71, None, 74, 78, None],
        [71, None, 74, 79, None, 78, 76, None],
        [76, None, 73, 76, 78, None, 81, None]]
bar = 4 * BEAT
K, C = kick(), clap()

addst(impact(), 0.0, 0.45)
t0, i = 0.0, 0
while t0 < DUR + 1:
    ci = i % 4
    addst(pad(CH[ci], bar + 0.3), t0, 0.5, 0.5, 0.012)
    for b in range(4):
        bt = t0 + b * BEAT
        addst(K, bt, 0.42)
        if b in (1, 3):
            addst(C, bt, 0.16, 0.5, 0.003)
    # syncopated bass: 1, &2, 3, &4
    for off in (0.0, 1.5, 2.0, 3.5):
        addst(pluck_bass(BASS[ci], BEAT * 0.45), t0 + off * BEAT, 0.33)
    # hook (skip the very first bar so the voice intro breathes)
    if i >= 1:
        for s, m in enumerate(HOOK[ci]):
            if m is not None:
                addst(mallet(m), t0 + s * BEAT / 2, 0.1, 0.38 if s % 2 else 0.62, 0.006)
    else:
        for s in range(4):
            addst(blip(CH[ci][s % 4] + 12), t0 + 1.0 * BEAT + s * BEAT / 2, 0.08, 0.3 + 0.13 * s)
    t0 += bar; i += 1

# riser + impact into the end card
tt = np.arange(int(1.4 * SR)) / SR
noise = rng.standard_normal(len(tt)); mixc = (tt / 1.4) ** 2
rise = (filt(noise, 700) * (1 - mixc) + filt(noise, 2800) * mixc) * (tt / 1.4) ** 2
addst(rise, END_AT - 1.4, 0.03)
addst(impact(), END_AT, 0.2)

ir_t = np.arange(int(1.2 * SR)) / SR
irL = filt(rng.standard_normal(len(ir_t)), 6000) * np.exp(-ir_t * 6)
irR = filt(rng.standard_normal(len(ir_t)), 6000) * np.exp(-ir_t * 6)
wL = fftconvolve(L, irL)[:n]; wR = fftconvolve(R, irR)[:n]
dn = max(np.abs(L).max(), np.abs(R).max()) + 1e-9
wL /= np.abs(wL).max() + 1e-9; wR /= np.abs(wR).max() + 1e-9
mix = np.stack([L / dn * 0.88 + wL * 0.15, R / dn * 0.88 + wR * 0.15], 1)[: int(DUR * SR)]
mix = np.stack([filt(mix[:, 0], 30, "high"), filt(mix[:, 1], 30, "high")], 1)
tt = np.arange(len(mix)) / SR
mix *= (np.minimum(1, tt / 0.02) * np.minimum(1, (DUR - tt) / 1.5))[:, None]
mix = np.tanh(mix * 1.25) / 1.25
mix /= np.abs(mix).max() + 1e-9
sf.write(OUT, (mix * 0.9).astype(np.float32), SR)
print(OUT, DUR)
