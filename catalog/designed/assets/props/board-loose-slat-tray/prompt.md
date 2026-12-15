# Loose slat tray — `board-loose-slat-tray`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A shallow wooden tray of jumbled coloured sticks sitting by the door, while the big board on the wall already has its sticks laid neatly in order.

## What it means in a room
- **Stable meaning:** the unsorted input and `intervals.sort(key=start)` before the sweep — a shallow tray of jumbled coloured slats at the door-side depth station, no hand on it; the board beyond already holds its slats laid in order along the ledges — the hand-off is the empty place on the tray matching the last slat laid.
- **What the student infers:** `intervals.sort()` first; then the sweep or merge on the sorted run.
- **Reads at thumbnail by:** a low tray of criss-crossed sticks near the camera against the ordered horizontal slats on the board behind — mess near, order far.

## Canonical look — the spec every render must match
- Tray: rectangular, 60 cm × 40 cm, rim 4 cm tall, 1.5 cm thick walls, flat bottom, square corners softened 2 mm; plain pale beech #D8B98A, matte oil finish, no handles, no lining, no markings (canon choice).
- Slats: the `hotel-booking-board`'s own bookings — smooth painted wooden slats, 3 cm tall × 2 cm deep, lengths in whole multiples of the board's 12 cm groove pitch (12 to 72 cm, one to six pitches); the setting's fixed palette only: teal #3E8E8A, coral #D9715A, mustard #D8A640, plum #8A5A8C; no writing, no numerals, no pins on tray slats.
- Jumble: five to seven slats in the tray, crossed at angles, some overlapping, one tilted against the rim — visibly unordered; never parallel, never graded.
- Stand: the tray lies flat on a low plain side table at knee height (45 cm), pale beech to match, just inside the door on the near side wall — the door-side depth station.
- No hand on it, no cast portrait cards on the tray's slats (portraits are pinned only on the board's laid slats).
- The board beyond (`hotel-booking-board`): its slats lie parallel along the ledges in sorted order; the hand-off is one visibly empty place in the tray's jumble the size of the last slat laid.
- Deliberately absent: no keys in the tray, no brass rod, no pegboard, no numerals, no lid, no second tray, no basket.

## States & variants
- **Jumbled full:** the tray before the sweep — all slats present, crossed.
- **One place empty (default in-situ state):** the jumble with one slat-shaped gap where the last laid slat was lifted, the board holding that slat in order.
- **Near empty:** two or three slats left crossed; never fully empty (an empty tray reads as nothing).

## Never
- Never a hand in or on the tray (helper staging is handless; the performer's hands are at the board).
- Never ordered, parallel or graded slats in the tray — that is the board's job, and a graded row with a gap is `greedy-grab`.
- Never a basket (`minion-basket`, a returned value); never a tray of set tiles (`output-bench`, the string output); never a plate tower; never a shelf (`shelf-rank`, the heap's size order).
- Never keys, a round blank tag, a brass rod or a pegboard in or near the tray (`booking-board` hardware stays on the board; the pegboard is `key-cabinet` only).
- Never numerals, pins, portrait cards or writing on tray slats; never a fifth slat colour; never slats on the floor.
- Never placed deep in the room — it stands at the door-side station, the board deep toward the light.

## Where it lives
- Setting: `hotel-booking-board` (intervals / ranges) only.
- Rides under: the `booking-board` beacon (any human performs the sweep or merge at the board).
- Attached props: none beyond the board's own slats; the sorting modifier (a naturally ordered collection) is the board's laid slats.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet on a plain neutral studio ground: a shallow rectangular pale-beech tray holding six smooth painted wooden slats of four colours and different lengths, crossed and jumbled at angles, one leaning on the rim, one slat-shaped empty place among them. Views: three-quarter hero, straight-on front from above the rim, low side profile showing rim height and slat thickness, a 200-px thumbnail crop, and a three-frame state strip: (a) jumbled full, (b) one place empty, (c) three slats left.
[DETAIL] Tray 60 × 40 cm, rim 4 cm, matte oiled beech #D8B98A, no handles; slats 3 cm tall × 2 cm deep, 12–72 cm long in 12 cm steps, matte teal #3E8E8A, coral #D9715A, mustard #D8A640, plum #8A5A8C; no pins, no marks.
[NEGATIVE] No text, no numerals, no characters, no hands, no room, no keys, no brass rod, no pegboard, no basket, no tiles, no ordered or parallel slats, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Empty intervals room, no characters. On the far wall, a plain pale-beech booking board: horizontal ledges, shallow vertical grooves at a 12 cm pitch, smooth coloured slats lying parallel along the ledges in order, a vertical brass rod standing in the grooves, one brass key with a round blank tag on a hook at each row's end, no writing. Plain plaster walls, plank floor, one small framed picture on a side wall, a small rug with one full stripe edge clear.
[SUBJECT] Near the doorway on the side wall, a low pale-beech side table at knee height carries a shallow tray of five jumbled crossed slats in the board's own four colours and whole-pitch lengths, one slat-shaped place empty, no hand near it.
[DETAIL] Tray 60 × 40 cm beech #D8B98A; slats 3 × 2 cm, 12–72 cm, teal #3E8E8A, coral #D9715A, mustard #D8A640, plum #8A5A8C.
[NEGATIVE] No characters or hands, no keys in the tray, no brass rod off the board, no pegboard, no basket, no ordered slats in the tray, no glow, no second light; at most seven salient elements.
```

## For the room author
- Density: free (the room's staged input on a door-side table).
- Reference as `props: [board-loose-slat-tray]` in a `setting: hotel-booking-board` spec under `[BEACON:booking-board performed by <human>]`; in `[MODIFIERS]` write "door-side station: a shallow tray of jumbled coloured slats on a low table, no hand on it, one slat-shaped place empty; the board beyond holds its slats laid in order — sort first". No paste block exists (not a beacon).
