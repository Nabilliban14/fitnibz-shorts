import sys; sys.path.insert(0, 'tools')
from sfxlib import *
import numpy as np
R = np.random.default_rng(7)
def noise(d): return R.standard_normal(int(d * SR))
def crunch():  # chip crunch: 3 quick crackly bursts
    out = np.zeros(int(0.35 * SR))
    for k, t in enumerate([0, 0.07, 0.16]):
        n = bp(noise(0.06), 1500, 7000) * env(int(0.06 * SR), 0.001, 0.05); place(out, n * (0.9 - 0.2 * k), t)
    return out * 0.8
def spray(d=1.4):  # hose: hissy band-passed noise with a soft attack/decay
    n = bp(noise(d), 900, 6000); e = np.minimum(1, t_(d) / 0.08) * np.minimum(1, (d - t_(d)) / 0.3); return n * e * 0.45
def sizzle(d=0.9):
    n = hp(noise(d), 3000) * (0.6 + 0.4 * (R.random(int(d * SR)) > 0.97)); e = np.exp(-t_(d) * 3); return n * e * 0.4
def crackle(d=0.5):  # radio crackle
    n = bp(noise(d), 600, 3500) * (R.random(int(d * SR)) > 0.6); return n * np.minimum(1, (d - t_(d)) / 0.1) * 0.35
def boing():  # tiny "hup"
    tt = t_(0.32); f = 500 + 900 * np.exp(-tt * 9) + 120 * np.sin(tt * 60); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 7) * 0.5
for f in [88, 142, 229, 372, 500, 522, 749, 782, 837]: ONE.append((whoosh(0.3, True) * 0.6, F(f)))
for b in [10, 46, 98, 124, 200]: ONE.append((crunch(), F(b + 9)))
ONE.append((thump(70, 0.3) * 0.8, F(146)))                       # recliner clunk
ONE.append((thump(60, 0.3) * 0.5, F(174)))
ONE.append((bell() * 0.6, F(240)))   # station alarm bell (short)
ONE.append((crackle(0.6), F(264))); ONE.append((crackle(0.4), F(360)))
for a, d in [(378, 1.7), (440, 0.65), (468, 0.85)]: ONE.append((spray(d), F(a))); ONE.append((sizzle(0.8), F(a + 10)))
ONE.append((pop() * 0.5, F(437))); ONE.append((pop() * 0.5, F(464)))
ONE.append((flap() * 0.4, F(510)))                                # phone picked up
for f in [546, 566, 588, 608, 642]: ONE.append((tap(), F(f)))
ONE.append((ding() * 0.8, F(700)))
ONE.append((thump(80, 0.25) * 0.6, F(758)))                       # recliner returns upright
ONE.append((ting(2200, 0.6) * 0.4, F(786)))                       # all clear
ONE.append((boing(), F(860))); ONE.append((boing(), F(874))); ONE.append((pop() * 0.5, F(892)))
ONE.append((rattle(0.25) * 0.3, F(900)))                          # hand in the bag
ONE.append((pop() * 0.4, F(942)))
ONE.append((sparkle(0.6, 6) * 0.5, F(1000)))
N = 1040
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
