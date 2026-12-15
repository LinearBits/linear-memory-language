# Peek flap — `peek-flap`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
The rubber flap over the wall slot where parcels come in, lifted just enough with fingertips to see the next parcel waiting — without pulling it through.

## What it means in a room
- **Stable meaning:** `peek()` vs `next()` / `hasNext()` — the slot's rubber flap propped up by the anchor's own fingertips so the next parcel is fully visible in the opening but still beyond the threshold; the parcel just taken in the near hand; an empty opening under the propped flap = `hasNext()` false.
- **What the student infers:** the iterator exposes the upcoming element without advancing.
- **Reads at thumbnail by:** a dark rectangular flap hinged up at an angle over a wall opening, with one cube parcel framed inside the opening behind the sill; the flap's raised wedge against the pale wall.

## Canonical look — the spec every render must match
- The wall slot (the `conveyor-slot` setting): a rectangular opening in a plain plaster wall, 50 cm wide × 40 cm tall, its sill at belt height (80 cm); the belt runs out of it into the room; the opening is lined with 3 cm dull steel #7A7F85 and its sill lip is the **threshold**.
- The flap: one sheet of matte black rubber #262626, 50 cm wide × 40 cm tall, 8 mm thick, hinged along the opening's top edge; hangs flat and closed by default, bottom edge resting 3 cm below the sill, corners slightly curled outward from use; no slit, no fringe strips, no logo, no transparent panel.
- Propped: the flap's bottom edge lifted to 30° from the wall — high enough to see the whole opening — held only by a hand's fingertips at its lower corner nearest the anchor; the flap bends in a gentle curve, not a crease.
- The next parcel: a plain kraft cube 25 cm #C59A66, closed, no tape cross, no band, sitting fully visible in the opening on the belt, its near face still BEHIND the sill — not a millimetre across the threshold; no hand on it.
- The parcel just taken: the same kind of parcel in the anchor's near hand (in-room only).
- Empty state: the opening under the propped flap shows bare belt running back into shadowless plain wall depth — the belt surface plainly lit, nothing on it.
- Deliberately absent: no window pane, no frame, no hinge hardware beyond the top strip, no stick, hook, strap or wedge holding the flap, no light from inside the slot, no numerals.

## States & variants
- **Closed (rest):** flap hanging flat over the opening, bottom edge below the sill.
- **Propped, parcel visible (peek):** flap at 30°, next parcel fully seen behind the sill.
- **Propped, opening empty (`hasNext()` false):** flap at 30°, bare belt in the opening.
- In-room the propping hand is the anchor's own fingertips — on the sheet the raised position is drawn as geometry only, nothing holding it.

## Never
- Never propped by a stick, hook, cord, strap, wedge or a second person's hand; never hooked up on a nail; never tied.
- Never a glazed window, a glassless wooden frame or a counter hatch — frames are `sliding-window` / `two-windows`; never called a window in copy.
- Never the parcel crossing the sill while peeking (that is `next()`); never two parcels in the opening; never a parcel held in the opening by a hand.
- Never a dark, static or glowing opening for empty — the empty state is the bare belt, plainly lit (`cross-empty-slot`); never Mr. Null in the slot (`null-doorway`).
- Never confuse with `stream-k-trough` (the belt's depressions), `armful-batch` (many parcels lifted), or the design machine's feed slot (`bench-slot-lever-lip`).

## Where it lives
- Setting: `conveyor-slot` (stream), usually nested inside the kept structure's room; also the design `workshop-bench` when the iterator is the class being designed (the slot appears full-size on the wall, never on the machine).
- Rides under: any human anchor at the slot; `magnifying-glass` may be the anchor in a structure-star iterator room (the lens on the visible parcel, the other hand's fingertips on the flap).
- Attached props: `stream-k-trough`, `armful-batch`, `output-bench`, `cross-empty-slot`.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet on a plain neutral studio ground: a cut-away wall block containing a rectangular parcel slot at waist height with a steel sill, a short stub of dark rubber belt running out of it, and a matte black rubber flap hung from the opening's top edge. Views: three-quarter hero, straight-on front, side profile showing the flap's angle and the sill, a 200-px thumbnail crop, and a three-frame state strip: (a) flap hanging closed, (b) flap lifted to 30° with one plain kraft cube parcel fully visible in the opening behind the sill, (c) flap lifted to 30° over an empty, plainly lit belt.
[DETAIL] Opening 50 × 40 cm, 3 cm dull-steel lining #7A7F85, sill at 80 cm; flap 50 × 40 cm × 8 mm rubber #262626, hinged along the top edge, corners slightly curled; parcel 25 cm kraft #C59A66, no tape, no band; belt #2B2B2B, 45 cm wide, on a #7A7F85 frame.
[NEGATIVE] No text, no numerals, no characters or hands, no room, no stick or hook propping the flap, no glass, no frame, no light inside the slot, no second parcel, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Empty stream room, no characters. On the far wall a rectangular parcel slot 50 × 40 cm with its sill at 80 cm, lined in dull steel, a 45 cm black rubber belt running from it toward the camera on a grey steel frame. Plain plaster walls, plank floor, one small framed picture on a side wall, a small rug with one full stripe edge clear.
[SUBJECT] The slot's black rubber flap is raised to 30° and one plain kraft cube parcel sits fully visible in the opening, its face just behind the sill, nothing holding the flap, nothing on the belt ahead of it.
[DETAIL] Lining #7A7F85, flap #262626 8 mm, belt #2B2B2B, parcel 25 cm #C59A66 with no tape or band.
[NEGATIVE] No characters or hands, no stick or hook propping the flap, no glass or frame, no second parcel, no glow, no second light; at most seven salient elements.
```

## For the room author
- Density: free (part of the conveyor slot).
- Reference as `props: [peek-flap]` in a spec whose furniture includes `conveyor-slot`; in `[MODIFIERS]` write "peek: the slot's rubber flap propped by the anchor's own fingertips, the next parcel fully visible in the opening but behind the sill, the parcel just taken in the near hand" — or "hasNext false: the opening under the propped flap is bare belt". Say parcel slot, never window. No paste block exists (not a beacon).
