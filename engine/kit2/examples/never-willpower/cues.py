import sys; sys.path.insert(0, 'tools')
from sfxlib import *
N = 912
# toaster pops (mechanical click + metal clink)
for f in [175, 333, 711]: ONE.append((lib('camera-shutter', 'b', 0.6, 0.4), F(f))); ONE.append((clink() * 0.5, F(f)))
# stamps / callouts
for f in [6, 72, 128, 216, 346, 380, 713, 742, 790]: ONE.append((lib('ui-pop', 'a', 0.45, 0.4), F(f)))
# bites + chews (peak of each bite ~ start+6)
for i, f in enumerate([250, 288, 360, 776]): ONE.append((lib('crunch-bite', 'abcd'[i % 4], 0.7, 0.6), F(f + 6))); ONE.append((lib('chew', 'ab'[i % 2], 0.4, 0.8), F(f + 14)))
ONE.append((lib('stomach-growl', 'a', 0.8, 1.2), F(386)))
for f in [405, 705, 738, 771, 838]: ONE.append((whoosh(0.3, True), F(f)))
for f in [450, 496, 514, 534, 594]: ONE.append((tap(), F(f)))
ONE.append((lib('ding-correct', 'a', 0.5, 0.8), F(656)))
ONE.append((lib('footsteps-tile', 'a', 0.35, 1.0), F(810)))
ONE.append((lib('boing', 'a', 0.4, 0.6), F(894)))
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
