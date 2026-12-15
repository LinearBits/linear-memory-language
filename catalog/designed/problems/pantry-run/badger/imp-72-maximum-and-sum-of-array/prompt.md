# Maximum AND Sum of Array — memory room

> Hard · Dynamic Programming / Reference problems · pattern: Bitmask DP (base-3 state) · O(slots · 3^slots)
> Folder: `problems/pantry-run/badger/imp-72-maximum-and-sum-of-array/` · legacy plate: `memory-scenes/problems/dynamic-programming/maximum-and-sum-of-array.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array nums and an integer numSlots with 2 · numSlots ≥ nums.length, place every number into one of the slots numbered 1 to numSlots so that no slot holds more than two numbers, and return the maximum possible sum of (number AND its slot number).
- **Idea:** Assign each num to a slot (max 2 per slot); track state in base-3.
- **Recipe:** Bitmask DP (base-3 state); Assign each num to a slot (max 2 per slot); track state in base-3
- **Tags:** dynamic-programming, bitmask · **Shared code:** running-best, memo-hit

## The turn (five words)
**Different paths, identical packed state.**

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "imp-72-maximum-and-sum-of-array",
  "grammar": "v2.2",
  "setting": "pantry-run",
  "kit": "badger",
  "settingLine": "Cellar slot-room: three deep ingot bins in a short run, a raw tunnel mouth broken through the back wall.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Standing by three slot bins, pickaxe held over one shoulder as six numbered ingots divide into pairs.",
    "face": "Determination — brows down and in, lids narrowed, lower lip out over a set jaw, head low, weight on the front paw."
  },
  "support": [
    {
      "owner": null,
      "beacon": "big-head",
      "performer": "ness",
      "doing": "Top-down memo body — mind/head exactly three times chin-to-sole body height, body below reduced about 50% and pencil-thin; beside the final cached answer jar labeled 9, pointing to the slot contributions",
      "face": "Calm already-know-it: brows level, lids half-lowered, small closed smile, head tilted toward the cached answer; one finger already resting on it."
    },
    {
      "owner": null,
      "beacon": "byte-switches",
      "performer": "prof-quest",
      "doing": "at the cellar wall, pointing to one of exactly eight toggles in a single horizontal row",
      "face": "Flustered scramble — knees bent, arms juggling, mouth open, goggles and eyes turned to the already-finished chamber, weight forward"
    }
  ],
  "cast": [
    "ness",
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Six ingots read 1 through 6. Three slots each accept two: slot 1 gets 1 and 4, slot 2 gets 2 and 6, slot 3 gets 3 and 5; their AND scores total 9.",
  "modifiers": [],
  "props": [
    {
      "id": "memo-jars-on-the-works",
      "where": "the final cached answer jar labeled 9 beside Ness and the three slot bins"
    }
  ],
  "turn": "Different paths, identical packed state.",
  "oddity": "Six numbered ingots sort themselves two per slot while contribution plaques 1, 4 and 4 glow and the cached final answer jar turns to 9.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dimness; the ranked answer jars' own soft glow is the room's only source; cold stone dust hanging.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n · 3^slots)"
  },
  "trap": "Try every assignment of numbers to slots without keying answers by the packed state — the same state is re-explored exponentially.",
  "probe": {
    "room": "the cellar slot-room with three paired ingot bins and an eight-switch wall panel",
    "who": "a miner badger holding a pickaxe, a memo performer by the final jar, and an explorer at eight wall switches",
    "impossible": "six ingots dividing themselves into three pairs as their contribution plaques add to 9",
    "means": "recurse over slot choices, score num AND slot, and memoise on the base-3 packed occupancy"
  },
  "notes": "Three rules fire: Badger (recursive enumeration over a choice space), big-head (memo keyed by state), byte-switches (the AND score and the bit-packed occupancy). Loop-beats-prep: memoisation is acceleration, so the recursion anchors — the branch never fails (occ<2 simply skips), so this is Badger's decision-tree branching tunnel with baskets on the floor at finished tunnel ends, not a maze and no sad return. byte-switches is a substrate rung, drawn small at the edge — three characters exactly. Badger keeps his fixed owner face and big-head is a state beacon, so the reaction falls to the byte-switches performer (rule 2), no separate witness. The memo jars ride with the ingots as the one staged group (the table of earlier answers is data, 6); memo-jars-on-the-works is used off its recursion room because the recursion is the tunnel here, not a gear train. Direction contract: top-down memoization uses only the exact 3:1 enlarged mind/head over a roughly 50%-reduced pencil-thin body; no enlarged lower body."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Support beacon: [`byte-switches`](../../../../assets/beacons/byte-switches/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Prop: [`memo-jars-on-the-works`](../../../../assets/props/memo-jars-on-the-works/prompt.md) — memo lookup before the recursive call; the table keyed by the call's argument
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_461 words after the style block, budget 490 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Cellar slot-room: three deep ingot bins in a short run, a raw tunnel mouth broken through the back wall.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Standing by three slot bins, pickaxe held over one shoulder as six numbered ingots divide into pairs.; Determination — brows down and in, lids narrowed.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by NESS] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Top-down memo body — mind/head exactly three times chin-to-sole body height, body below reduced about 50% and pencil-thin; beside the final cached answer jar labeled 9, pointing to the slot contributions; Calm already-know-it: brows level.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:byte-switches performed by PROF. QUEST] exactly eight identical hand-sized toggle levers in one horizontal row at shoulder height on a plain wall, some up, some down; one finger on one — at the cellar wall, pointing to one of exactly eight toggles in a single horizontal row; Flustered scramble — knees bent, arms juggling.

[MODIFIERS] memo-jars-on-the-works: the final cached answer jar labeled 9 beside Ness and the three slot bins

[DATA] Six ingots read 1 through 6. Three slots each accept two: slot 1 gets 1 and 4, slot 2 gets 2 and 6, slot 3 gets 3 and 5; their AND scores total 9.

[ODDITY] Six numbered ingots sort themselves two per slot while contribution plaques 1, 4 and 4 glow and the cached final answer jar turns to 9.

[TONE] hushed wonder, theatrical: Cool dimness; the ranked answer jars' own soft glow is the room's only source; cold stone dust hanging. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Try every assignment of numbers to slots without keying answers by the packed state — the same state is re-explored exponentially.)
```

## Recall probe (§15)
1. **Which room?** the cellar slot-room with three paired ingot bins and an eight-switch wall panel
2. **Who is in it, doing what?** a miner badger holding a pickaxe, a memo performer by the final jar, and an explorer at eight wall switches
3. **What is impossible?** six ingots dividing themselves into three pairs as their contribution plaques add to 9
4. **What does it mean?** recurse over slot choices, score num AND slot, and memoise on the base-3 packed occupancy

## Encoder notes
Three rules fire: Badger (recursive enumeration over a choice space), big-head (memo keyed by state), byte-switches (the AND score and the bit-packed occupancy). Loop-beats-prep: memoisation is acceleration, so the recursion anchors — the branch never fails (occ<2 simply skips), so this is Badger's decision-tree branching tunnel with baskets on the floor at finished tunnel ends, not a maze and no sad return. byte-switches is a substrate rung, drawn small at the edge — three characters exactly. Badger keeps his fixed owner face and big-head is a state beacon, so the reaction falls to the byte-switches performer (rule 2), no separate witness. The memo jars ride with the ingots as the one staged group (the table of earlier answers is data, 6); memo-jars-on-the-works is used off its recursion room because the recursion is the tunnel here, not a gear train. Direction contract: top-down memoization uses only the exact 3:1 enlarged mind/head over a roughly 50%-reduced pencil-thin body; no enlarged lower body.
