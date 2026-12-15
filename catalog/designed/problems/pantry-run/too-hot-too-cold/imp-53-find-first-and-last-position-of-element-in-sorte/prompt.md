# Find First and Last Position of Element in Sorted Array — memory room

> Medium · Binary Search / Reference problems · pattern: Binary search bounds · O(log n)
> Folder: `problems/pantry-run/too-hot-too-cold/imp-53-find-first-and-last-position-of-element-in-sorte/` · legacy plate: `memory-scenes/problems/binary-search/imp-53-find-first-and-last-position-of-element-in-sorte.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array nums sorted in non-decreasing order and a target, return [first, last], the first and last index at which target appears, or [−1, −1] if it does not appear.
- **Idea:** First index >= target, then first index > target; last = second bound - 1.
- **Recipe:** Binary search bounds; First index >= target, then first index > target; last = second bound - 1
- **Tags:** binary-search · **Shared code:** guard-empty, window-slide, binary-search-init, binary-search-mid

## The turn (five words)
**Two bounds; the gap counts.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-53-find-first-and-last-position-of-element-in-sorte",
  "setting": "pantry-run",
  "kit": "too-hot-too-cold",
  "settingLine": "A pantry bin run of jars in a corridor narrowed by two separate pairs of sliding partitions.",
  "anchor": {
    "owner": null,
    "beacon": "too-hot-too-cold",
    "performer": "bruno",
    "action": "Bruno parks the first boundary just before index 3 and the second just after index 4, bracketing the two 8 jars.",
    "face": "Too cold: leaning in, brows knotted, lips pursed, palm still ON the middle jar, weight off the shut left side."
  },
  "support": [],
  "cast": [
    "bruno",
    "prof-quest"
  ],
  "witness": {
    "human": "prof-quest",
    "doing": "mid-depth beside the run, goggles pushed up, one hand flat on the far partition, gaze on the twins",
    "face": "Flustered fascination: brows high, eyes wide, mouth open, head snapped to the budding twin jars, knees bent, both hands rising."
  },
  "null_marker": null,
  "data": "Exactly six sorted input jars read 5, 7, 7, 8, 8, 10 at indices 0..5. The target 8 occupies indices 3 and 4.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the jars already stand graded small to large along the run before either search begins"
    },
    {
      "name": "duplicate detection",
      "where": "Two adjacent 7 jars and two adjacent 8 jars show duplicate runs; only the two 8s are the target."
    }
  ],
  "props": [],
  "turn": "Two bounds; the gap counts.",
  "oddity": "The identical jars keep splitting apart under his palm, a new twin budding between them, and the two partitions count themselves wider apart.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Bright even wash raking in from beside the doorway, flour puffing where a partition slammed, one jar still rocking.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(log n)"
  },
  "trap": "Find one match then walk outward to both ends — each boundary is its own halving search on a sorted run.",
  "probe": {
    "room": "the pantry run with two pairs of sliding partitions closing on it",
    "who": "a big bald man with his palm on the middle jar, one partition shut, another parked right",
    "impossible": "the identical jars budding new twins between them while the partitions count wider",
    "means": "binary search the first index at or above the key and the first index above it; the gap between them is the range"
  },
  "notes": "Two binary searches find lower bound 3 and upper bound 5; the returned last index is 4. The exact input has two 7s and two 8s, not three identical jars. Bruno acts and Quest witnesses. 2 humans, 1 DATA group."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`too-hot-too-cold`](../../../../assets/beacons/too-hot-too-cold/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Witness: [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_397 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A pantry bin run of jars in a corridor narrowed by two separate pairs of sliding partitions.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:too-hot-too-cold performed by BRUNO] a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; one bare hand on it — Bruno parks the first boundary just before index 3 and the second just after index 4, bracketing the two 8 jars.; Too cold: leaning in, brows knotted, lips pursed, palm still ON the middle jar, weight off the shut left side.

[WITNESS:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions. — mid-depth beside the run, goggles pushed up, one hand flat on the far partition, gaze on the twins; Flustered fascination: brows high, eyes wide, mouth open, head snapped to the budding twin jars, knees bent, both hands rising.

[MODIFIERS] sorting: the jars already stand graded small to large along the run before either search begins · duplicate detection: Two adjacent 7 jars and two adjacent 8 jars show duplicate runs; only the two 8s are the target.

[DATA] Exactly six sorted input jars read 5, 7, 7, 8, 8, 10 at indices 0..5. The target 8 occupies indices 3 and 4.

[ODDITY] The identical jars keep splitting apart under his palm, a new twin budding between them, and the two partitions count themselves wider apart.

[TONE] comic chaos, theatrical: Bright even wash raking in from beside the doorway, flour puffing where a partition slammed, one jar still rocking. Only PROF. QUEST reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of four shrinking switchback flights with 4, 3, 2, 1 treads (O(log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Find one match then walk outward to both ends — each boundary is its own halving search on a sorted run.)
```

## Recall probe (§15)
1. **Which room?** the pantry run with two pairs of sliding partitions closing on it
2. **Who is in it, doing what?** a big bald man with his palm on the middle jar, one partition shut, another parked right
3. **What is impossible?** the identical jars budding new twins between them while the partitions count wider
4. **What does it mean?** binary search the first index at or above the key and the first index above it; the gap between them is the range

## Encoder notes
Two binary searches find lower bound 3 and upper bound 5; the returned last index is 4. The exact input has two 7s and two 8s, not three identical jars. Bruno acts and Quest witnesses. 2 humans, 1 DATA group.
