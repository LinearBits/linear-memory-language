# Minimum Time to Make Rope Colorful — memory room

> Medium · Strings / Strings · pattern: Greedy (keep max in group) · O(n)
> Folder: `problems/compositor-bench/greedy-grab/prep-strings-minimum-time-to-make-rope-colorful/` · legacy plate: `memory-scenes/problems/strings/minimum-time-to-make-rope-colorful.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string colors and an array neededTime of the same length, where balloon i has color colors[i] and takes neededTime[i] to remove, return the minimum total time to remove balloons so that no two adjacent remaining balloons share a color.
- **Idea:** Within each consecutive run of one color, keep the balloon with the greatest removal time and pay to remove every other balloon.
- **Recipe:** for each same-color run, pay its total removal time minus the largest time in that run
- **Tags:** string, greedy · **Shared code:** guard-empty, prefix-sum

## The turn (five words)
**in each colour run keep biggest**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-minimum-time-to-make-rope-colorful",
  "setting": "compositor-bench",
  "kit": "greedy-grab",
  "settingLine": "Festival-hall bench: five balloon sockets in one row with a color letter and removal-cost tile on each.",
  "anchor": {
    "owner": null,
    "beacon": "greedy-grab",
    "performer": "dex",
    "action": "Dex keeps the cost-2 A and cost-4 A while the cheaper cost-1 A at each end is removed from its same-color pair.",
    "face": "Decisive grab: brows high and relaxed, eyes on the balloon in hand, open grin, chest out, weight rocked onto the front foot."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "Buffer points to the two crossed-out cost-1 A balloons and the total 1+1=2.",
      "face": "serene: half-lidded, tiny smile, deliberate hand setting the tile straight"
    }
  ],
  "cast": [
    "dex",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "beside the balloon rail, body turned toward the two vanishing cost-1 balloons",
    "face": "Shock: O-mouth, round eyes, whole body twisted toward the deflating balloon."
  },
  "null_marker": null,
  "data": "Five balloons have colors A,A,B,A,A and removal times [1,2,3,4,1]. Remove the first cost-1 A and final cost-1 A; keep A(2), B(3), A(4). Minimum total time is 1+1=2.",
  "modifiers": [
    {
      "name": "duplicate detection",
      "where": "the two touching a tiles identical in colour and chip, their balloons the same colour"
    },
    {
      "name": "running total",
      "where": "the cost vessel in Buffer's free hand, tallies filling as smaller twins are paid"
    }
  ],
  "props": [],
  "turn": "in each colour run keep biggest",
  "oddity": "The cheaper A at each end crosses itself out while its more expensive same-color neighbor remains.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "golden late-afternoon wash through high windows, dust motes, balloons catching the light",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "remove the first balloon of every equal pair — keep the costliest one instead and pay for the rest",
  "probe": {
    "room": "a festival bench with five lettered balloons and cost tiles",
    "who": "Dex choosing the more costly A in each pair, Buffer totaling two ones, and Tya gasping",
    "impossible": "the two cheaper A balloons crossing themselves out",
    "means": "walk the string; within a run of equal colours sum the times and keep the max; cost adds sum minus max"
  },
  "notes": "The published AABAA input with costs 1,2,3,4,1 yields minimum removal time 2. The two cost-1 A balloons are removed, preserving the cost-2 and cost-4 As. Dex anchors the greedy choice."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`greedy-grab`](../../../../assets/beacons/greedy-grab/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_402 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Festival-hall bench: five balloon sockets in one row with a color letter and removal-cost tile on each.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:greedy-grab performed by DEX] a graded horizontal row of objects (size or front position), one item already in one closed hand, a visible gap where it stood, the rest untouched — Dex keeps the cost-2 A and cost-4 A while the cheaper cost-1 A at each end is removed from its same-color pair.; Decisive grab: brows high and relaxed, eyes on the balloon in hand, open grin, chest out, weight rocked onto the front foot.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer points to the two crossed-out cost-1 A balloons and the total 1+1=2.; serene: half-lidded, tiny smile, deliberate hand setting the tile straight

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — beside the balloon rail, body turned toward the two vanishing cost-1 balloons; Shock: O-mouth, round eyes, whole body twisted toward the deflating balloon.

[MODIFIERS] duplicate detection: the two touching a tiles identical in colour and chip, their balloons the same colour · running total: the cost vessel in Buffer's free hand, tallies filling as smaller twins are paid

[DATA] Five balloons have colors A,A,B,A,A and removal times [1,2,3,4,1]. Remove the first cost-1 A and final cost-1 A; keep A(2), B(3), A(4). Minimum total time is 1+1=2.

[ODDITY] The cheaper A at each end crosses itself out while its more expensive same-color neighbor remains.

[TONE] warm triumph, medium: golden late-afternoon wash through high windows, dust motes, balloons catching the light. Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (remove the first balloon of every equal pair — keep the costliest one instead and pay for the rest)
```

## Recall probe (§15)
1. **Which room?** a festival bench with five lettered balloons and cost tiles
2. **Who is in it, doing what?** Dex choosing the more costly A in each pair, Buffer totaling two ones, and Tya gasping
3. **What is impossible?** the two cheaper A balloons crossing themselves out
4. **What does it mean?** walk the string; within a run of equal colours sum the times and keep the max; cost adds sum minus max

## Encoder notes
The published AABAA input with costs 1,2,3,4,1 yields minimum removal time 2. The two cost-1 A balloons are removed, preserving the cost-2 and cost-4 As. Dex anchors the greedy choice.
