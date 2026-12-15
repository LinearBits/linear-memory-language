# Find Peak Element — memory room

> Medium · Binary Search / Reference problems · pattern: Binary search on slope · O(log n)
> Folder: `problems/pantry-run/too-hot-too-cold/imp-54-find-peak-element/` · legacy plate: `memory-scenes/problems/binary-search/imp-54-find-peak-element.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array nums in which adjacent values differ, return the index of any peak: an element strictly greater than its neighbors, where positions outside the array count as −∞.
- **Idea:** If nums[mid] > nums[mid+1], peak is on left including mid.
- **Recipe:** Binary search on slope; If nums[mid] > nums[mid+1], peak is on left including mid
- **Tags:** binary-search · **Shared code:** binary-search-init, binary-search-mid

## The turn (five words)
**Always climb toward the higher.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-54-find-peak-element",
  "setting": "pantry-run",
  "kit": "too-hot-too-cold",
  "settingLine": "A pantry bin run whose jars sit on a ledge that rises and falls, sliding partitions narrowing the corridor.",
  "anchor": {
    "owner": null,
    "beacon": "too-hot-too-cold",
    "performer": "link",
    "action": "Link points to the descending neighbor 4 beside the highlighted peak 6 at index 5 while Tya watches.",
    "face": "Too hot: head jerked back, brows up, mouth open, hand still ON the middle jar, weight off the shut right side."
  },
  "support": [],
  "cast": [
    "link",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "one pace inside on the side wall, a jar lid clutched in both hands, gaze up the tilting ledge",
    "face": "Quick shock: brows shot up, eyes round, mouth open, head thrown up the rising ledge, heels rocked back."
  },
  "null_marker": null,
  "data": "Seven input jars read 1, 2, 1, 3, 5, 6, 4 at indices 0..6. The chosen peak is value 6 at index 5; value 2 at index 1 is another valid peak.",
  "modifiers": [],
  "props": [
    {
      "id": "adjacent-hands",
      "where": "the middle jar and its right neighbour share one small tilting board, the tilt reading which of the pair stands higher"
    }
  ],
  "turn": "Always climb toward the higher.",
  "oddity": "The ledge under his palm keeps tilting the whole run uphill toward him, so wherever he stops a new peak grows beneath his hand.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "One low lamp pool at the middle of the run, both closed ends in shadow, the air quite still.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(log n)"
  },
  "trap": "Check every jar against both neighbours — the slope at the midpoint alone says which half must contain a peak.",
  "probe": {
    "room": "the pantry run on a rising and falling ledge, walls sliding in",
    "who": "a boy in goggles with a steady hand on the middle jar, closing the right partition",
    "impossible": "the ledge tilting the whole run uphill toward him so a peak grows wherever he stops",
    "means": "compare the middle jar with its right neighbour; if it is higher keep the left half including it, else keep the right"
  },
  "notes": "This input has two valid peaks: value 2 at index 1 and value 6 at index 5. The illustrated halving route returns index 5; neither peak is invalid. Link acts and Tya witnesses. 2 humans, 1 DATA group."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`too-hot-too-cold`](../../../../assets/beacons/too-hot-too-cold/prompt.md) performed by [LINK](../../../../memory-language/characters/link/link.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Prop: [`adjacent-hands`](../../../../assets/props/adjacent-hands/prompt.md) — adjacent-pair comparison
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_392 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A pantry bin run whose jars sit on a ledge that rises and falls, sliding partitions narrowing the corridor.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:too-hot-too-cold performed by LINK] a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; one bare hand on it — Link points to the descending neighbor 4 beside the highlighted peak 6 at index 5 while Tya watches.; Too hot: head jerked back.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — one pace inside on the side wall, a jar lid clutched in both hands, gaze up the tilting ledge; Quick shock: brows shot up.

[MODIFIERS] adjacent-hands: the middle jar and its right neighbour share one small tilting board, the tilt reading which of the pair stands higher

[DATA] Seven input jars read 1, 2, 1, 3, 5, 6, 4 at indices 0..6. The chosen peak is value 6 at index 5; value 2 at index 1 is another valid peak.

[ODDITY] The ledge under his palm keeps tilting the whole run uphill toward him, so wherever he stops a new peak grows beneath his hand.

[TONE] quiet suspense, subtle: One low lamp pool at the middle of the run, both closed ends in shadow, the air quite still. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of four shrinking switchback flights with 4, 3, 2, 1 treads (O(log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Check every jar against both neighbours — the slope at the midpoint alone says which half must contain a peak.)
```

## Recall probe (§15)
1. **Which room?** the pantry run on a rising and falling ledge, walls sliding in
2. **Who is in it, doing what?** a boy in goggles with a steady hand on the middle jar, closing the right partition
3. **What is impossible?** the ledge tilting the whole run uphill toward him so a peak grows wherever he stops
4. **What does it mean?** compare the middle jar with its right neighbour; if it is higher keep the left half including it, else keep the right

## Encoder notes
This input has two valid peaks: value 2 at index 1 and value 6 at index 5. The illustrated halving route returns index 5; neither peak is invalid. Link acts and Tya witnesses. 2 humans, 1 DATA group.
