import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Touchdown in Aisle Seven (Dec 28): store ambience bed, cart rattle, puff-bag hops, juke whoosh, phone taps + ding, sprint footsteps,
# touchdown applause, replay whoosh, ref whistle on the ruling, stamp on "the call stands"
for t in [0, 9.5, 19]: BEDS.append((lib('store-ambience', 'a' if t != 9.5 else 'b', 0.35), t))
ONE.append((lib('cart-squeak', 'a', maxdur=2.0) * 0.35, F(2)))
for f in [127, 196, 229, 515, 567, 603, 704]: ONE.append((whoosh(0.3, True) * 0.5, F(f)))
for f in [153, 165, 177]: ONE.append((lib('bag-crinkle', 'a' if f % 2 else 'b', maxdur=0.5) * 0.45, F(f)))
ONE.append((lib('whoosh', 'a') * 0.6, F(201)))
for f in [260, 278, 304, 324, 360]: ONE.append((tap(), F(f)))
ONE.append((lib('ui-pop', 'a') * 0.5, F(364))); ONE.append((ding() * 0.8, F(384))); ONE.append((lib('phone-notify', 'a') * 0.45, F(470)))
ONE.append((lib('footsteps-tile', 'a', maxdur=1.5) * 0.5, F(518))); ONE.append((lib('cart-squeak', 'b', maxdur=1.4) * 0.35, F(520)))
ONE.append((lib('bag-crinkle', 'a', maxdur=0.6) * 0.5, F(576)))
ONE.append((lib('applause', 'a') * 0.7, F(586)))
ONE.append((lib('ref-whistle', 'a') * 0.6, F(704)))
ONE.append((lib('stamp-thump', 'a') * 0.6, F(779)))
N = 810
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
