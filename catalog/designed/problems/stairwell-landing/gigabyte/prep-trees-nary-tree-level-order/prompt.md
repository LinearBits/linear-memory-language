# N-ary tree level order — memory room

> Medium · Trees / Trees · pattern: N-ary BFS level order · O(n)
> Folder: `problems/stairwell-landing/gigabyte/prep-trees-nary-tree-level-order/` · legacy plate: `memory-scenes/problems/trees/prep-trees-nary-tree-level-order.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an n-ary tree as a list of nodes (node 0 is the root; each node has a value and an ordered list of child indices), return its level-order traversal: a list of levels from top to bottom, each holding that level's values from left to right. An empty tree has no levels (the reference returns null).
- **Idea:** Process the whole frontier, gathering all children into the next level.
- **Recipe:** row = frontier vals; next frontier = all children
- **Tags:** tree, bfs · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**the whole frontier at once**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-nary-tree-level-order",
  "setting": "stairwell-landing",
  "kit": "gigabyte",
  "settingLine": "Light-filled wide stairwell with a six-node N-ary tree board divided into three colored level bands.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "Gigabyte points to the next whole row of nodes as the frontier moves down one level.",
    "face": "Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "prof-quest",
      "doing": "Standing full height on the landing below, boot on its first step, palm flat on that landing's rail, a flight above his head and one below",
      "face": "Measuring stillness — full height, chin lifted, palm flat on the rail, gaze running up the well, weight even."
    }
  ],
  "cast": [
    "prof-quest",
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "One pace inside on the side wall at the plate's near edge, chains clipped at his belt",
    "face": "Wince — shoulders up, teeth showing, head turned up to the floating row of steps, flinching lean-back."
  },
  "null_marker": null,
  "data": "Root 1 has children 3, 2, 4; 3 has children 5, 6. Level order is [[1], [3,2,4], [5,6]].",
  "modifiers": [],
  "props": [],
  "turn": "the whole frontier at once",
  "oddity": "The whole next row of steps has detached and floats level at Gigabyte's shoulder, waiting to be set down as one landing.",
  "tone": {
    "register": "warm triumph",
    "intensity": "theatrical",
    "light": "Golden wash pouring up the wide well from the door-side wall, dust motes turning over the floating row.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Recurse child by child stamping depths — swapping whole frontiers hands you the rows without carrying a depth at all.",
  "probe": {
    "room": "light-filled stairwell with three colored tree levels",
    "who": "a teal lizard mid-landing, one ring lifting every child flight at once",
    "impossible": "the six nodes align into whole horizontal frontiers before the next row appears",
    "means": "read the whole current frontier as one row, gather all their children as the next frontier"
  },
  "notes": "Both images inspected at full size against Example 1: exact child order, six unique values, and three output rows. Child arrays in the brief are zero-based indices."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_324 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Light-filled wide stairwell with a six-node N-ary tree board divided into three colored level bands.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — Gigabyte points to the next whole row of nodes as the frontier moves down one level.; Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — One pace inside on the side wall at the plate's near edge, chains clipped at his belt; Wince — shoulders up, teeth showing, head turned up to the floating row of steps, flinching lean-back.

[DATA] Root 1 has children 3, 2, 4; 3 has children 5, 6. Level order is [[1], [3,2,4], [5,6]].

[ODDITY] The whole next row of steps has detached and floats level at Gigabyte's shoulder, waiting to be set down as one landing.

[TONE] warm triumph, theatrical: Golden wash pouring up the wide well from the door-side wall, dust motes turning over the floating row. Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Recurse child by child stamping depths — swapping whole frontiers hands you the rows without carrying a depth at all.)
```

## Recall probe (§15)
1. **Which room?** light-filled stairwell with three colored tree levels
2. **Who is in it, doing what?** a teal lizard mid-landing, one ring lifting every child flight at once
3. **What is impossible?** the six nodes align into whole horizontal frontiers before the next row appears
4. **What does it mean?** read the whole current frontier as one row, gather all their children as the next frontier

## Encoder notes
Both images inspected at full size against Example 1: exact child order, six unique values, and three output rows. Child arrays in the brief are zero-based indices.
