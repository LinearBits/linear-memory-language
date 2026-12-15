# Jump Game — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Medium · Arrays / Arrays · pattern: Greedy reach · O(n) time, O(1) space
> Folder: `problems/pantry-run/high-water-peg/prep-arrays-jump-game/`

## The problem, in one breath

- **Ask:** Each `nums[i]` is a maximum jump length. Starting at index 0, can we reach the last index?
- **Idea:** Scan reachable positions and retain only the farthest index seen so far.
- **Recipe:** While `i <= reach`, set `reach = max(reach, i + nums[i])`; success once `reach` covers the last index.

## The turn

**reach only ever stretches forward**

## Room spec (selected scene texture under grammar v2.14)
```json
{
  "id": "prep-arrays-jump-game",
  "setting": "pantry-run",
  "kit": "high-water-peg",
  "settingLine": "A deep gym locker pantry: five narrow lockers run along one wall from the entry toward a light hallway, with a plain reach post beside the last locker.",
  "anchor": {
    "owner": null,
    "beacon": null,
    "performer": "ben",
    "action": "Ben scans the second locker of [2,3,1,1,4]. Its jump length 3 extends a measuring rope from index 1 exactly to final index 4; the handless reach peg rises from prior reach 2 to reach 4, proving the last locker is reachable.",
    "face": "Confident forward scan: brows raised, open grin, eyes on the rope tip at the last locker, weight toward the next position; one hand rests on the current locker and the other holds his pink donut."
  },
  "support": [],
  "cast": [
    "ben",
    "ness"
  ],
  "witness": {
    "human": "ness",
    "doing": "Ness stands beside the last lockers, one hand on the plain side of the post well below its peg, watching the rope reach the final locker.",
    "face": "doubting lean: chin tucked, one eye narrowed, mouth pulled to one side, weight on the far hip, head turned toward the rising peg"
  },
  "null_marker": null,
  "data": "Five fixed locker fronts read [2,3,1,1,4] left to right. At index 0, reach becomes 2. At current index 1, candidate reach is 1+3=4, so reach=max(2,4)=4: exactly the last index, and the answer is true. First processed locker and current second locker stay open and full; the three ahead remain shut.",
  "modifiers": [
    {
      "name": "running-best",
      "where": "one forward scan tracks reach=max(reach,i+nums[i]); the scan may continue only while i<=reach, and this running maximum is the whole solution"
    }
  ],
  "props": [
    {
      "id": "high-water-peg",
      "where": "one walnut peg in the pale-oak post beside the final locker at reach 4, no numeral, cord or hand attached; it has risen from prior reach 2"
    },
    {
      "id": "open-lids-behind",
      "where": "first processed locker and current second locker open and still full; three future locker doors shut; one boundary at Ben's hip"
    }
  ],
  "turn": "reach only ever stretches forward",
  "oddity": "The measuring rope unspools itself from the full current locker across three locker spaces to the final locker; the separate handless peg rises with that same reach update, never down.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden late-afternoon light crosses the amber foreground rug and middle locker run; the far hall recedes in soft focus, while the single doorway recess stays dim.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "One human-height boarded wall door ajar near the entry, tiny Destiny behind its leaf and a dim maze of branching jump paths inside: exhaustive DFS revisits many paths instead of maintaining one farthest-reach value. No floor hatch.",
  "probe": {
    "room": "the deep gym locker pantry with five numbered lockers, a reach post and an amber two-stripe rug",
    "who": "Ben at the second locker with his pink donut, hand on the current door; Ness doubts the rising peg by the far end",
    "impossible": "the current locker's measuring rope unspools itself across three spaces to the last locker while the separate untouched reach peg rises",
    "means": "scan only while i<=reach, update reach=max(reach,i+nums[i]); here reach goes 0→2 at index 0, then 2→4 at index 1, exactly covering final index 4, so true"
  },
  "notes": "The running-best modifier anchors because it is the whole solution: zero owner or beacon, performed by Ben, with high-water-peg as its physical kit. This is a single forward scan, not greedy-grab: nothing is removed, no gap is left, and no item is held as data. Freeze at index 1 before the reference loop continues: prior reach 2, candidate 1+3=4, new reach 4; reaching the final index already proves true. Later values remain visible but need not be processed to establish the answer. One physical rope spans from the second to the fifth locker and ends there; the peg stands separately on a wall post beside the last locker, no cord, numeral or hand on it. First locker processed and second current are open and full, three ahead shut. Ben keeps one hand on the locker and a pink donut in the other; Ness reacts with a doubting lean and does not touch the peg. Two visible textures tie the start to the farthest reach: a splintered crack in the pale-oak reach post below the high peg and a frayed cut in the plain rug field near the second locker, clear of both Medium stripes. A small unlettered stair picture hangs on an interior wall of the 3D room and cues O(n) time; auxiliary space is O(1). One ajar boarded wall door holds Destiny and the exhaustive-DFS trap. Near rug, middle scan, far hall establish walkable depth. The reviewed scene-texture painting is selected for this room."
}
```

## Assets this room uses

- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — gym locker wall variant.
- Anchor: running-best modifier, performed by [BEN](../../../../memory-language/characters/ben/ben.md), physically carried by [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md).
- Witness: [NESS](../../../../memory-language/characters/ness/ness.md).
- Processed-prefix prop: [`open-lids-behind`](../../../../assets/props/open-lids-behind/prompt.md) — open and still-full lockers behind the working boundary.
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — Medium amber with two cream stripes.
- Wall picture: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — unlettered steps for O(n).
- Wrong-turn doorway: [`trap-door`](../../../../assets/channels/trap-door/prompt.md) with [DESTINY](../../../../memory-language/characters/destiny/destiny.md).

## Render prompt — selected scene

A front-facing cinematic 3D gym locker pantry with a continuous walkable near/middle/far route. The foreground holds one amber Medium rug with exactly two cream border stripes. A single row of five navy lockers and Ben and Ness occupy the middle; a sunlit hallway recedes past the far end. Warm late-afternoon light comes from that hall. A small visible framed picture of plain ascending steps hangs on the far wall for O(n), without text or arrows.

The five fixed lower locker plates read **2, 3, 1, 1, 4** left to right, all legible. The first locker is processed, open and still full of its rope coil. The second is current, open and still full, with Ben beside it. The last three lockers remain shut, labels visible. Ben's hip is at the one open/closed boundary. There is no missing locker item or greedy gap. Ben has his canonical broad navy-hoodie frame and pink frosted donut in one hand; his free hand rests on the current locker. His confident eyes follow the far end. Ness has long dark curls, a black jacket and gold badge; she leans doubtfully beside the far end with one eye narrowed and a lopsided mouth, her hand below the peg and never on it.

Freeze after index 1: index 0 established reach 2; current value 3 gives **1+3=4**, so the farthest reach becomes **4**, exactly the last index. A single physical measuring rope unspools from the still-full second locker across three locker spaces and ends on the fifth locker. At the light end, a plain pale-oak post carries exactly one walnut peg high in its slot for reach 4. The peg slides up by itself with the rope's arrival, without a hand, cord, number, light beam, or arrow. This is one linked physical event. It proves **true** already even though the reference implementation may continue its loop.

At the near entry flank, one human-height boarded wall door stands ajar. Tiny red-haired, horned Destiny peeks behind the leaf; inside its dim recess miniature branching jump paths suggest exhaustive DFS. Keep this secondary and keep the floor continuous, with no hatch. No other trap, extra character, overlay, object gap, or printed runtime equation.

Texture: a jagged splinter in the pale-oak reach post below its high peg at the last locker, and a frayed cut in the rug's plain field near the second locker. Both read at room scale without touching the rope, peg, values, feet, or two Medium stripes. The stair picture hangs on an interior wall; the room stays 3D.

## Recall probe

What does the rope touching the last locker mean? From the second locker, index **1** plus jump length **3** reaches index **4**. The running best changes from **2** to **4**, which covers the last index, so the answer is **true**. Visit an index only when `i <= reach`; at each reachable index update `reach = max(reach, i + nums[i])`. One pass takes **O(n)** time and **O(1)** auxiliary space.

## Encoder notes

The local review plate is `variants/room-audit-scene-texture-v1.png`. The source reference loop scans further after reach first covers the end, but the answer is already proven at index 1. The old `greedy-grab` directory is a historical prompt: grabbing and leaving a gap misstates this algorithm, and the greedy-grab canon forbids a high-water peg. This room uses a modifier anchor because its running-best update is the whole solution.
