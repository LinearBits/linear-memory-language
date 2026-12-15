# Trie (prefix tree) — memory room

> Medium · Trees / Prefix trees · pattern: Prefix tree · O(L) per operation
> Folder: `problems/nesting-drawers/buffer/trie/` · legacy plate: `memory-scenes/problems/trees/trie.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a list of lowercase words to insert into a trie and a query word, return true if the query was inserted as a complete word and false otherwise — a word that is only a prefix of an inserted word does not count.
- **Idea:** Words share prefix paths, so a terminal marker must distinguish a complete word from a prefix.
- **Recipe:** walk one edge per character; create missing nodes on insert; mark and check word endings
- **Tags:** tree, trie, string · **Shared code:** guard-empty, node-struct, trie-descend

## The turn (five words)
**The box, not the drawer.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "trie",
  "setting": "nesting-drawers",
  "kit": "buffer",
  "settingLine": "A drawer classroom contains one branching prefix tree and four word terminals.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "A child and turtle follow the highlighted c→a→r path.",
    "face": "Unbothered serenity — half-lidded eyes behind round glasses, tiny closed smile, deliberate hands lowering the tile, shoulders level, weight even."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "h",
      "doing": "the depth-scale body at the drawer wall — full height, one palm flat on an open drawer, the wall rising a body-height above his raised hand",
      "face": "Measuring stillness — chin lifted, gaze running up the drawer wall, palm flat, mouth closed, feet square"
    }
  ],
  "cast": [
    "h",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "one pace in on the side wall, a stack of blank tiles held against her chest",
    "face": "Eager shock — up on the toes, brows shot up, mouth open in a small breath, hands frozen, turned to the drawers"
  },
  "null_marker": null,
  "data": "insert cat,car,can,dog; search car→true.",
  "modifiers": [],
  "props": [],
  "turn": "The box, not the drawer.",
  "oddity": "Drawers open themselves ahead of Buffer's tile and stop dead at the one whose small closed box is missing.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "warm even wash from the annex's door side, dust hanging still over the brass pulls",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(L) per operation"
  },
  "trap": "Keep the words in a list and scan them all for the prefix — the trie exists so shared letters are walked once.",
  "probe": {
    "room": "the drawer classroom with four terminal words",
    "who": "a tortoise laying letter tiles one at a time into nested drawers",
    "impossible": "one shared prefix splitting into three distinct completed words",
    "means": "one drawer per character; create the missing drawer on insert; the closed box marks a whole word, a prefix has none"
  },
  "notes": "Published Example 1 inserts cat,car,can,dog and finds car. Old scene exposed only C,A,R tiles without complete-word evidence."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`nesting-drawers`](../../../../assets/settings/nesting-drawers/prompt.md) — Wall of tiny nesting drawers
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_281 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A drawer classroom contains one branching prefix tree and four word terminals.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — A child and turtle follow the highlighted c→a→r path.; Unbothered serenity — half-lidded eyes behind round glasses, tiny closed smile, deliberate hands lowering the tile, shoulders level, weight even.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — one pace in on the side wall, a stack of blank tiles held against her chest; Eager shock — up on the toes, brows shot up, mouth open in a small breath, hands frozen, turned to the drawers

[DATA] insert cat,car,can,dog; search car→true.

[ODDITY] Drawers open themselves ahead of Buffer's tile and stop dead at the one whose small closed box is missing.

[TONE] steady craft, subtle: warm even wash from the annex's door side, dust hanging still over the brass pulls. Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Keep the words in a list and scan them all for the prefix — the trie exists so shared letters are walked once.)
```

## Recall probe (§15)
1. **Which room?** the drawer classroom with four terminal words
2. **Who is in it, doing what?** a tortoise laying letter tiles one at a time into nested drawers
3. **What is impossible?** one shared prefix splitting into three distinct completed words
4. **What does it mean?** one drawer per character; create the missing drawer on insert; the closed box marks a whole word, a prefix has none

## Encoder notes
Published Example 1 inserts cat,car,can,dog and finds car. Old scene exposed only C,A,R tiles without complete-word evidence.
