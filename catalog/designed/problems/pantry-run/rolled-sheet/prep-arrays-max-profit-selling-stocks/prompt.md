# Max profit selling stocks — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Easy · Arrays / Arrays · pattern: One pass min price · O(n)
> Folder: `problems/pantry-run/rolled-sheet/prep-arrays-max-profit-selling-stocks/` · legacy plate: `memory-scenes/problems/arrays/max-profit-selling-stocks.webp` (historical render; use the current example below)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array prices where prices[i] is a stock's price on day i, return the maximum profit from buying on one day and selling on a later day, or 0 if no trade makes a profit.
- **Idea:** Walk prices remembering the cheapest buy behind you.
- **Recipe:** minP=min(minP,p); best=max(best,p-minP)
- **Equation:** minP = min(minP, p)
- **Tags:** array · **Shared code:** running-best

## The turn (five words)
**cheapest buy follows behind you**

## Room spec (current example under grammar v2.14; `rooms.json` is authoritative)
```json
{
  "id": "prep-arrays-max-profit-selling-stocks",
  "setting": "pantry-run",
  "kit": "rolled-sheet",
  "settingLine": "Walkable market-stall coin pantry with six fixed price crates under canvas, a neutral foreground rug, and a green route to a far opening.",
  "anchor": {
    "owner": null,
    "beacon": "rolled-sheet",
    "performer": "leo",
    "action": "Leo carries only the live minimum price and best profit across [7,1,5,3,6,4]; a remembered one-coin tray follows him from price 1 to the later price 6, where the gain is 5.",
    "face": "Calm upward build: brows level, lids half-lowered, small closed smile, compact head toward the next crate while one hand holds the two-mark sheet and the other drops a blank torn page without looking."
  },
  "support": [],
  "cast": [
    "leo",
    "prof-quest"
  ],
  "witness": {
    "human": "prof-quest",
    "doing": "Quest holds a small payout stack beside the later price-6 crate and turns toward the impossible one-coin tray following Leo.",
    "face": "Flustered double-take: wide eyes and open mouth aimed at the moving tray, shoulders pulled toward it while the coin gain stays in both hands."
  },
  "null_marker": null,
  "data": "Six fixed day prices [7,1,5,3,6,4]. Buy at day index 1 for 1 and sell later at day index 4 for 6; maximum profit is 5. A separate moving memory tray is not a seventh input crate.",
  "modifiers": [],
  "props": [],
  "turn": "cheapest buy follows behind you",
  "oddity": "A separate wheeled brass memory tray carrying one coin rolls after Leo's heel, tethered by a curved trail to the fixed second price-1 crate as he reaches the later price-6 crate.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm even daylight through canvas, soft and shadowless, still morning air, the coins dull not shining.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Check every buy-and-sell pair: the second loop that never needed to exist.",
  "probe": {
    "room": "the market coin pantry with a canvas wall",
    "who": "Leo in huge glasses with a compact upper body and long bottom-heavy legs, one two-mark clipboard, and a bin of blank torn pages at his boot",
    "impossible": "a copied one-coin minimum tray rolling after Leo while its original price-1 crate stays fixed in the six-price run",
    "means": "one pass; minP = min(minP, p); best = max(best, p - minP)"
  },
  "notes": "One-pass stock walk in O(n) worst-case time and O(1) auxiliary space: rolled-sheet anchors with compact upper body, 3:1 waist-down silhouette, one sheet carrying only live minimum price and best-profit marks, and blank torn pages falling into a bin; no retained table or best-so-far peg. Six fixed crate labels retain input order; graded pile heights show relative prices rather than literal coin counts. The following one-coin tray is copied state, not a seventh input. Quest witnesses the tray while holding a payout stack above a bowl marked 5. A jagged splintered crack in the second price-1 crate's front face and a frayed cut in the plain rug field near the result side mark the buy and profit without hiding evidence. Easy uses one neutral one-stripe rug. O(n) is continuous green growth along the walkable route, never wall art or text; climb.complexity remains catalog metadata. Destiny peeks behind an ajar boarded flanking door; repeated paired trays in its dim recess cue the every-pair trap. Foreground rug, middle action, and far market passage preserve depth. Element count 7. The reviewed scene-texture painting is selected for this room."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`rolled-sheet`](../../../../assets/beacons/rolled-sheet/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Witness: [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — neutral, 1 border stripe
- Runtime: O(n) continuous green moss and foliage along one route; no wall picture
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

The six-price example and result must agree with the worked trace below.

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Walkable market-stall coin pantry with six fixed price crates along a timber counter under canvas. A neutral rug and open aisle fill the foreground; Leo and the crates occupy the middle ground; stalls, beams, and a real far passage recede in consistent perspective.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:rolled-sheet performed by LEO] Compact face and chest at about half canonical scale; waist-to-sole lower body three times waist-to-crown upper body. One upper-torso-sized clipboard holds one white sheet with only two small marks, 1 above 5, no headings, grid, or retained table. His free hand drops a blank torn page into the galvanized bin at his boot without looking. Leo stays calm: brows level, lids half-lowered, closed smile, compact head toward the next crate.

[WITNESS:PROF. QUEST] Prof. Quest — white-haired explorer, forehead goggles, large backpack, khaki jacket and sturdy boots. He is smaller and behind Leo, holds a small payout stack by the later price-6 crate, and reacts to the following one-coin tray: widened eyes, open mouth, chest turned toward it. Leo's calm state face remains separate from Quest's reaction.

[DATA] Six fixed crate labels read exactly 7, 1, 5, 3, 6, 4 left to right. Graded pile heights suggest the same relative prices without literal coin-count encoding. Price 1 is the buy at day index 1; price 6 is the later sell at day index 4. Quest holds a small payout stack beside a modest output bowl marked only 5. The moving tray is copied state, not a seventh input crate.

[ODDITY] A small separate wheeled brass tray with one coin rolls behind Leo's heel, still linked by a thin curved physical trail to the fixed second price-1 crate. It follows Leo to the later price-6 crate. Keep the six inputs stationary.

[TONE] steady craft, subtle: Warm even daylight through canvas, soft and shadowless, still morning air, the coins dull not shining. Only PROF. QUEST reacts; every other character holds their calm working expression.

[RUG] One quiet neutral undyed rug with exactly one complete countable border stripe for Easy. Its base material never encodes difficulty with green.

[DANGER] O(n) worst-case time for n prices: broad low green moss and ferns trace one continuous walkable route from the near aisle past Leo to the far passage, with a few leaves low in the air. Keep the actor, six inputs, and one-stripe rug clear. No wall chart, complexity text, or second runtime cue.

[TRAP] At the near flanking wall, a small cobwebbed boarded door is a hand width ajar. Tiny Destiny peeks from behind its leaf. The dim recess holds repeated paired buy/sell trays and short returning scuffs, physically suggesting the wasteful every-pair search. No captions or equations.

[TEXTURE] A jagged splintered crack in the second price-1 crate's front wood below its numeral; a frayed cut in the rug's plain inner field near the result-5 side, clear of the Easy stripe. Keep the coin trail and six prices legible in the 3D market room.
```

## Recall probe (§15)
1. **Which room?** the market coin pantry with a canvas wall
2. **Who is in it, doing what?** Leo with huge glasses, a compact upper body, long bottom-heavy legs, one two-mark sheet, and a bin of blank torn pages at his boot.
3. **What is impossible?** a copied one-coin tray follows Leo even as the original price-1 crate stays fixed in the row.
4. **What does it mean?** one pass; minP = min(minP, p); best = max(best, p - minP)

## Encoder notes
The two sheet marks are the live minimum price and best profit, not stored input answers; there is no peg. The copied tray is one remembered value, not an added day. Quest is the single reaction face. Foreground rug, middle action, and far market passage retain traversable depth. Seven salient elements: Leo, Quest, one fixed price/output group, the following tray oddity, rug, continuous-route growth, and the grouped door/Destiny clue. The reviewed scene-texture painting is selected for this room.

## Worked state trace

| Day | Price | Minimum so far | Best profit so far |
| ---: | ---: | ---: | ---: |
| 0 | 7 | 7 | 0 |
| 1 | 1 | 1 | 0 |
| 2 | 5 | 1 | 4 |
| 3 | 3 | 1 | 4 |
| 4 | 6 | 1 | 5 |
| 5 | 4 | 1 | 5 |
