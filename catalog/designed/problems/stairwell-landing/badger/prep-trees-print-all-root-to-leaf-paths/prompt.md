# Print all root to leaf paths — memory room

> Medium · Trees / Trees · pattern: DFS path · O(n^2)
> Folder: `problems/stairwell-landing/badger/prep-trees-print-all-root-to-leaf-paths/` · legacy plate: `memory-scenes/problems/trees/prep-trees-print-all-root-to-leaf-paths.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, return every root-to-leaf path as a list of node values, with the paths ordered by their leaves from left to right (a leaf is a node with no children; an empty tree has no paths).
- **Idea:** Push value on entry, snapshot a copy at each leaf, pop on exit.
- **Recipe:** leaf -> copy path into out; always pop on return
- **Tags:** tree, dfs · **Shared code:** guard-empty, dequeue, enqueue, node-struct, path-snapshot

## The turn (five words)
**Snapshot at the leaf, pop.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-print-all-root-to-leaf-paths",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Timber stairwell with six-node tree and three path cords.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger collects the paths ending at leaf nodes 4, 5, and 6.",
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
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "one pace in on the side wall beside the second landing's hook, a spare iron hook in one hand",
    "face": "Caught thinking — brows up, mouth flattened, finger to chin, head and shoulders tipped toward the self-duplicating cord, weight rocked back"
  },
  "null_marker": null,
  "data": "Tree [1,2,3,4,5,null,6] → three paths 1→2→4, 1→2→5, 1→3→6.",
  "modifiers": [],
  "props": [],
  "turn": "Snapshot at the leaf, pop.",
  "oddity": "The cord trailing from Badger's shoulder splits off a whole duplicate of itself at every capped landing and hangs it on the wall hook.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "one pool of headlamp light down the well, the upper flights in long shadow",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n^2)"
  },
  "trap": "Hand a fresh copy of the path down at every call — the copy belongs at the leaf alone.",
  "probe": {
    "room": "stairwell with six-node tree and three colored path cords",
    "who": "a miner badger descending with a pebble cord on his shoulder, a tall man measuring the well, a small boy on the side wall",
    "impossible": "each completed root-to-leaf cord copying itself into the output",
    "means": "push the value on entry, copy the whole path when both rails are capped, pop on the way out"
  },
  "notes": "Both views show the published six-node tree and all three paths. The old hook scene showed no tree values or path result."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_313 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Timber stairwell with six-node tree and three path cords.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger collects the paths ending at leaf nodes 4, 5, and 6.; Determination — brows down and in, lids narrowed, lower lip out over a set jaw, head low, weight forward.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — one pace in on the side wall beside the second landing's hook, a spare iron hook in one hand; Caught thinking — brows up, mouth flattened, finger to chin, head and shoulders tipped toward the self-duplicating cord, weight rocked back

[DATA] Tree [1,2,3,4,5,null,6] → three paths 1→2→4, 1→2→5, 1→3→6.

[ODDITY] The cord trailing from Badger's shoulder splits off a whole duplicate of itself at every capped landing and hangs it on the wall hook.

[TONE] quiet suspense, medium: one pool of headlamp light down the well, the upper flights in long shadow. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LEO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Hand a fresh copy of the path down at every call — the copy belongs at the leaf alone.)
```

## Recall probe (§15)
1. **Which room?** stairwell with six-node tree and three colored path cords
2. **Who is in it, doing what?** a miner badger descending with a pebble cord on his shoulder, a tall man measuring the well, a small boy on the side wall
3. **What is impossible?** each completed root-to-leaf cord copying itself into the output
4. **What does it mean?** push the value on entry, copy the whole path when both rails are capped, pop on the way out

## Encoder notes
Both views show the published six-node tree and all three paths. The old hook scene showed no tree values or path result.
