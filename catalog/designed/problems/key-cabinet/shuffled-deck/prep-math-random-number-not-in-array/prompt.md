# Random number not in array — memory room

> Medium · Math / Math · pattern: Random rank among free values · O(max + b)
> Folder: `problems/key-cabinet/shuffled-deck/prep-math-random-number-not-in-array/` · legacy plate: `memory-scenes/problems/math/random-exclusion.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer maxVal, an integer array blocked and an integer seed, return an integer chosen uniformly at random from [0, maxVal] that is not in blocked (repeated values and values outside that range block nothing), using a random generator seeded with seed; return −1 if every value in [0, maxVal] is blocked.
- **Idea:** Draw a random rank k among the values that aren't blocked, then walk to the kth free value.
- **Recipe:** available=max+1-|distinct blocked in [0,max]|; k=rng.Intn(available); walk free slots to the kth
- **Tags:** math · **Shared code:** guard-empty, xor-fold

## The turn (five words)
**count the free hooks first**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-random-number-not-in-array",
  "setting": "key-cabinet",
  "kit": "shuffled-deck",
  "settingLine": "A lockbox classroom has one seven-tile candidate row and a selected-value board.",
  "anchor": {
    "owner": null,
    "beacon": "shuffled-deck",
    "performer": "ness",
    "action": "A green arrow lifts 4 while red crosses cover 1,3,5.",
    "face": "blind draw: head fully turned from the deck, eyes shut, brows high, mouth a small round o, weight back"
  },
  "support": [],
  "cast": [
    "ness",
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "two paces in beside the cabinet, one hand flat on the pegboard frame, chest and gaze turned to the hooks",
    "face": "protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the closing hooks"
  },
  "null_marker": null,
  "data": "maxVal6, blocked[1,3,5], seed2, pick4.",
  "modifiers": [],
  "props": [],
  "turn": "count the free hooks first",
  "oddity": "The hung tags slide sideways and the bare hooks close ranks into one unbroken line under her raised card, the gaps gone.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "one lamp pool over the pegboard deep in the hall, corners dim, air still",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n) worst case"
  },
  "trap": "Draw a number and draw again whenever it is blocked — the retries never end once the blocked list is dense.",
  "probe": {
    "room": "the lockbox classroom with seven numbered candidates",
    "who": "a teen detective drawing blind, card high, boot at a bare hook, a big man watching (Ness and Bruno)",
    "impossible": "a seeded draw skipping precisely the red-crossed tiles",
    "means": "available = max + 1 - blocked; draw k in that count, then walk the free slots to the kth"
  },
  "notes": "Published Example 1 selects 4 from 0..6 excluding 1,3,5; previous scene showed different blocked values."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor beacon: [`shuffled-deck`](../../../../assets/beacons/shuffled-deck/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_323 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A lockbox classroom has one seven-tile candidate row and a selected-value board.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:shuffled-deck performed by NESS] a face-down deck as big as a loaf of bread, fanned in an arc so every back shows, in one hand; one card held high at full arm's length, head turned fully away — A green arrow lifts 4 while red crosses cover 1,3,5.; blind draw: head fully turned from the deck, eyes shut, brows high, mouth a small round o, weight back

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — two paces in beside the cabinet, one hand flat on the pegboard frame, chest and gaze turned to the hooks; protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the closing hooks

[DATA] maxVal6, blocked[1,3,5], seed2, pick4.

[ODDITY] The hung tags slide sideways and the bare hooks close ranks into one unbroken line under her raised card, the gaps gone.

[TONE] quiet suspense, medium: one lamp pool over the pegboard deep in the hall, corners dim, air still. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only BRUNO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Draw a number and draw again whenever it is blocked — the retries never end once the blocked list is dense.)
```

## Recall probe (§15)
1. **Which room?** the lockbox classroom with seven numbered candidates
2. **Who is in it, doing what?** a teen detective drawing blind, card high, boot at a bare hook, a big man watching (Ness and Bruno)
3. **What is impossible?** a seeded draw skipping precisely the red-crossed tiles
4. **What does it mean?** available = max + 1 - blocked; draw k in that count, then walk the free slots to the kth

## Encoder notes
Published Example 1 selects 4 from 0..6 excluding 1,3,5; previous scene showed different blocked values.
