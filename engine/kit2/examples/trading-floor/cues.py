import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Fruit Snacks Are Up 300% (Dec 28, halal): cafeteria murmur bed, bag crinkles, barcode beep, phone taps + dings, slide, stamp, crowd
for t in range(0, 31, 10): BEDS.append((lib('store-ambience', 'ab'[(t // 10) % 2], 0.35), t))
for f in [126, 201, 346, 386, 613, 713, 786, 871]: ONE.append((whoosh(0.3, True) * 0.5, F(f)))
ONE.append((lib('bag-crinkle', 'a') * 0.5, F(150))); ONE.append((lib('bag-crinkle', 'b') * 0.45, F(186)))
ONE.append((lib('barcode-beep', 'a') * 0.6, F(232)))
ONE.append((lib('ui-pop', 'a') * 0.5, F(263))); ONE.append((lib('buzzer-wrong', 'a') * 0.35, F(271)))
ONE.append((lib('bag-crinkle', 'a') * 0.4, F(352))); ONE.append((lib('stamp-thump', 'a') * 0.6, F(362)))
for f in [400, 414, 464, 480, 508]: ONE.append((tap(), F(f)))
ONE.append((lib('ding-correct', 'a') * 0.45, F(546)))
for i in range(5): ONE.append((lib('footsteps-tile', 'a', 0.4, 0.35), F(632 + i * 10)))
ONE.append((lib('crowd-gasp', 'a') * 0.45, F(716))); ONE.append((lib('applause', 'a') * 0.35, F(740)))
ONE.append((lib('slide-whistle-up', 'a') * 0.4, F(790))); ONE.append((lib('cash-register', 'a') * 0.45, F(842)))
ONE.append((lib('stamp-thump', 'b') * 0.6, F(900)))
N = 937
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
