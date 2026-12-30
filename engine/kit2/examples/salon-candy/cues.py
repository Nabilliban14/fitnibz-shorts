import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Six Clients, Six Fun-Sizes (Dec 30): CUTTING stamp, wrapper crinkles on each grab, bites + chews (recorded), label pops,
# client counter ticks, phone taps + verdict ding, ONE BAR stamp, lunch bites, the last client's grab + sparkle, end card.
for f in [113, 358, 684, 736]: ONE.append((whoosh(0.3, True) * 0.3, F(f)))
ONE.append((lib('stamp-thump', 'a') * 0.45, F(15)))
ONE.append((lib('bag-crinkle', 'a', 0.5, 0.5), F(128)))
ONE.append((lib('ui-pop', 'a') * 0.4, F(151))); ONE.append((lib('ui-pop', 'b') * 0.4, F(171)))
for b in [178, 206]: ONE.append((lib('crunch-bite', 'a' if b == 178 else 'b') * 0.3, F(b + 5))); ONE.append((lib('chew', 'a', 0.3, 0.6), F(b + 12)))
for i in range(6):
    b0 = 244 + i * 19
    ONE.append((pop() * 0.3, F(b0 + 1)))
    ONE.append((lib('bag-crinkle', 'b' if i % 2 else 'a', 0.35, 0.3), F(b0 + 8)))
    ONE.append((lib('crunch-bite', 'cd'[i % 2]) * 0.22, F(b0 + 14)))
ONE.append((lib('ui-pop', 'a') * 0.4, F(368)))
for f in [410, 450, 466, 488, 556]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(640))); ONE.append((sparkle(0.6, 6) * 0.3, F(644)))
ONE.append((pop() * 0.35, F(686)))
ONE.append((lib('stamp-thump', 'b') * 0.4, F(707)))
for b in [689, 704, 719]: ONE.append((lib('crunch-bite', 'c') * 0.3, F(b + 5))); ONE.append((lib('chew', 'b', 0.3, 0.5), F(b + 12)))
ONE.append((lib('bag-crinkle', 'a', 0.4, 0.5), F(772)))
ONE.append((sparkle(0.8, 7) * 0.3, F(788)))
N = 825
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
# scissor snips: shot 1 (one per 7-frame snip), and three quick snips at the start of each montage beat
import math
for f in range(10, 106, 7): ONE.append((tick() * 0.28, F(f)))
for i in range(6):
    for k in (1, 4): ONE.append((tick() * 0.28, F(244 + i * 19 + k)))
save()
