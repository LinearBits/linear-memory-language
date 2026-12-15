# Laid-over tiles — `laid-over-tiles`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
Fresh floor tiles laid on top of the old ones, one per square already walked, so the new board sits one tile thick above the old board with the old tile's edge peeking out underneath.

## What it means in a room
- **Stable meaning:** simulate into a copy vs in place — copy-based simulation: the marcher carries a short stack of fresh tiles on the hip and lays one OVER each processed tile; laid tiles sit a tile's thickness proud with the old tile's edge showing beneath; in-place rooms flip instead; the same crisp boundary at the heel.
- **What the student infers:** `new = [row[:] for row in grid]` — read the original board while writing a fresh one (Game of Life), or mutate in place.
- **Reads at thumbnail by:** a raised second layer of tiles covering the walked half of the floor, its straight front edge casting one short shadow line across the board; a stack of three loose tiles riding on the marcher's hip.

## Canonical look — the spec every render must match
- A **fresh tile** is identical in footprint to a floor tile of the `tiled-floor` setting: 40 cm square, 1.2 cm thick, matte glazed ceramic, square edges.
- Laid squarely on top of the processed tile, edges aligned, never offset, never rotated; it sits exactly one tile's thickness (1.2 cm) proud, so the old tile's side edge shows as a 1.2 cm band beneath it on the open sides.
- Fresh tile face carries the cell's NEW checker shade — bone #EDE6D6 or charcoal #3A3A3A (the `tiled-floor` sheet's canon), whichever the rule produced; the old tile beneath keeps its ORIGINAL shade. Fresh tiles are a shade cleaner and brighter than the worn floor (no chips, no scuffs) so new reads as new without a third colour.
- The laid region is contiguous: every tile behind the marcher's trailing heel is covered, no tile ahead is; the boundary is one crisp straight line at the heel across the full row.
- The hip stack: exactly three fresh tiles, face up, carried flat on the marcher's hip under one forearm (canon choice); never more than four.
- Laid tiles stop at the same board edge as the floor (`skirting-bounds`): none on the border gap, none on the skirting.
- Sits: on the floor tiles only; never on a bench, never leaning on a wall.
- Deliberately absent: no mortar, no glue, no trowel, no bucket, no numerals, no chip-sized pieces, no glow on the fresh tiles, no footprints.

## States & variants
- **Copy (this asset):** fresh tiles laid over processed tiles, 1.2 cm proud, old edge showing; hip stack of three.
- **In place (contrast, not this asset):** processed tiles FLIPPED to the opposite shade, flush with the floor, no stack on the hip — the `tile-march` beacon's own staging. A room uses one or the other, never both.
- **Boundary:** always the crisp straight line at the trailing heel; tiles ahead bare and untouched.

## Never
- Never flipped tiles plus laid tiles in the same room; never a laid tile offset or rotated on its base; never a tile lying loose on the floor beside the march.
- Never a missing, drained or static tile anywhere near (Mr. Null's sightline, `null-doorway`); never a lid (`open-lids-behind` is the pantry's visited mark); never photos (`corkboard-photo-flip`).
- Never a palm-sized chip — a stored cell is `checker-chip-state`, this asset is full-size tiles.
- Never a plate tower of tiles (`next-cells-plate-tower` holds chips on plates); never a basket or tray of tiles; never a tile in a raised hand (the hip stack stays at the hip).
- Never a third colour, a glow, a lit edge or a numeral on a fresh tile; never a second marcher or a second boundary.

## Where it lives
- Setting: `tiled-floor` (grid / matrix) only.
- Rides under: the `tile-march` beacon (copy-based simulation; any human performs).
- Attached props: `skirting-bounds` (the laid layer stops at the same edge), `checker-chip-state` (if a cell is also stored).

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet on a plain neutral studio ground: a 4×4 patch of 40 cm matte ceramic checkerboard tiles; the near two rows carry fresh identical tiles laid squarely on top, each 1.2 cm proud so the old tile's side edge shows beneath, the far two rows bare; a loose stack of three fresh tiles lies flat beside the patch. Views: three-quarter hero, straight-on front, low side profile showing the one-tile step between laid and bare rows, a 200-px thumbnail crop, and a two-frame strip: (a) laid-over (copy), (b) flipped flush (in place, for contrast).
[DETAIL] Tiles 40 cm square, 1.2 cm thick, square edges; shades bone #EDE6D6 and charcoal #3A3A3A, 4 mm grey grout #8C877E; fresh tiles cleaner and brighter than the worn floor, no third colour; boundary a crisp straight line; laid tiles aligned, never offset.
[NEGATIVE] No text, no numerals, no characters, no room, no rug, no mortar or tools, no missing or drained tiles, no glow, no chips or plates, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Empty tiled-floor room, no characters. Bold 40 cm checkerboard (bone #EDE6D6 / charcoal #3A3A3A, 4 mm grey grout) stopping a hand's width short of every wall on a plain oak margin behind a continuous 10 cm oak skirting strip #B07F4A.
[SUBJECT] The near half of the floor, up to one crisp straight row line, is covered by fresh identical tiles laid squarely over the old ones, each one tile-thickness proud with the old edge showing beneath; the far half is bare and untouched. A stack of three fresh tiles rests on the floor at the boundary's end.
[DETAIL] Plain cream plaster walls, one small framed picture on a side wall, a plain oak door-side apron with a small rug on it, one full stripe edge clear; laid tiles 1.2 cm proud, boundary one crisp straight line.
[NEGATIVE] No characters, no flipped tiles, no mortar or tools, no drained tiles, no glow, no second light; at most seven salient elements.
```

## For the room author
- Density: free (a state of the floor).
- Reference as `props: [laid-over-tiles]` in a `setting: tiled-floor` spec under `[BEACON:tile-march performed by <human>]`; in `[MODIFIERS]` write "copy-based: fresh tiles laid over each processed tile, one tile's thickness proud, old edge showing, a stack of three on the hip, crisp boundary at the heel — no tiles flipped". In-place rooms omit this prop and keep the flip. No paste block exists (not a beacon).
