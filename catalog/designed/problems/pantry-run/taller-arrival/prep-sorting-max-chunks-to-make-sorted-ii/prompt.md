# Max Chunks To Make Sorted II — memory room

> Hard · Sorting / Sorting · pattern: Monotonic Stack · O(n)
> Folder: `problems/pantry-run/taller-arrival/prep-sorting-max-chunks-to-make-sorted-ii/` · legacy plate: `memory-scenes/problems/sorting/prep-sorting-max-chunks-to-make-sorted-ii.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array arr, split it into the largest number of contiguous chunks such that sorting each chunk on its own and concatenating the chunks gives arr in sorted order; return that number of chunks.
- **Idea:** Use a **monotonic stack** storing the max of each chunk.
- **Recipe:** Use a **monotonic stack** storing the max of each chunk; For each `val`: if `val < stack top`, merge chunks (pop) keeping the largest max, then push that max
- **Tags:** sorting, stack · **Shared code:** guard-empty, dequeue, enqueue, running-best, mono-stack

## The turn (five words)
**Each chunk keeps its maximum.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-sorting-max-chunks-to-make-sorted-ii",
  "setting": "pantry-run",
  "kit": "taller-arrival",
  "settingLine": "School boot-room: a painted locker wall of identical bins, low benches, and a wall post carrying a sliding peg.",
  "anchor": {
    "owner": null,
    "beacon": "taller-arrival",
    "performer": "h",
    "action": "H sees each smaller arriving value merge into the existing chunk-max 5 until the stack holds one maximum and no cut remains.",
    "face": "Arrival — brows up, mouth closed with the corners up, chin up, chest forward, mid-stride, weight on the front foot."
  },
  "support": [],
  "cast": [
    "h",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "perched on the low bench at the locker wall's far end, a boot in his lap",
    "face": "Caught thinking — brows up, mouth flattened, finger to chin, head and shoulders tipped toward the figures pouring into the boots"
  },
  "null_marker": null,
  "data": "Five input positions [5,4,3,2,1] are strictly descending. The monotonic stack merges each would-be chunk into one chunk with maximum 5; sorting that one chunk yields [1,2,3,4,5], so answer 1.",
  "modifiers": [],
  "props": [
    {
      "id": "high-water-peg",
      "where": "the sliding peg on the wall post, set at the running maximum of the chunk being formed"
    },
    {
      "id": "open-lids-behind",
      "where": "bin lids flipped up behind the arrival — the prefix already cut into chunks; lidded bins ahead"
    }
  ],
  "turn": "Each chunk keeps its maximum.",
  "oddity": "The five descending data blocks draw one continuous boundary around themselves as the chunk-maximum stack collapses to a single 5.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Hard flat daylight through high windows, even across the locker wall, chalk dust kicked up at the trailing heel.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Sort a copy and cut wherever the running prefix of the original matches the prefix of the sorted array — a sort the stack never needs.",
  "probe": {
    "room": "the boot-room locker wall with a row of grey people along it",
    "who": "a tall man with empty palm presenting the final 1 slot, the height-three and height-four figures yielding",
    "impossible": "the four figures still stand in their input slots while their one combined maximum 4 appears on a separate plinth",
    "means": "keep a stack of chunk maxima; while the top exceeds the new value, pop and keep the largest, then push it back"
  },
  "notes": "Reference solution uses a monotonic stack of chunk maxima; the answer is its size. On input [5,4,3,2,1], every new value is smaller than the current maximum, so all five merge into one chunk with maximum 5. taller-arrival anchors; the data stage is a lineup in the pantry run. H holds the arrival face and Leo reacts. Element count 5."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`taller-arrival`](../../../../assets/beacons/taller-arrival/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Prop: [`open-lids-behind`](../../../../assets/props/open-lids-behind/prompt.md) — the processed prefix of the array
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_389 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] School boot-room: a painted locker wall of identical bins, low benches, and a wall post carrying a sliding peg.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:taller-arrival performed by H] canonical Tya, Dex and Ness in a receding height-ordered row, exact face, hair, costume and palette; canonical H strides in at the near end while shorter lineup members step a half-pace aside; no generic figure or repeated identity — H sees each smaller arriving value merge into the existing chunk-max 5 until the stack holds one maximum and no cut remains.; Arrival — brows up, mouth closed with the corners up.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — perched on the low bench at the locker wall's far end, a boot in his lap; Caught thinking — brows up, mouth flattened.

[MODIFIERS] high-water-peg: the sliding peg on the wall post, set at the running maximum of the chunk being formed · open-lids-behind: bin lids flipped up behind the arrival — the prefix already cut into chunks; lidded bins ahead

[DATA] Five input positions [5,4,3,2,1] are strictly descending. The monotonic stack merges each would-be chunk into one chunk with maximum 5; sorting that one chunk yields [1,2,3,4,5], so answer 1.

[ODDITY] The five descending data blocks draw one continuous boundary around themselves as the chunk-maximum stack collapses to a single 5.

[TONE] comic chaos, theatrical: Hard flat daylight through high windows, even across the locker wall, chalk dust kicked up at the trailing heel. Only LEO reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Sort a copy and cut wherever the running prefix of the original matches the prefix of the sorted array — a sort the stack never needs.)
```

## Recall probe (§15)
1. **Which room?** the boot-room locker wall with a row of grey people along it
2. **Who is in it, doing what?** a tall man with empty palm presenting the final 1 slot, the height-three and height-four figures yielding
3. **What is impossible?** the four figures still stand in their input slots while their one combined maximum 4 appears on a separate plinth
4. **What does it mean?** keep a stack of chunk maxima; while the top exceeds the new value, pop and keep the largest, then push it back

## Encoder notes
Reference solution uses a monotonic stack of chunk maxima; the answer is its size. On input [5,4,3,2,1], every new value is smaller than the current maximum, so all five merge into one chunk with maximum 5. taller-arrival anchors; the data stage is a lineup in the pantry run. H holds the arrival face and Leo reacts. Element count 5.
