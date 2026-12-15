# Max rectangle in histogram — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Hard · Arrays · monotonic increasing stack · O(n)
> Canonical source: [`rooms.json`](../../../rooms.json) entry `prep-arrays-max-rectangle-in-histogram`

## The room

A long bakery pantry has a walkable aisle toward a glowing far oven. Across the middle ground, one low counter has exactly six equal-width histogram slots labeled left to right **2, 1, 5, 6, 2, 3**. The second `2` at index 4 is the arriving short bar. The `6` column cracks away first, then the `5` yields; one hefty plaster rectangle settles across precisely the `5` and `6` slots at height 5 and width 2. Its capstone carries only **5 × 2 = 10**.

The separate human height cue uses [shorter-arrival](../../../../assets/beacons/shorter-arrival/prompt.md): tall [H](../../../../memory-language/characters/h/sheet.png) at left, medium [Ness](../../../../memory-language/characters/ness/sheet.png) beside him, and short [Dex](../../../../memory-language/characters/dex/sheet.png) entering at the right exposed end. H and Ness yield a half-step sideways with lowered hands and resigned faces; Dex remains grounded with one advancing foot, raised brows, and a closed mouth. [Link](../../../../memory-language/characters/link/sheet.png) flinches by the right workbench. The six numbered slots, rather than the symbolic people lineup, preserve the input order.

At the near left flank, a boarded door stands **ajar**. [Destiny](../../../../memory-language/characters/destiny/sheet.png) peeks from behind its leaf. Redundant rulers measuring left and right plus doubled-back footprints in the recess are the quadratic wrong turn. A neutral rug with exactly **three** quiet border stripes lies in the foreground. A **broad continuous green moss-and-foliage route** runs along the open floor toward the oven to embody `O(n)`; there is no runtime writing or wall chart. Keep the foreground rug, middle action, and far oven distinct in depth. The room contains no explanatory panels or words; the six values and the arithmetic on the physical slab are the only added marks.

Two bold scene textures stay below the central plaster action: a splintered chip in the wooden histogram base directly under the arriving fifth-slot `2`, and a frayed cut in the rug's plain left field, clear of all three Hard stripes. They leave the six digits and `5 × 2 = 10` capstone intact. The bakery stays a traversable 3D room; any future artist picture belongs on an interior wall, never across the whole scene.

## Exact algorithm checkpoint

At arrival `i = 4`, the increasing index stack is `[1, 2, 3]`, representing heights `[1, 5, 6]`. Pop index `3`: height `6`, left boundary index `2`, width `4 - 2 - 1 = 1`, area `6`. Pop index `2`: height `5`, left boundary index `1`, width `4 - 1 - 1 = 2`, area `10`. Index `1` remains because its height is `1`; push index `4`. The final height `3` is retained visibly as input context, not the active arrival. A trailing sentinel is unnecessary in the image.

## Recall

**Room:** the deep bakery pantry with six numbered bars and a far oven. **Action:** short Dex arrives, taller H and Ness yield, and the middle two columns fracture. **Impossible object:** the `5 × 2 = 10` plaster capstone landing across two slots. **Meaning:** a shorter height pops taller bars from an increasing stack; each popped bar receives its right boundary, its width, and a candidate area.
