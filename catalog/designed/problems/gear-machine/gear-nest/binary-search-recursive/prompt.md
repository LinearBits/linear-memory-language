# Binary search (recursive) — memory room

> Easy · Binary Search / Fundamentals · pattern: Recursive binary search · O(log n)
> Folder: `problems/gear-machine/gear-nest/binary-search-recursive/` · legacy plate: `memory-scenes/problems/binary-search/binary-search-recursive.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array of distinct integers sorted in ascending order and a target value, return the index of the target using a recursive search, or -1 if it is not in the array.
- **Idea:** each call shrinks [lo, hi] and recurses into the surviving half; the depth rail shows the O(log n) call stack.
- **Recipe:** base case lo > hi; compare mid; recurse only into the half that can contain target
- **Tags:** array, binary-search, recursion · **Shared code:** binary-search-mid

## The turn (five words)
**Each call halves, then returns.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "binary-search-recursive",
  "setting": "gear-machine",
  "kit": "gear-nest",
  "settingLine": "A clock tower's works stand open to the room, a short graded jar run laid along the machine's housing ledge.",
  "anchor": {
    "owner": null,
    "beacon": "gear-nest",
    "performer": "dex",
    "action": "Dex points toward a nest of three progressively smaller gears as the search narrows to jar 9 and unwinds with index 5.",
    "face": "Hushed wonder: lids wide, brows high, mouth parted, head craned toward the smallest gear, hands still, leaning past his balance."
  },
  "support": [
    {
      "owner": null,
      "beacon": "too-hot-too-cold",
      "performer": "leo",
      "doing": "hand flat on the middle jar of the stretch still open on the housing ledge, the other sliding a small partition shut",
      "face": "Too cold: leaning in, brows knotted, lips pursed, hand still ON the middle jar, weight off the shut side."
    }
  ],
  "cast": [
    "dex",
    "leo",
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "one pace inside on the side wall, a lowered lantern in one hand, gaze up into the works",
    "face": "Dry appraisal broken open: brows shot up, both eyes wide, mouth fallen open, chin lifted at the swallowed jars, weight back."
  },
  "null_marker": null,
  "data": "Exactly nine sorted jars on the gear-machine ledge: 1, 3, 4, 6, 8, 9, 11, 14, 17. Jar 9 glows at zero-based index 5.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the ledge jars stand graded frost to steam along the housing — temperature is the value"
    }
  ],
  "props": [],
  "turn": "Each call halves, then returns.",
  "oddity": "Each wheel that turns pulls a jar off the ledge into itself, so the run left outside the works is always half the last.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dimness; the open works are the room's only source, a faint glow through the gear teeth, motes drifting slowly.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(log n)"
  },
  "trap": "Recurse into both halves on every call — only one of them can still contain the target.",
  "probe": {
    "room": "the open clock works with a graded jar run on the machine's housing ledge",
    "who": "a boy wizard leaning into the gears, a small boy testing the middle jar below",
    "impossible": "each turning wheel swallowing a jar so the run outside is always half the last",
    "means": "one call per halving: compare mid, then call yourself on only the surviving side until the range is empty"
  },
  "notes": "Two rules fire — gear-nest (pure recursion, the call stack IS the structure) and too-hot-too-cold (the halving search). Ladder plus loop-beats-prep: the recursion drives the loop and paradigm outranks search & order, so gear-nest anchors and the binary search stays in the scene as support (a fired rule is never dropped). Setting = gear-machine per §5's carve-out for pure recursive problems, with the array nested as ledge furniture; exactly one smaller wheel per wheel = one recursive call per frame, which is the distinguishing tell from the quickselect room. Support carries the state face, the anchor its working face, so H is cast as beacon-free witness. 3 characters at cap, 1 DATA group."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`gear-machine`](../../../../assets/settings/gear-machine/prompt.md) — Gears inside a real functioning machine
- Anchor beacon: [`gear-nest`](../../../../assets/beacons/gear-nest/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Support beacon: [`too-hot-too-cold`](../../../../assets/beacons/too-hot-too-cold/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_450 words after the style block, budget 490 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A clock tower's works stand open to the room, a short graded jar run laid along the machine's housing ledge.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:gear-nest performed by DEX] inside a real working clock, lift, or press with its panel off: meshed exposed gears, each driving one or two visibly smaller identical ones, the smallest solid and stamped 1; untouched, not on a bench — Dex points toward a nest of three progressively smaller gears as the search narrows to jar 9 and unwinds with index 5.; Hushed wonder: lids wide.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:too-hot-too-cold performed by LEO] a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; one bare hand on it — hand flat on the middle jar of the stretch still open on the housing ledge, the other sliding a small partition shut; Too cold: leaning in.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — one pace inside on the side wall, a lowered lantern in one hand, gaze up into the works; Dry appraisal broken open: brows shot up.

[MODIFIERS] sorting: the ledge jars stand graded frost to steam along the housing — temperature is the value

[DATA] Exactly nine sorted jars on the gear-machine ledge: 1, 3, 4, 6, 8, 9, 11, 14, 17. Jar 9 glows at zero-based index 5.

[ODDITY] Each wheel that turns pulls a jar off the ledge into itself, so the run left outside the works is always half the last.

[TONE] hushed wonder, theatrical: Cool dimness; the open works are the room's only source, a faint glow through the gear teeth, motes drifting slowly. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only H reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of four shrinking switchback flights with 4, 3, 2, 1 treads (O(log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Recurse into both halves on every call — only one of them can still contain the target.)
```

## Recall probe (§15)
1. **Which room?** the open clock works with a graded jar run on the machine's housing ledge
2. **Who is in it, doing what?** a boy wizard leaning into the gears, a small boy testing the middle jar below
3. **What is impossible?** each turning wheel swallowing a jar so the run outside is always half the last
4. **What does it mean?** one call per halving: compare mid, then call yourself on only the surviving side until the range is empty

## Encoder notes
Two rules fire — gear-nest (pure recursion, the call stack IS the structure) and too-hot-too-cold (the halving search). Ladder plus loop-beats-prep: the recursion drives the loop and paradigm outranks search & order, so gear-nest anchors and the binary search stays in the scene as support (a fired rule is never dropped). Setting = gear-machine per §5's carve-out for pure recursive problems, with the array nested as ledge furniture; exactly one smaller wheel per wheel = one recursive call per frame, which is the distinguishing tell from the quickselect room. Support carries the state face, the anchor its working face, so H is cast as beacon-free witness. 3 characters at cap, 1 DATA group.
