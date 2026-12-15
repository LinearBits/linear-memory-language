# Too hot, too cold — `too-hot-too-cold`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A row of jars goes from frosty at one end to steaming at the other inside a corridor whose side walls slide in to shut off half the row; a person touches the jar in the exact middle of what is still open and finds it too hot or too cold, already pushing the wrong half away.

## What it means in a room
- **Stable meaning:** Binary search: test the midpoint and discard the impossible half.
- **What the student infers:** `lo, hi, mid`; compare at `mid`; move `lo` or `hi` past it.
- **Reads at thumbnail by:** its setting (D-class) — a narrowing place: a run of identical vessels with a partition closed across it at the halfway line, one vessel at the middle of the open part with wisps of steam or a white rim, a body recoiling from it. Grayscale: the partition's hard edge at half; profile: the head thrown back or leaning in, the palm on the middle vessel.

## Canonical look — the spec every render must match
- **Default host (canon choice): the graded vessel run.** A row of **7 identical glass jars** (odd count; 5 allowed), each 20 cm tall × 12 cm wide, clear glass, plain round lids off, standing one per bin on a pantry run or on one long shelf at waist height. Graded end to end: the first jar **frost-rimed** (white rime **#F2F7FA** on the glass, no glow), the last **steaming** (thin white wisps rising 10–15 cm, no glow), the middle ones in between. Temperature is the value; the run is already sorted.
- **The narrowing place.** Two **sliding partitions** — plain flat wooden panels, pale oak **#D8B98A**, floor to head height, 3 cm thick — one at each side, riding in **stacked floor grooves**. At the instant, one partition has slid in to close off **visibly half** of what was open (3 of 7 jars behind it, dim); the other half stands open. Earlier groove pairs on the floor show where partitions stood before, each pair half as far apart as the last.
- **The tested thing.** The jar at the **exact middle of what remains open**, with steam (too hot) or frost (too cold) on it; **one bare hand flat on it**.
- **Other hosts** (rotation between adjacent rooms): a hot-and-cold shower; a coffee cup; an oven; a **wall-mounted heat lamp** (never held, never carried); a **thermostat as a plain dial without numerals**. Every host sits inside a narrowing place and uses steam and frost as tells.
- **The performer.** Canonical Ben by default — exact big frame, navy hoodie with badge, warm face, pink donut retained in one hand, costume and palette from his supplied character sheet; room specs may recast to another canonical human for variety. Face and body — comparison: free testing hand ON the midpoint; too hot: head jerked back, brows up, mouth open; too cold: leaning in, brows knotted, lips pursed; shoulder or forearm already pushing the discarded half away while the donut hand stays occupied; weight shifted off the rejected side.
- **Deliberately absent.** No numerals on jars or dials, no glow as heat, no lamp in hand, no stairs or flights, no red/blue colour coding as the meaning (steam and frost carry it).

## States & variants
- **too hot** — steam on the midpoint jar, head jerked back, mouth open, the hot-side partition being pushed.
- **too cold** — frost on the midpoint jar, leaning in, lips pursed, the cold-side partition being pushed.
- **7 jars** (default) / **5 jars**.
- **first halving** (one partition in) / **second halving** (the open part already half again; earlier grooves visible).
- **host rotation** — shower / coffee / oven / wall heat lamp / numeral-free thermostat dial / graded vessels.

## Never
- Never a lamp in hand — a held lamp is `lamp-carrier`; the heat lamp here is wall-mounted.
- Never flights or landings — comparisons on stairs are `split-staircase`; this beacon is partitions and vessels on one run.
- Never the hand withdrawn with a piece held to the chest and the mouth tight — that is the `null-doorway` recoil; here the hand stays ON the tested thing and the mouth is open.
- Never the tested thing off-centre of the open part; never a closed-off part that is not visibly half.
- Never glow, red light, or blue light as temperature; never numerals on a dial or jar.
- Never a graduated vessel with a fill level (`prefix-vessel-row`, `two-end-vessels` — the running-total family); these jars show temperature, not fill.

## Where it lives
- Setting: `pantry-run` (bins or a shelf, the partitions riding the run) by default; a bathroom / kitchen / hearth variant of a narrowing place for the other hosts.
- Performer: any cast human (a wide recoiler reads best: Ben, Bruno, Leo).
- Implementation props: `high-water-peg` (the best valid midpoint so far, when the search keeps an answer), `cross-empty-slot` (an empty open part = not found), `open-lids-behind` is never used here (the partition, not lids, marks the discard).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a narrowing vessel run on a plain neutral studio ground: three-quarter view, straight front view, side profile, a 200-px thumbnail crop, and a strip of three states — too hot (steam on the middle open jar, one bare canon chibi hand flat on it, no body); too cold (frost on the middle open jar, the hand on it); second halving (both partitions in, one jar open between them, earlier grooves on the floor). A shelf of seven identical clear glass jars graded from frost-rimed at one end to steaming at the other; two plain wooden sliding partitions in floor grooves, one slid in to close off three jars.
[DETAIL] Jars 20 by 12 cm, clear glass, lids off; frost a white rime #F2F7FA, steam thin white wisps; no glow. Partitions pale oak #D8B98A, head height, 3 cm thick; the closed-off part exactly half of what was open; the tested jar at the exact middle of what remains.
[NEGATIVE] No text, no numerals, no characters beyond the hand, no room, no lamp, no stairs, no glow or coloured light, no fill levels in jars, no dials, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A narrow pantry corridor: one long shelf along the side wall holding seven identical clear glass jars, lids off and every jar empty — no fill level anywhere — graded from frost-rimed at one end to steaming at the other. The corridor's side walls are plain pale-oak sliding partitions in stacked floor grooves; one has slid in to close off three jars, dim behind it, the open half standing wider. Earlier groove pairs on the floor, each half as far apart as the last. One rug underfoot. Nothing else salient: no numerals, no lamp.
[BEACON:too-hot-too-cold] Canonical Ben alone — exact big frame, navy hoodie with badge, warm face, pink donut retained in one hand, costume and palette from his supplied character sheet: a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; his free bare hand flat on the steaming middle jar, head jerked back, brows up, mouth open, shoulder already pushing the hot-side partition, weight off the rejected side.
[TONE] Held-breath focus, warm neutral key light from the doorway raking down the run at 45°; at most seven salient elements. No other character, generic person, anonymous avatar or grey mannequin; no text beyond canonical costume details, no numerals, no glow or coloured light, no fill levels in the jars.
```

## For the room author
- Reference: `[BEACON:too-hot-too-cold performed by <Human>]` with `setting: pantry-run`; state the host (graded vessels / shower / coffee / oven / wall heat lamp / numeral-free thermostat) and the polarity (too hot / too cold) in the spec; adjacent rooms rotate host and polarity.
- Paste block (verbatim): **a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; one bare hand on it**
