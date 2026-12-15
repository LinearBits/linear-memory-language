# Merge Two Sorted Arrays — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Easy · Arrays · two-windows · O(n+m)
> Canonical room record: `catalog/designed/problems/rooms.json` → `prep-arrays-merge-two-sorted-arrays`

## Algorithm checkpoint

The input is `a=[1,2,3,_,_,_]` and `b=[2,5,6]`. Read from both right ends and write into `a` from its right end: copy 6 to `a[5]`, 5 to `a[4]`, then the original 3 to `a[3]`. The two read frames now face 2 and 2. Copy the lower 2 into `a[2]`; its lower source remains visible. The result is `[1,2,2,3,5,6]`.

The picture freezes that last write. It draws `a[2]` as a bare cubby while the copied 2 is in flight. This represents the overwrite instant; the algorithm does not need a separate clear operation. The old 3 is safe to overwrite because it is already at `a[3]`.

## Render prompt

A wide cinematic 3D memory room, viewed from in front of a deep linen cupboard. Foreground: an understated neutral Easy rug with exactly one border stripe. Middle distance: a six-cubby upper rail above a three-cubby lower rail. Far distance: a bright passage visible past the shelves. A broad continuous moss-and-foliage floor route leads from the rug through the aisle to the passage, giving the linear `O(n+m)` climb a physical shape. No runtime text, complexity picture, chart, or explanatory panel on the wall.

The upper rail reads `1, 2, [bare third cubby], 3, 5, 6` at this frozen overwrite instant. The lower source rail reads `2, 5, 6`. Every numeral is legible and each value occupies one cubby. A luminous blue copy of the lower 2 flies into upper cubby three; the original lower 2 remains in place. When it lands, the upper rail reads `1, 2, 2, 3, 5, 6`. Two matching, glassless, honey-pine one-slot frames stand untouched, one on each rail, around the two remaining read values of 2. The finished upper suffix `3,5,6` stays fixed to the right. No third output rail.

Bruno, the large bald bearded man in the black `UNO` shirt, stands beside the rails, his body three-quarter toward the viewer, with folded towels across his forearms. His protective frown and gaze follow the flying 2; his hands do not touch the frames. A near flanking boarded door is ajar, with Destiny peeking from behind its leaf. In its recess, a cramped third shelf and jammed front-first towels embody the wrong attempt to merge from the front or use extra storage. Golden light comes from the far passage. Show foreground, middle action, and far depth sharply; keep the two source rows and flying copy the visual focus. Avoid an architectural glass window, extra numbers, duplicate flying/destination 2, or decorative text.

Scene texture: a small dark recessed pit with a complete wooden rim lies only on the floor of the known empty upper third cubby; enough empty interior stays visible for the overwrite instant to read. A jagged chip splits the upper shelf's front wood below the already moved `3` at slot four. Both details read at room scale without touching values, frames, the flying `2`, or the Easy stripe. The linen cupboard remains a 3D room.

## Recall

Which value moves, and why is the overwrite safe? The lower 2 is copied to `a[2]` after 6, 5, and the original 3 were written at the right; the original 3 is already at `a[3]`. Continue filling from the back, choosing the larger of the two read tails at each step.
