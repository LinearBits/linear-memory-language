# Move All Zeros to End — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Easy · Arrays · long-arms · O(n)
> Canonical room record: `catalog/designed/problems/rooms.json` → `prep-arrays-move-all-zeros-to-end`
> Selected source: `variants/room-extended.png`

## Algorithm checkpoint

Input: `[0,1,0,3,12]`. Output after the in-place operation: `[1,3,12,0,0]`. Scan once with read index `i` and trailing write index `w`. Whenever `nums[i] != 0`, copy it to `nums[w]` and advance `w`; after the scan, fill indices `w` through the end with zeros. The nonzero order `1,3,12` is preserved.

The illustration freezes the write of `3` to position two, after `1` has already been copied to position one. The row of five engraved numerals `0,1,0,3,12` on the SAME table preserves the original input. Above it, the active row shows `1, [bare overwrite instant], 0, 3, 12`. A copy of the source `3` flies left from the fourth cubby into the second. The original `3` remains in its source cubby. In a literal array, the second slot holds a stale `1` until it is overwritten; the bare cubby is visual shorthand, not an extra algorithm step. Next `12` goes into the third slot, then the last two slots become zero.

## Render prompt

Wide cinematic 3D Memory Room still, eye level, deep focus. A walkable whitewashed pantry has receding shelves and a bright open far passage; no architectural window frame. Across the middle distance stands ONE waist-high honey-pine table with EXACTLY FIVE cubbies in a single straight rail. Small engraved numerals on its front edge read exactly `0 1 0 3 12`, preserving the original input without a second array. Above them, the active jars read `1`, bare second cubby, `0`, `3`, `12`. Each present jar has a clear numeral tag. Nonzero jars may hold uncountable fine sand; the `0` jar is present, transparent, and completely empty. The airborne copy of jar `3` flies LEFT into the bare second cubby while its source `3` stays in the fourth; the `0` jar remains still. No other motion or extra cubbies.

Tya stands behind the rail, smaller chibi body in her pink hoodie and `T` shirt, high dark ponytail. ONLY her two pink-sleeved arms are impossibly long, at least three times ordinary length, straight and horizontal at shoulder height, elbows locked. Her flat left palm marks write cubby two; flat right palm marks read cubby four. Her raised brows, pressed lips, and gaze follow the copied `3`. Dex, the purple-haired boy with round glasses and rune coat, stands to one side holding a single ladle, normal arms drawn in, shoulders raised and eyes wide at the flying copy. No third worker.

One neutral woven Easy rug in the near foreground has exactly ONE visible border stripe. `O(n)` is a broad continuous green moss-and-foliage floor route through the room to the far passage, never writing or a picture on a wall. At the near flank, a small boarded door stands ajar; Destiny peeks from behind its leaf. A cramped duplicate five-bin shelf in the dim recess embodies the wrong extra-array solution, and remains peripheral. Warm light from the far passage. Preserve foreground, middle action, and far destination. No wall signs, runtime staircase, green difficulty rug, output shelf, detached hands, extra arms, extra jars, or prose labels. The only text in the image is the permitted example numerals and Tya's costume `T`.

Scene texture: a jagged splintered crack in the table's front wooden rail below the bare second write cubby, and a frayed cut in the rug's plain field away from its Easy stripe. The second cubby is only a visual overwrite instant, so it gets no dark recess or black hole. The marks leave the original input engraving, airborne copy `3`, and all present jars clear in the 3D pantry.

## Recall

What moves first, and why are zeros at the end? Read every input position, write only nonzeros to the next front slot in their original order, then fill the unwritten tail with zero. Here `3` copies from read position four into write position two, followed by `12` into position three.
