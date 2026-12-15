# Level order — memory room

> Medium · Trees / Trees · pattern: BFS levels · O(n)
> Folder: `problems/stairwell-landing/gigabyte/prep-trees-level-order/` · legacy plate: `memory-scenes/problems/trees/prep-trees-level-order.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, return its level-order traversal: a list of levels from top to bottom, each holding that level's node values from left to right. An empty tree has no levels (the reference returns null).
- **Idea:** Queue processed in level-size snapshots.
- **Recipe:** sz=len(q); pop sz nodes, push their children
- **Tags:** tree, bfs · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**one whole level per snapshot**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-level-order",
  "setting": "stairwell-landing",
  "kit": "gigabyte",
  "settingLine": "Whitewashed stairwell with a five-node tree board, three glowing level rings, and BFS result rows.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "Gigabyte sends rings across levels 0,1,2 while the result board records [3], [9,20], [15,7].",
    "face": "Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "bruno",
      "doing": "Standing full height on the landing below, boot on its first step, palm flat on that landing's rail, a flight above his head and one below his feet",
      "face": "Measuring stillness — full height, chin lifted, palm flat on the rail, gaze running up the well, weight even."
    }
  ],
  "cast": [
    "bruno",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "One pace inside on the side wall at the plate's near edge, a loose numeral tile held in both hands",
    "face": "Shock — O-mouth, round eyes, whole body twisted toward the brass hoop clamped round the landing."
  },
  "null_marker": null,
  "data": "Tree [3,9,20,null,null,15,7]; level-order result [[3],[9,20],[15,7]].",
  "modifiers": [],
  "props": [],
  "turn": "one whole level per snapshot",
  "oddity": "The ring Gigabyte just raised has hardened into a brass hoop around exactly this landing's nodes and will not widen until the last leaves.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even wash from the doorway behind the viewer, spilling down the well, dust hanging still in the air.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Drain the queue in one flat pass — without capturing the level size first, the rows fuse into a single list.",
  "probe": {
    "room": "stairwell with root 3, children 9 and 20, and 20 children 15 and 7",
    "who": "a teal lizard just landed, one ripple ring lifting a whole row of treads",
    "impossible": "each glowing ring covering precisely one full tree level",
    "means": "queue the root; each round take exactly the current level's count of nodes, then push their children"
  },
  "notes": "Both views show exact published five-node tree and three BFS rows. Zero-based level labels 0,1,2 correspond to three output rows."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_315 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Whitewashed stairwell with a five-node tree board, three glowing level rings, and BFS result rows.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — Gigabyte sends rings across levels 0,1,2 while the result board records [3], [9,20], [15,7].; Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — One pace inside on the side wall at the plate's near edge, a loose numeral tile held in both hands; Shock — O-mouth, round eyes, whole body twisted toward the brass hoop clamped round the landing.

[DATA] Tree [3,9,20,null,null,15,7]; level-order result [[3],[9,20],[15,7]].

[ODDITY] The ring Gigabyte just raised has hardened into a brass hoop around exactly this landing's nodes and will not widen until the last leaves.

[TONE] steady craft, medium: Warm even wash from the doorway behind the viewer, spilling down the well, dust hanging still in the air. Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Drain the queue in one flat pass — without capturing the level size first, the rows fuse into a single list.)
```

## Recall probe (§15)
1. **Which room?** stairwell with root 3, children 9 and 20, and 20 children 15 and 7
2. **Who is in it, doing what?** a teal lizard just landed, one ripple ring lifting a whole row of treads
3. **What is impossible?** each glowing ring covering precisely one full tree level
4. **What does it mean?** queue the root; each round take exactly the current level's count of nodes, then push their children

## Encoder notes
Both views show exact published five-node tree and three BFS rows. Zero-based level labels 0,1,2 correspond to three output rows.
