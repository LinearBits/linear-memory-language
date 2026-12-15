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

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-79-partition-array-into-two-arrays-to-minimize-sum-",
  "setting": "pantry-run",
  "kit": "too-hot-too-cold",
  "settingLine": "A vaulted cellar pantry: one long run of identical bins with sliding wooden partitions dropped across it mid-run.",
  "anchor": {
    "owner": null,
    "beacon": "too-hot-too-cold",
    "performer": "bruno",
    "action": "Bare hand between two tested trays: the left group 3 and 9 steams at sum 12, the right group 7 and 3 frosts at sum 10, and the gap plaque reads 2.",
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
    "link",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "at the near end of the run, chin resting on her hands as she watches the compared trays",
    "face": "Quick shock — brows shot up, round eyes, O-mouth, head back, body twisted toward the splitting jar"
  },
  "null_marker": null,
  "data": "Four numeral tiles read 3, 9, 7, 3. Two equal-size groups are [3,9] and [7,3], with tray sums 12 and 10 and minimum difference 2.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the right-half sum jars stand already graded small to large along their bins"
    },
    {
      "name": "partitioning",
      "where": "a real divider stands mid-run, left-half bins on one side, right-half bins on the other"
    }
  ],
  "props": [
    {
      "id": "two-end-vessels",
      "where": "two contrasted trays, the left steaming at sum 12 and the right frosted at sum 10"
    },
    {
      "id": "high-water-peg",
      "where": "a result plaque below the trays at the smallest difference found, 2"
    }
  ],
  "turn": "Halve it, binary-search the complement",
  "oddity": "The left tray steams while the right tray frosts as their sums 12 and 10 settle around a two-point gap under Bruno’s comparing hand.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One cool pool of lamplight over the middle bins, the run's ends fading into cellar dark, dust hanging",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n·2^n)"
  },
  "trap": "Enumerate all 2^n subsets of the whole array and compare every split, instead of enumerating each half alone.",
  "probe": {
    "room": "the cellar pantry bin run with sliding partitions",
    "who": "a big bearded man with a bare hand on the steaming middle jar; a boy at a row of eight switches",
    "impossible": "two equal-size number trays steaming and frosting around their two-point difference",
    "means": "list every subset sum of each half, sort one side, binary-search it for the closest complement"
  },
  "notes": "Two anchor-grade rules fired: too-hot-too-cold (bisect_left over the sorted half-sums) and byte-switches (the mask loop building subset sums). Loop-beats-prep and the ladder (search & order > substrate) both put too-hot-too-cold on the anchor; byte-switches stays as support, never dropped. Sorting and partitioning are modifiers on the run. State-beacon rule: Bruno keeps the comparison recoil under direct contact, so Tya is cast as the beacon-free witness aimed at the oddity. Bruno cast for the heavy-data frame, Link for methodical steady hands, Tya for shock at thumbnail."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`too-hot-too-cold`](../../../../assets/beacons/too-hot-too-cold/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Support beacon: [`byte-switches`](../../../../assets/beacons/byte-switches/prompt.md) performed by [LINK](../../../../memory-language/characters/link/link.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Prop: [`two-end-vessels`](../../../../assets/props/two-end-vessels/prompt.md) — two accumulating passes from opposite ends
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(2ⁿ)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_479 words after the style block, budget 490 · faces compressed to their tell · dropped from the tail: [TRAP]. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A vaulted cellar pantry: one long run of identical bins with sliding wooden partitions dropped across it mid-run.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:too-hot-too-cold performed by BRUNO] a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; one bare hand on it — Bare hand between two tested trays: the left group 3 and 9 steams at sum 12, the right group 7 and 3 frosts at sum 10, and the gap plaque reads 2.; Comparison recoil — head jerked back, brows up.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:byte-switches performed by LINK] exactly eight identical hand-sized toggle levers in one horizontal row at shoulder height on a plain wall, some up, some down; one finger on one — pointing to one of exactly eight identical toggles in one horizontal row on the wall behind the number trays; Methodical — brows level, lips pressed.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — at the near end of the run, chin resting on her hands as she watches the compared trays; Quick shock — brows shot up, round eyes.

[MODIFIERS] sorting: the right-half sum jars stand already graded small to large along their bins · partitioning: a real divider stands mid-run, left-half bins on one side, right-half bins on the other · two-end-vessels: two contrasted trays, the left steaming at sum 12 and the right frosted at sum 10 · high-water-peg: a result plaque below the trays at the smallest difference found, 2

[DATA] Four numeral tiles read 3, 9, 7, 3. Two equal-size groups are [3,9] and [7,3], with tray sums 12 and 10 and minimum difference 2.

[ODDITY] The left tray steams while the right tray frosts as their sums 12 and 10 settle around a two-point gap under Bruno’s comparing hand.

[TONE] quiet suspense, medium: One cool pool of lamplight over the middle bins, the run's ends fading into cellar dark, dust hanging. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only TYA reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of outdoor flights forking two-by-two three levels deep across a hillside (O(2ⁿ)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** the cellar pantry bin run with sliding partitions
2. **Who is in it, doing what?** a big bearded man with a bare hand on the steaming middle jar; a boy at a row of eight switches
3. **What is impossible?** two equal-size number trays steaming and frosting around their two-point difference
4. **What does it mean?** list every subset sum of each half, sort one side, binary-search it for the closest complement

## Encoder notes
Two anchor-grade rules fired: too-hot-too-cold (bisect_left over the sorted half-sums) and byte-switches (the mask loop building subset sums). Loop-beats-prep and the ladder (search & order > substrate) both put too-hot-too-cold on the anchor; byte-switches stays as support, never dropped. Sorting and partitioning are modifiers on the run. State-beacon rule: Bruno keeps the comparison recoil under direct contact, so Tya is cast as the beacon-free witness aimed at the oddity. Bruno cast for the heavy-data frame, Link for methodical steady hands, Tya for shock at thumbnail.
