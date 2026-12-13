import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [131, 263, 561, 699, 799, 849]: ONE.append((whoosh(0.35, True), F(f)))
for f in [6, 68, 561, 566, 616, 664, 826]: ONE.append((pop() * 0.7, F(f)))
for f in [172, 191, 228, 776]: ONE.append((thump(80, 0.25), F(f)))
for f in [328, 360, 380, 399, 440]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(500))); ONE.append((beep(900, 0.4), F(744))); ONE.append((sparkle(0.8, 7), F(862)))
N = 906
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
