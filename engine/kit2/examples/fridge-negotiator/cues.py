import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# fridge hum bed while the door is open (0 .. door shut at f978): low 60/120 Hz hum + soft compressor noise
d = 978 / 30; tt = t_(d)
hum = 0.5 * np.sin(2 * np.pi * 60 * tt) + 0.3 * np.sin(2 * np.pi * 120 * tt) + 0.15 * lp_fast(rng.standard_normal(len(tt)), 400)
BEDS.append((hum, 0.0))
# megaphone feedback squeal (short) right before "Dana."
ts = t_(0.45); sq = np.sin(2 * np.pi * (2600 + 500 * ts / 0.45) * ts) * env(len(ts), 0.04, 0.3, 0.6, 0.12)
ONE.append((sq * 0.7, F(280)))
ONE.append((thump(90, 0.2) * 0.5, F(252)))                                 # megaphone lifted off the island
for f in [563, 571, 603, 742]: ONE.append((tap(), F(f)))                    # phone taps
ONE.append((pop() * 0.7, F(624))); ONE.append((ding(), F(632)))           # Nibz reply + card
ONE.append((ting(1800, 0.5) * 0.5, F(757)))                                # verdict
ONE.append((pop() * 0.6, F(803))); ONE.append((ting(2200, 0.5) * 0.5, F(817)))   # the deal card, 9:00 AM
ONE.append((clink() * 0.6, F(896)))                                        # fork laid on the plate
ONE.append((thump(120, 0.15) * 0.5, F(946)))                               # plate on the shelf
ONE.append((thump(65, 0.35), F(977)))                                      # fridge door closes
ONE.append((thump(110, 0.15) * 0.5, F(1014)))                              # megaphone set down
N = 1050
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
