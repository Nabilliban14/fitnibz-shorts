import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Swim Lesson Pretzels (Dec 31): pool ambience bed, splashes, whistle, bag rustle + crunch + chew on every handful,
# serving-counter pops, car door thunk, stomach growl, phone taps + verdict ding, clock ticks, end card.
N = 1035
def splash(d=0.5, bright=1.0):  # water splash: filtered noise burst with a bubbly tail
    tt = t_(d); n = rng.standard_normal(len(tt))
    body = bp(n, 500, 6000 * bright) * np.exp(-tt * 9) * np.minimum(1, tt / 0.004)
    bub = np.zeros_like(tt)
    for k in range(6): place(bub, ting(500 + 900 * rng.random(), 0.12) * 0.25, 0.05 + 0.06 * k)
    return body + bub[:len(body)]
def door_thunk():
    tt = t_(0.35); return thump(85, 0.35)[:len(tt)] * 1.0 + bp(rng.standard_normal(len(tt)), 300, 2500) * np.exp(-tt * 35) * 0.6
# pool ambience bed: low washy noise with slow swell + distant splashes, gallery and pool shots only
def pool_bed(d):
    tt = t_(d); n = bp(rng.standard_normal(len(tt)), 200, 2500) * (0.7 + 0.3 * np.sin(2 * np.pi * tt / 3.1))
    for k in range(int(d * 1.2)): place(n, splash(0.4, 0.6) * 0.5, rng.random() * (d - 0.5))
    return n
for a, b in [(0, 492), (870, 1034)]: BEDS.append((pool_bed((b - a + 1) / 30), F(a)))
# shot changes
for f in [130, 230, 292, 355, 399, 493, 549, 870, 929, 1000]: ONE.append((whoosh(0.3, True) * 0.3, F(f)))
ONE.append((lib('stamp-thump', 'a'), F(15)))
ONE.append((lib('ref-whistle', 'a', 1.0, 0.6), F(24)))       # the instructor's whistle in the wide shot
# handfuls: rustle at the dip, crunch at the bite, chew after
for i, g in enumerate([60, 160, 326]):
    ONE.append((lib('bag-crinkle', 'ab'[i % 2], 1.0, 0.35), F(g - 5)))
    ONE.append((lib('crunch-bite', 'abcd'[i % 4]), F(g + 7))); ONE.append((lib('chew', 'ab'[i % 2], 1.0, 0.7), F(g + 13)))
for i, g in enumerate([400, 417, 434, 451]):  # the quick four-servings handfuls (at the mouth from g + 5)
    ONE.append((lib('bag-crinkle', 'ab'[i % 2], 1.0, 0.3), F(g - 4)))
    ONE.append((lib('crunch-bite', 'abcd'[i % 4]), F(g + 6)))
for f in [134, 190]: ONE.append((lib('ui-pop', 'a'), F(f)))       # serving card / protein line
for f in [251, 262, 274]: ONE.append((lib('clock-tick', 'a', 1.0, 0.3), F(f)))
ONE.append((lib('ui-pop', 'b'), F(252)))
ONE.append((pop(), F(294)))                                       # speech bubble
for f in [405, 422, 439, 456]: ONE.append((lib('ui-pop', 'ab'[f % 2]), F(f)))  # serving counter, on each handful
ONE.append((lib('stamp-thump', 'b'), F(461)))
for k in range(4): ONE.append((splash(0.35, 0.8) * 0.6, F(358 + k * 10)))     # kickboard kicks
# parking lot
ONE.append((door_thunk(), F(506)))
ONE.append((lib('stomach-growl', 'a'), F(510)))
ONE.append((lib('stamp-thump', 'a'), F(511)))
# phone
ONE.append((whoosh(0.35, True, 400, 5000) * 0.4, F(553)))
ONE.append((lib('phone-typing', 'a', 1.0, 0.8), F(566)))
for f in [562, 598, 634, 652, 670, 716]: ONE.append((tap(), F(f)))
ONE.append((lib('ding-correct', 'a'), F(770)))
# next lesson
ONE.append((lib('bag-crinkle', 'b', 1.0, 0.35), F(880))); ONE.append((lib('crunch-bite', 'c'), F(893))); ONE.append((lib('chew', 'b', 1.0, 0.6), F(899)))
for k in range(8): ONE.append((lib('clock-tick', 'b', 1.0, 0.25), F(886 + k * 5)))
ONE.append((lib('stamp-thump', 'b'), F(893)))
# the attempt: flail splashes, then the instructor's shrug
for k in range(7): ONE.append((splash(0.4, 1.0), F(946 + k * 6)))
ONE.append((lib('boing', 'a', 1.0, 0.6), F(969)))
ONE.append((lib('ui-pop', 'a'), F(1003)))
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
