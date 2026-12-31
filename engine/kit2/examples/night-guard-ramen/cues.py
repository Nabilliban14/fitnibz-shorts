import sys, math; sys.path.insert(0, 'tools')
from sfxlib import *
# Night Guard Ramen (Jan 1): footsteps on the gallery floor + a flashlight click, kettle lift/set-down clinks and pours,
# noodle slurps + chews, clock tick at midnight, stomach growl, painting sparkle, phone taps/pops/ding, stamp, end card.
N = 884
def pour(d):  # water from a kettle into a cup: band-passed noise, rising pitch as it fills
    n = rng.standard_normal(int(d * SR)); k = np.arange(len(n)) / len(n)
    x = bp(n, 500, 2600) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * k * d) ** 2)
    a = np.minimum(1, k / 0.08) * np.minimum(1, (1 - k) / 0.12); return x * a * 0.8
def slurp(d=0.45):
    n = rng.standard_normal(int(d * SR)); k = np.arange(len(n)) / len(n)
    out = np.zeros_like(n); seg = 600
    for s in range(0, len(n), seg): f = 500 + 1800 * k[s]; out[s:s + seg] = bp(n[max(0, s - 2000):s + seg], f * 0.7, f * 1.4)[-len(n[s:s + seg]):]
    return out * np.sin(np.pi * k) ** 1.5
ONE.append((lib('footsteps-tile', 'a', 0.22, 3.7), F(0)))
ONE.append((tick() * 0.5, F(3)))                                             # flashlight on
for f in [113, 199, 297, 401, 687, 753, 805]: ONE.append((whoosh(0.3, True) * 0.35, F(f)))
for f in [6, 116, 300, 201]: ONE.append((lib('ui-pop', 'ab'[f % 2], 0.4), F(f)))
ONE.append((lib('ui-pop', 'b', 0.4), F(245)))
# kettle (S2): lift clink, pour, set down
ONE.append((clink() * 0.3, F(131))); ONE.append((pour(1.35), F(142))); ONE.append((clink() * 0.35, F(186)))
# bites S3
for b in [216, 242, 268]:
    ONE.append((slurp() * 0.55, F(b))); ONE.append((lib('chew', 'ab'[b % 2], 0.25, 0.6), F(b + 12)))
# midnight
ONE.append((lib('clock-tick', 'a', 0.3, 1.4), F(301)))
ONE.append((lib('stomach-growl', 'a', 0.55, 1.4), F(338)))
ONE.append((sparkle(0.8, 8) * 0.45, F(372)))
# phone
ONE.append((lib('ui-pop', 'a', 0.4), F(407)))
ONE.append((lib('phone-typing', 'a', 0.35, 0.6), F(421)))
for f in [416, 450, 472, 491, 506, 522, 556]: ONE.append((tap(), F(f)))
ONE.append((lib('ui-pop', 'b', 0.4), F(560)))
ONE.append((lib('ding-correct', 'a', 0.45), F(590))); ONE.append((sparkle(0.6, 6) * 0.4, F(592)))
# S6: same kettle, new bowl, slurp
ONE.append((clink() * 0.3, F(690))); ONE.append((pour(0.75), F(697))); ONE.append((clink() * 0.35, F(718)))
ONE.append((lib('ui-pop', 'a', 0.35), F(692))); ONE.append((lib('ui-pop', 'b', 0.35), F(735)))
ONE.append((slurp(0.55) * 0.6, F(733))); ONE.append((lib('chew', 'a', 0.25, 0.6), F(745)))
# S7
ONE.append((lib('stamp-thump', 'a', 0.5), F(757))); ONE.append((lib('ui-pop', 'a', 0.35), F(765))); ONE.append((lib('ui-pop', 'b', 0.35), F(772)))
for b in [762, 790]: ONE.append((slurp() * 0.5, F(b))); ONE.append((lib('chew', 'ab'[b % 2], 0.22, 0.5), F(b + 12)))
# S8: footsteps, a quick whoosh on the look back
ONE.append((lib('footsteps-tile', 'b', 0.22, 2.6), F(805)))
ONE.append((whoosh(0.25, False, 400, 2500) * 0.3, F(860)))
# end card
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
