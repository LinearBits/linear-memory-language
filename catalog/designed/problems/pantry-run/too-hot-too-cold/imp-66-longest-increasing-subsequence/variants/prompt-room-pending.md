# Longest Increasing Subsequence — memory room

> Medium · Dynamic Programming / Reference problems · pattern: LIS patience sorting / binary search · O(n log n)
> Folder: `problems/pantry-run/too-hot-too-cold/imp-66-longest-increasing-subsequence/` · legacy plate: `memory-scenes/problems/dynamic-programming/longest-increasing-subsequence.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array nums, return the length of its longest strictly increasing subsequence — elements taken in their original order, not necessarily adjacent.
- **Idea:** tails[i] = smallest tail of LIS length i+1.
- **Recipe:** LIS patience sorting / binary search; tails[i] = smallest tail of LIS length i+1
- **Tags:** dynamic-programming, binary-search · **Shared code:** guard-empty, running-best, binary-search-init, binary-search-mid, dp-transition

## The turn (five words)
**Replace, don't append; length holds.**

## Room spec (grammar v2.15)
```json
{
  "id": "imp-66-longest-increasing-subsequence",
  "setting": "pantry-run",
  "kit": "too-hot-too-cold",
  "settingLine": "Walkable stone cellar preserving room: compact sorted tail jars on a ledge, sliding half-partitions, deep vaulted passage behind.",
  "anchor": {
    "owner": null,
    "beacon": "too-hot-too-cold",
    "performer": "h",
    "action": "Bandaged finger tests the middle live tail jar while the other hand slides a half-partition shut; Dex cradles one empty jar nearby.",
    "face": "Too-cold comparison: leaning in, brows knotted, lips pursed, testing hand flat on the jar, other hand pushing the frosted half away."
  },
  "support": [],
  "cast": [
    "h",
    "dex"
  ],
  "witness": {
    "human": "dex",
    "doing": "two paces in beside the ledge, an empty jar cradled in both arms",
    "face": "Wonder-struck: brows high, lids wide, mouth open, head tipped to the shrinking pebble, weight forward on the toes"
  },
  "null_marker": null,
  "data": "Input tiles exactly 10,9,2,5,3,7,101,18. The four active sorted tail jars read 2,3,7,18. Old 101 frosts behind a side partition; one result medallion reads 4.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the maintained tail jars are ordered; no one sorts the input tiles"
    }
  ],
  "props": [
    {
      "id": "high-water-peg",
      "where": "single result medallion 4 beside the four active tail jars"
    }
  ],
  "turn": "Replace, don't append; length holds.",
  "oddity": "The old tail 101 frosts behind a sliding partition while 18 occupies the fourth active slot without increasing the four-jar length.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One warm side-window key reaches the jars; deeper cellar lamps remain subordinate.",
    "deepSource": false
  },
  "probe": {
    "room": "the deep stone preserving cellar with ordered tail jars and half-partitions",
    "who": "H tests a middle jar and closes a search half while Dex holds an empty jar",
    "impossible": "old 101 frosts away as 18 takes its fourth active slot, and the length stays four",
    "means": "binary search the sorted tails row for the first value not less than the new input, overwrite it, and return the number of active tails"
  },
  "notes": "The designated Go reference is patience tails with binary search, not a quadratic DP table. For input [10,9,2,5,3,7,101,18], the final smallest-tail row is [2,3,7,18]; the last input replaces 101 in slot four rather than appending, so LIS length is 4. The input tiles preserve the full order. The active jars are a maintained sorted tail array, not a literal selected subsequence. Worst-case O(n log n) time, O(n) space; a continuous green route crossed by repeated golden leaf gusts carries the linearithmic environmental signature. The framed stair illustration was replaced by a real deep cellar arch. Medium rug has two stripes. Five small textures stay below the teaching cues.",
  "grammar": "v2.15",
  "danger": {
    "complexity": "O(n log n)",
    "family": "O(n log n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "fine mortar crack by side shelf"
    },
    {
      "surface": "furniture",
      "detail": "scratch on ledge beside eighteen",
      "nearCue": true
    },
    {
      "surface": "person",
      "detail": "bandage on H testing finger"
    },
    {
      "surface": "rug",
      "detail": "frayed near rug corner"
    },
    {
      "surface": "ground",
      "detail": "dark threshold floor scuff"
    }
  ]
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`too-hot-too-cold`](../../../../../assets/beacons/too-hot-too-cold/prompt.md) performed by [H](../../../../../memory-language/characters/h/h.md)
- Witness: [DEX](../../../../../memory-language/characters/dex/dex.md)
- Prop: [`high-water-peg`](../../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 2 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(n log n) (worst-case); family O(n log n)

## Render prompt — paste-ready (§12 order)

_371 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Walkable stone cellar preserving room: compact sorted tail jars on a ledge, sliding half-partitions, deep vaulted passage behind.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:too-hot-too-cold performed by H] a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; one bare hand on it — Bandaged finger tests the middle live tail jar while the other hand slides a half-partition shut; Dex cradles one empty jar nearby.; Too-cold comparison: leaning in, brows knotted, lips pursed, testing hand flat on the jar, other hand pushing the frosted half away.

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — two paces in beside the ledge, an empty jar cradled in both arms; Wonder-struck: brows high, lids wide, mouth open, head tipped to the shrinking pebble, weight forward on the toes

[MODIFIERS] sorting: the maintained tail jars are ordered; no one sorts the input tiles · high-water-peg: single result medallion 4 beside the four active tail jars

[DATA] Input tiles exactly 10,9,2,5,3,7,101,18. The four active sorted tail jars read 2,3,7,18. Old 101 frosts behind a side partition; one result medallion reads 4.

[ODDITY] The old tail 101 frosts behind a sliding partition while 18 occupies the fourth active slot without increasing the four-jar length.

[TONE] quiet suspense, medium: One warm side-window key reaches the jars; deeper cellar lamps remain subordinate. Only DEX reacts. Preserve each authored expression: H: lips pursed; DEX: lids wide, mouth open.

[RUG] undyed neutral wool rug with 2 border stripes; one complete band visible, underfoot, secondary.

[DANGER] The green route remains, with repeated golden cross-gusts and leaf eddies at intervals. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] fine mortar crack by side shelf; scratch on ledge beside eighteen; bandage on H testing finger; frayed near rug corner; dark threshold floor scuff.
```

## Recall probe (§15)
1. **Which room?** the deep stone preserving cellar with ordered tail jars and half-partitions
2. **Who is in it, doing what?** H tests a middle jar and closes a search half while Dex holds an empty jar
3. **What is impossible?** old 101 frosts away as 18 takes its fourth active slot, and the length stays four
4. **What does it mean?** binary search the sorted tails row for the first value not less than the new input, overwrite it, and return the number of active tails

## Encoder notes
The designated Go reference is patience tails with binary search, not a quadratic DP table. For input [10,9,2,5,3,7,101,18], the final smallest-tail row is [2,3,7,18]; the last input replaces 101 in slot four rather than appending, so LIS length is 4. The input tiles preserve the full order. The active jars are a maintained sorted tail array, not a literal selected subsequence. Worst-case O(n log n) time, O(n) space; a continuous green route crossed by repeated golden leaf gusts carries the linearithmic environmental signature. The framed stair illustration was replaced by a real deep cellar arch. Medium rug has two stripes. Five small textures stay below the teaching cues.
