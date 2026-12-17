import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [72, 182, 295, 595, 661, 734]: ONE.append((whoosh(0.35, True), F(f)))
ONE.append((tick(), F(20))); ONE.append((tick(), F(50))); ONE.append((thump(50, 0.5), F(110)))
ONE.append((sparkle(0.8, 7), F(149))); ONE.append((pop() * 0.6, F(214)))
ONE.append((ting(2400, 0.5), F(300)))
for f in [373, 399, 417, 430, 476]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(552))); ONE.append((thump(70, 0.3), F(597))); ONE.append((pop(), F(641))); ONE.append((ding(), F(704))); ONE.append((pop() * 0.5, F(736)))
N = 830
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
