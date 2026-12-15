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

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "imp-60-coin-change-ii",
  "grammar": "v2.2",
  "setting": "pantry-run",
  "kit": "big-head",
  "settingLine": "A bathhouse changing room: a wet-tiled shoe-cubby wall in one long run, teak bench, blue glaze.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "leo",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; one hand holds the single white seed pebble beside cubby zero while the other points toward four finished way jars for cubby five.",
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
  "data": "Three denomination trays read 1, 2 and 5; Leo holds one white empty-way seed pebble beside cubby 0, four small jars each hold one white way-pebble for target cubby 5, and the final answer jar reads 4.",
  "modifiers": [],
  "props": [
    {
      "id": "open-lids-behind",
      "where": "cubby doors swung open behind his hand and shut ahead of it — one sweep of the whole run per coin"
    },
    {
      "id": "skipped-lid",
      "where": "the doors below each coin's own value stay shut for that sweep, the inner loop starting at the coin"
    }
  ],
  "turn": "One empty way seeds everything.",
  "oddity": "The single white seed pebble stays in Leo's hand while four glowing arrows from cubby zero land in four separate finished way jars.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden late light through drifting steam, one warm door-side wash raking the tiled cubby run.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(amount * len(coins))"
  },
  "trap": "Loop amounts outside and coins inside — that counts 1+2 and 2+1 as two different ways and overcounts every combination.",
  "probe": {
    "room": "the bathhouse changing room's wet-tiled shoe-cubby run",
    "who": "the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; in huge glasses holding one white seed pebble beside cubby zero, a big man with towels watching",
    "impossible": "the single seed pebble staying in his hand while four glowing arrows fill four finished way jars",
    "means": "dp[0] = 1 and, for each coin in turn, dp[i] += dp[i - coin] across the whole run"
  },
  "notes": "Rules fired: counting-ways DP only → big-head anchors alone. Same setting id as the previous room, so the locus rule is answered architecturally: a steamy blue-glazed bathhouse run against the painted-steel school locker wall, different era, different light, different performer. Cast Leo for quiet recognition and variety (Ness starred the neighbour); Bruno witnesses the causal oddity while Leo keeps the state face. Element count 6. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Prop: [`open-lids-behind`](../../../../assets/props/open-lids-behind/prompt.md) — the processed prefix of the array
- Prop: [`skipped-lid`](../../../../assets/props/skipped-lid/prompt.md) — continue / a conditional skip inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_385 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A bathhouse changing room: a wet-tiled shoe-cubby wall in one long run, teak bench, blue glaze.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by LEO] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; one hand holds the single white seed pebble beside cubby zero while the other points toward four finished way jars for cubby five.; Calm upward build: brows level.

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — one pace in on the side wall, a folded towel stack balanced on his shoulder; Protective frown: brows down.

[MODIFIERS] open-lids-behind: cubby doors swung open behind his hand and shut ahead of it — one sweep of the whole run per coin · skipped-lid: the doors below each coin's own value stay shut for that sweep, the inner loop starting at the coin

[DATA] Three denomination trays read 1, 2 and 5; Leo holds one white empty-way seed pebble beside cubby 0, four small jars each hold one white way-pebble for target cubby 5, and the final answer jar reads 4.

[ODDITY] The single white seed pebble stays in Leo's hand while four glowing arrows from cubby zero land in four separate finished way jars.

[TONE] warm triumph, medium: Golden late light through drifting steam, one warm door-side wash raking the tiled cubby run. Only BRUNO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Loop amounts outside and coins inside — that counts 1+2 and 2+1 as two different ways and overcounts every combination.)
```

## Recall probe (§15)
1. **Which room?** the bathhouse changing room's wet-tiled shoe-cubby run
2. **Who is in it, doing what?** the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; in huge glasses holding one white seed pebble beside cubby zero, a big man with towels watching
3. **What is impossible?** the single seed pebble staying in his hand while four glowing arrows fill four finished way jars
4. **What does it mean?** dp[0] = 1 and, for each coin in turn, dp[i] += dp[i - coin] across the whole run

## Encoder notes
Rules fired: counting-ways DP only → big-head anchors alone. Same setting id as the previous room, so the locus rule is answered architecturally: a steamy blue-glazed bathhouse run against the painted-steel school locker wall, different era, different light, different performer. Cast Leo for quiet recognition and variety (Ness starred the neighbour); Bruno witnesses the causal oddity while Leo keeps the state face. Element count 6. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state.
