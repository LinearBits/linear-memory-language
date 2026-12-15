# Robot Room Cleaner — memory room

> Hard · Graphs / Reference problems · pattern: DFS with relative coordinates · O(cells)
> Folder: `problems/partition-maze/badger/imp-13-robot-room-cleaner/` · legacy plate: `memory-scenes/problems/graphs/imp-13-robot-room-cleaner.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a robot that faces up on an open cell of a hidden room grid (1 = open, 0 = wall) and can be controlled only through move(), turnLeft(), turnRight() and clean(), clean every open cell reachable from its start. move() returns false and leaves the robot in place when a wall or the room edge is ahead. The function returns nothing; the judge prints the room with each cleaned cell set to 2.
- **Idea:** DFS with backtracking; track visited cells with a set using relative coordinates.
- **Recipe:** DFS with relative coordinates; DFS with backtracking; track visited cells with a set using relative coordinates
- **Tags:** graph, dfs, backtracking · **Shared code:** guard-empty, dequeue, enqueue, visited-mark, grid-dirs

## The turn (five words)
**Walk relative; always walk back.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-13-robot-room-cleaner",
  "setting": "partition-maze",
  "kit": "badger",
  "settingLine": "Studio apartment stripped bare: waist-high panels laid over its parquet grid, one doorway, radiator under a shuttered window.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Pickaxe mid-swing into the next open square; hand-deep trench behind him, a dead-end trench ending at a chalk X, dark corridors ahead.",
    "face": "Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw."
  },
  "support": [
    {
      "owner": null,
      "beacon": "sad-return",
      "performer": "ness",
      "doing": "walking back empty-handed out of an exhausted corridor along her own straight out-and-back prints, palms turned out",
      "face": "Empty-handed failure — brows drawn in and up, lids heavy, mouth flat, head down, shoulders dropped, palms out, weight on the heels."
    }
  ],
  "cast": [
    "ness",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "one pace inside on the side wall, a dustpan held low at his knee",
    "face": "Caught thinking — brows up, mouth flattened, finger to chin, head and shoulders tipped toward the closing trench, weight rocked back."
  },
  "null_marker": null,
  "data": "Published 3×3 room rows 111/101/111: 1 is open, center 0 is a wall. The robot starts at (1,0), explores four relative directions, backtracks, and cleans all eight open cells.",
  "modifiers": [
    {
      "name": "visited",
      "where": "the trench and the swept squares behind Badger; unswept squares ahead still dusty"
    }
  ],
  "props": [
    {
      "id": "checker-chip-state",
      "where": "the four offset chips in Badger's belt pouch, patterned like the floor itself"
    },
    {
      "id": "skirting-bounds",
      "where": "the parquet stops a hand's width short of every wall behind a plain wooden skirting strip"
    }
  ],
  "turn": "Walk relative; always walk back.",
  "oddity": "The trench Badger just dug springs shut behind him and hauls him backward to the previous square, boots skidding; the sweep stays.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "Cool dim room, Badger's headlamp the single pool of light raking the trench; dust hanging still.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(cells)"
  },
  "trap": "Track absolute coordinates the blind robot cannot see instead of offsets from its own start cell.",
  "probe": {
    "room": "a bare apartment turned into a low panel maze over parquet",
    "who": "a miner badger trenching one corridor while a teen detective trudges back empty-handed",
    "impossible": "the trench snapping shut and dragging the badger back a square",
    "means": "DFS from the start with relative coordinates in a visited set; clean, recurse, then physically retrace one step back."
  },
  "notes": "Reference solution fires Badger (DFS over a walked grid, binding) and sad-return (the explicit undo after each recursive call). Walk-beats-the-moment tiebreak: Badger anchors, sad-return supports. Owner walking a grid ⇒ partition-maze. Ness cast for the empty-handed trudge in silhouette; Leo cast beacon-free as witness because Badger keeps his fixed face and Ness carries a state face. Three characters, one reaction face."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`partition-maze`](../../../../assets/settings/partition-maze/prompt.md) — Partition maze
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support beacon: [`sad-return`](../../../../assets/beacons/sad-return/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Prop: [`checker-chip-state`](../../../../assets/props/checker-chip-state/prompt.md) — a grid position stored as a value
- Prop: [`skirting-bounds`](../../../../assets/props/skirting-bounds/prompt.md) — bounds check
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_475 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Studio apartment stripped bare: waist-high panels laid over its parquet grid, one doorway, radiator under a shuttered window.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Pickaxe mid-swing into the next open square; hand-deep trench behind him, a dead-end trench ending at a chalk X, dark corridors ahead.; Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:sad-return performed by NESS] a single figure walking back along a straight out-and-back pair of footprints, both palms turned out and empty, head down — walking back empty-handed out of an exhausted corridor along her own straight out-and-back prints, palms turned out; Empty-handed failure — brows drawn in and up, lids heavy, mouth flat, head down, shoulders dropped, palms out, weight on the heels.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — one pace inside on the side wall, a dustpan held low at his knee; Caught thinking — brows up, mouth flattened, finger to chin, head and shoulders tipped toward the closing trench, weight rocked back.

[MODIFIERS] visited: the trench and the swept squares behind Badger; unswept squares ahead still dusty · checker-chip-state: the four offset chips in Badger's belt pouch, patterned like the floor itself · skirting-bounds: the parquet stops a hand's width short of every wall behind a plain wooden skirting strip

[DATA] Published 3×3 room rows 111/101/111: 1 is open, center 0 is a wall. The robot starts at (1,0), explores four relative directions, backtracks, and cleans all eight open cells.

[ODDITY] The trench Badger just dug springs shut behind him and hauls him backward to the previous square, boots skidding; the sweep stays.

[TONE] quiet suspense, medium: Cool dim room, Badger's headlamp the single pool of light raking the trench; dust hanging still. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LEO reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Track absolute coordinates the blind robot cannot see instead of offsets from its own start cell.)
```

## Recall probe (§15)
1. **Which room?** a bare apartment turned into a low panel maze over parquet
2. **Who is in it, doing what?** a miner badger trenching one corridor while a teen detective trudges back empty-handed
3. **What is impossible?** the trench snapping shut and dragging the badger back a square
4. **What does it mean?** DFS from the start with relative coordinates in a visited set; clean, recurse, then physically retrace one step back.

## Encoder notes
Reference solution fires Badger (DFS over a walked grid, binding) and sad-return (the explicit undo after each recursive call). Walk-beats-the-moment tiebreak: Badger anchors, sad-return supports. Owner walking a grid ⇒ partition-maze. Ness cast for the empty-handed trudge in silhouette; Leo cast beacon-free as witness because Badger keeps his fixed face and Ness carries a state face. Three characters, one reaction face.
