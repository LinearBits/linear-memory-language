# Sort Integers by The Power Value — memory room

> Medium · Sorting / Sorting · pattern: Memoized Collatz + Sort · O(n·C + n log n)
> Folder: `problems/gear-machine/big-head/prep-sorting-sort-integers-by-the-power-value/` · legacy plate: `memory-scenes/problems/sorting/prep-sorting-sort-integers-by-the-power-value.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given integers lo, hi and k, where the power of x is the number of steps to reach 1 by replacing x with x / 2 when x is even and with 3x + 1 when x is odd, sort the integers in [lo, hi] by power ascending (ties by the smaller value) and return the k-th one (1-based).
- **Idea:** Compute Collatz power for each number with memoization (recursive).
- **Recipe:** Compute Collatz power for each number with memoization (recursive); Sort `[lo..hi]` by `(power, value)`, return k-th element
- **Tags:** sorting · **Shared code:** sort-call, memo-hit

## The turn (five words)
**Remembered chains never walk twice.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-sorting-sort-integers-by-the-power-value",
  "setting": "gear-machine",
  "kit": "big-head",
  "settingLine": "Clock-tower works room: exposed meshing gears in the wall, a housing ledge of glass jars, an iron catwalk.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "tya",
    "action": "Tiny-bodied, large-headed Tya points at the memo jars for 12..15 and the second sorted slot 13; the gear train reuses computed Collatz chain lengths.",
    "face": "Calm already-know-it — brows level, lids half-lowered, small closed smile, head tilted to the earlier jar, finger already resting on it."
  },
  "support": [
    {
      "owner": null,
      "beacon": "gear-nest",
      "performer": null,
      "doing": "each exposed wheel driving one visibly smaller identical wheel, the innermost solid and stamped 1 — untouched, unmanned",
      "face": null
    }
  ],
  "cast": [
    "tya",
    "ness"
  ],
  "witness": {
    "human": "ness",
    "doing": "crouched at the catwalk rail a pace inside the room, one hand flat on the iron",
    "face": "Doubting lean — chin tucked, head turned to the jars, one eye narrowed to a slit with the cheek pushed up, mouth pulled aside"
  },
  "null_marker": null,
  "data": "For lo=12, hi=15: Collatz powers are 12→9, 13→9, 14→17, 15→17. Sorting by (power,value) gives [12,13,14,15], and the second one-based item k=2 is 13.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the tray of weights already graded by chain length, ties settled by the smaller numeral standing nearer"
    }
  ],
  "props": [
    {
      "id": "memo-jars-on-the-works",
      "where": "glass jars along the machine's housing ledge, one per gear level, her finger on the full jar of the level being asked"
    }
  ],
  "turn": "Remembered chains never walk twice.",
  "oddity": "Every jar she reaches for fills itself from the jar beside it, the chain's whole answer arriving before the gears finish their turn.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dimness; the one full memo jar glows as the room's only source, throwing gear shadows up the housing.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n·C + n log n)"
  },
  "trap": "Walk every number's Collatz chain from scratch each time the comparator asks for its power.",
  "probe": {
    "room": "the clock-tower works with a ledge of glass jars beside the meshing gears",
    "who": "a small girl with an oversized head, one finger on an already-full jar, setting the next one down",
    "impossible": "each jar fills itself from its neighbour before the gears finish turning",
    "means": "recurse the Collatz step but look the answer up in the memo first, then sort by power with value as the tie-break"
  },
  "notes": "Two paradigm rules fire — memoization (big-head) and pure recursion (gear-nest). Big Idea test: 'remember each number's chain length so you never walk it twice, then sort by it' — big-head anchors, gear-nest stays as unmanned support (a fired rule is never dropped, §4). Sorting by the (power, value) key is the comparator modifier on the tray. Setting is the recursion room because the memo hangs on the works (memo-jars-on-the-works); big-head reads fastest on Tya's small frame. big-head is a state beacon, so Ness carries the reaction. Deep-source exception named for hushed wonder. Element count 5."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`gear-machine`](../../../../assets/settings/gear-machine/prompt.md) — Gears inside a real functioning machine
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Support beacon: [`gear-nest`](../../../../assets/beacons/gear-nest/prompt.md)
- Witness: [NESS](../../../../memory-language/characters/ness/ness.md)
- Prop: [`memo-jars-on-the-works`](../../../../assets/props/memo-jars-on-the-works/prompt.md) — memo lookup before the recursive call; the table keyed by the call's argument
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_477 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Clock-tower works room: exposed meshing gears in the wall, a housing ledge of glass jars, an iron catwalk.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by TYA] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Tiny-bodied, large-headed Tya points at the memo jars for 12..15 and the second sorted slot 13; the gear train reuses computed Collatz chain lengths.; Calm already-know-it — brows level, lids half-lowered, small closed smile, head tilted to the earlier jar, finger already resting on it.

[BEACON:gear-nest] inside a real working clock, lift, or press with its panel off: meshed exposed gears, each driving one or two visibly smaller identical ones, the smallest solid and stamped 1; untouched, not on a bench — each exposed wheel driving one visibly smaller identical wheel, the innermost solid and stamped 1 — untouched, unmanned

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions. — crouched at the catwalk rail a pace inside the room, one hand flat on the iron; Doubting lean — chin tucked, head turned to the jars, one eye narrowed to a slit with the cheek pushed up, mouth pulled aside

[MODIFIERS] sorting: the tray of weights already graded by chain length, ties settled by the smaller numeral standing nearer · memo-jars-on-the-works: glass jars along the machine's housing ledge, one per gear level, her finger on the full jar of the level being asked

[DATA] For lo=12, hi=15: Collatz powers are 12→9, 13→9, 14→17, 15→17. Sorting by (power,value) gives [12,13,14,15], and the second one-based item k=2 is 13.

[ODDITY] Every jar she reaches for fills itself from the jar beside it, the chain's whole answer arriving before the gears finish their turn.

[TONE] hushed wonder, theatrical: Cool dimness; the one full memo jar glows as the room's only source, throwing gear shadows up the housing. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only NESS reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Walk every number's Collatz chain from scratch each time the comparator asks for its power.)
```

## Recall probe (§15)
1. **Which room?** the clock-tower works with a ledge of glass jars beside the meshing gears
2. **Who is in it, doing what?** a small girl with an oversized head, one finger on an already-full jar, setting the next one down
3. **What is impossible?** each jar fills itself from its neighbour before the gears finish turning
4. **What does it mean?** recurse the Collatz step but look the answer up in the memo first, then sort by power with value as the tie-break

## Encoder notes
Two paradigm rules fire — memoization (big-head) and pure recursion (gear-nest). Big Idea test: 'remember each number's chain length so you never walk it twice, then sort by it' — big-head anchors, gear-nest stays as unmanned support (a fired rule is never dropped, §4). Sorting by the (power, value) key is the comparator modifier on the tray. Setting is the recursion room because the memo hangs on the works (memo-jars-on-the-works); big-head reads fastest on Tya's small frame. big-head is a state beacon, so Ness carries the reaction. Deep-source exception named for hushed wonder. Element count 5.
