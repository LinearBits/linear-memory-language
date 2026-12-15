# Jump Game — running reach review cue

> **Published scene-texture painting:** [`room-audit-scene-texture-v1.png`](room-audit-scene-texture-v1.png) is the selected art for this room. Earlier candidate and prior-selection notes below describe the review state before publication.

Status: local review candidate for `room-audit-scene-texture-v1.png`. This supersedes the five-locker grab scene in the old `greedy-grab` folder; published art is separate.

## Exact state

- Input locker fronts: **[2,3,1,1,4]**, left to right, all numerals visible. First processed locker and second current locker are open but still full; the three ahead are closed.
- Freeze at current index **1**. Index 0 gave reach **2**. The current value **3** yields candidate `1+3=4`, so new reach is **4**, exactly the final index. The answer is **true** here; do not depict reach beyond the final index at this instant.
- A physical measuring rope from the second locker spans three locker spaces and stops at the fifth. A separate, untouched single peg on the plain post beside the last locker rises to the new reach. No rope or hand attaches to the peg; no data item is removed or held.
- `i <= reach` guards the scan; `reach = max(reach, i + nums[i])` is the whole solution. Time **O(n)**, auxiliary space **O(1)**.

## Room rules

Keep Ben's navy hoodie, badge, broad frame and pink donut in one hand; his free hand rests on the current locker and his eyes follow the rope tip. Ness keeps her long dark curls, black jacket and gold badge, with a clear doubting lean; her hand rests below the peg, not on it. The Medium rug is amber with exactly two cream stripes. A small unlettered stair picture on the far wall cues linear time. One ajar boarded wall door at the near flank contains tiny Destiny and branching-path exhaustive DFS in its dim recess; there is no floor hatch. Preserve near rug, middle action and far hall as a deep walkable route. No arrows, glow, gap, extra locker, obscured input numeral or second wrong turn.

The texture candidate makes the reach post visibly splintered below the high peg and cuts the rug's plain field near the second locker, clear of both stripes. The stair picture is on an interior wall of this 3D locker room.
