# Original score + SFX for "Operation: Break Room Donuts". Writes stems work/music.wav, work/sfx_*.wav (48 kHz mono).
# Score: slinky heist jazz in D minor, 112 bpm swing (upright bass, brushes, snaps, vibraphone), lofi filter for the
# flashback, a bright resolve on "Mission complete", a record-scratch stop, a low "dun-dun" on "The boss",
# and a sparkle jingle under the end card.
import numpy as np, json, wave, os
SR = 48000
TOTAL = 974 / 30
N = int(TOTAL * SR)
rng = np.random.default_rng(7)
def t_(d): return np.arange(int(d * SR)) / SR
def place(buf, x, at, g=1.0):
    i = int(at * SR)
    if i >= len(buf): return
    x = x[: len(buf) - i]; buf[i:i + len(x)] += g * x
def lp(x, fc):  # one-pole low-pass
    a = np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); s = 0.0
    for i in range(len(x)): s = (1 - a) * x[i] + a * s; y[i] = s
    return y
def lp_fast(x, fc, n=2):
    a = np.exp(-2 * np.pi * fc / SR)
    from scipy.signal import lfilter
    for _ in range(n): x = lfilter([1 - a], [1, -a], x)
    return x
def hp(x, fc): return x - lp_fast(x, fc, 1)
def bp(x, lo, hi): return lp_fast(hp(x, lo), hi, 2)
def env(n, a=0.005, d=0.2, sus=0.0, r=0.05):
    tt = np.arange(n) / SR; e = np.minimum(1, tt / max(a, 1e-4)) * np.exp(-tt / d)
    return e
def midi(m): return 440 * 2 ** ((m - 69) / 12)

BPM = 112; BEAT = 60 / BPM
def swing8(beat_idx, half):  # half 0 = on-beat, 1 = swung "and"
    return beat_idx * BEAT + (BEAT * 2 / 3 if half else 0)

# ---------------- instruments ----------------
def bass(m, dur=0.5):
    f = midi(m); tt = t_(dur + 0.3)
    x = sum((0.9 / k ** 1.3) * np.sin(2 * np.pi * f * k * tt * (1 + 0.002 * np.exp(-tt * 30))) for k in range(1, 6))
    x *= np.exp(-tt * 3.2) * np.minimum(1, tt / 0.004)
    x[int(dur * SR):] *= np.exp(-(tt[int(dur * SR):] - dur) * 40)
    thump = np.exp(-tt * 60) * np.sin(2 * np.pi * f * 0.5 * tt) * 0.4
    return lp_fast(x + thump, 1400)
def vibe(m, dur=1.2, vel=1.0):
    f = midi(m); tt = t_(dur)
    trem = 1 + 0.25 * np.sin(2 * np.pi * 5.5 * tt)
    x = (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(2 * np.pi * f * 4 * tt) * np.exp(-tt * 8)) * np.exp(-tt * 2.2) * trem
    return vel * x * np.minimum(1, tt / 0.002)
def ride(vel=1.0):
    tt = t_(0.5); n = rng.standard_normal(len(tt))
    x = hp(n, 5000) * np.exp(-tt * 9) * 0.35 + np.sin(2 * np.pi * 3150 * tt) * np.exp(-tt * 6) * 0.05
    return vel * x
def brush(vel=1.0):
    tt = t_(0.25); n = rng.standard_normal(len(tt))
    return vel * bp(n, 1500, 7000) * (np.minimum(1, tt / 0.02) * np.exp(-tt * 14)) * 0.5
def snap(vel=1.0):
    tt = t_(0.12); n = rng.standard_normal(len(tt))
    return vel * (bp(n, 1600, 4200) * np.exp(-tt * 70) * 0.9 + np.sin(2 * np.pi * 2200 * tt) * np.exp(-tt * 120) * 0.3)
def kick(vel=1.0):
    tt = t_(0.35); f = 55 + 70 * np.exp(-tt * 30)
    return vel * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9)
def horn(m, dur, vel=1.0):  # muted brass-ish stab (saw through a closing low-pass)
    f = midi(m); tt = t_(dur)
    ph = (f * tt) % 1.0; saw = 2 * ph - 1
    e = np.exp(-tt * 6); x = (lp_fast(saw, 2300) * e + lp_fast(saw, 900) * (1 - e)) * np.minimum(1, tt / 0.02) * np.exp(-tt * 1.6)
    return vel * x

music = np.zeros(N)
# ---------------- A: heist groove 0 .. 18.6 s, B: lift 18.6 .. 20.4 ----------------
BASS = [50, 57, 50, 49, 48, 47, 46, 45]  # D A D C# C B Bb A (quarter notes, 2 bars)
END_A = 20.35
nb = int(END_A / BEAT)
for b in range(nb):
    t0 = b * BEAT
    lift = t0 >= 18.6
    place(music, bass(BASS[b % 8] + (5 if lift and b % 2 else 0), BEAT * 0.9), t0, 0.9)
    place(music, ride(0.7 if b % 2 else 0.9), swing8(b, 0));
    if b % 2: place(music, ride(0.55), swing8(b, 1))
    if b % 2: place(music, snap(0.9), t0); place(music, brush(0.5), t0)
    if b % 4 == 0: place(music, kick(0.5), t0)
    if b % 8 == 7: # vibraphone Dm9 stab on the "and" of 4
        for m in [62, 65, 69, 72, 76]: place(music, vibe(m, 1.4, 0.18), swing8(b, 1))
# hook motif on vibes (original), twice
MOTIF = [(0, 74), (0.5, 77), (1.0, 76), (1.5, 74), (2.0, 69), (3.0, 70), (3.5, 69)]
for start in [0.15, 4 * 4 * BEAT + 0.15]:
    for bt, m in MOTIF: place(music, vibe(m, 0.9, 0.32), start + bt * BEAT)
# B: drum fill into "prepared"
for i in range(8): place(music, brush(0.9), 18.0 + i * BEAT / 4)
place(music, kick(1.0), 18.62);
for m in [50, 57, 62]: place(music, horn(m, 0.9, 0.5), 18.62)

# ---------------- C: flashback 20.4 .. 26.2 (lofi, filtered, crackle) ----------------
fl = np.zeros(N)
b0 = 20.4
CH = [[62, 65, 69, 72], [58, 62, 65, 69], [57, 61, 64, 67], [62, 65, 69, 74]]
for i in range(12):
    t0 = b0 + i * BEAT
    if t0 > 26.15: break
    ch = CH[(i // 3) % 4]
    for k, m in enumerate(ch): place(fl, vibe(m + 12, 1.0, 0.13), t0 + k * BEAT / 4)
    place(fl, bass(ch[0] - 12, BEAT), t0, 0.7)
    place(fl, brush(0.45), t0 + BEAT / 2)
    if i % 2: place(fl, kick(0.35), t0)
fl = lp_fast(fl, 1700, 2)
crackle = np.zeros(N); idx = rng.integers(int(20.4 * SR), int(26.2 * SR), 180)
for i in idx: crackle[i:i + 30] += rng.standard_normal(30) * np.exp(-np.arange(30) / 6) * 0.25
music += fl + hp(crackle, 2000)

# ---------------- D: "Mission complete" 26.22 resolve, then stop ----------------
for m in [50, 62, 66, 69, 74, 78]: place(music, vibe(m, 1.6, 0.28), 26.22)
for m in [62, 66, 69]: place(music, horn(m, 1.2, 0.5), 26.22)
sw = t_(1.2); place(music, hp(rng.standard_normal(len(sw)), 6000) * (sw / 1.2) ** 2 * 0.25, 25.0)  # cymbal swell into it
place(music, ride(1.0), 26.22)
# stop everything under the record scratch at 27.6
fade = np.ones(N); i0 = int(27.55 * SR); fade[i0:] = 0; fade[i0 - 400:i0] = np.linspace(1, 0, 400)
music *= fade
# ---------------- F: "The boss" dun-dun ----------------
for at, m in [(29.96, 38), (30.32, 37)]:
    place(music, bass(m + 12, 0.5) * 1.3, at); place(music, horn(m + 12, 0.6, 0.6), at); place(music, horn(m + 19, 0.6, 0.35), at)
    place(music, kick(1.0), at)
# ---------------- end card jingle 30.7 .. 32.4 ----------------
for k, m in enumerate([62, 66, 69, 74, 78, 81]): place(music, vibe(m, 1.4, 0.2), 30.8 + k * 0.09)
for m in [62, 66, 69, 74]: place(music, vibe(m, 1.6, 0.14), 31.5)

music = hp(music, 40)

# ---------------- SFX ----------------
def whoosh(d=0.45, up=True, lo=300, hi=4000):
    tt = t_(d); n = rng.standard_normal(len(tt)); k = tt / d
    shape = np.sin(np.pi * k) ** 2
    f = lo + (hi - lo) * (k if up else 1 - k)
    out = np.zeros_like(n); seg = 600
    for s in range(0, len(n), seg): out[s:s + seg] = bp(n[max(0, s - 2000):s + seg], f[s] * 0.6, f[s] * 1.6)[-len(n[s:s + seg]):]
    return out * shape
def ting(f=2400, d=0.8):
    tt = t_(d); return (np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(2 * np.pi * f * 2.76 * tt)) * np.exp(-tt * 5) * np.minimum(1, tt / 0.001)
def sparkle(d=0.6, n=7):
    out = np.zeros(int(d * SR) + SR)
    for i in range(n): place(out, ting(2600 + 1500 * rng.random(), 0.4) * (0.6 + 0.4 * rng.random()), i * d / n)
    return out
def step(heel=True):
    tt = t_(0.12); n = rng.standard_normal(len(tt))
    return bp(n, 800, 5000) * np.exp(-tt * 70) + (0.6 * np.sin(2 * np.pi * 180 * tt) * np.exp(-tt * 50) if heel else 0)
def thump(f=70, d=0.35):
    tt = t_(d); return np.sin(2 * np.pi * f * tt * (1 + np.exp(-tt * 25))) * np.exp(-tt * 10) + bp(rng.standard_normal(len(tt)), 200, 1500) * np.exp(-tt * 40) * 0.5
def tick():
    tt = t_(0.03); return bp(rng.standard_normal(len(tt)), 2000, 8000) * np.exp(-tt * 300)
def beep(f=1800, d=0.09):
    tt = t_(d); return np.sin(2 * np.pi * f * tt) * np.minimum(1, tt / 0.003) * np.minimum(1, (d - tt) / 0.01)
def pop():
    tt = t_(0.12); f = 400 + 1200 * np.exp(-tt * 60)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 30)
def clink():
    tt = t_(0.4); return (np.sin(2 * np.pi * 3100 * tt) + 0.6 * np.sin(2 * np.pi * 4700 * tt)) * np.exp(-tt * 18)
def flap():  # cardboard lid flip
    tt = t_(0.25); out = bp(rng.standard_normal(len(tt)), 300, 2500) * np.exp(-tt * 18); th = thump(110, 0.2); out[:len(th)] += 0.6 * th; return out
def harp(up=True):
    out = np.zeros(int(1.0 * SR)); ms = [62, 65, 69, 72, 74, 77, 81, 84]
    for i, m in enumerate(ms if up else ms[::-1]): place(out, ting(midi(m), 0.6) * 0.5, i * 0.05)
    return out
def scratch():
    tt = t_(0.5); n = rng.standard_normal(len(tt)); f = 600 + 500 * np.sin(2 * np.pi * 7 * tt)
    out = np.zeros_like(n); seg = 480
    for s in range(0, len(n), seg): out[s:s + seg] = bp(n[max(0, s - 2000):s + seg], f[s] * 0.7, f[s] * 2.2)[-len(n[s:s + seg]):]
    return out * np.exp(-tt * 3)
def siren(d):
    tt = t_(d); f = np.where((tt * 2.2) % 1 < 0.5, 880, 660)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.7 + 0.3 * np.sin(2 * np.pi * 2 * np.cumsum(f) / SR)
def tap():
    tt = t_(0.04); return bp(rng.standard_normal(len(tt)), 1500, 6000) * np.exp(-tt * 200)
def ding():
    out = np.zeros(int(1.0 * SR)); place(out, ting(midi(84), 0.7), 0); place(out, ting(midi(88), 0.7), 0.1); return out

ONE = []  # (array, time)
BEDS = []
F = lambda f: f / 30
ONE.append((sparkle(1.2, 6), F(2)))
# footsteps (heel clicks) on the walk cycles: phase rate 0.92 c/s in shot 2, 0.95 in shot 4
for rate, a, b in [(0.92, 63, 168), (0.95, 238, 297)]:
    k = 0
    while True:
        t = k / (2 * rate); k += 1
        if t * 30 < a: continue
        if t * 30 > b: break
        ONE.append((step() * 0.6, t))
ONE.append((thump(90, 0.3), F(110))); ONE.append((pop(), F(111)))
for a, n in [(176, 5), (296, 5), (458, 5), (612, 10)]:
    for i in range(n): ONE.append((tick() * 0.8, F(a + i * 1.6)))
    ONE.append((beep(), F(a + n * 1.6 + 1)))
ONE.append((clink(), F(215)))
ONE.append((flap(), F(345))); ONE.append((sparkle(0.8, 8), F(347))); ONE.append((whoosh(0.35, True, 500, 5000) * 0.8, F(343)))
ONE.append((harp(True), F(531)))
ONE.append((whoosh(0.4, True), F(556))); ONE.append((thump(60, 0.4), F(562)))
ONE.append((whoosh(0.6, False, 300, 6000), F(606)))  # rewind into the flashback
ONE.append((whoosh(0.35, True, 600, 3000) * 0.7, F(630)))
ONE.append((tap(), F(669))); ONE.append((pop() * 0.7, F(673))); ONE.append((tap(), F(711))); ONE.append((whoosh(0.3, True, 800, 3000) * 0.6, F(714)))
ONE.append((ding(), F(754)))
ONE.append((whoosh(0.45, False, 400, 5000), F(783)))
ONE.append((thump(80, 0.35), F(801))); ONE.append((pop(), F(802)))
ONE.append((scratch(), F(827))); ONE.append((whoosh(0.3, True, 400, 4000), F(829)))
BEDS.append((siren(28.0 - F(841) + 0.9), F(841)))
ONE.append((thump(45, 0.6), F(899)))
# end card: whoosh, pop, sparkle shimmer
ONE.append((whoosh(0.4, True, 500, 6000), F(920))); ONE.append((pop(), F(925))); ONE.append((sparkle(0.9, 8), F(932)))

def write(path, x):
    x = np.clip(x, -1, 1); w = wave.open(path, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x * 32767).astype(np.int16).tobytes()); w.close()
os.makedirs('work', exist_ok=True)
m = music / (np.abs(music).max() + 1e-9) * 0.9
write('work/music.wav', m)
json.dump([[float(t)] for _, t in ONE], open('work/sfx_times.json', 'w'))
import pickle
pickle.dump([np.asarray(x, float) for x, _ in ONE], open('work/sfx_one.pkl', 'wb'))
pickle.dump([np.asarray(x, float) for x, _ in BEDS], open('work/sfx_beds.pkl', 'wb'))
json.dump([float(t) for _, t in BEDS], open('work/bed_times.json', 'w'))
print('music', len(m) / SR, 's; one-shots', len(ONE), 'beds', len(BEDS))
