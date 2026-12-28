import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# 9:58 PM, Again (Dec 29, low-fat, time loop): cut whooshes, bag crinkles (grab / hand-off / open), crowd + ref whistle on each
# TOUCHDOWN, remote click + tape-rewind whoosh on each rewind, phone taps + barcode beep, stamps, crunch on the chip, end-card sting.
for f in [142, 267, 495, 665, 703, 740, 890, 933]: ONE.append((whoosh(0.3, True) * 0.4, F(f)))
ONE.append((pop() * 0.5, F(6))); ONE.append((pop() * 0.45, F(52))); ONE.append((pop() * 0.4, F(96)))
ONE.append((lib('bag-crinkle', 'a', maxdur=1.0) * 0.5, F(155)))
# touchdowns: crowd cheer + whistle from the TV
for f0, t in [(184, 'a'), (410, 'b'), (930, 'a')]:
    ONE.append((lib('applause', t, maxdur=1.6) * 0.35, F(f0))); ONE.append((lib('ref-whistle', t, maxdur=0.8) * 0.3, F(f0 - 2)))
# rewinds: remote click, then a falling tape-rewind whoosh with fast ticks
for f0 in [207, 436, 893]:
    ONE.append((tick() * 0.8, F(f0 - 1)))
    ONE.append((whoosh(0.7, False, 600, 7000) * 0.55, F(f0 + 1)))
    for k in range(2, 20, 3): ONE.append((tick() * 0.35, F(f0 + k)))
ONE.append((tick() * 0.6, F(951)))
for f in [244, 469]: ONE.append((lib('stamp-thump', 'ab'[f % 2]) * 0.5, F(f)))
for f in [248, 473]: ONE.append((pop() * 0.4, F(f)))
# phone: scan
ONE.append((tap(), F(279))); ONE.append((lib('barcode-beep', 'a') * 0.5, F(316))); ONE.append((pop() * 0.4, F(327)))
ONE.append((lib('buzzer-wrong', 'a', maxdur=0.6) * 0.3, F(369)))
# phone: filters
for f in [508, 522, 534, 556]: ONE.append((tap(), F(f)))
ONE.append((lib('stamp-thump', 'b') * 0.4, F(524)))
ONE.append((lib('ding-correct', 'a') * 0.5, F(616)))
# hand-off + open
ONE.append((lib('bag-crinkle', 'b', maxdur=0.8) * 0.45, F(678))); ONE.append((lib('bag-crinkle', 'a', maxdur=0.6) * 0.4, F(690)))
ONE.append((lib('bag-crinkle', 'b', maxdur=1.0) * 0.55, F(712)))
# 9:59 flip, loop broken, chip crunch
ONE.append((lib('clock-tick', 'a', maxdur=0.6) * 0.5, F(754))); ONE.append((bell() * 0.4, F(756)))
ONE.append((lib('sparkle', 'a') * 0.45, F(788)))
ONE.append((lib('crunch-bite', 'c') * 0.5, F(802))); ONE.append((lib('chew', 'a', maxdur=0.8) * 0.3, F(808)))
ONE.append((lib('stamp-thump', 'a') * 0.5, F(829))); ONE.append((pop() * 0.45, F(852)))
ONE.append((pop() * 0.45, F(934)))
N = 970
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
