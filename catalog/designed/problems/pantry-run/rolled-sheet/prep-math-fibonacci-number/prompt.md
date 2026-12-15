# Fibonacci number — memory room

> Easy · Math / Math · pattern: Fibonacci iterative · O(n)
> Folder: `problems/pantry-run/rolled-sheet/prep-math-fibonacci-number/` · legacy plate: `memory-scenes/problems/math/fibonacci-number.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer n with 0 ≤ n ≤ 92, return the Fibonacci number F(n), where F(0) = 0, F(1) = 1 and F(n) = F(n−1) + F(n−2).
- **Idea:** Slide the pair (a,b) -> (b, a+b).
- **Recipe:** prev,cur=0,1; cur=prev+cur; n<=1 return n
- **Equation:** cur = prev + cur
- **Tags:** math · **Shared code:** memo-hit

## The turn (five words)
**keep only the last two**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-fibonacci-number",
  "setting": "pantry-run",
  "kit": "rolled-sheet",
  "settingLine": "A potting shed run of open empty bins stands behind a clipboard and one isolated index tile.",
  "anchor": {
    "owner": null,
    "beacon": "rolled-sheet",
    "performer": "tya",
    "action": "Tya holds the compact clipboard with 5 + 8 = 13; her small upper body sits above a visibly dominant, long-legged bottom-up silhouette.",
    "face": "Calm already-know-it: brows level, lids half-lowered, small closed smile, head tilted to the sheet, one finger on the upper numeral."
  },
  "support": [],
  "cast": [
    "tya",
    "ness"
  ],
  "witness": {
    "human": "ness",
    "doing": "mid-depth beside the bin run, one hand out over the bare bins, curls swung forward",
    "face": "Investigative intent broken: brows drawn, mouth open, head craned at the sliding numerals, one hand out over the empty bins."
  },
  "null_marker": null,
  "data": "An isolated floor tile shows n=7. The clipboard shows the two held values 5 and 8 and their transient sum 13; there is no sequence table.",
  "modifiers": [],
  "props": [],
  "turn": "keep only the last two",
  "oddity": "The sheet's two numerals slide by themselves — the upper falling into the lower's place while the lower swells into their sum, under her unmoving pen.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Even grey daylight through a dusty glass roof, almost no shadow anywhere; quiet, settled air.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Recurse on n-1 and n-2 with no memo and the same subproblems are recomputed exponentially.",
  "probe": {
    "room": "the potting shed with open, empty bins and one clipboard",
    "who": "a small girl with an oversized head holding a torso-sized clipboard",
    "impossible": "the last two held values 5 and 8 producing 13 while the bins remain bare",
    "means": "keep only prev and cur: cur becomes prev + cur, prev becomes the old cur — constant space, no table"
  },
  "notes": "Published example F(7)=13. The board's 5 + 8 = 13 is the final recurrence step; 5 and 8 are the two held scalars and 13 is the transient sum. After rolling, the held pair is 8 and 13. No full table appears. The bottom-up performer has a compact upper body and visibly dominant roughly 3:1 lower-to-upper silhouette, resolving the former direction-silhouette rejection."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`rolled-sheet`](../../../../assets/beacons/rolled-sheet/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Witness: [NESS](../../../../memory-language/characters/ness/ness.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_347 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A potting shed run of open empty bins stands behind a clipboard and one isolated index tile.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:rolled-sheet performed by TYA] bottom-up face/chest at 50% scale, waist-to-sole 3× waist-to-crown; compact-upper-sized clipboard with one sheet/two marks; torn blank pages at the boot; no retained table — Tya holds the compact clipboard with 5 + 8 = 13; her small upper body sits above a visibly dominant, long-legged bottom-up silhouette.; Calm already-know-it: brows level, lids half-lowered, small closed smile, head tilted to the sheet, one finger on the upper numeral.

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions. — mid-depth beside the bin run, one hand out over the bare bins, curls swung forward; Investigative intent broken: brows drawn, mouth open, head craned at the sliding numerals, one hand out over the empty bins.

[DATA] An isolated floor tile shows n=7. The clipboard shows the two held values 5 and 8 and their transient sum 13; there is no sequence table.

[ODDITY] The sheet's two numerals slide by themselves — the upper falling into the lower's place while the lower swells into their sum, under her unmoving pen.

[TONE] steady craft, subtle: Even grey daylight through a dusty glass roof, almost no shadow anywhere; quiet, settled air. Only NESS reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Recurse on n-1 and n-2 with no memo and the same subproblems are recomputed exponentially.)
```

## Recall probe (§15)
1. **Which room?** the potting shed with open, empty bins and one clipboard
2. **Who is in it, doing what?** a small girl with an oversized head holding a torso-sized clipboard
3. **What is impossible?** the last two held values 5 and 8 producing 13 while the bins remain bare
4. **What does it mean?** keep only prev and cur: cur becomes prev + cur, prev becomes the old cur — constant space, no table

## Encoder notes
Published example F(7)=13. The board's 5 + 8 = 13 is the final recurrence step; 5 and 8 are the two held scalars and 13 is the transient sum. After rolling, the held pair is 8 and 13. No full table appears. The bottom-up performer has a compact upper body and visibly dominant roughly 3:1 lower-to-upper silhouette, resolving the former direction-silhouette rejection.
