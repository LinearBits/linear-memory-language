# Heap operations — memory room

> Medium · Heaps / Operations · pattern: Binary min-heap · O(log n) per insert/extract
> Folder: `problems/trophy-shelf/shelf-rank/heap-operations/` · legacy plate: `memory-scenes/problems/heaps/heap-operations.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a script of insert(value) and extract operations on an initially empty binary min-heap, return the values returned by the extract operations in order, where each extract removes and returns the current minimum; extract is only called on a non-empty heap.
- **Idea:** The array parent-child rule localizes every repair to one ancestor path when sifting up or down.
- **Recipe:** append then sift up on insert; replace the root with the tail then sift down on extract
- **Tags:** heap, tree, priority-queue · **Shared code:** guard-empty, dequeue, sort-call, running-best, swap

## The turn (five words)
**Repair one ancestor path only.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "heap-operations",
  "setting": "trophy-shelf",
  "kit": "shelf-rank",
  "settingLine": "Sports-club prize room: one tall trophy shelf of size-graded slots above a floor bin, brass rail beneath.",
  "anchor": {
    "owner": null,
    "beacon": "shelf-rank",
    "performer": "tya",
    "action": "Tya points to the root 1 and its two child trophies 3,8 while Ben watches the extracted order 1 then 3.",
    "face": "Gatekeeper's appraisal — brows drawn down, chin tucked, lips pursed, eyes only on the watched top slot, weight on the back foot."
  },
  "support": [],
  "cast": [
    "tya",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "on a stool at the shelf's end, an empty prize box held forgotten in both hands",
    "face": "Caught thinking — brows up, finger to chin, glasses slid down, head and shoulders tipped toward the rippling column"
  },
  "null_marker": null,
  "data": "Insert order [5,3,8,1,4] makes a min-heap with root 1, children 3 and 8, and grandchildren 5 and 4 below 3. Extracting twice returns [1,3] and leaves heap level order [4,5,8].",
  "modifiers": [],
  "props": [
    {
      "id": "under-arm-temp",
      "where": "the small trophy held under Tya’s arm while she points to the watched root"
    }
  ],
  "turn": "Repair one ancestor path only.",
  "oddity": "The smallest root trophies 1 and then 3 float from the shelf into a separate two-slot extraction panel while the remaining heap settles at [4,5,8].",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Bright even wash from beside the doorway, prize-room dust kicked up, short hard shelf shadows",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(log n) per insert or extract"
  },
  "trap": "Re-sort the whole shelf after every insert — only the one ancestor path was ever out of order.",
  "probe": {
    "room": "the sports-club prize room with its size-graded trophy shelf",
    "who": "Tya pointing to a valid five-trophy min-heap while Ben watches the extracted order",
    "impossible": "the two smallest roots floating to the extraction panel in order",
    "means": "append then sift up; on extract move the tail to the root and sift down — only one ancestor path moves"
  },
  "notes": "Worked-example audit: Exact first Learn script inserts 5,3,8,1,4 and extracts twice. Min-heap after inserts is [1,3,8,5,4], extracted order [1,3], remaining heap [4,5,8]. The old shelf showed unrelated trophy placement."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`trophy-shelf`](../../../../assets/settings/trophy-shelf/prompt.md) — Trophy shelf
- Anchor beacon: [`shelf-rank`](../../../../assets/beacons/shelf-rank/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Prop: [`under-arm-temp`](../../../../assets/props/under-arm-temp/prompt.md) — the temp variable of an in-place swap
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_381 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Sports-club prize room: one tall trophy shelf of size-graded slots above a floor bin, brass rail beneath.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:shelf-rank performed by TYA] a trophy shelf in visible size order, the watched extreme in the top slot, a bin below (or an output row beside it); one hand lifting a trophy into or off the shelf, the other nudging the next — Tya points to the root 1 and its two child trophies 3,8 while Ben watches the extracted order 1 then 3.; Gatekeeper's appraisal — brows drawn down, chin tucked, lips pursed, eyes only on the watched top slot, weight on the back foot.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — on a stool at the shelf's end, an empty prize box held forgotten in both hands; Caught thinking — brows up, finger to chin, glasses slid down, head and shoulders tipped toward the rippling column

[MODIFIERS] under-arm-temp: the small trophy held under Tya’s arm while she points to the watched root

[DATA] Insert order [5,3,8,1,4] makes a min-heap with root 1, children 3 and 8, and grandchildren 5 and 4 below 3. Extracting twice returns [1,3] and leaves heap level order [4,5,8].

[ODDITY] The smallest root trophies 1 and then 3 float from the shelf into a separate two-slot extraction panel while the remaining heap settles at [4,5,8].

[TONE] comic chaos, theatrical: Bright even wash from beside the doorway, prize-room dust kicked up, short hard shelf shadows. Only LEO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Re-sort the whole shelf after every insert — only the one ancestor path was ever out of order.)
```

## Recall probe (§15)
1. **Which room?** the sports-club prize room with its size-graded trophy shelf
2. **Who is in it, doing what?** Tya pointing to a valid five-trophy min-heap while Ben watches the extracted order
3. **What is impossible?** the two smallest roots floating to the extraction panel in order
4. **What does it mean?** append then sift up; on extract move the tail to the root and sift down — only one ancestor path moves

## Encoder notes
Worked-example audit: Exact first Learn script inserts 5,3,8,1,4 and extracts twice. Min-heap after inserts is [1,3,8,5,4], extracted order [1,3], remaining heap [4,5,8]. The old shelf showed unrelated trophy placement.
