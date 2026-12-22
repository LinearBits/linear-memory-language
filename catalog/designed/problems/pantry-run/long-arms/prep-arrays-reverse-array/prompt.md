# Reverse array — memory room

> **Canonical Deep Recall v1 spec:** [`arrays-reverse-array-depth-v3-2026-10-27.md`](../../../../../docs/memory-room-specs/arrays-reverse-array-depth-v3-2026-10-27.md) · **Reference plate:** `assets/memory-scene-previews/arrays-reverse-array-depth-v4-2026-10-28.png` (`publication_state: test` pending updated minimal-text plate review).
> Easy · Arrays / Arrays · pattern: Two pointers · O(n) time · O(1) space
> Folder: `problems/pantry-run/long-arms/prep-arrays-reverse-array/` · runtime path: `memory-scenes/problems/arrays/reverse-array.webp`

## The problem, in one breath
- **Ask:** Given an integer array nums, reverse the order of its elements in place using O(1) extra space. Nothing is returned: nums itself is the result.
- **Idea:** Mirror swap marching inward from both ends while `i < j`.
- **Recipe:** `i, j = 0, len(nums)-1; while i < j: swap(nums[i], nums[j]); i++; j--`

## The turn
**swap ends while `i < j`**

## Render prompt — paste-ready (§12 order, strict minimal-text rule)

_Raw numerals `1, 2, 3, 4, 5` only — no words, captions, or equations inside the image._

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — carved basswood, sculpted polymer clay, spun wool, woven cotton, patinated antique brass, hand-woven jute. Macro 50mm prime lens, f/4 deep focus, warm daylight key from the entry doorway, eye-level camera, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no words, no captions, no equations — raw numerals 1, 2, 3, 4, 5 only.

[SETTING] Sunlit whitewashed linear pantry workshop with one waist-high five-slot cedar photo-card rack at center-midground, a neutral one-stripe Easy jute rug in front, a continuous green moss corridor down the center back to a sunlit indoor archway, and an ajar cobwebbed boarded wooden door on the near right flank.

[CAST:TYA] Canonical Tya — small girl, high ponytail, pink hoodie open over a white tee printed with a single bold black letter T; round face, big dark eyes; smallest human frame; stop-motion puppet chibi proportions.

[BEACON:long-arms performed by TYA] Tya stands centered behind the cedar rack on her toes, bright focused expression, gripping one crossing woven brass-ring ribbon handle attached to two inward sliding brass clips seated on slots 2 and 4.

[DATA] One single five-slot cedar rack. Base lip engraved with original numerals 1, 2, 3, 4, 5. Live cards above: slot 1 settled 5, slots 2 and 4 mid-cross on the taut ribbon (4 moving left, 2 moving right), slot 3 untouched 3, slot 5 settled 1. NO second rack in the main room.

[ODDITY] Five cards appear in reversed order (5,4,3,2,1) directly above unchanged engraved base numerals (1,2,3,4,5) while center 3 never moves.

[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy).

[DANGER] O(n): one continuous broad walkable green moss route runs straight to the far sunlit archway.

[TRAP] Near right flank ajar cobwebbed boarded door with canonical russet Destiny peeking dimly from darkness; cramped duplicate five-slot rack inside (O(n) extra-space wrong turn).
```

## Recall probe (§15)
1. **Which room?** sunlit whitewashed pantry with one five-slot photo-card rack above engraved original numerals 1,2,3,4,5
2. **Who is in it, doing what?** Tya pulls a single crossing ribbon handle exchanging inner cards 4 and 2 while outer 5 and 1 are settled
3. **What is impossible?** five cards sit reversed directly above their unchanged engraved slots with no spare rack and center 3 unmoved
4. **What does it mean?** simultaneous swap `nums[i], nums[j] = nums[j], nums[i]`; step `i++, j--`; stop strictly at `i < j` to avoid double-swapping; O(n) time, O(1) space
