# Recover Binary Search Tree — memory room

> Medium · Trees / Trees · pattern: Inorder DFS (find two inversions) · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-recover-binary-search-tree/` · legacy plate: `memory-scenes/problems/trees/prep-trees-recover-binary-search-tree.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary search tree with distinct values in which the values of exactly two nodes were swapped by mistake, restore the tree in place so that it is a valid binary search tree again, without changing its structure.
- **Idea:** In-order traversal of a valid BST is sorted. Two swapped nodes create inversions.
- **Recipe:** In-order traversal of a valid BST is sorted. Track `prev`; at the first inversion save `prev` as `first`, at every inversion set `second` to the current node, then swap their values.
- **Tags:** tree, dfs · **Shared code:** guard-empty, node-struct, window-slide

## The turn (five words)
**In-order must climb; two don't.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-recover-binary-search-tree",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Warm stairwell landing with side-by-side before and after BST boards.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "The miner badger swaps the out-of-order values 2 and 3 while leaving the tree shape fixed.",
    "face": "Determination — brows down and in, lids narrowed, lower lip out over a set jaw, head low, weight forward."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "h",
      "doing": "at full height on the top landing, boot on the first tread, palm flat on the rail, facing up the well — the room's depth unit",
      "face": "Measuring stillness — chin lifted, spine straight, mouth closed, gaze running up the well, palm flat on the rail"
    }
  ],
  "cast": [
    "h",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "two paces in on the side wall at the plate's near edge, one loose numeral tile held in both hands",
    "face": "Shock — O-mouth, round eyes, whole body twisted toward the two tiles swapping in mid-air"
  },
  "null_marker": null,
  "data": "Before [3,1,2] has inorder [1,3,2]. Swap 2 and 3 to get [2,1,3] with inorder [1,2,3].",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the in-order niche tiles climb as he descends — the run is graded ascending except at the two that break it"
    }
  ],
  "props": [],
  "turn": "In-order must climb; two don't.",
  "oddity": "The two out-of-order niche tiles have left their niches and hang in mid-air above Badger's headlamp, still trading places with each other.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "even lamp wash down the whole well, still air, every niche evenly lit",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Collect the in-order list, sort a copy and rewrite every node — a whole array you never needed.",
  "probe": {
    "room": "warm stairwell with paired three-node BST boards",
    "who": "a miner badger stepping up out of a left flight, a tall man measuring the well, a small girl on the side wall",
    "impossible": "only the values 2 and 3 exchange positions while every tree edge stays fixed",
    "means": "in-order walk keeping prev; where prev.val > node.val record the first and the second; swap their two values at the end"
  },
  "notes": "Both views inspected full-size against Example 1. Before and after each contain three exact values and two unchanged edges."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_332 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Warm stairwell landing with side-by-side before and after BST boards.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — The miner badger swaps the out-of-order values 2 and 3 while leaving the tree shape fixed.; Determination — brows down and in, lids narrowed, lower lip out over a set jaw, head low, weight forward.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — two paces in on the side wall at the plate's near edge, one loose numeral tile held in both hands; Shock — O-mouth, round eyes, whole body twisted toward the two tiles swapping in mid-air

[MODIFIERS] sorting: the in-order niche tiles climb as he descends — the run is graded ascending except at the two that break it

[DATA] Before [3,1,2] has inorder [1,3,2]. Swap 2 and 3 to get [2,1,3] with inorder [1,2,3].

[ODDITY] The two out-of-order niche tiles have left their niches and hang in mid-air above Badger's headlamp, still trading places with each other.

[TONE] steady craft, subtle: even lamp wash down the whole well, still air, every niche evenly lit. Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Collect the in-order list, sort a copy and rewrite every node — a whole array you never needed.)
```

## Recall probe (§15)
1. **Which room?** warm stairwell with paired three-node BST boards
2. **Who is in it, doing what?** a miner badger stepping up out of a left flight, a tall man measuring the well, a small girl on the side wall
3. **What is impossible?** only the values 2 and 3 exchange positions while every tree edge stays fixed
4. **What does it mean?** in-order walk keeping prev; where prev.val > node.val record the first and the second; swap their two values at the end

## Encoder notes
Both views inspected full-size against Example 1. Before and after each contain three exact values and two unchanged edges.
