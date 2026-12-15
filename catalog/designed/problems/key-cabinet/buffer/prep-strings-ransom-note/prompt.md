# Ransom note — memory room

> Easy · Strings / Strings · pattern: Char frequency · O(n)
> Folder: `problems/key-cabinet/buffer/prep-strings-ransom-note/` · legacy plate: `memory-scenes/problems/strings/ransom-note.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two strings note and magazine, return true if note can be spelled from the letters of magazine with each magazine letter used at most once; otherwise return false.
- **Idea:** Spend magazine letters to build the note.
- **Recipe:** count magazine; for each note char: 0 -> false else --
- **Tags:** string · **Shared code:** sort-call, hashmap-count

## The turn (five words)
**every note letter spends one**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-ransom-note",
  "setting": "key-cabinet",
  "kit": "buffer",
  "settingLine": "Entry-hall pegboard with three source letter pegs and a note tray on a low bench beneath it.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Buffer gestures from the three magazine pegs B, A, A to three matching note tiles A, A, B below, joined by one-to-one cords.",
    "face": "Calm satisfaction: open hands toward the three matched cords and a small smile."
  },
  "support": [],
  "cast": [
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "mid-depth beside the successful AAB note tray, smiling as every source tile finds a match",
    "face": "Relieved understanding: lifted brows, bright eyes, and a small smile toward the matching cords."
  },
  "null_marker": null,
  "data": "Magazine BAA supplies two A tiles and one B tile. Note AAB consumes each matching source tile once; the note can be constructed, so the answer is true.",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "two A source tags and one B source tag on separate pegs; three cords show exact count consumption"
    }
  ],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "COUNTER — two A source tiles and one B source tile supply exactly the required frequencies"
    }
  ],
  "turn": "every note letter spends one",
  "oddity": "Three thin cords spring from the magazine tiles and tie themselves to matching note tiles, each source used once.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "Warm lamplight on the three matching cords and completed note tray.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "search the magazine for each note letter — count the magazine once, then spend",
  "probe": {
    "room": "an entry hall with three magazine letter pegs over a note tray",
    "who": "Buffer smiling beside the three matched letters while Leo watches the completed note",
    "impossible": "three cords pairing BAA source tiles one-to-one with AAB note tiles",
    "means": "count magazine letters; consume A twice and B once; every requested count is available, so return true"
  },
  "notes": "The exact Learn example is magazine BAA and note AAB, yielding true. The paired cords prove each source letter is consumed at most once. Buffer anchors the count and Leo witnesses the successful note."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_337 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Entry-hall pegboard with three source letter pegs and a note tray on a low bench beneath it.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer gestures from the three magazine pegs B, A, A to three matching note tiles A, A, B below, joined by one-to-one cords.; Calm satisfaction: open hands toward the three matched cords and a small smile.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — mid-depth beside the successful AAB note tray, smiling as every source tile finds a match; Relieved understanding: lifted brows, bright eyes, and a small smile toward the matching cords.

[MODIFIERS] frequency counting: two A source tags and one B source tag on separate pegs; three cords show exact count consumption · map-bare-tag-vs-keyed-tag: COUNTER — two A source tiles and one B source tile supply exactly the required frequencies

[DATA] Magazine BAA supplies two A tiles and one B tile. Note AAB consumes each matching source tile once; the note can be constructed, so the answer is true.

[ODDITY] Three thin cords spring from the magazine tiles and tie themselves to matching note tiles, each source used once.

[TONE] quiet suspense, medium: Warm lamplight on the three matching cords and completed note tray. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LEO reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (search the magazine for each note letter — count the magazine once, then spend)
```

## Recall probe (§15)
1. **Which room?** an entry hall with three magazine letter pegs over a note tray
2. **Who is in it, doing what?** Buffer smiling beside the three matched letters while Leo watches the completed note
3. **What is impossible?** three cords pairing BAA source tiles one-to-one with AAB note tiles
4. **What does it mean?** count magazine letters; consume A twice and B once; every requested count is available, so return true

## Encoder notes
The exact Learn example is magazine BAA and note AAB, yielding true. The paired cords prove each source letter is consumed at most once. Buffer anchors the count and Leo witnesses the successful note.
