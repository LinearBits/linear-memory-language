# Greedy grab — `greedy-grab`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A person grabbing the best thing out of a row of things lined up by size, leaving a hole in the row where it was.

## What it means in a room
- **Stable meaning:** Greedy choice: the locally best pick every step, never revisited.
- **What the student infers:** order by the key (size, position, a sorted collection from §3.3), take the best, move on — no lookback.
- **Reads at thumbnail by:** its setting (class D) — a graded horizontal row of like objects with one visible gap, one item in one closed hand beside it. Survives grayscale and profile.

## Canonical look — the spec every render must match
- A performed beacon with its own furniture: a **graded horizontal row of objects** plus the performer's one closed hand.
- **The row:** seven like objects (canon choice) in one straight horizontal row on a counter or low table at hip height, graded **by size** — the same object small to large (canon) — or **by position** (identical objects, the frontmost is best). Canon sheet object: plain round lidded tins, matte terracotta #C4704F with a slightly darker lid #A85A3C, from 8 cm to 28 cm tall in even steps, 6 cm apart. The gradient must be readable at thumbnail: each step at least 15 % larger than the last.
- **The gap:** one slot in the row visibly empty — the footprint of the taken item on the counter, neighbours untouched, **the row not closed up**. Canon: the largest item (the best) is gone from its end slot; by position, the frontmost.
- **The item in hand:** the taken item already in **one closed hand**, lifted clear of the row; the other hand already reaching for the next.
- **Counter:** plain pale wood #D8C3A0, 90 cm high, long enough for the row with a margin of one slot at each end.
- **Face & body (the working recipe):** decisive grab — brows high and relaxed, eyes on the item in hand (not the row), open grin, chest out, weight rocked onto the front foot, the grabbing hand closed, the other hand reaching.
- **Performer (canon choice):** canonical Tya, matched exactly to `Tya.png`; never a generic substitute or mannequin.
- **Deliberately absent:** no bin, no output row, no shelf, no numerals on the objects, no second hand on the row, no readable text.

## States & variants
- **Graded by size** (canon): one object kind, small to large, largest taken.
- **Graded by position:** identical objects in a row, the frontmost taken, gap at the front.
- **Object kind:** the room's own data kind may replace the tins (jars, parcels, blocks); the row, the gap and the one closed hand never change.

## Never
- Never a sorted run without a gap and without a hand on it — that is the sorting modifier (staged data), not greedy.
- Never a vertical shelf, a bin below or an output row beside — that is the heap's `shelf-rank`; greedy is a horizontal row, a gap, no bin; the greedy slot never refills.
- Never two hands on a held-out basket — that is `minion-basket`; greedy is one closed hand on one item.
- Never an item set down on a stool or saucer beside a graded row — a gap in a graded row plus an item set aside is this beacon's silhouette and must not be borrowed by `high-water-peg`.
- Never an item tucked under the arm with two bins disturbed (`under-arm-temp`); never an empty bin presented as the greedy gap (`cross-empty-slot` is a lid-open bin with nothing taken and no matching item anywhere).
- Never a second figure reaching into the row; never the eyes on the row.
- Never glow, beams or light as the meaning; never a label.

## Where it lives
- Settings: `pantry-run` (a graded row of jars on the counter — the canon home), `hotel-booking-board` (a graded tray of slats beside the board), any setting that can hold one graded row at hip height.
- Rides as: anchor (paradigm rung); the sorting modifier supplies the graded row as staged data.
- Props: none attach; `open-lids-behind` may sit on the bin run behind it; `high-water-peg` and `under-arm-temp` are banned in frame with it.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet on a plain neutral studio ground: canonical Tya, matched exactly
to the supplied Tya character reference, at a pale wooden counter carrying
a graded horizontal row of objects (size or front position), one item already in one
closed hand, a visible gap where it stood, the rest untouched — seven matte terracotta
lidded tins small to large, the largest lifted in Tya's closed hand. Panels:
three-quarter view, front view, profile view, a 200-px thumbnail crop, and a strip of two
states (graded by size, largest taken; identical tins graded by position, frontmost taken).
[DETAIL] Tins 8 to 28 cm tall in even steps, 6 cm apart; the gap an empty footprint, the
row not closed up. Face: brows high and relaxed, eyes on the tin in hand not the row, open
grin, chest out, weight on the front foot, the other hand already reaching for the next.
Canon chibi proportions.
[NEGATIVE] No text or numerals on the tins, no generic character, no mannequin, no second figure, no
room, no bin, shelf or output row, no basket, no glow or beams, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A calm pantry: a long pale counter along one wall with a graded row of seven
terracotta lidded tins small to large, identical unnumbered bins above it.
[BEACON:greedy-grab] Canonical Tya alone, matched exactly to the supplied Tya reference, at the
counter: a graded horizontal row of objects (size or front position), one item already in
one closed hand, a visible gap where it stood, the rest untouched — the largest tin lifted
clear, its empty footprint in the row, the other hand reaching for the next. Face: brows
high, open grin, eyes on the tin in hand, chest out, weight on the front foot.
[TONE] Warm triumph, golden key light from the doorway; room otherwise quiet; at most
seven salient elements. No text, no bin, no shelf, no glow, no extra props.
```

## For the room author
- Reference: `[BEACON:greedy-grab performed by <HUMAN>]` — then the paste block verbatim, one action clause (what was just taken, what the free hand reaches for next), and the face tell "eyes on the item, a gap left in the row".
- Paste block (verbatim): `a graded horizontal row of objects (size or front position), one item already in one closed hand, a visible gap where it stood, the rest untouched`
- Note the sorting modifier in `[MODIFIERS]` (the row arrives graded); never list `high-water-peg` or `under-arm-temp` in `props:` with it.
