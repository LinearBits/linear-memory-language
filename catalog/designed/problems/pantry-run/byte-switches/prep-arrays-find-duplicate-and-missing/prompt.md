# Find duplicate and missing — memory room

> **Canonical Deep Recall v1 spec:** [`arrays-find-duplicate-and-missing-depth-v3-2026-10-27.md`](../../../../../docs/memory-room-specs/arrays-find-duplicate-and-missing-depth-v3-2026-10-27.md) · **Reference plate:** `assets/memory-scene-previews/arrays-find-duplicate-and-missing-depth-v7-2026-10-28.png` (`publication_state: test` pending updated minimal-text plate review).
> Easy · Arrays · pattern: Bit manipulation (XOR split) · O(n) time · O(1) space

## The problem, in one breath
- **Ask:** Given `nums` of length `n` expected to contain `1..n` with one duplicate and one missing value, return `(duplicate, missing)`.
- **Idea:** XOR `1..n` and `nums` to isolate `dup^missing`, split by `xorAll & -xorAll`, then test which survivor is in `nums`.
- **Recipe:** `xorAll=XOR(1..n)^XOR(nums); rb=xorAll&-xorAll; split into x,y; return (x,y) if x in nums else (y,x)`

## The turn
**XOR split, verify duplicate**

## Render prompt — paste-ready (§12 order, strict minimal-text rule)

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — carved basswood, sculpted polymer clay, miniature stitched cotton team jerseys, patinated antique brass, hand-woven jute. Macro 50mm prime lens, f/4 deep focus, warm sunlit pantry daylight key, eye-level camera, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no words, no equations, no captions — raw numerals 1, 2, 3, 4, 5 only (plus canonical "UNO" on Bruno's tee).
[SETTING] Sunlit whitewashed linear pantry workshop with one waist-high cedar team-shirt sorting bench, a neutral one-stripe Easy jute rug underfoot, a continuous green moss corridor straight to a bright sunlit archway, and an ajar cobwebbed boarded wooden door on the near right flank.
[CAST:BRUNO] Canonical Bruno — Black bald muscular man with deep brown skin, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.
[BEACON:byte-switches performed by BRUNO] Bruno stands in a wide steady stance pulling a central antique-brass toggle split rail that routes bare tokens `3` (left bowl) and `2` (right bowl) while glancing at the doubled `3` jerseys on the bench.
[DATA] Back plaques: 1, 2, 3, 4, 5. Folded delivered jerseys in front: 3, 1, 3, 4, 5 (two 3s, zero 2). Foreground two brass bowls hold tokens 3 (left) and 2 (right).
[ODDITY] Unlabeled survivors 3 and 2 drop into opposite bowls after matched pairs cancel, requiring Bruno to verify which sits doubled on the bench.
[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy).
[DANGER] O(n): one continuous broad walkable green moss route runs straight to the far sunlit archway.
[TRAP] Near right flank ajar cobwebbed boarded door with canonical russet Destiny peeking dimly holding two phantom 2 tags beside an empty 3 hook (swapped answer wrong turn).
```

## Recall probe (§15)
1. **Which room?** sunlit pantry with shirt bench showing expected `1..5`, delivered `[3,1,3,4,5]`, brass split rail, and bowls `3` and `2`
2. **Who is in it, doing what?** Bruno rocks the brass toggle split rail separating `3` and `2`
3. **What is impossible?** matching pairs cancel leaving unlabeled survivors until checked against the doubled delivered `3`
4. **What does it mean?** `xorAll = XOR(1..n)^XOR(nums)`; split by `rightBit=xorAll&-xorAll` into `x,y`; scan `nums` for `x` -> `(x,y)` else `(y,x)`; O(n) time, O(1) space
