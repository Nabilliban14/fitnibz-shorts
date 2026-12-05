# Mix: voice unchanged; music at 50 % of the voice (-6 dB gated RMS); one-shots ~8 dB under the voice and >= 9 dB under
# it while it talks (levelled by the RMS of their loudest 300 ms); beds 22 dB under the voice. Then one linear gain +
# a peak limiter, looped until the AAC encode measures -14.5 +- 0.4 LUFS with true peak <= -1 dBFS.
import numpy as np, json, subprocess, wave, re, sys
import os
SR = 48000; TOTAL = int(os.environ["TOTAL_FRAMES"]) / 30; N = int(round(TOTAL * SR))
def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)
def fit(x): y = np.zeros(N); y[:min(N, len(x))] = x[:N]; return y
db = lambda r: 20 * np.log10(max(r, 1e-9))
voice = fit(load('voice/voice.mp3'))
blk = int(0.05 * SR)
vb = np.array([np.sqrt(np.mean(voice[i:i + blk] ** 2)) for i in range(0, N - blk, blk)])
gate = vb.max() * 10 ** (-30 / 20)
v_rms = np.sqrt(np.mean(vb[vb > gate] ** 2)); V = db(v_rms)
talking = lambda t: vb[min(len(vb) - 1, int(t / 0.05))] > gate or vb[min(len(vb) - 1, int(t / 0.05) + 2)] > gate

music = fit(load('work/music.wav'))
mb = np.array([np.sqrt(np.mean(music[i:i + blk] ** 2)) for i in range(0, int((TOTAL - 2.5) * SR) - blk, blk)])
m_rms = np.sqrt(np.mean(mb[mb > mb.max() * 10 ** (-30 / 20)] ** 2))
music *= 10 ** ((V - 6 - db(m_rms)) / 20)

sfx = np.zeros(N)
ones = __import__('pickle').load(open('work/sfx_one.pkl', 'rb')); times = [t[0] for t in json.load(open('work/sfx_times.json'))]
w3 = int(0.3 * SR)
for x, t in zip(ones, times):
    x = np.asarray(x, float)
    loud = max(np.sqrt(np.mean(x[i:i + w3] ** 2)) for i in range(0, max(1, len(x) - w3 + 1), 480)) if len(x) > w3 else np.sqrt(np.mean(x ** 2))
    tgt = V - 8
    if talking(t): tgt = min(tgt, V - 9.5)
    x = x * 10 ** ((tgt - db(loud)) / 20)
    i = int(t * SR); n = min(len(x), N - i)
    if n > 0: sfx[i:i + n] += x[:n]
beds = __import__('pickle').load(open('work/sfx_beds.pkl', 'rb')); btimes = json.load(open('work/bed_times.json'))
for x, t in zip(beds, btimes):
    x = np.asarray(x, float); x *= 10 ** ((V - 22 - db(np.sqrt(np.mean(x ** 2)))) / 20)
    i = int(t * SR); n = min(len(x), N - i); fade = np.minimum(1, np.arange(n) / (0.05 * SR)) * np.minimum(1, (n - np.arange(n)) / (0.2 * SR))
    sfx[i:i + n] += x[:n] * fade

def gated(x):
    b = np.array([np.sqrt(np.mean(x[i:i + blk] ** 2)) for i in range(0, N - blk, blk)])
    return db(np.sqrt(np.mean(b[b > gate] ** 2))) if (b > gate).any() else -99
print(f'voice {V:.1f} dB | music {gated(music) - V:+.1f} dB vs voice | sfx stem gated {gated(sfx) - V:+.1f} dB vs voice')
mix = voice + music + sfx
def wav(path, x):
    x = np.clip(x, -1, 1); w = wave.open(path, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.repeat(x[:, None], 2, 1) * 32767).astype(np.int16).tobytes()); w.close()
wav('work/mix_raw.wav', mix * 0.5)
def measure(path):
    o = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', o)[-1]); tp = float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', o)[-1]); return I, tp
gain = 0.0
for it in range(6):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'work/mix_raw.wav', '-af', f'volume={gain:.2f}dB,alimiter=limit=0.78:level=false:attack=2:release=60', '-ar', str(SR), 'work/mix.wav'])
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'work/mix.wav', '-c:a', 'aac', '-b:a', '192k', 'work/mix_test.m4a'])
    I, tp = measure('work/mix_test.m4a')
    print(f'iter {it}: gain {gain:+.2f} dB -> {I:.2f} LUFS, true peak {tp:.2f} dBFS')
    if abs(I + 14.5) <= 0.4 and tp <= -1.0: break
    gain += (-14.5 - I) if tp <= -1.0 or I < -14.9 else -0.5
