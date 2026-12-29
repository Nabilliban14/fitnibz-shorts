import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# I Eat a Ton (Dec 30): cut whooshes, stamp pops, pen scribbles, salad crunches + chew, pad flips, phone taps, rice-cake pops, end card
def scribble(d):  # pen on paper: band-passed noise with quick stroke tremolo
    n = rng.standard_normal(int(d * SR)); x = bp(n, 1800, 6000); tt = t_(d)
    trem = 0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 4.3 * tt + 0.6 * np.sin(2 * np.pi * 1.1 * tt)))
    return 0.35 * x / (np.max(np.abs(x)) + 1e-9) * trem * env(len(tt) / SR, 0.02, d, 0.0, 0.05)[:len(tt)] if False else 0.35 * x / (np.max(np.abs(x)) + 1e-9) * trem
for f in [115, 169, 274, 327, 390, 453, 495, 801, 900, 944]: ONE.append((whoosh(0.3, True) * 0.45, F(f)))
for f in [4, 171, 276, 329]: ONE.append((pop() * 0.5, F(f)))
ONE.append((lib('boing', 'a') * 0.35, F(90)))
ONE.append((lib('ui-pop', 'a') * 0.4, F(233)))
for a, b in [(124, 166), (392, 402), (904, 940)]: ONE.append((scribble((b - a) / 30) * 0.5, F(a)))
for b in [284, 306, 338, 362]: ONE.append((lib('crunch-bite', 'abcd'[b % 4], 0.35, 0.5), F(b + 6))); ONE.append((lib('chew', 'ab'[b % 2], 0.3, 0.6), F(b + 12)))
for b in [214, 236, 256]: ONE.append((lib('crunch-bite', 'abcd'[b % 4], 0.35, 0.5), F(b + 6))); ONE.append((lib('chew', 'ab'[b % 2], 0.3, 0.6), F(b + 12)))
ONE.append((flap() * 0.6, F(420))); ONE.append((flap() * 0.6, F(955)))
ONE.append((lib('stamp-thump', 'a') * 0.5, F(462)))
ONE.append((lib('ui-pop', 'b') * 0.4, F(513)))
for f in [530, 594, 612, 636, 688]: ONE.append((tap(), F(f)))
ONE.append((lib('ding-correct', 'a') * 0.45, F(744)))
for i in range(10): ONE.append((pop() * 0.45, F(822 + i * 2.6)))
ONE.append((lib('sparkle', 'a') * 0.3, F(872)))
ONE.append((lib('stamp-thump', 'b') * 0.5, F(966)))
N = 996
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
