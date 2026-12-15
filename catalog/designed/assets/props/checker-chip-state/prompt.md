# Checker chip — `checker-chip-state`
> Family: props · Grammar v2.0 · Drop renders in this folder: `sheet.png` (reference sheet), `hero.png` (three-quarter hero), `variants/<state>.png`, `in-situ.png`.

## What it is
A palm-sized square chip painted in the floor's own checkerboard pattern, so whoever holds it is holding "that square of the floor".

## What it means in a room
- **Stable meaning:** a grid position stored as a value — whenever a grid cell must be stored it appears as a palm-sized blank square chip patterned like the floor's own checker (in a rope-line hand, on a plate, hung as a tag, in a jar), so the eye matches chip to tile; the chip is patterned like the floor, never cut out of it (no drained tiles — Mr. Null's).
- **What the student infers:** `queue.append((r, c))` / `seen.add((r, c))` / `memo[(r, c)] = …`.
- **Reads at thumbnail by:** a small square with a 2×2 light/dark checker face, held or set on a plate — the only checker-patterned object in the room that is not the floor.

## Canonical look — the spec every render must match
- Square chip, 9 cm × 9 cm (palm-sized, the `tiled-floor` sheet's figure), 1 cm thick, corners softened to a 3 mm radius; flat top and bottom.
- Face: a 2×2 checker in the floor's two shades — bone #EDE6D6 and charcoal #3A3A3A (the `tiled-floor` sheet's canon) — quadrants exactly equal, lines crisp, the same matte glaze as the floor tiles (canon choice: 2×2 so it reads as "checker" at 8 cm and at thumbnail).
- Back: plain bone #EDE6D6, matte, unmarked.
- Edge: charcoal #3A3A3A all round.
- One 5 mm round hole centred 8 mm in from one edge, present on every chip, so the same chip lies flat, stands on a plate, or hangs from a short natural-jute cord as a tag (cord 10 cm, undyed #C8B48A).
- Material: matte glazed ceramic, same as the floor; palm weight.
- Sits: in a data-person's hand in the rope-line, on the top plate of a plate tower, hung from one hook as a tag, standing in a jar — always "within reach", never on the floor, never on a wall.
- Deliberately absent: no numerals, no letters, no arrow, no notch, no colour beyond the two floor shades, no chain, no second hole.

## States & variants
- **Flat / in hand:** face up, pattern fully visible.
- **On a plate:** one chip per plate, centred, face up (the `next-cells-plate-tower` staging).
- **Hung as a tag:** cord through the hole, hanging square from a single hook (map / set of cells).
- **In a jar:** standing on edge in a transparent jar (memo over cells).
- **Discarded:** lying face up beside its container after its cell was trenched / processed.

## Never
- Never cut out of the floor — the floor never loses, drains or blanks a tile for a chip (`null-doorway` / Mr. Null's sightline is the only drained tile line).
- Never a numbered tag (the key cabinet's `map-bare-tag-vs-keyed-tag` tags are numbered; a chip hangs blank), never a brass key or round blank tag (`booking-board`), never a letter tile (Buffer's), never a coin.
- Never lashed chip-to-chip or tag-to-tag; never a pouch beneath it; never a ribbon.
- Never full tile size (`laid-over-tiles` are 40 cm floor tiles); never glowing; never static-textured.
- Never a different colour pair from the room's own floor; the chip always matches its floor.

## Where it lives
- Settings: `tiled-floor` and `partition-maze`, with any nested container inside them — the `ticket-hallway` rope-line (BFS queue), a `plate-tower` (DFS stack), `key-cabinet` hooks (seen set), memo jars.
- Rides under: Gigabyte (BFS, chips in the rope-line hands), Badger (DFS, `next-cells-plate-tower`), direction-selected `big-head` on a retained grid table, `magnifying-glass` at a cell set.
- Attached props: `next-cells-plate-tower`, `skirting-bounds`, `laid-over-tiles`, `drawer-depth-matches-trench`, `cross-empty-slot`.

## RENDER PROMPT — reference sheet
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SUBJECT] Reference sheet of one palm-sized square ceramic chip on a plain neutral studio ground: its face a crisp 2×2 checker of bone and charcoal, one small round hole near one edge. Views: three-quarter hero, straight-on front (face), side profile showing 1 cm thickness, plain back, a 200-px thumbnail crop, and a four-frame state strip: (a) flat face up, (b) centred on a plain white plate, (c) hanging square from a short undyed jute cord on a single plain hook, (d) standing on edge in a clear glass jar.
[DETAIL] 9 cm × 9 cm × 1 cm, corners 3 mm radius; face quadrants bone #EDE6D6 and charcoal #3A3A3A, equal, matte glaze; back plain bone; edge charcoal; 5 mm hole 8 mm from one edge; cord 10 cm #C8B48A.
[NEGATIVE] No text, no numerals, no letters, no characters, no room or floor, no second colour, no glow, no chain, no key, no pouch, no ribbon, no extra props.
```

## RENDER PROMPT — in-situ plate
```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Empty tiled-floor room, no characters. Bold 40 cm checkerboard floor (bone #EDE6D6 / charcoal #3A3A3A, 4 mm grey grout) stopping a hand's width short of every wall on a plain oak margin behind a 10 cm oak skirting strip; plain cream plaster walls, one small framed picture on a side wall, a plain oak apron between the doorway and the first tile row with a small rug on it, one full stripe edge clear.
[SUBJECT] Nested against the side wall at chest height, one small free-standing lattice of identical hooks; from a single hook at its centre hangs one palm-sized 2×2 checker chip, blank, square to the wall, matching the floor's two shades; one more chip stands on edge in a clear glass jar on the floor beside the lattice. No plates, no owner, no maze.
[DETAIL] Chips 9 cm square, 1 cm thick, quadrants bone #EDE6D6 / charcoal #3A3A3A, cord 10 cm #C8B48A; tiles 40 cm; nothing else salient.
[NEGATIVE] No characters, no plate tower, no trench or chalk, no numerals or letters on the chips, no glow, no second light; at most seven salient elements.
```

## For the room author
- Density: free (part of the DATA group).
- Reference as `props: [checker-chip-state]` in a `setting: tiled-floor` or `partition-maze` spec; in `[MODIFIERS]` / `[DATA]` write "a stored cell is a palm-sized square chip in the floor's own 2×2 checker, <in the rope-line hand | on the top plate | hung blank from one hook | standing in a jar>, matching the tile it names". No paste block exists (not a beacon).
