# Move all zeros to end — memory room

> **Canonical Deep Recall v1 spec:** [`arrays-move-all-zeros-to-end-depth-v3-2026-10-27.md`](../../../../../docs/memory-room-specs/arrays-move-all-zeros-to-end-depth-v3-2026-10-27.md) · **Reference plate:** `assets/memory-scene-previews/arrays-move-all-zeros-to-end-depth-v4-2026-10-28.png` (`publication_state: test` pending updated minimal-text plate review).
> Easy · Arrays / Arrays · pattern: Two pointers (write pointer) · O(n) time · O(1) space
> Folder: `problems/pantry-run/long-arms/prep-arrays-move-all-zeros-to-end/` · runtime path: `memory-scenes/problems/arrays/move-all-zeros-to-end.webp`

## The problem, in one breath
- **Ask:** Given an integer array nums, move every 0 to the end in place so that the non-zero values keep their original relative order; return nothing.
- **Idea:** Write-pointer `w` compacts non-zeros to the front; second loop back-fills `[w..n-1]` with zeros.
- **Recipe:** `w = 0; for v in nums: if v != 0: nums[w]=v; w++; for i in range(w, n): nums[i]=0`

## The turn
**compact non-zeros, zero-fill tail**

## Render prompt — paste-ready (§12 order, strict minimal-text rule)

_Raw numerals `0, 1, 2, 3, 5` only — no words, captions, or equations inside the image._

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — carved basswood, sculpted polymer clay, hand-blown colored glass marbles, matte cork, patinated antique brass, hand-woven jute. Macro 50mm prime lens, f/4 deep focus, warm daylight key from the far open passage, eye-level camera, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no words, no captions, no equations — raw numerals 0, 1, 2, 3, 5 only.

[SETTING] Sunlit whitewashed linear pantry workshop with one waist-high seven-cubby cedar marble tray, a neutral one-stripe Easy jute rug underfoot, a continuous green moss corridor straight to a bright sunlit archway, and an ajar cobwebbed boarded wooden door on the near right flank.

[CAST:H] Canonical H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions.

[BEACON:long-arms performed by H] H stands behind the seven-cubby tray with appraising focus, sliding bright colored glass marble `2` leftward into cubby 4 (index 3) right behind compacted glass marbles `3`, `5`, `1`.

[DATA] One single seven-cubby cedar tray. Front rim engraved 0, 3, 0, 5, 1, 0, 2. Live state above: first four cubbies hold colored glass marbles 3, 5, 1, 2; sliding brass divider sits after slot 4; last three cubbies hold dull matte cork plugs stamped 0. NO second tray in the main room.

[ODDITY] All colored marbles (3,5,1,2) pack left in original order while dull cork plugs (0,0,0) cap the tail of the SAME tray above unchanged engraved rim 0,3,0,5,1,0,2.

[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy).

[DANGER] O(n): one continuous broad walkable green moss route runs straight to the far sunlit archway.

[TRAP] Near right flank ajar cobwebbed boarded door with canonical russet Destiny peeking dimly from darkness; cramped duplicate seven-bin shelf inside (O(n) extra-space wrong turn).
```

## Recall probe (§15)
1. **Which room?** sunlit whitewashed pantry with one seven-cubby marble tray, brass write divider, and engraved rim 0,3,0,5,1,0,2
2. **Who is in it, doing what?** H slides glass marble 2 leftward behind compacted marbles 3,5,1 while three cork 0 plugs cap the tail
3. **What is impossible?** colored marbles pack tightly left in original order while dull cork 0 plugs fill the back of the same tray with no spare tray
4. **What does it mean?** Pass 1: `w=0`; if `v!=0` write `nums[w]=v, w++`. Pass 2: fill `nums[w..n-1]=0` to clear stale overwritten values; O(n) time, O(1) space
