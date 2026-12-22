# Max subarray sum (size k) — memory room

> **Canonical Deep Recall v1 spec:** [`arrays-max-subarray-sum-k-depth-v3-2026-10-27.md`](../../../../../docs/memory-room-specs/arrays-max-subarray-sum-k-depth-v3-2026-10-27.md) · **Reference plate:** `assets/memory-scene-previews/arrays-max-subarray-sum-k-depth-v5-2026-10-28.png` (`publication_state: test` pending updated minimal-text plate review).
> Easy · Arrays · pattern: Fixed sliding window · O(n) time · O(1) space

## The problem, in one breath
- **Ask:** Return the maximum sum of any `k` consecutive elements in `values`.
- **Idea:** Seed the first `k` sum (and `best = sum`), then slide adding `values[right]` and subtracting `values[right - k]`.
- **Recipe:** `sum = sum(values[:k]); best = sum; for r=k..n-1: sum += values[r]-values[r-k]; best = max(best, sum)`

## The turn
**add entering, drop leaving**

## Render prompt — paste-ready (§12 order, strict minimal-text rule)

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — carved basswood, sculpted polymer clay, wrapped parchment breakfast parcels, patinated antique brass, hand-woven jute. Macro 50mm prime lens, f/4 deep focus, warm sunlit pantry daylight key, eye-level camera, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no words, no equations, no captions — raw numerals 1, 2, 3, 5, 7, and 12 only.
[SETTING] Sunlit whitewashed linear breakfast pantry with one waist-high eight-cubby cedar rail, a neutral one-stripe Easy jute rug underfoot, a continuous green moss corridor straight to a bright sunlit archway, and an ajar cobwebbed boarded wooden door on the near right flank.
[CAST:LEO] Canonical Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.
[BEACON:sliding-window performed by LEO] Leo slides one rigid three-slot wheeled wooden tray (brass rim stamp `3`) right onto parcels `3`, `2`, `7` — right parcel `7` entering while left parcel `1` slips out rear; middle parcel `2` stays untouched.
[DATA] Eight wrapped breakfast parcels left-to-right: 2, 1, 5, 1, 3, 2, 7, 1. Overhead round brass balance plate stamped 12.
[ODDITY] Balance plate 12 locks immediately as Leo touches only entering 7 and leaving 1 while middle 2 never moves.
[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy).
[DANGER] O(n): one continuous broad walkable green moss route runs straight to the far sunlit archway.
[TRAP] Near right flank ajar cobwebbed boarded door with canonical russet Destiny peeking dimly from darkness beside parcels re-weighed from scratch on every slide (O(n·k) wrong turn).
```

## Recall probe (§15)
1. **Which room?** sunlit breakfast pantry with eight parcels `[2,1,5,1,3,2,7,1]` and rigid three-slot tray stamped 3
2. **Who is in it, doing what?** Leo slides the tray onto `[3,2,7]` admitting 7 and dropping 1
3. **What is impossible?** balance 12 updates without re-weighing untouched middle parcel 2
4. **What does it mean?** seed first `k` into `sum` & `best` (not `0`!); for `right=k..n-1`: `sum += values[right]-values[right-k]`; `best=max(best,sum)`; O(n) time, O(1) space
