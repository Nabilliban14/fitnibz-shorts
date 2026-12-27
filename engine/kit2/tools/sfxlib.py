# Original score + SFX for "Operation: Break Room Donuts". Writes stems work/music.wav, work/sfx_*.wav (48 kHz mono).
# Score: slinky heist jazz in D minor, 112 bpm swing (upright bass, brushes, snaps, vibraphone), lofi filter for the
# flashback, a bright resolve on "Mission complete", a record-scratch stop, a low "dun-dun" on "The boss",
# and a sparkle jingle under the end card.
import numpy as np, json, wave, os, pickle
SR = 48000
TOTAL = int(os.environ["TOTAL_FRAMES"]) / 30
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


def growl(d=0.7):
    tt = t_(d); f = 70 + 25 * np.sin(2 * np.pi * 6 * tt)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.6 + 0.4 * np.sin(2 * np.pi * 13 * tt)) * np.sin(np.pi * tt / d) + bp(rng.standard_normal(len(tt)), 80, 400) * 0.3 * np.sin(np.pi * tt / d)
def bell():
    out = np.zeros(int(1.5 * SR))
    for k in range(3): place(out, ting(1250, 1.2) * 0.9, k * 0.16); place(out, ting(1890, 0.9) * 0.4, k * 0.16)
    return out
def rattle(d=1.0):
    out = np.zeros(int(d * SR) + SR)
    for k in range(int(d * 9)): place(out, thump(140 + 40 * rng.random(), 0.12) * 0.6, k / 9); place(out, tick() * 0.6, k / 9)
    return out
# ---- recorded SFX library (Dec 26, ElevenLabs sound effects, Nabil: "generate some more useful audio"): engine/sfx/<name>-<take>.mp3,
# trimmed, mono 48 kHz, peaked at -3 dBFS. lib('crunch-bite') -> numpy array ready for ONE.append((lib('crunch-bite', 'b') * 0.5, F(300))).
# Names: see engine/sfx/README.md. Mix recorded and synthesized cues freely; recorded ones sound far more real for bites, cans, crowds.
import subprocess, glob
def _sfx_dir():
    for d in [os.environ.get('SFX_DIR', ''), 'sfx', os.path.join(os.path.dirname(__file__), '..', '..', 'sfx'), '/home/claude/fitnibz-shorts/engine/sfx']:
        if d and os.path.isdir(d): return d
    raise FileNotFoundError('engine/sfx not found: copy engine/sfx into the project as sfx/ or set SFX_DIR')
_lib_cache = {}
def lib(name, take='a', gain=1.0, maxdur=None):
    path = os.path.join(_sfx_dir(), f'{name}-{take}.mp3')
    if path not in _lib_cache:
        raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', path, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
        _lib_cache[path] = np.frombuffer(raw, np.int16).astype(float) / 32768
    x = _lib_cache[path] * gain
    if maxdur: n = int(maxdur * SR); x = x[:n] * np.minimum(1, np.linspace(30, 0, len(x[:n])))
    return x
def lib_names(): return sorted({os.path.basename(f).rsplit('-', 1)[0] for f in glob.glob(os.path.join(_sfx_dir(), '*.mp3'))})
ONE = []; BEDS = []
F = lambda f: f / 30
def save():
    os.makedirs('work', exist_ok=True)
    json.dump([[float(t)] for _, t in ONE], open('work/sfx_times.json', 'w'))
    pickle.dump([np.asarray(x, float) for x, _ in ONE], open('work/sfx_one.pkl', 'wb'))
    pickle.dump([np.asarray(x, float) for x, _ in BEDS], open('work/sfx_beds.pkl', 'wb'))
    json.dump([float(t) for _, t in BEDS], open('work/bed_times.json', 'w'))
    print('one-shots', len(ONE), 'beds', len(BEDS))
