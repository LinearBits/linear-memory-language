# Perfect Squares — memory room

> Medium · Dynamic Programming / Reference problems · pattern: DP least perfect squares · O(n * sqrt(n))
> Folder: `problems/pantry-run/big-head/imp-64-perfect-squares/` · legacy plate: `memory-scenes/problems/dynamic-programming/perfect-squares.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer n, return the least number of perfect squares (1, 4, 9, 16 and so on, each usable any number of times) that sum to n.
- **Idea:** For each i, peel off some square j*j as the last term.
- **Recipe:** DP least perfect squares; For each i, peel off some square j*j as the last term
- **Tags:** dynamic-programming, math · **Shared code:** dequeue, enqueue, visited-mark, dp-transition

## The turn (five words)
**Peel one square, ask again.**

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "imp-64-perfect-squares",
  "grammar": "v2.2",
  "setting": "pantry-run",
  "kit": "big-head",
  "settingLine": "A stonemason's whitewashed vault: arched tool niches in one run along the wall, a banker bench, square-tile floor.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "prof-quest",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; one finger in an earlier niche's pebble cup, the other laying a square stone into niche twelve.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [],
  "cast": [
    "prof-quest",
    "dex"
  ],
  "witness": {
    "human": "dex",
    "doing": "a pace inside on the side wall, a mason's mallet loose in one hand",
    "face": "Wide wonder: brows high, lids wide, mouth open, head craned toward the sliding hole, weight up on the toes"
  },
  "null_marker": null,
  "data": "Niches 1, 4 and 9 show square mosaics of 1, 4 and 9 unit tiles; niche 12 holds three large tiles each marked 4 and a result cup with three pebbles.",
  "modifiers": [],
  "props": [
    {
      "id": "open-lids-behind",
      "where": "niche shutters folded open on every amount already answered, closed on the amounts ahead"
    },
    {
      "id": "high-water-peg",
      "where": "a sliding peg above each niche, parked at the fewest squares that amount has reached"
    }
  ],
  "turn": "Peel one square, ask again.",
  "oddity": "Every square stone he lifts pulls its own square hole out of the wall, and the glowing hole slides down the run to the earlier niche.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dim vault where the glow inside the sliding square hole is the room's single primary source.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n * sqrt(n))"
  },
  "trap": "Take the largest square that fits and repeat — greedy makes 12 from 9+1+1+1, four stones, when three fours suffice.",
  "probe": {
    "room": "the stonemason's whitewashed vault with its run of arched niches",
    "who": "the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed white-haired explorer laying a square stone, a purple-haired boy with a mallet staring",
    "impossible": "a glowing square hole torn out of the wall by the lifted stone, sliding down to an earlier niche",
    "means": "dp[i] = min over squares j*j <= i of dp[i - j*j] + 1 — peel one square, reuse the answer beneath"
  },
  "notes": "Rules fired: bottom-up DP only → big-head anchors; the math tag does not fire chalk-pair because the reference solution searches a table rather than applying a closed form. Cast Quest here as a performer, not as a magnifying-glass default — no structure-star room is in play; Bruno starred the neighbour. Hushed wonder invokes the deep-source exception (named): the oddity's own glow is the single source, and the arousing element is his lifting hand plus the hole as one unit. Element count 7. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Witness: [DEX](../../../../memory-language/characters/dex/dex.md)
- Prop: [`open-lids-behind`](../../../../assets/props/open-lids-behind/prompt.md) — the processed prefix of the array
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_389 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A stonemason's whitewashed vault: arched tool niches in one run along the wall, a banker bench, square-tile floor.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:big-head performed by PROF. QUEST] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; one finger in an earlier niche's pebble cup, the other laying a square stone into niche twelve.; Calm upward build: brows level.

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — a pace inside on the side wall, a mason's mallet loose in one hand; Wide wonder: brows high.

[MODIFIERS] open-lids-behind: niche shutters folded open on every amount already answered, closed on the amounts ahead · high-water-peg: a sliding peg above each niche, parked at the fewest squares that amount has reached

[DATA] Niches 1, 4 and 9 show square mosaics of 1, 4 and 9 unit tiles; niche 12 holds three large tiles each marked 4 and a result cup with three pebbles.

[ODDITY] Every square stone he lifts pulls its own square hole out of the wall, and the glowing hole slides down the run to the earlier niche.

[TONE] hushed wonder, theatrical: Cool dim vault where the glow inside the sliding square hole is the room's single primary source. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only DEX reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Take the largest square that fits and repeat — greedy makes 12 from 9+1+1+1, four stones, when three fours suffice.)
```

## Recall probe (§15)
1. **Which room?** the stonemason's whitewashed vault with its run of arched niches
2. **Who is in it, doing what?** the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed white-haired explorer laying a square stone, a purple-haired boy with a mallet staring
3. **What is impossible?** a glowing square hole torn out of the wall by the lifted stone, sliding down to an earlier niche
4. **What does it mean?** dp[i] = min over squares j*j <= i of dp[i - j*j] + 1 — peel one square, reuse the answer beneath

## Encoder notes
Rules fired: bottom-up DP only → big-head anchors; the math tag does not fire chalk-pair because the reference solution searches a table rather than applying a closed form. Cast Quest here as a performer, not as a magnifying-glass default — no structure-star room is in play; Bruno starred the neighbour. Hushed wonder invokes the deep-source exception (named): the oddity's own glow is the single source, and the arousing element is his lifting hand plus the hole as one unit. Element count 7. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state.
