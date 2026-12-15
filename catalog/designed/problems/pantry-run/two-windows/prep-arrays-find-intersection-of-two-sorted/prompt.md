# Find intersection of two sorted arrays — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Easy · Arrays / Arrays · pattern: Two pointers · O(n+m)
> Folder: `problems/pantry-run/two-windows/prep-arrays-find-intersection-of-two-sorted/` · legacy plate: `memory-scenes/problems/arrays/find-intersection-of-two-sorted.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two integer arrays a and b, each sorted in non-decreasing order, return the values common to both in ascending order, repeating a value as many times as it appears in both arrays (the smaller of its two counts).
- **Idea:** Two sorted tapes; advance the smaller, grab on a tie.
- **Recipe:** ==: take, i++ j++; a<b: i++ else j++
- **Tags:** array · **Shared code:** hashmap-count

## The turn (five words)
**tie takes, else advance smaller**

## Room spec (selected scene texture under grammar v2.14)
```json
{
  "id": "prep-arrays-find-intersection-of-two-sorted",
  "setting": "pantry-run",
  "kit": "two-windows",
  "settingLine": "Cold cellar pantry with two parallel stone shelves of jars, a plain output trestle bench at the right light end, and a deep walkable aisle.",
  "anchor": {
    "owner": null,
    "beacon": "two-windows",
    "performer": null,
    "action": "Upper [1,2,2,4] and lower [2,2,3] each frame their second 2; the first matched 2 sits on the output bench while the second matched 2 slides into the next slot, completing [2,2].",
    "face": "Furniture beacon, no performer face; the two unlit wooden frames are untouched, and Tya carries the reaction."
  },
  "support": [],
  "cast": [
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "Tya stands beside the shelves, body twisted toward the second matching pair of 2 jars as its copy slides toward the result.",
    "face": "shock: round wide eyes, distinct O-shaped mouth, whole body twisted toward the second matching pair; no smile"
  },
  "null_marker": null,
  "data": "Upper sorted row [1,2,2,4]; lower sorted row [2,2,3]. After skipping upper 1, the first tie at upper index 1 and lower index 0 seats one 2. Frames now mark the second tie at upper index 2 and lower index 1 while its second 2 enters the output, yielding [2,2].",
  "modifiers": [
    {
      "name": "sorting",
      "where": "both shelves increase from left to right, allowing the smaller pointer to advance"
    }
  ],
  "props": [
    {
      "id": "output-bench",
      "where": "plain trestle bench at the right light end; first output 2 seated, second output 2 visibly mid-placement into the next slot"
    }
  ],
  "turn": "tie takes, else advance smaller",
  "oddity": "The second matched 2 appears on the output chute while the original second 2 jars remain framed on both shelves, as if one tie briefly echoes itself.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm high-window light crosses cool cellar stone; a walkable aisle connects foreground rug, middle shelves, and a far recess with soft depth shadows.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n+m)"
  },
  "trap": "One ajar human-height boarded doorway near the entry flank: tiny Destiny peeks out; two dim nested pair-testing stands inside cue the O(n*m) every-pair comparison wrong turn.",
  "probe": {
    "room": "the deep cellar pantry with two parallel sorted jar shelves and a green one-stripe rug",
    "who": "two unlit honey-pine one-jar frames, one per shelf, with shocked Tya beside them",
    "impossible": "each second 2 stays framed on its shelf while another 2 from that tie slides onto the output bench beside the first 2",
    "means": "i and j move independently across sorted runs; equal: append one value and advance both; otherwise advance the smaller pointer; [1,2,2,4] intersect [2,2,3] gives [2,2]"
  },
  "notes": "Freeze on the second equality after the first 2 has been collected: upper index 2 and lower index 1. The following 4 versus 3 advances the lower pointer to exhaustion. Two unlit, glassless honey-pine frames are the furniture beacon; no arrows, glow, or hands. Tya alone reacts with the canonical shock face. One green Easy rug has one cream stripe. A small unlettered stair picture on an interior wall of the 3D room cues O(n+m) time; auxiliary space is O(1) excluding output. A jagged crack in the grey wall near the two framed second-2 jars and a splintered chip on the output bench below the arriving second 2 make this tie memorable without hiding evidence. One ajar door and one nested-loop trap. Keep a near/middle/far walkable aisle. The reviewed scene-texture painting is selected for this room."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`two-windows`](../../../../assets/beacons/two-windows/prompt.md) (furniture)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — unlettered linear stair picture for O(n+m)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — selected scene

A front-facing, cinematic 3D cellar pantry with tactile stone and wood. A green Easy rug with exactly one cream border stripe anchors the foreground. Two parallel sorted stone shelves and Tya occupy the middle distance, a plain output trestle bench sits at the right light end, and a receding stone aisle and dim recess give the room a clear near/middle/far walkable route. Warm light enters through a small high window and falls across the cool stone. No captions, diagram panels, or floating UI.

The upper shelf has exactly four jars, left to right **1, 2, 2, 4**. The lower shelf has exactly three jars, left to right **2, 2, 3**. Each numeral is large, singly printed, and readable. The two-window beacon is two identical glassless honey-pine one-jar frames, one on each shelf. At this frozen instant, the upper frame surrounds the **second 2** (upper index 2) and the lower frame surrounds the **second 2** (lower index 1). The first matching pair has already contributed one jar labeled **2** to the first bench position. Another **2** is visibly sliding into the next bench position, completing **[2,2]**. The source jars remain in place as this second match briefly echoes onto the output chute. No arrow, glow, lit edge, or hand touches either frame.

Tya is the only foreground witness: a small girl with a dark high ponytail, pink hoodie, white T shirt marked T, dark pants, and red sneakers. She turns her whole body toward the second matching pair with round wide eyes and a clear O-shaped mouth, not a smile. On the near entry flank, one human-height boarded wooden doorway stands ajar. Tiny Destiny peeks from behind its leaf; a dim pair of nested comparison stands inside suggests the slower every-pair test. Keep the door and clue subordinate. A small framed picture on the far wall contains plain rising steps for **O(n+m)** time, with no writing or arrow in the artwork. The jars and shirt T are the only legible symbols.

Texture: a jagged crack in the grey stone wall beside the framed second-2 pair, and a splintered chip in the output bench's front edge below the arriving second 2. Both are clear at room scale without touching digits, jars, frames, or the Easy stripe. The step picture is an object on an interior wall; the cellar itself remains 3D.

## Recall probe

What happens when the two frames reach equal jars? Append one matching value and advance both pointers. Here the first 2 is already seated; the framed second 2s add one more 2, so **[1,2,2,4] ∩ [2,2,3] = [2,2]**. Otherwise advance the pointer on the smaller value. This takes **O(n+m)** time and **O(1)** auxiliary space, excluding the returned array.

## Encoder notes

The local review plate is `variants/room-audit-scene-texture-v1.png`; it does not replace the published hero. Exact temporal state: skip upper 1, collect the first 2 from upper index 1/lower index 0, then freeze as upper index 2/lower index 1 match and the second 2 reaches the output. The following 4 versus 3 advances the lower pointer to exhaustion. One nested-loop wrong turn only. Preserve all full input rows and both output values when making later variants.
