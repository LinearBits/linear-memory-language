# Print All Paths from Source to Destination — memory room

> Medium · Graphs / Reference problems · pattern: DFS path backtracking · O(V!)
> Folder: `problems/partition-maze/badger/imp-0-06-print-all-paths-from-source-to-destination/` · legacy plate: `memory-scenes/problems/graphs/imp-0-06-print-all-paths-from-source-to-destination.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a directed graph as adjacency lists adj and two nodes src and dest, return every path from src to dest that visits no node twice, each as the list of its nodes, in any order ([[src]] when src equals dest).
- **Idea:** DFS pushes onto path, snapshots at dest, then backtracks.
- **Recipe:** DFS path backtracking; DFS pushes onto path, snapshots at dest, then backtracks
- **Tags:** graph, dfs, backtracking · **Shared code:** dequeue, enqueue, visited-mark, backtrack-undo, path-snapshot

## The turn (five words)
**snapshot at the end, backtrack**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-0-06-print-all-paths-from-source-to-destination",
  "setting": "partition-maze",
  "kit": "badger",
  "settingLine": "Library maze of low shelving units over a graph plan, one door, a floor basket at the far gate.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "At source 0 with pickaxe mid-swing, exploring each directed branch; three completed path strips collect at destination 5.",
    "face": "Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, shoulders driving, headlamp on the floor."
  },
  "support": [
    {
      "owner": null,
      "beacon": "sad-return",
      "performer": "leo",
      "doing": "trudging back out of an exhausted aisle along his own out-and-back prints, the cell behind him opening again",
      "face": "Failure — brows drawn in and up at the centre, lids heavy, mouth flat, head down, shoulders dropped, palms turned out and empty, walking"
    }
  ],
  "cast": [
    "leo",
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "one pace in beside the shelving, an armful of books against his hip, chest turned to the peeling strips",
    "face": "Protective frown — brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the strips lifting off the floor"
  },
  "null_marker": null,
  "data": "Published Example 1: directed nodes 0..5 and exactly seven arrows 0→1, 0→2, 1→3, 2→3, 2→4, 3→5, 4→5. From source 0 to destination 5 the three simple paths are [0,1,3,5], [0,2,3,5], and [0,2,4,5]; one paper strip records each.",
  "modifiers": [
    {
      "name": "visited",
      "where": "only nodes in the current DFS path stay marked; Leo's returning steps show a branch un-marked for the next path"
    }
  ],
  "props": [],
  "turn": "snapshot at the end, backtrack",
  "oddity": "Each completed path peels itself off the trench floor as a paper strip and folds into the basket at the gate.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "Single lamp pool over the far gate, long shelf shadows reaching back toward the door.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(V!)"
  },
  "trap": "Marking a cell visited once and never un-marking it — most of the paths are never printed.",
  "probe": {
    "room": "the library maze of low shelving with a basket at the far gate",
    "who": "a miner badger trenching an aisle, a small boy trudging back empty-handed from another",
    "impossible": "finished paths peeling off the floor as paper strips and folding themselves into the basket",
    "means": "DFS pushes each node onto the path, copies the path at the destination, then pops it and un-marks on the way back"
  },
  "notes": "The six-node floor graph and three path strips match published Example 1 exactly. DFS copies a path on reaching node 5, then pops and un-marks while returning so shared node 3 may appear in separate valid paths. A single O(V+E) traversal cannot print all simple paths in general: the output and explored prefixes can be factorial. O(V!) is a safe worst-case time bound; recursion/path space is O(V), excluding stored output."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`partition-maze`](../../../../assets/settings/partition-maze/prompt.md) — Partition maze
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support beacon: [`sad-return`](../../../../assets/beacons/sad-return/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_460 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Library maze of low shelving units over a graph plan, one door, a floor basket at the far gate.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — At source 0 with pickaxe mid-swing, exploring each directed branch; three completed path strips collect at destination 5.; Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, shoulders driving, headlamp on the floor.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:sad-return performed by LEO] a single figure walking back along a straight out-and-back pair of footprints, both palms turned out and empty, head down — trudging back out of an exhausted aisle along his own out-and-back prints, the cell behind him opening again; Failure — brows drawn in and up at the centre, lids heavy, mouth flat, head down, shoulders dropped, palms turned out and empty, walking

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — one pace in beside the shelving, an armful of books against his hip, chest turned to the peeling strips; Protective frown — brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the strips lifting off the floor

[MODIFIERS] visited: only nodes in the current DFS path stay marked; Leo's returning steps show a branch un-marked for the next path

[DATA] Published Example 1: directed nodes 0..5 and exactly seven arrows 0→1, 0→2, 1→3, 2→3, 2→4, 3→5, 4→5. From source 0 to destination 5 the three simple paths are [0,1,3,5], [0,2,3,5], and [0,2,4,5]; one paper strip records each.

[ODDITY] Each completed path peels itself off the trench floor as a paper strip and folds into the basket at the gate.

[TONE] quiet suspense, subtle: Single lamp pool over the far gate, long shelf shadows reaching back toward the door. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only BRUNO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Marking a cell visited once and never un-marking it — most of the paths are never printed.)
```

## Recall probe (§15)
1. **Which room?** the library maze of low shelving with a basket at the far gate
2. **Who is in it, doing what?** a miner badger trenching an aisle, a small boy trudging back empty-handed from another
3. **What is impossible?** finished paths peeling off the floor as paper strips and folding themselves into the basket
4. **What does it mean?** DFS pushes each node onto the path, copies the path at the destination, then pops it and un-marks on the way back

## Encoder notes
The six-node floor graph and three path strips match published Example 1 exactly. DFS copies a path on reaching node 5, then pops and un-marks while returning so shared node 3 may appear in separate valid paths. A single O(V+E) traversal cannot print all simple paths in general: the output and explored prefixes can be factorial. O(V!) is a safe worst-case time bound; recursion/path space is O(V), excluding stored output.
