import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# cuts
for f in [45, 77, 143, 197, 293, 331, 385, 419, 501, 745, 776, 828]: ONE.append((whoosh(0.3, True) * 0.7, F(f)))
ONE.append((ding(), F(53)))                       # NOW SERVING flips to 48
ONE.append((pop() * 0.6, F(84)))                  # Darnell springs up
ONE.append((flap() * 0.5, F(150)))                # paper form lifted
for f in [300, 391]: ONE.append((thump(80, 0.3), F(f)))   # DENIED stamps
ONE.append((thump(95, 0.35), F(748)))             # APPROVED stamp
for i in range(9): ONE.append((step(i % 2 == 0) * 0.6, F(438 + i * 4)))  # side-step
ONE.append((flap() * 0.4, F(482)))                # phone out of the pocket
for f in [509, 541, 563, 582, 631]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(660)))                      # Meets every filter
for i in range(16): ONE.append((tick() * 0.45, F(782 + i * 2)))   # receipt printing
for f in [842, 866]: ONE.append((pop() * 0.35, F(f + 5)))          # bites
N = 890
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
