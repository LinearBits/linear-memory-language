# Climbing Stairs — memory room

> Easy · Dynamic Programming / 1-D tables · pattern: 1D DP / Fibonacci · O(n)
> Folder: `problems/pantry-run/big-head/climbing-stairs/` · legacy plate: `memory-scenes/problems/dynamic-programming/climbing-stairs.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer n (the number of stairs), where each move climbs either 1 or 2 steps, return the number of distinct move sequences that reach the top.
- **Idea:** Each step is reached from one-below or two-below.
- **Recipe:** 1D DP / Fibonacci; Each step is reached from one-below or two-below
- **Tags:** dynamic-programming, math · **Shared code:** —

## The turn (five words)
**Each stair sums two below**

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "climbing-stairs",
  "grammar": "v2.2",
  "setting": "pantry-run",
  "kit": "big-head",
  "settingLine": "A tall larder: one run of identical bins climbing a stepped shelf wall, flour sacks at the end.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "leo",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; At the current bin, fingertips of one hand spanning the two earlier jars' lids, the other steadying the empty jar just set in the current bin.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [],
  "cast": [
    "leo",
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "One pace in on the side wall, a flour sack on his shoulder, feet planted wide",
    "face": "Protective frown — brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the flying pebbles"
  },
  "null_marker": null,
  "data": "The last three stair bins are labeled 4, 5 and 6; their answer jars hold 5, 8 and 13 pebbles, so n = 6 has 13 ways.",
  "modifiers": [],
  "props": [
    {
      "id": "cross-empty-slot",
      "where": "the bare empty jar in the current bin — the answer's slot before anything is placed in it"
    }
  ],
  "turn": "Each stair sums two below",
  "oddity": "The two earlier jars tip forward on their own and pour their pebbles through the air into the empty jar in the current bin.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even wash raking in from beside and above the doorway, flour dust hanging over the bins",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Recurse on n-1 and n-2 with no memo — the same stair recounted exponentially many times.",
  "probe": {
    "room": "the tall larder with a run of bins up a stepped shelf wall",
    "who": "the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed small boy with fingertips spanning two earlier jar lids, a big man with a flour sack",
    "impossible": "the two earlier jars tipping themselves and pouring pebbles through the air into the empty jar",
    "means": "dp[i] = dp[i-1] + dp[i-2]; each step is reached from one below or two below"
  },
  "notes": "One anchor-grade rule fires — the table of earlier answers reused, big-head — rule 1, done; the bin run itself is the table, so no notebook. Follows the house encoding for this problem. big-head is a state beacon and Leo only causes the pour, so the reaction goes to Bruno as beacon-free witness, the flour sack claiming no meaning. Leo cast for quiet recognition on a small frame; neither human appears in the adjacent rooms. Same anchor as the neighbouring rooms but a different setting, architecture, performer and register — variant rotation holds. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Prop: [`cross-empty-slot`](../../../../assets/props/cross-empty-slot/prompt.md) — None / a missing value — the slot exists but holds nothing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_388 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A tall larder: one run of identical bins climbing a stepped shelf wall, flour sacks at the end.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by LEO] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; At the current bin, fingertips of one hand spanning the two earlier jars' lids, the other steadying the empty jar just set in the current bin.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — One pace in on the side wall, a flour sack on his shoulder, feet planted wide; Protective frown — brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the flying pebbles

[MODIFIERS] cross-empty-slot: the bare empty jar in the current bin — the answer's slot before anything is placed in it

[DATA] The last three stair bins are labeled 4, 5 and 6; their answer jars hold 5, 8 and 13 pebbles, so n = 6 has 13 ways.

[ODDITY] The two earlier jars tip forward on their own and pour their pebbles through the air into the empty jar in the current bin.

[TONE] steady craft, medium: Warm even wash raking in from beside and above the doorway, flour dust hanging over the bins. Only BRUNO reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Recurse on n-1 and n-2 with no memo — the same stair recounted exponentially many times.)
```

## Recall probe (§15)
1. **Which room?** the tall larder with a run of bins up a stepped shelf wall
2. **Who is in it, doing what?** the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed small boy with fingertips spanning two earlier jar lids, a big man with a flour sack
3. **What is impossible?** the two earlier jars tipping themselves and pouring pebbles through the air into the empty jar
4. **What does it mean?** dp[i] = dp[i-1] + dp[i-2]; each step is reached from one below or two below

## Encoder notes
One anchor-grade rule fires — the table of earlier answers reused, big-head — rule 1, done; the bin run itself is the table, so no notebook. Follows the house encoding for this problem. big-head is a state beacon and Leo only causes the pour, so the reaction goes to Bruno as beacon-free witness, the flour sack claiming no meaning. Leo cast for quiet recognition on a small frame; neither human appears in the adjacent rooms. Same anchor as the neighbouring rooms but a different setting, architecture, performer and register — variant rotation holds. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state.
