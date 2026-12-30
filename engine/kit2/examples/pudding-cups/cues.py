import sys; sys.path.insert(0, 'tools')
from sfxlib import *
N = 1023
# spoon scrape on the pudding (filtered noise, short) + soft clink as the spoon touches the cup
def scrape(d=0.22):
    n = int(d * SR); x = np.random.RandomState(int(d * 1000)).randn(n); x = bp(x, 1800, 5200) * env(n, 0.01, d * 0.7, 0.2, 0.05)
    return x * (0.6 + 0.4 * np.sin(np.linspace(0, 9, n)))
# lid peel: a short foil rip (filtered noise sweep) + a little crinkle
def peel(d=0.45):
    n = int(d * SR); x = np.random.RandomState(7).randn(n); x = bp(x, 2500, 9000) * np.linspace(0.2, 1, n) * env(n, 0.02, d * 0.9, 0.0, 0.03)
    return x
# (no lid peel on screen any more)
# stamps / cards / callouts
for f in [6, 146, 228, 282, 320, 366, 428, 852]: ONE.append((lib('ui-pop', 'ab'[f % 2], 0.45, 0.4), F(f)))
ONE.append((lib('stamp-thump', 'a', 0.6, 0.6), F(446))); ONE.append((lib('stamp-thump', 'b', 0.6, 0.6), F(468)))
# kids' spoon bites (shots 1-2): scrape at the dip, chew after
KB = [[24, 62, 96, 150], [36, 74, 110, 170], [14, 50, 124, 186], [44, 80, 138, 200], [104, 160]]
vis = {0: [0, 1, 2, 3], 1: [2, 3, 4]}
for i, B in enumerate(KB):
    for b in B:
        shot = 0 if b < 86 else 1
        if i not in vis[shot]: continue
        ONE.append((scrape() * 0.5, F(b - 6))); ONE.append((lib('chew', 'ab'[(b // 7) % 2], 0.25, 0.5), F(b + 10)))
# Paula's bites (kid cups, then her Winky cup)
for k, b in enumerate([288, 304, 328, 344, 800, 832]):
    ONE.append((scrape(), F(b - 7))); ONE.append((clink() * 0.5, F(b - 3))); ONE.append((lib('chew', 'ab'[k % 2], 0.4, 0.7), F(b + 11)))
# cuts
for f in [86, 217, 278, 318, 363, 425, 507, 782, 894]: ONE.append((whoosh(0.3, True), F(f)))
# shock at the math, boing on the shock jolt
ONE.append((lib('boing', 'a', 0.5, 0.6), F(467)))
# phone: slides in, taps, typing, verdict ding
ONE.append((lib('phone-notify', 'a', 0.4, 0.6), F(512)))
ONE.append((lib('phone-typing', 'a', 0.35, 0.6), F(524)))
for f in [520, 548, 598, 612, 630, 664]: ONE.append((tap(), F(f)))
ONE.append((lib('ding-correct', 'a', 0.5, 0.8), F(704)))
ONE.append((sparkle(0.6, 7), F(856)))
# last shot: clock tick under "eleven inches", tries to get up (slide whistle up), sinks back (boing)
ONE.append((lib('clock-tick', 'a', 0.3, 1.2), F(926)))
ONE.append((lib('slide-whistle-up', 'a', 0.5, 0.5), F(990))); ONE.append((lib('boing', 'b', 0.5, 0.6), F(1006)))
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
