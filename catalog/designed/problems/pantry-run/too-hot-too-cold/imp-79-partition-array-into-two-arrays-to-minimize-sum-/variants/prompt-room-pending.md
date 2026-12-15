# Partition Array Into Two Arrays to Minimize Sum Difference — memory room

> Hard · Dynamic Programming / Reference problems · pattern: Meet in the middle + binary search · O(n·2^n)
> Folder: `problems/pantry-run/too-hot-too-cold/imp-79-partition-array-into-two-arrays-to-minimize-sum-/` · legacy plate: `memory-scenes/problems/dynamic-programming/partition-array-minimize-sum-difference.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array nums of length 2n, split it into two arrays of exactly n elements each and return the minimum possible absolute difference between their sums.
- **Idea:** Enumerate subset sums per half; binary search complement.
- **Recipe:** Meet in the middle + binary search; Enumerate subset sums per half; binary search complement
- **Tags:** dynamic-programming, bitmask · **Shared code:** sort-call, running-best, window-slide, prefix-sum, binary-search-mid, binary-search-bound

## The turn (five words)
**Halve it, binary-search the complement**

## Room spec (grammar v2.17)
```json
{
  "id": "imp-79-partition-array-into-two-arrays-to-minimize-sum-",
  "setting": "pantry-run",
  "kit": "too-hot-too-cold",
  "settingLine": "Vaulted pantry: two contrasting number trays, one hot and one cold, beneath eight wall switches.",
  "anchor": {
    "owner": null,
    "beacon": "too-hot-too-cold",
    "performer": "bruno",
    "action": "Compares hot [3,9] sum 12 with cold [7,3] sum 10 under an eight-switch board; a separate plaque reads 2.",
    "face": "Comparison recoil — head jerked back, brows up, mouth open, testing hand still on the steaming jar, weight off the rejected side."
  },
  "support": [
    {
      "owner": null,
      "beacon": "byte-switches",
      "performer": "link",
      "doing": "pointing to one of exactly eight identical toggles in one horizontal row on the wall behind the number trays",
      "face": "Methodical — brows level, lips pressed, eyes on that one switch, head still, arm steady along the row"
    }
  ],
  "cast": [
    "bruno",
    "link"
  ],
  "dimensionClones": {
    "rank": 2,
    "human": "bruno",
    "positions": [
      "Bruno at chosen-count buckets",
      "identical Bruno at sums inside a bucket"
    ]
  },
  "witness": null,
  "null_marker": null,
  "data": "Four numeral tiles read 3, 9, 7, 3. Two equal-size groups are [3,9] and [7,3], with tray sums 12 and 10 and minimum difference 2.",
  "modifiers": [],
  "props": [],
  "turn": "Halve it, binary-search the complement",
  "oddity": "Two equal-size groups steam and frost at sums 12 and 10; a separate medallion shows their two-point gap.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One cool pool of lamplight over the middle bins, the run's ends fading into cellar dark, dust hanging",
    "deepSource": true
  },
  "probe": {
    "room": "the cellar pantry bin run with sliding partitions",
    "who": "Two full-size identical Brunos compare the count buckets and their subset sums; Link operates the eight switches.",
    "impossible": "two equal-size number trays steaming and frosting around their two-point difference",
    "means": "list every subset sum of each half, sort one side, binary-search it for the closest complement"
  },
  "notes": "The four input numbers 3,9,7,3 split evenly into [3,9] sum 12 and [7,3] sum 10, leaving 2. The Go reference enumerates subset sums of each half by chosen count, sorts right-half sums, then binary-searches the complementary count near half the total. Exact time O(n·2^n), space O(2^n); eight wall switches are the byte-switches beacon. Array-dimension cue: The solution builds a jagged two-dimensional subset-sum array indexed by chosen count and sum entry. Exactly two full-size identical bruno figures occupy its two directions; they are not minions.",
  "grammar": "v2.17",
  "danger": {
    "complexity": "O(n·2^n)",
    "family": "O(2ⁿ)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "hairline plaster crack by doorway"
    },
    {
      "surface": "furniture",
      "detail": "nick on hot-tray rim",
      "nearCue": true
    },
    {
      "surface": "asset",
      "detail": "small patina on brass switch"
    },
    {
      "surface": "person",
      "detail": "bandage on Bruno hand"
    },
    {
      "surface": "rug",
      "detail": "frayed near rug corner"
    }
  ]
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`too-hot-too-cold`](../../../../../assets/beacons/too-hot-too-cold/prompt.md) performed by [BRUNO](../../../../../memory-language/characters/bruno/bruno.md)
- Support beacon: [`byte-switches`](../../../../../assets/beacons/byte-switches/prompt.md) performed by [LINK](../../../../../memory-language/characters/link/link.md)
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 3 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(n·2^n) (worst-case); family O(2ⁿ)

## Render prompt — paste-ready (§12 order)

_440 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Vaulted pantry: two contrasting number trays, one hot and one cold, beneath eight wall switches.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:too-hot-too-cold performed by BRUNO] a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; one bare hand on it — Compares hot [3,9] sum 12 with cold [7,3] sum 10 under an eight-switch board; a separate plaque reads 2.; Comparison recoil — head jerked back, brows up, mouth open, testing hand still on the steaming jar, weight off the rejected side.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:byte-switches performed by LINK] exactly eight identical hand-sized toggle levers in one horizontal row at shoulder height on a plain wall, some up, some down; one finger on one — pointing to one of exactly eight identical toggles in one horizontal row on the wall behind the number trays; Methodical — brows level, lips pressed, eyes on that one switch, head still, arm steady along the row

[DIMENSIONS] 2D array: bruno plus one full-size twin, exactly two identical people total. Same face, hair, costume and technique-body silhouette; no tiny minions. Bruno at chosen-count buckets; identical Bruno at sums inside a bucket. Keep the array and answer uncovered.

[DATA] Four numeral tiles read 3, 9, 7, 3. Two equal-size groups are [3,9] and [7,3], with tray sums 12 and 10 and minimum difference 2.

[ODDITY] Two equal-size groups steam and frost at sums 12 and 10; a separate medallion shows their two-point gap.

[TONE] quiet suspense, medium: One cool pool of lamplight over the middle bins, the run's ends fading into cellar dark, dust hanging. The single primary source sits deep in the room, not at the door (deep-source exception, named). Preserve each authored expression: BRUNO: mouth open; LINK: lips pressed, eyes on that one switch.

[RUG] undyed neutral wool rug with 3 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Red firelight and rapidly multiplying flame fronts at separate room edges, with smoke closing the visible exits. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] hairline plaster crack by doorway; nick on hot-tray rim; small patina on brass switch; bandage on Bruno hand; frayed near rug corner.
```

## Recall probe (§15)
1. **Which room?** the cellar pantry bin run with sliding partitions
2. **Who is in it, doing what?** Two full-size identical Brunos compare the count buckets and their subset sums; Link operates the eight switches.
3. **What is impossible?** two equal-size number trays steaming and frosting around their two-point difference
4. **What does it mean?** list every subset sum of each half, sort one side, binary-search it for the closest complement

## Encoder notes
The four input numbers 3,9,7,3 split evenly into [3,9] sum 12 and [7,3] sum 10, leaving 2. The Go reference enumerates subset sums of each half by chosen count, sorts right-half sums, then binary-searches the complementary count near half the total. Exact time O(n·2^n), space O(2^n); eight wall switches are the byte-switches beacon. Array-dimension cue: The solution builds a jagged two-dimensional subset-sum array indexed by chosen count and sum entry. Exactly two full-size identical bruno figures occupy its two directions; they are not minions.
