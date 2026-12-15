# Coin Change — memory room

> Medium · Dynamic Programming / Reference problems · pattern: Unbounded knapsack / min coins DP · O(amount * len(coins))
> Folder: `problems/pantry-run/big-head/imp-59-coin-change/` · legacy plate: `memory-scenes/problems/dynamic-programming/coin-change.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array coins of positive denominations, each usable any number of times, and an integer amount, return the fewest coins that add up to exactly amount, or −1 if no combination does (amount 0 needs 0 coins).
- **Idea:** Fill amounts 1..n; each coin reaches back from a-c.
- **Recipe:** Unbounded knapsack / min coins DP; Fill amounts 1..n; each coin reaches back from a-c
- **Tags:** dynamic-programming, breadth-first-search · **Shared code:** memo-hit, dp-transition

## The turn (five words)
**Fewest coins reach back one.**

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "imp-59-coin-change",
  "grammar": "v2.2",
  "setting": "pantry-run",
  "kit": "big-head",
  "settingLine": "A school cloakroom's steel locker wall: one shallow cubby per amount, painted green, wired-glass window at the far end.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "ness",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; one fingertip on an earlier cubby's coin stack, the other hand placing the fewest-coins stack in the current cubby.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [],
  "cast": [
    "ness",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "at the wall's far end with a coin tray held in both hands",
    "face": "Curious smile: brows raised, eyes following the impossible backward arrow from amount six to three"
  },
  "null_marker": null,
  "data": "Coin trays read 1, 3 and 4; cubby 3 holds one 3-coin and cubby 6 holds exactly two 3-coins, giving result 2 for amount 6.",
  "modifiers": [],
  "props": [
    {
      "id": "open-lids-behind",
      "where": "cubby lids flipped up on every amount already filled, shut on the amounts ahead, boundary at her hip"
    },
    {
      "id": "skipped-lid",
      "where": "one shut lid between the opened ones — the coin too big for that amount, skipped by the loop"
    }
  ],
  "turn": "Fewest coins reach back one.",
  "oddity": "A gold arrow flies backward out of cubby 6 to the solved cubby 3 while a second 3-coin appears in the current cubby.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm even wash from the door side raking along the locker wall; chalk dust hanging in still air.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(amount * len(coins))"
  },
  "trap": "Take the largest coin that fits at every step: here 4 + 1 + 1 takes three coins, but 3 + 3 takes only two.",
  "probe": {
    "room": "the school cloakroom's locker wall with a backward gold arrow",
    "who": "the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; fingertip on an earlier cubby's coins, a small girl with a coin tray watching",
    "impossible": "a gold arrow flying backward from amount six to three while the second three-coin appears",
    "means": "dp[6] reaches back to dp[3] and adds one 3-coin, giving two coins rather than greedy's three"
  },
  "notes": "Bottom-up DP uses one big-head anchor. The former bottomless cubby contradicted this example because coin 1 makes every nonnegative amount reachable; the backward arrow now shows the valid dp[3] to dp[6] transition. Ness performs, Tya witnesses. The waist-down body must visibly dominate at the exact 3:1 bottom-up direction ratio."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Prop: [`open-lids-behind`](../../../../assets/props/open-lids-behind/prompt.md) — the processed prefix of the array
- Prop: [`skipped-lid`](../../../../assets/props/skipped-lid/prompt.md) — continue / a conditional skip inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_390 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A school cloakroom's steel locker wall: one shallow cubby per amount, painted green, wired-glass window at the far end.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by NESS] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; one fingertip on an earlier cubby's coin stack, the other hand placing the fewest-coins stack in the current cubby.; Calm upward build: brows level.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — at the wall's far end with a coin tray held in both hands; Curious smile: brows raised.

[MODIFIERS] open-lids-behind: cubby lids flipped up on every amount already filled, shut on the amounts ahead, boundary at her hip · skipped-lid: one shut lid between the opened ones — the coin too big for that amount, skipped by the loop

[DATA] Coin trays read 1, 3 and 4; cubby 3 holds one 3-coin and cubby 6 holds exactly two 3-coins, giving result 2 for amount 6.

[ODDITY] A gold arrow flies backward out of cubby 6 to the solved cubby 3 while a second 3-coin appears in the current cubby.

[TONE] steady craft, subtle: Warm even wash from the door side raking along the locker wall; chalk dust hanging in still air. Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Take the largest coin that fits at every step: here 4 + 1 + 1 takes three coins, but 3 + 3 takes only two.)
```

## Recall probe (§15)
1. **Which room?** the school cloakroom's locker wall with a backward gold arrow
2. **Who is in it, doing what?** the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; fingertip on an earlier cubby's coins, a small girl with a coin tray watching
3. **What is impossible?** a gold arrow flying backward from amount six to three while the second three-coin appears
4. **What does it mean?** dp[6] reaches back to dp[3] and adds one 3-coin, giving two coins rather than greedy's three

## Encoder notes
Bottom-up DP uses one big-head anchor. The former bottomless cubby contradicted this example because coin 1 makes every nonnegative amount reachable; the backward arrow now shows the valid dp[3] to dp[6] transition. Ness performs, Tya witnesses. The waist-down body must visibly dominate at the exact 3:1 bottom-up direction ratio.
