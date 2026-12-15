# Is palindromic number — memory room

> Easy · Math / Math · pattern: Palindrome number · O(log n)
> Folder: `problems/pantry-run/long-arms/prep-math-is-palindromic-number/` · legacy plate: `memory-scenes/problems/math/palindromic-number.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer n, return true if its decimal digits read the same forwards and backwards (for example 121 or 1221), and false otherwise; negative numbers are never palindromes.
- **Idea:** Reverse only the back half; meet in the middle.
- **Recipe:** build rev while n>rev; n==rev || n==rev/10
- **Tags:** math · **Shared code:** binary-search-init, two-pointer-move

## The turn (five words)
**Reversed half meets remaining front.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-is-palindromic-number",
  "setting": "pantry-run",
  "kit": "long-arms",
  "settingLine": "Larder corridor: one shallow run of four digit bins receding toward the light, a bare tally shelf above.",
  "anchor": {
    "owner": null,
    "beacon": "long-arms",
    "performer": "bruno",
    "action": "Arms three times canon spanning the run, a flat hand on each end bin, head turned to the right hand about to move.",
    "face": "Stretched concentration: brows raised, lips pressed, head and eyes turned to the hand about to move, the other hand anchored, weight square.",
    "beacon_note": null
  },
  "support": [],
  "cast": [
    "bruno",
    "prof-quest"
  ],
  "witness": {
    "human": "prof-quest",
    "doing": "one pace in on the side wall, backpack still on, both hands half-raised over the shrinking run",
    "face": "Flustered scramble: brows up, lids wide, mouth open, knees bent, arms juggling, goggles and gaze turned to the bins disappearing"
  },
  "null_marker": null,
  "data": "Four numeral tiles standing in the bins — 1, 2, 2, 1 — the two inner tiles almost touching.",
  "modifiers": [
    {
      "name": "reversal",
      "where": "the back half's tiles stand turned about in their bins, every face pointing back the way the run came"
    }
  ],
  "props": [],
  "turn": "Reversed half meets remaining front.",
  "oddity": "Each digit his right hand lifts flies left and welds onto a mirror-number growing in his left palm; the run loses a bin each time.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "One low pool of lamplight at the corridor's deep end, long shadows thrown back along the bins.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(log n)"
  },
  "trap": "Reversing the whole number and comparing — the overflow the half-reversal was written to avoid.",
  "probe": {
    "room": "the larder corridor with four digit bins",
    "who": "a big bald man with arms stretched across the run, a hand on each end",
    "impossible": "digits flying from his right hand to weld onto a mirror-number in his left, the run shrinking",
    "means": "build the reversed back half while n > rev, then compare n == rev or n == rev // 10"
  },
  "notes": "Two-pointer selector: converging indices over ONE non-string sequence of digits → long-arms; this is arithmetic on a number, not a string, so Buffer and the two-Buffer combo do NOT fire and no window frame appears anywhere. Reversal modifier is the turned-about back half — a whole row turned, never one figure walking back. Oddity is entangled with both hands but is an event he causes rather than a contact reaction on a state beacon; long-arms is not a state beacon, yet the reaction is cleaner on a witness one pace in: Quest carries it, Bruno keeps the stretched-concentration working face. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`long-arms`](../../../../assets/beacons/long-arms/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Witness: [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_391 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Larder corridor: one shallow run of four digit bins receding toward the light, a bare tally shelf above.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:long-arms performed by BRUNO] arms at least three times canon length, elbows locked, horizontal at shoulder height, sleeves stretched to match, one hand flat on each end object; torso and legs canon; span wider than the figure is tall — Arms three times canon spanning the run, a flat hand on each end bin, head turned to the right hand about to move.; Stretched concentration: brows raised, lips pressed, head and eyes turned to the hand about to move, the other hand anchored, weight square.

[WITNESS:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions. — one pace in on the side wall, backpack still on, both hands half-raised over the shrinking run; Flustered scramble: brows up, lids wide, mouth open, knees bent, arms juggling, goggles and gaze turned to the bins disappearing

[MODIFIERS] reversal: the back half's tiles stand turned about in their bins, every face pointing back the way the run came

[DATA] Four numeral tiles standing in the bins — 1, 2, 2, 1 — the two inner tiles almost touching.

[ODDITY] Each digit his right hand lifts flies left and welds onto a mirror-number growing in his left palm; the run loses a bin each time.

[TONE] quiet suspense, subtle: One low pool of lamplight at the corridor's deep end, long shadows thrown back along the bins. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only PROF. QUEST reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of four shrinking switchback flights with 4, 3, 2, 1 treads (O(log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Reversing the whole number and comparing — the overflow the half-reversal was written to avoid.)
```

## Recall probe (§15)
1. **Which room?** the larder corridor with four digit bins
2. **Who is in it, doing what?** a big bald man with arms stretched across the run, a hand on each end
3. **What is impossible?** digits flying from his right hand to weld onto a mirror-number in his left, the run shrinking
4. **What does it mean?** build the reversed back half while n > rev, then compare n == rev or n == rev // 10

## Encoder notes
Two-pointer selector: converging indices over ONE non-string sequence of digits → long-arms; this is arithmetic on a number, not a string, so Buffer and the two-Buffer combo do NOT fire and no window frame appears anywhere. Reversal modifier is the turned-about back half — a whole row turned, never one figure walking back. Oddity is entangled with both hands but is an event he causes rather than a contact reaction on a state beacon; long-arms is not a state beacon, yet the reaction is cleaner on a witness one pace in: Quest carries it, Bruno keeps the stretched-concentration working face. Element count 6.
