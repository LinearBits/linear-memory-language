# Binary Tree Maximum Path Sum — memory room

> Medium · Trees / Trees · pattern: Post-order DFS · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-binary-tree-maximum-path-sum/` · legacy plate: `memory-scenes/problems/trees/prep-trees-binary-tree-maximum-path-sum.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a non-empty binary tree, return the maximum path sum, where a path is a sequence of nodes joined by parent–child edges that uses each node at most once, contains at least one node, and need not pass through the root.
- **Idea:** Post-order DFS: at each node, compute `left` and `right` subtree max gains (floor at 0 to drop negatives).
- **Recipe:** return the node value plus its best nonnegative child gain; update a global maximum with both child gains through the node
- **Tags:** tree, dfs · **Shared code:** guard-empty, dequeue, enqueue, node-struct, running-best

## The turn (five words)
**Return one side, count both.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-binary-tree-maximum-path-sum",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Basalt stairwell with a five-node tree board and glowing best-path calculation.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger identifies the 15→20→7 path inside the right subtree and records its sum 42.",
    "face": "Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "ness",
      "doing": "the depth-scale body one landing down — full height, boot on the first step, palm on the rail, a flight above her head and one below her feet",
      "face": "Measuring stillness — chin lifted, gaze running up the well, palm flat on the rail, mouth closed, feet square"
    }
  ],
  "cast": [
    "ness",
    "dex"
  ],
  "witness": {
    "human": "dex",
    "doing": "mid-depth beside the niche tiles on the near side wall, coat sleeves pushed back",
    "face": "Eureka wonder — eyes and mouth round, arms lifted, hands open, chin up, body turned to the rising ropes"
  },
  "null_marker": null,
  "data": "Tree [-10,9,20,null,null,15,7]; maximum path uses 15+20+7=42.",
  "modifiers": [],
  "props": [],
  "turn": "Return one side, count both.",
  "oddity": "Two glowing ropes rise from the flights below, cross inside the landing's niche, and only the longer one climbs past the rail alone.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "cool dimness; the crossing ropes' own glow deep in the well is the room's single primary source",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Compute a path sum separately from every node — the post-order return already carries each subtree's best gain up once.",
  "probe": {
    "room": "stairwell with tree -10 / 9,20 / 15,7",
    "who": "a miner badger climbing out of a trenched flight, pickaxe into the landing floor",
    "impossible": "only the 15→20→7 path illuminating while the maximum changes to 42",
    "means": "post-order: take each child's gain, floor it at zero, score node plus both, return node plus the better one"
  },
  "notes": "Published example maximum is 42, achieved by 15+20+7 without root -10. Both views show all five nodes and exact path."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [DEX](../../../../memory-language/characters/dex/dex.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_306 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Basalt stairwell with a five-node tree board and glowing best-path calculation.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger identifies the 15→20→7 path inside the right subtree and records its sum 42.; Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw.

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — mid-depth beside the niche tiles on the near side wall, coat sleeves pushed back; Eureka wonder — eyes and mouth round, arms lifted, hands open, chin up, body turned to the rising ropes

[DATA] Tree [-10,9,20,null,null,15,7]; maximum path uses 15+20+7=42.

[ODDITY] Two glowing ropes rise from the flights below, cross inside the landing's niche, and only the longer one climbs past the rail alone.

[TONE] hushed wonder, theatrical: cool dimness; the crossing ropes' own glow deep in the well is the room's single primary source. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only DEX reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Compute a path sum separately from every node — the post-order return already carries each subtree's best gain up once.)
```

## Recall probe (§15)
1. **Which room?** stairwell with tree -10 / 9,20 / 15,7
2. **Who is in it, doing what?** a miner badger climbing out of a trenched flight, pickaxe into the landing floor
3. **What is impossible?** only the 15→20→7 path illuminating while the maximum changes to 42
4. **What does it mean?** post-order: take each child's gain, floor it at zero, score node plus both, return node plus the better one

## Encoder notes
Published example maximum is 42, achieved by 15+20+7 without root -10. Both views show all five nodes and exact path.
