# Taller arrival — `taller-arrival`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A taller person walks up to the open end of a row of people lined up by height, and everyone there who is shorter steps out of the way.

## What it means in a room
- **Stable meaning:** Monotonic stack: pop until order is restored
- **What the student infers:** `while stack and stack[-1] < x: stack.pop()`, then push `x`; each popped one is answered by the arrival
- **Reads at thumbnail by:** silhouette (class S) — a receding row of identical figures stepping up in height with a gap opening at its near end: the shorter figures there stepped a half-pace sideways out of the line, and a taller striding figure arriving at that end. The gap and the height difference are shape, so it survives grayscale and profile.

## Canonical look — the spec every render must match
- The row is the `height-lineup` asset: **2–3 different canonical cast humans**, canonical faces, hair, costumes, and palettes intact, in one straight row by height **receding in depth from its exposed near end**. The reference plate uses Tya, Dex, and Ness; generic people and grey mannequins are forbidden.
- **The performer's height is the arriving value**: the yielding cast members at the exposed end are visibly shorter than the performer. The reference is the full-pop variant: H is taller than Tya, Dex, and Ness, so all three yield.
- Yielding figures (sheet: 2, canon choice; 1–3 is the range): each has **stepped a half-pace (35 cm) sideways out of the line** so the gap reads at thumbnail, a half-turn away, shoulders down, brows soft, lids down, mouth flat, weight on the outside foot. Unmoved figures keep the waiting posture: brows level, hands at the sides, weight even.
- The arrival: **H mid-stride toward the exposed end**, canonical navy detective shirt, gold badge, black trousers, and brown boots intact; chest forward, chin up, brows up, mouth closed with the corners up. He is within arm's reach of the exposed end.
- Sheets and in-situ plates use only H, Tya, Dex, and Ness. Identity is a retrieval anchor, never the value; relative height, arrival direction, the exposed-end gap, and yielding posture carry the algorithm.
- All on the floor: no platform, no rope, no shelf, no bin. The exposed end is the near end; the row runs away from the camera so a mirrored render still reads.
- Deliberately absent: no objects being pushed, no numbers on anyone, no hats or colours on the row, no gap deeper in the line.

## States & variants
- Yielded count — 1, 2 (sheet default), or 3 figures stepped aside.
- Row count — 2 to 3 canonical cast humans, all different.
- Instant — arrival still one stride out (the gap just opening) or the arrival's foot landing in the exposed slot (the yielded figures fully aside); the still shows the first.
- Performer height — set per room: taller than the yielded and shorter than any unmoved value; the reference deliberately shows every figure yielding to H.

## Never
- Never objects on a shelf and never objects stepping aside — that is `shelf-rank` on the `trophy-shelf`; the monotonic stack is people on the floor.
- Never a `height-lineup` alone: without an arrival no cast human stands within arm's reach of the exposed end and no figure is mid-step-aside.
- Never a `plate-tower` (a monotonic stack is not the plain stack) and never a `ticket-hallway` rope-line (that is a queue in arrival order).
- Never an anonymous or repeated human inside the row; never a second arrival at the exposed end.
- Never a gap in the middle of the row and never an item taken from the row in a closed hand — a gap plus a held item is `greedy-grab`.
- Never a bin under the yielded figures, never a basket, never a glow on the arrival.

## Where it lives
- Setting: the lineup stands on the open floor of the room that delivers the values — `pantry-run` (array) or `conveyor-slot` (stream); never the `plate-tower` room.
- Rides under: any human performer whose frame gives the height the value needs — Ben (big frame, one-handed beacon), H, Bruno for a tall value; Tya, Leo for a short one.
- Data: `height-lineup` (one DATA group). Implementation props: `high-water-peg` beside the row.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Wide reference plate on a plain neutral studio ground: Tya, Dex, and Ness begin as a height-ordered line receding from its exposed near end. H approaches that end from the right, chest forward and chin up. Tya, Dex, and Ness have stepped a clear half-pace sideways out of the line, half-turned away, shoulders down, hands at their sides, leaving one visible gap.
[DETAIL] Preserve every canonical face, hairstyle, costume, badge, glasses, and palette. H is the tallest arrival; Tya, Dex, and Ness carry the yielding posture. Relative height, approach direction, and the empty exposed-end gap must read at thumbnail.
[NEGATIVE] No text or numerals, no generic humans, no grey figures, no mannequins, no duplicate cast member, no shelf, rope, bin or platform, no held objects, no glow or beams, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A pantry room with a long run of identical unnumbered wooden bins along one side wall. On the open floor Tya, Dex, and Ness form a height-ordered row and yield a half-pace sideways from its exposed end. H approaches that end from the opposite side, facing them, chest forward and chin up. A plain wall post with one sliding peg stands beside the row. Nothing else.
[TONE] Steady craft, warm neutral key light from the doorway raking at 45°; at most seven salient elements. No text, no second light, no glow.
[NEGATIVE] No generic humans, grey figures, mannequins, duplicate cast members, text or numerals, shelf, rope, second light, glow, or extra props.
```

## For the room author
- Reference: `[BEACON:taller-arrival performed by <HUMAN>]` after the performer's `[CAST]` block · `data: height-lineup` · `props: [high-water-peg]` · `setting: pantry-run` or `conveyor-slot`.
- Paste block (verbatim, begins the `[BEACON]` block): `a receding height-ordered row of canonical cast humans; at its exposed end a taller canonical arrival strides toward them while shorter values yield a half-pace sideways`
- Then one mid-action clause (how many have yielded, the arrival's height against them) and the face tell: brows up, mouth closed with the corners up, chin up, chest forward, mid-stride; yielding figures by posture only.
