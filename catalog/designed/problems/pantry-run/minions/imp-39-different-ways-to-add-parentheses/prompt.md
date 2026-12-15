# Different Ways to Add Parentheses — memory room

> Medium · Backtracking / Reference problems · pattern: Divide-and-conquer with memoization · O(C_n)
> Folder: `problems/pantry-run/minions/imp-39-different-ways-to-add-parentheses/` · legacy plate: `memory-scenes/problems/backtracking/different-ways-to-add-parentheses.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string expression made of non-negative integers and the operators '+', '-' and '*', return the value of the expression under every way of fully parenthesizing it (one value per grouping, duplicates included), in any order.
- **Idea:** Split the expression at each operator; combine every left result with every right result under that operator.
- **Recipe:** Divide-and-conquer with memoization; Split the expression at each operator; combine every left result with every right result under that operator
- **Tags:** divide-and-conquer, backtracking · **Shared code:** memo-hit

## The turn (five words)
**split anywhere, combine both sides**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-39-different-ways-to-add-parentheses",
  "setting": "pantry-run",
  "kit": "minions",
  "settingLine": "A vaulted cellar pantry: one long bin run down the wall, a wide combining table at the light end.",
  "anchor": {
    "owner": null,
    "beacon": "minions",
    "performer": "prof-quest",
    "action": "At the table's centre, arms out at waist height palms up; one half-size Quest returning with a basket, an earlier basket already at his elbow, unsplit jars beyond.",
    "face": "Flustered scramble — knees bent, arms juggling, mouth open, eyes and goggles turned to the multiplying jars, weight forward."
  },
  "support": [
    {
      "owner": null,
      "beacon": "minion-basket",
      "performer": "prof-quest",
      "doing": "a half-size Quest mid-stride to the table, a basket of result jars held out in both hands at arm's length",
      "face": "Laughing return — brows up, eyes crescent, mouth open wide, chin up, basket at arm's length, weight forward."
    },
    {
      "owner": null,
      "beacon": "big-head",
      "performer": "tya",
      "doing": "beside the table, a shelf of small answer jars at her shoulder, one finger resting on an already-full jar for a token run seen before",
      "face": "Calm already-know-it — brows level, lids half-lowered, small closed smile, head tilted to the full jar, finger resting on it."
    }
  ],
  "cast": [
    "prof-quest",
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Expression 2-1-1 has two full groupings: (2-1)-1 = 0 and 2-(1-1) = 2. Return [0,2].",
  "modifiers": [
    {
      "name": "partitioning",
      "where": "a notched wooden divider standing in the run at the operator where this split was taken"
    }
  ],
  "props": [
    {
      "id": "output-bench",
      "where": "a plain plank surface at the light end holding the finished result jars in arrival order"
    }
  ],
  "turn": "split anywhere, combine both sides",
  "oddity": "The two split branches recombine the same three operand jars under different grouping, producing separate result jars 0 and 2.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden-hour wash from the light end, dust motes over the combining table, the bin run in warm shadow.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(C_n)"
  },
  "trap": "Re-parenthesize from scratch on every path and recompute the same sub-expression again and again.",
  "probe": {
    "room": "the cellar pantry with a bin run and a wide combining table",
    "who": "an explorer with palms up at the table, a half-size copy bringing a basket back, a big-headed girl at a shelf of answer jars",
    "impossible": "every pair he combines multiplying into a new jar, the baskets refusing to empty",
    "means": "split at each operator, recurse both sides, combine every left with every right, and memo the token run"
  },
  "notes": "Solution fires two paradigm rules: divide and conquer (minions + minion-basket) and memoization (big-head). Big Idea test — 'split at every operator and combine every left with every right' — and loop-beats-prep both give minions the anchor; the memo is acceleration, so big-head is support and is never dropped. Tokens are ints, not a string, so no Buffer. Setting is the array room (the token run); the memo table rides within the big head's reach as her shelf of answer jars (§6), not as a second staged group. Direct contact fired (the grouped results combine in Quest's own palms) and minions is not a state beacon, so his reaction recipe replaces the receiving-combiner working face while the palms-up table, minions and baskets keep the beacon legible; Tya's big-head state face is never replaced. Three characters (Quest, his minions as copies, Tya), so no witness fits."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`minions`](../../../../assets/beacons/minions/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Support beacon: [`minion-basket`](../../../../assets/beacons/minion-basket/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Support beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_477 words after the style block, budget 490 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A vaulted cellar pantry: one long bin run down the wall, a wide combining table at the light end.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:minions performed by PROF. QUEST] the main human full-size, arms out at waist height palms up; at most three uniformly shrunk copies (same costume, hair), head-tops at the main human's waist, on the floor, not overlapping — At the table's centre, arms out at waist height palms up; one half-size Quest returning with a basket, an earlier basket already at his elbow, unsplit jars beyond.; Flustered scramble — knees bent, arms juggling.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:minion-basket performed by PROF. QUEST] a shrunk copy of the main human, a basket held out in both hands at arm's length, chin up, mid-stride toward the main human — a half-size Quest mid-stride to the table, a basket of result jars held out in both hands at arm's length; Laughing return — brows up, eyes crescent.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by TYA] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — beside the table, a shelf of small answer jars at her shoulder, one finger resting on an already-full jar for a token run seen before; Calm already-know-it — brows level, lids half-lowered.

[MODIFIERS] partitioning: a notched wooden divider standing in the run at the operator where this split was taken · output-bench: a plain plank surface at the light end holding the finished result jars in arrival order

[DATA] Expression 2-1-1 has two full groupings: (2-1)-1 = 0 and 2-(1-1) = 2. Return [0,2].

[ODDITY] The two split branches recombine the same three operand jars under different grouping, producing separate result jars 0 and 2.

[TONE] warm triumph, medium: Golden-hour wash from the light end, dust motes over the combining table, the bin run in warm shadow.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Re-parenthesize from scratch on every path and recompute the same sub-expression again and again.)
```

## Recall probe (§15)
1. **Which room?** the cellar pantry with a bin run and a wide combining table
2. **Who is in it, doing what?** an explorer with palms up at the table, a half-size copy bringing a basket back, a big-headed girl at a shelf of answer jars
3. **What is impossible?** every pair he combines multiplying into a new jar, the baskets refusing to empty
4. **What does it mean?** split at each operator, recurse both sides, combine every left with every right, and memo the token run

## Encoder notes
Solution fires two paradigm rules: divide and conquer (minions + minion-basket) and memoization (big-head). Big Idea test — 'split at every operator and combine every left with every right' — and loop-beats-prep both give minions the anchor; the memo is acceleration, so big-head is support and is never dropped. Tokens are ints, not a string, so no Buffer. Setting is the array room (the token run); the memo table rides within the big head's reach as her shelf of answer jars (§6), not as a second staged group. Direct contact fired (the grouped results combine in Quest's own palms) and minions is not a state beacon, so his reaction recipe replaces the receiving-combiner working face while the palms-up table, minions and baskets keep the beacon legible; Tya's big-head state face is never replaced. Three characters (Quest, his minions as copies, Tya), so no witness fits.
