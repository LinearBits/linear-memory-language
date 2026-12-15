# Kth Largest Element in an Array — memory room

> Medium · Binary Search / Reference problems · pattern: Quickselect (Lomuto partition) · O(n) average
> Folder: `problems/pantry-run/gear-nest/imp-49-kth-largest-element-in-an-array/` · legacy plate: `memory-scenes/problems/binary-search/imp-49-kth-largest-element-in-an-array.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array nums and an integer k, return the kth largest element: the element at position k when the array is sorted in descending order, with duplicates counted separately.
- **Idea:** Partition around the first element; recurse only into the side holding index n − k.
- **Recipe:** Quickselect (Lomuto partition); Partition around the first element; recurse only into the side holding index n − k
- **Tags:** quickselect · **Shared code:** sort-call, swap

## The turn (five words)
**Recurse only into one side.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-49-kth-largest-element-in-an-array",
  "setting": "pantry-run",
  "kit": "gear-nest",
  "settingLine": "A pantry bin run split by a standing divider, the wall clock beside it opened to its meshing works.",
  "anchor": {
    "owner": null,
    "beacon": "gear-nest",
    "performer": "prof-quest",
    "action": "Professor Quest marks pivot 5 at the partition as one larger value, 6, remains; Ben observes the nested gears.",
    "face": "Hushed wonder: lids wide, brows high, mouth parted, head craned toward the smallest gear, hands still, weight forward."
  },
  "support": [],
  "cast": [
    "prof-quest",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "mid-depth at the divider, donut in one hand, the other flat on the run's ledge, gaze up at the works",
    "face": "Wide-eyed surprise: brows shot up, eyes round, mouth open, head and chest snapped toward the dissolving wheels, grip loosened."
  },
  "null_marker": null,
  "data": "Six input jars in original order 3, 2, 1, 5, 6, 4. A separate partition shows 3, 2, 1, 4 | 5 | 6; only 6 exceeds pivot 5, so k = 2 returns 5.",
  "modifiers": [
    {
      "name": "partitioning",
      "where": "a real divider across the run, the smaller jars gathered left of it, the larger right, the pivot jar standing at it"
    }
  ],
  "props": [
    {
      "id": "lidded-run-ahead",
      "where": "one bin lid past the divider already flipped open — the run stops the moment the pivot lands on k"
    }
  ],
  "turn": "Recurse only into one side.",
  "oddity": "Half the works keeps dissolving: every wheel over the discarded side fades as it turns, so the train shrinks toward the smallest gear.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dimness; the open clock works are the room's only source, a faint glow through the teeth, motes drifting.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n²) worst case (O(n) average)"
  },
  "trap": "Sort the whole array and index the k-th — you only ever needed one side of one partition.",
  "probe": {
    "room": "the pantry run split by a divider, an opened wall clock beside it",
    "who": "a white-haired explorer leaning into the gearworks, hands held back",
    "impossible": "half the gear train dissolving as it turns, shrinking toward the smallest wheel",
    "means": "partition around a pivot, then recurse only into the side whose index range still holds k"
  },
  "notes": "Reference solution is quickselect with a deterministic first-element pivot: no randomization, so shuffled-deck does NOT fire; no combination step, so minions does not fire. The recursion into one surviving side is pure recursion — gear-nest is the single anchor-grade rule (rule 1) and sits on the paradigm rung. Setting stays the array's pantry run because the array is the invariant carrier; the works nest as furniture (§5 recursion row). Partitioning rides as a modifier. Gear-nest is unmanned by default and Quest is its watcher, not its drive; not a state beacon but no direct contact, so Ben witnesses (rule 2). 2 humans, 1 DATA group."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`gear-nest`](../../../../assets/beacons/gear-nest/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Prop: [`lidded-run-ahead`](../../../../assets/props/lidded-run-ahead/prompt.md) — early return / break once found
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_410 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A pantry bin run split by a standing divider, the wall clock beside it opened to its meshing works.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:gear-nest performed by PROF. QUEST] inside a real working clock, lift, or press with its panel off: meshed exposed gears, each driving one or two visibly smaller identical ones, the smallest solid and stamped 1; untouched, not on a bench — Professor Quest marks pivot 5 at the partition as one larger value, 6, remains; Ben observes the nested gears.; Hushed wonder: lids wide.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — mid-depth at the divider, donut in one hand, the other flat on the run's ledge, gaze up at the works; Wide-eyed surprise: brows shot up.

[MODIFIERS] partitioning: a real divider across the run, the smaller jars gathered left of it, the larger right, the pivot jar standing at it · lidded-run-ahead: one bin lid past the divider already flipped open — the run stops the moment the pivot lands on k

[DATA] Six input jars in original order 3, 2, 1, 5, 6, 4. A separate partition shows 3, 2, 1, 4 | 5 | 6; only 6 exceeds pivot 5, so k = 2 returns 5.

[ODDITY] Half the works keeps dissolving: every wheel over the discarded side fades as it turns, so the train shrinks toward the smallest gear.

[TONE] hushed wonder, theatrical: Cool dimness; the open clock works are the room's only source, a faint glow through the teeth, motes drifting. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only BEN reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Sort the whole array and index the k-th — you only ever needed one side of one partition.)
```

## Recall probe (§15)
1. **Which room?** the pantry run split by a divider, an opened wall clock beside it
2. **Who is in it, doing what?** a white-haired explorer leaning into the gearworks, hands held back
3. **What is impossible?** half the gear train dissolving as it turns, shrinking toward the smallest wheel
4. **What does it mean?** partition around a pivot, then recurse only into the side whose index range still holds k

## Encoder notes
Reference solution is quickselect with a deterministic first-element pivot: no randomization, so shuffled-deck does NOT fire; no combination step, so minions does not fire. The recursion into one surviving side is pure recursion — gear-nest is the single anchor-grade rule (rule 1) and sits on the paradigm rung. Setting stays the array's pantry run because the array is the invariant carrier; the works nest as furniture (§5 recursion row). Partitioning rides as a modifier. Gear-nest is unmanned by default and Quest is its watcher, not its drive; not a state beacon but no direct contact, so Ben witnesses (rule 2). 2 humans, 1 DATA group.
