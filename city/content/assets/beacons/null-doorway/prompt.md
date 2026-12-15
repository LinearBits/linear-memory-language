# Mr. Null through a doorway — `null-doorway`
> Family: beacons · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A real open doorway at the far end of one straight line of blank floor tiles, with a flat kid-sized TV-static cut-out standing perfectly still in it, staring back down the line.

## What it means in a room
- **Stable meaning:** That placement or choice is invalid
- **What the student infers:** the constraint check fails here — `if not valid(choice): continue`
- **Reads at thumbnail by:** its setting (class D) — a checkerboard floor with one straight strip of blank tiles running away from the camera to an open door frame, and a hard-edged static-filled child silhouette filling that frame. The strip, the frame and the flat cut-out are silhouette; the static is the one non-warm texture in the room.

## Canonical look — the spec every render must match
- **The doorway** is built, not magical: a plain painted timber door frame — jamb 10 cm, opening 80 × 190 cm, off-white satin (#EDE7DA) (canon choice) — with a **threshold** and a **hinged plain door leaf swung fully open** away from the camera against the wall beyond. For a row or column the frame is set **in the room's wall**; for a diagonal it stands **free on the floor**, its jamb bolted to the tiles with visible bolt heads, a threshold, the same door swung open — the only strange thing is who stands in it.
- **Mr. Null**: a **child-sized (110 cm), child-shaped flat cut-out silhouette** standing upright, centred in the opening, hard-edged, **zero shading**, filled edge to edge with **coarse high-contrast black-and-white TV static** (pure #000000 / #FFFFFF grain), **two small blank white square eyes**, no mouth, no hand detail, **no shadow of his own**; a plain pale wall (#E9E2D3) behind him. He does nothing, ever: perfectly still, blank, never reacting, never touching anyone.
- **The sightline (binding):** the candidate tile, the doorway and Mr. Null lie on **one straight floor line** — a row, column or diagonal of the `tiled-floor`'s bold checkerboard (the setting sheet's canon: bone #EDE6D6 / charcoal #3A3A3A, 40 cm tiles, 4 mm grout #8C877E, 10 cm oak skirting #B07F4A) — and every tile along that line between candidate and doorway is **drained**: the same tile shape, flat, patternless, matte pale (#D9D2C4), the checker gone. The candidate sits in the **near third** of the plate, the doorway in the **far third**, the line running **away from the camera**, never across it, visibly continuous from the doorway camera.
- **The human at the candidate** (a support performer of this beacon): canonical **Tya** in her pink hoodie, white "T" tee, black trousers, high ponytail, and red high-tops carries the **invalidity recoil** — brows up, lids wide, mouth pulled tight, head pulled back, the piece held back against the chest in the withdrawn hand, weight back and away from the doorway. Mr. Null himself is rendered, because his body is the prop; no generic stand-in appears.
- At most **one** Mr. Null per room; he is the **only static-textured thing** in the room; he costs one salient element and no character slot.
- Deliberately absent: no bar, no boards, no rope, no glow, no beam through the door, no second static, no text.

## States & variants
- Line — row or column (frame in the wall) / diagonal (free-standing bolted frame).
- Piece at the candidate — whatever the placement is (a queen-like peg, a tile, a chip) held back against the stand-in's chest.
- Door leaf — swung open away (always open).
- none further; Mr. Null has no states and never moves.

## Never
- Never barred with a striped bar or sawhorse — that is `barrier`; never boarded — that is the `trap-door`; Mr. Null stands in an **open** doorway and the two never share a wall.
- Never the recoil body and the `sad-return` walker as one figure — the recoil stands at the candidate; the returner walks a **different** row back.
- Never the hand left on the tested thing with the mouth open — that is `too-hot-too-cold`; here the hand is withdrawn holding the piece, mouth tight.
- Never a drained tile for a blocked cell, a missing tile, or an empty slot — drained tiles are Mr. Null's sightline only; blocked cells are maze panels, emptiness is the bare slot.
- Never a glow, a beam, a shadow or a second static texture; never Mr. Null anchoring, reacting, touching, or as the witness; never two of him.

## Where it lives
- Setting: `tiled-floor` (placements on a grid — the attack line); the doorway stands in a wall or free on the floor for a diagonal.
- Rides under: Mr. Null (owner, marker) with a human support performer at the candidate carrying the recoil; the room's anchor is another owner or beacon (often Badger's maze or `sad-return`).
- Implementation props: `skirting-bounds` (the checkerboard stops at the skirting), `checker-chip-state` (a stored cell is a chip patterned like the floor, never cut out of it).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of the null doorway on a plain neutral studio ground: a short strip of bold bone-and-charcoal checkerboard floor with one straight line of drained, flat, patternless pale tiles running away from the camera to a plain off-white timber door frame with a threshold, its door leaf swung open away; centred in the opening a child-sized flat cut-out silhouette filled edge to edge with coarse black-and-white TV static, two small blank white square eyes, no mouth, no shadow, a plain pale wall behind. At the near end canonical Tya holds a small peg back against her chest, head pulled back. (1) three-quarter hero, (2) front view straight down the line, (3) side profile showing the cut-out's flatness, (4) a 200-px thumbnail crop, (5) a strip: the frame set in a wall; the frame free-standing on the diagonal with bolted jamb.
[DETAIL] Frame off-white (#EDE7DA), jamb 10 cm, opening 80 × 190 cm; cut-out 110 cm, hard-edged, zero shading, pure black and white grain; drained tiles matte (#D9D2C4); checker bone (#EDE6D6) / charcoal (#3A3A3A), 40 cm tiles, 4 mm grout (#8C877E); stand-in in cream tee (#F2EFE6), blue trousers (#3B5A8A), short brown hair (#5A3A22), warm mid skin (#D9A27E), full expressive face; face tell — brows up, lids wide, mouth pulled tight, head pulled back, weight back and away from the doorway.
[NEGATIVE] No text or numerals, no generic human or extra cast member, no bar, boards or rope, no glow or beam, no second static, no shadow under the cut-out, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] The tiled floor room with Tya as its only human: a bold bone-and-charcoal checkerboard floor of 40 cm tiles stopping a hand's width short of warm-neutral plaster walls behind a plain 10 cm oak skirting strip, key light from beside and above the doorway raking at 45°, deep focus. From a candidate tile in the near third, one straight column of drained, flat, patternless pale tiles runs away from the camera to an open off-white door frame set in the far wall, its door leaf swung open; centred in it a child-sized flat static-filled cut-out with two blank white square eyes stands perfectly still, a plain pale wall behind it. At the candidate tile Tya holds a small peg back against her chest, brows up, lids wide, mouth pulled tight, head pulled back, weight away from the door. Nothing else.
[TONE] Held-breath focus, cool-neutral key light from the doorway raking at 45°; at most seven salient elements. No text, no glow or beam, no second static.
[NEGATIVE] No generic human or extra cast member, no text or numerals, no bar, boards or rope, no glow or beam, no second static, no second light, no extra props.
```

## For the room author
- Reference: `null_marker: null-doorway` with `setting: tiled-floor`; the recoil human is a support performer — `[BEACON:null-doorway performed by <HUMAN>]` at the candidate; Mr. Null's `[NULL]` block; `props: [skirting-bounds, checker-chip-state]` as needed.
- Paste block (verbatim, begins the `[BEACON]` block): `an open door frame standing on one straight line of drained, patternless tiles from the candidate tile; Mr. Null (block (a)) filling it; no other static anywhere`
- Mr. Null's own block (verbatim, in `[NULL]`): `Mr. Null — a child-sized, child-shaped flat cut-out silhouette standing upright, hard-edged, zero shading, filled edge to edge with coarse high-contrast black-and-white TV static; two small blank white square eyes; no mouth, no hand detail, no shadow of his own; a plain pale wall behind him.`
- Then the recoil recipe for the human at the candidate: brows up, lids wide, mouth pulled tight, head pulled back, the piece held back against the chest in the withdrawn hand, weight back and away from the doorway.
