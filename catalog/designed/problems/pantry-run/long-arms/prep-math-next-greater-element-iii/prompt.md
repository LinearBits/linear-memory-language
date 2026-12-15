# Next Greater Element III — memory room

> Medium · Math / Math · pattern: Next Permutation · O(d)
> Folder: `problems/pantry-run/long-arms/prep-math-next-greater-element-iii/` · legacy plate: `memory-scenes/problems/math/next-greater-element.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a positive integer n (1 ≤ n ≤ 2³¹ − 1), return the smallest integer greater than n that uses exactly the same digits, or −1 if no such integer exists or it does not fit in a signed 32-bit integer.
- **Idea:** Find the rightmost ascent, swap its pivot with the smallest larger suffix digit, reverse the suffix, and reject 32-bit overflow.
- **Recipe:** find the rightmost ascent, swap its pivot with the rightmost larger digit, reverse the suffix, and reject 32-bit overflow
- **Tags:** math · **Shared code:** window-slide, swap, hashmap-count, two-pointer-move

## The turn (five words)
**swap the pivot, reverse tail**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-next-greater-element-iii",
  "setting": "pantry-run",
  "kit": "long-arms",
  "settingLine": "A digit workshop has two eight-tile trays and a permutation proof board.",
  "anchor": {
    "owner": null,
    "beacon": "long-arms",
    "performer": "tya",
    "action": "A learner highlights the pivot 2 and successor 3 between the trays.",
    "face": "shock: o-mouth, round eyes, whole body twisted toward the rolling tail, both arms still locked on the ends"
  },
  "support": [],
  "cast": [
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "12443322→13222344 with exactly the same multiset of eight digits.",
  "modifiers": [
    {
      "name": "reversal",
      "where": "the tail cubbies' tiles turned about between her hands, every tile facing back the way it came, standing still"
    }
  ],
  "props": [],
  "turn": "swap the pivot, reverse tail",
  "oddity": "The two end tiles under her palms trade places by themselves, and the whole tail between them rolls over like a wave.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "warm even wash along the cubby run, one window's daylight, air still, no pools",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(d)"
  },
  "trap": "Generate every permutation of the digits, sort them all, and hunt for the next one up.",
  "probe": {
    "room": "the digit workshop with two ordered eight-tile trays",
    "who": "a small girl with impossibly stretched arms, a flat hand on each end of the digit tail (Tya, as cast)",
    "impossible": "one pivot trade causing the suffix to reorder into the next greater number",
    "means": "scan from the right for the first drop, swap it with the smallest bigger digit behind, reverse the tail"
  },
  "notes": "Published Example 1 uses 12443322→13222344; old room had unrelated three-digit permutations."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`long-arms`](../../../../assets/beacons/long-arms/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_274 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A digit workshop has two eight-tile trays and a permutation proof board.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:long-arms performed by TYA] arms at least three times canon length, elbows locked, horizontal at shoulder height, sleeves stretched to match, one hand flat on each end object; torso and legs canon; span wider than the figure is tall — A learner highlights the pivot 2 and successor 3 between the trays.; shock: o-mouth, round eyes, whole body twisted toward the rolling tail, both arms still locked on the ends

[MODIFIERS] reversal: the tail cubbies' tiles turned about between her hands, every tile facing back the way it came, standing still

[DATA] 12443322→13222344 with exactly the same multiset of eight digits.

[ODDITY] The two end tiles under her palms trade places by themselves, and the whole tail between them rolls over like a wave.

[TONE] steady craft, medium: warm even wash along the cubby run, one window's daylight, air still, no pools.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Generate every permutation of the digits, sort them all, and hunt for the next one up.)
```

## Recall probe (§15)
1. **Which room?** the digit workshop with two ordered eight-tile trays
2. **Who is in it, doing what?** a small girl with impossibly stretched arms, a flat hand on each end of the digit tail (Tya, as cast)
3. **What is impossible?** one pivot trade causing the suffix to reorder into the next greater number
4. **What does it mean?** scan from the right for the first drop, swap it with the smallest bigger digit behind, reverse the tail

## Encoder notes
Published Example 1 uses 12443322→13222344; old room had unrelated three-digit permutations.
