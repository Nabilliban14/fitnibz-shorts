import sys, math; sys.path.insert(0, 'tools')
from sfxlib import *
# Pickleball Milk (Jan 2): paddle pocks on every rally contact, ball bounces, chip/card pops, tiny-straw slurps, bottle sips,
# flex boing, phone taps/typing/ding, stamp, the winner whooshing past, a deflated slide on the miss, a crowd-ish clap for Doris, end card.
N = 949
def pock():
    x = bp(rng.standard_normal(int(0.07 * SR)), 700, 3200) * np.exp(-np.linspace(0, 9, int(0.07 * SR)))
    t = t_(0.07); return 0.6 * x + 0.5 * np.sin(2 * np.pi * 1150 * t) * np.exp(-t * 60)
def slurp(d=0.6):
    n = int(d * SR); x = bp(rng.standard_normal(n), 900, 3000); t = t_(d)
    am = 0.5 + 0.5 * np.sin(2 * np.pi * 14 * t) ** 2; e = np.sin(np.linspace(0, np.pi, n)) ** 0.6
    return x * am * e * 0.5
for f in [10, 50, 90, 130, 842, 862]: ONE.append((pock() * 0.55, F(f)))
for f in [30, 70, 110, 852]: ONE.append((thump(260, 0.06) * 0.25, F(f)))   # bounces
for f in [141, 314, 421, 740, 838, 898]: ONE.append((whoosh(0.3, True) * 0.3, F(f)))
for f in [17, 78, 168, 231, 384, 912]: ONE.append((lib('ui-pop', 'ab'[f % 2], 0.4), F(f)))
ONE.append((lib('ui-pop', 'b', 0.45), F(274)))
for s0, d in [(178, 0.55), (258, 0.55), (322, 1.0)]: ONE.append((slurp(d) * 0.55, F(s0 + 6)))
for s0 in [756, 800]: ONE.append((slurp(0.35) * 0.35, F(s0 + 6)))
ONE.append((lib('boing', 'a', 0.3, 0.7), F(374)))
ONE.append((lib('phone-typing', 'a', 0.35, 0.6), F(447)))
for f in [442, 476, 490, 510, 528, 550, 590]: ONE.append((tap(), F(f)))
ONE.append((lib('ding-correct', 'a', 0.45), F(650))); ONE.append((sparkle(0.6, 6) * 0.4, F(652)))
ONE.append((lib('stamp-thump', 'a', 0.5), F(782)))
ONE.append((whoosh(0.35, False, 800, 6000) * 0.5, F(866)))
ONE.append((thump(260, 0.06) * 0.3, F(876)))
ONE.append((lib('applause', 'a', 0.25, 1.6), F(902)))
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
