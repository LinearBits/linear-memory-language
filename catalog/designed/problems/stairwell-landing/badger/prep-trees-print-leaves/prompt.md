# Print leaves — memory room

> Medium · Trees / Trees · pattern: Post-order leaves · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-print-leaves/` · legacy plate: `memory-scenes/problems/trees/prep-trees-print-leaves.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, return the values of its leaves (nodes with no children) in left-to-right order; an empty tree has no leaves.
- **Idea:** Collect every node that has no children.
- **Recipe:** both children nil -> append val
- **Tags:** tree · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**Capped both sides means leaf.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-print-leaves",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Stairwell with the full six-node tree and three highlighted leaf nodes.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger collects only the capped leaf nodes 4, 5, and 6.",
    "face": "Determination — brows down and in, lids narrowed, lower lip out over a set jaw, head low, weight forward."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "ness",
      "doing": "at full height on the upper landing, boot on the first tread, palm flat on the rail, facing up the well — the room's depth unit",
      "face": "Measuring stillness — chin lifted, spine straight, mouth closed, gaze running up the well, palm flat on the rail"
    }
  ],
  "cast": [
    "ness",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "two paces in on the side wall at the plate's near edge, donut in one hand",
    "face": "Wide-eyed surprise — brows shot up, round eyes, mouth open, head and chest snapped toward the unscrewing rail caps, donut forgotten"
  },
  "null_marker": null,
  "data": "Tree [1,2,3,4,5,null,6] → leaves [4,5,6].",
  "modifiers": [],
  "props": [],
  "turn": "Capped both sides means leaf.",
  "oddity": "At every landing capped on both sides the two rail caps unscrew themselves and fall as pebbles into the basket at Badger's boot.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "medium",
    "light": "cool dimness, the headlamp beam the room's single primary source, motes drifting through it",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": null,
  "probe": {
    "room": "stairwell with tree 1 / 2,3 / 4,5,null,6",
    "who": "a miner badger with a floor basket at his boot, a teen detective measuring the well, a big kid on the side wall",
    "impossible": "only the three capped leaf nodes lighting up and entering the output",
    "means": "recurse both ways; when a node has no left and no right child, append it and return"
  },
  "notes": "Both views show the published six-node tree and leaves [4,5,6]. The previous 1/2/3 pebble groups were unrelated to the example."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)

## Render prompt — paste-ready (§12 order)

_275 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Stairwell with the full six-node tree and three highlighted leaf nodes.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger collects only the capped leaf nodes 4, 5, and 6.; Determination — brows down and in, lids narrowed, lower lip out over a set jaw, head low, weight forward.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — two paces in on the side wall at the plate's near edge, donut in one hand; Wide-eyed surprise — brows shot up, round eyes, mouth open, head and chest snapped toward the unscrewing rail caps, donut forgotten

[DATA] Tree [1,2,3,4,5,null,6] → leaves [4,5,6].

[ODDITY] At every landing capped on both sides the two rail caps unscrew themselves and fall as pebbles into the basket at Badger's boot.

[TONE] hushed wonder, medium: cool dimness, the headlamp beam the room's single primary source, motes drifting through it. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only BEN reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** stairwell with tree 1 / 2,3 / 4,5,null,6
2. **Who is in it, doing what?** a miner badger with a floor basket at his boot, a teen detective measuring the well, a big kid on the side wall
3. **What is impossible?** only the three capped leaf nodes lighting up and entering the output
4. **What does it mean?** recurse both ways; when a node has no left and no right child, append it and return

## Encoder notes
Both views show the published six-node tree and leaves [4,5,6]. The previous 1/2/3 pebble groups were unrelated to the example.
