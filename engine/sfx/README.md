# Fitnibz SFX library (ElevenLabs sound effects, Dec 26)

Generated with ElevenLabs text-to-sound v3, trimmed, mono 48 kHz MP3, peaked at −3 dBFS. File names `<name>-<take>.mp3`; most have takes a and b (crunch-bite has a–d). Use in cues.py via kit2 `tools/sfxlib.py`:

```python
ONE.append((lib('crunch-bite', 'b') * 0.5, F(312)))       # one-shot at frame 312
ONE.append((lib('store-ambience', 'a', 0.15), F(0)))      # quiet bed (10 s; repeat or use BEDS for longer)
print(lib_names())
```

| name | what | takes |
|---|---|---|
| crunch-bite | crisp bite into a chip/snack | a b c d |
| chew | cartoon munching | a b |
| bag-crinkle | snack wrapper opening | a b |
| can-open | soda can pop + fizz | a b |
| fridge-open | fridge door suction pop + hum | a b |
| cart-squeak | shopping cart rolling, squeaky wheel | a b |
| footsteps-tile | sneakers on store tile (~4 s) | a b |
| store-ambience | supermarket murmur bed (10 s, loopable) | a b |
| barcode-beep | checkout scanner beep | a |
| cash-register | ka-ching | a b |
| phone-notify | app notification chime | a b |
| phone-typing | touchscreen taps (~2 s) | a b |
| ui-pop | card slides onto phone screen | a b |
| camera-shutter | phone camera click | b |
| door-creak | slow comedic creak | a b |
| stamp-thump | rubber stamp slam | a b |
| dumbbell-drop | plates clank on gym floor | a b |
| clock-tick | tick-tock (~4 s) | a b |
| ref-whistle | one sharp referee blast | a b |
| whoosh | cut/transition swish | a b |
| boing | cartoon spring | a b |
| slide-whistle-up | cartoon slide whistle up | a b |
| drumroll-crash | snare roll → cymbal crash (~3.4 s) | a b |
| rimshot | ba-dum-tss | a b |
| stomach-growl | hungry rumble | a b |
| sparkle | magical twinkle (reveal) | a b |
| ding-correct | game-show correct bell | a b |
| buzzer-wrong | game-show wrong buzzer | a b |
| crowd-gasp | small crowd gasp | a b |
| audience-laugh | sitcom laugh | a b |
| applause | small crowd applause + cheers | a b |
