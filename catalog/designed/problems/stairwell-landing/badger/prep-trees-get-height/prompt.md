# Get height — memory room

> Easy · Trees / Trees · pattern: Post-order height · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-get-height/` · legacy plate: `memory-scenes/problems/trees/prep-trees-get-height.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, return its height: the number of nodes on the longest path from the root down to a leaf (0 for an empty tree).
- **Idea:** Height is 1 plus the taller child.
- **Recipe:** nil->0; return 1+max(L,R)
- **Tags:** tree · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**One more than the taller**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-get-height",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Split stairwell with a measuring post and a three-level five-node binary tree board.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger compares branch depths and marks the third level as the longest root-to-leaf path.",
    "face": "Determination: brows down and in, lids narrowed, lower lip pushed over a set jaw, head low, shoulders driving, pickaxe mid-swing."
  },
  "support": [],
  "cast": [
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "full height on the middle landing, palm flat on its rail, one flight above his head and one below his boots",
    "face": "Measured double-take: brows up, mouth closed, head and chest turned to the growing post, chin lifted, one hand paused on the rail."
  },
  "null_marker": null,
  "data": "Tree [3,9,20,null,null,15,7]; height is 3 nodes/levels.",
  "modifiers": [],
  "props": [],
  "turn": "One more than the taller",
  "oddity": "The taller basket's pebbles pour themselves into the measuring post, which grows a fresh notch above Badger's head as he lifts it.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "cool dimness; the notched post's own soft glow is the room's only source, the flights below fading to black",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": null,
  "probe": {
    "room": "stairwell with root 3, children 9 and 20, leaves 15 and 7 under 20",
    "who": "a miner badger climbing out of the deeper flight, a tall man measuring the well beside him",
    "impossible": "the measurement post rising to exactly three levels",
    "means": "recurse both children, take the larger returned height and add one; an empty flight returns zero"
  },
  "notes": "Published height convention counts nodes/levels. Both views show [3,9,20,null,null,15,7] and HEIGHT=3 LEVELS, with no fourth level."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)

## Render prompt — paste-ready (§12 order)

_299 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Split stairwell with a measuring post and a three-level five-node binary tree board.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger compares branch depths and marks the third level as the longest root-to-leaf path.; Determination: brows down and in, lids narrowed, lower lip pushed over a set jaw, head low, shoulders driving, pickaxe mid-swing.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — full height on the middle landing, palm flat on its rail, one flight above his head and one below his boots; Measured double-take: brows up, mouth closed, head and chest turned to the growing post, chin lifted, one hand paused on the rail.

[DATA] Tree [3,9,20,null,null,15,7]; height is 3 nodes/levels.

[ODDITY] The taller basket's pebbles pour themselves into the measuring post, which grows a fresh notch above Badger's head as he lifts it.

[TONE] hushed wonder, theatrical: cool dimness; the notched post's own soft glow is the room's only source, the flights below fading to black. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only H reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** stairwell with root 3, children 9 and 20, leaves 15 and 7 under 20
2. **Who is in it, doing what?** a miner badger climbing out of the deeper flight, a tall man measuring the well beside him
3. **What is impossible?** the measurement post rising to exactly three levels
4. **What does it mean?** recurse both children, take the larger returned height and add one; an empty flight returns zero

## Encoder notes
Published height convention counts nodes/levels. Both views show [3,9,20,null,null,15,7] and HEIGHT=3 LEVELS, with no fourth level.
