# Subset Component — memory room

> Hard · Graphs / Reference problems · pattern: Subset DFS + 64-bit DSU · O(2ⁿ · 64²)
> Folder: `problems/pantry-run/badger/imp-1-subset-component/` · legacy plate: `memory-scenes/problems/graphs/imp-1-subset-component.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array d of n non-negative 64-bit integers, consider, for each of its 2ⁿ subsets, the graph on the 64 bit positions in which every chosen number connects all of its own set bits; return the sum of the connected-component counts of all these graphs.
- **Idea:** For each subset, use a DSU on 64 bits; each number's set bits are unioned together.
- **Recipe:** Subset DFS + 64-bit DSU; For each subset, use a DSU on 64 bits; each number's set bits are unioned together
- **Tags:** graph, union-find, bit-manipulation · **Shared code:** prefix-sum

## The turn (five words)
**include or exclude, then union**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-1-subset-component",
  "setting": "pantry-run",
  "kit": "badger",
  "settingLine": "Pantry bin run whose floor opens into two branching tunnel mouths; a small joined table stands alongside.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Halfway into the left tunnel mouth, pickaxe mid-swing, a floor basket at the finished branch end, the right mouth still open.",
    "face": "Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, shoulders driving, headlamp on the branch."
  },
  "support": [
    {
      "owner": null,
      "beacon": "family-table",
      "performer": "bruno",
      "doing": "one hand flat on each of two small tables, pushing them into one at the seam, the head chair at its end",
      "face": "Joining joy — brows soft, eyes open, closed-mouth smile, chin up, arms wide over the joined tables, weight centred"
    }
  ],
  "cast": [
    "bruno",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "at the bin run's near end, looking from jars 2, 5, and 9 to the two include/exclude tunnel mouths",
    "face": "Shock — O-mouth, round eyes, brows shot up, hands clasped at her chest, body turned toward the twin tunnel mouths"
  },
  "null_marker": null,
  "data": "Published Example 1 d=[2,5,9]: jar 2 has bit 1 only (0010), jar 5 has bits 0 and 2 (0101), jar 9 has bits 0 and 3 (1001). For subsets of [5,9], component counts are {}→64, {5}→63, {9}→63, {5,9}→62, totaling 252. Including or excluding singleton-bit 2 doubles this to 504.",
  "modifiers": [],
  "props": [
    {
      "id": "open-lids-behind",
      "where": "bins behind the tunnel mouths have their hinged lids flipped up; the bins ahead of them stay lidded"
    }
  ],
  "turn": "include or exclude, then union",
  "oddity": "Both of Badger's tunnel mouths show the same pantry beyond — one bin dark in one, lit in the other.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dimness; the lit bin inside the right tunnel mouth is the room's only source, the air dead still.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(2ⁿ · 64²)"
  },
  "trap": "Enumerating subsets of every value, including the ones with fewer than two set bits that can join nothing.",
  "probe": {
    "room": "the pantry bin run whose floor opens into two branching tunnels",
    "who": "a miner badger in one branching tunnel, a big man pushing two tables into one beside the run",
    "impossible": "both tunnel mouths showing the same pantry, one bin dark in one view and lit in the other",
    "means": "subset branches for 5 and 9 give 64+63+63+62=252; choosing or omitting 2 does not change unions, so the answer is 504"
  },
  "notes": "The three numbered jars match published Example 1 exactly: 2=0010, 5=0101, 9=1001. A chosen 5 joins bits 0 and 2, chosen 9 joins bits 0 and 3, and choosing both leaves a 3-bit component plus 61 singletons, hence 62 components. The singleton bit in 2 creates no union, so the four counts 64,63,63,62 occur twice and sum to 504. The two tunnel mouths encode include/exclude, while Bruno's joined tables encode disjoint-set unions."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support beacon: [`family-table`](../../../../assets/beacons/family-table/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Prop: [`open-lids-behind`](../../../../assets/props/open-lids-behind/prompt.md) — the processed prefix of the array
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(2ⁿ)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_456 words after the style block, budget 490 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Pantry bin run whose floor opens into two branching tunnel mouths; a small joined table stands alongside.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Halfway into the left tunnel mouth, pickaxe mid-swing, a floor basket at the finished branch end, the right mouth still open.; Determination — brows down and in, lids narrowed.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:family-table performed by BRUNO] two visibly different tables butted with a seam, one cluster of objects per table, a single larger chair at the head, no one seated; one hand flat on each table — one hand flat on each of two small tables, pushing them into one at the seam, the head chair at its end; Joining joy — brows soft, eyes open.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — at the bin run's near end, looking from jars 2, 5, and 9 to the two include/exclude tunnel mouths; Shock — O-mouth, round eyes.

[MODIFIERS] open-lids-behind: bins behind the tunnel mouths have their hinged lids flipped up; the bins ahead of them stay lidded

[DATA] Published Example 1 d=[2,5,9]: jar 2 has bit 1 only (0010), jar 5 has bits 0 and 2 (0101), jar 9 has bits 0 and 3 (1001). For subsets of [5,9], component counts are {}→64, {5}→63, {9}→63, {5,9}→62, totaling 252. Including or excluding singleton-bit 2 doubles this to 504.

[ODDITY] Both of Badger's tunnel mouths show the same pantry beyond — one bin dark in one, lit in the other.

[TONE] hushed wonder, theatrical: Cool dimness; the lit bin inside the right tunnel mouth is the room's only source, the air dead still. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only TYA reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of outdoor flights forking two-by-two three levels deep across a hillside (O(2ⁿ)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Enumerating subsets of every value, including the ones with fewer than two set bits that can join nothing.)
```

## Recall probe (§15)
1. **Which room?** the pantry bin run whose floor opens into two branching tunnels
2. **Who is in it, doing what?** a miner badger in one branching tunnel, a big man pushing two tables into one beside the run
3. **What is impossible?** both tunnel mouths showing the same pantry, one bin dark in one view and lit in the other
4. **What does it mean?** subset branches for 5 and 9 give 64+63+63+62=252; choosing or omitting 2 does not change unions, so the answer is 504

## Encoder notes
The three numbered jars match published Example 1 exactly: 2=0010, 5=0101, 9=1001. A chosen 5 joins bits 0 and 2, chosen 9 joins bits 0 and 3, and choosing both leaves a 3-bit component plus 61 singletons, hence 62 components. The singleton bit in 2 creates no union, so the four counts 64,63,63,62 occur twice and sum to 504. The two tunnel mouths encode include/exclude, while Bruno's joined tables encode disjoint-set unions.
