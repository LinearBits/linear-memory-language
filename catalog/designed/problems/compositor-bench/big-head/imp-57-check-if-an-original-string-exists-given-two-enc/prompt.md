# Check if An Original String Exists Given Two Encoded Strings — memory room

> Hard · Dynamic Programming / Reference problems · pattern: Memoized DFS (i, j, diff) · O(m·n·2000)
> Folder: `problems/compositor-bench/big-head/imp-57-check-if-an-original-string-exists-given-two-enc/` · legacy plate: `memory-scenes/problems/dynamic-programming/original-string-exists.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** A lowercase original string is encoded by splitting it into non-empty pieces and replacing any of those pieces with their lengths written in decimal. Given two encoded strings s1 and s2 (lowercase letters and digits 1–9), return true if some original string could be encoded as both, otherwise false.
- **Idea:** Parse digit runs on either side; reconcile diff with letter consumption.
- **Recipe:** Memoized DFS (i, j, diff); Parse digit runs on either side; reconcile diff with letter consumption
- **Tags:** dynamic-programming, string · **Shared code:** guard-empty, dequeue, enqueue, visited-mark, memo-hit

## The turn (five words)
**Digits are debt, not letters.**

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "imp-57-check-if-an-original-string-exists-given-two-enc",
  "grammar": "v2.2",
  "setting": "compositor-bench",
  "kit": "big-head",
  "settingLine": "A brick-vaulted print shop: the compositor's bench carries two stacked letter-tile rails and a shelf of answer jars.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "dex",
    "action": "Top-down memo body — mind/head exactly three times chin-to-sole body height, body below reduced about 50% and pencil-thin, shoulders at most one-third head width; one finger on a filled answer jar, the other hand seating an empty jar between the rails.",
    "face": "Calm already-know-it: brows level, lids half-lowered, small closed smile, head tilted toward the cached answer; one finger already resting on it."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "steadying the upper rail with L, 2, T while the digit tile spans the lower rail",
      "face": "Serene tile-laying: lids half-closed, tiny closed smile, head level, hands deliberate on the next tile"
    },
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "steadying the lower rail with L, E, E, T as the upper digit 2 spans both E tiles",
      "face": "Serene tile-laying: lids half-closed, tiny closed smile, chin level, both hands flat on the rail"
    }
  ],
  "cast": [
    "dex"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Upper rail reads l, 2, t; lower rail reads l, e, e, t. The 2 tile spans the two e letters, so the answer jar reads true.",
  "modifiers": [],
  "props": [
    {
      "id": "cross-empty-slot",
      "where": "the one bare answer jar on the shelf — the (i, j, diff) key not yet computed"
    },
    {
      "id": "spacer-blanks",
      "where": "blank lower spacer tiles marking where each digit run ends on either rail"
    }
  ],
  "turn": "Digits are debt, not letters.",
  "oddity": "The upper digit tile 2 stretches a golden brace across exactly the two E tiles below, and the cached answer jar turns green.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One cold lamp pool low over the rail gap, deep in the shop; bench edges fall to dust-still shadow.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(m·n·2000)"
  },
  "trap": "Expand both encodings into every possible original string and compare — the digit runs blow the count past any machine.",
  "probe": {
    "room": "the brick-vaulted print shop with two stacked letter-tile rails",
    "who": "the memo performer with a 3:1 mind/head over a 50%-reduced pencil-thin body; with a finger on a filled answer jar, a tortoise at each rail",
    "impossible": "the digit 2 casting a golden brace over exactly two E tiles while the cached answer jar glows green",
    "means": "memoize on (i, j, diff) — a digit run is only a letter debt, and the debt stays bounded"
  },
  "notes": "Rules fired: memoization (big-head) and strings with two strings compared character by character (two Buffers, §3.5 combo). Several fired → Big Idea test: the whispered sentence is 'remember the letter debt', so paradigm big-head anchors and the Buffers are support (a fired rule is never dropped). Cast Dex for variety and a small-frame big head; batch-opening room, so no adjacency constraint. State-forward exemption named: element count 7 (Dex, two Buffers, the rails' data group, the jar shelf, the oddity, the climb) — a beacon-free witness would make 8, and every body in frame carries an owner or state face. Buffer may not witness anyway. Direction contract: top-down memoization uses only the exact 3:1 enlarged mind/head over a roughly 50%-reduced pencil-thin body; no enlarged lower body."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`cross-empty-slot`](../../../../assets/props/cross-empty-slot/prompt.md) — None / a missing value — the slot exists but holds nothing
- Prop: [`spacer-blanks`](../../../../assets/props/spacer-blanks/prompt.md) — delimiters
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_453 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A brick-vaulted print shop: the compositor's bench carries two stacked letter-tile rails and a shelf of answer jars.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:big-head performed by DEX] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Top-down memo body — mind/head exactly three times chin-to-sole body height, body below reduced about 50% and pencil-thin, shoulders at most one-third head width; one finger on a filled answer jar, the other hand seating an empty jar between the rails.; Calm already-know-it: brows level, lids half-lowered, small closed smile, head tilted toward the cached answer; one finger already resting on it.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — steadying the upper rail with L, 2, T while the digit tile spans the lower rail; Serene tile-laying: lids half-closed, tiny closed smile, head level, hands deliberate on the next tile

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — steadying the lower rail with L, E, E, T as the upper digit 2 spans both E tiles; Serene tile-laying: lids half-closed, tiny closed smile, chin level, both hands flat on the rail

[MODIFIERS] cross-empty-slot: the one bare answer jar on the shelf — the (i, j, diff) key not yet computed · spacer-blanks: blank lower spacer tiles marking where each digit run ends on either rail

[DATA] Upper rail reads l, 2, t; lower rail reads l, e, e, t. The 2 tile spans the two e letters, so the answer jar reads true.

[ODDITY] The upper digit tile 2 stretches a golden brace across exactly the two E tiles below, and the cached answer jar turns green.

[TONE] quiet suspense, medium: One cold lamp pool low over the rail gap, deep in the shop; bench edges fall to dust-still shadow. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Expand both encodings into every possible original string and compare — the digit runs blow the count past any machine.)
```

## Recall probe (§15)
1. **Which room?** the brick-vaulted print shop with two stacked letter-tile rails
2. **Who is in it, doing what?** the memo performer with a 3:1 mind/head over a 50%-reduced pencil-thin body; with a finger on a filled answer jar, a tortoise at each rail
3. **What is impossible?** the digit 2 casting a golden brace over exactly two E tiles while the cached answer jar glows green
4. **What does it mean?** memoize on (i, j, diff) — a digit run is only a letter debt, and the debt stays bounded

## Encoder notes
Rules fired: memoization (big-head) and strings with two strings compared character by character (two Buffers, §3.5 combo). Several fired → Big Idea test: the whispered sentence is 'remember the letter debt', so paradigm big-head anchors and the Buffers are support (a fired rule is never dropped). Cast Dex for variety and a small-frame big head; batch-opening room, so no adjacency constraint. State-forward exemption named: element count 7 (Dex, two Buffers, the rails' data group, the jar shelf, the oddity, the climb) — a beacon-free witness would make 8, and every body in frame carries an owner or state face. Buffer may not witness anyway. Direction contract: top-down memoization uses only the exact 3:1 enlarged mind/head over a roughly 50%-reduced pencil-thin body; no enlarged lower body.
