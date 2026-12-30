import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Taco Truck (Dec 31): lot murmur bed on the exterior shots, griddle sizzle bed in the kitchen (synth: no recorded sizzle in
# engine/sfx), chip/stamp pops, taco bites + chews (recorded), the pack lift crinkle, phone taps + typing + verdict ding,
# paper wrap (recorded crinkle), burrito bites, crowd gasp when the line points, stamps on NOT ON THE MENU / YET, end card.
N = 1060
def sizzle(d):
    n = int(d * SR); x = rng.standard_normal(n); x = bp(x, 2500, 9000) * 0.25
    pops = np.zeros(n); idx = rng.integers(0, n - 400, int(d * 55))
    for i in idx: pops[i:i + 300] += rng.standard_normal(300) * np.exp(-np.arange(300) / 40) * rng.uniform(0.3, 1.0)
    return x + bp(pops, 1500, 10000) * 0.6
# beds: lot murmur (exterior shots), sizzle (kitchen shots)
for a, b in [(0, 100), (161, 419), (873, 1059)]: BEDS.append((np.tile(lib('store-ambience', 'a'), 4)[: int((b - a + 1) / 30 * SR)], F(a)))
for a, b in [(101, 160), (788, 872)]: BEDS.append((sizzle((b - a + 1) / 30) * 1.6, F(a)))
for a, b in [(101, 160), (788, 872)]: ONE.append((sizzle(0.6) * 0.5, F(a + 2)))
# shot cuts
for f in [101, 161, 311, 350, 420, 501, 788, 873, 947, 997]: ONE.append((whoosh(0.3, True) * 0.3, F(f)))
# chips / callouts / stamps
for f in [17, 104, 218, 264, 314, 352, 424, 815, 822]: ONE.append((lib('ui-pop', 'ab'[f % 2], 0.45, 0.4), F(f)))
ONE.append((lib('stamp-thump', 'a') * 0.5, F(399)))
ONE.append((lib('stamp-thump', 'b') * 0.5, F(1001))); ONE.append((lib('stamp-thump', 'a') * 0.6, F(1039))); ONE.append((lib('rimshot', 'a', 0.5, 1.2), F(1043)))
# handover (shot 1): paper crinkle as the taco changes hands
ONE.append((lib('bag-crinkle', 'a', 0.3, 0.4), F(42)))
# spatula scrapes (shot 2) + chicken slide (shot 8)
for f in [108, 120, 132, 144, 156]: ONE.append((bp(rng.standard_normal(int(0.12 * SR)), 1800, 6000) * 0.3, F(f)))
ONE.append((bp(rng.standard_normal(int(0.5 * SR)), 1500, 5000) * 0.3, F(796)))
# taco: grab, bites, chews
ONE.append((lib('bag-crinkle', 'b', 0.25, 0.3), F(176)))
for i, b in enumerate([196, 238, 280]): ONE.append((lib('crunch-bite', 'abc'[i], 0.5, 0.5), F(b + 6))); ONE.append((lib('chew', 'ab'[i % 2], 0.35, 0.6), F(b + 12)))
# pack lift
ONE.append((lib('bag-crinkle', 'a', 0.4, 0.5), F(318)))
# tower pats
for f in [445, 465]: ONE.append((thump(140, 0.15) * 0.4, F(f)))
# phone: pop in, typing, taps, verdict
ONE.append((pop() * 0.4, F(504))); ONE.append((lib('phone-typing', 'a', 0.4, 0.8), F(514)))
for f in [512, 556, 592, 608, 622, 690]: ONE.append((tap(), F(f)))
ONE.append((lib('ding-correct', 'a', 0.5, 0.8), F(738))); ONE.append((whoosh(0.35, False) * 0.25, F(775)))
# fold + paper wrap
ONE.append((lib('bag-crinkle', 'b', 0.3, 0.5), F(840))); ONE.append((lib('bag-crinkle', 'a', 0.5, 0.7), F(858)))
# burrito bites
for i, b in enumerate([886, 918]): ONE.append((lib('crunch-bite', 'cd'[i], 0.45, 0.5), F(b + 7))); ONE.append((lib('chew', 'ab'[i], 0.4, 0.7), F(b + 13)))
# the whole line wants one
ONE.append((lib('crowd-gasp', 'a', 0.6, 1.5), F(951)))
# end card
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
