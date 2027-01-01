import sys, math; sys.path.insert(0, 'tools')
from sfxlib import *
# Namaste, DiGiorno (Jan 2): cut whooshes, chip/card pops, a soft chime on the class pose, microwave hum (bed) + ding + door clunk,
# plate scrape, stomach growl, bubble pop, phone taps/typing/ding, pill pop, a singing-bowl chime on "Namaste", the pizza bite + chews, end card.
N = 911
for f in [124, 311, 388, 448, 751, 836]: ONE.append((whoosh(0.3, True) * 0.35, F(f)))
for f in [8, 96, 214, 338, 760, 796]: ONE.append((lib('ui-pop', 'ab'[f % 2], 0.4), F(f)))
ONE.append((ting(1320, 1.6) * 0.3, F(12)))                                           # calm chime as the class raises arms
hum = bp(rng.standard_normal(int(2.1 * SR)), 90, 400) * 0.35; hum *= np.minimum(1, np.linspace(0, 6, len(hum))) * np.minimum(1, np.linspace(8, 0, len(hum)))
BEDS.append((hum, F(124)))
ONE.append((ding() * 0.5, F(186)))
ONE.append((thump(220, 0.12) * 0.5, F(199)))                                          # door latch
ONE.append((lib('door-creak', 'a', 0.25, 0.35), F(200)))
ONE.append((clink() * 0.25, F(222)))                                                  # plate slides out
ONE.append((lib('stomach-growl', 'a', 0.5, 0.9), F(403)))
ONE.append((pop() * 0.6, F(415)))
ONE.append((lib('ui-pop', 'a', 0.4), F(452)))
ONE.append((lib('phone-typing', 'a', 0.35, 0.6), F(468)))
for f in [462, 496, 510, 526, 540, 558, 606]: ONE.append((tap(), F(f)))
ONE.append((lib('ui-pop', 'b', 0.4), F(610)))
ONE.append((lib('ding-correct', 'a', 0.45), F(690))); ONE.append((sparkle(0.6, 6) * 0.4, F(692)))
bowl = ting(520, 2.2) * 0.5; bowl[:int(1.8 * SR)] += ting(780, 1.8) * 0.2
ONE.append((bowl, F(841)))
ONE.append((clink() * 0.2, F(868)))
ONE.append((lib('crunch-bite', 'b', 0.35, 0.4), F(884)))
ONE.append((lib('chew', 'a', 0.3, 0.6), F(892)))
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
