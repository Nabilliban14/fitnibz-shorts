# A Milkshake With a Job — shot plan (cutting, Type B; 30 fps; voice 31.79 s → N = 960, end card +54 = 1014)
Lead (NEW): Joanna, car saleswoman — charcoal pantsuit, cobalt-blue blouse (collar + lapels), gold name badge (`o.namebadge`), long straight black hair with bangs (`style: 'bangs'` + `longHair`), medium-tan skin, red lipstick accent (`o.lips`).
Set (NEW): bright car-dealership showroom, late afternoon — glass storefront onto a parking lot with parked cars, red show car on a turntable + blue show car, NEW YEAR SALES EVENT banner, salesperson desk (laptop at its right end — visible in every desk shot, paperwork, plant, grey-blue mid-back office chair), glass-door beverage cooler (door hinged on its right edge, self-closing) stocked with tan Frappuccino-style bottles, dark mocha protein-coffee bottles and waters.

| # | frames | VO | picture |
|---|--------|----|---------|
| 1 | 0–84 | Joanna is cutting, and she sells cars. | Wide showroom: Joanna by the red show car hands the key fob to a customer (hand to hand at f46), he holds it up. Chip CUTTING. |
| 2 | 85–174 | Every test drive, she grabs a bottled Frappuccino. | At the cooler: hand on the handle, door opens, hand in, bottle off the top shelf, door swings shut, left hand twists the cap off (cap stays in the left hand). |
| 3 | 175–283 | Two hundred seventy calories, forty-six grams of sugar. | Medium: two computed sips (`biteHand`, tilt −1.05·k). Card FRAPPUCCINO MOCHA · 270 CAL · 46g SUGAR. |
| 4 | 284–328 | She calls it coffee. | Other angle: proud sip, grin. Pill “COFFEE” with a quote mark. |
| 5–8 | 329–396 | Today she had four test drives. | Record-scratch; 4 hard-cut beats at the desk: a different customer waves the keys behind her each time while she sets one more empty bottle down (3D empty appears on release). Tally TEST DRIVES n / BOTTLES n. |
| 9 | 397–743 | So she scans the bottle in Fitnibz. Then, Goal Presets, Cutting. Sort by Protein. Starbucks Coffee and Protein. A hundred fifty calories, twenty-two grams of protein. | Seated at the desk, phone over the 4th empty. Phone (one opaque sliding layer, f416–728): Scan tab → "Scan a barcode" / "Line up the barcode inside the frame" / "It scans automatically" → corners green → sheet Starbucks Frappuccino Mocha 270 cal · 10g protein · 46g sugar, amber verdict "Fits 0 of your 2 needs" / "Misses: Lose Weight, No Added Sugar" (ProductFitPanel tone warn) → Search "bottled coffee" → Filters → Macros → Goal Presets → Cutting → Done → Sort by Protein → Coffee & Protein Mocha (150 · 22g) on top → sheet "Meets every filter" + Westlake H-E-B row (real logo), In stock, Aisle 2, A1, $3.28. |
| 10 | 744–807 | Same brand. Same little bottle. | Next day at the cooler: door, the dark mocha bottle, cap off, sip. Chip NEXT DAY, card PER BOTTLE 270 → 150 CAL, pill SAME LITTLE BOTTLE. |
| 11 | 808–884 | She still offers every customer a drink. | Two-shot: water from the cooler, handed hand to hand (f852, below the customer's braids, between the two bodies); her own opened bottle waits on the desk (out of this framing). |
| 12 | 885–959 | She just stopped offering herself four. | At the desk: she picks up her one (uncapped) bottle and holds it at her chest, smile + nod. Chip JUST ONE. |

Product data (PlanetScale, read-only, Jan 2): Starbucks Frappuccino Mocha 13.7 oz (id 167323, H-E-B 836123) = 270 cal / 10 g protein / 46 g sugar; Starbucks Coffee & 22g Protein Caffè Mocha 12 oz (id 337056070, H-E-B 16117528) = 150 cal / 22 g / 2 g sugar; Westlake H-E-B (store 29): Aisle 2, A1, $3.28, in stock.
Other search rows (same DB, read-only): Frappuccino Vanilla 13.7 oz 290/9, Doubleshot Light 70/3, Doubleshot Energy Zero Sugar 90/10.

Music: cute-lofi_candy-sky-bounce (bed) → sting_record-scratch-freeze (14.9–15.9 s cut, on "Today") → candy-sky-bounce → sting_triumphant-tiny-fanfare-b (on "Same brand") → cute-lofi_sugar-cloud-groove (to the end card). Final −14.8 LUFS, TP −1.2 dBFS, music −5.9 dB vs voice.

Engine changes (engine-changes/: diffs vs lib-latest + full working copies):
- toon.js: `DEALER_PROPS` drawn by `drawDealerProp` in either hand (`op.prop`, or `op.prop0` with `prop0Ang` / `capOff0`): `frapg` (tan glass coffee bottle, white cap, `capOff`, `empty`), `sbcp` (dark mocha protein-coffee bottle), `wbottle` (water), `keys` (fob on a ring), `cap` (the same white cap, drawn over the fingers); `o.namebadge` (gold chest badge); `o.lips` (lipstick accent under dash/smile mouths).
- kit.js: BITE frapg / sbcp [0, −45], wbottle [0, −46].
- phone.js: icons frapg / sbcp / frapv / dshotl / dshotz; `detail.warn` amber partial-fit verdict with `detail.summary` second line ("Misses: …").
- main.js, align.py: unchanged (all words aligned in-dictionary).

Coordinator review fixes (Jan 3): laptop moved to x 3.55 so it is in shots 5–9 and 12, keyboard removed, chair back lowered/grey-blue; cap in hand drawn white over the hand dot; water handoff point moved between the bodies below the braids; desk bottle `sbcpOpen` (no cap).
