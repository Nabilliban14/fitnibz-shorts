import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Only Thing Not Growing (Jan 3): airy greenhouse bed with a few soft bird chirps; thermos lid twist ticks + pop, soup pours (gurgle),
# thermos set-down thunks, sips/slurps + gulps, cut whooshes, chip pops, watering-can sprinkle, counter ticks, tomato stretch,
# phone pop/taps/typing/notify/ding, end card.
N = 912
TOT = int(round((N + 54) / 30 * SR))
air = bp(rng.standard_normal(TOT), 400, 3000) * 0.08
BEDS.append((air, 0.0))
def chirp(f0=3200, f1=4200, d=0.09):
    t = t_(d); fr = np.linspace(f0, f1, len(t)); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(len(t), 0.005, d * 0.8) * 0.12
for s in [1.2, 1.35, 9.6, 14.2, 14.32, 21.5, 27.9, 28.02]: ONE.append((chirp(), s)); ONE.append((chirp(3600, 4600, 0.07), s + 0.11))
for f in [142, 219, 340, 393, 458, 528, 736, 810]: ONE.append((whoosh(0.3, True) * 0.35, F(f)))
def pour(d, thick=False):
    n = int(d * SR); x = bp(rng.standard_normal(n), 250 if thick else 400, 1800 if thick else 2600)
    am = 0.6 + 0.4 * np.sin(2 * np.pi * np.arange(n) / SR * (9 if thick else 14)) ** 2
    return x * am * env(n, 0.05, d * 0.9) * 0.35
def slurp(d=0.35):
    n = int(d * SR); x = bp(rng.standard_normal(n), 700, 4000); return x * np.linspace(0.3, 1, n) * env(n, 0.03, d * 0.9) * 0.3
def gulp(d=0.22):
    t = t_(d); fr = np.linspace(300, 120, len(t)); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(len(t), 0.01, d * 0.9) * 0.4
# shot 1: lid twist, lid off, pour, set down
for f in range(22, 56, 6): ONE.append((tick() * 0.4, F(f)))
ONE.append((pop() * 0.8, F(60)))
ONE.append((pour(1.4), F(82)))
ONE.append((thump(120, 0.2) * 0.35, F(131)))
# sips
for b in [152, 188]: ONE.append((slurp(), F(b + 4))); ONE.append((gulp(), F(b + 14)))
ONE.append((lib('ui-pop', 'a', 0.4), F(8))); ONE.append((lib('ui-pop', 'b', 0.4), F(146))); ONE.append((lib('ui-pop', 'a', 0.35), F(172)))
# aisle: footsteps + sprinkle
for f in range(226, 339, 13): ONE.append((step(f % 2 == 0) * 0.25, F(f)))
ONE.append((bp(rng.standard_normal(int(3.5 * SR)), 2500, 9000) * env(int(3.5 * SR), 0.2, 3.2) * 0.09, F(228)))
for f in [300, 316]: ONE.append((lib('clock-tick', 'a', 0.3, 0.4), F(f))); ONE.append((lib('ui-pop', 'ab'[f % 2], 0.35), F(f + 1)))
# last drop
ONE.append((slurp(0.25), F(345))); ONE.append((ting(2600, 0.5) * 0.35, F(372))); ONE.append((lib('ui-pop', 'b', 0.35), F(348)))
# 400 plants counter + sprinkle
ONE.append((bp(rng.standard_normal(int(2.1 * SR)), 2500, 9000) * env(int(2.1 * SR), 0.2, 1.9) * 0.06, F(395)))
for f in range(404, 440, 3): ONE.append((tick() * 0.22, F(f)))
ONE.append((lib('ui-pop', 'a', 0.4), F(404)))
# tomatoes stretch
ONE.append((lib('slide-whistle-up', 'a', 0.28, 1.2), F(466))); ONE.append((lib('ui-pop', 'b', 0.35), F(470))); ONE.append((lib('ui-pop', 'a', 0.35), F(492)))
# phone
ONE.append((lib('ui-pop', 'b', 0.4), F(536)))
for f in [552, 561, 603, 668]: ONE.append((tap(), F(f)))
ONE.append((lib('phone-typing', 'a', 0.35, 1.1), F(565)))
ONE.append((lib('phone-notify', 'a', 0.35, 0.8), F(632)))
ONE.append((lib('ui-pop', 'a', 0.4), F(672))); ONE.append((lib('ding-correct', 'a', 0.45), F(688))); ONE.append((sparkle(0.6, 6) * 0.35, F(690))); ONE.append((lib('ui-pop', 'b', 0.35), F(700)))
# next day: pour chunky, set down, sip
ONE.append((lib('ui-pop', 'a', 0.35), F(738))); ONE.append((lib('ui-pop', 'b', 0.35), F(742)))
ONE.append((pour(0.9, True), F(748)))
ONE.append((thump(120, 0.2) * 0.35, F(779)))
ONE.append((slurp(), F(788))); ONE.append((gulp(), F(798))); ONE.append((lib('ui-pop', 'a', 0.35), F(786)))
# finale
ONE.append((lib('ui-pop', 'b', 0.4), F(876))); ONE.append((sparkle(0.5, 5) * 0.3, F(885)))
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
