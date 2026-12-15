# Department top three salaries — memory room

> Hard · Database / Foundation · pattern: Window Function (DENSE_RANK) · O(n log n)
> Folder: `problems/pantry-run/magnifying-glass/department-salaries-core/` · legacy plate: `memory-scenes/problems/database/department-top-three-salaries.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an Employee table (id, name, salary, departmentId) and a Department table (id, name), return (Department, Employee, Salary) for every employee whose salary is one of the three highest distinct salaries in their department, in any order.
- **Idea:** `DENSE_RANK() OVER (PARTITION BY departmentId ORDER BY salary DESC)` assigns rank without gaps for ties.
- **Recipe:** `DENSE_RANK() OVER (PARTITION BY departmentId ORDER BY salary DESC)` assigns rank without gaps for ties; Filter `WHERE rnk <= 3`
- **Tags:** database · **Shared code:** —

## The turn (five words)
**Rank inside each department separately.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "department-salaries-core",
  "setting": "pantry-run",
  "kit": "magnifying-glass",
  "settingLine": "Company canteen store room, one long wall run of identical unnumbered bins, a waist-high divider crossing it midway.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "prof-quest",
    "action": "Professor Quest inspects the two glowing rank-2 salary rows Joe and Randy with his magnifier, while Janet’s rank-4 row stays dark.",
    "face": "Flustered scramble — knees bent, arms juggling, mouth open, goggles and eyes turned to the single shared shadow."
  },
  "support": [],
  "cast": [
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "IT dense ranks: Max 90000→1, Joe 85000→2, Randy 85000→2, Will 70000→3, Janet 69000→4. Sales: Henry 80000→1, Sam 60000→2. Keep ranks 1..3: four IT rows plus two Sales rows = six.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "each department table lists salaries descending"
    },
    {
      "name": "partitioning",
      "where": "separate IT and Sales rank tables"
    },
    {
      "name": "duplicate detection",
      "where": "Joe and Randy share rank 2 at salary 85000"
    }
  ],
  "props": [],
  "turn": "Rank inside each department separately.",
  "oddity": "Joe and Randy’s identical 85000 salary rows fuse into one dense-rank 2 glow while both remain included; Janet’s rank-4 row dims.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One pool of lamplight over the divider, the rest of the run in long cool shadow, air still",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": "Take the global top three salaries and hope every department appears — the ranking has to restart at each divider.",
  "probe": {
    "room": "the canteen store room, a bin run with a divider across it",
    "who": "Professor Quest inspecting two tied rank-2 salary rows beside separate IT and Sales tables",
    "impossible": "two separate employees sharing one dense-rank glow while both remain in the answer",
    "means": "rank distinct salaries within each department; keep every employee whose salary ranks in that department's top three"
  },
  "notes": "Worked-example audit: Exact first Learn SQL case has seven employees across IT and Sales. Dense-rank tie Joe/Randy at 85000 lets IT return four people across three distinct salaries; Sales returns two; Janet at rank4 is excluded. Output has six rows."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_321 words after the style block, budget 340 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Company canteen store room, one long wall run of identical unnumbered bins, a waist-high divider crossing it midway.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by PROF. QUEST] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Professor Quest inspects the two glowing rank-2 salary rows Joe and Randy with his magnifier, while Janet’s rank-4 row stays dark.; Flustered scramble — knees bent, arms juggling.

[MODIFIERS] sorting: each department table lists salaries descending · partitioning: separate IT and Sales rank tables · duplicate detection: Joe and Randy share rank 2 at salary 85000

[DATA] IT dense ranks: Max 90000→1, Joe 85000→2, Randy 85000→2, Will 70000→3, Janet 69000→4. Sales: Henry 80000→1, Sam 60000→2. Keep ranks 1..3: four IT rows plus two Sales rows = six.

[ODDITY] Joe and Randy’s identical 85000 salary rows fuse into one dense-rank 2 glow while both remain included; Janet’s rank-4 row dims.

[TONE] quiet suspense, medium: One pool of lamplight over the divider, the rest of the run in long cool shadow, air still. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Take the global top three salaries and hope every department appears — the ranking has to restart at each divider.)
```

## Recall probe (§15)
1. **Which room?** the canteen store room, a bin run with a divider across it
2. **Who is in it, doing what?** Professor Quest inspecting two tied rank-2 salary rows beside separate IT and Sales tables
3. **What is impossible?** two separate employees sharing one dense-rank glow while both remain in the answer
4. **What does it mean?** rank distinct salaries within each department; keep every employee whose salary ranks in that department's top three

## Encoder notes
Worked-example audit: Exact first Learn SQL case has seven employees across IT and Sales. Dense-rank tie Joe/Randy at 85000 lets IT return four people across three distinct salaries; Sales returns two; Janet at rank4 is excluded. Output has six rows.
