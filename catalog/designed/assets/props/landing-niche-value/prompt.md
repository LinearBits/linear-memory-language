# Landing niche — `landing-niche-value`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A small hollow in the wall at chest height on every stair landing, holding a few pebbles (or one number tile) — the number that belongs to that landing.

## What it means in a room
- **Stable meaning:** `node.val` — the value compared at the node. Each landing has a small wall niche or sill at chest height holding one countable group (≤4 pebbles, or one numeral tile when values must be read); the `split-staircase` performer's head tilts from the niche to the chosen flight; the target rides on the chest tag or open palm.
- **What the student infers:** `if target < node.val: go left else go right`
- **Reads at thumbnail by:** one small rectangular recess in the landing wall at chest height with a small countable cluster on its sill; one niche per landing, same place on every landing.

## Canonical look — the spec every render must match
- The niche: the `stairwell-landing` sheet's own recess — 25 cm wide × 25 cm tall × 15 cm deep, flat sill, square edges softened; its sill at 120 cm above the landing floor; cut into the same cream plaster as the wall (#EDE3D1), no frame, no shelf board, no door.
- Position: centred on the wall panel the landing faces as you descend, between the two flight mouths; one niche per landing, identical on every landing.
- Contents, countable form: 1–4 smooth grey river pebbles (#8C8C88), each 4 cm, lying in one tidy cluster on the sill — the count is the value.
- Contents, readable form (only when values must be read): one square numeral tile, 10 cm, pale maple (#D8B98A) with one dark slate (#2F3A44) numeral 0–9, standing against the niche's back wall; never more than one tile, never a tile and pebbles together.
- Never empty: an existing landing always holds its value; absence of a node is the capped rail (`rail-end-cap`), not an empty niche.
- Deliberately absent: no lamp, no candle, no door, no glass, no second group, no writing.

## States & variants
- `pebbles-1` … `pebbles-4` — one to four pebbles on the sill.
- `tile` — a single numeral tile standing in the niche.
- Never empty; never both forms at once.

## Never
- Never a lamp, candle, or glow in the niche (light is never an encoding; the lantern corridor's lamps are `lantern-corridors`' own).
- Never a basket (`minion-basket` = returned value), never a jar (running total / memo), never a tag on a hook (`key-cabinet`).
- Never the target: the target value rides on the performer's chest tag or open palm, never in a second niche.
- Never more than four pebbles; never two tiles; never tile plus pebbles.
- Never a niche on the flight itself or at floor level; never a second niche per landing.
- Never a checker chip in the niche (`checker-chip-state` is a stored grid cell) — a tree value is pebbles or one tile.
- Never confused with the `climb-picture` (a framed picture on a side wall) — the niche is a recess with loose objects, unframed.

## Where it lives
- Setting: `stairwell-landing` only.
- Rides under `split-staircase` (the performer's head tilts from the niche to the chosen flight) or under the depth-scale body in non-BST tree rooms.
- Attaches with: `rail-end-cap` (the same landing's null children).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a landing wall niche, alone on a plain warm-grey studio ground: a section of warm-neutral plaster wall with one rectangular recess at chest height, three smooth grey pebbles clustered on its sill — three-quarter view, straight-on front view, side profile showing the recess depth, and a 200-px thumbnail crop. A state strip: the same niche with one, two, three, four pebbles, and a final niche holding one square maple tile with a single dark numeral standing against its back.
[DETAIL] Recess 25 × 25 × 15 cm, sill at 120 cm, softened square edges, plaster #EDE3D1, no frame. Pebbles river-smooth, 4 cm, #8C8C88. Tile 10 cm square, maple #D8B98A, numeral #2F3A44. Door-side key light raking across the recess so the sill casts a short shadow.
[NEGATIVE] No text beyond the one numeral, no characters, no room, no lamp or candle, no glass, no jar, no basket, no glow, no second group, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A stairwell landing: a warm-oak split staircase dividing in two at each landing, three landings below the entry visible, cream plaster walls; empty, no characters.
[SUBJECT] On the wall that each landing faces, between its two flight mouths, one rectangular recess at chest height; the nearest holds three grey pebbles on its sill, the landing below holds two, the one below that holds four. The door-side key light rakes into the nearest recess and shadows the pebbles.
[DETAIL] Niches 25 × 25 × 15 cm in plaster #EDE3D1; pebbles #8C8C88; staircase oak #B07F4A. Calm: staircase, three niches, walls, floor — at most seven salient elements.
[NEGATIVE] No people, no lamps in the niches, no numerals unless one tile, no glow, no jars, no baskets, no framed picture near the niches.
```

## For the room author
- Reference: `props: [landing-niche-value: three pebbles in the landing's niche]` (or `…one numeral tile`). In `[MODIFIERS]`/`[DATA]`: "a chest-height wall niche on the landing holding three pebbles; the performer's head tilting from the niche to the chosen flight; the target on the chest tag / open palm".
- Density: free (built into the landing wall).
- No §3.6 paste block (props carry none); under the BST beacon the block is: `[BEACON:split-staircase performed by <HUMAN>] a stairwell whose staircase splits in two at each landing, at most three landings visible; at a landing, one boot on one flight, the other flight dark, roped, or folded flat; a flat palm toward it`.
