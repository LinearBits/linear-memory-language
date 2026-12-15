# The Earliest Moment When Everyone Become Friends — memory room

> Medium · Graphs / Reference problems · pattern: Sort + Union-Find · O(m log m)
> Folder: `problems/detective-corkboard/family-table/imp-14-the-earliest-moment-when-everyone-become-friends/` · legacy plate: `memory-scenes/problems/graphs/imp-14-the-earliest-moment-when-everyone-become-friends.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given n people labeled 0 to n − 1 and logs where logs[i] = [timestamp, x, y] means x and y became friends at that time (friendship is mutual, and a friend of a friend counts as acquainted), return the earliest timestamp at which every person is acquainted with every other person, or −1 if that never happens.
- **Idea:** Sort logs by timestamp; union x and y; return timestamp when component count reaches 1.
- **Recipe:** Sort + Union-Find; Sort logs by timestamp; union x and y; return timestamp when component count reaches 1
- **Tags:** graph, union-find, sorting · **Shared code:** guard-empty, sort-call, window-slide, binary-search-init, binary-search-mid, union-find

## The turn (five words)
**One family left — that timestamp.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-14-the-earliest-moment-when-everyone-become-friends",
  "setting": "detective-corkboard",
  "kit": "family-table",
  "settingLine": "Night duty office: cork wall of friend photos and string above two café tables butted on scuffed parquet.",
  "anchor": {
    "owner": null,
    "beacon": "family-table",
    "performer": "bruno",
    "action": "Both palms flat, one per table, pressing the seam shut; drag scuffs behind the smaller table, the head chair already at the joined end.",
    "face": "Protective frown — brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the chairs sliding under his hands."
  },
  "support": [],
  "cast": [
    "bruno"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published six-person logs: 20190101 0–1; 20190104 3–4; 20190107 2–3; 20190211 1–5; 20190224 2–4; 20190301 0–3. The last pair first connects all six, so earliest=20190301; later logs 20190312 1–2 and 20190322 4–5 cannot change it.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the timestamp cards already clipped in rising order along the rail, no hand on them"
    }
  ],
  "props": [
    {
      "id": "drag-scuffs",
      "where": "short straight scuffs under the smaller table's legs, ending at the seam; the larger table undisturbed"
    },
    {
      "id": "graph-clusters-components",
      "where": "two photo clusters on the cork with bare cork between them, one string just crossing"
    }
  ],
  "turn": "One family left — that timestamp.",
  "oddity": "As his palms meet, every chair in the room slides itself to the single head chair and the seam under his hands disappears.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden late lamplight washing door-side across the tables, dust motes lifting, the cork wall warm behind.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m log m)"
  },
  "trap": "Re-check whether everyone is connected after every single log, walking the whole graph each time.",
  "probe": {
    "room": "a night duty office where two café tables have been butted under a corkboard",
    "who": "a big bearded man joining the two tables, one palm flat on each",
    "impossible": "every chair sliding by itself to one head chair as the seam vanishes",
    "means": "sort the logs by time, union the two people in each, and answer the moment the component count reaches one."
  },
  "notes": "Union-find fires family-table (the only anchor-grade rule); sorting is a modifier staged as the pre-ordered card rail. Setting is the graph room since the disjoint sets over people carry the invariant; the two butted tables are the beacon's own furniture. Direct contact (the chairs move under his hands, family-table is not a state beacon) so Bruno takes the reaction and no witness is cast. One character, one reaction face."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`detective-corkboard`](../../../../assets/settings/detective-corkboard/prompt.md) — Detective case room
- Anchor beacon: [`family-table`](../../../../assets/beacons/family-table/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Prop: [`drag-scuffs`](../../../../assets/props/drag-scuffs/prompt.md) — union by size / rank
- Prop: [`graph-clusters-components`](../../../../assets/props/graph-clusters-components/prompt.md) — connected components — the outer loop over unvisited nodes
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_323 words after the style block, budget 340 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Night duty office: cork wall of friend photos and string above two café tables butted on scuffed parquet.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:family-table performed by BRUNO] two visibly different tables butted with a seam, one cluster of objects per table, a single larger chair at the head, no one seated; one hand flat on each table — Both palms flat, one per table, pressing the seam shut; drag scuffs behind the smaller table, the head chair already at the joined end.; Protective frown — brows down, mouth pressed tight.

[MODIFIERS] sorting: the timestamp cards already clipped in rising order along the rail, no hand on them · drag-scuffs: short straight scuffs under the smaller table's legs, ending at the seam; the larger table undisturbed · graph-clusters-components: two photo clusters on the cork with bare cork between them, one string just crossing

[DATA] Published six-person logs: 20190101 0–1; 20190104 3–4; 20190107 2–3; 20190211 1–5; 20190224 2–4; 20190301 0–3. The last pair first connects all six, so earliest=20190301; later logs 20190312 1–2 and 20190322 4–5 cannot change it.

[ODDITY] As his palms meet, every chair in the room slides itself to the single head chair and the seam under his hands disappears.

[TONE] warm triumph, medium: Golden late lamplight washing door-side across the tables, dust motes lifting, the cork wall warm behind.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Re-check whether everyone is connected after every single log, walking the whole graph each time.)
```

## Recall probe (§15)
1. **Which room?** a night duty office where two café tables have been butted under a corkboard
2. **Who is in it, doing what?** a big bearded man joining the two tables, one palm flat on each
3. **What is impossible?** every chair sliding by itself to one head chair as the seam vanishes
4. **What does it mean?** sort the logs by time, union the two people in each, and answer the moment the component count reaches one.

## Encoder notes
Union-find fires family-table (the only anchor-grade rule); sorting is a modifier staged as the pre-ordered card rail. Setting is the graph room since the disjoint sets over people carry the invariant; the two butted tables are the beacon's own furniture. Direct contact (the chairs move under his hands, family-table is not a state beacon) so Bruno takes the reaction and no witness is cast. One character, one reaction face.
