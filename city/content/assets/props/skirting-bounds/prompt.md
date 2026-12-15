# Skirting bounds — `skirting-bounds`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A plain wooden strip runs round the bottom of the walls, and the checkerboard floor stops a hand's width short of it — so a foot stepping toward the wall lands on the strip, not on a tile.

## What it means in a room
- **Stable meaning:** bounds check — the checkerboard stops one hand's width short of every wall; a plain continuous wooden skirting strip runs round the room at floor level; the walker's (or Badger's) next step toward a wall lands on the skirting and the foot is held back. Pantry / bench variant: the run ends flush at the wall — the wall is the bound, no gesture.
- **What the student infers:** `0 <= r < R and 0 <= c < C` — the neighbour check fails off-board.
- **Reads at thumbnail by:** the checkerboard's crisp outer edge sitting inside a plain pale border ring, with one continuous dark-lit strip line where floor meets wall — a framed board, not a wall-to-wall floor.

## Canonical look — the spec every render must match
- Two parts, both built into the room: (1) the **border gap** — a flat plain ring of bare floor between the checkerboard's last tiles and the wall, exactly one hand's width (10 cm) wide on every side; (2) the **skirting strip** — a continuous wooden board standing against the foot of every wall.
- Skirting strip: 10 cm tall, 2 cm thick, square-edged, no moulding, no groove, no bevel, no nail heads. One unbroken run round the whole room, broken only by the doorway threshold. Butt joints invisible at corners.
- Skirting colour: warm oak, #B07F4A, matte satin varnish, straight grain running horizontally (the `tiled-floor` sheet's canon).
- Border gap floor: plain unpatterned warm-oak floorboard, #B07F4A, matte, boards running parallel to the wall; same light and texture as the rest of the room's wood, no dust line, no shadow band, no change of level.
- The checkerboard itself (the `tiled-floor` setting): square tiles 40 cm, matte glazed ceramic, 4 mm mid-grey grout #8C877E, two shades — bone #EDE6D6 and charcoal #3A3A3A; the outer row of tiles is always a full row (never a half tile) and its outer edge is crisp and straight.
- The board's edge and the skirting are parallel on all four sides; the gap is the same width everywhere.
- Sits: floor level only. Nothing stands on the border gap; no furniture leg, no rug edge, no chip, no tile.
- Deliberately absent: no numerals on the border, no paint line, no metal edge trim, no cable, no sentinel block or stop at the board's end, no second strip at mid-height, no text.

## States & variants
- **Grid form (default):** checkerboard + 10 cm bare border + continuous skirting, all four walls.
- **Step held back (in-room only, never on the sheet):** the walker's or Badger's advancing foot lands on the skirting strip / border gap and stops; the trailing foot stays on the last tile. The foot is the beacon performer's own; the asset shows only the strip.
- **Pantry / bench variant:** no skirting gesture at all — the bin run or the tile rail ends flush against the wall; the wall is the bound. Render as the run's last bin/tile touching the wall, no gap, no strip.

## Never
- Never a missing, drained or patternless tile at the edge — that is Mr. Null's sightline (`null-doorway`).
- Never a crate, block, bollard or sentinel object at the run's end; never a striped bar (`barrier`); never boards or cobwebs (the trap door); never a panel or hedge rising from the border (`partition-maze` panels rise from tiles, not from the gap).
- Never a coloured or tinted strip (the rug alone carries colour-coding); never stripes on it.
- Never a glow, a painted line or a lit edge; never a raised lip or kerb; never a second rail of any kind.
- Never confuse with `spacer-blanks` (lower tiles inside a rail), `drag-scuffs` (marks on a floor), or the bare-wood drawer floor of `cross-empty-slot`.
- Never carry numerals or letters.

## Where it lives
- Settings: `tiled-floor` (grid / matrix), and the `partition-maze` laid over it. Variant in `pantry-run` and `compositor-bench` (flush end, no strip).
- Rides under: `tile-march` (the marcher's held-back foot), Badger (DFS over a grid, the pickaxe's next cell off-board), Gigabyte (BFS rings stopping at the border).
- Attached props: `checker-chip-state` (stored cells are chips, never border pieces), `laid-over-tiles` (laid tiles stop at the same edge), `next-cells-plate-tower`.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of a room corner cut-away on a plain neutral studio ground: a bold checkerboard floor of 40 cm matte ceramic tiles ending in a crisp straight edge, then a 10 cm bare warm-oak border, then a low continuous wooden skirting strip against the wall foot. Views: three-quarter hero, straight-on front, side profile at floor level showing strip height and the gap, a 200-px thumbnail crop, and a two-frame strip: (a) grid form with border and skirting, (b) pantry variant — a bin run ending flush against the wall, no gap, no strip.
[DETAIL] Skirting 10 cm tall, 2 cm thick, square-edged, no moulding, warm oak #B07F4A matte satin; border floor plain warm-oak board #B07F4A; tiles 40 cm bone #EDE6D6 and charcoal #3A3A3A, 4 mm grey grout #8C877E; gap equal on every side; full outer tile row; one unbroken strip.
[NEGATIVE] No text, no numerals, no characters, no full room, no rug, no missing or drained tiles, no stripes, no glow or light edge, no blocks or stops at the board's end, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Empty tiled-floor room, no characters. Bold 40 cm checkerboard (bone #EDE6D6 / charcoal #3A3A3A, 4 mm grey grout) covering the floor and stopping one hand's width short of the side and far walls on a plain warm-oak border; a continuous 10 cm warm-oak skirting strip #B07F4A runs round the foot of every wall, unbroken except at the doorway threshold; on the door side the margin widens into a plain oak apron before the first tile row.
[SUBJECT] The board's edge, border and skirting read plainly along the side and far walls; nothing stands on the border gap.
[DETAIL] Walls plain cream plaster; one small framed picture on a side wall; a small rug lying on the door-side oak apron, clear of the first tile row, one full stripe edge clear; no furniture on the floor.
[NEGATIVE] No characters, no bench or second surface, no blocks or stops at the board's end, no drained tiles, no glow, no second light; at most seven salient elements.
```

## For the room author
- Density: free (built into the room).
- Reference as `props: [skirting-bounds]` in a `setting: tiled-floor` (or `partition-maze`) spec; in the prompt's `[MODIFIERS]` block describe it as a state of the floor: "the checkerboard stops one hand's width short of every wall on a bare border; a plain continuous oak skirting strip runs round the room; the walker's next foot lands on the skirting and stops". For pantry/bench rooms write "the run ends flush at the wall — no gesture". No paste block exists (not a beacon).
