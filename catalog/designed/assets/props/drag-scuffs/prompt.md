# Drag scuffs — `drag-scuffs`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
Short straight scrape marks on the floor behind the legs of the smaller of two pushed-together tables — the little table was dragged over to the big one, not the other way round.

## What it means in a room
- **Stable meaning:** union by size / rank — the two butted tables visibly unequal; short straight drag scuffs from the smaller table's legs end at the seam, the larger sits undisturbed with its head chair; the performer's hand flat on each; scuffs only under the small table, nowhere else on the floor.
- **What the student infers:** `if size[a] < size[b]: swap` — the small set's root points at the big one; the tree stays shallow.
- **Reads at thumbnail by:** two butted table silhouettes of clearly different size, with a few short parallel dark streaks on the floor trailing from the small table's legs away from the seam; the big table's floor clean.

## Canonical look — the spec every render must match
- The tables (the `family-table` beacon's furniture): two visibly different tables butted with a seam — the large one 180 cm × 90 cm, dark walnut #5A3E2B, with a single larger chair at its head; the small one 90 cm × 60 cm, pale ash #D6C3A1, no chair; each table carries one cluster of one kind of object (mugs on one, plates on the other); no one seated (canon sizes).
- Scuffs: **four** short straight marks, one trailing from each leg of the SMALL table, each 30–40 cm long, 3 cm wide, parallel to one another and perpendicular to the seam, running from open floor and ending exactly under the leg's foot — the leg sits at the near end of its scuff, the seam side.
- Scuff look: dull matte grey-brown #8B7A66 abrasion on warm oak plank floor #B98A4F; slightly lighter centre, soft edges, no gloss, no dust pile, no splinters, no chalk, no colour.
- Direction: all four scuffs point away from the seam, straight — the small table was dragged in a straight line to the big one.
- The large table's legs stand on clean floor: no scuff, no mark, no shadow band.
- Sits: on the floor under and behind the small table only; nothing elsewhere on the floor is marked.
- Deliberately absent: no footprints, no rope, no trench, no arrows, no numerals, no scuffs under chairs, no scuffs under the big table, no curved or crossing marks.

## States & variants
- **Four scuffs, small table dragged to the seam (default):** the only state.
- Scuff length scales mildly with the size gap (30 cm for a small gap, 40 cm for a large one) — never longer than the small table's shorter side.

## Never
- Never under the large table or its head chair; never anywhere else on the floor; never a fifth mark.
- Never footprints (`looping-footprints`, `two-walkers`, `sad-return`), never a trench or chalk X (Badger), never a rope on the floor (`shortest-rope` ties tables that stand APART), never an arrowhead on the floor.
- Never curved, crossing, dotted or glossy; never a colour; never glowing; never a drained or static floor line (`null-doorway`).
- Never on tables of equal size (then there is no small table and the prop is cut); never on the single continuous D&C table (`minions`); never chairs dragged (chairs dragged up the table are `find` / path compression, a different staging).
- Never confuse with `skirting-bounds` (a strip at the wall), `spacer-blanks` (tiles), or the tile-march boundary.

## Where it lives
- Setting: whichever room the union-find problem's structure names — the `family-table` stands inside it (commonly `detective-corkboard` for a graph, `pantry-run` for an array); the tables are the beacon's furniture.
- Rides under: the `family-table` beacon (any human performs, one hand flat on each table).
- Attached props: none beyond the tables and their object clusters; `graph-clusters-components` may share a graph room.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet on a plain neutral studio ground with a patch of warm oak plank floor: two visibly different tables butted with a seam — a large dark walnut table with one larger chair at its head and a small pale ash table — each carrying one cluster of one kind of object (mugs on one, plates on the other); four short straight parallel scuff marks trail from the small table's legs away from the seam and end under each foot; the big table's floor clean. Views: three-quarter hero, straight-on front across the seam, low side profile along the scuffs, a 200-px thumbnail crop, and a two-frame strip: (a) scuffs 30 cm, (b) scuffs 40 cm.
[DETAIL] Large table 180 × 90 cm #5A3E2B; small 90 × 60 cm #D6C3A1; scuffs 30–40 cm × 3 cm, matte grey-brown #8B7A66 on oak #B98A4F, soft edges; no chair at the small table.
[NEGATIVE] No text, no numerals, no characters or hands, no room walls, no footprints, no rope, no chalk, no arrows, no scuffs under the large table, no curved marks, no glow, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Empty union-find room, no characters. Mid-room on a warm oak plank floor two visibly unequal tables stand butted with a seam: the large dark walnut table with a single larger chair at its head and a cluster of mugs, the small pale ash table with a cluster of plates; four short straight parallel scuff marks trail from the small table's legs away from the seam and stop under its feet, the floor under the large table clean. Plain plaster walls, one small framed picture on a side wall, a small rug with one full stripe edge clear, away from the scuffs.
[DETAIL] Scuffs #8B7A66 on oak #B98A4F, four, 30–40 cm, parallel, ending under the small table's feet; large table walnut #5A3E2B, small table pale ash #D6C3A1.
[NEGATIVE] No characters, no footprints, no rope or trench, no arrows, no scuffs under the big table or the chair, no curved marks, no glow, no second light; at most seven salient elements.
```

## For the room author
- Density: free (marks on the floor the beacon's tables already stand on).
- Reference as `props: [drag-scuffs]` under `[BEACON:family-table performed by <human>]` — paste block verbatim: "two visibly different tables butted with a seam, one cluster of objects per table, a single larger chair at the head, no one seated; one hand flat on each table" — and in `[MODIFIERS]` write "union by size: four short straight drag scuffs trail from the smaller table's legs and end at the seam; the larger table undisturbed with its head chair; no scuff anywhere else".
