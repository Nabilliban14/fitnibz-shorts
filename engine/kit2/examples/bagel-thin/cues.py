import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Bagel Thin (Dec 31): cut whooshes, chip pops, bagel bites + chews, bag crinkles, skate scrapes (synth band-passed ice hiss),
# stick clacks on the ice, coach whistle, fuel-light beeps, phone pops/taps/typing + ding, a soft sit-down thump, empty-rink room tone.
def scrape(d=0.32, lo=2500, hi=9000):  # blade on ice: bright noise swell that fades
    n = int(d * SR); x = bp(rng.standard_normal(n), lo, hi); e = np.minimum(1, np.arange(n) / (0.06 * SR)) * np.exp(-np.arange(n) / (0.16 * SR)); return x * e
def clack():  # stick tapping the ice: short wooden knock
    n = int(0.12 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 520 * t) + 0.6 * bp(rng.standard_normal(n), 800, 4000)) * np.exp(-t / 0.018)
for f in [135, 289, 360, 402, 494, 566, 878, 970]: ONE.append((whoosh(0.3, True) * 0.5, F(f)))
for f in [6, 100, 140, 204, 326, 407, 452, 534, 880, 913, 1000]: ONE.append((pop() * 0.5, F(f)))
for i, f in enumerate([24, 82, 160, 236, 882]): ONE.append((lib('crunch-bite', 'abcd'[i % 4]) * 0.25, F(f + 5)))
for i, f in enumerate([34, 92, 170, 246, 892]): ONE.append((lib('chew', 'ab'[i % 2], 0.25, 0.6), F(f)))
ONE.append((lib('bag-crinkle', 'a', 1.0, 0.9), F(290))); ONE.append((lib('bag-crinkle', 'b', 1.0, 0.6), F(361)))
ONE.append((lib('ref-whistle', 'a', 1.0, 1.1), F(404)))
for i, f in enumerate(range(410, 492, 14)): ONE.append((scrape(0.3 + 0.05 * (i % 2)), F(f)))
for f in [418, 446, 478]: ONE.append((clack(), F(f)))
for f in range(500, 562, 20): ONE.append((scrape(0.25, 3000, 9000) * 0.6, F(f)))
ONE.append((clack(), F(497)))  # stick planted on the ice as he stops
for f in [514, 522, 530]: ONE.append((beep(880, 0.08), F(f)))
ONE.append((lib('ui-pop', 'a') * 0.4, F(577)))
for f in [602, 655, 676, 696, 705, 750]: ONE.append((tap(), F(f)))
ONE.append((lib('phone-typing', 'a', 1.0, 0.5), F(708)))
ONE.append((lib('ui-pop', 'b') * 0.4, F(754)))
ONE.append((lib('ding-correct', 'a') * 0.45, F(800)))
ONE.append((sparkle(0.6, 6) * 0.5, F(915)))
for f in [976, 990, 1002]: ONE.append((scrape(0.4, 2000, 7000), F(f)))
ONE.append((thump(80, 0.35), F(1020))); ONE.append((lib('boing', 'a', 1.0, 0.6), F(1021)))
for f in [985, 1040]: ONE.append((scrape(0.5, 2500, 8000) * 0.7, F(f)))
N = 1069
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
# empty rink room tone: low rumble + faint hiss, whole video (beds sit 22 dB under the voice)
BEDS.append((lp_fast(rng.standard_normal(int(36 * SR)), 300) + 0.15 * bp(rng.standard_normal(int(36 * SR)), 2000, 6000), 0.0))
save()
