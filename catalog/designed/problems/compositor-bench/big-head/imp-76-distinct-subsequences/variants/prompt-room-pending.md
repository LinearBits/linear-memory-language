# Distinct Subsequences — memory room

> Hard · Dynamic Programming / Reference problems · pattern: 2D DP distinct subsequences · O(m*n)
> Folder: `problems/compositor-bench/big-head/imp-76-distinct-subsequences/` · legacy plate: `memory-scenes/problems/dynamic-programming/distinct-subsequences.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two strings s and t, return the number of distinct subsequences of s that equal t. Two subsequences are different when they use different index positions of s.
- **Idea:** dp[i][j] = ways s[:i] forms t[:j]; add diagonal when chars match.
- **Recipe:** 2D DP distinct subsequences; dp[i][j] = ways s[:i] forms t[:j]; add diagonal when chars match
- **Tags:** dynamic-programming, string · **Shared code:** memo-hit, dp-transition

## The turn (five words)
**Skip it, or use it.**

## Room spec (grammar v2.17)
```json
{
  "id": "imp-76-distinct-subsequences",
  "grammar": "v2.17",
  "setting": "compositor-bench",
  "kit": "big-head",
  "settingLine": "Bindery bench: two parallel tile rails, one long and one short, under a rack of jar shelves; brick walls.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "dex",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; pointing with both hands between the source and target rails at the three source b positions.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "steadying the upper source rail with letters R A B B B I T",
      "face": "Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, the tile held perfectly level"
    },
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "steadying the lower target rail with letters R A B B I T",
      "face": "Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, head level, weight even"
    }
  ],
  "cast": [
    "dex"
  ],
  "dimensionClones": {
    "rank": 2,
    "human": "dex",
    "positions": [
      "Dex at source-string prefix rows",
      "identical Dex at target-prefix columns"
    ]
  },
  "witness": null,
  "null_marker": null,
  "data": "The source rail reads r a b b b i t and the target rail reads r a b b i t; choosing two of the three source b tiles gives exactly 3 distinct subsequences.",
  "modifiers": [],
  "props": [],
  "turn": "Skip it, or use it.",
  "oddity": "Three source b tiles glow as three choices converge on one jar labeled 3 with three pebbles.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Even cool workshop wash from the door side; paper dust in the air; steady flat light on both rails.",
    "deepSource": false
  },
  "probe": {
    "room": "the bindery bench with a long rail and a short rail under jar shelves",
    "who": "the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed wizard boy between the rails, two tortoises holding up matching tiles; the identical full-size dex twin attends the second array dimension.",
    "impossible": "three source b tiles glowing and branching toward two target b slots",
    "means": "carry the count down from the row above, and add the diagonal when the two tiles match"
  },
  "notes": "Three source b tiles offer choose(3,2)=3 target matches. The Go reference carries skip counts and adds the diagonal use case on a match. Exact time O(m·n); the linear family describes rolled DP space. Five small wear details remain subordinate to both rails and jar. Array-dimension cue: The retained subsequence-count DP table indexes both string prefixes. Exactly two full-size identical dex figures occupy its two directions; they are not minions.",
  "danger": {
    "complexity": "O(m·n)",
    "family": "O(n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "hairline brick mortar crack"
    },
    {
      "surface": "furniture",
      "detail": "tiny nick on upper rail edge",
      "nearCue": true
    },
    {
      "surface": "asset",
      "detail": "faint result-jar glass scuff"
    },
    {
      "surface": "rug",
      "detail": "frayed near rug corner"
    },
    {
      "surface": "person",
      "detail": "small bandage on Dex finger"
    }
  ]
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`big-head`](../../../../../assets/beacons/big-head/prompt.md) performed by [DEX](../../../../../memory-language/characters/dex/dex.md)
- Support owner: [BUFFER](../../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../../memory-language/characters/buffer/buffer.md)
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 3 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(m·n) (worst-case); family O(n)

## Render prompt — paste-ready (§12 order)

_468 words after the style block, budget 565. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Bindery bench: two parallel tile rails, one long and one short, under a rack of jar shelves; brick walls.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:big-head performed by DEX] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; pointing with both hands between the source and target rails at the three source b positions.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — steadying the upper source rail with letters R A B B B I T; Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, the tile held perfectly level

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — steadying the lower target rail with letters R A B B I T; Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, head level, weight even

[DIMENSIONS] 2D array: dex plus one full-size twin, exactly two identical people total. Same face, hair, costume and technique-body silhouette; no tiny minions. Dex at source-string prefix rows; identical Dex at target-prefix columns. Keep the array and answer uncovered.

[DATA] The source rail reads r a b b b i t and the target rail reads r a b b i t; choosing two of the three source b tiles gives exactly 3 distinct subsequences.

[ODDITY] Three source b tiles glow as three choices converge on one jar labeled 3 with three pebbles.

[TONE] steady craft, medium: Even cool workshop wash from the door side; paper dust in the air; steady flat light on both rails. Preserve each authored expression: BUFFER 1: Unbothered serenity — half-lidded eyes, tiny smile; BUFFER 2: Unbothered serenity — half-lidded eyes, tiny smile; DEX: mouth closed.

[RUG] undyed neutral wool rug with 3 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Broad green moss and foliage make the room visibly green; living growth traces one continuous route through it, with leaves drifting near the floor; the anchor and data stay clear. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] hairline brick mortar crack; tiny nick on upper rail edge; faint result-jar glass scuff; frayed near rug corner; small bandage on Dex finger.
```

## Recall probe (§15)
1. **Which room?** the bindery bench with a long rail and a short rail under jar shelves
2. **Who is in it, doing what?** the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed wizard boy between the rails, two tortoises holding up matching tiles; the identical full-size dex twin attends the second array dimension.
3. **What is impossible?** three source b tiles glowing and branching toward two target b slots
4. **What does it mean?** carry the count down from the row above, and add the diagonal when the two tiles match

## Encoder notes
Three source b tiles offer choose(3,2)=3 target matches. The Go reference carries skip counts and adds the diagonal use case on a match. Exact time O(m·n); the linear family describes rolled DP space. Five small wear details remain subordinate to both rails and jar. Array-dimension cue: The retained subsequence-count DP table indexes both string prefixes. Exactly two full-size identical dex figures occupy its two directions; they are not minions.
