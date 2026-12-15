# Has Path from Source to Destination — memory room

> Easy · Graphs / Reference problems · pattern: BFS reachability · O(V+E)
> Folder: `problems/partition-maze/gigabyte/imp-0-05-has-path-from-source-to-destination/` · legacy plate: `memory-scenes/problems/graphs/imp-0-05-has-path-from-source-to-destination.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a graph as adjacency lists adj and two nodes src and dst, return true if dst can be reached from src by following edges (always true when src equals dst), otherwise false.
- **Idea:** BFS out from src; true the moment dest is reached.
- **Recipe:** BFS reachability; BFS out from src; true the moment dest is reached
- **Tags:** graph, bfs · **Shared code:** guard-empty, dequeue, enqueue, visited-mark

## The turn (five words)
**true the moment it's reached**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-0-05-has-path-from-source-to-destination",
  "setting": "partition-maze",
  "kit": "gigabyte",
  "settingLine": "Greenhouse maze of glass panels over a six-node tree graph, with source 0 and flagged destination 5.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "At source 0, sending a green BFS reachability trail through 2 and 4 to flagged destination 5.",
    "face": "Hunger-joy — mouth wide open in a grin, eyes crescent-happy, belly plate forward, claws spread on the gravel, rings spreading."
  },
  "support": [],
  "cast": [
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "beside destination 5 with a pink donut, turning toward its raised green flag",
    "face": "Wide-eyed surprise — brows shot up, round eyes, mouth open, donut hand frozen, whole body turned to the flag"
  },
  "null_marker": null,
  "data": "Published Example 1: six nodes 0..5 and exactly five undirected edges 0–1, 1–3, 0–2, 2–4, 4–5. Source 0 reaches destination 5 via highlighted path 0→2→4→5; branch 0→1→3 is a dead end. Output is path exists / true.",
  "modifiers": [
    {
      "name": "visited",
      "where": "the reached 0→2→4→5 route glows green; the separate 0→1→3 branch stays muted"
    }
  ],
  "props": [],
  "turn": "true the moment it's reached",
  "oddity": "Destination 5 raises a green flag the instant the 0→2→4→5 trail reaches it, announcing true.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden low sun through the glass panels from beside the door, dust motes lifting off the gravel.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(V+E)"
  },
  "trap": "Building the full distance table when the question only asks whether any path exists.",
  "probe": {
    "room": "the greenhouse maze of glass panels over a graph plan",
    "who": "a teal lizard mid-landing at the source, rings running to the far gate",
    "impossible": "destination 5 raises its green flag as the reachability trail arrives",
    "means": "BFS from 0 finds 5 through 2 and 4; return true on reaching the destination"
  },
  "notes": "The six-node greenhouse graph matches published Example 1 exactly. Its five edges form branches 0–1–3 and 0–2–4–5, so node 5 is reachable and the result is true. The green route is evidence of existence, not a claim that this problem needs a shortest-path reconstruction. BFS stops as soon as it reaches 5 and costs O(V+E) worst case."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`partition-maze`](../../../../assets/settings/partition-maze/prompt.md) — Partition maze
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_339 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Greenhouse maze of glass panels over a six-node tree graph, with source 0 and flagged destination 5.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — At source 0, sending a green BFS reachability trail through 2 and 4 to flagged destination 5.; Hunger-joy — mouth wide open in a grin, eyes crescent-happy, belly plate forward, claws spread on the gravel, rings spreading.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — beside destination 5 with a pink donut, turning toward its raised green flag; Wide-eyed surprise — brows shot up, round eyes, mouth open, donut hand frozen, whole body turned to the flag

[MODIFIERS] visited: the reached 0→2→4→5 route glows green; the separate 0→1→3 branch stays muted

[DATA] Published Example 1: six nodes 0..5 and exactly five undirected edges 0–1, 1–3, 0–2, 2–4, 4–5. Source 0 reaches destination 5 via highlighted path 0→2→4→5; branch 0→1→3 is a dead end. Output is path exists / true.

[ODDITY] Destination 5 raises a green flag the instant the 0→2→4→5 trail reaches it, announcing true.

[TONE] warm triumph, medium: Golden low sun through the glass panels from beside the door, dust motes lifting off the gravel. Only BEN reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Building the full distance table when the question only asks whether any path exists.)
```

## Recall probe (§15)
1. **Which room?** the greenhouse maze of glass panels over a graph plan
2. **Who is in it, doing what?** a teal lizard mid-landing at the source, rings running to the far gate
3. **What is impossible?** destination 5 raises its green flag as the reachability trail arrives
4. **What does it mean?** BFS from 0 finds 5 through 2 and 4; return true on reaching the destination

## Encoder notes
The six-node greenhouse graph matches published Example 1 exactly. Its five edges form branches 0–1–3 and 0–2–4–5, so node 5 is reachable and the result is true. The green route is evidence of existence, not a claim that this problem needs a shortest-path reconstruction. BFS stops as soon as it reaches 5 and costs O(V+E) worst case.
