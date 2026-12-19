import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# cuts
for f in [152, 184, 346, 613, 657, 715]: ONE.append((whoosh(0.35, True), F(f)))
ONE.append((pop() * 0.6, F(34)))                       # CUTTING chip
ONE.append((harp(True), F(122)))                        # game mode on
ONE.append((beep(880, 0.12), F(154))); ONE.append((beep(1320, 0.16), F(160)))   # HOUR 9 blips
ONE.append((beep(660, 0.1), F(188))); ONE.append((beep(440, 0.18), F(194)))      # ENEMY APPEARS
ONE.append((beep(1500, 0.06), F(229)))                  # enemy HP bar
ONE.append((rattle(0.6), F(268)))                       # machine shakes
ONE.append((thump(90, 0.25), F(288)))                   # candy drops onto the tray
ONE.append((thump(55, 0.45), F(313))); ONE.append((beep(220, 0.25), F(315)))     # CRITICAL HIT
ONE.append((beep(990, 0.08), F(346))); ONE.append((beep(1320, 0.08), F(352)))   # menu
for f in [384, 423, 439, 453, 495]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(560))); ONE.append((sparkle(0.6, 6), F(564)))             # verdict + HP refill
ONE.append((clink(), F(640)))                            # box onto shelf
ONE.append((beep(1320, 0.1), F(624)))
ONE.append((beep(330, 0.4), F(662)))                    # enemy HP drains
ONE.append((ting(2400, 0.5), F(682))); ONE.append((sparkle(0.8, 7), F(690)))
ONE.append((beep(300, 0.2), F(731))); ONE.append((beep(300, 0.2), F(747))); ONE.append((beep(300, 0.2), F(763)))  # WARNING
ONE.append((thump(80, 0.3), F(800)))                    # box set on the counter
ONE.append((pop() * 0.7, F(783)))
N = 844
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
