# Unique Paths — memory room

> Medium · Dynamic Programming / Reference problems · pattern: Grid DP unique paths · O(m*n)
> Folder: `problems/pantry-run/big-head/imp-77-unique-paths/` · legacy plate: `memory-scenes/problems/dynamic-programming/unique-paths.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the number of rows m and columns n of a grid, return how many distinct paths lead from the top-left cell to the bottom-right cell when every move goes one cell right or one cell down.
- **Idea:** dp[j] += dp[j-1] row by row.
- **Recipe:** Grid DP unique paths; dp[j] += dp[j-1] row by row
- **Tags:** dynamic-programming, math · **Shared code:** memo-hit

## The turn (five words)
**The slot already holds above.**

## Room spec (grammar v2.15)
```json
{
  "id": "imp-77-unique-paths",
  "grammar": "v2.15",
  "setting": "pantry-run",
  "kit": "big-head",
  "settingLine": "Farmhouse larder: one run of shallow bins along a whitewashed wall, low vaulted ceiling, worn stone floor.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "tya",
    "action": "Bottom-up body with compact upper half and 3:1 dominant legs; pours upper 3 into current 6 as lower-left 3 joins.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [],
  "cast": [
    "tya",
    "prof-quest"
  ],
  "witness": {
    "human": "prof-quest",
    "doing": "one pace inside by the shelf posts, both hands steadying a crate against his hip",
    "face": "Flustered scramble — knees bent, arms juggling, mouth open, goggles and eyes turned to the doubled jars, weight forward"
  },
  "null_marker": null,
  "data": "A prior-row shelf labels three empty jars 1, 2, 3; the current-row shelf labels three empty jars 1, 3, 6. Gold light from the prior 3 and current-left 3 converges on the final 6.",
  "modifiers": [],
  "props": [],
  "turn": "The slot already holds above.",
  "oddity": "Gold paths from upper 3 and lower-left 3 converge on the current six jar.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dimness where the fading ghost jars' own faint glow is the room's only source; the air utterly still.",
    "deepSource": true
  },
  "probe": {
    "room": "the farmhouse larder with a working row beneath a floating prior-row snapshot",
    "who": "the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed small girl at one bin, an explorer steadying a crate by the posts",
    "impossible": "the prior row floating above the working row as two gold light arcs merge into the final jar",
    "means": "one rolling row: each slot adds its left neighbour, and already holds the row above"
  },
  "notes": "The prior row 1,2,3 feeds the current row 1,3,6. Two gold arcs bring upper 3 and current-left 3 into lower-right 6. The Go reference updates one rolling row in place: dp[j] already holds above, then adds left. Exact time O(m·n), space O(n).",
  "danger": {
    "complexity": "O(m·n)",
    "family": "O(n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "hairline larder plaster crack"
    },
    {
      "surface": "furniture",
      "detail": "chipped lip beside six jar",
      "nearCue": true
    },
    {
      "surface": "ground",
      "detail": "faint stone-floor scuff"
    },
    {
      "surface": "rug",
      "detail": "frayed near rug corner"
    },
    {
      "surface": "person",
      "detail": "small bandage on Tya hand"
    }
  ]
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`big-head`](../../../../../assets/beacons/big-head/prompt.md) performed by [TYA](../../../../../memory-language/characters/tya/tya.md)
- Witness: [PROF. QUEST](../../../../../memory-language/characters/prof-quest/prof-quest.md)
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 2 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(m·n) (worst-case); family O(n)

## Render prompt — paste-ready (§12 order)

_401 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Farmhouse larder: one run of shallow bins along a whitewashed wall, low vaulted ceiling, worn stone floor.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by TYA] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body with compact upper half and 3:1 dominant legs; pours upper 3 into current 6 as lower-left 3 joins.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[WITNESS:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions. — one pace inside by the shelf posts, both hands steadying a crate against his hip; Flustered scramble — knees bent, arms juggling, mouth open, goggles and eyes turned to the doubled jars, weight forward

[DATA] A prior-row shelf labels three empty jars 1, 2, 3; the current-row shelf labels three empty jars 1, 3, 6. Gold light from the prior 3 and current-left 3 converges on the final 6.

[ODDITY] Gold paths from upper 3 and lower-left 3 converge on the current six jar.

[TONE] hushed wonder, theatrical: Cool dimness where the fading ghost jars' own faint glow is the room's only source; the air utterly still. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only PROF. QUEST reacts. Preserve each authored expression: TYA: mouth closed; PROF. QUEST: mouth open, goggles and eyes turned to the doubled jars.

[RUG] undyed neutral wool rug with 2 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Broad green moss and foliage make the room visibly green; living growth traces one continuous route through it, with leaves drifting near the floor; the anchor and data stay clear. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] hairline larder plaster crack; chipped lip beside six jar; faint stone-floor scuff; frayed near rug corner; small bandage on Tya hand.
```

## Recall probe (§15)
1. **Which room?** the farmhouse larder with a working row beneath a floating prior-row snapshot
2. **Who is in it, doing what?** the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed small girl at one bin, an explorer steadying a crate by the posts
3. **What is impossible?** the prior row floating above the working row as two gold light arcs merge into the final jar
4. **What does it mean?** one rolling row: each slot adds its left neighbour, and already holds the row above

## Encoder notes
The prior row 1,2,3 feeds the current row 1,3,6. Two gold arcs bring upper 3 and current-left 3 into lower-right 6. The Go reference updates one rolling row in place: dp[j] already holds above, then adds left. Exact time O(m·n), space O(n).
