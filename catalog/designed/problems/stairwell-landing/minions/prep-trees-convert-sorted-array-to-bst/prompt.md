# Convert sorted array to BST — memory room

> Medium · Trees / Trees · pattern: Mid divide BST · O(n)
> Folder: `problems/stairwell-landing/minions/prep-trees-convert-sorted-array-to-bst/` · legacy plate: `memory-scenes/problems/trees/prep-trees-convert-sorted-array-to-bst.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array nums sorted in strictly increasing order, return the root of a height-balanced binary search tree that contains exactly the values of nums. In a height-balanced tree, every node's two subtrees differ in height by at most 1. Any such tree is accepted, and an empty array returns null.
- **Idea:** Middle element becomes the root; recurse on the two halves.
- **Recipe:** build(l,r): m=(l+r)/2 root, build(l,m-1), build(m+1,r)
- **Tags:** tree · **Shared code:** node-struct, binary-search-mid

## The turn (five words)
**The middle becomes the root.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-convert-sorted-array-to-bst",
  "setting": "stairwell-landing",
  "kit": "minions",
  "settingLine": "Warm split stairwell with exact sorted input jars and one balanced BST output board.",
  "anchor": {
    "owner": null,
    "beacon": "minions",
    "performer": "ben",
    "action": "Ben selects middle value 0 as root and his helpers build the left and right ranges.",
    "face": "Wide-eyed surprise — brows shot up, mouth open, chin dropped toward the unfolding jar in his palms, weight rocked back."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "h",
      "doing": "the depth-scale body on the lowest landing — full height, boot on the first step, palm on the rail, a flight above his head and one under his feet",
      "face": "Measuring stillness — chin lifted, gaze running up the well, palm flat on the rail, mouth closed, feet square"
    }
  ],
  "cast": [
    "ben",
    "h"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Sorted array [-10,-3,0,5,9] → BST level order [0,-10,5,null,-3,null,9].",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the bin run's jars stand in one naturally graded row, smallest at the near end"
    }
  ],
  "props": [],
  "turn": "The middle becomes the root.",
  "oddity": "The middle jar lifts itself out of the bin run into Ben's open palms and unfolds there into the landing he is standing on.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "golden hour down the well, dust motes over the graded jars, chins lifted",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Insert the sorted values one by one into a BST — sorted input degenerates into a single sloping flight.",
  "probe": {
    "room": "warm stairwell with five sorted jars and a five-node BST board",
    "who": "a big kid with palms up at the landing and a half-size copy returning with a basket of treads",
    "impossible": "the middle jar becoming root while the remaining jars form balanced subtrees",
    "means": "take the middle element as the root, build the left half and the right half the same way, hang them under it"
  },
  "notes": "Both views show the exact published output [0,-10,5,null,-3,null,9], including empty left child positions. Other balanced answers can be valid, but this cue follows the worked example."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor beacon: [`minions`](../../../../assets/beacons/minions/prompt.md) performed by [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_271 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Warm split stairwell with exact sorted input jars and one balanced BST output board.

[CAST:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions.

[BEACON:minions performed by BEN] the main human full-size, arms out at waist height palms up; at most three uniformly shrunk copies (same costume, hair), head-tops at the main human's waist, on the floor, not overlapping — Ben selects middle value 0 as root and his helpers build the left and right ranges.; Wide-eyed surprise — brows shot up, mouth open, chin dropped toward the unfolding jar in his palms, weight rocked back.

[MODIFIERS] sorting: the bin run's jars stand in one naturally graded row, smallest at the near end

[DATA] Sorted array [-10,-3,0,5,9] → BST level order [0,-10,5,null,-3,null,9].

[ODDITY] The middle jar lifts itself out of the bin run into Ben's open palms and unfolds there into the landing he is standing on.

[TONE] warm triumph, medium: golden hour down the well, dust motes over the graded jars, chins lifted.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Insert the sorted values one by one into a BST — sorted input degenerates into a single sloping flight.)
```

## Recall probe (§15)
1. **Which room?** warm stairwell with five sorted jars and a five-node BST board
2. **Who is in it, doing what?** a big kid with palms up at the landing and a half-size copy returning with a basket of treads
3. **What is impossible?** the middle jar becoming root while the remaining jars form balanced subtrees
4. **What does it mean?** take the middle element as the root, build the left half and the right half the same way, hang them under it

## Encoder notes
Both views show the exact published output [0,-10,5,null,-3,null,9], including empty left child positions. Other balanced answers can be valid, but this cue follows the worked example.
