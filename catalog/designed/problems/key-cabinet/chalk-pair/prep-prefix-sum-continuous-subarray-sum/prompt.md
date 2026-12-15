# Continuous Subarray Sum — memory room

> Medium · Prefix Sum / Prefix sum · pattern: Prefix Sum Mod Map · O(n)
> Folder: `problems/key-cabinet/chalk-pair/prep-prefix-sum-continuous-subarray-sum/` · legacy plate: `memory-scenes/problems/prefix-sum/continuous-subarray-sum.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array nums and an integer k ≥ 1, return true if some contiguous subarray of length at least 2 has a sum that is a multiple of k (0 counts as a multiple), and false otherwise.
- **Idea:** `prefix[j] - prefix[i]` is a multiple of `k` iff `prefix[j] % k == prefix[i] % k`.
- **Recipe:** seed remainder 0 at index −1; normalize each running remainder; store only its first index; return true when it recurs at least two positions later
- **Tags:** prefix-sum · **Shared code:** prefix-sum

## The turn (five words)
**Equal remainders bracket a multiple.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-prefix-sum-continuous-subarray-sum",
  "setting": "key-cabinet",
  "kit": "chalk-pair",
  "settingLine": "Village post-office entry hall: a free-standing pegboard of hooks and numbered tags, a chest-high slate beside it.",
  "anchor": {
    "owner": null,
    "beacon": "chalk-pair",
    "performer": "dex",
    "action": "Dex raises chalk toward a slate showing five input tiles, matching remainder-5 boxes at indices 0 and 2, and the highlighted [2,4] window with 2+4=6.",
    "face": "Curious smile — eyes on the repeated remainder-5 tags, chalk hand raised toward the slate"
  },
  "support": [],
  "cast": [
    "dex"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Five ordered input tiles [23,2,4,6,7] at indices 0..4, k=6. Prefix remainders at indices 0,1,2 are 5,1,5. First 5 at index 0 repeats at index 2, distance 2, so nums[1..2]=[2,4] sums to 6 and returns true.",
  "modifiers": [
    {
      "name": "running total or prefix accumulation",
      "where": "the slate row of prefix remainders 5,1,5 directly under indices 0,1,2"
    }
  ],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "cabinet hooks labelled with first-seen indices, with remainder-5 tags at indices 0 and 2"
    },
    {
      "id": "bare-hook",
      "where": "empty cabinet hooks for remainders not yet encountered"
    }
  ],
  "turn": "Equal remainders bracket a multiple.",
  "oddity": "Two remainder-5 tags on the cabinet glow together and pull a chalk arrow off the slate to bracket exactly the two-element [2,4] window.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "medium",
    "light": "Cool dim hall where the chalked slate is the only lit thing, its glow reaching the matching hooks",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Sum every subarray and test divisibility — the remainder map removes the inner loop entirely.",
  "probe": {
    "room": "the post-office entry hall, pegboard cabinet beside a chest-high slate",
    "who": "Dex with chalk beside five input tiles and the matching remainder-5 boxes",
    "impossible": "the glowing pair of remainder-5 tags pulling an arrow off the slate toward the two-element window",
    "means": "keep the running sum mod k in a map of first index; the same remainder seen again at least two steps later is the answer"
  },
  "notes": "Worked-example audit: Exact first Learn example [23,2,4,6,7], k=6 has prefix remainders 5,1,5 through index 2; 2-0=2, [2,4] sums to 6, so true. The old room omitted the final 7 and showed an unrelated 12-coin step."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor beacon: [`chalk-pair`](../../../../assets/beacons/chalk-pair/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Prop: [`bare-hook`](../../../../assets/props/bare-hook/prompt.md) — a map miss / a failed membership test
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_327 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Village post-office entry hall: a free-standing pegboard of hooks and numbered tags, a chest-high slate beside it.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:chalk-pair performed by DEX] a chest-high board: object A, a chalk arrow, the visibly transformed A′, spanning a table top; chalk in a raised hand — Dex raises chalk toward a slate showing five input tiles, matching remainder-5 boxes at indices 0 and 2, and the highlighted [2,4] window with 2+4=6.; Curious smile — eyes on the repeated remainder-5 tags, chalk hand raised toward the slate

[MODIFIERS] running total or prefix accumulation: the slate row of prefix remainders 5,1,5 directly under indices 0,1,2 · map-bare-tag-vs-keyed-tag: cabinet hooks labelled with first-seen indices, with remainder-5 tags at indices 0 and 2 · bare-hook: empty cabinet hooks for remainders not yet encountered

[DATA] Five ordered input tiles [23,2,4,6,7] at indices 0..4, k=6. Prefix remainders at indices 0,1,2 are 5,1,5. First 5 at index 0 repeats at index 2, distance 2, so nums[1..2]=[2,4] sums to 6 and returns true.

[ODDITY] Two remainder-5 tags on the cabinet glow together and pull a chalk arrow off the slate to bracket exactly the two-element [2,4] window.

[TONE] hushed wonder, medium: Cool dim hall where the chalked slate is the only lit thing, its glow reaching the matching hooks. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Sum every subarray and test divisibility — the remainder map removes the inner loop entirely.)
```

## Recall probe (§15)
1. **Which room?** the post-office entry hall, pegboard cabinet beside a chest-high slate
2. **Who is in it, doing what?** Dex with chalk beside five input tiles and the matching remainder-5 boxes
3. **What is impossible?** the glowing pair of remainder-5 tags pulling an arrow off the slate toward the two-element window
4. **What does it mean?** keep the running sum mod k in a map of first index; the same remainder seen again at least two steps later is the answer

## Encoder notes
Worked-example audit: Exact first Learn example [23,2,4,6,7], k=6 has prefix remainders 5,1,5 through index 2; 2-0=2, [2,4] sums to 6, so true. The old room omitted the final 7 and showed an unrelated 12-coin step.
