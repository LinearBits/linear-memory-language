# Coin Change II — memory room

> Medium · Dynamic Programming / Reference problems · pattern: Unbounded knapsack / count ways DP · O(amount * len(coins))
> Folder: `problems/pantry-run/big-head/imp-60-coin-change-ii/` · legacy plate: `memory-scenes/problems/dynamic-programming/coin-change-ii.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer amount and an array coins of distinct positive denominations, each usable any number of times, return the number of distinct combinations of coins (order ignored) that add up to exactly amount; amount 0 has exactly one combination, the empty one.
- **Idea:** dp[0]=1; for each coin, unbounded add dp[i-coin].
- **Recipe:** Unbounded knapsack / count ways DP; dp[0]=1; for each coin, unbounded add dp[i-coin]
- **Tags:** dynamic-programming · **Shared code:** guard-empty, memo-hit

## The turn (five words)
**One empty way seeds everything.**

## Room spec (grammar v2.15)
```json
{
  "id": "imp-60-coin-change-ii",
  "grammar": "v2.15",
  "setting": "pantry-run",
  "kit": "big-head",
  "settingLine": "Walkable blue-tiled bathhouse from the door: six small way cubbies on the wet wall, teak bench at mid-depth, steam and a deep far doorway.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "leo",
    "action": "Bottom-up body: small face/chest above visibly dominant long legs, full feet shown. Finger points to four pebbles in amount-5 cubby and four distinct combination jars.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [],
  "cast": [
    "leo",
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "one pace in on the side wall, a folded towel stack balanced on his shoulder",
    "face": "Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the copying pebble"
  },
  "null_marker": null,
  "data": "Denomination trays 1, 2, 5. White way-pebble counts in cubbies 0..5 are 1,1,2,2,3,4. Four separate jars hold 1+1+1+1+1, 1+1+1+2, 1+2+2, and 5 as individual numbered coins; no written equation.",
  "modifiers": [],
  "props": [
    {
      "id": "open-lids-behind",
      "where": "all six small cubby doors open after the increasing amount sweeps"
    }
  ],
  "turn": "One empty way seeds everything.",
  "oddity": "The lone white seed in cubby zero propagates through the open run to four white pebbles at five; four jars show unordered coin groups without equations.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "One warm doorway-side wash on the tiled wall, with bathhouse steam behind.",
    "deepSource": false
  },
  "probe": {
    "room": "the steamy blue-tiled bathhouse with six way cubbies and a teak bench",
    "who": "long-legged Leo points to four ways at amount five while Bruno watches",
    "impossible": "one seed pebble at zero leads to four pebbles at five and four distinct coin jars",
    "means": "set dp[0]=1, sweep increasing amounts for each coin 1,2,5 in turn, and count four unordered combinations for amount 5"
  },
  "notes": "The designated Go solution sets dp[0]=1 and loops coins outside, amounts ascending inside, adding dp[i-coin] to dp[i]. For coins [1,2,5] and target 5, the final way counts for amounts 0..5 are [1,1,2,2,3,4]. The four unordered combinations are five 1s, three 1s with one 2, one 1 with two 2s, and one 5. Each jar uses individual numeral-stamped coins, not a text equation, and the final four way-pebbles live in cubby 5. Coin-first sweeps avoid counting permutations separately. Worst-case O(amount * len(coins)) time and O(amount) space; the living seam is a linear route through the total state-space work, not a claim of O(amount) time. Two rug stripes mean Medium; five separate texture marks remain subordinate.",
  "danger": {
    "complexity": "O(amount * len(coins))",
    "family": "O(n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "cracked blue tile beside zero",
      "nearCue": true
    },
    {
      "surface": "furniture",
      "detail": "chipped teak bench lip"
    },
    {
      "surface": "person",
      "detail": "bandage on Leo knee"
    },
    {
      "surface": "rug",
      "detail": "frayed near rug corner"
    },
    {
      "surface": "ground",
      "detail": "dark wet floor scuff"
    }
  ]
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`big-head`](../../../../../assets/beacons/big-head/prompt.md) performed by [LEO](../../../../../memory-language/characters/leo/leo.md)
- Witness: [BRUNO](../../../../../memory-language/characters/bruno/bruno.md)
- Prop: [`open-lids-behind`](../../../../../assets/props/open-lids-behind/prompt.md) — the processed prefix of the array
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 2 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(amount * len(coins)) (worst-case); family O(n)

## Render prompt — paste-ready (§12 order)

_383 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Walkable blue-tiled bathhouse from the door: six small way cubbies on the wet wall, teak bench at mid-depth, steam and a deep far doorway.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by LEO] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body: small face/chest above visibly dominant long legs, full feet shown. Finger points to four pebbles in amount-5 cubby and four distinct combination jars.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — one pace in on the side wall, a folded towel stack balanced on his shoulder; Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the copying pebble

[MODIFIERS] open-lids-behind: all six small cubby doors open after the increasing amount sweeps

[DATA] Denomination trays 1, 2, 5. White way-pebble counts in cubbies 0..5 are 1,1,2,2,3,4. Four separate jars hold 1+1+1+1+1, 1+1+1+2, 1+2+2, and 5 as individual numbered coins; no written equation.

[ODDITY] The lone white seed in cubby zero propagates through the open run to four white pebbles at five; four jars show unordered coin groups without equations.

[TONE] warm triumph, medium: One warm doorway-side wash on the tiled wall, with bathhouse steam behind. Only BRUNO reacts. Preserve each authored expression: LEO: mouth closed; BRUNO: Protective frown: brows down, mouth pressed tight.

[RUG] undyed neutral wool rug with 2 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Broad green moss and foliage make the room visibly green; living growth traces one continuous route through it, with leaves drifting near the floor; the anchor and data stay clear. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] cracked blue tile beside zero; chipped teak bench lip; bandage on Leo knee; frayed near rug corner; dark wet floor scuff.
```

## Recall probe (§15)
1. **Which room?** the steamy blue-tiled bathhouse with six way cubbies and a teak bench
2. **Who is in it, doing what?** long-legged Leo points to four ways at amount five while Bruno watches
3. **What is impossible?** one seed pebble at zero leads to four pebbles at five and four distinct coin jars
4. **What does it mean?** set dp[0]=1, sweep increasing amounts for each coin 1,2,5 in turn, and count four unordered combinations for amount 5

## Encoder notes
The designated Go solution sets dp[0]=1 and loops coins outside, amounts ascending inside, adding dp[i-coin] to dp[i]. For coins [1,2,5] and target 5, the final way counts for amounts 0..5 are [1,1,2,2,3,4]. The four unordered combinations are five 1s, three 1s with one 2, one 1 with two 2s, and one 5. Each jar uses individual numeral-stamped coins, not a text equation, and the final four way-pebbles live in cubby 5. Coin-first sweeps avoid counting permutations separately. Worst-case O(amount * len(coins)) time and O(amount) space; the living seam is a linear route through the total state-space work, not a claim of O(amount) time. Two rug stripes mean Medium; five separate texture marks remain subordinate.
