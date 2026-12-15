# Binary Tree Vertical Order Traversal — memory room

> Medium · Trees / Trees · pattern: BFS + Column Map · O(n)
> Folder: `problems/stairwell-landing/gigabyte/prep-trees-binary-tree-vertical-order-traversal/` · legacy plate: `memory-scenes/problems/trees/prep-trees-binary-tree-vertical-order-traversal.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, return its node values grouped by vertical column (root at column 0, a left child one column left, a right child one column right), columns ordered left to right; within a column, values go top to bottom, and nodes sharing a row and column appear left to right. An empty tree returns [].
- **Idea:** BFS with column tracking: root=col 0, left=col-1, right=col+1.
- **Recipe:** BFS with column tracking: root=col 0, left=col-1, right=col+1; BFS naturally gives top-to-bottom, left-to-right order within same column
- **Tags:** tree, bfs · **Shared code:** guard-empty, dequeue, enqueue, node-struct, sort-call, running-best

## The turn (five words)
**Columns, not levels, group them.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-binary-tree-vertical-order-traversal",
  "setting": "stairwell-landing",
  "kit": "gigabyte",
  "settingLine": "Glass-roofed atrium stairwell with a five-node tree and four exact vertical column groups.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "Gigabyte visits nodes by level while the cabinet groups columns -1,0,1,2.",
    "face": "Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, weight sunk."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "bruno",
      "doing": "the depth-scale body on the lowest landing — full height, boot on the first step, palm on the rail, a flight above his head and one under his feet",
      "face": "Measuring stillness — chin lifted, gaze running up the well, palm flat on the rail, mouth closed, feet square"
    }
  ],
  "cast": [
    "bruno",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "mid-depth beside the key cabinet, one hand flat on the landing rail",
    "face": "Quick shock — chin snapped sideways, brows high, lips parted, one palm flat on the rail, eyes on the hanging stacks"
  },
  "null_marker": null,
  "data": "Tree [3,9,20,null,null,15,7]; vertical order [[9],[3,15],[20],[7]].",
  "modifiers": [],
  "props": [],
  "turn": "Columns, not levels, group them.",
  "oddity": "Each ring Gigabyte sets off sends the landings' niche tiles sliding off into three vertical stacks that hang in the open well.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "pale even light falling down the glass roof, the air still, one long shadow across the treads",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Collect every node and sort by column then row afterwards — the level walk already delivers each column top-down, left-right.",
  "probe": {
    "room": "atrium stairwell with tree 3 / 9,20 / 15,7",
    "who": "a teal lizard landing rings down the well, level by level",
    "impossible": "the node 15 joining root 3 in the same vertical column",
    "means": "BFS with a column carried per node — left is column minus one, right plus one; read the columns in order"
  },
  "notes": "Published example has four columns, not three. Both views show [9], [3,15], [20], [7] and exact tree topology."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_302 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Glass-roofed atrium stairwell with a five-node tree and four exact vertical column groups.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — Gigabyte visits nodes by level while the cabinet groups columns -1,0,1,2.; Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, weight sunk.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — mid-depth beside the key cabinet, one hand flat on the landing rail; Quick shock — chin snapped sideways, brows high, lips parted, one palm flat on the rail, eyes on the hanging stacks

[DATA] Tree [3,9,20,null,null,15,7]; vertical order [[9],[3,15],[20],[7]].

[ODDITY] Each ring Gigabyte sets off sends the landings' niche tiles sliding off into three vertical stacks that hang in the open well.

[TONE] quiet suspense, subtle: pale even light falling down the glass roof, the air still, one long shadow across the treads. Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Collect every node and sort by column then row afterwards — the level walk already delivers each column top-down, left-right.)
```

## Recall probe (§15)
1. **Which room?** atrium stairwell with tree 3 / 9,20 / 15,7
2. **Who is in it, doing what?** a teal lizard landing rings down the well, level by level
3. **What is impossible?** the node 15 joining root 3 in the same vertical column
4. **What does it mean?** BFS with a column carried per node — left is column minus one, right plus one; read the columns in order

## Encoder notes
Published example has four columns, not three. Both views show [9], [3,15], [20], [7] and exact tree topology.
