# Print vertical — memory room

> Medium · Trees / Trees · pattern: Column map BFS · O(n)
> Folder: `problems/stairwell-landing/gigabyte/prep-trees-print-vertical/` · legacy plate: `memory-scenes/problems/trees/prep-trees-print-vertical.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, return its node values grouped by vertical column, from the leftmost column to the rightmost. The root is in column 0, and a left or right child is one column to the left or right of its parent. Within a column, list values from top to bottom, and list values in the same row from left to right.
- **Idea:** Track a column offset: root=0, left is -1, right is +1.
- **Recipe:** BFS carrying col; map col->vals; emit min..max columns
- **Tags:** tree, bfs · **Shared code:** guard-empty, dequeue, enqueue, node-struct, sort-call

## The turn (five words)
**Each node carries its column.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-print-vertical",
  "setting": "stairwell-landing",
  "kit": "gigabyte",
  "settingLine": "Timber stairwell with an exact five-node vertical-order board and four column trays.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "Gigabyte groups the nodes by horizontal offset and reads four columns from left to right.",
    "face": "Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "bruno",
      "doing": "at full height on the middle landing, boot on the first tread, palm flat on the rail, facing up the well — the room's depth unit",
      "face": "Measuring stillness — chin lifted, spine straight, mouth closed, gaze running up the well, palm flat on the rail"
    }
  ],
  "cast": [
    "bruno",
    "dex"
  ],
  "witness": {
    "human": "dex",
    "doing": "one pace in on the side wall under the first flight, beside the column hooks, an empty pouch in one hand",
    "face": "Sheepish oops — shoulders to ears, half-smile, head turned down at the pebbles landing in a pouch he never filled"
  },
  "null_marker": null,
  "data": "Tree [3,9,20,null,null,15,7] → columns [9], [3,15], [20], [7].",
  "modifiers": [],
  "props": [],
  "turn": "Each node carries its column.",
  "oddity": "Pebbles his ring shakes from the niches drift sideways through the air and drop themselves into the pouch one hook left or right.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "a single lamp under the first flight pooling on the column hooks, the upper well left dim",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Walk depth-first and a column's values come back in the wrong top-to-bottom order.",
  "probe": {
    "room": "stairwell with tree 3 / 9,20 / 15,7 and four column guides",
    "who": "a teal lizard mid-landing with rings in the floor, a big man measuring the well, a wizard boy at the hooks",
    "impossible": "node 15 drifting into the same column tray as root 3",
    "means": "BFS carrying a column offset — left is col-1, right is col+1; append into cols[col]; emit min..max"
  },
  "notes": "Both views show the published five-node tree and exact four groups. The old three-pouch pebble scene omitted the +2 column."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Witness: [DEX](../../../../memory-language/characters/dex/dex.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_310 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Timber stairwell with an exact five-node vertical-order board and four column trays.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — Gigabyte groups the nodes by horizontal offset and reads four columns from left to right.; Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading.

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — one pace in on the side wall under the first flight, beside the column hooks, an empty pouch in one hand; Sheepish oops — shoulders to ears, half-smile, head turned down at the pebbles landing in a pouch he never filled

[DATA] Tree [3,9,20,null,null,15,7] → columns [9], [3,15], [20], [7].

[ODDITY] Pebbles his ring shakes from the niches drift sideways through the air and drop themselves into the pouch one hook left or right.

[TONE] quiet suspense, subtle: a single lamp under the first flight pooling on the column hooks, the upper well left dim. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only DEX reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Walk depth-first and a column's values come back in the wrong top-to-bottom order.)
```

## Recall probe (§15)
1. **Which room?** stairwell with tree 3 / 9,20 / 15,7 and four column guides
2. **Who is in it, doing what?** a teal lizard mid-landing with rings in the floor, a big man measuring the well, a wizard boy at the hooks
3. **What is impossible?** node 15 drifting into the same column tray as root 3
4. **What does it mean?** BFS carrying a column offset — left is col-1, right is col+1; append into cols[col]; emit min..max

## Encoder notes
Both views show the published five-node tree and exact four groups. The old three-pouch pebble scene omitted the +2 column.
