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

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-66-longest-increasing-subsequence",
  "setting": "pantry-run",
  "kit": "too-hot-too-cold",
  "settingLine": "A cellar preserving room: one narrowing run of identical jars on a stone ledge, sliding partitions in grooves.",
  "anchor": {
    "owner": null,
    "beacon": "too-hot-too-cold",
    "performer": "h",
    "action": "Bare hand flat on the middle jar of what remains open, the other sliding a partition shut over the frosted half, the next stone waiting.",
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
  "data": "Input tiles read 10, 9, 2, 5, 3, 7, 101, 18. The final increasing-tail jars read 2, 3, 7, 18 after 18 replaces 101; the answer is length 4.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the jar run already graded frost to steam — the tails row keeps its own order, nobody sorts it"
    }
  ],
  "props": [
    {
      "id": "high-water-peg",
      "where": "the answer plaque beside the four active tail jars, fixed at length 4"
    },
    {
      "id": "cross-empty-slot",
      "where": "the frosted rejected jars behind a sliding partition, including crossed-out 101"
    }
  ],
  "turn": "Replace, don't append; length holds.",
  "oddity": "The previous tail 101 frosts and recedes behind a partition as 18 replaces it without growing the four active jars.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One cold lamp pool deep over the middle jar; both ends of the run fall away into cellar dark.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": "Compare every earlier value with every later one and keep the best chain — that O(n²) table is right but never reaches the log.",
  "probe": {
    "room": "the cellar preserving room with its narrowing run of frost-to-steam jars",
    "who": "a tall man with a bare hand on the middle jar, closing a partition; a purple-haired boy staring",
    "impossible": "the old tail 101 frosting behind a narrowing partition while 18 replaces it and the active jar row stays four long",
    "means": "binary search the tails row for the first tail not less than x and overwrite it; length is the answer"
  },
  "notes": "Rules fired: binary search inside the enumeration loop (too-hot-too-cold) — the tails row is a maintained sorted array, not a table of prior answers reused, so big-head does not fire and exactly one anchor-grade rule resolves the anchor. Bin-run host used as specified: four active tail vessels plus the frost-rejected side, graded from warm to cold. Cast H for the appraising adult frame; Tya and Ness starred earlier, Ness the neighbour. too-hot-too-cold is a state beacon so H keeps the comparison face and Dex takes the one reaction. Deep-source exception named. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`too-hot-too-cold`](../../../../assets/beacons/too-hot-too-cold/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Witness: [DEX](../../../../memory-language/characters/dex/dex.md)
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Prop: [`cross-empty-slot`](../../../../assets/props/cross-empty-slot/prompt.md) — None / a missing value — the slot exists but holds nothing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_399 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A cellar preserving room: one narrowing run of identical jars on a stone ledge, sliding partitions in grooves.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:too-hot-too-cold performed by H] a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; one bare hand on it — Bare hand flat on the middle jar of what remains open, the other sliding a partition shut over the frosted half, the next stone waiting.; Too-cold comparison: leaning in.

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — two paces in beside the ledge, an empty jar cradled in both arms; Wonder-struck: brows high.

[MODIFIERS] sorting: the jar run already graded frost to steam — the tails row keeps its own order, nobody sorts it · high-water-peg: the answer plaque beside the four active tail jars, fixed at length 4 · cross-empty-slot: the frosted rejected jars behind a sliding partition, including crossed-out 101

[DATA] Input tiles read 10, 9, 2, 5, 3, 7, 101, 18. The final increasing-tail jars read 2, 3, 7, 18 after 18 replaces 101; the answer is length 4.

[ODDITY] The previous tail 101 frosts and recedes behind a partition as 18 replaces it without growing the four active jars.

[TONE] quiet suspense, medium: One cold lamp pool deep over the middle jar; both ends of the run fall away into cellar dark. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only DEX reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Compare every earlier value with every later one and keep the best chain — that O(n²) table is right but never reaches the log.)
```

## Recall probe (§15)
1. **Which room?** the cellar preserving room with its narrowing run of frost-to-steam jars
2. **Who is in it, doing what?** a tall man with a bare hand on the middle jar, closing a partition; a purple-haired boy staring
3. **What is impossible?** the old tail 101 frosting behind a narrowing partition while 18 replaces it and the active jar row stays four long
4. **What does it mean?** binary search the tails row for the first tail not less than x and overwrite it; length is the answer

## Encoder notes
Rules fired: binary search inside the enumeration loop (too-hot-too-cold) — the tails row is a maintained sorted array, not a table of prior answers reused, so big-head does not fire and exactly one anchor-grade rule resolves the anchor. Bin-run host used as specified: four active tail vessels plus the frost-rejected side, graded from warm to cold. Cast H for the appraising adult frame; Tya and Ness starred earlier, Ness the neighbour. too-hot-too-cold is a state beacon so H keeps the comparison face and Dex takes the one reaction. Deep-source exception named. Element count 6.
