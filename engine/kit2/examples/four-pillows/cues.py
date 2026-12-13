import sys; sys.path.insert(0, 'tools')
from sfxlib import *
import json as _j
_A = _j.load(open('web/warp.json'))['anch']
def NF(fo):
    for i in range(len(_A) - 1):
        if _A[i][1] <= fo <= _A[i + 1][1]:
            k = (fo - _A[i][1]) / max(1, _A[i + 1][1] - _A[i][1]); return round(_A[i][0] + (_A[i + 1][0] - _A[i][0]) * k)
    return fo
_F = F
F = lambda fo: _F(NF(fo))
for f in [136, 253, 452, 556, 800, 911]: ONE.append((whoosh(0.35, True), F(f)))
for f in [4, 48, 94, 176, 182, 188, 194, 273, 289, 490, 518, 868, 875, 882, 880]: ONE.append((pop() * 0.6, F(f)))
for f in [330, 368, 397, 930]: ONE.append((thump(80, 0.25), F(f)))
ONE.append((sparkle(0.8, 7), F(214)))
for f in [614, 628, 650, 666, 700]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(762)))
N = 981
F = _F
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
