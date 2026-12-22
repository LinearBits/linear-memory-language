# Find intersection of two sorted arrays — memory room

> **Canonical Deep Recall v1 spec:** [`arrays-find-intersection-of-two-sorted-depth-v3-2026-10-27.md`](../../../../../docs/memory-room-specs/arrays-find-intersection-of-two-sorted-depth-v3-2026-10-27.md) · **Reference plate:** `assets/memory-scene-previews/arrays-find-intersection-of-two-sorted-depth-v4-2026-10-28.png` (`publication_state: test` pending updated minimal-text plate review).
> Easy · Arrays · pattern: Two pointers (sorted intersection) · O(m+n) time · O(1) aux space

## The problem, in one breath
- **Ask:** Return values common to sorted `a` and `b` in ascending order, keeping shared multiplicity.
- **Idea:** Advance smaller head alone; on a tie, emit once and advance BOTH pointers.
- **Recipe:** `while i<len(a) && j<len(b): tie -> emit,i++,j++; a[i]<b[j] -> i++; else j++`

## The turn
**advance smaller, both on tie**

## Render prompt — paste-ready (§12 order, strict minimal-text rule)

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — carved basswood, sculpted polymer clay, hand-blown glass jam jars, patinated antique brass, hand-woven jute. Macro 50mm prime lens, f/4 deep focus, warm sunlit pantry daylight key, eye-level camera, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no words, no equations, no captions — raw numerals 1, 2, 3, 5, and 6 only.
[SETTING] Sunlit whitewashed linear jam pantry with two parallel horizontal cedar jar rails, a shared side output tray farther back, a neutral one-stripe Easy jute rug underfoot, a continuous green moss corridor straight to a bright sunlit archway, and an ajar cobwebbed boarded wooden door on the near right flank.
[CAST:TYA] Canonical Tya — small girl, high ponytail, pink hoodie open over a white tee printed with a single bold black letter T; round face, big dark eyes; smallest human frame; stop-motion puppet chibi proportions.
[BEACON:two-windows performed by TYA] Tya slides only the smaller upper-rail glass jar `1` leftward past its sliding brass window while lower-rail glass jar `2` sits calmly locked under its stationary brass window.
[DATA] Upper sorted jar rail: 1, 2, 2, 3, 5. Lower sorted jar rail: 2, 3, 3, 5, 6. Separate quiet output tray farther back holds exactly three matched jars: 2, 3, 5.
[ODDITY] Tya discards jar 1 after checking only jar 2, and the far tray holds strictly one 2 and one 3 despite repeated copies sitting in both rails.
[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy).
[DANGER] O(m+n): one continuous broad walkable green moss route runs straight to the far sunlit archway.
[TRAP] Near right flank ajar cobwebbed boarded door with canonical russet Destiny peeking dimly beside a cluttered counting-tag cabinet (O(n) extra-space wrong turn).
```

## Recall probe (§15)
1. **Which room?** sunlit jam pantry with twin sorted jar rails `[1,2,2,3,5]` and `[2,3,3,5,6]`
2. **Who is in it, doing what?** Tya slides smaller top-rail jar 1 past its brass window while 2 waits
3. **What is impossible?** smaller jar discarded without scanning the other rail; equal copies emitted strictly 1-for-1
4. **What does it mean?** while `i<len(a) && j<len(b)`: tie -> emit, `i++`, `j++`; `a[i]<b[j]` -> `i++`; else `j++`; O(m+n) time, O(1) aux space
