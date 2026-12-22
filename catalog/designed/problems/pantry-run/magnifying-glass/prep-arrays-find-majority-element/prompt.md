# Find majority element — memory room

> **Canonical Deep Recall v1 spec:** [`arrays-find-majority-element-depth-v3-2026-10-27.md`](../../../../../docs/memory-room-specs/arrays-find-majority-element-depth-v3-2026-10-27.md) · **Reference plate:** `assets/memory-scene-previews/arrays-find-majority-element-depth-v4-2026-10-28.png` (`publication_state: test` pending updated minimal-text plate review).
> Easy · Arrays / Arrays · pattern: Boyer–Moore voting · O(n) time · O(1) space
> Folder: `problems/pantry-run/magnifying-glass/prep-arrays-find-majority-element/` · runtime path: `memory-scenes/problems/arrays/find-majority-element.webp`

## The problem, in one breath
- **Ask:** Given an integer array nums of length n in which one value occurs more than n/2 times, return that value.
- **Idea:** Cancel opposing votes 1-for-1 using just `cand` and `count`; last survivor is the guaranteed majority.
- **Recipe:** `count=0, cand=0; for v in nums: if count==0: cand=v; if v==cand: count++ else: count--; return cand`

## The turn
**rivals cancel, majority survives**

## Render prompt — paste-ready (§12 order, strict minimal-text rule)

_Raw numerals `1` and `2` only — no words, captions, or equations inside the image._

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — carved basswood, sculpted polymer clay, needle-felted wool ballot tokens, hammered antique brass bowls, hand-woven jute. Macro 50mm prime lens, f/4 deep focus, warm sunlit pantry daylight key, eye-level camera, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no words, no captions, no equations — raw numerals 1 and 2 only.

[SETTING] Sunlit whitewashed linear pantry workshop with one waist-high cedar ballot table, a neutral one-stripe Easy jute rug underfoot, a continuous green moss corridor straight to a bright sunlit archway, and an ajar cobwebbed boarded wooden door on the near right flank.

[CAST:TYA] Canonical Tya — small girl, high ponytail, pink hoodie open over a white tee printed with a single bold black letter T; round face, big dark eyes; smallest human frame; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by TYA] Tya stands centered behind the ballot table with bright crisp focus, dropping exactly ONE opposing pair of felt tokens — one soft pink `2` and one cool blue `1` — together into a central hammered brass pair-discard bowl.

[DATA] Straight near-edge row of seven chunky felt ballot tokens: pink 2, pink 2, blue 1, blue 1, blue 1, pink 2, pink 2. Central shallow brass discard bowl receives one pink 2 and one blue 1. Far smaller raised brass survivor bowl holds one lone upright pink 2 token. NO tally board or key cabinet in the main room.

[ODDITY] Opposing pink 2 and blue 1 tokens destroy each other in equal pairs with zero counting sheet, yet lone pink 2 stands safe in the far survivor bowl.

[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy).

[DANGER] O(n): one continuous broad walkable green moss route runs straight to the far sunlit archway.

[TRAP] Near right flank ajar cobwebbed boarded door with canonical russet Destiny peeking dimly from darkness; cluttered wall cabinet of counting tags inside (O(n) extra-space wrong turn).
```

## Recall probe (§15)
1. **Which room?** sunlit whitewashed pantry with a seven-token ballot table, central discard bowl, and far survivor bowl
2. **Who is in it, doing what?** Tya drops one opposing pink 2 and blue 1 pair into the discard bowl
3. **What is impossible?** matched opposing pairs vanish without any tally sheet while the true majority pink 2 remains in the far bowl
4. **What does it mean?** `count,cand=0,0`; **separate `if`s**: `if count==0: cand=v`; `if v==cand: count++ else: count--`; return `cand` (add 2nd pass if `>n/2` not guaranteed); O(n) time, O(1) space
