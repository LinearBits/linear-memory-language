# Validate parentheses — memory room

> Easy · Stacks & Queues / Foundation · pattern: Stack bracket matching · O(n)
> Folder: `problems/plate-tower/buffer/validate-parentheses-core/` · legacy plate: `memory-scenes/problems/stacks-queues/validate-parentheses.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s made only of the characters '(', ')', '[', ']', '{' and '}', return true if every closing bracket closes the most recent unclosed opening bracket of the same type and no opening bracket is left unclosed; otherwise return false.
- **Idea:** Push every open; each close must equal the stack top.
- **Recipe:** pairs map; mismatch/empty -> false; empty at end -> valid
- **Tags:** stack · **Shared code:** —

## The turn (five words)
**Closer must match the top**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "validate-parentheses-core",
  "setting": "plate-tower",
  "kit": "buffer",
  "settingLine": "Sunlit Plate Tower bracket room with a six-tile input row and reverse-order matching stations.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Three opening bracket tiles are pushed, then each closing bracket removes its matching top.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "ness"
  ],
  "witness": null,
  "null_marker": null,
  "data": "The exact sequence ([{}]) pushes (, [, { then matches {}, [], () in that order, leaving an empty stack.",
  "modifiers": [],
  "props": [],
  "turn": "Closer must match the top",
  "oddity": "The nested brackets form three perfectly matched pairs and light the true result.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Count opens minus closes: the count balances while ( [ ) ] still fails.",
  "probe": {
    "room": "Sunlit Plate Tower bracket room with a six-tile input row and reverse-order matching stations.",
    "who": "Three opening bracket tiles are pushed, then each closing bracket removes its matching top.",
    "impossible": "The nested brackets form three perfectly matched pairs and light the true result.",
    "means": "push opening types; require each closing type to match the stack top; succeed when empty"
  },
  "notes": "Worked-example audit: The earlier generic scene did not prove the published nested brackets. Both reviewed images show exact six symbols, three match types, and true."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`plate-tower`](../../../../assets/settings/plate-tower/prompt.md) — A plain tower of stacked plates or trays
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_204 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Sunlit Plate Tower bracket room with a six-tile input row and reverse-order matching stations.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Three opening bracket tiles are pushed, then each closing bracket removes its matching top.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] The exact sequence ([{}]) pushes (, [, { then matches {}, [], () in that order, leaving an empty stack.

[ODDITY] The nested brackets form three perfectly matched pairs and light the true result.

[TONE] quiet suspense, subtle: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Count opens minus closes: the count balances while ( [ ) ] still fails.)
```

## Recall probe (§15)
1. **Which room?** Sunlit Plate Tower bracket room with a six-tile input row and reverse-order matching stations.
2. **Who is in it, doing what?** Three opening bracket tiles are pushed, then each closing bracket removes its matching top.
3. **What is impossible?** The nested brackets form three perfectly matched pairs and light the true result.
4. **What does it mean?** push opening types; require each closing type to match the stack top; succeed when empty

## Encoder notes
Worked-example audit: The earlier generic scene did not prove the published nested brackets. Both reviewed images show exact six symbols, three match types, and true.
