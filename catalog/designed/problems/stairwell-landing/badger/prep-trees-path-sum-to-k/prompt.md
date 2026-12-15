# Path sum to K — memory room

> Medium · Trees / Trees · pattern: Prefix sum on tree · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-path-sum-to-k/` · legacy plate: `memory-scenes/problems/trees/prep-trees-path-sum-to-k.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree and an integer k, return the number of downward paths whose node values sum to k. A path may start and end at any nodes, including a single node, but must run from parent to child.
- **Idea:** Running root-to-node sum; need an ancestor prefix equal to sum-k.
- **Recipe:** cnt[0]=1; ans+=cnt[sum-k]; cnt[sum]++; undo on return
- **Equation:** ans += cnt[sum - k]
- **Tags:** tree · **Shared code:** guard-empty, node-struct, hashmap-count, prefix-sum

## The turn (five words)
**subtract an earlier prefix, count**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-path-sum-to-k",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Dark stone stairwell with a six-node tree board and two glowing paths summing to eight.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "The miner badger holds a glowing jar while two separate downward paths light up on the board.",
    "face": "Startle — brows shot up, mouth open, recoil half-step, weight back, pickaxe paw frozen mid-swing, free paw thrown up, ears back."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "prof-quest",
      "doing": "Standing full height on the landing above, boot on its first step, palm flat on that landing's rail, a flight above his head and one below",
      "face": "Measuring stillness — full height, chin lifted, palm flat on the rail, gaze running up the well, weight even."
    }
  ],
  "cast": [
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "For tree [10,5,-3,3,2,null,11] and k=8, paths 5→3 and -3→11 are the two matches.",
  "modifiers": [
    {
      "name": "running total or prefix accumulation",
      "where": "the graduated vessel in Badger's free paw, one band filling per tread he descends and one draining as he climbs out"
    }
  ],
  "props": [],
  "turn": "subtract an earlier prefix, count",
  "oddity": "The graduated vessel in Badger's paw pours backwards into the tag he is lifting off the hook, an ancestor's total draining out of today's.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool cellar dimness where the graduated vessel in his paw is the room's single pale primary source.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Re-walk every ancestor from each node to test its sums — the prefix counter answers each node in one lookup.",
  "probe": {
    "room": "dark stone stairwell with a six-node path-sum board",
    "who": "a miner badger four treads down, a graduated vessel four bands full in his free paw",
    "impossible": "two disjoint downward paths glow with the same target sum of eight",
    "means": "carry the running root-to-node total; count the tags for total minus k; undo the tag on the way out"
  },
  "notes": "Both views inspected full-size against the simulator sample: exact tree [10,5,-3,3,2,null,11], k=8, and two matching paths. Unrelated old numbered stair tiles were removed before approval."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_289 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Dark stone stairwell with a six-node tree board and two glowing paths summing to eight.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — The miner badger holds a glowing jar while two separate downward paths light up on the board.; Startle — brows shot up, mouth open, recoil half-step, weight back, pickaxe paw frozen mid-swing, free paw thrown up, ears back.

[MODIFIERS] running total or prefix accumulation: the graduated vessel in Badger's free paw, one band filling per tread he descends and one draining as he climbs out

[DATA] For tree [10,5,-3,3,2,null,11] and k=8, paths 5→3 and -3→11 are the two matches.

[ODDITY] The graduated vessel in Badger's paw pours backwards into the tag he is lifting off the hook, an ancestor's total draining out of today's.

[TONE] hushed wonder, theatrical: Cool cellar dimness where the graduated vessel in his paw is the room's single pale primary source. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Re-walk every ancestor from each node to test its sums — the prefix counter answers each node in one lookup.)
```

## Recall probe (§15)
1. **Which room?** dark stone stairwell with a six-node path-sum board
2. **Who is in it, doing what?** a miner badger four treads down, a graduated vessel four bands full in his free paw
3. **What is impossible?** two disjoint downward paths glow with the same target sum of eight
4. **What does it mean?** carry the running root-to-node total; count the tags for total minus k; undo the tag on the way out

## Encoder notes
Both views inspected full-size against the simulator sample: exact tree [10,5,-3,3,2,null,11], k=8, and two matching paths. Unrelated old numbered stair tiles were removed before approval.
