# Maximum Score of a Node Sequence — memory room

> Hard · Graphs / Reference problems · pattern: Top-3 neighbors + edge enumeration · O(V + E)
> Folder: `problems/trophy-shelf/shelf-rank/imp-19-maximum-score-of-a-node-sequence/` · legacy plate: `memory-scenes/problems/graphs/imp-19-maximum-score-of-a-node-sequence.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an undirected graph with node scores scores[i] and an edge list, return the maximum total score of a sequence of four distinct nodes in which every two consecutive nodes are joined by an edge, or −1 if no such sequence exists.
- **Idea:** For each edge (u,v), extend with a neighbor of u and a neighbor of v (all distinct).
- **Recipe:** Top-3 neighbors + edge enumeration; For each edge (u,v), extend with a neighbor of u and a neighbor of v (all distinct)
- **Tags:** graph, greedy · **Shared code:** dequeue, running-best, swap

## The turn (five words)
**Three neighbours are always enough.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-19-maximum-score-of-a-node-sequence",
  "setting": "trophy-shelf",
  "kit": "shelf-rank",
  "settingLine": "Clubhouse trophy room: a three-slot shelf in size order with a bin below, a small pinned photo board behind.",
  "anchor": {
    "owner": null,
    "beacon": "shelf-rank",
    "performer": "link",
    "action": "One hand lifting the newcomer trophy into its graded slot, the other nudging the smallest over the shelf edge; two losers already in the bin.",
    "face": "Gatekeeper's appraisal — brows drawn down, chin tucked, lips pursed, eyes only on the watched top slot, weight on the back foot."
  },
  "support": [],
  "cast": [
    "link",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "on a stool at the shelf's end, sorting empty trophy boxes",
    "face": "Shock — O-mouth, round eyes, whole body twisted toward the trophy hanging above the bin, up on her toes."
  },
  "null_marker": null,
  "data": "Published five node scores [5,2,9,8,4] and six edges 0–1,1–2,2–3,0–2,1–3,2–4. The valid four-node sequence 0–1–2–3 scores 5+2+9+8=24.",
  "modifiers": [],
  "props": [
    {
      "id": "lashed-pair",
      "where": "the edge itself — two unlike trophies lashed with one short slack cord, standing on the shelf's end"
    }
  ],
  "turn": "Three neighbours are always enough.",
  "oddity": "The trophy he nudges over the edge never falls — it hangs above the bin and dims, the fourth-best that will never be wanted.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even door-side wash through a high clubhouse window, still air, short shadows under the shelf.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(E)"
  },
  "trap": "Enumerate every four-node path in the graph instead of extending each edge from its two ends.",
  "probe": {
    "room": "a clubhouse trophy room with a three-slot shelf and a bin below",
    "who": "a goggled boy lifting a newcomer into its slot while nudging the smallest out",
    "impossible": "the ejected trophy hanging in mid-air above the bin, dimming",
    "means": "keep each node's three best neighbours, then for every edge try one from each end, all four distinct."
  },
  "notes": "Keeping the best three neighbours per node is a bounded top-k re-ranking, so shelf-rank fires and anchors — the only anchor-grade rule; the graph nests as the small pinned board behind the shelf. Link cast for steady hands on the two-handed push-and-pop (Ben excluded, one hand always holds the donut). shelf-rank is a state beacon, so its face is never replaced and Tya carries the reaction as witness. Three characters."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`trophy-shelf`](../../../../assets/settings/trophy-shelf/prompt.md) — Trophy shelf
- Anchor beacon: [`shelf-rank`](../../../../assets/beacons/shelf-rank/prompt.md) performed by [LINK](../../../../memory-language/characters/link/link.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Prop: [`lashed-pair`](../../../../assets/props/lashed-pair/prompt.md) — a pair / tuple carried as one value
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_383 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Clubhouse trophy room: a three-slot shelf in size order with a bin below, a small pinned photo board behind.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:shelf-rank performed by LINK] a trophy shelf in visible size order, the watched extreme in the top slot, a bin below (or an output row beside it); one hand lifting a trophy into or off the shelf, the other nudging the next — One hand lifting the newcomer trophy into its graded slot, the other nudging the smallest over the shelf edge; two losers already in the bin.; Gatekeeper's appraisal — brows drawn down, chin tucked, lips pursed, eyes only on the watched top slot, weight on the back foot.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — on a stool at the shelf's end, sorting empty trophy boxes; Shock — O-mouth, round eyes, whole body twisted toward the trophy hanging above the bin, up on her toes.

[MODIFIERS] lashed-pair: the edge itself — two unlike trophies lashed with one short slack cord, standing on the shelf's end

[DATA] Published five node scores [5,2,9,8,4] and six edges 0–1,1–2,2–3,0–2,1–3,2–4. The valid four-node sequence 0–1–2–3 scores 5+2+9+8=24.

[ODDITY] The trophy he nudges over the edge never falls — it hangs above the bin and dims, the fourth-best that will never be wanted.

[TONE] steady craft, medium: Warm even door-side wash through a high clubhouse window, still air, short shadows under the shelf. Only TYA reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Enumerate every four-node path in the graph instead of extending each edge from its two ends.)
```

## Recall probe (§15)
1. **Which room?** a clubhouse trophy room with a three-slot shelf and a bin below
2. **Who is in it, doing what?** a goggled boy lifting a newcomer into its slot while nudging the smallest out
3. **What is impossible?** the ejected trophy hanging in mid-air above the bin, dimming
4. **What does it mean?** keep each node's three best neighbours, then for every edge try one from each end, all four distinct.

## Encoder notes
Keeping the best three neighbours per node is a bounded top-k re-ranking, so shelf-rank fires and anchors — the only anchor-grade rule; the graph nests as the small pinned board behind the shelf. Link cast for steady hands on the two-handed push-and-pop (Ben excluded, one hand always holds the donut). shelf-rank is a state beacon, so its face is never replaced and Tya carries the reaction as witness. Three characters.
