import sys; sys.path.insert(0, 'tools')
from sfxlib import *
import numpy as np
def rumble(d=1.0):
    t = t_(d); x = np.random.default_rng(3).standard_normal(len(t)); return lp_fast(x, 120, 2) * env(len(t), 0.05, d * 0.7, 0, 0.3) * 3.0
def crackle(d=0.5):
    t = t_(d); x = np.random.default_rng(5).standard_normal(len(t)) * (np.random.default_rng(6).random(len(t)) > 0.97); return bp(x, 800, 6000) * env(len(t), 0.01, d, 0, 0.1)
def fwoom(d=0.8):
    t = t_(d); x = np.random.default_rng(7).standard_normal(len(t)); return bp(x, 150, 1800) * env(len(t), 0.08, d * 0.8, 0, 0.2) * 1.4
for f in [59, 179, 244, 411, 509, 796, 853, 926]: ONE.append((whoosh(0.35, True), F(f)))
ONE.append((harp(True) * 0.5, F(2)))                          # Olympus reveal
ONE.append((pop() * 0.6, F(6))); ONE.append((pop() * 0.5, F(142))); ONE.append((pop() * 0.5, F(190)))
ONE.append((pop() * 0.6, F(252)))
for b in [282, 326, 368]: ONE.append((scratch() * 0.35, F(b - 10))); ONE.append((pop() * 0.4, F(b + 6))); ONE.append((clink() * 0.15, F(b + 6)))   # rustle in the bag, crunch
ONE.append((pop() * 0.5, F(302)))
for i in range(6): ONE.append((step(i % 2 == 0) * 0.5, F(413 + i * 9)))   # Hera's steps
ONE.append((pop() * 0.5, F(432))); ONE.append((tap() * 0.6, F(470)))
for f in [536, 590, 668, 752]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(688))); ONE.append((ting(1600, 0.5) * 0.5, F(704)))
ONE.append((thump(55, 0.5), F(815))); ONE.append((rumble(1.2) * 0.6, F(814)))
ONE.append((pop() * 0.5, F(864)))
ONE.append((rumble(0.8) * 0.5, F(1004))); ONE.append((thump(60, 0.4), F(1008))); ONE.append((fwoom(1.0), F(1010))); ONE.append((crackle(1.6) * 0.6, F(1014)))
ONE.append((sparkle(0.8, 7), F(1022)))
ONE.append((whoosh(0.3, True, 600, 5000) * 0.7, F(942))); ONE.append((thump(90, 0.25) * 0.7, F(954))); ONE.append((clink() * 0.3, F(954)))
N = 1069
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
