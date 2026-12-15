# Max sum of subarray size K — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Easy · Arrays · fixed-size sliding window · O(n)
> Canonical source: [rooms.json](../../../rooms.json), entry prep-arrays-max-sum-of-subarray-size-k
> Local review image: [room-audit-scene-texture-v1.png](variants/room-audit-scene-texture-v1.png). The existing published hero and visual cue are unchanged.

## Algorithm checkpoint

For input [2,1,5,1,3,2] and k=3, the four complete window sums are 8, 7, 9, and 6. The frame moves from [1,5,1] at indices 1..3 to [5,1,3] at indices 2..4. Its running sum changes by 7 - 1 + 3 = 9, the maximum. The six source bins never move or lose their data.

## Room

A long attic pantry recedes beneath sloped beams to a bright open passage. One low rail crosses the middle ground with exactly six equal-width pebble bins, labeled left to right 2, 1, 5, 1, 3, 2. One upright glassless honey-pine [sliding-window frame](../../../../assets/beacons/sliding-window/prompt.md) spans precisely the three bins 5, 1, 3. Its uprights stand on the bin rail, with the three bin fronts visible through the opening. [H](../../../../memory-language/characters/h/sheet.png) stands behind it with one hand flat on each upright, forward weight, a closed mouth, and his eyes on the entering right edge.

A spare tally pebble springs from the trailing 1 into a small exit bowl at the left. Three spare tally pebbles spring from the entering 3 to the riding sum cup, which shows 9. They are copies for the update, so every numbered source bin retains its contents. A small freestanding [high-water peg](../../../../assets/props/high-water-peg/prompt.md) beside the left rail rises to the new best without a numeral or wall chart. This physical exchange is the memorable action: drop the leaving value, add the entering value, keep the best complete window.

The Easy rug is neutral, with exactly one quiet border stripe, in the foreground. A broad continuous green moss-and-foliage route follows the open floor toward the far passage to show O(n), with no runtime writing or framed stair picture. At the near right flanking wall, a boarded door stands visibly ajar; [Destiny](../../../../memory-language/characters/destiny/sheet.png) peeks from behind its leaf. Redundant little three-bin counting trays in the dim recess show the wasteful re-sum trap. Keep foreground rug, middle action, and far passage distinct and walkable. Use no glazed architectural window, second frame, arrows, captions, or words; only the six bin numerals and the cup's 9 may be added to the image.

Scene texture under grammar v2.14: a visible jagged chip in the right wooden frame upright above entering `3`, and a frayed cut in the rug's plain field, clear of the one Easy stripe. The marks stay below the sliding sum exchange in salience, with every bin value and the cup's `9` legible. The attic remains a 3D scene.

## Recall

**Room:** deep sloped-roof pantry, six numbered bins, far lit passage. **Who:** H slides one three-bin frame with a hand on each upright. **Impossible action:** a one-pebble tally exits while a three-pebble tally enters and the riding cup becomes 9. **Meaning:** seed the first k=3 sum, then update each step by adding the entering value and subtracting the leaving value; keep the largest sum.
