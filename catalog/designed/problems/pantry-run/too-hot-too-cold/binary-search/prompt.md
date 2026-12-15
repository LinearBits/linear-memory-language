# Binary search — memory room

> Easy · Binary Search / Fundamentals · pattern: Iterative binary search · O(log n)
> Folder: `problems/pantry-run/too-hot-too-cold/binary-search/` · legacy plate: `memory-scenes/problems/binary-search/binary-search.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array of distinct integers sorted in ascending order and a target value, return the index of the target, or -1 if it is not in the array.
- **Idea:** compare the middle, then keep the side that can contain the target.
- **Recipe:** keep a closed sorted window; compare mid; discard the impossible half; stop when lo > hi
- **Tags:** array, binary-search · **Shared code:** window-slide, binary-search-init, binary-search-mid, binary-search-bound

## The turn (five words)
**Test middle; discard impossible half.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "binary-search",
  "setting": "pantry-run",
  "kit": "too-hot-too-cold",
  "settingLine": "A pantry bin run of glass jars in a corridor whose two side walls are sliding partitions.",
  "anchor": {
    "owner": null,
    "beacon": "too-hot-too-cold",
    "performer": "ben",
    "action": "Ben points directly at the glowing sixth jar 9 while Ness holds the target 9 card; an index 5 arrow identifies the final successful probe.",
    "face": "Too hot: head jerked back, brows up, mouth open, shoulders up, bare palm still ON the steaming middle jar."
  },
  "support": [],
  "cast": [
    "ben",
    "ness"
  ],
  "witness": {
    "human": "ness",
    "doing": "one pace inside on the side wall, a jar lid in her hand, body turned down at the floor grooves",
    "face": "Doubting lean: chin tucked, one eye narrowed to a slit, mouth pulled to one side, head down at the self-cutting grooves, weight back on the far hip."
  },
  "null_marker": null,
  "data": "Exactly nine sorted jars on one shelf: 1, 3, 4, 6, 8, 9, 11, 14, 17. Target 9 is the sixth jar, at zero-based index 5.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "The one shelf reads the sorted values 1,3,4,6,8,9,11,14,17 explicitly."
    }
  ],
  "props": [
    {
      "id": "lidded-run-ahead",
      "where": "one bin lid ahead of his hip already flipped open — the run ends the moment a jar matches"
    }
  ],
  "turn": "Test middle; discard impossible half.",
  "oddity": "Parallel grooves where earlier partitions stood scar the floor, each pair half as far apart as the last, the newest still cutting itself toward his boots.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One pool of light down the narrowing run, both discarded halves dim beyond the partitions, dust hanging still.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(log n)"
  },
  "trap": "Walk the jars one by one from the door — sortedness lets you throw away half of what is left at every step.",
  "probe": {
    "room": "the narrowing pantry run of glass jars between sliding partitions",
    "who": "a big kid recoiling from the steaming middle jar, pushing a partition away",
    "impossible": "grooves in the floor halving themselves, the newest pair still cutting toward his boots",
    "means": "keep lo and hi; test mid; move the bound past mid on the wrong side"
  },
  "notes": "The selected visual cue uses the exact nine values and target from Learn Example 1. Ben finds value 9 at index 5; Ness witnesses. The sorted order is explicit in labels. 2 humans, 1 DATA group."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`too-hot-too-cold`](../../../../assets/beacons/too-hot-too-cold/prompt.md) performed by [BEN](../../../../memory-language/characters/ben/ben.md)
- Witness: [NESS](../../../../memory-language/characters/ness/ness.md)
- Prop: [`lidded-run-ahead`](../../../../assets/props/lidded-run-ahead/prompt.md) — early return / break once found
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_388 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A pantry bin run of glass jars in a corridor whose two side walls are sliding partitions.

[CAST:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions.

[BEACON:too-hot-too-cold performed by BEN] a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; one bare hand on it — Ben points directly at the glowing sixth jar 9 while Ness holds the target 9 card; an index 5 arrow identifies the final successful probe.; Too hot: head jerked back.

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions. — one pace inside on the side wall, a jar lid in her hand, body turned down at the floor grooves; Doubting lean: chin tucked.

[MODIFIERS] sorting: The one shelf reads the sorted values 1,3,4,6,8,9,11,14,17 explicitly. · lidded-run-ahead: one bin lid ahead of his hip already flipped open — the run ends the moment a jar matches

[DATA] Exactly nine sorted jars on one shelf: 1, 3, 4, 6, 8, 9, 11, 14, 17. Target 9 is the sixth jar, at zero-based index 5.

[ODDITY] Parallel grooves where earlier partitions stood scar the floor, each pair half as far apart as the last, the newest still cutting itself toward his boots.

[TONE] quiet suspense, medium: One pool of light down the narrowing run, both discarded halves dim beyond the partitions, dust hanging still. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only NESS reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of four shrinking switchback flights with 4, 3, 2, 1 treads (O(log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Walk the jars one by one from the door — sortedness lets you throw away half of what is left at every step.)
```

## Recall probe (§15)
1. **Which room?** the narrowing pantry run of glass jars between sliding partitions
2. **Who is in it, doing what?** a big kid recoiling from the steaming middle jar, pushing a partition away
3. **What is impossible?** grooves in the floor halving themselves, the newest pair still cutting toward his boots
4. **What does it mean?** keep lo and hi; test mid; move the bound past mid on the wrong side

## Encoder notes
The selected visual cue uses the exact nine values and target from Learn Example 1. Ben finds value 9 at index 5; Ness witnesses. The sorted order is explicit in labels. 2 humans, 1 DATA group.
