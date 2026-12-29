import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Hoodie in July (Dec 30): cut whooshes, chip pops, a stomach growl at "misses breakfast", phone taps + ding, wrapper, bites + chew, sparkle
for f in [108, 230, 288, 412, 709, 773, 823]: ONE.append((whoosh(0.3, True) * 0.5, F(f)))
for f in [6, 26, 114, 188, 233, 290, 712, 786, 834, 872]: ONE.append((pop() * 0.5, F(f)))
ONE.append((lib('stomach-growl', 'a', 0.45, 1.2), F(300)))
ONE.append((lib('ui-pop', 'a') * 0.4, F(420)))
for f in [468, 503, 522, 544, 596]: ONE.append((tap(), F(f)))
ONE.append((lib('ui-pop', 'b') * 0.4, F(600)))
ONE.append((lib('ding-correct', 'a') * 0.45, F(648)))
ONE.append((lib('bag-crinkle', 'a', 0.4, 0.6), F(710)))
for f in [718, 748]: ONE.append((lib('crunch-bite', 'b') * 0.45, F(f + 3)))
ONE.append((lib('chew', 'a', 0.35, 1.0), F(726)))
ONE.append((lib('sparkle', 'a') * 0.35, F(836)))
N = 915
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
