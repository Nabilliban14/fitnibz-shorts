import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Laundry Night Cereal (Dec 30): dryer hum + tumble bed, cereal pours (rattly bag pours), spoon crunches + chew, dryer timer
# beeps, stamp thumps, phone taps + verdict ding, end card.
hum = lp_fast(rng.standard_normal(int(29.4 * SR)), 140, 2) * 0.5
tumble = np.zeros(int(29.4 * SR))
for k in range(int(29.4 * 1.4)): place(tumble, thump(90 + 30 * rng.random(), 0.2) * 0.35, k / 1.4 + 0.2 * rng.random())
BEDS.append((hum + tumble, 0.0))
for f in [121, 271, 321, 361, 438, 743, 801]: ONE.append((whoosh(0.3, True) * 0.4, F(f)))
for f in [6, 62, 124, 186, 230, 746]: ONE.append((pop() * 0.5, F(f)))
ONE.append((lib('bag-crinkle', 'a') * 0.35, F(62)))
ONE.append((rattle(0.8) * 0.35, F(84)))     # first pour
ONE.append((rattle(0.45) * 0.3, F(345)))    # second pour, last squares shaken out
for f in [274, 364]: ONE.append((beep(1900, 0.08) * 0.4, F(f))); ONE.append((beep(1900, 0.08) * 0.4, F(f + 5)))
for i, b in enumerate([146, 196, 240, 372, 750, 776]): ONE.append((lib('crunch-bite', 'abcd'[i % 4]) * 0.42, F(b + 6))); ONE.append((lib('chew', 'ab'[i % 2], 0.3, 0.6), F(b + 12)))
for f in [340, 404]: ONE.append((lib('stamp-thump', 'ab'[f % 2]) * 0.5, F(f)))
for f in [492, 528, 544, 564, 638]: ONE.append((tap(), F(f)))
ONE.append((lib('ui-pop', 'b') * 0.35, F(640)))
ONE.append((lib('ding-correct', 'a') * 0.4, F(700)))
ONE.append((lib('sparkle', 'a') * 0.25, F(850)))
N = 880
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
