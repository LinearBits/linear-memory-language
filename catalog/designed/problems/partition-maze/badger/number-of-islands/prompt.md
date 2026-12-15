# Number of Islands — memory room

> Medium · Graphs / Traversal & coloring · pattern: DFS flood fill · O(m·n)
> Folder: `problems/partition-maze/badger/number-of-islands/` · legacy plate: `memory-scenes/problems/graphs/number-of-islands.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an R × C grid of '1' (land) and '0' (water) characters, return the number of islands: maximal groups of land cells connected horizontally or vertically.
- **Idea:** For each unvisited '1', increment count and DFS to mark all connected '1's as visited.
- **Recipe:** DFS flood fill; For each unvisited '1', increment count and DFS to mark all connected '1's as visited
- **Tags:** graph, dfs, bfs, grid, stack · **Shared code:** —

## The turn (five words)
**Each new start counts one**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "number-of-islands",
  "setting": "partition-maze",
  "kit": "badger",
  "settingLine": "Panelled maze behind a three-by-three tiled floor showing the published second example: a four-cell T-shaped island and two isolated single cells.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Trenching the connected four-cell T-shaped island, pickaxe mid-swing at its upper-left edge; the two isolated lower land cells remain smooth.",
    "face": "Determination: brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw, pickaxe mid-swing."
  },
  "support": [],
  "cast": [
    "prof-quest"
  ],
  "witness": {
    "human": "prof-quest",
    "doing": "one pace in on the side wall at the plate's near edge, a rolled survey chart under his arm",
    "face": "Flustered scramble — knees bent, arms juggling the chart, mouth open, goggles turned to the sinking island"
  },
  "null_marker": null,
  "data": "Exactly the published Example 2 three-by-three grid. From far/top to near/bottom, land=1 and water=0: [1,1,1]; [0,1,0]; [1,0,1]. Six land cells form exactly three four-direction islands of sizes 4, 1, and 1; diagonal contact does not connect them.",
  "modifiers": [
    {
      "name": "Visited or seen",
      "where": "the hand-deep trench along every tile he has walked; finished islands stay trenched"
    }
  ],
  "props": [
    {
      "id": "graph-clusters-components",
      "where": "the four connected upper land tiles form one T-shaped island; the two isolated lower land tiles each start a new island"
    },
    {
      "id": "skirting-bounds",
      "where": "the checker stops a hand's width short of every wall behind a plain skirting strip; his next step toward it is held back"
    }
  ],
  "turn": "Each new start counts one",
  "oddity": "His trench races along all four connected upper land tiles as one mark while the two isolated lower tiles stay untouched.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dim maze lit only by his headlamp, the sinking island rimmed in that single beam.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(m·n)"
  },
  "trap": "Count every land cell, or restart the walk from cells you have already sunk, instead of drowning each island once.",
  "probe": {
    "room": "the panelled maze behind the exact three-by-three example grid",
    "who": "a miner badger trenching the four-cell T-shaped island, headlamp on its upper-left cell",
    "impossible": "his trench races across the four connected land tiles while both isolated lower tiles stay untouched",
    "means": "loop the cells; on each unvisited land cell add one to the count and DFS the whole island, marking as you go"
  },
  "notes": "The visible grid is exactly published Example 2: 111/010/101. Horizontal and vertical connections make the upper four cells one island and leave each lower land tile isolated, so the answer is three. Badger's trench marks the one DFS flood fill; scanning for the next unvisited land tile starts the next island. With n=R*C input cells, a straight climb encodes O(R*C) work."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`partition-maze`](../../../../assets/settings/partition-maze/prompt.md) — Partition maze
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Prop: [`graph-clusters-components`](../../../../assets/props/graph-clusters-components/prompt.md) — connected components — the outer loop over unvisited nodes
- Prop: [`skirting-bounds`](../../../../assets/props/skirting-bounds/prompt.md) — bounds check
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_410 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Panelled maze behind a three-by-three tiled floor showing the published second example: a four-cell T-shaped island and two isolated single cells.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Trenching the connected four-cell T-shaped island, pickaxe mid-swing at its upper-left edge; the two isolated lower land cells remain smooth.; Determination: brows down and in.

[WITNESS:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions. — one pace in on the side wall at the plate's near edge, a rolled survey chart under his arm; Flustered scramble — knees bent, arms juggling the chart.

[MODIFIERS] Visited or seen: the hand-deep trench along every tile he has walked; finished islands stay trenched · graph-clusters-components: the four connected upper land tiles form one T-shaped island; the two isolated lower land tiles each start a new island · skirting-bounds: the checker stops a hand's width short of every wall behind a plain skirting strip; his next step toward it is held back

[DATA] Exactly the published Example 2 three-by-three grid. From far/top to near/bottom, land=1 and water=0: [1,1,1]; [0,1,0]; [1,0,1]. Six land cells form exactly three four-direction islands of sizes 4, 1, and 1; diagonal contact does not connect them.

[ODDITY] His trench races along all four connected upper land tiles as one mark while the two isolated lower tiles stay untouched.

[TONE] hushed wonder, theatrical: Cool dim maze lit only by his headlamp, the sinking island rimmed in that single beam. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only PROF. QUEST reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Count every land cell, or restart the walk from cells you have already sunk, instead of drowning each island once.)
```

## Recall probe (§15)
1. **Which room?** the panelled maze behind the exact three-by-three example grid
2. **Who is in it, doing what?** a miner badger trenching the four-cell T-shaped island, headlamp on its upper-left cell
3. **What is impossible?** his trench races across the four connected land tiles while both isolated lower tiles stay untouched
4. **What does it mean?** loop the cells; on each unvisited land cell add one to the count and DFS the whole island, marking as you go

## Encoder notes
The visible grid is exactly published Example 2: 111/010/101. Horizontal and vertical connections make the upper four cells one island and leave each lower land tile isolated, so the answer is three. Badger's trench marks the one DFS flood fill; scanning for the next unvisited land tile starts the next island. With n=R*C input cells, a straight climb encodes O(R*C) work.
