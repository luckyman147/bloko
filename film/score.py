"""Original score and sound design for the Bloko promo (synthesised, no third-party audio).
96 BPM, 4/4, one bar = 2.5 s. Scene boundaries at 5, 15, 25, 32.5, 42.5, 50 s fall on bar lines."""
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

SR = 44100
DUR = 61.0
N = int(SR * DUR)
BEAT = 60 / 96
BAR = BEAT * 4
rng = np.random.default_rng(7)

dry = np.zeros((N, 2))
wet = np.zeros((N, 2))  # reverb send


def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def add(buf, sig, t0, pan=0.0, gain=1.0):
    i = int(t0 * SR)
    if i < 0 or i >= N:
        return
    sig = sig[: N - i]
    l = gain * np.cos((pan + 1) * np.pi / 4)
    r = gain * np.sin((pan + 1) * np.pi / 4)
    buf[i:i + len(sig), 0] += sig * l
    buf[i:i + len(sig), 1] += sig * r


def tt(d):
    return np.arange(int(d * SR)) / SR


def piano(m, dur=2.4, vel=0.6):
    t = tt(dur)
    f = mtof(m)
    s = np.zeros_like(t)
    for h in range(1, 8):
        amp = 1 / h ** 1.15
        dec = 2.2 + 1.7 * h + (m - 48) * 0.02
        s += amp * np.sin(2 * np.pi * f * h * (1 + 0.0004 * h * h) * t) * np.exp(-dec * t)
    s *= np.minimum(1, t / 0.004) * vel * 0.32
    return s


def pad(m, dur, vel=0.3):
    t = tt(dur)
    f = mtof(m)
    s = (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.003 * t) + 0.25 * np.sin(2 * np.pi * f * 3.99 * t)) * 0.4
    env = np.minimum(1, t / 1.2) * np.minimum(1, (dur - t) / 1.6)
    return s * env * vel * 0.5


def bass(m, dur=1.2, vel=0.7):
    t = tt(dur)
    f = mtof(m)
    s = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t)
    return s * np.exp(-2.4 * t) * np.minimum(1, t / 0.01) * vel * 0.55


def kick(vel=0.8, dur=0.5):
    t = tt(dur)
    f = 42 + 90 * np.exp(-t * 28)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 8) * vel * 0.9


def noise(d):
    return rng.standard_normal(int(d * SR))


def band(x, lo, hi):
    sos = butter(2, [lo, hi], btype='band', fs=SR, output='sos')
    return sosfilt(sos, x)


def hp(x, f):
    return sosfilt(butter(2, f, btype='high', fs=SR, output='sos'), x)


def hat(vel=0.3):
    t = tt(0.07)
    return hp(noise(0.07), 7000) * np.exp(-t * 70) * vel * 0.25


def click(vel=0.7):
    t = tt(0.06)
    return (hp(noise(0.06), 2500) * np.exp(-t * 120) * 0.5 + np.sin(2 * np.pi * 1700 * t) * np.exp(-t * 90) * 0.5) * vel * 0.5


def bell(m, dur=2.2, vel=0.5):
    t = tt(dur)
    f = mtof(m)
    s = np.sin(2 * np.pi * f * t) * np.exp(-2.2 * t) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-4 * t) + 0.3 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-7 * t)
    return s * np.minimum(1, t / 0.003) * vel * 0.35


def plink(m, vel=0.5):
    t = tt(0.5)
    f = mtof(m) * (1 + 0.25 * np.exp(-t * 40))
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 14) * vel * 0.4


def swell(d, up=True, vel=0.5):
    """noise riser: low band peaks first, high band last"""
    n = noise(d)
    t = tt(d)
    out = np.zeros_like(n)
    for k, (lo, hi) in enumerate([(200, 700), (700, 2200), (2200, 6000), (6000, 14000)]):
        c = (k + 1) / 4
        env = np.exp(-((t / d - (0.55 + 0.4 * c)) ** 2) / (2 * 0.22 ** 2))
        out += band(n, lo, hi) * env * (0.7 - 0.12 * k)
    if not up:
        out = out[::-1]
    return out * vel * 0.35


def whoosh(d=0.9, vel=0.5):
    n = noise(d)
    t = tt(d)
    env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2
    return (band(n, 300, 5000) * 0.6 + band(n, 1500, 9000) * 0.4) * env * vel * 0.3


def boom(vel=0.9):
    t = tt(1.8)
    s = np.sin(2 * np.pi * np.cumsum(34 + 40 * np.exp(-t * 6)) / SR) * np.exp(-t * 2.2)
    s += band(noise(1.8), 60, 400) * np.exp(-t * 3) * 0.5
    return s * vel * 0.8


def pop(m, vel=0.5):
    t = tt(0.25)
    f = mtof(m) * (1 + 0.6 * np.exp(-t * 55))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 22) * vel * 0.45


# ---- harmony: one chord per bar, 24 bars ----
CH = {
    'Am': dict(bass=45, pad=[57, 60, 64], arp=[69, 72, 76, 79]),
    'F': dict(bass=41, pad=[53, 57, 60], arp=[65, 69, 72, 76]),
    'C': dict(bass=48, pad=[55, 60, 64], arp=[67, 72, 76, 79]),
    'G': dict(bass=43, pad=[55, 59, 62], arp=[67, 71, 74, 79]),
}
PROG = ['Am', 'F', 'C', 'G'] * 5 + ['F', 'G', 'C', 'C']

for bar, name in enumerate(PROG):
    c = CH[name]
    t0 = bar * BAR
    # energy per section
    sec = 0 if t0 < 5 else 1 if t0 < 15 else 2 if t0 < 25 else 3 if t0 < 32.5 else 4 if t0 < 42.5 else 5 if t0 < 50 else 6
    # pad always (quiet in the intro)
    for m in c['pad'] + [c['bass'] + 12]:
        add(wet, pad(m, BAR + 1.4, 0.22 if sec == 0 else 0.3 if sec != 6 else 0.34), t0 - 0.1, pan=rng.uniform(-.4, .4))
    if sec == 0:
        # a single sparse note per beat from beat 3 of bar 0 onward
        for k in range(8):
            tb = t0 + k * BEAT
            if tb > 1.2:
                add(wet, piano(c['arp'][k % 4] + 12 * (k % 2), 2.0, 0.22 + 0.04 * k), tb, pan=-0.2 + 0.1 * k)
        continue
    if sec >= 1:
        for k in (0, 2):
            add(dry, bass(c['bass'], 1.4, 0.8), t0 + k * BEAT)
    # arpeggio, 8ths (16ths in the push section)
    step = BEAT / 2 if sec != 5 else BEAT / 4
    pat = [0, 1, 2, 3, 2, 1, 2, 3, 0, 1, 2, 3, 2, 3, 2, 1]
    n_steps = int(BAR / step)
    for k in range(n_steps):
        tb = t0 + k * step
        if sec == 3 and k % 2 == 1:
            continue  # lighter during the practice section
        note = c['arp'][pat[k % len(pat)] % 4] + (12 if k % 4 == 3 and sec >= 2 else 0)
        vel = (0.5 if sec == 1 else 0.6 if sec in (2, 4) else 0.45 if sec == 3 else 0.55 if sec == 5 else 0.4) * (1.1 if k % 4 == 0 else 0.85)
        if sec == 6 and bar >= 22 and k > 5:
            continue
        add(wet, piano(note, 2.2, vel), tb, pan=-0.5 + 1.0 * (k % 8) / 7, gain=1.0)
        add(dry, piano(note, 1.4, vel * 0.6), tb, pan=-0.5 + 1.0 * (k % 8) / 7)
    # drums
    if sec in (1, 2, 4, 5):
        for k in range(4):
            if sec == 1 and k not in (0, 2):
                continue
            add(dry, kick(0.55 if sec == 1 else 0.75), t0 + k * BEAT)
        for k in range(8 if sec != 5 else 16):
            add(dry, hat(0.18 if sec == 1 else 0.26), t0 + (k + 0.5) * (BEAT / 2 if sec != 5 else BEAT / 4) , pan=0.3)

# ---- sound design, tied to the picture ----
ev = []
# A: build and the wipe into the board
add(wet, swell(1.9, True, 0.7), 3.1)
add(dry, boom(0.9), 5.0)
add(dry, whoosh(0.8, 0.5), 4.55)
add(wet, piano(60, 3.0, 0.8), 5.0)
add(wet, piano(67, 3.0, 0.7), 5.0)
add(wet, piano(72, 3.0, 0.6), 5.0)
# B: blocks pop in
for i, m in enumerate([72, 76, 79, 84, 88]):
    add(dry, pop(m, 0.55), 5.55 + i * 0.13, pan=-0.6 + 0.3 * i)
# transitions
for t in (14.55, 24.55):
    add(wet, swell(0.9, True, 0.6), t - 0.2)
    add(dry, whoosh(0.9, 0.6), t)
    add(dry, boom(0.55), t + 0.35)
add(dry, whoosh(0.8, 0.45), 19.3)  # drawer rises
add(dry, whoosh(0.6, 0.4), 15.0)
# D: click, star
add(dry, click(0.9), 27.62)
add(dry, kick(0.6), 27.62)
for i, m in enumerate([79, 84, 88, 91]):
    add(wet, bell(m, 2.4, 0.55), 27.72 + i * 0.07, pan=0.1 * i)
add(wet, swell(1.2, True, 0.35), 28.1)
# E: language slides and the three-way overview
add(dry, whoosh(0.7, 0.5), 34.8)
add(wet, bell(76, 2.0, 0.5), 35.15)
add(dry, whoosh(0.7, 0.5), 37.2)
add(wet, bell(79, 2.0, 0.5), 37.55)
add(dry, whoosh(0.9, 0.55), 39.7)
for i, m in enumerate([76, 79, 84]):
    add(wet, bell(m, 2.2, 0.5), 40.1 + i * 0.12)
add(dry, whoosh(0.8, 0.5), 42.0)
# F: posters pop in on a rising pentatonic line
for i, m in enumerate([72, 74, 76, 79, 81, 84, 86, 88]):
    add(dry, pop(m, 0.5), 42.85 + i * 0.1 + 0.12, pan=-0.7 + 0.2 * i)
for i in range(8):
    add(dry, pop([72, 76, 79, 84, 79, 76, 72, 67][i], 0.28), 45.0 + i * 0.3 + 0.1, pan=0.6 - 0.15 * i)
add(wet, swell(1.7, True, 0.7), 48.1)
add(dry, whoosh(0.9, 0.55), 48.8)
# G: the logo lands
add(dry, boom(1.0), 50.0)
for m in (48, 55, 60, 64, 67, 72):
    add(wet, piano(m, 4.5, 0.75), 50.0)
add(dry, kick(0.9), 50.28)
add(dry, band(noise(0.3), 80, 600) * np.exp(-tt(0.3) * 14) * 0.5, 50.28)
add(dry, whoosh(0.7, 0.45), 50.9)
add(wet, plink(91, 0.7), 52.12)
add(wet, plink(96, 0.6), 52.72)
add(wet, bell(84, 4.0, 0.5), 52.4)
add(wet, bell(91, 4.0, 0.45), 52.55)

# ---- reverb on the send, mix, master ----
ir_t = tt(2.6)
ir = np.stack([rng.standard_normal(len(ir_t)) * np.exp(-ir_t * 2.4), rng.standard_normal(len(ir_t)) * np.exp(-ir_t * 2.4)], axis=1)
ir[:, 0] = sosfilt(butter(1, 7000, btype='low', fs=SR, output='sos'), ir[:, 0])
ir[:, 1] = sosfilt(butter(1, 7000, btype='low', fs=SR, output='sos'), ir[:, 1])
ir *= 0.045
rev = np.stack([fftconvolve(wet[:, c], ir[:, c])[:N] for c in range(2)], axis=1)
mix = dry + wet * 0.55 + rev * 0.9
# end: gentle fade over the last 1.5 s so the tail finishes cleanly
fade = np.ones(N)
f0 = int((DUR - 2.0) * SR)
fade[f0:] = np.linspace(1, 0, N - f0) ** 2
mix *= fade[:, None]
mix = mix[: int(60.0 * SR)]
pk = np.abs(mix).max()
mix = mix / pk * 0.89
wavfile.write('score.wav', SR, (mix * 32767).astype(np.int16))
print('score.wav', mix.shape, 'peak', pk)
