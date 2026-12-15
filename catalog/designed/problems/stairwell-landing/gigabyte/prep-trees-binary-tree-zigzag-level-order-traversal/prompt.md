# Binary Tree Zigzag Level Order Traversal — memory room

> Hard · Trees / Trees · pattern: BFS + Direction Toggle · O(n)
> Folder: `problems/stairwell-landing/gigabyte/prep-trees-binary-tree-zigzag-level-order-traversal/` · legacy plate: `memory-scenes/problems/trees/prep-trees-binary-tree-zigzag-level-order-traversal.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, return its zigzag level order traversal: one row per level, with level 0 read left to right, level 1 right to left, and alternating after that; an empty tree returns [].
- **Idea:** Use BFS level by level; place each value at index `i` from left to right or at `levelSize - 1 - i` from right to left.
- **Recipe:** Standard BFS level-by-level. For each level, place values at index `i` (left-to-right) or `levelSize-1-i` (right-to-left); Toggle `leftToRight` flag each level
- **Tags:** tree, bfs · **Shared code:** guard-empty, dequeue, enqueue, node-struct, swap, binary-search-init

## The turn (five words)
**Only the writing order flips.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-binary-tree-zigzag-level-order-traversal",
  "setting": "stairwell-landing",
  "kit": "gigabyte",
  "settingLine": "Painted stairwell with a five-node tree and three alternating traversal rows.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "Gigabyte reads level 0 forward, level 1 backward, and level 2 forward.",
    "face": "Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, weight sunk."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "ness",
      "doing": "the depth-scale body on the landing below — full height, boot on the first step, palm on the rail, a flight above her head and one below her feet",
      "face": "Measuring stillness — chin lifted, gaze running up the well, palm flat on the rail, mouth closed, feet square"
    }
  ],
  "cast": [
    "ness",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "one pace in on the side wall at the near edge, an empty tile tray under one arm",
    "face": "Delighted disbelief — brows high, wide open grin, chest out, weight rocked back, both hands up toward the backwards ring"
  },
  "null_marker": null,
  "data": "Tree [3,9,20,null,null,15,7]; zigzag order [[3],[20,9],[15,7]].",
  "modifiers": [
    {
      "name": "reversal",
      "where": "the second landing's finished tile row is turned about, every tile facing back the way it came, standing still"
    }
  ],
  "props": [],
  "turn": "Only the writing order flips.",
  "oddity": "At every second landing the ring Gigabyte just set off runs backwards, and the tiles it carries arrive along the landing in reverse order.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "hard mid-crash daylight bouncing off terrazzo, dust thrown up by the landing",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Reverse the queue itself on alternate levels — that scrambles the next level's order; only the finished row is turned about.",
  "probe": {
    "room": "stairwell with tree 3 / 9,20 / 15,7 and alternating row arrows",
    "who": "a teal lizard landing one ring per level down the well",
    "impossible": "the middle-level ring running from 20 back to 9",
    "means": "plain BFS level by level; write each level left-to-right or right-to-left by a flag flipped per level"
  },
  "notes": "Published middle row reverses to [20,9], while bottom row stays [15,7]. Both views show exact result and topology."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_319 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Painted stairwell with a five-node tree and three alternating traversal rows.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — Gigabyte reads level 0 forward, level 1 backward, and level 2 forward.; Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, weight sunk.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — one pace in on the side wall at the near edge, an empty tile tray under one arm; Delighted disbelief — brows high, wide open grin, chest out, weight rocked back, both hands up toward the backwards ring

[MODIFIERS] reversal: the second landing's finished tile row is turned about, every tile facing back the way it came, standing still

[DATA] Tree [3,9,20,null,null,15,7]; zigzag order [[3],[20,9],[15,7]].

[ODDITY] At every second landing the ring Gigabyte just set off runs backwards, and the tiles it carries arrive along the landing in reverse order.

[TONE] comic chaos, theatrical: hard mid-crash daylight bouncing off terrazzo, dust thrown up by the landing. Only BEN reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Reverse the queue itself on alternate levels — that scrambles the next level's order; only the finished row is turned about.)
```

## Recall probe (§15)
1. **Which room?** stairwell with tree 3 / 9,20 / 15,7 and alternating row arrows
2. **Who is in it, doing what?** a teal lizard landing one ring per level down the well
3. **What is impossible?** the middle-level ring running from 20 back to 9
4. **What does it mean?** plain BFS level by level; write each level left-to-right or right-to-left by a flag flipped per level

## Encoder notes
Published middle row reverses to [20,9], while bottom row stays [15,7]. Both views show exact result and topology.
