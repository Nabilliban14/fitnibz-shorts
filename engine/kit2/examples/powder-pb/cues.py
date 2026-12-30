import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# His Peanut Butter Is a Powder (Dec 30): cut whooshes, chip pops, callout pops, jar powder shake, street footsteps, parcel thumps,
# soft bread bites + chews, phone taps + ding, 3x sparkle, HEAVIER thump + boing, end card.
for f in [105, 210, 267, 401, 786, 839]: ONE.append((whoosh(0.3, True) * 0.45, F(f)))
for f in [6, 222, 270, 790]: ONE.append((pop() * 0.5, F(f)))
for f in [62, 136]: ONE.append((lib('ui-pop', 'ab'[f % 2]) * 0.4, F(f)))
ONE.append((lib('stamp-thump', 'a') * 0.45, F(166)))
ONE.append((rattle(1.05) * 0.35, F(150)))            # powder in the jar
ONE.append((lib('footsteps-tile', 'a', 0.35, 1.6), F(214)))
ONE.append((thump(80, 0.3) * 0.4, F(212)))            # parcel lifted
for b in [292, 318, 382, 806]: ONE.append((lib('crunch-bite', 'abcd'[b % 4], 0.25, 0.45), F(b + 6))); ONE.append((lib('chew', 'ab'[b % 2], 0.3, 0.6), F(b + 12)))
ONE.append((lib('ui-pop', 'b') * 0.4, F(336)))
ONE.append((lib('ui-pop', 'a') * 0.4, F(410)))
for f in [438, 492, 512, 532, 590]: ONE.append((tap(), F(f)))
ONE.append((lib('ding-correct', 'a') * 0.45, F(690)))
ONE.append((lib('sparkle', 'a') * 0.3, F(716)))
ONE.append((lib('stamp-thump', 'b') * 0.5, F(868))); ONE.append((lib('boing', 'b') * 0.3, F(872)))
N = 918
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
