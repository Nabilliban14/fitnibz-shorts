import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Operation: Avocado Oil — cue table (frames at 30 fps)
for f in [67, 146, 287, 554, 617, 701, 799, 897]: ONE.append((whoosh(0.35, True), F(f)))
for f in [6, 69, 150, 290, 556]: ONE.append((pop() * 0.7, F(f)))
ONE.append((thump(70, 0.3), F(92)))                     # red X lands on the pantry
for f in [368, 384, 408, 432, 476]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(512)))                            # Meets every filter
for f in range(632, 698, 11): ONE.append((step(f % 2 == 0) * 0.5, F(f)))   # tiptoe
ONE.append((flap(), F(703)))                            # pantry door
for f in [722, 740]: ONE.append((scratch() * 0.5, F(f)))   # chip bags rustle
ONE.append((thump(90, 0.2), F(731)))                    # bags drop into the sack
ONE.append((sparkle(0.8, 8), F(762)))                   # MISSION COMPLETE
ONE.append((pop(), F(866)))                             # thumbs up
ONE.append((ting(2400, 0.6), F(958)))                   # app bubble
N = 997
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
