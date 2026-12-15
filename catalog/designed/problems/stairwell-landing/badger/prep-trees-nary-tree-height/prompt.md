# N-ary tree height — memory room

> Medium · Trees / Trees · pattern: N-ary tree DFS height · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-nary-tree-height/` · legacy plate: `memory-scenes/problems/trees/prep-trees-nary-tree-height.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of an N-ary tree, return its height: the number of nodes on the longest path from the root down to a leaf (0 for an empty tree).
- **Idea:** Height = 1 + the tallest child subtree.
- **Recipe:** nil -> 0; return 1 + max(getHeight(child))
- **Tags:** tree, dfs · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**one plus the tallest child**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-nary-tree-height",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Wooden stairwell landing with an exact seven-node N-ary tree board and a three-level height plaque.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "The miner badger points to the deepest leaf level and counts back up to root 1.",
    "face": "Determination — pickaxe mid-swing, brows down and in, lids narrowed, lower lip over set jaw, head low, weight on front paw."
  },
  "support": [
    {
      "owner": null,
      "beacon": "gear-nest",
      "performer": null,
      "doing": "Exposed meshed gears in the stairwell clock housing, each wheel driving one visibly smaller identical wheel, the innermost solid and stamped 1, untouched",
      "face": null
    },
    {
      "owner": null,
      "beacon": null,
      "performer": "ness",
      "doing": "Standing full height on the landing above, boot on its first step, palm flat on that landing's rail, a flight rising over her head",
      "face": "Measuring stillness — full height, chin lifted, palm flat on the rail, gaze running up the well, weight even."
    }
  ],
  "cast": [
    "ness",
    "dex"
  ],
  "witness": {
    "human": "dex",
    "doing": "Two paces inside on the side wall at the plate's near edge, beside the heap of folded treads",
    "face": "Sheepish oops — shoulders to ears, half-smile, eyes down at the folded treads heaped at the well's foot."
  },
  "null_marker": null,
  "data": "Root 1 has children 2, 3, 6; 3 has children 4, 5; 6 has child 7. Height is 3 levels.",
  "modifiers": [],
  "props": [],
  "turn": "one plus the tallest child",
  "oddity": "Every flight Badger climbs out of folds flat behind him into one stacked tread, the well growing shorter at his back.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "medium",
    "light": "Cool dimness where the folded treads stacking behind him hold the room's only pale source, the flights beyond dark.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Return 0 for a leaf instead of stopping at the empty child — the base case is where the off-by-one is set.",
  "probe": {
    "room": "wooden stairwell with a seven-node N-ary tree board",
    "who": "a miner badger climbing out of the deepest flight, gears meshing in the clock housing",
    "impossible": "the deepest third level resolves to a height of 3 on the plaque",
    "means": "an empty child is 0; a node's height is one plus its tallest child's height"
  },
  "notes": "Both images inspected at full size against Example 1: exact seven-node topology and height 3. Child arrays in the brief are zero-based indices, not node values."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support beacon: [`gear-nest`](../../../../assets/beacons/gear-nest/prompt.md)
- Witness: [DEX](../../../../memory-language/characters/dex/dex.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_391 words after the style block, budget 565. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Wooden stairwell landing with an exact seven-node N-ary tree board and a three-level height plaque.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — The miner badger points to the deepest leaf level and counts back up to root 1.; Determination — pickaxe mid-swing, brows down and in, lids narrowed, lower lip over set jaw, head low, weight on front paw.

[BEACON:gear-nest] inside a real working clock, lift, or press with its panel off: meshed exposed gears, each driving one or two visibly smaller identical ones, the smallest solid and stamped 1; untouched, not on a bench — Exposed meshed gears in the stairwell clock housing, each wheel driving one visibly smaller identical wheel, the innermost solid and stamped 1, untouched

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — Two paces inside on the side wall at the plate's near edge, beside the heap of folded treads; Sheepish oops — shoulders to ears, half-smile, eyes down at the folded treads heaped at the well's foot.

[DATA] Root 1 has children 2, 3, 6; 3 has children 4, 5; 6 has child 7. Height is 3 levels.

[ODDITY] Every flight Badger climbs out of folds flat behind him into one stacked tread, the well growing shorter at his back.

[TONE] hushed wonder, medium: Cool dimness where the folded treads stacking behind him hold the room's only pale source, the flights beyond dark. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only DEX reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Return 0 for a leaf instead of stopping at the empty child — the base case is where the off-by-one is set.)
```

## Recall probe (§15)
1. **Which room?** wooden stairwell with a seven-node N-ary tree board
2. **Who is in it, doing what?** a miner badger climbing out of the deepest flight, gears meshing in the clock housing
3. **What is impossible?** the deepest third level resolves to a height of 3 on the plaque
4. **What does it mean?** an empty child is 0; a node's height is one plus its tallest child's height

## Encoder notes
Both images inspected at full size against Example 1: exact seven-node topology and height 3. Child arrays in the brief are zero-based indices, not node values.
