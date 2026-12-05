# Fitnibz shorts — rules digest (fallback copy of the Project docs; the Project docs win if available)

## Look and framing
- Always the skill's bean-head cartoon cards in a 3D world (engine/web). Never a flat 2D rebuild.
- WIDE framing: characters full-body or at least waist-up with the set visible; face-filling close-ups only as a brief reaction beat. Two-shots head-on with margin. Faces, labels and signs never cut by the frame; nothing (lids, monitors, props) blocking faces or held props; no big empty halves of frame; stagger card depth ≥0.2 m so the right character is in front.
- Openings show the problem first. Characters look the part (fit coach = broad shoulders, tank top; doctor = lab coat, glasses, stethoscope). No winks/squints (use both eyes open + raised brow for puzzled). One design per asset across shots. Props read instantly as what they are; rooms furnished in depth; fictional packaging, plain neutral store tags (no brand-coloured logos).
- No pork anywhere (no bacon, ham, sausage). Stories must make nutritional sense. Never promise health outcomes; show filters and products only.
- Phone moments: a clean phone screen overlay with the app's real wording, elegant and aligned (equal-width pills, no squished icons); taps = white dot + expanding ring at the real button position, never a finger.
- Eating: the food's bite point sits at the mouth anchor, hand grips the item; drinks tilt base-down.
- Captions on (word-by-word highlight, Archivo Black, white with dark stroke, ~y 1365). Timestamps/labels near the top below platform UI.

## Physical contact, seating and stability (Nabil, Dec 5: "improve these without me having to always remind you")
Check every shot for these BEFORE the full render; they are part of the pre-audit and the post-audit, not optional.
- Every verb in the voiceover that touches something shows the contact. Shaking/pushing a machine = hands on it (side-view `mode: 'push'` with the hands landing on the object, card facing it via `dir`). Pushing a cart = both hands on the handle and the handle on the pusher's side. Lifting = hands on the bar and the bar moves with them (`hands: [handAt(-x, barY), handAt(x, barY)]`). Reading a label = magnifier/eyes at the product, not resting on a shoulder. Eating = real bite cycles: food at the mouth (fork tip / bite point at ~1.07 m seated, ~1.33 m standing), `overHead: true`, chewing after each bite (kit.js `biteK`, `chewing`). Holding something = it is in the hand, not floating.
- Sitting: the card stands on the floor (y 0) just in front of the seat's front edge with `op.seat` = seat height (couch 0.47, dining/clinic chair 0.51) so the legs bend down and the feet are on the floor. Never place a seated card inside a couch/chair/bed box (feet cut off) and never seat anyone where there is no seat under them (home set has chairs at x −0.55, 0, 0.55).
- No flicker: no coplanar or near-coplanar surfaces. Decals, stripes, backsplashes, mirrors, magnets and posters sit ≥0.03 m IN FRONT of the face behind them (smaller steps make the ink edge blink on and off as the camera creeps) (a box that straddles a wall face or a plane behind the wall face z-fights or vanishes). Run `python3 tools/flicker.py frames 0 <N-1> audit/flicker.jpg` on every finished video and look at the heatmap sheet: magenta on static set pieces = fix the geometry and re-render.
- Overlays: the phone has fully slid off before the next cut (f1 ≤ cut − 12); stamps, callouts and leader lines never cross a face; text props (posters, signs, charts) never half-hidden by a post, a banner or the frame edge.
- Self-check questions per shot: Is every action physically connected? Is everyone standing or sitting ON something? Does anything flicker or pop between frames? Is any text cut? Does the overlay from the previous shot leak in?

## App wording (packages/mobile in Nabilliban14/fitnibz)
Filters sheet tabs Macros / Tags / Health. Macros → "Goal Presets" → Bulking / Cutting / Keto / Balanced; "Filter Type:" Per Serving / Per 100 Cal / Per 100g / Per 100mL / Per Package; rows "Protein (g) per 100 cal". Tags → "Avoid allergens" / "Dietary" (Halal, Kosher, Vegan, Vegetarian, Gluten-Free, Dairy-Free, Keto, Paleo, Mediterranean, Low FODMAP…) / Attributes (Sugar-Free, No Added Sugar, Low Glycemic, Low Sodium, Plant Protein, High Satiety, Omega-3, Probiotic, Prebiotic, Fermented…). Health → Heart, Cholesterol, Blood Pressure, Triglycerides, Diabetes, Prediabetes, PCOS, Weight Loss, Gut, Acid Reflux, IBD, Kidneys, Liver. Sort by: Calories, Protein, Carbs, Fat, Price. Fit verdicts "Meets every filter", "A good fit for you". There is NO GLP-1 filter — never show one.

## Niches (sets / voice / music / app moment)
1 Cutting: break room, night kitchen, gym locker · Brady J · heist, midnight-sneak, cute lo-fi · Goal Presets → Cutting, Sort → Protein.
2 Bulking: gym floor, shaker bar, dorm · Adam / Havoc · game-show, toy-box, heist · Goal Presets → Bulking, Sort → Calories. Bulking food ≥1.5 kcal/g and ≥8 g protein/100 g.
3 GLP-1 friendly: café with small plates, doctor's office · Lauren · cozy vlog, cute lo-fi, flashback · Sort → Protein, High Satiety, Health → Weight Loss. Appetite/protein-first only, never the drug or dosing.
4 Diabetes/prediabetes: family kitchen, clinic, aisle · Brady J · cozy vlog, spooky-cute, sting · Health → Diabetes/Prediabetes, Low Glycemic, No Added Sugar.
5 Vegan: plant kitchen, farmers market, dinner party · Lauren / Romeo · toy-box, safari, cute lo-fi · Dietary → Vegan, Plant Protein.
6 Heart: park path, grandparents' room, clinic · Brady J / Evan · cozy vlog, nature-doc, flashback · Health → Heart/Cholesterol/Blood Pressure/Triglycerides, Low Sodium, Omega-3.
7 Keto: diner booth (eggs, cheese, avocado, salmon), kitchen · Mike / Brady J · game-show, heist · Dietary → Keto or Goal Presets → Keto, Sort → Carbs.
8 Halal: family dinner, aisle, Eid potluck · Lauren / Brady J · cozy vlog, toy-box · Dietary → Halal.
9 Gut: fermentation-jar kitchen, café · Lauren · cute lo-fi, spooky-cute · Health → Gut, Probiotic/Prebiotic/Fermented.
10 Gluten-free: bakery, birthday party · Brady J · toy-box, sting · Dietary → Gluten-Free.
11 PCOS: morning routine, yoga studio · Lauren · cozy vlog, flashback · Health → PCOS, Low Glycemic.
12 Budget: dorm, checkout lane · Mike / Jon · game-show, heist · Sort → Price.
Voices: only Nabil's saved ElevenLabs voices (Brady J `eVbXsk380msCd98VvvmQ`; find the rest with creative_list_voices). One take (generations_count 1), model eleven_v4.

## Music
Only from engine/music/ (same files as the Fitnibz Music Library artifact `cfc3038a-9d1b-43fc-8e12-e99b2be37d48`). Moods by filename prefix: cute-lofi (main sound), toy-box, cozy-vlog, heist, nature-doc, safari, midnight-sneak, spooky-cute, flashback, game-show, sting (10 s). Loudness-match each segment to −16 LUFS (tools/music_from_lib.py), crossfade mood changes ~0.5 s, short cute-lofi tail under the end card. Mix: music ≈ 6 dB under the voice, SFX one-shots ~8 dB under (≥9 dB while talking), final −14.5 LUFS, TP ≤ −1 dBFS after AAC. Rotate tracks; never synthesize a score.

## Posting (vidIQ)
Accounts: YouTube @fitnibzco `UCD_KV9mxJ7x-NDOSGGV30KQ`, Instagram @fitnibzco `40969224222691226` (auto-shares to Facebook), TikTok fitnibz `_000IN9FUa7TN7CQuIY8g0kdBp_PBuwGqepk`. Slots 9:00 AM, 12:00 PM, 5:00 PM, 7:00 PM, 10:00 PM America/Chicago, made in one batch starting 1:41 AM the day before; YouTube only for 12 PM, 5 PM, 7 PM. Public everywhere, comments on, TikTok musicUsageConfirmed true, brandOrganic false. YouTube: title "<witty title> #Shorts", category 24, max 3 vidIQ uploads/day (free plan). Instagram locationId rotate: H-E-B Houston `140515962794149`, Whole Foods Lamar Austin `2430399500433474`, Walmart Supercenter S Wayside Houston `651478941569464`. Caption: witty title line + 1–2 casual lowercase lines that sound like a person, mention Fitnibz and H-E-B / Whole Foods / Walmart naturally, max 5 hashtags. Any draft_update can clear YouTube's publishAt — re-send it with privacyStatus and check scheduledFor. No paid vidIQ add-ons. Publish only after Nabil approves in the run's conversation.
