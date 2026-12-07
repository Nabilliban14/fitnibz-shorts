# kit2 — generic multi-set engine (Dec 5 batch)

Same look as engine/web, generalised so one video = story.js + overlay.js + world.js:
- web/main.js: sets come from world.js `SETS = {name: {group, light}}`, `setWorld(st, f)`; captions auto-chunked from script.txt + words.json (ui.js).
- web/sets.js: makeHome(ox, night) (kitchen + dining table, toggled food groups), makeGym, makeClinic, makeAisle (stocked shelves + cart).
- web/phone.js: Fitnibz phone UI from timed steps (filters sheet with Macros/Tags/Health tabs, Goal Presets, chips, Sort by pills, rows that sort/collapse on filters, product sheet + verdict); taps are rings at real button positions.
- web/ui.js: captions, timestamp chip, stamp, callout, banner, tapRing, wiggle. web/kit.js: camKeys, easing, blink, jolt.
- web/lib/toon.js: + props jerky/chips/bag2/juice/bowl/magnifier/bar/bagel, hat 'fedora' (hatCol), bare arms (o.bare, o.sleeve), o.muscle 0..1, card scale/rz.
- tools: finish.sh <N> <mascot> <out> (end card [EC_STYLE=bulk], tools/cues.py, music_lib.py with work/music.json, mix.py, encode, audit sheets, freeze check). render.mjs takes PORT=. Install Playwright by linking the global one (npm root -g) into node_modules.
- examples/: the five Dec 5 videos.
- Dec 6 batch (examples/saltshaker, banana, midnightcake, eyebrow, gerald): toon.js adds props spoon + baklava, expression `onebrow` (FACE.brow2 = right-brow override), bonnet colours via o.hatCol / o.hatCol2 (headscarf look); phone.js more product icons; align.py more OOV words + omega-3 handling; sets.js home window view plane moved ≥3 cm off its frame. Static cameras on busy sets (aisle shelves, close table shots) kill texture shimmer in the flicker audit — keep camera moves on simple backgrounds.
- Dec 8 batch: kit.js `biteHand` / `mouthAt` / `BITE` + toon.js `mouthAnchor` — every bite and sip is aimed at the card's computed mouth (fixes forks going past the mouth). props.js (cereal box + bowl, pints, noodle cup, soup bowl, chip bags, nugget boxes/plate), freezerset.js (frozen aisle), toon props cereal/pint/noodle/nugbox/qchips/chip1/nug1/noodfork/spoonv.
