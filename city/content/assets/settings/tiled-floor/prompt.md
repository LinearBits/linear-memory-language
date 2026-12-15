# Tiled floor room — `tiled-floor`
> Family: settings · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A plain room whose whole floor is a big bold checkerboard of dark and light square tiles, with a wooden strip around the edge — the floor itself is the grid the problem is about.

## What it means in a room
- **Stable meaning:** "Grid / matrix — Tiled floor room: bold checkerboard floor — the floor _is_ the input. Simulation = the `tile-march` beacon (tiles behind the walker flipped to the opposite checker shade, a crisp boundary at the trailing heel); traversal = partitions rising from the tiles into the maze above; placements = the tiles, with Mr. Null's doorway on the attack line. The checkerboard stops a hand's width short of every wall behind a plain wooden skirting strip — the bounds check."
- **What the student infers:** `grid[r][c]` is a tile; "nested loops over rows and columns; mutate in place (or into a copy); past and future visible" (`tile-march`); "`0 <= r < R and 0 <= c < C` — the neighbour check fails off-board" (`skirting-bounds`); "`new = [row[:] for row in grid]` — read the original board while writing a fresh one" (`laid-over-tiles`); "`queue.append((r, c))` / `seen.add((r, c))` / `memo[(r, c)] = …`" (`checker-chip-state`); "`if not valid(choice): continue`" along Mr. Null's drained line (`null-doorway`).
- **Reads at thumbnail by:** a bold two-tone checkerboard filling the floor of a plain room, receding in perspective, with a narrow plain border strip between the tiles and the walls — the checker pattern itself is the silhouette; a flipped region reads as a shifted patch of the pattern with a crisp edge.

## Canonical look — the spec every render must match
- **Tiles:** square, 40 cm, flat matte glazed ceramic, alternating charcoal #3A3A3A and bone #EDE6D6 in a true checkerboard, 4 mm grout lines in mid grey #8C877E; the grid is square or rectangular, 8 × 8 tiles on the reference sheet (canon); rooms show the whole grid the problem needs (≤ 8 × 8), every tile in frame from the doorway.
- **Bounds (`skirting-bounds`):** the checkerboard stops exactly one hand's width (10 cm) short of every wall; that margin is plain warm-oak floorboard #B07F4A, and a plain continuous oak skirting strip 10 cm tall runs round the room at floor level; no tile touches a wall. On the door side only, the margin widens into a plain oak **apron** about 1.4 m deep between the doorway and the first tile row (same #B07F4A boards) — this apron is the `difficulty-rug`'s place; the other three walls keep the hand's-width margin and nothing else lies on them.
- **Room:** plain cream plaster walls #EDE3D1, flat ceiling at 2.8 m, the entry doorway in the near wall (behind the camera), a single far wall with nothing on it; the `climb-picture`, when the spec places it, hangs on a side wall (never the far focal wall); no furniture unless a prop nests one.
- **Flip state (`tile-march`):** tiles already processed are flipped to the opposite checker shade — a charcoal tile becomes bone, a bone tile charcoal — so the pattern behind the walker is offset by one; the boundary is a crisp straight line at the trailing heel; no footprints, no glow; tiles carrying marks turn face-down instead.
- **Laid-over state (`laid-over-tiles`):** a fresh tile of the same 40 cm size laid OVER a processed tile, sitting one tile's thickness (1.2 cm) proud with the old tile's edge showing beneath; the same crisp boundary.
- **Blocked cells:** a panel or hedge of the `partition-maze` rising from that tile — never a missing, drained or crated tile.
- **Stored cell (`checker-chip-state`):** a palm-sized (9 cm) square chip patterned in the floor's own two-tone checker, carried in a hand, on a plate, hung as a tag or in a jar — patterned like the floor, never cut out of it.
- **Mr. Null's line (rooms only):** the tiles along one row, column or diagonal between a candidate tile and a real open door frame are drained, patternless flat grey #9A9A9A; the door frame is built — jamb bolted to the tiles, threshold, hinged door swung open; the line runs away from the camera.
- **Deliberately absent:** no numerals or marks on tiles by default, no rugs other than the one difficulty rug, no arrows on the floor, no footprints, no raised tiles, no pattern other than the checker, no string.

## States & variants
- **Plain checkerboard** — the untouched grid (reference state).
- **Flipped behind the march** — processed tiles in the opposite shade with a crisp boundary (`tile-march`); tiles with marks turned face-down.
- **Laid-over tiles** — fresh tiles laid proud over processed ones (`laid-over-tiles`).
- **Partitions rising** — the `partition-maze` panels or hedges standing on tile edges for traversal.
- **Drained sightline** — one straight line of patternless grey tiles from a candidate to an open door frame, Mr. Null in it (`null-doorway`).
- **Checker chips** — palm-sized chips in the floor's pattern held or stored elsewhere (`checker-chip-state`).
- **Big head on the grid** — a tile whose new value is built from earlier answered tiles, the big head's finger on an earlier tile (DP over a grid: `big-head`, not the march).

## Never
- Never a missing, drained or crated tile for a blocked cell — blocked is a maze panel; drained tiles belong only to Mr. Null's sightline, and never appear without him.
- Never a skipped tile inside the march — `tile-march` needs a crisp boundary; `skipped-lid` never lands on the tiled floor.
- Never footprints or chalk as the visited mark — the flipped tiles are the march's own trail; chalk X is Badger's dead end.
- Never the checkerboard running under the walls — the hand's-width oak margin and skirting are the bounds; never a sentinel row of tiles.
- Never a chip cut out of the floor; never tiles that glow or carry static (Mr. Null is the one static body; drained tiles are flat grey, not static).
- Never arrowheads on tiles or the floor (`detective-corkboard` strings only); never parent-pointer arrows.
- Never a tile rail of letters (`compositor-bench`), a bin run (`pantry-run`), or a bold rug that competes — the `difficulty-rug` sits in neutral fill at the edge.
- Never a third tile colour; never a diagonal or herringbone layout.

## Where it lives
- Setting for every **Grid / matrix** room (simulation, in-place or copy-based; placements with an attack line; grid DP on the floor; the base floor under every `partition-maze`).
- Beacons that ride in it: `tile-march` (simulation, any human), bottom-up `big-head` on a retained grid-DP table (waist-down 3:1, canon head), `null-doorway` (Mr. Null on the drained line), `sad-return` on a different row; owners Badger and Gigabyte when partitions rise into the maze.
- Props that attach: `skirting-bounds`, `laid-over-tiles`, `checker-chip-state`, `cross-empty-slot`, `under-arm-temp`, `next-cells-plate-tower` (with the maze).
- Channels in every room: `difficulty-rug` on the oak door-side apron, outside the staged grid with its far edge clear of the first tile row (never on the tiles, never on the hand's-width margin); `climb-picture` on a side wall; `trap-door` when specified.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SUBJECT] Asset reference sheet, not a room: a freestanding floor section — an eight-by-eight bold checkerboard of 40 cm charcoal and bone ceramic tiles, ringed by a hand's-width margin of plain oak board and a low oak skirting strip — on a plain neutral studio ground. Four views: three-quarter hero, straight-on front from the near edge, side profile showing the tile thickness and skirting, and a 200-px thumbnail crop of the pattern. Below, a state strip: the near third of the board flipped to the opposite shade with a crisp straight boundary; three fresh tiles laid one tile's thickness proud over processed tiles with the old edges showing; the `null-doorway` state — one straight row of flat grey patternless tiles running away from the viewer, the drained sightline shown here without its door frame and Mr. Null for reference only; a palm-sized square chip patterned like the floor lying on a tile.

[DETAIL] Tiles 40 cm matte ceramic, charcoal #3A3A3A and bone #EDE6D6, 4 mm grey grout #8C877E; margin 10 cm oak #B07F4A; skirting 10 cm oak; laid-over tiles 1.2 cm proud; drained tiles flat #9A9A9A; chip 9 cm; house key light from high left front.

[NEGATIVE] No text or numerals; no characters, footprints or hands; no room walls, rug or picture; no missing or crated tiles; no panels, bins, rails or baskets; no arrows; no glow or static; no third colour; no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SETTING] Empty room plate, no characters: a plain calm room seen from its doorway, the whole floor a bold eight-by-eight checkerboard of charcoal and bone 40 cm tiles, the checkerboard stopping a hand's width short of the side and far walls behind a plain continuous oak skirting strip over a narrow margin of oak board, and on the door side a plain oak apron about a stride and a half deep between the doorway and the first tile row; cream plaster walls, flat ceiling, nothing standing on the floor; a soft green rug with one border stripe lying on the oak apron just inside the doorway, short of the first tile row, one full edge clear; one small plain-framed landscape of a square spiral stair run on a side wall; the house key light from beside and above the doorway raking across the tiles at 45°, the grout lines reading as a clean grid; nothing else.

[NEGATIVE] No people, no flipped tiles, no drained line or door frame, no panels, no footprints, no arrows, no glow.

## For the room author
- Reference as `setting: tiled-floor`; `[SETTING]` sentence: "tiled floor room: a bold charcoal-and-bone checkerboard filling the floor, stopping a hand's width short of every wall behind a plain oak skirting strip". Simulation anchors `[BEACON:tile-march performed by …]` with its paste block: "a bold checkerboard floor; tiles behind the walker flipped to the opposite shade with a crisp boundary at the trailing heel, tiles ahead untouched; mid-stride". Attach props by id, e.g. `props: [skirting-bounds, laid-over-tiles]`, `props: [checker-chip-state]`; invalid placements add `null_marker:` and `[BEACON:null-doorway]`. Traversal rooms switch to `setting: partition-maze` over this floor. No §3.6 paste block exists for the setting itself.
