# music stem from library segments: python3 music_lib.py '[["file.mp3", at, start, dur, fin, fout], ...]'
import subprocess, re, numpy as np, wave, os, json, sys
SR = 48000; N = int(round(int(os.environ["TOTAL_FRAMES"]) / 30 * SR)); L = '/home/claude/fitnibz-shorts/engine/music/'
def load(p):
    raw = subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(float)
def lufs(p):
    o = subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',p,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', o)[-1])
out = np.zeros(N)
for seg in json.loads(sys.argv[1]):
    file, at, start, dur, fin, fout = seg[:6]; gdb = seg[6] if len(seg) > 6 else 0
    x = load(L + file) * 10 ** ((-16 + gdb - lufs(L + file)) / 20)
    x = x[int(start * SR): int((start + dur) * SR)].copy(); n = len(x)
    fi = max(1, int(fin * SR)); x[:fi] *= np.linspace(0, 1, fi); fo = max(1, int(fout * SR)); x[n - fo:] *= np.linspace(1, 0, fo)
    i = int(at * SR); m = min(n, N - i); out[i:i + m] += x[:m]
w = wave.open('work/music.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((np.clip(out / max(1e-9, np.abs(out).max()) * 0.9, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
print('music.wav ok')
