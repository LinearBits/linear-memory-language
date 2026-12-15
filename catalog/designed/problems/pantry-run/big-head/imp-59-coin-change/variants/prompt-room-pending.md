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

## Room spec (grammar v2.15)
```json
{
  "id": "imp-59-coin-change",
  "grammar": "v2.15",
  "setting": "pantry-run",
  "kit": "big-head",
  "settingLine": "Walkable school cloakroom from its doorway: seven compact amount cubbies on green lockers, coin trays above, wired-glass window beyond.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "ness",
    "action": "Bottom-up body: small face and chest over visibly dominant long legs, full feet visible. Empty left hand points at solved cubby 3; bandaged right hand points at current cubby 6.",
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
  "data": "Three input trays bear single numerals 1, 3, 4. Cubby 0 is bare; 1 has one 1-coin, 2 two 1-coins, 3 one 3-coin, 4 one 4-coin, 5 a 4 and a 1, and 6 exactly two 3-coins.",
  "modifiers": [],
  "props": [
    {
      "id": "open-lids-behind",
      "where": "compact cubbies 0 through 5 already open; amount 6 receives its best stack now"
    }
  ],
  "turn": "Fewest coins reach back one.",
  "oddity": "One short gold arrow runs from solved cubby 3 to current cubby 6, where exactly two 3-coins beat the nearby three-coin greedy choice.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "One warm doorway-side wash rakes the locker wall; the wired-glass window is secondary.",
    "deepSource": false
  },
  "probe": {
    "room": "the green school cloakroom with compact numbered cubbies and coin trays",
    "who": "long-legged Ness points from solved amount 3 to current amount 6 while Tya watches",
    "impossible": "a gold arrow crosses from one 3-coin in cubby 3 to two 3-coins in cubby 6",
    "means": "fill amounts upward; dp[6] considers dp[3]+1 and gets two coins, beating 4+1+1"
  },
  "notes": "The designated Go solution fills dp[0..amount] bottom-up, trying every denomination at each positive amount and updating only when dp[a-c]+1 is smaller. With input coins [1,3,4] and amount 6, the exact minimum stacks are 0: empty, 1:1, 2:1+1, 3:3, 4:4, 5:4+1, 6:3+3, returning 2. The 1 coin makes every positive amount reachable here; the bare zero cubby is the zero-coin base case. Worst-case O(amount * len(coins)) time and O(amount) space. Environmental linear route treats the amount-by-coin work as one bounded state-space traversal, without claiming O(amount) time. The rug has two stripes for Medium; the five surface marks remain secondary.",
  "danger": {
    "complexity": "O(amount * len(coins))",
    "family": "O(n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "branched side-wall plaster crack"
    },
    {
      "surface": "furniture",
      "detail": "scratch on cubby six lip",
      "nearCue": true
    },
    {
      "surface": "person",
      "detail": "bandage on Ness knuckle"
    },
    {
      "surface": "rug",
      "detail": "frayed near rug corner"
    },
    {
      "surface": "ground",
      "detail": "dark scuff by doorway"
    }
  ]
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`big-head`](../../../../../assets/beacons/big-head/prompt.md) performed by [NESS](../../../../../memory-language/characters/ness/ness.md)
- Witness: [TYA](../../../../../memory-language/characters/tya/tya.md)
- Prop: [`open-lids-behind`](../../../../../assets/props/open-lids-behind/prompt.md) — the processed prefix of the array
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 2 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(amount * len(coins)) (worst-case); family O(n)

## Render prompt — paste-ready (§12 order)

_411 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Walkable school cloakroom from its doorway: seven compact amount cubbies on green lockers, coin trays above, wired-glass window beyond.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by NESS] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body: small face and chest over visibly dominant long legs, full feet visible. Empty left hand points at solved cubby 3; bandaged right hand points at current cubby 6.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — at the wall's far end with a coin tray held in both hands; Curious smile: brows raised, eyes following the impossible backward arrow from amount six to three

[MODIFIERS] open-lids-behind: compact cubbies 0 through 5 already open; amount 6 receives its best stack now

[DATA] Three input trays bear single numerals 1, 3, 4. Cubby 0 is bare; 1 has one 1-coin, 2 two 1-coins, 3 one 3-coin, 4 one 4-coin, 5 a 4 and a 1, and 6 exactly two 3-coins.

[ODDITY] One short gold arrow runs from solved cubby 3 to current cubby 6, where exactly two 3-coins beat the nearby three-coin greedy choice.

[TONE] steady craft, subtle: One warm doorway-side wash rakes the locker wall; the wired-glass window is secondary. Only TYA reacts. Preserve each authored expression: NESS: mouth closed; TYA: Curious smile: brows raised, eyes following the impossible backward arrow from amount six to three.

[RUG] undyed neutral wool rug with 2 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Broad green moss and foliage make the room visibly green; living growth traces one continuous route through it, with leaves drifting near the floor; the anchor and data stay clear. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] branched side-wall plaster crack; scratch on cubby six lip; bandage on Ness knuckle; frayed near rug corner; dark scuff by doorway.
```

## Recall probe (§15)
1. **Which room?** the green school cloakroom with compact numbered cubbies and coin trays
2. **Who is in it, doing what?** long-legged Ness points from solved amount 3 to current amount 6 while Tya watches
3. **What is impossible?** a gold arrow crosses from one 3-coin in cubby 3 to two 3-coins in cubby 6
4. **What does it mean?** fill amounts upward; dp[6] considers dp[3]+1 and gets two coins, beating 4+1+1

## Encoder notes
The designated Go solution fills dp[0..amount] bottom-up, trying every denomination at each positive amount and updating only when dp[a-c]+1 is smaller. With input coins [1,3,4] and amount 6, the exact minimum stacks are 0: empty, 1:1, 2:1+1, 3:3, 4:4, 5:4+1, 6:3+3, returning 2. The 1 coin makes every positive amount reachable here; the bare zero cubby is the zero-coin base case. Worst-case O(amount * len(coins)) time and O(amount) space. Environmental linear route treats the amount-by-coin work as one bounded state-space traversal, without claiming O(amount) time. The rug has two stripes for Medium; the five surface marks remain secondary.
