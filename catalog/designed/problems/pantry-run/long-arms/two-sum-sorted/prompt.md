# Two sum II (sorted) — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v2.png`](variants/room-audit-scene-texture-v2.png) teaches this room.

> Medium · Arrays / Searching · pattern: Opposing two pointers · O(n)
> Folder: `problems/pantry-run/long-arms/two-sum-sorted/` · legacy plate: `memory-scenes/problems/arrays/two-sum-sorted.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array numbers sorted in non-decreasing order and an integer target, return the 1-based positions [i, j] (i < j) of the two numbers that add up to target, or null if no such pair exists. At most one such pair exists.
- **Idea:** Sorted order proves which pointer can move: raise a small sum from the left or lower a large sum from the right.
- **Recipe:** start at both ends; move left rightward when the sum is small; move right leftward when large
- **Tags:** array, two-pointers · **Shared code:** binary-search-init, binary-search-mid, two-pointer-move

## The turn
**sum too big, right steps in**

## Room spec (reviewed legacy wall-runtime variant under grammar v2.14)
```json
{
  "id": "two-sum-sorted",
  "setting": "pantry-run",
  "kit": "long-arms",
  "settingLine": "A whitewashed pantry with a clear walkable aisle, shelves receding to a far wall, four open bins, and a brass balance.",
  "anchor": {
    "owner": null,
    "beacon": "long-arms",
    "performer": "ness",
    "action": "Ness begins at 2 and 15, moves the right pointer inward for an oversized sum, and now selects 2 and 7 for target 9 and one-based answer [1,2].",
    "face": "Doubting lean: chin tucked, one eye slitted, cheek pushed up, mouth pulled aside, weight on the far hip, head turned to the dipping balance"
  },
  "support": [],
  "cast": [
    "ness"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Sorted jars [2,7,11,15] and target 9. Small brass position plates [1,2,3,4] sit below their bins. The pointers converge on 2 and 7; their sum is 9 and their one-based positions are [1,2].",
  "modifiers": [],
  "props": [],
  "turn": "sum too big, right steps in",
  "oddity": "The target balance settles across Ness's shoulders as a yoke; its dipping side draws her right hand inward onto 7 while the chosen 2 and 7 rise into the matching pan.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "warm even wash from the door along the counter, sleeves-rolled calm, a little flour dust hanging",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "brute-force every pair, repeating pair tests instead of using sorted order",
  "probe": {
    "room": "the whitewashed pantry bin run with a brass balance",
    "who": "Ness spans the sorted jars, keeping 2 while her other hand moves inward from 15 to 7",
    "impossible": "the balance yoke on her shoulders draws her hand inward as the matching pair rises into the pan",
    "means": "low and high at the ends; sum too big, move high in; too small, move low in; equal, return one-based positions; if pointers cross, return null"
  },
  "notes": "Converging pointers on one sorted sequence fire long-arms; sorting is not a solution step. The pantry must have a traversable foreground, middle ground, and far wall. The selected result is 2+7=9 with one-based positions [1,2], marked on the bin faces; the index plates are part of the one staged data group. The trap is the single canonical wrong turn of repeated pair trials: the boarded leaf is ajar, Destiny peeks from behind it, and small paired-jar tests recede in the dim recess. The O(n) wall climb is a reviewed legacy-room exception under grammar v2.11, used in place of environmental danger; three tiny painted minions walk upward inside its frame without firing the divide-and-conquer beacon. Ness takes the direct-contact reaction; no witness. Count Ness, jars, balance, rug, wall climb, and grouped trap vignette in the density ledger. Scene texture: one short diagonal crack in the second cubby's wood above brass position plate 2, beneath jar 7; it draws a second look to the returned index without adding a separate code cue or covering a digit. A short frayed cut in the rug's plain center below Ness supplies the second texture while leaving both difficulty stripes intact."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`long-arms`](../../../../assets/beacons/long-arms/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — neutral, 2 stripes for Medium
- Reviewed legacy wall-runtime climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n), in place of environmental danger
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_Review draft; verify the current grammar budget and image before publication._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Whitewashed pantry with a clear foreground-to-far-wall aisle, shelves receding on both sides, four open bins, and a brass balance.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:long-arms performed by NESS] Only Ness has stretched arms, spanning the sorted run. Her left hand holds 2; her right hand has moved inward from 15 past 11 to 7, selecting 2+7=9. Doubting lean: chin tucked, one eye narrowed, mouth pulled aside, gaze on the dipping balance.

[DATA] Four small sorted jars [2,7,11,15], target 9; brass position plates [1,2,3,4] below. Chosen 2 and 7 rise into the pan; positions [1,2].

[ODDITY] The balance yoke dips on Ness's shoulders, drawing her right hand inward onto 7 as the matching pair rises into its pan.

[TONE] steady craft, subtle: warm even wash from the door along the counter, sleeves-rolled calm, a little flour dust hanging.

[RUG] Neutral undyed rug with 2 countable border stripes for Medium, underfoot and understated.

[CLIMB] On a side wall, one modest unlit framed picture of straight diagonal garden steps for verified O(n) time; three tiny painted minions walk upward inside it; no text.

[TRAP] Entry flank: ajar five-board-and-diagonal leaf; Destiny behind; dim repeated paired-jar trials in recess.

[TEXTURE] One short diagonal wood crack above position plate 2 below jar 7; one small frayed cut in the rug's plain center below Ness. Keep digits and both rug stripes clear.
```

## Recall probe (§15)
1. **Which room?** the whitewashed pantry bin run with a brass balance
2. **Who is in it, doing what?** Ness spans the sorted jars, keeping 2 while her other hand moves inward from 15 to 7
3. **What is impossible?** the balance yoke on her shoulders draws her hand inward as the matching pair rises into the pan
4. **What does it mean?** low and high at the ends; sum too big, move high in; too small, move low in; equal, return one-based positions; if pointers cross, return null

## Encoder notes
Keep the short wood crack above position plate 2 as a second-look texture cue, and the small rug cut below Ness as the second lived-in detail. Neither replaces pointer or result evidence. The reviewed scene-texture painting is selected for this room.

Converging pointers on one sorted sequence fire long-arms; no sorting modifier is needed. Preserve the full input, target, selected pair, and one-based result. Keep the pantry traversable from near doorway through the middle ground to its far wall. The O(n) wall picture with three tiny painted stair climbers is a reviewed legacy exception under grammar v2.11. The single trap is brute-force pair testing, evidenced by repeated paired jars in the recessed passage with Destiny behind the ajar leaf. Ness takes the direct-contact reaction; no witness.
