# Heap sort — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Medium · Arrays / Sorting · pattern: In-place max-heap sort · O(n log n)
> Folder: `problems/trophy-shelf/shelf-rank/heap-sort/` · legacy plate: `memory-scenes/problems/sorting/heap-sort.webp` (v1.x render — reference only, regenerate to this spec)

## The problem, in one breath
- **Ask:** Given an integer array nums, sort it in place into non-decreasing order with heap sort (build a max-heap, then repeatedly move its root to the end of the shrinking heap); the function returns nothing.
- **Idea:** Read the array as an in-place binary max-heap, build it by sifting parents down, then repeatedly swap the root to the tail and re-heapify the shrinking prefix.
- **Recipe:** heapify the array; swap the root with the unsorted tail; shrink; sift the new root down
- **Tags:** array, sorting, heap · **Shared code:** dequeue, enqueue, swap

## The turn (five words)
**largest leaves; new root sifts**

## Room spec (selected scene texture under grammar v2.14)
```json
{
  "id": "heap-sort",
  "setting": "trophy-shelf",
  "kit": "shelf-rank",
  "settingLine": "A deep walkable trophy cellar with one front-facing connected honey-oak sorting table: a straight six-slot rear input rail and a lower action rack whose five active heap slots form a 1–2–2 parent-child tree beside one attached fixed tail slot.",
  "anchor": {
    "owner": null,
    "beacon": "shelf-rank",
    "performer": "h",
    "action": "After heapifying [5,2,8,1,9,3] to [9,5,8,1,2,3], H drives 8 into the new root as the first extraction fixes 9 in the attached tail, leaving [8,5,3,1,2,9].",
    "face": "Gatekeeper’s appraisal: brows drawn, chin tucked, eyes on the new root 8, one hand driving its landing while the other braces the table."
  },
  "support": [],
  "cast": [
    "h",
    "ness",
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "The rear brass INPUT rail shows exactly [5,2,8,1,9,3]. The front brass ACTION tableau shows exactly [8,5,3,1,2,9] after the first extraction: active five-slot max heap in breadth-first order with root 8, children 5 and 3, grandchildren 1 and 2; the sixth attached tail slot holds fixed gold 9 behind a divider. Parent values exceed their children, but the active heap is not globally sorted. The intermediate built heap [9,5,8,1,2,3] and eventual final [1,2,3,5,8,9] belong in the explanation, not as extra visible rows. Ness and shorter Tya stand grounded behind the right side in the Sorting height order.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the first five ACTION sockets are the shrinking in-place max heap, joined on one continuous base to fixed tail 9; Ness is taller at screen-left and Tya shorter at screen-right"
    }
  ],
  "props": [],
  "turn": "largest leaves; new root sifts",
  "oddity": "A gold impact arc runs from H’s hand above input 8 into the ACTION root 8 and curls to the locked gold 9 tail, while the five-node heap shelf and tail remain one uninterrupted piece of the same array.",
  "tone": {
    "register": "steady craft",
    "intensity": "theatrical",
    "light": "warm hanging-lamp wash through the root-and-tail impact, with a clear near table, middle aisle, and receding far shelves",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": null,
  "probe": {
    "room": "the deep trophy cellar with one shared INPUT/ACTION table and an attached five-node heap plus tail",
    "who": "H presses the replacement root while grounded Ness and shorter Tya watch from behind the right side",
    "impossible": "the new root 8 and fixed tail 9 flare along one connected heap-and-array base",
    "means": "build a max heap in place; swap root 9 to the last slot, shrink the active heap, sift 3 down so 8 becomes root; repeat"
  },
  "notes": "The reviewed scene-texture painting is selected for this room. The image uses the in-place heap-sort specialization of trophy-shelf/shelf-rank rather than the generic push/pop cup ramp: five active parent-child sockets and one fixed tail socket share a single base, with no overflow bin or output bench. INPUT [5,2,8,1,9,3] and ACTION [8,5,3,1,2,9] are two time records of one array. The built heap [9,5,8,1,2,3] is explained but not pictured; only 9 is fixed after the first extraction. H is the single technique performer; Ness and Tya form the required grounded Sorting height cue, taller left to shorter right. Deep traversable aisle, warm amber Medium rug with two stripes, modest unlettered O(n log n) picture on the left interior wall of the 3D room, and no boarded trap door. The two textures are a splintered chip on the attached tail base below fixed 9 and a frayed cut in the rug's plain field, clear of both stripes. INPUT/ACTION brass plates distinguish the original and first-extraction states in the selected teaching image."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`trophy-shelf`](../../../../assets/settings/trophy-shelf/prompt.md) — Trophy shelf
- Anchor beacon: [`shelf-rank`](../../../../assets/beacons/shelf-rank/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Sorting height cue: [Ness](../../../../memory-language/characters/ness/ness.md) and [Tya](../../../../memory-language/characters/tya/tya.md), grounded and different heights
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)

## Render prompt — selected scene

```text
[STYLE] Warm cinematic 3D animation still, 16:9 at eye level from the doorway. Deep focus across the near table, walkable middle aisle, receding trophy shelves, and far wall. Image is a physical room, not an abstract diagram.

[SETTING] A connected honey-oak sorting table in a deep trophy cellar. Its rear straight INPUT rail and front ACTION heap rack belong to one table. The action rack has five active parent-child sockets in a 1–2–2 tree, plus one fixed tail socket attached at the right behind a divider. No overflow bin, separate result bench, or third numbered row.

[CAST:H] H stands behind the table facing us, tall and broad in his canonical navy detective shirt, gold star badge, dark hair, and brown boots. His hand drives the replacement 8 toward the action root; brows drawn in gatekeeper focus. A golden impact streak bends from the new root toward fixed tail 9.

[DATA] Rear INPUT row, exactly six blocks left to right: 5, 2, 8, 1, 9, 3. Front ACTION tableau, exactly six blocks: top root 8; next tier 5 and 3; bottom active tier 1 and 2; attached tail 9, gold and beyond one divider. Read the five active blocks in breadth-first array order 8,5,3,1,2, followed by fixed tail 9. Every digit appears once per time record and remains legible. The built heap [9,5,8,1,2,3] is an unpictured intermediate; the eventual sorted [1,2,3,5,8,9] is also unpictured.

[HEIGHT CUE] Canonical Ness and Tya stand grounded behind the right side, Ness taller at left and Tya clearly shorter at right, in their exact black detective and pink hoodie costumes. Their height order is distinct from H's action.

[ODDITY] The root 8 lands hard in the raised active heap as 9 locks into its attached tail socket. The tree rack and tail are visibly one continuous wooden array, and the five active values satisfy parent-at-least-child heap order.

[TONE] Steady craft at theatrical intensity: warm lamp light catches the gold impact and wood dust, with the deep cellar still legible.

[RUG] Medium amber flat rug with exactly two cream border stripes, underfoot and partly beneath the table.

[CLIMB] One modest unlettered framed staircase picture on the left wall: a long diagonal climb broken by short switchbacks, the reviewed O(n log n) shape. No formula or runtime text.

[TRAP] None. If a doorway is visible, it is plain and open, not boarded; there is no Destiny figure or wrong-turn recess.

[TEXT] The review plate uses only the user-requested brass INPUT and ACTION plates, the twelve data digits, and canonical costume text. No other words or symbols.

[TEXTURE] A splintered chip on the attached tail base directly below fixed gold 9; a frayed cut in the rug's plain inner field clear of both Medium stripes. Keep the heap and tail visibly connected and the stair picture on the interior wall of this 3D room.
```

## Recall probe (§15)
1. **Which room?** Deep trophy cellar with a two-state table and attached heap-and-tail rack.
2. **Who is in it?** H drives the replacement root; Ness and shorter Tya stand grounded behind the table.
3. **What is impossible?** New root 8 and fixed tail 9 flare on one continuous array base.
4. **What does it mean?** Heapify in place; swap the max root to the tail, shrink the heap, sift the replacement down, and repeat.

## Encoder notes
The first extraction is the pictured action. Its exact state is [8,5,3,1,2,9], with only 9 fixed. The active five values form a valid max heap, not a fully sorted prefix. The rear input and front action are time records of one array; neither is an auxiliary collection. This local review image is not the selected published room.
