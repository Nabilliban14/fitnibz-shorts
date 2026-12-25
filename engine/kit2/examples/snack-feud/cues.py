import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# custom bits (built from noise): drumroll, applause, game-show buzz-in, crowd "ooh"
def drumroll(d):
    out = np.zeros(int(d * SR) + SR); n = int(d * 22)
    for k in range(n):
        hit = bp(rng.standard_normal(int(0.05 * SR)), 900, 5000) * env(int(0.05 * SR), 0.001, 0.04)
        place(out, hit * (0.25 + 0.75 * k / n), k / 22)
    return out * 0.7
def applause(d=1.6):
    out = np.zeros(int(d * SR) + SR)
    for k in range(int(d * 140)):
        c = bp(rng.standard_normal(int(0.012 * SR)), 1200, 6000) * env(int(0.012 * SR), 0.0005, 0.01)
        a = min(1, k / 40) * min(1, (d * 140 - k) / 60); place(out, c * a * (0.4 + 0.6 * rng.random()), rng.random() * d)
    return out * 0.5
def ooh(d=0.9):
    t = t_(d); f = 260 + 60 * np.sin(np.pi * t / d)
    v = sum(np.sin(2 * np.pi * np.cumsum(f * (1 + 0.012 * i)) / SR) * (0.5 ** i) for i in range(4))
    return lp_fast(v + 0.3 * rng.standard_normal(len(t)), 900) * np.sin(np.pi * t / d) * 0.35
def buzzin():
    t = t_(0.4); return (np.sign(np.sin(2 * np.pi * 520 * t)) * 0.5 + np.sin(2 * np.pi * 1040 * t) * 0.3) * env(len(t), 0.003, 0.35) * 0.6
# cut whooshes
for f in [65, 169, 306, 366, 437, 799, 884]: ONE.append((whoosh(0.3, True) * 0.6, F(f)))
ONE.append((applause(1.8) * 0.5, F(4)))                                # studio applause on the welcome
ONE.append((ooh(0.8) * 0.5, F(120)))                                    # crowd "ooh" on "one answer from the prize"
ONE.append((buzzin(), F(314)))                                           # Devon slams the buzzer
ONE.append((thump(60, 0.25) * 0.6, F(314)))
ONE.append((drumroll(1.2) * 0.5, F(368)))                                # "Survey says..."
ONE.append((thump(120, 0.15) * 0.9, F(404))); ONE.append((tick() * 0.8, F(408)))   # flip clack
ONE.append((ding(), F(412))); ONE.append((applause(1.2) * 0.45, F(414)))
ONE.append((step() * 0.4, F(440))); ONE.append((step(False) * 0.4, F(446))); ONE.append((flap() * 0.3, F(455))); ONE.append((flap() * 0.25, F(460)))  # phone out of the pocket
for f in [486, 540, 560, 574, 608]: ONE.append((tap(), F(f)))            # phone taps
ONE.append((ding() * 0.7, F(648))); ONE.append((pop() * 0.5, F(731)))
ONE.append((flap() * 0.25, F(791)))                                     # phone back in the pocket
ONE.append((drumroll(2.15) * 0.6, F(801)))                               # drumroll into the #1 answer
ONE.append((thump(120, 0.15), F(866))); ONE.append((tick(), F(870)))
ONE.append((ding(), F(874))); ONE.append((bell() * 0.7, F(876)))         # big ding on DEVON 41
ONE.append((ooh(1.1) * 0.6, F(886))); ONE.append((applause(2.0) * 0.4, F(900)))
for f in [884, 889, 895, 902]: ONE.append((pop() * 0.45, F(f)))         # confetti pops
ONE.append((sparkle(0.9, 8) * 0.6, F(886)))
N = 960
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
