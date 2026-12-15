# Shortest subarray with sum at least target — memory room

> Medium · Strings / Strings · pattern: Sliding window · O(n)
> Folder: `problems/pantry-run/sliding-window/prep-strings-shortest-subarray-contains-all/` · legacy plate: `memory-scenes/problems/strings/shortest-subarray-contains-all.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array of positive integers nums and a positive integer target, return the length of the shortest contiguous subarray whose sum is at least target, or 0 if no such subarray exists.
- **Idea:** Grow right, shrink left while the running sum still reaches target.
- **Recipe:** sum>=target -> record r-l+1, sum-=nums[l], l++
- **Equation:** sum -= nums[l]
- **Tags:** string · **Shared code:** dequeue, running-best, window-slide, prefix-sum, mono-stack

## The turn (five words)
**Shrink while the sum holds**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-shortest-subarray-contains-all",
  "setting": "pantry-run",
  "kit": "sliding-window",
  "settingLine": "Stone cellar pantry, six numbered bins in one shelf run with a glowing movable frame around the final two.",
  "anchor": {
    "owner": null,
    "beacon": "sliding-window",
    "performer": "link",
    "action": "Link holds the window frame around the final 4 and 3 bins, whose sum reaches target 7.",
    "face": "Wince: shoulders up, teeth showing, head turned to the leaping pebbles, flinching lean-back, both hands still flat on the uprights"
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "Buffer displays the best window length, 2, on a tile beside the shelf.",
      "face": "unbothered serenity: half-lidded, tiny closed smile, deliberate hands, head level — he never reacts"
    }
  ],
  "cast": [
    "link"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Six bins hold [2,3,1,2,4,3]. The target is 7; the shortest qualifying contiguous window is the final [4,3], with sum 4+3=7 and length 2.",
  "modifiers": [
    {
      "name": "running total or prefix accumulation",
      "where": "the graduated vessel hung from the frame's top bar, holding the pebbles of the bins inside the frame, a target line scratched on its glass"
    }
  ],
  "props": [],
  "turn": "Shrink while the sum holds",
  "oddity": "The glowing frame slides itself to the final two bins and stops as 4+3 reaches the target 7.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "Warm lamplight on the complete six-bin row, glowing frame, and output tile.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Sum every start-to-end pair with two nested loops — the quadratic everyone reaches for first.",
  "probe": {
    "room": "the stone cellar pantry with six bins and a glowing window frame",
    "who": "Link holding the frame around the last 4 and 3, and Buffer showing length 2",
    "impossible": "the frame sliding itself to the shortest qualifying two-bin window",
    "means": "grow right; while the sum still reaches target, record the length and subtract the left bin"
  },
  "notes": "Despite its Strings course placement, this is a numeric sliding-window problem. The exact published array [2,3,1,2,4,3] and target 7 are visible; final [4,3] is a shortest window of length 2. Link anchors the frame, Buffer shows the result."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`sliding-window`](../../../../assets/beacons/sliding-window/prompt.md) performed by [LINK](../../../../memory-language/characters/link/link.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_360 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Stone cellar pantry, six numbered bins in one shelf run with a glowing movable frame around the final two.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:sliding-window performed by LINK] a glassless rectangular wooden frame as tall as a letter tile, spanning three to five tiles, standing upright on the tile rail; one hand flat on each upright — Link holds the window frame around the final 4 and 3 bins, whose sum reaches target 7.; Wince: shoulders up, teeth showing, head turned to the leaping pebbles, flinching lean-back, both hands still flat on the uprights

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer displays the best window length, 2, on a tile beside the shelf.; unbothered serenity: half-lidded, tiny closed smile, deliberate hands, head level — he never reacts

[MODIFIERS] running total or prefix accumulation: the graduated vessel hung from the frame's top bar, holding the pebbles of the bins inside the frame, a target line scratched on its glass

[DATA] Six bins hold [2,3,1,2,4,3]. The target is 7; the shortest qualifying contiguous window is the final [4,3], with sum 4+3=7 and length 2.

[ODDITY] The glowing frame slides itself to the final two bins and stops as 4+3 reaches the target 7.

[TONE] quiet suspense, medium: Warm lamplight on the complete six-bin row, glowing frame, and output tile. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Sum every start-to-end pair with two nested loops — the quadratic everyone reaches for first.)
```

## Recall probe (§15)
1. **Which room?** the stone cellar pantry with six bins and a glowing window frame
2. **Who is in it, doing what?** Link holding the frame around the last 4 and 3, and Buffer showing length 2
3. **What is impossible?** the frame sliding itself to the shortest qualifying two-bin window
4. **What does it mean?** grow right; while the sum still reaches target, record the length and subtract the left bin

## Encoder notes
Despite its Strings course placement, this is a numeric sliding-window problem. The exact published array [2,3,1,2,4,3] and target 7 are visible; final [4,3] is a shortest window of length 2. Link anchors the frame, Buffer shows the result.
