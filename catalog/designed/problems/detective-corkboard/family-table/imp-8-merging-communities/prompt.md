# Merging Communities — memory room

> Medium · Graphs / Reference problems · pattern: Union-Find with path compression and union by size · O(q·α(n))
> Folder: `problems/detective-corkboard/family-table/imp-8-merging-communities/` · legacy plate: `memory-scenes/problems/graphs/imp-8-merging-communities.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given n people numbered 1 to n, each starting in their own community, and q operations read as text — "M i j" merges the communities of i and j, "Q i" asks for the size of i's community — print the answer to each Q on its own line.
- **Idea:** Track size of each component; union merges tribes.
- **Recipe:** Union-Find with path compression and union by size; Track size of each component; union merges tribes
- **Tags:** graph, union-find · **Shared code:** union-find

## The turn (five words)
**Only the root knows size**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-8-merging-communities",
  "setting": "detective-corkboard",
  "kit": "family-table",
  "settingLine": "Case room turned dining hall: a nine-operation corkboard above one joined table with six numbered place settings.",
  "anchor": {
    "owner": null,
    "beacon": "family-table",
    "performer": "bruno",
    "action": "Both arms wide, one hand flat on each of two just-butted tables, the smaller table's chairs dragged up to the head chair, seam under his palms.",
    "face": "Joining joy: brows soft, eyes open, closed-mouth smile, chin up, arms wide over the joined tables, weight centred."
  },
  "support": [],
  "cast": [
    "bruno",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "mid-depth beside the corkboard, a handful of loose pins in his cupped hands",
    "face": "Caught thinking — brows up, mouth flattened, finger to chin, head and shoulders tipped toward the crowded head chair"
  },
  "null_marker": null,
  "data": "Published six-person example. Operations in order: M 1 2; M 3 4; Q 1→2; M 2 4; Q 3→4; M 5 6; Q 5→2; M 4 5; Q 1→6. Query outputs 2,4,2,6; final cluster {1,2,3,4,5,6}.",
  "modifiers": [],
  "props": [
    {
      "id": "drag-scuffs",
      "where": "short straight scuffs run from the smaller table's legs to the seam; the larger table sits undisturbed with its head chair"
    },
    {
      "id": "graph-clusters-components",
      "where": "the corkboard shows the final six-person connected cluster after the merge sequence"
    },
    {
      "id": "edge-list-on-the-desk",
      "where": "a nine-line operation ledger on the corkboard preserves all merges and four queries in order"
    }
  ],
  "turn": "Only the root knows size",
  "oddity": "Six numbered place settings slide together at one family table as the final query changes the root size to six.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden-hour shaft raking across the joined tables, dust motes turning, the corkboard above in soft shadow.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(q·α(n))"
  },
  "trap": "Re-walk the whole community with a fresh traversal after every merge just to answer one size question.",
  "probe": {
    "room": "the case room with a nine-operation corkboard and six numbered place settings",
    "who": "a big bearded man joining the final two family groups",
    "impossible": "six numbered settings slide together as the final query reports size six",
    "means": "union by size joins the smaller set under the bigger root, path compression drags the chairs up, and the size lives at the root"
  },
  "notes": "Exactly one anchor-grade rule fires — union-find — so family-table anchors; no BFS or DFS in the reference, so no owner appears. Bruno cast for the biggest frame over two tables and for variety; Leo witnesses on the appraisal family so the neighbour room's reaction family differs. Architecturally distinct from the batch's other case room (dining hall under a high shaft vs. the attic under a dormer). Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`detective-corkboard`](../../../../assets/settings/detective-corkboard/prompt.md) — Detective case room
- Anchor beacon: [`family-table`](../../../../assets/beacons/family-table/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Prop: [`drag-scuffs`](../../../../assets/props/drag-scuffs/prompt.md) — union by size / rank
- Prop: [`graph-clusters-components`](../../../../assets/props/graph-clusters-components/prompt.md) — connected components — the outer loop over unvisited nodes
- Prop: [`edge-list-on-the-desk`](../../../../assets/props/edge-list-on-the-desk/prompt.md) — build the adjacency list from the edge list before traversing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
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

[SETTING] Case room turned dining hall: a nine-operation corkboard above one joined table with six numbered place settings.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:family-table performed by BRUNO] two visibly different tables butted with a seam, one cluster of objects per table, a single larger chair at the head, no one seated; one hand flat on each table — Both arms wide, one hand flat on each of two just-butted tables, the smaller table's chairs dragged up to the head chair, seam under his palms.; Joining joy: brows soft, eyes open, closed-mouth smile, chin up, arms wide over the joined tables, weight centred.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — mid-depth beside the corkboard, a handful of loose pins in his cupped hands; Caught thinking — brows up, mouth flattened, finger to chin, head and shoulders tipped toward the crowded head chair

[MODIFIERS] drag-scuffs: short straight scuffs run from the smaller table's legs to the seam; the larger table sits undisturbed with its head chair · graph-clusters-components: the corkboard shows the final six-person connected cluster after the merge sequence · edge-list-on-the-desk: a nine-line operation ledger on the corkboard preserves all merges and four queries in order

[DATA] Published six-person example. Operations in order: M 1 2; M 3 4; Q 1→2; M 2 4; Q 3→4; M 5 6; Q 5→2; M 4 5; Q 1→6. Query outputs 2,4,2,6; final cluster {1,2,3,4,5,6}.

[ODDITY] Six numbered place settings slide together at one family table as the final query changes the root size to six.

[TONE] warm triumph, medium: Golden-hour shaft raking across the joined tables, dust motes turning, the corkboard above in soft shadow. Only LEO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Re-walk the whole community with a fresh traversal after every merge just to answer one size question.)
```

## Recall probe (§15)
1. **Which room?** the case room with a nine-operation corkboard and six numbered place settings
2. **Who is in it, doing what?** a big bearded man joining the final two family groups
3. **What is impossible?** six numbered settings slide together as the final query reports size six
4. **What does it mean?** union by size joins the smaller set under the bigger root, path compression drags the chairs up, and the size lives at the root

## Encoder notes
Exactly one anchor-grade rule fires — union-find — so family-table anchors; no BFS or DFS in the reference, so no owner appears. Bruno cast for the biggest frame over two tables and for variety; Leo witnesses on the appraisal family so the neighbour room's reaction family differs. Architecturally distinct from the batch's other case room (dining hall under a high shaft vs. the attic under a dormer). Element count 6.
