import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Pier Bread (Jan 2): gentle surf bed under everything, a reel click in the opening, cut whooshes, chip/card pops, sandwich bites + chews,
# a crumb-brush rustle, the seagull's gulp (squawk chirps + a down-sweep gulp + a little boing), phone taps/typing/pop/ding, pills,
# a sad little "still no fish", the KEEPER stamp, end card.
N = 983
TOT = int(round((N + 54) / 30 * SR))
sea = bp(rng.standard_normal(TOT), 150, 1400); sw = 0.55 + 0.45 * np.sin(2 * np.pi * np.arange(TOT) / SR / 5.5) ** 2
BEDS.append((sea * sw * 0.18, 0.0))
for f in range(10, 120, 9): ONE.append((tick() * 0.25, F(f)))                              # reel clicks while he fishes
for f in [146, 339, 393, 481, 811, 871]: ONE.append((whoosh(0.3, True) * 0.35, F(f)))      # cuts
for f in [6, 96, 152, 229, 291, 359, 876]: ONE.append((lib('ui-pop', 'ab'[f % 2], 0.4), F(f)))
def bite(b, g=0.22):
    ONE.append((lib('crunch-bite', 'abcd'[b % 4], g, 0.3), F(b + 5)))
    ONE.append((lib('chew', 'ab'[b % 2], 0.28, 0.6), F(b + 10)))
for b in [168, 212, 252, 296, 342, 824, 850]: bite(b)
ONE.append((bp(rng.standard_normal(int(0.6 * SR)), 2000, 7000) * env(int(0.6 * SR), 0.02, 0.5) * 0.12, F(364)))   # brushing crumbs
# seagull: two squawk chirps, head up, gulp (down-sweep), bulge boing
def squawk(d=0.22, f0=1500, f1=900):
    t = t_(d); fr = np.linspace(f0, f1, len(t)); ph = 2 * np.pi * np.cumsum(fr) / SR
    return (np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.3 * np.sign(np.sin(3 * ph))) * env(len(t), 0.01, d * 0.8) * 0.18
ONE.append((squawk(), F(402))); ONE.append((squawk(0.18, 1700, 1100), F(410)))
def gulp(d=0.3):
    t = t_(d); fr = np.linspace(320, 110, len(t)); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(len(t), 0.01, d * 0.9) * 0.5
ONE.append((gulp(), F(447))); ONE.append((gulp(0.25), F(456)))
ONE.append((lib('boing', 'b', 0.25, 0.6), F(462)))
# phone
ONE.append((lib('ui-pop', 'b', 0.4), F(492)))
ONE.append((lib('phone-typing', 'a', 0.35, 0.5), F(505)))
for f in [503, 528, 542, 568, 584, 601]: ONE.append((tap(), F(f)))
ONE.append((lib('ui-pop', 'a', 0.4), F(606)))
ONE.append((lib('ding-correct', 'a', 0.45), F(744))); ONE.append((sparkle(0.6, 6) * 0.4, F(746)))
ONE.append((lib('ui-pop', 'b', 0.35), F(772)))
for f in [818, 832, 842]: ONE.append((lib('ui-pop', 'ab'[f % 2], 0.35), F(f)))
ONE.append((thump(90, 0.3) * 0.3, F(888)))                                  # shrug thud
ONE.append((lib('slide-whistle-up', 'a', 0.3, 0.9), F(918)))               # sandwich raised like a trophy
ONE.append((lib('stamp-thump', 'a', 0.5), F(960))); ONE.append((sparkle(0.6, 6) * 0.35, F(962)))
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
