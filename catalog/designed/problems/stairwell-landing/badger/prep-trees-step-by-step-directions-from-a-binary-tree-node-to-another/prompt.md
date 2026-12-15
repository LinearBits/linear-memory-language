# Step-By-Step Directions From a Binary Tree Node to Another — memory room

> Medium · Trees / Trees · pattern: Two Paths + LCA via Common Prefix · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-step-by-step-directions-from-a-binary-tree-node-to-another/` · legacy plate: `memory-scenes/problems/trees/prep-trees-step-by-step-directions-from-a-binary-tree-node-to-another.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree whose n nodes have the distinct values 1 to n, and two different values startValue and destValue, return the shortest route from the start node to the destination node. Write the route as a string of 'L' (move to the left child), 'R' (move to the right child) and 'U' (move to the parent).
- **Idea:** Find root-to-start path and root-to-dest path (as sequences of 'L'/'R').
- **Recipe:** find root-to-start and root-to-destination paths; remove their common prefix; emit U for the remaining start path, then append the destination suffix
- **Tags:** tree · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**Cancel the shared head tiles.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-step-by-step-directions-from-a-binary-tree-node-to-another",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Warm stairwell with a six-node route board from node 3 to node 6.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "The miner badger follows the highlighted route up to root 5, then right and left to 6.",
    "face": "Determination — brows down and in, lids narrowed, lower lip out over a set jaw, head low, weight forward."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "on the upper rail, one paw on the direction tile that matches the rail below, stopped dead at the first tile that does not",
      "face": "Unbothered serenity — half-lidded, tiny smile, deliberate hands, tile footprints behind him"
    },
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "on the lower rail directly beneath his twin, one paw on the matching tile, the next tile plainly a different one",
      "face": "Unbothered serenity — half-lidded, tiny smile, deliberate hands, tile footprints behind him"
    }
  ],
  "cast": [
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "at full height on the middle landing, boot on the first tread, palm flat on the rail — the room's depth unit",
    "face": "Measured double-take — brows up, mouth closed, head and chest turned to the burning tiles, chin lifted, weight back on the heels"
  },
  "null_marker": null,
  "data": "Tree [5,1,2,3,null,6,4], start 3, destination 6: path 3→1→5→2→6 gives UURL.",
  "modifiers": [],
  "props": [],
  "turn": "Cancel the shared head tiles.",
  "oddity": "Tiles the two tortoises match burn away from both rails at once, and the stubs stack themselves into U-tiles on Badger's pickaxe.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "one lamp at the well's head, long shadows down both rails, the air held still",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Find the lowest common ancestor first and then walk twice more — three passes where two root paths suffice.",
  "probe": {
    "room": "stairwell with an exact six-node direction board",
    "who": "a miner badger mid-swing on a flight, two green tortoises stopped on the two rails, a tall man measuring the well",
    "impossible": "the route climbs two edges to the shared root before turning right and left",
    "means": "find the root path to each node as L/R tiles, drop the common prefix, emit one U per leftover start step, then the rest of the destination path"
  },
  "notes": "Both views inspected full-size against Example 1: exact tree, start 3, destination 6, route and UURL answer."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_444 words after the style block, budget 565. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Warm stairwell with a six-node route board from node 3 to node 6.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — The miner badger follows the highlighted route up to root 5, then right and left to 6.; Determination — brows down and in, lids narrowed, lower lip out over a set jaw, head low, weight forward.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — on the upper rail, one paw on the direction tile that matches the rail below, stopped dead at the first tile that does not; Unbothered serenity — half-lidded, tiny smile, deliberate hands, tile footprints behind him

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — on the lower rail directly beneath his twin, one paw on the matching tile, the next tile plainly a different one; Unbothered serenity — half-lidded, tiny smile, deliberate hands, tile footprints behind him

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — at full height on the middle landing, boot on the first tread, palm flat on the rail — the room's depth unit; Measured double-take — brows up, mouth closed, head and chest turned to the burning tiles, chin lifted, weight back on the heels

[DATA] Tree [5,1,2,3,null,6,4], start 3, destination 6: path 3→1→5→2→6 gives UURL.

[ODDITY] Tiles the two tortoises match burn away from both rails at once, and the stubs stack themselves into U-tiles on Badger's pickaxe.

[TONE] quiet suspense, medium: one lamp at the well's head, long shadows down both rails, the air held still. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only H reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Find the lowest common ancestor first and then walk twice more — three passes where two root paths suffice.)
```

## Recall probe (§15)
1. **Which room?** stairwell with an exact six-node direction board
2. **Who is in it, doing what?** a miner badger mid-swing on a flight, two green tortoises stopped on the two rails, a tall man measuring the well
3. **What is impossible?** the route climbs two edges to the shared root before turning right and left
4. **What does it mean?** find the root path to each node as L/R tiles, drop the common prefix, emit one U per leftover start step, then the rest of the destination path

## Encoder notes
Both views inspected full-size against Example 1: exact tree, start 3, destination 6, route and UURL answer.
