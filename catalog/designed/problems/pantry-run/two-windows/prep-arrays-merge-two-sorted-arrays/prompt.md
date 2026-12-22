# Merge two sorted arrays — memory room

> **Canonical Deep Recall v1 spec:** [`arrays-merge-two-sorted-arrays-depth-v3-2026-10-27.md`](../../../../../docs/memory-room-specs/arrays-merge-two-sorted-arrays-depth-v3-2026-10-27.md) · **Reference plate:** `assets/memory-scene-previews/arrays-merge-two-sorted-arrays-depth-v5-2026-10-28.png` (`publication_state: test` pending updated minimal-text plate review).
> Easy · Arrays · pattern: Backward three-pointer in-place merge · O(m+n) time · O(1) space

## The problem, in one breath
- **Ask:** Merge sorted `b` (length `n`) into sorted `a` (first `m` valid + `n` placeholder slots) in place.
- **Idea:** Fill `a` backward from `k = m+n-1` while `j >= 0`, guarding `i >= 0`.
- **Recipe:** `i,j,k = m-1,n-1,m+n-1; while j>=0: if i>=0 and a[i]>b[j]: a[k]=a[i]; i-- else: a[k]=b[j]; j--; k--`

## The turn
**fill backward while `j >= 0`**

## Render prompt — paste-ready (§12 order, strict minimal-text rule)

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — carved basswood, sculpted polymer clay, miniature illustrated hardbound comic books, patinated antique brass, hand-woven jute. Macro 50mm prime lens, f/4 deep focus, warm sunlit pantry daylight key, eye-level camera, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no words, no equations, no captions — raw numerals 0, 1, 3, 4, 5, 6, 8, 9 only.
[SETTING] Sunlit whitewashed linear pantry workshop with one seven-cubby cedar comic shelf, one lower supply crate beside it, an upper quiet finished rail behind, a neutral one-stripe Easy jute rug underfoot, a continuous green moss corridor straight to a bright sunlit archway, and an ajar cobwebbed boarded wooden door on the near right flank.
[CAST:LINK] Canonical Link — boy with goggles up on his hair, green jacket, short lengths of steel chain clipped strictly AT HIS BELT (hands empty of chains!); stop-motion puppet chibi proportions.
[BEACON:two-windows performed by LINK] Link carefully lowers tallest comic book stamped `9` from the lower supply box straight into far-right empty cubby 7 of the main shelf.
[DATA] Main 7-cubby shelf: first 3 hold 3, 5, 8; next 3 are empty cubbies stamped lightly 0; far-right cubby receives 9. Lower box holds 1, 4, 6 (with 9 lifted). Upper quiet rail displays finished 1, 3, 4, 5, 6, 8, 9.
[ODDITY] Tallest book 9 drops straight into the far-right empty cubby while unread smaller books 3, 5, 8 sit completely safe at left.
[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy).
[DANGER] O(m+n): one continuous broad walkable green moss route runs straight to the far sunlit archway.
[TRAP] Near right flank ajar cobwebbed boarded door with canonical russet Destiny peeking dimly beside a cluttered spare table copying both rows outward (O(m+n) extra-space wrong turn).
```

## Recall probe (§15)
1. **Which room?** sunlit pantry with seven-cubby shelf `[3,5,8,0,0,0,0]` and supply box `[1,4,6,9]`
2. **Who is in it, doing what?** Link places tallest comic 9 into far-right empty cubby 6
3. **What is impossible?** largest book goes in the back first so unread books at left are never overwritten
4. **What does it mean?** `i=m-1,j=n-1,k=m+n-1`; while `j>=0`: if `i>=0 && a[i]>b[j]` place `a[i],i--` else place `b[j],j--`; `k--`; O(m+n) time, O(1) space
