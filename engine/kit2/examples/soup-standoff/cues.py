import sys; sys.path.insert(0, 'tools')
from sfxlib import *
import numpy as np
def squeakS(d=0.22):
    t = t_(d); f0 = 2100 + 700 * np.sin(np.pi * t / d) + 120 * np.sin(2 * np.pi * 38 * t)
    x = np.sin(2 * np.pi * np.cumsum(f0) / SR) * env(len(t), 0.01, d * 0.8, 0, 0.03)
    return bp(x, 1200, 5000) * 0.6
for f in [66, 194, 281, 341, 376, 417, 586, 684, 805, 913]: ONE.append((whoosh(0.35, True), F(f)))
for f in [10, 30, 50]: ONE.append((scratch() * 0.25, F(f)))
ONE.append((bell() * 0.6, F(30))); ONE.append((pop() * 0.7, F(4))); ONE.append((pop() * 0.7, F(80)))
ONE.append((thump(70, 0.35), F(206))); ONE.append((thump(70, 0.35), F(150)))
for i in range(8): ONE.append((tick() * 0.5, F(284 + i * 2.7)))
ONE.append((whoosh(0.25, True, 800, 7000), F(389))); ONE.append((thump(90, 0.3), F(393)))
ONE.append((tap(), F(426))); ONE.append((beep(1800, 0.09), F(456))); ONE.append((thump(60, 0.4), F(537)))
ONE.append((whoosh(0.25, False, 400, 3000), F(588))); ONE.append((clink() * 0.5, F(626)))
ONE.append((whoosh(0.25, True, 800, 7000), F(650))); ONE.append((thump(90, 0.3), F(652)))
ONE.append((beep(1800, 0.09), F(702))); ONE.append((ding(), F(766)))
ONE.append((clink() * 0.7, F(806)))
for f in [826, 842, 858, 874, 890, 906, 916, 932, 948]: ONE.append((squeakS(), F(f)))
for f in [870, 880, 890, 900]: ONE.append((scratch() * 0.2, F(f)))
N = 966
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
