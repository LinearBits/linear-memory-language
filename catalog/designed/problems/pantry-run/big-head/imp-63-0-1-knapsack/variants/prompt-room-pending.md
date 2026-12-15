# 0/1 Knapsack — memory room

> Medium · Dynamic Programming / Reference problems · pattern: 0/1 Knapsack · O(n * capacity)
> Folder: `problems/pantry-run/big-head/imp-63-0-1-knapsack/` · legacy plate: `memory-scenes/problems/dynamic-programming/zero-one-knapsack.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given arrays weights and values describing n items and an integer capacity, return the maximum total value of a subset of the items whose total weight is at most capacity, using each item at most once.
- **Idea:** Each item used once; sweep capacity right-to-left.
- **Recipe:** 0/1 Knapsack; Each item used once; sweep capacity right-to-left
- **Tags:** dynamic-programming · **Shared code:** running-best, memo-hit, dp-transition

## The turn (five words)
**Go backwards; use each once.**

## Room spec (grammar v2.15)
```json
{
  "id": "imp-63-0-1-knapsack",
  "grammar": "v2.15",
  "setting": "pantry-run",
  "kit": "big-head",
  "settingLine": "Walkable dockside dunnage locker: near sack crate, midground capacity bins, deep tarred planks and harbor doorway.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "bruno",
    "action": "Bottom-up body with compact upper half over long legs. Empty hands point along the descending capacity arrows and toward two selected sacks in the seven-capacity basket.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [],
  "cast": [
    "bruno",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "half a pace in beside the run, a clipboard hugged to his chest",
    "face": "Wide recognition: brows up behind huge glasses, mouth open, head tipped to the splitting sack, both hands frozen on the clipboard"
  },
  "null_marker": null,
  "data": "Four unique sacks carry separate weight/value discs (1,1), (3,4), (4,5), (5,7). The 3/4 and 4/5 sacks sit once each in basket 7; the 1/1 and 5/7 sacks stay outside. A lone best-value peg reads 9.",
  "modifiers": [
    {
      "name": "reversal",
      "where": "physical gold arrowheads run from capacity seven toward lower bins, right to left"
    }
  ],
  "props": [
    {
      "id": "lashed-pair",
      "where": "two small numeral discs tied to each unique sack, first weight and second value"
    },
    {
      "id": "high-water-peg",
      "where": "single best-value peg 9 beside the selected pair"
    }
  ],
  "turn": "Go backwards; use each once.",
  "oddity": "Two unique sacks settle into capacity seven while a line of arrowheads sweeps back to lower capacities; the best-value peg stands at 9.",
  "tone": {
    "register": "comic chaos",
    "intensity": "medium",
    "light": "One warm overhead locker lamp keys the selected sacks; dock daylight stays secondary.",
    "deepSource": false
  },
  "probe": {
    "room": "the dockside dunnage locker with a seven-capacity basket and descending bin arrows",
    "who": "long-legged Bruno points to two selected sacks while Leo watches",
    "impossible": "one 3/4 and one 4/5 sack settle into basket 7, reaching best-value peg 9 as arrows run backward",
    "means": "scan capacities from high to low for each item so a single row can take each sack at most once; weights 3+4 fit 7 and values 4+5 give 9"
  },
  "notes": "The designated Go reference initializes one dp row and loops each item outside, capacities descending from capacity down to its weight. It compares dp[c-w]+v against dp[c], so the same item cannot update its own predecessor in one pass. For weights [1,3,4,5], values [1,4,5,7], capacity 7, the selected unique weight-3/value-4 and weight-4/value-5 sacks yield value 9. They are the optimum; a value-7 weight-5 sack cannot pair with the weight-3 or weight-4 sack under capacity 7. Worst-case O(n * capacity) time and O(capacity) space; green growth follows the total bounded state-work route rather than claiming time is merely O(capacity). The two-stripe rug denotes Medium. The five small textures remain secondary.",
  "danger": {
    "complexity": "O(n * capacity)",
    "family": "O(n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "split right-side tarred plank"
    },
    {
      "surface": "furniture",
      "detail": "chipped basket lip by selected sacks",
      "nearCue": true
    },
    {
      "surface": "person",
      "detail": "bandage on Bruno knuckle"
    },
    {
      "surface": "rug",
      "detail": "frayed near rug corner"
    },
    {
      "surface": "ground",
      "detail": "dark dock-floor threshold scuff"
    }
  ]
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`big-head`](../../../../../assets/beacons/big-head/prompt.md) performed by [BRUNO](../../../../../memory-language/characters/bruno/bruno.md)
- Witness: [LEO](../../../../../memory-language/characters/leo/leo.md)
- Prop: [`lashed-pair`](../../../../../assets/props/lashed-pair/prompt.md) — a pair / tuple carried as one value
- Prop: [`high-water-peg`](../../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 2 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(n * capacity) (worst-case); family O(n)

## Render prompt — paste-ready (§12 order)

_412 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Walkable dockside dunnage locker: near sack crate, midground capacity bins, deep tarred planks and harbor doorway.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by BRUNO] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body with compact upper half over long legs. Empty hands point along the descending capacity arrows and toward two selected sacks in the seven-capacity basket.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — half a pace in beside the run, a clipboard hugged to his chest; Wide recognition: brows up behind huge glasses, mouth open, head tipped to the splitting sack, both hands frozen on the clipboard

[MODIFIERS] reversal: physical gold arrowheads run from capacity seven toward lower bins, right to left · lashed-pair: two small numeral discs tied to each unique sack, first weight and second value · high-water-peg: single best-value peg 9 beside the selected pair

[DATA] Four unique sacks carry separate weight/value discs (1,1), (3,4), (4,5), (5,7). The 3/4 and 4/5 sacks sit once each in basket 7; the 1/1 and 5/7 sacks stay outside. A lone best-value peg reads 9.

[ODDITY] Two unique sacks settle into capacity seven while a line of arrowheads sweeps back to lower capacities; the best-value peg stands at 9.

[TONE] comic chaos, medium: One warm overhead locker lamp keys the selected sacks; dock daylight stays secondary. Only LEO reacts. Preserve each authored expression: BRUNO: mouth closed; LEO: mouth open, both hands frozen on the clipboard.

[RUG] undyed neutral wool rug with 2 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Broad green moss and foliage make the room visibly green; living growth traces one continuous route through it, with leaves drifting near the floor; the anchor and data stay clear. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] split right-side tarred plank; chipped basket lip by selected sacks; bandage on Bruno knuckle; frayed near rug corner; dark dock-floor threshold scuff.
```

## Recall probe (§15)
1. **Which room?** the dockside dunnage locker with a seven-capacity basket and descending bin arrows
2. **Who is in it, doing what?** long-legged Bruno points to two selected sacks while Leo watches
3. **What is impossible?** one 3/4 and one 4/5 sack settle into basket 7, reaching best-value peg 9 as arrows run backward
4. **What does it mean?** scan capacities from high to low for each item so a single row can take each sack at most once; weights 3+4 fit 7 and values 4+5 give 9

## Encoder notes
The designated Go reference initializes one dp row and loops each item outside, capacities descending from capacity down to its weight. It compares dp[c-w]+v against dp[c], so the same item cannot update its own predecessor in one pass. For weights [1,3,4,5], values [1,4,5,7], capacity 7, the selected unique weight-3/value-4 and weight-4/value-5 sacks yield value 9. They are the optimum; a value-7 weight-5 sack cannot pair with the weight-3 or weight-4 sack under capacity 7. Worst-case O(n * capacity) time and O(capacity) space; green growth follows the total bounded state-work route rather than claiming time is merely O(capacity). The two-stripe rug denotes Medium. The five small textures remain secondary.
