import sys; sys.path.insert(0, 'tools')
from sfxlib import *
def dbell():
    out = np.zeros(int(1.3 * SR)); place(out, ting(1250, 1.2) * 0.9, 0); place(out, ting(1890, 0.9) * 0.4, 0); return out
for f in [132, 284, 323, 512, 544, 827, 857]: ONE.append((whoosh(0.35, True), F(f)))
for f in [10, 136, 326, 547, 922]: ONE.append((pop() * 0.6, F(f)))                 # labels
for f in [187, 205, 218, 235, 378, 394, 405, 422, 438, 446]: ONE.append((clink() * 0.7, F(f)))   # letter tiles
ONE.append((thump(70, 0.3) * 0.8, F(256))); ONE.append((thump(70, 0.3) * 0.8, F(468)))       # gluten badges
ONE.append((dbell(), F(290))); ONE.append((dbell(), F(516)))                          # desk bell dings
ONE.append((tap(), F(634)))
ONE.append((beep(1800, 0.09) * 0.7, F(664))); ONE.append((thump(60, 0.35), F(680)))  # scan 1 -> contains wheat
ONE.append((beep(1800, 0.09) * 0.7, F(772))); ONE.append((ding(), F(786)))           # scan 2 -> meets every filter
ONE.append((sparkle(0.9, 8), F(830)))                                                # champion
for f in [899, 905, 911]: ONE.append((tick() * 0.6, F(f)))                           # crunch
ONE.append((ting(1500, 0.5) * 0.6, F(906)))                                          # "Wait."
N = 992
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
