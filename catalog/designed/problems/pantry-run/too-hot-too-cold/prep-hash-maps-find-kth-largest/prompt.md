# Find Kth largest — memory room

> Medium · Hash Maps / Hash maps · pattern: Quickselect / partition · O(n) average
> Folder: `problems/pantry-run/too-hot-too-cold/prep-hash-maps-find-kth-largest/` · legacy plate: `memory-scenes/problems/hash-maps/find-kth-largest.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array a and an integer k, return the k-th largest element of a, counting duplicates separately (the k-th value when a is sorted in descending order).
- **Idea:** Partition around a pivot; keep searching only the side holding index n-k.
- **Recipe:** target=n-k; partition; move lo/hi toward p
- **Equation:** target = n - k
- **Tags:** hash-map · **Shared code:** dequeue, enqueue, window-slide, swap, binary-search-init

## The turn (five words)
**Discard a side, never revisit**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-hash-maps-find-kth-largest",
  "setting": "pantry-run",
  "kit": "too-hot-too-cold",
  "settingLine": "Long cellar pantry, the bin run on a plank counter between two sliding partitions, a stone pillar at the far end.",
  "anchor": {
    "owner": null,
    "beacon": "too-hot-too-cold",
    "performer": "ben",
    "action": "Ben partitions six values and points Tya to zero-based target index 4, where value 5 gives the second-largest result.",
    "face": "Too cold: leaning in, brows knotted, lips pursed, palm on the pivot bin, other hand pushing the low-side partition, weight off that side."
  },
  "support": [],
  "cast": [
    "ben",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "one pace in on the side wall, a jar lid in both hands, body twisted toward the sinking bins",
    "face": "Shock: O-mouth, round eyes, whole body twisted toward the sinking bins."
  },
  "null_marker": null,
  "data": "Input [3,2,1,5,6,4], k=2. The target zero-based index is n−k=4, whose value is 5; the ordered preview [1,2,3,4,5,6] confirms 5 is second largest.",
  "modifiers": [
    {
      "name": "partitioning",
      "where": "a real divider across the run at the pivot bin: smaller piles behind it, larger piles ahead"
    }
  ],
  "props": [],
  "turn": "Discard a side, never revisit",
  "oddity": "The partitioned bins settle around the highlighted target position 4 while the value 5 rises into that slot.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One pool of lamplight over the pivot bin, long shadows down the run, still dusty cellar air.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n) average (O(n²) worst)"
  },
  "trap": "Sort the whole array and read index n-k — the full sort the partition never needed.",
  "probe": {
    "room": "the cellar pantry with sliding partitions",
    "who": "a big kid leaning in with his palm on the pivot bin at the divider",
    "impossible": "the low-side bins sinking into the counter as the run shortens",
    "means": "partition around a pivot; if p < n-k go right else left; only one side ever again"
  },
  "notes": "Techniques: Lomuto partition (partitioning modifier) inside a lo/hi narrowing loop that discards the side that cannot hold index n-k — the binary-search-family discard, so too-hot-too-cold fires and anchors; shuffled-deck does not fire (pivot is a[hi], not random). Variant declared: the tested thing is the pivot's landed bin at the divider (the partition places it, not the arithmetic middle); the closed-off half is the beacon's read. Ben cast for the one-handed beacon and big-frame recoil; state face kept (state beacon never replaced), witness Tya takes the reaction. Swap temp not staged (hands busy). Quiet suspense, medium, single pool (deep-source named). Element count 6. Worked-example audit: Exact six-value input [3,2,1,5,6,4] and k=2 give target index 4 and answer 5. The sorted row is a rank preview, not a required full-sort implementation."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`too-hot-too-cold`](../../../../assets/beacons/too-hot-too-cold/prompt.md) performed by [BEN](../../../../memory-language/characters/ben/ben.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_389 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Long cellar pantry, the bin run on a plank counter between two sliding partitions, a stone pillar at the far end.

[CAST:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions.

[BEACON:too-hot-too-cold performed by BEN] a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; one bare hand on it — Ben partitions six values and points Tya to zero-based target index 4, where value 5 gives the second-largest result.; Too cold: leaning in, brows knotted, lips pursed, palm on the pivot bin, other hand pushing the low-side partition, weight off that side.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — one pace in on the side wall, a jar lid in both hands, body twisted toward the sinking bins; Shock: O-mouth, round eyes, whole body twisted toward the sinking bins.

[MODIFIERS] partitioning: a real divider across the run at the pivot bin: smaller piles behind it, larger piles ahead

[DATA] Input [3,2,1,5,6,4], k=2. The target zero-based index is n−k=4, whose value is 5; the ordered preview [1,2,3,4,5,6] confirms 5 is second largest.

[ODDITY] The partitioned bins settle around the highlighted target position 4 while the value 5 rises into that slot.

[TONE] quiet suspense, medium: One pool of lamplight over the pivot bin, long shadows down the run, still dusty cellar air. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Sort the whole array and read index n-k — the full sort the partition never needed.)
```

## Recall probe (§15)
1. **Which room?** the cellar pantry with sliding partitions
2. **Who is in it, doing what?** a big kid leaning in with his palm on the pivot bin at the divider
3. **What is impossible?** the low-side bins sinking into the counter as the run shortens
4. **What does it mean?** partition around a pivot; if p < n-k go right else left; only one side ever again

## Encoder notes
Techniques: Lomuto partition (partitioning modifier) inside a lo/hi narrowing loop that discards the side that cannot hold index n-k — the binary-search-family discard, so too-hot-too-cold fires and anchors; shuffled-deck does not fire (pivot is a[hi], not random). Variant declared: the tested thing is the pivot's landed bin at the divider (the partition places it, not the arithmetic middle); the closed-off half is the beacon's read. Ben cast for the one-handed beacon and big-frame recoil; state face kept (state beacon never replaced), witness Tya takes the reaction. Swap temp not staged (hands busy). Quiet suspense, medium, single pool (deep-source named). Element count 6. Worked-example audit: Exact six-value input [3,2,1,5,6,4] and k=2 give target index 4 and answer 5. The sorted row is a rank preview, not a required full-sort implementation.
