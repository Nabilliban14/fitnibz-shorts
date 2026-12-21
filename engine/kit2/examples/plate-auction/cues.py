import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [139, 221, 321, 453, 534, 560, 841, 874, 928]: ONE.append((whoosh(0.35, True), F(f)))
ONE.append((pop() * 0.6, F(8))); ONE.append((pop() * 0.6, F(74)))
ONE.append((sparkle(0.7, 6), F(184)))
ONE.append((thump(110, 0.18) * 0.9, F(266))); ONE.append((clink() * 0.4, F(266)))   # gavel on the block
ONE.append((ting(1600, 0.6) * 0.5, F(294)))
ONE.append((pop() * 0.5, F(326))); ONE.append((pop() * 0.5, F(368)))
ONE.append((ting(1250, 0.5) * 0.45, F(458))); ONE.append((ting(1500, 0.5) * 0.45, F(492)))
ONE.append((pop(), F(536)))
for f in [584, 596, 650, 726]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(676))); ONE.append((ting(1800, 0.6) * 0.5, F(770)))
ONE.append((thump(110, 0.2), F(846))); ONE.append((clink() * 0.5, F(846))); ONE.append((sparkle(0.8, 7), F(848)))
ONE.append((pop() * 0.6, F(878))); ONE.append((clink() * 0.25, F(896)))
ONE.append((flap() * 0.6, F(944))); ONE.append((scratch() * 0.35, F(970)))
N = 1031
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
