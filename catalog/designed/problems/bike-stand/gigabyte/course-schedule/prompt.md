# Course Schedule — memory room

> Medium · Graphs / Ordering & cycles · pattern: Kahn BFS topological sort · O(V+E)
> Folder: `problems/bike-stand/gigabyte/course-schedule/` · legacy plate: `memory-scenes/problems/graphs/course-schedule.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given numCourses courses and prerequisite pairs [course, pre] (pre must be taken before course; the examples list them as adjacency lists pre → course), return an order that takes every course after all of its prerequisites (any valid order is accepted), or null if a prerequisite cycle makes that impossible.
- **Idea:** Peel off zero-indegree nodes layer by layer.
- **Recipe:** Kahn BFS topological sort; Peel off zero-indegree nodes layer by layer
- **Tags:** graph, topological-sort, bfs, stack · **Shared code:** —

## The turn (five words)
**Two finish; three stay locked**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "course-schedule",
  "setting": "bike-stand",
  "kit": "gigabyte",
  "settingLine": "The bike assembly stand beneath a five-course prerequisite board matching the published cycle example.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "His landing ripple raises the only schedulable course parts, 3 then 4, while the red 0–1–2 cycle remains tied down.",
    "face": "Straining frustration: braced claws, brows knotted, mouth clamped with lips pulled back, whole body straining at the unliftable circle."
  },
  "support": [],
  "cast": [],
  "witness": null,
  "null_marker": null,
  "data": "Published Example 2: five courses 0..4 with exactly four directed edges 0→1, 1→2, 2→0, and 3→4. The 0–1–2 prerequisite cycle blocks three courses; Kahn's queue processes only 3 then 4, so the result is null, not false.",
  "modifiers": [
    {
      "name": "Visited or seen",
      "where": "gold rings mark only finished courses 3 and 4; courses 0, 1, and 2 remain unmarked inside the red cycle"
    }
  ],
  "props": [
    {
      "id": "edge-list-on-the-desk",
      "where": "a clipped edge list exactly 0→1, 1→2, 2→0, 3→4, with no other prerequisite pairs"
    }
  ],
  "turn": "Two finish; three stay locked",
  "oddity": "The closed red 0→1→2→0 string loop refuses to lift after the separate 3→4 chain finishes.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Mid-crash workshop daylight, one bright shaft across the stand, dust kicked up along the passing ripple.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(V+E)"
  },
  "trap": "Return the two processed courses as a complete order, or return false, instead of detecting that three courses remain and returning null.",
  "probe": {
    "room": "the bike assembly stand beneath the five-course prerequisite board",
    "who": "Gigabyte raises courses 3 and 4 with his ripple while the other three stay tied down",
    "impossible": "the red 0→1→2→0 loop refuses to lift after the independent 3→4 chain finishes",
    "means": "Kahn's queue processes only 3 then 4; 2 of 5 courses finish, so the cycle makes an order impossible and the answer is null"
  },
  "notes": "The board is exactly published Example 2: adjacency [[1],[2],[0],[4],[]]. Only node 3 begins at in-degree zero; processing it frees node 4, then the queue empties with 2/5 done. The result plaque says ORDER: null, matching the lesson's return type. The bike parts remain a physical analogy; their unnamed hardware does not add graph nodes or edges."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`bike-stand`](../../../../assets/settings/bike-stand/prompt.md) — The bike assembly stand
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Prop: [`edge-list-on-the-desk`](../../../../assets/props/edge-list-on-the-desk/prompt.md) — build the adjacency list from the edge list before traversing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_303 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] The bike assembly stand beneath a five-course prerequisite board matching the published cycle example.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — His landing ripple raises the only schedulable course parts, 3 then 4, while the red 0–1–2 cycle remains tied down.; Straining frustration: braced claws, brows knotted, mouth clamped with lips pulled back, whole body straining at the unliftable circle.

[MODIFIERS] Visited or seen: gold rings mark only finished courses 3 and 4; courses 0, 1, and 2 remain unmarked inside the red cycle · edge-list-on-the-desk: a clipped edge list exactly 0→1, 1→2, 2→0, 3→4, with no other prerequisite pairs

[DATA] Published Example 2: five courses 0..4 with exactly four directed edges 0→1, 1→2, 2→0, and 3→4. The 0–1–2 prerequisite cycle blocks three courses; Kahn's queue processes only 3 then 4, so the result is null, not false.

[ODDITY] The closed red 0→1→2→0 string loop refuses to lift after the separate 3→4 chain finishes.

[TONE] comic chaos, theatrical: Mid-crash workshop daylight, one bright shaft across the stand, dust kicked up along the passing ripple.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Return the two processed courses as a complete order, or return false, instead of detecting that three courses remain and returning null.)
```

## Recall probe (§15)
1. **Which room?** the bike assembly stand beneath the five-course prerequisite board
2. **Who is in it, doing what?** Gigabyte raises courses 3 and 4 with his ripple while the other three stay tied down
3. **What is impossible?** the red 0→1→2→0 loop refuses to lift after the independent 3→4 chain finishes
4. **What does it mean?** Kahn's queue processes only 3 then 4; 2 of 5 courses finish, so the cycle makes an order impossible and the answer is null

## Encoder notes
The board is exactly published Example 2: adjacency [[1],[2],[0],[4],[]]. Only node 3 begins at in-degree zero; processing it frees node 4, then the queue empties with 2/5 done. The result plaque says ORDER: null, matching the lesson's return type. The bike parts remain a physical analogy; their unnamed hardware does not add graph nodes or edges.
