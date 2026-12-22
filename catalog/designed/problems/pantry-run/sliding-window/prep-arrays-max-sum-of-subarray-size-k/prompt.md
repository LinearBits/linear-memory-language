# Max sum of subarray size K — memory room

> **Canonical Deep Recall v1 spec:** [`arrays-max-sum-of-subarray-size-k-depth-v3-2026-10-27.md`](../../../../../docs/memory-room-specs/arrays-max-sum-of-subarray-size-k-depth-v3-2026-10-27.md) · **Reference plate:** `assets/memory-scene-previews/arrays-max-sum-of-subarray-size-k-depth-v6-2026-10-28.png` (`publication_state: test` pending updated minimal-text plate review).
> Easy · Arrays · pattern: Fixed sliding window (guarded) · O(n) time · O(1) space

## The problem, in one breath
- **Ask:** Return the largest sum of any `k` consecutive elements (return `0` if `len(nums) < k`).
- **Idea:** Guard short arrays first, seed `k`, slide edge-by-edge counting zeros as real slots.
- **Recipe:** `if len<k: return 0; sum=seed(k); best=sum; slide +nums[i]-nums[i-k]`

## The turn
**guard short row, slide edges**

## Render prompt — paste-ready (§12 order, strict minimal-text rule)

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — carved basswood, sculpted polymer clay, woven miniature wicker baskets, sculpted fruit, patinated antique brass, hand-woven jute. Macro 50mm prime lens, f/4 deep focus, warm sunlit picnic pantry key, eye-level camera, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no words, no equations, no captions — raw numerals 0, 1, 2, 3, 4, 10, 20, and 24 only.
[SETTING] Sunlit whitewashed linear picnic pantry with one long waist-high nine-basket cedar bench, a neutral one-stripe Easy jute rug underfoot, a continuous green moss corridor straight to a bright sunlit archway, and an ajar cobwebbed boarded wooden door on the near right flank.
[CAST:BEN] Canonical Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held firmly in his LEFT hand; broad frame; stop-motion puppet chibi proportions.
[BEACON:sliding-window performed by BEN] Ben holds his donut in his left hand and nudges the rigid four-slot wooden frame (stamped `4`) with his RIGHT hand onto `3`, `1`, `0`, `20` — basket `2` departing left as heavy basket `20` enters right.
[DATA] Nine miniature wicker fruit baskets left-to-right: 1, 4, 2, 10, 2, 3, 1, 0 (empty basket), 20 (large overflowing). Overhead brass peak latch stamped 24.
[ODDITY] Peak latch 24 locks as heavy basket 20 enters while empty basket 0 still consumes a full slot inside the rigid frame.
[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy).
[DANGER] O(n): one continuous broad walkable green moss route runs straight to the far sunlit archway.
[TRAP] Near right flank ajar cobwebbed boarded door with canonical russet Destiny peeking dimly beside a short two-basket shelf where a four-slot frame overhangs off the edge (missing len < k guard).
```

## Recall probe (§15)
1. **Which room?** sunlit picnic pantry with nine fruit baskets `[1,4,2,10,2,3,1,0,20]` and rigid four-slot frame stamped 4
2. **Who is in it, doing what?** Ben nudges the frame onto `[3,1,0,20]` with one hand (donut in the other)
3. **What is impossible?** latch snaps to 24 with empty basket 0 still occupying a slot inside
4. **What does it mean?** `if len<k return 0`; seed first `k` into `sum` & `best`; slide `+nums[i]-nums[i-k]`; never stop early on dips; O(n) time, O(1) space
