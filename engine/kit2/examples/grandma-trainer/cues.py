import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Grandma Is My Personal Trainer (Dec 28): cut whooshes, rep pops, phone taps + ding, dumbbell set down, wrapper, bite + chew, stamp, sparkle
for f in [151, 321, 396, 651, 726]: ONE.append((whoosh(0.3, True) * 0.5, F(f)))
for f in [152, 221, 323, 653, 728]: ONE.append((pop() * 0.5, F(f)))
ONE.append((lib('ui-pop', 'a') * 0.4, F(400)))
for f in [420, 456, 474, 494, 536]: ONE.append((tap(), F(f)))
ONE.append((lib('ui-pop', 'b') * 0.4, F(540)))
ONE.append((lib('ding-correct', 'a') * 0.45, F(596)))
ONE.append((lib('dumbbell-drop', 'a', 0.35, 0.7), F(689)))
ONE.append((lib('bag-crinkle', 'a', 0.5, 0.8), F(703)))
ONE.append((lib('crunch-bite', 'b') * 0.45, F(714)))
ONE.append((lib('chew', 'a', 0.4, 1.2), F(722)))
ONE.append((lib('dumbbell-drop', 'b', 0.18, 0.4), F(756)))
ONE.append((lib('stamp-thump', 'a') * 0.5, F(815)))
ONE.append((lib('sparkle', 'a') * 0.35, F(818)))
N = 843
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
