# Build work/music.wav from library tracks: each segment loudness-matched (-16 LUFS), cut to its span, faded.
import subprocess, re, numpy as np, wave
SR = 48000; N = int(round(974 / 30 * SR)); L = __import__('os').environ.get('MUSIC_DIR', '/home/claude/fitnibz-shorts/engine/music') + '/'
def load(p):
    raw = subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(float)
def lufs(p):
    o = subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',p,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', o)[-1])
out = np.zeros(N)
def seg(file, at, start, dur, fin=0.05, fout=0.4):
    x = load(L + file) * 10 ** ((-16 - lufs(L + file)) / 20)
    x = x[int(start * SR): int((start + dur) * SR)].copy(); n = len(x)
    x[: int(fin * SR)] *= np.linspace(0, 1, int(fin * SR)); fo = int(fout * SR); x[n - fo:] *= np.linspace(1, 0, fo)
    i = int(at * SR); m = min(n, N - i); out[i:i + m] += x[:m]
seg('heist_sneak-and-sting.mp3', 0.0, 0.0, 20.75, 0.02, 0.6)        # hook -> "came prepared"
seg('flashback_memory-haze.mp3', 20.25, 0.0, 6.05, 0.5, 0.25)       # "Last night..." flashback
seg('sting_triumphant-tiny-fanfare-a.mp3', 26.2, 0.0, 1.35, 0.01, 0.05)  # "Mission complete" -> cut by the record scratch
seg('cute-lofi_pocketful-of-sugar.mp3', 30.72, 0.0, 1.75, 0.08, 0.45)   # end card
w = wave.open('work/music.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((np.clip(out / max(1e-9, np.abs(out).max()) * 0.9, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
print('music.wav ok')
