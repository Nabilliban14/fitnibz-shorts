import sys, math; sys.path.insert(0, 'tools')
from sfxlib import *
# The Pouch Has Two (Jan 3): kids' footsteps on the crossing, chip/card pops, the foil pouch tearing + pastries sliding out (bag crinkles),
# crunchy bites + chews, the school bell (synth: no recorded school bell in engine/sfx), a stomach growl, phone taps/typing/ding + sparkle,
# the paddle going up, the wrapper folded away, end card.
N = 948
def bell(d=1.0):  # electric school bell: a fast clapper (22 Hz) on a metal gong tone
    tt = t_(d); tone = np.sin(2 * np.pi * 1320 * tt) + 0.5 * np.sin(2 * np.pi * 2710 * tt) + 0.3 * np.sin(2 * np.pi * 3960 * tt)
    clap = 0.55 + 0.45 * (np.sin(2 * np.pi * 22 * tt) > 0); e = np.minimum(1, tt / 0.01) * np.minimum(1, (d - tt) / 0.15)
    return tone * clap * e * 0.35
ONE.append((lib('footsteps-tile', 'a', 0.1, 3.0), F(4)))
ONE.append((lib('ui-pop', 'a', 0.4), F(21)))
ONE.append((thump(200, 0.08) * 0.2, F(106)))                           # paddle leaned on the sign pole
ONE.append((lib('bag-crinkle', 'a', 0.45, 1.0), F(128)))               # tearing the pouch
for f in [150, 254]: ONE.append((lib('bag-crinkle', 'b', 0.3, 0.5), F(f)))   # a pastry slides out
for f in [150, 263, 288, 747, 758, 893]: ONE.append((lib('ui-pop', 'ab'[f % 2], 0.4), F(f)))
for f in [196, 903]: ONE.append((lib('ui-pop', 'b', 0.45), F(f)))
for i, f in enumerate([171, 197, 223, 317, 760, 792, 863, 891]): ONE.append((lib('crunch-bite', 'abcd'[i % 4], 0.4), F(f)))
for i, f in enumerate([183, 209, 235, 329, 772, 804, 875]): ONE.append((lib('chew', 'ab'[i % 2], 0.2, 0.6), F(f)))
for f in [340, 435, 745, 821]: ONE.append((whoosh(0.3, True) * 0.25, F(f)))
ONE.append((lib('clock-tick', 'a', 0.2, 0.5), F(342)))
ONE.append((bell(1.0) * 0.5, F(366)))
ONE.append((lib('stomach-growl', 'a', 0.45, 1.2), F(402)))
ONE.append((lib('phone-typing', 'a', 0.3, 0.8), F(454)))
for f in [450, 488, 508, 524, 540, 558, 602]: ONE.append((tap(), F(f)))
ONE.append((lib('ding-correct', 'a', 0.4), F(652))); ONE.append((sparkle(0.6, 6) * 0.35, F(654)))
ONE.append((whoosh(0.3, True, 500, 5000) * 0.35, F(834)))             # STOP paddle goes up
ONE.append((thump(240, 0.06) * 0.25, F(846)))
ONE.append((lib('bag-crinkle', 'b', 0.3, 0.6), F(900)))                # wrapper folded, into the pocket
ONE.append((sparkle(0.5, 5) * 0.3, F(905)))
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
