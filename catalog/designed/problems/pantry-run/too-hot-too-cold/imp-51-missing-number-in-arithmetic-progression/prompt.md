# Missing Number in Arithmetic Progression — memory room

> Easy · Binary Search / Reference problems · pattern: Binary search missing AP term · O(log n)
> Folder: `problems/pantry-run/too-hot-too-cold/imp-51-missing-number-in-arithmetic-progression/` · legacy plate: `memory-scenes/problems/binary-search/imp-51-missing-number-in-arithmetic-progression.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array a of n numbers that formed an arithmetic progression of n + 1 terms before one term, neither the first nor the last, was removed, return the removed term.
- **Idea:** Expected a[0]+mid*diff; mismatch means gap is in left half.
- **Recipe:** Binary search missing AP term; Expected a[0]+mid*diff; mismatch means gap is in left half
- **Tags:** binary-search · **Shared code:** binary-search-mid

## The turn (five words)
**Where the pattern first breaks.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-51-missing-number-in-arithmetic-progression",
  "setting": "pantry-run",
  "kit": "too-hot-too-cold",
  "settingLine": "A pantry run of identical bins hung on evenly spaced wall pegs, the corridor narrowed by sliding partitions.",
  "anchor": {
    "owner": null,
    "beacon": "too-hot-too-cold",
    "performer": "leo",
    "action": "Leo points to the empty term between input jars 7 and 11 as the expected progression reveals 9; Ben watches.",
    "face": "Too hot: head jerked back, brows up, mouth open, hand still ON the middle jar, weight rocked off the closed side."
  },
  "support": [],
  "cast": [
    "leo",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "two paces in beside the run, donut in one hand, the other flat on the bare peg",
    "face": "Wide-eyed surprise: brows shot up, eyes round, mouth open, head snapped down the run at the sliding jars, shoulders back."
  },
  "null_marker": null,
  "data": "Four occupied input jars read 5, 7, 11, 13. A visibly empty slot between 7 and 11 marks the missing expected term 9 at common difference 2.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the jars already stand in even, graded order along the pegs before the search begins"
    }
  ],
  "props": [
    {
      "id": "cross-empty-slot",
      "where": "one peg mid-run stands bare, lit and worn like its neighbours, nothing taken from it"
    }
  ],
  "turn": "Where the pattern first breaks.",
  "oddity": "Under his palm the jars keep sliding to close the double gap, and a fresh double gap opens further along, never gone.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm even wash raking in from beside the doorway, flour dust turning slowly, the shut half of the run dim.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(log n)"
  },
  "trap": "Walk the run comparing each gap with the next — the even spacing lets you discard half of it at a time.",
  "probe": {
    "room": "the pantry run of identical jars on evenly spaced pegs, walls sliding in",
    "who": "a small boy in huge glasses, hand on the steaming middle jar, closing a partition",
    "impossible": "the jars sliding to close the double gap while a new double gap opens further along",
    "means": "compare the middle jar with where the even spacing says it should be; a mismatch puts the gap left of it"
  },
  "notes": "One binary search on expected-versus-actual position; only too-hot-too-cold fires (rule 1). The missing term is the emptiness law's bare peg (cross-empty-slot), never a marked or drained slot. State beacon keeps its face; Ben witnesses (rule 2, one-handed and never empty-handed, so witnessing suits him). Leo cast for calm recognition and variety after H. Register drops to steady craft against the neighbouring suspense rooms. 2 humans, 1 DATA group."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`too-hot-too-cold`](../../../../assets/beacons/too-hot-too-cold/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Prop: [`cross-empty-slot`](../../../../assets/props/cross-empty-slot/prompt.md) — None / a missing value — the slot exists but holds nothing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_394 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A pantry run of identical bins hung on evenly spaced wall pegs, the corridor narrowed by sliding partitions.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:too-hot-too-cold performed by LEO] a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; one bare hand on it — Leo points to the empty term between input jars 7 and 11 as the expected progression reveals 9; Ben watches.; Too hot: head jerked back, brows up, mouth open, hand still ON the middle jar, weight rocked off the closed side.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — two paces in beside the run, donut in one hand, the other flat on the bare peg; Wide-eyed surprise: brows shot up, eyes round, mouth open, head snapped down the run at the sliding jars, shoulders back.

[MODIFIERS] sorting: the jars already stand in even, graded order along the pegs before the search begins · cross-empty-slot: one peg mid-run stands bare, lit and worn like its neighbours, nothing taken from it

[DATA] Four occupied input jars read 5, 7, 11, 13. A visibly empty slot between 7 and 11 marks the missing expected term 9 at common difference 2.

[ODDITY] Under his palm the jars keep sliding to close the double gap, and a fresh double gap opens further along, never gone.

[TONE] steady craft, subtle: Warm even wash raking in from beside the doorway, flour dust turning slowly, the shut half of the run dim. Only BEN reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of four shrinking switchback flights with 4, 3, 2, 1 treads (O(log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Walk the run comparing each gap with the next — the even spacing lets you discard half of it at a time.)
```

## Recall probe (§15)
1. **Which room?** the pantry run of identical jars on evenly spaced pegs, walls sliding in
2. **Who is in it, doing what?** a small boy in huge glasses, hand on the steaming middle jar, closing a partition
3. **What is impossible?** the jars sliding to close the double gap while a new double gap opens further along
4. **What does it mean?** compare the middle jar with where the even spacing says it should be; a mismatch puts the gap left of it

## Encoder notes
One binary search on expected-versus-actual position; only too-hot-too-cold fires (rule 1). The missing term is the emptiness law's bare peg (cross-empty-slot), never a marked or drained slot. State beacon keeps its face; Ben witnesses (rule 2, one-handed and never empty-handed, so witnessing suits him). Leo cast for calm recognition and variety after H. Register drops to steady craft against the neighbouring suspense rooms. 2 humans, 1 DATA group.
