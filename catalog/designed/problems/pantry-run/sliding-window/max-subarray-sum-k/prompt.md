# Max subarray sum (size k) — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Easy · Arrays / Sliding window · pattern: Fixed-size sliding window · O(n)
> Folder: `problems/pantry-run/sliding-window/max-subarray-sum-k/` · legacy plate: `memory-scenes/problems/sliding-window/max-subarray-sum-k.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array values and an integer k with 1 ≤ k ≤ values.length, return the maximum sum of any k consecutive elements.
- **Idea:** Seed the sum of the first k elements, then slide the window one step at a time, adding the entering value and dropping the leaving one, to track the best window in O(n).
- **Recipe:** sum the first k values; add the entering value; subtract the leaving value; track the maximum
- **Tags:** array, sliding-window · **Shared code:** running-best, window-slide, prefix-sum

## The turn (five words)
**add entering, subtract leaving, keep max**

## Room spec (reviewed legacy wall-runtime variant under grammar v2.14)
```json
{
  "id": "max-subarray-sum-k",
  "setting": "pantry-run",
  "kit": "sliding-window",
  "settingLine": "Whitewashed pantry with a clear foreground aisle, an eight-bin counter in the middle ground, deep far shelves, and a plain wall post beside the run.",
  "anchor": {
    "owner": null,
    "beacon": "sliding-window",
    "performer": "link",
    "action": "A width-three frame crosses eight bins and lands on the best trio [3,2,7], totaling 12.",
    "face": "Wince: shoulders up, teeth showing, head turned to the pouring jars, flinching lean-back, both hands still flat on the uprights"
  },
  "support": [],
  "cast": [
    "link"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Eight values [2,1,5,1,3,2,7,1] and k=3. The best fixed window is zero-based indices 4..6: 3+2+7=12; the preceding window [1,3,2] summed to 6.",
  "modifiers": [
    {
      "name": "running total or prefix accumulation",
      "where": "a graduated vessel riding the frame's top rail, its fill the current window sum"
    }
  ],
  "props": [
    {
      "id": "high-water-peg",
      "where": "a sliding peg on the wall post at the height of the best window sum passed, no hand on it"
    }
  ],
  "turn": "add entering, subtract leaving, keep max",
  "oddity": "The entering 7 bin sends its share uphill into the vessel riding the frame, while the leaving 1 bin draws its share back down.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "warm even wash from the door down the counter, sleeves-rolled calm, faint pantry dust",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "re-sum each window from scratch: k work per step instead of one add and one subtract",
  "probe": {
    "room": "the pantry counter with a three-bin frame standing on it",
    "who": "a goggled boy in a green jacket sliding a three-wide frame, a vessel riding on its top rail (Link, as cast)",
    "impossible": "the entering jar pouring itself into the vessel while the leaving jar drinks its share back out",
    "means": "sum the first k; each step add the entering value and subtract the leaving one; keep the max"
  },
  "notes": "One rule fires: sliding-window (fixed width k = 3); the current sum is the vessel on the frame and best-so-far is the separate wall peg. The full eight-value input stays modest but legible in one row. The frame spans only 3,2,7; the 1 immediately before it leaves as 7 enters, raising the previous sum 6 to 12. Give the pantry traversable near, middle, and far depth. The boarded trap leaf is ajar with Destiny behind it and repeated full-window tallying in its dim recess. The O(n) wall climb is a reviewed legacy exception under grammar v2.11, with three tiny painted minions walking uphill inside the frame instead of environmental danger. Direct contact makes Link take the reaction; the frame keeps the beacon legible. Count Link/frame, the data row, the physically integrated pouring vessel/oddity, the best peg, rug, climb picture, and grouped trap as seven salient elements. Scene textures: a fine plaster crack below the best peg 12 and a small frayed cut in the rug's plain center; neither covers a number, peg mark, or difficulty stripe."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`sliding-window`](../../../../assets/beacons/sliding-window/prompt.md) performed by [LINK](../../../../memory-language/characters/link/link.md)
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — neutral, 1 stripe for Easy
- Reviewed legacy wall-runtime climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n), three tiny painted climbers
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_Review draft; verify the current grammar budget and image before publication._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Whitewashed pantry with a clear near-to-far aisle, side shelves receding to a far wall, an eight-bin middle-ground counter, and a wall post beside the run.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:sliding-window performed by LINK] A glassless rectangular wooden frame spanning exactly three adjacent bins, one hand flat on each upright. It lands on 3,2,7. Wince: shoulders up, teeth showing, head turned to the pouring bins, flinching lean-back.

[MODIFIERS] Running total: a graduated vessel riding the frame's top rail, its fill the current window sum. High-water peg: a sliding peg marked 12 on the wall post, no hand on it.

[DATA] One modest, legible row of eight bins [2,1,5,1,3,2,7,1], k=3; the frame holds the winning consecutive trio [3,2,7], sum 12.

[ODDITY] The entering 7 bin sends its share uphill into the vessel while the leaving 1 bin immediately before the frame draws its share back down.

[TONE] steady craft, medium: warm even wash from the door down the counter, sleeves-rolled calm, faint pantry dust.

[RUG] Neutral undyed rug with one countable border stripe for Easy, underfoot and understated.

[CLIMB] On a side wall, one modest unlit framed picture of straight diagonal garden steps for verified O(n) time; three tiny painted minions walk uphill inside it; no text.

[TRAP] Entry flank: ajar boarded leaf; Destiny behind it; dim repeated three-bin tally marks show re-summing every whole window from scratch.

[TEXTURE] One fine plaster crack below best peg 12; one small frayed cut in the rug's plain center. Keep peg marks, digits, and the Easy border stripe clear.
```

## Recall probe (§15)
1. **Which room?** the pantry counter with a three-bin frame standing on it
2. **Who is in it, doing what?** a goggled boy in a green jacket sliding a three-wide frame, a vessel riding on its top rail (Link, as cast)
3. **What is impossible?** the entering jar pouring itself into the vessel while the leaving jar drinks its share back out
4. **What does it mean?** sum the first k; each step add the entering value and subtract the leaving one; keep the max

## Encoder notes
The two texture details are the fine plaster crack below the `12` best peg and the small frayed rug cut below the table. The reviewed scene-texture painting is selected for this room.

One rule fires: sliding-window (fixed width k = 3). Seed the first three values, then update each window with one subtraction and one addition; initialize best from the first window so all-negative arrays work. The vessel is current sum; the separate wall peg is best-so-far. Preserve the full eight-bin input and keep the three-bin frame on 3,2,7 with result 12. The O(n) wall picture is a reviewed legacy exception under grammar v2.11. The trap shows the slower repeated full-window tally. The pantry remains walkable from foreground to far wall. Link takes the direct-contact reaction; no witness.
