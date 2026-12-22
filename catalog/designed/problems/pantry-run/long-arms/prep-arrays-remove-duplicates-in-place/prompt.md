# Remove duplicates in place — memory room

> **Canonical Deep Recall v1 spec:** [`arrays-remove-duplicates-in-place-depth-v4-2026-10-28.md`](../../../../../docs/memory-room-specs/arrays-remove-duplicates-in-place-depth-v4-2026-10-28.md) · **Reference plate:** `assets/memory-scene-previews/arrays-remove-duplicates-in-place-depth-v5-2026-10-28.png` (`publication_state: test` pending updated minimal-text plate review).
> Easy · Arrays / Arrays · pattern: Sorted two-pointer compaction · O(n) time · O(1) space
> Folder: `problems/pantry-run/long-arms/prep-arrays-remove-duplicates-in-place/` · runtime path: `memory-scenes/problems/arrays/remove-duplicates-in-place.webp`

## The problem, in one breath
- **Ask:** Given an integer array nums sorted in non-decreasing order, remove duplicates in place so the first `k` slots hold each distinct value once in order, and return `k`.
- **Idea:** Guard empty slice; compare adjacent sorted neighbors (`nums[i] != nums[i-1]`); write at `w` and return `w`.
- **Recipe:** `if len==0: return 0; w=1; for i in range(1,n): if nums[i]!=nums[i-1]: nums[w]=nums[i]; w++; return w`

## The turn
**new neighbor writes at `w`**

## Render prompt — paste-ready (§12 order, strict minimal-text rule)

_Raw numerals `1, 2, 3, 4, 5` only — no words, captions, or equations inside the image._

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — carved basswood, sculpted polymer clay, glazed ceramic miniature cups, patinated antique brass, hand-woven jute. Macro 50mm prime lens, f/4 deep focus, warm pantry daylight key, eye-level camera, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no words, no captions, no equations — raw numerals 1, 2, 3, 4, 5 only.

[SETTING] Sunlit whitewashed linear pantry workshop with one waist-high eight-slot cedar cup shelf, a neutral one-stripe Easy jute rug underfoot, a continuous green moss corridor straight to a bright sunlit archway, and an ajar cobwebbed boarded wooden hatch on the near right flank.

[CAST:NESS] Canonical Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:long-arms performed by NESS] Ness leans behind the eight-cup shelf with investigative intent, guiding the first ceramic cup stamped `5` leftward into slot 4 between a small brass write clip and read clip.

[DATA] One single eight-slot cedar shelf. Base lip engraved 1, 1, 2, 3, 3, 3, 5, 5. Live cups in slots 1..4 show distinct prefix 1, 2, 3, 5; immediately after slot 4 sits a vertical ratcheted wooden prefix stop clearly stamped 4; slots 5..8 behind the stop still visibly hold four stale leftover ceramic cups (3, 3, 5, 5). NO second shelf in the main room.

[ODDITY] Wooden prefix stop stamped 4 ratchets down on its own right after distinct cups 1,2,3,5 while four leftover cups stay untouched behind it.

[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy).

[DANGER] O(n): one continuous broad walkable green moss route runs straight to the far sunlit archway.

[TRAP] Near right flank ajar cobwebbed boarded hatch with canonical russet Destiny reaching slyly into a bare empty miniature rail (missing empty guard).
```

## Recall probe (§15)
1. **Which room?** sunlit whitewashed pantry with one eight-slot sorted cup shelf and ratcheted wooden prefix stop stamped 4
2. **Who is in it, doing what?** Ness slides only the first 5 cup leftward into slot 3 while matching neighbors stay grouped
3. **What is impossible?** wooden stop 4 drops automatically sealing `[1,2,3,5]` in front while four leftover cups stay untouched behind it
4. **What does it mean?** Guard `len==0 -> 0`; `w=1`; for `i=1..n-1` if `nums[i]!=nums[i-1]` write `nums[w]=nums[i], w++`; return `w` (never `w-1`); O(n) time, O(1) space
