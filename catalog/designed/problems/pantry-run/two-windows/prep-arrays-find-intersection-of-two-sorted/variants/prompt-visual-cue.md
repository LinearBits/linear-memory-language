# Sorted Intersection — second matching pair review cue

> **Published scene-texture painting:** [`room-audit-scene-texture-v1.png`](room-audit-scene-texture-v1.png) is the selected art for this room. Earlier candidate and prior-selection notes below describe the review state before publication.

Status: local review candidate for `room-audit-scene-texture-v1.png`. The earlier `[2,5]` cue described a different Learn example and is superseded for this room. The published hero is unchanged.

## Semantic contract

- Upper sorted row: **[1,2,2,4]**; lower sorted row: **[2,2,3]**; returned intersection with repeats: **[2,2]**.
- Skip upper 1. First equality is upper index 1/lower index 0; its 2 is already seated in the first output slot.
- Freeze at the second equality, upper index 2/lower index 1. Plain one-jar wooden frames enclose those second 2 jars. A copied 2 is in motion down the chute toward the next output slot; the first output 2 remains seated.
- Then compare upper 4 to lower 3, advance the lower pointer, and stop when that row ends. Time **O(n+m)**; auxiliary space **O(1)** excluding output.

## Image cue and room rules

Front-facing 3D cellar pantry with a foreground green Easy rug with exactly one cream stripe, middle shelves and shocked Tya, and a deep walkable aisle and far recess. Upper shelf labels **1, 2, 2, 4** and lower shelf labels **2, 2, 3**, in that order, singly printed and crisp. Two identical honey-pine glassless one-jar frames, unlit and untouched, align on the second 2 in each row. A plain right-side output trestle bench holds one seated 2 while another 2 is nearly placed into the second position. The surprising duplication is physical, not a diagram or overlay. Tya matches her character sheet: small, high dark ponytail, pink hoodie and T shirt, wide round shocked eyes, O-mouth, whole body turned toward the matching second 2s.

One human-height boarded door near the entry flank is ajar, with tiny Destiny peeking behind the leaf. Inside is one dim nested pair-testing clue for the **O(n*m)** wrong turn. A small unlettered, unarrowed stair picture on the far wall cues linear time. Warm high-window light and cool stone create near/middle/far depth. No shelf arrows, glowing frames, extra output values, additional traps, captions, or equations on the wall.

Two visible textures stay near this second match: a jagged wall crack beside the framed second-`2` jars, and a chipped output-bench edge beneath the arriving second `2`. The stair picture is on an interior wall of the 3D cellar.
