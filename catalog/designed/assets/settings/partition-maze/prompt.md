# Partition maze — `partition-maze`
> Family: settings · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A low maze of waist-high walls standing on a checkerboard floor, so low that from the doorway you can see the whole plan — every corridor, every dead end, and its one entrance.

## What it means in a room
- **Stable meaning:** "Maze — Partition maze: waist-high hedges or panels laid over a grid or graph plan, low enough that the doorway camera reads the whole plan, dead ends visible, one entrance. Badger + maze = DFS with recursive backtracking; Gigabyte + maze = BFS. Never a maze without an owner in it."
- **What the student infers:** the maze is the walked structure — cells are tiles, walls are blocked moves; with Badger "`dfs(node)`: visit, recurse into one neighbour fully, return, try the next; in a maze the recursion _is_ the backtracking — mark, descend, unmark on the way out"; with Gigabyte "a queue processed level by level; distance = ring number; multi-source = seed the queue with every start"; "`stack = [start]; while stack: cell = stack.pop(); …`" when an explicit stack stands at the tunnel mouth (`next-cells-plate-tower`); "`0 <= r < R and 0 <= c < C`" at the skirting (`skirting-bounds`).
- **Reads at thumbnail by:** a field of short straight wall segments on a checkerboard, seen from above eye level so the plan reads as a map — corridors and cul-de-sacs legible as a pattern of lines; one gap in the outer wall is the entrance.

## Canonical look — the spec every render must match
- **Plan:** the maze is laid over the `tiled-floor` checkerboard: walls stand on tile edges, one tile = one cell; a grid plan (canon) or a graph plan when the walked structure is a graph; 6 × 6 cells on the reference sheet (canon choice), rooms use 4 × 4 to 7 × 7; the whole plan fits inside the doorway camera's frame.
- **Panels (canon form):** plain flat wooden panels, matte cream-painted #E6DFCF with a 4 cm pine cap rail #C9A66B, 90 cm tall (waist height for an adult-frame chibi, head height for Badger), 6 cm thick, standing on the tile edges on small pine feet; every panel the same height; corners butt cleanly.
- **Hedges (alternative form, locus choice):** the same plan in trimmed box hedge #5F7A4A, 90 cm tall, 30 cm thick, square-cut; one form per room, never mixed.
- **Entrance:** exactly one gap in the outer wall, one cell wide, on the door side of the plan.
- **Dead ends:** at least two visible cul-de-sacs on the reference sheet; in rooms, dead-end corridors are visible from the doorway.
- **Blocked cells:** a blocked cell is a panel or hedge rising from that tile — never a missing, drained or crated tile.
- **Floor:** the bold checkerboard of the `tiled-floor` — charcoal #3A3A3A and bone #EDE6D6 tiles 40 cm square, stopping a hand's width (10 cm) short of the side and far walls behind a plain oak skirting strip (`skirting-bounds`); on the door side the margin widens into the tiled floor's plain oak apron about 1.4 m deep between the doorway and the first tile row, and the maze's entrance gap faces it across that apron.
- **Room:** cream plaster walls #EDE3D1, a high ceiling so the camera sits above the panels; nothing on the walls but the climb picture.
- **Owner marks (rooms only — never on the reference sheet):** Badger's hand-deep trench along walked tiles with a chalk X on the panel at each dead end; Gigabyte's raised concentric ripple rings flowing along corridors and stopping at walls.
- **Deliberately absent:** no roof or ceiling over the maze, no tall walls, no second entrance, no signs, no arrows on the floor, no footprints, no string, no doors in panels.

## States & variants
- **Panels over a grid** — default reference form.
- **Hedges over a grid** — locus variant, same plan rules.
- **Over a graph plan** — corridors follow a graph's edges rather than a square grid (the walked form of the `detective-corkboard`).
- **With Badger** — trench along walked tiles, pickaxe mid-swing into the next open cell, chalk X at dead-end panels (DFS with backtracking).
- **With Gigabyte** — raised ripple rings along the corridors stopping at walls (BFS), several centres when multi-source.
- **With an explicit stack** — a plain seated plate tower ≤4 plates carrying checker chips at the mouth of Badger's current corridor (`next-cells-plate-tower`).
- **With the trie wall nested** — a stack of nested drawers on a side wall pulled open to the depth of Badger's trench (`drawer-depth-matches-trench`).

## Never
- Never a maze without an owner in it in a published room — Badger or Gigabyte is always inside; the empty in-situ plate here is a reference plate only.
- Never Badger's decision tree (enumeration with no failing branch) drawn as this maze — that is a branching tunnel with floor baskets at finished tunnel ends.
- Never tall walls or a roof that hide the plan; never more than one entrance.
- Never a missing, drained or crated tile for a blocked cell — a blocked cell is a panel or hedge rising from its tile; drained tiles are Mr. Null's sightline (`null-doorway`).
- Never chalk as a visited mark — the chalk X is Badger's dead end only; visited is his trench or Gigabyte's rings.
- Never a chain, striped bar or board across a corridor mouth — `chain-workshop`, `barrier` and `trap-door` respectively; a barrier stands at a fork of a branching structure, not in this maze.
- Never arrowheads on the floor or panels (arrowheads live on strings — `detective-corkboard`).
- Never corridors of different lengths with lamps — that is `lantern-corridors`; never a BFS level shown as an armful (`armful-batch`).
- Never text, numerals or signs on the panels.

## Where it lives
- Setting for every **Maze** room and the walked form of a grid (`tiled-floor` traversal: partitions rising from the tiles) or an unweighted graph (`detective-corkboard` walked by an owner).
- Owners: Badger (DFS with recursive backtracking), Gigabyte (BFS); beacons that ride in it: `sad-return` (a human trudging back along a corridor, a different row from any Null sightline), `null-doorway` (a real door frame on the attack line among the tiles), `barrier` only at a fork outside the maze proper.
- Props that attach: `skirting-bounds`, `checker-chip-state`, `next-cells-plate-tower`, `drawer-depth-matches-trench`, `cross-empty-slot`.
- Channels in every room: `difficulty-rug` on the oak door-side apron in front of the entrance gap, clear of the first tile row and of every panel foot, one full edge clear (never on the tiles, never under a panel); `climb-picture` on a side wall; `trap-door` when specified.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SUBJECT] Asset reference sheet, not a room: a waist-high maze of cream-painted wooden panels with pine cap rails standing on a bold charcoal-and-bone checkerboard floor section, a six-by-six grid plan with one entrance gap and at least two visible dead ends, on a plain neutral studio ground. Four views: three-quarter hero from above eye level so the whole plan reads, straight-on front, side profile showing the uniform 90 cm panel height, and a 200-px thumbnail crop of the plan. Below, a state strip: the same plan in square-cut box hedge; a small corner of the maze with one corridor following a graph-plan diagonal; a panel section standing on a tile as a blocked cell beside open tiles.

[DETAIL] Panels 90 cm tall, 6 cm thick, matte cream #E6DFCF, pine cap rail #C9A66B, on small pine feet along tile edges; hedge variant #5F7A4A, 30 cm thick; tiles 40 cm, charcoal #3A3A3A and bone #EDE6D6; a plain oak skirting strip a hand's width outside the tiles; house key light from high left front, panels casting short shadows.

[NEGATIVE] No text, signs or arrows; no characters, trench, chalk or rings; no room, rug or picture; no roof, tall walls or doors; no missing or drained tiles, no crates; no chains, bars or boards across corridors; no glow; no extra props.

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.
```

[SETTING] Empty reference plate, no characters (a published room always has an owner inside): a tall calm room seen from its doorway above the panel tops, a waist-high maze of cream-painted wooden panels on pine feet laid over a bold charcoal-and-bone checkerboard floor, a six-by-six plan with its one entrance gap facing the door and two dead-end corridors visible, the checkerboard stopping a hand's width short of every wall behind a plain oak skirting strip; cream plaster walls, high ceiling; a plain oak apron about a stride and a half deep between the doorway and the first tile row, a soft green rug with one border stripe lying on that apron in front of the entrance gap, clear of the first tile row and of every panel foot, one full edge clear; one small plain-framed landscape of a straight stair run on the side wall; the house key light from beside and above the doorway raking across the plan at 45°, every panel casting a short shadow; nothing else.

[NEGATIVE] No people or owners, no trench, chalk, rings, footprints or arrows, no roof, no glow.

## For the room author
- Reference as `setting: partition-maze` and state `plan: grid | graph` and `form: panels | hedges`; `[SETTING]` sentence: "partition maze: waist-high cream panels over a checkerboard grid, whole plan readable from the door, one entrance, dead ends visible". The owner is mandatory: `[OWNER:BADGER]` (trench, pickaxe mid-swing, chalk X at dead ends) or `[OWNER:GIGABYTE]` (rings along the corridors). Attach props by id, e.g. `props: [skirting-bounds, next-cells-plate-tower]`. No §3.6 paste block exists for a setting.
