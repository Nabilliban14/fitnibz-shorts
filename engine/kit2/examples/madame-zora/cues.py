import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [92, 143, 197, 239, 278, 346, 466, 516, 673, 748, 810]: ONE.append((whoosh(0.35, True), F(f)))
ONE.append((pop() * 0.6, F(22)))
ONE.append((thump(80, 0.2), F(110)))                       # cup set on the table
ONE.append((sparkle(0.8, 8), F(200))); ONE.append((ting(2600, 0.9), F(209)))   # shrimp vision
ONE.append((thump(80, 0.2), F(290)))                       # cup set down
ONE.append((sparkle(0.9, 9), F(296))); ONE.append((pop() * 0.6, F(312)))
for f in [356, 530, 554, 572, 598]: ONE.append((tap(), F(f)))
ONE.append((beep(1800, 0.12), F(387)))                     # barcode hit
ONE.append((thump(55, 0.35), F(400)))                      # red conflict verdict
ONE.append((pop() * 0.6, F(487)))
ONE.append((ding(), F(628)))
ONE.append((pop() * 0.6, F(686))); ONE.append((pop() * 0.6, F(760)))
ONE.append((sparkle(0.9, 9), F(840))); ONE.append((ting(2400, 0.9), F(868)))
ONE.append((thump(90, 0.25), F(884))); ONE.append((pop(), F(885)))   # lobster panics
N = 911
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
