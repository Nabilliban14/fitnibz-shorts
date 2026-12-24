import sys; sys.path.insert(0, 'tools')
from sfxlib import *
def crunch(d=0.28):   # small cookie crunch: a few short band-passed noise crackles
    out = np.zeros(int(d * SR) + 2000)
    for k in range(5):
        n = int(0.03 * SR); x = bp(rng.standard_normal(n), 1500, 6000) * env(n, 0.001, 0.025) * (0.6 + 0.4 * rng.random())
        place(out, x, k * d / 5 + 0.01 * rng.random())
    return out
def murmur(d=1.2):   # crowd murmur: band-passed noise with a slow, uneven swell
    n = int(d * SR); x = bp(rng.standard_normal(n), 250, 1400); t = np.arange(n) / SR
    am = (0.6 + 0.4 * np.sin(2 * np.pi * 3.1 * t) * np.sin(2 * np.pi * 1.3 * t + 1)) * np.minimum(1, t / 0.2) * np.minimum(1, (d - t) / 0.4)
    return x * am
def gasp(d=0.45):    # gallery gasp: breathy noise rising in pitch
    n = int(d * SR); t = np.arange(n) / SR; x = rng.standard_normal(n)
    return bp(x, 700, 3000) * np.minimum(1, t / 0.05) * np.exp(-t * 5)
# cuts
for f in [47, 149, 233, 346, 553, 601, 637, 750, 883, 948]: ONE.append((whoosh(0.3, True) * 0.5, F(f)))
# gavel bangs (contact = start + 4): Order (x2), Overruled
for f in [8, 26, 608]: ONE.append((thump(85, 0.3), F(f))); ONE.append((clink() * 0.3, F(f)))
# gurgle on "mess all week"
ONE.append((growl(0.6) * 0.5, F(70)))
for f in [194, 606]: ONE.append((pop() * 0.6, F(f)))     # ON TRIAL / OVERRULED stamps
ONE.append((murmur(1.4), F(200)))                         # the room murmurs: the tin is on trial
ONE.append((pop() * 0.6, F(250)))                          # EXHIBIT A tag
for f in [367]: ONE.append((tap(), F(f)))                  # Scan tab tap
ONE.append((beep(1850, 0.12), F(408)))                     # scanner beep on the hit
ONE.append((ting(900, 0.4) * 0.5, F(476)))                 # miss verdict
ONE.append((gasp(), F(566))); ONE.append((murmur(1.0) * 0.8, F(572)))   # OBJECTION!
ONE.append((pop() * 0.6, F(662)))                          # NEW WITNESS
ONE.append((thump(160, 0.15) * 0.6, F(706)))               # box set on the stand
ONE.append((tap(), F(763)))                                # product row tap
ONE.append((ding(), F(836)))                               # A good fit for you
ONE.append((pop() * 0.6, F(898)))                          # CHANGING SIDES
for k in range(8): ONE.append((step(k % 2 == 0) * 0.5, F(894 + k * 7)))  # Dre's steps
ONE.append((crunch(), F(972)))                             # small crunch at the bite
N = 1035
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
