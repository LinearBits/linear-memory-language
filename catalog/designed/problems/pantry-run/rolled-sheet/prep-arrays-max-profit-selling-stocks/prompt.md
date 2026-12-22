# Max profit selling stocks — memory room

> **Canonical Deep Recall v1 spec:** [`arrays-max-profit-selling-stocks-depth-v3-2026-10-27.md`](../../../../../docs/memory-room-specs/arrays-max-profit-selling-stocks-depth-v3-2026-10-27.md) · **Reference plate:** `assets/memory-scene-previews/arrays-max-profit-selling-stocks-depth-v6-2026-10-28.png` (`publication_state: test` pending updated minimal-text plate review).
> Easy · Arrays / Arrays · pattern: Greedy one-pass running min · O(n) time · O(1) space
> Folder: `problems/pantry-run/rolled-sheet/prep-arrays-max-profit-selling-stocks/` · runtime path: `memory-scenes/problems/arrays/max-profit-selling-stocks.webp`

## The problem, in one breath
- **Ask:** Given an array prices where prices[i] is a stock's price on day i, return the maximum profit from buying on one day and selling on a later day, or 0 if no trade makes a profit.
- **Idea:** Walk forward remembering the cheapest earlier buy (`minP`); update `best = max(best, p - minP)`.
- **Recipe:** `minP=+INF, best=0; for p in prices: minP=min(minP,p); best=max(best, p-minP); return best`

## The turn
**cheapest past buy sets profit**

## Render prompt — paste-ready (§12 order, strict minimal-text rule)

_Raw numerals `5, 2, 8, 4, 1, 3, 6` only — no currency symbols, equations, words, or captions inside the image._

```
[STYLE] Handcrafted 1:12 scale physical miniature diorama stop-motion still — carved basswood, sculpted polymer clay, weathered antique brass, soft matte chalked wood tags, hand-woven jute. Macro 50mm prime lens, f/4 deep focus, warm sunlit market pantry daylight key, eye-level camera, 16:9 widescreen. Big O City stop-motion chibi proportions. No Pixar/glossy CGI, no words, no currency symbols, no equations, no captions — raw numerals 5, 2, 8, 4, 1, 3, 6 only.

[SETTING] Sunlit whitewashed linear fruit-market pantry with one waist-high six-tag cedar price rail receding slightly left-to-right, a neutral one-stripe Easy jute rug underfoot, a continuous green moss corridor straight to a bright sunlit archway, and an ajar cobwebbed boarded wooden door on the near right flank.

[CAST:NESS] Canonical Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:rolled-sheet performed by NESS] Ness stands behind the rail with wry appraising focus, lifting tall wooden price tag `8` slightly upward while eyeing hanging brass profit clasp `6`.

[DATA] Six hanging wooden price tags left-to-right: 5, 2, 8, 4, 1, 3 (tag height gently proportional to value). Under earlier tag 2 hangs a heavy anchored antique-brass buy basket; a taut fine brass cord links left-to-right from basket 2 up to lifted tag 8 and across to hanging brass clasp clearly stamped 6. Farther right, low tag 1 hangs visibly disconnected behind 8 with NO cord back to 8.

[ODDITY] Low tag 1 sits closer to the ground than 2, yet the buy basket stays anchored to earlier 2 and linked forward to 8 (clasp 6), refusing to jump backward in time.

[RUG] Neutral undyed woven jute rug underfoot with EXACTLY ONE dark-tan border stripe (Easy).

[DANGER] O(n): one continuous broad walkable green moss route runs straight to the far sunlit archway.

[TRAP] Near right flank ajar cobwebbed boarded door with canonical russet Destiny peeking dimly from darkness; repeated paired-tag trays inside test every pair (O(n²) wrong turn).
```

## Recall probe (§15)
1. **Which room?** sunlit fruit-market pantry with six time-ordered price tags `[5,2,8,4,1,3]` and hanging clasp 6
2. **Who is in it, doing what?** Ness lifts later tag 8 linked forward from earlier basket 2 while ignoring future low tag 1
3. **What is impossible?** the buy basket ignores cheaper tag 1 because 1 lies after 8 along the one-way timeline
4. **What does it mean?** `minP=+INF, best=0`; for `p` in `prices`: `minP=min(minP,p)`, `best=max(best,p-minP)`; return `best` (never global max-min, never negative); O(n) time, O(1) space
