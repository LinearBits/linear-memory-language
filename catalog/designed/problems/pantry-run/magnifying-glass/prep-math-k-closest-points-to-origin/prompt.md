# K Closest Points to Origin — memory room

> Easy · Math / Math · pattern: Sort · O(n log n)
> Folder: `problems/pantry-run/magnifying-glass/prep-math-k-closest-points-to-origin/` · legacy plate: `memory-scenes/problems/math/k-closest-points.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array of points [x, y] and an integer k (1 ≤ k ≤ n), return the k points closest to the origin (0, 0) by Euclidean distance, in any order; the input guarantees that this set is unique.
- **Idea:** Order points by squared Euclidean distance and return the k nearest to the origin.
- **Recipe:** sort points by squared distance x²+y² and return the first k; no square roots are needed
- **Tags:** math, sorting · **Shared code:** guard-empty, sort-call, window-slide, swap, binary-search-init

## The turn (five words)
**Order by distance, keep k.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-k-closest-points-to-origin",
  "setting": "pantry-run",
  "kit": "magnifying-glass",
  "settingLine": "A cartographer's workshop holds two squared-distance cards and one k-closest answer board.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "prof-quest",
    "action": "Quest circles the (-2,2) card through a magnifier because its squared distance is 8 rather than 10.",
    "face": "Detail fascination: leaning in past comfort, head craned over the lens, lids wide, mouth slightly open, brush paused, weight forward."
  },
  "support": [],
  "cast": [
    "prof-quest",
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "mid-depth beside the run, both hands off the bins, body turned to the cards sliding toward the floor-mark",
    "face": "Craft wince: brows knotted, one eye pinched shut, mouth pulled to one side, shoulders hunched, head turned to the sliding cards"
  },
  "null_marker": null,
  "data": "The board reads k=1, (1,3) d²=10, (-2,2) d²=8, closest=(-2,2).",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the point-cards already graded smallest-nearest along the run, handed over in order — no one performing the sort"
    },
    {
      "name": "partitioning",
      "where": "a plain divider standing in the run between the kept nearest cards and the rest"
    }
  ],
  "props": [],
  "turn": "Order by distance, keep k.",
  "oddity": "Under the lens the nearest card's two lashed chips orbit each other, and the brass floor-mark drags the whole run sliding toward it.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden late wash raking from beside the doorway over the graded run, dust motes above the divider.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": "Taking a square root for every distance — the ordering is identical on the squared value, and the root costs a pass of precision for nothing.",
  "probe": {
    "room": "the cartographer's workshop with two candidate point cards",
    "who": "a white-haired explorer with a magnifying glass over the divider",
    "impossible": "a magnifier selecting the lower squared distance without taking a square root",
    "means": "sort the points by squared distance to the origin and slice the first k"
  },
  "notes": "Published Example 1 uses points (1,3),(-2,2), k=1 and returns (-2,2). The old scene showed unrelated point cards."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_384 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A cartographer's workshop holds two squared-distance cards and one k-closest answer board.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by PROF. QUEST] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Quest circles the (-2,2) card through a magnifier because its squared distance is 8 rather than 10.; Detail fascination: leaning in past comfort, head craned over the lens, lids wide, mouth slightly open, brush paused, weight forward.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — mid-depth beside the run, both hands off the bins, body turned to the cards sliding toward the floor-mark; Craft wince: brows knotted, one eye pinched shut, mouth pulled to one side, shoulders hunched, head turned to the sliding cards

[MODIFIERS] sorting: the point-cards already graded smallest-nearest along the run, handed over in order — no one performing the sort · partitioning: a plain divider standing in the run between the kept nearest cards and the rest

[DATA] The board reads k=1, (1,3) d²=10, (-2,2) d²=8, closest=(-2,2).

[ODDITY] Under the lens the nearest card's two lashed chips orbit each other, and the brass floor-mark drags the whole run sliding toward it.

[TONE] warm triumph, medium: Golden late wash raking from beside the doorway over the graded run, dust motes above the divider. Only LINK reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Taking a square root for every distance — the ordering is identical on the squared value, and the root costs a pass of precision for nothing.)
```

## Recall probe (§15)
1. **Which room?** the cartographer's workshop with two candidate point cards
2. **Who is in it, doing what?** a white-haired explorer with a magnifying glass over the divider
3. **What is impossible?** a magnifier selecting the lower squared distance without taking a square root
4. **What does it mean?** sort the points by squared distance to the origin and slice the first k

## Encoder notes
Published Example 1 uses points (1,3),(-2,2), k=1 and returns (-2,2). The old scene showed unrelated point cards.
