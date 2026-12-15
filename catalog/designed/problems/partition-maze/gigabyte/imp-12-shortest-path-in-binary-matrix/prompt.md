# Shortest Path in Binary Matrix — memory room

> Medium · Graphs / Reference problems · pattern: BFS 8-directional · O(n²)
> Folder: `problems/partition-maze/gigabyte/imp-12-shortest-path-in-binary-matrix/` · legacy plate: `memory-scenes/problems/graphs/imp-12-shortest-path-in-binary-matrix.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an n × n binary matrix grid, return the length of the shortest clear path from the top-left cell to the bottom-right cell, counted in cells, where a clear path uses only 0-cells and moves between cells that share an edge or a corner. Return −1 if no clear path exists.
- **Idea:** Standard BFS with 8-directional movement; mark visited by setting cell to 1.
- **Recipe:** BFS 8-directional; Standard BFS with 8-directional movement; mark visited by setting cell to 1
- **Tags:** graph, bfs, grid · **Shared code:** dequeue, enqueue, node-struct, swap, in-bounds, grid-dirs

## The turn (five words)
**corners count as one step**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-12-shortest-path-in-binary-matrix",
  "setting": "partition-maze",
  "kit": "gigabyte",
  "settingLine": "Partition maze showing a shortest four-cell route through zeros.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "BFS reaches the destination by one legal diagonal after the top-row move.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "ness"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Rows are 000 / 110 / 110. The eight-direction route is (0,0),(0,1),(1,2),(2,2), four cells.",
  "modifiers": [],
  "props": [],
  "turn": "corners count as one step",
  "oddity": "The four highlighted zero cells prove the reported path length.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n²)"
  },
  "trap": "Counting only four-directional moves — the diagonal step is exactly what makes the path short.",
  "probe": {
    "room": "Partition maze showing a shortest four-cell route through zeros.",
    "who": "BFS reaches the destination by one legal diagonal after the top-row move.",
    "impossible": "The four highlighted zero cells prove the reported path length.",
    "means": "run FIFO breadth-first search over eight open neighbors and count cells from one"
  },
  "notes": "Worked-example audit: The reviewed views preserve all nine bits and the exact legal four-cell route."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`partition-maze`](../../../../assets/settings/partition-maze/prompt.md) — Partition maze
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_214 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Partition maze showing a shortest four-cell route through zeros.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — BFS reaches the destination by one legal diagonal after the top-row move.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Rows are 000 / 110 / 110. The eight-direction route is (0,0),(0,1),(1,2),(2,2), four cells.

[ODDITY] The four highlighted zero cells prove the reported path length.

[TONE] comic chaos, theatrical: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Counting only four-directional moves — the diagonal step is exactly what makes the path short.)
```

## Recall probe (§15)
1. **Which room?** Partition maze showing a shortest four-cell route through zeros.
2. **Who is in it, doing what?** BFS reaches the destination by one legal diagonal after the top-row move.
3. **What is impossible?** The four highlighted zero cells prove the reported path length.
4. **What does it mean?** run FIFO breadth-first search over eight open neighbors and count cells from one

## Encoder notes
Worked-example audit: The reviewed views preserve all nine bits and the exact legal four-cell route.
