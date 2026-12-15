# Stream k-trough — `stream-k-trough`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A flat stretch of conveyor belt with a few parcel-sized dips in it: a new parcel drops into the nearest dip and the oldest one tips off the far end down a chute — only the last few ever sit on it.

## What it means in a room
- **Stable meaning:** a fixed-size window over a stream — the belt runs through a flat troughed section with exactly k parcel-sized depressions (k ≤ 4); the newest parcel has just dropped into the near depression and the oldest is tipping off the far end down a floor chute; flat, no upright frame (frames are `sliding-window`), no size order, no bin (a bin below a shelf is the heap's). The same idea in the pantry is the turntable (`lazy-susan-ring-buffer`) — the setting decides.
- **What the student infers:** `q.append(x); if len(q) > k: q.popleft()` — keep the last k; the running sum adjusts by the one that fell off.
- **Reads at thumbnail by:** a waist-high belt with a short row of k seated cube parcels and one parcel tilting off its far end into a floor chute; a flat profile with no frame above it.

## Canonical look — the spec every render must match
- The conveyor (the `conveyor-slot` setting): a straight belt 45 cm wide at sill height (80 cm), dark matte rubber #2B2B2B on a rolled-steel frame #7A7F85; parcels arrive through a rectangular 50 × 40 cm wall slot behind it.
- The trough section: a rigid flat segment of the belt line, same width, carrying **exactly k** square depressions in one row along the travel direction — k = 3 by default (canon choice); k is 2, 3 or 4, never more, never one.
- Each depression: 28 cm × 28 cm (a hand's clearance round a 25 cm parcel), 4 cm deep, flat bottom, soft-rounded rim, spaced 5 cm apart; all identical.
- Parcels: plain kraft cubes 25 cm, #C59A66, matte, edges softly rounded, closed — no tape cross, no band, no labels, no arrows, no numerals; all parcels the same size (no size order).
- Staging: one parcel seated in every depression; the newest has just dropped into the NEAR depression (a hair above its bottom, a short shadow under it); the oldest is tipping off the FAR lip, tilted 30°, sliding onto an open sheet-metal chute (#7A7F85) that slopes from the far lip down into a rectangular opening in the floor; the chute's mouth is open, nothing stands under it.
- Flat: nothing rises above the parcels — no frame, no hood, no arch, no gate.
- Deliberately absent: no bin, no basket, no tray at the far end; no tiers, no shelf; no counter, no dial; no numerals on parcels; no second trough.

## States & variants
- **k = 2, k = 3 (default), k = 4:** the depression count is the window size; render the strip of all three.
- **Window full + one tipping (default):** k seated, one parcel mid-tip at the far lip.
- **Filling:** fewer than k depressions filled from the near end, none tipping — the first k arrivals.

## Never
- Never an upright glassless wooden frame standing on or over the belt — that is `sliding-window` / `two-windows`; never a hand on an upright.
- Never a bin, basket or tray catching the fallen parcel (a bin below a shelf is the heap's `shelf-rank`; a basket is a returned value); never a size-ordered row (the `trophy-shelf`).
- Never a turntable (`lazy-susan-ring-buffer` is the pantry's form of the same idea); never a rope-line of people (`ticket-hallway`).
- Never more than four depressions; never an empty depression between filled ones; never parcels stacked.
- Never a glow, numerals or arrows on the belt; never the word "window" in copy for this asset.
- Never confuse with `peek-flap` (the wall slot's flap) or `armful-batch` (parcels lifted in an armful).

## Where it lives
- Setting: `conveyor-slot` (stream), usually nested as furniture inside the room of the kept structure.
- Rides under: any human anchor at the belt; the accumulation modifier (running sum) rides beside it as a graduated vessel in hand.
- Attached props: `peek-flap` (the same slot), `armful-batch`, `lashed-pair` (a parcel carrying a pair), `output-bench`.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet on a plain neutral studio ground: a short free-standing section of waist-high conveyor — dark rubber belt on a grey steel frame — whose middle is a flat rigid trough with three identical square depressions in a row; a plain kraft cube parcel sits in each, the near one just dropped, the far one tipping at 30° off the far lip onto a short open sheet-metal chute that slopes down to the ground. Views: three-quarter hero, straight-on front, side profile showing the flat top and the tipping parcel, a 200-px thumbnail crop, and a three-frame strip of k = 2, 3, 4 depressions.
[DETAIL] Belt 45 cm wide, 80 cm high, rubber #2B2B2B, frame #7A7F85; depressions 28 cm square, 4 cm deep, 5 cm apart; parcels 25 cm kraft cubes #C59A66, no tape, no band; chute #7A7F85, open mouth.
[NEGATIVE] No text, no numerals, no arrows, no characters, no room, no upright frame, no bin or basket under the chute, no shelf, no size order, no stacked parcels, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Empty stream room, no characters. A belt at sill height runs from a rectangular 50 × 40 cm wall slot on the far wall toward the camera; parcels arrive through the slot under a hanging black rubber flap. Plain plaster walls, plank floor, one small framed picture on a side wall, a small rug with one full stripe edge clear.
[SUBJECT] Mid-room the belt passes through a flat rigid trough with exactly three square depressions, a plain kraft cube parcel seated in each, the near one just dropped, the far one tipping off the far lip down an open sheet-metal chute into a rectangular opening in the floor — nothing beneath it.
[DETAIL] Belt #2B2B2B 45 cm wide at 80 cm on a #7A7F85 frame; depressions 28 cm square; parcels 25 cm kraft #C59A66, no tape; chute #7A7F85.
[NEGATIVE] No characters, no upright frame, no bin or basket under the chute, no size order, no numerals, no glow, no second light; at most seven salient elements.
```

## For the room author
- Density: free (a section of the conveyor the setting already runs).
- Reference as `props: [stream-k-trough]` in a spec whose furniture includes `conveyor-slot`; in `[MODIFIERS]` write "the belt runs through a flat trough of exactly k=<2|3|4> depressions, a parcel seated in each, the newest just dropped into the near one, the oldest tipping off the far lip down a floor chute — no frame, no bin". Say parcel slot, never window. No paste block exists (not a beacon).
